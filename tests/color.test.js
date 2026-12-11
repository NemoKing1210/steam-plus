import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeHex, isLight, mixHex, rgba, contrastRatio, ensureContrast, bestTextColor,
} from '../src/utils/color.js';

test('normalizeHex accepts 3- and 6-digit hex with or without #', () => {
  assert.equal(normalizeHex('#ABC'), '#aabbcc');
  assert.equal(normalizeHex('66c0f4'), '#66c0f4');
  assert.equal(normalizeHex('nope', '#000000'), '#000000');
  assert.equal(normalizeHex(null), null);
});

test('isLight separates the dark Steam palette from light surfaces', () => {
  assert.equal(isLight('#ffffff'), true);
  assert.equal(isLight('#1b2838'), false);
  assert.equal(isLight('#808080'), false);
});

test('mixHex blends toward the second color', () => {
  assert.equal(mixHex('#000000', '#ffffff', 0.5), '#808080');
  assert.equal(mixHex('#ffffff', '#000000', 0), '#ffffff');
});

test('rgba renders a CSS alpha color', () => {
  assert.equal(rgba('#66c0f4', 0.5), 'rgba(102, 192, 244, 0.5)');
});

test('contrastRatio spans 1 to 21', () => {
  assert.equal(contrastRatio('#ffffff', '#000000'), 21);
  assert.equal(contrastRatio('#66c0f4', '#66c0f4'), 1);
});

test('ensureContrast reaches the requested ratio', () => {
  const fixed = ensureContrast('#ffff00', '#ffffff', 4.5);
  assert.ok(contrastRatio(fixed, '#ffffff') >= 4.5);
});

test('bestTextColor picks the readable candidate', () => {
  assert.equal(bestTextColor('#1b2838', ['#ffffff', '#0f1419'], 3), '#ffffff');
  assert.equal(bestTextColor('#f7f9fb', ['#ffffff', '#0f1419'], 3), '#0f1419');
});
