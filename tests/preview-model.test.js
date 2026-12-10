import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PREVIEW_ON_SAVE, applySafePreview, changedSections, isOnSavePath,
} from '../src/features/settings/preview-model.js';

const baseline = {
  translation: { provider: 'google-free', targetLanguage: 'auto', display: 'below', enabled: true },
  prices: {
    enabled: true, autoLoad: true, regions: ['US'], convertTo: 'auto', fxTtl: 86400000,
    position: 'purchase', sort: 'custom', collapsed: true,
  },
  dlc: { enabled: true, collapsed: true, sort: 'missing' },
  links: { enabled: true, items: [] },
  region: { mode: 'auto', searchMaxRows: 6 },
};

const draft = {
  translation: { provider: 'other', targetLanguage: 'fr', display: 'replace', enabled: false },
  prices: {
    enabled: false, autoLoad: false, regions: ['JP'], convertTo: 'USD', fxTtl: 3600000,
    position: 'sidebar', sort: 'priceAsc', collapsed: false,
  },
  dlc: { enabled: false, collapsed: false, sort: 'store' },
  links: { enabled: false, items: [] },
  region: { mode: 'manual', searchMaxRows: 12 },
};

test('on-save paths keep the baseline and live paths take the draft', () => {
  const safe = applySafePreview(draft, baseline);
  assert.notEqual(safe, draft);
  assert.deepEqual(safe.translation, {
    provider: 'google-free', targetLanguage: 'auto', display: 'replace', enabled: false,
  });
  assert.deepEqual(safe.prices, {
    enabled: true, autoLoad: true, regions: ['US'], convertTo: 'auto', fxTtl: 86400000,
    position: 'sidebar', sort: 'priceAsc', collapsed: false,
  });
  assert.equal(safe.dlc.enabled, true);
  assert.equal(safe.dlc.collapsed, false);
  assert.equal(safe.dlc.sort, 'store');
  assert.equal(safe.links.enabled, false);
  assert.deepEqual(safe.region, baseline.region);
  assert.equal(draft.prices.position, 'sidebar', 'the draft is not mutated');
});

test('region and the listed fields are on-save paths', () => {
  assert.equal(isOnSavePath('region'), true);
  assert.equal(isOnSavePath('region.mode'), true);
  assert.equal(isOnSavePath('prices.enabled'), true);
  assert.equal(isOnSavePath('prices.position'), false);
  assert.deepEqual(PREVIEW_ON_SAVE, [
    'translation.provider', 'translation.targetLanguage',
    'prices.enabled', 'prices.autoLoad', 'prices.regions', 'prices.convertTo', 'prices.fxTtl',
    'dlc.enabled', 'region',
  ]);
});

test('changedSections reports changed top-level sections only', () => {
  assert.deepEqual(changedSections(draft, { ...draft }), []);
  assert.deepEqual(changedSections({ ...draft, prices: baseline.prices }, draft), ['prices']);
});
