import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../src/features/appearance/index.js', import.meta.url), 'utf8');
const backupSource = readFileSync(
  new URL('../src/features/settings/tabs/backup.js', import.meta.url),
  'utf8',
);

test('appearance reapplies after a region rewrite and on settings changes', () => {
  assert.match(source, /on\('settings:appearance'/);
  assert.match(source, /on\('region:injected'/);
  assert.match(source, /watchStoreNavigation/);
});

test('an imported backup applies the appearance section live', () => {
  assert.match(backupSource, /emit\('settings:appearance'\)/);
});
