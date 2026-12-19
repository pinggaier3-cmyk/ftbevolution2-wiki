/**
 * Community digest contract — landing-layer only. Forks that removed the
 * landing page skip this suite.
 */
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const digestPath = join(root, 'src/components/landing/community-digest.json');

describe.skipIf(!existsSync(digestPath))('community digest contract', () => {
  test('digest file exists on the demo landing layer', () => {
    expect(existsSync(digestPath)).toBe(true);
  });
});
