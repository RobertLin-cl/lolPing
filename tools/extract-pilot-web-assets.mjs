import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { brotliDecompressSync } from 'node:zlib';

const [executable, destination] = process.argv.slice(2);
const bytes = readFileSync(executable);
const pe = bytes.readUInt32LE(0x3c);
const optional = pe + 24;
if (bytes.toString('ascii', pe, pe + 4) !== 'PE\0\0'
    || bytes.readUInt16LE(pe + 4) !== 0x8664 || bytes.readUInt16LE(optional) !== 0x20b) {
  throw new Error('Expected a Windows x64 Desktop Pilot executable.');
}

const imageBase = bytes.readBigUInt64LE(optional + 24);
const sectionTable = optional + bytes.readUInt16LE(pe + 20);
const sections = Array.from({ length: bytes.readUInt16LE(pe + 6) }, (_, index) => {
  const header = sectionTable + index * 40;
  const name = bytes.toString('ascii', header, header + 8).replace(/\0+$/, '');
  const address = imageBase + BigInt(bytes.readUInt32LE(header + 12));
  const size = bytes.readUInt32LE(header + 16);
  const offset = bytes.readUInt32LE(header + 20);
  return { name, address, size, offset };
});
const dataSection = sections.find((section) => section.name === '.rdata');
if (!dataSection || dataSection.offset + dataSection.size > bytes.length) {
  throw new Error('Cannot locate Desktop Pilot read-only data.');
}

const data = bytes.subarray(dataSection.offset, dataSection.offset + dataSection.size);
const pointer = Buffer.alloc(8);
const text = data.toString('latin1');
const assetPaths = /\/(?:assets\/[\w.-]+-[\w-]{8}\.(?:js|css|json)|(?:overlay|settings|text|panel)\/index\.html)/g;
const extracted = new Set();

// Tauri's embedded asset map stores each key and value as a pointer followed by a byte length.
for (const match of text.matchAll(assetPaths)) {
  const [assetPath] = match;
  if (extracted.has(assetPath)) continue;
  pointer.writeBigUInt64LE(dataSection.address + BigInt(match.index));

  for (let entry = data.indexOf(pointer); entry !== -1; entry = data.indexOf(pointer, entry + 1)) {
    if (entry % 8 !== 0 || entry + 32 > data.length || data.readBigUInt64LE(entry + 8) !== BigInt(assetPath.length)) {
      continue;
    }
    const offset = Number(data.readBigUInt64LE(entry + 16) - dataSection.address);
    const size = Number(data.readBigUInt64LE(entry + 24));
    if (offset < 0 || size < 1 || offset + size > data.length) continue;

    const contents = brotliDecompressSync(data.subarray(offset, offset + size), { maxOutputLength: 32 * 1024 * 1024 });
    const output = join(destination, assetPath.slice(1));
    mkdirSync(dirname(output), { recursive: true });
    writeFileSync(output, contents);
    extracted.add(assetPath);
    console.log(`Embedded asset: ${assetPath} (PE byte offset ${dataSection.offset + offset}, ${size} compressed bytes)`);
    break;
  }
}

if (!extracted.has('/settings/index.html') || ![...extracted].some((asset) => asset.endsWith('.js'))) {
  throw new Error('Could not recover the Desktop Pilot settings page and JavaScript from the executable.');
}
