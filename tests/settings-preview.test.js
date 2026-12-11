import test from 'node:test';
import assert from 'node:assert/strict';

function fresh(moduleCase, store = {}) {
  globalThis.GM_getValue = (key, fallback) => (key in store ? store[key] : fallback);
  globalThis.GM_setValue = (key, value) => { store[key] = value; };
  return import(`../src/core/settings.js?case=${moduleCase}`);
}

test('defaults load and preview is separate from saved', async () => {
  const mod = await fresh('layers');
  const saved = mod.getSavedSettings();
  const draft = mod.snapshotSettings();
  draft.prices.position = 'sidebar';
  draft.region.mode = 'manual';
  mod.beginSettingsPreview();
  mod.setSettingsPreview(draft);
  assert.equal(mod.isPreviewing(), true);
  assert.equal(mod.getSettings().prices.position, 'sidebar');
  assert.equal(mod.getSavedSettings().prices.position, saved.prices.position);
  assert.equal(mod.getSavedSettings().region.mode, 'auto');
  mod.endSettingsPreview();
  assert.equal(mod.isPreviewing(), false);
  assert.equal(mod.getSettings().prices.position, saved.prices.position);
});

test('saveSettings writes the saved layer and patches the active preview', async () => {
  const store = {};
  const mod = await fresh('save', store);
  const draft = mod.snapshotSettings();
  draft.prices.position = 'sidebar';
  mod.beginSettingsPreview();
  mod.setSettingsPreview(draft);

  let notified = null;
  const off = mod.onSettingsSaved((next, patch) => { notified = { next, patch }; });
  mod.saveSettings({ region: { searchMaxRows: 9 } });
  off();

  assert.equal(mod.getSavedSettings().region.searchMaxRows, 9);
  assert.equal(mod.getSavedSettings().region.mode, 'auto', 'partial patches keep siblings');
  assert.equal(mod.getSettings().region.searchMaxRows, 9, 'the preview sees the persisted change');
  assert.equal(mod.getSettings().prices.position, 'sidebar', 'the draft is still previewed');
  assert.equal(notified.patch.region.searchMaxRows, 9);
  assert.equal(store.sp_settings_v1.region.searchMaxRows, 9);
});

test('normalization still guards every value', async () => {
  const mod = await fresh('normalize');
  const next = mod.setSettingsPreview({
    ...mod.snapshotSettings(),
    translation: { trigger: 'nonsense', display: 'nonsense', targetLanguage: '???' },
  });
  assert.equal(next.translation.trigger, 'manual');
  assert.equal(next.translation.display, 'below');
  assert.equal(next.translation.targetLanguage, 'auto');
});

test('cancelling a preview restores the saved appearance', async () => {
  const mod = await fresh('appearance-layer');
  const saved = mod.getSavedSettings().appearance.accent;
  const draft = mod.snapshotSettings();
  draft.appearance.accent = '#ff0033';
  mod.beginSettingsPreview();
  mod.setSettingsPreview(draft);
  assert.equal(mod.getSettings().appearance.accent, '#ff0033');
  mod.endSettingsPreview();
  assert.equal(mod.getSettings().appearance.accent, saved);
});
