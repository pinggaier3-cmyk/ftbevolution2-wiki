import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

/** True only while this repo is still the Anvil Quest demo template. */
export const isDemoTemplate = (() => {
  const site = readFileSync(join(root, 'src/config/site.ts'), 'utf8');
  return /name:\s*['"]Anvil Quest Wiki['"]/.test(site) && /domain:\s*['"]anvil\.wiki['"]/.test(site);
})();

export const hasLandingLayer = (() => {
  try {
    readFileSync(join(root, 'src/config/landing.ts'), 'utf8');
    return true;
  } catch {
    return false;
  }
})();
