// Entry program for boost-x-daily-20261213-2000 on make.fun.
//
// The real entry is the set of X quote posts listed in POSTS.json; the
// house reads that file from the repository and reads each post's
// likes, reposts and quotes from X itself. This program therefore has
// one small job: copy POSTS.json into the output directory, unchanged,
// and exit successfully. Deterministic bytes in, deterministic bytes
// out — both grader runs must produce identical output.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22 standard library only; no network access.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const POSTS_FILE = "POSTS.json";

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const source = join(botDir, POSTS_FILE);
  const destination = join(outputDir, POSTS_FILE);

  // The output directory may not exist yet on a fresh local run.
  mkdirSync(outputDir, { recursive: true });
  try {
    copyFileSync(source, destination);
  } catch (error) {
    // A missing POSTS.json means the repository is incomplete; fail
    // loudly with the path we expected instead of exiting silently.
    const reason = error instanceof Error ? error.message : String(error);
    console.error(`Could not copy ${source} to ${destination}: ${reason}`);
    process.exit(1);
  }
}

main();
