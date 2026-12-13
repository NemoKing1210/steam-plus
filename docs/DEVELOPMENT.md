# Development

Build, test, and release workflow for Steam Plus. Architecture details:
[ARCHITECTURE.md](ARCHITECTURE.md). Contributor rules:
[../CONTRIBUTING.md](../CONTRIBUTING.md).

## Requirements

Node.js 22 (see `.nvmrc`).

```bash
npm install
npm run dev      # userscript dev server (dev: prefix)
npm run build    # readable + minified builds, refresh root artifacts
npm run verify:artifacts  # byte identity + build-shape checks
npm run ci       # test + build + verify (CI gate)
```

Edit files under `src/` and rebuild — the root `.user.js`, `.user.min.js` and
`.meta.js` files are generated, never hand-edited.

`npm run build` runs two Vite passes over the same source. The default pass
emits the readable `steam-plus.user.js` and `steam-plus.meta.js`; the
`--mode min` pass emits `steam-plus.user.min.js` with Terser and minified
CSS. Greasy Fork requires readable code, so publish `steam-plus.user.js`
there and never the minified file. Both userscripts share `@name` and
`@namespace`, so installing one replaces the other.

## Local testing

### Violentmonkey

1. Clone this repository.
2. Run `npm install && npm run build`, then install from the local
   `steam-plus.user.js` file.
3. Enable **Track local file** before closing the install dialog.
4. Edit `src/` in your IDE and rebuild — changes apply after a page reload.

### Tampermonkey

Tampermonkey does not track local files natively. Options:

- Reinstall the rebuilt file after each change, or
- Use a local HTTP server and temporarily point `@updateURL` / `@downloadURL`
  to `http://localhost:...` during development (do not commit local URLs).

Installing `steam-plus.user.min.js` replaces an installed
`steam-plus.user.js` because both share `@name` and `@namespace`; keep only
one installed.

## Configuration

Constants in `src/core/constants.js`: translation cache TTL, cache entry
limit, concurrent request cap, request text length cap, scan debounce.

## Screenshots

README screenshots live in `docs/screenshots/`. They are real captures of the
built `steam-plus.user.js` on a live Store page (translation target set to
French); refresh the matching image when a change alters its injected UI, and
keep the filenames referenced by `README.md`.

Reference screenshots and other repo files from the README with absolute URLs
(`raw.githubusercontent.com` for images, `github.com/.../blob/...` for pages):
the README is rendered outside GitHub as well (for example on Greasy Fork),
where relative paths break.

The README is localized into every interface language the script ships:
`README.md` (English) plus `README.<locale>.md` (`de`, `ru`, `es`, `fr`,
`pt-BR`, `zh-CN`, `ja`, `ko`, `pl`). Keep the same section structure and image
set in all ten, update them in the same change when a feature or screenshot
changes, and keep the language switcher at the top of each file listing every
locale in one fixed order (English, Deutsch, Русский, Español, Français,
Português (Brasil), 简体中文, 日本語, 한국어, Polski) with the current one in
bold. Localized files omit the version badge and the version literal in the
Status line so a release bump only touches `README.md`.

## Website

The marketing site lives in `site/` as a separate Eleventy package and is
deployed by `.github/workflows/pages.yml` to
<https://nemoking1210.github.io/steam-plus/>. It reads the repository's own
files, so the READMEs and `CHANGELOG.md` are its content sources.

```bash
cd site
npm install
npm run dev      # Serve from / with hot reload
npm test         # node --test "test/**/*.test.js"
npm run build    # Write site/_site
```

`site/lib/sections.js` defines the README heading contract: keep the
`<!-- sp:readme -->` … `<!-- /sp:readme -->` block around the badges and the
language switcher, keep the H2/H3 order, and update the map when a section is
added. `site/lib/docs.js` validates it, and the English headings must match
the map text exactly. The Updates page reads the latest ten releases from
`CHANGELOG.md`; the sitemap, canonicals and `hreflang` alternates all use the
`/steam-plus/` base path from `site/lib/config.js`.

Localized site copy lives in `site/src/locales/*.json`; add a key to all ten
in the same order or `site/lib/validate.js` fails the build.

The first deployment needs **Settings → Pages → Source: GitHub Actions** in
the repository settings.

## Releasing

1. Bump `version` in `package.json` (`npm install` refreshes the lockfile)
   and run `npm run build` to regenerate `steam-plus.user.js`,
   `steam-plus.user.min.js` and `steam-plus.meta.js`.
2. Add an entry to [`CHANGELOG.md`](../CHANGELOG.md).
3. Push to `main` (or create a GitHub Release).
4. Publish the readable `steam-plus.user.js` on Greasy Fork; never upload
   `steam-plus.user.min.js` there.