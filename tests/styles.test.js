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
