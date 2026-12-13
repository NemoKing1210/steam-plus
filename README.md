# Steam Plus

<!-- sp:readme -->
<p align="center">
  <img src="https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/site/src/assets/favicon.svg" width="72" height="72" alt="Steam Plus">
</p>

[![CI](https://github.com/NemoKing1210/steam-plus/actions/workflows/ci.yml/badge.svg)](https://github.com/NemoKing1210/steam-plus/actions/workflows/ci.yml)
[![Website](https://img.shields.io/badge/website-nemoking1210.github.io-102436?style=for-the-badge&labelColor=66c0f4)](https://nemoking1210.github.io/steam-plus/)
[![Install userscript](https://img.shields.io/badge/Install-userscript-102436?style=for-the-badge&labelColor=66c0f4)](https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/steam-plus.user.js)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](https://github.com/NemoKing1210/steam-plus/blob/main/LICENSE)
[![Version](https://img.shields.io/badge/version-0.36.1-green?style=for-the-badge)](https://github.com/NemoKing1210/steam-plus/blob/main/CHANGELOG.md)

**English** · [Deutsch](https://github.com/NemoKing1210/steam-plus/blob/main/README.de.md) · [Русский](https://github.com/NemoKing1210/steam-plus/blob/main/README.ru.md) · [Español](https://github.com/NemoKing1210/steam-plus/blob/main/README.es.md) · [Français](https://github.com/NemoKing1210/steam-plus/blob/main/README.fr.md) · [Português (Brasil)](https://github.com/NemoKing1210/steam-plus/blob/main/README.pt-BR.md) · [简体中文](https://github.com/NemoKing1210/steam-plus/blob/main/README.zh-CN.md) · [日本語](https://github.com/NemoKing1210/steam-plus/blob/main/README.ja.md) · [한국어](https://github.com/NemoKing1210/steam-plus/blob/main/README.ko.md) · [Polski](https://github.com/NemoKing1210/steam-plus/blob/main/README.pl.md)
<!-- /sp:readme -->

A userscript that improves the Steam Store and Steam Community with a full
settings panel and content translation — game descriptions, reviews, profile
comments, news, and guides — right on the page.

> **Status:** early (`0.36.1`). Docked settings panel with live preview boards,
> live-page block highlighting and search (General · Appearance · Translation ·
> Game page · Prices · Links · Add-ons · Region · Cache · Backup · About) +
> content translation through the free Google endpoint (no API key) + themes,
> accent colors, fonts, glass, reduced motion and a night filter. More Steam
> improvements planned.

> The script's `@updateURL` / `@downloadURL` point at GitHub `main` — the raw
> install URL below is always the newest build.

## Screenshots

The real userscript running on a live Steam page. Translation target is set to
French for the screenshots.

![Steam Plus settings panel with General, Translation, Game page, Prices, External links, Add-ons, Region, Cache, Backup and About pages](https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/docs/screenshots/settings-panel.png)

| | |
|---|---|
| ![Game description translated below the original](https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/docs/screenshots/translation.png)<br>**Translation** — descriptions, reviews, comments and news, below the original or replacing it | ![Regional price comparison table](https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/docs/screenshots/regional-prices.png)<br>**Regional prices** — 24 store regions, cheapest highlighted, live currency conversion |
| ![Add-on content list](https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/docs/screenshots/add-ons.png)<br>**Add-on content** — every DLC with price and release date; ownership appears when signed in | ![External links chips](https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/docs/screenshots/external-links.png)<br>**External links** — quick chips to SteamDB, ProtonDB, HowLongToBeat and your own links |
| ![Add-on image viewer](https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/docs/screenshots/viewer.png)<br>**Image viewer** — zoom, pan, rotate and browse add-on artwork | ![Quick search overlay](https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/docs/screenshots/search.png)<br>**Quick search** — search the store across regions from any store page |

Also on game pages: hide the blocks you never read, and reload region-locked
store pages through an anonymous guest fetch.

## Quick install

1. Install a userscript manager ([Tampermonkey](https://www.tampermonkey.net/),
   [Violentmonkey](https://violentmonkey.github.io/), or
   [ScriptCat](https://scriptcat.org/) recommended).
2. Install from GitHub (raw URL below).

**Install URL (GitHub — newest):**

```
https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/steam-plus.user.js
```

[![Install](https://img.shields.io/badge/Install-GitHub_raw-102436?style=for-the-badge&labelColor=66c0f4)](https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/steam-plus.user.js)

### Install from URL (dashboard)

| Manager | Path |
|---------|------|
| Tampermonkey | Dashboard → **Utilities** → **Install from URL** |
| Violentmonkey | Dashboard → **+** → **Install from URL** |
| Greasemonkey | Add-on menu → **New User Script** → paste the raw URL |
| ScriptCat | Install the [extension](https://scriptcat.org/), then **Install from URL** with the GitHub raw URL |

Paste the [GitHub install URL](#quick-install) above when installing from a
manager dashboard.

### Manual install

1. Open the built [`steam-plus.user.js`](https://github.com/NemoKing1210/steam-plus/blob/main/steam-plus.user.js) in this repository (or run `npm run build` after cloning).
2. Copy the entire file contents.
3. In your userscript manager, create a new script and paste the code.
4. Save and enable the script.

## Updates

The script includes `@updateURL` and `@downloadURL` metadata pointing to the
raw GitHub file. Supported managers check for updates automatically.

Release steps for maintainers: see [docs/DEVELOPMENT.md § Releasing](https://github.com/NemoKing1210/steam-plus/blob/main/docs/DEVELOPMENT.md#releasing).

## Features

### Settings

Header **Steam Plus** button or userscript-manager menu:

- Docked panel with pages — **General** · **Appearance** · **Translation** ·
  **Game page** · **Prices** · **Links** · **Add-ons** · **Region** ·
  **Cache** · **Backup** · **About**
- Live preview boards, real-page highlighting and search across every setting
- Ten interface languages; toasts; settings export/import and reset
- Every change persists across reloads

### Translation

Store and community content:

- **Game descriptions** — full description on the game page and snippets on
  listings
- **Game reviews** — store reviews and community hub review cards
- **Profile comments** — comment threads on profiles, hubs, and shared files
- **News & events** — event/news detail bodies and hub summaries
- **Guides** — one Translate button above the guide translates the whole content at once: title, top description, and every section (guide comments are covered by Profile comments)
- Free Google endpoint by default — no API key, extensible provider registry
- Translate **Automatically** as content appears, or via a per-block
  **Translate** button
- Show the translation **below** the original, or **replace** the text with a
  button toggling back to the original
- Target language: Auto (Steam / browser language) or one of 14 common
  languages
- Per-scope on/off switches; global master switch

### Game page

Store game pages:

- Hide the blocks you never read — screenshots & trailers, buy options &
  bundles, About This Game, DLC list, system requirements, user reviews,
  curators, events & announcements, details sidebar, franchise &
  recommendations
- Master switch plus per-block toggles; nothing is hidden by default
- Pure-CSS hiding that survives Steam re-renders and page navigation

### Regional prices

Store game pages:

- Compare the game price across 24 Steam store regions right on the game
  page — your own store price pinned first, cheapest region highlighted,
  savings shown against your price
- Fully configurable: master + auto-load switches, region picker,
  placement (above buy options / sidebar / below description), default row
  order with clickable table headers (click sorts, click again flips
  direction), and per-element display toggles (original price, discount
  badge, savings, cheapest highlight, own-price row)
- Steam's own formatted prices, Steam-green discount badges, 1-hour cache
  with manual refresh; free games hide the block automatically
- Live currency conversion (ExchangeRate-API + jsDelivr fallback, cache
  with configurable lifetime, status and manual clear in settings): every
  price converts into your store currency automatically or any chosen one,
  with the rates source stamped under the block

### External links

Store game pages:

- Quick chips to other stores and databases on the game page — SteamDB,
  ProtonDB and HowLongToBeat by default, placed above the buy options,
  in the sidebar, or below the description
- Fully user-defined: add your own links with browser-style URL templates
  (`{name}` for the game title, `{appid}` for the Steam id), custom favicons,
  per-link switches, reorder controls, and an open-in-new-tab toggle

### Add-on content

Store game pages:

- Lists **every DLC of the game** with its capsule image, its release date,
  its price and whether your account already owns it — an owned/total counter
  in the header, per-row links to each add-on's store page, and "not owned
  first" ordering so what you are missing stays on top
- Starts collapsed to save space; expand it with the header chevron
- Click an add-on image to open the **built-in image viewer**: fit to screen,
  zoom (wheel, `+`/`−`, double click), drag to pan, rotate, browse every
  add-on with `←`/`→` or the thumbnail strip, `Esc` to close; the viewer is
  configurable (thumbnail strip, wrap-around) and keyboard-accessible
- Reads the page's own DLC list first (names, prices, rendered images) and
  asks Steam only for what the page does not provide — release dates and the
  capsules Steam keeps collapsed fill in progressively and are cached for a
  day, ownership for 30 minutes; turning **Add-on images** and **Release
  dates** off makes a page whose rows Steam already rendered cost no requests
  at all; a cache reset lives in the Add-ons settings tab
- Configurable: master switch, placement (above buy options / sidebar / below
  description), row order, owned counter, owned-rows, price, image and
  release-date toggles

### Appearance

- Themes — auto, dark or light, applied to Steam Plus and, optionally, to
  Steam itself through the opt-in site skin
- Nine accent presets or any custom hex colour, tinted surfaces or a custom
  canvas
- Four built-in font stacks plus a custom family; optionally applied to Steam
- Glass surfaces, reduced motion and a night filter with independent dim and
  blue-light strengths, on a schedule or whenever the page is dark

### Region bypass

Blocked store pages:

- Reloads `/app/`, `/bundle/` and `/sub/` pages blocked with “unavailable in
  your region” through an anonymous guest fetch — no account cookies, Steam
  language and age-gate cookies sent automatically, optional store-country
  (`cc`) override
- Injects the guest page content into the live document — your logged-in header, styles and scripts stay untouched; guest inits (reviews, sysreq tabs, tags) replay and store islands hydrate in place, with a full-document rewrite as automatic fallback; translation,
  regional prices, external links, add-on content and game-page hiding apply
  to the injected content
  automatically; auto mode replaces the error content at once, manual mode
  shows an offer button first, failures show a status card with Retry
- An optional HTTP proxy gateway (host, port, Basic auth, three URL modes)
  for IP-based locks — all in the Region settings tab

Under the hood: a per-provider translation cache with TTL and LRU storage
trim plus a concurrency-limited request queue — fast on repeat visits, gentle
on the translation service.

> Translation requires an internet connection to the translation provider
> (`translate.googleapis.com` for the default provider). Translated content is
> cached locally in userscript storage.

## Supported pages

| Site | URL pattern |
|------|-------------|
| Steam Store | `https://store.steampowered.com/*` |
| Steam Community | `https://steamcommunity.com/*` |

## Development & contributing

- [docs/DEVELOPMENT.md](https://github.com/NemoKing1210/steam-plus/blob/main/docs/DEVELOPMENT.md) — build, local testing, releasing
- [docs/ARCHITECTURE.md](https://github.com/NemoKing1210/steam-plus/blob/main/docs/ARCHITECTURE.md) — module layout, data flow, extension contracts
- [CONTRIBUTING.md](https://github.com/NemoKing1210/steam-plus/blob/main/CONTRIBUTING.md) — PR guidelines and conventions
- [SECURITY.md](https://github.com/NemoKing1210/steam-plus/blob/main/SECURITY.md) — how to report a vulnerability
- [AGENTS.md](https://github.com/NemoKing1210/steam-plus/blob/main/AGENTS.md) — architecture notes for AI coding agents

```bash
npm install
npm run dev      # Vite serve — install the generated "dev:" userscript
npm run build    # Production → dist/ + copy to repo root
npm run ci       # Same checks as GitHub Actions
```

Requires Node.js 22 (see `.nvmrc`).

## Affiliation

This project is **not affiliated** with Valve or Steam. It is an independent
community userscript.

## License

[MIT](https://github.com/NemoKing1210/steam-plus/blob/main/LICENSE) — Copyright (c) 2026 NemoKing1210
