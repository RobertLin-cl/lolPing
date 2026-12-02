import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '../..');
const version: string = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version;
const directories: string[] = [];

function prepare(overrides: Record<string, unknown> = {}, tag = `desktop-pilot-v${version}`, bytes = Buffer.from('MZfixture')) {
  const directory = mkdtempSync(join(tmpdir(), 'lolping-release-'));
  directories.push(directory);
  const name = `lolPing-Desktop-Pilot-Setup-${version}-x64.exe`;
  writeFileSync(join(directory, name), bytes);
  writeFileSync(join(directory, 'desktop-pilot-update.json'), JSON.stringify({
    schema: 1, appId: 'com.lolping.desktop-pilot', runtime: 'tauri', platform: 'windows-x64', version,
    installer: name, size: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex'), ...overrides,
  }));
  return spawnSync(process.execPath, [join(root, 'tools/prepare-desktop-release.mjs'), directory, tag], {
    encoding: 'utf8', windowsHide: true,
  });
}

afterEach(() => {
  for (const directory of directories.splice(0)) rmSync(directory, { recursive: true, force: true });
});

describe('prepareDesktopRelease', () => {
  it('accepts a matching Rust package without Electron metadata', () => {
    const result = prepare();
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain(`Verified Rust release desktop-pilot-v${version}`);
  });

  it.each(['v1.0.2', 'desktop-v1.0.2', 'desktop-pilot-v0.6.7'])('rejects an incompatible or stale tag %s', (tag) => {
    expect(prepare({}, tag).status).not.toBe(0);
  });

  it.each([
    { schema: 2 }, { appId: 'other' }, { runtime: 'electron' }, { platform: 'windows-arm64' },
    { version: '0.6.7' }, { installer: '../other.exe' }, { size: 1 }, { sha256: 'a'.repeat(64) },
  ])('rejects mismatched update metadata %j', (overrides) => {
    expect(prepare(overrides).status).not.toBe(0);
  });

  it('rejects a non-executable payload even when its size and digest match', () => {
    expect(prepare({}, `desktop-pilot-v${version}`, Buffer.from('invalid')).status).not.toBe(0);
  });
});
