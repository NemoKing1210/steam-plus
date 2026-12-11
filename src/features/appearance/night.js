import {
  APPEARANCE_MAX_STRENGTH,
  APPEARANCE_NIGHT_SCHEDULES,
} from '../../core/constants.js';

export const NIGHT_SCHEDULES = APPEARANCE_NIGHT_SCHEDULES;
export const NIGHT_MAX = APPEARANCE_MAX_STRENGTH;

const DIM_COLOR = '#000000';
const BLUE_LIGHT_COLOR = '#ff9d3d';
const TIME_PATTERN = /^([01]?\d|2[0-3]):([0-5]\d)$/;

/**
 * Parse `H:MM` / `HH:MM` into minutes since midnight.
 * @param {unknown} value
 * @returns {number | null}
 */
export function parseTime(value) {
  if (typeof value !== 'string') return null;
  const match = TIME_PATTERN.exec(value.trim());
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

function clampStrength(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.min(NIGHT_MAX, Math.max(0, Math.round(number)));
}

/**
 * Whether the schedule permits the night overlay right now.
 * `off` always permits it; the overlay still hides when both strengths are 0.
 * @param {{ schedule?: string, from?: string, to?: string, now?: Date, systemDark?: boolean }} [options]
 * @returns {boolean}
 */
export function nightActive({
  schedule = 'off',
  from = '22:00',
  to = '07:00',
  now = new Date(),
  systemDark = false,
} = {}) {
  if (schedule === 'system') return Boolean(systemDark);
  if (schedule !== 'fixed') return true;

  const start = parseTime(from);
  const end = parseTime(to);
  if (start == null || end == null || start === end) return false;

  const minutes = now.getHours() * 60 + now.getMinutes();
  return start < end
    ? minutes >= start && minutes < end
    : minutes >= start || minutes < end;
}

/**
 * Layer colors and opacities for the current strengths.
 * @param {{ dim?: number, blueLight?: number }} [options]
 * @returns {{ dim: { color: string, opacity: number } | null, blueLight: { color: string, opacity: number } | null }}
 */
export function nightLayers({ dim = 0, blueLight = 0 } = {}) {
  const dimStrength = clampStrength(dim);
  const blueStrength = clampStrength(blueLight);
  return {
    dim: dimStrength > 0 ? { color: DIM_COLOR, opacity: dimStrength / 100 } : null,
    blueLight: blueStrength > 0
      ? { color: BLUE_LIGHT_COLOR, opacity: blueStrength / 200 }
      : null,
  };
}

/**
 * Whether the layers paint anything; with no layer the overlay is torn down
 * instead of kept invisible with its timer running.
 * @param {{ dim: object | null, blueLight: object | null }} layers
 * @returns {boolean}
 */
export function hasNightLayers(layers) {
  return Boolean(layers?.dim || layers?.blueLight);
}
