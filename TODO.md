# TODO — Steam Plus

Task backlog for Steam Plus. [`AGENTS.md`](AGENTS.md#task-backlog-todomd)
defines how an agent picks up, plans, executes and closes a task; this file
only records the work.

## Conventions

- One task per entry; one entry per problem or feature. Split work that grows
  beyond its stated goal.
- IDs are monotonic (`T-001`, `T-002`, …) and are never reused or renumbered.
- Entries are ordered by priority; IDs record creation order, so a newer P2
  task can appear above an older P3 task.
- Status flows `todo → in-progress → done`; a task that cannot continue is
  `blocked` with a recorded reason and lives in **Blocked**.
- Priority: `P0` regression or data loss, `P1` next release, `P2` scheduled
  backlog, `P3` nice to have.
- Size: `S` under an hour, `M` about a day, `L` more than a day or touching
  several feature areas.
- Acceptance criteria are observable outcomes (commands, UI states, file
  contents), never restatements of the implementation.
- New entries are written as mini-plans — context, current state, approach,
  scope, risks, verification — so they survive without the conversation that
  produced them. Expand an older, thinner entry when picking it up.
- A task is only `done` after the Definition of done below passes. Record the
  completion date and the version that shipped it.

### Task template

````markdown
### T-000 — Imperative title

- **Status:** todo
- **Priority:** P2
- **Size:** S
- **Area:** module or feature id
- **Depends on:** —
- **Touches:** `path/to/file`

**Goal.** What changes, in one or two sentences.

**Context.** The user problem, current behaviour and why the work matters now.

**Current state.** Verified modules, files, selectors, settings and storage
keys involved; what already exists and what is missing.

**Approach.** Intended implementation, data sources and their limits, and
alternatives rejected with the reason.

**Scope / non-goals.** What this task does not cover.

**Risks.** Steam DOM churn, GM storage, session/auth, request bounds, locale
parity, ToS and rate limits.

**Plan.** The concrete execution plan, filled before implementation; see
[AGENTS.md § Planning before implementation](AGENTS.md#planning-before-implementation).

**Acceptance criteria**

- [ ] Observable outcome.
- [ ] `npm run ci` passes; version, changelog and docs updated.
````

### Definition of done

- [ ] Every acceptance criterion is checked off.
- [ ] `npm run ci` passes (build + artifact verification).
- [ ] `package.json` and `package-lock.json` versions agree; `CHANGELOG.md`
      has the entry; `README.md` badge and Status line match.
- [ ] New user-facing strings exist in all ten locale files with identical
      key order.
- [ ] Changed UI follows `DESIGN.md` and was checked on a live Steam page.
- [ ] Behaviour changes are reflected in `AGENTS.md`, `DESIGN.md` and
      `docs/`.

## In progress

_No tasks in progress._

## Next

### T-001 — Document quick search in the agent docs

- **Status:** todo
- **Priority:** P1
- **Size:** S
- **Area:** docs
- **Depends on:** —
- **Touches:** `AGENTS.md`, `docs/ARCHITECTURE.md`

**Goal.** `src/features/search/` (`index.js`, `box.js`, `overlay.js`,
`suggest.js`) and its settings are missing from the agent documentation, so a
search change has no documented surface. Add the layout entries, a module
reference and the settings rows.

**Acceptance criteria**

- [ ] `src/features/search/` is described in the `AGENTS.md` repository layout
      and module reference, and in the `docs/ARCHITECTURE.md` layout.
- [ ] `region.searchEnabled` and `region.searchMaxRows` appear in the
      `AGENTS.md` settings table with their defaults and limits.
- [ ] The `.sp-search-overlay` / `.sp-searchbox` exclusion is documented next
      to `isOwnUi()`.
- [ ] `npm run ci` passes; version, changelog and docs updated.

### T-002 — Repair the region section in `AGENTS.md`

- **Status:** todo
- **Priority:** P1
- **Size:** S
- **Area:** docs
- **Depends on:** —
- **Touches:** `AGENTS.md`

**Goal.** The region feature bullets are malformed: `request.js` ends
mid-sentence at “`guestFetch()` (`GM_xmlhttpRequest` with”, `bypass.js`
appears twice, and detection/orchestration bullets are interleaved. Restore
one coherent bullet per module.

**Acceptance criteria**

- [ ] One bullet per module in dependency order: `detect.js`, `request.js`,
      `inject.js`, `bypass.js`, `transplant.js`, `queue.js`, `index.js`.
- [ ] No duplicated sentence or module entry, and no bullet ends mid-sentence.
- [ ] Every behaviour stated in the current section is preserved.
- [ ] `npm run ci` passes; version and changelog updated.

## Backlog

_Parity reviews of [Augmented Steam](https://augmentedsteam.com/) by
IsThereAnyDeal and the [SteamDB extension](https://steamdb.info/extension/),
checked 2026-11-22. Only capabilities Steam Plus lacks are recorded; no
third-party code is reused._

### T-003 — Add a locale parity check to CI

- **Status:** todo
- **Priority:** P2
- **Size:** M
- **Area:** tooling / i18n
- **Depends on:** —
- **Touches:** `scripts/`, `package.json`, `.github/workflows/ci.yml`,
  `AGENTS.md`, `docs/DEVELOPMENT.md`

**Goal.** Locale parity is verified by hand (“run a key diff”), so a missing
or reordered key ships silently — `t()` falls back to English and masks it.
Add a script and CI step that fail on drift.

**Acceptance criteria**

- [ ] A `verify:locales` npm script compares all ten
      `src/i18n/locales/*.js` files and exits non-zero, naming the file and
      the offending keys, when key sets or key order differ.
- [ ] The script also checks that `en.js` has no value that is only an empty
      string.
- [ ] `npm run ci` runs the check and CI fails on drift.
- [ ] `AGENTS.md` and `docs/DEVELOPMENT.md` reference the command.
- [ ] `npm run ci` passes; version and changelog updated.

### T-004 — Add price history and historical low to app pages

- **Status:** todo
- **Priority:** P2
- **Size:** L
- **Area:** prices
- **Depends on:** —
- **Touches:** `src/features/prices/`, `src/core/constants.js`,
  `src/features/settings/tabs/prices.js`, `src/i18n/locales/`,
  `vite.config.js`

**Goal.** Show a game's historical low and a price-history chart on
`/app/<id>` pages next to the regional comparison, using Steam's own
price-history endpoint where the store region exposes it and a documented
fallback otherwise.

**Acceptance criteria**

- [ ] The data source, its terms and its rate limits are documented; regions
      without history show a clear empty state, not an error.
- [ ] Historical low and a chart render for the selected region and currency;
      the section is collapsed until expanded and loads lazily.
- [ ] History is cached in GM (at least 6 h), requests are bounded, and one
      region failing does not hide the others.
- [ ] A settings toggle and a cache-clear action exist; the block refreshes
      after `region:injected` and on SPA navigation.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-005 — Add wishlist price intelligence, sorting and filters

- **Status:** todo
- **Priority:** P2
- **Size:** L
- **Area:** wishlist
- **Depends on:** —
- **Touches:** new `src/features/wishlist/`, `src/main.js`,
  `src/features/settings/`, `src/i18n/locales/`

**Goal.** Enrich `/wishlist` rows with the current best price across the
configured regions, the discount, the historical low and owned/ignored state,
add a summary header (total value and active discounts), then add sorting and
filters.

**Acceptance criteria**

- [ ] The wishlist is detected through `watchStoreNavigation()` and Steam's
      own controls keep working.
- [ ] A summary header shows the total wishlist value and the active discount
      count for the loaded rows.
- [ ] Only visible rows are enriched, through the existing price queue and
      cache; a large wishlist never floods `MAX_PRICE_REQUESTS`.
- [ ] Sorting by price, discount, name and release date; filters for on sale,
      price threshold, owned and Early Access; choices persist for the
      session.
- [ ] Signed-out visitors get prices without ownership marks.
- [ ] A settings page section, strings in all ten locales and `npm run ci`
      pass.

### T-006 — Add filters to store search results

- **Status:** todo
- **Priority:** P2
- **Size:** M
- **Area:** search
- **Depends on:** —
- **Touches:** `src/features/search/`, `src/features/settings/`,
  `src/i18n/locales/`

**Goal.** Add client-side filters to the store search page: review score and
count, Early Access, price range, tags and owned state.

**Acceptance criteria**

- [ ] Filters combine, show a result count and a Reset that restores every
      result.
- [ ] Filtering survives Steam's pagination and infinite scroll and never
      hides a result that matches.
- [ ] Filter state persists for the session; no new network requests are
      added beyond Steam's own search pages.
- [ ] A settings toggle, strings in all ten locales and `npm run ci` pass.

### T-007 — Highlight owned, wishlisted and ignored games in listings

- **Status:** todo
- **Priority:** P2
- **Size:** M
- **Area:** listings
- **Depends on:** —
- **Touches:** new `src/features/listings/`, `src/features/dlc/api.js`,
  `src/i18n/locales/`, `src/styles/app.css`

**Goal.** Mark game capsules on the store home, search, wishlist and
recommendations with owned / wishlisted / ignored state, plus a cached
historical low where available.

**Acceptance criteria**

- [ ] State comes from one cached `dynamicstore/userdata` read per session,
      reusing the existing ownership parser.
- [ ] Badges use `sp-` classes, are excluded from content scans and do not
      shift Steam's capsule layout.
- [ ] Signed-out visitors and a disabled feature are a clean no-op.
- [ ] Works through SPA navigation with no per-item requests.
- [ ] A settings toggle, strings in all ten locales and `npm run ci` pass.

### T-008 — Add bulk DLC selection and “add selected to cart”

- **Status:** todo
- **Priority:** P2
- **Size:** M
- **Area:** dlc
- **Depends on:** —
- **Touches:** `src/features/dlc/`, `src/features/settings/tabs/dlc.js`,
  `src/i18n/locales/`

**Goal.** Add per-add-on checkboxes, “select all missing” and “add selected
to cart” to the add-on block, using the live session.

**Acceptance criteria**

- [ ] Owned, free and coming-soon add-ons are excluded from selection, with
      the reason shown on the row.
- [ ] A confirmation precedes every POST; requests are sequential and
      bounded, and partial failures are reported per add-on.
- [ ] Signed-out visitors see no selection UI; the selection resets after
      success.
- [ ] No session or CSRF token is logged or persisted.
- [ ] A settings toggle, strings in all ten locales and `npm run ci` pass.

### T-009 — Add a ratings and playtime panel to app pages

- **Status:** todo
- **Priority:** P2
- **Size:** M
- **Area:** app metadata
- **Depends on:** —
- **Touches:** new `src/features/ratings/`, `vite.config.js`,
  `src/i18n/locales/`, `src/styles/app.css`

**Goal.** Add a compact panel with Metacritic critic/user scores, OpenCritic,
HowLongToBeat times and SteamPeek/VaporLens links on store app pages.

**Acceptance criteria**

- [ ] Each source is optional; a missing or failed source degrades to a link
      and never blocks the panel.
- [ ] Requests go through `GM_xmlhttpRequest`, every `@connect` is added
      deliberately, and results are cached (at least 24 h).
- [ ] The panel can sit in the sidebar or below the buy options; a settings
      toggle controls it.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-010 — Add market sorting, filtering and listing stats

- **Status:** todo
- **Priority:** P2
- **Size:** M
- **Area:** market
- **Depends on:** —
- **Touches:** new `src/features/market/`, `src/features/settings/`,
  `src/i18n/locales/`

**Goal.** On the market home, search and listing pages: sort and filter rows,
show the lowest price and copies sold in the last day, and optionally hide
your own active listings.

**Acceptance criteria**

- [ ] Sorting and filtering run client-side over Steam's rendered rows.
- [ ] Sold-last-day and lowest-price data is cached and failure-tolerant.
- [ ] Hiding active listings hides rows only; Steam pagination stays intact.
- [ ] A settings page section, strings in all ten locales and `npm run ci`
      pass.

### T-011 — Add inventory value, sorting and quick sell

- **Status:** todo
- **Priority:** P2
- **Size:** L
- **Area:** inventory
- **Depends on:** —
- **Touches:** new `src/features/inventory/`, `src/features/settings/`,
  `src/i18n/locales/`

**Goal.** Show the market value of the whole inventory, sort and filter items
by value, name and quantity, and offer a confirmed quick-sell action.

**Acceptance criteria**

- [ ] Values are cached with a documented TTL; no inventory data leaves the
      browser.
- [ ] Quick sell requires explicit confirmation and reports each item's
      success or failure.
- [ ] Works with paginated inventories and does not break Steam's own
      filters.
- [ ] A settings page section, strings in all ten locales and `npm run ci`
      pass.

### T-012 — Extend price comparison to bundle and package pages

- **Status:** todo
- **Priority:** P2
- **Size:** M
- **Area:** prices
- **Depends on:** —
- **Touches:** `src/features/prices/`, `src/features/links/template.js`,
  `src/utils/gameAnchors.js`, `src/i18n/locales/`

**Goal.** The price, link and add-on blocks currently mount only on
`/app/<id>`. Extend the regional comparison block to `/bundle/<id>` and
`/sub/<id>` pages.

**Acceptance criteria**

- [ ] Bundle and package ids are parsed correctly and `appdetails` requests
      use the right parameters for each page type.
- [ ] Savings are computed per bundle/package; free and unavailable items are
      handled without an empty table.
- [ ] Anchors reuse `gameAnchors`, and the block refreshes on navigation and
      `region:injected` like the app-page block.
- [ ] A settings toggle, strings in all ten locales and `npm run ci` pass.

### T-031 — Show the historical low for every compared region

- **Status:** todo
- **Priority:** P2
- **Size:** M
- **Area:** prices
- **Depends on:** T-004
- **Touches:** `src/features/prices/ui.js`, `src/features/prices/cache.js`,
  `src/features/prices/api.js`, `src/features/settings/tabs/prices.js`,
  `src/i18n/locales/`

**Goal.** Add each compared region's lowest recorded price to the price
table, next to the current price.

**Context.** T-004 adds a history view for one selected region; SteamDB
shows the lowest recorded price directly on the product page. A user
comparing regions needs to know whether today's price is actually a good one
in that region, not only the current amount.

**Current state.** `src/features/prices/ui.js` renders rows built by
`normalizeOverview()` from the current `price_overview` (final, initial,
discount); `api.js` fetches only current prices; `cache.js` stores them for
one hour. No historical data, source or cache exists.

**Approach.** Reuse the history source selected for T-004, store it under a
separate cache key, and render the low as a secondary row value with a
"lowest recorded" label. Load it lazily with the history request, not for
every price refresh.

**Scope / non-goals.** No chart inside the table (T-004), no wishlist
integration (T-005), no SteamDB scraping.

**Risks.** Source terms and rate limits, region/currency mismatches, stale
lows shown as current, extra table width on the sidebar placement.

**Plan.** Not written yet; fill it before implementation
([AGENTS.md § Planning before implementation](AGENTS.md#planning-before-implementation)).

**Acceptance criteria**

- [ ] Every row for a region with history data shows a clearly labelled
      lowest recorded price; regions without data show a dash.
- [ ] No history request fires until the comparison block is expanded.
- [ ] One region failing leaves the other rows and the current prices intact.
- [ ] History has its own TTL and a clear-cache action.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-032 — Add peak players, last update and rating to app stats

- **Status:** todo
- **Priority:** P2
- **Size:** M
- **Area:** app metadata
- **Depends on:** —
- **Touches:** new `src/features/appmeta/`, `src/features/settings/`,
  `src/styles/app.css`, `src/i18n/locales/`

**Goal.** Extend the app-page stats with peak concurrent players, the last
update date and a SteamDB-style rating (plus owners/followers if a permitted
source exists).

**Context.** SteamDB surfaces lowest price, current and peak players, last
update and its own rating on product pages. T-016 covers only the live
current-player count; nothing shows peak, update recency or an aggregate
rating.

**Current state.** No `appmeta` module exists. Current-player data is only
planned in T-016. Review text selectors exist in
`src/translation/targets/game-reviews.js`, but no review counts are parsed
for a rating.

**Approach.** Reuse T-016's request path for players, read the review summary
the page already renders for the rating, and take the update date from
appdetails/news where available. When a value is not obtainable without
scraping, show a SteamDB link and a dash instead of inventing data.

**Scope / non-goals.** No price history (T-004), no Metacritic/OpenCritic/
HowLongToBeat panel (T-009), no third-party scraping without documented
terms.

**Risks.** Source terms, ambiguity of a derived rating, stale values,
review-payload changes, sidebar width.

**Plan.** Not written yet; fill it before implementation
([AGENTS.md § Planning before implementation](AGENTS.md#planning-before-implementation)).

**Acceptance criteria**

- [ ] Peak players, last update date and rating render with their timestamp
      or data source; unavailable values degrade to a link or a dash.
- [ ] Values are cached per app and refreshed without blocking the page.
- [ ] Signed-out visitors see the public stats that do not require a session.
- [ ] Each value has a settings toggle and works at sidebar width.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-033 — Add contextual SteamDB links beyond app pages

- **Status:** todo
- **Priority:** P2
- **Size:** M
- **Area:** links
- **Depends on:** —
- **Touches:** `src/features/links/`, new per-surface helpers,
  `src/features/settings/tabs/links.js`, `src/i18n/locales/`

**Goal.** Extend the external-link layer to profiles, market listings,
inventory items, badges, developer/publisher names, bundles/packages and the
licenses page.

**Context.** SteamDB's defining feature is SteamDB links across most store and
community pages. Our links block is gated to `/app/<id>`, so profiles, market,
inventory and package pages have no quick link at all.

**Current state.** `src/features/links/index.js:20` returns early unless
`isGamePageUrl()` matches; `src/features/links/template.js` resolves only
`{name}` and `{appid}`; no community, market or inventory feature module
exists. SteamDB is already one of the three default links in
`DEFAULT_LINKS`.

**Approach.** Add a small per-surface context resolver (steamid, market hash
name, package id, bundle id, developer/publisher name) and an anchor registry
that reuses the existing chip renderer and styles. Keep links
user-configurable through the current links editor.

**Scope / non-goals.** Links only; no embedded SteamDB data, no new
`@match`, no automatic profile or market actions.

**Risks.** Steam DOM churn on community pages, URL encoding of market hash
names, own-UI scan exclusion, links rendered without a valid context.

**Plan.** Not written yet; fill it before implementation
([AGENTS.md § Planning before implementation](AGENTS.md#planning-before-implementation)).

**Acceptance criteria**

- [ ] A SteamDB link renders on each listed surface when the surface exposes
      the required context; otherwise nothing renders.
- [ ] Developer, publisher, package, bundle and profile URLs resolve
      correctly and stay user-editable.
- [ ] Links survive SPA navigation and never appear inside our own UI.
- [ ] No new `@match` or permission is added.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-013 — Add wishlist export and bulk cart actions

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** wishlist
- **Depends on:** T-005
- **Touches:** `src/features/wishlist/`, `src/i18n/locales/`

**Goal.** Export the wishlist as JSON/CSV (appid, name, price, discount, date
added) and bulk add to cart or remove, using the live session.

**Acceptance criteria**

- [ ] Export covers every page of the wishlist and downloads a valid file.
- [ ] Bulk actions require confirmation, run through the bounded queue, and
      report per-item results.
- [ ] Everything stays client-side; no wishlist data is uploaded anywhere.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-014 — Add per-game user notes

- **Status:** todo
- **Priority:** P3
- **Size:** S
- **Area:** notes
- **Depends on:** —
- **Touches:** new `src/features/notes/`, `src/core/constants.js`,
  `src/features/settings/tabs/backup.js`, `src/i18n/locales/`

**Goal.** Let the user store a local note per appid and show it on the app
page and wishlist row.

**Acceptance criteria**

- [ ] Notes can be created, edited and deleted, autosave to GM storage and
      survive reloads.
- [ ] Rendering escapes user text; no note is ever sent over the network.
- [ ] Notes are included in the settings backup export/import.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-015 — Add opt-in automatic age-gate skip

- **Status:** todo
- **Priority:** P3
- **Size:** S
- **Area:** age check
- **Depends on:** —
- **Touches:** new `src/features/agecheck/`, `src/main.js`,
  `src/features/settings/`, `src/i18n/locales/`

**Goal.** Let the user skip Steam's age gate automatically on age-check
pages.

**Acceptance criteria**

- [ ] Only Steam age-check pages are affected; the feature is off by default
      and described in settings.
- [ ] It sets the same client state a manual confirmation would, makes one
      attempt and then leaves the page usable.
- [ ] Region-lock bypass behaviour is unchanged.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-016 — Add player count and release countdown to app pages

- **Status:** todo
- **Priority:** P3
- **Size:** S
- **Area:** app metadata
- **Depends on:** —
- **Touches:** new `src/features/appmeta/`, `src/features/settings/`,
  `src/i18n/locales/`

**Goal.** Show the live current-player count and, for unreleased games, a
release countdown on app pages.

**Acceptance criteria**

- [ ] The count comes from a same-origin endpoint, is cached for at most five
      minutes and is hidden when unavailable.
- [ ] The countdown updates without a full reload and hides after release.
- [ ] Refresh happens on tab visibility without polling in the background.
- [ ] Settings and ten locales are wired; `npm run ci` passes.

### T-017 — Show purchase date, family sharing and owned-elsewhere state

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** app metadata
- **Depends on:** T-007
- **Touches:** new `src/features/appmeta/`, `src/features/dlc/api.js`,
  `src/i18n/locales/`

**Goal.** On app pages, show the purchase date for owned games, a
family-sharing notice and “owned elsewhere” indicators.

**Acceptance criteria**

- [ ] Data comes from the live session and `dynamicstore`; signed-out
      visitors see nothing and no error.
- [ ] Results are cached per app for the session and never produce a false
      positive.
- [ ] Each indicator is independently toggleable in settings.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-018 — Add media enhancements for screenshots and videos

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** media
- **Depends on:** —
- **Touches:** `src/ui/viewer.js`, new `src/features/media/`,
  `src/features/settings/`, `src/i18n/locales/`

**Goal.** Open Steam screenshots in the existing fullscreen viewer, expand
embedded media in place, prevent videos from pausing on tab switch and
deduplicate repeated screenshots.

**Acceptance criteria**

- [ ] The viewer keeps its keyboard, zoom, pan and gallery behaviour and
      never regresses click/drag handling.
- [ ] Each enhancement has its own toggle and works on app and community
      pages.
- [ ] Steam's own media controls and layout keep working when a toggle is
      off.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-019 — Add achievement and badge progress to app pages

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** app metadata
- **Depends on:** —
- **Touches:** new `src/features/progress/`, `src/features/settings/`,
  `src/i18n/locales/`

**Goal.** Show an achievement completion bar and badge progress for owned
games on app pages.

**Acceptance criteria**

- [ ] Data comes from the live session, is cached, and signed-out visitors
      get a no-op.
- [ ] The bar is compact, readable at sidebar width, and uses design tokens.
- [ ] Each indicator can be disabled separately.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-020 — Add profile links, badges and custom backgrounds

- **Status:** todo
- **Priority:** P3
- **Size:** L
- **Area:** profile
- **Depends on:** —
- **Touches:** new `src/features/profile/`, `src/styles/app.css`,
  `src/i18n/locales/`

**Goal.** Add extra profile links (SteamID, wishlist), supporter badges, a
Twitch showcase and a local-only custom or pinned profile background.

**Acceptance criteria**

- [ ] Links point at the correct profile sections and work for other users'
      profiles.
- [ ] A custom background is stored locally, never uploaded, and can be
      removed in one action.
- [ ] The profile stays readable with Steam's own theme and responsive width;
      the Twitch showcase opens streams externally and never autoplays.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-021 — Add achievement, badge and review sorting tools

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** community
- **Depends on:** —
- **Touches:** new `src/features/community/`, `src/features/settings/`,
  `src/i18n/locales/`

**Goal.** Sort achievements on profile stats, reveal hidden achievements,
sort and filter badges, sort reviews and preserve review filters.

**Acceptance criteria**

- [ ] Sorting and filtering run client-side and are reversible.
- [ ] Hidden achievements are revealed only when their data is present in the
      page payload.
- [ ] Saved review filters restore on the next visit.
- [ ] Each tool has its own setting; ten locales and `npm run ci` pass.

### T-022 — Add community comment and page quality-of-life tools

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** community
- **Depends on:** —
- **Touches:** new `src/features/community/`, `src/styles/app.css`,
  `src/i18n/locales/`

**Goal.** Hide spam comments, confirm comment deletion, open a default
community tab, keep the Steam Subscriber Agreement checkbox state,
add card-exchange links and favorite emoticons.

**Acceptance criteria**

- [ ] Every tool is an independent settings toggle and is off unless it
      changes nothing destructive.
- [ ] Hiding comments never deletes data; deletion still requires a
      confirmation and performs Steam's own action.
- [ ] Works in profile, hub and shared-file comment threads.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-023 — Add friends and groups sorting tools

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** community
- **Depends on:** —
- **Touches:** new `src/features/community/`, `src/i18n/locales/`

**Goal.** Sort friends and groups, append nicknames, add a group-management
shortcut and invite selected friends to a group.

**Acceptance criteria**

- [ ] Sorting is client-side and does not break Steam's own friend filters.
- [ ] Nicknames render as escaped text next to the Steam name.
- [ ] Group actions require an explicit selection and confirmation; no bulk
      invite fires automatically.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-024 — Add workshop, guide, games-list and booster tools

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** community
- **Depends on:** —
- **Touches:** new `src/features/community/`, `src/i18n/locales/`

**Goal.** Sort workshop collections, remove the guide language filter, add
summary statistics to the community games list and a helper for the booster
pack creator.

**Acceptance criteria**

- [ ] Each tool detects its own page and does nothing elsewhere.
- [ ] Workshop ordering is restored when the tool is disabled.
- [ ] Steam's own filters and pagination keep working.
- [ ] The booster helper only reads the page and never creates packs
      automatically.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-025 — Add trade offer item counter and shortcuts

- **Status:** todo
- **Priority:** P3
- **Size:** S
- **Area:** community
- **Depends on:** —
- **Touches:** new `src/features/community/`, `src/i18n/locales/`

**Goal.** Count offered and requested items (including stacks) and add a link
to the user's own trade offers.

**Acceptance criteria**

- [ ] Counts are accurate for single items and stacks on both sides.
- [ ] The link resolves to the correct trade-offer page.
- [ ] No trade action is automated; nothing is accepted or declined.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-026 — Add bulk product-key registration

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** account
- **Depends on:** —
- **Touches:** new `src/features/keys/`, `src/i18n/locales/`

**Goal.** Let the user paste several product keys and register them one by
one with progress and per-key results.

**Acceptance criteria**

- [ ] Registration starts only from an explicit user action.
- [ ] Keys are never logged, stored or sent anywhere except Steam's own
      activation endpoint.
- [ ] Requests run one at a time; each key reports success, duplicate,
      invalid or region error, with a retry for transient failures.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-027 — Add account, wallet, license and Points Shop extras

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** account
- **Depends on:** —
- **Touches:** new `src/features/account/`, `src/i18n/locales/`

**Goal.** Add useful account links, custom wallet/gift-card amounts, a
licenses summary and a Points Shop background preview.

**Acceptance criteria**

- [ ] Each extra is independent and can be disabled in settings.
- [ ] No purchase or redemption is automated; summaries are read-only.
- [ ] Links resolve to the correct Steam pages for the signed-in account.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-028 — Extend block hiding to the store home page

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** gamepage / storefront
- **Depends on:** —
- **Touches:** `src/features/gamepage/`, `src/features/settings/tabs/`,
  `src/i18n/locales/`

**Goal.** The existing hideable-block system covers store app pages only.
Collect the store home sections from a live page and add per-section hiding.

**Acceptance criteria**

- [ ] Section selectors are collected from a live home page and tolerate
      Steam re-renders.
- [ ] Hiding is CSS-driven through the existing style element, with one
      toggle per section and nothing hidden by default.
- [ ] Navigation and layout stay intact when every section is visible.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-029 — Evaluate and add IsThereAnyDeal waitlist/collection integration

- **Status:** todo
- **Priority:** P3
- **Size:** L
- **Area:** prices
- **Depends on:** T-004, T-005
- **Touches:** new `src/features/itad/`, `vite.config.js`,
  `src/features/settings/`, `src/i18n/locales/`

**Goal.** Show ITAD waitlist/collection state on store pages and let the user
add or remove games, if a supported authentication path exists that does not
require shipping a shared API key.

**Acceptance criteria**

- [ ] The authentication/API approach is documented and approved first; no
      shared key, password or cookie is bundled or logged.
- [ ] Any token is stored in GM storage, revocable in one action, and never
      included in backups.
- [ ] Network failures degrade to the current behaviour with no broken UI.
- [ ] Sync is explicit; nothing is added or removed without user action.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-030 — Add cart price context and history links

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** cart
- **Depends on:** T-004
- **Touches:** new `src/features/cart/`, `src/features/prices/`,
  `src/i18n/locales/`

**Goal.** On the cart page, add a history link per item, per-item discount
context and a cart total in the configured display currency.

**Acceptance criteria**

- [ ] The cart is detected on the store and keeps Steam's own totals and
      checkout controls untouched.
- [ ] Per-item history links use the same source chosen for `T-004`; missing
      history degrades to a plain link.
- [ ] The converted total is clearly marked as approximate and never replaces
      Steam's own total.
- [ ] No purchase or checkout action is automated.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-034 — Show market prices on other users' inventories

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** inventory
- **Depends on:** T-011
- **Touches:** new `src/features/inventory/`, `src/i18n/locales/`

**Goal.** On `/inventory/<steamid>/<appid>/`, show each item's market price
and the inventory total without offering any actions.

**Context.** SteamDB shows market prices inside other users' inventories.
T-011 covers your own inventory value and quick sell; viewing someone else's
inventory has no price context at all.

**Current state.** No inventory module exists. The ownership read in
`src/features/dlc/api.js` uses `dynamicstore/userdata`; asset ids and market
hash names are not parsed anywhere. `src/ui/viewer.js` exists for images but
is unrelated.

**Approach.** Parse the rendered inventory rows, map each item to its market
hash name, and fetch price overviews through a bounded queue with a cache.
Render a per-item price and a total in the header. Read-only.

**Scope / non-goals.** No selling or trading on other users' inventories, no
own-inventory actions (T-011), no private inventories.

**Risks.** Hundreds of items hitting rate limits, private or empty
inventories, market hash-name encoding, DOM churn while scrolling.

**Plan.** Not written yet; fill it before implementation
([AGENTS.md § Planning before implementation](AGENTS.md#planning-before-implementation)).

**Acceptance criteria**

- [ ] Visible items show a market price and the page shows an inventory
      total; private inventories are left untouched.
- [ ] Requests are capped and cached, and scrolling loads prices
      progressively.
- [ ] No action button is added on another user's inventory.
- [ ] A settings toggle controls the feature; `npm run ci` passes.
- [ ] Strings exist in all ten locales.

### T-035 — Pre-check the Steam Subscriber Agreement on action pages

- **Status:** todo
- **Priority:** P3
- **Size:** S
- **Area:** account / community
- **Depends on:** T-022
- **Touches:** new shared helper, new market/inventory/key modules,
  `src/i18n/locales/`

**Goal.** Remember the user's prior acceptance and pre-check the Steam
Subscriber Agreement checkbox on market, inventory and key-activation pages,
without ever submitting the form.

**Context.** SteamDB automatically accepts the SSA on market, inventory and
key pages. T-022 only preserves the checkbox state on community pages; the
purchase-adjacent pages remain manual.

**Current state.** No market, inventory or key feature module exists. T-022
plans the community checkbox state and is not implemented yet.

**Approach.** Detect the SSA checkbox on each supported page, persist the
user's own previous choice locally, and pre-check the box on later visits.
Submission stays with the user; no POST is made by the feature.

**Scope / non-goals.** No auto-accept of other legal dialogs, no purchase or
activation automation, no acceptance on the user's behalf without a prior
explicit choice.

**Risks.** Consent UX, Steam markup changes, the checkbox state must remain
visible and reversible.

**Plan.** Not written yet; fill it before implementation
([AGENTS.md § Planning before implementation](AGENTS.md#planning-before-implementation)).

**Acceptance criteria**

- [ ] The checkbox is pre-checked only after the user has accepted it once
      and the feature is enabled; it is off by default.
- [ ] The feature never submits the form or performs the action.
- [ ] Works on market, inventory and key-activation pages; other dialogs are
      untouched.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-036 — Remove the “You are leaving Steam” warning

- **Status:** todo
- **Priority:** P3
- **Size:** S
- **Area:** links
- **Depends on:** —
- **Touches:** `src/features/links/`, `src/features/settings/tabs/links.js`,
  `src/i18n/locales/`

**Goal.** Opt-in direct navigation for external links without Steam's
“You are leaving Steam” confirmation page.

**Context.** SteamDB removes Steam's external-link filter. Our own link chips
and Steam's native external links still route through the warning, adding a
click for every destination.

**Current state.** No click interception exists; `src/features/links/` only
builds and renders URLs. Link templates reject non-http(s) destinations.

**Approach.** Intercept clicks on the confirmation control, verify the
destination is unchanged and http(s), then navigate. Never rewrite or proxy
the URL; show the real destination in the link title.

**Scope / non-goals.** Only Steam's external-link warning; no other safety
prompts, no destination rewriting.

**Risks.** Phishing safety, Steam markup changes, accidentally treating an
in-page link as external.

**Plan.** Not written yet; fill it before implementation
([AGENTS.md § Planning before implementation](AGENTS.md#planning-before-implementation)).

**Acceptance criteria**

- [ ] The feature is off by default and clearly described as removing a
      safety warning.
- [ ] Only http(s) destinations navigate directly; other schemes keep
      Steam's handling.
- [ ] The destination is never modified and remains visible in the link.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-037 — Group achievements by update and DLC

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** community
- **Depends on:** T-021
- **Touches:** new `src/features/community/`, `src/i18n/locales/`

**Goal.** Group achievements on the achievements page by the update or DLC
that introduced them.

**Context.** SteamDB reworks the achievements page into update/DLC groups.
T-021 only plans sorting and revealing hidden achievements, leaving one long
flat list.

**Current state.** No community feature module exists. Achievement metadata
is only available from the page payload; T-021 plans to read it for sorting
but does not define grouping.

**Approach.** Parse the achievement metadata already present in the page,
build collapsible groups with a heading per update/DLC, and keep Steam's own
search and filters working.

**Scope / non-goals.** No extra requests, no unlocking or editing
achievements, no change when the page does not expose grouping data.

**Risks.** Payload shape changes, achievements without update metadata,
performance on large libraries.

**Plan.** Not written yet; fill it before implementation
([AGENTS.md § Planning before implementation](AGENTS.md#planning-before-implementation)).

**Acceptance criteria**

- [ ] Achievements are grouped under the correct update/DLC headings.
- [ ] Ungroupable achievements fall back to an “Other” group, never disappear.
- [ ] Groups collapse and expand, and the original order is restorable.
- [ ] Steam's search/filter controls keep working.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-038 — Center the store layout on large displays

- **Status:** todo
- **Priority:** P3
- **Size:** S
- **Area:** styles
- **Depends on:** —
- **Touches:** `src/styles/app.css`, `src/features/gamepage/`

**Goal.** Fix Steam's off-centre store container on wide screens.

**Context.** SteamDB explicitly corrects this Valve layout bug. On very wide
displays the store content can sit left of centre, which makes every injected
block look misaligned as well.

**Current state.** `src/styles/app.css` contains only styles for our own
components; no page layout overrides exist. Selectors must be collected from
a live store page before changing anything.

**Approach.** Inspect the live store container at several widths, then add a
narrow, breakpoint-gated rule that centres only the store page container.
Keep the rule page-scoped so community pages are untouched.

**Scope / non-goals.** No visual redesign, no community layout changes, no
effect below the breakpoint where Steam is already centred.

**Risks.** Steam container renames, responsive regressions, horizontal
scrollbars, interfering with Steam's own media queries.

**Plan.** Not written yet; fill it before implementation
([AGENTS.md § Planning before implementation](AGENTS.md#planning-before-implementation)).

**Acceptance criteria**

- [ ] Content is centred at 1920 px and wider; 1280 px and narrower are
      unchanged.
- [ ] No horizontal scrolling appears at any tested width.
- [ ] Community pages and the injected blocks keep their layout.
- [ ] `npm run ci` passes.

### T-039 — Integrate with steamdb.info ownership marks and actions

- **Status:** todo
- **Priority:** P3
- **Size:** L
- **Area:** integration
- **Depends on:** T-007
- **Touches:** `vite.config.js` (`@match`), new `src/features/steamdb/`,
  `src/features/settings/`, `src/i18n/locales/`

**Goal.** Mark owned, wishlisted and in-cart apps/packages on steamdb.info,
and offer wishlist/follow/ignore actions there, if SteamDB's terms allow it.

**Context.** The SteamDB extension enhances steamdb.info with data read from
the Steam store. Our userscript already has an ownership parser and
wishlist/follow/ignore POST logic for region-bypassed pages, so the same
information could be shown on SteamDB pages.

**Current state.** No `steamdb.info` `@match` exists. `src/features/dlc/api.js`
reads `dynamicstore/userdata`; `src/features/region/queue.js` parses the live
session and posts wishlist/follow/ignore actions.

**Approach.** Research SteamDB's terms and the Chrome/Firefox permission
impact first, then decide whether to add the match. If approved, reuse the
ownership/session helpers, mark apps and packages on SteamDB pages, and make
each action explicit.

**Scope / non-goals.** No scraping SteamDB data back into Steam, no
credentials, no automatic actions, no permission expansion beyond the
SteamDB host.

**Risks.** Third-party terms of service, cross-site permissions, session
actions on a third-party domain, maintenance against SteamDB markup.

**Plan.** Not written yet; fill it before implementation
([AGENTS.md § Planning before implementation](AGENTS.md#planning-before-implementation)).

**Acceptance criteria**

- [ ] A written decision on feasibility and terms exists before code; if the
      answer is no, the task is closed with the reason.
- [ ] If implemented, owned/wishlisted/in-cart marks are correct and every
      action is explicit and reversible.
- [ ] No permission is added beyond `steamdb.info`; no Steam data is uploaded.
- [ ] The feature can be disabled; strings exist in all ten locales.
- [ ] `npm run ci` passes.

### T-040 — Support trade offer URL item prefill

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** community
- **Depends on:** —
- **Touches:** new `src/features/community/`, `src/i18n/locales/`

**Goal.** Parse `for_item` and `my_item` query parameters on
`/tradeoffer/new/` and add the referenced items to the trade window.

**Context.** SteamDB supports Steam trade-offer URL parameters so a link can
open a trade with items already selected. Steam Plus has no trade-offer
surface.

**Current state.** No trade-offer module exists. The live session is parsed
in `src/features/region/queue.js`; asset ids are not handled anywhere. The
parameter format is `appid_contextid_assetid`, and several parameters may be
present.

**Approach.** Parse and validate the parameters, load the sender's inventory
through the live session, and add matching items using Steam's own trade
window controls. Invalid, private or unowned ids are skipped with a notice.

**Scope / non-goals.** No accepting, declining or sending a trade; no
automatic confirmation; no persistence of asset ids.

**Risks.** Session and asset-id handling, Steam trade UI changes, malicious
links pointing at unexpected items (show exactly what was added), no logging
of private asset data.

**Plan.** Not written yet; fill it before implementation
([AGENTS.md § Planning before implementation](AGENTS.md#planning-before-implementation)).

**Acceptance criteria**

- [ ] Both parameters are parsed, multiple items are supported, and valid
      items appear in the correct trade side.
- [ ] Invalid, private or unauthorized ids are ignored with a visible notice.
- [ ] Nothing is accepted, declined or sent automatically.
- [ ] Asset ids and session data are not logged or persisted.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

### T-041 — Highlight free packages and temporary free promotions

- **Status:** todo
- **Priority:** P3
- **Size:** M
- **Area:** prices / listings
- **Depends on:** T-007
- **Touches:** `src/features/prices/`, new listing badge helper,
  `src/i18n/locales/`

**Goal.** Badge apps and packages that are genuinely free to keep or
temporarily 100% off.

**Context.** SteamDB has a free-packages feature that surfaces giveaways and
temporary free promotions. Steam Plus only renders the current price and
discount, so a 100%-off promotion looks like an ordinary discount.

**Current state.** `src/features/prices/api.js` fetches `price_overview` for
the selected regions; there is no package-level scan, promotion expiry or
listing badge layer. Listing badges are only planned in T-007.

**Approach.** Confirm free status from same-origin package/app data, cache it
with a short TTL, and render a badge on app pages and listing capsules. Show
the expiry when the source provides one; otherwise label it as “free
promotion” without guessing a date.

**Scope / non-goals.** No auto-claim, no auto-add to library, no region-lock
bypass changes, no false “free to keep” claims.

**Risks.** False positives, region-specific promotions, short-lived offers,
rate limits, Steam changing the package payload.

**Plan.** Not written yet; fill it before implementation
([AGENTS.md § Planning before implementation](AGENTS.md#planning-before-implementation)).

**Acceptance criteria**

- [ ] Badges appear only for confirmed free or 100%-off items, never from a
      guess.
- [ ] Expiry is shown when available; unknown expiry is stated as unknown.
- [ ] Disabling the feature removes all badges and makes no requests.
- [ ] Works signed out and through SPA navigation.
- [ ] Strings exist in all ten locales; `npm run ci` passes.

## Blocked

_No blocked tasks._

## Done

### T-051 — Ship a readable userscript build and a separate minified artifact

- **Status:** done
- **Started:** 2026-12-14
- **Completed:** 2026-12-14
- **Version:** 0.36.2
- **Priority:** P1
- **Size:** S
- **Area:** build / release
- **Depends on:** None
- **Touches:** `vite.config.js`, `package.json`, `package-lock.json`,
  `scripts/lib/artifacts.mjs`, `scripts/verify-artifacts.mjs`,
  `.github/workflows/ci.yml`, `.gitattributes`, `AGENTS.md`,
  `CONTRIBUTING.md`, `docs/DEVELOPMENT.md`, `CHANGELOG.md`, `README.md`,
  generated userscript artifacts

**Context and current state.** Greasy Fork rejected the published script as
“Minified code”. The only build enabled Terser and CSS minification, and
`npm run build` emitted `steam-plus.user.js` plus `steam-plus.meta.js`;
`ARTIFACT_FILES` listed only those two. `src/` contains no
`import.meta.env.MODE` or `process.env.NODE_ENV` branches, so an extra build
mode cannot change runtime behaviour.

**Approach and scope.** Make the default Vite pass readable (`minify: false`,
`cssMinify: false`) and keep the readable file as the Greasy Fork artifact. Add
a `--mode min` pass with Terser, minified CSS, `emptyOutDir: false`,
`metaFileName: false` and the `steam-plus.user.min.js` output. Each build
writes its own `@updateURL` / `@downloadURL`; every other directive stays
identical, including `@name` / `@namespace`. `npm run build` runs both passes
before copying. The artifact checks verify byte identity, readability,
minification, relative size, matching headers and per-file URLs. Scope is the
build and release pipeline; the userscript runtime and settings are unchanged.

**Risks.** Both files share `@name` / `@namespace`, so installing one replaces
the other; this is documented. The readable build must stay under Greasy
Fork's 2 MB limit — if it ever exceeds it, the fix is not to minify the
published file. `emptyOutDir: false` must stay on the min pass or it deletes
the readable build. A future source change that produces a very long line
fails `verify:artifacts` instead of silently shipping unreadable output.

**Plan.** 1. Make `vite.config.js` mode-aware and derive the file name and
URLs. 2. Add the min pass to `npm run build`. 3. Extend `ARTIFACT_FILES`,
`verify-artifacts` and the CI upload. 4. Document both artifacts and the
Greasy Fork rule. 5. Bump to 0.36.2, update the changelog and README, then run
`npm test`, `npm run ci`, the site suite and `node --check` on both artifacts.

**Acceptance criteria**

- [x] `npm run build` emits the readable `steam-plus.user.js` (longest line
      < 5000) and the minified `steam-plus.user.min.js` (longest line > 5000,
      smaller than the readable file).
- [x] Both headers share `@name`, `@namespace` and `@version`; each
      `@updateURL` / `@downloadURL` ends with its own file name.
- [x] `copy-dist` and `verify:artifacts` cover all three artifacts, and CI
      uploads all three.
- [x] The readable build stays under Greasy Fork's 2 MB limit, and the docs
      identify it as the only file to publish there.
- [x] `npm test`, `npm run ci` and `node --check` on both artifacts pass;
      version, changelog and docs are updated.

**Verification.** `npm run ci` passed with 90 root tests, both Vite passes and
all artifact checks. The readable artifact is 834,254 bytes (814.7 KiB,
longest line 680, gzip 188.96 kB); the minified artifact is 584,732 bytes
(571.0 KiB, longest line 461,815, gzip 154.61 kB), leaving 1,165,746 bytes to
Greasy Fork's 2 MB limit. Both artifacts pass `node --check`. The site suite
passed 35 tests and built 34 pages.

### T-050 — Use a shared Steam Plus favicon

- **Status:** done
- **Started:** 2026-12-13
- **Completed:** 2026-12-13
- **Version:** 0.36.1
- **Priority:** P1
- **Size:** S
- **Area:** project branding
- **Depends on:** None
- **Touches:** `site/src/assets/favicon.svg`, `vite.config.js`, all ten README headers, `DESIGN.md`, release files and generated userscript artifacts

**Context and current state.** The site links to an existing gear-and-plus SVG through `site/src/_includes/layouts/base.njk`. The userscript metadata points to Steam's own favicon. The README headers have no project icon.

**Approach and scope.** Follow the X Plus layout with a rounded gradient tile, a simplified Steam-inspired linkage and an accent plus. After visual feedback, replace the short links with a continuous arm and use larger, open bearings. Share the same SVG between the website, userscript metadata and README headers. This change is limited to project branding.

**Risks.** Fine details can disappear at 16 px. The README icon must stay inside the generated header markers so the site documentation omits it. The raw asset URL becomes available to users when the revision reaches the default branch.

**Plan.** Redraw the SVG and check it at 16, 32 and 72 px. Connect it to the metadata and README headers and verify both use the same path. Document the asset, bump the patch version and run root CI and the site tests.

**Acceptance criteria**

- [x] The shared icon remains legible at favicon and README sizes.
- [x] The built site, userscript metadata and all ten README headers reference the shared asset.
- [x] Root CI and site tests pass, and release metadata agrees.

**Verification.** Root CI passed (90 tests and identical install artifacts) and the site suite passed (35 tests). Both linkage versions were inspected in a browser at 16, 32 and 72 px. The asset references were verified in 30 built pages, ten README headers and both userscript artifacts.

### T-049 — Publish a localized Steam-styled website

- **Status:** done
- **Priority:** P2
- **Size:** M
- **Area:** website
- **Depends on:** —
- **Touches:** `site/*`, `.github/workflows/pages.yml`,
  `.github/workflows/ci.yml`, `README*.md`, `README.md`, `AGENTS.md`,
  `DESIGN.md`, `docs/DEVELOPMENT.md`, `CHANGELOG.md`, `package.json`,
  `TODO.md`

- **Start date:** 2026-12-12
- **Completed:** 2026-12-12
- **Version:** 0.36.0

**Goal.** Publish a marketing and documentation website for Steam Plus at
<https://nemoking1210.github.io/steam-plus/>, in all ten interface languages
and in the Steam Store visual language.

**Context.** Steam Plus is distributed as a userscript through GitHub raw
URLs and userscript-manager dashboards. Discoverability and a readable
feature overview lived only in the repository READMEs, which are dense and
mostly English-first. The sibling project `x-plus` already ships a
localized Eleventy site; Steam Plus needed the same surface with its own
features, its ten locales and Steam's visual identity.

**Current state.** The repository holds ten localized READMEs, a
Keep-a-Changelog `CHANGELOG.md`, `docs/screenshots/`, the ten locale files
in `src/i18n/locales/` and the locale metadata in `src/i18n/meta.js`. It had
no site package, no build of the docs as HTML, no deploy workflow and no
website badge. README feature groups were bold labels rather than headings,
so deep links into a rendered documentation page were impossible.

**Approach.** Add a nested Eleventy 3 package in `site/` with its own
lockfile. Parse the repository's own content: the localized READMEs through
a validated heading contract (`site/lib/sections.js`, `site/lib/docs.js`,
the `<!-- sp:readme -->` marker block), `CHANGELOG.md` through
`site/lib/changelog.js` (latest ten releases), and the locales through
`site/lib/validate.js` parity checks. A single Steam-token stylesheet
(`site/src/assets/styles.css`) and a small shared script drive the landing,
docs, updates, 404, root redirect, robots and a 30-entry sitemap. Deploy
from `main` with GitHub Pages; also run the site tests and build in CI.
Rejected: a static hand-written HTML site (drifts from the README),
per-locale hard-coded pages (no single copy source), and a docs generator
outside the repository's own Markdown (two sources of truth).

**Scope / non-goals.** No localization of the release notes (kept in
English), no comment system, search index, analytics or external fonts, no
change to the userscript's settings, storage or Steam-page behaviour, and no
deploy to a custom domain.

**Risks.** Steam palette drift between `tokens.css` and the site stylesheet;
README heading edits breaking the docs build (covered by a test); locale
JSON key drift (covered by `site/lib/validate.js`); GitHub Pages base-path
mistakes (all internal URLs go through the Eleventy `url` filter and the
tests reject root-absolute asset paths); Steam DOM churn does not apply.

**Plan.** Documented and executed as
`docs/superpowers/plans/2026-12-12-steam-plus-website.md` (eight tasks:
scaffold, locales, README contract, changelog, shell, landing, docs and
updates, deployment and release).

**Acceptance criteria**

- [x] `cd site && npm test` passes (config, locale parity, README parser,
      changelog parser, Steam palette and the real build).
- [x] `cd site && npm run build` produces ten landings, ten docs pages, ten
      updates pages, the root redirect, 404, robots and a 30-entry sitemap.
- [x] Every locale renders its own landing, docs and updates pages with
      canonical, `hreflang` and social metadata.
- [x] The stylesheet uses the documented Steam dark palette and no external
      font or stylesheet.
- [x] GitHub Pages deploys `site/_site` from `main`, and CI builds and tests
      the site.
- [x] All ten READMEs carry the website badge and follow the heading
      contract.
- [x] Version `0.36.0` is bumped in `package.json` and `package-lock.json`,
      `CHANGELOG.md` has the entry, and the README badge and Status line
      match.
- [x] `npm run ci` passes.

### T-048 — Add the Appearance module

- **Status:** done
- **Priority:** P1
- **Size:** L
- **Area:** appearance
- **Depends on:** —
- **Touches:** `src/features/appearance/*`, `src/utils/color.js`,
  `src/core/constants.js`, `src/core/settings.js`, `src/core/bus.js`,
  `src/styles/tokens.css`, `src/styles/app.css`,
  `src/features/settings/controls.js`, `src/features/settings/index.js`,
  `src/features/settings/panel.js`, `src/features/settings/tabs/appearance.js`,
  `src/features/settings/previews/appearance.js`,
  `src/features/settings/previews/index.js`, `src/main.js`,
  `src/utils/dom.js`, `src/i18n/locales/*`, `tests/*`, `DESIGN.md`,
  `AGENTS.md`, `docs/ARCHITECTURE.md`, `CHANGELOG.md`, `README.md`,
  `TODO.md`

- **Start date:** 2026-12-11
- **Completed:** 2026-12-11
- **Version:** 0.35.0

**Goal.** Ship the Appearance settings page and engine designed in
`DESIGN.md`: theme, accent, background, font, glass, reduced motion, night
filter and an opt-in color-only repaint of Steam.

**Context.** Steam Plus currently has one fixed Steam-blue dark palette
(`src/styles/tokens.css`) and no way to change it. The Settings dock already
has a draft → live-preview → Save lifecycle, a preview board per page and a
real-page spotlight, so Appearance can preview instantly with no network or
reload. The design was rewritten in `DESIGN.md` (2026-12-11) and approved by
the user; the execution plan is
`docs/superpowers/plans/2026-12-11-appearance-module.md`.

**Current state.** `src/styles/tokens.css` holds 20 `--sp-*` tokens;
`src/styles/app.css` consumes them but still carries 83 unique raw colors
(401 token uses). `src/core/settings.js` normalizes `language`,
`translation`, `gamepage`, `prices`, `links`, `dlc`, `region` and `toasts`,
with no `appearance` section. `src/features/settings/panel.js` maps
`SECTION_EVENTS` for every section except appearance, and
`preview-model.js` has no Appearance path. `src/main.js` boots features in
`bootDocument()`; `isOwnUi()` has no night-overlay class. `DESIGN.md` already
documents the settings model, token roles, dark/light palettes, site-skin
allowlist, night layering and the verification matrix.

**Approach.** Add pure `src/utils/color.js` helpers; define the appearance
defaults and allowed values in `core/constants.js`; add
`normalizeAppearance` / `getAppearanceSettings` to `core/settings.js`.
`features/appearance/palette.js` derives every role from the theme, accent
and background (with contrast correction) and emits one
`#sp-appearance-style` token sheet; `engine.js` sets `data-sp-*` attributes
on `<html>` and writes the sheet, plus a separate allowlisted
`#sp-steam-skin-style` when `siteSkin` is on. `night-mode.js` owns two
click-through multiply layers and a schedule timer. The Settings page uses
new color/range/time controls and a preview board; the whole section previews
live through the existing draft. Rejected: per-component theme branching
(tokens already reach every component); iframe/overlay repaint of Steam
(breaks session, navigation and scripts); light site skin (Steam sprites and
artwork assume dark chrome).

**Scope / non-goals.** No new dependencies, permissions, `@match` or
`@connect`; no layout/image/profile-background painting; no automatic
download of web fonts; no redesign of existing blocks beyond tokenization;
no change to the other settings sections.

**Risks.** Steam DOM churn for the site-skin selectors (an allowlist and
colors-only keep it cosmetic); a region rewrite replaces `<head>` (the
engine re-applies on `region:injected` and guards against duplicate nodes);
custom light surfaces can produce unreadable text (contrast correction and
tests); a scheduled night window may cross midnight (pure tests); locale
parity across ten files (key-order test); GM storage without a manager
(try/catch in settings).

**Plan.** Executed as the 13 tasks in
`docs/superpowers/plans/2026-12-11-appearance-module.md` (2026-12-11): color
utils → constants/night helpers → palette → settings schema → site skin →
engine and night overlay → token/CSS refactor → controls → locales → preview
board → settings page and bus → boot wiring → docs, version 0.35.0,
changelog. Every task ended with its own tests and commit. A final
whole-branch review then fixed the accent-gradient and status-button ink,
the night overlay's blend/teardown, focus-ring and skin link contrast, the
skin's repainting of Steam Plus form controls and the missing Appearance
section in settings backups, each with a contract test. Follow-up skin fixes
repainted the header content well, the React store menu panel and the store
home cards, including the runtime-hashed pair from the personalized home; the
suite is at 90 tests.

**Verification.** `npm test` and `npm run ci`; the live matrix in
`DESIGN.md` §13: neutral dark look unchanged, custom accent/tinted/custom
surfaces, light UI theme, site skin on store and community (images and
profile backgrounds untouched), glass, reduced motion, night `off`/`system`/
wrapping `fixed`, live preview + Save/Cancel, region rewrite, keyboard-only
operation.

**Acceptance criteria**

- [x] The Appearance page exists after General with theme, colors,
      typography, effects and night sections; every control previews live
      and Cancel restores the saved palette.
- [x] `appearance.*` defaults match `DESIGN.md`; invalid values normalize
      without crashing and strengths clamp to 0–80.
- [x] Custom accents and custom backgrounds keep text, field text and button
      ink readable (contrast tests pass).
- [x] The site skin is opt-in, dark-only, colors-only, and never paints
      images, avatars or profile backgrounds.
- [x] Night mode works with a wrapping fixed window; the overlay is a single
      node and survives a region rewrite.
- [x] `app.css` has no raw color literals; the default dark look is
      unchanged.
- [x] All ten locales carry the appearance keys in identical order.
- [x] `npm run ci` passes; version 0.35.0, changelog, README and docs
      updated.

### T-042 — Rebuild the settings UI as a docked side panel with live preview

- **Status:** done
- **Priority:** P1
- **Size:** L
- **Area:** settings
- **Depends on:** —
- **Touches:** `src/core/constants.js`, `src/core/settings.js`,
  `src/features/settings/dock.js`, `src/features/settings/panel.js`,
  `src/features/settings/preview-model.js`, `src/features/settings/search.js`,
  `src/features/settings/previews/`, `src/features/settings/controls.js`,
  `src/features/settings/index.js`, `src/features/settings/tabs/*.js`,
  `src/features/prices/index.js`, `src/features/dlc/index.js`,
  `src/features/links/index.js`, `src/features/gamepage/index.js`,
  `src/translation/engine.js`, `src/translation/ui/controller.js`,
  `src/main.js`, `src/utils/dom.js`, `src/styles/tokens.css`,
  `src/styles/app.css`, `src/i18n/locales/*.js`, `DESIGN.md`, `AGENTS.md`,
  `CHANGELOG.md`, `README.md`, `package.json`, `package-lock.json`,
  `tests/`, `package.json` scripts

- **Start date:** 2026-12-11
- **Completed:** 2026-12-11
- **Version:** 0.31.0

**Goal.** Replace the centered settings modal with a non-modal docked panel
on the right (modelled on youtube-plus): a grouped icon rail, a search field,
a pinned live-preview board, and instant preview of every setting that can be
applied without a request or reload. Network- and reload-sensitive settings
keep applying on Save only, with an explicit “Applies on save” chip.

**Context.** The current settings UI is a centered modal that covers the page
and cannot show what a setting does. Users change a layout or display option,
close the panel, inspect the page, and reopen it to adjust again. The user
asked for a side panel like the one in `NemoKing1210/youtube-plus`, with
preview blocks, hints and search, so settings can be judged against the live
page while the panel stays open.

**Current state.** `src/features/settings/panel.js` builds the single
`.sp-panel-overlay` modal lazily: a home screen with ten page buttons, a
`‹ Back` crumb, a sticky footer (Reset / Cancel / Save) and a mutable draft.
`registerPage(page)`, `togglePanel(force)` and `refreshPanelDraft()` are the
public API. Pages in `src/features/settings/tabs/` render through
`renderInto(pane, draft)` and mutate the draft only; nothing is persisted
until Save. `src/core/settings.js` holds one module-level `settings` object;
`saveSettings(patch)` merges, normalizes and persists it, and deliberately
does not emit bus events. `src/utils/dom.js:56` (`isOwnUi`) and
`src/main.js:58` exclude `.sp-panel-overlay` from content scans. Prices, DLC,
links and game-page hiding already expose `apply*Settings()` bus listeners;
prices and DLC fetch data when they mount. There is no test runner, no dock,
no search and no preview layer.

**Approach.** Evolve the existing shell instead of rewriting the pages: keep
`registerPage`/`renderInto` and all ten pages, replace the overlay chrome with
a dock, and add four new subsystems.

1. **Dock.** A right-hand non-modal rail with a grouped icon rail
   (Settings / System), header with title, version chip, search and close, a
   pinned preview board under the title, scrolling page content, and the
   existing sticky footer. Pure geometry in `dock.js`: `DOCK_MIN = 360`,
   `DOCK_MAX = 800`, `DOCK_DEFAULT = 620`, `DOCK_COMPACT = 470` (rail-only
   when the page cannot fit the page minimum), `DOCK_GAP = 16`,
   `DOCK_PAGE_MIN = 760`, `DOCK_FULL = DOCK_MIN + DOCK_GAP + DOCK_PAGE_MIN =
   1136`. At or above `DOCK_FULL` the page is pushed left with padding and
   the rail docks; below it the dock goes full-screen so Steam never has to
   render into less than 760 px. Width is drag- and keyboard-resizable,
   clamped, and remembered in `sp_settings_dock_v1`; the active page is
   remembered in `sp_settings_tab_v1`; the preview board’s expanded state in
   `sp_settings_preview_v1`.
2. **Preview layer.** `src/core/settings.js` gains `savedSettings` and
   `previewSettings`. `getSettings()` returns the preview while active,
   `getSavedSettings()` always returns the saved layer, `saveSettings()`
   patches both and notifies `onSettingsSaved` listeners. `begin`/`end`
   preview, `setSettingsPreview(patch)`, `snapshotSettings()` and
   `isPreviewing()` complete the API. This lets external writers (store search
   overlay rows, backup import) persist while a draft is open without
   committing the draft, and lets Cancel discard the preview without losing
   the external write.
3. **Safe vs on-save split.** `preview-model.js` declares `PREVIEW_ON_SAVE`:
   `translation.provider`, `translation.targetLanguage`, `prices.enabled`,
   `prices.autoLoad`, `prices.regions`, `prices.convertTo`, `prices.fxTtl`,
   `dlc.enabled`, and the whole `region` block. Every other setting previews
   live. Safe previews call the existing apply functions: game-page CSS,
   links remount (no network), prices/DLC repaint-and-reposition only through
   `applyPricesPreview()` / `applyDlcPreview()` (no fetch), translation
   display via controller `onConfigChange`, with auto-trigger suppressed while
   `isPreviewing()`. On-save controls carry a visible chip and a hint.
4. **Preview boards and search.** `previews/index.js` registers one board per
   page: General (toast sample), Translation (sample text in the chosen
   display mode), Game page (miniature page with hideable blocks), Prices
   (sample comparison table), Links (sample chip row), Add-ons (sample rows),
   Region (offer/banner sample). A board renders from the draft and reacts to
   draft changes; it is pinned under the page title. Search indexes every
   control deterministically via `data-sp-find` ordinals assigned by the
   control factories and labels read from the rendered panes; results show
   page + label + group, and jumping switches page, scrolls to the control and
   flashes it. No per-tab declarative index.

**Scope / non-goals.** No settings schema or default changes. No new network
provider, endpoint, `@match`, `@connect` or permission. No live preview of
provider/target language, price fetching/regions/conversion, DLC enabling or
region mode — those keep the on-save flow. No redesign of tab content beyond
preview chips/hints and the grouping/search hooks. No persistence of the
draft itself.

**Risks.** Steam layout shift when the page is narrowed (hard `760 px` page
minimum, `min-width: 0` on known containers, `overflow-x: hidden` while
docked, full mode below 1136 px). External writes during preview (the
two-layer model above). Network during preview (prices/DLC/translation
guards; verify zero requests while toggling safe controls). Region
`document.write` destroys the dock (close the panel on `region:rewrote`).
Steam SPA re-renders (CSS on `<html>`/`<body>`, re-query anchors). Search
index cost on open (measure; build lazily if over ~50 ms). Locale parity
across ten files. GM storage values clamped and defaulted. Accessibility: a
non-modal `complementary` landmark with no focus trap, focus to the rail on
open and back on close, visible focus, reduced-motion support.

**Plan.**

1. **Backlog and tooling.** Record this entry. Add Node’s built-in test runner
   (`"test": "node --test tests"`), make `ci` run tests before build +
   artifact verification, and add `tests/locales.test.js` for key parity and
   key order. Verification: `npm test` runs; locale test passes on the current
   tree.
2. **Pure modules + tests.** `dock.js` (`clampDockWidth`, `dockOffset`,
   `isFullDock`, `isCompactDock`), `preview-model.js` (`PREVIEW_ON_SAVE`,
   `safeDraft`, section-change detection) and the search matcher/index
   builder, each test-first. Verification: unit tests cover the clamp edges,
   every on-save path, and label/token matching.
3. **Core preview layer.** Refactor `src/core/settings.js` into
   `normalizeSettings`, `mergeSettingsPatch`, saved/preview layers and the new
   API. Tests cover: preview does not touch saved; `saveSettings` patches both
   layers; `getSavedSettings()` during preview; external write survives
   Save/Cancel; reset clears both.
4. **Locales.** Add the minimum key set (`panel.search*`,
   `panel.livePreview`, `panel.appliesOnSave`, `panel.unsavedChanges`,
   `panel.noChanges`, `panel.preview*`, `panel.close`, `panel.resize`,
   `panel.groupSettings`, `panel.groupSystem`, `panel.searchJumpHint`,
   `panel.previewHint`), remove `panel.subtitle`/`panel.back`, and update
   `general.saveHint` in all ten files with identical key order.
5. **Dock shell.** Rewrite `panel.js`: root `#sp-panel-dock` with rail, header,
   search slot, pinned preview slot, page body, footer and resizer; page
   switching with keyboard support; draft lifecycle; Save/Cancel/Reset;
   language relabel; cache badge repaint; focus restore; open/close
   animation; `aria-expanded` on the trigger; close on `region:rewrote`.
   Replace the scan exclusion in `isOwnUi()` and `main.js` with
   `.sp-panel-dock`; keep the confirm dialog above the dock and the viewer
   above both.
6. **Search.** Index the rendered pages through `data-sp-find`/`data-sp-label`
   assigned by `controls.js`, rank results, render the result list, and
   implement jump + flash + focus.
7. **Preview infrastructure and boards.** Registry, pinned board shell,
   caption/hint, collapse toggle, and one board per page. Wire
   `preview-model.js` into the panel’s draft updates and the apply functions,
   including the no-network guards in prices, DLC and translation.
8. **Docs, version, verification.** Update `DESIGN.md` (dock/rail/search/
   boards/chips/resizer), `AGENTS.md` (settings module reference, scan
   exclusions, settings table if keys are added), `tokens.css`/`app.css`;
   bump to `0.31.0`, synchronize `package-lock.json`, `CHANGELOG.md`,
   `README.md` badge and Status; run `npm test` and `npm run ci`; run the live
   matrix at 1920/1440/1366/1280/1140 (docked) and 1024/900/800 (full).
   Verification: dock open/close and restore, resize persistence, rail
   keyboard, search jump, live preview per board, on-save chips, Cancel/Reset,
   external write, zero network during safe preview, region rewrite, reduced
   motion and keyboard-only.

**Acceptance criteria**

- [x] The settings UI opens as a right-hand non-modal dock from the account
      dropdown and from the header fallback; the page shifts without
      horizontal scrolling and returns exactly on close; `aria-expanded`
      tracks the state.
- [x] Dock width is drag- and keyboard-resizable, clamped to 360–800 px,
      remembered across reloads; the rail collapses to compact icons when the
      clamped rail is narrower than 470 px, and the dock goes full-screen
      below 1136 px.
- [x] The rail shows grouped pages (Settings / System) with icons and
      tooltips, supports click, arrow keys, Home/End, and remembers the last
      page.
- [x] Search finds a known control on every page, shows page + label, and
      jumps to it with scroll, focus and a flash; an empty query and no
      matches have distinct empty states.
- [x] Every safe setting previews on the live page from the draft, with zero
      network requests, including game-page hiding, link chips, price/DLC
      display and translation display; every on-save setting shows an
      “Applies on save” chip and does not touch the page until Save.
- [x] A pinned preview board renders on every page, reflects the draft, and
      collapses/expands with the remembered state.
- [x] Save persists and applies; Cancel restores every previewed change;
      Reset previews defaults and only refills after confirmation. An external
      save during preview survives both Save and Cancel, and backup export
      contains saved values.
- [x] Opening the panel and toggling every safe control on a cached page
      performs no new requests; provider/target, prices regions/conversion,
      DLC enabling and all region settings do not apply until Save.
- [ ] A region guest rewrite closes the dock, and the panel reopens cleanly on
      the new document. Not run: no region-blocked page was reachable in the
      live environment; the close handler is wired in
      `src/features/settings/index.js` and the dock reopened cleanly across
      every other live reload.
- [x] All ten locales contain the new keys in identical order; the locale test
      passes.
- [x] `npm test` and `npm run ci` pass; version `0.31.0` in `package.json` and
      `package-lock.json`, `CHANGELOG.md` entry, README badge and Status
      synchronized.
- [x] `DESIGN.md` and `AGENTS.md` describe the dock, rail, search, boards and
      scan exclusions.

### T-043 — Make the preview board collapsible from its caption

- **Status:** done
- **Priority:** P2
- **Size:** S
- **Area:** settings
- **Depends on:** T-042
- **Touches:** `src/features/settings/panel.js`,
  `src/features/settings/controls.js`, `src/styles/app.css`,
  `src/core/constants.js`, `src/i18n/locales/*.js`,
  `tests/locales.test.js`, `tests/styles.test.js`, `DESIGN.md`, `AGENTS.md`,
  `CHANGELOG.md`

- **Start date:** 2026-12-11
- **Completed:** 2026-12-11
- **Version:** 0.31.0

**Goal.** The pinned preview board folds down to its caption row and back
from a single explicit disclosure control, and the collapsed state is
remembered per user.

**Context.** The board sits above the scrolling page pane on every settings
page and takes up to 230px. The dock shipped with an eye button labelled
“Hide/Show preview”: behaviourally it already hid only the body, but it read
as an all-or-nothing hide, so the user asked to be able to collapse the
preview blocks.

**Current state.** `buildPreview()` in `src/features/settings/panel.js`
builds `.sp-panel__preview` with a head (title, hint, eye button) and a body
capped at 230px (`src/styles/app.css`). The button toggled
`is-preview-hidden` on the block, which hides only the body, and stored a
boolean in `sp_settings_preview_v1` (`SETTINGS_PREVIEW_KEY`). Nothing else
in the dock used the key.

**Approach.** Keep the single control and the storage contract; change what
it says. The eye becomes a chevron (`.sp-panel__preview-collapse`,
`data-sp="preview-collapse"`, icons `chevronUp` expanded / `chevronDown`
collapsed) with `aria-expanded` and `aria-controls` pointing at the body,
labels `panel.previewCollapse` / `panel.previewExpand`, and the block class
`is-collapsed`. The stored boolean keeps its meaning (body hidden), so no
migration. Rejected: a second chevron next to the eye (two buttons for one
action) and an eye that hides the whole block (no visible way back).

**Scope / non-goals.** No per-page or per-part collapsing inside a board; no
collapse animation; the board body height stays 230px.

**Risks.** The two locale keys were renamed, so every locale and the locale
test had to change together; a missed locale would surface only through the
`en` fallback. The class and storage key semantics must stay in sync with
`DESIGN.md`, which describes the preview chrome.

**Plan.** Done in one pass: rename the control and state in `panel.js`; add
the chevron icons; rename the CSS; rename the keys in all ten locales and in
the locale test; add the CSS assertion; rebuild; verify live; update
`DESIGN.md`, `AGENTS.md`, `CHANGELOG.md`.

**Acceptance criteria**

- [x] Clicking the caption chevron hides the board body and keeps the caption
      row (title, hint, chevron) visible; clicking again restores the body.
- [x] Collapsed, the block shrinks to the caption row with no leftover bottom
      margin or empty strip under it.
- [x] The button exposes `aria-expanded` and `aria-controls` pointing at the
      board body, and its label switches between Collapse and Expand preview.
- [x] The collapsed state survives closing and reopening the dock
      (`sp_settings_preview_v1`).
- [x] All ten locales carry `panel.previewCollapse` / `panel.previewExpand` in
      identical order; the retired `panel.previewShow` / `panel.previewHide`
      keys are gone and the locale test passes.
- [x] `npm test` and `npm run ci` pass; `CHANGELOG.md`, `DESIGN.md` and
      `AGENTS.md` describe the chevron and the stored state.

### T-044 — Highlight the real page block when a settings control is hovered

- **Status:** done
- **Priority:** P2
- **Size:** M
- **Area:** settings / gamepage
- **Depends on:** T-042
- **Start date:** 2026-12-11
- **Completed:** 2026-12-11
- **Version:** 0.32.0
- **Touches:** `src/features/gamepage/blocks.js`,
  `src/features/gamepage/index.js`, new `src/features/gamepage/spotlight.js`,
  `src/features/settings/panel.js`, `src/utils/dom.js`, `src/main.js`,
  `src/styles/app.css`, `src/i18n/locales/*.js`,
  `tests/gamepage-css.test.js`, `tests/styles.test.js`, `DESIGN.md`,
  `AGENTS.md`

**Goal.** Hovering a game-page setting in the dock (a hide-block switch, the
master switch, the Early Access tri-state) outlines the affected block on the
real Steam page. A block the draft hides is temporarily revealed while the
control is hovered, so the user can see exactly what the switch controls.

**Context.** The dock's preview board is a miniature, but the user asked for
the real page: the dock is non-modal and the page stays visible, so the most
direct explanation of a hide switch is the block itself lighting up. Hidden
blocks currently vanish, which makes the switch impossible to judge.

**Current state.** `src/features/settings/tabs/gamepage.js` tags every block
switch and the Early Access field with `data-sp-preview` keys equal to
`GAMEPAGE_BLOCKS` ids (`enabled` for the master switch). `panel.js`
(`onPreviewPoint` / `onPreviewLeave`) already routes those keys into the
miniature board's `highlight()`. Hiding is pure CSS:
`src/features/gamepage/index.js` keeps one `#sp-gamepage-style` element built
by `buildGamepageCss(hidden, compact)` in `blocks.js`. There is no mechanism
to reveal one hidden block temporarily, no live-page highlight, and
`isOwnUi()`/the scan filter do not know about a spotlight tag.

**Approach.** Add `src/features/gamepage/spotlight.js`: map a preview key to
the block's selectors (or the union of all blocks for `enabled`), skip that
block's hiding rules while it is hovered through
`setGamepageSpotlightSkip(ids)` in `gamepage/index.js`, and let
`buildGamepageCss` accept a skip set. Add our classes to the matched Steam
elements: `.sp-live-spotlight` (accent outline + soft glow) and
`.sp-live-spotlight--revealed` (warning outline) when the block is hidden or
compact. A fixed, non-interactive `.sp-live-spotlight__tag` names the block
and appends “Temporarily revealed” for a revealed one. The panel clears the
spotlight on leave, page switch, rebuild, resize to full-dock mode, and close;
the full-screen dock suppresses it because the page is not visible. Off-screen
targets are scrolled into view after a short hover-intent delay, respecting
`prefers-reduced-motion`. Rejected: cloning the block into the dock (stale
data, heavy) and driving the reveal from a second stylesheet with
`display: revert` (it overrides the natural display of flex/grid containers
and needs higher-specificity overrides).

**Scope / non-goals.** Game-page blocks only; the prices/links/add-ons/
translation/region pages keep their miniature-board highlight. No new
settings, storage keys, requests or permissions; no change to what is hidden
or persisted.

**Risks.** Steam DOM churn (elements are re-queried per hover, classes never
cached across scans); nested blocks (an ancestor hidden block is added to the
skip set by walking up from the target); opening a hidden block reflows the
page (the hover-intent scroll keeps it visible); the spotlight tag must stay
out of content scans (`isOwnUi` + observer filter); locale parity for the one
new string; full-dock mode must not scroll the page behind the panel.

**Plan.**

1. Add the skip parameter to `buildGamepageCss` and the
   `setGamepageSpotlightSkip()` setter in `gamepage/index.js`; add a pure
   test for hidden/compact/skip behaviour.
2. Write `gamepage/spotlight.js` (resolve targets, collect reveal ids, apply
   classes and tag, defer scroll, reposition on scroll/resize, clear).
3. Wire it into `panel.js` for pointerover/pointerout, focusin/focusout,
   page switch, rebuilt pages and close; suppress while the dock is full.
4. Add the CSS, the locale keys (`gamepage.spotlightRevealed`, updated
   `panel.previewHint`), and the scan exclusions.
5. Update `DESIGN.md`, `AGENTS.md`, `CHANGELOG.md`, version, README; run
   `npm run ci`.

**Acceptance criteria**

- [x] Hovering a visible block switch outlines the matching Steam block with
      an accent ring and names it in a small tag; moving away clears both.
- [x] Hovering a hidden block switch temporarily reveals the block, outlines
      it in the warning tone and marks the tag “Temporarily revealed”; moving
      away hides it again.
- [x] The master switch outlines every block it controls; the Early Access
      tri-state temporarily shows the full block when compact or hidden.
- [x] Off-screen targets are scrolled into view after a short intent delay,
      without motion under reduced-motion preferences.
- [x] The spotlight is cleared by page switch, dock close, rebuilt pages and
      the full-screen dock, and the page is never scrolled behind a full dock.
- [x] `npm test` and `npm run ci` pass; the locale key order test passes; the
      version, changelog, README and docs are updated.

### T-045 — Extend the live page spotlight to every block-changing setting

- **Status:** done
- **Priority:** P2
- **Size:** M
- **Area:** settings / prices / links / dlc / translation / region
- **Depends on:** T-044
- **Start date:** 2026-12-11
- **Completed:** 2026-12-11
- **Version:** 0.33.0
- **Touches:** `src/features/settings/spotlight.js` (moved from
  `src/features/gamepage/spotlight.js`), `src/features/settings/panel.js`,
  `src/features/settings/tabs/{prices,links,dlc,translation}.js`,
  `src/features/settings/previews/{translation.js,links.js}`,
  `src/features/links/ui.js`, `AGENTS.md`, `DESIGN.md`, `TODO.md`,
  `CHANGELOG.md`, `README.md`, `tests/spotlight.test.js`

**Goal.** Every settings control that adds, moves, collapses or changes an
injected block (prices, external links, add-ons, translation UI and the region
banner/offer) highlights the matching real element on hover, exactly like the
game-page hide switches shipped in T-044. Collapsed prices/add-on blocks are
temporarily expanded while hovered and collapse again on leave.

**Context.** T-044 proved the pattern for pure-CSS hiding: the dock is
non-modal, so the real page is the clearest preview of what a setting changes.
The same argument applies to the blocks the script injects itself. Today only
the game-page tab drives the spotlight; hovering a prices, links, add-on or
translation control only repaints the miniature board.

**Current state.** `src/features/gamepage/spotlight.js` owns the whole engine
(classes, tag, scroll intent, viewport listeners) and resolves keys with no
page context, so the shared key `enabled` cannot tell the game-page, links and
add-on tabs apart. `panel.js` (`syncLiveSpotlight`) passes only the key. The
relevant tabs already tag most controls with `data-sp-preview` keys:
prices `enabled`/`autoLoad`/`convertTo`/`fxTtl`/regions as `onsave`,
`position`, `sort`, `display`; links `enabled`, `open`, `list`, per-card
`link:<id>`; add-ons `enabled`, `sort`, `display`; translation `provider`,
`trigger`, `display`, `target`, `scopes`. Missing keys: links/add-on
`position`, translation `enabled`/`showCached`, per-scope switches. The links
chips (`src/features/links/ui.js`) carry no link id, so a card cannot select
its chip. `.sp-prices` and `.sp-dlc` expose `is-collapsed` plus
`setPricesCollapsed`/`setDlcCollapsed` for temporary expansion.

**Approach.** Move the engine to `src/features/settings/spotlight.js` (it is
driven by the settings UI) and make it page-aware:
`showLiveSpotlight(pageId, key)`. A pure `spotlightKeyRoute(pageId, key)`
maps a page + key to a target kind (`gamepage`, `prices`, `links`, `dlc`,
`translation`, `region`, or `null`). Each kind builds a plan
`{ elements, label, prepare, cleanup, revealed, scroll }`:
game-page keeps the skip-set reveal; prices/add-ons outline the block root and
call the collapse helper for the hover duration; links selects the chip by a
new `data-sp-link-id` attribute or the block root; translation uses
`getTarget(id).selector` for `scope:<id>` and the union of target selectors
(or existing `.sp-translation`/`.sp-translate-btn` for behaviour keys)
otherwise; region maps `banner` to `.sp-region-banner` and the other keys to
`.sp-region-offer`/`.sp-region-status`/`.sp-region-loader`. Reuse the existing
tag, classes and CSS; the tag state stays “Temporarily revealed” for both a
revealed hidden block and a temporarily expanded one.

**Scope and non-goals.** Hover behaviour only: no settings/schema change, no
new requests, no new observers. Viewer/cache controls, general/about pages and
controls that do not touch page blocks keep no spotlight. Region only outlines
UI that already exists on the current page; it never triggers a bypass.

**Risks and edge cases.** Shared keys require the active page id (never infer
from the key). Blocks can be absent (non–game pages, free games, no add-ons,
signed out) — then nothing is highlighted. The temporary collapse must be
restored only when the block was collapsed on entry. Translation scopes can
match many review/comment nodes; the union is capped by what the current page
actually renders. Steam re-renders and settings preview repaints must not
leave classes or a stale tag behind; every clear path still runs
`clearLiveSpotlight()`. Full-dock mode still suppresses the spotlight.

**Plan.**

1. Extract the engine into `features/settings/spotlight.js`, add
   `spotlightKeyRoute(pageId, key)` and per-kind plans; keep the game-page
   skip/reveal logic byte-for-byte in behaviour.
2. Update `panel.js` to pass `activePageId`.
3. Add the missing preview keys (links/add-on `position`, translation
   `enabled`, `showCached`, `scope:<id>`) and the `data-sp-link-id` attribute;
   teach the translation board to highlight scope rows.
4. Add `tests/spotlight.test.js` for the pure route mapping; update
   `AGENTS.md`, `DESIGN.md`, `CHANGELOG.md`, README and bump the version.
5. Run `npm run ci`, extend the headless smoke run to prices/links/add-ons/
   translation, and update this entry.

**Acceptance criteria**

- [x] Hovering a prices control outlines `.sp-prices`; a collapsed block is
      expanded while hovered and collapses again on leave.
- [x] Hovering a links control outlines `.sp-links`; hovering a link card
      outlines that link's chip.
- [x] Hovering an add-on control outlines `.sp-dlc`; a collapsed block is
      expanded while hovered and collapses again on leave.
- [x] Hovering a translation scope outlines the content that scope controls;
      behaviour/engine keys outline the existing translation UI (falling back
      to scope content), and the per-scope row highlights on the board.
- [x] Hovering the region banner switch outlines the banner; mode/country
      outline the existing offer/status UI when present.
- [x] Moving away, switching pages, closing the dock and the full-dock mode
      clear every class, tag and temporary expansion.
- [x] `npm test` and `npm run ci` pass; locale key order is unchanged; version,
      changelog, README and docs are updated.

### T-046 — Dim and blur the page around the spotlight target

- **Status:** done
- **Priority:** P2
- **Size:** S
- **Area:** settings / spotlight
- **Depends on:** T-045
- **Start date:** 2026-12-11
- **Completed:** 2026-12-11
- **Version:** 0.34.0
- **Touches:** `src/features/settings/spotlight.js`, `src/styles/app.css`,
  `src/utils/dom.js`, `src/main.js`, `DESIGN.md`, `AGENTS.md`,
  `CHANGELOG.md`, `README.md`, `TODO.md`

**Goal.** While a settings control is hovered, everything except the
highlighted real-page target is dimmed and blurred, so the target is the only
sharp element on the page.

**Current state.** `src/features/settings/spotlight.js` outlines the target
and positions the label tag, but the surrounding page keeps its normal
brightness and focus. The scrim must sit below the tag (`999999`) and the dock
(`1000000`) and must not intercept pointer events.

**Approach.** Add one fixed, non-interactive `.sp-live-spotlight__scrim` with a
translucent dark background and a modest `backdrop-filter: blur()`. Cut a
transparent hole for each highlighted element with a data-URI SVG mask
(white canvas, transparent rounded rects) rebuilt from the elements' viewport
rects whenever the tag repositions on scroll/resize. Pad each hole so the
outline and ring stay sharp; fade the scrim out when no target intersects the
viewport. Clear it with the rest of the spotlight. Exclude it from content
scans like the tag.

**Scope and non-goals.** No change to routing, targets or settings. The dock,
tag, confirm dialog, viewer and region loader keep their own stacking; the
scrim is not shown in full-dock mode because the spotlight is suppressed.

**Risks and edge cases.** A full-viewport backdrop filter costs GPU time on
heavy store pages — keep the radius small and the layer single. Mask holes must
be transparent (alpha), not black, or the overlay will not cut out. Multiple
targets (master switch, translation scopes) need several holes; the union is
expressed directly in the SVG mask. Off-screen targets leave the page dimmed
only until the hover-intent scroll brings them in, so the scrim hides while
nothing is visible.

**Verification.** Headless smoke: scrim exists, holes cover the target rect,
scrim clears on leave/page switch/close; screenshot eyeballed for a sharp
target on a dimmed/blurred page. `npm run ci`.

**Acceptance criteria**

- [x] Hovering a spotlighted control dims and blurs the rest of the page while
      the target stays sharp and interactive through the dock.
- [x] Multiple highlighted targets each get a mask hole; scrolling and resizing
      keep the holes aligned.
- [x] Leaving, switching pages, closing the dock and full-dock mode remove the
      scrim along with the outline and tag.
- [x] `npm test` and `npm run ci` pass; docs, changelog, README and version are
      updated.

### T-047 — Move the settings entry into the account menu bar

- **Status:** done
- **Priority:** P1
- **Size:** S
- **Area:** settings
- **Depends on:** —
- **Start date:** 2026-12-11
- **Completed:** 2026-12-11
- **Version:** 0.34.1
- **Touches:** `src/features/settings/index.js`,
  `src/features/settings/previews/general.js`, `src/styles/app.css`,
  `DESIGN.md`, `AGENTS.md`, `docs/ARCHITECTURE.md`, `CHANGELOG.md`,
  `README.md`, `TODO.md`

**Goal.** Show the settings entry as one compact `Steam Plus` button leading
Steam's `#global_action_menu` account navigation bar on store and community
pages, instead of a native item inside the account dropdown.

**Context.** The entry used to live in `#account_dropdown` when the account
menu existed, so it took a click on the account name to reach it and vanished
from sight otherwise. It now sits first in the always-visible header bar,
before Install Steam, notifications, the account name and the wallet.

**Current state.** `src/features/settings/index.js` used to inject a
`popup_menu_item` entry into `#account_dropdown .popup_body.popup_menu` when
present and a `.sp-header-btn` fallback into `#global_actions` otherwise;
`observeHeader()` moved the entry between those placements. `app.css` held
both looks (`#sp-settings-btn.sp-menu-item` and `.sp-header-btn`), and
`previews/general.js` drew the entry inside a mock account dropdown.
`#global_action_menu` is present on both store and community headers, signed
in and signed out (verified in the live markup).

**Approach.** Wait for `#global_actions`, resolve the host as
`#global_action_menu || #global_actions`, and insert the single
`.sp-header-btn` as the host's first element. `observeHeader()` keeps exactly
one button in the host — first — and re-inserts it after a header re-render.
The dropdown injection, its `hideAccountDropdown()` helper and the
`sp-menu-item` styles are removed; the trigger only stops propagation and
toggles the dock. The label is `Steam Plus`, with `menu.settings` as the
title/accessible name. Rejected: keeping both placements (two entry points,
more states to keep in sync, and the dropdown entry is exactly what was asked
to remove).

**Scope and non-goals.** No change to the dock, settings schema, storage keys
or the GM menu command. No new locale strings.

**Risks.** Steam replaces parts of the header on every navigation — the
observer re-inserts the button and the dock open state is re-applied through
`updateTriggerState()`. If a future header lacks `#global_action_menu`, the
button still lands in `#global_actions`. The text label stays hidden under
900px so the narrower header keeps fitting.

**Plan.** 1. Rewrite the entry logic in `features/settings/index.js` around
`getHeaderHost()` / `placeSettingsButton()`. 2. Drop the menu-item CSS and
retune `.sp-header-btn` spacing for the bar. 3. Rebuild the General preview
bar with a header-button chip. 4. Update `DESIGN.md`, `AGENTS.md` and
`docs/ARCHITECTURE.md`. 5. Bump to 0.34.1, changelog, README; run `npm run ci`.

**Verification.** Headless Chrome with a `GM_*` shim on emulated signed-in and
signed-out headers: the button is the first element of
`#global_action_menu`, never in `#account_dropdown`, stays a single node after
the header is replaced, and survives the observer re-insert. Live signed-out
store page: the button leads the menu row at 24px tall and the screenshot was
eyeballed. `npm run ci` passed.

**Acceptance criteria**

- [x] One settings button leads `#global_action_menu` on the store and
      community headers, signed in and signed out; the account dropdown no
      longer contains an entry.
- [x] A header re-render leaves exactly one button; the status dot still
      reflects customized settings and the panel still marks it `.is-open`.
- [x] The General preview board shows the header button instead of a dropdown
      entry.
- [x] Docs, changelog, README and version updated; `npm run ci` passes.

- **T-000** Task backlog introduced — `TODO.md` plus the workflow in
  `AGENTS.md` — v0.30.6, 2026-11-22.
- **T-043** Collapsible preview board — v0.31.0, 2026-12-11.
- **T-044** Real-page spotlight for game-page settings — v0.32.0, 2026-12-11.
- **T-045** Live spotlight for prices, links, add-ons and translation — v0.33.0, 2026-12-11.
- **T-046** Dim and blur the page around the spotlight target — v0.34.0, 2026-12-11.
- **T-047** Settings entry in the account menu bar — v0.34.1, 2026-12-11.
