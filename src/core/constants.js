export const SCRIPT_NAME = 'Steam Plus';
export const AUTHOR_NAME = 'NemoKing1210';
export const AUTHOR_URL = 'https://github.com/NemoKing1210';
export const REPO_URL = 'https://github.com/NemoKing1210/steam-plus';
export const SETTINGS_KEY = 'sp_settings_v1';
export const TRANSLATION_CACHE_KEY = 'sp_translation_cache_v1';
export const PRICES_CACHE_KEY = 'sp_prices_cache_v1';
export const DLC_CACHE_KEY = 'sp_dlc_cache_v1';
export const SETTINGS_DOCK_KEY = 'sp_settings_dock_v1';
export const SETTINGS_TAB_KEY = 'sp_settings_tab_v1';
export const SETTINGS_PREVIEW_KEY = 'sp_settings_preview_v1';

/** Translation cache TTL, ms (7 days). */
export const TRANSLATION_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
/** Debounce for persisting the translation cache to GM storage. */
export const CACHE_PERSIST_MS = 1000;
/** Max translations persisted in storage (LRU trim). */
export const TRANSLATION_CACHE_MAX_ENTRIES = 2000;
/** Max parallel provider requests. */
export const MAX_CONCURRENT_REQUESTS = 3;
/** Max characters per provider request (text is hard-split beyond this). */
export const MAX_REQUEST_TEXT_LENGTH = 4000;
/** Regional price cache TTL, ms (1 hour). */
export const PRICE_CACHE_TTL_MS = 60 * 60 * 1000;
/** Exchange rates cache TTL, ms (24 hours). */
export const FX_RATES_TTL_MS = 24 * 60 * 60 * 1000;
/** Max parallel regional price requests. */
export const MAX_PRICE_REQUESTS = 3;
/** Add-on content cache TTL, ms (24 hours). */
export const DLC_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
/** Owned-apps cache TTL, ms (30 minutes) — purchases change during a session. */
export const DLC_OWNED_TTL_MS = 30 * 60 * 1000;
/** Max add-on entries listed for one game (huge DLC catalogs are truncated). */
export const MAX_DLC_ITEMS = 300;
/** Max parallel per-add-on detail requests. */
export const MAX_DLC_REQUESTS = 3;
/** Max add-on detail entries kept in the add-on cache (oldest trimmed). */
export const DLC_CACHE_MAX_DETAILS = 2000;
/** Anonymous guest request timeout, ms. */
export const REGION_REQUEST_TIMEOUT_MS = 45000;
/** Cap for the rewritten guest document to reach window load, ms; boot continues regardless. */
export const REGION_BOOT_TIMEOUT_MS = 30000;
/** Cap for loading missing guest bundles before replaying init scripts, ms. */
export const REGION_ASSET_TIMEOUT_MS = 10000;
/** Min typed chars before guest search suggestions are requested. */
export const SEARCH_MIN_TERM_LENGTH = 2;
/** Debounce for guest search suggestion requests, ms. */
export const SEARCH_SUGGEST_DEBOUNCE_MS = 350;
/** Max guest search rows (settings value is clamped to 1–this). */
export const SEARCH_MAX_ROWS = 20;
/** Row-count choices offered for guest search results. */
export const SEARCH_ROW_OPTIONS = [3, 5, 8, 10, 15, 20];
/** Debounce for DOM mutation rescans. */
export const SCAN_DEBOUNCE_MS = 450;
/** Debounce for applying a settings draft to the live page, ms. */
export const SETTINGS_PREVIEW_DEBOUNCE_MS = 120;
/** CSS class prefix used by every element we create (excluded from scans). */
export const CSS_PREFIX = 'sp-';

/** Appearance theme modes. */
export const APPEARANCE_THEMES = ['auto', 'dark', 'light'];
/** Appearance background modes. */
export const APPEARANCE_BACKGROUNDS = ['theme', 'tint', 'custom'];
/** Appearance font modes. */
export const APPEARANCE_FONTS = ['default', 'system', 'serif', 'mono', 'custom'];
/** Night schedule modes. */
export const APPEARANCE_NIGHT_SCHEDULES = ['off', 'system', 'fixed'];
/** Max night filter strength, percent. */
export const APPEARANCE_MAX_STRENGTH = 80;
/** Max custom font-family length, characters. */
export const APPEARANCE_FONT_MAX = 120;
/** Steam's own accent, the default and the untouched-look sentinel. */
export const DEFAULT_ACCENT = '#66c0f4';

/** @typedef {Object} TranslationSettings */
const DEFAULT_TRANSLATION = {
  /** Master switch for the whole translation feature. */
  enabled: true,
  /** Provider id from the provider registry. */
  provider: 'google-free',
  /** 'manual' — show a per-block translate button; 'auto' — translate as soon as content appears. */
  trigger: 'manual',
  /** 'below' — render translation under the original; 'replace' — swap original text. */
  display: 'below',
  /** ISO 639-1 code or 'auto' (Steam/browser language). */
  targetLanguage: 'auto',
  /** Render cached translations immediately without pressing the button. */
  showCached: true,
  /** Which content scopes are translated (keys of the target registry). */
  scopes: {
    gameDescription: true,
    gameReviews: true,
    profileComments: true,
    gameNews: true,
    newsArticle: true,
    guides: true,
  },
};

/** Game page block visibility: master switch + per-block hide/compact flags. */
const DEFAULT_GAMEPAGE = {
  /** Master switch for hiding blocks on store game pages. */
  enabled: true,
  /** Block ids (see features/gamepage/blocks.js) mapped to hidden flags. */
  hidden: {
    media: false,
    purchase: false,
    description: false,
    dlc: false,
    sysreq: false,
    reviews: false,
    curators: false,
    events: false,
    details: false,
    recommendations: false,
    sale: false,
    edition: false,
    earlyaccess: false,
  },
  /** Block ids mapped to compact (slimmed) flags; hidden wins when both are set. */
  compact: {
    earlyaccess: false,
  },
};

/** Regional price comparison on store game pages. */
const DEFAULT_PRICES = {
  /** Master switch for the regional prices block. */
  enabled: true,
  /** Load prices automatically; otherwise show a per-page load button. */
  autoLoad: true,
  /** Store country codes (`cc` API param) to compare, in display order. */
  regions: ['US', 'DE', 'GB', 'PL', 'UA', 'KZ', 'TR'],
  /** Block placement: 'purchase' (below buy options), 'sidebar', 'description'. */
  position: 'purchase',
  /** Row order: 'custom' (as listed), 'priceAsc', 'discountDesc'. */
  sort: 'custom',
  /** Show the original (pre-discount) price next to the final one. */
  showOriginal: true,
  /** Show the Steam-green discount badge. */
  showDiscount: true,
  /** Show the converted-price difference against the visitor's own price. */
  showSavings: true,
  /** Highlight the cheapest comparable region. */
  highlightCheapest: true,
  /** Pin the visitor's own store price as the first row. */
  showHomeRow: true,
  /** Convert prices into this currency: 'auto' (own store currency), 'off', or an ISO code. */
  convertTo: 'auto',
  /** Show the converted price next to Steam's own formatted price. */
  showConverted: true,
  /** Start with the comparison block collapsed; the header chevron expands it. */
  collapsed: true,
};

/** Region bypass: guest reload of store pages blocked with “unavailable in your region”. */
const DEFAULT_REGION = {
  /** Master switch for the region bypass. */
  enabled: true,
  /** Show guest-region suggestions under the store search box. */
  searchEnabled: true,
  /** Max guest-only rows under the search box (1–10). */
  searchMaxRows: 6,
  /** 'auto' — replace blocked pages immediately; 'manual' — show an offer button first. */
  mode: 'auto',
  /** Optional Steam store country override (`cc`) for guest requests, '' = keep mine. */
  countryCode: '',
  /** Route the anonymous fetch through an HTTP gateway (IP-based locks). */
  proxyEnabled: false,
  /** Gateway address without scheme (host) plus optional port. */
  proxyHost: '',
  proxyPort: '',
  /** Optional HTTP Basic auth for the gateway. */
  proxyUser: '',
  proxyPass: '',
  /** How the target URL is appended to host:port: 'gateway' | 'path' | 'query'. */
  proxyMode: 'gateway',
  /** Show the guest-fetch notice banner on bypassed pages (hidden by default). */
  showBanner: false,
};

/** External links: user-defined quick links to other stores and databases on game pages. */
const DEFAULT_LINKS = {
  /** Master switch for the external links block. */
  enabled: true,
  /** Block placement: 'purchase' (above buy options), 'sidebar', 'description'. */
  position: 'purchase',
  /** Open links in a new tab. */
  openInNewTab: true,
  /** User links: { id, name, url (template with {name} / {appid}), icon, enabled }. */
  items: [
    {
      id: 'steamdb',
      name: 'SteamDB',
      url: 'https://steamdb.info/app/{appid}/',
      icon: 'https://steamdb.info/favicon.ico',
      enabled: true,
    },
    {
      id: 'protondb',
      name: 'ProtonDB',
      url: 'https://www.protondb.com/apps/{appid}',
      icon: 'https://www.protondb.com/favicon.ico',
      enabled: true,
    },
    {
      id: 'hltb',
      name: 'HowLongToBeat',
      url: 'https://howlongtobeat.com/?q={name}',
      icon: 'https://howlongtobeat.com/favicon.ico',
      enabled: true,
    },
  ],
};

/** Add-on content (DLC) list with purchase status on store game pages. */
const DEFAULT_DLC = {
  /** Master switch for the add-on content block. */
  enabled: true,
  /** Block placement: 'purchase' (above buy options), 'sidebar', 'description'. */
  position: 'purchase',
  /** Row order: 'missing' (not owned first) or 'store' (Steam order). */
  sort: 'missing',
  /** Start with the list collapsed; the header chevron expands it. */
  collapsed: true,
  /** Show the owned/total counter in the header. */
  showSummary: true,
  /** List add-ons that are already owned. */
  showOwned: true,
  /** Show prices for the add-ons that are not owned. */
  showPrices: true,
  /** Show the add-on's store capsule image in each row. */
  showThumbnails: true,
  /** Show the add-on's release date in each row. */
  showReleaseDate: true,
  /** Open add-on images in the built-in viewer on click. */
  viewer: true,
  /** Show the thumbnail strip inside the viewer. */
  viewerThumbnails: true,
  /** Wrap around from the last add-on image to the first. */
  viewerLoop: true,
};

export const DEFAULT_APPEARANCE = {
  /** Master switch; off restores the Steam-native look. */
  enabled: true,
  /** 'auto' follows the page, 'dark' / 'light' force the Steam Plus UI. */
  theme: 'auto',
  /** Any valid hex color; Steam blue by default. */
  accent: DEFAULT_ACCENT,
  /** 'theme', 'tint' (mix the accent in) or 'custom' (backgroundCustom). */
  background: 'theme',
  backgroundCustom: '#1b2838',
  /** 'default', 'system', 'serif', 'mono' or 'custom' (fontCustom). */
  font: 'default',
  fontCustom: '',
  /** Apply the chosen font to Steam's own text too. */
  siteFont: false,
  glass: false,
  reduceMotion: false,
  /** Opt-in repaint of Steam's own chrome. */
  siteSkin: false,
  /** Night filter strengths, percent. */
  dim: 0,
  blueLight: 0,
  /** 'off' always applies a strength, 'system' follows the dark page, 'fixed' uses the window. */
  nightSchedule: 'off',
  nightFrom: '22:00',
  nightTo: '07:00',
};

export const DEFAULT_SETTINGS = {
  /** UI language: 'auto' or one of SUPPORTED_LOCALES. */
  language: 'auto',
  /** Theme, accent, font, effects and night filter. */
  appearance: DEFAULT_APPEARANCE,
  translation: DEFAULT_TRANSLATION,
  /** Hidden blocks on store game pages (`/app/<id>`). */
  gamepage: DEFAULT_GAMEPAGE,
  /** Regional price comparison on store game pages. */
  prices: DEFAULT_PRICES,
  /** External links to other stores and databases on game pages. */
  links: DEFAULT_LINKS,
  /** Add-on content list with purchase status on store game pages. */
  dlc: DEFAULT_DLC,
  /** Region bypass for store pages blocked with “unavailable in your region”. */
  region: DEFAULT_REGION,
  /** Toast notifications: master switch, screen corner, auto-hide ms (0 = sticky). */
  toasts: {
    enabled: true,
    position: 'bottom-right',
    duration: 5000,
  },
};

/** Deep-cloned defaults, used on reset. */
export function getDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
}
