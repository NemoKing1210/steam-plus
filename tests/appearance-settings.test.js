import test from 'node:test';
import assert from 'node:assert/strict';

function load() {
  globalThis.GM_getValue = () => undefined;
  globalThis.GM_setValue = () => {};
  return import('../src/core/settings.js');
}

test('appearance defaults match the design', async () => {
  const mod = await load();
  const a = mod.normalizeSettings({}).appearance;
  assert.equal(a.enabled, true);
  assert.equal(a.theme, 'auto');
  assert.equal(a.accent, '#66c0f4');
  assert.equal(a.background, 'theme');
  assert.equal(a.font, 'default');
  assert.equal(a.siteSkin, false);
  assert.equal(a.dim, 0);
  assert.equal(a.nightSchedule, 'off');
  assert.equal(a.nightFrom, '22:00');
});

test('invalid appearance values fall back and strengths clamp', async () => {
  const mod = await load();
  const a = mod.normalizeSettings({
    appearance: {
      theme: 'neon', background: 'glass', font: 'comic',
      accent: 'red', backgroundCustom: '#GGG',
      fontCustom: 'Arial; background: red',
      dim: 999, blueLight: -5, nightSchedule: 'sunset',
      nightFrom: '25:00', nightTo: '7:5',
    },
  }).appearance;
  assert.equal(a.theme, 'auto');
  assert.equal(a.background, 'theme');
  assert.equal(a.font, 'default');
  assert.equal(a.accent, '#66c0f4');
  assert.equal(a.backgroundCustom, '#1b2838');
  assert.equal(a.fontCustom, '');
  assert.equal(a.dim, 80);
  assert.equal(a.blueLight, 0);
  assert.equal(a.nightSchedule, 'off');
  assert.equal(a.nightFrom, '22:00');
  assert.equal(a.nightTo, '07:00');
});

test('hex and time values normalize', async () => {
  const mod = await load();
  const a = mod.normalizeSettings({
    appearance: { accent: 'ABC', backgroundCustom: '#ABCDEF', nightFrom: '7:05', nightTo: '23:59' },
  }).appearance;
  assert.equal(a.accent, '#aabbcc');
  assert.equal(a.backgroundCustom, '#abcdef');
  assert.equal(a.nightFrom, '07:05');
  assert.equal(a.nightTo, '23:59');
});
