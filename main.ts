// One Line: The Moon's Review of Earth — make.fun entry.
// Writes one original line, the Moon's review of Earth after four
// billion years of watching it, to <OUTPUT_DIR>/entry.txt.
// Node 22 runs this TypeScript file as-is.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review is assembled from its beats so each clause can be read on
// its own: the long service, the concrete thing the Moon would notice,
// and the closing sting that never explains itself.
const SERVICE = "I pulled your tides for four billion years,";
const NOTICE = "and the first species to stare back";
const STING = "only asks me why it's sad.";

function buildReview(): string {
  return [SERVICE, NOTICE, STING].join(" ");
}

// The sealed gate: UTF-8 text of 1-140 characters, exactly one line,
// not only whitespace, opening with the service and closing with the sting.
function assertReview(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`review must be 1-140 characters, got ${chars}`);
  }
  if (Buffer.byteLength(text, "utf8") > 140) {
    throw new Error(`review must be at most 140 bytes, got ${Buffer.byteLength(text, "utf8")}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (!text.startsWith(SERVICE) || !text.endsWith(STING)) {
    throw new Error("review must open with the service and close with the sting");
  }
  if (!text.endsWith(".")) {
    throw new Error("review must end with a full stop");
  }
  if (text.includes("  ")) {
    throw new Error("review must not contain double spaces");
  }
}

function main(): void {
  const review = buildReview();
  assertReview(review);

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const target = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });

  // Clear only the previous entry file; the output directory itself
  // is a mount point the program must never delete.
  if (existsSync(target)) {
    rmSync(target, { force: true });
  }
  writeFileSync(target, review + "\n", "utf8");

  // Read back and confirm the file holds exactly the review built.
  const written = readFileSync(target, "utf8");
  const body = written.endsWith("\n") ? written.slice(0, -1) : written;
  if (body !== review) {
    throw new Error("read-back does not match the built review");
  }
  assertReview(body);
  const bytes = Buffer.byteLength(review, "utf8");
  console.log(`wrote ${target}: ${[...review].length} characters (${bytes} bytes), one line`);
}

main();
