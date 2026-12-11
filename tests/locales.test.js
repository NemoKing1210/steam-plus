import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'src/i18n/locales';
const files = readdirSync(dir).filter((f) => f.endsWith('.js') && f !== 'index.js').sort();
const keysOf = (file) => [...readFileSync(join(dir, file), 'utf8').matchAll(/^\s*'([^']+)':/gm)]
  .map((match) => match[1]);

test('all ten locales share one key order', () => {
  assert.equal(files.length, 10);
  const base = keysOf('en.js');
  assert.equal(new Set(base).size, base.length, 'no duplicate keys');
  for (const file of files) assert.deepEqual(keysOf(file), base, file);
});

test('the panel keys exist and the retired keys are gone', () => {
  const keys = keysOf('en.js');
  for (const key of [
    'panel.search', 'panel.searchPlaceholder', 'panel.searchEmpty',
    'panel.searchEmptyHint', 'panel.searchClear', 'panel.searchResults',
    'panel.livePreview', 'panel.appliesOnSave', 'panel.unsavedChanges',
    'panel.noChanges', 'panel.previewTitle', 'panel.previewHint',
    'panel.previewCollapse', 'panel.previewExpand', 'panel.resize',
    'panel.groupSettings', 'panel.groupSystem', 'panel.onSaveNetwork',
    'panel.onSaveReload',
  ]) assert.ok(keys.includes(key), key);
  assert.ok(!keys.includes('panel.subtitle'));
  assert.ok(!keys.includes('panel.back'));
  assert.ok(!keys.includes('panel.previewShow'));
  assert.ok(!keys.includes('panel.previewHide'));
});

test('the appearance page keys exist', () => {
  const keys = keysOf('en.js');
  for (const key of [
    'tab.appearance', 'appearance.enabled', 'appearance.accent',
    'appearance.nightWindowHint', 'appearance.demoOff',
  ]) assert.ok(keys.includes(key), key);
});
