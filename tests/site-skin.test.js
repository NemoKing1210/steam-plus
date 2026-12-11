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

/**
 * Steam puts its own opaque background on the header's inner `.content`
 * well; without a rule the chrome is painted but a dark band stays behind
 * the logo and search.
 */
test('the header content well is painted with the chrome', () => {
  assert.match(css, /#global_header \.content/);
});

/**
 * The home-page cards paint a Steam-blue gradient over their surface; the
 * rule must replace it with the skin surface, not just sit under it.
 */
test('the store home cards are repainted over their gradients', () => {
  const rule = rules.find(([selector]) => selector.includes('.store_main_capsule .info'));
  assert.ok(rule, 'missing home card rule');
  for (const selector of [
    '.store_main_capsule .info',
    '.home_discount_games_ctn',
    '.deep_dive_key_tags',
    '.recently_updated_desc',
    '.curator_capsule_ctn',
    '.creator_capsule_ctn',
  ]) {
    assert.match(rule[0], new RegExp(selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
  assert.match(rule[1], /background-color: var\(--sp-skin-bg-2\) !important/);
  assert.match(rule[1], /inset 0 0 0 9999px var\(--sp-skin-bg-2\)/);
});

/**
 * The personalized store home paints some card surfaces with runtime-hashed
 * CSS-module classes. They are not stable across Steam deploys, so they ride
 * the same gradient-cover rule and are refreshed when Steam renames them.
 */
test('the runtime-hashed store home cards are repainted over their gradients', () => {
  const rule = rules.find(([selector]) => selector.includes('.nHdn-Ea4zSg- .maxz19gKOQc-'));
  assert.ok(rule, 'missing runtime-hashed home card rule');
  assert.match(rule[0], /\.nHdn-Ea4zSg-,/);
  assert.match(rule[1], /inset 0 0 0 9999px var\(--sp-skin-bg-2\)/);
});

/**
 * The new store menu is a React panel whose background is a gradient image;
 * a background-color alone would stay hidden under it, so the rule covers
 * the gradient with an inset shadow (a color-only paint).
 */
test('the store menu panel is repainted over its gradient', () => {
  const rule = rules.find(([selector]) => selector.includes("[data-featuretarget='store-menu-v7'] .Panel"));
  assert.ok(rule, 'missing store-menu-v7 rule');
  assert.match(rule[1], /background-color: var\(--sp-skin-bg-2\) !important/);
  assert.match(rule[1], /inset 0 0 0 9999px var\(--sp-skin-bg-2\)/);
});

/**
 * The skin repaints Steam; a generic `input` rule would also repaint the
 * settings dock's own fields when the skin and a light UI are combined.
 */
test('form-control rules exclude the Steam Plus UI', () => {
  const controlRules = rules.filter(([selector]) => /:is\(input|input:not/.test(selector));
  assert.ok(controlRules.length >= 2);
  for (const [selector] of controlRules) {
    assert.match(selector, /:not\(:where\(\.sp-panel-dock/, selector);
    assert.match(selector, /\.sp-searchbox/, selector);
  }
});

test('skin links and focus rings use the corrected accent ink', () => {
  assert.doesNotMatch(css, /color: var\(--sp-skin-accent\) !important/);
  assert.doesNotMatch(css, /outline-color: var\(--sp-skin-accent\) !important/);
  assert.match(css, /var\(--sp-skin-accent-ink\) !important/);
});

test('the skin never reads the UI theme tokens', () => {
  assert.doesNotMatch(css, /var\(--sp-(?!skin-)/);
});
