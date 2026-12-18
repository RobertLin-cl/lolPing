param(
  [Parameter(Mandatory, Position = 0)]
  [string]$Artifact,
  [string[]]$AdditionalIndicator = @()
)

$ErrorActionPreference = 'Stop'
trap {
  [Console]::Error.WriteLine($_.ToString())
  exit 2
}

$repo = Split-Path -Parent $PSScriptRoot
$artifactPath = (Get-Item -LiteralPath $Artifact).FullName
$extension = [IO.Path]::GetExtension($artifactPath)
if ($extension -notin '.asar', '.exe') {
  throw 'Provide a Windows NSIS installer (.exe) or an Electron app archive (.asar).'
}

$indicators = @(
  '--strict-mcp-config',
  'mcp_servers.lolping.command',
  'LOLPING_ASK_DIR',
  'AGENT_PRESETS',
  'AgentRunner'
) + $AdditionalIndicator
$blockedCliNames = @('kimi', 'qodercli', 'goose', 'kiro-cli')
if ($indicators | Where-Object { [string]::IsNullOrWhiteSpace($_) }) {
  throw 'Indicators must be non-empty literal strings.'
}

$null = Get-Command rg -CommandType Application
$scratch = Join-Path $repo ('out/cli-agent-scan/' + [guid]::NewGuid())
$null = New-Item -ItemType Directory -Path $scratch
Write-Output "Artifact: $artifactPath"
Write-Output "SHA-256: $((Get-FileHash -LiteralPath $artifactPath -Algorithm SHA256).Hash)"
Write-Output "Extracted files: $scratch"

if ($extension -eq '.exe') {
  $bundledSevenZip = Join-Path $repo 'node_modules/electron-winstaller/vendor/7z.exe'
  $sevenZip = if (Test-Path -LiteralPath $bundledSevenZip) { $bundledSevenZip } else {
    (Get-Command 7z -CommandType Application | Select-Object -First 1).Source
  }
  $installer = Join-Path $scratch 'installer'
  & $sevenZip x -tNsis -bso0 -bsp0 "-o$installer" -- $artifactPath
  if ($LASTEXITCODE -ne 0) { throw "NSIS extraction failed (7-Zip exit $LASTEXITCODE)." }

  foreach ($payload in Get-ChildItem -LiteralPath $installer -Recurse -File -Filter 'app-*.7z') {
    $destination = Join-Path $scratch $payload.BaseName
    & $sevenZip x -t7z -bso0 -bsp0 "-o$destination" -- $payload.FullName
    if ($LASTEXITCODE -ne 0) { throw "Payload extraction failed (7-Zip exit $LASTEXITCODE)." }
  }
  $archives = @(Get-ChildItem -LiteralPath $scratch -Recurse -File -Filter '*.asar')
} else {
  $archives = @(Get-Item -LiteralPath $artifactPath)
}

$archiveNumber = 0
foreach ($archive in $archives) {
  $archiveNumber++
  $destination = Join-Path $scratch "asar-$archiveNumber"
  Write-Output "ASAR: $($archive.FullName) -> $destination"
  $asarCli = Join-Path $repo 'node_modules/@electron/asar/bin/asar.js'
  & node $asarCli extract $archive.FullName $destination
  if ($LASTEXITCODE -ne 0) { throw "ASAR extraction failed (exit $LASTEXITCODE)." }
}
if ($archives.Count -eq 0) {
  $pilot = @(Get-ChildItem -LiteralPath $scratch -Recurse -File -Filter 'lolping-desktop-pilot.exe')
  if ($pilot.Count -ne 1) { throw 'No ASAR or unique Desktop Pilot executable found in the installer.' }
  $helper = Join-Path $PSScriptRoot 'extract-pilot-web-assets.mjs'
  $destination = Join-Path $scratch 'pilot-web'
  & node $helper $pilot[0].FullName $destination
  if ($LASTEXITCODE -ne 0) { throw "Desktop Pilot web asset extraction failed (exit $LASTEXITCODE)." }
}

$scanPaths = @($scratch)
if ($extension -eq '.exe') { $scanPaths += $artifactPath }
$scanArgs = @(
  '--no-config', '--text', '--fixed-strings', '--only-matching', '--line-number', '--with-filename',
  '--no-heading', '--hidden', '--no-ignore', '--color', 'never', '--glob', '!*.asar', '--glob', '!*.7z'
)
$blockedArgs = foreach ($name in $blockedCliNames) { '-e'; $name }
$blockedMatches = @(& rg @scanArgs --ignore-case --word-regexp @blockedArgs -- @scanPaths)
$blockedExit = $LASTEXITCODE
if ($blockedExit -notin 0, 1) { throw "Blocked CLI name scan failed (ripgrep exit $blockedExit)." }

Write-Output 'Blocked CLI names:'
$blockedMatches | Write-Output
$matchedNames = $blockedMatches | ForEach-Object { ($_ -split ':')[-1] }
foreach ($name in $blockedCliNames) {
  $status = if ($name -in $matchedNames) { 'match' } else { 'no match' }
  Write-Output "  $name => $status"
}

Write-Output 'Other CLI integration indicators:'
$patternArgs = foreach ($indicator in $indicators) { '-e'; $indicator }
& rg @scanArgs @patternArgs -- @scanPaths
$indicatorExit = $LASTEXITCODE
if ($indicatorExit -notin 0, 1) { throw "Indicator scan failed (ripgrep exit $indicatorExit)." }
if ($blockedExit -eq 0 -or $indicatorExit -eq 0) {
  Write-Output 'Result: indicator match. Review the file and its surrounding code.'
  exit 1
}
Write-Output 'Result: no configured indicator matched in the scanned bytes.'
exit 0
