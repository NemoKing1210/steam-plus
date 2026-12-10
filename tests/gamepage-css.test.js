import test from 'node:test';
import assert from 'node:assert/strict';
import { buildGamepageCss } from '../src/features/gamepage/blocks.js';

test('hidden blocks emit a display-none rule and untouched blocks do not', () => {
  const css = buildGamepageCss({ media: true, sysreq: false }, {});
  assert.match(css, /#game_highlights \{ display: none !important; \}/);
  assert.doesNotMatch(css, /#game_area_purchase/);
});

test('hidden wins over compact for the same block', () => {
  const css = buildGamepageCss({ earlyaccess: true }, { earlyaccess: true });
  assert.match(css, /#earlyAccessHeader \{ display: none !important; \}/);
  assert.doesNotMatch(css, /#earlyAccessHeader #earlyAccessBody/);
});

test('compact rules slim only the blocks that are not hidden', () => {
  const css = buildGamepageCss({}, { earlyaccess: true });
  assert.match(css, /#earlyAccessHeader #earlyAccessBody/);
  assert.doesNotMatch(css, /#earlyAccessHeader \{ display: none/);
});

test('a skipped block keeps its natural display while other rules stay', () => {
  const css = buildGamepageCss({ media: true, purchase: true }, {}, new Set(['media']));
  assert.doesNotMatch(css, /#game_highlights/);
  assert.match(css, /#game_area_purchase \{ display: none !important; \}/);
});

test('nothing hidden or skipped produces an empty stylesheet', () => {
  assert.equal(buildGamepageCss({}, {}, new Set(['media'])), '');
});
