// Granite & Ice — hand-in script for the make.fun curling bounty.
// (v2 resubmission: same hand-in contract as v1; the game itself was
// polished — drawn icons instead of emoji, clearer HUD, extra-end rule.
// This script still writes only into the output folder, never into the
// repo directory it lives in, so a read-only checkout is fine.)
//
// What this file does, in plain terms: the playable game already sits
// next to this script as a static site under game/, with preview
// pictures under screenshots/. When the platform runs this entry point
// (Node 22, nothing to install), it expects a tidy parcel in the output
// folder: the game, the pictures, and a dossier.json describing them.
// So this script copies those two folders across and then asks the
// vendored helper to build the dossier, writing whatever it returns.
//
// The size/count limits below are the bounty's caps. They are handed to
// the helper up front so an oversized parcel is refused here, with a
// readable reason, instead of failing silently further downstream.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

// Everything is anchored to this file's own folder, not the caller's
// working directory, so the script behaves the same wherever it is
// launched from.
const here = dirname(fileURLToPath(import.meta.url));
const gameDir = join(here, "game");
const screenshotsDir = join(here, "screenshots");

// The platform tells us where the parcel goes; /output is the fallback
// when it does not.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Bounty limits: how much text, how many/big screenshots, and how large
// the game folder may be in files, total bytes, and path length.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyFolder(from: string, to: string): void {
  if (!existsSync(from)) return;
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function main(): void {
  // No game, no parcel: stop early with a message that names the
  // missing folder instead of shipping an empty output directory.
  if (!existsSync(gameDir)) {
    throw new Error(`Cannot hand in Granite & Ice: game folder not found at ${gameDir}`);
  }

  // The bounty wants a small set of preview pictures. Warn (but still
  // proceed) when the count looks off, so it can be fixed before the
  // dossier helper refuses the parcel outright.
  const shotCount = existsSync(screenshotsDir)
    ? readdirSync(screenshotsDir).filter((name) => !name.startsWith(".")).length
    : 0;
  if (shotCount < 3 || shotCount > caps.screenshots.max) {
    console.warn(
      `Warning: screenshots/ holds ${shotCount} file(s); expected 3-${caps.screenshots.max}.`,
    );
  }

  mkdirSync(outputDir, { recursive: true });

  // Ship the game and its preview pictures exactly as they are on disk.
  copyFolder(gameDir, join(outputDir, "game"));
  copyFolder(screenshotsDir, join(outputDir, "screenshots"));

  // Build the dossier against the copied parcel and store it alongside.
  // The helper returns ready-made JSON text, so dossier.json is just
  // that text written to disk as-is.
  writeFileSync(join(outputDir, "dossier.json"), buildDossier(outputDir, caps));

  console.log(
    `Granite & Ice parcel ready in ${outputDir}: game/, screenshots/, dossier.json`,
  );
}

try {
  main();
} catch (error) {
  if (error instanceof DossierError) {
    // A refusal means the parcel broke a bounty rule (too big, too many
    // pictures, ...). Say so plainly and fail the run.
    console.error(`Dossier refused: ${error.message}`);
  } else {
    console.error(error);
  }
  process.exitCode = 1;
}
