import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidFont, resolveFont, ACCENT_PRESETS } from '../src/features/appearance/config.js';

test('custom font values reject declarations', () => {
  assert.equal(isValidFont('"Noto Sans", Arial, sans-serif'), true);
  assert.equal(isValidFont('Arial; background: red'), false);
  assert.equal(isValidFont('url(https://example.com/font.woff2)'), false);
  assert.equal(isValidFont(''), false);
});

test('resolveFont falls back to Motiva Sans', () => {
  assert.match(resolveFont('default'), /Motiva Sans/);
  assert.match(resolveFont('custom', 'Georgia, serif'), /Georgia/);
  assert.match(resolveFont('custom', 'bad;'), /Motiva Sans/);
});

test('nine accent presets are registered', () => {
  assert.equal(ACCENT_PRESETS.length, 9);
  assert.equal(ACCENT_PRESETS[0].color, '#66c0f4');
});
