import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeSearchText, tokenize, searchEntries,
} from '../src/features/settings/search-index.js';

const entries = [
  { pageId: 'translation', findId: '1', label: 'Target language', hint: 'Language to translate content into.', section: 'Behavior', pageTitle: 'Translation' },
  { pageId: 'prices', findId: '2', label: 'Sort rows', hint: 'Cheapest first.', section: 'Comparison block', pageTitle: 'Prices' },
  { pageId: 'general', findId: '3', label: 'Übersetzung', hint: '', section: '', pageTitle: 'General' },
];

test('normalizes case, diacritics and whitespace', () => {
  assert.equal(normalizeSearchText('  Über   SETZUNG '), 'ubersetzung');
});

test('requires every token to match label, hint, section or page', () => {
  assert.deepEqual(tokenize('target lang'), ['target', 'lang']);
  assert.deepEqual(searchEntries(entries, 'target lang').map((e) => e.findId), ['1']);
  assert.deepEqual(searchEntries(entries, 'ubersetzung').map((e) => e.findId), ['3']);
  assert.deepEqual(searchEntries(entries, 'prices').map((e) => e.findId), ['2']);
  assert.deepEqual(searchEntries(entries, ''), []);
});

test('caps the result list', () => {
  assert.equal(searchEntries(entries, 'e', 2).length, 2);
});
