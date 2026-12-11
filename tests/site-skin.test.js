import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSiteSkinCss, SITE_SKIN_ROOT } from '../src/features/appearance/site-skin.js';

const css = buildSiteSkinCss();
const rules = css.split('}').map((r) => r.trim()).filter(Boolean).map((r) => r.split('{').map((s) => s.trim()));

const ALLOWED = /^(background-color|border-color|color|box-shadow|outline-color|text-shadow|scrollbar-color|fill|stroke):/;

test('every rule is rooted at the skin attribute', () => {
  for (const [selector] of rules) {
    if (selector.startsWith('@')) continue;
    assert.ok(selector.startsWith(SITE_SKIN_ROOT), selector);
  }
});

test('only color properties are used', () => {
  for (const [, body = ''] of rules) {
    for (const line of body.split(';')) {
      const declaration = line.trim();
      if (!declaration) continue;
      assert.match(declaration, ALLOWED, declaration);
    }
  }
});

test('the skin never targets media or profile backgrounds', () => {
  for (const [selector] of rules) {
    for (const forbidden of ['img', 'video', 'canvas', 'picture', 'profile_customization', 'profile_background', 'workshopItemPreviewImage']) {
      assert.ok(!selector.includes(forbidden), `${selector} contains ${forbidden}`);
    }
  }
});

test('the background shorthand is never used', () => {
  assert.doesNotMatch(css, /(^|[;{]\s*)background\s*:/);
});

test('core surfaces and controls are covered', () => {
  assert.match(css, /game_area_purchase_game/);
  assert.match(css, /global_header/);
  assert.match(css, /input:not/);
  assert.match(css, /var\(--sp-skin-accent/);
});

test('the skin never reads the UI theme tokens', () => {
  assert.doesNotMatch(css, /var\(--sp-(?!skin-)/);
});
