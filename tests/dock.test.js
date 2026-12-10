import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampDockWidth, dockOffset, isFullDock, isCompactDock, DOCK_FULL,
} from '../src/features/settings/dock.js';

test('clamps the rail to the page minimum at fixed widths', () => {
  assert.equal(DOCK_FULL, 1136);
  assert.equal(clampDockWidth(620, 1920), 620);
  assert.equal(clampDockWidth(900, 1920), 800);
  assert.equal(clampDockWidth(620, 1366), 590);
  assert.equal(clampDockWidth(620, 1280), 504);
  assert.equal(clampDockWidth(620, 1140), 364);
  assert.equal(clampDockWidth(620, 1135), 360);
});

test('falls back to the default for empty values', () => {
  assert.equal(clampDockWidth('', 1920), 620);
  assert.equal(clampDockWidth(null, 0), 620);
});

test('full mode starts below the dock threshold and pushes nothing', () => {
  assert.equal(isFullDock(1135), true);
  assert.equal(isFullDock(1136), false);
  assert.equal(dockOffset(360, 1136), 376);
  assert.equal(dockOffset(620, 1135), 0);
  assert.equal(dockOffset(620, 1920), 636);
});

test('compact mode drops labels below 470 or in full mode', () => {
  assert.equal(isCompactDock(469, 1920), true);
  assert.equal(isCompactDock(470, 1920), false);
  assert.equal(isCompactDock(800, 1135), true);
});
