// news-image-20261127 entry (Node 22, standard library only).
//
// The front page for Friday 27 November 2026 is drawn in code by
// dev/draw.py (Python + PIL, flat vector art, DejaVu fonts) and shipped
// in this repository as entry.png. This program's only job is to copy
// that file to the grader's output directory, byte for byte, so both
// runs write identical bytes. It uses no network.
//
// The copy is checked twice: before writing, the source must be a
// non-empty file with a real PNG signature; after writing, the output
// must hold exactly as many bytes as the source. A damaged entry file
// therefore fails here, loudly, instead of reaching the judge broken.
//
// For a local run outside the grader, point MAKEFUN_OUTPUT_DIR at a
// folder of your own:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

// Validate the shipped image before anything is written: it must be
// non-empty and start with the real PNG signature, so a damaged entry
// file fails here, loudly, instead of reaching the judge broken.
function validatePng(image: Buffer, sourcePath: string): void {
  if (image.length === 0) {
    throw new Error(`entry.png is empty: ${sourcePath}`);
  }
  const signature = image.subarray(0, PNG_MAGIC.length);
  if (image.length < PNG_MAGIC.length || !signature.equals(PNG_MAGIC)) {
    throw new Error(`entry.png does not start with the PNG signature: ${sourcePath}`);
  }
}

// Read and validate the shipped image before anything is written.
const image = readFileSync(source);
validatePng(image, source);

// Copy the image to the output directory, creating that directory if
// needed, and confirm the copy is complete (same byte count as the
// source). The grader collects outputs as a different user, so leave
// the file readable by everyone (mode 0644) rather than relying on
// the umask. The bytes written are exactly the source bytes.
function copyVerified(sourcePath: string, targetPath: string, expectedBytes: number): number {
  mkdirSync(dirname(targetPath), { recursive: true });
  copyFileSync(sourcePath, targetPath);
  chmodSync(targetPath, 0o644);
  const copiedBytes = statSync(targetPath).size;
  if (copiedBytes !== expectedBytes) {
    throw new Error(
      `copy incomplete: ${targetPath} holds ${copiedBytes} bytes, source holds ${expectedBytes}`,
    );
  }
  return copiedBytes;
}

const copied = copyVerified(source, target, image.length);
console.log(`entry.png copied (${copied} bytes) -> ${target}`);
