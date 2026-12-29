// Button & Broom — Aurora Curling: dossier builder entry point.
// Run with Node 22+:  MAKEFUN_OUTPUT_DIR=out node main.ts
// Writes out/dossier.json (screenshots + source outline) for make.fun.
import { buildDossier } from './vendor/makefun-game.ts';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? 'out';

const dossier = buildDossier(root, {
  text_max_bytes: 512 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
});

mkdirSync(join(root, outDir), { recursive: true });
writeFileSync(join(root, outDir, 'dossier.json'), dossier);
console.log(`dossier written: ${dossier.length} bytes -> ${outDir}/dossier.json`);
