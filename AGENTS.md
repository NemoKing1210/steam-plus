# AGENTS.md — Steam Plus

Instructions for AI coding agents working in this repository.

## Project

Userscript that improves Steam Store (`store.steampowered.com`) and Steam
Community (`steamcommunity.com`). Stage 1 ships a full settings panel and
content translation (game descriptions, reviews, profile comments, news),
with more Steam improvements planned. Built with Vite and
`vite-plugin-monkey` for Tampermonkey, Violentmonkey, ScriptCat, and
compatible managers.

- Source entry point: `src/main.js`
- Version source of truth: `package.json`
- Generated install artifacts: `steam-plus.user.js` (readable — the file to
  publish on Greasy Fork), `steam-plus.user.min.js` (minified alternative,
  never published on Greasy Fork) and `steam-plus.meta.js` (metadata for the
  readable build), all produced only by `npm run build`
- Docs: `README.md`, `CHANGELOG.md` (Keep a Changelog + SemVer),
  `DESIGN.md` (visual rules for all injected UI — see Design below), and
  `TODO.md` (task backlog — see Task backlog below)
- License: MIT

Edit files under `src/`. Never hand-edit generated `.user.js` / `.meta.js`
files; regenerate them with `npm run build`.

## Task backlog (`TODO.md`)

`TODO.md` is the single source of truth for planned work. Check it before
starting any non-trivial change, and record new work there instead of leaving
it implicit in a branch or conversation.

### Adding a task

A task is written for an agent that does not have the conversation that
produced it. Record every new entry as a mini-plan, never as a title with a
wish:

- **Context** — the user problem, the current behaviour and why the work
  matters now.
- **Current state** — the modules, files, selectors, settings and storage
  keys involved, verified in the repo (cite paths); state what already exists
  and what is missing.
- **Approach** — the intended implementation, data sources and their limits,
  and alternatives rejected with the reason.
- **Scope and non-goals** — what the task does not cover.
- **Risks and edge cases** — Steam DOM churn, GM storage, session/auth,
  request bounds, locale parity, ToS and rate limits.
- **Verification** — observable acceptance criteria plus the checks on a live
  Steam page.
- **Dependencies and open questions** — blocking tasks and decisions the user
  must make.

If a future agent cannot start from the entry alone, the entry is
under-specified. Keep it factual and readable, but never drop a detail that
would otherwise have to be rediscovered. When implementation teaches
something new, update the entry instead of leaving the correction only in the
conversation.

The **Plan** section is different: it is the concrete execution plan written
when the task is picked up, after re-reading the current code. The entry's
approach records the design intent; the plan records the steps actually being
taken.

### Picking a task

1. Read `TODO.md` and take the highest-priority unblocked task from **Next**;
   fall back to **Backlog**. Never start a blocked entry.
2. Read its context, current state, approach, risks and acceptance criteria,
   then the code, docs and live behaviour it names. If the task is ambiguous,
   conflicts with these rules, or needs a product decision, ask before
   writing code.
3. Move the entry to **In progress**, set `Status: in-progress` and record the
   start date.

### Planning before implementation

No implementation starts without a written plan. Fill the task's **Plan**
section before touching code:

- the goal and the non-goals in one or two sentences;
- every file/module to change and why;
- ordered steps, each with its own verification;
- risks and edge cases (GM storage, locale parity, Steam DOM churn, request
  limits, region rewriting);
- the verification commands plus the manual checks on a live Steam page.

For an `S` task the plan may live in the response while the entry stays
compact; for `M`/`L` tasks keep it in the entry. Get explicit user approval
before executing a plan that changes stored settings or their schema, adds a
dependency, changes public behaviour, or spans more than one feature area.

### Executing

- Follow the repo conventions in this file — import direction, `sp-` prefix,
  single scan pipeline, locale parity, versioning.
- Keep to the task scope. Do not bundle drive-by refactors; split a task that
  grows and record the remainder in `TODO.md`.
- Tick acceptance criteria as they are met. If work stops, leave the entry in
  **In progress** with what is done and what remains; if it cannot continue,
  move it to **Blocked** with the reason.

### Finishing

A task is `done` only when all are true:

- [ ] Every acceptance criterion is checked off.
- [ ] `npm run ci` passes (build + artifact verification).
- [ ] Version bumped in `package.json` and `package-lock.json`, the
      `CHANGELOG.md` entry added, and the `README.md` badge and Status line
      synchronized.
- [ ] New user-facing strings exist in all ten locales with identical key
      order; changed UI was checked against `DESIGN.md` and on a live Steam
      page.
- [ ] Docs are updated for behaviour changes (`AGENTS.md`, `DESIGN.md`,
      `docs/`).

Then move the entry to **Done** with `Status: done`, the completion date and
the version that shipped it (`unreleased` until the bump lands). Never mark a
task done without this verification.

## Repository layout

```text
steam-plus/
├── AGENTS.md               # This file: architecture and repo conventions
├── DESIGN.md               # Visual rules for every injected UI element
├── TODO.md                 # Task backlog and task lifecycle convention
├── src/
│   ├── main.js             # Entry: locale init, MutationObserver scan loop
│   ├── core/
│   │   ├── constants.js    # DEFAULT_SETTINGS, storage keys, limits, timings
│   │   ├── settings.js     # Settings state, normalization, persistence
│   │   └── bus.js          # Minimal pub/sub (on / off / emit)
│   ├── i18n/
│   │   ├── index.js        # configureLocale / getLocale / t
│   │   ├── meta.js         # SUPPORTED_LOCALES, aliases, native names
│   │   └── locales/        # One file per locale + index.js registry
│   │       ├── index.js    # TRANSLATIONS map (en, ru, de, es, fr,
│   │       │               #   pt-BR, zh-CN, ja, ko, pl)
│   │       └── en.js ru.js de.js es.js fr.js pt-BR.js zh-CN.js ja.js ko.js pl.js
│   ├── translation/
│   │   ├── engine.js       # Scan → controllers → request queue → cache
│   │   ├── providers/
│   │   │   ├── index.js    # Provider registry (registerProvider)
│   │   │   └── google-free.js # Free Google endpoint (client=gtx, no key)
│   │   ├── targets/
│   │   │   ├── index.js    # Target registry (registerTarget)
│   │   │   ├── all.js      # Imports every target module (side effects)
│   │   │   └── game-description.js game-reviews.js profile-comments.js game-news.js
│   │   ├── cache.js        # GM-backed cache (TTL, LRU trim, debounced persist)
│   │   └── ui/
│   │       └── controller.js  # TranslatableNode: button + below/replace render
│   ├── features/
│   │   ├── appearance/
│   │   │   ├── index.js    # Boot apply, settings:appearance / region / navigation listeners
│   │   │   ├── config.js   # Themes, accent presets, font stacks, style ids, data-* attrs
│   │   │   ├── palette.js  # derivePalette → --sp-* overrides (+ dark-only skin roles)
│   │   │   ├── engine.js   # Owns both generated sheets and the html data-sp-* attributes
│   │   │   ├── night.js    # Pure schedule and layer math (cross-midnight window)
│   │   │   ├── night-mode.js # Single .sp-night-overlay with two multiply layers
│   │   │   └── site-skin.js # Allowlisted colors-only Steam repaint CSS
│   │   ├── gamepage/
│   │   │   ├── blocks.js   # Hideable store game-page blocks + CSS builder
│   │   │   └── index.js    # CSS-driven hiding, URL watcher, bus listener, skip setter
│   │   ├── prices/
│   │   │   ├── regions.js  # Compared store regions (no FX — see fx.js)
│   │   │   ├── fx.js       # Live exchange rates (2 providers + 24h GM cache)
│   │   │   ├── api.js      # Same-origin appdetails price fetching (bounded)
│   │   │   ├── cache.js    # GM-backed price cache (1h TTL)
│   │   │   ├── ui.js       # Comparison block renderer (states + rows)
│   │   │   └── index.js    # Mount/teardown, anchors, bus listener
│   │   ├── links/
│   │   │   ├── template.js # {name} / {appid} URL templates, game context
│   │   │   ├── ui.js       # External links chip block renderer
│   │   │   └── index.js    # Mount/teardown, anchors, bus listener
│   │   ├── dlc/
│   │   │   ├── api.js      # Add-on ids/details (appdetails) + store-page prefill + owned apps
│   │   │   ├── cache.js    # GM-backed add-on/ownership cache (24h / 30min)
│   │   │   ├── ui.js       # Add-on block renderer (rows, ownership, collapse)
│   │   │   └── index.js    # Mount/teardown, lazy detail loading, bus listener
│   │   ├── region/
│   │   │   ├── detect.js   # Region-error detection + store page ids
│   │   │   ├── request.js  # Anonymous guest fetch (cookies, cc, proxy URL)
│   │   │   ├── inject.js   # Document rewrite + banner/offer/status UI
│   │   │   ├── bypass.js   # Guest fetch → parse → rewrite orchestrator
│   │   │   └── index.js    # Detection lifecycle, URL watcher, bus listener
│   │   └── settings/
│   │       ├── index.js    # Settings entry: header button in the account
│   │       │               #   menu bar, GM menu command, pages
│   │       ├── panel.js    # Dock shell: header/search, rail, pages, preview,
│   │       │               #   draft → preview → save lifecycle
│   │       ├── dock.js     # Dock width constants and clamping (min/max/full)
│   │       ├── preview-model.js # PREVIEW_ON_SAVE paths, safe-draft preview,
│   │       │               #   changed-section diffing
│   │       ├── search-index.js # Search tokenizer + entry scoring
│   │       ├── spotlight.js # Live-page highlight and temporary reveal for preview keys
│   │       ├── previews/   # One decorative board per settings page
│   │       │   ├── index.js     # getPreview(id) registry
│   │       │   ├── highlight.js # applyHighlight(targets, key) (shared parts)
│   │       │   ├── general.js appearance.js translation.js gamepage.js prices.js
│   │       │   └── links.js dlc.js region.js
│   │       ├── controls.js # Row / switch / select / segmented / text / button
│   │       └── tabs/
│   │           ├── general.js       # Interface language, toasts, reset
│   │           ├── appearance.js    # Theme, colors, typography, effects, night
│   │           ├── translation.js   # Enabled, provider, trigger, display, scopes
│   │           ├── gamepage.js      # Master switch + per-block hide grid + Early Access tri-state
│   │           ├── prices.js        # Regions, position, sort, display toggles
│   │           ├── links.js         # External links list editor (templates, icons)
│   │           ├── dlc.js           # Add-on block switch, position, sort, display, cache
│   │           ├── region.js        # Mode, country, banner, proxy, region search
│   │           ├── cache-pane.js    # Translation cache meter + entry list
│   │           ├── about.js         # Product hero, author, repository
│   │           └── backup.js        # Settings export (file/clipboard) + validated import
│   ├── styles/
│   │   ├── tokens.css      # :root design tokens (sp- palette — DESIGN.md)
│   │   └── app.css         # Injected styles, sp- prefix (GM_addStyle via build)
│   ├── ui/
│   │   ├── toast.js        # Toast notifications (positions, dedup, actions)
│   │   └── viewer.js       # Fullscreen image viewer (zoom, pan, rotate, gallery)
│   └── utils/
│       ├── dom.js          # el, append, debounce, isOwnUi, resolveTargetLanguage
│       ├── color.js        # Hex parsing, mixing, WCAG contrast, bestTextColor
│       ├── gameAnchors.js  # resolveGameAnchor / placeGameBlock (buy options, sidebar, description)
│       ├── navigation.js   # watchStoreNavigation (shared SPA URL watcher)
│       └── scrollLock.js   # counted page scroll lock for modal overlays
├── scripts/
│   ├── lib/artifacts.mjs   # ARTIFACT_FILES list (single source of truth)
│   ├── copy-dist.mjs       # dist/ → root artifact copy
│   └── verify-artifacts.mjs# byte identity + readable/minified build checks
├── site/                   # Eleventy marketing website (own package)
│   ├── package.json        # steam-plus-site scripts and devDependencies
│   ├── eleventy.config.js  # src/ → _site/, pathPrefix from lib/config.js
│   ├── lib/
│   │   ├── config.js       # BASE_PATH, SITE_ORIGIN, repo/raw URLs
│   │   ├── docs.js         # README → documentation HTML + TOC
│   │   ├── sections.js     # README heading contract (canonical ids)
│   │   ├── changelog.js    # Keep a Changelog parser, latest-10 limit
│   │   └── validate.js     # locale key collection and parity assertions
│   ├── scripts/copy-assets.mjs # docs/screenshots → site/src/assets
│   ├── src/
│   │   ├── _data/          # site.js, locales.js, docs.js, updates.js
│   │   ├── _includes/      # layouts/base.njk, partials/*
│   │   ├── locales/        # en.json … pl.json (identical key sets)
│   │   ├── assets/         # styles.css, site.js, favicon.svg, favicons/
│   │   ├── index.njk       # root browser-language redirect
│   │   ├── landing.njk     # /<locale>/ from the locale JSON
│   │   ├── docs.njk        # /<locale>/docs/ from the README
│   │   ├── updates.njk     # /<locale>/updates/ from CHANGELOG.md
│   │   └── 404.njk robots.njk sitemap.njk
│   ├── test/               # config, locales, docs, changelog, design, build
│   └── _site/              # Build output (gitignored)
├── dist/                   # Build output (gitignored)
├── steam-plus.user.js      # Generated readable bundle (do not hand-edit)
├── steam-plus.user.min.js  # Generated minified bundle (do not hand-edit)
├── steam-plus.meta.js      # Generated metadata (do not hand-edit)
├── vite.config.js          # Build + ==UserScript== metadata
├── package.json            # Version source of truth
└── .github/workflows/ci.yml# Build + verify gate
                          # pages.yml deploys site/_site to GitHub Pages
```

## Module reference

### `src/main.js` — entry and scan loop

Owns the single page-level `MutationObserver` and the debounced scan loop:

- `init()`: `configureLocale(getSettings().language)` → `pagehide` cache
  flush hooks (once) → `region:rewrote` subscription (once) →
  `bootDocument()`: all feature inits (their one-shot bus/window
  subscriptions are once-guarded, the DOM-applying part always re-runs;
  `initAppearanceFeature()` runs first so the dock and every block render in
  the chosen palette) → initial `scheduleScan()` → scan-observer attach
  (previous observer disconnected first).
- `handleRegionRewrote()`: after a region bypass replaces the document,
  waits for window load (`waitForBootComplete`, bounded) → strips signed-out
  chrome → `bootDocument()` → inserts the region banner → emits
  `region:injected` so content features refresh on the fresh DOM.
- `runScan()` drains `pendingScanNodes`; the first scan is a full-document
  pass (`hasInitialScan` drops the collected nodes), later scans process only
  added nodes. Nodes belonging to our own UI are skipped via `isOwnUi()`.
- The observer filters added nodes whose `closest('.sp-panel-dock,
  .sp-confirm-overlay, .sp-toasts, .sp-settings-btn, …')` hits before they
  ever reach the queue; every added node is a scan root, so Steam re-renders
  are picked up automatically. The full class list lives in `main.js` and
  `isOwnUi()` and must stay in sync. It includes `.sp-night-overlay` (the
  fixed full-page filter), so adding or removing a night layer never queues
  a translation scan.

Do not add a second observer or scan loop anywhere else — route new page
watchers through the existing pipeline.

### `src/core/constants.js`

Single place for magic values. Notable entries:

- `SCRIPT_NAME`, storage keys `SETTINGS_KEY = 'sp_settings_v1'`,
  `TRANSLATION_CACHE_KEY = 'sp_translation_cache_v1'`,
  `PRICES_CACHE_KEY = 'sp_prices_cache_v1'`,
  `DLC_CACHE_KEY = 'sp_dlc_cache_v1'`; dock UI keys
  `SETTINGS_DOCK_KEY = 'sp_settings_dock_v1'` (width),
  `SETTINGS_TAB_KEY = 'sp_settings_tab_v1'` (last page),
  `SETTINGS_PREVIEW_KEY = 'sp_settings_preview_v1'` (board collapsed).
- Settings UI timing: `SETTINGS_PREVIEW_DEBOUNCE_MS` (120).
- Translation limits: `TRANSLATION_CACHE_TTL_MS` (7 days),
  `TRANSLATION_CACHE_MAX_ENTRIES` (2000, LRU trim),
  `MAX_CONCURRENT_REQUESTS` (3), `MAX_REQUEST_TEXT_LENGTH` (4000 chars,
  hard-split), `SCAN_DEBOUNCE_MS` (450), `CACHE_PERSIST_MS` (1000).
- Add-on limits: `DLC_CACHE_TTL_MS` (24 h), `DLC_OWNED_TTL_MS` (30 min),
  `MAX_DLC_ITEMS` (300 rows per game), `MAX_DLC_REQUESTS` (3 parallel),
  `DLC_CACHE_MAX_DETAILS` (2000 entries, oldest trimmed).
- Region limits: `REGION_REQUEST_TIMEOUT_MS` (45000).
- Appearance: `APPEARANCE_THEMES` (`auto`/`dark`/`light`),
  `APPEARANCE_BACKGROUNDS` (`theme`/`tint`/`custom`), `APPEARANCE_FONTS`,
  `APPEARANCE_NIGHT_SCHEDULES` (`off`/`system`/`fixed`),
  `APPEARANCE_MAX_STRENGTH` (80), `APPEARANCE_FONT_MAX` (120),
  `DEFAULT_ACCENT` (`#66c0f4`) and `DEFAULT_APPEARANCE`.
- `DEFAULT_TRANSLATION`, `DEFAULT_APPEARANCE` and `DEFAULT_SETTINGS`;
  `getDefaults()` returns a deep clone (the objects are shared constants —
  never mutate them directly).

### `src/core/settings.js`

Module-level `settings` loaded once at import (`loadSettings()`), normalizers
per field, `saveSettings(patch)` merges → normalizes → persists → returns the
new state. Public API: `loadSettings`, `getSettings`,
`getTranslationSettings`, `getAppearanceSettings`, `saveSettings`,
`resetSettings`.

Key facts that must survive refactors:

- Two layers: `savedSettings` (persisted) and `previewSettings` (the open
  dock's safe draft). `getSettings()` returns the preview when one is
  active, so every feature sees previewed values; `getSavedSettings()` and
  `snapshotSettings()` always read the persisted state. Preview API:
  `beginSettingsPreview()` (clone saved), `setSettingsPreview(next)`
  (normalize + activate), `endSettingsPreview()` (back to saved),
  `isPreviewing()`.
- `onSettingsSaved(listener)` subscribes to persisted writes and returns an
  unsubscribe; the open dock uses it to merge external writes into its
  draft without reverting them on Cancel.
- `saveSettings()` patches both layers, persists, and notifies
  `onSettingsSaved` — but does **not** emit feature bus events. The caller
  (settings UI) emits the matching `settings:*` event afterwards. Keep this
  separation: persistence in `core`, reactions in the UI/features via the
  bus.
- Every value is normalized on load and on save (locale whitelist,
  trigger `'auto' | 'manual'`, display `'below' | 'replace'`,
  target language regex, scope booleans defaulting to enabled). Unknown
  values fall back to defaults, never crash. The `appearance` block is
  normalized the same way: theme/background/font/schedule whitelists,
  `normalizeHex` for both colors, strengths clamped to 0–80 and times
  forced to `HH:MM`.
- GM storage is wrapped in try/catch — a userscript sandbox without storage
  must not break the page.

### `src/core/bus.js`

Minimal pub/sub: `on(event, fn)` (returns an unsubscribe fn), `off`,
`emit(event, payload)`. Listener exceptions are caught and logged with code
`SP-1001` — one bad listener never kills the others. Emitted events:

- `settings:translation` — emitted by the dock on the live-preview tick when
  the section changed, and by Save. The engine listens and reconciles live
  controllers (`applyTranslationSettings`); automatic translation paths skip
  work while `isPreviewing()`.
- `settings:appearance` — emitted on the preview tick and on Save. The
  appearance feature re-derives the palette, rewrites both generated sheets
  and re-applies the night overlay; the settings button dot also listens.
  Appearance is fully live (absent from `PREVIEW_ON_SAVE`), so there is no
  on-save path.
- `settings:gamepage` — emitted alongside `settings:translation`. The
  gamepage feature listens and rebuilds its hiding stylesheet
  (`applyGamepageSettings`).
- `settings:prices` — emitted on the preview tick and on Save. The prices
  feature listens and, while previewing, repaints from cached data without
  fetching (`applyPricesPreview`); otherwise it remounts (`applyPricesSettings`).
- `settings:links` — emitted on the preview tick and on Save. The links
  feature listens and remounts its chip block (`applyLinksSettings`).
- `settings:dlc` — emitted on the preview tick and on Save. The add-on
  content feature listens and repaints its block without fetching while
  previewing (`applyDlcPreview`); otherwise remounts (`applyDlcSettings`).
- `settings:region` — emitted on the preview tick and on Save. The region
  feature listens and re-evaluates the current page (`applyRegionSettings`);
  the whole section is on-save, so the preview tick emits it only when Save
  makes it real.
- `region:rewrote` — emitted by `bypassRegionBlock()` after replacing the
  error document with guest HTML. `main.js` boots features into it, then
  emits `region:injected` below.
- `region:injected` — emitted by `main.js` once features are live on the
  fresh document (the URL never changes, so no watcher would fire).
  Translation rescans, prices remounts, gamepage re-applies — the uniform
  refresh contract every content feature honors.

### `src/core/debug.js` — diagnostics

Structured console logging. Every failure carries a stable `SP-####` code
(grep the code to find the throw site): `Codes` registry, `fail(code,
message, details, cause)` to build coded errors, `logError`/`logWarn`
(always printed, styled badge + details object), `logInfo(area, …)`
(verbose only — enable with `localStorage sp_debug=1` or
`window.__SP_DEBUG__=true`), `previewText()` for safe text excerpts.
Rules: log once per user-visible failure at the outermost point
(`SP-1201` in the controller, carrying the origin `cause` code +
provider/scope/lang context); layers below only throw coded errors.
Storage hiccups are warnings (`SP-1210`/`SP-1211`), never silent.
- `settings:language` — emitted by the General page on language change/reset;
  reserved for future feature listeners (the panel re-renders itself directly
  after emitting).

### `src/translation/engine.js` — orchestration

- Concurrency-limited queue: `enqueue(task)` + `pump()` allow at most
  `MAX_CONCURRENT_REQUESTS` in flight. All provider traffic goes through this
  queue via `translateText()` — never call a provider directly from features.
- `translateText(text)`: reads current settings, resolves the provider and
  target language, checks the cache (key `provider|to|text`), queues the
  request on miss, stores the result. Failures are **not** cached.
- `scanForTranslatable(root)`: for each enabled target, `querySelectorAll`
  under the root and attach a `TranslatableNode` per unmatched element;
  elements inside own UI (`.sp-translation`, `.sp-translate-btn`) are
  skipped. Attach state lives in a `WeakMap<Element, TranslatableNode>`.
  New controllers start hidden: with `showCached` on, a cache hit renders
  instantly; otherwise the button appears once the element is near the
  viewport (`pendingVisible`, rAF-throttled scroll/resize checks, 500px
  margin) and `auto` trigger fires only then — off-screen content costs
  no requests.
- `applyTranslationSettings()` (bus listener): disables → full teardown
  (`pruneAll`); otherwise prunes disabled scopes, rescans the document and
  pushes config changes into live controllers (`onConfigChange`).
- `initTranslationEngine()` loads the memory cache and subscribes to the bus.

### `src/translation/cache.js`

Memory-first cache over `GM_getValue`/`GM_setValue`:

- `loadMemoryCache()` reads the persisted entries once, dropping expired ones
  (TTL check). Reads/writes go through the in-memory `Map`.
- `getCachedTranslation(provider, to, text)` / `setCachedTranslation(...)`;
  writes are persisted debounced (`CACHE_PERSIST_MS`) with an LRU trim to
  `TRANSLATION_CACHE_MAX_ENTRIES` at flush time.
- `persistCacheNow()` flushes pending writes **synchronously** (cancels the
  timer); it is bound to `pagehide` in `main.js` so nothing is lost when the
  tab closes.
- `clearTranslationCache()` wipes memory + storage (wired to the Cache page
  action); `removeTranslationCacheEntry(key)` deletes one entry.
- `getTranslationCacheStats()` (counts, bytes, per-provider split) and
  `listTranslationCacheEntries()` (newest first) feed the Cache page meter
  and list.

### `src/translation/providers/`

Registry: `registerProvider({ id, labelKey, translate(texts, { to }) })`,
`getProvider(id)`, `listProviders()`. `google-free.js` registers itself by
import side effect (`engine.js` imports it). It calls the public
`translate.googleapis.com/translate_a/single` endpoint (`client=gtx`) via
`GM_xmlhttpRequest`, splits overlong texts on paragraph boundaries so no
request exceeds `MAX_REQUEST_TEXT_LENGTH`, and joins chunk translations back.
429 responses are retried with backoff (`RETRY_DELAYS_MS`) before failing
with `SP-1110`; when the detected source language matches the target, the
original text is returned as-is (no `SP-1111` on pointless same-language
translations).

### `src/translation/targets/`

Registry: `registerTarget({ id, labelKey, selector, placeButton? })`,
`getTarget(id)`, `listTargets()`. The optional `placeButton(button,
element)` overrides below-mode button placement (used by `gameReviews`
to dock the button into the Yes/No/Funny/Award row). Registered scopes
(all in `all.js`, which the engine imports):

| id | Selector | Steam surface |
|----|----------|---------------|
| `gameDescription` | `#game_area_description, .game_description_snippet` | Store game page + listing snippets |
| `gameReviews` | `.review_text, .apphub_CardTextContent` + new React review UI (hashed body class, `div:has(> h1:first-child)` fallback) | Store/community reviews incl. the new client UI |
| `profileComments` | `.commentthread_comment_text` | Profiles, hubs, shared files |
| `gameNews` | `.eventspage_content_body, .eventText, .news_event_summary, .blotter_daily_rollup_line .blotter_content` | Event/news detail bodies, hub summaries |
| `newsArticle` | `div:has(+ .EventDetail) > div:last-child, .EventDetailsBody` | Store news article headline + body behind one grouped master button (hub summaries via `gameNews`) |
| `guides` | `.guideTop .workshopItemTitle, .guideTopDescription, .subSectionTitle, .subSectionDesc` | Guide title, top description, section titles + bodies behind one grouped master button (comments via `profileComments`) |

### `src/translation/ui/controller.js` — `TranslatableNode`

One controller per translatable element. States: `idle → loading → done |
error`. It extracts clean original text (clone, strip own UI, collapse
whitespace), renders:

- **below** (default): translate button after the element; result box
  `.sp-translation` after the element.
- **replace**: translate button *inside* the element; original text is swapped
  for a `.sp-replaced-content` wrapper or plain text node, the button toggles
  back to the original.

`onConfigChange(settings)` reconciles display/trigger changes on live
controllers without destroying them; `destroy()` restores the original
content and removes all injected UI. After an async translation the node
checks `this.destroyed` before rendering — never repaint a torn-down node.

### `src/ui/viewer.js` — fullscreen image viewer

Steam-styled lightbox for injected images (ViewerJS-style, one instance per
page): `openViewer({ images, index, loop, thumbnails, minZoom, maxZoom,
labels, onClose })` takes a gallery of `{ src, title?, alt? }`,
`closeViewer()` / `isViewerOpen()` complete the API. It fits the image to the
stage and supports zoom (wheel, `+`/`−`, double click, pinch), pan (drag,
clamped to the scaled size), 90° rotation, a thumbnail strip, prev/next with
optional wrap-around, preloading of the neighbouring images and a
danger-bordered status card when an image fails. An optional async
`resolveImage(image, index)` hook lets the caller upgrade the shown image to a
higher resolution after the fact (the block uses it to swap a row capsule for
the add-on's full store image, one cached request per add-on). Keyboard:
`Esc`, `←`/`→`,
`Home`/`End`, `+`, `−`, `0`, `r`. The stage captures the pointer while
panning, so clicks inside it are resolved from the element that was pressed
(recorded on `pointerdown`) — never from `event.target`, which the capture
retargets to the stage — and a drag never counts as a click. It locks the page
behind it with
`utils/scrollLock.js`, restores focus on close and renders all labels through
`viewer.*` locale keys, overridable per call via `labels`. Excluded from
content scans (`isOwnUi`).

### `src/features/settings/` — panel

- `index.js`: registers the settings pages; `ensureSettingsButton()` waits for
  `#global_actions` and prepends the compact `.sp-header-btn` to Steam's
  account navigation bar (`#global_action_menu`), falling back to
  `#global_actions` when that bar is absent. `observeHeader()` keeps exactly
  one button first in the preferred host as the header re-renders;
  `updateSettingsButtonState()` lights the status dot when settings differ
  from defaults; `initSettingsFeature()` also registers the
  `GM_registerMenuCommand` (guarded with `typeof`). The trigger click stops
  event propagation before toggling the panel.
- `panel.js`: page registry (`registerPage`), the dock itself and the whole
  draft → preview → save lifecycle. The shell (`.sp-panel-dock`) is built
  lazily into the page: a right-pinned, non-modal panel
  (`role="complementary"`) with the dock header (product name + version
  chip + search combobox), a page rail grouped into settings/system, the
  pinned preview board, the scrolling page pane and the sticky footer
  (Reset / Cancel / Save). `openDock()` snapshots settings
  (`beginSettingsPreview`), renders every page into a mutable draft, builds
  the search index (measured; lazy on first focus above a 50 ms budget) and
  pads `<body>` through `--sp-settings-dock`. Every draft input schedules
  `applyPreviewNow()` (120 ms debounce): `applySafePreview()` copies the
  draft minus `PREVIEW_ON_SAVE` paths into the live preview settings
  (`setSettingsPreview`, what all features read via `getSettings()`),
  `changedSections()` emits only the `settings:*` bus events whose section
  changed, the locale is reconfigured and the board repaints. Save persists
  the draft (`saveSettings`, `configureLocale`, every `settings:*` event,
  success toast), Cancel / × / `Escape`-on-home restore the saved state,
  Reset refills the draft with defaults after a confirm. `onSettingsSaved`
  merges external writes into the open draft without reverting them on
  Cancel; changing the target language clears the translation cache on Save.
  Storage: `sp_settings_dock_v1` (resized width), `sp_settings_tab_v1`
  (last page), `sp_settings_preview_v1` (preview board collapsed).
- `dock.js`: `DOCK_MIN` 360, `DOCK_MAX` 800, `DOCK_DEFAULT` 620,
  `DOCK_COMPACT` 470, `DOCK_GAP` 16, `DOCK_PAGE_MIN` 760,
  `DOCK_FULL = 1136`; `clampDockWidth`, `dockOffset`, `isFullDock`,
  `isCompactDock`. Full mode wins over compact; the wanted width is stored
  and re-clamped per viewport.
- `preview-model.js`: `PREVIEW_ON_SAVE` (translation provider/target,
  prices enabled/autoLoad/regions/convertTo/fxTtl, dlc.enabled, the whole
  region section), `isOnSavePath`, `applySafePreview(draft, baseline)`,
  `changedSections(next, prev)`. Add a path here when a setting must not
  take effect before Save.
- `search-index.js`: `normalizeSearchText`, `tokenize`, `searchEntries`
  (label/hint/section/page matching, scored, capped at 40). The panel walks
  `[data-sp-find]` control nodes (label from `data-sp-label`) into live
  index entries; a jump switches page, focuses the control and flashes
  `.is-found`.
- `previews/`: one decorative board per page (`general`, `appearance`,
  `translation`, `gamepage`, `prices`, `links`, `dlc`, `region`), registered
  in `previews/index.js` and selected by the tab's `preview: '<id>'`. Each
  factory returns `{ node, update(draft), highlight(key) }`; the panel marks
  the board node `aria-hidden`, calls `update()` on every preview tick and
  routes `pointerover`/`focusin` from `[data-sp-preview]` controls into
  `highlight()`. `highlight.js` clears every registered part first, then
  marks the one for the key — several keys can share one board part.
  `previews/appearance.js` derives the draft palette and writes the roles as
  inline `--sp-*` properties on its own subtree (never a global sheet), then
  paints the night layers from `nightLayers()`.
  The same pointer/focus routing also calls `spotlight.js`, which outlines the
  matching real Steam element (game-page block, price comparison, links chip,
  add-on block, translation content or region banner/offer) and temporarily
  reveals or expands it when the draft hides or collapses it; full-dock mode
  suppresses it because the page is covered.
- `controls.js`: reusable Steam-styled controls — `createSection` (icon +
  caption), `createField` (label above the control), `createHint`,
  `createSwitchRow` (switch + ON/OFF pill), `createSwitchCell` (bare
  switch for grids), `createSelect`, `createSegmented` (sliding thumb +
  option icons), `createButton`, `createColorField` (preset swatches +
  native picker + hex field), `createRange` (native range + `<output>`) and
  `createTimeInput`. `markFind`/`resetFindCounter` tag search
  targets; `markPreview(node, key)` tags a control for board highlighting;
  `saveChip(reason)` renders the amber `Applies on save` chip (reason as
  the tooltip). Section/field/switch helpers accept `previewKey` and
  `saveReason` and apply both automatically.
- `confirm.js`: promise-based `confirmDialog({ title, message,
  confirmLabel, cancelLabel, tone })` modal above the dock; used by the
  footer Reset (draft is refilled with defaults only after confirmation).
- `src/ui/toast.js`: `showToast({ type, icon, title, message, duration,
  key, onClick, actions })` notifications (dedup by `key`, max three on
  screen, hover-paused timers). Save shows a success toast; block
  translation failures show human-readable toasts (rate-limit warning,
  unknown provider, generic failure with a Retry action).
- Tabs declare `preview`, optional `livePreview: false` and `saveReason`
  for the page-level chip, and pass `previewKey`/`saveReason` to the
  controls that preview live or only apply on Save. `tabs/general.js`:
  interface language select (auto + `SUPPORTED_LOCALES` native names) with
  hint; toasts section (master switch, screen-corner select, auto-hide
  seconds input). `tabs/appearance.js`: theme (master switch, theme select,
  Steam repaint), colors (accent picker with nine presets, background mode,
  conditional canvas color), typography (font select, conditional custom
  family, apply-to-Steam), effects (glass, reduced motion) and night (two
  0–80 strength sliders, schedule select, from/to times); every control
  carries its board `previewKey` and the sections below the master switch
  live in a disabled `<fieldset class="sp-appearance-fields">`.
  `tabs/translation.js`: engine (master switch with pill,
  provider select from `listProviders()`), behavior (trigger/display
  segmented, target-language select), scopes (checkbox grid from
  `listTargets()`). `tabs/cache-pane.js`: storage meter, collapsible
  stored-translations list with per-entry removal, clear-cache action;
  `paintCachePane()` repaints meter/list/home badge. `tabs/about.js`:
  product hero with version chip, author card, repo link. `tabs/region.js`
  also owns the region-search rows and the search-overlay launcher.

### `src/features/appearance/` — themes, palette, night and the site skin

- `config.js`: allowed values and constants — `THEMES`,
  `BACKGROUND_MODES`, `FONT_MODES`, `ACCENT_PRESETS` (Steam blue first,
  nine shortcuts; any hex is accepted), `DEFAULT_FONT_STACK`, `FONT_STACKS`,
  `STYLE_ID = 'sp-appearance-style'`, `SITE_STYLE_ID = 'sp-steam-skin-style'`,
  `NIGHT_OVERLAY_ID = 'sp-night-overlay'`, the `data-sp-*` attribute names,
  `isValidFont`, `resolveFont(font, custom)`.
- `night.js` (pure): `parseTime` (`H:MM`/`HH:MM` → minutes), `nightActive({
  schedule, from, to, now, systemDark })` (`off` always permits — strengths
  alone decide visibility; `system` follows the dark page; `fixed` uses the
  window and wraps midnight; equal or invalid times return false) and
  `nightLayers({ dim, blueLight })` (clamped 0–80; dim opacity `value/100`,
  blue `value/200`, `null` below 1) and `hasNightLayers(layers)` (whether
  anything is painted at all — all zero means teardown, not a hidden node).
- `palette.js` (pure): `THEME_BASE` (Steam-native dark and the light
  palette), `basePalette(theme, live)`, `derivePalette({ theme, base,
  accent, background, backgroundCustom })`, `TOKEN_NAMES` (role →
  `--sp-*` name) and `buildAppearanceCss(palette, { font, skin })`. Tint
  mixes 12 % of the accent into the theme surfaces; custom derives surfaces,
  text, fields and status colors from the canvas with WCAG correction
  (`ensureContrast`/`bestTextColor`); `accentInk`/`onAccent` keep text and
  button ink readable, and `onSuccess`/`onDanger` do the same for the status
  gradients. Site-skin roles are emitted with the `--sp-skin-` prefix from a
  separately derived dark palette, so a light UI can never lighten Steam.
  The default neutral dark + no font + no skin returns `''`.
- `site-skin.js`: `SITE_SKIN_ROOT = 'html[data-sp-skin]'`,
  `buildSiteSkinCss()` — the opt-in, colors-only allowlist that repaints
  Steam's canvas, chrome, store wells, headers, cards, links, form controls,
  buttons and scrollbars. It consumes only `var(--sp-skin-*)`, never raw
  colors, never paints images, avatars or profile backgrounds, and its
  bare-element form-control rules exclude every `.sp-` root so the skin can
  never repaint Steam Plus's own fields.
- `engine.js`: `applyAppearance(section?)` resolves `auto` by sampling the
  page background luminance, reads live `:root` tokens as the base, derives
  the palette, writes/removes `#sp-appearance-style` and
  `#sp-steam-skin-style`, sets the owned `data-sp-*` attributes on `<html>`
  and is re-entry guarded. The skin is always derived from the dark theme
  through `skinProfile()`, so it follows the tint and a dark custom canvas
  but never a light one. `clearAppearance()` removes both sheets and every
  owned attribute and clears the night overlay.
- `night-mode.js`: `applyNight(section?)` / `clearNight()` own exactly one
  `.sp-night-overlay` node with two `.sp-night-overlay__layer` spans (inline
  color/opacity) and a 60 s timer for `system`/`fixed`; the wrapper carries
  `mix-blend-mode: multiply` so the composited layers multiply into the page
  (the layers themselves must stay unblended), and with both strengths at
  zero the node, timer and listeners are torn down instead of hidden;
  re-applies on `visibilitychange`/`fullscreenchange` and moves the overlay
  into the fullscreen element unless it is a `<video>`.
- `index.js`: `initAppearanceFeature()` applies at boot, then subscribes to
  `settings:appearance` and `region:injected` and registers
  `watchStoreNavigation(apply)` — so a region rewrite (which replaces
  `<head>`) or SPA navigation can never leave the page unthemed. Subscriptions
  are once-guarded; the DOM-applying part always re-runs.

### `src/features/gamepage/` — hideable store game-page blocks

- `blocks.js`: `GAMEPAGE_BLOCKS` registry (12 blocks collected from a live
  `/app/<id>` page: media, purchase, description, DLC, system requirements,
  reviews, curators, events, details, recommendations, sale banner, edition
  descriptions), each with the container selectors that hide the block header
  included;
  `isGamePageUrl()` gates `/app/<id>` + `/agecheck/app/<id>`;
  `getGamepageBlock(id)` resolves one entry;
  `buildGamepageCss(hidden, compact, skip)` emits the
  `display: none !important` rules and omits the ids in `skip`.
- `tabs/region.js`
  also owns the region-search rows and the search-overlay launcher.
- `spotlight.js`: `showLiveSpotlight(pageId, key)` / `clearLiveSpotlight()`
  resolve the active page + `data-sp-preview` key through the pure
  `spotlightKeyRoute(pageId, key)` (the same key means different targets on
  different pages) and outline every matching real element with
  `.sp-live-spotlight` (accent ring + glow). A fixed, non-interactive
  `.sp-live-spotlight__tag` names the target and a fixed
  `.sp-live-spotlight__scrim` (z-index `999998`, below the tag) dims and blurs
  the rest of the page through a data-URI SVG mask with a transparent rect per
  highlighted element. Game-page keys reuse the hide rules: hidden/compact
  blocks are omitted from `#sp-gamepage-style` through
  `setGamepageSpotlightSkip()`, get the warning `.sp-live-spotlight--revealed`
  ring and the `gamepage.spotlightRevealed` chip. Prices and add-ons expand a
  collapsed block for the hover duration with their `setPricesCollapsed` /
  `setDlcCollapsed` helpers; links select the card's chip through
  `data-sp-link-id`; translation scopes use `getTarget(id).selector` (behaviour
  keys prefer the existing `.sp-translation` / `.sp-translate-btn` UI); the
  region tab maps `banner` to `.sp-region-banner` and the other keys to the
  existing offer/status/loader. Off-screen targets are scrolled into view
  after a 180 ms hover intent, honouring `prefers-reduced-motion`; the panel
  clears everything on leave, page switch, rebuilds, full-dock resize and
  close. Page ids that add no block (`general`, `appearance`, `about`,
  `cache`) never route.
- `index.js`: `applyGamepageSettings()` keeps a single `#sp-gamepage-style`
  element in sync with settings (removed when disabled, off-page, or
  nothing hidden) and consults the spotlight skip set.
  `setGamepageSpotlightSkip(ids)` replaces that set and re-applies the
  stylesheet. Pure CSS keeps working across Steam re-renders —
  navigation is observed through the shared `watchStoreNavigation()`
  helper — plus a `settings:gamepage` bus listener for live Save updates.

### `src/features/prices/` — regional price comparison

- `regions.js`: `PRICE_REGIONS` (24 store regions: `cc` API code, English
  proper-noun name, hint currency).
- `fx.js`: live USD-based rates from ExchangeRate-API with a jsDelivr
  currency-API fallback (`loadFxRates` with a settings-driven TTL,
  `peekFxCache`/`clearFxCache` for the settings status and button); `convertMinor`/`toUsd` convert minor
  units, `formatMoney` renders the target currency via `Intl`. Rates feed
  ranking, cheapest highlight, savings and the converted-price display —
  raw prices always stay in Steam's own formatted strings.
- `api.js`: same-origin `appdetails` fetching (`fetchPriceOverview`,
  `loadAppPrices` with `MAX_PRICE_REQUESTS` parallelism, per-region
  failure isolation, refresh bypasses the cache).
- `cache.js`: memory-first GM cache (`sp_prices_cache_v1`, 1h TTL).
- `ui.js` / `index.js`: `.sp-prices` table mounted before the buy options,
  in the sidebar, or below the description (with fallbacks); headers sort
  in-block with direction toggle (settings row order is the default, home
  row stays pinned); header chevron collapses the block (`is-collapsed`
  hides body + hint), the `collapsed` setting starts it collapsed; remounts
  on `settings:prices` and store navigation; hides itself for free games.

### `src/features/links/` — external links on store game pages

- `template.js`: `parseAppId()`, `getGameContext()` (appid from the URL,
  title from `#appHubAppName`), `resolveLinkUrl(template, context)`
  (browser-style `{name}` / `%s` / `{searchTerms}` → encoded title,
  `{appid}` → numeric id; non-http(s) → null), `isValidLinkTemplate()`.
- `ui.js` / `index.js`: `.sp-links` chip block mounted before the buy
  options, in the sidebar, or below the description (same anchors as
  prices, with fallbacks); unresolvable templates never render a chip;
  remounts on `settings:links`, store navigation and `region:injected`.
  Favicon per link with a letter fallback (all excluded from scans).

### `src/features/dlc/` — add-on content with ownership on store game pages

- `api.js`: same-origin `appdetails` fetching — `fetchGameAddons(appid)`
  (`filters=basic,dlc` → the game title + every add-on id, the authoritative
  list), `fetchAddonDetail(appid)` (`basic,release_date,price_overview` →
  name, price, free/coming-soon, release date and capsule image),
  `loadAddonDetails(ids, { onEach, signal })` (bounded by
  `MAX_DLC_REQUESTS`, progressive, per-id failure isolation);
  `readAddonSection()` pre-parses the page's own `#gameAreaDLCSection` rows
  (name, appid, capsule image, Steam-formatted price) so whatever Steam has
  already rendered costs no requests — note that Steam keeps most add-on rows
  collapsed, so their capsules are usually not in the DOM and one cached
  detail request per add-on covers them; requests carry the page's store
  country (`steamCountry` cookie) and language so fallback prices and dates
  match the page itself;
  `fetchOwnedApps()` reads `dynamicstore/userdata` (`rgOwnedApps`) through the
  live session (account id parsed from inline scripts, same as `region/queue.js`)
  and reports `{ loggedIn, ids }` — signed-out visitors get no ownership UI.
- `cache.js`: memory-first GM cache (`sp_dlc_cache_v1`) — add-on ids and
  per-add-on details (24 h TTL, oldest entries trimmed at
  `DLC_CACHE_MAX_DETAILS`), ownership (30 min TTL); debounced persist plus a
  synchronous `persistDlcCacheNow()` bound to `pagehide` in `main.js`;
  `clearDlcCache()` backs the settings action.
- `ui.js` / `index.js`: `.sp-dlc` block mounted before the buy options, in the
  sidebar, or below the description through `utils/gameAnchors.js`; every
  add-on of the game is listed (Steam order or "not owned first") with a
  capsule image, an owned/total header pill, the release date, an ON
  ("owned") pill on owned rows and a per-row store link; the header chevron
  collapses it
  (`is-collapsed` hides body + hint) and the `collapsed` setting starts it
  collapsed. Detail requests for what the page does not render (missing
  names, images, release dates or price info) only start on the first expand,
  and the list is capped at `MAX_DLC_ITEMS` with a truncation hint. Row images
  are buttons: clicking one opens `src/ui/viewer.js` with the block's whole
  gallery (the largest available image per add-on, `header_image`) starting at
  that row; the viewer's `resolveImage` hook fetches the full image of the
  shown add-on on demand, so opening the gallery never costs more than one
  request per add-on the user actually looks at. Remounts on `settings:dlc`,
  store navigation and `region:injected`.

### `src/features/region/` — region-blocked store pages via guest fetch

- `detect.js`: `REGION_PATTERNS` (multilingual “unavailable in your region”
  matchers), `isRegionBlockedPage(root)`, `isSupportedStoreUrl()` (`/app/`,
  `/bundle/`, `/sub/` on the store), `getStorePageId()`, `isHostLoggedIn()`.
- `request.js`: `buildTargetUrl()` (strip `snr`, set `?l=` from the Steam
  language, optional `?cc=`), `buildRequestUrl()` / `buildProxyBase()`
  (gateway / path / query modes), age-gate + `Steam_Language` cookies and
  `Accept-Language` headers, `guestFetch()` (`GM_xmlhttpRequest` with
- `inject.js`: `rewriteDocumentWithGuest()` (`document.open/write/close`
  so Steam boots through the natural parser path — script order, jQuery
  ready, React islands), `waitForBootComplete()` (bounded window-load wait),
  `extractStoreRoot()` (guest-content validation), `stripGuestSignedOutChrome()`,
  plus the `.sp-region-*` banner/offer/status/loader UI (all excluded
  from scans).
- `bypass.js`: guest fetch → parse → validate → rewrite orchestrator.
- `index.js`: `applyRegionSettings()` re-evaluates the current URL on
  `settings:region` and store navigation; auto mode bypasses at once,
- `bypass.js`: guest fetch → parse → validate → transplant into the live document, full rewrite fallback.
- `transplant.js`: swaps guest content into the live page so the logged-in header, styles and scripts survive — responsive-shell children first, error-container fallback; syncs guest body classes, missing page stylesheets and script bundles (bounded wait) before replaying guest inline inits (reviews, sysreq tabs, tags, catalog data) except session/store/header scripts; throws to the rewrite fallback on structural mismatch.
- `queue.js`: after a signed-in transplant, rebuilds the guest “Sign in” queue block with logged-in wishlist/follow/ignore controls in Steam-native markup — session parsed from live inline scripts (sandbox-safe), wishlist/ignored state from `dynamicstore/userdata`, actions POST through the live session; note chip and categorize island omitted (need store React hydration).
  (from `bypass.js`); `main.js` boots features into the fresh document and
  emits `region:injected` so translation/prices/gamepage refresh on it.
  Guest pages stored by the removed cache are wiped once via `GM_deleteValue`.

### `src/i18n/`

- `meta.js`: `SUPPORTED_LOCALES` (`en ru de es fr pt-BR zh-CN ja ko pl` —
  region-specific codes), `LOCALE_ALIASES` (e.g. `zh-cn`/`zh-sg`/`zh` →
  `zh-CN`, `pt-pt`/`pt` → `pt-BR`, base-language fallback),
  `LOCALE_NATIVE_NAMES`.
- `index.js`: `configureLocale(preference = 'auto')` matches
  `navigator.languages` through aliases with base-language fallback, else
  `'en'`; `getLocale()`; `t(key, vars)` falls back `active → en → key` and
  interpolates `{name}` placeholders.
- `locales/*.js`: one `export default { … }` map per locale (same key set, 448 keys), all
  with **identical key order**; `locales/index.js` combines them into
  `TRANSLATIONS`.

### `src/utils/dom.js`

`el(tag, className, text)`, `append`, `debounce`, `eachNode(collection,
callback)`, `isOwnUi(node)` (true for
anything inside `.sp-panel-dock` (the dock and all preview boards),
`.sp-confirm-overlay`, `.sp-toasts`, `.sp-settings-btn`, `.sp-translation`,
`.sp-translate-btn`, `.sp-prices`, `.sp-links`, `.sp-dlc`, `.sp-viewer-overlay`,
`.sp-region-banner` / `-offer` / `-status` / `-loader` / `-othersite-reload`,
`.sp-search-overlay` / `.sp-searchbox`, `.sp-live-spotlight__scrim` /
`.sp-live-spotlight__tag`, `.sp-night-overlay`),
`resolveTargetLanguage(targetSetting)`
(explicit value, else Steam `<html lang>` first two letters, else
`navigator.language`). `eachNode` exists because DOM collections
(`NodeList`, `HTMLCollection`, `addedNodes`, `classList`) are **not iterable in
every engine Steam pages run in** — `for...of` over them throws
"… is not iterable" there, so iterate DOM collections (and arrays handed in
from the DOM) with `eachNode`, never `for...of`.

### `src/utils/color.js`

Pure hex/contrast helpers used by the appearance palette and the color
control: `parseHex` (3- or 6-digit, no `#` required), `normalizeHex(value,
fallback)` (lowercase `#rrggbb`), `luminance` (perceived luma 0–1),
`isLight` (>0.6), `mixHex(a, b, weight)`, `rgba(hex, alpha)`,
`contrastRatio(a, b)` (WCAG), `ensureContrast(hex, background, min)` and
`bestTextColor(background, candidates, min)`. None touch the DOM.

### `src/utils/gameAnchors.js`

`resolveGameAnchor(position)` / `placeGameBlock(root, anchor)` — the single
anchor rule shared by every block injected into store game pages (prices,
links, add-ons): `'purchase'` above `#game_area_purchase` (fallback
description), `'sidebar'` prepended into `.rightcol.game_meta_data` (fallback
before the purchase block), `'description'` after `#game_area_description`
(fallback purchase). Returns `false` when the page has no anchor.

### `src/utils/scrollLock.js`

`lockPageScroll()` / `unlockPageScroll()` — counted page lock for modal
overlays (the non-modal settings dock pads the page instead, so it does not
take this lock), with scrollbar compensation and scroll-position restore. A
lock taken while another owner already pinned the page is released without
touching that owner's state, so the viewer and the confirm dialog never
unlock each other.

### `src/styles/tokens.css` + `src/styles/app.css`

`tokens.css` defines the `:root` design tokens (the whole `--sp-*` palette
from DESIGN.md); `app.css` is the injected stylesheet (settings entry,
panel, controls, translation UI), imported by `main.js` and applied as
`GM_addStyle` by the build. Every injected class carries the `sp-` prefix —
never add an unprefixed class to injected UI (exception: reusing a native
Steam class on elements we inject into Steam-owned DOM, always alongside our
own class). Component styles consume tokens via
`var(--sp-*)`; raw hexes belong in tokens.css only — the appearance engine
overrides individual roles at runtime through two generated sheets
(`#sp-appearance-style` for Steam Plus, `#sp-steam-skin-style` for the
opt-in Steam repaint), so components must never read a palette constant.

### `site/` — marketing website

Eleventy 3 package (`site/package.json`, own lockfile) that turns the
repository's own files into a localized site under `/steam-plus/`:

- `site/lib/config.js` — `BASE_PATH` (`/steam-plus/`, `/` under `--serve`),
  `SITE_ORIGIN` (`https://nemoking1210.github.io`), repository/raw/blob URLs.
- `site/lib/sections.js` — `README_SECTIONS`, the canonical README heading
  contract: eight H3 feature ids plus the H2 sections, in order.
  `site/lib/docs.js` strips the `<!-- sp:readme -->` … `<!-- /sp:readme -->`
  badge and language-switcher block, validates every heading level and order,
  assigns the canonical ids and rewrites raw screenshot URLs to
  `assets/screenshots/`. English heading text must match the map exactly;
  other locales keep their localized text.
- `site/src/_data/` — `site.js` (locales, native names, aliases, version,
  hashed `assetVersion`, URLs, sibling family icons), `locales.js`
  (parity-validated JSON), `docs.js` (per-locale parsed README) and
  `updates.js` (`CHANGELOG.md` parsed to the latest ten releases, inline
  Markdown rendered).
- Templates: `landing.njk`, `docs.njk` and `updates.njk` paginate over
  `site.locales`; `index.njk` redirects by browser language through
  `site.aliases`; `404.njk`, `robots.njk` and `sitemap.njk` complete the set.
- `site/src/assets/styles.css` is the site's Steam dark visual system (its
  tokens mirror `src/styles/tokens.css`, no external fonts or stylesheets);
  `site/src/assets/site.js` carries the copy button, lightbox, docs TOC and
  progress, mobile nav and localized release dates.
- Locale parity: a new key goes into all ten `site/src/locales/*.json` in the
  same order, or `site/lib/validate.js` fails the build.
- `site/test/` covers config, locale parity, the README parser, the changelog
  parser, the Steam palette and the built output (build runs the real
  Eleventy build).

## Import direction

`utils ← core ← translation ← features`; `main.js` may import from anywhere
but must not own feature state. Rules that keep it acyclic:

- `core/settings.js` knows nothing about features or the bus — notifying is
  the caller's job.
- `features/settings` and `translation` never import each other; they talk
  through the bus and registries.
- Side-effect registrations (`targets/all.js`, `google-free.js`, page
  registration in `features/settings/index.js`) run at import time — a module
  that must be registered is imported by the module that owns its lifecycle.

## End-to-end data flow (translation)

DOM mutation → observer filter (own UI dropped) → debounced `runScan()` →
`scanForTranslatable(root)` → new `TranslatableNode` per matched element →
auto: `translate()` immediately; manual: waits for the button →
`translateText(text)` → memory cache hit? return → queue
(`MAX_CONCURRENT_REQUESTS`) → provider `translate([text], { to })` →
`setCachedTranslation()` (debounced GM persist) → render below/replace.

## Steam DOM notes

- Steam re-renders headers, hubs and store listings constantly (SPA-like
  navigation). Never cache DOM references across scans; re-query from the
  scan root. The `WeakMap` of controllers is keyed by live elements, so
  replaced nodes are garbage-collected and re-attached on the next scan.
- Only translate elements that carry real content: keep selectors narrow
  (see the targets table). An over-broad selector attaches buttons to chrome
  text and floods the queue.
- Never let translated output feed back into a scan: own UI classes
  (`.sp-translation`, `.sp-translate-btn`, `.sp-replaced-content`) are
  excluded by `isOwnUi()`/the observer filter and stripped when extracting
  original text.
- Steam comment/review text may contain markup (BBCode, links, `<br>`).
  `replace` mode intentionally flattens it to plain translated text; `below`
  mode never touches the original.

## Settings

Stored under `sp_settings_v1` (only `getSettings()` reads — the live
preview when the dock is open, else the saved state; `saveSettings()`
writes and notifies). UI language: `'auto'` (browser) or one of the ten
`SUPPORTED_LOCALES` codes. Dock UI state lives in separate keys —
`sp_settings_dock_v1` (wanted width), `sp_settings_tab_v1` (last page) and
`sp_settings_preview_v1` (board hidden) — never in the settings object.

| Key | Default | Notes |
|-----|---------|-------|
| `language` | `'auto'` | Settings-panel UI language, not the translation target |
| `appearance.enabled` | `true` | Master switch for the palette, effects and night filter; off restores the Steam-native look |
| `appearance.theme` | `'auto'` | `'auto'` follows the page theme, `'dark'`/`'light'` pins the Steam Plus UI |
| `appearance.siteSkin` | `false` | Opt-in colors-only repaint of Steam's own chrome (dark palettes only) |
| `appearance.accent` | `'#66c0f4'` | Any valid hex; drives accent roles, buttons and highlights |
| `appearance.background` | `'theme'` | `'theme'`, `'tint'` (mix the accent into surfaces) or `'custom'` |
| `appearance.backgroundCustom` | `'#1b2838'` | Canvas color used when `background` is `'custom'` |
| `appearance.font` | `'default'` | `'default'` (Motiva Sans), `'system'`, `'serif'`, `'mono'` or `'custom'` |
| `appearance.fontCustom` | `''` | CSS font-family list used when `font` is `'custom'`; max 120 chars |
| `appearance.siteFont` | `false` | Apply the chosen font to Steam's own text (code/icon fonts excluded) |
| `appearance.glass` | `false` | Translucent blurred dock, toasts, dialogs and search |
| `appearance.reduceMotion` | `false` | Disable Steam Plus animations and smooth scrolling |
| `appearance.dim` | `0` | Night darkening strength, 0–80 % |
| `appearance.blueLight` | `0` | Night warm-filter strength, 0–80 % |
| `appearance.nightSchedule` | `'off'` | `'off'` applies whenever a strength is set, `'system'` only on a dark page, `'fixed'` uses the window |
| `appearance.nightFrom` / `nightTo` | `'22:00'` / `'07:00'` | `HH:MM`; the window may cross midnight and the end is exclusive |
| `translation.enabled` | `true` | Master switch; disabling tears down all controllers |
| `translation.provider` | `'google-free'` | Id from the provider registry |
| `translation.trigger` | `'manual'` | `'auto'` translates as content appears; `'manual'` shows a per-block button |
| `translation.display` | `'below'` | `'below'` keeps the original; `'replace'` swaps text with a toggle back |
| `translation.targetLanguage` | `'auto'` | `'auto'` = Steam/browser language, else an ISO code from the select |
| `translation.showCached` | `true` | Render cached translations instantly, no button press |
| `translation.scopes.*` | all `true` | Per-target switches keyed by target id |
| `gamepage.enabled` | `true` | Master switch for hiding blocks on store game pages |
| `gamepage.hidden.*` | all `false` | Per-block hide flags keyed by block id (`media`, `purchase`, `description`, `dlc`, `sysreq`, `reviews`, `curators`, `events`, `details`, `recommendations`, `sale`, `edition`, `earlyaccess` — the last is driven by the Early Access tri-state, not the grid); nothing is hidden by default |
| `gamepage.compact.earlyaccess` | `false` | Slims the Early Access block to its header (hides the dev Q&A and subtitle); hidden wins when both are set |
| `prices.enabled` | `true` | Master switch for the regional price comparison block |
| `prices.autoLoad` | `true` | Load prices automatically; off shows a per-page load button |
| `prices.regions` | 7 defaults | Compared store country codes (`cc`), in display order; unknown codes are ignored |
| `prices.position` | `'purchase'` | Block placement: `'purchase'` (above buy options), `'sidebar'`, `'description'` |
| `prices.sort` | `'custom'` | Row order: `'custom'` (as listed), `'priceAsc'`, `'discountDesc'` |
| `prices.showOriginal` / `showDiscount` / `showSavings` / `highlightCheapest` / `showHomeRow` | all `true` | Display toggles: original price, discount badge, savings vs own price, cheapest highlight, own-price row |
| `prices.convertTo` | `'auto'` | Display currency: `'auto'` (own store currency), `'off'`, or an ISO code — every price converts via live rates |
| `prices.showConverted` | `true` | Show the converted price (`≈ …`) next to Steam's formatted price |
| `prices.collapsed` | `true` | Start with the comparison block collapsed; the header chevron expands it |
| `prices.fxTtl` | `86400000` (24h) | Exchange rates cache lifetime: 1h / 6h / 24h / 7d; the Conversion section also shows the cached-rates status and a clear-cache button |
| `links.enabled` | `true` | Master switch for the external links block |
| `links.position` | `'purchase'` | Block placement: `'purchase'` (above buy options), `'sidebar'`, `'description'` |
| `links.openInNewTab` | `true` | Open links in a new tab (`noopener`) |
| `links.items` | 3 defaults | User links (`id`, `name`, `url` template, `icon`, `enabled`); empty names/URLs are dropped, max 30 |
| `dlc.enabled` | `true` | Master switch for the add-on content block |
| `dlc.position` | `'purchase'` | Block placement: `'purchase'` (above buy options), `'sidebar'`, `'description'` |
| `dlc.sort` | `'missing'` | Row order: `'missing'` (add-ons you do not own first) or `'store'` (Steam order) |
| `dlc.collapsed` | `true` | Start with the add-on list collapsed; the header chevron expands it |
| `dlc.showSummary` | `true` | Owned/total counter pill in the block header |
| `dlc.showOwned` | `true` | List add-ons that are already owned |
| `dlc.showPrices` | `true` | Show prices for the add-ons that are not owned |
| `dlc.showThumbnails` | `true` | Show each add-on's store capsule image in its row |
| `dlc.showReleaseDate` | `true` | Show each add-on's release date in its row |
| `dlc.viewer` | `true` | Click an add-on image to open the built-in image viewer |
| `dlc.viewerThumbnails` | `true` | Show the thumbnail strip inside the viewer |
| `dlc.viewerLoop` | `true` | Wrap around from the last add-on image to the first |
| `region.enabled` | `true` | Master switch for reloading region-blocked store pages |
| `region.mode` | `'auto'` | `'auto'` replaces the error page at once; `'manual'` shows an offer button first |
| `region.countryCode` | `''` | Optional two-letter store country (`cc`) for guest requests; empty keeps your country |
| `region.showBanner` | `false` | Show the guest-fetch notice banner on bypassed pages; applies on the next reload |
| `region.proxyEnabled` / `proxyHost` / `proxyPort` / `proxyUser` / `proxyPass` | `false` / `''` | HTTP gateway for IP-based locks (host + optional port, Basic auth) |
| `region.proxyMode` | `'gateway'` | URL append style: `'gateway'` (`host:port/https://…`), `'path'`, `'query'` (`?url=…`) |
| `toasts.enabled` | `true` | Master switch for toast notifications |
| `toasts.position` | `'bottom-right'` | Toast corner: `bottom/top` × `right/left` |
| `toasts.duration` | `5000` | Auto-hide ms (`0` = sticky until dismissed) |

Add a new scope to four places together: a `registerTarget` module + import
in `targets/all.js`, a default entry in `DEFAULT_TRANSLATION.scopes`
(`core/constants.js`), and the `scope.<id>` label in **all ten** locales. A
setting missing from any of these is a bug.

## Localization

UI locales: `en`, `ru`, `de`, `es`, `fr`, `pt-BR`, `zh-CN`, `ja`, `ko`,
`pl`. `configureLocale('auto')` matches `navigator.languages` via
`LOCALE_ALIASES` with English fallback.

- Every new user-facing string is added to **all ten**
  `src/i18n/locales/*.js` files with identical key order — run a key diff
  over the files before finishing.
- Provider `labelKey`s and target `labelKey`s resolve through `t()`, so new
  providers/targets always carry a key in every locale.
- Localized `@name` / `@description` metadata in `vite.config.js` must stay
  aligned when the product description changes (generated into the userscript
  header).

## Design

All injected UI (settings panel, settings entry, translation buttons/boxes)
follows [DESIGN.md](DESIGN.md) — the Steam-native visual language: dark
`#1b2838` surfaces, Motiva Sans, `#66c0f4` accent, sp-prefixed classes,
colors from `src/styles/tokens.css`. Before touching any visible element,
read DESIGN.md; visual changes update DESIGN.md, `tokens.css` and the
stylesheet in the same change, then get rebuilt and eyeballed on a live
Steam page.

## Language and comments

- **Write in English.** Code, comments, docs, commit messages and file
  contents are English. The only exception is translated user-facing strings:
  the values in `src/i18n/locales/*.js` and the localized metadata blocks in
  `vite.config.js`. Non-English text anywhere else is a defect.
- **Comment only what is not obvious.** A comment must explain a non-obvious
  *why*, a contract, or a fragile invariant — never restate what the code
  does. In particular:
  - No section-divider or decorative comments (e.g. `/* Switch */` banners in
    CSS) — the code and class names already say that.
  - No edit annotations (`// fix`, `// added here`, initials/dates) and no
    commented-out code.
  - Do not leave both a doc block and a comment saying the same thing; one
    short JSDoc per exported symbol is enough.
  - When changing code, delete comments the change made stale instead of
    rewriting them to fit.

## Versioning

Update the project version with every user-visible change — never leave a
change unversioned. Follow Semantic Versioning:

- **Major** (`X.0.0`) for incompatible behavior, storage migrations, or
  breaking changes that require user action.
- **Minor** (`0.X.0`) for new backward-compatible features or substantial
  enhancements.
- **Patch** (`0.0.X`) for bug fixes, styling adjustments, documentation,
  and other backward-compatible small changes.

Keep the version synchronized in `package.json` and `package-lock.json`
(edit `package.json` and run `npm install` to refresh the lockfile).
`CHANGELOG.md` versions with it: record every user-visible change under
`[Unreleased]`; when bumping, move those bullets into a new
`## [X.Y.Z] - YYYY-MM-DD` section (with a matching link reference at the
bottom) and leave `[Unreleased]` empty. Keep the version badge and the
Status line in `README.md` synchronized with the bumped version.
The userscript metadata is generated
from `package.json`; run `npm run build` after every bump so the root
`.user.js` / `.meta.js` headers carry the new version.

## Build and verification

Requires Node.js 22.

```bash
npm install
npm run dev                # vite-plugin-monkey dev server (dev: prefix)
npm test                   # node --test "tests/*.test.js"
npm run build              # readable + minified passes, then copy to root
npm run verify:artifacts   # byte identity + readable/minified header checks
npm run ci                 # test + build + verify (CI gate, also in GitHub Actions)

cd site && npm install     # website dependencies (own lockfile)
cd site && npm run dev     # Eleventy dev server, served from /
cd site && npm test        # node --test "test/**/*.test.js"
cd site && npm run build   # site/_site (CI site job and Pages workflow)
```

Build facts agents need to know:

- `vite.config.js` is mode-aware (`defineConfig(({ mode }) => ...)`):
  the default `vite build` emits the readable `steam-plus.user.js` plus
  `steam-plus.meta.js` (`minify: false`, `cssMinify: false`, so spaces and
  identifiers survive); `vite build --mode min` emits
  `steam-plus.user.min.js` with Terser and minified CSS, `emptyOutDir: false`
  and `metaFileName: false`, so it never deletes or overwrites the readable
  pass. Each build writes its own `@updateURL` / `@downloadURL`; every other
  directive, including `@name` and `@namespace`, is identical, so installing
  one variant replaces the other. `vite.config.js` also declares
  `entry: src/main.js`, the full `==UserScript==` block (names/descriptions
  in all locales, `match`, `connect`, `run-at: document-idle`, `noframes`) and
  `server.prefix: 'dev:'`. The granted GM APIs are declared here — do not
  expand `@connect` / `@match` / grants "just in case".
- Greasy Fork requires readable code: publish only `steam-plus.user.js`, never
  `steam-plus.user.min.js`, and keep the readable build under Greasy Fork's
  2 MB limit. Both modes are production builds (`process.env.NODE_ENV` is
  pinned to `production`); no source reads `import.meta.env.MODE` or
  `process.env.NODE_ENV`, so the `min` mode changes only the output.
- `scripts/copy-dist.mjs` copies `ARTIFACT_FILES` (all three files) from
  `dist/` to root; `verify-artifacts.mjs` enforces byte identity, a readable
  main build (longest line < 5000), a genuinely minified and smaller min build
  (longest line > 5000), identical `@name` / `@namespace` / `@version` across
  the headers, and `@updateURL` / `@downloadURL` pointing at each file's own
  name (CI fails on drift).
- `tests/*.test.js` covers settings normalization, the preview model, the
  search index, locale key parity, the `sp-modal-open` scroll-lock rules and
  the `eachNode` iteration rule with Node's built-in test runner — add a test
  there for every pure settings/i18n behaviour change.
- `dist/` and `node_modules/` are gitignored; `package-lock.json` is
  committed.

After every source, style, metadata, or version change, run `npm run build`
so the root install artifacts stay synchronized. Before finishing, run
`npm run ci` and check diagnostics for edited files.

## Debugging

- GM storage keys: `sp_settings_v1`, `sp_translation_cache_v1`,
  `sp_prices_cache_v1` and `sp_dlc_cache_v1` are
  inspectable in the userscript-manager storage editor; delete them to test
  cold start and defaults.
- Add-on block: ownership comes from `dynamicstore/userdata` through the live
  session, so it only renders for signed-in visitors — signed out the rows
  keep prices and drop the ownership marks. The block starts collapsed and
  costs two requests until expanded (add-on ids + ownership). On expand it
  requests one cached detail per add-on whose name, image or release date the
  page does not provide — Steam renders names/prices but keeps most capsules
  collapsed, so turning off **Add-on images** and **Release dates** is what
  makes a fully prefilled page cost zero requests; the one-day cache makes
  repeat visits instant. A truncated list means the game has more than
  `MAX_DLC_ITEMS` add-ons.
- Test translation without waiting: set the target language to a non-matching
  one (e.g. `fr` on an English page) and trigger a block — the `.sp-translation`
  box or replaced text appears instantly. Repeat visits hit the cache (no
  network) — verify with the manager's network/log view.
- A controller that keeps its button after Steam re-renders means the old
  node was reused and `controllers` missed it — re-check the scan exclusion
  and element identity, never add a second observer.
- Locale sanity: diff the key lists of all ten locale files; `t()` falls back
  to `en`, which masks a missing key in one locale — verify, don't eyeball.

## Local testing

- **Violentmonkey:** `npm run build`, install the local root `.user.js` +
  enable Track local file; rebuild + reload Steam after edits.
- **Tampermonkey:** reinstall from file/URL, or temporary local server URLs
  (do not commit them).
- The readable and minified builds share `@name` / `@namespace`, so
  installing `steam-plus.user.min.js` replaces an installed
  `steam-plus.user.js` (and the reverse); keep only one installed.

## Do not

- Hand-edit `steam-plus.user.js`, `steam-plus.user.min.js` or
  `steam-plus.meta.js`.
- Publish `steam-plus.user.min.js` on Greasy Fork, or point its install URL
  there; Greasy Fork only accepts the readable build.
- Commit `node_modules/`, `dist/`, or development-only update URLs.
- Cache translation failures as valid results, or bypass the queue/request
  limits.
- Add non-English code/comments/docs, decorative comments, or stale comments.
- Add a second MutationObserver / scan loop; extend the existing pipeline.
- Break Steam navigation, header menus, or responsive layout.
- Imply affiliation with Valve or Steam in docs or UI copy.
- Start implementation from `TODO.md` without a written plan, or mark a task
  done without `npm run ci` and the version/changelog steps.
