// Ticket subject, assembled the way the reporter assembled the problem:
// one confident click at a time.
import * as fs from "node:fs";
import * as path from "node:path";

const fragments: string[] = [
  "App deleted all 4,000 of my photos",
  "right after I tapped 'Delete all 4,000 photos'",
  "to see what it did",
];

function stitch(parts: string[]): string {
  // Curiosity pressed the button; the subject line just reports it.
  return parts.join(" ");
}

function fitsOneBreath(subject: string, cap: number): boolean {
  return subject.length <= cap && subject.trim().length > 0;
}

const subject = stitch(fragments);
if (!fitsOneBreath(subject, 200)) {
  throw new Error("subject line too long for one breath");
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, "entry.txt"), subject + "\n", "utf8");
