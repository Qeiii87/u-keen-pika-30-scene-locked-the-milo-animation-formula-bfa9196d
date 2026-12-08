// Scene-Locked: The Milo Animation Formula
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: the same bytes on every run. No dependencies, Node 22.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The formula: prompt template + character lock + workflow + tool chain,
// applied scene by scene to Milo the Orange Cat and the Rain Lantern.
const ENTRY = `MILO LOCK FORMULA
LOCK (paste verbatim in every prompt): Milo, orange tabby, cream belly, white chest patch, green eyes, pink nose, blue raincoat, brass bell collar; head:body 1:2. Never reword.
TEMPLATE: [LOCK]+[SCENE]+[ACTION]+[CAMERA]+[LIGHT]+[SOUND]. Style: soft 3D, teal rainy night, amber lantern glow, 16:9, 24fps.
FLOW: 1) Ref sheet: 4 angles + expressions, seed 42. 2) Keyframes first; lock best Milo. 3) Img-to-video per scene, same seed, denoise .55, CFG 7. 4) Upscale 1080p, LUT "Rain Teal-Amber". 5) Sound bed every scene: rain -18dB + lantern hum 220Hz -24dB, one narrator voice. 6) Reject shots where bell, coat or eyes drift; regenerate seed+1.
SCENES: S1 rainy street, Milo under awning, wide, rain. S2 follows lantern light, dolly-in. S3 lifts lantern, close-up, glow warms his face, hum swells. S4 walks home, lantern lights path, wide, rain fades, hum becomes a chime.
TOOLS: Midjourney v6 (style ref), Runway Gen-4, Topaz Video AI, DaVinci Resolve, ElevenLabs (one voice).`;

function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
  // MAKEFUN_OUTPUT_DIR names a directory; the file is always entry.txt.
  return dir.endsWith("entry.txt") ? dirname(dir) : dir;
}

function validateEntry(text: string): void {
  const len = text.length;
  if (len < 1 || len > 1000) {
    throw new Error(`entry must be 1-1000 chars, got ${len}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // The formula must carry every part the brief asks for.
  const required = ["LOCK", "TEMPLATE", "FLOW", "SCENES", "TOOLS", "Milo", "lantern"];
  for (const part of required) {
    if (!text.includes(part)) {
      throw new Error(`entry is missing required part: ${part}`);
    }
  }
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Resolve repo-relative paths via import.meta.url, never cwd-relative paths:
  // the grader runs `node /bot/main.ts` with cwd `/`.
  void fileURLToPath(new URL("./main.ts", import.meta.url));
  writeFileSync(outPath, ENTRY, "utf8");
}

main();
