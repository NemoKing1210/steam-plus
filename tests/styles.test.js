import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/app.css', import.meta.url), 'utf8');

function block(selector) {
  const pattern = new RegExp(
    `(?:^|\\n)${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\{\\n([\\s\\S]*?)\\n\\}`,
  );
  const match = css.match(pattern);
  assert.ok(match, `missing rule ${selector}`);
  return match[1];
}

/**
 * `scrollLock.js` pins the page by adding `sp-modal-open`; without the rules
 * the class does nothing and modal overlays scroll the Steam page behind them.
 */
test('the modal scroll lock pins the page', () => {
  assert.match(css, /html\.sp-modal-open,\s*\nhtml\.sp-modal-open body \{[^}]*overflow: hidden/s);
  assert.match(css, /html\.sp-modal-open body \{[^}]*position: fixed/s);
});

/**
 * The preview board collapses to its caption row: the body hides, the
 * header (and with it the expand control) stays.
 */
test('the collapsed preview keeps its header and hides the board', () => {
  assert.match(css, /\.sp-panel__preview\.is-collapsed \.sp-panel__preview-body \{[^}]*display: none/s);
  assert.doesNotMatch(css, /\.sp-panel__preview\.is-collapsed \.sp-panel__preview-head\s*\{[^}]*display: none/s);
});

/**
 * Collapsed, the block is only the caption row: the head's own bottom margin
 * would leave an empty strip above the collapsed block's edge.
 */
test('the collapsed preview drops the caption bottom margin', () => {
  assert.match(css, /\.sp-panel__preview\.is-collapsed \.sp-panel__preview-head \{[^}]*margin-bottom: 0/s);
});

/**
 * Hovering a game-page control outlines the real block; a block that the
 * draft hides is revealed with the warning tone so it never reads as a
 * visible block.
 */
test('the live page spotlight uses the accent and warning tones', () => {
  assert.match(css, /\.sp-live-spotlight \{[^}]*outline: 2px solid var\(--sp-accent\) !important/s);
  assert.match(css, /\.sp-live-spotlight--revealed \{[^}]*outline-color: var\(--sp-warning\) !important/s);
});

test('the spotlight tag sits below the settings dock', () => {
  const dockZ = Number(css.match(/\.sp-panel-dock \{[^}]*?z-index: (\d+)/s)?.[1]);
  const tagZ = Number(css.match(/\.sp-live-spotlight__tag \{[^}]*?z-index: (\d+)/s)?.[1]);
  assert.ok(Number.isFinite(dockZ) && Number.isFinite(tagZ));
  assert.ok(tagZ < dockZ);
});

test('the spotlight scrim dims and blurs the rest of the page below the tag', () => {
  const scrimZ = Number(css.match(/\.sp-live-spotlight__scrim \{[^}]*?z-index: (\d+)/s)?.[1]);
  const tagZ = Number(css.match(/\.sp-live-spotlight__tag \{[^}]*?z-index: (\d+)/s)?.[1]);
  assert.ok(Number.isFinite(scrimZ) && Number.isFinite(tagZ));
  assert.ok(scrimZ < tagZ);
  assert.match(css, /\.sp-live-spotlight__scrim \{[^}]*background: var\(--sp-/s);
  assert.match(css, /\.sp-live-spotlight__scrim \{[^}]*backdrop-filter: blur\(/s);
});

test('component CSS contains no raw color literals', () => {
  assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}\b/);
  assert.doesNotMatch(css, /rgba?\(/);
});

test('appearance hooks exist', () => {
  assert.match(css, /html\[data-sp-glass\]/);
  assert.match(css, /html\[data-sp-reduce-motion\]/);
  assert.match(css, /\.sp-night-overlay/);
  assert.match(css, /\.sp-color-field/);
  assert.match(css, /\.sp-range/);
});

/**
 * A custom accent can be any hex, so a gradient label that keeps the theme
 * text color ships white-on-yellow buttons. The palette derives the ink for
 * the actual gradient; every accent-gradient label must consume it.
 */
test('accent-gradient labels use the derived ink and shadow', () => {
  for (const selector of [
    '.sp-header-btn',
    '.sp-button',
    '.sp-toast__action',
    '.sp-preview__header-btn',
    '.sp-preview__region-btn',
  ]) {
    assert.match(block(selector), /color: var\(--sp-on-accent\)/, selector);
    assert.match(block(selector), /text-shadow: var\(--sp-button-text-shadow\)/, selector);
  }
});

test('status-gradient labels use their own derived ink', () => {
  assert.match(block('.sp-header-btn.is-open'), /color: var\(--sp-on-success\)/);
  assert.match(block('.sp-button--green'), /color: var\(--sp-on-success\)/);
  assert.match(block('.sp-button--danger'), /color: var\(--sp-on-danger\)/);
  assert.match(block('.sp-toast__action--danger'), /color: var\(--sp-on-danger\)/);
});

test('focus rings use the corrected accent ink', () => {
  assert.doesNotMatch(css, /outline: 1px solid var\(--sp-accent\);/);
  assert.match(css, /outline: 1px solid var\(--sp-accent-ink\);/);
});

/**
 * `mix-blend-mode` on the layers would make them blend with each other inside
 * the fixed wrapper's stacking context, turning the warm filter into a plain
 * tint. The wrapper must carry the blend mode so the group multiplies into
 * the page.
 */
test('the night wrapper, not its layers, multiplies into the page', () => {
  assert.match(block('.sp-night-overlay'), /mix-blend-mode: multiply/);
  assert.doesNotMatch(block('.sp-night-overlay__layer'), /mix-blend-mode/);
});
