import { getSettings } from '../../core/settings.js';
import { isLight, luminance, normalizeHex } from '../../utils/color.js';
import {
  FONT_ATTR,
  GLASS_ATTR,
  NIGHT_ATTR,
  REDUCE_MOTION_ATTR,
  SCHEME_ATTR,
  SITE_FONT_ATTR,
  SITE_STYLE_ID,
  SKIN_ATTR,
  STYLE_ID,
  THEME_ATTR,
  resolveFont,
} from './config.js';
import { basePalette, buildAppearanceCss, derivePalette } from './palette.js';
import { buildSiteSkinCss } from './site-skin.js';
import { clearNight } from './night-mode.js';

const LIVE_TOKENS = {
  '--sp-accent': 'accent',
  '--sp-accent-soft': 'accentSoft',
  '--sp-accent-deep': 'accentDeep',
  '--sp-bg-1': 'bg1',
  '--sp-bg-2': 'bg2',
  '--sp-bg-deep': 'bgDeep',
  '--sp-wash': 'wash',
  '--sp-wash-strong': 'washStrong',
  '--sp-well': 'well',
  '--sp-well-strong': 'wellStrong',
  '--sp-highlight': 'highlight',
  '--sp-text': 'text',
  '--sp-text-strong': 'textStrong',
  '--sp-text-muted': 'textMuted',
  '--sp-field': 'field',
  '--sp-field-active': 'fieldActive',
  '--sp-field-text': 'fieldText',
  '--sp-border': 'border',
  '--sp-line': 'line',
  '--sp-ghost-1': 'ghost1',
  '--sp-ghost-2': 'ghost2',
};

const OWNED_ATTRS = [
  THEME_ATTR,
  GLASS_ATTR,
  REDUCE_MOTION_ATTR,
  FONT_ATTR,
  SITE_FONT_ATTR,
  SKIN_ATTR,
  SCHEME_ATTR,
  NIGHT_ATTR,
];

let applying = false;

function removeNode(id) {
  document.getElementById(id)?.remove();
}

function readColor(scope) {
  try {
    const value = getComputedStyle(scope).backgroundColor;
    const match = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?/i.exec(value);
    if (!match) return null;
    if (match[4] != null && Number(match[4]) < 0.5) return null;
    const channel = (raw) => Number(raw).toString(16).padStart(2, '0');
    return `#${channel(match[1])}${channel(match[2])}${channel(match[3])}`;
  } catch {
    return null;
  }
}

function detectTheme() {
  const page = readColor(document.documentElement) ?? readColor(document.body);
  if (!page) return 'dark';
  return luminance(page) < 0.4 ? 'dark' : 'light';
}

function readLivePalette() {
  const result = {};
  try {
    const styles = getComputedStyle(document.documentElement);
    for (const [token, key] of Object.entries(LIVE_TOKENS)) {
      const value = styles.getPropertyValue(token).trim();
      if (value) result[key] = value;
    }
  } catch {
    /* a sandbox without computed styles falls back to the static base */
  }
  return result;
}

function setAttr(name, value) {
  const html = document.documentElement;
  if (value == null || value === false || value === '') html.removeAttribute(name);
  else html.setAttribute(name, value === true ? '' : String(value));
}

function writeSheet(id, css) {
  const existing = document.getElementById(id);
  if (!css) {
    existing?.remove();
    return;
  }
  const node = existing ?? document.createElement('style');
  if (!existing) {
    node.id = id;
    (document.head ?? document.documentElement).appendChild(node);
  }
  if (node.textContent !== css) node.textContent = css;
}

/**
 * Apply the appearance section to the live page.
 * @param {object} [section]
 * @returns {boolean} whether Appearance is enabled
 */
export function applyAppearance(section) {
  const resolved = section ?? getSettings().appearance;
  if (resolved.enabled === false) {
    clearAppearance();
    return false;
  }
  if (applying) return true;
  applying = true;
  try {
    removeNode(STYLE_ID);
    removeNode(SITE_STYLE_ID);

    const theme = resolved.theme === 'dark' || resolved.theme === 'light'
      ? resolved.theme
      : detectTheme();
    const live = theme === 'dark' ? readLivePalette() : {};
    const base = theme === 'light' ? basePalette('light') : basePalette('dark', live);
    const palette = derivePalette({
      theme,
      base,
      accent: resolved.accent,
      background: resolved.background,
      backgroundCustom: resolved.backgroundCustom,
    });

    const font = resolved.font === 'default'
      ? ''
      : resolveFont(resolved.font, resolved.fontCustom);

    let skin = null;
    if (resolved.siteSkin) {
      const skinBackground = resolved.background === 'custom'
        && !isLight(normalizeHex(resolved.backgroundCustom, '#1b2838'))
        ? 'custom'
        : 'theme';
      skin = derivePalette({
        theme: 'dark',
        accent: resolved.accent,
        background: skinBackground,
        backgroundCustom: resolved.backgroundCustom,
      });
    }

    writeSheet(STYLE_ID, buildAppearanceCss(palette, { font, skin }));
    writeSheet(SITE_STYLE_ID, resolved.siteSkin ? buildSiteSkinCss() : '');

    setAttr(THEME_ATTR, theme);
    setAttr(GLASS_ATTR, resolved.glass === true);
    setAttr(REDUCE_MOTION_ATTR, resolved.reduceMotion === true);
    setAttr(FONT_ATTR, resolved.font !== 'default' ? resolved.font : '');
    setAttr(SITE_FONT_ATTR, resolved.siteFont && resolved.font !== 'default');
    setAttr(SKIN_ATTR, resolved.siteSkin === true);
    setAttr(
      SCHEME_ATTR,
      theme === 'light' || palette.customSurface
        ? (palette.lightSurface ? 'light' : 'dark')
        : '',
    );
    return true;
  } finally {
    applying = false;
  }
}

/** Remove every style node and attribute Appearance owns, plus the night overlay. */
export function clearAppearance() {
  removeNode(STYLE_ID);
  removeNode(SITE_STYLE_ID);
  const html = document.documentElement;
  for (const name of OWNED_ATTRS) html.removeAttribute(name);
  clearNight();
}
