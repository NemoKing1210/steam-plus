import {
  DEFAULT_ACCENT,
  APPEARANCE_BACKGROUNDS,
} from '../../core/constants.js';
import {
  bestTextColor,
  ensureContrast,
  isLight,
  mixHex,
  normalizeHex,
  rgba,
} from '../../utils/color.js';

/**
 * @typedef {Object} Palette
 * @property {'dark'|'light'} theme
 * @property {'theme'|'tint'|'custom'} background
 * @property {boolean} customSurface
 * @property {boolean} lightSurface
 * @property {boolean} accentChanged
 * @property {string} accent
 * @property {string} accentSoft
 * @property {string} accentDeep
 * @property {string} accentTint
 * @property {string} accentTintStrong
 * @property {string} accentBorder
 * @property {string} accentRing
 * @property {string} accentGlow
 * @property {string} accentInk
 * @property {string} onAccent
 * @property {string} buttonTextShadow
 * @property {string} bg1
 * @property {string} bg2
 * @property {string} bgDeep
 * @property {string} wash
 * @property {string} washStrong
 * @property {string} well
 * @property {string} wellStrong
 * @property {string} highlight
 * @property {string} hover
 * @property {string} text
 * @property {string} textStrong
 * @property {string} textMuted
 * @property {string} textInverse
 * @property {string} field
 * @property {string} fieldActive
 * @property {string} fieldText
 * @property {string} success
 * @property {string} successSoft
 * @property {string} successBorder
 * @property {string} success2
 * @property {string} successPillBg
 * @property {string} successPillFg
 * @property {string} successGlow
 * @property {string} onSuccess
 * @property {string} warning
 * @property {string} warningSoft
 * @property {string} warningBorder
 * @property {string} warningGlow
 * @property {string} danger
 * @property {string} dangerSoft
 * @property {string} dangerBorder
 * @property {string} danger1
 * @property {string} danger2
 * @property {string} dangerInk
 * @property {string} onDanger
 * @property {string} discountBg
 * @property {string} discountFg
 * @property {string} border
 * @property {string} line
 * @property {string} shadowSoft
 * @property {string} shadowStrong
 * @property {string} scrim
 * @property {string} scrimStrong
 * @property {string} glassBg
 * @property {string} glassBlur
 * @property {string} ghost1
 * @property {string} ghost2
 */

const DARK_TEXT = '#c7d5e0';
const LIGHT_TEXT = '#24313f';
const WHITE = '#ffffff';
const INK = '#0f1419';

function accentRoles(accent, surface, accentChanged) {
  const soft = mixHex(accent, WHITE, 0.14);
  const deep = mixHex(accent, '#000000', 0.25);
  const derivedInk = accentChanged || isLight(surface);
  const onAccent = derivedInk
    ? bestTextColor(mixHex(soft, deep, 0.5), [WHITE, INK], 3)
    : WHITE;
  return {
    accent,
    accentSoft: soft,
    accentDeep: deep,
    accentTint: rgba(accent, 0.12),
    accentTintStrong: rgba(accent, 0.2),
    accentBorder: rgba(accent, 0.4),
    accentRing: rgba(accent, 0.28),
    accentGlow: rgba(accent, 0.55),
    accentInk: ensureContrast(accent, mixHex(surface, accent, 0.12), 4.5),
    onAccent,
    buttonTextShadow: onAccent === WHITE ? '0 1px 1px rgba(0,0,0,.3)' : 'none',
  };
}

function statusRoles({ success, success2, danger, danger2 }) {
  return {
    onSuccess: bestTextColor(mixHex(success, success2, 0.5), [WHITE, INK], 3),
    onDanger: bestTextColor(mixHex(danger, danger2, 0.5), [WHITE, INK], 3),
  };
}

function createBase(theme, values) {
  const { accent = DEFAULT_ACCENT, bg1 } = values;
  return {
    theme,
    background: 'theme',
    customSurface: false,
    lightSurface: theme === 'light',
    accentChanged: false,
    ...values,
    ...accentRoles(accent, bg1, false),
    ...statusRoles(values),
  };
}

/** Steam-native and light UI base palettes from DESIGN.md §3.2–3.3. */
export const THEME_BASE = {
  dark: createBase('dark', {
    accent: DEFAULT_ACCENT,
    bg1: '#1b2838',
    bg2: '#16202d',
    bgDeep: '#0e141b',
    wash: rgba('#000000', 0.22),
    washStrong: rgba('#000000', 0.35),
    well: rgba('#000000', 0.25),
    wellStrong: rgba('#080d15', 0.62),
    highlight: rgba(WHITE, 0.04),
    hover: rgba(WHITE, 0.05),
    text: DARK_TEXT,
    textStrong: WHITE,
    textMuted: '#8f98a0',
    textInverse: '#1b2838',
    field: '#316282',
    fieldActive: '#3d7a9c',
    fieldText: WHITE,
    success: '#a4d007',
    successSoft: rgba('#a4d007', 0.14),
    successBorder: rgba('#a4d007', 0.35),
    success2: '#53760d',
    successPillBg: '#1b3708',
    successPillFg: '#d7e69a',
    successGlow: rgba('#beee11', 0.35),
    warning: '#e5b04a',
    warningSoft: rgba('#e5b04a', 0.14),
    warningBorder: rgba('#e5b04a', 0.35),
    warningGlow: rgba('#e5b04a', 0.4),
    danger: '#d94126',
    dangerSoft: rgba('#f1a3a3', 0.14),
    dangerBorder: rgba('#f1a3a3', 0.35),
    danger1: '#c45c5c',
    danger2: '#8a3030',
    dangerInk: '#f1a3a3',
    discountBg: '#4c6b22',
    discountFg: '#beee11',
    border: '#000000',
    line: rgba(WHITE, 0.1),
    shadowSoft: rgba('#000000', 0.45),
    shadowStrong: rgba('#000000', 0.65),
    scrim: rgba('#000000', 0.72),
    scrimStrong: rgba('#000000', 0.9),
    glassBg: rgba('#1b2838', 0.72),
    glassBlur: '14px',
    ghost1: '#3d4450',
    ghost2: '#2c313a',
  }),
  light: createBase('light', {
    accent: DEFAULT_ACCENT,
    bg1: '#f7f9fb',
    bg2: '#e9eef4',
    bgDeep: '#dde5ee',
    wash: rgba('#000000', 0.05),
    washStrong: rgba('#000000', 0.09),
    well: rgba('#000000', 0.06),
    wellStrong: rgba('#000000', 0.1),
    highlight: rgba(WHITE, 0.65),
    hover: rgba('#000000', 0.05),
    text: LIGHT_TEXT,
    textStrong: INK,
    textMuted: '#5b6a7a',
    textInverse: WHITE,
    field: '#d8e6f2',
    fieldActive: '#c9dff2',
    fieldText: '#10202e',
    success: '#3f6b00',
    successSoft: rgba('#3f6b00', 0.12),
    successBorder: rgba('#3f6b00', 0.35),
    success2: '#2f5200',
    successPillBg: '#dff0c0',
    successPillFg: '#2f5200',
    successGlow: rgba('#3f6b00', 0.3),
    warning: '#8a5a00',
    warningSoft: rgba('#8a5a00', 0.12),
    warningBorder: rgba('#8a5a00', 0.35),
    warningGlow: rgba('#8a5a00', 0.3),
    danger: '#a5261a',
    dangerSoft: rgba('#a5261a', 0.12),
    dangerBorder: rgba('#a5261a', 0.35),
    danger1: '#a5261a',
    danger2: '#7d1c13',
    dangerInk: '#a5261a',
    discountBg: '#4c6b22',
    discountFg: '#beee11',
    border: '#000000',
    line: rgba('#000000', 0.12),
    shadowSoft: rgba('#000000', 0.25),
    shadowStrong: rgba('#000000', 0.4),
    scrim: rgba('#000000', 0.55),
    scrimStrong: rgba('#000000', 0.8),
    glassBg: rgba('#f7f9fb', 0.78),
    glassBlur: '14px',
    ghost1: '#c3ccd6',
    ghost2: '#aab6c2',
  }),
};

/**
 * Read a theme's base palette, optionally overlaid with live token values.
 * @param {'dark'|'light'} theme
 * @param {Partial<Palette>} [live]
 * @returns {Palette}
 */
export function basePalette(theme, live = {}) {
  const base = THEME_BASE[theme] ?? THEME_BASE.dark;
  return { ...base, ...live, theme: base.theme };
}

function customSurfaceRoles(canvas, accent) {
  const light = isLight(canvas);
  const statusBase = light ? THEME_BASE.light : THEME_BASE.dark;
  const text = bestTextColor(canvas, light ? [LIGHT_TEXT, DARK_TEXT] : [DARK_TEXT, LIGHT_TEXT], 4.5);
  const textStrong = bestTextColor(canvas, light ? [INK, WHITE] : [WHITE, INK], 7);
  const textMuted = ensureContrast(mixHex(text, canvas, 0.28), canvas, 4.5);
  const field = mixHex(canvas, accent, light ? 0.16 : 0.22);
  const fieldActive = mixHex(canvas, accent, light ? 0.24 : 0.32);
  const success = ensureContrast(statusBase.success, canvas, 4.5);
  const warning = ensureContrast(statusBase.warning, canvas, 4.5);
  const danger = ensureContrast(statusBase.danger, canvas, 4.5);
  const successPillBg = mixHex(canvas, success, light ? 0.12 : 0.25);
  return {
    bg2: mixHex(canvas, '#000000', 0.06),
    bgDeep: mixHex(canvas, '#000000', 0.12),
    wash: rgba('#000000', light ? 0.05 : 0.22),
    washStrong: rgba('#000000', light ? 0.09 : 0.35),
    well: rgba('#000000', light ? 0.06 : 0.25),
    wellStrong: rgba('#000000', light ? 0.1 : 0.4),
    highlight: rgba(WHITE, light ? 0.65 : 0.04),
    hover: rgba(light ? '#000000' : WHITE, 0.05),
    text,
    textStrong,
    textMuted,
    textInverse: light ? WHITE : '#1b2838',
    field,
    fieldActive,
    fieldText: bestTextColor(field, [WHITE, INK], 4.5),
    success,
    successSoft: rgba(success, 0.14),
    successBorder: rgba(success, 0.35),
    success2: ensureContrast(statusBase.success2, canvas, 3),
    successPillBg,
    successPillFg: bestTextColor(successPillBg, [WHITE, INK], 4.5),
    successGlow: rgba(success, 0.35),
    warning,
    warningSoft: rgba(warning, 0.14),
    warningBorder: rgba(warning, 0.35),
    warningGlow: rgba(warning, 0.35),
    danger,
    dangerSoft: rgba(danger, 0.14),
    dangerBorder: rgba(danger, 0.35),
    danger1: ensureContrast(statusBase.danger1, canvas, 4.5),
    danger2: ensureContrast(statusBase.danger2, canvas, 4.5),
    dangerInk: ensureContrast(statusBase.dangerInk, canvas, 4.5),
    border: '#000000',
    line: rgba(light ? '#000000' : WHITE, light ? 0.12 : 0.1),
    shadowSoft: (light ? THEME_BASE.light : THEME_BASE.dark).shadowSoft,
    shadowStrong: (light ? THEME_BASE.light : THEME_BASE.dark).shadowStrong,
    scrim: (light ? THEME_BASE.light : THEME_BASE.dark).scrim,
    scrimStrong: (light ? THEME_BASE.light : THEME_BASE.dark).scrimStrong,
    glassBg: rgba(canvas, 0.78),
    ghost1: light ? THEME_BASE.light.ghost1 : THEME_BASE.dark.ghost1,
    ghost2: light ? THEME_BASE.light.ghost2 : THEME_BASE.dark.ghost2,
  };
}

/**
 * Derive every role from a theme, accent and background choice.
 * @param {{ theme?: 'dark'|'light', base?: Palette, accent?: string, background?: string, backgroundCustom?: string }} [options]
 * @returns {Palette}
 */
export function derivePalette({
  theme,
  base,
  accent,
  background,
  backgroundCustom,
} = {}) {
  const source = base ?? THEME_BASE[theme] ?? THEME_BASE.dark;
  const resolvedTheme = theme ?? source.theme;
  const themeBase = THEME_BASE[resolvedTheme] ?? THEME_BASE.dark;
  const requestedAccent = normalizeHex(accent, source.accent) ?? source.accent;
  const mode = APPEARANCE_BACKGROUNDS.includes(background) ? background : 'theme';
  const accentChanged = requestedAccent !== themeBase.accent;
  const palette = {
    ...source,
    theme: resolvedTheme,
    background: mode,
    accent: requestedAccent,
    customSurface: mode !== 'theme',
    accentChanged,
  };

  if (mode === 'tint') {
    palette.bg1 = mixHex(source.bg1, requestedAccent, 0.12);
    palette.bg2 = mixHex(source.bg2, requestedAccent, 0.12);
    palette.bgDeep = mixHex(source.bgDeep, requestedAccent, 0.12);
    palette.lightSurface = isLight(palette.bg1);
    palette.glassBg = rgba(palette.bg1, 0.78);
  } else if (mode === 'custom') {
    const canvas = normalizeHex(backgroundCustom, source.bg1) ?? source.bg1;
    palette.bg1 = canvas;
    palette.lightSurface = isLight(canvas);
    Object.assign(palette, customSurfaceRoles(canvas, requestedAccent));
  }

  Object.assign(palette, accentRoles(requestedAccent, palette.bg1, accentChanged));
  Object.assign(palette, statusRoles(palette));
  return palette;
}

/**
 * Background mode for the dark site skin: it follows the tint and keeps a
 * custom canvas only when that canvas is dark (the skin must never lighten
 * Steam and must never paint a light canvas onto it).
 * @param {{ background?: string, backgroundCustom?: string }} [options]
 * @returns {{ background: 'theme'|'tint'|'custom', backgroundCustom?: string }}
 */
export function skinProfile({ background, backgroundCustom } = {}) {
  if (background === 'tint') return { background: 'tint' };
  if (
    background === 'custom'
    && !isLight(normalizeHex(backgroundCustom, '#1b2838'))
  ) {
    return { background: 'custom', backgroundCustom };
  }
  return { background: 'theme' };
}

/** Palette roles mapped to the `--sp-*` token names they override. */
export const TOKEN_NAMES = {
  accent: 'accent',
  accentSoft: 'accent-soft',
  accentDeep: 'accent-deep',
  accentTint: 'accent-tint',
  accentTintStrong: 'accent-tint-strong',
  accentBorder: 'accent-border',
  accentRing: 'accent-ring',
  accentGlow: 'accent-glow',
  accentInk: 'accent-ink',
  onAccent: 'on-accent',
  buttonTextShadow: 'button-text-shadow',
  bg1: 'bg-1',
  bg2: 'bg-2',
  bgDeep: 'bg-deep',
  wash: 'wash',
  washStrong: 'wash-strong',
  well: 'well',
  wellStrong: 'well-strong',
  highlight: 'highlight',
  hover: 'hover',
  text: 'text',
  textStrong: 'text-strong',
  textMuted: 'text-muted',
  textInverse: 'text-inverse',
  field: 'field',
  fieldActive: 'field-active',
  fieldText: 'field-text',
  success: 'success',
  successSoft: 'success-soft',
  successBorder: 'success-border',
  success2: 'success-2',
  successPillBg: 'success-pill-bg',
  successPillFg: 'success-pill-fg',
  successGlow: 'success-glow',
  onSuccess: 'on-success',
  warning: 'warning',
  warningSoft: 'warning-soft',
  warningBorder: 'warning-border',
  warningGlow: 'warning-glow',
  danger: 'danger',
  dangerSoft: 'danger-soft',
  dangerBorder: 'danger-border',
  danger1: 'danger-1',
  danger2: 'danger-2',
  dangerInk: 'danger-ink',
  onDanger: 'on-danger',
  discountBg: 'discount-bg',
  discountFg: 'discount-fg',
  border: 'border',
  line: 'line',
  shadowSoft: 'shadow-soft',
  shadowStrong: 'shadow-strong',
  scrim: 'scrim',
  scrimStrong: 'scrim-strong',
  glassBg: 'glass-bg',
  glassBlur: 'glass-blur',
  ghost1: 'ghost-1',
  ghost2: 'ghost-2',
};

const ACCENT_KEYS = [
  'accent',
  'accentSoft',
  'accentDeep',
  'accentTint',
  'accentTintStrong',
  'accentBorder',
  'accentRing',
  'accentGlow',
  'accentInk',
  'onAccent',
  'buttonTextShadow',
];

const SURFACE_KEYS = Object.keys(TOKEN_NAMES).filter((key) => !ACCENT_KEYS.includes(key));

function tokenLines(palette, keys, prefix = '') {
  return keys
    .filter((key) => palette[key] != null && palette[key] !== '')
    .map((key) => `--sp-${prefix}${TOKEN_NAMES[key] ?? key}: ${palette[key]} !important;`);
}

/**
 * Render the token override sheet, or '' when nothing differs from the base.
 * @param {Palette} palette
 * @param {{ font?: string, skin?: Palette }} [options]
 * @returns {string}
 */
export function buildAppearanceCss(palette, { font, skin } = {}) {
  const lines = [];
  if (palette.accentChanged || palette.customSurface || palette.theme === 'light') {
    lines.push(...tokenLines(palette, ACCENT_KEYS));
  }
  if (palette.customSurface || palette.theme === 'light') {
    lines.push(...tokenLines(palette, SURFACE_KEYS));
  }
  if (font) lines.push(`--sp-font: ${font} !important;`);
  if (skin) {
    lines.push(...tokenLines(skin, ACCENT_KEYS, 'skin-'));
    lines.push(...tokenLines(skin, SURFACE_KEYS, 'skin-'));
  }
  if (lines.length === 0) return '';
  return `:root {\n${lines.map((line) => `  ${line}`).join('\n')}\n}`;
}
