// The World in One Image — Thursday 26 November 2026 (news-image-20261126, v2 entry).
//
// The picture itself is the entry: a one-page night-edition poster of the day's world news, drawn as HTML/SVG
// and rendered to entry.png beside this file. This program hands it in. Before copying, it checks the held
// image against the competition gate (a whole PNG, at most 1 MiB, at most 1024 by 1024 pixels) so a bad
// render can never be handed in silently; then it copies the file, byte for byte, to /output/entry.png. The
// program reads nothing else and uses no network, so two runs always write the same bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const imagePath = new URL('./entry.png', import.meta.url);
const bytes = readFileSync(imagePath);

if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES}-byte gate`);
}
if (!PNG_SIGNATURE.every((b, i) => bytes[i] === b)) {
  throw new Error('entry.png does not start with the PNG signature');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outPath = join(outDir, 'entry.png');
copyFileSync(imagePath, outPath);

// The judge sees exactly the bytes in the output file, so prove the copy landed whole: same length, same
// signature, same final byte as the image that passed the gate above.
const written = readFileSync(outPath);
const intact =
  written.length === bytes.length &&
  PNG_SIGNATURE.every((b, i) => written[i] === b) &&
  written[written.length - 1] === bytes[bytes.length - 1];
if (!intact) {
  throw new Error('the copied entry.png does not match the checked image');
}
