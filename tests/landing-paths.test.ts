/**
 * Landing-layer trailing-slash contract. Forks that removed the landing
 * layer skip this suite — the routes and landingPath() helper are gone.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { handbookPath } from '~/lib/handbook';
import { tutorialPath } from '~/lib/landing-tutorials';
import { hasLandingLayer } from './demo-template';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function landingRouteFiles(): string[] {
  const files: string[] = [];
  const walk = (dir: string) => {
    if (!existsSync(dir)) return;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.astro')) files.push(full);
    }
  };
  walk(join(root, 'src/pages/landing'));
  walk(join(root, 'src/pages/zh/landing'));
  if (existsSync(join(root, 'src/pages/landing.astro'))) files.push(join(root, 'src/pages/landing.astro'));
  if (existsSync(join(root, 'src/pages/zh/landing.astro'))) files.push(join(root, 'src/pages/zh/landing.astro'));
  return files;
}

describe.skipIf(!hasLandingLayer)('landing layer trailing-slash contract', () => {
  test('the route sweep actually finds the landing files (no silent empty scan)', () => {
    expect(landingRouteFiles().length).toBeGreaterThanOrEqual(14);
  });

  test('landingPath() ends with "/" for both locales (logo href + toggle fallback)', () => {
    const src = readFileSync(join(root, 'src/config/landing.ts'), 'utf8');
    expect(src).toContain("'/landing/'");
    expect(src).toContain("'/zh/landing/'");
  });

  test('handbookPath() (docs hreflang/toggle source) ends with "/"', () => {
    expect(handbookPath('en', '', true)).toBe('/landing/docs/');
    expect(handbookPath('en', 'weekly-ops')).toBe('/landing/docs/weekly-ops/');
    expect(handbookPath('zh', 'weekly-ops')).toBe('/zh/landing/docs/weekly-ops/');
  });

  test('tutorialPath() (tutorials hreflang/toggle source) ends with "/"', () => {
    expect(tutorialPath('en', '', true)).toBe('/landing/tutorials/');
    expect(tutorialPath('en', 'build-a-game-codes-site')).toBe(
      '/landing/tutorials/build-a-game-codes-site/',
    );
    expect(tutorialPath('zh', 'build-a-game-codes-site')).toBe(
      '/zh/landing/tutorials/build-a-game-codes-site/',
    );
    expect(tutorialPath('zh', '', true)).toBe('/zh/landing/tutorials/');
  });

  test('each of the six alternates-bearing landing pages pins its hreflang pair WITH trailing slashes', () => {
    const expected: Array<[string, string, string]> = [
      ['src/pages/landing.astro', '/landing/', '/zh/landing/'],
      ['src/pages/zh/landing.astro', '/landing/', '/zh/landing/'],
      ['src/pages/landing/comparison.astro', '/landing/comparison/', '/zh/landing/comparison/'],
      ['src/pages/zh/landing/comparison.astro', '/landing/comparison/', '/zh/landing/comparison/'],
      ['src/pages/landing/community.astro', '/landing/community/', '/zh/landing/community/'],
      ['src/pages/zh/landing/community.astro', '/landing/community/', '/zh/landing/community/'],
      ['src/pages/landing/tutorials.astro', '/landing/tutorials/', '/zh/landing/tutorials/'],
      ['src/pages/zh/landing/tutorials.astro', '/landing/tutorials/', '/zh/landing/tutorials/'],
    ];
    for (const [rel, enPath, zhPath] of expected) {
      const src = readFileSync(join(root, rel), 'utf8');
      expect(src, `${rel}: missing slashed en hreflang`).toContain(`href: \`\${siteUrl}${enPath}\``);
      expect(src, `${rel}: missing slashed zh hreflang`).toContain(`href: \`\${siteUrl}${zhPath}\``);
    }
  });
});
