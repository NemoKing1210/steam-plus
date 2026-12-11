import { SUPPORTED_LOCALES } from '../i18n/meta.js';
import { normalizeHex } from '../utils/color.js';
import {
  APPEARANCE_BACKGROUNDS,
  APPEARANCE_FONTS,
  APPEARANCE_FONT_MAX,
  APPEARANCE_MAX_STRENGTH,
  APPEARANCE_NIGHT_SCHEDULES,
  APPEARANCE_THEMES,
  getDefaults,
  SEARCH_MAX_ROWS,
  SETTINGS_KEY,
} from './constants.js';
import { Codes, logError } from './debug.js';

/* ------------------------------------------------------------------ */
/* Normalizers                                                         */
/* ------------------------------------------------------------------ */

function normalizeLocale(value, fallback) {
  if (value === 'auto' || SUPPORTED_LOCALES.includes(value)) return value;
  return fallback;
}

function normalizeTrigger(value) {
  return value === 'auto' ? 'auto' : 'manual';
}

function normalizeDisplay(value) {
  return value === 'replace' ? 'replace' : 'below';
}

function normalizeProvider(value, fallback) {
  return typeof value === 'string' && value ? value : fallback;
}

function normalizeTargetLanguage(value) {
  return typeof value === 'string' && /^[a-z]{2}(-[A-Za-z]{2,4})?$/.test(value)
    ? value
    : 'auto';
}

function normalizeScopes(raw, fallbackScopes) {
  const result = { ...fallbackScopes };
  if (raw && typeof raw === 'object') {
    for (const key of Object.keys(result)) {
      result[key] = raw[key] !== false;
    }
  }
  return result;
}

function normalizeToastPosition(value) {
  const positions = ['bottom-right', 'bottom-left', 'top-right', 'top-left'];
  return positions.includes(value) ? value : 'bottom-right';
}

function normalizeToastDuration(value, fallback) {
  const ms = Number(value);
  if (!Number.isFinite(ms)) return fallback;
  return Math.min(120000, Math.max(0, Math.round(ms)));
}

function normalizeToasts(raw, fallback) {
  return {
    enabled: raw?.enabled !== false,
    position: normalizeToastPosition(raw?.position),
    duration: normalizeToastDuration(raw?.duration, fallback.duration),
  };
}

function normalizeGamepage(raw, fallback) {
  const hidden = { ...fallback.hidden };
  for (const key of Object.keys(hidden)) {
    hidden[key] = raw?.hidden?.[key] === true;
  }
  const compact = { ...fallback.compact };
  for (const key of Object.keys(compact)) {
    compact[key] = raw?.compact?.[key] === true;
  }
  return {
    enabled: raw?.enabled !== false,
    hidden,
    compact,
  };
}

const PRICE_POSITIONS = ['purchase', 'sidebar', 'description'];
const PRICE_SORTS = ['custom', 'priceAsc', 'discountDesc'];
const FX_TTLS = [3600000, 21600000, 86400000, 604800000];
export const LINK_POSITIONS = ['purchase', 'sidebar', 'description'];
export const MAX_LINKS = 30;
export const MAX_LINK_FIELD = 500;

export function makeLinkId() {
  try {
    if (typeof crypto?.randomUUID === 'function') return crypto.randomUUID();
  } catch {
    /* non-secure contexts lack randomUUID */
  }
  return `link-${Date.now().toString(36)}-${Math.floor(Math.random() * 0xffff).toString(16)}`;
}

function normalizeLinkItem(raw) {
  const text = (value) => (typeof value === 'string' ? value.trim().slice(0, MAX_LINK_FIELD) : '');
  const id = typeof raw?.id === 'string' && raw.id ? raw.id.slice(0, 64) : makeLinkId();
  return {
    id,
    name: text(raw?.name).slice(0, 60),
    url: text(raw?.url),
    icon: text(raw?.icon),
    enabled: raw?.enabled !== false,
  };
}

function normalizeLinks(raw, fallback) {
  const items = Array.isArray(raw?.items) ? raw.items : fallback.items;
  const seen = new Set();
  const normalized = [];
  for (const entry of items.slice(0, MAX_LINKS)) {
    const item = normalizeLinkItem(entry);
    if (!item.name || !item.url) continue;
    if (seen.has(item.id)) item.id = makeLinkId();
    seen.add(item.id);
    normalized.push(item);
  }
  return {
    enabled: raw?.enabled !== false,
    position: LINK_POSITIONS.includes(raw?.position) ? raw.position : fallback.position,
    openInNewTab: raw?.openInNewTab !== false,
    items: normalized,
  };
}
const DLC_SORTS = ['missing', 'store'];

function normalizeDlc(raw, fallback) {
  return {
    enabled: raw?.enabled !== false,
    position: LINK_POSITIONS.includes(raw?.position) ? raw.position : fallback.position,
    sort: DLC_SORTS.includes(raw?.sort) ? raw.sort : fallback.sort,
    collapsed: raw?.collapsed !== false,
    showSummary: raw?.showSummary !== false,
    showOwned: raw?.showOwned !== false,
    showPrices: raw?.showPrices !== false,
    showThumbnails: raw?.showThumbnails !== false,
    showReleaseDate: raw?.showReleaseDate !== false,
    viewer: raw?.viewer !== false,
    viewerThumbnails: raw?.viewerThumbnails !== false,
    viewerLoop: raw?.viewerLoop !== false,
  };
}

const REGION_MODES = ['auto', 'manual'];
const REGION_PROXY_MODES = ['gateway', 'path', 'query'];

function normalizeRegion(raw, fallback) {
  const text = (value, max) => (typeof value === 'string' ? value.slice(0, max) : '');
  const country = typeof raw?.countryCode === 'string' && /^[A-Za-z]{2}$/.test(raw.countryCode.trim())
    ? raw.countryCode.trim().toUpperCase()
    : '';
  return {
    enabled: raw?.enabled !== false,
    mode: REGION_MODES.includes(raw?.mode) ? raw.mode : fallback.mode,
    showBanner: raw?.showBanner === true,
    countryCode: country,
    searchEnabled: raw?.searchEnabled !== false,
    searchMaxRows: Number.isInteger(raw?.searchMaxRows)
      ? Math.min(SEARCH_MAX_ROWS, Math.max(1, raw.searchMaxRows))
      : fallback.searchMaxRows,
    proxyEnabled: raw?.proxyEnabled === true,
    proxyHost: text(raw?.proxyHost, 253).trim(),
    proxyPort: text(raw?.proxyPort, 5).trim(),
    proxyUser: text(raw?.proxyUser, 128),
    proxyPass: text(raw?.proxyPass, 256),
    proxyMode: REGION_PROXY_MODES.includes(raw?.proxyMode) ? raw.proxyMode : fallback.proxyMode,
  };
}

function normalizeConvertTo(value, fallback) {
  if (value === 'auto' || value === 'off') return value;
  if (typeof value === 'string' && /^[A-Za-z]{3}$/.test(value)) return value.toUpperCase();
  return fallback;
}

function normalizePrices(raw, fallback) {
  const regions = Array.isArray(raw?.regions)
    ? [...new Set(raw.regions.map((code) => String(code).toUpperCase()))]
    : [...fallback.regions];
  return {
    enabled: raw?.enabled !== false,
    autoLoad: raw?.autoLoad !== false,
    regions,
    position: PRICE_POSITIONS.includes(raw?.position) ? raw.position : fallback.position,
    sort: PRICE_SORTS.includes(raw?.sort) ? raw.sort : fallback.sort,
    showOriginal: raw?.showOriginal !== false,
    showDiscount: raw?.showDiscount !== false,
    showSavings: raw?.showSavings !== false,
    highlightCheapest: raw?.highlightCheapest !== false,
    showHomeRow: raw?.showHomeRow !== false,
    convertTo: normalizeConvertTo(raw?.convertTo, fallback.convertTo),
    showConverted: raw?.showConverted !== false,
    collapsed: raw?.collapsed !== false,
    fxTtl: FX_TTLS.includes(Number(raw?.fxTtl)) ? Number(raw.fxTtl) : fallback.fxTtl,
  };
}

function normalizeTranslation(raw, fallback) {
  return {
    enabled: raw?.enabled !== false,
    provider: normalizeProvider(raw?.provider, fallback.provider),
    trigger: normalizeTrigger(raw?.trigger),
    display: normalizeDisplay(raw?.display),
    targetLanguage: normalizeTargetLanguage(raw?.targetLanguage),
    showCached: raw?.showCached !== false,
    scopes: normalizeScopes(raw?.scopes, fallback.scopes),
  };
}

const APPEARANCE_FONT_PATTERN = /^[a-zA-Z0-9\s,'"_-]+$/;
const APPEARANCE_TIME_PATTERN = /^([01]?\d|2[0-3]):([0-5]\d)$/;

function normalizeAppearanceFont(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > APPEARANCE_FONT_MAX) return '';
  return APPEARANCE_FONT_PATTERN.test(trimmed) ? trimmed : '';
}

function normalizeAppearanceStrength(value, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(APPEARANCE_MAX_STRENGTH, Math.max(0, Math.round(number)));
}

function normalizeAppearanceTime(value, fallback) {
  if (typeof value !== 'string') return fallback;
  const match = APPEARANCE_TIME_PATTERN.exec(value.trim());
  if (!match) return fallback;
  return `${match[1].padStart(2, '0')}:${match[2]}`;
}

function normalizeAppearance(raw, fallback) {
  return {
    enabled: raw?.enabled !== false,
    theme: APPEARANCE_THEMES.includes(raw?.theme) ? raw.theme : fallback.theme,
    accent: normalizeHex(raw?.accent, fallback.accent) ?? fallback.accent,
    background: APPEARANCE_BACKGROUNDS.includes(raw?.background)
      ? raw.background
      : fallback.background,
    backgroundCustom: normalizeHex(raw?.backgroundCustom, fallback.backgroundCustom)
      ?? fallback.backgroundCustom,
    font: APPEARANCE_FONTS.includes(raw?.font) ? raw.font : fallback.font,
    fontCustom: normalizeAppearanceFont(raw?.fontCustom),
    siteFont: raw?.siteFont === true,
    glass: raw?.glass === true,
    reduceMotion: raw?.reduceMotion === true,
    siteSkin: raw?.siteSkin === true,
    dim: normalizeAppearanceStrength(raw?.dim, fallback.dim),
    blueLight: normalizeAppearanceStrength(raw?.blueLight, fallback.blueLight),
    nightSchedule: APPEARANCE_NIGHT_SCHEDULES.includes(raw?.nightSchedule)
      ? raw.nightSchedule
      : fallback.nightSchedule,
    nightFrom: normalizeAppearanceTime(raw?.nightFrom, fallback.nightFrom),
    nightTo: normalizeAppearanceTime(raw?.nightTo, fallback.nightTo),
  };
}

/* ------------------------------------------------------------------ */
/* Load / save                                                         */
/* ------------------------------------------------------------------ */

function cloneValue(value) {
  return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
}

function isPlainObject(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

export function normalizeSettings(raw) {
  const fallback = getDefaults();
  if (!raw || typeof raw !== 'object') return fallback;
  return {
    language: normalizeLocale(raw.language, fallback.language),
    appearance: normalizeAppearance(raw.appearance, fallback.appearance),
    translation: normalizeTranslation(raw.translation, fallback.translation),
    gamepage: normalizeGamepage(raw.gamepage, fallback.gamepage),
    prices: normalizePrices(raw.prices, fallback.prices),
    links: normalizeLinks(raw.links, fallback.links),
    dlc: normalizeDlc(raw.dlc, fallback.dlc),
    region: normalizeRegion(raw.region, fallback.region),
    toasts: normalizeToasts(raw.toasts, fallback.toasts),
  };
}

export function loadSettings() {
  let raw = null;
  try {
    raw = GM_getValue(SETTINGS_KEY, null);
  } catch {
    raw = null;
  }
  return normalizeSettings(raw);
}

/** Merge a patch one level deep; arrays and primitives replace. */
export function mergeSettingsPatch(target, patch) {
  const next = { ...target };
  for (const key of Object.keys(patch || {})) {
    const value = patch[key];
    next[key] = isPlainObject(value) && isPlainObject(target?.[key])
      ? { ...target[key], ...cloneValue(value) }
      : cloneValue(value);
  }
  return next;
}

let savedSettings = loadSettings();
let previewSettings = null;
const savedListeners = new Set();

export function getSettings() {
  return previewSettings ?? savedSettings;
}

export function getSavedSettings() {
  return savedSettings;
}

export function snapshotSettings() {
  return cloneValue(savedSettings);
}

export function beginSettingsPreview() {
  previewSettings = cloneValue(savedSettings);
}

export function setSettingsPreview(next) {
  previewSettings = normalizeSettings(next);
  return previewSettings;
}

export function endSettingsPreview() {
  previewSettings = null;
}

export function isPreviewing() {
  return previewSettings !== null;
}

/** Subscribe to persisted writes; returns an unsubscribe function. */
export function onSettingsSaved(listener) {
  savedListeners.add(listener);
  return () => savedListeners.delete(listener);
}

export function getTranslationSettings() {
  return getSettings().translation;
}

export function getAppearanceSettings() {
  return getSettings().appearance;
}

export function getGamepageSettings() {
  return getSettings().gamepage;
}
export function getPricesSettings() {
  return getSettings().prices;
}
export function getLinksSettings() {
  return getSettings().links;
}

export function getDlcSettings() {
  return getSettings().dlc;
}

export function getRegionSettings() {
  return getSettings().region;
}

/**
 * Merge a partial patch into both layers, normalize, persist and notify
 * subscribers. The active preview keeps its draft values except where the
 * patch touches them.
 * @param {Partial<ReturnType<typeof loadSettings>>} patch
 */
export function saveSettings(patch) {
  savedSettings = normalizeSettings(mergeSettingsPatch(savedSettings, patch));
  if (previewSettings) {
    previewSettings = normalizeSettings(mergeSettingsPatch(previewSettings, patch));
  }
  try {
    GM_setValue(SETTINGS_KEY, savedSettings);
  } catch (error) {
    logError(Codes.SETTINGS_PERSIST, 'failed to persist settings', { error });
  }
  for (const listener of [...savedListeners]) {
    try {
      listener(savedSettings, patch);
    } catch (error) {
      logError(Codes.BUS_LISTENER, 'a settings-saved listener threw', { error });
    }
  }
  return savedSettings;
}

export function resetSettings() {
  savedSettings = getDefaults();
  previewSettings = null;
  try {
    GM_setValue(SETTINGS_KEY, savedSettings);
  } catch {
    /* storage unavailable */
  }
  return savedSettings;
}
