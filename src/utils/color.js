const HEX_PATTERN = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

/**
 * Parse a 3- or 6-digit hex color.
 * @param {unknown} value
 * @returns {{ r: number, g: number, b: number } | null}
 */
export function parseHex(value) {
  if (typeof value !== 'string') return null;
  const match = HEX_PATTERN.exec(value.trim());
  if (!match) return null;
  const raw = match[1].length === 3
    ? match[1].split('').map((char) => char + char).join('')
    : match[1];
  return {
    r: parseInt(raw.slice(0, 2), 16),
    g: parseInt(raw.slice(2, 4), 16),
    b: parseInt(raw.slice(4, 6), 16),
  };
}

/**
 * Normalize a hex color to lowercase `#rrggbb`.
 * @param {unknown} value
 * @param {string | null} [fallback]
 * @returns {string | null}
 */
export function normalizeHex(value, fallback = null) {
  const parsed = parseHex(value);
  if (parsed) {
    return `#${[parsed.r, parsed.g, parsed.b]
      .map((channel) => channel.toString(16).padStart(2, '0'))
      .join('')}`;
  }
  if (fallback == null) return null;
  return normalizeHex(fallback);
}

/**
 * Perceived luma of a color, 0–1.
 * @param {string} hex
 * @returns {number}
 */
export function luminance(hex) {
  const { r, g, b } = parseHex(hex) ?? { r: 0, g: 0, b: 0 };
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

/**
 * Whether a color reads as a light surface.
 * @param {string} hex
 * @returns {boolean}
 */
export function isLight(hex) {
  return luminance(hex) > 0.6;
}

/**
 * Blend `b` into `a`.
 * @param {string} a
 * @param {string} b
 * @param {number} weight 0 keeps `a`, 1 returns `b`
 * @returns {string}
 */
export function mixHex(a, b, weight) {
  const from = parseHex(a);
  const to = parseHex(b);
  if (!from || !to) return normalizeHex(a) ?? '#000000';
  const t = Math.min(1, Math.max(0, Number(weight) || 0));
  const mix = (start, end) => Math.round(start + (end - start) * t);
  return `#${[mix(from.r, to.r), mix(from.g, to.g), mix(from.b, to.b)]
    .map((channel) => channel.toString(16).padStart(2, '0'))
    .join('')}`;
}

/**
 * Render a hex color as a CSS `rgba()` value.
 * @param {string} hex
 * @param {number} alpha 0–1
 * @returns {string}
 */
export function rgba(hex, alpha) {
  const { r, g, b } = parseHex(hex) ?? { r: 0, g: 0, b: 0 };
  const a = Math.min(1, Math.max(0, Number(alpha) || 0));
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function relativeLuminance(hex) {
  const { r, g, b } = parseHex(hex) ?? { r: 0, g: 0, b: 0 };
  const channel = (value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/**
 * WCAG contrast ratio, 1–21.
 * @param {string} a
 * @param {string} b
 * @returns {number}
 */
export function contrastRatio(a, b) {
  const first = relativeLuminance(a);
  const second = relativeLuminance(b);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Shift a color toward black or white until it meets a contrast floor.
 * @param {string} hex
 * @param {string} background
 * @param {number} [min]
 * @returns {string}
 */
export function ensureContrast(hex, background, min = 4.5) {
  const source = normalizeHex(hex) ?? '#000000';
  if (contrastRatio(source, background) >= min) return source;
  for (const target of ['#000000', '#ffffff']) {
    for (let step = 1; step <= 20; step += 1) {
      const candidate = mixHex(source, target, step / 20);
      if (contrastRatio(candidate, background) >= min) return candidate;
    }
  }
  return contrastRatio('#000000', background) >= contrastRatio('#ffffff', background)
    ? '#000000'
    : '#ffffff';
}

/**
 * Pick the candidate with the most readable contrast against a background.
 * @param {string} background
 * @param {string[]} [candidates]
 * @param {number} [min]
 * @returns {string}
 */
export function bestTextColor(background, candidates = ['#ffffff', '#0f1419'], min = 3) {
  const scored = candidates.map((candidate) => ({
    candidate,
    ratio: contrastRatio(candidate, background),
  }));
  const passing = scored.filter((entry) => entry.ratio >= min);
  const pool = passing.length > 0 ? passing : scored;
  pool.sort((a, b) => b.ratio - a.ratio);
  return pool[0].candidate;
}
