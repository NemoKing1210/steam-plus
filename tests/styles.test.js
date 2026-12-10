import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/app.css', import.meta.url), 'utf8');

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
