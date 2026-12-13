# DESIGN.md — Steam Plus visual system

This file is the single source of truth for how Steam Plus looks and
behaves. It covers the default Steam-native palette and the optional
**Appearance** layer that lets the user choose a theme, accent, surface,
font, effects and night filter, and — as an explicit opt-in — repaint
Steam itself with the same palette.

Follow it for every change that adds, moves or restyles injected
elements: the settings button, the settings dock, its controls, every
injected content block and the translation UI. When in doubt, reference
the Steam client and the sibling `steam-gamestatus` userscript — the
default design language below is derived from both.

## 1. Philosophy

- **Steam-native by default.** With Appearance at its defaults, injected
  UI must look like Steam built it: dark `#1b2838`-family surfaces,
  Motiva Sans, 2px corners on controls, hairline black borders with a
  faint white inner highlight, Steam blue (`#66c0f4`) as the only accent.
  Never ship a parallel palette as the default.
- **Appearance is an explicit user layer.** A user may choose another
  accent, surface, font or theme. The UI then follows the derived palette
  consistently; the design system does not fragment into one-off looks.
- **The page is borrowed, not owned.** Steam Plus may repaint Steam only
  through the opt-in site skin and only with color properties on a
  reviewed allowlist. It never changes Steam's layout, media, user
  content or custom profile backgrounds.
- **Ride Steam's own chrome where possible.** Place injected UI inside
  Steam's existing containers (`#global_action_menu`, `#global_actions`)
  instead of floating it with absolute positioning. Own-styled UI is only
  for shells Steam does not provide (dock, header settings button).
- **Every injected class is prefixed `sp-`.** Never add an unprefixed
  class to our own elements, and never style an unprefixed selector.
  Exception: reusing a native Steam class on an element we inject into
  Steam-owned DOM — that element must also carry our own `sp-` class.
- **Never outshine the page.** No decorative gradients, emoji,
  drop-shadow art or animations Steam wouldn't use. Motion is short and
  subtle, and every effect has an off switch.
- **Readable first.** Every derived palette must keep body text at 4.5:1
  and UI edges/icons at 3:1 against their surface. A chosen color is a
  starting point, not permission to ship unreadable text.

## 2. The Appearance layer

Appearance is one settings section (`appearance.*`) and one generated
stylesheet plus two attributes on `<html>`. It is applied at boot,
re-applied after a region rewrite, on store navigation and on every
`settings:appearance` event; disabling it removes the sheet, the
attributes, the site skin and the night overlay.

### 2.1 Settings model

| Key | Default | Meaning |
|---|---|---|
| `appearance.enabled` | `true` | Master switch; off restores the default Steam-native look |
| `appearance.theme` | `'auto'` | `'auto'` follows the page's own light/dark appearance; `'dark'` / `'light'` force the Steam Plus UI theme |
| `appearance.accent` | `'#66c0f4'` | Steam blue by default; any valid hex color |
| `appearance.background` | `'theme'` | `'theme'` keeps the theme's surfaces; `'tint'` mixes the accent into them; `'custom'` uses one chosen canvas color |
| `appearance.backgroundCustom` | `'#1b2838'` | Canvas color for `background: 'custom'` |
| `appearance.font` | `'default'` | `'default'` (Motiva Sans), `'system'`, `'serif'`, `'mono'`, `'custom'` |
| `appearance.fontCustom` | `''` | Validated font-family list for `'custom'` |
| `appearance.siteFont` | `false` | Apply the chosen font to Steam's own text too |
| `appearance.glass` | `false` | Translucent, blurred dock/toast/dialog/search surfaces |
| `appearance.reduceMotion` | `false` | Remove Steam Plus animations and smooth scrolling |
| `appearance.siteSkin` | `false` | Opt-in repaint of Steam's own chrome (see §6) |
| `appearance.dim` | `0` | Night dim strength, 0–80 % |
| `appearance.blueLight` | `0` | Warm blue-light filter strength, 0–80 % |
| `appearance.nightSchedule` | `'off'` | `'off'` applies whenever a strength is set; `'system'` follows the dark page; `'fixed'` uses the time window |
| `appearance.nightFrom` / `nightTo` | `'22:00'` / `'07:00'` | `HH:MM` window; end exclusive; may cross midnight |

Every value is normalized on load and save: unknown modes fall back to
the defaults, hex colors require 3 or 6 digits, font values are limited
to plain family names and rejected otherwise, strengths are clamped to
0–80, and invalid times disable the fixed window instead of throwing.
All Appearance settings preview live — no network and no reload — so the
section carries no “Applies on save” chip.

### 2.2 Theme resolution

- `theme: 'auto'` reads the page's theme before our own overrides are
  applied. The engine disables its generated sheet for the read, then
  measures the luminance of `<html>` (falling back to `<body>`) and
  treats a luminance below `0.4` as dark.
- `theme: 'dark'` / `'light'` force the Steam Plus UI palette regardless
  of the page.
- The resolved theme sets `data-sp-theme="dark|light"` on `<html>`.
- **The site skin always uses the dark surface model**, even when the
  Steam Plus UI is light. Steam's store artwork, sprite icons, badges
  and media assume dark chrome; a light page skin would make them
  vanish. A light Steam Plus UI over a dark Steam page is supported and
  expected.
- If the page theme cannot be measured (no computed styles, sandbox
  restrictions), fall back to dark.

### 2.3 Applying and clearing

- `applyAppearance(section)` is idempotent. It writes the declarations
  that differ from the base palette and returns whether anything is
  applied. Re-entry is guarded: applying may synchronously notify other
  listeners, and a nested apply must not rewrite the sheet on top of the
  settings that triggered it.
- The generated sheet is `<style id="sp-appearance-style">`; the site
  skin is `<style id="sp-steam-skin-style">`; the night overlay is one
  fixed node styled by `app.css` (no second stylesheet).
- Attributes on `<html>`: `data-sp-theme`, `data-sp-glass`,
  `data-sp-reduce-motion`, `data-sp-font`, `data-sp-skin`,
  `data-sp-scheme` (when a custom surface decides the native control
  color scheme), and `data-sp-night` while the overlay is active.
- `clearAppearance()` removes both sheets, every attribute, the night
  overlay and its timer/listeners. No trace of Appearance may remain:
  steam-native defaults are the fallback, not a second stylesheet.

## 3. Token system

All colors live as custom properties in `src/styles/tokens.css` and are
consumed through `var(--sp-*)` in `src/styles/app.css`. Component CSS
contains no raw color values. The Appearance engine overrides these
tokens on `:root` with `!important`; derived values are computed in
`src/features/appearance/palette.js` from the base palette.

### 3.1 Roles

| Group | Tokens | Use |
|---|---|---|
| Accent | `--sp-accent`, `--sp-accent-soft`, `--sp-accent-deep` | Active states, focus rings, accent text, button gradients |
| Accent washes | `--sp-accent-tint`, `--sp-accent-tint-strong`, `--sp-accent-border`, `--sp-accent-ring`, `--sp-accent-ink`, `--sp-on-accent` | Faint fills, selected rows, control borders, focus halo, readable accent text, text on a solid accent |
| Canvas | `--sp-bg-1`, `--sp-bg-2`, `--sp-bg-deep` | Panel gradient, sunken wells, page-level shells |
| Surfaces | `--sp-wash`, `--sp-wash-strong`, `--sp-well`, `--sp-highlight` | Section cards, sunken previews, inner top highlights |
| Text | `--sp-text`, `--sp-text-strong`, `--sp-text-muted`, `--sp-text-inverse` | Body, headings, hints, inverse text on light fills |
| Fields | `--sp-field`, `--sp-field-active`, `--sp-field-text` | Selects, inputs, focused fields |
| Status | `--sp-success`, `--sp-warning`, `--sp-danger`, `--sp-success-soft`, `--sp-warning-soft`, `--sp-danger-soft` | ON/pills, save chips, failures, notices |
| Discount | `--sp-discount-bg`, `--sp-discount-fg` | Store-green discount badge |
| Borders | `--sp-border`, `--sp-line` | Hard Steam outlines, soft dividers |
| Depth | `--sp-shadow-soft`, `--sp-shadow-strong`, `--sp-scrim`, `--sp-scrim-strong` | Panels, modals, overlay backdrops |
| Glass | `--sp-glass-bg`, `--sp-glass-blur` | Translucent surfaces when Glass is on |
| Type | `--sp-font`, `--sp-button-text-shadow` | The active font stack and the ink shadow used on accent gradients |

Rules:

- Borders are black (`#000`) in both themes, matching Steam's outline
  style. Soft separation inside surfaces uses `--sp-line`.
- Raised cards get a 1px black border plus
  `inset 0 1px 0 var(--sp-highlight)`.
- Text on accent-gradient buttons uses `--sp-on-accent` plus
  `--sp-button-text-shadow` (opaque when the ink is white, transparent
  when it is dark).
- Status-gradient buttons (green, danger) use `--sp-on-success` and
  `--sp-on-danger`, each derived from its own gradient midpoint with no
  text shadow; status colors never follow the accent.
- Status colors are semantic and do not follow the accent. Steam's
  store-green discount badge stays green in every theme.
- No raw hex, `rgb()` or `rgba()` in `app.css`; new colors go to
  `tokens.css` and, if they are user-controllable, into the palette
  derivation.

### 3.2 Default dark palette

| Token | Value |
|---|---|
| `--sp-accent` / `--sp-accent-soft` / `--sp-accent-deep` | `#66c0f4` / `#67c1f5` / `#417a9b` |
| `--sp-accent-tint` / `-tint-strong` / `-border` / `-ring` / `-ink` | `rgba(102,192,244,.12)` / `.2` / `.4` / `.28` / `#66c0f4` |
| `--sp-on-accent` | `#ffffff` |
| `--sp-bg-1` / `--sp-bg-2` / `--sp-bg-deep` | `#1b2838` / `#16202d` / `#0e141b` |
| `--sp-wash` / `--sp-wash-strong` / `--sp-well` | `rgba(0,0,0,.22)` / `.35` / `.25` |
| `--sp-highlight` | `rgba(255,255,255,.04)` |
| `--sp-text` / `--sp-text-strong` / `--sp-text-muted` | `#c7d5e0` / `#ffffff` / `#8f98a0` |
| `--sp-field` / `--sp-field-active` / `--sp-field-text` | `#316282` / `#3d7a9c` / `#ffffff` |
| `--sp-success` / `--sp-warning` / `--sp-danger` | `#a4d007` / `#e5b04a` / `#d94126` |
| `--sp-on-success` / `--sp-on-danger` | `#0f1419` / `#ffffff` |
| `--sp-line` / `--sp-border` | `rgba(255,255,255,.1)` / `#000000` |
| `--sp-shadow-soft` / `--sp-shadow-strong` / `--sp-scrim` / `--sp-scrim-strong` | `rgba(0,0,0,.45)` / `rgba(0,0,0,.65)` / `rgba(0,0,0,.72)` / `rgba(0,0,0,.9)` |
| `--sp-glass-bg` / `--sp-glass-blur` | `rgba(27,40,56,.72)` / `14px` |
| `--sp-discount-bg` / `--sp-discount-fg` | `#4c6b22` / `#beee11` |
| `--sp-font` / `--sp-button-text-shadow` | `"Motiva Sans", Arial, Helvetica, sans-serif` / `0 1px 1px rgba(0,0,0,.3)` |

### 3.3 Default light UI palette

| Token | Value |
|---|---|
| `--sp-bg-1` / `--sp-bg-2` / `--sp-bg-deep` | `#f7f9fb` / `#e9eef4` / `#dde5ee` |
| `--sp-wash` / `--sp-wash-strong` / `--sp-well` | `rgba(0,0,0,.05)` / `.09` / `.06` |
| `--sp-highlight` | `rgba(255,255,255,.65)` |
| `--sp-text` / `--sp-text-strong` / `--sp-text-muted` | `#24313f` / `#0f1419` / `#5b6a7a` |
| `--sp-text-inverse` | `#ffffff` |
| `--sp-field` / `--sp-field-active` / `--sp-field-text` | `#d8e6f2` / `#c9dff2` / `#10202e` |
| `--sp-success` / `--sp-warning` / `--sp-danger` | `#3f6b00` / `#8a5a00` / `#a5261a` |
| `--sp-accent-ink` / `--sp-on-accent` | `#3d7392` / `#0f1419` |
| `--sp-on-success` / `--sp-on-danger` | `#ffffff` / `#ffffff` |
| `--sp-line` / `--sp-border` | `rgba(0,0,0,.12)` / `#000000` |
| `--sp-shadow-soft` / `--sp-shadow-strong` / `--sp-scrim` / `--sp-scrim-strong` | `rgba(0,0,0,.25)` / `rgba(0,0,0,.4)` / `rgba(0,0,0,.55)` / `rgba(0,0,0,.8)` |
| `--sp-glass-bg` / `--sp-button-text-shadow` | `rgba(247,249,251,.78)` / `none` |

Status soft variants (`--sp-*-soft`) are 12–16 % washes of the matching
status color in both themes. The discount badge keeps the dark green
fill and light green ink.

### 3.4 Accent presets

Nine presets, shown as swatches above the color picker: Steam blue
(`#66c0f4`, default), green (`#a4d007`), teal (`#00b8d4`), orange
(`#e5a00d`), red (`#d94126`), pink (`#e06c9f`), violet (`#8b5cf6`),
slate (`#7a8b99`), and sand (`#c9a227`). A custom hex value is always
accepted; the preset row is a shortcut, not a whitelist.

### 3.5 Palette derivation

`palette.js` is pure and unit-tested; `engine.js` only reads the base
palette, calls it and writes CSS.

- `basePalette(theme)` returns the palette above, optionally overlaid
  with live `--sp-*` values read from the document.
- `derivePalette({ theme, base, accent, accentChanged, background,
  backgroundCustom })` returns every role.
- When the accent equals the theme's own accent, accent overrides are
  omitted so the untouched default look is byte-identical to the base.
- `background: 'tint'` mixes 12 % of the accent into `bg-1`, `bg-2` and
  `bg-deep` so the tint is clearly visible, and keeps text/borders from
  the base.
- `background: 'custom'` treats the chosen color as the canvas and
  derives surfaces by mixing it toward the readable foreground (5–12 %),
  borders and hover washes as translucent foreground, and text through
  `bestTextColor`. Tinted and custom surfaces always re-check contrast.
- `accentChanged`, the light UI or a custom surface recomputes
  `--sp-accent-tint*`, `-border`, `-ring`, `-ink` and `--sp-on-accent`.
  `--sp-accent-ink` is the chosen accent corrected against the tint it
  sits on (≥ 4.5:1 for text); fills keep the chosen accent.
- `onAccent`, `onPrimary` and button ink use `bestTextColor` over the
  actual gradient midpoint so a yellow or light accent — and every light
  surface, where white ink would fail — gets dark text.
  `--sp-on-success` and `--sp-on-danger` follow the same rule for the
  status gradients.
- Helpers live in `src/utils/color.js`: `normalizeHex`, `isLight`,
  `mixHex`, `rgba`, `luminance`, `contrastRatio`, `ensureContrast`,
  `bestTextColor`. No feature re-implements them.

## 4. Typography

The default stack is always Motiva Sans first:

```css
--sp-font: "Motiva Sans", Arial, Helvetica, sans-serif;
```

| Mode | Stack |
|---|---|
| `default` | `"Motiva Sans", Arial, Helvetica, sans-serif` |
| `system` | `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif` |
| `serif` | `Georgia, "Times New Roman", Times, serif` |
| `mono` | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` |
| `custom` | A validated font-family list, max 120 characters |

A custom value may contain only letters, digits, spaces, commas, quotes,
hyphens and underscores; at-rules, semicolons and braces are rejected.
No font is downloaded. `--sp-font` applies to every Steam Plus root;
`siteFont` additionally applies it to Steam's text (see §6.4).

| Element | Spec |
|---|---|
| Panel title | 14px / 700 / `--sp-text-strong` |
| Rail titles | 13px / 700 |
| Section captions, crumb | 11px / 700 / uppercase, `letter-spacing: .04em` |
| Switch labels | 13px / `--sp-text` |
| Field labels | 10px / 700 / uppercase, `letter-spacing: .04em` / `--sp-text-muted` |
| Descriptions, hints | 11–12px / `--sp-text-muted` |
| Buttons | 12px / 700 |
| Small counters/pills | 9–11px / 700 |

## 5. Effects

### 5.1 Glass

When `appearance.glass` is on, `html[data-sp-glass]` gives the dock
panel, toasts, confirm dialog, search modal and pinned preview board a
translucent `--sp-glass-bg` and `backdrop-filter: blur(var(--sp-glass-blur))
saturate(1.1)`. Glass is limited to overlay surfaces: content blocks
inside the page stay opaque so text over Steam's artwork remains
readable. Text contrast must hold at the chosen background; the derived
`--sp-glass-bg` is opaque enough to guarantee it. Under
`prefers-reduced-transparency` (where supported) the blur is dropped and
the surface becomes the solid theme surface.

### 5.2 Reduced motion

`appearance.reduceMotion` sets `data-sp-reduce-motion` on `<html>`. The
generated sheet then removes Steam Plus transitions, animations and
smooth scrolling, in addition to the existing
`prefers-reduced-motion: reduce` media query. Steam's own motion is
never touched.

### 5.3 Night mode

Night mode is a display filter over the whole page, implemented as two
fixed, click-through layers inside one `.sp-night-overlay` node:

- The dim layer is black at `dim / 100` opacity.
- The blue-light layer is `#ff9d3d` at `blueLight / 200` opacity.
- The wrapper itself carries `mix-blend-mode: multiply`, so the composited
  pair multiplies into the page and behaves like a display filter while
  the DOM stays untouched. The blend mode must not sit on the layers: they
  would multiply with each other inside the wrapper's stacking context and
  the warm layer would become a plain tint. Do not use
  `filter: brightness()` on `<html>`: it makes the root a containing
  block for fixed descendants and detaches Steam's header and players.
- The overlay is `position: fixed; inset: 0; pointer-events: none;
  z-index: 2147483647`, above Steam and above Steam Plus (the dock
  remains interactive through it by design).
- Schedule: `off` applies the layers whenever a strength is set;
  `system` applies them only while the resolved page theme is dark;
  `fixed` applies them inside `nightFrom`–`nightTo`, with a window that
  may wrap midnight (end exclusive, equal bounds = empty window,
  invalid times = off).
- A fixed window is re-evaluated every minute and on
  `visibilitychange`; no polling happens in the background.
- In fullscreen the overlay is moved into the fullscreen element (unless
  that element is a `<video>`, which cannot host children) so it stays
  visible.
- The overlay is decorative: `aria-hidden`, excluded from content scans,
  and removed with all listeners and timers when Appearance is disabled
  or both strengths are zero.

## 6. Site skin (Steam)

The site skin is the only place where Steam Plus paints Steam's own
elements. It is off by default, opt-in, and strictly additive: colors
only, no layout, no media, no content.

### 6.1 Scope

When `appearance.siteSkin` is on, `html[data-sp-skin]`:
`src/features/appearance/site-skin.js` writes one stylesheet of reviewed
rules that map Steam surfaces to the **dark** Appearance palette (the
UI theme may still be light). The skin follows the Background setting
through `skinProfile()`: an accent tint tints the Steam canvas too, and a
dark custom canvas is carried over; a light canvas never is, because the
skin must not lighten Steam.

- **Store pages:** page canvas, store header, content wells, purchase
  panels, game description and autocollapse wells, tables, tabs,
  dropdown and hover menus, form controls, buttons, links, headings and
  scrollbars; store home cards — the main-capsule info panel, discount
  rows, deep-dive key tags, recently updated descriptions and the
  curator/creator capsules — are repainted over their blue gradient.
- **Global chrome:** the shared header bar (including its inner content
  well) and the React store menu panel, plus the account navigation on
  both store and community pages.
- **Community pages:** chrome, page canvas and generic content wells
  only. Profile backgrounds, showcase art and user-themed surfaces are
  left untouched.

### 6.2 Allowed properties

Only `background-color`, `border-color`, `color`, `box-shadow`,
`outline-color`, `text-shadow`, `scrollbar-color`, `fill` and `stroke`.
Never `background` (the shorthand would erase Steam's background
images), `background-image`, `filter`, `opacity`, `display`, `position`,
`width`, `height`, `margin`, `padding`, `transform` or `content`.
Surfaces that Steam paints with a gradient image (the store menu panel)
are covered with a full-spread inset `box-shadow` of the skin color
instead of removing the image.

### 6.3 Allowed selectors

The selector list is a fixed allowlist, scoped under
`html[data-sp-skin]` and using `:where()` for target lists. It must
never include:

- `*`, or selectors without the root attribute; bare element selectors are
  allowed only for form controls (`input`, `textarea`, `select`) and for
  text-level elements (`a`, `h1`–`h4`) inside an allowlisted container,
  because Steam styles those at element level;
- `img`, `video`, `canvas`, `picture`, `svg` images, `.workshopItemPreviewImage`,
  item icons, avatars, emoticons, badges or any media container;
- `.profile_customization`, profile background layers, showcase art or
  `.profile_background_image_content`;
- Steam's own warning, error, age-gate or checkout confirmation colors;
- the Steam Plus UI itself: because the form-control rules match bare
  elements, they exclude the `.sp-` roots (dock, search overlay and box,
  confirm dialog, viewer, toasts) so the skin can never repaint our own
  fields.

Missing or renamed Steam selectors degrade to Steam's own styling; the
skin is never allowed to hide or move content. The allowlist is
unit-tested against this document (forbidden properties and selector
families).

### 6.4 Site font

`siteFont` applies `--sp-font` to Steam's text through a bounded text
selector list (`body`, paragraphs, spans, list items, table cells,
labels, links, headings and form controls), excluding `code`, `pre`,
`kbd`, `samp`, icon fonts and elements whose class contains `icon` or
`ico`. It is best-effort and opt-in: Steam sets fonts on many elements,
and the goal is readable text in the chosen family without breaking
icon glyphs or code blocks.

### 6.5 Enabling, disabling and failure

Enabling is instant and requires no reload. Disabling removes the sheet
and the attribute in one path; Steam returns to its own styling exactly.
Because the skin changes only colors, a failed selector costs a missed
recolor, never a broken page. If a Steam page is later found to depend
on a selector, add it to the allowlist with a live-page check — never
broaden to `*`, or to bare elements beyond form controls and text-level
elements.

## 7. Surfaces and chrome

- **Docked panel** (`.sp-panel-dock`, the settings default): a fixed
  full-viewport, pointer-transparent wrapper whose panel
  (`.sp-panel-dock__panel`) is pinned to the right edge, full height,
  with a left `--sp-border` border and
  `box-shadow: -12px 0 40px var(--sp-shadow-soft)`. It is non-modal: the
  page stays interactive behind it, so it uses `role="complementary"`,
  not a dialog. Opening slides it in from the right
  (`translateX(calc(100% + 24px))` → `0`, `280ms
  cubic-bezier(.2,.8,.2,1)`) and pads `<body>` on the right by the dock
  width plus a 16px gap (`--sp-settings-dock`), so the page is pushed
  aside rather than covered. Closing removes the pad and the panel.
- **Dock geometry**: panel width defaults to `620px`, clamped to
  `[360px, 800px]` and to `viewport − 16px gap − 760px page minimum`
  (`src/features/settings/dock.js`). Below 1136px viewport the dock flips
  to **full** mode (`.is-full`): the panel takes the whole viewport, the
  page is not shifted, and the resizer is hidden. Below 470px panel
  width, or in full mode, it is **compact** (`.is-compact`): the rail
  shrinks to 60px, labels are hidden and each rail item keeps its
  `title` tooltip. Full wins over compact when both apply. The
  drag-resized width is stored as the wanted width; each viewport
  re-clamps it.
- **Dock rail** (`.sp-panel-dock__rail`): a 172px vertical column on the
  panel's left, separated by a black border over `--sp-wash`. Group
  captions are 9px uppercase muted labels; items are inherited settings
  buttons with an accent icon, a 13px label and an active
  `--sp-accent-tint` background. Keyboard: one roving tab stop,
  `ArrowUp`/`ArrowDown` move, `Home`/`End` jump.
- **Dock header**: product name + version chip + a search combobox
  (`.sp-panel-dock__search`, 30px, `--sp-well` field) filling the
  remaining width; results drop under it as a listbox of rows
  (`.sp-panel-dock__result`) showing the control label, a
  `Page › Section` crumb and its hint. A jump closes the listbox,
  switches page, scrolls the control into view and flashes it with
  `.is-found`.
- **Pinned preview** (`.sp-panel__preview`): under the dock header,
  above the scrolling pane and outside it, so the board never scrolls
  away. A caption row (`.sp-panel__preview-title` + muted hint +
  `.sp-panel__preview-collapse` chevron) sits above a bordered,
  `--sp-well` body limited to 230px. The chevron collapses the body to
  the caption row (`is-collapsed`, `aria-expanded`/`aria-controls` on
  the button), drops the caption's bottom margin and tightens the block
  padding so no empty strip is left, and stores that state per user; the
  caption always stays, so the board can be expanded again. Pages
  without a board hide the whole block.
- **Save chips** (`.sp-panel-dock__chip--live` / `--save` and
  `.sp-save-chip`): pages that preview safely carry a `Live preview`
  chip in the dock head; pages or controls that need Save carry
  `Applies on save` in `--sp-warning`, with the concrete reason as the
  `title` tooltip (network fetch, reload, region). Hovering a
  highlighted control marks the matching preview part with
  `.is-highlighted` (accent border + 1px ring).
- **Resizer** (`.sp-panel-dock__resizer`): a 6px handle straddling the
  panel's left edge, `role="separator"`, `aria-orientation="vertical"`,
  `aria-valuenow` = width. Drag or `←`/`→` (16px, 48px with Shift)
  resizes; `Home`/`End` jump to 360/800. A 2px `--sp-line` hairline
  appears on hover/focus/drag.
- **Modal overlay layer**: `position: fixed; inset: 0`, center the card,
  `background: var(--sp-scrim)`, generous padding, z-index above every
  Steam and injected layer that must not receive clicks (`1000001`+).
  Visibility is the `hidden` attribute (`.sp-panel [hidden]` forces
  `display: none`); the page behind is scroll-locked by pinning `<body>`
  with scrollbar compensation (`sp-modal-open`) while wheel/touch events
  outside the card are swallowed. Used by modal shells (viewer, confirm),
  not by the dock, which pads the page instead of locking it.
- **Panel** (`.sp-panel`): vertical flex column,
  `width: min(560px, 100%)`, `max-height: min(90vh, 760px)`,
  `overflow: hidden`, background
  `linear-gradient(180deg, var(--sp-bg-1), var(--sp-bg-2))`, 1px
  `--sp-border`, radius 3px,
  `box-shadow: 0 16px 48px var(--sp-shadow-strong),
  inset 0 1px 0 var(--sp-highlight)`.
- **Panel header**: flex, `justify-content: space-between`, bottom black
  border, background
  `radial-gradient(120% 80% at 0% 0%, var(--sp-accent-tint), transparent
  55%), linear-gradient(90deg, var(--sp-bg-1), var(--sp-bg-2))`. Sticky
  inside the panel. Contains the title + version chip + muted subtitle
  on the left, × close button on the right.
- **Page crumb** (`.sp-panel__crumb`): every settings page opens with a
  top row — an accent `‹ Back` button (`.sp-panel__back`) on the left
  and the muted uppercase page title on the right, separated from the
  content by a `--sp-line` hairline. The incoming view slides in from
  the travel direction (14px, `≈ .22s`) while its children fade in with
  a short stagger (up to `≈ .16s` delay) unless reduced motion is
  requested. `Escape` on a page returns home; `Escape` on home closes
  the panel.
- **Panel footer**: sticky bottom bar with a top black border over a
  translucent `--sp-wash-strong`. Actions right-aligned: destructive
  Reset pinned left via `margin-right: auto`, then Cancel (ghost) and
  Save (accent). Footer buttons persist a draft, never live state.
- **Sections/cards** inside the scrollable pane: 1px `--sp-border`,
  `background: var(--sp-wash)`,
  `inset 0 1px 0 var(--sp-highlight)`, radius 3px, padding `12px 14px`.
  Section captions are uppercase accent text; rows stack beneath with
  ~8–12px gaps; separate sibling rows inside one card are divided by
  `--sp-line` hairlines only when the grouping is long (5+ items).
- **Scrollbars** in the pane: thin,
  `scrollbar-color: var(--sp-accent-deep) transparent`.

## 8. Components

Keep every control Steam-shaped: 2px radius, black hairline border,
inner highlight where raised. All colors below resolve through tokens;
Appearance overrides the tokens, not the component rules.

### Buttons (`.sp-button`)

- Default: vertical gradient `--sp-accent-soft → --sp-accent-deep`,
  `--sp-on-accent` bold text + `--sp-button-text-shadow`,
  `box-shadow: 0 0 0 1px var(--sp-shadow-soft)`, min-height 28px,
  radius 2px. Hover: `filter: brightness(1.08)`.
- `--secondary` / `--ghost`: neutral ghost gradient derived from
  `--sp-wash-strong` and `--sp-bg-2`.
- `--green`: positive gradient (`--sp-success →` a darker mix), e.g. for
  confirm-style actions.
- `--danger`: red gradient derived from `--sp-danger`.
- Never use flat-filled or outline-only buttons as primary actions.
- Panel footer semantics: Reset is `--danger`, Cancel is `--ghost`,
  Save is default accent. Footer buttons work on a draft: controls
  mutate an in-memory copy opened with the panel; Save persists it in
  one `saveSettings()` call and notifies features via the bus;
  Cancel/overlay click/`Escape` discards it; Reset refills the draft
  with defaults (still requiring Save).

### Fields (`.sp-field`)

Vertical stack: 10px uppercase muted label (`.sp-field__label`) above the
control, optional hint (`.sp-hint`) underneath. Fields compose sections;
do not place two controls side by side in one field.

### Switch (`.sp-switch`)

Steam toggle: 34×18px rounded track on a black-bordered `--sp-well`;
off knob gray `--sp-text-muted`, on track
`linear-gradient(to bottom, var(--sp-accent), var(--sp-accent-deep))`
with a white knob translated 16px. Real `<input type="checkbox">`
visually hidden inside the label, followed by the visible text
(`.sp-switch__label`). Hover brightens the track; the on state adds a
soft `--sp-accent-ring` glow. A master switch sits in a
`.sp-toggle-row` with an ON/OFF `.sp-pill` on the right: `--sp-well`
with muted text when off, a `--sp-success-soft` fill with
`--sp-discount-fg` text and a `--sp-success` border when `.is-on`.

### Select (`.sp-select`)

Steam form control: fill `--sp-field`, 1px black border,
`inset 0 0 0 1px var(--sp-highlight)`, height 30px, radius 2px, font
inherited, text `--sp-field-text`; focus swaps fill to
`--sp-field-active` and adds a 1px `--sp-accent` ring. Don't restyle
the native dropdown arrow.

### Segmented options (`.sp-segmented`)

Full-width two-option well (`--sp-bg-deep` + inner highlight, 30px rows)
with icon + label per option and a sliding thumb
(`.sp-segmented__thumb`): soft accent fill (`--sp-accent-tint`),
`--sp-accent` inset ring and a faint glow that glides between options
via `transform`/`width` transitions (repositioned on select, open and
window resize). The active option gets `--sp-text-strong` text with a
soft accent glow — never a solid blue block; press feedback is a
subtle `scale(0.97)`.

### Switch grid (`.sp-switch-grid`)

Two-column grid of Steam switches with 12px `--sp-text` labels for
on/off lists (e.g. translation scopes). Checkboxes are not used anywhere
in the panel — every boolean is a switch.

### Color field (`.sp-color-field`)

Used by Appearance. A wrapping row of preset swatches
(`.sp-color-swatch`, 24px, 2px radius, black border; selected gets a
2px `--sp-accent` ring plus a check mark), a native color input
(`.sp-color-native`, 30×30), and a hex text input (`.sp-input`,
`#rrggbb`). Invalid hex values revert to the last valid color on
`change`; every valid change updates the draft live. The row is
keyboard-operable and each swatch carries its preset name as
`aria-label` and `title`.

### Range field (`.sp-range`)

A styled `input[type="range"]` (30px row) with the accent as the filled
track, a `--sp-field` rail, a 14px knob and a right-aligned value
readout (`--sp-text-strong`, suffix `%`). Keyboard: arrows step by
`step`, `Home`/`End` jump to the bounds. The value readout is
`aria-live="off"`; the input carries the field label.

### Time field (`.sp-time`)

A styled `input[type="time"]` matching `.sp-select`: `--sp-field` fill,
black border, inner highlight, 30px height, `--sp-field-text`. The
native picker is kept.

### Settings button (`.sp-header-btn`)

Our single entry is a compact Steam-blue gradient button placed first in
Steam's account navigation bar (`#global_action_menu`, falling back to
`#global_actions`) on both the store and the community — 24px tall,
radius 2px, `--sp-accent-soft → --sp-accent-deep`, `--sp-on-accent`
bold 11px text with `--sp-button-text-shadow`, 1px black ring, label
`Steam Plus` + status dot (`menu.settings` stays the tooltip and
accessible name). The dot turns `--sp-success` and glows when any
setting differs from defaults. While the panel is open the button takes
`.is-open` (green gradient). Hide the text label under 900px.

### Preview boards (`.sp-preview`)

- Decorative miniatures of the page the settings affect, rendered from
  the open draft and marked `aria-hidden="true"` (the caption and
  collapse toggle stay outside that region). They are never
  interactive: no links, no focusable controls, no real data — sample
  names, prices and counts only.
- Every board is one `.sp-preview` root; `--sp-preview--<page>` sets its
  layout. Shared parts: `.sp-preview__note` (the warning
  `Applies on save` note), `.sp-preview__line` (skeleton text),
  `.sp-preview__chevron`, and `.is-off` on the root dims the whole board
  when the draft disables the feature. A control hover sets
  `.is-highlighted` on the matching part (accent border + 1px ring),
  never on the board root by accident.
- General: a store bar with the settings button in the account menu, the
  dock in miniature, and a toast sample positioned/dimmed/timed from the
  draft.
- Appearance: a miniature store page (header, purchase panel, review
  card) plus a slice of the settings dock, drawn with the drafted theme,
  accent, surface, font, glass and night layers; hovering a control
  highlights the corresponding part. It is the only board that renders
  its own night overlay, scaled to the frame.
- Translation: a sample review with the translate button and result box
  in the draft display mode, trigger/target chips and dimmed scope rows.
- Game page: one row per `GAMEPAGE_BLOCKS` entry, dimmed and eye-off
  marked when hidden, slimmer when compact.
- Prices: the comparison table (sort, display toggles, collapse) plus a
  purchase/sidebar/description map with a marker on the draft position.
- External links: a chip row built from the draft items with the same
  favicon/letter fallback, an outbound `↗` when new-tab is on, and a
  dashed dimmed chip for an invalid template.
- Add-ons: the block header with the owned counter pill, sample rows with
  capsule, name, owned pill or price, release date, and the collapse
  state.
- Region: a blocked-page sample with the manual offer card, the automatic
  loader (spinner), the optional notice banner and the country chip, plus
  the on-save note.
- Motion on a board is limited to the shared 0.12s border/ring highlight
  transition; the loader spinner is the only loop and stops under
  reduced motion.

### Live page spotlight (`.sp-live-spotlight`, `.sp-live-spotlight__tag`)

- Hovering or focusing a control whose preview key maps to a real page
  element (a game-page block, the price comparison, a links chip, the
  add-on block, translation content, or the region banner/offer)
  outlines it on the Steam page behind the dock: a 2px `--sp-accent`
  ring offset 4px, a soft `--sp-accent-tint` wash and glow, and a fixed
  label tag (target name, `z-index: 999999`, below the dock at
  `1000000`).
- A block the draft hides (or slims in compact mode) has its hiding
  rules dropped for the duration of the hover; a collapsed
  prices/add-on block is expanded. Both get the `--revealed` modifier
  (warning ring and wash) and append the `Temporarily revealed` chip to
  the tag. Leaving the control restores the exact hidden/collapsed
  layout.
- A fixed `.sp-live-spotlight__scrim` sits below the tag and above the
  page, dims it with a translucent `--sp-scrim` wash and blurs it
  through `backdrop-filter`. An SVG mask cuts a transparent hole around
  every highlighted target (plus 8px for the ring), so only the target
  stays sharp; the mask is rebuilt on scroll/resize. The scrim is
  `pointer-events: none` and disappears while no target intersects the
  viewport.
- The tag is decorative (`aria-hidden`, `pointer-events: none`), never
  intercepts the page, and is excluded from content scans like the rest
  of our UI.
- Off-screen targets scroll into view once, after a short hover intent,
  with `block: nearest` and the target's 96px scroll margin. The
  spotlight is suppressed in full-screen dock mode, where the page is
  not visible, and adds no entrance animation — only the shared ring
  transition, dropped under reduced motion.
- Appearance controls have no live spotlight: they change our own
  chrome, so the Appearance preview board is their preview.

### Appearance page (`.sp-appearance-*`)

The Appearance tab opens with the pinned preview board and then five
sections. All controls preview live; none carries a save chip.

- **Theme**: master switch, theme select (Auto / Dark / Light), and the
  `Steam skin` switch with a hint that it only changes colors and never
  layout or media.
- **Colors**: accent presets + custom color, background mode select and
  the custom canvas color (shown only for `custom`).
- **Typography**: font select, custom font-family input (shown only for
  `custom`) and the `Use on Steam too` switch (shown once a non-default
  font is chosen).
- **Effects**: Glass and Reduce motion switches.
- **Night**: dim and blue-light range fields, schedule select, two time
  fields (shown for `fixed`) and a hint that the window may cross
  midnight.
- Sub-controls stay visible but are disabled while the master switch is
  off; the preview board dims and shows its off state.

### Cache page (`.sp-cache-*`)

Storage meter: large fill-percentage number (accent/amber/red by
`--low/--mid/--high` tone), used-bytes line, segmented bar with one tone
per provider plus a free remainder, and a legend with per-provider counts
and sizes. Stored entries collapse behind a toggle showing the entry
count; each row shows truncated source text, target language and size
with a ghost × removal button. The clear-cache section pairs a danger
button with a hint and a live success status line.

### Toasts (`.sp-toasts` / `.sp-toast`)

`showToast({ type, icon, title, message, duration, key, onClick, actions })`
from `src/ui/toast.js`. Card with icon, title, message and optional
actions — no side accent border, type is carried by the icon and
progress-bar colors; icons are overridable. Position follows settings
(`bottom/top` × `right/left` corners, mirrored entrance on the left);
the auto-hide default comes from settings too, and disabled toasts make
`showToast` a no-op. `key` dedups: a visible toast with the same key is
refreshed instead of stacked (used for repeated failures like
rate-limits). At most three toasts stay on screen, older ones are
evicted; timers pause on hover and a thin progress bar shows the
remaining time (`duration: 0` pins a toast until dismissed). Whole-toast
click plus per-action buttons (`primary / ghost / danger` tones, small
24px Steam buttons); errors use `role="alert"`, others `role="status"`.
`z-index: 1000003`, glass-aware when Glass is on, excluded from content
scans.

### Confirm dialog (`.sp-confirm`)

Promise-based modal above the panel (`z-index: 1000002`):
`confirmDialog({ title, message, confirmLabel, cancelLabel, tone })`
resolves `true`/`false`. Narrow `400px` card with title, message and
right-aligned actions (ghost cancel + danger/primary confirm). Closes
on confirm, cancel, overlay click and `Escape`; focuses the safe choice
(cancel for `danger` tone) and restores focus on close. A second call
settles the first one with `false`, so only one dialog is ever open.
`.sp-confirm-overlay` is excluded from content scans like the panel.

### About page (`.sp-about`)

Hero row (product name + version chip), one-line blurb, author card
(bordered `--sp-wash`, name + handle, accent name on hover), ghost repo
button, hint with source pointers.

### Game page page

No new components: a master switch section (`gamepage.title`) plus a
`gamepage.blocks` section reusing the switch grid from the translation
scopes. Hiding itself is CSS (`#sp-gamepage-style`,
`display: none !important` per enabled block) — no injected buttons or
boxes on the store page, so nothing here needs a scan exclusion.

### Backup page

Two section cards reusing `.sp-button` tones and `.sp-hint` status lines
(`aria-live="polite"`): Export (accent download + ghost copy-to-clipboard)
and Import (ghost file picker). Import validates the JSON envelope,
confirms the overwrite via `confirmDialog`, then persists through
`saveSettings()` and re-emits every `settings:*` event — no new
components or styles. Appearance settings travel with the backup.

### Regional prices (`.sp-prices`)

Sunken info panel (`--sp-well` wash, black border, inner highlight) that
reads as a Steam store section: uppercase accent header with a muted
`Updated {time}` stamp and a ghost ⟳ refresh button; rows live in a real
`<table>` (region · price · discount · savings) with clickable headers —
click sorts, click again flips the direction (`aria-sort` follows); the
visitor's own price row stays pinned above the sorted rows, numbers are
right-aligned tabular, and a scroll wrapper keeps the narrow sidebar
placement intact. Prices render in Steam's own formatted strings with
the converted value (`≈ …`, muted, hidden when it matches the row
currency) beside them; the discount badge reuses
`--sp-discount-bg` / `--sp-discount-fg`; the cheapest row gets a
`--sp-success` left border plus the ON `.sp-pill`; the visitor's own
price row gets a faint `--sp-accent-tint` wash. Loading uses the ring
spinner; errors and the manual-load button reuse `.sp-button` tones. The
rates source line (`prices.fxHint`) stays hidden unless rates actually
feed something visible.

A ghost chevron in the header collapses the block to save space
(`is-collapsed` hides body + hint, chevron rotates); `prices.collapsed`
starts it collapsed.

### External links (`.sp-links`)

Sunken info panel like regional prices (same wash, black border, inner
highlight) with an uppercase accent header and a wrapping row of chips
(`.sp-links__chip`): `--sp-wash` fill, black border, inner highlight,
16px favicon with a letter fallback (`.sp-links__letter`) when no icon
is set or it fails to load; hover swaps the border to accent and the
text to `--sp-text-strong`. Chips open in a new tab with `noopener`
when `links.openInNewTab` is on. The editor (`.sp-link-card`) reuses
section-card treatment, text inputs (`.sp-input`, `--ghost`
up/down/remove buttons, per-card enable switch) and a live preview line
showing the resolved URL; invalid templates get `.is-invalid` (danger
ring) and never render a chip. A ghost Open button per card tests the
resolved link.

### Add-on content (`.sp-dlc`)

Sunken info panel like regional prices (same wash, black border, inner
highlight): an uppercase accent header carrying the owned/total counter
pill (`is-on` in store green when every add-on is owned), a muted
`Loading 3/12` / `Updated 14:05` stamp, a ghost ⟳ refresh and the
collapsing chevron (`is-collapsed` hides body + hint, chevron rotates).
Rows live in a scrollable `<ul>` (max 320px): a 64×24 add-on capsule
image inside a `.sp-dlc__thumb-btn` (`zoom-in` cursor, accent border on
hover/focus; clicking it opens the image viewer on that add-on's
gallery), an ellipsized add-on name linking to its store page and a
right-aligned meta group that wraps in narrow placements — price group
(struck original, bold final, store-green discount badge;
`sp-dlc__soon` for unreleased add-ons, `--sp-success` final for free
ones) followed by the muted release date (`sp-dlc__date`). Ownership
carries no glyph: owned rows get a faint `--sp-success-soft` wash, a
muted name and an ON "Owned" pill instead of a price
(`.sp-dlc__row.is-owned`). Every add-on of the game is listed — names
and prices come from the page's own DLC section first; the capsules
Steam keeps collapsed and the release dates are requested once the
collapsed block is expanded and fill in progressively, and switching off
any of the image/date/price toggles also switches off its request.

### Image viewer (`.sp-viewer-overlay`, `.sp-viewer`)

Fullscreen Steam-styled lightbox for injected images (`src/ui/viewer.js`),
`z-index: 1000001` (above the settings dock, below the confirm dialog)
over a `--sp-scrim-strong` backdrop; it locks the
page behind it with the shared `sp-modal-open` scroll lock. Layout: a bar
(bold white image title + muted `3 / 12` counter on the left, ghost tool
buttons −/+ ⟳ ⤢ × on the right), a centred stage, an optional thumbnail
strip and a muted one-line usage hint. The image fits the stage
(`max-width/height: 100%`, `object-fit: contain`) and is transformed for
zoom/pan/rotation (`translate … scale … rotate`), with a grab cursor and
no transition while dragging. Navigation renders as two tall ghost ‹ ›
buttons over the stage, disabled at the ends when wrap-around is off and
hidden for a single image. The thumbnail strip is a horizontal rail of
92×35 store capsules (active one gets an accent border, hover a soft
accent border, hidden when the gallery has one image). Tool buttons use
the neutral ghost gradient, close turns red on hover; focus rings follow
§11, motion is dropped under `prefers-reduced-motion`. Keyboard: `Esc`,
`←`/`→`, `Home`/`End`, `+`/`−`, `0`, `r`; wheel zooms, drag pans
(swipe navigates at fit zoom), double click toggles 2×, pinch zooms on
touch. Clicking an arrow, a tool button, a thumbnail or the image itself
only performs that action — the stage captures the pointer for panning,
so those presses are resolved before the click and never fall through to
the "click the empty area closes" rule; a drag or swipe is never treated
as a click, and only a click on the empty stage area (or the backdrop)
closes the viewer and restores the page scroll position. A failed image
shows the danger-bordered status card instead. Excluded from content
scans.

The displayed image can be upgraded in place through the caller's async
`resolveImage` hook (spinner stays up until the better source loads) —
the add-on block uses it to replace the small row capsule with the
add-on's full store image.

### Region search (`.sp-searchbox`, `.sp-search-overlay`, `.sp-search`)

The native store search form is hidden (`display: none`, restored on
disable) and our box (`.sp-searchbox`) takes its slot in the same
parent, so layout never shifts: a `flex-grow: 1` box with a `--sp-well`
field adopting the native placeholder and an accent loupe button. Typing,
focus or `Enter` opens the
overlay modal with the typed text carried over and searched immediately;
`/` anywhere outside editable fields focuses the box instead. The modal
(`.sp-search`, `min(640px, 100%)`, panel gradient, black border) enters
with `sp-search-in` (fade + 10px rise + slight scale, `.2s`) over an
`sp-fade-in` backdrop (both off under `prefers-reduced-motion`) and pins
the page behind with the shared `sp-modal-open` lock and scrollbar
compensation, wheel/touch swallowed outside `.sp-search__results`; the
dock's own state wins while it stays open. Content: a sunken input row
carrying an inline labelless rows select, autofocused input (`Enter`
jumps to the full Steam results page) and a scrolling result list. The
guest country comes from the Region settings (country select, `Auto`
keeps your own); the rows select (3 / 5 / 8 / 10 / 15 / 20) persists to
settings without closing the modal. Rows (`.sp-search__row`, real links
to `/app/<id>` over on open): 92px capsule thumb with a letter fallback,
13px ellipsized name, muted meta line (release date • review summary)
plus a platforms row with native Steam icons (reused `platform_img`
classes, all filled in after one `search/results` call per typed term
and merged by appid), price block (struck original + bold final + green
discount badge, `search.free` for free games, guest string as fallback).
States reuse panel tones (ring spinner + `search.loading`,
`region.errorFailed` with a Retry button, `search.empty`). Closes on
`×`, `Escape`, backdrop click and store navigation; `z-index` 900000
(under the settings panel). Box and overlay are excluded from content
scans.

### Translation UI (`.sp-translate-btn`, `.sp-translation`)

Inline per-block control: icon + label in a translucent accent fill
(`--sp-accent-tint`) with a 1px `--sp-accent` border and accent text;
hover raises fill and text to `--sp-text-strong`; error state swaps
accent for `--sp-danger`. While loading, the globe icon swaps for a CSS
ring spinner (`.sp-translate-btn__spinner`) beside the short loading
label. Buttons lead the block they control: the default (`--above`) and
the compact `--replace` variant sit on their own line above the text,
not below it. A target may dock the button elsewhere via `placeButton`
(`--actions` variant: marginless, vertically centered — e.g. at the
start of the review Yes/No/Funny/Award row). Buttons stay hidden
(`--pending`) until near the viewport. Result box: translucent accent
wash, 3px accent left border, rounded right corners.

### Text input (`.sp-input`)

Single-line Steam form control matching `.sp-select`: fill `--sp-field`
(focus `--sp-field-active`), 1px black border with the faint white inner
ring, 30px height, 2px radius, inherited font, `--sp-field-text`, muted
placeholder. Password variant only widens letter spacing; no custom
reveals or strength meters.

### Region bypass (`.sp-region-*`)

Guest reload of store pages Steam blocks with “unavailable in your
region”. No chrome on healthy pages: the feature only renders when
detection fires. Manual mode shows a centered offer card
(`.sp-region-offer`, accent left border, text + primary action); auto
mode goes straight to the fullscreen loader (`.sp-region-loader`,
dimmed backdrop, panel-styled card with a ring spinner and
`region.loading`). Failures render a centered status card
(`.sp-region-status`, danger left border on `--error`, text + ghost
Retry). Injected content keeps Steam's own wrappers
(`.game_page_background` / `#tabletGrid`), so the store layout applies
untouched; the only addition is a sunken notice banner
(`.sp-region-banner`) docked at the top of the grid: uppercase accent
badge, bold white title, muted details line (proxy source appended when
true) and a ghost Reload action. On blocked pages the feature also
appends a native Steam button
(`<a class="btnv6_blue_hoverfade btn_medium sp-region-othersite-reload">`)
to every `.apphub_OtherSiteInfo` panel; it triggers the same guest
fetch. While the error is visible the label is `region.offerButton`
(tooltip `region.offer`); after the page is guest-loaded the button
stays for re-fetch with label `region.reload` (tooltip
`region.bannerBody`) until navigation away. All region classes stay
excluded from content scans via `isOwnUi()` and the observer filter.

## 9. Appearance settings and preview

### 9.1 Page placement

`appearanceTab` registers in the `Settings` rail group immediately after
General, with `titleKey: 'tab.appearance'`, icon `palette`,
`descKey: 'tab.appearance.desc'` and `preview: 'appearance'`. It emits
and consumes `settings:appearance`; the dock maps that event in
`SECTION_EVENTS`, and the header status dot listens to it.

### 9.2 Live preview contract

- Appearance is not in `PREVIEW_ON_SAVE`: every choice applies to the
  live page from the draft after the standard 120ms debounce, then is
  persisted on Save. Cancel restores the saved palette and clears the
  generated sheet/attributes.
- The page has a `Live preview` chip, no `Applies on save` chips.
- The pinned board repaints from the draft on the same tick. Hovering a
  control routes its `data-sp-preview` key into the board's
  `highlight()`, exactly like the other pages.
- The board is decorative and `aria-hidden`; the night overlay inside
  the board is scaled down and does not affect the real page.

### 9.3 Applying order

`applyAppearance(getSettings().appearance)` runs before the settings dock
is built, so the dock opens with the chosen palette. It also runs
after every `settings:appearance` event, on `region:injected` and on
store navigation (the shared navigation watcher), because the region
rewrite replaces `<head>`. The site skin is reapplied in the same path.
When `appearance.enabled` is false, all appearance work is a no-op and
the last applied look is cleared.

## 10. Motion

- Defaults: `transition: color .15s ease, border-color .15s ease` etc.
- Dock: the panel slides in over `280ms cubic-bezier(.2,.8,.2,1)` while
  `<body>` padding eases to the same offset (`240ms ease`); closing
  reverses both. The dock shell is removed 280ms after the close starts.
- View switch: directional slide (14px horizontal, `.22s ease-out`) +
  staggered fade of nav items / page sections.
- Search results and preview highlights use a 0.12–0.15s border/ring
  transition; board content repaints from the 120ms preview debounce
  without its own entrance animation. The live page spotlight uses the
  same ring transition and no entrance animation.
- Respect `prefers-reduced-motion: reduce` **and**
  `appearance.reduceMotion`: drop animations/transitions for our UI
  (Steam content keeps its own behavior). The dock slide, page shift,
  resize feedback, preview highlights, live spotlight rings and loader
  spinner are disabled there.
- A settings page should never look “busy”: one coordinated entrance at
  a time, no loops, no bounce.
- Night mode moves no element and has no animation; only its layers'
  opacity changes when the schedule flips.

## 11. Focus and accessibility

- Keyboard-focusable elements must show a visible focus state:
  `outline: 1px solid var(--sp-accent-ink); outline-offset: 2px` on
  `:focus-visible`. The ink equals the accent when the accent already
  passes 3:1 against the surface and is corrected otherwise, so a custom
  accent can never lose its focus ring.
- The settings dock is complementary, not modal: `role="complementary"`,
  no focus trap, the page behind stays reachable. Modal shells
  (confirm, viewer, search) are dialogs: `role="dialog"`, `aria-modal`,
  close on `Escape` and on overlay click, scroll-lock the page behind
  them.
- The dock rail uses a roving tab index: one `0`, the rest `-1`; arrows
  and `Home`/`End` move focus, `Enter`/`Space` activate. The resizer is a
  focusable `separator` with `aria-valuenow`.
- The search input is a combobox (`aria-expanded`,
  `aria-controls="sp-settings-search-results"`, `aria-activedescendant`);
  results are a listbox of options; `Escape` clears first, then closes.
- Preview boards are decorative and `aria-hidden`; the chevron, caption
  and every control stay outside the hidden region.
- Buttons/links carry `aria-label`/`title` when their visible content is
  not descriptive enough (e.g. the × close, icon-only header button,
  compact rail items).
- Appearance controls: the color field exposes each preset and the hex
  input with labels; the range inputs expose their label and current
  value; the time inputs are native and labelled; the theme/skin
  switches are real checkboxes underneath.
- All text passes contrast on the active palette: body text ≥ 4.5:1,
  large text and UI edges/icons ≥ 3:1. Never use `--sp-text-muted` for
  essential info. Custom accents and surfaces are corrected by the
  palette derivation, not left to chance.
- Color is never the only signal: switches carry ON/OFF pills, selected
  swatches carry a check mark, errors carry text.

## 12. Do / don't

- DO prefix every injected class with `sp-`; DO use the tokens from
  `tokens.css`.
- DO treat Appearance as the single theming layer: derive palette roles
  in `palette.js`, write CSS in `engine.js`, and keep components
  token-only.
- DO place new UI inside existing containers (`#global_action_menu`,
  `#global_actions`) using Steam's own layout rather than floating
  elements with absolute positioning.
- DO keep translated output and settings UI out of the scan pipeline:
  classes listed in `isOwnUi()`/the observer filter stay in sync when UI
  classes change. Add the night overlay, the Appearance board and the
  color/range/time controls to the exclusions.
- DO add every new user-facing string to all ten locale files.
- DO remove **every** trace of Appearance on disable: sheets,
  attributes, overlay, timers, listeners.
- DO check a new site-skin selector on a live store page before adding
  it, and prove it touches colors only.
- DON'T introduce a second visual language for one-off features; extend
  the token system and this file first.
- DON'T put raw colors in `app.css`; they belong in `tokens.css` or the
  derived palette.
- DON'T paint images, media, avatars, item art, profile backgrounds or
  user content, and DON'T use `background` shorthand, `filter` or layout
  properties in the site skin.
- DON'T add unprefixed classes, decorative comments, or non-English
  comments/code.
- DON'T style Steam's own elements globally; scope selectors to our
  classes and to the reviewed `html[data-sp-skin]` allowlist.
- DON'T imply Valve affiliation in copy or chrome.

## 13. Changing the design

Any visual change must keep this file, `tokens.css`, `app.css` and the
palette derivation in sync:

1. Add or change roles in `tokens.css` and document them here.
2. If a role is user-controllable, derive it in `palette.js` and cover it
   with a palette test (contrast, tint, custom surface).
3. If a component gains a color, give it a token instead of a literal.
4. Update the site-skin allowlist only with a live-page check; the
   forbidden-property test must keep passing.
5. Rebuild (`npm run build`) and verify on a live Steam page:
   - the default dark look with Appearance neutral;
   - a custom accent, a tinted surface and a custom light surface;
   - the light UI theme over a dark store page;
   - the site skin on store and community headers, with images, avatars
     and profile backgrounds untouched;
   - glass, reduced motion, and the night overlay with every schedule;
   - the store and community headers signed in and signed out, at
     1920 / 1440 / 1366 / 1280 / 1140 / 1024 / 900 / 800 px and at 125 %
     / 150 % zoom;
   - keyboard-only operation and `prefers-reduced-motion`.

If a documented rule and the built UI disagree, the built UI is wrong
until this file is deliberately updated.

## 14. Website

The marketing site in `site/` is a separate surface: it reuses the Steam dark
roles and the Motiva Sans stack documented here, but it is styled only by
`site/src/assets/styles.css`, not by `tokens.css` or `app.css`. Keep its
`--bg` / `--surface` / `--accent` values aligned with the Steam palette, add
no external font or stylesheet, and verify a change with
`cd site && npm run dev` at desktop, 900 px and 560 px widths, plus
`prefers-reduced-motion`.

The project icon lives in `site/src/assets/favicon.svg`. The website,
userscript metadata and README headers share this asset. The rounded dark
tile, continuous white linkage with open bearings and Steam-blue plus stay
legible at 16 px.
