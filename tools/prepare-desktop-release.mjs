import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const directory = resolve(process.argv[2] ?? join(root, 'out/desktop-pilot/package'));
const version = JSON.parse(await readFile(join(root, 'package.json'), 'utf8')).version;
const tag = process.argv[3] ?? `desktop-pilot-v${version}`;
assert.equal(tag, `desktop-pilot-v${version}`, 'Use the package version and the tag prefix recognized by installed Rust updaters');
assert.match(version, /^\d{1,9}\.\d{1,9}\.\d{1,9}$/);

const manifestBytes = await readFile(join(directory, 'desktop-pilot-update.json'));
assert.ok(manifestBytes.length > 0 && manifestBytes.length <= 65536, 'Invalid Rust manifest size');
const manifest = JSON.parse(manifestBytes.toString('utf8'));
const name = `lolPing-Desktop-Pilot-Setup-${version}-x64.exe`;
assert.equal(manifest.schema, 1);
assert.equal(manifest.appId, 'com.lolping.desktop-pilot');
assert.equal(manifest.runtime, 'tauri');
assert.equal(manifest.platform, 'windows-x64');
assert.equal(manifest.version, version);
assert.equal(manifest.installer, name);

const installer = await readFile(join(directory, name));
assert.ok(installer.length >= 2 && installer.length <= 256 * 1024 * 1024, 'Invalid Rust installer size');
assert.equal(installer.subarray(0, 2).toString('ascii'), 'MZ', 'Rust installer must be a Windows executable');
assert.equal(manifest.size, installer.length);
assert.equal(manifest.sha256, createHash('sha256').update(installer).digest('hex'), 'Rust installer failed SHA-256 verification');

console.log(`Verified Rust release ${tag}: installer and manifest match version ${version}.`);
console.log(`Upload ${name} and desktop-pilot-update.json together, then set the release as Latest.`);
