import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import site from '../src/_data/site.js';

const read = (path) =>
  readFileSync(fileURLToPath(new URL(`../src/${path}`, import.meta.url)), 'utf8');

test('site data exposes ten locales and Steam Plus URLs', () => {
  assert.equal(site.locales.length, 10);
  assert.equal(site.basePath, '/steam-plus/');
  assert.equal(site.version, JSON.parse(readFileSync(
    fileURLToPath(new URL('../../package.json', import.meta.url)),
    'utf8',
  )).version);
  assert.match(site.rawInstallUrl, /steam-plus\.user\.js$/);
  assert.equal(Object.keys(site.family).length, 5);
});

test('the stylesheet uses the Steam dark palette and no X blue', () => {
  const css = read('assets/styles.css');
  for (const value of [
    '#1b2838', '#16202d', '#171a21', '#0e141b',
    '#66c0f4', '#417a9b', '#c7d5e0', '#8f98a0', '#a4d007', '#d94126',
    'Motiva Sans',
  ]) {
    assert.ok(css.includes(value), value);
  }
  assert.ok(!css.includes('#1d9bf0'), 'X blue must not appear');
  assert.ok(/@media \(max-width: 900px\)/.test(css), 'mobile breakpoint');
  assert.ok(/prefers-reduced-motion/.test(css), 'reduced motion');
});

test('the base layout carries metadata, language alternates and the skip link', () => {
  const layout = read('_includes/layouts/base.njk');
  for (const needle of [
    'rel="canonical"',
    'hreflang',
    'og:image',
    'twitter:card',
    'skip-link',
    "{{ site.assetVersion }}",
    'partials/header.njk',
    'partials/footer.njk',
  ]) {
    assert.ok(layout.includes(needle), needle);
  }
});
