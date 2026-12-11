import test from 'node:test';
import assert from 'node:assert/strict';
import { derivePalette, buildAppearanceCss, skinProfile } from '../src/features/appearance/palette.js';
import { contrastRatio, mixHex } from '../src/utils/color.js';

const dark = (overrides = {}) => derivePalette({ theme: 'dark', ...overrides });

test('the neutral dark palette keeps the Steam values', () => {
  const p = dark();
  assert.equal(p.bg1, '#1b2838');
  assert.equal(p.accent, '#66c0f4');
  assert.equal(p.customSurface, false);
  assert.equal(p.accentChanged, false);
  assert.equal(buildAppearanceCss(p), '');
});

test('a light palette emits the light surfaces', () => {
  const css = buildAppearanceCss(derivePalette({ theme: 'light' }));
  assert.match(css, /--sp-bg-1: #f7f9fb !important/);
  assert.match(css, /--sp-text: #24313f !important/);
});

test('a custom accent replaces fills and tints', () => {
  const css = buildAppearanceCss(dark({ accent: '#ff0000' }));
  assert.match(css, /--sp-accent: #ff0000 !important/);
  assert.match(css, /--sp-accent-tint: rgba\(255, 0, 0, 0\.12\) !important/);
});

test('a tinted background moves the canvas', () => {
  const p = dark({ background: 'tint', accent: '#ff0000' });
  assert.notEqual(p.bg1, '#1b2838');
  assert.equal(p.customSurface, true);
});

test('the accent tint is visible, not a rounding error', () => {
  const base = dark();
  const tinted = dark({ background: 'tint' });
  const sum = (hex) => [1, 3, 5].reduce((total, i) => total + parseInt(hex.slice(i, i + 2), 16), 0);
  assert.ok(sum(tinted.bg1) - sum(base.bg1) >= 40, `${tinted.bg1} vs ${base.bg1}`);
});

test('the site skin follows the tint and dark custom canvases', () => {
  assert.deepEqual(skinProfile({ background: 'tint' }), { background: 'tint' });
  assert.deepEqual(skinProfile({ background: 'theme' }), { background: 'theme' });
  assert.deepEqual(
    skinProfile({ background: 'custom', backgroundCustom: '#101820' }),
    { background: 'custom', backgroundCustom: '#101820' },
  );
  assert.deepEqual(
    skinProfile({ background: 'custom', backgroundCustom: '#ffffff' }),
    { background: 'theme' },
  );
});

test('a custom light surface derives readable text and controls', () => {
  const p = dark({ background: 'custom', backgroundCustom: '#ffffff' });
  assert.ok(contrastRatio(p.text, '#ffffff') >= 4.5);
  assert.ok(contrastRatio(p.fieldText, p.field) >= 4.5);
  assert.ok(contrastRatio(p.accentInk, mixHex('#ffffff', p.accent, 0.12)) >= 4.5);
});

test('button ink is readable on the gradient midpoint', () => {
  for (const accent of ['#ffd400', '#ff0033', '#8b5cf6']) {
    const p = dark({ accent });
    assert.ok(contrastRatio(p.onAccent, mixHex(p.accentSoft, p.accentDeep, 0.5)) >= 3, accent);
  }
});

test('the untouched Steam accent keeps white button ink on the dark UI', () => {
  const p = dark();
  assert.equal(p.onAccent, '#ffffff');
});

test('the light UI uses dark button ink and no shadow', () => {
  const p = derivePalette({ theme: 'light' });
  assert.equal(p.onAccent, '#0f1419');
  assert.equal(p.buttonTextShadow, 'none');
});

test('a custom light canvas derives dark ink even with the untouched accent', () => {
  const p = dark({ background: 'custom', backgroundCustom: '#ffffff' });
  assert.equal(p.onAccent, '#0f1419');
  assert.ok(contrastRatio(p.onAccent, mixHex(p.accentSoft, p.accentDeep, 0.5)) >= 3);
});

test('status gradients derive readable ink in both themes', () => {
  for (const theme of ['dark', 'light']) {
    const p = derivePalette({ theme });
    assert.ok(contrastRatio(p.onSuccess, mixHex(p.success, p.success2, 0.5)) >= 3, theme);
    assert.ok(contrastRatio(p.onDanger, mixHex(p.danger, p.danger2, 0.5)) >= 3, theme);
  }
});

test('a font adds only the font token', () => {
  const css = buildAppearanceCss(dark(), { font: 'Georgia, serif' });
  assert.equal(css, ':root {\n  --sp-font: Georgia, serif !important;\n}');
});

test('the site skin receives dark skin tokens', () => {
  const css = buildAppearanceCss(derivePalette({ theme: 'light' }), {
    skin: derivePalette({ theme: 'dark', accent: '#ff0033' }),
  });
  assert.match(css, /--sp-skin-bg-1: #1b2838 !important/);
  assert.match(css, /--sp-skin-accent: #ff0033 !important/);
  assert.doesNotMatch(css, /--sp-skin-bg-1: #f7f9fb/);
});
