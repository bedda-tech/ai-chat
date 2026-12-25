import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

// Every bedda.ai/images/* URL referenced from app/ must exist in public/ and be a PNG/JPEG.
function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const re = /https:\/\/(?:www\.)?bedda\.ai(\/images\/[^"'`\s)]+\.(?:png|jpe?g))/g;
let checked = 0;
for (const file of walk("app").filter((f) => /\.(tsx?|jsx?)$/.test(f))) {
  for (const m of readFileSync(file, "utf8").matchAll(re)) {
    const path = join("public", m[1]);
    assert.ok(existsSync(path), `${file} references missing image ${m[1]}`);
    const head = readFileSync(path).subarray(0, 4).toString("hex");
    assert.ok(head === "89504e47" || head.startsWith("ffd8"), `${path} is not an image`);
    checked++;
  }
}
assert.ok(checked > 0, "expected at least one og:image reference");
console.log(`og-images: ${checked} references OK`);
