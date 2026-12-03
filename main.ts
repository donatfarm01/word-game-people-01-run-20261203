// Wordwell entrypoint (Node 22, standard library only).
// Hands the game in: copies game/ and screenshots/ from beside this file to
// /output and writes /output/dossier.json with the vendored make.fun library.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Clean only the contents we own inside the output dir. /output itself is a
// mount point in the grader: never remove, rename or chmod it.
mkdirSync(out, { recursive: true });
for (const name of ['game', 'screenshots', 'dossier.json']) {
  const target = join(out, name);
  if (existsSync(target)) rmSync(target, { recursive: true, force: true });
}
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.'));
  const gameFiles = countFiles(join(out, 'game'));
  console.log(
    `Wordwell handed in: ${gameFiles.count} game file(s) (${gameFiles.bytes} bytes), ` +
    `${shots.length} screenshot(s), dossier.json written.`,
  );
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  for (const line of localRefusals(out)) console.error(`  ${line}`);
  process.exitCode = 1;
}

// Count the plain files under a directory, recursively, with their total bytes.
function countFiles(dir: string): { count: number; bytes: number } {
  let count = 0;
  let bytes = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = countFiles(path);
      count += sub.count;
      bytes += sub.bytes;
    } else if (entry.isFile()) {
      count += 1;
      bytes += statSync(path).size;
    }
  }
  return { count, bytes };
}

// A short local pre-check, so a refusal is readable before submission.
// buildDossier stops at its first refusal; this lists the obvious ones.
function localRefusals(dir: string): string[] {
  const found: string[] = [];
  const gameDir = join(dir, 'game');
  if (!existsSync(gameDir) || !statSync(gameDir).isDirectory()) {
    found.push('dossier: game/ is missing or not a directory');
    return found;
  }
  const index = join(gameDir, 'index.html');
  if (!existsSync(index)) found.push('dossier: game/index.html is missing');
  else if (statSync(index).size > 1048576) found.push('dossier cap: game/index.html is over 1 MiB');
  const shotsDir = join(dir, 'screenshots');
  if (!existsSync(shotsDir)) {
    found.push('dossier: screenshots/ is missing');
  } else {
    const shots = readdirSync(shotsDir).filter((n) => !n.startsWith('.')).sort();
    if (shots.length === 0) found.push('dossier: screenshots/ holds no image');
    if (shots.length > 4) found.push(`dossier cap: screenshots/ has ${shots.length} files (max 4)`);
    for (const name of shots) {
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
        found.push(`dossier: screenshots/${name}: bad name (letters, digits and . _ -)`);
      }
      if (statSync(join(shotsDir, name)).size > 262144) {
        found.push(`dossier cap: screenshots/${name} is over 256 KiB`);
      }
    }
  }
  return found;
}
