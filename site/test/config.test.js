import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASE_PATH,
  BLOB_BASE,
  RAW_INSTALL_URL,
  REPO_URL,
  normalizeBasePath,
} from '../lib/config.js';

test('base path normalization', () => {
  assert.equal(normalizeBasePath('steam-plus'), '/steam-plus/');
  assert.equal(normalizeBasePath('/steam-plus/'), '/steam-plus/');
  assert.equal(normalizeBasePath('/'), '/');
  assert.equal(normalizeBasePath(''), '/');
});

test('URLs point at Steam Plus', () => {
  assert.equal(REPO_URL, 'https://github.com/NemoKing1210/steam-plus');
  assert.equal(
    RAW_INSTALL_URL,
    'https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/steam-plus.user.js',
  );
  assert.equal(BLOB_BASE, 'https://github.com/NemoKing1210/steam-plus/blob/main');
  assert.equal(BASE_PATH, '/steam-plus/');
});
