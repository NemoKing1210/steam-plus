import test from 'node:test';
import assert from 'node:assert/strict';
import { LOCALE_NATIVE_NAMES, SUPPORTED_LOCALES } from '../../src/i18n/meta.js';
import { assertLocaleParity, collectKeys, loadLocales } from '../lib/validate.js';
import { normalizeBasePath } from '../lib/config.js';

const localesDir = new URL('../src/locales/', import.meta.url);
const locales = loadLocales(localesDir);

test('all ten supported locales have a locale file', () => {
  assert.deepEqual(Object.keys(locales).sort(), [...SUPPORTED_LOCALES].sort());
});

test('every locale has exactly the English key set', () => {
  assertLocaleParity(locales);
});

test('locale names come from the userscript metadata', () => {
  for (const code of SUPPORTED_LOCALES) {
    assert.equal(locales[code].meta.name, LOCALE_NATIVE_NAMES[code]);
  }
});

test('every feature card anchors to its own docs section', () => {
  for (const [code, copy] of Object.entries(locales)) {
    for (const [key, card] of Object.entries(copy.landing.features.cards)) {
      assert.equal(card.anchor, key, `${code}: ${key}`);
    }
  }
});

test('updates copy is present in every locale', () => {
  for (const code of SUPPORTED_LOCALES) {
    for (const key of ['title', 'hint', 'upcoming', 'changelog', 'notesInEnglish']) {
      assert.equal(typeof locales[code].updates[key], 'string', `${code}: ${key}`);
      assert.ok(locales[code].updates[key].length > 0, `${code}: ${key}`);
    }
  }
});

test('parity reports a missing nested key', () => {
  const broken = { en: { a: { b: 'x' } }, ru: { a: {} } };
  assert.throws(() => assertLocaleParity(broken), /ru.*a\.b/);
  assert.deepEqual(collectKeys({ a: { b: 1 }, c: 2 }).sort(), ['a.b', 'c']);
});

test('base path normalization', () => {
  assert.equal(normalizeBasePath('steam-plus'), '/steam-plus/');
  assert.equal(normalizeBasePath('/steam-plus/'), '/steam-plus/');
  assert.equal(normalizeBasePath('/'), '/');
});
