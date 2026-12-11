import test from 'node:test';
import assert from 'node:assert/strict';
import { parseTime, nightActive, nightLayers, hasNightLayers } from '../src/features/appearance/night.js';

test('parseTime accepts HH:MM only', () => {
  assert.equal(parseTime('22:00'), 1320);
  assert.equal(parseTime('7:05'), 425);
  assert.equal(parseTime('24:00'), null);
  assert.equal(parseTime('22:60'), null);
});

test('fixed windows may cross midnight and end is exclusive', () => {
  const at = (h, m) => new Date(2026, 0, 1, h, m);
  const opts = { schedule: 'fixed', from: '22:00', to: '07:00' };
  assert.equal(nightActive({ ...opts, now: at(23, 0) }), true);
  assert.equal(nightActive({ ...opts, now: at(6, 59) }), true);
  assert.equal(nightActive({ ...opts, now: at(7, 0) }), false);
  assert.equal(nightActive({ ...opts, now: at(12, 0) }), false);
});

test('off, system and fixed schedules resolve independently', () => {
  assert.equal(nightActive({ schedule: 'off' }), true);
  assert.equal(nightActive({ schedule: 'system', systemDark: true }), true);
  assert.equal(nightActive({ schedule: 'system', systemDark: false }), false);
});

test('equal and invalid windows are off', () => {
  assert.equal(nightActive({ schedule: 'fixed', from: '22:00', to: '22:00' }), false);
  assert.equal(nightActive({ schedule: 'fixed', from: '25:00', to: '07:00' }), false);
});

test('night layers cap at 80 percent and scale blue light by half', () => {
  assert.deepEqual(nightLayers({ dim: 100, blueLight: 100 }), {
    dim: { color: '#000000', opacity: 0.8 },
    blueLight: { color: '#ff9d3d', opacity: 0.4 },
  });
  assert.deepEqual(nightLayers({ dim: 0, blueLight: 0 }), { dim: null, blueLight: null });
});

test('idle layers are distinguishable from an inactive schedule', () => {
  assert.equal(hasNightLayers(nightLayers({ dim: 0, blueLight: 0 })), false);
  assert.equal(hasNightLayers(nightLayers({ dim: 10, blueLight: 0 })), true);
  assert.equal(hasNightLayers(nightLayers({ dim: 0, blueLight: 5 })), true);
});
