# DESIGN.md — Steam Plus visual rules

This file is the single source of truth for how Steam Plus UI looks and
behaves. Follow it for every change that adds, moves, or restyles injected
elements: the settings button, the settings panel, its controls, and the
translation UI. When in doubt, reference the Steam client and the sibling
`steam-gamestatus` userscript — the design language below is derived from
both.

## 1. Philosophy

- **Steam-native, not skin.** Injected UI must look like Steam built it:
  dark `#1b2838`-family surfaces, Motiva Sans, 2px corners on controls,
  hairline black borders with a faint white inner highlight, Steam blue
  (`#66c0f4`) as the only accent. Never invent a parallel palette (no
  flat-blue “modern” gradients, no purple, no bright white cards).
- **Ride Steam's own chrome where possible.** For surfaces Steam already
  renders (the account dropdown), reuse Steam's classes and DOM placement
  (`popup_menu_item` inside `#account_dropdown .popup_body.popup_menu`)
  instead of styling our own look-alike. Own-styled UI is only for shells
  Steam does not provide (panel, header fallback button).
- **Every injected class is prefixed `sp-`.** Never add an unprefixed class
  to our own elements, and never style an unprefixed selector. Exception:
  reusing a native Steam class (`popup_menu_item`) on an element we inject
  into Steam-owned DOM — that element must also carry our own `sp-` class.
- **Never outshine the page.** No decorative gradients, emoji, drop-shadow
  art, or animations Steam wouldn't use. Motion is short and subtle.

## 2. Color tokens

All colors live as custom properties in `src/styles/tokens.css` and are
consumed through `var(--sp-*)` in `src/styles/app.css`. Values below are the
Steam palette; do not hardcode raw hexes in component CSS.

| Token | Value | Use |
|---|---|---|
| `--sp-accent` | `#66c0f4` | active states, focus rings, accent borders/underline |
| `--sp-accent-soft` | `#67c1f5` | hover tint of the accent |
| `--sp-accent-deep` | `#417a9b` | bottom edge of accent gradients |
| `--sp-bg-1` | `#1b2838` | panel surface (top of gradient) |
| `--sp-bg-2` | `#16202d` | panel surface (bottom of gradient) |
| `--sp-bg-deep` | `#0e141b` | sunken wells: previews, position pickers, code |
| `--sp-field` | `#316282` | select/input fill (Steam form control) |
| `--sp-field-active` | `#3d7a9c` | select/input fill on focus |
| `--sp-text` | `#c7d5e0` | body text |
| `--sp-text-strong` | `#ffffff` | headings, nav titles, hovered text |
| `--sp-text-muted` | `#8f98a0` | secondary text, hints, nav descriptions |
| `--sp-success` | `#a4d007` | positive states (cracked badge, active dot) |
| `--sp-warning` | `#e5b04a` | on-save chips, dirty status, hidden-block marks, region notice |
| `--sp-warning-soft` | `rgba(229,176,74,0.14)` | wash behind warning chips, notes and banners |
| `--sp-danger` | `#d94126` | destructive actions, validation errors, failed states |
| `--sp-discount-bg` / `--sp-discount-fg` | `#4c6b22` / `#beee11` | store-green discount badge |
| `--sp-border` | `#000000` | hard borders (Steam outline style) |
| `--sp-line` | `rgba(255,255,255,0.1)` | soft dividers |
| `--sp-highlight` | `rgba(255,255,255,0.04)` | inner top highlight on raised surfaces |

Rules of thumb:

- Borders are black (`#000`), not blue or gray. Soft separation inside
  surfaces uses `--sp-line`.
- Raised cards/sections get a 1px black border plus
  `inset 0 1px 0 var(--sp-highlight)`.
- Text on colored gradient buttons is white with
  `text-shadow: 0 1px 1px rgba(0,0,0,.3)`.

## 3. Typography

Font stack is always Motiva Sans first:

```css
font: 12px/1.4 "Motiva Sans", Arial, Helvetica, sans-serif;
```

| Element | Spec |
|---|---|
| Panel title | 14px / 700 / `--sp-text-strong` |
| Nav titles | 13px / 700 |
| Section captions, back crumb | 11px / 700 / uppercase, `letter-spacing: .04em` |
| Switch labels | 13px / `--sp-text` |
| Field labels | 10px / 700 / uppercase, `letter-spacing: .04em` / `--sp-text-muted` |
| Descriptions, hints, subtitles | 11–12px / `--sp-text-muted` |
| Buttons | 12px / 700 |
| Small counters/pills/version | 9–11px / 700 |

## 4. Surfaces and chrome

- **Docked panel** (`.sp-panel-dock`, the settings default): a fixed
  full-viewport, pointer-transparent wrapper whose panel
  (`.sp-panel-dock__panel`) is pinned to the right edge, full height, with a
  left black border and `box-shadow: -12px 0 40px rgba(0,0,0,.6)`. It is
  non-modal: the page stays interactive behind it, so it uses
  `role="complementary"`, not a dialog. Opening slides it in from the right
  (`translateX(calc(100% + 24px))` → `0`, `280ms
  cubic-bezier(.2,.8,.2,1)`) and pads `<body>` on the right by the dock
  width plus a 16px gap (`--sp-settings-dock`), so the page is pushed aside
  rather than covered. Closing removes the pad and the panel.
- **Dock geometry**: panel width defaults to `620px`, clamped to
  `[360px, 800px]` and to `viewport − 16px gap − 760px page minimum`
  (`src/features/settings/dock.js`). Below 1136px viewport the dock flips to
  **full** mode (`.is-full`): the panel takes the whole viewport, the page
  is not shifted, and the resizer is hidden. Below 470px panel width, or in
  full mode, it is **compact** (`.is-compact`): the rail shrinks to 60px,
  labels are hidden and each rail item keeps its `title` tooltip. Full wins
  over compact when both apply. The drag-resized width is stored as the
  wanted width; each viewport re-clamps it.
- **Dock rail** (`.sp-panel-dock__rail`): a 172px vertical column on the
  panel's left, separated by a black border over a `rgba(0,0,0,.22)` wash.
  Group captions are 9px uppercase muted labels; items are inherited
  settings buttons with an accent icon, a 13px label and an active accent
  background. Keyboard: one roving tab stop, `ArrowUp`/`ArrowDown` move,
  `Home`/`End` jump.
- **Dock header**: product name + version chip + a search combobox
  (`.sp-panel-dock__search`, 30px, sunken field) filling the remaining
  width; results drop under it as a listbox of rows
  (`.sp-panel-dock__result`) showing the control label, a `Page › Section`
  crumb and its hint. A jump closes the listbox, switches page, scrolls the
  control into view and flashes it with `.is-found`.
- **Pinned preview** (`.sp-panel__preview`): under the dock header, above
  the scrolling pane and outside it, so the board never scrolls away. A
  caption row (`.sp-panel__preview-title` + muted hint +
  `.sp-panel__preview-collapse` chevron) sits above a bordered, sunken body
  limited to 230px. The chevron collapses the body to the caption row
  (`is-collapsed`, `aria-expanded`/`aria-controls` on the button), drops the
  caption's bottom margin and tightens the block padding so no empty strip
  is left, and stores that state per user; the caption always stays, so the
  board can be expanded again. Pages without a board hide the whole block.
- **Save chips** (`.sp-panel-dock__chip--live` / `--save` and
  `.sp-save-chip`): pages that preview safely carry a `Live preview` chip in
  the dock head; pages or controls that need Save carry `Applies on save`
  in `--sp-warning`, with the concrete reason as the `title` tooltip
  (network fetch, reload, region). Hovering a highlighted control marks the
  matching preview part with `.is-highlighted` (accent border + 1px ring).
- **Resizer** (`.sp-panel-dock__resizer`): a 6px handle straddling the
  panel's left edge, `role="separator"`, `aria-orientation="vertical"`,
  `aria-valuenow` = width. Drag or `←`/`→` (16px, 48px with Shift) resizes;
  `Home`/`End` jump to 360/800. A 2px hairline appears on hover/focus/drag.
- **Modal overlay layer**: `position: fixed; inset: 0`, center the card,
  `background: rgba(0,0,0,.72)`, generous padding, z-index above every
  Steam and injected layer that must not receive clicks (`1000001`+).
  Visibility is the `hidden` attribute (`.sp-panel [hidden]` forces
  `display: none`); the page behind is scroll-locked by pinning `<body>`
  with scrollbar compensation (`sp-modal-open`) while wheel/touch events
  outside the card are swallowed. Used by modal shells (viewer, confirm),
  not by the dock, which pads the page instead of locking it.
- **Panel** (`.sp-panel`): vertical flex column,
  `width: min(560px, 100%)`, `max-height: min(90vh, 760px)`,
  `overflow: hidden`, background `linear-gradient(180deg, var(--sp-bg-1),
  var(--sp-bg-2))`, 1px black border, radius 3px,
  `box-shadow: 0 16px 48px rgba(0,0,0,.65), inset 0 1px 0
  var(--sp-highlight)`.
- **Panel header**: flex, `justify-content: space-between`, bottom black
  border, background
  `radial-gradient(120% 80% at 0% 0%, rgba(102,192,244,.18), transparent
  55%), linear-gradient(90deg, #1a2332, var(--sp-bg-1))`. Sticky inside the
  panel. Contains title + version chip + muted subtitle on the left, ×
  close button on the right.
- **Home navigation** (`.sp-panel__home`, `.sp-panel__nav`): the panel
  opens on a home screen — a vertical list of full-width page buttons
  (`.sp-panel__nav-item`), each with an accent icon, a bold 13px title,
  a muted one-line description and a right `›` chevron. Items use the
  section card treatment (black border, dark wash, inner highlight) and
  lift with an accent border + white title on hover. The Cache item
  carries a pill badge (`.sp-panel__tab-badge`, `--low/--mid/--high`
  tones). Clicking an item opens that settings page.
- **Page crumb** (`.sp-panel__crumb`): every settings page opens with a
  top row — an accent `‹ Back` button (`.sp-panel__back`) on the left and
  the muted uppercase page title on the right, separated from the content
  by a `--sp-line` hairline. The incoming view slides in from the travel
  direction (14px, `≈ .22s`) while its children (nav items or sections)
  fade in with a short stagger (up to `≈ .16s` delay) unless reduced
  motion is requested. `Escape` on a page returns home; `Escape` on home
  closes the panel.
- **Panel footer**: sticky bottom bar with a top black border over a
  translucent black wash. Actions right-aligned: destructive Reset pinned
  left via `margin-right: auto`, then Cancel (ghost) and Save (accent).
  Footer buttons persist a draft, never live state — see §5.
- **Sections/cards** inside the scrollable pane: 1px black border,
  `background: rgba(0,0,0,.22)`, `inset 0 1px 0 var(--sp-highlight)`,
  radius 3px, padding `12px 14px`. Section captions are uppercase accent
  text (see Typography), rows stack beneath with ~8–12px gaps; separate
  sibling rows inside one card with `--sp-line` hairlines only when the
  grouping is long (5+ items).
- **Scrollbars** in the pane: thin, `scrollbar-color: #417a9b transparent`.

## 5. Components

Keep every control Steam-shaped: 2px radius, black hairline border, inner
highlight where raised.

### Buttons (`.sp-button`)
- Default: vertical gradient `--sp-accent-soft → --sp-accent-deep`, white
  bold text + text-shadow, `box-shadow: 0 0 0 1px rgba(0,0,0,.4)`,
  min-height 28px, radius 2px. Hover: `filter: brightness(1.08)`.
- `--secondary` / `--ghost`: neutral ghost gradient (`#3d4450 → #2c313a`).
- `--green`: positive gradient (`--sp-success → #536904`), e.g. for
  confirm-style actions.
- `--danger`: red gradient (`#c45c5c → #8a3030`).
- Never use flat-filled or outline-only buttons as primary actions.
- Panel footer semantics: Reset is `--danger`, Cancel is `--ghost`,
  Save is default accent. Footer buttons work on a draft: controls mutate
  an in-memory copy opened with the panel; Save persists it in one
  `saveSettings()` call and notifies features via the bus, Cancel/overlay
  click/`Escape` discards it, Reset refills the draft with defaults
  (still requiring Save).

### Fields (`.sp-field`)
Vertical stack: 10px uppercase muted label (`.sp-field__label`) above the
control, optional hint (`.sp-hint`) underneath. Fields compose sections;
do not place two controls side by side in one field.

### Switch (`.sp-switch`)
Steam toggle: 34×18px rounded track on a black-bordered dark well; off knob
gray `--sp-text-muted`, on track `linear-gradient(to bottom, --sp-accent,
--sp-accent-deep)` with a white knob translated 16px. Real `<input
type="checkbox">` visually hidden inside the label, followed by the
visible text (`.sp-switch__label`). Hover brightens the track; the on
state adds a soft accent glow. A master switch sits in a
`.sp-toggle-row` with an ON/OFF `.sp-pill` on the right: dark well with
muted text when off, `#1b3708` fill with `#beee11` text and a green border
when `.is-on`.

### Select (`.sp-select`)
Steam form control: fill `--sp-field`, 1px black border,
`inset 0 0 0 1px rgba(255,255,255,.05)`, height 30px, radius 2px, font
inherited; focus swaps fill to `--sp-field-active` and adds a 1px
`--sp-accent` ring. Don't restyle the native dropdown arrow.

### Segmented options (`.sp-segmented`)
Full-width two-option well (`--sp-bg-deep` + inner highlight, 30px rows)
with icon + label per option and a sliding thumb
(`.sp-segmented__thumb`): soft accent fill, `--sp-accent` inset ring and
a faint glow that glides between options via `transform`/`width`
transitions (repositioned on select, open and window resize). The active
option gets white text with a soft accent glow — never a solid blue
block; press feedback is a subtle `scale(0.97)`.

### Switch grid (`.sp-switch-grid`)
Two-column grid of Steam switches with 12px `--sp-text` labels for
on/off lists (e.g. translation scopes). Checkboxes are not used anywhere
in the panel — every boolean is a switch.

### Settings button — account dropdown
When Steam's account dropdown is in the DOM, our entry is a native
`<a id="sp-settings-btn" class="popup_menu_item sp-menu-item">` appended to
`#account_dropdown .popup_body.popup_menu`; Steam styles it, we only add
cursor/hover polish. Label: `menu.settings` (`Steam Plus: settings`).

### Settings button — header fallback (`.sp-header-btn`)
Used when there is no account dropdown (logged-out store/community or before
the dropdown exists): compact Steam-blue gradient button in `#global_actions`
— 24px tall, radius 2px, `--sp-accent-soft → --sp-accent-deep`, white bold
11px text with text-shadow, 1px black ring, label `Settings · Steam Plus`
+ status dot. The dot turns `--sp-success` and glows
when any setting differs from defaults. While the panel is open the button
takes `.is-open` (green gradient); the account-dropdown entry takes
`.is-open` in accent text instead. Hide the text label under 900px.

### Preview boards (`.sp-preview`)
- Decorative miniatures of the page the settings affect, rendered from the
  open draft and marked `aria-hidden="true"` (the caption and collapse
  toggle stay outside that region). They are never interactive: no links, no
  focusable controls, no real data — sample names, prices and counts only.
- Every board is one `.sp-preview` root; `--sp-preview--<page>` sets its
  layout. Shared parts: `.sp-preview__note` (the warning `Applies on save`
  note), `.sp-preview__line` (skeleton text), `.sp-preview__chevron`, and
  `.is-off` on the root dims the whole board when the draft disables the
  feature. A control hover sets `.is-highlighted` on the matching part
  (accent border + 1px ring), never on the board root by accident.
- General: a store bar with the account dropdown entry, the dock in
  miniature, and a toast sample positioned/dimmed/timed from the draft.
- Translation: a sample review with the translate button and result box in
  the draft display mode, trigger/target chips and dimmed scope rows.
- Game page: one row per `GAMEPAGE_BLOCKS` entry, dimmed and eye-off marked
  when hidden, slimmer when compact.
- Prices: the comparison table (sort, display toggles, collapse) plus a
  purchase/sidebar/description map with a marker on the draft position.
- External links: a chip row built from the draft items with the same
  favicon/letter fallback, an outbound `↗` when new-tab is on, and a dashed
  dimmed chip for an invalid template.
- Add-ons: the block header with the owned counter pill, sample rows with
  capsule, name, owned pill or price, release date, and the collapse state.
- Region: a blocked-page sample with the manual offer card, the automatic
  loader (spinner), the optional notice banner and the country chip, plus
  the on-save note.
- Motion on a board is limited to the shared 0.12s border/ring highlight
  transition; the loader spinner is the only loop and stops under reduced
  motion.

### Live page spotlight (`.sp-live-spotlight`, `.sp-live-spotlight__tag`)
- Hovering or focusing a control whose preview key maps to a real page element
  (a game-page block, the price comparison, a links chip, the add-on block,
  translation content, or the region banner/offer) outlines it on the Steam
  page behind the dock: a 2px `--sp-accent` ring offset 4px, a soft accent
  wash and glow, and a fixed label tag (target name, `z-index: 999999`, below
  the dock at `1000000`).
- A block the draft hides (or slims in compact mode) has its hiding rules
  dropped for the duration of the hover; a collapsed prices/add-on block is
  expanded. Both get the `--revealed` modifier (warning ring and wash) and
  append the `Temporarily revealed` chip to the tag. Leaving the control
  restores the exact hidden/collapsed layout.
- A fixed `.sp-live-spotlight__scrim` sits below the tag and above the page,
  dims it with a translucent dark wash and blurs it through
  `backdrop-filter`. An SVG mask cuts a transparent hole around every
  highlighted target (plus 8px for the ring), so only the target stays sharp;
  the mask is rebuilt on scroll/resize. The scrim is `pointer-events: none`
  and disappears while no target intersects the viewport.
- The tag is decorative (`aria-hidden`, `pointer-events: none`), never
  intercepts the page, and is excluded from content scans like the rest of
  our UI.
- Off-screen targets scroll into view once, after a short hover intent, with
  `block: nearest` and the target's 96px scroll margin. The spotlight is
  suppressed in full-screen dock mode, where the page is not visible, and
  adds no entrance animation — only the shared ring transition, dropped under
  reduced motion.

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
`showToast` a no-op.
`key` dedups: a visible toast with the same key is refreshed instead of
stacked (used for repeated failures like rate-limits). At most three
toasts stay on screen, older ones are evicted; timers pause on hover and
a thin progress bar shows the remaining time (`duration: 0` pins a toast
until dismissed). Whole-toast click plus per-action buttons (`primary /
ghost / danger` tones, small 24px Steam buttons); errors use
`role="alert"`, others `role="status"`. `z-index: 1000003`, excluded
from content scans.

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
(bordered wash, name + handle, accent name on hover), ghost repo button,
hint with source pointers.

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
components or styles.

### Regional prices (`.sp-prices`)
Sunken info panel (`rgba(0,0,0,.25)` wash, black border, inner highlight)
that reads as a Steam store section: uppercase accent header with a muted
`Updated {time}` stamp and a ghost ⟳ refresh button; rows live in a real
`<table>` (region · price · discount · savings) with clickable headers —
click sorts, click again flips the direction (`aria-sort` follows); the
visitor's own price row stays pinned above the sorted rows, numbers are
right-aligned tabular, and a scroll wrapper keeps the narrow sidebar
placement intact. Prices render in
Steam's own formatted strings with the converted value (`≈ …`, muted,
hidden when it matches the row currency) beside them; the discount badge reuses the store green
(`#4c6b22` / `#BEEE11`); the cheapest row gets a `--sp-success` left
border plus the ON `.sp-pill`; the visitor's own price row gets a faint
accent wash. Loading uses the ring spinner; errors and the manual-load
button reuse `.sp-button` tones. The rates source line (`prices.fxHint`)
stays hidden unless rates actually feed something visible.

A ghost chevron in the header collapses the block to save space (`is-collapsed` hides body + hint, chevron rotates); `prices.collapsed` starts it collapsed.

### External links (`.sp-links`)
Sunken info panel like regional prices (same wash, black border, inner
highlight) with an uppercase accent header and a wrapping row of chips
(`.sp-links__chip`): dark wash, black border, inner highlight, 16px
favicon with a letter fallback (`.sp-links__letter`) when no icon is set
or it fails to load; hover swaps the border to accent and the text to
white. Chips open in a new tab with `noopener` when `links.openInNewTab`
is on. The editor (`.sp-link-card`) reuses section-card treatment, text
inputs (`.sp-input`, `--ghost` up/down/remove buttons, per-card enable
switch) and a live preview line showing the resolved URL; invalid
templates get `.is-invalid` (danger ring) and never render a chip.
A ghost Open button per card tests the resolved link.

### Add-on content (`.sp-dlc`)
Sunken info panel like regional prices (same wash, black border, inner
highlight): an uppercase accent header carrying the owned/total counter pill
(`is-on` in store green when every add-on is owned), a muted
`Loading 3/12` / `Updated 14:05` stamp, a ghost ⟳ refresh and the collapsing
chevron (`is-collapsed` hides body + hint, chevron rotates). Rows live in a
scrollable `<ul>` (max 320px): a 64×24 add-on capsule image inside a
`.sp-dlc__thumb-btn` (`zoom-in` cursor, accent border on hover/focus; clicking
it opens the image viewer on that add-on's gallery), an ellipsized add-on name
linking to its store page and a
right-aligned meta group that wraps in narrow placements — price group
(struck original, bold final, store-green discount badge; `sp-dlc__soon` for
unreleased add-ons, `--sp-success` final for free ones) followed by the muted
release date (`sp-dlc__date`). Ownership carries no glyph: owned rows get a
faint green wash, a muted name and an ON "Owned" pill instead of a price
(`.sp-dlc__row.is-owned`). Every add-on of the game is listed — names and
prices come from the page's own DLC section first; the capsules Steam keeps
collapsed and the release dates are requested once the collapsed block is
expanded and fill in progressively, and switching off any of the image/date/
price toggles also switches off its request.

### Image viewer (`.sp-viewer-overlay`, `.sp-viewer`)
Fullscreen Steam-styled lightbox for injected images (`src/ui/viewer.js`),
`z-index: 1000001` (above the settings dock, below the confirm dialog) over a
`rgba(0,0,0,.9)` backdrop; it locks the page behind it with the shared
`sp-modal-open` scroll lock. Layout: a bar (bold white image title + muted
`3 / 12` counter on the left, ghost tool buttons −/+ ⟳ ⤢ × on the right),
a centred stage, an optional thumbnail strip and a muted one-line usage hint.
The image fits the stage (`max-width/height: 100%`, `object-fit: contain`) and
is transformed for zoom/pan/rotation (`translate … scale … rotate`), with a
grab cursor and no transition while dragging. Navigation renders as two tall
ghost ‹ › buttons over the stage, disabled at the ends when wrap-around is off
and hidden for a single image. The thumbnail strip is a horizontal rail of
92×35 store capsules (active one gets an accent border, hover a soft accent
border, hidden when the gallery has one image). Tool buttons use the neutral
ghost gradient, close turns red on hover; focus rings follow §7, motion is
dropped under `prefers-reduced-motion`. Keyboard: `Esc`, `←`/`→`, `Home`/`End`,
`+`/`−`, `0`, `r`; wheel zooms, drag pans (swipe navigates at fit zoom),
double click toggles 2×, pinch zooms on touch. Clicking an arrow, a tool
button, a thumbnail or the image itself only performs that action — the stage
captures the pointer for panning, so those presses are resolved before the
click and never fall through to the "click the empty area closes" rule; a
drag or swipe is never treated as a click, and only a click on the empty stage
area (or the backdrop) closes the viewer and restores the page scroll
position. A failed image shows the
danger-bordered status card instead. Excluded from content scans.

The displayed image can be upgraded in place through the caller's async
`resolveImage` hook (spinner stays up until the better source loads) — the
add-on block uses it to replace the small row capsule with the add-on's full
store image.

### Region search (`.sp-searchbox`, `.sp-search-overlay`, `.sp-search`)
The native store search form is hidden (`display: none`, restored on
disable) and our box (`.sp-searchbox`) takes its slot in the same parent,
so layout never shifts: sunken deep-welled field adopting the native
placeholder, accent loupe button. Typing, focus or `Enter` opens the
overlay modal with the typed text carried over and searched immediately;
`/` anywhere outside editable fields focuses the box instead. The modal
(`.sp-search`, `min(640px, 100%)`, panel gradient, black border) enters
with `sp-search-in` (fade + 10px rise + slight scale, `.2s`) over an
`sp-fade-in` backdrop (both off under `prefers-reduced-motion`) and pins
the page behind with the shared `sp-modal-open` lock and
scrollbar compensation, wheel/touch swallowed outside `.sp-search__results`;
the dock's own state wins while it stays open). Content: a sunken input
row carrying an inline labelless rows select, autofocused input (`Enter`
jumps to the full Steam results page) and a scrolling result list. The
guest country comes from the Region settings (country select, `Auto` keeps
your own); the rows select (3 / 5 / 8 / 10 / 15 / 20) persists to settings
without closing the modal. Rows (`.sp-search__row`, real links to `/app/<id>`
over on open): 92px capsule thumb with a letter fallback, 13px ellipsized
name, muted meta line (release date • review summary) plus a platforms row
with native Steam icons (reused `platform_img` classes, all filled in after
one `search/results` call per typed term and merged by appid), price block
(struck original + bold final + green discount badge, `search.free` for
free games, guest string as fallback). States reuse panel tones
(ring spinner + `search.loading`, `region.errorFailed` with a Retry button,
`search.empty`). Closes on `×`, `Escape`, backdrop click and store
navigation; `z-index` 900000 (under the settings panel). Box and overlay
are excluded from content scans.

### Translation UI (`.sp-translate-btn`, `.sp-translation`)
Inline per-block control: icon + label in translucent accent fill
(`rgba(103,193,245,.2)`) with a 1px `--sp-accent` border and accent text;
hover raises fill and text to white; error state swaps accent for the danger
red. While loading, the globe icon swaps for a CSS ring spinner
(`.sp-translate-btn__spinner`) beside the short loading label. Buttons
lead the block they control: the default (`--above`) and the compact
`--replace` variant sit on their own line above the text, not below it.
A target may dock the button elsewhere via `placeButton` (`--actions`
variant: marginless, vertically centered — e.g. at the start of the review
Yes/No/Funny/Award row). Buttons stay hidden (`--pending`) until near
the viewport. Result box:
translucent accent wash, 3px accent left border, rounded right corners.

### Text input (`.sp-input`)
Single-line Steam form control matching `.sp-select`: fill `--sp-field`
(focus `--sp-field-active`), 1px black border with the faint white inner
ring, 30px height, 2px radius, inherited font, white text, muted
placeholder. Password variant only widens letter spacing; no custom
reveals or strength meters.

### Region bypass (`.sp-region-*`)
Guest reload of store pages Steam blocks with “unavailable in your region”.
No chrome on healthy pages: the feature only renders when detection fires.
Manual mode shows a centered offer card (`.sp-region-offer`, accent left
border, text + primary action); auto mode goes straight to the fullscreen
loader (`.sp-region-loader`, dimmed backdrop, panel-styled card with a ring
spinner and `region.loading`). Failures render a centered status card
(`.sp-region-status`, danger left border on `--error`, text + ghost Retry).
Injected content keeps Steam's own wrappers (`.game_page_background` /
`#tabletGrid`), so the store layout applies untouched; the only addition is
a sunken notice banner (`.sp-region-banner`) docked at the top of the grid:
uppercase accent badge, bold white title, muted details line (proxy
source appended when true) and a ghost Reload action. On blocked pages the
feature also appends a native Steam button (`<a class="btnv6_blue_hoverfade
btn_medium sp-region-othersite-reload">`) to every `.apphub_OtherSiteInfo`
panel; it triggers the same guest fetch. While the error is visible the
label is `region.offerButton` (tooltip `region.offer`); after the page is
guest-loaded the button stays for re-fetch with label `region.reload`
(tooltip `region.bannerBody`) until navigation away. All region classes
stay excluded from content scans via `isOwnUi()` and the observer filter.

## 6. Motion

- Defaults: `transition: color .15s ease, border-color .15s ease` etc.
- Dock: the panel slides in over `280ms cubic-bezier(.2,.8,.2,1)` while
  `<body>` padding eases to the same offset (`240ms ease`); closing
  reverses both. The dock shell is removed 280ms after the close starts.
- View switch: directional slide (14px horizontal, `.22s ease-out`) +
  staggered fade of nav items / page sections.
- Search results and preview highlights use a 0.12–0.15s border/ring
  transition; board content repaints from the 120ms preview debounce
  without its own entrance animation. The live page spotlight uses the same
  ring transition and no entrance animation.
- Respect `prefers-reduced-motion: reduce` — drop animations/transitions for
  our UI (Steam content keeps its own behavior). The dock slide, page shift,
  resize feedback, preview highlights, live spotlight rings and the loader
  spinner are all disabled there.
- A settings page should never look “busy”: one coordinated entrance at
  a time, no loops, no bounce.

## 7. Focus and accessibility

- Keyboard-focusable elements must show a visible focus state:
  `outline: 1px solid var(--sp-accent); outline-offset: 2px` on
  `:focus-visible`.
- The settings dock is complementary, not modal: `role="complementary"`,
  no focus trap, the page behind stays reachable. Modal shells
  (confirm, viewer) are dialogs: `role="dialog"`,
  `aria-modal`, close on `Escape` and on overlay click, scroll-lock the page
  behind them.
- The dock rail uses a roving tab index: one `0`, the rest `-1`; arrows and
  `Home`/`End` move focus, `Enter`/`Space` activate. The resizer is a
  focusable `separator` with `aria-valuenow`.
- The search input is a combobox (`aria-expanded`,
  `aria-controls="sp-settings-search-results"`, `aria-activedescendant`);
  results are a listbox of options; `Escape` clears first, then closes.
- Preview boards are decorative and `aria-hidden`; the eye toggle, caption
  and every control stay outside the hidden region.
- Buttons/links carry `aria-label`/`title` when their visible content is
  not descriptive enough (e.g. the × close, icon-only header button,
  compact rail items).
- All text passes contrast on the dark palette: body `--sp-text` on panel
  surfaces ≥ 7:1-ish; never use `--sp-text-muted` for essential info.

## 8. Do / don't

- DO prefix every injected class with `sp-`; DO use the tokens from
  `tokens.css`.
- DO place new UI inside existing containers (`#global_actions`,
  `#account_dropdown`) using Steam's own layout rather than floating
  elements with absolute positioning.
- DO keep translated output and settings UI out of the scan pipeline:
  classes listed in `isOwnUi()`/the observer filter stay in sync when UI
  classes change.
- DO add every new user-facing string to all ten locale files (see
  AGENTS.md → Localization).
- DON'T introduce a second visual language for one-off features; extend this
  file first.
- DON'T add unprefixed classes, decorative comments, or non-English
  comments/code.
- DON'T style Steam's own elements globally; scope selectors to our
  classes and to Steam classes only on elements we own
  (`#sp-settings-btn.popup_menu_item`, never bare `.popup_menu_item`).
- DON'T imply Valve affiliation in copy or chrome.

## 9. Changing the design

Any visual change must keep DESIGN.md and the actual stylesheet in sync:
update the token table and component specs in the same change that touches
the CSS, then rebuild (`npm run build`) and eyeball the result on a real
Steam page in both placements of the settings button (account dropdown and
header fallback).
