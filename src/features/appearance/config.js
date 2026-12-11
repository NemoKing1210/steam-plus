import {
  APPEARANCE_BACKGROUNDS,
  APPEARANCE_FONTS,
  APPEARANCE_THEMES,
  APPEARANCE_FONT_MAX,
  DEFAULT_ACCENT,
} from '../../core/constants.js';
import { normalizeHex } from '../../utils/color.js';

export const THEMES = APPEARANCE_THEMES;
export const BACKGROUND_MODES = APPEARANCE_BACKGROUNDS;
export const FONT_MODES = APPEARANCE_FONTS;

/** Steam blue first; the rest are shortcuts, never a whitelist. */
export const ACCENT_PRESETS = [
  { id: 'steam', color: DEFAULT_ACCENT },
  { id: 'green', color: '#a4d007' },
  { id: 'teal', color: '#00b8d4' },
  { id: 'orange', color: '#e5a00d' },
  { id: 'red', color: '#d94126' },
  { id: 'pink', color: '#e06c9f' },
  { id: 'violet', color: '#8b5cf6' },
  { id: 'slate', color: '#7a8b99' },
  { id: 'sand', color: '#c9a227' },
].map((preset) => ({ ...preset, color: normalizeHex(preset.color, DEFAULT_ACCENT) }));

export const DEFAULT_FONT_STACK = '"Motiva Sans", Arial, Helvetica, sans-serif';

export const FONT_STACKS = {
  default: DEFAULT_FONT_STACK,
  system: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
  mono: 'Consolas, "Courier New", monospace',
};

export const STYLE_ID = 'sp-appearance-style';
export const SITE_STYLE_ID = 'sp-steam-skin-style';
export const NIGHT_OVERLAY_ID = 'sp-night-overlay';

export const THEME_ATTR = 'data-sp-theme';
export const GLASS_ATTR = 'data-sp-glass';
export const REDUCE_MOTION_ATTR = 'data-sp-reduce-motion';
export const FONT_ATTR = 'data-sp-font';
export const SITE_FONT_ATTR = 'data-sp-site-font';
export const SKIN_ATTR = 'data-sp-skin';
export const SCHEME_ATTR = 'data-sp-scheme';
export const NIGHT_ATTR = 'data-sp-night';

const FONT_PATTERN = /^[a-zA-Z0-9\s,'"_-]+$/;

/**
 * Whether a string is a plain CSS font-family list.
 * @param {unknown} value
 * @returns {boolean}
 */
export function isValidFont(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  return trimmed.length > 0
    && trimmed.length <= APPEARANCE_FONT_MAX
    && FONT_PATTERN.test(trimmed);
}

/**
 * Resolve a font mode (and optional custom family) to a CSS stack.
 * @param {string} font
 * @param {string} [custom]
 * @returns {string}
 */
export function resolveFont(font, custom) {
  if (font === 'custom' && isValidFont(custom)) return custom.trim();
  return FONT_STACKS[font] ?? DEFAULT_FONT_STACK;
}
