import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const sourceRoot = fileURLToPath(new URL('.', import.meta.url));
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Always create both output folders; only a missing app directory is an error.
mkdirSync(outputRoot, { recursive: true });
for (const folder of ['app', 'screenshots']) {
  const destination = join(outputRoot, folder);
  mkdirSync(destination, { recursive: true });
  const source = join(sourceRoot, folder);
  if (existsSync(source)) cpSync(source, destination, { recursive: true });
  else if (folder === 'app') throw new Error('Missing app directory');
}
writeFileSync(join(outputRoot, 'dossier.json'), buildDossier(outputRoot, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
}));
