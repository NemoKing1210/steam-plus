// ==UserScript==
// @name               Steam Plus
// @name:ru            Steam Plus
// @name:zh-CN         Steam Plus
// @name:es            Steam Plus
// @name:pt-BR         Steam Plus
// @name:de            Steam Plus
// @name:fr            Steam Plus
// @name:ja            Steam Plus
// @name:ko            Steam Plus
// @name:pl            Steam Plus
// @namespace          https://github.com/NemoKing1210/steam-plus
// @version            0.36.3
// @author             NemoKing1210
// @description        Improves Steam functionality
// @description:ru     Улучшает функционал Steam
// @description:zh-CN  改善 Steam 的功能
// @description:es     Mejora la funcionalidad de Steam
// @description:pt-BR  Melhora a funcionalidade do Steam
// @description:de     Verbessert die Funktionalität von Steam
// @description:fr     Améliore les fonctionnalités de Steam
// @description:ja     Steam の機能を改善
// @description:ko     Steam 기능 개선
// @description:pl     Poprawia funkcjonalność Steam
// @license            MIT
// @icon               https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/site/src/assets/favicon.svg
// @homepage           https://github.com/NemoKing1210/steam-plus
// @homepageURL        https://github.com/NemoKing1210/steam-plus
// @source             https://github.com/NemoKing1210/steam-plus.git
// @supportURL         https://github.com/NemoKing1210/steam-plus/issues
// @downloadURL        https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/steam-plus.user.js
// @updateURL          https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/steam-plus.user.js
// @match              https://store.steampowered.com/*
// @match              https://steamcommunity.com/*
// @tag                steam
// @tag                translation
// @connect            translate.googleapis.com
// @connect            open.er-api.com
// @connect            cdn.jsdelivr.net
// @connect            store.steampowered.com
// @connect            *
// @grant              GM_addStyle
// @grant              GM_deleteValue
// @grant              GM_getValue
// @grant              GM_info
// @grant              GM_registerMenuCommand
// @grant              GM_setValue
// @grant              GM_xmlhttpRequest
// @run-at             document-idle
// @noframes
// ==/UserScript==

(n=>{if(typeof GM_addStyle=="function"){GM_addStyle(n);return}const e=document.createElement("style");e.textContent=n,document.head.append(e)})(` /* Steam Plus \u2014 design tokens (see DESIGN.md). Every injected color comes from here. */

:root {
  --sp-accent: #66c0f4;
  --sp-accent-soft: #67c1f5;
  --sp-accent-deep: #417a9b;
  --sp-accent-tint: rgba(102, 192, 244, 0.12);
  --sp-accent-tint-strong: rgba(102, 192, 244, 0.2);
  --sp-accent-border: rgba(102, 192, 244, 0.4);
  --sp-accent-ring: rgba(102, 192, 244, 0.28);
  --sp-accent-glow: rgba(102, 192, 244, 0.55);
  --sp-accent-ink: #66c0f4;
  --sp-on-accent: #ffffff;
  --sp-button-text-shadow: 0 1px 1px rgba(0, 0, 0, 0.3);

  --sp-bg-1: #1b2838;
  --sp-bg-2: #16202d;
  --sp-bg-deep: #0e141b;
  --sp-wash: rgba(0, 0, 0, 0.22);
  --sp-wash-strong: rgba(0, 0, 0, 0.35);
  --sp-well: rgba(0, 0, 0, 0.25);
  --sp-well-strong: rgba(8, 13, 21, 0.62);
  --sp-highlight: rgba(255, 255, 255, 0.04);
  --sp-hover: rgba(255, 255, 255, 0.05);

  --sp-text: #c7d5e0;
  --sp-text-strong: #ffffff;
  --sp-text-muted: #8f98a0;
  --sp-text-inverse: #1b2838;

  --sp-field: #316282;
  --sp-field-active: #3d7a9c;
  --sp-field-text: #ffffff;

  --sp-success: #a4d007;
  --sp-success-soft: rgba(164, 208, 7, 0.14);
  --sp-success-border: rgba(164, 208, 7, 0.35);
  --sp-success-2: #53760d;
  --sp-success-glow: rgba(190, 238, 17, 0.35);
  --sp-success-pill-bg: #1b3708;
  --sp-success-pill-fg: #d7e69a;
  --sp-on-success: #0f1419;
  --sp-warning: #e5b04a;
  --sp-warning-soft: rgba(229, 176, 74, 0.14);
  --sp-warning-border: rgba(229, 176, 74, 0.35);
  --sp-warning-glow: rgba(229, 176, 74, 0.4);
  --sp-danger: #d94126;
  --sp-danger-soft: rgba(241, 163, 163, 0.14);
  --sp-danger-border: rgba(241, 163, 163, 0.35);
  --sp-danger-1: #c45c5c;
  --sp-danger-2: #8a3030;
  --sp-danger-ink: #f1a3a3;
  --sp-on-danger: #ffffff;

  --sp-discount-bg: #4c6b22;
  --sp-discount-fg: #beee11;

  --sp-border: #000000;
  --sp-line: rgba(255, 255, 255, 0.1);

  --sp-shadow-soft: rgba(0, 0, 0, 0.45);
  --sp-shadow-strong: rgba(0, 0, 0, 0.65);
  --sp-scrim: rgba(0, 0, 0, 0.72);
  --sp-scrim-strong: rgba(0, 0, 0, 0.9);

  --sp-glass-bg: rgba(27, 40, 56, 0.72);
  --sp-glass-blur: 14px;

  --sp-font: "Motiva Sans", Arial, Helvetica, sans-serif;

  --sp-ghost-1: #3d4450;
  --sp-ghost-2: #2c313a;
}
/* Steam Plus \u2014 injected UI styles (design rules in DESIGN.md; colors in tokens.css).
   Only sp-* classes; Steam-native shells may reuse Steam classes on our own elements. */

/* == Settings entry \u2014 header button ========================================= */
.sp-header-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  margin-right: 8px;
  padding: 0 10px;
  border: none;
  border-radius: 2px;
  background: linear-gradient(to bottom, var(--sp-accent-soft) 5%, var(--sp-accent-deep) 95%);
  color: var(--sp-on-accent);
  font: 700 11px/24px var(--sp-font);
  text-shadow: var(--sp-button-text-shadow);
  box-shadow: 0 0 0 1px var(--sp-wash-strong);
  vertical-align: middle;
  cursor: pointer;
  white-space: nowrap;
  position: relative;
}
.sp-header-btn:hover {
  background: linear-gradient(to bottom, var(--sp-accent-soft) 5%, var(--sp-accent-deep) 95%);
  filter: brightness(1.12);
}
.sp-header-btn.is-open {
  background: linear-gradient(to bottom, var(--sp-success) 5%, var(--sp-success-2) 95%);
  color: var(--sp-on-success);
  text-shadow: none;
}
.sp-header-btn__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--sp-text-muted);
  box-shadow: inset 0 0 0 1px var(--sp-well);
  flex: 0 0 auto;
}
.sp-header-btn__dot.is-on {
  background: var(--sp-success);
  box-shadow: 0 0 6px var(--sp-success-glow);
}

/* == Settings dock ========================================================= */
.sp-panel-dock {
  position: fixed;
  inset: 0;
  z-index: 1000000;
  pointer-events: none;
  font-family: var(--sp-font);
  color: var(--sp-text);
}
.sp-panel-dock[hidden] {
  display: none;
}
.sp-panel [hidden] {
  display: none;
}
html.sp-modal-open,
html.sp-modal-open body {
  overflow: hidden;
  overscroll-behavior: none;
}
html.sp-modal-open body {
  position: fixed;
  left: 0;
  right: 0;
  width: 100%;
}
.sp-panel-dock__panel {
  pointer-events: auto;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  width: var(--sp-settings-panel, 620px);
  max-width: 100vw;
  overflow: hidden;
  background: linear-gradient(180deg, var(--sp-bg-1) 0%, var(--sp-bg-2) 100%);
  border-left: 1px solid var(--sp-border);
  box-shadow: -12px 0 40px var(--sp-shadow-strong);
  color: var(--sp-text);
  font: 12px/1.4 var(--sp-font);
  transform: translateX(calc(100% + 24px));
  transition: transform 280ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.sp-panel-dock.is-open .sp-panel-dock__panel {
  transform: none;
}
.sp-panel-dock.is-full .sp-panel-dock__panel {
  width: 100%;
  max-width: none;
}

html.sp-settings-docked body {
  padding-right: var(--sp-settings-dock, 0px);
  box-sizing: border-box;
  transition: padding-right 280ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
html.sp-settings-docked {
  overflow-x: hidden;
}
html.sp-settings-full,
html.sp-settings-full body {
  overflow: hidden;
}
html.sp-settings-resizing,
html.sp-settings-resizing * {
  cursor: col-resize !important;
  user-select: none !important;
}
html.sp-settings-docked .responsive_page_content,
html.sp-settings-docked .responsive_page_content_overlay,
html.sp-settings-docked .page_content,
html.sp-settings-docked #main,
html.sp-settings-docked .main_content_ctn,
html.sp-settings-docked .home_page_content,
html.sp-settings-docked .apphub_HomeHeaderContent,
html.sp-settings-docked #store_header,
html.sp-settings-docked #global_header {
  min-width: 0;
}

/* Header */
.sp-panel-dock__header {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 12px 10px;
  background:
    radial-gradient(120% 80% at 0% 0%, var(--sp-accent-tint-strong), transparent 55%),
    linear-gradient(90deg, var(--sp-well-strong), var(--sp-bg-1));
  border-bottom: 1px solid var(--sp-border);
  flex-shrink: 0;
  z-index: 2;
}
.sp-panel-dock__brand {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 0 1 auto;
}
.sp-panel__title {
  color: var(--sp-text-strong);
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sp-panel__version {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border-radius: 2px;
  background: var(--sp-accent-tint);
  border: 1px solid var(--sp-accent-border);
  color: var(--sp-accent-ink);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.4;
  white-space: nowrap;
}
.sp-panel-dock__search {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1 1 auto;
  min-width: 0;
  height: 30px;
  border: 1px solid var(--sp-shadow-strong);
  border-radius: 3px;
  background: var(--sp-wash-strong);
  box-shadow: inset 0 1px 0 var(--sp-highlight);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.sp-panel-dock__search:focus-within {
  border-color: var(--sp-accent-glow);
  box-shadow: 0 0 0 1px var(--sp-accent-border);
}
.sp-panel-dock__search-icon {
  display: inline-flex;
  width: 14px;
  height: 14px;
  margin: 0 7px 0 9px;
  color: var(--sp-text-muted);
  flex: 0 0 auto;
}
.sp-panel-dock__search-icon svg {
  width: 100%;
  height: 100%;
}
.sp-panel-dock__search-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--sp-text-strong);
  font: 12px var(--sp-font);
  outline: none;
}
.sp-panel-dock__search-input::placeholder {
  color: var(--sp-text-muted);
}
.sp-panel-dock__search-clear {
  flex: 0 0 auto;
  width: 24px;
  height: 24px;
  margin-right: 3px;
  border: 0;
  border-radius: 2px;
  background: transparent;
  color: var(--sp-text-muted);
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}
.sp-panel-dock__search-clear:hover {
  color: var(--sp-text-strong);
  background: var(--sp-accent-tint);
}
.sp-panel-dock__results {
  position: absolute;
  top: 100%;
  left: 12px;
  right: 12px;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: min(60vh, 460px);
  padding: 6px;
  overflow-y: auto;
  background: linear-gradient(180deg, var(--sp-bg-1) 0%, var(--sp-bg-2) 100%);
  border: 1px solid var(--sp-border);
  border-top: 0;
  border-radius: 0 0 3px 3px;
  box-shadow: 0 18px 40px var(--sp-shadow-strong);
  scrollbar-width: thin;
  scrollbar-color: var(--sp-accent-deep) transparent;
}
.sp-panel-dock__result {
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  padding: 7px 9px;
  appearance: none;
  border: 0;
  border-radius: 2px;
  background: transparent;
  color: var(--sp-text);
  font: 12px/1.35 var(--sp-font);
  text-align: left;
  cursor: pointer;
}
.sp-panel-dock__result.is-active {
  background: var(--sp-accent-tint);
  box-shadow: inset 0 0 0 1px var(--sp-accent-border);
}
.sp-panel-dock__result-text {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}
.sp-panel-dock__result-label {
  color: var(--sp-text-strong);
  font-weight: 700;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-panel-dock__result-crumb {
  flex: 0 1 auto;
  min-width: 0;
  color: var(--sp-text-muted);
  font-size: 10px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-panel-dock__result-hint {
  color: var(--sp-text-muted);
  font-size: 11px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-panel-dock__results-empty {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 14px 12px;
}
.sp-panel-dock__results-empty-hint {
  margin: 0;
  color: var(--sp-text-muted);
  font-size: 11px;
}
.sp-panel-dock .is-found {
  outline: 2px solid var(--sp-accent);
  outline-offset: 2px;
  border-radius: 2px;
  animation: sp-found 1.2s ease-out 1 forwards;
}
@keyframes sp-found {
  from {
    outline-color: var(--sp-accent-ink);
  }
  to {
    outline-color: transparent;
  }
}
.sp-panel__close {
  border: 0;
  background: transparent;
  color: var(--sp-text-muted);
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  padding: 0 4px;
  flex: 0 0 auto;
}
.sp-panel__close:hover {
  color: var(--sp-text-strong);
}
.sp-panel-dock__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 2px;
}
.sp-panel-dock__close:hover {
  background: var(--sp-accent-tint);
}
.sp-panel-dock.is-full .sp-panel-dock__close {
  width: 44px;
  height: 44px;
}

/* Rail + content */
.sp-panel-dock__main {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
}
.sp-panel-dock__rail {
  flex: 0 0 auto;
  width: 172px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px;
  overflow-x: hidden;
  overflow-y: auto;
  border-right: 1px solid var(--sp-border);
  background: var(--sp-wash);
  scrollbar-width: thin;
  scrollbar-color: var(--sp-accent-deep) transparent;
}
.sp-panel-dock__rail-group {
  padding: 10px 8px 4px;
  color: var(--sp-text-muted);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.sp-panel-dock__rail-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  min-height: 32px;
  padding: 6px 9px;
  appearance: none;
  border: 0;
  border-radius: 2px;
  background: transparent;
  color: var(--sp-text);
  font: 12px/1.3 var(--sp-font);
  text-align: left;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.sp-panel-dock__rail-item:hover {
  background: var(--sp-accent-tint);
  color: var(--sp-text-strong);
}
.sp-panel-dock__rail-item[aria-current="true"] {
  background: var(--sp-accent-tint);
  box-shadow: inset 0 0 0 1px var(--sp-accent-border);
  color: var(--sp-text-strong);
}
.sp-panel-dock__rail-item[aria-current="true"]::before {
  content: "";
  position: absolute;
  left: -8px;
  top: 4px;
  bottom: 4px;
  width: 2px;
  border-radius: 1px;
  background: var(--sp-accent);
}
.sp-panel-dock__rail-icon {
  display: inline-flex;
  width: 16px;
  height: 16px;
  flex: 0 0 auto;
  color: var(--sp-accent-ink);
}
.sp-panel-dock__rail-icon svg {
  width: 100%;
  height: 100%;
}
.sp-panel-dock__rail-label {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-panel__tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.1em;
  padding: 1px 5px;
  border-radius: 999px;
  border: 1px solid transparent;
  font: 700 9px/1.3 var(--sp-font);
  letter-spacing: 0.02em;
  flex: 0 0 auto;
}
.sp-panel__tab-badge--low {
  color: var(--sp-accent-ink);
  background: var(--sp-accent-tint);
  border-color: var(--sp-accent-ring);
}
.sp-panel__tab-badge--mid {
  color: var(--sp-warning);
  background: var(--sp-warning-soft);
  border-color: var(--sp-warning-border);
}
.sp-panel__tab-badge--high {
  color: var(--sp-danger-ink);
  background: var(--sp-danger-soft);
  border-color: var(--sp-danger-border);
}
.sp-panel-dock.is-compact .sp-panel-dock__rail {
  width: 60px;
  padding: 8px 6px;
}
.sp-panel-dock.is-compact .sp-panel-dock__rail-item {
  justify-content: center;
  padding: 8px 0;
}
.sp-panel-dock.is-compact .sp-panel-dock__rail-label {
  display: none;
}
.sp-panel-dock.is-compact .sp-panel-dock__rail-group {
  padding: 8px 0 4px;
  font-size: 0;
  text-align: center;
  overflow: hidden;
  white-space: nowrap;
}
.sp-panel-dock.is-compact .sp-panel-dock__rail-group::after {
  content: "";
  display: block;
  height: 1px;
  margin: 0 6px;
  background: var(--sp-line);
}
.sp-panel-dock.is-compact .sp-panel__tab-badge {
  position: absolute;
  top: 1px;
  right: 1px;
  transform: scale(0.82);
}
.sp-panel-dock.is-compact .sp-panel-dock__brand .sp-panel__version {
  display: none;
}
.sp-panel-dock__content {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
}
.sp-panel-dock__head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 14px 10px;
  border-bottom: 1px solid var(--sp-line);
  flex-shrink: 0;
}
.sp-panel-dock__title {
  margin: 0;
  color: var(--sp-text-strong);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.2;
}
.sp-panel-dock__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-left: auto;
}
.sp-panel-dock__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
}
.sp-panel-dock__chip--live {
  color: var(--sp-accent-ink);
  background: var(--sp-accent-tint);
  border: 1px solid var(--sp-accent-ring);
}
.sp-panel-dock__chip--live::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--sp-accent);
  box-shadow: 0 0 6px var(--sp-accent);
  animation: sp-live-pulse 2s ease-in-out infinite;
}
.sp-panel-dock__chip--save {
  color: var(--sp-warning);
  background: var(--sp-warning-soft);
  border: 1px solid var(--sp-warning-border);
}
@keyframes sp-live-pulse {
  50% {
    opacity: 0.35;
  }
}
.sp-panel__body {
  overflow-x: hidden;
  overflow-y: auto;
  flex: 1 1 auto;
  min-height: 0;
  scrollbar-width: thin;
  scrollbar-color: var(--sp-accent-deep) transparent;
}
.sp-panel-dock__pages {
  padding: 12px 12px 8px;
}
.sp-panel-dock__page {
  display: block;
}
.sp-panel-dock__page[hidden] {
  display: none;
}

/* Pinned preview board */
.sp-panel__preview {
  flex-shrink: 0;
  margin: 10px 12px 0;
  padding: 8px 10px 10px;
  border: 1px solid var(--sp-shadow-strong);
  border-radius: 3px;
  background: var(--sp-well);
  box-shadow: inset 0 1px 0 var(--sp-highlight), 0 8px 20px var(--sp-wash-strong);
}
.sp-panel-dock.is-full .sp-panel__preview {
  margin: 12px 24px 0;
}
.sp-panel__preview-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.sp-panel__preview.is-collapsed {
  padding-bottom: 8px;
}
.sp-panel__preview.is-collapsed .sp-panel__preview-head {
  margin-bottom: 0;
}
.sp-panel__preview-title {
  color: var(--sp-accent-ink);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
}
.sp-panel__preview-hint {
  min-width: 0;
  overflow: hidden;
  color: var(--sp-text-muted);
  font-size: 10px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-panel__preview-collapse {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 24px;
  height: 24px;
  margin-left: auto;
  padding: 0;
  border: 0;
  border-radius: 2px;
  background: transparent;
  color: var(--sp-text-muted);
  cursor: pointer;
}
.sp-panel__preview-collapse:hover {
  color: var(--sp-text-strong);
  background: var(--sp-accent-tint);
}
.sp-panel__preview-collapse svg {
  width: 14px;
  height: 14px;
}
.sp-panel__preview-body {
  max-height: 230px;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--sp-accent-deep) transparent;
}
.sp-panel__preview.is-collapsed .sp-panel__preview-body {
  display: none;
}

.sp-preview__stage {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  min-height: 132px;
  padding: 10px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: linear-gradient(180deg, var(--sp-bg-2) 0%, var(--sp-bg-deep) 100%);
}
.sp-preview__store {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.sp-preview__store-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0 6px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-bg-1);
}
.sp-preview__store-brand {
  width: 34px;
  height: 7px;
  border-radius: 2px;
  background: var(--sp-text-muted);
  opacity: 0.7;
}
.sp-preview__store-nav {
  display: flex;
  gap: 4px;
}
.sp-preview__store-nav i {
  display: block;
  width: 14px;
  height: 4px;
  border-radius: 1px;
  background: var(--sp-hover);
}
.sp-preview__store-account {
  width: 10px;
  height: 10px;
  margin-left: 4px;
  border-radius: 50%;
  background: var(--sp-text-muted);
}
.sp-preview__header-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 14px;
  max-width: 72px;
  margin-left: auto;
  padding: 0 6px;
  border-radius: 2px;
  background: linear-gradient(to bottom, var(--sp-accent-soft) 5%, var(--sp-accent-deep) 95%);
  color: var(--sp-on-accent);
  font-size: 8px;
  font-weight: 700;
  line-height: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-shadow: var(--sp-button-text-shadow);
}
.sp-preview__header-dot {
  width: 4px;
  height: 4px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: var(--sp-success);
  box-shadow: 0 0 4px var(--sp-success-glow);
}
.sp-preview__panel {
  display: flex;
  flex: 0 0 128px;
  gap: 6px;
  padding: 6px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: linear-gradient(180deg, var(--sp-bg-1) 0%, var(--sp-bg-2) 100%);
  box-shadow: 0 6px 14px var(--sp-shadow-soft);
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.sp-preview__panel.is-highlighted {
  border-color: var(--sp-accent-ink);
  box-shadow: 0 0 0 1px var(--sp-accent), 0 6px 14px var(--sp-shadow-soft);
}
.sp-preview__rail {
  display: flex;
  flex: 0 0 10px;
  flex-direction: column;
  gap: 3px;
}
.sp-preview__rail i {
  display: block;
  height: 8px;
  border-radius: 1px;
  background: var(--sp-hover);
}
.sp-preview__rail i.is-active {
  background: var(--sp-accent-glow);
}
.sp-preview__panel-body {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.sp-preview__label {
  overflow: hidden;
  color: var(--sp-text-muted);
  font-size: 8px;
  line-height: 1.2;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-preview__select {
  display: block;
  padding: 3px 5px;
  overflow: hidden;
  border: 1px solid var(--sp-shadow-strong);
  border-radius: 2px;
  background: var(--sp-wash-strong);
  color: var(--sp-text-strong);
  font-size: 9px;
  line-height: 1.3;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-preview__toast {
  position: absolute;
  width: 128px;
  padding: 6px 7px 7px;
  border: 1px solid var(--sp-accent-border);
  border-radius: 2px;
  background: var(--sp-bg-1);
  box-shadow: 0 8px 18px var(--sp-shadow-strong);
  transition: border-color 0.12s ease, box-shadow 0.12s ease, opacity 0.12s ease;
}
.sp-preview__toast.is-highlighted {
  border-color: var(--sp-accent-ink);
  box-shadow: 0 0 0 1px var(--sp-accent), 0 8px 18px var(--sp-shadow-strong);
}
.sp-preview__toast.is-off {
  opacity: 0.45;
}
.sp-preview__toast-head {
  display: flex;
  align-items: center;
  gap: 5px;
}
.sp-preview__toast-icon {
  width: 6px;
  height: 6px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: var(--sp-success);
}
.sp-preview__toast-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--sp-text-strong);
  font-size: 9px;
  font-weight: 700;
  line-height: 1.3;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-preview__toast-state {
  flex: 0 0 auto;
  color: var(--sp-text-muted);
  font-size: 7px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.sp-preview__toast-bar {
  display: block;
  height: 2px;
  margin-top: 6px;
  overflow: hidden;
  border-radius: 1px;
  background: var(--sp-hover);
}
.sp-preview__toast-bar i {
  display: block;
  height: 100%;
  background: var(--sp-accent);
  transform-origin: left center;
  animation: sp-preview-toast linear forwards;
}
.sp-preview__toast.is-sticky .sp-preview__toast-bar i {
  animation: none;
  transform: scaleX(1);
}
@keyframes sp-preview-toast {
  from {
    transform: scaleX(1);
  }
  to {
    transform: scaleX(0);
  }
}

.sp-preview.is-off {
  opacity: 0.55;
}
.sp-preview__review.is-highlighted,
.sp-preview__block-row.is-highlighted,
.sp-preview__price-table.is-highlighted,
.sp-preview__map.is-highlighted,
.sp-preview__chip-row.is-highlighted,
.sp-preview__dlc.is-highlighted,
.sp-preview__region-state.is-highlighted,
.sp-preview__region-banner.is-highlighted,
.sp-preview__region-country.is-highlighted,
.sp-preview__note.is-highlighted {
  border-color: var(--sp-accent-ink);
  box-shadow: 0 0 0 1px var(--sp-accent);
}
.sp-preview__note {
  padding: 3px 6px;
  border: 1px dashed var(--sp-warning-glow);
  border-radius: 2px;
  background: var(--sp-warning-soft);
  color: var(--sp-warning);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}

/* Translation board */
.sp-preview--translation {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sp-preview__review {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-wash);
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.sp-preview__text,
.sp-preview__translation {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sp-preview__line {
  display: block;
  height: 5px;
  border-radius: 1px;
  background: var(--sp-hover);
}
.sp-preview__line--translated {
  background: var(--sp-accent-border);
}
.sp-preview__translate-btn {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 5px;
  padding: 3px 7px;
  border: 1px solid var(--sp-accent-border);
  border-radius: 2px;
  background: var(--sp-accent-tint);
  color: var(--sp-accent-ink);
  font: 700 9px/1.3 var(--sp-font);
  white-space: nowrap;
  pointer-events: none;
}
.sp-preview__translate-icon {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1px solid currentColor;
}
.sp-preview__translation {
  padding-left: 7px;
  border-left: 2px solid var(--sp-accent-glow);
}
.sp-preview__review.is-replace .sp-preview__text {
  display: none;
}
.sp-preview__review.is-replace .sp-preview__translate-btn {
  position: absolute;
  top: 6px;
  right: 6px;
}
.sp-preview__review.is-replace .sp-preview__translation {
  padding-right: 54px;
}
.sp-preview__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.sp-preview__meta-chip {
  padding: 1px 6px;
  border: 1px solid var(--sp-line);
  border-radius: 999px;
  background: var(--sp-highlight);
  color: var(--sp-text);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
}
.sp-preview__scopes {
  display: flex;
  flex-wrap: wrap;
  gap: 3px 10px;
}
.sp-preview__scope {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--sp-text-muted);
  font-size: 8px;
  white-space: nowrap;
}
.sp-preview__scope-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--sp-accent);
}
.sp-preview__scope.is-off {
  opacity: 0.35;
}
.sp-preview__scope.is-off .sp-preview__scope-dot {
  background: var(--sp-text-muted);
}

/* Game page board */
.sp-preview__mini-page {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.sp-preview__block-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 6px;
  border: 1px solid var(--sp-shadow-strong);
  border-radius: 2px;
  background: var(--sp-highlight);
  transition: border-color 0.12s ease, box-shadow 0.12s ease, opacity 0.12s ease;
}
.sp-preview__block-eye {
  display: inline-flex;
  flex: 0 0 auto;
  width: 10px;
  height: 10px;
  color: var(--sp-text-muted);
  opacity: 0.55;
}
.sp-preview__block-eye svg {
  width: 100%;
  height: 100%;
}
.sp-preview__eye-off {
  display: none;
}
.sp-preview__block-row.is-hidden .sp-preview__eye-on {
  display: none;
}
.sp-preview__block-row.is-hidden .sp-preview__eye-off {
  display: inline-flex;
}
.sp-preview__block-label {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--sp-text);
  font-size: 9px;
  line-height: 1.3;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-preview__block-body {
  flex: 0 0 64px;
  height: 4px;
  border-radius: 1px;
  background: var(--sp-hover);
}
.sp-preview__block-row.is-hidden {
  background: var(--sp-wash-strong);
}
.sp-preview__block-row.is-hidden .sp-preview__block-label {
  color: var(--sp-text-muted);
  text-decoration: line-through;
}
.sp-preview__block-row.is-hidden .sp-preview__block-body {
  display: none;
}
.sp-preview__block-row.is-hidden .sp-preview__block-eye {
  color: var(--sp-warning);
  opacity: 0.9;
}
.sp-preview__block-row.is-compact .sp-preview__block-body {
  flex-basis: 24px;
  height: 3px;
  opacity: 0.5;
}

/* Prices board */
.sp-preview--prices {
  display: flex;
  gap: 8px;
}
.sp-preview__price-table {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-wash);
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.sp-preview__price-head {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 7px;
  border-bottom: 1px solid var(--sp-line);
  background: var(--sp-highlight);
}
.sp-preview__price-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--sp-text-strong);
  font-size: 9px;
  font-weight: 700;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-preview__chevron {
  flex: 0 0 auto;
  width: 5px;
  height: 5px;
  border-right: 1px solid var(--sp-text-muted);
  border-bottom: 1px solid var(--sp-text-muted);
  transform: rotate(45deg) translateY(-1px);
}
.sp-preview__price-table.is-collapsed .sp-preview__chevron {
  transform: rotate(-45deg);
}
.sp-preview__price-table.is-collapsed .sp-preview__price-body {
  display: none;
}
.sp-preview__price-body {
  display: flex;
  flex-direction: column;
}
.sp-preview__price-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 7px;
  font-size: 9px;
  line-height: 1.25;
}
.sp-preview__price-row + .sp-preview__price-row {
  border-top: 1px solid var(--sp-line);
}
.sp-preview__price-row.is-home {
  background: var(--sp-accent-tint);
}
.sp-preview__price-row.is-cheapest .sp-preview__price-final {
  color: var(--sp-success);
}
.sp-preview__region {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--sp-text);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-preview__price {
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  align-items: flex-end;
}
.sp-preview__price-original {
  color: var(--sp-text-muted);
  font-size: 8px;
  text-decoration: line-through;
}
.sp-preview__price-final {
  color: var(--sp-text-strong);
  font-weight: 700;
}
.sp-preview__price-converted {
  color: var(--sp-text-muted);
  font-size: 8px;
}
.sp-preview__badge {
  flex: 0 0 auto;
  padding: 0 4px;
  border-radius: 1px;
  background: var(--sp-discount-bg);
  color: var(--sp-discount-fg);
  font-size: 8px;
  font-weight: 700;
}
.sp-preview__save {
  flex: 0 0 auto;
  min-width: 28px;
  color: var(--sp-success);
  font-size: 8px;
  text-align: right;
}
.sp-preview__price-side {
  display: flex;
  flex: 0 0 96px;
  flex-direction: column;
  gap: 6px;
}
.sp-preview__map {
  display: grid;
  grid-template-columns: 1fr 34px;
  grid-template-rows: 1fr 1fr;
  gap: 3px;
  padding: 4px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-wash);
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.sp-preview__zone {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-height: 22px;
  padding: 3px;
  border: 1px dashed var(--sp-line);
  border-radius: 1px;
}
.sp-preview__zone[data-zone="purchase"] {
  grid-column: 1;
  grid-row: 1;
}
.sp-preview__zone[data-zone="sidebar"] {
  grid-column: 2;
  grid-row: 1 / span 2;
}
.sp-preview__zone[data-zone="description"] {
  grid-column: 1;
  grid-row: 2;
}
.sp-preview__zone-label {
  overflow: hidden;
  color: var(--sp-text-muted);
  font-size: 7px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-preview__marker {
  display: block;
  height: 14px;
  border: 1px solid var(--sp-accent-glow);
  border-radius: 1px;
  background:
    linear-gradient(var(--sp-accent-border), var(--sp-accent-border)) 3px 4px / 60% 1px no-repeat,
    linear-gradient(var(--sp-accent-border), var(--sp-accent-border)) 3px 7px / 40% 1px no-repeat,
    var(--sp-accent-tint);
}

/* Links board */
.sp-preview--links {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sp-preview__chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 6px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-wash);
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.sp-preview__chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  padding: 2px 5px 2px 2px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-bg-1);
  color: var(--sp-text);
  font-size: 9px;
  line-height: 1.3;
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.sp-preview__chip.is-highlighted {
  border-color: var(--sp-accent-ink);
  box-shadow: 0 0 0 1px var(--sp-accent);
}
.sp-preview__chip.is-invalid {
  border-style: dashed;
  color: var(--sp-text-muted);
  opacity: 0.8;
}
.sp-preview__chip-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
  overflow: hidden;
  border-radius: 1px;
  background: var(--sp-highlight);
}
.sp-preview__chip-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.sp-preview__chip-letter {
  color: var(--sp-accent-ink);
  font-size: 8px;
  font-weight: 700;
}
.sp-preview__chip-name {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-preview__chip-out {
  flex: 0 0 auto;
  color: var(--sp-accent-ink);
  font-size: 9px;
  line-height: 1;
}
.sp-preview__empty {
  color: var(--sp-text-muted);
  font-size: 9px;
}

/* Add-ons board */
.sp-preview__dlc {
  overflow: hidden;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-wash);
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.sp-preview__dlc-head {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 7px;
  border-bottom: 1px solid var(--sp-line);
  background: var(--sp-highlight);
}
.sp-preview__dlc-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--sp-text-strong);
  font-size: 9px;
  font-weight: 700;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-preview__dlc-pill {
  flex: 0 0 auto;
  padding: 0 4px;
  border-radius: 8px;
  background: var(--sp-accent-tint);
  color: var(--sp-accent-ink);
  font-size: 8px;
  font-weight: 700;
  white-space: nowrap;
}
.sp-preview__dlc.is-collapsed .sp-preview__dlc-body {
  display: none;
}
.sp-preview__dlc.is-collapsed .sp-preview__chevron {
  transform: rotate(-45deg);
}
.sp-preview__dlc-body {
  display: flex;
  flex-direction: column;
}
.sp-preview__dlc-row {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 7px;
  font-size: 9px;
  line-height: 1.25;
}
.sp-preview__dlc-row + .sp-preview__dlc-row {
  border-top: 1px solid var(--sp-line);
}
.sp-preview__dlc-capsule {
  flex: 0 0 auto;
  width: 28px;
  height: 13px;
  border-radius: 1px;
  background: linear-gradient(135deg, var(--sp-bg-2) 0%, var(--sp-accent-deep) 100%);
  opacity: 0.8;
}
.sp-preview__dlc-name {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--sp-text);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-preview__dlc-price {
  flex: 0 0 auto;
  color: var(--sp-text-strong);
  font-size: 8px;
  font-weight: 700;
}
.sp-preview__dlc-owned {
  flex: 0 0 auto;
  padding: 0 3px;
  border-radius: 1px;
  background: var(--sp-success-soft);
  color: var(--sp-success);
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.sp-preview__dlc-date {
  flex: 0 0 auto;
  color: var(--sp-text-muted);
  font-size: 8px;
}

/* Region board */
.sp-preview--region {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sp-preview__region-page {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 112px;
  padding: 8px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: linear-gradient(180deg, var(--sp-bg-2) 0%, var(--sp-bg-deep) 100%);
}
.sp-preview__region-banner {
  padding: 5px 6px;
  border-left: 2px solid var(--sp-warning);
  border-radius: 1px;
  background: var(--sp-warning-soft);
}
.sp-preview__region-badge {
  display: block;
  color: var(--sp-warning);
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.sp-preview__region-title {
  display: block;
  margin-top: 2px;
  color: var(--sp-text-strong);
  font-size: 9px;
  font-weight: 700;
  line-height: 1.3;
}
.sp-preview__region-body {
  display: block;
  margin-top: 1px;
  color: var(--sp-text-muted);
  font-size: 8px;
  line-height: 1.3;
}
.sp-preview__region-state {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  padding: 1px;
  border: 1px dashed transparent;
  border-radius: 2px;
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.sp-preview__offer {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 5px;
  padding: 7px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-well);
}
.sp-preview__offer-text {
  margin: 0;
  color: var(--sp-text);
  font-size: 9px;
  line-height: 1.35;
}
.sp-preview__region-btn {
  align-self: flex-start;
  padding: 2px 7px;
  border-radius: 2px;
  background: linear-gradient(to bottom, var(--sp-accent-soft) 5%, var(--sp-accent-deep) 95%);
  color: var(--sp-on-accent);
  font-size: 8px;
  font-weight: 700;
  text-shadow: var(--sp-button-text-shadow);
}
.sp-preview__loader {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--sp-text-muted);
  font-size: 9px;
  line-height: 1.35;
}
.sp-preview__spinner {
  flex: 0 0 auto;
  width: 12px;
  height: 12px;
  border: 2px solid var(--sp-line);
  border-top-color: var(--sp-accent-ink);
  border-radius: 50%;
  animation: sp-preview-spin 0.9s linear infinite;
}
@keyframes sp-preview-spin {
  to {
    transform: rotate(360deg);
  }
}
.sp-preview--region.is-auto .sp-preview__offer {
  display: none;
}
.sp-preview--region.is-manual .sp-preview__loader {
  display: none;
}
.sp-preview__region-country {
  display: inline-flex;
  align-self: flex-end;
  align-items: center;
  gap: 3px;
  padding: 1px 5px;
  border: 1px solid var(--sp-border);
  border-radius: 8px;
  background: var(--sp-wash-strong);
  color: var(--sp-text);
  font-size: 8px;
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.sp-preview__region-country-icon {
  display: inline-flex;
  width: 9px;
  height: 9px;
  color: var(--sp-accent-ink);
}
.sp-preview__region-country-icon svg {
  width: 100%;
  height: 100%;
}

/* Footer */
.sp-panel__footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px 12px;
  border-top: 1px solid var(--sp-border);
  background: var(--sp-wash);
  flex-shrink: 0;
}
.sp-panel-dock__status {
  color: var(--sp-text-muted);
  font-size: 11px;
  line-height: 1.35;
}
.sp-panel-dock__status.is-dirty {
  color: var(--sp-warning);
}
.sp-panel__footer-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}
.sp-panel-dock.is-full .sp-panel-dock__footer .sp-button {
  min-height: 44px;
}
.sp-panel-dock.is-full .sp-panel-dock__footer-actions {
  flex-wrap: nowrap;
}

/* Resizer */
.sp-panel-dock__resizer {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 5;
  width: 6px;
  transform: translateX(-3px);
  cursor: col-resize;
  touch-action: none;
}
.sp-panel-dock__resizer::after {
  content: "";
  position: absolute;
  left: 2px;
  top: 50%;
  width: 2px;
  height: 48px;
  border-radius: 2px;
  background: var(--sp-hover);
  transform: translateY(-50%);
  opacity: 0;
  transition: opacity 0.15s ease;
}
.sp-panel-dock__resizer:hover::after,
.sp-panel-dock__resizer:focus-visible::after,
html.sp-settings-resizing .sp-panel-dock__resizer::after {
  opacity: 1;
}
.sp-panel-dock.is-full .sp-panel-dock__resizer {
  display: none;
}

.sp-live-spotlight {
  outline: 2px solid var(--sp-accent) !important;
  outline-offset: 4px !important;
  box-shadow: 0 0 0 6px var(--sp-accent-tint), 0 0 26px var(--sp-accent-tint-strong) !important;
  scroll-margin-block: 96px;
  transition: outline-color 0.12s ease, box-shadow 0.12s ease;
}
.sp-live-spotlight--revealed {
  outline-color: var(--sp-warning) !important;
  box-shadow: 0 0 0 6px var(--sp-warning-soft), 0 0 26px var(--sp-warning-soft) !important;
}
.sp-live-spotlight__scrim {
  position: fixed;
  inset: 0;
  z-index: 999998;
  pointer-events: none;
  background: var(--sp-well-strong);
  -webkit-backdrop-filter: blur(4px) saturate(0.88);
  backdrop-filter: blur(4px) saturate(0.88);
  transition: opacity 0.12s ease;
}
.sp-live-spotlight__tag {
  position: fixed;
  z-index: 999999;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  max-width: min(360px, calc(100vw - 16px));
  padding: 5px 9px;
  border: 1px solid var(--sp-accent-glow);
  border-radius: 2px;
  background: linear-gradient(180deg, var(--sp-bg-1) 0%, var(--sp-bg-2) 100%);
  box-shadow: 0 6px 18px var(--sp-shadow-strong), inset 0 1px 0 var(--sp-highlight);
  color: var(--sp-text-strong);
  font: 700 11px/1.3 var(--sp-font);
  pointer-events: none;
  white-space: nowrap;
}
.sp-live-spotlight__tag-label {
  overflow: hidden;
  text-overflow: ellipsis;
}
.sp-live-spotlight__tag-state {
  padding: 1px 6px;
  border-radius: 2px;
  background: var(--sp-warning-soft);
  color: var(--sp-warning);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

/* == Sections / fields ====================================================== */
.sp-panel__section {
  margin: 0 0 10px;
  padding: 12px 14px;
  background: var(--sp-wash);
  border: 1px solid var(--sp-shadow-strong);
  box-shadow: inset 0 1px 0 var(--sp-highlight);
  border-radius: 3px;
}
.sp-panel__section:last-child {
  margin-bottom: 4px;
}
.sp-panel__section > * + * {
  margin-top: 10px;
}
.sp-panel__section-title {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 0 0 8px;
  color: var(--sp-accent-ink);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.sp-panel__section-icon {
  display: inline-flex;
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
  color: var(--sp-accent-ink);
}
.sp-panel__section-icon svg {
  width: 100%;
  height: 100%;
}
.sp-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 8px;
}
.sp-field:last-child {
  margin-bottom: 0;
}
.sp-field > .sp-hint {
  margin: 0;
}
.sp-field__label {
  color: var(--sp-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 10px;
  font-weight: 700;
}
.sp-hint {
  margin: 6px 0 0;
  color: var(--sp-text-muted);
  font-size: 11px;
  line-height: 1.45;
}
.sp-toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.sp-toggle-row__meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.sp-field__label-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.sp-save-chip {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  padding: 1px 6px;
  border: 1px solid var(--sp-warning-border);
  border-radius: 999px;
  background: var(--sp-warning-soft);
  color: var(--sp-warning);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 1.5;
  text-transform: uppercase;
  white-space: nowrap;
  cursor: help;
}
.sp-panel__section-title .sp-save-chip {
  margin-left: auto;
}

/* == Switch ================================================================= */
.sp-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
}
.sp-switch input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  pointer-events: none;
}
.sp-switch__track {
  position: relative;
  box-sizing: border-box;
  width: 34px;
  height: 18px;
  flex: 0 0 auto;
  border-radius: 9px;
  background: var(--sp-bg-deep);
  border: 1px solid var(--sp-border);
  box-shadow: inset 0 1px 2px var(--sp-shadow-soft);
  transition: background 0.15s ease;
  cursor: pointer;
}
.sp-switch__track::after {
  content: '';
  position: absolute;
  top: 1px;
  left: 1px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--sp-text-muted);
  transition: transform 0.15s ease, background 0.15s ease;
}
.sp-switch:hover .sp-switch__track {
  filter: brightness(1.12);
}
.sp-switch input:checked + .sp-switch__track {
  background: linear-gradient(to bottom, var(--sp-accent-soft), var(--sp-accent-deep));
  box-shadow:
    inset 0 1px 2px var(--sp-shadow-soft),
    0 0 8px var(--sp-accent-border);
}
.sp-switch input:checked + .sp-switch__track::after {
  transform: translateX(16px);
  background: var(--sp-text-strong);
}
.sp-switch__label {
  color: var(--sp-text);
  font-size: 13px;
}
.sp-pill {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  padding: 2px 7px;
  border-radius: 2px;
  background: var(--sp-bg-deep);
  color: var(--sp-text-muted);
  border: 1px solid var(--sp-border);
  flex: 0 0 auto;
}
.sp-pill.is-on {
  color: var(--sp-success-pill-fg);
  background: var(--sp-success-pill-bg);
  border-color: var(--sp-success-2);
}

/* == Select ================================================================= */
.sp-select {
  height: 30px;
  padding: 0 8px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-field);
  color: var(--sp-text-strong);
  box-shadow: inset 0 0 0 1px var(--sp-highlight);
  outline: none;
  font: 500 12px/28px var(--sp-font);
  min-width: 160px;
}
.sp-select:focus {
  background: var(--sp-field-active);
  box-shadow: 0 0 0 1px var(--sp-accent);
}
.sp-select--block {
  width: 100%;
}

/* == Segmented control ====================================================== */
.sp-segmented {
  position: relative;
  display: flex;
  align-self: stretch;
  width: 100%;
  border: 1px solid var(--sp-border);
  border-radius: 3px;
  background: var(--sp-bg-deep);
  box-shadow: inset 0 1px 2px var(--sp-wash-strong);
  padding: 2px;
}
.sp-segmented__thumb {
  position: absolute;
  top: 2px;
  bottom: 2px;
  left: 0;
  width: 0;
  border-radius: 2px;
  background: var(--sp-accent-tint-strong);
  box-shadow:
    inset 0 0 0 1px var(--sp-accent),
    0 0 8px var(--sp-accent-tint-strong);
  transition: transform 0.2s ease, width 0.2s ease;
  pointer-events: none;
}
.sp-segmented__option {
  position: relative;
  z-index: 1;
  flex: 1 1 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  appearance: none;
  border: none;
  background: transparent;
  color: var(--sp-text-muted);
  font: 500 12px/30px var(--sp-font);
  padding: 0 10px;
  border-radius: 2px;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.15s ease, transform 0.1s ease;
}
.sp-segmented__option:hover {
  color: var(--sp-text-strong);
}
.sp-segmented__option:active {
  transform: scale(0.97);
}
.sp-segmented__option--active {
  color: var(--sp-text-strong);
  text-shadow: 0 0 8px var(--sp-accent-glow);
}
.sp-segmented__icon {
  display: inline-flex;
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
}
.sp-segmented__icon svg {
  width: 100%;
  height: 100%;
}

/* == Switch grid (scopes) ===================================================== */
.sp-switch-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px 16px;
}

/* == Buttons ================================================================ */
.sp-button {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 28px;
  padding: 0 12px;
  border: none;
  border-radius: 2px;
  cursor: pointer;
  color: var(--sp-on-accent);
  font: 700 12px/28px var(--sp-font);
  background: linear-gradient(to bottom, var(--sp-accent-soft) 5%, var(--sp-accent-deep) 95%);
  text-shadow: var(--sp-button-text-shadow);
  box-shadow: 0 0 0 1px var(--sp-wash-strong);
  text-decoration: none;
}
.sp-button:hover {
  filter: brightness(1.08);
}
.sp-button--secondary,
.sp-button--ghost {
  background: linear-gradient(to bottom, var(--sp-ghost-1) 5%, var(--sp-ghost-2) 95%);
  color: var(--sp-text-strong);
  text-shadow: none;
}
.sp-button--green {
  background: linear-gradient(to bottom, var(--sp-success) 5%, var(--sp-success-2) 95%);
  color: var(--sp-on-success);
  text-shadow: none;
}
.sp-button--danger {
  background: linear-gradient(to bottom, var(--sp-danger) 5%, var(--sp-danger-2) 95%);
  color: var(--sp-on-danger);
  text-shadow: none;
}

/* == Cache tab ============================================================== */
.sp-cache-meter {
  margin: 8px 0 0;
}
.sp-cache-meter__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}
.sp-cache-meter__pct-value {
  font-size: 28px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.03em;
  line-height: 1;
}
.sp-cache-meter__pct--low .sp-cache-meter__pct-value {
  color: var(--sp-accent-ink);
}
.sp-cache-meter__pct--mid .sp-cache-meter__pct-value {
  color: var(--sp-warning);
}
.sp-cache-meter__pct--high .sp-cache-meter__pct-value {
  color: var(--sp-danger-ink);
}
.sp-cache-meter__used-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  flex: 0 0 auto;
  padding-bottom: 2px;
  text-align: right;
}
.sp-cache-meter__used {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--sp-text-muted);
}
.sp-cache-meter__bar {
  display: flex;
  height: 14px;
  border-radius: 3px;
  overflow: hidden;
  background: var(--sp-highlight);
  border: 1px solid var(--sp-shadow-strong);
  box-shadow: inset 0 1px 0 var(--sp-highlight);
}
.sp-cache-meter__seg {
  display: block;
  height: 100%;
  min-width: 0;
}
.sp-cache-meter__seg--p0 {
  background: linear-gradient(180deg, var(--sp-accent-soft) 0%, var(--sp-accent) 100%);
}
.sp-cache-meter__seg--p1 {
  background: linear-gradient(180deg, var(--sp-text) 0%, var(--sp-text-muted) 100%);
}
.sp-cache-meter__seg--p2 {
  background: linear-gradient(180deg, var(--sp-success-pill-fg) 0%, var(--sp-success) 100%);
}
.sp-cache-meter__seg--free {
  background: transparent;
}
.sp-cache-meter__legend {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: grid;
  gap: 6px;
  font-size: 12px;
  color: var(--sp-text-muted);
  font-variant-numeric: tabular-nums;
}
.sp-cache-meter__row {
  display: grid;
  grid-template-columns: 10px minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.sp-cache-meter__name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--sp-text);
  font-weight: 500;
}
.sp-cache-meter__meta {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex: 0 0 auto;
  white-space: nowrap;
}
.sp-cache-meter__count {
  color: var(--sp-text-muted);
}
.sp-cache-meter__size {
  color: var(--sp-text);
  font-weight: 600;
  min-width: 4.5em;
  text-align: right;
}
.sp-cache-meter__swatch {
  width: 10px;
  height: 10px;
  border-radius: 2px;
  flex: 0 0 auto;
  box-shadow: inset 0 0 0 1px var(--sp-well);
}
.sp-cache-meter__swatch--p0 {
  background: var(--sp-accent);
}
.sp-cache-meter__swatch--p1 {
  background: var(--sp-text-muted);
}
.sp-cache-meter__swatch--p2 {
  background: var(--sp-success);
}
.sp-cache-meter__swatch--free {
  background: var(--sp-hover);
  border: 1px solid var(--sp-line);
  box-shadow: none;
}
.sp-cache-list {
  margin-top: 8px;
  max-height: 220px;
  overflow: auto;
  border: 1px solid var(--sp-shadow-strong);
  border-radius: 3px;
  background: var(--sp-wash);
  scrollbar-width: thin;
  scrollbar-color: var(--sp-accent-deep) transparent;
}
.sp-cache-list__empty {
  padding: 14px 12px;
  color: var(--sp-text-muted);
  font-size: 12px;
  text-align: center;
}
.sp-cache-list__more {
  padding: 8px 10px;
  color: var(--sp-text-muted);
  font-size: 11px;
  text-align: center;
  border-top: 1px solid var(--sp-wash-strong);
}
.sp-cache-list__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--sp-wash-strong);
}
.sp-cache-list__item:last-child {
  border-bottom: 0;
}
.sp-cache-list__item:hover {
  background: var(--sp-accent-tint);
}
.sp-cache-list__main {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1 1 auto;
}
.sp-cache-list__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--sp-text);
  font-size: 12px;
}
.sp-cache-list__meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  color: var(--sp-text-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.sp-cache-list__remove {
  min-width: 28px;
  min-height: 0;
  padding: 2px 8px;
  font-size: 14px;
  line-height: 1.2;
}
.sp-cache-collapser__toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 4px 0;
  border: 0;
  background: transparent;
  color: var(--sp-text);
  font: 700 11px/1.4 var(--sp-font);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  text-align: left;
  cursor: pointer;
}
.sp-cache-collapser__toggle:hover {
  color: var(--sp-text-strong);
}
.sp-cache-collapser__chevron {
  color: var(--sp-accent-ink);
  font-size: 12px;
  line-height: 1;
  transition: transform 0.15s ease;
}
.sp-cache-collapser__toggle[aria-expanded="true"] .sp-cache-collapser__chevron {
  transform: rotate(90deg);
}
.sp-cache-collapser__count {
  margin-left: auto;
  color: var(--sp-text-muted);
  font-weight: 400;
  letter-spacing: 0;
  text-transform: none;
}
.sp-cache-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 8px;
}
.sp-cache-status {
  margin: 8px 0 0;
  min-height: 14px;
  color: var(--sp-success);
  font-size: 11px;
}

/* == Toasts ================================================================ */
.sp-toasts {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 1000003;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(340px, calc(100vw - 32px));
  pointer-events: none;
  font-family: var(--sp-font);
}
.sp-toasts--top-right {
  top: 16px;
  bottom: auto;
}
.sp-toasts--top-left {
  top: 16px;
  bottom: auto;
  left: 16px;
  right: auto;
}
.sp-toasts--bottom-left {
  left: 16px;
  right: auto;
}
.sp-toasts--top-left .sp-toast,
.sp-toasts--bottom-left .sp-toast {
  animation-name: sp-toast-in-left;
}
.sp-toasts--top-left .sp-toast--leaving,
.sp-toasts--bottom-left .sp-toast--leaving {
  transform: translateX(-24px);
}
@keyframes sp-toast-in-left {
  from {
    opacity: 0;
    transform: translateX(-24px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
.sp-toast {
  position: relative;
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 10px 12px 12px;
  overflow: hidden;
  background: linear-gradient(180deg, var(--sp-bg-1) 0%, var(--sp-bg-2) 100%);
  border: 1px solid var(--sp-border);
  border-radius: 3px;
  box-shadow:
    0 8px 24px var(--sp-shadow-strong),
    inset 0 1px 0 var(--sp-highlight);
  color: var(--sp-text);
  font: 12px/1.4 var(--sp-font);
  pointer-events: auto;
  animation: sp-toast-in 0.2s ease-out;
}
.sp-toast--leaving {
  opacity: 0;
  transform: translateX(24px);
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.sp-toast--clickable {
  cursor: pointer;
}
@keyframes sp-toast-in {
  from {
    opacity: 0;
    transform: translateX(24px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
.sp-toast__icon {
  display: inline-flex;
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  margin-top: 1px;
}
.sp-toast__icon svg {
  width: 100%;
  height: 100%;
}
.sp-toast__icon--info {
  color: var(--sp-accent-ink);
}
.sp-toast__icon--success {
  color: var(--sp-success);
}
.sp-toast__icon--warning {
  color: var(--sp-warning);
}
.sp-toast__icon--error {
  color: var(--sp-danger);
}
.sp-toast__body {
  flex: 1 1 auto;
  min-width: 0;
}
.sp-toast__title {
  color: var(--sp-text-strong);
  font-size: 13px;
  font-weight: 700;
}
.sp-toast__message {
  margin-top: 2px;
  color: var(--sp-text-muted);
  font-size: 12px;
  line-height: 1.45;
}
.sp-toast__actions {
  display: flex;
  gap: 8px;
  margin-top: 8px;
  flex-wrap: wrap;
}
.sp-toast__action {
  appearance: none;
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 0 10px;
  border: none;
  border-radius: 2px;
  cursor: pointer;
  color: var(--sp-on-accent);
  font: 700 11px/24px var(--sp-font);
  background: linear-gradient(to bottom, var(--sp-accent-soft) 5%, var(--sp-accent-deep) 95%);
  text-shadow: var(--sp-button-text-shadow);
  box-shadow: 0 0 0 1px var(--sp-wash-strong);
}
.sp-toast__action:hover {
  filter: brightness(1.08);
}
.sp-toast__action--ghost {
  background: linear-gradient(to bottom, var(--sp-ghost-1) 5%, var(--sp-ghost-2) 95%);
  color: var(--sp-text-strong);
  text-shadow: none;
}
.sp-toast__action--danger {
  background: linear-gradient(to bottom, var(--sp-danger) 5%, var(--sp-danger-2) 95%);
  color: var(--sp-on-danger);
  text-shadow: none;
}
.sp-toast__close {
  flex: 0 0 auto;
  border: 0;
  background: transparent;
  color: var(--sp-text-muted);
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 0 0 0 4px;
}
.sp-toast__close:hover {
  color: var(--sp-text-strong);
}
.sp-toast__progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--sp-highlight);
}
.sp-toast__progress span {
  display: block;
  height: 100%;
  width: 100%;
  background: var(--sp-accent);
  transform-origin: left center;
  animation-name: sp-toast-progress;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}
.sp-toast--success .sp-toast__progress span {
  background: var(--sp-success);
}
.sp-toast--warning .sp-toast__progress span {
  background: var(--sp-warning);
}
.sp-toast--error .sp-toast__progress span {
  background: var(--sp-danger);
}
.sp-toast:hover .sp-toast__progress span {
  animation-play-state: paused;
}
@keyframes sp-toast-progress {
  from {
    transform: scaleX(1);
  }
  to {
    transform: scaleX(0);
  }
}

/* == Confirm dialog ========================================================= */
.sp-confirm-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000002;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  box-sizing: border-box;
  background: var(--sp-shadow-strong);
  font-family: var(--sp-font);
  color: var(--sp-text);
}
.sp-confirm {
  width: min(400px, 100%);
  padding: 14px 14px 12px;
  background: linear-gradient(180deg, var(--sp-bg-1) 0%, var(--sp-bg-2) 100%);
  border: 1px solid var(--sp-border);
  border-radius: 3px;
  box-shadow:
    0 16px 48px var(--sp-shadow-strong),
    inset 0 1px 0 var(--sp-highlight);
  font: 12px/1.4 var(--sp-font);
  animation: sp-confirm-in 0.15s ease-out;
}
@keyframes sp-confirm-in {
  from {
    opacity: 0;
    transform: scale(0.96) translateY(4px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
.sp-confirm__title {
  color: var(--sp-text-strong);
  font-size: 14px;
  font-weight: 700;
}
.sp-confirm__message {
  margin-top: 8px;
  color: var(--sp-text);
  font-size: 12px;
  line-height: 1.5;
}
.sp-confirm__actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 14px;
}

/* == Image viewer =========================================================== */
.sp-viewer-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000001;
  display: flex;
  font: 12px/1.4 var(--sp-font);
  color: var(--sp-text);
  background: var(--sp-scrim-strong);
}
.sp-viewer-overlay[hidden] {
  display: none;
}
.sp-viewer {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  outline: none;
}
.sp-viewer__bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: var(--sp-shadow-strong);
  border-bottom: 1px solid var(--sp-border);
}
.sp-viewer__meta {
  display: flex;
  align-items: baseline;
  gap: 10px;
  min-width: 0;
}
.sp-viewer__title {
  overflow: hidden;
  color: var(--sp-text-strong);
  font-size: 13px;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sp-viewer__counter {
  color: var(--sp-text-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.sp-viewer__tools {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
}
.sp-viewer__tool {
  appearance: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: linear-gradient(180deg, var(--sp-ghost-1), var(--sp-ghost-2));
  color: var(--sp-text);
  font: 700 14px/1 var(--sp-font);
  cursor: pointer;
}
.sp-viewer__tool:hover {
  color: var(--sp-text-strong);
  border-color: var(--sp-accent-ink);
}
.sp-viewer__tool--close:hover {
  color: var(--sp-text-strong);
  background: linear-gradient(180deg, var(--sp-danger-1), var(--sp-danger-2));
  border-color: var(--sp-border);
}
.sp-viewer__sep {
  width: 1px;
  height: 18px;
  background: var(--sp-line);
}
.sp-viewer__stage {
  position: relative;
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  justify-content: center;
  min-height: 0;
  overflow: hidden;
  cursor: grab;
  touch-action: none;
}
.sp-viewer.is-dragging .sp-viewer__stage {
  cursor: grabbing;
}
.sp-viewer__image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
  transition: transform 0.12s ease-out;
}
.sp-viewer.is-dragging .sp-viewer__image {
  transition: none;
}
.sp-viewer__image.is-loading {
  opacity: 0.35;
}
.sp-viewer__nav {
  position: absolute;
  top: 50%;
  width: 44px;
  height: 72px;
  padding: 0;
  transform: translateY(-50%);
  appearance: none;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-shadow-soft);
  color: var(--sp-text);
  font: 700 24px/1 var(--sp-font);
  cursor: pointer;
}
.sp-viewer__nav[hidden] {
  display: none;
}
.sp-viewer__nav:hover {
  color: var(--sp-text-strong);
  border-color: var(--sp-accent-ink);
}
.sp-viewer__nav:disabled {
  opacity: 0.35;
  cursor: default;
}
.sp-viewer__nav--prev {
  left: 12px;
}
.sp-viewer__nav--next {
  right: 12px;
}
.sp-viewer__spinner {
  position: absolute;
  box-sizing: border-box;
  width: 22px;
  height: 22px;
  border: 2px solid var(--sp-accent-ring);
  border-top-color: var(--sp-accent-ink);
  border-radius: 50%;
  animation: sp-spin 0.7s linear infinite;
}
.sp-viewer__spinner[hidden] {
  display: none;
}
.sp-viewer__status {
  position: absolute;
  max-width: 80%;
  margin: 0;
  padding: 8px 12px;
  border: 1px solid var(--sp-border);
  border-left: 3px solid var(--sp-danger-1);
  border-radius: 0 3px 3px 0;
  background: var(--sp-shadow-strong);
  color: var(--sp-text);
}
.sp-viewer__status[hidden] {
  display: none;
}
.sp-viewer__thumbs {
  display: flex;
  flex: 0 0 auto;
  gap: 8px;
  padding: 8px 12px;
  overflow-x: auto;
  background: var(--sp-shadow-strong);
  border-top: 1px solid var(--sp-border);
  scrollbar-color: var(--sp-accent-deep) transparent;
}
.sp-viewer__thumbs[hidden] {
  display: none;
}
.sp-viewer__thumb {
  flex: 0 0 auto;
  width: 92px;
  height: 35px;
  padding: 0;
  overflow: hidden;
  appearance: none;
  border: 2px solid transparent;
  border-radius: 2px;
  background: var(--sp-bg-deep);
  cursor: pointer;
}
.sp-viewer__thumb:hover {
  border-color: var(--sp-accent-soft);
}
.sp-viewer__thumb.is-active {
  border-color: var(--sp-accent-ink);
}
.sp-viewer__thumb-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.sp-viewer__hint {
  margin: 0;
  padding: 6px 12px 8px;
  color: var(--sp-text-muted);
  font-size: 11px;
  text-align: center;
  background: var(--sp-shadow-strong);
}

/* == About tab ============================================================== */
.sp-about {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 2px 2px 4px;
}
.sp-about__hero {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.sp-about__name {
  color: var(--sp-text-strong);
  font-size: 15px;
  font-weight: 700;
}
.sp-about__blurb {
  margin: 0;
  color: var(--sp-text);
  font-size: 12px;
  line-height: 1.5;
}
.sp-about__author {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid var(--sp-border);
  border-radius: 3px;
  background: var(--sp-well);
  box-shadow: inset 0 1px 0 var(--sp-highlight);
  text-decoration: none;
}
.sp-about__author:hover {
  background: var(--sp-accent-tint);
}
.sp-about__author-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.sp-about__author-name {
  color: var(--sp-text-strong);
  font-size: 13px;
  font-weight: 700;
  line-height: 1.2;
}
.sp-about__author:hover .sp-about__author-name {
  color: var(--sp-accent-ink);
}
.sp-about__author-sub {
  color: var(--sp-text-muted);
  font-size: 11px;
  line-height: 1.3;
}
.sp-about__actions {
  display: flex;
  gap: 8px;
}

/* == Translation UI ========================================================= */
.sp-translate-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin: 8px 0 4px;
  appearance: none;
  background: var(--sp-accent-tint-strong);
  border: 1px solid var(--sp-accent);
  color: var(--sp-accent-ink);
  border-radius: 2px;
  font-size: 12px;
  padding: 4px 10px;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.sp-translate-btn:hover {
  background: var(--sp-accent-border);
  color: var(--sp-text-strong);
}
.sp-translate-btn--error {
  border-color: var(--sp-danger);
  color: var(--sp-danger);
}
.sp-translate-btn--replace {
  display: flex;
  width: fit-content;
  margin: 0 0 8px;
  padding: 2px 8px;
  font-size: 11px;
}
.sp-translate-btn--actions {
  flex: 0 0 auto;
  align-self: center;
  margin: 0;
}
.sp-translate-btn--above {
  display: flex;
  width: fit-content;
  margin: 0 0 8px;
}
.sp-translate-btn--pending {
  display: none;
}
.sp-translate-btn__icon {
  display: inline-flex;
  flex: 0 0 auto;
  width: 13px;
  height: 13px;
}
.sp-translate-btn__icon svg {
  width: 100%;
  height: 100%;
}
.sp-translate-btn__spinner {
  display: inline-block;
  flex: 0 0 auto;
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid var(--sp-accent-ring);
  border-top-color: var(--sp-accent-ink);
  animation: sp-spin 0.7s linear infinite;
}
@keyframes sp-spin {
  to {
    transform: rotate(360deg);
  }
}
.sp-translation {
  margin: 6px 0 10px;
  padding: 10px 12px;
  background: var(--sp-accent-tint);
  border-left: 3px solid var(--sp-accent);
  border-radius: 0 2px 2px 0;
  color: var(--sp-text);
  font-size: 13px;
  line-height: 1.5;
  white-space: pre-wrap;
  overflow-wrap: break-word;
}
.sp-translation-rich {
  white-space: normal;
}
.sp-translation-rich > :first-child {
  margin-top: 0;
}
.sp-translation-rich > :last-child {
  margin-bottom: 0;
}
.sp-translation-rich p,
.sp-translation-rich div {
  margin: 0 0 8px;
}
.sp-translation-rich h1,
.sp-translation-rich h2,
.sp-translation-rich h3,
.sp-translation-rich h4,
.sp-translation-rich h5,
.sp-translation-rich h6 {
  margin: 10px 0 6px;
  color: var(--sp-text-strong);
  font-weight: 700;
  line-height: 1.3;
}
.sp-translation-rich h1 {
  font-size: 16px;
}
.sp-translation-rich h2 {
  font-size: 15px;
}
.sp-translation-rich h3 {
  font-size: 14px;
}
.sp-translation-rich h4,
.sp-translation-rich h5,
.sp-translation-rich h6 {
  font-size: 13px;
}
.sp-translation-rich a {
  color: var(--sp-accent-ink);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.sp-translation-rich a:hover {
  color: var(--sp-text-strong);
}
.sp-translation-rich img,
.sp-translation-rich video,
.sp-translation-rich iframe {
  max-width: 100%;
  height: auto;
  border-radius: 2px;
}
.sp-translation-rich img {
  margin: 4px 2px;
  vertical-align: middle;
}
.sp-translation-rich ul,
.sp-translation-rich ol {
  margin: 0 0 8px;
  padding-left: 20px;
}
.sp-translation-rich li {
  margin: 2px 0;
}
.sp-translation-rich blockquote {
  margin: 0 0 8px;
  padding: 6px 10px;
  border-left: 3px solid var(--sp-line);
  background: var(--sp-wash);
  border-radius: 0 2px 2px 0;
}
.sp-translation-rich code,
.sp-translation-rich kbd,
.sp-translation-rich samp,
.sp-translation-rich var {
  padding: 1px 5px;
  background: var(--sp-bg-deep);
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  font-family: Consolas, "Courier New", monospace;
  font-size: 12px;
  white-space: pre-wrap;
}

/* == Regional prices ======================================================= */
.sp-prices {
  margin: 0 0 12px;
  padding: 10px 12px;
  background: var(--sp-well);
  border: 1px solid var(--sp-shadow-strong);
  box-shadow: inset 0 1px 0 var(--sp-highlight);
  border-radius: 3px;
  color: var(--sp-text);
  font: 12px/1.4 var(--sp-font);
}
.sp-prices__head {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sp-prices__title {
  color: var(--sp-accent-ink);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.sp-prices__updated {
  margin-left: auto;
  color: var(--sp-text-muted);
  font-size: 11px;
  white-space: nowrap;
}
.sp-prices__refresh {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--sp-text-muted);
  font-size: 14px;
  line-height: 1;
  padding: 2px 4px;
  cursor: pointer;
}
.sp-prices__refresh:hover {
  color: var(--sp-text-strong);
}
.sp-prices__toggle {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--sp-text-muted);
  font-size: 14px;
  line-height: 1;
  padding: 2px 4px;
  cursor: pointer;
  transition: transform 0.15s;
}
.sp-prices__toggle:hover {
  color: var(--sp-text-strong);
}
.sp-prices.is-collapsed .sp-prices__toggle {
  transform: rotate(-90deg);
}
.sp-prices.is-collapsed .sp-prices__body,
.sp-prices.is-collapsed .sp-prices__hint {
  display: none;
}
.sp-prices__hint {
  margin: 4px 0 0;
  color: var(--sp-text-muted);
  font-size: 11px;
}
.sp-prices__body {
  margin-top: 4px;
}
.sp-prices__scroll {
  margin: 4px -4px 0;
  padding: 0 4px;
  overflow-x: auto;
}
.sp-prices__table {
  width: 100%;
  border-collapse: collapse;
}
.sp-prices__th {
  padding: 2px 4px 6px;
  color: var(--sp-text-muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  text-align: left;
  white-space: nowrap;
}
.sp-prices__th.is-num {
  text-align: right;
}
.sp-prices__sort {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: 0;
  background: transparent;
  padding: 2px 0;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  cursor: pointer;
}
.sp-prices__sort:hover {
  color: var(--sp-text-strong);
}
.sp-prices__th.is-active .sp-prices__sort {
  color: var(--sp-accent-ink);
}
.sp-prices__arrow {
  font-size: 9px;
}
.sp-prices__td {
  padding: 6px 4px;
  border-top: 1px solid var(--sp-line);
  vertical-align: middle;
}
.sp-prices__td.is-num {
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.sp-prices__tr.is-home .sp-prices__td {
  background: var(--sp-accent-tint);
}
.sp-prices__tr.is-cheapest .sp-prices__td {
  background: var(--sp-success-soft);
}
.sp-prices__td small.sp-prices__currency {
  margin-left: 6px;
  color: var(--sp-text-muted);
  font-size: 11px;
}
.sp-prices__td .sp-pill {
  margin-left: 8px;
}
.sp-prices__price-main {
  color: var(--sp-text-strong);
  font-size: 13px;
  font-weight: 700;
}
.sp-prices__price-sub {
  margin-top: 1px;
  color: var(--sp-text-muted);
  font-size: 11px;
}
.sp-prices__price-sub s {
  margin-right: 6px;
}
.sp-prices__badge {
  padding: 1px 6px;
  border-radius: 2px;
  background: var(--sp-discount-bg);
  color: var(--sp-discount-fg);
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}
.sp-prices__save {
  color: var(--sp-text-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.sp-prices__save.is-cheap {
  color: var(--sp-success);
  font-weight: 700;
}
.sp-prices__state {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  color: var(--sp-text-muted);
}
.sp-prices__spinner {
  display: inline-block;
  flex: 0 0 auto;
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid var(--sp-accent-ring);
  border-top-color: var(--sp-accent-ink);
  animation: sp-spin 0.7s linear infinite;
}

/* == External links ========================================================= */
.sp-links {
  margin: 0 0 12px;
  padding: 10px 12px;
  font: 12px/1.4 var(--sp-font);
  color: var(--sp-text);
  background: var(--sp-well);
  border: 1px solid var(--sp-border);
  border-radius: 3px;
  box-shadow: inset 0 1px 0 var(--sp-highlight);
}
.sp-links[hidden] {
  display: none;
}
.sp-links__head {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sp-links__title {
  color: var(--sp-accent-ink);
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.sp-links__body {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}
.sp-links__chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  max-width: 100%;
  padding: 5px 10px 5px 7px;
  color: var(--sp-text);
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
  background: var(--sp-wash-strong);
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  box-shadow: inset 0 1px 0 var(--sp-highlight);
}
.sp-links__chip:hover {
  color: var(--sp-text-strong);
  border-color: var(--sp-accent-ink);
}
.sp-links__icon {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  border-radius: 2px;
}
.sp-links__letter {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  border-radius: 2px;
  background: var(--sp-field);
  color: var(--sp-text-strong);
  font-size: 10px;
  font-weight: 700;
}
.sp-links__label {
  overflow: hidden;
  text-overflow: ellipsis;
}

/* == External links editor ================================================== */
.sp-link-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sp-link-card {
  padding: 10px 12px;
  background: var(--sp-wash);
  border: 1px solid var(--sp-border);
  border-radius: 3px;
  box-shadow: inset 0 1px 0 var(--sp-highlight);
}
.sp-link-card__top {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sp-link-card__favicon {
  display: inline-flex;
  flex: 0 0 auto;
}
.sp-link-card__name {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--sp-text-strong);
  font-size: 13px;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sp-link-card__actions {
  display: flex;
  flex: 0 0 auto;
  gap: 4px;
  margin-left: auto;
}
.sp-link-card__btn {
  min-width: 26px;
  min-height: 24px;
  padding: 0 6px;
  font-size: 12px;
  line-height: 24px;
}
.sp-link-card__open {
  align-self: flex-start;
  margin-top: 4px;
}
.sp-link-card__add-row {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}
.sp-input.is-invalid {
  outline: 1px solid var(--sp-danger);
  outline-offset: -1px;
}

.sp-input {
  width: 100%;
  box-sizing: border-box;
  height: 30px;
  padding: 0 10px;
  font: inherit;
  color: var(--sp-text-strong);
  background: var(--sp-field);
  border: 1px solid var(--sp-border);
  box-shadow: inset 0 0 0 1px var(--sp-highlight);
  border-radius: 2px;
}
.sp-input::placeholder {
  color: var(--sp-text-muted);
}
.sp-input:focus {
  background: var(--sp-field-active);
  outline: 1px solid var(--sp-accent-ink);
  outline-offset: -1px;
}
.sp-input[type="password"] {
  letter-spacing: 0.08em;
}

/* == Add-on content ======================================================== */
.sp-dlc {
  margin: 0 0 12px;
  padding: 10px 12px;
  font: 12px/1.4 var(--sp-font);
  color: var(--sp-text);
  background: var(--sp-well);
  border: 1px solid var(--sp-border);
  border-radius: 3px;
  box-shadow: inset 0 1px 0 var(--sp-highlight);
}
.sp-dlc__head {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sp-dlc__title {
  color: var(--sp-accent-ink);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.sp-dlc__summary {
  flex: 0 0 auto;
  padding: 1px 6px;
  border-radius: 2px;
  background: var(--sp-wash-strong);
  border: 1px solid var(--sp-line);
  color: var(--sp-text-muted);
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
}
.sp-dlc__summary[hidden] {
  display: none;
}
.sp-dlc__summary.is-on {
  background: var(--sp-success-pill-bg);
  border-color: var(--sp-discount-bg);
  color: var(--sp-discount-fg);
}
.sp-dlc__status {
  margin-left: auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--sp-text-muted);
  font-size: 11px;
}
.sp-dlc__refresh,
.sp-dlc__toggle {
  appearance: none;
  flex: 0 0 auto;
  border: 0;
  background: transparent;
  color: var(--sp-text-muted);
  font-size: 14px;
  line-height: 1;
  padding: 2px 4px;
  cursor: pointer;
}
.sp-dlc__refresh[hidden] {
  display: none;
}
.sp-dlc__refresh:hover,
.sp-dlc__toggle:hover {
  color: var(--sp-text-strong);
}
.sp-dlc__toggle {
  transition: transform 0.15s;
}
.sp-dlc.is-collapsed .sp-dlc__toggle {
  transform: rotate(-90deg);
}
.sp-dlc.is-collapsed .sp-dlc__body,
.sp-dlc.is-collapsed .sp-dlc__hint {
  display: none;
}
.sp-dlc__hint {
  margin: 4px 0 0;
  color: var(--sp-text-muted);
  font-size: 11px;
}
.sp-dlc__body {
  margin-top: 4px;
}
.sp-dlc__state {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  color: var(--sp-text-muted);
}
.sp-dlc__spinner {
  display: inline-block;
  flex: 0 0 auto;
  box-sizing: border-box;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid var(--sp-accent-ring);
  border-top-color: var(--sp-accent-ink);
  animation: sp-spin 0.7s linear infinite;
}
.sp-dlc__list {
  margin: 0;
  padding: 0;
  list-style: none;
  max-height: 320px;
  overflow-y: auto;
  scrollbar-color: var(--sp-accent-deep) transparent;
}
.sp-dlc__row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 2px;
  border-top: 1px solid var(--sp-line);
}
.sp-dlc__row:first-child {
  border-top: 0;
}
.sp-dlc__row.is-owned {
  background: var(--sp-success-soft);
}
.sp-dlc__thumb-btn {
  display: inline-flex;
  flex: 0 0 auto;
  padding: 0;
  appearance: none;
  border: 0;
  border-radius: 2px;
  background: none;
  cursor: zoom-in;
}
.sp-dlc__thumb-btn:hover .sp-dlc__thumb,
.sp-dlc__thumb-btn:focus-visible .sp-dlc__thumb {
  border-color: var(--sp-accent-ink);
}
.sp-dlc__thumb {
  flex: 0 0 auto;
  width: 64px;
  height: 24px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-bg-deep);
  object-fit: cover;
}
.sp-dlc__name {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--sp-text);
  text-decoration: none;
}
.sp-dlc__name:hover {
  color: var(--sp-text-strong);
}
.sp-dlc__row.is-owned .sp-dlc__name {
  color: var(--sp-text-muted);
}
.sp-dlc__meta {
  flex: 0 0 auto;
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 6px;
}
.sp-dlc__price {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.sp-dlc__initial {
  color: var(--sp-text-muted);
  font-size: 11px;
}
.sp-dlc__final {
  color: var(--sp-text-strong);
  font-size: 12px;
  font-weight: 700;
}
.sp-dlc__final.is-free {
  color: var(--sp-success);
}
.sp-dlc__badge {
  padding: 1px 5px;
  border-radius: 2px;
  background: var(--sp-discount-bg);
  color: var(--sp-discount-fg);
  font-size: 10px;
  font-weight: 700;
}
.sp-dlc__soon {
  color: var(--sp-text-muted);
  font-size: 11px;
}
.sp-dlc__date {
  color: var(--sp-text-muted);
  font-size: 11px;
  white-space: nowrap;
}

.sp-region-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 12px;
  padding: 10px 12px;
  font: 12px/1.4 var(--sp-font);
  color: var(--sp-text);
  background: var(--sp-well);
  border: 1px solid var(--sp-border);
  border-left: 3px solid var(--sp-accent);
  border-radius: 0 3px 3px 0;
  box-shadow: inset 0 1px 0 var(--sp-highlight);
}
.sp-region-banner__badge {
  flex: 0 0 auto;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--sp-accent-ink);
}
.sp-region-banner__body {
  flex: 1 1 auto;
  min-width: 0;
}
.sp-region-banner__title {
  font-size: 13px;
  font-weight: 700;
  color: var(--sp-text-strong);
}
.sp-region-banner__details {
  margin-top: 2px;
  font-size: 11px;
  color: var(--sp-text-muted);
}
.sp-region-banner__reload {
  flex: 0 0 auto;
}
.sp-region-offer,
.sp-region-status {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 24px auto;
  padding: 14px 16px;
  max-width: 640px;
  font: 12px/1.4 var(--sp-font);
  color: var(--sp-text);
  background: linear-gradient(180deg, var(--sp-bg-1), var(--sp-bg-2));
  border: 1px solid var(--sp-border);
  border-radius: 3px;
  box-shadow: 0 8px 24px var(--sp-shadow-soft), inset 0 1px 0 var(--sp-highlight);
}
.sp-region-status--error {
  border-left: 3px solid var(--sp-danger);
}
.sp-region-offer {
  border-left: 3px solid var(--sp-accent);
}
.sp-region-offer__text,
.sp-region-status__text {
  flex: 1 1 auto;
  min-width: 0;
}
.sp-region-offer__button,
.sp-region-status__retry {
  flex: 0 0 auto;
}
.sp-region-othersite-reload {
  margin-left: 8px;
  cursor: pointer;
}
.sp-region-loader {
  position: fixed;
  inset: 0;
  z-index: 1000001;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--sp-shadow-strong);
  opacity: 0;
  transition: opacity 0.18s ease;
}
.sp-region-loader.is-visible {
  opacity: 1;
}
.sp-region-loader__card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  color: var(--sp-text);
  background: linear-gradient(180deg, var(--sp-bg-1), var(--sp-bg-2));
  border: 1px solid var(--sp-border);
  border-radius: 3px;
  box-shadow: 0 16px 48px var(--sp-shadow-strong), inset 0 1px 0 var(--sp-highlight);
}
.sp-region-loader__spinner {
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 2px solid var(--sp-accent-ring);
  border-top-color: var(--sp-accent-ink);
  animation: sp-spin 0.7s linear infinite;
}
.sp-region-loader__text {
  font-size: 12px;
}

/* == Region search header box ============================================= */
.sp-searchbox {
  display: inline-flex;
  flex-grow: 1;
  align-items: stretch;
  align-self: center;
  min-width: 0;
  font: 12px/1.4 var(--sp-font);
  background: var(--sp-bg-deep);
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  box-shadow: inset 0 1px 0 var(--sp-highlight);
}
.sp-searchbox__input {
  flex: 1 1 auto;
  min-width: 0;
  width: 160px;
  height: 28px;
  padding: 0 8px;
  border: 0;
  background: transparent;
  color: var(--sp-text-strong);
  font: inherit;
  outline: none;
}
.sp-searchbox__input::placeholder {
  color: var(--sp-text-muted);
}
.sp-searchbox__go {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 30px;
  border: 0;
  border-left: 1px solid var(--sp-border);
  background: linear-gradient(to bottom, var(--sp-accent-soft) 5%, var(--sp-accent-deep) 95%);
  color: var(--sp-on-accent);
  text-shadow: var(--sp-button-text-shadow);
  cursor: pointer;
}
.sp-searchbox__go:hover {
  filter: brightness(1.08);
}
.sp-searchbox__go svg {
  width: 15px;
  height: 15px;
}
.sp-searchbox:focus-within {
  border-color: var(--sp-accent-ink);
}

/* == Region search ========================================================== */
.sp-search-overlay {
  position: fixed;
  inset: 0;
  z-index: 900000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 10vh 16px 16px;
  background: var(--sp-scrim);
  animation: sp-fade-in 0.15s ease-out;
}
.sp-search-overlay[hidden] {
  display: none;
}
.sp-search {
  display: flex;
  flex-direction: column;
  width: min(640px, 100%);
  max-height: 80vh;
  font: 12px/1.4 var(--sp-font);
  color: var(--sp-text);
  background: linear-gradient(180deg, var(--sp-bg-1), var(--sp-bg-2));
  border: 1px solid var(--sp-border);
  border-radius: 3px;
  box-shadow: 0 16px 48px var(--sp-shadow-strong), inset 0 1px 0 var(--sp-highlight);
  animation: sp-search-in 0.2s ease-out;
}
@keyframes sp-search-in {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
}
@keyframes sp-fade-in {
  from {
    opacity: 0;
  }
}
.sp-search__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px 10px;
  border-bottom: 1px solid var(--sp-border);
}
.sp-search__title {
  color: var(--sp-text-strong);
  font-size: 14px;
  font-weight: 700;
}
.sp-search__close {
  border: 0;
  background: transparent;
  color: var(--sp-text-muted);
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}
.sp-search__close:hover {
  color: var(--sp-text-strong);
}
.sp-search__box {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 12px 14px 0;
  padding: 0 10px;
  background: var(--sp-bg-deep);
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  box-shadow: inset 0 1px 0 var(--sp-highlight);
}
.sp-search__icon {
  display: inline-flex;
  flex: 0 0 auto;
  width: 16px;
  color: var(--sp-text-muted);
}
.sp-search__icon svg {
  width: 100%;
  height: 100%;
}
.sp-search__input {
  flex: 1 1 auto;
  min-width: 0;
  height: 34px;
  border: 0;
  background: transparent;
  color: var(--sp-text-strong);
  font: inherit;
  outline: none;
}
.sp-search__input::placeholder {
  color: var(--sp-text-muted);
}
.sp-search__box .sp-search__rows {
  flex: 0 0 auto;
  width: auto;
  height: 26px;
  padding: 0 4px 0 8px;
  border: 0;
  border-left: 1px solid var(--sp-line);
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  color: var(--sp-text-muted);
  font-size: 12px;
  cursor: pointer;
}
.sp-search__box .sp-search__rows:focus {
  color: var(--sp-text-strong);
  box-shadow: none;
}
.sp-search__select {
  flex: 1 1 auto;
  min-width: 0;
}
.sp-search__results {
  overflow-y: auto;
  margin: 10px 14px 0;
  min-height: 64px;
}
.sp-search__list {
  display: flex;
  flex-direction: column;
}
.sp-search__row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  color: var(--sp-text);
  text-decoration: none;
  border-radius: 2px;
}
.sp-search__row + .sp-search__row {
  border-top: 1px solid var(--sp-line);
}
.sp-search__row:hover {
  background: var(--sp-accent-tint);
}
.sp-search__row:hover .sp-search__name {
  color: var(--sp-text-strong);
}
.sp-search__thumb {
  display: inline-flex;
  flex: 0 0 auto;
  width: 92px;
}
.sp-search__thumb img {
  width: 100%;
  border-radius: 2px;
}
.sp-search__letter {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: var(--sp-field);
  color: var(--sp-text-strong);
  font-size: 14px;
  font-weight: 700;
  border-radius: 2px;
}
.sp-search__main {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.sp-search__name {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sp-search__meta {
  overflow: hidden;
  color: var(--sp-text-muted);
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sp-search__meta:empty {
  display: none;
}
.sp-search__platforms {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
}
.sp-search__prices {
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}
.sp-search__price {
  color: var(--sp-text-muted);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.sp-search__price-old {
  color: var(--sp-text-muted);
  font-size: 11px;
  text-decoration: line-through;
  font-variant-numeric: tabular-nums;
}
.sp-search__price-final {
  color: var(--sp-text-strong);
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.sp-search__discount {
  padding: 1px 6px;
  background: var(--sp-discount-bg);
  color: var(--sp-discount-fg);
  font-size: 11px;
  font-weight: 700;
  border-radius: 2px;
  font-variant-numeric: tabular-nums;
}
.sp-search__loading,
.sp-search__notice {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 10px;
  color: var(--sp-text-muted);
  font-size: 12px;
}
.sp-search__spinner {
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 2px solid var(--sp-accent-ring);
  border-top-color: var(--sp-accent-ink);
  animation: sp-spin 0.7s linear infinite;
}
.sp-search__retry {
  flex: 0 0 auto;
  margin-left: auto;
}
.sp-search__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px 12px;
  border-top: 1px solid var(--sp-line);
}
.sp-search__advanced {
  flex: 0 0 auto;
  color: var(--sp-accent-ink);
  font-size: 12px;
  text-decoration: none;
}
.sp-search__advanced:hover {
  color: var(--sp-text-strong);
}
.sp-search__note {
  min-width: 0;
  overflow: hidden;
  color: var(--sp-text-muted);
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sp-search__row:focus-visible,
.sp-search__close:focus-visible {
  outline: 1px solid var(--sp-accent-ink);
  outline-offset: 2px;
}
.sp-panel-dock a:focus-visible,
.sp-panel-dock button:focus-visible,
.sp-panel-dock select:focus-visible,
.sp-panel-dock input:focus-visible {
  outline: 1px solid var(--sp-accent-ink);
  outline-offset: 2px;
}
#sp-settings-btn.sp-header-btn:focus-visible {
  outline: 1px solid var(--sp-accent-ink);
  outline-offset: 2px;
}
.sp-toast__action:focus-visible,
.sp-toast__close:focus-visible,
.sp-prices__refresh:focus-visible,
.sp-prices__toggle:focus-visible,
.sp-prices__sort:focus-visible,
.sp-prices .sp-button:focus-visible,
.sp-links__chip:focus-visible,
.sp-dlc__refresh:focus-visible,
.sp-dlc__toggle:focus-visible,
.sp-dlc__name:focus-visible,
.sp-dlc .sp-button:focus-visible,
.sp-viewer__tool:focus-visible,
.sp-viewer__nav:focus-visible,
.sp-viewer__thumb:focus-visible,
.sp-region-banner__reload:focus-visible,
.sp-region-offer__button:focus-visible,
.sp-region-othersite-reload:focus-visible,
.sp-region-status__retry:focus-visible {
  outline: 1px solid var(--sp-accent-ink);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  html.sp-settings-docked body,
  .sp-panel-dock__panel,
  .sp-panel-dock__rail-item,
  .sp-panel-dock__result,
  .sp-panel-dock .is-found,
  .sp-preview__panel,
  .sp-preview__toast,
  .sp-preview__toast-bar i,
  .sp-preview__review,
  .sp-preview__block-row,
  .sp-preview__price-table,
  .sp-preview__map,
  .sp-preview__chip,
  .sp-preview__chip-row,
  .sp-preview__dlc,
  .sp-preview__region-state,
  .sp-preview__region-country,
  .sp-preview__spinner,
  .sp-preview__note,
  .sp-live-spotlight,
  .sp-live-spotlight__scrim,
  .sp-panel-dock__chip--live::before,
  .sp-panel-dock__resizer::after,
  .sp-segmented__thumb,
  .sp-segmented__option,
  .sp-confirm,
  .sp-toast,
  .sp-toast--leaving,
  .sp-translate-btn__spinner,
  .sp-prices__spinner,
  .sp-dlc__spinner,
  .sp-dlc__toggle,
  .sp-viewer__image,
  .sp-viewer__spinner,
  .sp-prices__toggle,
  .sp-region-loader__spinner,
  .sp-switch__track,
  .sp-switch__track::after,
  .sp-segmented__option,
  .sp-cache-collapser__chevron,
  .sp-search-overlay,
  .sp-search,
  .sp-search__spinner {
    animation: none;
    transition: none;
  }
}
@media (max-width: 900px) {
  .sp-header-btn__text {
    display: none;
  }
}

html[data-sp-scheme='dark'] {
  color-scheme: dark;
}
html[data-sp-scheme='light'] {
  color-scheme: light;
}

html[data-sp-glass] .sp-panel-dock__panel,
html[data-sp-glass] .sp-toast,
html[data-sp-glass] .sp-confirm,
html[data-sp-glass] .sp-search,
html[data-sp-glass] .sp-searchbox,
html[data-sp-glass] .sp-panel__preview {
  background: var(--sp-glass-bg);
  -webkit-backdrop-filter: blur(var(--sp-glass-blur)) saturate(1.1);
  backdrop-filter: blur(var(--sp-glass-blur)) saturate(1.1);
}

html[data-sp-reduce-motion] {
  scroll-behavior: auto !important;
}
html[data-sp-reduce-motion].sp-settings-docked body,
html[data-sp-reduce-motion] :is(
  .sp-panel-dock__panel,
  .sp-panel-dock__rail-item,
  .sp-panel-dock__result,
  .sp-panel-dock .is-found,
  .sp-preview__panel,
  .sp-preview__toast,
  .sp-preview__toast-bar i,
  .sp-preview__review,
  .sp-preview__block-row,
  .sp-preview__price-table,
  .sp-preview__map,
  .sp-preview__chip,
  .sp-preview__chip-row,
  .sp-preview__dlc,
  .sp-preview__region-state,
  .sp-preview__region-country,
  .sp-preview__spinner,
  .sp-preview__note,
  .sp-live-spotlight,
  .sp-live-spotlight__scrim,
  .sp-panel-dock__chip--live::before,
  .sp-panel-dock__resizer::after,
  .sp-segmented__thumb,
  .sp-segmented__option,
  .sp-confirm,
  .sp-toast,
  .sp-toast--leaving,
  .sp-translate-btn__spinner,
  .sp-prices__spinner,
  .sp-dlc__spinner,
  .sp-dlc__toggle,
  .sp-viewer__image,
  .sp-viewer__spinner,
  .sp-prices__toggle,
  .sp-region-loader__spinner,
  .sp-switch__track,
  .sp-switch__track::after,
  .sp-cache-collapser__chevron,
  .sp-search-overlay,
  .sp-search,
  .sp-search__spinner
) {
  animation: none;
  transition: none;
}

html[data-sp-site-font] body,
html[data-sp-site-font] :is(
  p,
  span,
  li,
  td,
  th,
  label,
  a,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  input,
  textarea,
  select,
  button
):not(.ico):not([class*='icon']) {
  font-family: var(--sp-font) !important;
}

.sp-night-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  overflow: hidden;
  pointer-events: none;
  mix-blend-mode: multiply;
}
.sp-night-overlay[hidden] {
  display: none !important;
}
.sp-night-overlay__layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.sp-color-field {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.sp-color-swatch {
  width: 22px;
  height: 22px;
  padding: 0;
  border: 1px solid var(--sp-border);
  border-radius: 3px;
  box-shadow: inset 0 1px 0 var(--sp-highlight);
  cursor: pointer;
}
.sp-color-swatch[aria-pressed='true'] {
  box-shadow: 0 0 0 2px var(--sp-accent), inset 0 1px 0 var(--sp-highlight);
}
.sp-color-native {
  width: 30px;
  height: 26px;
  padding: 0;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-field);
  cursor: pointer;
}
.sp-color-native::-webkit-color-swatch-wrapper {
  padding: 2px;
}
.sp-color-native::-webkit-color-swatch {
  border: 0;
  border-radius: 1px;
}
.sp-color-field .sp-input {
  flex: 1 1 90px;
  min-width: 90px;
}
.sp-range {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sp-range input[type='range'] {
  flex: 1 1 auto;
  accent-color: var(--sp-accent-ink);
}
.sp-range output {
  min-width: 36px;
  color: var(--sp-text);
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.sp-time {
  width: 96px;
  height: 30px;
  padding: 0 8px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-field);
  color: var(--sp-field-text);
  font: 12px var(--sp-font);
}
.sp-appearance-fields {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}
.sp-appearance-fields:disabled {
  opacity: 0.5;
}

/* Appearance board */
.sp-preview--appearance .sp-preview__stage {
  overflow: hidden;
}
.sp-preview__appearance-body {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.sp-preview__appearance-store {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.sp-preview__appearance-store-label {
  color: var(--sp-text-muted);
  font: 700 8px/1.2 Arial, sans-serif;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.sp-preview--appearance.is-site-font .sp-preview__appearance-store-label {
  font-family: var(--sp-font);
}
.sp-preview__appearance-cards {
  display: flex;
  gap: 6px;
}
.sp-preview__appearance-card {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding: 6px;
  border: 1px solid var(--sp-border);
  border-radius: 2px;
  background: var(--sp-well);
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.sp-preview__appearance-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.sp-preview__appearance-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--sp-text-strong);
  font: 700 9px/1.2 var(--sp-font);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-preview__appearance-price {
  flex: 0 0 auto;
  padding: 1px 5px;
  border-radius: 2px;
  background: var(--sp-discount-bg);
  color: var(--sp-discount-fg);
  font: 700 8px/1.3 var(--sp-font);
}
.sp-preview__appearance-btn {
  display: block;
  padding: 4px 6px;
  overflow: hidden;
  border-radius: 2px;
  background: linear-gradient(to bottom, var(--sp-accent-soft) 5%, var(--sp-accent-deep) 95%);
  color: var(--sp-on-accent);
  font: 700 9px/1.2 var(--sp-font);
  text-align: center;
  text-shadow: var(--sp-button-text-shadow);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sp-preview__appearance-meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.sp-preview__appearance-meta .sp-preview__line {
  height: 4px;
}
.sp-preview__appearance-thumb {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  border-radius: 2px;
  background: var(--sp-accent-tint);
}
.sp-preview__appearance-dock {
  flex: 0 0 108px;
  align-self: flex-start;
}
.sp-preview__appearance-field {
  display: block;
  height: 6px;
  border-radius: 1px;
  background: var(--sp-accent-glow);
}
.sp-preview__appearance-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  mix-blend-mode: multiply;
}
.sp-preview__appearance-layer[hidden] {
  display: none;
}
.sp-preview__appearance-tag {
  position: absolute;
  top: 4px;
  right: 4px;
  max-width: 140px;
}
.sp-preview__appearance-night {
  position: absolute;
  right: 6px;
  bottom: 6px;
  padding: 1px 6px;
  border: 1px solid var(--sp-accent-border);
  border-radius: 999px;
  background: var(--sp-accent-tint);
  color: var(--sp-accent-ink);
  font: 700 8px/1.3 var(--sp-font);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.sp-preview__appearance-night[hidden] {
  display: none;
}
.sp-preview--appearance.is-skinned .sp-preview__appearance-bar {
  border-color: var(--sp-accent-border);
  background: var(--sp-accent-tint);
}
.sp-preview--appearance.is-skinned .sp-preview__store-brand {
  background: var(--sp-accent);
}
.sp-preview--appearance.is-skinned .sp-preview__store-nav i {
  background: var(--sp-accent-tint-strong);
}
.sp-preview--appearance.is-glass .sp-preview__appearance-dock {
  background: var(--sp-glass-bg);
  -webkit-backdrop-filter: blur(var(--sp-glass-blur)) saturate(1.1);
  backdrop-filter: blur(var(--sp-glass-blur)) saturate(1.1);
}
.sp-preview--appearance.is-still .sp-preview__appearance-btn {
  transition: none;
}
.sp-preview__appearance-bar.is-highlighted,
.sp-preview__appearance-card.is-highlighted,
.sp-preview__appearance-dock.is-highlighted,
.sp-preview__appearance-store-label.is-highlighted,
.sp-preview__appearance-field.is-highlighted,
.sp-preview__appearance-dock .sp-preview__select.is-highlighted {
  border-color: var(--sp-accent-ink);
  box-shadow: 0 0 0 1px var(--sp-accent);
}
.sp-preview__appearance-btn.is-highlighted {
  box-shadow: 0 0 0 2px var(--sp-accent);
}
.sp-preview__appearance-layer.is-highlighted {
  box-shadow: inset 0 0 0 2px var(--sp-accent);
} `);

(function () {
  'use strict';

  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, key + "" , value);
  const SCRIPT_NAME = "Steam Plus";
  const AUTHOR_NAME = "NemoKing1210";
  const AUTHOR_URL = "https://github.com/NemoKing1210";
  const REPO_URL = "https://github.com/NemoKing1210/steam-plus";
  const SETTINGS_KEY = "sp_settings_v1";
  const TRANSLATION_CACHE_KEY = "sp_translation_cache_v1";
  const PRICES_CACHE_KEY = "sp_prices_cache_v1";
  const DLC_CACHE_KEY = "sp_dlc_cache_v1";
  const SETTINGS_DOCK_KEY = "sp_settings_dock_v1";
  const SETTINGS_TAB_KEY = "sp_settings_tab_v1";
  const SETTINGS_PREVIEW_KEY = "sp_settings_preview_v1";
  const TRANSLATION_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1e3;
  const CACHE_PERSIST_MS = 1e3;
  const TRANSLATION_CACHE_MAX_ENTRIES = 2e3;
  const MAX_CONCURRENT_REQUESTS = 3;
  const MAX_REQUEST_TEXT_LENGTH = 4e3;
  const PRICE_CACHE_TTL_MS = 60 * 60 * 1e3;
  const FX_RATES_TTL_MS = 24 * 60 * 60 * 1e3;
  const MAX_PRICE_REQUESTS = 3;
  const DLC_CACHE_TTL_MS = 24 * 60 * 60 * 1e3;
  const DLC_OWNED_TTL_MS = 30 * 60 * 1e3;
  const MAX_DLC_ITEMS = 300;
  const MAX_DLC_REQUESTS = 3;
  const DLC_CACHE_MAX_DETAILS = 2e3;
  const REGION_REQUEST_TIMEOUT_MS = 45e3;
  const REGION_BOOT_TIMEOUT_MS = 3e4;
  const REGION_ASSET_TIMEOUT_MS = 1e4;
  const SEARCH_MIN_TERM_LENGTH = 2;
  const SEARCH_SUGGEST_DEBOUNCE_MS = 350;
  const SEARCH_MAX_ROWS = 20;
  const SEARCH_ROW_OPTIONS = [3, 5, 8, 10, 15, 20];
  const SCAN_DEBOUNCE_MS = 450;
  const SETTINGS_PREVIEW_DEBOUNCE_MS = 120;
  const APPEARANCE_THEMES = ["auto", "dark", "light"];
  const APPEARANCE_BACKGROUNDS = ["theme", "tint", "custom"];
  const APPEARANCE_FONTS = ["default", "system", "serif", "mono", "custom"];
  const APPEARANCE_NIGHT_SCHEDULES = ["off", "system", "fixed"];
  const APPEARANCE_MAX_STRENGTH = 80;
  const APPEARANCE_FONT_MAX = 120;
  const DEFAULT_ACCENT = "#66c0f4";
  const DEFAULT_TRANSLATION = {
    /** Master switch for the whole translation feature. */
    enabled: true,
    /** Provider id from the provider registry. */
    provider: "google-free",
    /** 'manual' — show a per-block translate button; 'auto' — translate as soon as content appears. */
    trigger: "manual",
    /** 'below' — render translation under the original; 'replace' — swap original text. */
    display: "below",
    /** ISO 639-1 code or 'auto' (Steam/browser language). */
    targetLanguage: "auto",
    /** Render cached translations immediately without pressing the button. */
    showCached: true,
    /** Which content scopes are translated (keys of the target registry). */
    scopes: {
      gameDescription: true,
      gameReviews: true,
      profileComments: true,
      gameNews: true,
      newsArticle: true,
      guides: true
    }
  };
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
      earlyaccess: false
    },
    /** Block ids mapped to compact (slimmed) flags; hidden wins when both are set. */
    compact: {
      earlyaccess: false
    }
  };
  const DEFAULT_PRICES = {
    /** Master switch for the regional prices block. */
    enabled: true,
    /** Load prices automatically; otherwise show a per-page load button. */
    autoLoad: true,
    /** Store country codes (`cc` API param) to compare, in display order. */
    regions: ["US", "DE", "GB", "PL", "UA", "KZ", "TR"],
    /** Block placement: 'purchase' (below buy options), 'sidebar', 'description'. */
    position: "purchase",
    /** Row order: 'custom' (as listed), 'priceAsc', 'discountDesc'. */
    sort: "custom",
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
    convertTo: "auto",
    /** Show the converted price next to Steam's own formatted price. */
    showConverted: true,
    /** Start with the comparison block collapsed; the header chevron expands it. */
    collapsed: true
  };
  const DEFAULT_REGION = {
    /** Master switch for the region bypass. */
    enabled: true,
    /** Show guest-region suggestions under the store search box. */
    searchEnabled: true,
    /** Max guest-only rows under the search box (1–10). */
    searchMaxRows: 6,
    /** 'auto' — replace blocked pages immediately; 'manual' — show an offer button first. */
    mode: "auto",
    /** Optional Steam store country override (`cc`) for guest requests, '' = keep mine. */
    countryCode: "",
    /** Route the anonymous fetch through an HTTP gateway (IP-based locks). */
    proxyEnabled: false,
    /** Gateway address without scheme (host) plus optional port. */
    proxyHost: "",
    proxyPort: "",
    /** Optional HTTP Basic auth for the gateway. */
    proxyUser: "",
    proxyPass: "",
    /** How the target URL is appended to host:port: 'gateway' | 'path' | 'query'. */
    proxyMode: "gateway",
    /** Show the guest-fetch notice banner on bypassed pages (hidden by default). */
    showBanner: false
  };
  const DEFAULT_LINKS = {
    /** Master switch for the external links block. */
    enabled: true,
    /** Block placement: 'purchase' (above buy options), 'sidebar', 'description'. */
    position: "purchase",
    /** Open links in a new tab. */
    openInNewTab: true,
    /** User links: { id, name, url (template with {name} / {appid}), icon, enabled }. */
    items: [
      {
        id: "steamdb",
        name: "SteamDB",
        url: "https://steamdb.info/app/{appid}/",
        icon: "https://steamdb.info/favicon.ico",
        enabled: true
      },
      {
        id: "protondb",
        name: "ProtonDB",
        url: "https://www.protondb.com/apps/{appid}",
        icon: "https://www.protondb.com/favicon.ico",
        enabled: true
      },
      {
        id: "hltb",
        name: "HowLongToBeat",
        url: "https://howlongtobeat.com/?q={name}",
        icon: "https://howlongtobeat.com/favicon.ico",
        enabled: true
      }
    ]
  };
  const DEFAULT_DLC = {
    /** Master switch for the add-on content block. */
    enabled: true,
    /** Block placement: 'purchase' (above buy options), 'sidebar', 'description'. */
    position: "purchase",
    /** Row order: 'missing' (not owned first) or 'store' (Steam order). */
    sort: "missing",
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
    viewerLoop: true
  };
  const DEFAULT_APPEARANCE = {
    /** Master switch; off restores the Steam-native look. */
    enabled: true,
    /** 'auto' follows the page, 'dark' / 'light' force the Steam Plus UI. */
    theme: "auto",
    /** Any valid hex color; Steam blue by default. */
    accent: DEFAULT_ACCENT,
    /** 'theme', 'tint' (mix the accent in) or 'custom' (backgroundCustom). */
    background: "theme",
    backgroundCustom: "#1b2838",
    /** 'default', 'system', 'serif', 'mono' or 'custom' (fontCustom). */
    font: "default",
    fontCustom: "",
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
    nightSchedule: "off",
    nightFrom: "22:00",
    nightTo: "07:00"
  };
  const DEFAULT_SETTINGS = {
    /** UI language: 'auto' or one of SUPPORTED_LOCALES. */
    language: "auto",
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
      position: "bottom-right",
      duration: 5e3
    }
  };
  function getDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
  }
  const Codes = {
    /** A bus listener threw while handling an event. */
    BUS_LISTENER: "SP-1001",
    /** Persisting settings to GM storage failed. */
    SETTINGS_PERSIST: "SP-1002",
    /** No provider is registered for the configured provider id. */
    UNKNOWN_PROVIDER: "SP-1101",
    /** Provider request failed (network, timeout, HTTP status). */
    REQUEST_FAILED: "SP-1110",
    /** Provider answered 200 but the payload was unusable. */
    BAD_RESPONSE: "SP-1111",
    /** Translating one content block failed (logged once, with cause). */
    TRANSLATE_FAILED: "SP-1201",
    /** Reading the translation cache from GM storage failed. */
    CACHE_LOAD: "SP-1210",
    /** Writing the translation cache to GM storage failed. */
    CACHE_PERSIST: "SP-1211",
    /** A target selector threw during a DOM scan. */
    BAD_SELECTOR: "SP-1220",
    /** A regional price request failed (network, timeout, HTTP status). */
    PRICE_REQUEST: "SP-1310",
    /** A regional price response was unusable. */
    PRICE_RESPONSE: "SP-1311",
    /** Exchange rates could not be loaded from any provider. */
    FX_RATES: "SP-1313",
    /** Reading or writing the regional price cache failed. */
    PRICE_CACHE: "SP-1312",
    /** Region bypass guest request failed (network, timeout, HTTP status). */
    REGION_REQUEST: "SP-1410",
    /** Region bypass guest response held no usable store content. */
    REGION_RESPONSE: "SP-1411",
    /** Region bypass run failed (logged once at the outermost point). */
    REGION_FAILED: "SP-1413",
    /** Guest content transplant failed (rewrite fallback takes over). */
    TRANSPLANT: "SP-1414",
    /** Queue action (wishlist/follow/ignore) on a restored page failed. */
    REGION_QUEUE: "SP-1415",
    /** Region search run failed (logged once at the outermost point). */
    SEARCH_FAILED: "SP-1416",
    /** An add-on content request failed (network, timeout, HTTP status). */
    DLC_REQUEST: "SP-1510",
    /** An add-on content response was unusable. */
    DLC_RESPONSE: "SP-1511",
    /** Reading or writing the add-on cache failed. */
    DLC_CACHE: "SP-1512",
    /** Reading the owned-apps list failed. */
    DLC_OWNED: "SP-1513",
    /** A game-page block found no anchor to mount on (error/age/region page). */
    NO_ANCHOR: "SP-1514"
  };
  const BADGE_STYLE = "background:#8a3030;color:#fff;border-radius:2px;padding:1px 6px;font-weight:bold";
  const WARN_BADGE_STYLE = "background:#6b5416;color:#ffe1a8;border-radius:2px;padding:1px 6px;font-weight:bold";
  const CODE_STYLE = "font-weight:bold";
  const INFO_STYLE = "color:#8f98a0";
  function isVerbose() {
    try {
      if (typeof window !== "undefined" && window.__SP_DEBUG__ === true) return true;
    } catch (e) {
    }
    try {
      return localStorage.getItem("sp_debug") === "1";
    } catch (e) {
      return false;
    }
  }
  function fail(code, message, details, cause) {
    const error = new Error(`[${code}] ${message}`);
    error.code = code;
    if (details !== void 0) error.details = details;
    if (cause !== void 0) error.cause = cause;
    return error;
  }
  function previewText(text, maxLength = 120) {
    const value = String(text != null ? text : "").replace(/\s+/g, " ").trim();
    if (value.length <= maxLength) return value;
    return `${value.slice(0, maxLength - 1).trim()}…`;
  }
  function print(printer, badgeStyle, code, message, details) {
    if (details === void 0) {
      printer(`%cSteam Plus%c ${code} ${message}`, badgeStyle, CODE_STYLE);
    } else {
      printer(`%cSteam Plus%c ${code} ${message}`, badgeStyle, CODE_STYLE, details);
    }
  }
  function logError(code, message, details) {
    print(console.error, BADGE_STYLE, code, message, details);
  }
  function logWarn(code, message, details) {
    print(console.warn, WARN_BADGE_STYLE, code, message, details);
  }
  function logInfo$1(area, message, details) {
    if (!isVerbose()) return;
    if (details === void 0) {
      console.info(`%cSteam Plus · ${area}%c ${message}`, INFO_STYLE, "");
    } else {
      console.info(`%cSteam Plus · ${area}%c ${message}`, INFO_STYLE, "", details);
    }
  }
  const listeners$1 = /* @__PURE__ */ new Map();
  function on(event, fn) {
    if (!listeners$1.has(event)) listeners$1.set(event, /* @__PURE__ */ new Set());
    listeners$1.get(event).add(fn);
    return () => off(event, fn);
  }
  function off(event, fn) {
    var _a;
    (_a = listeners$1.get(event)) == null ? void 0 : _a.delete(fn);
  }
  function emit(event, payload) {
    var _a;
    (_a = listeners$1.get(event)) == null ? void 0 : _a.forEach((fn) => {
      try {
        fn(payload);
      } catch (error) {
        logError(Codes.BUS_LISTENER, `listener for "${event}" failed`, { event, error });
      }
    });
  }
  const SUPPORTED_LOCALES = [
    "en",
    "ru",
    "de",
    "es",
    "fr",
    "pt-BR",
    "zh-CN",
    "ja",
    "ko",
    "pl"
  ];
  const LOCALE_ALIASES = {
    en: "en",
    "en-us": "en",
    "en-gb": "en",
    ru: "ru",
    "ru-ru": "ru",
    de: "de",
    "de-de": "de",
    es: "es",
    "es-es": "es",
    "es-419": "es",
    fr: "fr",
    "fr-fr": "fr",
    "pt-br": "pt-BR",
    pt: "pt-BR",
    "pt-pt": "pt-BR",
    "zh-cn": "zh-CN",
    "zh-sg": "zh-CN",
    zh: "zh-CN",
    ja: "ja",
    "ja-jp": "ja",
    ko: "ko",
    "ko-kr": "ko",
    pl: "pl",
    "pl-pl": "pl"
  };
  const LOCALE_NATIVE_NAMES = {
    en: "English",
    ru: "Русский",
    de: "Deutsch",
    es: "Español",
    fr: "Français",
    "pt-BR": "Português (Brasil)",
    "zh-CN": "简体中文",
    ja: "日本語",
    ko: "한국어",
    pl: "Polski"
  };
  const en = {
    "menu.settings": "Settings Steam Plus",
    "tab.general": "General",
    "tab.appearance": "Appearance",
    "tab.translation": "Translation",
    "tab.gamepage": "Game page",
    "tab.prices": "Prices",
    "tab.cache": "Cache",
    "tab.about": "About",
    "tab.backup": "Backup",
    "tab.general.desc": "Interface language and notifications.",
    "tab.appearance.desc": "Theme, accent, font, effects and night mode.",
    "tab.translation.desc": "Translate descriptions, reviews, comments and news.",
    "tab.gamepage.desc": "Hide unneeded blocks on game pages.",
    "tab.prices.desc": "Compare regional prices and convert currency.",
    "tab.links": "External links",
    "tab.links.desc": "Quick links to other stores and databases.",
    "tab.dlc": "Add-ons",
    "tab.dlc.desc": "DLC list with prices and ownership status.",
    "tab.region": "Region",
    "tab.region.desc": "Load store pages blocked in your region.",
    "tab.cache.desc": "Stored translations and storage usage.",
    "tab.about.desc": "Version, author and source code.",
    "tab.backup.desc": "Export settings to a file and import them back.",
    "panel.search": "Search settings",
    "panel.searchPlaceholder": "Search settings",
    "panel.searchEmpty": "No settings found",
    "panel.searchEmptyHint": "Try a shorter word or another page name.",
    "panel.searchClear": "Clear search",
    "panel.searchResults": "Search results",
    "panel.livePreview": "Live preview",
    "panel.appliesOnSave": "Applies on save",
    "panel.unsavedChanges": "{count} unsaved changes",
    "panel.noChanges": "All changes saved",
    "panel.previewTitle": "Preview",
    "panel.previewHint": "Hover a setting to highlight the matching part of the page.",
    "panel.previewCollapse": "Collapse preview",
    "panel.previewExpand": "Expand preview",
    "panel.resize": "Resize settings panel",
    "panel.groupSettings": "Settings",
    "panel.groupSystem": "System",
    "panel.onSaveNetwork": "Changing this fetches new data, so it applies after Save.",
    "panel.onSaveReload": "Changing this can reload the page, so it applies after Save.",
    "common.on": "On",
    "common.off": "Off",
    "common.auto": "Auto",
    "common.close": "Close",
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.reset": "Reset to defaults",
    "common.saved": "Saved",
    "common.settings": "Settings",
    "general.language": "Interface language",
    "general.languageDesc": "Language of the Steam Plus settings panel.",
    "general.saveHint": "Changes preview on the page immediately; Save keeps them.",
    "reset.confirm": "Reset all settings to their defaults?",
    "general.toasts": "Notifications",
    "toasts.enabled": "Toast notifications",
    "toasts.enabledDesc": "Show success and error popups for settings and translations.",
    "toasts.position": "Position on screen",
    "toasts.duration": "Auto-hide after (seconds)",
    "toasts.durationDesc": "0 keeps notifications until dismissed.",
    "toastPos.bottom-right": "Bottom right",
    "toastPos.bottom-left": "Bottom left",
    "toastPos.top-right": "Top right",
    "toastPos.top-left": "Top left",
    "appearance.themeSection": "Theme",
    "appearance.themeSectionDesc": "How the Steam Plus interface is colored.",
    "appearance.enabled": "Appearance enabled",
    "appearance.enabledDesc": "Master switch for every look option below.",
    "appearance.theme": "Interface theme",
    "appearance.themeDesc": "Auto follows the page; Dark or Light pins the Steam Plus UI.",
    "appearance.theme.auto": "Auto",
    "appearance.theme.dark": "Dark",
    "appearance.theme.light": "Light",
    "appearance.siteSkin": "Repaint Steam",
    "appearance.siteSkinDesc": "Recolor Steam's own chrome with this palette. Colors only; layout, images and profile backgrounds are untouched.",
    "appearance.colorsSection": "Colors",
    "appearance.colorsSectionDesc": "Accent and surface colors for every injected block.",
    "appearance.accent": "Accent color",
    "appearance.accentDesc": "Drives buttons, focus rings, active rows and highlights.",
    "appearance.preset.steam": "Steam blue",
    "appearance.preset.green": "Green",
    "appearance.preset.teal": "Teal",
    "appearance.preset.orange": "Orange",
    "appearance.preset.red": "Red",
    "appearance.preset.pink": "Pink",
    "appearance.preset.violet": "Violet",
    "appearance.preset.slate": "Slate",
    "appearance.preset.sand": "Sand",
    "appearance.background": "Background",
    "appearance.backgroundDesc": "Keep the theme's surfaces, tint them with the accent, or pick a canvas color.",
    "appearance.background.theme": "Theme",
    "appearance.background.tint": "Accent tint",
    "appearance.background.custom": "Custom color",
    "appearance.backgroundCustom": "Canvas color",
    "appearance.backgroundCustomDesc": "Surfaces, text and controls are derived from this color.",
    "appearance.typographySection": "Typography",
    "appearance.typographySectionDesc": "Font used by Steam Plus and, optionally, Steam.",
    "appearance.font": "Font",
    "appearance.fontDesc": "No font is downloaded.",
    "appearance.font.default": "Motiva Sans",
    "appearance.font.system": "System UI",
    "appearance.font.serif": "Serif",
    "appearance.font.mono": "Monospace",
    "appearance.font.custom": "Custom",
    "appearance.fontCustom": "Font family",
    "appearance.fontCustomDesc": `A CSS font-family list, for example "'Noto Sans', Arial, sans-serif".`,
    "appearance.siteFont": "Use on Steam too",
    "appearance.siteFontDesc": "Apply the chosen font to Steam's text; code and icon fonts are excluded.",
    "appearance.effectsSection": "Effects",
    "appearance.effectsSectionDesc": "Surface and motion preferences.",
    "appearance.glass": "Glass surfaces",
    "appearance.glassDesc": "Blur the dock, toasts, dialogs and search behind a translucent surface.",
    "appearance.reduceMotion": "Reduce motion",
    "appearance.reduceMotionDesc": "Remove Steam Plus animations and smooth scrolling.",
    "appearance.nightSection": "Night",
    "appearance.nightSectionDesc": "Dim the page and warm its colors without changing the DOM.",
    "appearance.dim": "Dim",
    "appearance.dimDesc": "Darkens the whole page. 0 turns it off.",
    "appearance.blueLight": "Blue-light filter",
    "appearance.blueLightDesc": "Adds a warm cast to the whole page. 0 turns it off.",
    "appearance.nightSchedule": "When",
    "appearance.nightScheduleDesc": "Always, only while the page is dark, or between two times.",
    "appearance.nightSchedule.off": "Always",
    "appearance.nightSchedule.system": "When the page is dark",
    "appearance.nightSchedule.fixed": "On a schedule",
    "appearance.nightFrom": "From",
    "appearance.nightFromDesc": "Start of the night window.",
    "appearance.nightTo": "To",
    "appearance.nightToDesc": "End of the night window; may cross midnight.",
    "appearance.nightWindowHint": "The window may cross midnight; the end time is exclusive.",
    "appearance.demoStore": "Store",
    "appearance.demoPurchase": "Buy game",
    "appearance.demoButton": "Add to cart",
    "appearance.demoReview": "Recommended",
    "appearance.demoOff": "Appearance is off",
    "appearance.demoNight": "Night",
    "translation.title": "Translation",
    "translation.behavior": "Behavior",
    "translation.desc": "Translate Steam content: descriptions, reviews, comments and news.",
    "translation.enabled": "Translation enabled",
    "translation.enabledDesc": "Master switch for the translation feature.",
    "translation.provider": "Translation provider",
    "translation.providerDesc": "Service used to translate texts.",
    "provider.google-free": "Google (free)",
    "translation.trigger": "Translation mode",
    "translation.triggerDesc": "Translate automatically when content appears, or via a button.",
    "trigger.auto": "Automatically",
    "trigger.manual": "Via button",
    "translation.display": "Translation display",
    "translation.displayDesc": "Replace the original text or show the translation below it.",
    "display.below": "Below original",
    "display.replace": "Replace text",
    "translation.targetLanguage": "Target language",
    "translation.targetLanguageDesc": "Language to translate content into.",
    "targetLanguage.auto": "Same as Steam / browser",
    "translation.showCached": "Show saved translations instantly",
    "translation.showCachedDesc": "If a translation is already cached, display it right away without pressing the button.",
    "translation.scopes": "What to translate",
    "translation.scopesDesc": "Choose which content types are translated.",
    "scope.gameDescription": "Game descriptions",
    "scope.gameReviews": "Game reviews",
    "scope.profileComments": "Profile comments",
    "scope.gameNews": "News and events",
    "scope.newsArticle": "News article pages",
    "scope.guides": "Guides",
    "gamepage.title": "Game page",
    "gamepage.desc": "Declutter Steam game pages: hide blocks you never read.",
    "gamepage.enabled": "Hide game page blocks",
    "gamepage.enabledDesc": "Master switch for hiding blocks on game pages.",
    "gamepage.spotlightRevealed": "Temporarily revealed",
    "gamepage.blocks": "Hidden blocks",
    "gamepage.blocksDesc": "Choose which blocks to hide on game pages (store app pages).",
    "block.media": "Screenshots & trailers",
    "block.purchase": "Buy options & bundles",
    "block.description": "About this game",
    "block.dlc": "Content for this game (DLC)",
    "block.sysreq": "System requirements",
    "block.reviews": "User reviews",
    "block.curators": "What curators say",
    "block.events": "Events & announcements",
    "block.details": "Details & sidebar info",
    "block.recommendations": "Franchise & recommendations",
    "block.sale": "Sale event banner",
    "block.edition": "Edition & bundle contents",
    "block.earlyaccess": "Early Access notice",
    "gamepage.earlyAccess": "Early Access block",
    "gamepage.earlyAccessDesc": "Show the full Early Access Q&A, keep only the slim header, or hide the block entirely.",
    "earlyAccess.full": "Full",
    "earlyAccess.compact": "Compact",
    "earlyAccess.hidden": "Hidden",
    "prices.title": "Regional prices",
    "prices.desc": "Compare the game price across Steam store regions, right on the game page.",
    "prices.enabled": "Regional prices enabled",
    "prices.enabledDesc": "Master switch for the regional price comparison block.",
    "prices.autoLoad": "Load prices automatically",
    "prices.autoLoadDesc": "Off shows a load button on every game page instead.",
    "prices.position": "Block position",
    "prices.positionDesc": "Where the comparison block appears on game pages.",
    "pricesPos.purchase": "Above buy options",
    "pricesPos.sidebar": "Sidebar",
    "pricesPos.description": "Below description",
    "prices.sort": "Row order",
    "prices.sortDesc": "Price order uses approximate exchange rates.",
    "pricesSort.custom": "As listed",
    "pricesSort.priceAsc": "Lowest price first",
    "pricesSort.discountDesc": "Biggest discount first",
    "prices.conversion": "Currency conversion",
    "prices.conversionDesc": "Convert every price into one currency using live exchange rates.",
    "prices.convertTo": "Display currency",
    "prices.convertToDesc": "Auto uses the currency of the store you are browsing.",
    "convertTo.auto": "Auto (your store currency)",
    "convertTo.off": "Off (no conversion)",
    "prices.showConverted": "Show converted price",
    "prices.fxCache": "Rates cache lifetime",
    "prices.fxCacheDesc": "How long exchange rates are reused before a fresh request.",
    "fxTtl.1h": "1 hour",
    "fxTtl.6h": "6 hours",
    "fxTtl.24h": "24 hours",
    "fxTtl.7d": "7 days",
    "prices.fxCached": "Cached rates: {provider}, {date}",
    "prices.fxCacheEmpty": "No cached rates yet — open any game page once.",
    "prices.fxClear": "Clear rates cache",
    "prices.regions": "Compared regions",
    "prices.regionsDesc": "Store regions to fetch prices for (up to 24).",
    "prices.display": "Display",
    "prices.showOriginal": "Original price",
    "prices.showDiscount": "Discount badge",
    "prices.showSavings": "Savings vs your price",
    "prices.highlightCheapest": "Highlight cheapest",
    "prices.showHomeRow": "Your price row",
    "prices.collapsed": "Start collapsed",
    "prices.collapsedDesc": "Collapse the comparison block by default to save space; expand it with the header toggle.",
    "prices.colRegion": "Region",
    "prices.colPrice": "Price",
    "prices.colDiscount": "Discount",
    "prices.colSavings": "Savings",
    "prices.yours": "Your price",
    "prices.cheapest": "Lowest",
    "prices.load": "Load prices",
    "prices.loading": "Loading prices…",
    "prices.retry": "Retry",
    "prices.failed": "Could not load prices",
    "prices.noRegions": "Select at least one region in settings",
    "prices.updated": "Updated {time}",
    "prices.refresh": "Refresh prices",
    "prices.collapse": "Collapse block",
    "prices.expand": "Expand block",
    "prices.fxHint": "Exchange rates: {provider} ({date}).",
    "links.title": "External links",
    "links.desc": "Quick links to other stores and databases, right on the game page.",
    "links.enabled": "External links enabled",
    "links.enabledDesc": "Master switch for the external links block.",
    "links.position": "Block position",
    "links.positionDesc": "Where the links block appears on game pages.",
    "links.newTab": "Open in new tab",
    "links.newTabDesc": "Open external links in a new tab.",
    "links.list": "Links",
    "links.listDesc": "Links shown on game pages. Unresolvable templates are skipped.",
    "links.templateHelp": "URL template: use {name} for the game title and {appid} for the Steam id — e.g. https://store.epicgames.com/en-US/browse?q={name} or https://steamdb.info/app/{appid}/",
    "links.name": "Name",
    "links.namePlaceholder": "GOG",
    "links.url": "Link address",
    "links.urlPlaceholder": "https://www.gog.com/games?query={name}",
    "links.icon": "Icon address (optional)",
    "links.iconPlaceholder": "https://www.gog.com/favicon.ico",
    "links.add": "Add link",
    "links.remove": "Remove this link",
    "links.moveUp": "Move up",
    "links.moveDown": "Move down",
    "links.empty": "No links yet — add one below.",
    "links.restore": "Restore defaults",
    "links.preview": "Preview",
    "links.open": "Open",
    "dlc.title": "Add-on content",
    "dlc.desc": "List every add-on of the game with its price and whether you already own it.",
    "dlc.enabled": "Add-on content enabled",
    "dlc.enabledDesc": "Master switch for the add-on content block.",
    "dlc.position": "Block position",
    "dlc.positionDesc": "Where the add-on list appears on game pages.",
    "dlcPos.purchase": "Above buy options",
    "dlcPos.sidebar": "Sidebar",
    "dlcPos.description": "Below description",
    "dlc.sort": "Row order",
    "dlc.sortDesc": "“Not owned first” puts the add-ons you are missing on top.",
    "dlcSort.missing": "Not owned first",
    "dlcSort.store": "Steam order",
    "dlc.display": "Display",
    "dlc.collapsed": "Start collapsed",
    "dlc.collapsedDesc": "Collapse the add-on list by default to save space; expand it with the header toggle.",
    "dlc.showSummary": "Owned counter",
    "dlc.showOwned": "List owned add-ons",
    "dlc.showPrices": "Show prices",
    "dlc.showThumbnails": "Add-on images",
    "dlc.showReleaseDate": "Release dates",
    "dlc.viewerSection": "Image viewer",
    "dlc.viewer": "Enlarge on click",
    "dlc.viewerDesc": "Click an add-on image to open the built-in viewer: fit to screen, zoom with the wheel or +/−, drag to move, rotate, ← → to browse every add-on, Esc to close.",
    "dlc.viewerThumbnails": "Thumbnail strip",
    "dlc.viewerLoop": "Wrap around",
    "dlc.cache": "Add-on cache",
    "dlc.cacheDesc": "Add-on data (names, prices, images, release dates) is cached for a day, your ownership for 30 minutes.",
    "dlc.clearCache": "Clear add-on cache",
    "dlc.cacheCleared": "Add-on cache cleared.",
    "dlc.owned": "Owned",
    "dlc.free": "Free",
    "dlc.soon": "Coming soon",
    "dlc.released": "Released",
    "dlc.summary": "Owned {owned} of {total}",
    "dlc.loading": "Loading add-ons…",
    "dlc.loadingProgress": "Loading add-ons {done}/{total}…",
    "dlc.failed": "Could not load the add-on list",
    "dlc.retry": "Retry",
    "dlc.refresh": "Refresh add-ons",
    "dlc.collapse": "Collapse block",
    "dlc.expand": "Expand block",
    "dlc.updated": "Updated {time}",
    "dlc.empty": "No add-on content",
    "dlc.allOwned": "All add-ons are owned",
    "dlc.loginHint": "Sign in to Steam to see which add-ons you own.",
    "dlc.truncated": "Showing the first {count} add-ons",
    "region.title": "Region bypass",
    "region.desc": "Reload store pages blocked with “unavailable in your region” via an anonymous guest fetch (no account cookies).",
    "region.enabled": "Region bypass enabled",
    "region.enabledDesc": "Master switch for reloading blocked store pages.",
    "region.showBanner": "Show notice banner",
    "region.showBannerDesc": "Show a notice that the page was loaded via an anonymous guest fetch. Hidden by default; applies on the next reload.",
    "region.mode": "On blocked pages",
    "region.modeDesc": "Automatic replaces the error page immediately; manual shows an offer button first.",
    "regionMode.auto": "Automatically",
    "regionMode.manual": "Via button",
    "region.country": "Store country (cc)",
    "region.countryDesc": "Optional two-letter store country override for guest requests. Empty keeps your own country.",
    "region.searchTitle": "Search",
    "region.searchDesc": "Replace the store search box with Steam Plus search: guest-region results with review and price details.",
    "region.searchEnabled": "Region search enabled",
    "region.searchEnabledDesc": "Hide the native search box and show ours instead. Disabled keeps the Steam search untouched.",
    "region.searchRows": "Result rows",
    "region.searchRowsDesc": "How many games each overlay search shows.",
    "region.searchNote": "Uses the store country and proxy gateway from this tab. With an empty country the guest results match your own, so no extra rows appear.",
    "region.searchOpen": "Open region search",
    "region.searchHotkey": "Tip: press / anywhere in the store to open the search.",
    "region.proxy": "Proxy gateway",
    "region.proxyDesc": "For IP-based locks: route the anonymous fetch through an HTTP gateway in an unrestricted region.",
    "region.proxyEnabled": "Use proxy gateway",
    "region.proxyMode": "Gateway mode",
    "region.proxyModeDesc": "How the store URL is appended to host:port.",
    "regionProxyMode.gateway": "host:port/https://…",
    "regionProxyMode.path": "host:port/store.steampowered.com/…",
    "regionProxyMode.query": "host:port/?url=…",
    "region.proxyHost": "Host",
    "region.proxyPort": "Port",
    "region.proxyUser": "Username",
    "region.proxyPass": "Password",
    "region.bannerBadge": "Region blocked",
    "region.bannerTitle": "This page is unavailable in your region",
    "region.bannerBody": "Shown via anonymous guest fetch (no account cookies)",
    "region.bannerViaProxy": "via proxy gateway",
    "region.reload": "Reload",
    "region.retry": "Retry",
    "region.offer": "This page is blocked in your region. Load the store page without account cookies?",
    "region.offerButton": "Show store page",
    "region.loading": "Loading store page without account cookies…",
    "region.errorBlocked": "Still blocked by IP/region. Enable a proxy gateway in settings and point it to an unrestricted region.",
    "region.errorBlockedProxy": "Still blocked. The proxy IP is likely in a restricted region — try another exit node.",
    "region.errorAgeGate": "Steam returned an age gate. Press Retry — birthtime cookies are sent automatically.",
    "region.errorFailed": "Failed to load: {error}",
    "search.guestTitle": "Found in another region ({country})",
    "search.guestHint": "Missing from your store search — opens through the guest fetch.",
    "search.title": "Search all regions",
    "search.placeholder": "Search games in any region…",
    "search.loading": "Searching…",
    "search.empty": "No games found.",
    "search.free": "Free",
    "search.advanced": "Advanced search",
    "cache.usage": "Storage usage",
    "cache.contents": "Stored translations",
    "cache.clear": "Clear cache",
    "cache.cleared": "Cache cleared ({count})",
    "cache.empty": "Cache is empty",
    "cache.clearHint": "Removes all stored translations from this browser profile.",
    "cache.listEmpty": "No stored translations yet — translate something and it will appear here.",
    "cache.listMore": "…and {count} more",
    "cache.removeEntry": "Remove this entry",
    "cache.entries": "{count} entries",
    "cache.used": "{used} in {count} entries",
    "cache.free": "Free",
    "cache.pct": "{pct}% full",
    "about.blurb": "Improves Steam store and community pages: content translation with caching, and more to come.",
    "about.repo": "GitHub",
    "about.repoHint": "Source code, updates, and issue reports",
    "backup.export": "Export",
    "backup.exportDesc": "Save all current settings to a JSON file, or copy them to the clipboard.",
    "backup.download": "Download file",
    "backup.copy": "Copy to clipboard",
    "backup.copied": "Settings copied to the clipboard.",
    "backup.copyFailed": "Could not access the clipboard.",
    "backup.import": "Import",
    "backup.importDesc": "Load settings from a previously exported file. Current settings are overwritten.",
    "backup.chooseFile": "Choose file…",
    "backup.importConfirmTitle": "Import settings?",
    "backup.importConfirm": "This overwrites all current settings with the values from the file.",
    "backup.importDone": "Settings imported.",
    "backup.importInvalid": "Not a settings file: nothing was changed.",
    "toast.saved": "Settings saved",
    "toast.rateLimited": "Translation throttled",
    "toast.rateLimitedDesc": "Google is throttling requests right now. Blocks retry automatically — or press Retry later.",
    "toast.translateFailed": "Translation failed",
    "toast.translateFailedDesc": "Something went wrong. Press Retry on the block to try again.",
    "toast.unknownProvider": "Unknown translation provider",
    "toast.unknownProviderDesc": "Check the provider in settings and save again.",
    "toast.cacheCleared": "Target language changed — translation cache cleared.",
    "translate.button": "Translate",
    "translate.original": "Original",
    "translate.loading": "Translating...",
    "translate.loadingShort": "Translating",
    "translate.error": "Translation failed",
    "translate.retry": "Retry",
    "viewer.title": "Image viewer",
    "viewer.close": "Close",
    "viewer.prev": "Previous image",
    "viewer.next": "Next image",
    "viewer.zoomIn": "Zoom in",
    "viewer.zoomOut": "Zoom out",
    "viewer.reset": "Reset zoom and rotation",
    "viewer.rotate": "Rotate",
    "viewer.counter": "{current} / {total}",
    "viewer.failed": "Could not load the image",
    "viewer.open": "Open image",
    "viewer.thumbs": "Images",
    "viewer.hint": "Wheel or +/− to zoom · drag to move · ← → to browse · Esc to close",
    "queue.addToWishlist": "Add to your wishlist",
    "queue.onWishlist": "On Wishlist",
    "queue.addedNotice": "Item added to your wishlist!",
    "queue.oops": "Oops, sorry!",
    "queue.follow": "Follow",
    "queue.following": "Following",
    "queue.ignore": "Ignore",
    "queue.ignored": "Ignored",
    "queue.viewQueue": "View Your Queue",
    "queue.manageWishlist": "Manage your wishlist",
    "queue.removeWishlist": "Remove from your wishlist",
    "queue.ignoreDefault": "Ignore This (Default)",
    "queue.ignoreDefaultSub": "Hide from store, ignore notifications, and don’t use this to generate other recommendations.",
    "queue.playedElsewhere": "Played on Another Platform",
    "queue.playedElsewhereSub": "Hide from store. Can be used to generate recommendations.",
    "queue.actionFailed": "Could not save changes",
    "queue.actionFailedDesc": "There was a problem saving your changes. Please try again later."
  };
  const ru = {
    "menu.settings": "Настройки Steam Plus",
    "tab.general": "Общие",
    "tab.appearance": "Оформление",
    "tab.translation": "Перевод",
    "tab.gamepage": "Страница игры",
    "tab.prices": "Цены",
    "tab.cache": "Кэш",
    "tab.about": "О скрипте",
    "tab.backup": "Бэкап",
    "tab.general.desc": "Язык интерфейса и уведомления.",
    "tab.appearance.desc": "Тема, акцент, шрифт, эффекты и ночной режим.",
    "tab.translation.desc": "Перевод описаний, обзоров, комментариев и новостей.",
    "tab.gamepage.desc": "Скрывайте лишние блоки на страницах игр.",
    "tab.prices.desc": "Сравнение цен по регионам и конвертация валют.",
    "tab.links": "Внешние ссылки",
    "tab.links.desc": "Быстрые ссылки на другие магазины и базы данных.",
    "tab.dlc": "Дополнения",
    "tab.dlc.desc": "Список DLC с ценами и статусом покупки.",
    "tab.region": "Регион",
    "tab.region.desc": "Загрузка страниц магазина, заблокированных в вашем регионе.",
    "tab.cache.desc": "Сохранённые переводы и занятое место.",
    "tab.about.desc": "Версия, автор и исходный код.",
    "tab.backup.desc": "Выгрузка настроек в файл и загрузка обратно.",
    "panel.search": "Поиск настроек",
    "panel.searchPlaceholder": "Поиск настроек",
    "panel.searchEmpty": "Настройки не найдены",
    "panel.searchEmptyHint": "Попробуйте более короткое слово или другое название страницы.",
    "panel.searchClear": "Очистить поиск",
    "panel.searchResults": "Результаты поиска",
    "panel.livePreview": "Живое превью",
    "panel.appliesOnSave": "Применяется после сохранения",
    "panel.unsavedChanges": "{count} несохранённых изменений",
    "panel.noChanges": "Все изменения сохранены",
    "panel.previewTitle": "Превью",
    "panel.previewHint": "Наведите на настройку, чтобы подсветить соответствующую часть страницы.",
    "panel.previewCollapse": "Свернуть превью",
    "panel.previewExpand": "Развернуть превью",
    "panel.resize": "Изменить размер панели настроек",
    "panel.groupSettings": "Настройки",
    "panel.groupSystem": "Система",
    "panel.onSaveNetwork": "При изменении загружаются новые данные, поэтому оно применится после сохранения.",
    "panel.onSaveReload": "Изменение может перезагрузить страницу, поэтому оно применится после сохранения.",
    "common.on": "Вкл.",
    "common.off": "Выкл.",
    "common.auto": "Автоматически",
    "common.close": "Закрыть",
    "common.cancel": "Отмена",
    "common.save": "Сохранить",
    "common.reset": "Сбросить настройки",
    "common.saved": "Сохранено",
    "common.settings": "Настройки",
    "general.language": "Язык интерфейса",
    "general.languageDesc": "Язык панели настроек Steam Plus.",
    "general.saveHint": "Изменения сразу отображаются на странице, а сохранение их закрепляет.",
    "reset.confirm": "Сбросить все настройки к значениям по умолчанию?",
    "general.toasts": "Уведомления",
    "toasts.enabled": "Всплывающие уведомления",
    "toasts.enabledDesc": "Показывать всплывающие уведомления об успехах и ошибках настроек и перевода.",
    "toasts.position": "Положение на экране",
    "toasts.duration": "Скрывать через (секунд)",
    "toasts.durationDesc": "0 — не скрывать до закрытия вручную.",
    "toastPos.bottom-right": "Справа внизу",
    "toastPos.bottom-left": "Слева внизу",
    "toastPos.top-right": "Справа вверху",
    "toastPos.top-left": "Слева вверху",
    "appearance.themeSection": "Тема",
    "appearance.themeSectionDesc": "Как окрашивается интерфейс Steam Plus.",
    "appearance.enabled": "Оформление включено",
    "appearance.enabledDesc": "Главный переключатель всех параметров внешнего вида ниже.",
    "appearance.theme": "Тема интерфейса",
    "appearance.themeDesc": "«Авто» следует за страницей; «Тёмная» или «Светлая» фиксирует интерфейс Steam Plus.",
    "appearance.theme.auto": "Авто",
    "appearance.theme.dark": "Тёмная",
    "appearance.theme.light": "Светлая",
    "appearance.siteSkin": "Перекрасить Steam",
    "appearance.siteSkinDesc": "Перекрашивает собственный интерфейс Steam этой палитрой. Только цвета; вёрстка, изображения и фоны профилей не затрагиваются.",
    "appearance.colorsSection": "Цвета",
    "appearance.colorsSectionDesc": "Акцентные и поверхностные цвета для всех внедрённых блоков.",
    "appearance.accent": "Акцентный цвет",
    "appearance.accentDesc": "Определяет кнопки, фокусные рамки, активные строки и подсветки.",
    "appearance.preset.steam": "Синий Steam",
    "appearance.preset.green": "Зелёный",
    "appearance.preset.teal": "Бирюзовый",
    "appearance.preset.orange": "Оранжевый",
    "appearance.preset.red": "Красный",
    "appearance.preset.pink": "Розовый",
    "appearance.preset.violet": "Фиолетовый",
    "appearance.preset.slate": "Графитовый",
    "appearance.preset.sand": "Песочный",
    "appearance.background": "Фон",
    "appearance.backgroundDesc": "Оставьте поверхности темы, тонируйте их акцентом или выберите цвет холста.",
    "appearance.background.theme": "Тема",
    "appearance.background.tint": "Оттенок акцента",
    "appearance.background.custom": "Свой цвет",
    "appearance.backgroundCustom": "Цвет холста",
    "appearance.backgroundCustomDesc": "Поверхности, текст и элементы управления выводятся из этого цвета.",
    "appearance.typographySection": "Типографика",
    "appearance.typographySectionDesc": "Шрифт, используемый Steam Plus и, при желании, Steam.",
    "appearance.font": "Шрифт",
    "appearance.fontDesc": "Шрифты не загружаются.",
    "appearance.font.default": "Motiva Sans",
    "appearance.font.system": "Системный",
    "appearance.font.serif": "С засечками",
    "appearance.font.mono": "Моноширинный",
    "appearance.font.custom": "Свой",
    "appearance.fontCustom": "Семейство шрифтов",
    "appearance.fontCustomDesc": `Список CSS font-family, например "'Noto Sans', Arial, sans-serif".`,
    "appearance.siteFont": "Использовать и в Steam",
    "appearance.siteFontDesc": "Применяет выбранный шрифт к тексту Steam; шрифты кода и иконок исключены.",
    "appearance.effectsSection": "Эффекты",
    "appearance.effectsSectionDesc": "Настройки поверхностей и анимации.",
    "appearance.glass": "Стеклянные поверхности",
    "appearance.glassDesc": "Размывает панель, уведомления, диалоги и поиск за полупрозрачной поверхностью.",
    "appearance.reduceMotion": "Меньше анимации",
    "appearance.reduceMotionDesc": "Убирает анимации Steam Plus и плавную прокрутку.",
    "appearance.nightSection": "Ночь",
    "appearance.nightSectionDesc": "Приглушает страницу и делает её цвета теплее, не меняя DOM.",
    "appearance.dim": "Затемнение",
    "appearance.dimDesc": "Затемняет всю страницу. 0 отключает.",
    "appearance.blueLight": "Фильтр синего света",
    "appearance.blueLightDesc": "Добавляет тёплый оттенок всей странице. 0 отключает.",
    "appearance.nightSchedule": "Когда",
    "appearance.nightScheduleDesc": "Всегда, только когда страница тёмная, или между двумя часами.",
    "appearance.nightSchedule.off": "Всегда",
    "appearance.nightSchedule.system": "Когда страница тёмная",
    "appearance.nightSchedule.fixed": "По расписанию",
    "appearance.nightFrom": "С",
    "appearance.nightFromDesc": "Начало ночного окна.",
    "appearance.nightTo": "До",
    "appearance.nightToDesc": "Конец ночного окна; может проходить через полночь.",
    "appearance.nightWindowHint": "Окно может проходить через полночь; конечное время не включается.",
    "appearance.demoStore": "Магазин",
    "appearance.demoPurchase": "Купить игру",
    "appearance.demoButton": "В корзину",
    "appearance.demoReview": "Рекомендую",
    "appearance.demoOff": "Оформление выключено",
    "appearance.demoNight": "Ночь",
    "translation.title": "Перевод",
    "translation.behavior": "Поведение",
    "translation.desc": "Перевод контента Steam: описаний, отзывов, комментариев и новостей.",
    "translation.enabled": "Перевод включён",
    "translation.enabledDesc": "Глобальный переключатель функции перевода.",
    "translation.provider": "Провайдер перевода",
    "translation.providerDesc": "Сервис, используемый для перевода текстов.",
    "provider.google-free": "Google (бесплатный)",
    "translation.trigger": "Режим перевода",
    "translation.triggerDesc": "Переводить автоматически при появлении контента или по кнопке.",
    "trigger.auto": "Автоматически",
    "trigger.manual": "По кнопке",
    "translation.display": "Отображение перевода",
    "translation.displayDesc": "Заменять оригинальный текст или показывать перевод под ним.",
    "display.below": "Под оригиналом",
    "display.replace": "Заменять текст",
    "translation.targetLanguage": "Язык перевода",
    "translation.targetLanguageDesc": "На какой язык переводить контент.",
    "targetLanguage.auto": "Как в Steam / браузере",
    "translation.showCached": "Сразу показывать сохранённые переводы",
    "translation.showCachedDesc": "Если перевод уже есть в кэше, показать его сразу без нажатия кнопки.",
    "translation.scopes": "Что переводить",
    "translation.scopesDesc": "Выберите типы контента, которые нужно переводить.",
    "scope.gameDescription": "Описания игр",
    "scope.gameReviews": "Отзывы к играм",
    "scope.profileComments": "Комментарии в профиле",
    "scope.gameNews": "Новости и события",
    "scope.newsArticle": "Страницы новостей",
    "scope.guides": "Руководства",
    "gamepage.title": "Страница игры",
    "gamepage.desc": "Наведите порядок на страницах игр Steam: скрывайте ненужные блоки.",
    "gamepage.enabled": "Скрывать блоки страницы игры",
    "gamepage.enabledDesc": "Главный переключатель скрытия блоков на страницах игр.",
    "gamepage.spotlightRevealed": "Временно показано",
    "gamepage.blocks": "Скрытые блоки",
    "gamepage.blocksDesc": "Выберите блоки, которые нужно скрывать на страницах игр (страницы приложений магазина).",
    "block.media": "Скриншоты и трейлеры",
    "block.purchase": "Варианты покупки и наборы",
    "block.description": "Об игре",
    "block.dlc": "Контент для игры (DLC)",
    "block.sysreq": "Системные требования",
    "block.reviews": "Отзывы пользователей",
    "block.curators": "Мнение кураторов",
    "block.events": "События и анонсы",
    "block.details": "Детали и боковая панель",
    "block.recommendations": "Франшиза и рекомендации",
    "block.sale": "Баннер события распродажи",
    "block.edition": "Состав изданий и комплектов",
    "block.earlyaccess": "Плашка раннего доступа",
    "gamepage.earlyAccess": "Блок раннего доступа",
    "gamepage.earlyAccessDesc": "Показывать полные ответы разработчиков, оставить только компактный заголовок или скрыть блок целиком.",
    "earlyAccess.full": "Полный",
    "earlyAccess.compact": "Компактный",
    "earlyAccess.hidden": "Скрыт",
    "prices.title": "Региональные цены",
    "prices.desc": "Сравнивайте цену игры в разных регионах Steam прямо на странице игры.",
    "prices.enabled": "Региональные цены включены",
    "prices.enabledDesc": "Главный переключатель блока сравнения региональных цен.",
    "prices.autoLoad": "Загружать цены автоматически",
    "prices.autoLoadDesc": "Если выключено, на каждой странице игры будет кнопка загрузки.",
    "prices.position": "Положение блока",
    "prices.positionDesc": "Где показывать блок сравнения на страницах игр.",
    "pricesPos.purchase": "Над вариантами покупки",
    "pricesPos.sidebar": "Боковая панель",
    "pricesPos.description": "Под описанием",
    "prices.sort": "Порядок строк",
    "prices.sortDesc": "Порядок по цене использует примерные курсы валют.",
    "pricesSort.custom": "Как в списке",
    "pricesSort.priceAsc": "Сначала дешевле",
    "pricesSort.discountDesc": "Сначала больше скидка",
    "prices.conversion": "Конвертация валют",
    "prices.conversionDesc": "Пересчитывать все цены в одну валюту по живому курсу.",
    "prices.convertTo": "Валюта отображения",
    "prices.convertToDesc": "Авто — валюта магазина, который вы просматриваете.",
    "convertTo.auto": "Авто (валюта вашего магазина)",
    "convertTo.off": "Выкл (без конвертации)",
    "prices.showConverted": "Показывать цену в пересчёте",
    "prices.fxCache": "Время жизни кэша курсов",
    "prices.fxCacheDesc": "Как долго переиспользовать курсы валют до нового запроса.",
    "fxTtl.1h": "1 час",
    "fxTtl.6h": "6 часов",
    "fxTtl.24h": "24 часа",
    "fxTtl.7d": "7 дней",
    "prices.fxCached": "Кэш курсов: {provider}, {date}",
    "prices.fxCacheEmpty": "Кэша курсов пока нет — откройте любую страницу игры.",
    "prices.fxClear": "Очистить кэш курсов",
    "prices.regions": "Сравниваемые регионы",
    "prices.regionsDesc": "Регионы магазина, для которых загружать цены (до 24).",
    "prices.display": "Отображение",
    "prices.showOriginal": "Исходная цена",
    "prices.showDiscount": "Бейдж скидки",
    "prices.showSavings": "Выгода относительно вашей цены",
    "prices.highlightCheapest": "Выделять дешевле всего",
    "prices.showHomeRow": "Строка вашей цены",
    "prices.collapsed": "Сворачивать по умолчанию",
    "prices.collapsedDesc": "Блок сравнения свёрнут по умолчанию, чтобы занимать меньше места; разворачивается кнопкой в заголовке.",
    "prices.colRegion": "Регион",
    "prices.colPrice": "Цена",
    "prices.colDiscount": "Скидка",
    "prices.colSavings": "Выгода",
    "prices.yours": "Ваша цена",
    "prices.cheapest": "Дешевле всего",
    "prices.load": "Загрузить цены",
    "prices.loading": "Загрузка цен…",
    "prices.retry": "Повторить",
    "prices.failed": "Не удалось загрузить цены",
    "prices.noRegions": "Выберите хотя бы один регион в настройках",
    "prices.updated": "Обновлено в {time}",
    "prices.refresh": "Обновить цены",
    "prices.collapse": "Свернуть блок",
    "prices.expand": "Развернуть блок",
    "prices.fxHint": "Курсы валют: {provider} ({date}).",
    "links.title": "Внешние ссылки",
    "links.desc": "Быстрые ссылки на другие магазины и базы данных прямо на странице игры.",
    "links.enabled": "Внешние ссылки включены",
    "links.enabledDesc": "Главный переключатель блока внешних ссылок.",
    "links.position": "Положение блока",
    "links.positionDesc": "Где показывать блок ссылок на страницах игр.",
    "links.newTab": "Открывать в новой вкладке",
    "links.newTabDesc": "Открывать внешние ссылки в новой вкладке.",
    "links.list": "Ссылки",
    "links.listDesc": "Ссылки на страницах игр. Нерабочие шаблоны пропускаются.",
    "links.templateHelp": "Шаблон адреса: {name} — название игры, {appid} — id в Steam. Например: https://store.epicgames.com/en-US/browse?q={name} или https://steamdb.info/app/{appid}/",
    "links.name": "Название",
    "links.namePlaceholder": "GOG",
    "links.url": "Адрес ссылки",
    "links.urlPlaceholder": "https://www.gog.com/games?query={name}",
    "links.icon": "Адрес иконки (необязательно)",
    "links.iconPlaceholder": "https://www.gog.com/favicon.ico",
    "links.add": "Добавить ссылку",
    "links.remove": "Удалить ссылку",
    "links.moveUp": "Переместить выше",
    "links.moveDown": "Переместить ниже",
    "links.empty": "Пока нет ссылок — добавьте ниже.",
    "links.restore": "Вернуть стандартные",
    "links.preview": "Предпросмотр",
    "links.open": "Открыть",
    "dlc.title": "Контент для игры (DLC)",
    "dlc.desc": "Показывает все дополнения игры, их цену и то, куплены ли они у вас.",
    "dlc.enabled": "Контент для игры (DLC) включён",
    "dlc.enabledDesc": "Главный переключатель блока дополнений.",
    "dlc.position": "Положение блока",
    "dlc.positionDesc": "Где показывать список дополнений на страницах игр.",
    "dlcPos.purchase": "Над вариантами покупки",
    "dlcPos.sidebar": "Боковая панель",
    "dlcPos.description": "Под описанием",
    "dlc.sort": "Порядок строк",
    "dlc.sortDesc": "«Сначала не купленные» поднимает наверх дополнения, которых у вас нет.",
    "dlcSort.missing": "Сначала не купленные",
    "dlcSort.store": "Порядок Steam",
    "dlc.display": "Отображение",
    "dlc.collapsed": "Сворачивать по умолчанию",
    "dlc.collapsedDesc": "Список дополнений свёрнут по умолчанию, чтобы занимать меньше места; разворачивается кнопкой в заголовке.",
    "dlc.showSummary": "Счётчик купленных",
    "dlc.showOwned": "Показывать купленные дополнения",
    "dlc.showPrices": "Показывать цены",
    "dlc.showThumbnails": "Изображения дополнений",
    "dlc.showReleaseDate": "Даты выхода",
    "dlc.viewerSection": "Просмотр изображений",
    "dlc.viewer": "Увеличивать по клику",
    "dlc.viewerDesc": "Нажмите на изображение дополнения, чтобы открыть встроенный просмотрщик: по размеру экрана, масштаб колесом или +/−, перетаскивание для сдвига, поворот, ← → для перехода между дополнениями, Esc для закрытия.",
    "dlc.viewerThumbnails": "Полоса миниатюр",
    "dlc.viewerLoop": "Зациклить",
    "dlc.cache": "Кэш дополнений",
    "dlc.cacheDesc": "Данные дополнений (названия, цены, изображения, даты выхода) кэшируются на сутки, данные о покупке — на 30 минут.",
    "dlc.clearCache": "Очистить кэш дополнений",
    "dlc.cacheCleared": "Кэш дополнений очищен.",
    "dlc.owned": "Куплено",
    "dlc.free": "Бесплатно",
    "dlc.soon": "Скоро",
    "dlc.released": "Вышло",
    "dlc.summary": "Куплено {owned} из {total}",
    "dlc.loading": "Загрузка дополнений…",
    "dlc.loadingProgress": "Загрузка дополнений {done}/{total}…",
    "dlc.failed": "Не удалось загрузить список дополнений",
    "dlc.retry": "Повторить",
    "dlc.refresh": "Обновить дополнения",
    "dlc.collapse": "Свернуть блок",
    "dlc.expand": "Развернуть блок",
    "dlc.updated": "Обновлено в {time}",
    "dlc.empty": "Дополнений нет",
    "dlc.allOwned": "Все дополнения куплены",
    "dlc.loginHint": "Войдите в Steam, чтобы увидеть, какие дополнения у вас куплены.",
    "dlc.truncated": "Показаны первые {count} дополнений",
    "region.title": "Обход блокировки",
    "region.desc": "Перезагрузка страниц магазина с ошибкой «недоступно в вашем регионе» через анонимный гостевой запрос (без cookies аккаунта).",
    "region.enabled": "Обход блокировки включён",
    "region.enabledDesc": "Главный переключатель перезагрузки заблокированных страниц.",
    "region.showBanner": "Показывать плашку-уведомление",
    "region.showBannerDesc": "Показывает, что страница загружена через анонимный гостевой запрос. По умолчанию скрыта; применяется после перезагрузки.",
    "region.mode": "На заблокированных страницах",
    "region.modeDesc": "Авто сразу заменяет страницу ошибки; вручную — сначала показывает кнопку.",
    "regionMode.auto": "Автоматически",
    "regionMode.manual": "По кнопке",
    "region.country": "Страна магазина (cc)",
    "region.countryDesc": "Необязательный двухбуквенный код страны для гостевых запросов. Пусто — ваша страна.",
    "region.searchTitle": "Поиск",
    "region.searchDesc": "Заменяет строку поиска магазина поиском Steam Plus: гостевая выдача с оценками и ценами.",
    "region.searchEnabled": "Поиск по регионам включен",
    "region.searchEnabledDesc": "Скрывает нативный поиск и показывает наш. Выключено — поиск Steam не тронут.",
    "region.searchRows": "Строк в выдаче",
    "region.searchRowsDesc": "Сколько игр показывает каждый поиск в оверлее.",
    "region.searchNote": "Используются страна магазина и прокси-шлюз с этой вкладки. С пустой страной гостевая выдача совпадает с вашей, и дополнительных строк не будет.",
    "region.searchOpen": "Открыть поиск по регионам",
    "region.searchHotkey": "Подсказка: нажмите / в любом месте магазина, чтобы открыть поиск.",
    "region.proxy": "Прокси-шлюз",
    "region.proxyDesc": "При IP-блокировке: направлять анонимный запрос через HTTP-шлюз в открытом регионе.",
    "region.proxyEnabled": "Использовать прокси-шлюз",
    "region.proxyMode": "Режим шлюза",
    "region.proxyModeDesc": "Как адрес магазина добавляется к host:port.",
    "regionProxyMode.gateway": "host:port/https://…",
    "regionProxyMode.path": "host:port/store.steampowered.com/…",
    "regionProxyMode.query": "host:port/?url=…",
    "region.proxyHost": "Хост",
    "region.proxyPort": "Порт",
    "region.proxyUser": "Имя пользователя",
    "region.proxyPass": "Пароль",
    "region.bannerBadge": "Регион заблокирован",
    "region.bannerTitle": "Страница недоступна в вашем регионе",
    "region.bannerBody": "Показано через анонимный гостевой запрос (без cookies аккаунта)",
    "region.bannerViaProxy": "через прокси-шлюз",
    "region.reload": "Обновить",
    "region.retry": "Повторить",
    "region.offer": "Страница заблокирована в вашем регионе. Загрузить её без cookies аккаунта?",
    "region.offerButton": "Показать страницу",
    "region.loading": "Загрузка страницы без cookies аккаунта…",
    "region.errorBlocked": "Всё ещё заблокировано по IP/региону. Включите прокси-шлюз и направьте его в открытый регион.",
    "region.errorBlockedProxy": "Всё ещё заблокировано. IP прокси, вероятно, тоже в закрытом регионе — попробуйте другую точку выхода.",
    "region.errorAgeGate": "Steam показал проверку возраста. Нажмите «Повторить» — cookies возраста отправляются автоматически.",
    "region.errorFailed": "Не удалось загрузить: {error}",
    "search.guestTitle": "Найдено в другом регионе ({country})",
    "search.guestHint": "Нет в поиске вашего региона — откроется через гостевую загрузку.",
    "search.title": "Поиск по всем регионам",
    "search.placeholder": "Поиск игр в любом регионе…",
    "search.loading": "Ищем…",
    "search.empty": "Игры не найдены.",
    "search.free": "Бесплатно",
    "search.advanced": "Расширенный поиск",
    "cache.usage": "Использование хранилища",
    "cache.contents": "Сохранённые переводы",
    "cache.clear": "Очистить кэш",
    "cache.cleared": "Кэш очищен ({count})",
    "cache.empty": "Кэш пуст",
    "cache.clearHint": "Удаляет все сохранённые переводы из этого браузера.",
    "cache.listEmpty": "Пока нет сохранённых переводов — переведите что-нибудь, и оно появится здесь.",
    "cache.listMore": "…и ещё {count}",
    "cache.removeEntry": "Удалить эту запись",
    "cache.entries": "Записей: {count}",
    "cache.used": "{used} в {count} записях",
    "cache.free": "Свободно",
    "cache.pct": "Заполнено на {pct}%",
    "about.blurb": "Улучшает страницы магазина и сообщества Steam: перевод контента с кэшированием, дальше — больше.",
    "about.repo": "GitHub",
    "about.repoHint": "Исходный код, обновления и сообщения об ошибках",
    "backup.export": "Экспорт",
    "backup.exportDesc": "Сохраните текущие настройки в JSON-файл или скопируйте их в буфер обмена.",
    "backup.download": "Скачать файл",
    "backup.copy": "Скопировать",
    "backup.copied": "Настройки скопированы в буфер обмена.",
    "backup.copyFailed": "Не удалось получить доступ к буферу обмена.",
    "backup.import": "Импорт",
    "backup.importDesc": "Загрузите настройки из ранее выгруженного файла. Текущие настройки будут перезаписаны.",
    "backup.chooseFile": "Выбрать файл…",
    "backup.importConfirmTitle": "Импортировать настройки?",
    "backup.importConfirm": "Текущие настройки будут заменены значениями из файла.",
    "backup.importDone": "Настройки импортированы.",
    "backup.importInvalid": "Это не файл настроек: ничего не изменено.",
    "toast.saved": "Настройки сохранены",
    "toast.rateLimited": "Перевод временно ограничен",
    "toast.rateLimitedDesc": "Google временно ограничивает запросы. Блоки повторят попытку сами — или нажмите «Повторить» позже.",
    "toast.translateFailed": "Ошибка перевода",
    "toast.translateFailedDesc": "Что-то пошло не так. Нажмите «Повторить» на блоке.",
    "toast.unknownProvider": "Неизвестный провайдер перевода",
    "toast.unknownProviderDesc": "Проверьте провайдер в настройках и сохраните снова.",
    "toast.cacheCleared": "Язык перевода изменён — кэш переводов очищен.",
    "translate.button": "Перевести",
    "translate.original": "Оригинал",
    "translate.loading": "Перевод…",
    "translate.loadingShort": "Перевод",
    "translate.error": "Ошибка перевода",
    "translate.retry": "Повторить",
    "viewer.title": "Просмотрщик изображений",
    "viewer.close": "Закрыть",
    "viewer.prev": "Предыдущее изображение",
    "viewer.next": "Следующее изображение",
    "viewer.zoomIn": "Увеличить",
    "viewer.zoomOut": "Уменьшить",
    "viewer.reset": "Сбросить масштаб и поворот",
    "viewer.rotate": "Повернуть",
    "viewer.counter": "{current} / {total}",
    "viewer.failed": "Не удалось загрузить изображение",
    "viewer.open": "Открыть изображение",
    "viewer.thumbs": "Изображения",
    "viewer.hint": "Колесо или +/− для масштаба · перетаскивание для сдвига · ← → для перехода · Esc для закрытия",
    "queue.addToWishlist": "Добавить в желаемое",
    "queue.onWishlist": "В желаемом",
    "queue.addedNotice": "Игра добавлена в желаемое!",
    "queue.oops": "Упс, извините!",
    "queue.follow": "Отслеживать",
    "queue.following": "Отслеживается",
    "queue.ignore": "Игнорировать",
    "queue.ignored": "Игнорируется",
    "queue.viewQueue": "Посмотреть очередь",
    "queue.manageWishlist": "Управление списком желаемого",
    "queue.removeWishlist": "Убрать из желаемого",
    "queue.ignoreDefault": "Игнорировать (по умолчанию)",
    "queue.ignoreDefaultSub": "Скрыть из магазина, отключить уведомления и не использовать для рекомендаций.",
    "queue.playedElsewhere": "Играл на другой платформе",
    "queue.playedElsewhereSub": "Скрыть из магазина. Может использоваться для рекомендаций.",
    "queue.actionFailed": "Не удалось сохранить изменения",
    "queue.actionFailedDesc": "Возникла проблема при сохранении изменений. Попробуйте позже."
  };
  const de = {
    "menu.settings": "Einstellungen Steam Plus",
    "tab.general": "Allgemein",
    "tab.appearance": "Darstellung",
    "tab.translation": "Übersetzung",
    "tab.gamepage": "Spielseite",
    "tab.prices": "Preise",
    "tab.cache": "Cache",
    "tab.about": "Über das Skript",
    "tab.backup": "Backup",
    "tab.general.desc": "Oberflächensprache und Benachrichtigungen.",
    "tab.appearance.desc": "Thema, Akzent, Schrift, Effekte und Nachtmodus.",
    "tab.translation.desc": "Beschreibungen, Rezensionen, Kommentare und News übersetzen.",
    "tab.gamepage.desc": "Unerwünschte Blöcke auf Spieleseiten ausblenden.",
    "tab.prices.desc": "Regionale Preise vergleichen und Währung umrechnen.",
    "tab.links": "Externe Links",
    "tab.links.desc": "Schnellzugriff auf andere Shops und Datenbanken.",
    "tab.dlc": "Zusatzinhalte",
    "tab.dlc.desc": "Liste der Zusatzinhalte mit Preisen und Besitzstatus.",
    "tab.region": "Region",
    "tab.region.desc": "In deiner Region blockierte Store-Seiten laden.",
    "tab.cache.desc": "Gespeicherte Übersetzungen und Speichernutzung.",
    "tab.about.desc": "Version, Autor und Quellcode.",
    "tab.backup.desc": "Einstellungen in eine Datei exportieren und wieder importieren.",
    "panel.search": "Einstellungen durchsuchen",
    "panel.searchPlaceholder": "Einstellungen durchsuchen",
    "panel.searchEmpty": "Keine Einstellungen gefunden",
    "panel.searchEmptyHint": "Versuche ein kürzeres Wort oder einen anderen Seitennamen.",
    "panel.searchClear": "Suche löschen",
    "panel.searchResults": "Suchergebnisse",
    "panel.livePreview": "Live-Vorschau",
    "panel.appliesOnSave": "Wird beim Speichern angewendet",
    "panel.unsavedChanges": "{count} ungespeicherte Änderungen",
    "panel.noChanges": "Alle Änderungen gespeichert",
    "panel.previewTitle": "Vorschau",
    "panel.previewHint": "Fahre über eine Einstellung, um den passenden Teil der Seite hervorzuheben.",
    "panel.previewCollapse": "Vorschau einklappen",
    "panel.previewExpand": "Vorschau ausklappen",
    "panel.resize": "Größe des Einstellungsfensters ändern",
    "panel.groupSettings": "Einstellungen",
    "panel.groupSystem": "System",
    "panel.onSaveNetwork": "Diese Änderung lädt neue Daten und wird deshalb erst nach dem Speichern angewendet.",
    "panel.onSaveReload": "Diese Änderung kann die Seite neu laden und wird deshalb erst nach dem Speichern angewendet.",
    "common.on": "Ein",
    "common.off": "Aus",
    "common.auto": "Automatisch",
    "common.close": "Schließen",
    "common.cancel": "Abbrechen",
    "common.save": "Speichern",
    "common.reset": "Auf Standard zurücksetzen",
    "common.saved": "Gespeichert",
    "common.settings": "Einstellungen",
    "general.language": "Sprache der Oberfläche",
    "general.languageDesc": "Sprache des Steam-Plus-Einstellungsbereichs.",
    "general.saveHint": "Änderungen werden sofort auf der Seite angezeigt; Speichern behält sie.",
    "reset.confirm": "Alle Einstellungen auf die Standardwerte zurücksetzen?",
    "general.toasts": "Benachrichtigungen",
    "toasts.enabled": "Popup-Benachrichtigungen",
    "toasts.enabledDesc": "Erfolgs- und Fehlermeldungen für Einstellungen und Übersetzungen anzeigen.",
    "toasts.position": "Position auf dem Bildschirm",
    "toasts.duration": "Automatisch ausblenden nach (Sekunden)",
    "toasts.durationDesc": "0 = bleibt, bis es geschlossen wird.",
    "toastPos.bottom-right": "Unten rechts",
    "toastPos.bottom-left": "Unten links",
    "toastPos.top-right": "Oben rechts",
    "toastPos.top-left": "Oben links",
    "appearance.themeSection": "Thema",
    "appearance.themeSectionDesc": "Wie die Steam-Plus-Oberfläche eingefärbt wird.",
    "appearance.enabled": "Darstellung aktiviert",
    "appearance.enabledDesc": "Hauptschalter für alle Darstellungsoptionen unten.",
    "appearance.theme": "Oberflächenthema",
    "appearance.themeDesc": "Automatisch folgt der Seite; Dunkel oder Hell legt die Steam-Plus-Oberfläche fest.",
    "appearance.theme.auto": "Automatisch",
    "appearance.theme.dark": "Dunkel",
    "appearance.theme.light": "Hell",
    "appearance.siteSkin": "Steam neu einfärben",
    "appearance.siteSkinDesc": "Färbt Steams eigene Oberfläche mit dieser Palette. Nur Farben; Layout, Bilder und Profilhintergründe bleiben unberührt.",
    "appearance.colorsSection": "Farben",
    "appearance.colorsSectionDesc": "Akzent- und Oberflächenfarben für alle eingefügten Blöcke.",
    "appearance.accent": "Akzentfarbe",
    "appearance.accentDesc": "Bestimmt Schaltflächen, Fokusringe, aktive Zeilen und Hervorhebungen.",
    "appearance.preset.steam": "Steam-Blau",
    "appearance.preset.green": "Grün",
    "appearance.preset.teal": "Türkis",
    "appearance.preset.orange": "Orange",
    "appearance.preset.red": "Rot",
    "appearance.preset.pink": "Rosa",
    "appearance.preset.violet": "Violett",
    "appearance.preset.slate": "Schiefer",
    "appearance.preset.sand": "Sand",
    "appearance.background": "Hintergrund",
    "appearance.backgroundDesc": "Oberflächen des Themas behalten, mit dem Akzent tönen oder eine Leinwandfarbe wählen.",
    "appearance.background.theme": "Thema",
    "appearance.background.tint": "Akzenttönung",
    "appearance.background.custom": "Eigene Farbe",
    "appearance.backgroundCustom": "Leinwandfarbe",
    "appearance.backgroundCustomDesc": "Oberflächen, Text und Bedienelemente werden aus dieser Farbe abgeleitet.",
    "appearance.typographySection": "Typografie",
    "appearance.typographySectionDesc": "Schrift für Steam Plus und optional für Steam.",
    "appearance.font": "Schrift",
    "appearance.fontDesc": "Es wird keine Schrift heruntergeladen.",
    "appearance.font.default": "Motiva Sans",
    "appearance.font.system": "Systemschrift",
    "appearance.font.serif": "Serif",
    "appearance.font.mono": "Monospace",
    "appearance.font.custom": "Eigene",
    "appearance.fontCustom": "Schriftfamilie",
    "appearance.fontCustomDesc": `Eine CSS-font-family-Liste, zum Beispiel "'Noto Sans', Arial, sans-serif".`,
    "appearance.siteFont": "Auch auf Steam verwenden",
    "appearance.siteFontDesc": "Wendet die gewählte Schrift auf Steams Text an; Code- und Symbolschriften sind ausgenommen.",
    "appearance.effectsSection": "Effekte",
    "appearance.effectsSectionDesc": "Einstellungen für Oberflächen und Bewegung.",
    "appearance.glass": "Gläserne Oberflächen",
    "appearance.glassDesc": "Hinterlegt Dock, Hinweise, Dialoge und Suche mit einer durchscheinenden Fläche und Weichzeichner.",
    "appearance.reduceMotion": "Bewegung reduzieren",
    "appearance.reduceMotionDesc": "Entfernt Animationen von Steam Plus und sanftes Scrollen.",
    "appearance.nightSection": "Nacht",
    "appearance.nightSectionDesc": "Dämpft die Seite und wärmt ihre Farben, ohne das DOM zu ändern.",
    "appearance.dim": "Abdunkeln",
    "appearance.dimDesc": "Verdunkelt die ganze Seite. 0 schaltet es aus.",
    "appearance.blueLight": "Blaulichtfilter",
    "appearance.blueLightDesc": "Legt einen warmen Farbton über die ganze Seite. 0 schaltet ihn aus.",
    "appearance.nightSchedule": "Wann",
    "appearance.nightScheduleDesc": "Immer, nur wenn die Seite dunkel ist, oder zwischen zwei Uhrzeiten.",
    "appearance.nightSchedule.off": "Immer",
    "appearance.nightSchedule.system": "Wenn die Seite dunkel ist",
    "appearance.nightSchedule.fixed": "Nach Zeitplan",
    "appearance.nightFrom": "Von",
    "appearance.nightFromDesc": "Beginn des Nachtfensters.",
    "appearance.nightTo": "Bis",
    "appearance.nightToDesc": "Ende des Nachtfensters; kann über Mitternacht reichen.",
    "appearance.nightWindowHint": "Das Fenster kann über Mitternacht reichen; die Endzeit ist exklusiv.",
    "appearance.demoStore": "Shop",
    "appearance.demoPurchase": "Spiel kaufen",
    "appearance.demoButton": "In den Warenkorb",
    "appearance.demoReview": "Empfohlen",
    "appearance.demoOff": "Darstellung ist aus",
    "appearance.demoNight": "Nacht",
    "translation.title": "Übersetzung",
    "translation.behavior": "Verhalten",
    "translation.desc": "Übersetzung von Steam-Inhalten: Beschreibungen, Rezensionen, Kommentare und Neuigkeiten.",
    "translation.enabled": "Übersetzung aktiv",
    "translation.enabledDesc": "Hauptschalter der Übersetzungsfunktion.",
    "translation.provider": "Übersetzungsanbieter",
    "translation.providerDesc": "Dienst, der zum Übersetzen der Texte verwendet wird.",
    "provider.google-free": "Google (kostenlos)",
    "translation.trigger": "Übersetzungsmodus",
    "translation.triggerDesc": "Automatisch beim Erscheinen von Inhalten oder per Schaltfläche übersetzen.",
    "trigger.auto": "Automatisch",
    "trigger.manual": "Per Schaltfläche",
    "translation.display": "Anzeige der Übersetzung",
    "translation.displayDesc": "Originaltext ersetzen oder die Übersetzung darunter anzeigen.",
    "display.below": "Unter dem Original",
    "display.replace": "Text ersetzen",
    "translation.targetLanguage": "Zielsprache",
    "translation.targetLanguageDesc": "In welche Sprache der Inhalt übersetzt wird.",
    "targetLanguage.auto": "Wie Steam / Browser",
    "translation.showCached": "Gespeicherte Übersetzungen sofort anzeigen",
    "translation.showCachedDesc": "Liegt eine Übersetzung bereits im Cache, wird sie ohne Klick angezeigt.",
    "translation.scopes": "Was übersetzt wird",
    "translation.scopesDesc": "Wählen Sie die Inhaltstypen aus, die übersetzt werden sollen.",
    "scope.gameDescription": "Spielbeschreibungen",
    "scope.gameReviews": "Spieler-Rezensionen",
    "scope.profileComments": "Profilkommentare",
    "scope.gameNews": "Neuigkeiten und Events",
    "scope.newsArticle": "Nachrichtenseiten",
    "scope.guides": "Anleitungen",
    "gamepage.title": "Spielseite",
    "gamepage.desc": "Steam-Spielseiten aufräumen: Blöcke ausblenden, die du nie liest.",
    "gamepage.enabled": "Blöcke der Spielseite ausblenden",
    "gamepage.enabledDesc": "Hauptschalter zum Ausblenden von Blöcken auf Spielseiten.",
    "gamepage.spotlightRevealed": "Vorübergehend eingeblendet",
    "gamepage.blocks": "Ausgeblendete Blöcke",
    "gamepage.blocksDesc": "Wähle, welche Blöcke auf Spielseiten (Store-App-Seiten) ausgeblendet werden.",
    "block.media": "Screenshots & Trailer",
    "block.purchase": "Kaufoptionen & Bundles",
    "block.description": "Über dieses Spiel",
    "block.dlc": "Inhalte für dieses Spiel (DLC)",
    "block.sysreq": "Systemanforderungen",
    "block.reviews": "Nutzerrezensionen",
    "block.curators": "Was Kuratoren sagen",
    "block.events": "Events & Ankündigungen",
    "block.details": "Details & Seitenleiste",
    "block.recommendations": "Franchise & Empfehlungen",
    "block.sale": "Sale-Event-Banner",
    "block.edition": "Inhalte von Editionen & Paketen",
    "block.earlyaccess": "Early-Access-Hinweis",
    "gamepage.earlyAccess": "Early-Access-Block",
    "gamepage.earlyAccessDesc": "Vollständige Early-Access-Fragen zeigen, nur die kompakte Kopfzeile behalten oder den Block ganz ausblenden.",
    "earlyAccess.full": "Voll",
    "earlyAccess.compact": "Kompakt",
    "earlyAccess.hidden": "Ausgeblendet",
    "prices.title": "Regionale Preise",
    "prices.desc": "Vergleiche den Spielpreis über Steam-Store-Regionen direkt auf der Spielseite.",
    "prices.enabled": "Regionale Preise aktiviert",
    "prices.enabledDesc": "Hauptschalter für den regionalen Preisvergleich.",
    "prices.autoLoad": "Preise automatisch laden",
    "prices.autoLoadDesc": "Aus zeigt stattdessen eine Lade-Schaltfläche auf jeder Spielseite.",
    "prices.position": "Blockposition",
    "prices.positionDesc": "Wo der Vergleichsblock auf Spielseiten erscheint.",
    "pricesPos.purchase": "Über den Kaufoptionen",
    "pricesPos.sidebar": "Seitenleiste",
    "pricesPos.description": "Unter der Beschreibung",
    "prices.sort": "Zeilenfolge",
    "prices.sortDesc": "Die Preisreihenfolge nutzt ungefähre Wechselkurse.",
    "pricesSort.custom": "Wie aufgelistet",
    "pricesSort.priceAsc": "Günstigste zuerst",
    "pricesSort.discountDesc": "Größter Rabatt zuerst",
    "prices.conversion": "Währungsumrechnung",
    "prices.conversionDesc": "Alle Preise mit Live-Wechselkursen in eine Währung umrechnen.",
    "prices.convertTo": "Anzeigewährung",
    "prices.convertToDesc": "Auto nutzt die Währung des geöffneten Stores.",
    "convertTo.auto": "Auto (deine Store-Währung)",
    "convertTo.off": "Aus (keine Umrechnung)",
    "prices.showConverted": "Umrechnung anzeigen",
    "prices.fxCache": "Cache-Dauer der Kurse",
    "prices.fxCacheDesc": "Wie lange Wechselkurse wiederverwendet werden, bevor sie neu geladen werden.",
    "fxTtl.1h": "1 Stunde",
    "fxTtl.6h": "6 Stunden",
    "fxTtl.24h": "24 Stunden",
    "fxTtl.7d": "7 Tage",
    "prices.fxCached": "Gespeicherte Kurse: {provider}, {date}",
    "prices.fxCacheEmpty": "Noch keine gespeicherten Kurse — öffne einmal eine Spielseite.",
    "prices.fxClear": "Kurs-Cache leeren",
    "prices.regions": "Verglichene Regionen",
    "prices.regionsDesc": "Store-Regionen, für die Preise geladen werden (bis zu 24).",
    "prices.display": "Anzeige",
    "prices.showOriginal": "Originalpreis",
    "prices.showDiscount": "Rabatt-Badge",
    "prices.showSavings": "Ersparnis ggü. deinem Preis",
    "prices.highlightCheapest": "Günstigste hervorheben",
    "prices.showHomeRow": "Eigene Preiszeile",
    "prices.collapsed": "Standardmäßig eingeklappt",
    "prices.collapsedDesc": "Der Vergleichsblock startet eingeklappt und spart Platz; per Schalter in der Kopfzeile aufklappen.",
    "prices.colRegion": "Region",
    "prices.colPrice": "Preis",
    "prices.colDiscount": "Rabatt",
    "prices.colSavings": "Ersparnis",
    "prices.yours": "Dein Preis",
    "prices.cheapest": "Günstigste",
    "prices.load": "Preise laden",
    "prices.loading": "Preise werden geladen…",
    "prices.retry": "Wiederholen",
    "prices.failed": "Preise konnten nicht geladen werden",
    "prices.noRegions": "Wähle mindestens eine Region in den Einstellungen",
    "prices.updated": "Aktualisiert {time}",
    "prices.refresh": "Preise aktualisieren",
    "prices.collapse": "Block einklappen",
    "prices.expand": "Block aufklappen",
    "prices.fxHint": "Wechselkurse: {provider} ({date}).",
    "links.title": "Externe Links",
    "links.desc": "Schnellzugriff auf andere Shops und Datenbanken direkt auf der Spielseite.",
    "links.enabled": "Externe Links aktiviert",
    "links.enabledDesc": "Hauptschalter für den Block externer Links.",
    "links.position": "Blockposition",
    "links.positionDesc": "Wo der Links-Block auf Spielseiten erscheint.",
    "links.newTab": "In neuem Tab öffnen",
    "links.newTabDesc": "Externe Links in einem neuen Tab öffnen.",
    "links.list": "Links",
    "links.listDesc": "Links auf Spielseiten. Unauflösbare Vorlagen werden übersprungen.",
    "links.templateHelp": "URL-Vorlage: {name} für den Spieltitel, {appid} für die Steam-ID — z. B. https://store.epicgames.com/en-US/browse?q={name} oder https://steamdb.info/app/{appid}/",
    "links.name": "Name",
    "links.namePlaceholder": "GOG",
    "links.url": "Linkadresse",
    "links.urlPlaceholder": "https://www.gog.com/games?query={name}",
    "links.icon": "Symboladresse (optional)",
    "links.iconPlaceholder": "https://www.gog.com/favicon.ico",
    "links.add": "Link hinzufügen",
    "links.remove": "Diesen Link entfernen",
    "links.moveUp": "Nach oben",
    "links.moveDown": "Nach unten",
    "links.empty": "Noch keine Links — unten hinzufügen.",
    "links.restore": "Standards wiederherstellen",
    "links.preview": "Vorschau",
    "links.open": "Öffnen",
    "dlc.title": "Zusatzinhalte",
    "dlc.desc": "Listet alle Zusatzinhalte des Spiels mit Preis und ob du sie bereits besitzt.",
    "dlc.enabled": "Zusatzinhalte aktiviert",
    "dlc.enabledDesc": "Hauptschalter für den Zusatzinhalte-Block.",
    "dlc.position": "Blockposition",
    "dlc.positionDesc": "Wo die Liste der Zusatzinhalte auf Spielseiten erscheint.",
    "dlcPos.purchase": "Über den Kaufoptionen",
    "dlcPos.sidebar": "Seitenleiste",
    "dlcPos.description": "Unter der Beschreibung",
    "dlc.sort": "Zeilenfolge",
    "dlc.sortDesc": "„Nicht im Besitz zuerst“ setzt die fehlenden Zusatzinhalte nach oben.",
    "dlcSort.missing": "Nicht im Besitz zuerst",
    "dlcSort.store": "Steam-Reihenfolge",
    "dlc.display": "Anzeige",
    "dlc.collapsed": "Standardmäßig eingeklappt",
    "dlc.collapsedDesc": "Die Zusatzinhalte-Liste startet eingeklappt und spart Platz; per Schalter in der Kopfzeile aufklappen.",
    "dlc.showSummary": "Besitz-Zähler",
    "dlc.showOwned": "Zusatzinhalte im Besitz auflisten",
    "dlc.showPrices": "Preise anzeigen",
    "dlc.showThumbnails": "Bilder der Zusatzinhalte",
    "dlc.showReleaseDate": "Veröffentlichungsdaten",
    "dlc.viewerSection": "Bildbetrachter",
    "dlc.viewer": "Zum Vergrößern klicken",
    "dlc.viewerDesc": "Klicke auf ein Bild eines Zusatzinhalts, um den integrierten Betrachter zu öffnen: ans Bildschirmformat anpassen, mit dem Mausrad oder +/− zoomen, ziehen zum Verschieben, drehen, ← → zum Durchblättern aller Zusatzinhalte, Esc zum Schließen.",
    "dlc.viewerThumbnails": "Miniaturansichtsleiste",
    "dlc.viewerLoop": "Umlaufend",
    "dlc.cache": "Zusatzinhalte-Cache",
    "dlc.cacheDesc": "Daten der Zusatzinhalte (Namen, Preise, Bilder, Veröffentlichungsdaten) werden einen Tag lang zwischengespeichert, dein Besitz 30 Minuten.",
    "dlc.clearCache": "Zusatzinhalte-Cache leeren",
    "dlc.cacheCleared": "Zusatzinhalte-Cache geleert.",
    "dlc.owned": "Im Besitz",
    "dlc.free": "Kostenlos",
    "dlc.soon": "Demnächst verfügbar",
    "dlc.released": "Veröffentlicht",
    "dlc.summary": "{owned} von {total} im Besitz",
    "dlc.loading": "Zusatzinhalte werden geladen…",
    "dlc.loadingProgress": "Zusatzinhalte werden geladen {done}/{total}…",
    "dlc.failed": "Zusatzinhalte konnten nicht geladen werden",
    "dlc.retry": "Wiederholen",
    "dlc.refresh": "Zusatzinhalte aktualisieren",
    "dlc.collapse": "Block einklappen",
    "dlc.expand": "Block aufklappen",
    "dlc.updated": "Aktualisiert {time}",
    "dlc.empty": "Keine Zusatzinhalte",
    "dlc.allOwned": "Alle Zusatzinhalte sind im Besitz",
    "dlc.loginHint": "Melde dich bei Steam an, um zu sehen, welche Zusatzinhalte du besitzt.",
    "dlc.truncated": "Es werden die ersten {count} Zusatzinhalte angezeigt",
    "region.title": "Regionsperre umgehen",
    "region.desc": "Store-Seiten mit „in deiner Region nicht verfügbar“ per anonymer Gastanfrage neu laden (ohne Account-Cookies).",
    "region.enabled": "Regionsperre umgehen",
    "region.enabledDesc": "Hauptschalter zum Neuladen blockierter Store-Seiten.",
    "region.showBanner": "Hinweisbanner anzeigen",
    "region.showBannerDesc": "Zeigt, dass die Seite per anonymer Gastanfrage geladen wurde. Standardmäßig verborgen; greift ab dem nächsten Neuladen.",
    "region.mode": "Auf blockierten Seiten",
    "region.modeDesc": "Automatisch ersetzt die Fehlerseite sofort; manuell zeigt zuerst eine Schaltfläche.",
    "regionMode.auto": "Automatisch",
    "regionMode.manual": "Per Knopf",
    "region.country": "Store-Land (cc)",
    "region.countryDesc": "Optionale zweibuchstabige Länderkennung für Gastanfragen. Leer lässt dein Land.",
    "region.searchTitle": "Suche",
    "region.searchDesc": "Ersetzt das Store-Suchfeld durch die Steam-Plus-Suche: Gast-Ergebnisse mit Wertungen und Preisen.",
    "region.searchEnabled": "Regionale Suche aktiviert",
    "region.searchEnabledDesc": "Blendet die native Suche aus und zeigt unsere. Deaktiviert lässt die Steam-Suche unberührt.",
    "region.searchRows": "Ergebniszeilen",
    "region.searchRowsDesc": "Wie viele Spiele jede Overlay-Suche zeigt.",
    "region.searchNote": "Nutzt Store-Land und Proxy-Gateway aus diesem Tab. Bei leerem Land entspricht das Gastergebnis deinem eigenen, es erscheinen keine Extra-Zeilen.",
    "region.searchOpen": "Regionale Suche öffnen",
    "region.searchHotkey": "Tipp: Drücke / irgendwo im Store, um die Suche zu öffnen.",
    "region.proxy": "Proxy-Gateway",
    "region.proxyDesc": "Bei IP-Sperren: die anonyme Anfrage über ein HTTP-Gateway in einer freien Region leiten.",
    "region.proxyEnabled": "Proxy-Gateway verwenden",
    "region.proxyMode": "Gateway-Modus",
    "region.proxyModeDesc": "Wie die Store-URL an Host:Port angehängt wird.",
    "regionProxyMode.gateway": "host:port/https://…",
    "regionProxyMode.path": "host:port/store.steampowered.com/…",
    "regionProxyMode.query": "host:port/?url=…",
    "region.proxyHost": "Host",
    "region.proxyPort": "Port",
    "region.proxyUser": "Benutzername",
    "region.proxyPass": "Passwort",
    "region.bannerBadge": "Region blockiert",
    "region.bannerTitle": "Diese Seite ist in deiner Region nicht verfügbar",
    "region.bannerBody": "Per anonymer Gastanfrage gezeigt (ohne Account-Cookies)",
    "region.bannerViaProxy": "über Proxy-Gateway",
    "region.reload": "Neu laden",
    "region.retry": "Wiederholen",
    "region.offer": "Diese Seite ist in deiner Region blockiert. Store-Seite ohne Account-Cookies laden?",
    "region.offerButton": "Store-Seite anzeigen",
    "region.loading": "Store-Seite wird ohne Account-Cookies geladen…",
    "region.errorBlocked": "Weiterhin per IP/Region blockiert. Aktiviere ein Proxy-Gateway in eine freie Region.",
    "region.errorBlockedProxy": "Weiterhin blockiert. Die Proxy-IP liegt wohl ebenfalls in einer Sperrregion — versuche einen anderen Exit-Knoten.",
    "region.errorAgeGate": "Steam zeigt eine Altersprüfung. Drücke Wiederholen — Alters-Cookies werden automatisch gesendet.",
    "region.errorFailed": "Laden fehlgeschlagen: {error}",
    "search.guestTitle": "In einer anderen Region gefunden ({country})",
    "search.guestHint": "Fehlt in deiner Storesuche — wird per Gastabruf geöffnet.",
    "search.title": "Alle Regionen durchsuchen",
    "search.placeholder": "Spiele in jeder Region suchen…",
    "search.loading": "Suche…",
    "search.empty": "Keine Spiele gefunden.",
    "search.free": "Kostenlos",
    "search.advanced": "Erweiterte Suche",
    "cache.usage": "Speichernutzung",
    "cache.contents": "Gespeicherte Übersetzungen",
    "cache.clear": "Cache leeren",
    "cache.cleared": "Cache geleert ({count})",
    "cache.empty": "Cache ist leer",
    "cache.clearHint": "Entfernt alle gespeicherten Übersetzungen aus diesem Browserprofil.",
    "cache.listEmpty": "Noch keine gespeicherten Übersetzungen — übersetzen Sie etwas, dann erscheint es hier.",
    "cache.listMore": "…und {count} weitere",
    "cache.removeEntry": "Diesen Eintrag entfernen",
    "cache.entries": "{count} Einträge",
    "cache.used": "{used} in {count} Einträgen",
    "cache.free": "Frei",
    "cache.pct": "{pct} % voll",
    "about.blurb": "Verbessert Steam-Shop- und Community-Seiten: Inhaltsübersetzung mit Cache, vieles mehr ist geplant.",
    "about.repo": "GitHub",
    "about.repoHint": "Quellcode, Updates und Fehlermeldungen",
    "backup.export": "Export",
    "backup.exportDesc": "Alle aktuellen Einstellungen in einer JSON-Datei speichern oder in die Zwischenablage kopieren.",
    "backup.download": "Datei herunterladen",
    "backup.copy": "In Zwischenablage kopieren",
    "backup.copied": "Einstellungen in die Zwischenablage kopiert.",
    "backup.copyFailed": "Kein Zugriff auf die Zwischenablage.",
    "backup.import": "Import",
    "backup.importDesc": "Einstellungen aus einer exportierten Datei laden. Die aktuellen Einstellungen werden überschrieben.",
    "backup.chooseFile": "Datei wählen…",
    "backup.importConfirmTitle": "Einstellungen importieren?",
    "backup.importConfirm": "Alle aktuellen Einstellungen werden mit den Werten aus der Datei überschrieben.",
    "backup.importDone": "Einstellungen importiert.",
    "backup.importInvalid": "Keine Einstellungsdatei: nichts wurde geändert.",
    "toast.saved": "Einstellungen gespeichert",
    "toast.rateLimited": "Übersetzung gedrosselt",
    "toast.rateLimitedDesc": "Google drosselt gerade Anfragen. Blöcke versuchen es automatisch erneut — oder später auf Wiederholen klicken.",
    "toast.translateFailed": "Übersetzung fehlgeschlagen",
    "toast.translateFailedDesc": "Etwas ist schiefgelaufen. Am Block auf Wiederholen klicken.",
    "toast.unknownProvider": "Unbekannter Übersetzungsanbieter",
    "toast.unknownProviderDesc": "Anbieter in den Einstellungen prüfen und erneut speichern.",
    "toast.cacheCleared": "Zielsprache geändert — Übersetzungs-Cache geleert.",
    "translate.button": "Übersetzen",
    "translate.original": "Original",
    "translate.loading": "Übersetze…",
    "translate.loadingShort": "Übersetzen",
    "translate.error": "Übersetzungsfehler",
    "translate.retry": "Erneut versuchen",
    "viewer.title": "Bildbetrachter",
    "viewer.close": "Schließen",
    "viewer.prev": "Vorheriges Bild",
    "viewer.next": "Nächstes Bild",
    "viewer.zoomIn": "Vergrößern",
    "viewer.zoomOut": "Verkleinern",
    "viewer.reset": "Zoom und Drehung zurücksetzen",
    "viewer.rotate": "Drehen",
    "viewer.counter": "{current} / {total}",
    "viewer.failed": "Das Bild konnte nicht geladen werden",
    "viewer.open": "Bild öffnen",
    "viewer.thumbs": "Bilder",
    "viewer.hint": "Mausrad oder +/− zum Zoomen · ziehen zum Verschieben · ← → zum Durchblättern · Esc zum Schließen",
    "queue.addToWishlist": "Auf die Wunschliste",
    "queue.onWishlist": "Auf der Wunschliste",
    "queue.addedNotice": "Artikel wurde auf die Wunschliste gesetzt!",
    "queue.oops": "Hoppla!",
    "queue.follow": "Folgen",
    "queue.following": "Gefolgt",
    "queue.ignore": "Ignorieren",
    "queue.ignored": "Ignoriert",
    "queue.viewQueue": "Warteschlange anzeigen",
    "queue.manageWishlist": "Wunschliste verwalten",
    "queue.removeWishlist": "Von der Wunschliste entfernen",
    "queue.ignoreDefault": "Ignorieren (Standard)",
    "queue.ignoreDefaultSub": "Im Shop ausblenden, Benachrichtigungen ignorieren und nicht für Empfehlungen verwenden.",
    "queue.playedElsewhere": "Auf einer anderen Plattform gespielt",
    "queue.playedElsewhereSub": "Im Shop ausblenden. Kann für Empfehlungen verwendet werden.",
    "queue.actionFailed": "Änderungen konnten nicht gespeichert werden",
    "queue.actionFailedDesc": "Beim Speichern der Änderungen ist ein Problem aufgetreten. Bitte versuchen Sie es später erneut."
  };
  const es = {
    "menu.settings": "Ajustes Steam Plus",
    "tab.general": "General",
    "tab.appearance": "Apariencia",
    "tab.translation": "Traducción",
    "tab.gamepage": "Página del juego",
    "tab.prices": "Precios",
    "tab.cache": "Caché",
    "tab.about": "Acerca del script",
    "tab.backup": "Copia de seguridad",
    "tab.general.desc": "Idioma de la interfaz y notificaciones.",
    "tab.appearance.desc": "Tema, color de acento, fuente, efectos y modo nocturno.",
    "tab.translation.desc": "Traduce descripciones, reseñas, comentarios y noticias.",
    "tab.gamepage.desc": "Oculta bloques innecesarios en las páginas de juegos.",
    "tab.prices.desc": "Compara precios regionales y convierte divisas.",
    "tab.links": "Enlaces externos",
    "tab.links.desc": "Accesos rápidos a otras tiendas y bases de datos.",
    "tab.dlc": "DLC",
    "tab.dlc.desc": "Lista de DLC con precios y estado de propiedad.",
    "tab.region": "Región",
    "tab.region.desc": "Carga páginas de la tienda bloqueadas en tu región.",
    "tab.cache.desc": "Traducciones guardadas y uso de almacenamiento.",
    "tab.about.desc": "Versión, autor y código fuente.",
    "tab.backup.desc": "Exporta los ajustes a un archivo e impórtalos de nuevo.",
    "panel.search": "Buscar ajustes",
    "panel.searchPlaceholder": "Buscar ajustes",
    "panel.searchEmpty": "No se encontraron ajustes",
    "panel.searchEmptyHint": "Prueba con una palabra más corta o el nombre de otra página.",
    "panel.searchClear": "Borrar búsqueda",
    "panel.searchResults": "Resultados de búsqueda",
    "panel.livePreview": "Vista previa en vivo",
    "panel.appliesOnSave": "Se aplica al guardar",
    "panel.unsavedChanges": "{count} cambios sin guardar",
    "panel.noChanges": "Todos los cambios guardados",
    "panel.previewTitle": "Vista previa",
    "panel.previewHint": "Pasa el cursor por un ajuste para resaltar la parte correspondiente de la página.",
    "panel.previewCollapse": "Contraer vista previa",
    "panel.previewExpand": "Expandir vista previa",
    "panel.resize": "Cambiar el tamaño del panel de ajustes",
    "panel.groupSettings": "Ajustes",
    "panel.groupSystem": "Sistema",
    "panel.onSaveNetwork": "Este cambio descarga datos nuevos, así que se aplica después de guardar.",
    "panel.onSaveReload": "Este cambio puede recargar la página, así que se aplica después de guardar.",
    "common.on": "Sí",
    "common.off": "No",
    "common.auto": "Automático",
    "common.close": "Cerrar",
    "common.cancel": "Cancelar",
    "common.save": "Guardar",
    "common.reset": "Restablecer valores",
    "common.saved": "Guardado",
    "common.settings": "Ajustes",
    "general.language": "Idioma de la interfaz",
    "general.languageDesc": "Idioma del panel de ajustes de Steam Plus.",
    "general.saveHint": "Los cambios se previsualizan al instante en la página; Guardar los conserva.",
    "reset.confirm": "¿Restablecer todos los ajustes a los valores predeterminados?",
    "general.toasts": "Notificaciones",
    "toasts.enabled": "Notificaciones emergentes",
    "toasts.enabledDesc": "Mostrar avisos de éxito y error de ajustes y traducciones.",
    "toasts.position": "Posición en pantalla",
    "toasts.duration": "Ocultar tras (segundos)",
    "toasts.durationDesc": "0 = se queda hasta cerrarlo.",
    "toastPos.bottom-right": "Abajo a la derecha",
    "toastPos.bottom-left": "Abajo a la izquierda",
    "toastPos.top-right": "Arriba a la derecha",
    "toastPos.top-left": "Arriba a la izquierda",
    "appearance.themeSection": "Tema",
    "appearance.themeSectionDesc": "Cómo se colorea la interfaz de Steam Plus.",
    "appearance.enabled": "Apariencia activada",
    "appearance.enabledDesc": "Interruptor principal de todas las opciones de aspecto.",
    "appearance.theme": "Tema de la interfaz",
    "appearance.themeDesc": "Automático sigue la página; Oscuro o Claro fija la interfaz de Steam Plus.",
    "appearance.theme.auto": "Automático",
    "appearance.theme.dark": "Oscuro",
    "appearance.theme.light": "Claro",
    "appearance.siteSkin": "Repintar Steam",
    "appearance.siteSkinDesc": "Recolorea la interfaz propia de Steam con esta paleta. Solo colores; el diseño, las imágenes y los fondos de perfil no se tocan.",
    "appearance.colorsSection": "Colores",
    "appearance.colorsSectionDesc": "Colores de acento y superficie para todos los bloques insertados.",
    "appearance.accent": "Color de acento",
    "appearance.accentDesc": "Controla botones, anillos de foco, filas activas y resaltados.",
    "appearance.preset.steam": "Azul Steam",
    "appearance.preset.green": "Verde",
    "appearance.preset.teal": "Turquesa",
    "appearance.preset.orange": "Naranja",
    "appearance.preset.red": "Rojo",
    "appearance.preset.pink": "Rosa",
    "appearance.preset.violet": "Violeta",
    "appearance.preset.slate": "Pizarra",
    "appearance.preset.sand": "Arena",
    "appearance.background": "Fondo",
    "appearance.backgroundDesc": "Conserva las superficies del tema, tínchalas con el acento o elige un color de lienzo.",
    "appearance.background.theme": "Tema",
    "appearance.background.tint": "Tinte de acento",
    "appearance.background.custom": "Color personalizado",
    "appearance.backgroundCustom": "Color del lienzo",
    "appearance.backgroundCustomDesc": "Las superficies, el texto y los controles se derivan de este color.",
    "appearance.typographySection": "Tipografía",
    "appearance.typographySectionDesc": "Fuente usada por Steam Plus y, si quieres, por Steam.",
    "appearance.font": "Fuente",
    "appearance.fontDesc": "No se descarga ninguna fuente.",
    "appearance.font.default": "Motiva Sans",
    "appearance.font.system": "Sistema",
    "appearance.font.serif": "Con serifa",
    "appearance.font.mono": "Monoespaciada",
    "appearance.font.custom": "Personalizada",
    "appearance.fontCustom": "Familia tipográfica",
    "appearance.fontCustomDesc": `Una lista CSS de font-family, por ejemplo "'Noto Sans', Arial, sans-serif".`,
    "appearance.siteFont": "Usar también en Steam",
    "appearance.siteFontDesc": "Aplica la fuente elegida al texto de Steam; las fuentes de código e iconos quedan excluidas.",
    "appearance.effectsSection": "Efectos",
    "appearance.effectsSectionDesc": "Preferencias de superficie y movimiento.",
    "appearance.glass": "Superficies de cristal",
    "appearance.glassDesc": "Difumina el panel, los avisos, los diálogos y la búsqueda tras una superficie translúcida.",
    "appearance.reduceMotion": "Reducir movimiento",
    "appearance.reduceMotionDesc": "Elimina las animaciones de Steam Plus y el desplazamiento suave.",
    "appearance.nightSection": "Noche",
    "appearance.nightSectionDesc": "Atenúa la página y calienta sus colores sin cambiar el DOM.",
    "appearance.dim": "Atenuar",
    "appearance.dimDesc": "Oscurece toda la página. 0 lo desactiva.",
    "appearance.blueLight": "Filtro de luz azul",
    "appearance.blueLightDesc": "Añade un tono cálido a toda la página. 0 lo desactiva.",
    "appearance.nightSchedule": "Cuándo",
    "appearance.nightScheduleDesc": "Siempre, solo cuando la página es oscura o entre dos horas.",
    "appearance.nightSchedule.off": "Siempre",
    "appearance.nightSchedule.system": "Cuando la página es oscura",
    "appearance.nightSchedule.fixed": "Según horario",
    "appearance.nightFrom": "Desde",
    "appearance.nightFromDesc": "Inicio de la ventana nocturna.",
    "appearance.nightTo": "Hasta",
    "appearance.nightToDesc": "Fin de la ventana nocturna; puede cruzar la medianoche.",
    "appearance.nightWindowHint": "La ventana puede cruzar la medianoche; la hora final no se incluye.",
    "appearance.demoStore": "Tienda",
    "appearance.demoPurchase": "Comprar juego",
    "appearance.demoButton": "Añadir al carrito",
    "appearance.demoReview": "Recomendado",
    "appearance.demoOff": "La apariencia está desactivada",
    "appearance.demoNight": "Noche",
    "translation.title": "Traducción",
    "translation.behavior": "Comportamiento",
    "translation.desc": "Traducción de contenido de Steam: descripciones, reseñas, comentarios y noticias.",
    "translation.enabled": "Traducción activada",
    "translation.enabledDesc": "Interruptor global de la función de traducción.",
    "translation.provider": "Proveedor de traducción",
    "translation.providerDesc": "Servicio utilizado para traducir los textos.",
    "provider.google-free": "Google (gratuito)",
    "translation.trigger": "Modo de traducción",
    "translation.triggerDesc": "Traducir automáticamente al aparecer el contenido o mediante un botón.",
    "trigger.auto": "Automático",
    "trigger.manual": "Con botón",
    "translation.display": "Visualización de la traducción",
    "translation.displayDesc": "Reemplazar el texto original o mostrar la traducción debajo.",
    "display.below": "Debajo del original",
    "display.replace": "Reemplazar texto",
    "translation.targetLanguage": "Idioma de traducción",
    "translation.targetLanguageDesc": "Idioma al que se traducirá el contenido.",
    "targetLanguage.auto": "Como Steam / navegador",
    "translation.showCached": "Mostrar traducciones guardadas al instante",
    "translation.showCachedDesc": "Si la traducción ya está en caché, se muestra sin pulsar el botón.",
    "translation.scopes": "Qué traducir",
    "translation.scopesDesc": "Selecciona los tipos de contenido que se traducirán.",
    "scope.gameDescription": "Descripciones de juegos",
    "scope.gameReviews": "Reseñas de juegos",
    "scope.profileComments": "Comentarios del perfil",
    "scope.gameNews": "Noticias y eventos",
    "scope.newsArticle": "Páginas de noticias",
    "scope.guides": "Guías",
    "gamepage.title": "Página del juego",
    "gamepage.desc": "Ordena las páginas de juegos de Steam: oculta los bloques que nunca lees.",
    "gamepage.enabled": "Ocultar bloques de la página del juego",
    "gamepage.enabledDesc": "Interruptor principal para ocultar bloques en las páginas de juegos.",
    "gamepage.spotlightRevealed": "Mostrado temporalmente",
    "gamepage.blocks": "Bloques ocultos",
    "gamepage.blocksDesc": "Elige qué bloques ocultar en las páginas de juegos (páginas de la tienda).",
    "block.media": "Capturas y tráileres",
    "block.purchase": "Opciones de compra y paquetes",
    "block.description": "Acerca de este juego",
    "block.dlc": "Contenido para este juego (DLC)",
    "block.sysreq": "Requisitos del sistema",
    "block.reviews": "Reseñas de usuarios",
    "block.curators": "Lo que dicen los mentores",
    "block.events": "Eventos y anuncios",
    "block.details": "Detalles e info lateral",
    "block.recommendations": "Franquicia y recomendaciones",
    "block.sale": "Banner del evento de oferta",
    "block.edition": "Contenido de ediciones y paquetes",
    "block.earlyaccess": "Aviso de acceso anticipado",
    "gamepage.earlyAccess": "Bloque de acceso anticipado",
    "gamepage.earlyAccessDesc": "Muestra las preguntas completas, conserva solo el encabezado compacto u oculta el bloque por completo.",
    "earlyAccess.full": "Completo",
    "earlyAccess.compact": "Compacto",
    "earlyAccess.hidden": "Oculto",
    "prices.title": "Precios regionales",
    "prices.desc": "Compara el precio del juego entre regiones de Steam directamente en la página del juego.",
    "prices.enabled": "Precios regionales activados",
    "prices.enabledDesc": "Interruptor principal del bloque de comparación de precios.",
    "prices.autoLoad": "Cargar precios automáticamente",
    "prices.autoLoadDesc": "Desactivado muestra un botón de carga en cada página del juego.",
    "prices.position": "Posición del bloque",
    "prices.positionDesc": "Dónde aparece el bloque de comparación en las páginas de juegos.",
    "pricesPos.purchase": "Encima de las opciones de compra",
    "pricesPos.sidebar": "Barra lateral",
    "pricesPos.description": "Debajo de la descripción",
    "prices.sort": "Orden de filas",
    "prices.sortDesc": "El orden por precio usa tipos de cambio aproximados.",
    "pricesSort.custom": "Como en la lista",
    "pricesSort.priceAsc": "Precio más bajo primero",
    "pricesSort.discountDesc": "Mayor descuento primero",
    "prices.conversion": "Conversión de moneda",
    "prices.conversionDesc": "Convierte todos los precios a una moneda con tipos de cambio en vivo.",
    "prices.convertTo": "Moneda de visualización",
    "prices.convertToDesc": "Auto usa la moneda de la tienda que estás viendo.",
    "convertTo.auto": "Auto (moneda de tu tienda)",
    "convertTo.off": "No (sin conversión)",
    "prices.showConverted": "Mostrar precio convertido",
    "prices.fxCache": "Duración de la caché",
    "prices.fxCacheDesc": "Cuánto tiempo se reutilizan los tipos de cambio antes de pedirlos de nuevo.",
    "fxTtl.1h": "1 hora",
    "fxTtl.6h": "6 horas",
    "fxTtl.24h": "24 horas",
    "fxTtl.7d": "7 días",
    "prices.fxCached": "Tipos en caché: {provider}, {date}",
    "prices.fxCacheEmpty": "Aún no hay tipos en caché — abre cualquier página de juego una vez.",
    "prices.fxClear": "Borrar caché de tipos",
    "prices.regions": "Regiones comparadas",
    "prices.regionsDesc": "Regiones de la tienda para las que cargar precios (hasta 24).",
    "prices.display": "Visualización",
    "prices.showOriginal": "Precio original",
    "prices.showDiscount": "Insignia de descuento",
    "prices.showSavings": "Ahorro frente a tu precio",
    "prices.highlightCheapest": "Resaltar el más barato",
    "prices.showHomeRow": "Fila de tu precio",
    "prices.collapsed": "Empezar contraído",
    "prices.collapsedDesc": "El bloque de comparación aparece contraído para ocupar menos; amplíalo con el botón del encabezado.",
    "prices.colRegion": "Región",
    "prices.colPrice": "Precio",
    "prices.colDiscount": "Descuento",
    "prices.colSavings": "Ahorro",
    "prices.yours": "Tu precio",
    "prices.cheapest": "Más barato",
    "prices.load": "Cargar precios",
    "prices.loading": "Cargando precios…",
    "prices.retry": "Reintentar",
    "prices.failed": "No se pudieron cargar los precios",
    "prices.noRegions": "Selecciona al menos una región en los ajustes",
    "prices.updated": "Actualizado {time}",
    "prices.refresh": "Actualizar precios",
    "prices.collapse": "Contraer bloque",
    "prices.expand": "Expandir bloque",
    "prices.fxHint": "Tipos de cambio: {provider} ({date}).",
    "links.title": "Enlaces externos",
    "links.desc": "Accesos rápidos a otras tiendas y bases de datos en la página del juego.",
    "links.enabled": "Enlaces externos activados",
    "links.enabledDesc": "Interruptor principal del bloque de enlaces externos.",
    "links.position": "Posición del bloque",
    "links.positionDesc": "Dónde aparece el bloque de enlaces en las páginas de juegos.",
    "links.newTab": "Abrir en pestaña nueva",
    "links.newTabDesc": "Abrir los enlaces externos en una pestaña nueva.",
    "links.list": "Enlaces",
    "links.listDesc": "Enlaces en las páginas de juegos. Las plantillas no válidas se omiten.",
    "links.templateHelp": "Plantilla de URL: {name} para el título del juego, {appid} para el id de Steam. Ej.: https://store.epicgames.com/en-US/browse?q={name} o https://steamdb.info/app/{appid}/",
    "links.name": "Nombre",
    "links.namePlaceholder": "GOG",
    "links.url": "Dirección del enlace",
    "links.urlPlaceholder": "https://www.gog.com/games?query={name}",
    "links.icon": "Dirección del icono (opcional)",
    "links.iconPlaceholder": "https://www.gog.com/favicon.ico",
    "links.add": "Añadir enlace",
    "links.remove": "Eliminar este enlace",
    "links.moveUp": "Subir",
    "links.moveDown": "Bajar",
    "links.empty": "Aún no hay enlaces — añade uno abajo.",
    "links.restore": "Restaurar valores",
    "links.preview": "Vista previa",
    "links.open": "Abrir",
    "dlc.title": "Contenido adicional (DLC)",
    "dlc.desc": "Lista todos los DLC del juego con su precio y si ya los tienes.",
    "dlc.enabled": "Contenido adicional activado",
    "dlc.enabledDesc": "Interruptor principal del bloque de contenido adicional.",
    "dlc.position": "Posición del bloque",
    "dlc.positionDesc": "Dónde aparece la lista de DLC en las páginas de juegos.",
    "dlcPos.purchase": "Encima de las opciones de compra",
    "dlcPos.sidebar": "Barra lateral",
    "dlcPos.description": "Debajo de la descripción",
    "dlc.sort": "Orden de filas",
    "dlc.sortDesc": "«No adquiridos primero» pone arriba los DLC que te faltan.",
    "dlcSort.missing": "No adquiridos primero",
    "dlcSort.store": "Orden de Steam",
    "dlc.display": "Visualización",
    "dlc.collapsed": "Empezar contraído",
    "dlc.collapsedDesc": "El bloque aparece contraído por defecto para ocupar menos; amplíalo con el botón del encabezado.",
    "dlc.showSummary": "Contador de adquiridos",
    "dlc.showOwned": "Listar DLC adquiridos",
    "dlc.showPrices": "Mostrar precios",
    "dlc.showThumbnails": "Imágenes de DLC",
    "dlc.showReleaseDate": "Fechas de lanzamiento",
    "dlc.viewerSection": "Visor de imágenes",
    "dlc.viewer": "Ampliar al hacer clic",
    "dlc.viewerDesc": "Haz clic en la imagen de un complemento para abrir el visor integrado: ajuste a pantalla, zoom con la rueda o +/−, arrastra para mover, gira, ← → para recorrer cada complemento, Esc para cerrar.",
    "dlc.viewerThumbnails": "Tira de miniaturas",
    "dlc.viewerLoop": "Bucle continuo",
    "dlc.cache": "Caché de DLC",
    "dlc.cacheDesc": "Los datos de los DLC (nombres, precios, imágenes, fechas de lanzamiento) se guardan un día; tu propiedad, 30 minutos.",
    "dlc.clearCache": "Borrar caché de DLC",
    "dlc.cacheCleared": "Caché de DLC borrada.",
    "dlc.owned": "Adquirido",
    "dlc.free": "Gratis",
    "dlc.soon": "Próximamente",
    "dlc.released": "Lanzado",
    "dlc.summary": "Tienes {owned} de {total}",
    "dlc.loading": "Cargando DLC…",
    "dlc.loadingProgress": "Cargando DLC {done}/{total}…",
    "dlc.failed": "No se pudo cargar la lista de DLC",
    "dlc.retry": "Reintentar",
    "dlc.refresh": "Actualizar DLC",
    "dlc.collapse": "Contraer bloque",
    "dlc.expand": "Expandir bloque",
    "dlc.updated": "Actualizado {time}",
    "dlc.empty": "Sin contenido adicional",
    "dlc.allOwned": "Todos los DLC están adquiridos",
    "dlc.loginHint": "Inicia sesión en Steam para ver qué DLC tienes.",
    "dlc.truncated": "Mostrando los primeros {count} DLC",
    "region.title": "Bypass de región",
    "region.desc": "Recarga páginas con «no disponible en tu región» mediante una petición anónima de invitado (sin cookies de cuenta).",
    "region.enabled": "Bypass de región activado",
    "region.enabledDesc": "Interruptor principal para recargar páginas bloqueadas.",
    "region.showBanner": "Mostrar aviso",
    "region.showBannerDesc": "Muestra que la página se cargó por petición anónima de invitado. Oculto por defecto; se aplica al recargar.",
    "region.mode": "En páginas bloqueadas",
    "region.modeDesc": "Automático reemplaza la página de error al instante; manual muestra primero un botón.",
    "regionMode.auto": "Automáticamente",
    "regionMode.manual": "Con botón",
    "region.country": "País de la tienda (cc)",
    "region.countryDesc": "Código de país de dos letras opcional para las peticiones de invitado. Vacío mantiene tu país.",
    "region.searchTitle": "Búsqueda",
    "region.searchDesc": "Reemplaza el buscador de la tienda con la búsqueda Steam Plus: resultados de invitado con valoraciones y precios.",
    "region.searchEnabled": "Búsqueda regional activada",
    "region.searchEnabledDesc": "Oculta el buscador nativo y muestra el nuestro. Desactivado deja intacta la búsqueda de Steam.",
    "region.searchRows": "Filas de resultados",
    "region.searchRowsDesc": "Cuántos juegos muestra cada búsqueda del panel.",
    "region.searchNote": "Usa el país de la tienda y el proxy de esta pestaña. Con el país vacío, el resultado de invitado coincide con el tuyo y no aparecen filas extra.",
    "region.searchOpen": "Abrir búsqueda regional",
    "region.searchHotkey": "Consejo: pulsa / en cualquier parte de la tienda para abrir la búsqueda.",
    "region.proxy": "Gateway proxy",
    "region.proxyDesc": "Para bloqueos por IP: envía la petición anónima por un gateway HTTP en una región libre.",
    "region.proxyEnabled": "Usar gateway proxy",
    "region.proxyMode": "Modo del gateway",
    "region.proxyModeDesc": "Cómo se añade la URL de la tienda a host:puerto.",
    "regionProxyMode.gateway": "host:puerto/https://…",
    "regionProxyMode.path": "host:puerto/store.steampowered.com/…",
    "regionProxyMode.query": "host:puerto/?url=…",
    "region.proxyHost": "Host",
    "region.proxyPort": "Puerto",
    "region.proxyUser": "Usuario",
    "region.proxyPass": "Contraseña",
    "region.bannerBadge": "Región bloqueada",
    "region.bannerTitle": "Esta página no está disponible en tu región",
    "region.bannerBody": "Mostrada por petición anónima de invitado (sin cookies de cuenta)",
    "region.bannerViaProxy": "vía gateway proxy",
    "region.reload": "Recargar",
    "region.retry": "Reintentar",
    "region.offer": "Esta página está bloqueada en tu región. ¿Cargarla sin cookies de cuenta?",
    "region.offerButton": "Mostrar página",
    "region.loading": "Cargando la página sin cookies de cuenta…",
    "region.errorBlocked": "Sigue bloqueada por IP/región. Activa un gateway proxy hacia una región libre.",
    "region.errorBlockedProxy": "Sigue bloqueada. La IP del proxy también está en una región restringida — prueba otro nodo de salida.",
    "region.errorAgeGate": "Steam mostró una verificación de edad. Pulsa Reintentar — las cookies de edad se envían solas.",
    "region.errorFailed": "No se pudo cargar: {error}",
    "search.guestTitle": "Encontrado en otra región ({country})",
    "search.guestHint": "No está en la búsqueda de tu región — se abre con la carga de invitado.",
    "search.title": "Buscar en todas las regiones",
    "search.placeholder": "Buscar juegos en cualquier región…",
    "search.loading": "Buscando…",
    "search.empty": "Sin juegos.",
    "search.free": "Gratis",
    "search.advanced": "Búsqueda avanzada",
    "cache.usage": "Uso de almacenamiento",
    "cache.contents": "Traducciones guardadas",
    "cache.clear": "Borrar caché",
    "cache.cleared": "Caché borrada ({count})",
    "cache.empty": "La caché está vacía",
    "cache.clearHint": "Elimina todas las traducciones guardadas de este perfil de navegador.",
    "cache.listEmpty": "Aún no hay traducciones guardadas: traduce algo y aparecerá aquí.",
    "cache.listMore": "…y {count} más",
    "cache.removeEntry": "Eliminar esta entrada",
    "cache.entries": "{count} entradas",
    "cache.used": "{used} en {count} entradas",
    "cache.free": "Libre",
    "cache.pct": "{pct} % lleno",
    "about.blurb": "Mejora las páginas de la tienda y la comunidad de Steam: traducción de contenido con caché y mucho más en camino.",
    "about.repo": "GitHub",
    "about.repoHint": "Código fuente, actualizaciones e informes de errores",
    "backup.export": "Exportar",
    "backup.exportDesc": "Guarda los ajustes actuales en un archivo JSON o cópialos al portapapeles.",
    "backup.download": "Descargar archivo",
    "backup.copy": "Copiar al portapapeles",
    "backup.copied": "Ajustes copiados al portapapeles.",
    "backup.copyFailed": "No se pudo acceder al portapapeles.",
    "backup.import": "Importar",
    "backup.importDesc": "Carga los ajustes desde un archivo exportado. Los ajustes actuales se sobrescriben.",
    "backup.chooseFile": "Elegir archivo…",
    "backup.importConfirmTitle": "¿Importar ajustes?",
    "backup.importConfirm": "Se sobrescribirán todos los ajustes actuales con los valores del archivo.",
    "backup.importDone": "Ajustes importados.",
    "backup.importInvalid": "No es un archivo de ajustes: no se cambió nada.",
    "toast.saved": "Ajustes guardados",
    "toast.rateLimited": "Traducción limitada",
    "toast.rateLimitedDesc": "Google está limitando las solicitudes. Los bloques reintentan solos, o pulsa Reintentar más tarde.",
    "toast.translateFailed": "Error de traducción",
    "toast.translateFailedDesc": "Algo salió mal. Pulsa Reintentar en el bloque.",
    "toast.unknownProvider": "Proveedor desconocido",
    "toast.unknownProviderDesc": "Revisa el proveedor en ajustes y guarda de nuevo.",
    "toast.cacheCleared": "Idioma cambiado — caché de traducciones borrada.",
    "translate.button": "Traducir",
    "translate.original": "Original",
    "translate.loading": "Traduciendo…",
    "translate.loadingShort": "Traduciendo",
    "translate.error": "Error de traducción",
    "translate.retry": "Reintentar",
    "viewer.title": "Visor de imágenes",
    "viewer.close": "Cerrar",
    "viewer.prev": "Imagen anterior",
    "viewer.next": "Imagen siguiente",
    "viewer.zoomIn": "Acercar",
    "viewer.zoomOut": "Alejar",
    "viewer.reset": "Restablecer zoom y rotación",
    "viewer.rotate": "Girar",
    "viewer.counter": "{current} / {total}",
    "viewer.failed": "No se pudo cargar la imagen",
    "viewer.open": "Abrir imagen",
    "viewer.thumbs": "Imágenes",
    "viewer.hint": "Rueda o +/− para zoom · arrastra para mover · ← → para navegar · Esc para cerrar",
    "queue.addToWishlist": "Añadir a tu lista de deseados",
    "queue.onWishlist": "En tu lista de deseados",
    "queue.addedNotice": "¡Artículo añadido a tu lista de deseados!",
    "queue.oops": "¡Vaya, lo sentimos!",
    "queue.follow": "Seguir",
    "queue.following": "Siguiendo",
    "queue.ignore": "Ignorar",
    "queue.ignored": "Ignorado",
    "queue.viewQueue": "Ver tu cola",
    "queue.manageWishlist": "Gestionar tu lista de deseados",
    "queue.removeWishlist": "Quitar de tu lista de deseados",
    "queue.ignoreDefault": "Ignorar esto (predeterminado)",
    "queue.ignoreDefaultSub": "Ocultar de la tienda, ignorar notificaciones y no usar para generar otras recomendaciones.",
    "queue.playedElsewhere": "Jugado en otra plataforma",
    "queue.playedElsewhereSub": "Ocultar de la tienda. Puede usarse para generar recomendaciones.",
    "queue.actionFailed": "No se pudieron guardar los cambios",
    "queue.actionFailedDesc": "Hubo un problema al guardar los cambios. Inténtalo de nuevo más tarde."
  };
  const fr = {
    "menu.settings": "Paramètres Steam Plus",
    "tab.general": "Général",
    "tab.appearance": "Apparence",
    "tab.translation": "Traduction",
    "tab.gamepage": "Page du jeu",
    "tab.prices": "Prix",
    "tab.cache": "Cache",
    "tab.about": "À propos du script",
    "tab.backup": "Sauvegarde",
    "tab.general.desc": "Langue de l’interface et notifications.",
    "tab.appearance.desc": "Thème, accent, police, effets et mode nuit.",
    "tab.translation.desc": "Traduit descriptions, avis, commentaires et actualités.",
    "tab.gamepage.desc": "Masque les blocs inutiles des pages de jeux.",
    "tab.prices.desc": "Compare les prix régionaux et convertit les devises.",
    "tab.links": "Liens externes",
    "tab.links.desc": "Accès rapides aux autres boutiques et bases de données.",
    "tab.dlc": "DLC",
    "tab.dlc.desc": "Liste des DLC avec prix et statut de possession.",
    "tab.region": "Région",
    "tab.region.desc": "Charge les pages du magasin bloquées dans votre région.",
    "tab.cache.desc": "Traductions enregistrées et utilisation du stockage.",
    "tab.about.desc": "Version, auteur et code source.",
    "tab.backup.desc": "Exporte les réglages dans un fichier et réimporte-les.",
    "panel.search": "Rechercher dans les paramètres",
    "panel.searchPlaceholder": "Rechercher dans les paramètres",
    "panel.searchEmpty": "Aucun paramètre trouvé",
    "panel.searchEmptyHint": "Essayez un mot plus court ou le nom d’une autre page.",
    "panel.searchClear": "Effacer la recherche",
    "panel.searchResults": "Résultats de recherche",
    "panel.livePreview": "Aperçu en direct",
    "panel.appliesOnSave": "Appliqué à l’enregistrement",
    "panel.unsavedChanges": "{count} modifications non enregistrées",
    "panel.noChanges": "Toutes les modifications sont enregistrées",
    "panel.previewTitle": "Aperçu",
    "panel.previewHint": "Survolez un paramètre pour mettre en évidence la partie correspondante de la page.",
    "panel.previewCollapse": "Réduire l’aperçu",
    "panel.previewExpand": "Développer l’aperçu",
    "panel.resize": "Redimensionner le panneau des paramètres",
    "panel.groupSettings": "Paramètres",
    "panel.groupSystem": "Système",
    "panel.onSaveNetwork": "Ce changement charge de nouvelles données ; il s’applique après l’enregistrement.",
    "panel.onSaveReload": "Ce changement peut recharger la page ; il s’applique après l’enregistrement.",
    "common.on": "Activé",
    "common.off": "Désactivé",
    "common.auto": "Automatique",
    "common.close": "Fermer",
    "common.cancel": "Annuler",
    "common.save": "Enregistrer",
    "common.reset": "Valeurs par défaut",
    "common.saved": "Enregistré",
    "common.settings": "Paramètres",
    "general.language": "Langue de l’interface",
    "general.languageDesc": "Langue du panneau de paramètres de Steam Plus.",
    "general.saveHint": "Les changements sont prévisualisés immédiatement sur la page ; Enregistrer les conserve.",
    "reset.confirm": "Rétablir tous les paramètres sur leurs valeurs par défaut ?",
    "general.toasts": "Notifications",
    "toasts.enabled": "Notifications pop-up",
    "toasts.enabledDesc": "Afficher les pop-ups de succès et d’erreur des paramètres et traductions.",
    "toasts.position": "Position à l’écran",
    "toasts.duration": "Masquage auto après (secondes)",
    "toasts.durationDesc": "0 = reste jusqu’à fermeture manuelle.",
    "toastPos.bottom-right": "En bas à droite",
    "toastPos.bottom-left": "En bas à gauche",
    "toastPos.top-right": "En haut à droite",
    "toastPos.top-left": "En haut à gauche",
    "appearance.themeSection": "Thème",
    "appearance.themeSectionDesc": "Comment l'interface Steam Plus est colorée.",
    "appearance.enabled": "Apparence activée",
    "appearance.enabledDesc": "Interrupteur principal de toutes les options d'apparence ci-dessous.",
    "appearance.theme": "Thème de l'interface",
    "appearance.themeDesc": "Auto suit la page ; Sombre ou Clair fixe l'interface Steam Plus.",
    "appearance.theme.auto": "Auto",
    "appearance.theme.dark": "Sombre",
    "appearance.theme.light": "Clair",
    "appearance.siteSkin": "Recolorer Steam",
    "appearance.siteSkinDesc": "Recolore l'interface propre à Steam avec cette palette. Couleurs uniquement ; la mise en page, les images et les fonds de profil restent intacts.",
    "appearance.colorsSection": "Couleurs",
    "appearance.colorsSectionDesc": "Couleurs d'accent et de surface pour tous les blocs injectés.",
    "appearance.accent": "Couleur d'accent",
    "appearance.accentDesc": "Pilote les boutons, les anneaux de focus, les lignes actives et les surbrillances.",
    "appearance.preset.steam": "Bleu Steam",
    "appearance.preset.green": "Vert",
    "appearance.preset.teal": "Turquoise",
    "appearance.preset.orange": "Orange",
    "appearance.preset.red": "Rouge",
    "appearance.preset.pink": "Rose",
    "appearance.preset.violet": "Violet",
    "appearance.preset.slate": "Ardoise",
    "appearance.preset.sand": "Sable",
    "appearance.background": "Arrière-plan",
    "appearance.backgroundDesc": "Gardez les surfaces du thème, teintez-les avec l'accent ou choisissez une couleur de canevas.",
    "appearance.background.theme": "Thème",
    "appearance.background.tint": "Teinte d'accent",
    "appearance.background.custom": "Couleur personnalisée",
    "appearance.backgroundCustom": "Couleur du canevas",
    "appearance.backgroundCustomDesc": "Les surfaces, le texte et les contrôles sont dérivés de cette couleur.",
    "appearance.typographySection": "Typographie",
    "appearance.typographySectionDesc": "Police utilisée par Steam Plus et, si vous le souhaitez, par Steam.",
    "appearance.font": "Police",
    "appearance.fontDesc": "Aucune police n'est téléchargée.",
    "appearance.font.default": "Motiva Sans",
    "appearance.font.system": "Système",
    "appearance.font.serif": "Serif",
    "appearance.font.mono": "Monospace",
    "appearance.font.custom": "Personnalisée",
    "appearance.fontCustom": "Famille de polices",
    "appearance.fontCustomDesc": `Une liste CSS font-family, par exemple « "'Noto Sans', Arial, sans-serif" ».`,
    "appearance.siteFont": "Utiliser aussi sur Steam",
    "appearance.siteFontDesc": "Applique la police choisie au texte de Steam ; les polices de code et d'icônes sont exclues.",
    "appearance.effectsSection": "Effets",
    "appearance.effectsSectionDesc": "Préférences de surface et d'animation.",
    "appearance.glass": "Surfaces en verre",
    "appearance.glassDesc": "Floute le panneau, les notifications, les dialogues et la recherche derrière une surface translucide.",
    "appearance.reduceMotion": "Réduire les animations",
    "appearance.reduceMotionDesc": "Supprime les animations de Steam Plus et le défilement fluide.",
    "appearance.nightSection": "Nuit",
    "appearance.nightSectionDesc": "Atténue la page et réchauffe ses couleurs sans modifier le DOM.",
    "appearance.dim": "Atténuation",
    "appearance.dimDesc": "Assombrit toute la page. 0 la désactive.",
    "appearance.blueLight": "Filtre lumière bleue",
    "appearance.blueLightDesc": "Ajoute une teinte chaude à toute la page. 0 le désactive.",
    "appearance.nightSchedule": "Quand",
    "appearance.nightScheduleDesc": "Toujours, uniquement quand la page est sombre, ou entre deux heures.",
    "appearance.nightSchedule.off": "Toujours",
    "appearance.nightSchedule.system": "Quand la page est sombre",
    "appearance.nightSchedule.fixed": "Selon un horaire",
    "appearance.nightFrom": "De",
    "appearance.nightFromDesc": "Début de la plage nocturne.",
    "appearance.nightTo": "À",
    "appearance.nightToDesc": "Fin de la plage nocturne ; peut passer minuit.",
    "appearance.nightWindowHint": "La plage peut passer minuit ; l'heure de fin est exclue.",
    "appearance.demoStore": "Boutique",
    "appearance.demoPurchase": "Acheter le jeu",
    "appearance.demoButton": "Ajouter au panier",
    "appearance.demoReview": "Recommandé",
    "appearance.demoOff": "L'apparence est désactivée",
    "appearance.demoNight": "Nuit",
    "translation.title": "Traduction",
    "translation.behavior": "Comportement",
    "translation.desc": "Traduction du contenu Steam : descriptions, évaluations, commentaires et actualités.",
    "translation.enabled": "Traduction activée",
    "translation.enabledDesc": "Interrupteur global de la fonction de traduction.",
    "translation.provider": "Fournisseur de traduction",
    "translation.providerDesc": "Service utilisé pour traduire les textes.",
    "provider.google-free": "Google (gratuit)",
    "translation.trigger": "Mode de traduction",
    "translation.triggerDesc": "Traduire automatiquement à l’apparition du contenu ou via un bouton.",
    "trigger.auto": "Automatique",
    "trigger.manual": "Par bouton",
    "translation.display": "Affichage de la traduction",
    "translation.displayDesc": "Remplacer le texte original ou afficher la traduction en dessous.",
    "display.below": "Sous l’original",
    "display.replace": "Remplacer le texte",
    "translation.targetLanguage": "Langue de traduction",
    "translation.targetLanguageDesc": "Langue vers laquelle le contenu sera traduit.",
    "targetLanguage.auto": "Comme Steam / navigateur",
    "translation.showCached": "Afficher aussitôt les traductions enregistrées",
    "translation.showCachedDesc": "Si la traduction est déjà en cache, elle s’affiche sans clic.",
    "translation.scopes": "Contenu à traduire",
    "translation.scopesDesc": "Choisissez les types de contenu à traduire.",
    "scope.gameDescription": "Descriptions de jeux",
    "scope.gameReviews": "Évaluations de jeux",
    "scope.profileComments": "Commentaires de profil",
    "scope.gameNews": "Actualités et événements",
    "scope.newsArticle": "Pages d’actualités",
    "scope.guides": "Guides",
    "gamepage.title": "Page du jeu",
    "gamepage.desc": "Épure les pages de jeux Steam : masque les blocs que tu ne lis jamais.",
    "gamepage.enabled": "Masquer les blocs de la page du jeu",
    "gamepage.enabledDesc": "Interrupteur principal pour masquer les blocs sur les pages de jeux.",
    "gamepage.spotlightRevealed": "Affiché temporairement",
    "gamepage.blocks": "Blocs masqués",
    "gamepage.blocksDesc": "Choisis les blocs à masquer sur les pages de jeux (pages applicatives du magasin).",
    "block.media": "Captures & bandes-annonces",
    "block.purchase": "Options d’achat & packs",
    "block.description": "À propos de ce jeu",
    "block.dlc": "Contenu pour ce jeu (DLC)",
    "block.sysreq": "Configuration requise",
    "block.reviews": "Évaluations des utilisateurs",
    "block.curators": "Ce qu’en disent les curateurs",
    "block.events": "Événements & annonces",
    "block.details": "Détails & panneau latéral",
    "block.recommendations": "Franchise & recommandations",
    "block.sale": "Bannière d’événement promo",
    "block.edition": "Contenu des éditions & packs",
    "block.earlyaccess": "Bandeau d’accès anticipé",
    "gamepage.earlyAccess": "Bloc d’accès anticipé",
    "gamepage.earlyAccessDesc": "Affiche le Q&R complet, garde uniquement l’en-tête compact ou masque tout le bloc.",
    "earlyAccess.full": "Complet",
    "earlyAccess.compact": "Compact",
    "earlyAccess.hidden": "Masqué",
    "prices.title": "Prix régionaux",
    "prices.desc": "Compare le prix du jeu entre les régions Steam, directement sur la page du jeu.",
    "prices.enabled": "Prix régionaux activés",
    "prices.enabledDesc": "Interrupteur principal du bloc de comparaison des prix.",
    "prices.autoLoad": "Charger les prix automatiquement",
    "prices.autoLoadDesc": "Désactivé affiche un bouton de chargement sur chaque page de jeu.",
    "prices.position": "Position du bloc",
    "prices.positionDesc": "Où le bloc de comparaison apparaît sur les pages de jeux.",
    "pricesPos.purchase": "Au-dessus des options d’achat",
    "pricesPos.sidebar": "Panneau latéral",
    "pricesPos.description": "Sous la description",
    "prices.sort": "Ordre des lignes",
    "prices.sortDesc": "L’ordre par prix utilise des taux de change approximatifs.",
    "pricesSort.custom": "Comme listé",
    "pricesSort.priceAsc": "Prix le plus bas d’abord",
    "pricesSort.discountDesc": "Plus grosse remise d’abord",
    "prices.conversion": "Conversion de devise",
    "prices.conversionDesc": "Convertit tous les prix dans une devise avec des taux en direct.",
    "prices.convertTo": "Devise d’affichage",
    "prices.convertToDesc": "Auto utilise la devise du magasin que tu parcours.",
    "convertTo.auto": "Auto (devise de ton magasin)",
    "convertTo.off": "Non (pas de conversion)",
    "prices.showConverted": "Afficher le prix converti",
    "prices.fxCache": "Durée du cache des taux",
    "prices.fxCacheDesc": "Combien de temps les taux sont réutilisés avant une nouvelle requête.",
    "fxTtl.1h": "1 heure",
    "fxTtl.6h": "6 heures",
    "fxTtl.24h": "24 heures",
    "fxTtl.7d": "7 jours",
    "prices.fxCached": "Taux en cache : {provider}, {date}",
    "prices.fxCacheEmpty": "Aucun taux en cache — ouvre une page de jeu une fois.",
    "prices.fxClear": "Vider le cache des taux",
    "prices.regions": "Régions comparées",
    "prices.regionsDesc": "Régions du magasin pour lesquelles charger les prix (24 max).",
    "prices.display": "Affichage",
    "prices.showOriginal": "Prix d’origine",
    "prices.showDiscount": "Badge de remise",
    "prices.showSavings": "Économies par rapport à ton prix",
    "prices.highlightCheapest": "Surligner le moins cher",
    "prices.showHomeRow": "Ligne de ton prix",
    "prices.collapsed": "Commencer réduit",
    "prices.collapsedDesc": "Le bloc comparatif démarre réduit pour gagner de la place ; déplie-le via le bouton d’en-tête.",
    "prices.colRegion": "Région",
    "prices.colPrice": "Prix",
    "prices.colDiscount": "Remise",
    "prices.colSavings": "Économies",
    "prices.yours": "Ton prix",
    "prices.cheapest": "Moins cher",
    "prices.load": "Charger les prix",
    "prices.loading": "Chargement des prix…",
    "prices.retry": "Réessayer",
    "prices.failed": "Impossible de charger les prix",
    "prices.noRegions": "Sélectionne au moins une région dans les réglages",
    "prices.updated": "Mis à jour {time}",
    "prices.refresh": "Actualiser les prix",
    "prices.collapse": "Réduire le bloc",
    "prices.expand": "Déplier le bloc",
    "prices.fxHint": "Taux de change : {provider} ({date}).",
    "links.title": "Liens externes",
    "links.desc": "Accès rapides aux autres boutiques et bases de données sur la page du jeu.",
    "links.enabled": "Liens externes activés",
    "links.enabledDesc": "Interrupteur principal du bloc de liens externes.",
    "links.position": "Position du bloc",
    "links.positionDesc": "Emplacement du bloc de liens sur les pages de jeux.",
    "links.newTab": "Ouvrir dans un nouvel onglet",
    "links.newTabDesc": "Ouvrir les liens externes dans un nouvel onglet.",
    "links.list": "Liens",
    "links.listDesc": "Liens affichés sur les pages de jeux. Les modèles invalides sont ignorés.",
    "links.templateHelp": "Modèle d’URL : {name} pour le titre du jeu, {appid} pour l’identifiant Steam — ex. https://store.epicgames.com/en-US/browse?q={name} ou https://steamdb.info/app/{appid}/",
    "links.name": "Nom",
    "links.namePlaceholder": "GOG",
    "links.url": "Adresse du lien",
    "links.urlPlaceholder": "https://www.gog.com/games?query={name}",
    "links.icon": "Adresse de l’icône (facultatif)",
    "links.iconPlaceholder": "https://www.gog.com/favicon.ico",
    "links.add": "Ajouter un lien",
    "links.remove": "Supprimer ce lien",
    "links.moveUp": "Monter",
    "links.moveDown": "Descendre",
    "links.empty": "Aucun lien — ajoutez-en un ci-dessous.",
    "links.restore": "Restaurer les valeurs",
    "links.preview": "Aperçu",
    "links.open": "Ouvrir",
    "dlc.title": "Contenu additionnel",
    "dlc.desc": "Liste tous les DLC du jeu avec leur prix et si vous les possédez déjà.",
    "dlc.enabled": "Contenu additionnel activé",
    "dlc.enabledDesc": "Interrupteur principal du bloc de contenu additionnel.",
    "dlc.position": "Position du bloc",
    "dlc.positionDesc": "Où la liste des DLC apparaît sur les pages de jeux.",
    "dlcPos.purchase": "Au-dessus des options d’achat",
    "dlcPos.sidebar": "Panneau latéral",
    "dlcPos.description": "Sous la description",
    "dlc.sort": "Ordre des lignes",
    "dlc.sortDesc": "« Non possédés d’abord » place en haut les DLC qui vous manquent.",
    "dlcSort.missing": "Non possédés d’abord",
    "dlcSort.store": "Ordre Steam",
    "dlc.display": "Affichage",
    "dlc.collapsed": "Commencer réduit",
    "dlc.collapsedDesc": "Réduit la liste des DLC par défaut pour gagner de la place ; déplie-la via le bouton d’en-tête.",
    "dlc.showSummary": "Compteur de possession",
    "dlc.showOwned": "Lister les DLC possédés",
    "dlc.showPrices": "Afficher les prix",
    "dlc.showThumbnails": "Images des DLC",
    "dlc.showReleaseDate": "Dates de sortie",
    "dlc.viewerSection": "Visionneuse d’images",
    "dlc.viewer": "Agrandir au clic",
    "dlc.viewerDesc": "Cliquez sur l’image d’un DLC pour ouvrir la visionneuse intégrée : ajustement à l’écran, zoom à la molette ou +/−, glisser pour déplacer, rotation, ← → pour parcourir tous les DLC, Esc pour fermer.",
    "dlc.viewerThumbnails": "Bande de vignettes",
    "dlc.viewerLoop": "Boucler",
    "dlc.cache": "Cache des DLC",
    "dlc.cacheDesc": "Les données des DLC (noms, prix, images, dates de sortie) sont mises en cache un jour, votre possession 30 minutes.",
    "dlc.clearCache": "Vider le cache des DLC",
    "dlc.cacheCleared": "Cache des DLC vidé.",
    "dlc.owned": "Possédé",
    "dlc.free": "Gratuit",
    "dlc.soon": "Bientôt disponible",
    "dlc.released": "Sorti",
    "dlc.summary": "{owned} sur {total} possédés",
    "dlc.loading": "Chargement des DLC…",
    "dlc.loadingProgress": "Chargement des DLC {done}/{total}…",
    "dlc.failed": "Impossible de charger la liste des DLC",
    "dlc.retry": "Réessayer",
    "dlc.refresh": "Actualiser les DLC",
    "dlc.collapse": "Réduire le bloc",
    "dlc.expand": "Déplier le bloc",
    "dlc.updated": "Mis à jour {time}",
    "dlc.empty": "Aucun contenu additionnel",
    "dlc.allOwned": "Tous les DLC sont possédés",
    "dlc.loginHint": "Connectez-vous à Steam pour voir quels DLC vous possédez.",
    "dlc.truncated": "Affichage des {count} premiers DLC",
    "region.title": "Contournement régional",
    "region.desc": "Recharge les pages « indisponible dans votre région » via une requête invitée anonyme (sans cookies de compte).",
    "region.enabled": "Contournement régional activé",
    "region.enabledDesc": "Interrupteur principal pour recharger les pages bloquées.",
    "region.showBanner": "Afficher le bandeau",
    "region.showBannerDesc": "Indique que la page vient d’une requête invitée anonyme. Masqué par défaut ; appliqué au prochain rechargement.",
    "region.mode": "Sur les pages bloquées",
    "region.modeDesc": "Auto remplace la page d’erreur aussitôt ; manuel affiche d’abord un bouton.",
    "regionMode.auto": "Automatiquement",
    "regionMode.manual": "Via bouton",
    "region.country": "Pays du magasin (cc)",
    "region.countryDesc": "Code pays à deux lettres, optionnel, pour les requêtes invitées. Vide garde votre pays.",
    "region.searchTitle": "Recherche",
    "region.searchDesc": "Remplace la recherche du magasin par la recherche Steam Plus : résultats invité avec avis et prix.",
    "region.searchEnabled": "Recherche régionale activée",
    "region.searchEnabledDesc": "Masque la recherche native et affiche la nôtre. Désactivée, la recherche Steam reste intacte.",
    "region.searchRows": "Lignes de résultats",
    "region.searchRowsDesc": "Combien de jeux affiche chaque recherche du panneau.",
    "region.searchNote": "Utilise le pays du magasin et la passerelle proxy de cet onglet. Avec un pays vide, le résultat invité égale le vôtre : aucune ligne supplémentaire.",
    "region.searchOpen": "Ouvrir la recherche régionale",
    "region.searchHotkey": "Astuce : appuyez sur / n’importe où dans le magasin pour ouvrir la recherche.",
    "region.proxy": "Passerelle proxy",
    "region.proxyDesc": "Pour les verrous IP : fait passer la requête anonyme par une passerelle HTTP dans une région libre.",
    "region.proxyEnabled": "Utiliser la passerelle proxy",
    "region.proxyMode": "Mode passerelle",
    "region.proxyModeDesc": "Façon d’ajouter l’URL du magasin à hôte:port.",
    "regionProxyMode.gateway": "hôte:port/https://…",
    "regionProxyMode.path": "hôte:port/store.steampowered.com/…",
    "regionProxyMode.query": "hôte:port/?url=…",
    "region.proxyHost": "Hôte",
    "region.proxyPort": "Port",
    "region.proxyUser": "Utilisateur",
    "region.proxyPass": "Mot de passe",
    "region.bannerBadge": "Région bloquée",
    "region.bannerTitle": "Cette page est indisponible dans votre région",
    "region.bannerBody": "Affichée via une requête invitée anonyme (sans cookies de compte)",
    "region.bannerViaProxy": "via la passerelle proxy",
    "region.reload": "Recharger",
    "region.retry": "Réessayer",
    "region.offer": "Cette page est bloquée dans votre région. La charger sans cookies de compte ?",
    "region.offerButton": "Afficher la page",
    "region.loading": "Chargement sans cookies de compte…",
    "region.errorBlocked": "Toujours bloqué par IP/région. Activez une passerelle proxy vers une région libre.",
    "region.errorBlockedProxy": "Toujours bloqué. L’IP du proxy est sans doute aussi restreinte — essayez un autre nœud de sortie.",
    "region.errorAgeGate": "Steam affiche un contrôle d’âge. Appuyez sur Réessayer — les cookies d’âge partent seuls.",
    "region.errorFailed": "Échec du chargement : {error}",
    "search.guestTitle": "Trouvé dans une autre région ({country})",
    "search.guestHint": "Absent de votre recherche — s’ouvre via le chargement invité.",
    "search.title": "Chercher dans toutes les régions",
    "search.placeholder": "Chercher des jeux dans chaque région…",
    "search.loading": "Recherche…",
    "search.empty": "Aucun jeu trouvé.",
    "search.free": "Gratuit",
    "search.advanced": "Recherche avancée",
    "cache.usage": "Utilisation du stockage",
    "cache.contents": "Traductions enregistrées",
    "cache.clear": "Vider le cache",
    "cache.cleared": "Cache vidé ({count})",
    "cache.empty": "Le cache est vide",
    "cache.clearHint": "Supprime toutes les traductions enregistrées de ce profil de navigateur.",
    "cache.listEmpty": "Aucune traduction enregistrée pour l’instant — traduisez un contenu et il apparaîtra ici.",
    "cache.listMore": "…et {count} autres",
    "cache.removeEntry": "Supprimer cette entrée",
    "cache.entries": "{count} entrées",
    "cache.used": "{used} dans {count} entrées",
    "cache.free": "Libre",
    "cache.pct": "{pct} % plein",
    "about.blurb": "Améliore les pages du magasin et de la communauté Steam : traduction du contenu avec cache, et bien plus à venir.",
    "about.repo": "GitHub",
    "about.repoHint": "Code source, mises à jour et signalements de problèmes",
    "backup.export": "Exporter",
    "backup.exportDesc": "Enregistre tous les réglages dans un fichier JSON ou copie-les dans le presse-papiers.",
    "backup.download": "Télécharger le fichier",
    "backup.copy": "Copier dans le presse-papiers",
    "backup.copied": "Réglages copiés dans le presse-papiers.",
    "backup.copyFailed": "Accès au presse-papiers impossible.",
    "backup.import": "Importer",
    "backup.importDesc": "Charge les réglages depuis un fichier exporté. Les réglages actuels sont écrasés.",
    "backup.chooseFile": "Choisir un fichier…",
    "backup.importConfirmTitle": "Importer les réglages ?",
    "backup.importConfirm": "Tous les réglages actuels seront remplacés par ceux du fichier.",
    "backup.importDone": "Réglages importés.",
    "backup.importInvalid": "Fichier de réglages invalide : rien n’a été modifié.",
    "toast.saved": "Paramètres enregistrés",
    "toast.rateLimited": "Traduction limitée",
    "toast.rateLimitedDesc": "Google limite actuellement les requêtes. Les blocs réessaient automatiquement — ou cliquez sur Réessayer plus tard.",
    "toast.translateFailed": "Échec de la traduction",
    "toast.translateFailedDesc": "Une erreur est survenue. Cliquez sur Réessayer sur le bloc.",
    "toast.unknownProvider": "Fournisseur inconnu",
    "toast.unknownProviderDesc": "Vérifiez le fournisseur dans les paramètres et enregistrez.",
    "toast.cacheCleared": "Langue cible modifiée — cache de traduction vidé.",
    "translate.button": "Traduire",
    "translate.original": "Original",
    "translate.loading": "Traduction…",
    "translate.loadingShort": "Traduction",
    "translate.error": "Erreur de traduction",
    "translate.retry": "Réessayer",
    "viewer.title": "Visionneuse d’images",
    "viewer.close": "Fermer",
    "viewer.prev": "Image précédente",
    "viewer.next": "Image suivante",
    "viewer.zoomIn": "Zoom avant",
    "viewer.zoomOut": "Zoom arrière",
    "viewer.reset": "Réinitialiser le zoom et la rotation",
    "viewer.rotate": "Pivoter",
    "viewer.counter": "{current} / {total}",
    "viewer.failed": "Impossible de charger l’image",
    "viewer.open": "Ouvrir l’image",
    "viewer.thumbs": "Images",
    "viewer.hint": "Molette ou +/− pour zoomer · glisser pour déplacer · ← → pour parcourir · Esc pour fermer",
    "queue.addToWishlist": "Ajouter à votre liste de souhaits",
    "queue.onWishlist": "Dans la liste de souhaits",
    "queue.addedNotice": "Article ajouté à votre liste de souhaits !",
    "queue.oops": "Oups, désolé !",
    "queue.follow": "Suivre",
    "queue.following": "Suivi",
    "queue.ignore": "Ignorer",
    "queue.ignored": "Ignoré",
    "queue.viewQueue": "Voir votre file",
    "queue.manageWishlist": "Gérer votre liste de souhaits",
    "queue.removeWishlist": "Retirer de votre liste de souhaits",
    "queue.ignoreDefault": "Ignorer ceci (par défaut)",
    "queue.ignoreDefaultSub": "Masquer du magasin, ignorer les notifications et ne pas utiliser pour générer d’autres recommandations.",
    "queue.playedElsewhere": "Joué sur une autre plateforme",
    "queue.playedElsewhereSub": "Masquer du magasin. Peut être utilisé pour générer des recommandations.",
    "queue.actionFailed": "Impossible d’enregistrer les modifications",
    "queue.actionFailedDesc": "Un problème est survenu lors de l’enregistrement. Veuillez réessayer plus tard."
  };
  const ptBR = {
    "menu.settings": "Configurações Steam Plus",
    "tab.general": "Geral",
    "tab.appearance": "Aparência",
    "tab.translation": "Tradução",
    "tab.gamepage": "Página do jogo",
    "tab.prices": "Preços",
    "tab.cache": "Cache",
    "tab.about": "Sobre o script",
    "tab.backup": "Backup",
    "tab.general.desc": "Idioma da interface e notificações.",
    "tab.appearance.desc": "Tema, cor de destaque, fonte, efeitos e modo noturno.",
    "tab.translation.desc": "Traduz descrições, análises, comentários e notícias.",
    "tab.gamepage.desc": "Oculta blocos desnecessários nas páginas de jogos.",
    "tab.prices.desc": "Compara preços regionais e converte moedas.",
    "tab.links": "Links externos",
    "tab.links.desc": "Atalhos para outras lojas e bancos de dados.",
    "tab.dlc": "Conteúdos adicionais",
    "tab.dlc.desc": "Lista de DLC com preços e status de posse.",
    "tab.region": "Região",
    "tab.region.desc": "Carrega páginas da loja bloqueadas na sua região.",
    "tab.cache.desc": "Traduções salvas e uso de armazenamento.",
    "tab.about.desc": "Versão, autor e código-fonte.",
    "tab.backup.desc": "Exporta as configurações para um arquivo e importa de volta.",
    "panel.search": "Pesquisar configurações",
    "panel.searchPlaceholder": "Pesquisar configurações",
    "panel.searchEmpty": "Nenhuma configuração encontrada",
    "panel.searchEmptyHint": "Tente uma palavra mais curta ou o nome de outra página.",
    "panel.searchClear": "Limpar pesquisa",
    "panel.searchResults": "Resultados da pesquisa",
    "panel.livePreview": "Prévia ao vivo",
    "panel.appliesOnSave": "Aplicado ao salvar",
    "panel.unsavedChanges": "{count} alterações não salvas",
    "panel.noChanges": "Todas as alterações salvas",
    "panel.previewTitle": "Prévia",
    "panel.previewHint": "Passe o mouse sobre uma configuração para destacar a parte correspondente da página.",
    "panel.previewCollapse": "Recolher prévia",
    "panel.previewExpand": "Expandir prévia",
    "panel.resize": "Redimensionar o painel de configurações",
    "panel.groupSettings": "Configurações",
    "panel.groupSystem": "Sistema",
    "panel.onSaveNetwork": "Esta alteração busca novos dados, por isso é aplicada depois de salvar.",
    "panel.onSaveReload": "Esta alteração pode recarregar a página, por isso é aplicada depois de salvar.",
    "common.on": "Ativado",
    "common.off": "Desativado",
    "common.auto": "Automático",
    "common.close": "Fechar",
    "common.cancel": "Cancelar",
    "common.save": "Salvar",
    "common.reset": "Restaurar padrões",
    "common.saved": "Salvo",
    "common.settings": "Configurações",
    "general.language": "Idioma da interface",
    "general.languageDesc": "Idioma do painel de configurações do Steam Plus.",
    "general.saveHint": "As alterações são pré-visualizadas na página na hora; Salvar mantém.",
    "reset.confirm": "Restaurar todas as configurações para os valores padrão?",
    "general.toasts": "Notificações",
    "toasts.enabled": "Notificações pop-up",
    "toasts.enabledDesc": "Mostrar pop-ups de sucesso e erro de configurações e traduções.",
    "toasts.position": "Posição na tela",
    "toasts.duration": "Ocultar após (segundos)",
    "toasts.durationDesc": "0 = permanece até ser dispensado.",
    "toastPos.bottom-right": "Inferior direito",
    "toastPos.bottom-left": "Inferior esquerdo",
    "toastPos.top-right": "Superior direito",
    "toastPos.top-left": "Superior esquerdo",
    "appearance.themeSection": "Tema",
    "appearance.themeSectionDesc": "Como a interface do Steam Plus é colorida.",
    "appearance.enabled": "Aparência ativada",
    "appearance.enabledDesc": "Interruptor principal de todas as opções de visual abaixo.",
    "appearance.theme": "Tema da interface",
    "appearance.themeDesc": "Automático segue a página; Escuro ou Claro fixa a interface do Steam Plus.",
    "appearance.theme.auto": "Automático",
    "appearance.theme.dark": "Escuro",
    "appearance.theme.light": "Claro",
    "appearance.siteSkin": "Repintar a Steam",
    "appearance.siteSkinDesc": "Recolore a interface própria da Steam com esta paleta. Apenas cores; layout, imagens e fundos de perfil não são alterados.",
    "appearance.colorsSection": "Cores",
    "appearance.colorsSectionDesc": "Cores de destaque e de superfície para todos os blocos injetados.",
    "appearance.accent": "Cor de destaque",
    "appearance.accentDesc": "Controla botões, anéis de foco, linhas ativas e realces.",
    "appearance.preset.steam": "Azul Steam",
    "appearance.preset.green": "Verde",
    "appearance.preset.teal": "Turquesa",
    "appearance.preset.orange": "Laranja",
    "appearance.preset.red": "Vermelho",
    "appearance.preset.pink": "Rosa",
    "appearance.preset.violet": "Violeta",
    "appearance.preset.slate": "Ardósia",
    "appearance.preset.sand": "Areia",
    "appearance.background": "Fundo",
    "appearance.backgroundDesc": "Mantenha as superfícies do tema, tinge-as com o destaque ou escolha uma cor de tela.",
    "appearance.background.theme": "Tema",
    "appearance.background.tint": "Tom de destaque",
    "appearance.background.custom": "Cor personalizada",
    "appearance.backgroundCustom": "Cor da tela",
    "appearance.backgroundCustomDesc": "Superfícies, texto e controles são derivados desta cor.",
    "appearance.typographySection": "Tipografia",
    "appearance.typographySectionDesc": "Fonte usada pelo Steam Plus e, opcionalmente, pela Steam.",
    "appearance.font": "Fonte",
    "appearance.fontDesc": "Nenhuma fonte é baixada.",
    "appearance.font.default": "Motiva Sans",
    "appearance.font.system": "Sistema",
    "appearance.font.serif": "Serifada",
    "appearance.font.mono": "Monoespaçada",
    "appearance.font.custom": "Personalizada",
    "appearance.fontCustom": "Família de fontes",
    "appearance.fontCustomDesc": `Uma lista CSS font-family, por exemplo "'Noto Sans', Arial, sans-serif".`,
    "appearance.siteFont": "Usar também na Steam",
    "appearance.siteFontDesc": "Aplica a fonte escolhida ao texto da Steam; fontes de código e ícones ficam de fora.",
    "appearance.effectsSection": "Efeitos",
    "appearance.effectsSectionDesc": "Preferências de superfície e movimento.",
    "appearance.glass": "Superfícies de vidro",
    "appearance.glassDesc": "Desfoca o painel, os avisos, os diálogos e a busca atrás de uma superfície translúcida.",
    "appearance.reduceMotion": "Reduzir movimento",
    "appearance.reduceMotionDesc": "Remove as animações do Steam Plus e a rolagem suave.",
    "appearance.nightSection": "Noite",
    "appearance.nightSectionDesc": "Escurece a página e aquece as cores sem alterar o DOM.",
    "appearance.dim": "Escurecer",
    "appearance.dimDesc": "Escurece a página inteira. 0 desativa.",
    "appearance.blueLight": "Filtro de luz azul",
    "appearance.blueLightDesc": "Adiciona um tom quente à página inteira. 0 desativa.",
    "appearance.nightSchedule": "Quando",
    "appearance.nightScheduleDesc": "Sempre, só quando a página está escura ou entre dois horários.",
    "appearance.nightSchedule.off": "Sempre",
    "appearance.nightSchedule.system": "Quando a página está escura",
    "appearance.nightSchedule.fixed": "Em um horário",
    "appearance.nightFrom": "De",
    "appearance.nightFromDesc": "Início da janela noturna.",
    "appearance.nightTo": "Até",
    "appearance.nightToDesc": "Fim da janela noturna; pode atravessar a meia-noite.",
    "appearance.nightWindowHint": "A janela pode atravessar a meia-noite; o horário final é exclusivo.",
    "appearance.demoStore": "Loja",
    "appearance.demoPurchase": "Comprar jogo",
    "appearance.demoButton": "Adicionar ao carrinho",
    "appearance.demoReview": "Recomendado",
    "appearance.demoOff": "A aparência está desativada",
    "appearance.demoNight": "Noite",
    "translation.title": "Tradução",
    "translation.behavior": "Comportamento",
    "translation.desc": "Tradução de conteúdo do Steam: descrições, análises, comentários e notícias.",
    "translation.enabled": "Tradução ativada",
    "translation.enabledDesc": "Interruptor global do recurso de tradução.",
    "translation.provider": "Provedor de tradução",
    "translation.providerDesc": "Serviço usado para traduzir os textos.",
    "provider.google-free": "Google (gratuito)",
    "translation.trigger": "Modo de tradução",
    "translation.triggerDesc": "Traduzir automaticamente quando o conteúdo aparecer ou por botão.",
    "trigger.auto": "Automaticamente",
    "trigger.manual": "Por botão",
    "translation.display": "Exibição da tradução",
    "translation.displayDesc": "Substituir o texto original ou mostrar a tradução abaixo dele.",
    "display.below": "Abaixo do original",
    "display.replace": "Substituir texto",
    "translation.targetLanguage": "Idioma da tradução",
    "translation.targetLanguageDesc": "Idioma para o qual o conteúdo será traduzido.",
    "targetLanguage.auto": "Como o Steam / navegador",
    "translation.showCached": "Mostrar traduções salvas na hora",
    "translation.showCachedDesc": "Se a tradução já estiver em cache, ela aparece sem clicar no botão.",
    "translation.scopes": "O que traduzir",
    "translation.scopesDesc": "Selecione os tipos de conteúdo a serem traduzidos.",
    "scope.gameDescription": "Descrições de jogos",
    "scope.gameReviews": "Análises de jogos",
    "scope.profileComments": "Comentários do perfil",
    "scope.gameNews": "Notícias e eventos",
    "scope.newsArticle": "Páginas de notícias",
    "scope.guides": "Guias",
    "gamepage.title": "Página do jogo",
    "gamepage.desc": "Organize as páginas de jogos da Steam: oculte os blocos que você nunca lê.",
    "gamepage.enabled": "Ocultar blocos da página do jogo",
    "gamepage.enabledDesc": "Chave principal para ocultar blocos nas páginas de jogos.",
    "gamepage.spotlightRevealed": "Exibido temporariamente",
    "gamepage.blocks": "Blocos ocultos",
    "gamepage.blocksDesc": "Escolha quais blocos ocultar nas páginas de jogos (páginas de aplicativo da loja).",
    "block.media": "Capturas & trailers",
    "block.purchase": "Opções de compra & pacotes",
    "block.description": "Sobre este jogo",
    "block.dlc": "Conteúdo para este jogo (DLC)",
    "block.sysreq": "Requisitos do sistema",
    "block.reviews": "Análises de usuários",
    "block.curators": "O que dizem os curadores",
    "block.events": "Eventos & anúncios",
    "block.details": "Detalhes & barra lateral",
    "block.recommendations": "Franquia & recomendações",
    "block.sale": "Banner do evento de oferta",
    "block.edition": "Conteúdo de edições & pacotes",
    "block.earlyaccess": "Aviso de acesso antecipado",
    "gamepage.earlyAccess": "Bloco de acesso antecipado",
    "gamepage.earlyAccessDesc": "Mostra o Q&A completo, mantém só o cabeçalho compacto ou oculta o bloco inteiro.",
    "earlyAccess.full": "Completo",
    "earlyAccess.compact": "Compacto",
    "earlyAccess.hidden": "Oculto",
    "prices.title": "Preços regionais",
    "prices.desc": "Compare o preço do jogo entre regiões da Steam direto na página do jogo.",
    "prices.enabled": "Preços regionais ativados",
    "prices.enabledDesc": "Chave principal do bloco de comparação de preços.",
    "prices.autoLoad": "Carregar preços automaticamente",
    "prices.autoLoadDesc": "Desligado mostra um botão de carregar em cada página de jogo.",
    "prices.position": "Posição do bloco",
    "prices.positionDesc": "Onde o bloco de comparação aparece nas páginas de jogos.",
    "pricesPos.purchase": "Acima das opções de compra",
    "pricesPos.sidebar": "Barra lateral",
    "pricesPos.description": "Abaixo da descrição",
    "prices.sort": "Ordem das linhas",
    "prices.sortDesc": "A ordem por preço usa taxas de câmbio aproximadas.",
    "pricesSort.custom": "Como listado",
    "pricesSort.priceAsc": "Menor preço primeiro",
    "pricesSort.discountDesc": "Maior desconto primeiro",
    "prices.conversion": "Conversão de moeda",
    "prices.conversionDesc": "Converte todos os preços para uma moeda com taxas ao vivo.",
    "prices.convertTo": "Moeda de exibição",
    "prices.convertToDesc": "Auto usa a moeda da loja que você está vendo.",
    "convertTo.auto": "Auto (moeda da sua loja)",
    "convertTo.off": "Não (sem conversão)",
    "prices.showConverted": "Mostrar preço convertido",
    "prices.fxCache": "Duração do cache",
    "prices.fxCacheDesc": "Por quanto tempo as taxas são reutilizadas antes de um novo pedido.",
    "fxTtl.1h": "1 hora",
    "fxTtl.6h": "6 horas",
    "fxTtl.24h": "24 horas",
    "fxTtl.7d": "7 dias",
    "prices.fxCached": "Taxas em cache: {provider}, {date}",
    "prices.fxCacheEmpty": "Sem taxas em cache — abra qualquer página de jogo uma vez.",
    "prices.fxClear": "Limpar cache de taxas",
    "prices.regions": "Regiões comparadas",
    "prices.regionsDesc": "Regiões da loja para carregar preços (até 24).",
    "prices.display": "Exibição",
    "prices.showOriginal": "Preço original",
    "prices.showDiscount": "Selo de desconto",
    "prices.showSavings": "Economia vs seu preço",
    "prices.highlightCheapest": "Destacar o mais barato",
    "prices.showHomeRow": "Linha do seu preço",
    "prices.collapsed": "Começar recolhido",
    "prices.collapsedDesc": "O bloco de comparação começa recolhido para economizar espaço; expanda pelo botão do cabeçalho.",
    "prices.colRegion": "Região",
    "prices.colPrice": "Preço",
    "prices.colDiscount": "Desconto",
    "prices.colSavings": "Economia",
    "prices.yours": "Seu preço",
    "prices.cheapest": "Mais barato",
    "prices.load": "Carregar preços",
    "prices.loading": "Carregando preços…",
    "prices.retry": "Tentar de novo",
    "prices.failed": "Não foi possível carregar os preços",
    "prices.noRegions": "Selecione ao menos uma região nas configurações",
    "prices.updated": "Atualizado {time}",
    "prices.refresh": "Atualizar preços",
    "prices.collapse": "Recolher bloco",
    "prices.expand": "Expandir bloco",
    "prices.fxHint": "Taxas de câmbio: {provider} ({date}).",
    "links.title": "Links externos",
    "links.desc": "Atalhos para outras lojas e bancos de dados na página do jogo.",
    "links.enabled": "Links externos ativados",
    "links.enabledDesc": "Chave principal do bloco de links externos.",
    "links.position": "Posição do bloco",
    "links.positionDesc": "Onde o bloco de links aparece nas páginas de jogos.",
    "links.newTab": "Abrir em nova guia",
    "links.newTabDesc": "Abrir links externos em uma nova guia.",
    "links.list": "Links",
    "links.listDesc": "Links exibidos nas páginas de jogos. Modelos inválidos são ignorados.",
    "links.templateHelp": "Modelo de URL: {name} para o título do jogo, {appid} para o id da Steam. Ex.: https://store.epicgames.com/en-US/browse?q={name} ou https://steamdb.info/app/{appid}/",
    "links.name": "Nome",
    "links.namePlaceholder": "GOG",
    "links.url": "Endereço do link",
    "links.urlPlaceholder": "https://www.gog.com/games?query={name}",
    "links.icon": "Endereço do ícone (opcional)",
    "links.iconPlaceholder": "https://www.gog.com/favicon.ico",
    "links.add": "Adicionar link",
    "links.remove": "Remover este link",
    "links.moveUp": "Mover para cima",
    "links.moveDown": "Mover para baixo",
    "links.empty": "Sem links — adicione um abaixo.",
    "links.restore": "Restaurar padrões",
    "links.preview": "Prévia",
    "links.open": "Abrir",
    "dlc.title": "Conteúdo adicional",
    "dlc.desc": "Liste todos os conteúdos adicionais do jogo com o preço e se você já os possui.",
    "dlc.enabled": "Conteúdo adicional ativado",
    "dlc.enabledDesc": "Chave principal do bloco de conteúdo adicional.",
    "dlc.position": "Posição do bloco",
    "dlc.positionDesc": "Onde a lista de conteúdos adicionais aparece nas páginas de jogos.",
    "dlcPos.purchase": "Acima das opções de compra",
    "dlcPos.sidebar": "Barra lateral",
    "dlcPos.description": "Abaixo da descrição",
    "dlc.sort": "Ordem das linhas",
    "dlc.sortDesc": "“Não possuídos primeiro” coloca os conteúdos adicionais que faltam no topo.",
    "dlcSort.missing": "Não possuídos primeiro",
    "dlcSort.store": "Ordem da Steam",
    "dlc.display": "Exibição",
    "dlc.collapsed": "Começar recolhido",
    "dlc.collapsedDesc": "Recolhe a lista de conteúdos adicionais por padrão para economizar espaço; expanda pelo botão do cabeçalho.",
    "dlc.showSummary": "Contador de possuídos",
    "dlc.showOwned": "Listar conteúdos adicionais possuídos",
    "dlc.showPrices": "Mostrar preços",
    "dlc.showThumbnails": "Imagens dos conteúdos adicionais",
    "dlc.showReleaseDate": "Datas de lançamento",
    "dlc.viewerSection": "Visualizador de imagens",
    "dlc.viewer": "Ampliar ao clicar",
    "dlc.viewerDesc": "Clique na imagem de um conteúdo adicional para abrir o visualizador integrado: ajuste à tela, zoom com a roda ou +/−, arraste para mover, gire, ← → para percorrer todos os conteúdos adicionais, Esc para fechar.",
    "dlc.viewerThumbnails": "Faixa de miniaturas",
    "dlc.viewerLoop": "Repetir em ciclo",
    "dlc.cache": "Cache de conteúdos adicionais",
    "dlc.cacheDesc": "Dados dos conteúdos adicionais (nomes, preços, imagens, datas de lançamento) ficam em cache por um dia; sua posse, por 30 minutos.",
    "dlc.clearCache": "Limpar cache de conteúdos adicionais",
    "dlc.cacheCleared": "Cache de conteúdos adicionais limpo.",
    "dlc.owned": "Possuído",
    "dlc.free": "Grátis",
    "dlc.soon": "Em breve",
    "dlc.released": "Lançado",
    "dlc.summary": "Possui {owned} de {total}",
    "dlc.loading": "Carregando conteúdos adicionais…",
    "dlc.loadingProgress": "Carregando conteúdos adicionais {done}/{total}…",
    "dlc.failed": "Não foi possível carregar a lista de conteúdos adicionais",
    "dlc.retry": "Tentar de novo",
    "dlc.refresh": "Atualizar conteúdos adicionais",
    "dlc.collapse": "Recolher bloco",
    "dlc.expand": "Expandir bloco",
    "dlc.updated": "Atualizado {time}",
    "dlc.empty": "Sem conteúdo adicional",
    "dlc.allOwned": "Todos os conteúdos adicionais são possuídos",
    "dlc.loginHint": "Entre na Steam para ver quais conteúdos adicionais você possui.",
    "dlc.truncated": "Mostrando os primeiros {count} conteúdos adicionais",
    "region.title": "Bypass de região",
    "region.desc": "Recarrega páginas com «indisponível na sua região» via requisição anônima de visitante (sem cookies da conta).",
    "region.enabled": "Bypass de região ativado",
    "region.enabledDesc": "Chave principal para recarregar páginas bloqueadas.",
    "region.showBanner": "Mostrar aviso",
    "region.showBannerDesc": "Mostra que a página foi carregada via requisição anônima de visitante. Oculto por padrão; vale a partir da próxima recarga.",
    "region.mode": "Em páginas bloqueadas",
    "region.modeDesc": "Automático substitui a página de erro na hora; manual mostra um botão antes.",
    "regionMode.auto": "Automaticamente",
    "regionMode.manual": "Via botão",
    "region.country": "País da loja (cc)",
    "region.countryDesc": "Código de país de duas letras, opcional, para requisições de visitante. Vazio mantém seu país.",
    "region.searchTitle": "Busca",
    "region.searchDesc": "Substitui a busca da loja pela busca Steam Plus: resultados de convidado com avaliações e preços.",
    "region.searchEnabled": "Busca regional ativada",
    "region.searchEnabledDesc": "Oculta a busca nativa e mostra a nossa. Desativada mantém a busca da Steam intacta.",
    "region.searchRows": "Linhas de resultado",
    "region.searchRowsDesc": "Quantos jogos cada busca do painel mostra.",
    "region.searchNote": "Usa o país da loja e o proxy desta aba. Com o país vazio, o resultado de convidado é igual ao seu e nenhuma linha extra aparece.",
    "region.searchOpen": "Abrir busca regional",
    "region.searchHotkey": "Dica: pressione / em qualquer lugar da loja para abrir a busca.",
    "region.proxy": "Gateway proxy",
    "region.proxyDesc": "Para bloqueios por IP: envia a requisição anônima por um gateway HTTP numa região livre.",
    "region.proxyEnabled": "Usar gateway proxy",
    "region.proxyMode": "Modo do gateway",
    "region.proxyModeDesc": "Como a URL da loja é anexada a host:porta.",
    "regionProxyMode.gateway": "host:porta/https://…",
    "regionProxyMode.path": "host:porta/store.steampowered.com/…",
    "regionProxyMode.query": "host:porta/?url=…",
    "region.proxyHost": "Host",
    "region.proxyPort": "Porta",
    "region.proxyUser": "Usuário",
    "region.proxyPass": "Senha",
    "region.bannerBadge": "Região bloqueada",
    "region.bannerTitle": "Esta página está indisponível na sua região",
    "region.bannerBody": "Exibida via requisição anônima de visitante (sem cookies da conta)",
    "region.bannerViaProxy": "via gateway proxy",
    "region.reload": "Recarregar",
    "region.retry": "Tentar de novo",
    "region.offer": "Esta página está bloqueada na sua região. Carregá-la sem cookies da conta?",
    "region.offerButton": "Mostrar página",
    "region.loading": "Carregando sem cookies da conta…",
    "region.errorBlocked": "Ainda bloqueada por IP/região. Ative um gateway proxy para uma região livre.",
    "region.errorBlockedProxy": "Ainda bloqueada. O IP do proxy também deve estar restrito — tente outro nó de saída.",
    "region.errorAgeGate": "A Steam mostrou verificação de idade. Aperte Tentar de novo — os cookies de idade vão sozinhos.",
    "region.errorFailed": "Falha ao carregar: {error}",
    "search.guestTitle": "Encontrado em outra região ({country})",
    "search.guestHint": "Fora da busca da sua região — abre via carregamento de convidado.",
    "search.title": "Buscar em todas as regiões",
    "search.placeholder": "Buscar jogos em qualquer região…",
    "search.loading": "Buscando…",
    "search.empty": "Nenhum jogo encontrado.",
    "search.free": "Grátis",
    "search.advanced": "Busca avançada",
    "cache.usage": "Uso de armazenamento",
    "cache.contents": "Traduções salvas",
    "cache.clear": "Limpar cache",
    "cache.cleared": "Cache limpo ({count})",
    "cache.empty": "O cache está vazio",
    "cache.clearHint": "Remove todas as traduções salvas deste perfil de navegador.",
    "cache.listEmpty": "Ainda não há traduções salvas — traduza algo e ele aparecerá aqui.",
    "cache.listMore": "…e mais {count}",
    "cache.removeEntry": "Remover esta entrada",
    "cache.entries": "{count} entradas",
    "cache.used": "{used} em {count} entradas",
    "cache.free": "Livre",
    "cache.pct": "{pct}% cheio",
    "about.blurb": "Melhora as páginas da loja e da comunidade Steam: tradução de conteúdo com cache e muito mais por vir.",
    "about.repo": "GitHub",
    "about.repoHint": "Código-fonte, atualizações e relatórios de problemas",
    "backup.export": "Exportar",
    "backup.exportDesc": "Salva todas as configurações em um arquivo JSON ou copia para a área de transferência.",
    "backup.download": "Baixar arquivo",
    "backup.copy": "Copiar",
    "backup.copied": "Configurações copiadas.",
    "backup.copyFailed": "Não foi possível acessar a área de transferência.",
    "backup.import": "Importar",
    "backup.importDesc": "Carrega as configurações de um arquivo exportado. As atuais serão substituídas.",
    "backup.chooseFile": "Escolher arquivo…",
    "backup.importConfirmTitle": "Importar configurações?",
    "backup.importConfirm": "Todas as configurações atuais serão substituídas pelos valores do arquivo.",
    "backup.importDone": "Configurações importadas.",
    "backup.importInvalid": "Arquivo inválido: nada foi alterado.",
    "toast.saved": "Configurações salvas",
    "toast.rateLimited": "Tradução limitada",
    "toast.rateLimitedDesc": "O Google está limitando as solicitações. Os blocos tentam de novo sozinhos — ou pressione Tentar novamente mais tarde.",
    "toast.translateFailed": "Falha na tradução",
    "toast.translateFailedDesc": "Algo deu errado. Pressione Tentar novamente no bloco.",
    "toast.unknownProvider": "Provedor desconhecido",
    "toast.unknownProviderDesc": "Verifique o provedor nas configurações e salve novamente.",
    "toast.cacheCleared": "Idioma alterado — cache de traduções limpo.",
    "translate.button": "Traduzir",
    "translate.original": "Original",
    "translate.loading": "Traduzindo…",
    "translate.loadingShort": "Traduzindo",
    "translate.error": "Erro de tradução",
    "translate.retry": "Tentar novamente",
    "viewer.title": "Visualizador de imagens",
    "viewer.close": "Fechar",
    "viewer.prev": "Imagem anterior",
    "viewer.next": "Próxima imagem",
    "viewer.zoomIn": "Aumentar zoom",
    "viewer.zoomOut": "Diminuir zoom",
    "viewer.reset": "Redefinir zoom e rotação",
    "viewer.rotate": "Girar",
    "viewer.counter": "{current} / {total}",
    "viewer.failed": "Não foi possível carregar a imagem",
    "viewer.open": "Abrir imagem",
    "viewer.thumbs": "Imagens",
    "viewer.hint": "Roda ou +/− para zoom · arraste para mover · ← → para navegar · Esc para fechar",
    "queue.addToWishlist": "Adicionar à lista de desejos",
    "queue.onWishlist": "Na lista de desejos",
    "queue.addedNotice": "Item adicionado à lista de desejos!",
    "queue.oops": "Ops, desculpe!",
    "queue.follow": "Seguir",
    "queue.following": "Seguindo",
    "queue.ignore": "Ignorar",
    "queue.ignored": "Ignorado",
    "queue.viewQueue": "Ver sua fila",
    "queue.manageWishlist": "Gerenciar lista de desejos",
    "queue.removeWishlist": "Remover da lista de desejos",
    "queue.ignoreDefault": "Ignorar isto (padrão)",
    "queue.ignoreDefaultSub": "Ocultar da loja, ignorar notificações e não usar para gerar outras recomendações.",
    "queue.playedElsewhere": "Jogado em outra plataforma",
    "queue.playedElsewhereSub": "Ocultar da loja. Pode ser usado para gerar recomendações.",
    "queue.actionFailed": "Não foi possível salvar as alterações",
    "queue.actionFailedDesc": "Ocorreu um problema ao salvar as alterações. Tente novamente mais tarde."
  };
  const zhCN = {
    "menu.settings": "设置 Steam Plus",
    "tab.general": "常规",
    "tab.appearance": "外观",
    "tab.translation": "翻译",
    "tab.gamepage": "游戏页面",
    "tab.prices": "价格",
    "tab.cache": "缓存",
    "tab.about": "关于脚本",
    "tab.backup": "备份",
    "tab.general.desc": "界面语言和通知。",
    "tab.appearance.desc": "主题、强调色、字体、效果和夜间模式。",
    "tab.translation.desc": "翻译描述、评测、评论和新闻。",
    "tab.gamepage.desc": "隐藏游戏页面上不需要的区块。",
    "tab.prices.desc": "比较各区域价格并换算货币。",
    "tab.links": "外部链接",
    "tab.links.desc": "快速跳转到其他商店和数据库。",
    "tab.dlc": "附加内容（DLC）",
    "tab.dlc.desc": "带价格和拥有状态的 DLC 列表。",
    "tab.region": "区域",
    "tab.region.desc": "加载在您所在区域被屏蔽的商店页面。",
    "tab.cache.desc": "已保存的翻译和存储占用。",
    "tab.about.desc": "版本、作者和源代码。",
    "tab.backup.desc": "将设置导出到文件并重新导入。",
    "panel.search": "搜索设置",
    "panel.searchPlaceholder": "搜索设置",
    "panel.searchEmpty": "未找到设置",
    "panel.searchEmptyHint": "请尝试更短的词或其他页面名称。",
    "panel.searchClear": "清除搜索",
    "panel.searchResults": "搜索结果",
    "panel.livePreview": "实时预览",
    "panel.appliesOnSave": "保存后应用",
    "panel.unsavedChanges": "{count} 项未保存的更改",
    "panel.noChanges": "所有更改已保存",
    "panel.previewTitle": "预览",
    "panel.previewHint": "将鼠标悬停在设置上，即可在页面上高亮对应部分。",
    "panel.previewCollapse": "折叠预览",
    "panel.previewExpand": "展开预览",
    "panel.resize": "调整设置面板大小",
    "panel.groupSettings": "设置",
    "panel.groupSystem": "系统",
    "panel.onSaveNetwork": "此更改会获取新数据，因此在保存后应用。",
    "panel.onSaveReload": "此更改可能会重新加载页面，因此在保存后应用。",
    "common.on": "开",
    "common.off": "关",
    "common.auto": "自动",
    "common.close": "关闭",
    "common.cancel": "取消",
    "common.save": "保存",
    "common.reset": "恢复默认设置",
    "common.saved": "已保存",
    "common.settings": "设置",
    "general.language": "界面语言",
    "general.languageDesc": "Steam Plus 设置面板的语言。",
    "general.saveHint": "更改会立即在页面上预览；保存后保留。",
    "reset.confirm": "将所有设置恢复为默认值吗？",
    "general.toasts": "通知",
    "toasts.enabled": "弹出通知",
    "toasts.enabledDesc": "显示设置和翻译的成功与错误弹出通知。",
    "toasts.position": "屏幕位置",
    "toasts.duration": "自动隐藏（秒）",
    "toasts.durationDesc": "0 表示手动关闭前一直显示。",
    "toastPos.bottom-right": "右下",
    "toastPos.bottom-left": "左下",
    "toastPos.top-right": "右上",
    "toastPos.top-left": "左上",
    "appearance.themeSection": "主题",
    "appearance.themeSectionDesc": "Steam Plus 界面的配色方式。",
    "appearance.enabled": "启用外观",
    "appearance.enabledDesc": "下方所有外观选项的总开关。",
    "appearance.theme": "界面主题",
    "appearance.themeDesc": "自动跟随页面；深色或浅色固定 Steam Plus 界面。",
    "appearance.theme.auto": "自动",
    "appearance.theme.dark": "深色",
    "appearance.theme.light": "浅色",
    "appearance.siteSkin": "重绘 Steam",
    "appearance.siteSkinDesc": "用此配色重新着色 Steam 自身界面。仅改变颜色；布局、图像和个人资料背景不受影响。",
    "appearance.colorsSection": "颜色",
    "appearance.colorsSectionDesc": "所有注入区块的强调色和表面颜色。",
    "appearance.accent": "强调色",
    "appearance.accentDesc": "控制按钮、焦点环、活动行和高亮。",
    "appearance.preset.steam": "Steam 蓝",
    "appearance.preset.green": "绿色",
    "appearance.preset.teal": "青色",
    "appearance.preset.orange": "橙色",
    "appearance.preset.red": "红色",
    "appearance.preset.pink": "粉色",
    "appearance.preset.violet": "紫色",
    "appearance.preset.slate": "石板色",
    "appearance.preset.sand": "沙色",
    "appearance.background": "背景",
    "appearance.backgroundDesc": "保留主题表面、用强调色着色，或选择画布颜色。",
    "appearance.background.theme": "主题",
    "appearance.background.tint": "强调色着色",
    "appearance.background.custom": "自定义颜色",
    "appearance.backgroundCustom": "画布颜色",
    "appearance.backgroundCustomDesc": "表面、文本和控件均由此颜色派生。",
    "appearance.typographySection": "字体",
    "appearance.typographySectionDesc": "Steam Plus 使用的字体，也可用于 Steam。",
    "appearance.font": "字体",
    "appearance.fontDesc": "不会下载任何字体。",
    "appearance.font.default": "Motiva Sans",
    "appearance.font.system": "系统字体",
    "appearance.font.serif": "衬线字体",
    "appearance.font.mono": "等宽字体",
    "appearance.font.custom": "自定义",
    "appearance.fontCustom": "字体系列",
    "appearance.fontCustomDesc": `CSS font-family 列表，例如 "'Noto Sans', Arial, sans-serif"。`,
    "appearance.siteFont": "也应用于 Steam",
    "appearance.siteFontDesc": "将所选字体应用于 Steam 文本；代码和图标字体除外。",
    "appearance.effectsSection": "效果",
    "appearance.effectsSectionDesc": "表面和动效偏好。",
    "appearance.glass": "玻璃表面",
    "appearance.glassDesc": "在面板、通知、对话框和搜索背后添加模糊的半透明表面。",
    "appearance.reduceMotion": "减少动效",
    "appearance.reduceMotionDesc": "移除 Steam Plus 动画和平滑滚动。",
    "appearance.nightSection": "夜间",
    "appearance.nightSectionDesc": "调暗页面并让色彩变暖，不改变 DOM。",
    "appearance.dim": "变暗",
    "appearance.dimDesc": "使整个页面变暗。0 表示关闭。",
    "appearance.blueLight": "蓝光滤镜",
    "appearance.blueLightDesc": "为整个页面添加暖色调。0 表示关闭。",
    "appearance.nightSchedule": "何时",
    "appearance.nightScheduleDesc": "始终、仅在页面为深色时，或在两个时间之间。",
    "appearance.nightSchedule.off": "始终",
    "appearance.nightSchedule.system": "页面为深色时",
    "appearance.nightSchedule.fixed": "按时间表",
    "appearance.nightFrom": "从",
    "appearance.nightFromDesc": "夜间时段的开始。",
    "appearance.nightTo": "到",
    "appearance.nightToDesc": "夜间时段的结束；可以跨越午夜。",
    "appearance.nightWindowHint": "时段可以跨越午夜；结束时间不包含在内。",
    "appearance.demoStore": "商店",
    "appearance.demoPurchase": "购买游戏",
    "appearance.demoButton": "加入购物车",
    "appearance.demoReview": "推荐",
    "appearance.demoOff": "外观已关闭",
    "appearance.demoNight": "夜间",
    "translation.title": "翻译",
    "translation.behavior": "行为",
    "translation.desc": "翻译 Steam 内容：简介、评测、评论和新闻。",
    "translation.enabled": "启用翻译",
    "translation.enabledDesc": "翻译功能的总开关。",
    "translation.provider": "翻译服务提供商",
    "translation.providerDesc": "用于翻译文本的服务。",
    "provider.google-free": "Google（免费）",
    "translation.trigger": "翻译模式",
    "translation.triggerDesc": "在内容出现时自动翻译，或通过按钮翻译。",
    "trigger.auto": "自动",
    "trigger.manual": "通过按钮",
    "translation.display": "翻译显示方式",
    "translation.displayDesc": "替换原文，或在原文下方显示翻译。",
    "display.below": "显示在原文下方",
    "display.replace": "替换原文",
    "translation.targetLanguage": "翻译目标语言",
    "translation.targetLanguageDesc": "将内容翻译成哪种语言。",
    "targetLanguage.auto": "跟随 Steam / 浏览器",
    "translation.showCached": "立即显示已保存的翻译",
    "translation.showCachedDesc": "如果翻译已在缓存中，则无需点击按钮直接显示。",
    "translation.scopes": "翻译内容",
    "translation.scopesDesc": "选择需要翻译的内容类型。",
    "scope.gameDescription": "游戏简介",
    "scope.gameReviews": "游戏评测",
    "scope.profileComments": "个人资料评论",
    "scope.gameNews": "新闻与活动",
    "scope.newsArticle": "新闻文章页面",
    "scope.guides": "指南",
    "gamepage.title": "游戏页面",
    "gamepage.desc": "整理 Steam 游戏页面：隐藏你从不阅读的版块。",
    "gamepage.enabled": "隐藏游戏页面版块",
    "gamepage.enabledDesc": "在游戏页面隐藏版块的总开关。",
    "gamepage.spotlightRevealed": "已临时显示",
    "gamepage.blocks": "隐藏的版块",
    "gamepage.blocksDesc": "选择要在游戏页面（商店应用页面）上隐藏的版块。",
    "block.media": "截图与预告片",
    "block.purchase": "购买选项与捆绑包",
    "block.description": "关于此游戏",
    "block.dlc": "此游戏的内容（DLC）",
    "block.sysreq": "系统要求",
    "block.reviews": "用户评测",
    "block.curators": "鉴赏家点评",
    "block.events": "活动与公告",
    "block.details": "详情与侧栏信息",
    "block.recommendations": "系列与推荐",
    "block.sale": "促销活动横幅",
    "block.edition": "版本与捆绑包内容",
    "block.earlyaccess": "抢先体验提示",
    "gamepage.earlyAccess": "抢先体验版块",
    "gamepage.earlyAccessDesc": "显示完整问答、仅保留精简标题，或完全隐藏该版块。",
    "earlyAccess.full": "完整",
    "earlyAccess.compact": "精简",
    "earlyAccess.hidden": "隐藏",
    "prices.title": "区域价格",
    "prices.desc": "直接在游戏页面比较 Steam 各区域的游戏价格。",
    "prices.enabled": "已启用区域价格",
    "prices.enabledDesc": "区域价格比较模块的总开关。",
    "prices.autoLoad": "自动加载价格",
    "prices.autoLoadDesc": "关闭后，每个游戏页面将显示加载按钮。",
    "prices.position": "模块位置",
    "prices.positionDesc": "比较模块在游戏页面上的显示位置。",
    "pricesPos.purchase": "购买选项上方",
    "pricesPos.sidebar": "侧栏",
    "pricesPos.description": "简介下方",
    "prices.sort": "行排序",
    "prices.sortDesc": "按价格排序使用近似汇率。",
    "pricesSort.custom": "按列表顺序",
    "pricesSort.priceAsc": "价格从低到高",
    "pricesSort.discountDesc": "折扣从高到低",
    "prices.conversion": "货币换算",
    "prices.conversionDesc": "按实时汇率将所有价格换算为一种货币。",
    "prices.convertTo": "显示货币",
    "prices.convertToDesc": "自动使用您当前浏览商店的货币。",
    "convertTo.auto": "自动（您商店的货币）",
    "convertTo.off": "关闭（不换算）",
    "prices.showConverted": "显示换算价格",
    "prices.fxCache": "汇率缓存时长",
    "prices.fxCacheDesc": "汇率在重新请求之前可复用多长时间。",
    "fxTtl.1h": "1 小时",
    "fxTtl.6h": "6 小时",
    "fxTtl.24h": "24 小时",
    "fxTtl.7d": "7 天",
    "prices.fxCached": "已缓存汇率：{provider}，{date}",
    "prices.fxCacheEmpty": "暂无缓存汇率——打开任意游戏页面一次即可。",
    "prices.fxClear": "清除汇率缓存",
    "prices.regions": "比较的区域",
    "prices.regionsDesc": "要加载价格的商店区域（最多 24 个）。",
    "prices.display": "显示",
    "prices.showOriginal": "原价",
    "prices.showDiscount": "折扣徽章",
    "prices.showSavings": "相对你的价格节省",
    "prices.highlightCheapest": "高亮最低价",
    "prices.showHomeRow": "你的价格行",
    "prices.collapsed": "默认折叠",
    "prices.collapsedDesc": "对比版块默认折叠以节省空间，点击标题按钮可展开。",
    "prices.colRegion": "区域",
    "prices.colPrice": "价格",
    "prices.colDiscount": "折扣",
    "prices.colSavings": "节省",
    "prices.yours": "你的价格",
    "prices.cheapest": "最低",
    "prices.load": "加载价格",
    "prices.loading": "正在加载价格…",
    "prices.retry": "重试",
    "prices.failed": "无法加载价格",
    "prices.noRegions": "请在设置中至少选择一个区域",
    "prices.updated": "更新于 {time}",
    "prices.refresh": "刷新价格",
    "prices.collapse": "折叠版块",
    "prices.expand": "展开版块",
    "prices.fxHint": "汇率：{provider}（{date}）。",
    "links.title": "外部链接",
    "links.desc": "在游戏页面上快速跳转到其他商店和数据库。",
    "links.enabled": "启用外部链接",
    "links.enabledDesc": "外部链接版块的总开关。",
    "links.position": "版块位置",
    "links.positionDesc": "链接版块在游戏页面上的显示位置。",
    "links.newTab": "在新标签页中打开",
    "links.newTabDesc": "在新标签页中打开外部链接。",
    "links.list": "链接",
    "links.listDesc": "显示在游戏页面上的链接。无法解析的模板会被跳过。",
    "links.templateHelp": "网址模板：{name} 为游戏名称，{appid} 为 Steam id。例如：https://store.epicgames.com/en-US/browse?q={name} 或 https://steamdb.info/app/{appid}/",
    "links.name": "名称",
    "links.namePlaceholder": "GOG",
    "links.url": "链接地址",
    "links.urlPlaceholder": "https://www.gog.com/games?query={name}",
    "links.icon": "图标地址（可选）",
    "links.iconPlaceholder": "https://www.gog.com/favicon.ico",
    "links.add": "添加链接",
    "links.remove": "删除此链接",
    "links.moveUp": "上移",
    "links.moveDown": "下移",
    "links.empty": "暂无链接 — 请在下方添加。",
    "links.restore": "恢复默认",
    "links.preview": "预览",
    "links.open": "打开",
    "dlc.title": "附加内容（DLC）",
    "dlc.desc": "列出游戏的全部附加内容、价格以及你是否已拥有。",
    "dlc.enabled": "已启用附加内容",
    "dlc.enabledDesc": "附加内容模块的总开关。",
    "dlc.position": "模块位置",
    "dlc.positionDesc": "附加内容列表在游戏页面上的显示位置。",
    "dlcPos.purchase": "购买选项上方",
    "dlcPos.sidebar": "侧栏",
    "dlcPos.description": "简介下方",
    "dlc.sort": "行排序",
    "dlc.sortDesc": "“未拥有优先”会把你还未拥有的附加内容排在最前。",
    "dlcSort.missing": "未拥有优先",
    "dlcSort.store": "Steam 顺序",
    "dlc.display": "显示",
    "dlc.collapsed": "默认折叠",
    "dlc.collapsedDesc": "默认折叠附加内容列表以节省空间；用标题栏的开关展开。",
    "dlc.showSummary": "已拥有计数",
    "dlc.showOwned": "列出已拥有的附加内容",
    "dlc.showPrices": "显示价格",
    "dlc.showThumbnails": "附加内容图片",
    "dlc.showReleaseDate": "发布日期",
    "dlc.viewerSection": "图片查看器",
    "dlc.viewer": "点击放大",
    "dlc.viewerDesc": "点击附加内容图片即可打开内置查看器：适应屏幕、滚轮或 +/− 缩放、拖动移动、旋转、← → 浏览所有附加内容、Esc 关闭。",
    "dlc.viewerThumbnails": "缩略图栏",
    "dlc.viewerLoop": "循环浏览",
    "dlc.cache": "附加内容缓存",
    "dlc.cacheDesc": "附加内容数据（名称、价格、图片、发布日期）缓存一天，拥有状态缓存 30 分钟。",
    "dlc.clearCache": "清空附加内容缓存",
    "dlc.cacheCleared": "已清空附加内容缓存。",
    "dlc.owned": "已拥有",
    "dlc.free": "免费",
    "dlc.soon": "即将推出",
    "dlc.released": "已发布",
    "dlc.summary": "已拥有 {owned}/{total}",
    "dlc.loading": "正在加载附加内容…",
    "dlc.loadingProgress": "正在加载附加内容 {done}/{total}…",
    "dlc.failed": "无法加载附加内容列表",
    "dlc.retry": "重试",
    "dlc.refresh": "刷新附加内容",
    "dlc.collapse": "折叠模块",
    "dlc.expand": "展开模块",
    "dlc.updated": "更新于 {time}",
    "dlc.empty": "暂无附加内容",
    "dlc.allOwned": "已拥有全部附加内容",
    "dlc.loginHint": "登录 Steam 以查看你拥有哪些附加内容。",
    "dlc.truncated": "仅显示前 {count} 项附加内容",
    "region.title": "区域限制绕过",
    "region.desc": "通过匿名访客请求（不带账号 Cookie）重新加载显示“在您所在区域不可用”的商店页面。",
    "region.enabled": "启用区域限制绕过",
    "region.enabledDesc": "重新加载被屏蔽商店页面的总开关。",
    "region.showBanner": "显示通知横幅",
    "region.showBannerDesc": "显示页面是通过匿名访客请求加载的。默认隐藏；下次重新加载后生效。",
    "region.mode": "在被屏蔽页面上",
    "region.modeDesc": "自动模式立即替换错误页；手动模式先显示一个按钮。",
    "regionMode.auto": "自动",
    "regionMode.manual": "按按钮",
    "region.country": "商店国家（cc）",
    "region.countryDesc": "访客请求的可选两字母商店国家代码。留空则使用您自己的国家。",
    "region.searchTitle": "搜索",
    "region.searchDesc": "用 Steam Plus 搜索替换商店搜索框：带评价和价格的访客结果。",
    "region.searchEnabled": "已启用区域搜索",
    "region.searchEnabledDesc": "隐藏原生搜索并显示我们的。关闭后 Steam 搜索保持原样。",
    "region.searchRows": "结果行数",
    "region.searchRowsDesc": "每次浮层搜索显示多少个游戏。",
    "region.searchNote": "使用本选项卡中的商店国家和代理网关。国家为空时访客结果与您的一致，不会出现额外的行。",
    "region.searchOpen": "打开区域搜索",
    "region.searchHotkey": "提示：在商店任意位置按 / 可打开搜索。",
    "region.proxy": "代理网关",
    "region.proxyDesc": "针对 IP 封锁：经由开放区域的 HTTP 网关发送匿名请求。",
    "region.proxyEnabled": "使用代理网关",
    "region.proxyMode": "网关模式",
    "region.proxyModeDesc": "商店 URL 附加到 host:port 的方式。",
    "regionProxyMode.gateway": "host:port/https://…",
    "regionProxyMode.path": "host:port/store.steampowered.com/…",
    "regionProxyMode.query": "host:port/?url=…",
    "region.proxyHost": "主机",
    "region.proxyPort": "端口",
    "region.proxyUser": "用户名",
    "region.proxyPass": "密码",
    "region.bannerBadge": "区域受限",
    "region.bannerTitle": "此页面在您所在区域不可用",
    "region.bannerBody": "通过匿名访客请求显示（不带账号 Cookie）",
    "region.bannerViaProxy": "经由代理网关",
    "region.reload": "重新加载",
    "region.retry": "重试",
    "region.offer": "此页面在您所在区域被屏蔽。是否不带账号 Cookie 加载？",
    "region.offerButton": "显示商店页面",
    "region.loading": "正在不带账号 Cookie 加载商店页面…",
    "region.errorBlocked": "仍被 IP/区域屏蔽。请在设置中启用代理网关并指向开放区域。",
    "region.errorBlockedProxy": "仍然被屏蔽。代理 IP 可能也在受限区域——请尝试其他出口节点。",
    "region.errorAgeGate": "Steam 显示了年龄验证。请按“重试”——年龄 Cookie 会自动发送。",
    "region.errorFailed": "加载失败：{error}",
    "search.guestTitle": "在其他区域找到 ({country})",
    "search.guestHint": "在您所在区域的搜索中缺失 — 将通过访客加载打开。",
    "search.title": "搜索所有区域",
    "search.placeholder": "在任意区域搜索游戏…",
    "search.loading": "搜索中…",
    "search.empty": "未找到游戏。",
    "search.free": "免费",
    "search.advanced": "高级搜索",
    "cache.usage": "存储用量",
    "cache.contents": "已保存的翻译",
    "cache.clear": "清空缓存",
    "cache.cleared": "已清空缓存（{count}）",
    "cache.empty": "缓存为空",
    "cache.clearHint": "删除此浏览器配置文件中保存的所有翻译。",
    "cache.listEmpty": "暂无已保存的翻译——翻译一些内容后会显示在这里。",
    "cache.listMore": "……还有 {count} 条",
    "cache.removeEntry": "删除此条目",
    "cache.entries": "{count} 条",
    "cache.used": "{used}，共 {count} 条",
    "cache.free": "可用",
    "cache.pct": "已使用 {pct}%",
    "about.blurb": "改善 Steam 商店和社区页面：带缓存的内容翻译，更多功能即将到来。",
    "about.repo": "GitHub",
    "about.repoHint": "源代码、更新与问题反馈",
    "backup.export": "导出",
    "backup.exportDesc": "将当前所有设置保存为 JSON 文件，或复制到剪贴板。",
    "backup.download": "下载文件",
    "backup.copy": "复制到剪贴板",
    "backup.copied": "设置已复制到剪贴板。",
    "backup.copyFailed": "无法访问剪贴板。",
    "backup.import": "导入",
    "backup.importDesc": "从之前导出的文件加载设置。当前设置将被覆盖。",
    "backup.chooseFile": "选择文件…",
    "backup.importConfirmTitle": "导入设置？",
    "backup.importConfirm": "当前所有设置将被文件中的值覆盖。",
    "backup.importDone": "设置已导入。",
    "backup.importInvalid": "不是有效的设置文件：未做任何更改。",
    "toast.saved": "设置已保存",
    "toast.rateLimited": "翻译被限流",
    "toast.rateLimitedDesc": "Google 目前正在限流。区块会自动重试，也可以稍后点击“重试”。",
    "toast.translateFailed": "翻译失败",
    "toast.translateFailedDesc": "出了点问题，点击区块上的“重试”再试一次。",
    "toast.unknownProvider": "未知的翻译服务",
    "toast.unknownProviderDesc": "请检查设置中的翻译服务并重新保存。",
    "toast.cacheCleared": "目标语言已更改——翻译缓存已清空。",
    "translate.button": "翻译",
    "translate.original": "原文",
    "translate.loading": "翻译中…",
    "translate.loadingShort": "翻译中",
    "translate.error": "翻译出错",
    "translate.retry": "重试",
    "viewer.title": "图片查看器",
    "viewer.close": "关闭",
    "viewer.prev": "上一张",
    "viewer.next": "下一张",
    "viewer.zoomIn": "放大",
    "viewer.zoomOut": "缩小",
    "viewer.reset": "重置缩放和旋转",
    "viewer.rotate": "旋转",
    "viewer.counter": "{current} / {total}",
    "viewer.failed": "无法加载图片",
    "viewer.open": "打开图片",
    "viewer.thumbs": "图片",
    "viewer.hint": "滚轮或 +/− 缩放 · 拖动移动 · ← → 浏览 · Esc 关闭",
    "queue.addToWishlist": "添加到愿望单",
    "queue.onWishlist": "已在愿望单中",
    "queue.addedNotice": "已将物品添加至愿望单！",
    "queue.oops": "抱歉，出错了！",
    "queue.follow": "关注",
    "queue.following": "已关注",
    "queue.ignore": "忽略",
    "queue.ignored": "已忽略",
    "queue.viewQueue": "查看您的探索队列",
    "queue.manageWishlist": "管理愿望单",
    "queue.removeWishlist": "从愿望单中移除",
    "queue.ignoreDefault": "忽略此项（默认）",
    "queue.ignoreDefaultSub": "在商店中隐藏，忽略通知，且不用于生成其他推荐。",
    "queue.playedElsewhere": "已在其他平台游玩",
    "queue.playedElsewhereSub": "在商店中隐藏。可用于生成推荐。",
    "queue.actionFailed": "无法保存更改",
    "queue.actionFailedDesc": "保存更改时出现问题。请稍后再试。"
  };
  const ja = {
    "menu.settings": "設定 Steam Plus",
    "tab.general": "一般",
    "tab.appearance": "外観",
    "tab.translation": "翻訳",
    "tab.gamepage": "ゲームページ",
    "tab.prices": "価格",
    "tab.cache": "キャッシュ",
    "tab.about": "スクリプトについて",
    "tab.backup": "バックアップ",
    "tab.general.desc": "インターフェース言語と通知。",
    "tab.appearance.desc": "テーマ、アクセント、フォント、効果、ナイトモード。",
    "tab.translation.desc": "説明、レビュー、コメント、ニュースを翻訳します。",
    "tab.gamepage.desc": "ゲームページの不要なブロックを非表示にします。",
    "tab.prices.desc": "地域ごとの価格を比較し、通貨を換算します。",
    "tab.links": "外部リンク",
    "tab.links.desc": "他のストアやデータベースへのクイックリンク。",
    "tab.dlc": "追加コンテンツ",
    "tab.dlc.desc": "価格と所有状況がわかる追加コンテンツ一覧。",
    "tab.region": "リージョン",
    "tab.region.desc": "お住まいの地域でブロックされたストアページを読み込みます。",
    "tab.cache.desc": "保存済みの翻訳とストレージ使用量。",
    "tab.about.desc": "バージョン、作者、ソースコード。",
    "tab.backup.desc": "設定をファイルにエクスポート・インポート。",
    "panel.search": "設定を検索",
    "panel.searchPlaceholder": "設定を検索",
    "panel.searchEmpty": "設定が見つかりません",
    "panel.searchEmptyHint": "短い単語か別のページ名をお試しください。",
    "panel.searchClear": "検索をクリア",
    "panel.searchResults": "検索結果",
    "panel.livePreview": "ライブプレビュー",
    "panel.appliesOnSave": "保存時に適用",
    "panel.unsavedChanges": "{count} 件の未保存の変更",
    "panel.noChanges": "すべての変更を保存済み",
    "panel.previewTitle": "プレビュー",
    "panel.previewHint": "設定にカーソルを合わせると、ページ上の対応する部分が強調表示されます。",
    "panel.previewCollapse": "プレビューを折りたたむ",
    "panel.previewExpand": "プレビューを展開",
    "panel.resize": "設定パネルのサイズを変更",
    "panel.groupSettings": "設定",
    "panel.groupSystem": "システム",
    "panel.onSaveNetwork": "この変更は新しいデータを取得するため、保存後に適用されます。",
    "panel.onSaveReload": "この変更はページを再読み込みする可能性があるため、保存後に適用されます。",
    "common.on": "オン",
    "common.off": "オフ",
    "common.auto": "自動",
    "common.close": "閉じる",
    "common.cancel": "キャンセル",
    "common.save": "保存",
    "common.reset": "既定値に戻す",
    "common.saved": "保存しました",
    "common.settings": "設定",
    "general.language": "インターフェースの言語",
    "general.languageDesc": "Steam Plus 設定パネルの言語。",
    "general.saveHint": "変更はページにすぐプレビューされ、保存すると維持されます。",
    "reset.confirm": "すべての設定を既定値に戻しますか？",
    "general.toasts": "通知",
    "toasts.enabled": "ポップアップ通知",
    "toasts.enabledDesc": "設定と翻訳の成功・エラー通知を表示します。",
    "toasts.position": "画面上の位置",
    "toasts.duration": "自動で閉じるまで（秒）",
    "toasts.durationDesc": "0 = 手動で閉じるまで表示。",
    "toastPos.bottom-right": "右下",
    "toastPos.bottom-left": "左下",
    "toastPos.top-right": "右上",
    "toastPos.top-left": "左上",
    "appearance.themeSection": "テーマ",
    "appearance.themeSectionDesc": "Steam Plus インターフェースの配色方法。",
    "appearance.enabled": "外観を有効化",
    "appearance.enabledDesc": "以下のすべての外観オプションのマスタースイッチ。",
    "appearance.theme": "インターフェーステーマ",
    "appearance.themeDesc": "自動はページに合わせます。ダークまたはライトは Steam Plus の UI を固定します。",
    "appearance.theme.auto": "自動",
    "appearance.theme.dark": "ダーク",
    "appearance.theme.light": "ライト",
    "appearance.siteSkin": "Steam を再配色",
    "appearance.siteSkinDesc": "このパレットで Steam 自体の外観を再配色します。色のみで、レイアウト、画像、プロフィール背景は変更しません。",
    "appearance.colorsSection": "色",
    "appearance.colorsSectionDesc": "挿入されるすべてのブロックのアクセント色と表面色。",
    "appearance.accent": "アクセントカラー",
    "appearance.accentDesc": "ボタン、フォーカスリング、アクティブ行、ハイライトを制御します。",
    "appearance.preset.steam": "Steam ブルー",
    "appearance.preset.green": "グリーン",
    "appearance.preset.teal": "ティール",
    "appearance.preset.orange": "オレンジ",
    "appearance.preset.red": "レッド",
    "appearance.preset.pink": "ピンク",
    "appearance.preset.violet": "バイオレット",
    "appearance.preset.slate": "スレート",
    "appearance.preset.sand": "サンド",
    "appearance.background": "背景",
    "appearance.backgroundDesc": "テーマの表面を維持するか、アクセントで色付けするか、キャンバス色を選びます。",
    "appearance.background.theme": "テーマ",
    "appearance.background.tint": "アクセント着色",
    "appearance.background.custom": "カスタムカラー",
    "appearance.backgroundCustom": "キャンバス色",
    "appearance.backgroundCustomDesc": "表面、テキスト、コントロールはこの色から生成されます。",
    "appearance.typographySection": "タイポグラフィ",
    "appearance.typographySectionDesc": "Steam Plus で使うフォント。必要なら Steam にも適用します。",
    "appearance.font": "フォント",
    "appearance.fontDesc": "フォントはダウンロードされません。",
    "appearance.font.default": "Motiva Sans",
    "appearance.font.system": "システム",
    "appearance.font.serif": "セリフ",
    "appearance.font.mono": "等幅",
    "appearance.font.custom": "カスタム",
    "appearance.fontCustom": "フォントファミリー",
    "appearance.fontCustomDesc": `CSS の font-family リスト（例: "'Noto Sans', Arial, sans-serif"）。`,
    "appearance.siteFont": "Steam にも適用",
    "appearance.siteFontDesc": "選択したフォントを Steam のテキストに適用します。コード用フォントとアイコンフォントは除外されます。",
    "appearance.effectsSection": "効果",
    "appearance.effectsSectionDesc": "表面とモーションの設定。",
    "appearance.glass": "ガラス表面",
    "appearance.glassDesc": "パネル、通知、ダイアログ、検索の背後を半透明にしてぼかします。",
    "appearance.reduceMotion": "モーションを減らす",
    "appearance.reduceMotionDesc": "Steam Plus のアニメーションとスムーズスクロールを削除します。",
    "appearance.nightSection": "ナイト",
    "appearance.nightSectionDesc": "DOM を変えずにページを暗くし、色を暖かくします。",
    "appearance.dim": "減光",
    "appearance.dimDesc": "ページ全体を暗くします。0 でオフ。",
    "appearance.blueLight": "ブルーライトフィルター",
    "appearance.blueLightDesc": "ページ全体に暖かい色味を加えます。0 でオフ。",
    "appearance.nightSchedule": "いつ",
    "appearance.nightScheduleDesc": "常時、ページがダークなときのみ、または 2 つの時刻の間。",
    "appearance.nightSchedule.off": "常時",
    "appearance.nightSchedule.system": "ページがダークなとき",
    "appearance.nightSchedule.fixed": "スケジュール",
    "appearance.nightFrom": "開始",
    "appearance.nightFromDesc": "ナイト時間帯の開始。",
    "appearance.nightTo": "終了",
    "appearance.nightToDesc": "ナイト時間帯の終了。日付をまたぐ場合があります。",
    "appearance.nightWindowHint": "時間帯は日付をまたぐ場合があります。終了時刻は含まれません。",
    "appearance.demoStore": "ストア",
    "appearance.demoPurchase": "ゲームを購入",
    "appearance.demoButton": "カートに追加",
    "appearance.demoReview": "おすすめ",
    "appearance.demoOff": "外観はオフです",
    "appearance.demoNight": "ナイト",
    "translation.title": "翻訳",
    "translation.behavior": "動作",
    "translation.desc": "Steam コンテンツの翻訳：説明、レビュー、コメント、ニュース。",
    "translation.enabled": "翻訳を有効にする",
    "translation.enabledDesc": "翻訳機能のマスタースイッチ。",
    "translation.provider": "翻訳プロバイダー",
    "translation.providerDesc": "テキストの翻訳に使用するサービス。",
    "provider.google-free": "Google（無料）",
    "translation.trigger": "翻訳モード",
    "translation.triggerDesc": "コンテンツ表示時に自動で翻訳するか、ボタンで翻訳するか。",
    "trigger.auto": "自動",
    "trigger.manual": "ボタンで翻訳",
    "translation.display": "翻訳の表示方法",
    "translation.displayDesc": "元のテキストを置き換えるか、下に翻訳を表示するか。",
    "display.below": "原文の下に表示",
    "display.replace": "テキストを置き換える",
    "translation.targetLanguage": "翻訳先の言語",
    "translation.targetLanguageDesc": "コンテンツをどの言語に翻訳するか。",
    "targetLanguage.auto": "Steam / ブラウザに合わせる",
    "translation.showCached": "保存済みの翻訳をすぐ表示",
    "translation.showCachedDesc": "翻訳がキャッシュにある場合、ボタンを押さずにすぐ表示します。",
    "translation.scopes": "翻訳する内容",
    "translation.scopesDesc": "翻訳するコンテンツの種類を選択してください。",
    "scope.gameDescription": "ゲームの説明",
    "scope.gameReviews": "ゲームのレビュー",
    "scope.profileComments": "プロフィールのコメント",
    "scope.gameNews": "ニュースとイベント",
    "scope.newsArticle": "ニュース記事ページ",
    "scope.guides": "ガイド",
    "gamepage.title": "ゲームページ",
    "gamepage.desc": "Steamのゲームページを整理：読まないブロックを非表示に。",
    "gamepage.enabled": "ゲームページのブロックを非表示",
    "gamepage.enabledDesc": "ゲームページでブロックを非表示にするマスタースイッチ。",
    "gamepage.spotlightRevealed": "一時的に表示中",
    "gamepage.blocks": "非表示のブロック",
    "gamepage.blocksDesc": "ゲームページ（ストアのアプリページ）で非表示にするブロックを選択。",
    "block.media": "スクリーンショットとトレーラー",
    "block.purchase": "購入オプションとバンドル",
    "block.description": "このゲームについて",
    "block.dlc": "このゲームのコンテンツ（DLC）",
    "block.sysreq": "システム要件",
    "block.reviews": "ユーザーレビュー",
    "block.curators": "キュレーターの声",
    "block.events": "イベントとお知らせ",
    "block.details": "詳細とサイドバー情報",
    "block.recommendations": "フランチャイズとおすすめ",
    "block.sale": "セールイベントバナー",
    "block.edition": "エディション・バンドル内容",
    "block.earlyaccess": "早期アクセス案内",
    "gamepage.earlyAccess": "早期アクセスブロック",
    "gamepage.earlyAccessDesc": "完全なQ&Aを表示、スリムなヘッダーのみ残す、またはブロック全体を非表示。",
    "earlyAccess.full": "フル",
    "earlyAccess.compact": "コンパクト",
    "earlyAccess.hidden": "非表示",
    "prices.title": "地域別価格",
    "prices.desc": "ゲームページ上でSteam各地域の価格を比較。",
    "prices.enabled": "地域別価格を有効化",
    "prices.enabledDesc": "価格比較ブロックのマスタースイッチ。",
    "prices.autoLoad": "価格を自動的に読み込む",
    "prices.autoLoadDesc": "オフにすると各ゲームページに読み込みボタンが表示されます。",
    "prices.position": "ブロックの位置",
    "prices.positionDesc": "ゲームページ上で比較ブロックを表示する位置。",
    "pricesPos.purchase": "購入オプションの上",
    "pricesPos.sidebar": "サイドバー",
    "pricesPos.description": "説明文の下",
    "prices.sort": "行の順序",
    "prices.sortDesc": "価格順はおおよその為替レートを使用します。",
    "pricesSort.custom": "リスト通り",
    "pricesSort.priceAsc": "安い順",
    "pricesSort.discountDesc": "割引率の高い順",
    "prices.conversion": "通貨換算",
    "prices.conversionDesc": "ライブ為替レートですべての価格を1つの通貨に換算。",
    "prices.convertTo": "表示通貨",
    "prices.convertToDesc": "自動は閲覧中のストアの通貨を使用します。",
    "convertTo.auto": "自動（あなたのストアの通貨）",
    "convertTo.off": "オフ（換算しない）",
    "prices.showConverted": "換算価格を表示",
    "prices.fxCache": "レートキャッシュの保持期間",
    "prices.fxCacheDesc": "為替レートを再取得するまで再利用する期間。",
    "fxTtl.1h": "1 時間",
    "fxTtl.6h": "6 時間",
    "fxTtl.24h": "24 時間",
    "fxTtl.7d": "7 日間",
    "prices.fxCached": "キャッシュ済みレート: {provider}、{date}",
    "prices.fxCacheEmpty": "キャッシュ済みレートはまだありません — ゲームページを一度開いてください。",
    "prices.fxClear": "レートキャッシュをクリア",
    "prices.regions": "比較する地域",
    "prices.regionsDesc": "価格を取得するストア地域（最大24）。",
    "prices.display": "表示",
    "prices.showOriginal": "元の価格",
    "prices.showDiscount": "割引バッジ",
    "prices.showSavings": "あなたの価格との差",
    "prices.highlightCheapest": "最安値をハイライト",
    "prices.showHomeRow": "あなたの価格行",
    "prices.collapsed": "初期状態で折りたたむ",
    "prices.collapsedDesc": "比較ブロックを折りたたんだ状態で表示して省スペース化。ヘッダーのボタンで展開。",
    "prices.colRegion": "地域",
    "prices.colPrice": "価格",
    "prices.colDiscount": "割引",
    "prices.colSavings": "差額",
    "prices.yours": "あなたの価格",
    "prices.cheapest": "最安",
    "prices.load": "価格を読み込む",
    "prices.loading": "価格を読み込み中…",
    "prices.retry": "再試行",
    "prices.failed": "価格を読み込めませんでした",
    "prices.noRegions": "設定で地域を1つ以上選択してください",
    "prices.updated": "更新 {time}",
    "prices.refresh": "価格を更新",
    "prices.collapse": "ブロックを折りたたむ",
    "prices.expand": "ブロックを展開する",
    "prices.fxHint": "為替レート: {provider}（{date}）。",
    "links.title": "外部リンク",
    "links.desc": "ゲームページから他のストアやデータベースへ素早く移動できます。",
    "links.enabled": "外部リンクを有効化",
    "links.enabledDesc": "外部リンクブロックのマスタースイッチ。",
    "links.position": "ブロックの位置",
    "links.positionDesc": "ゲームページ上のリンクブロックの表示位置。",
    "links.newTab": "新しいタブで開く",
    "links.newTabDesc": "外部リンクを新しいタブで開きます。",
    "links.list": "リンク",
    "links.listDesc": "ゲームページに表示するリンク。解決できないテンプレートはスキップされます。",
    "links.templateHelp": "URLテンプレート：ゲーム名は {name}、Steam IDは {appid}。例：https://store.epicgames.com/en-US/browse?q={name}、https://steamdb.info/app/{appid}/",
    "links.name": "名前",
    "links.namePlaceholder": "GOG",
    "links.url": "リンク先アドレス",
    "links.urlPlaceholder": "https://www.gog.com/games?query={name}",
    "links.icon": "アイコンアドレス（任意）",
    "links.iconPlaceholder": "https://www.gog.com/favicon.ico",
    "links.add": "リンクを追加",
    "links.remove": "このリンクを削除",
    "links.moveUp": "上へ移動",
    "links.moveDown": "下へ移動",
    "links.empty": "リンクがありません — 下から追加してください。",
    "links.restore": "デフォルトに戻す",
    "links.preview": "プレビュー",
    "links.open": "開く",
    "dlc.title": "追加コンテンツ",
    "dlc.desc": "ゲームのすべての追加コンテンツを価格と所有状況とともに一覧表示します。",
    "dlc.enabled": "追加コンテンツを有効化",
    "dlc.enabledDesc": "追加コンテンツブロックのマスタースイッチ。",
    "dlc.position": "ブロックの位置",
    "dlc.positionDesc": "ゲームページで追加コンテンツ一覧を表示する位置。",
    "dlcPos.purchase": "購入オプションの上",
    "dlcPos.sidebar": "サイドバー",
    "dlcPos.description": "説明文の下",
    "dlc.sort": "行の順序",
    "dlc.sortDesc": "「未所有を先頭」にすると、まだ所有していない追加コンテンツが上に表示されます。",
    "dlcSort.missing": "未所有を先頭",
    "dlcSort.store": "Steam の順序",
    "dlc.display": "表示",
    "dlc.collapsed": "初期状態で折りたたむ",
    "dlc.collapsedDesc": "スペース節約のため追加コンテンツ一覧を初期状態で折りたたみ、ヘッダーのボタンで展開します。",
    "dlc.showSummary": "所有数のカウンター",
    "dlc.showOwned": "所有済みの追加コンテンツを表示",
    "dlc.showPrices": "価格を表示",
    "dlc.showThumbnails": "追加コンテンツの画像",
    "dlc.showReleaseDate": "リリース日",
    "dlc.viewerSection": "画像ビューアー",
    "dlc.viewer": "クリックで拡大",
    "dlc.viewerDesc": "追加コンテンツの画像をクリックすると内蔵ビューアーが開きます。画面に合わせて表示し、ホイールまたは +/− でズーム、ドラッグで移動、回転、← → で追加コンテンツを切り替え、Esc で閉じます。",
    "dlc.viewerThumbnails": "サムネイル一覧",
    "dlc.viewerLoop": "端で折り返す",
    "dlc.cache": "追加コンテンツのキャッシュ",
    "dlc.cacheDesc": "追加コンテンツの名前・価格・画像・リリース日は1日、所有状況は30分間キャッシュされます。",
    "dlc.clearCache": "追加コンテンツのキャッシュを消去",
    "dlc.cacheCleared": "追加コンテンツのキャッシュを消去しました。",
    "dlc.owned": "所有済み",
    "dlc.free": "無料",
    "dlc.soon": "近日公開",
    "dlc.released": "リリース済み",
    "dlc.summary": "所有 {owned} / {total}",
    "dlc.loading": "追加コンテンツを読み込み中…",
    "dlc.loadingProgress": "追加コンテンツを読み込み中 {done}/{total}…",
    "dlc.failed": "追加コンテンツ一覧を読み込めませんでした",
    "dlc.retry": "再試行",
    "dlc.refresh": "追加コンテンツを更新",
    "dlc.collapse": "ブロックを折りたたむ",
    "dlc.expand": "ブロックを展開する",
    "dlc.updated": "更新 {time}",
    "dlc.empty": "追加コンテンツはありません",
    "dlc.allOwned": "すべての追加コンテンツを所有しています",
    "dlc.loginHint": "所有している追加コンテンツを確認するには Steam にサインインしてください。",
    "dlc.truncated": "最初の {count} 件の追加コンテンツを表示中",
    "region.title": "リージョンバイパス",
    "region.desc": "「お住まいの地域では利用できません」と表示されるページを、匿名ゲスト取得（アカウントCookieなし）で再読み込みします。",
    "region.enabled": "リージョンバイパスを有効化",
    "region.enabledDesc": "ブロックされたページを再読み込みするマスタースイッチ。",
    "region.showBanner": "通知バナーを表示",
    "region.showBannerDesc": "匿名ゲスト取得で読み込んだことを表示します。既定は非表示で、次回リロードから適用されます。",
    "region.mode": "ブロックページでの動作",
    "region.modeDesc": "自動はエラーページを即座に置換、手動は先にボタンを表示します。",
    "regionMode.auto": "自動",
    "regionMode.manual": "ボタンで",
    "region.country": "ストア国（cc）",
    "region.countryDesc": "ゲスト取得用の任意2文字の国コード。空欄で自分の国を使います。",
    "region.searchTitle": "検索",
    "region.searchDesc": "ストアの検索ボックスをSteam Plus検索に置き換えます。評価と価格付きのゲスト結果。",
    "region.searchEnabled": "地域検索を有効化",
    "region.searchEnabledDesc": "ネイティブ検索を隠してこちらを表示します。無効のままではSteam検索は変更されません。",
    "region.searchRows": "結果の行数",
    "region.searchRowsDesc": "オーバーレイ検索ごとに表示するゲーム数。",
    "region.searchNote": "このタブのストア国とプロキシゲートウェイを使用します。国が空の場合、ゲスト結果は自分の結果と同じになり、追加の行は表示されません。",
    "region.searchOpen": "地域検索を開く",
    "region.searchHotkey": "ヒント：ストア内のどこでも / を押すと検索が開きます。",
    "region.proxy": "プロキシゲートウェイ",
    "region.proxyDesc": "IPベースの制限用：制限のない地域のHTTPゲートウェイ経由で匿名取得します。",
    "region.proxyEnabled": "プロキシゲートウェイを使う",
    "region.proxyMode": "ゲートウェイモード",
    "region.proxyModeDesc": "ストアURLをhost:portに付加する方法。",
    "regionProxyMode.gateway": "host:port/https://…",
    "regionProxyMode.path": "host:port/store.steampowered.com/…",
    "regionProxyMode.query": "host:port/?url=…",
    "region.proxyHost": "ホスト",
    "region.proxyPort": "ポート",
    "region.proxyUser": "ユーザー名",
    "region.proxyPass": "パスワード",
    "region.bannerBadge": "地域ブロック中",
    "region.bannerTitle": "このページはお住まいの地域では利用できません",
    "region.bannerBody": "匿名ゲスト取得で表示しています（アカウントCookieなし）",
    "region.bannerViaProxy": "プロキシ経由",
    "region.reload": "再読み込み",
    "region.retry": "再試行",
    "region.offer": "このページはお住まいの地域でブロックされています。アカウントCookieなしで読み込みますか？",
    "region.offerButton": "ストアページを表示",
    "region.loading": "アカウントCookieなしで読み込み中…",
    "region.errorBlocked": "IP/地域でまだブロックされています。設定でプロキシゲートウェイを制限のない地域に向けてください。",
    "region.errorBlockedProxy": "まだブロックされています。プロキシIPも制限地域の可能性があります — 別の出口を試してください。",
    "region.errorAgeGate": "年齢確認が表示されました。再試行を押してください — 年齢Cookieは自動送信されます。",
    "region.errorFailed": "読み込みに失敗: {error}",
    "search.guestTitle": "他のリージョンで見つかりました ({country})",
    "search.guestHint": "お住まいの地域の検索にありません — ゲスト取得で開きます。",
    "search.title": "全リージョンを検索",
    "search.placeholder": "あらゆる地域のゲームを検索…",
    "search.loading": "検索中…",
    "search.empty": "ゲームが見つかりません。",
    "search.free": "無料",
    "search.advanced": "詳細検索",
    "cache.usage": "ストレージ使用量",
    "cache.contents": "保存済みの翻訳",
    "cache.clear": "キャッシュを消去",
    "cache.cleared": "キャッシュを消去しました（{count}）",
    "cache.empty": "キャッシュは空です",
    "cache.clearHint": "このブラウザプロファイルに保存されたすべての翻訳を削除します。",
    "cache.listEmpty": "保存済みの翻訳はまだありません——何か翻訳するとここに表示されます。",
    "cache.listMore": "…ほか {count} 件",
    "cache.removeEntry": "この項目を削除",
    "cache.entries": "{count} 件",
    "cache.used": "{used}（{count} 件）",
    "cache.free": "空き",
    "cache.pct": "{pct}% 使用中",
    "about.blurb": "Steam ストアやコミュニティページを改善します：キャッシュ付きコンテンツ翻訳など、今後さらに拡充予定。",
    "about.repo": "GitHub",
    "about.repoHint": "ソースコード、更新情報、不具合報告",
    "backup.export": "エクスポート",
    "backup.exportDesc": "現在の設定をすべてJSONファイルに保存、またはクリップボードにコピー。",
    "backup.download": "ファイルをダウンロード",
    "backup.copy": "クリップボードにコピー",
    "backup.copied": "設定をクリップボードにコピーしました。",
    "backup.copyFailed": "クリップボードにアクセスできませんでした。",
    "backup.import": "インポート",
    "backup.importDesc": "エクスポート済みファイルから設定を読み込み。現在の設定は上書きされます。",
    "backup.chooseFile": "ファイルを選択…",
    "backup.importConfirmTitle": "設定をインポートしますか？",
    "backup.importConfirm": "現在の設定はすべてファイルの値で上書きされます。",
    "backup.importDone": "設定をインポートしました。",
    "backup.importInvalid": "設定ファイルではありません：何も変更されませんでした。",
    "toast.saved": "設定を保存しました",
    "toast.rateLimited": "翻訳が制限されています",
    "toast.rateLimitedDesc": "Google がリクエストを制限中です。ブロックは自動で再試行します。後で「再試行」も可能です。",
    "toast.translateFailed": "翻訳に失敗しました",
    "toast.translateFailedDesc": "問題が発生しました。ブロックの「再試行」を押してください。",
    "toast.unknownProvider": "不明な翻訳プロバイダー",
    "toast.unknownProviderDesc": "設定でプロバイダーを確認し、再度保存してください。",
    "toast.cacheCleared": "翻訳先言語を変更したため、翻訳キャッシュを消去しました。",
    "translate.button": "翻訳",
    "translate.original": "原文",
    "translate.loading": "翻訳中…",
    "translate.loadingShort": "翻訳中",
    "translate.error": "翻訳エラー",
    "translate.retry": "再試行",
    "viewer.title": "画像ビューアー",
    "viewer.close": "閉じる",
    "viewer.prev": "前の画像",
    "viewer.next": "次の画像",
    "viewer.zoomIn": "拡大",
    "viewer.zoomOut": "縮小",
    "viewer.reset": "ズームと回転をリセット",
    "viewer.rotate": "回転",
    "viewer.counter": "{current} / {total}",
    "viewer.failed": "画像を読み込めませんでした",
    "viewer.open": "画像を開く",
    "viewer.thumbs": "画像",
    "viewer.hint": "ホイールまたは +/− でズーム · ドラッグで移動 · ← → で切り替え · Esc で閉じる",
    "queue.addToWishlist": "ウィッシュリストに追加",
    "queue.onWishlist": "ウィッシュリスト登録済み",
    "queue.addedNotice": "アイテムをウィッシュリストに追加しました！",
    "queue.oops": "申し訳ありません！",
    "queue.follow": "フォロー",
    "queue.following": "フォロー中",
    "queue.ignore": "無視",
    "queue.ignored": "無視中",
    "queue.viewQueue": "キューを見る",
    "queue.manageWishlist": "ウィッシュリストを管理",
    "queue.removeWishlist": "ウィッシュリストから削除",
    "queue.ignoreDefault": "これを無視（デフォルト）",
    "queue.ignoreDefaultSub": "ストアで非表示にし、通知を無視して、他のおすすめ生成に使用しません。",
    "queue.playedElsewhere": "他のプラットフォームでプレイ済み",
    "queue.playedElsewhereSub": "ストアで非表示にします。おすすめ生成に使用できます。",
    "queue.actionFailed": "変更を保存できませんでした",
    "queue.actionFailedDesc": "変更の保存中に問題が発生しました。後でもう一度お試しください。"
  };
  const ko = {
    "menu.settings": "설정 Steam Plus",
    "tab.general": "일반",
    "tab.appearance": "모양",
    "tab.translation": "번역",
    "tab.gamepage": "게임 페이지",
    "tab.prices": "가격",
    "tab.cache": "캐시",
    "tab.about": "스크립트 정보",
    "tab.backup": "백업",
    "tab.general.desc": "인터페이스 언어와 알림.",
    "tab.appearance.desc": "테마, 강조 색상, 글꼴, 효과 및 야간 모드.",
    "tab.translation.desc": "설명, 평가, 댓글, 뉴스를 번역합니다.",
    "tab.gamepage.desc": "게임 페이지에서 불필요한 블록을 숨깁니다.",
    "tab.prices.desc": "지역별 가격을 비교하고 통화를 환산합니다.",
    "tab.links": "외부 링크",
    "tab.links.desc": "다른 상점과 데이터베이스로 바로 이동.",
    "tab.dlc": "추가 콘텐츠",
    "tab.dlc.desc": "가격과 보유 여부가 표시된 DLC 목록.",
    "tab.region": "지역",
    "tab.region.desc": "내 지역에서 차단된 상점 페이지를 불러옵니다.",
    "tab.cache.desc": "저장된 번역과 저장 공간 사용량.",
    "tab.about.desc": "버전, 작성자, 소스 코드.",
    "tab.backup.desc": "설정을 파일로 내보내고 가져오기.",
    "panel.search": "설정 검색",
    "panel.searchPlaceholder": "설정 검색",
    "panel.searchEmpty": "설정을 찾을 수 없습니다",
    "panel.searchEmptyHint": "더 짧은 단어나 다른 페이지 이름을 입력해 보세요.",
    "panel.searchClear": "검색 지우기",
    "panel.searchResults": "검색 결과",
    "panel.livePreview": "실시간 미리보기",
    "panel.appliesOnSave": "저장 시 적용",
    "panel.unsavedChanges": "저장되지 않은 변경 사항 {count}개",
    "panel.noChanges": "모든 변경 사항 저장됨",
    "panel.previewTitle": "미리보기",
    "panel.previewHint": "설정 위에 마우스를 올리면 페이지에서 해당 부분이 강조됩니다.",
    "panel.previewCollapse": "미리보기 접기",
    "panel.previewExpand": "미리보기 펼치기",
    "panel.resize": "설정 패널 크기 조정",
    "panel.groupSettings": "설정",
    "panel.groupSystem": "시스템",
    "panel.onSaveNetwork": "이 변경은 새 데이터를 가져오므로 저장 후에 적용됩니다.",
    "panel.onSaveReload": "이 변경은 페이지를 새로고침할 수 있으므로 저장 후에 적용됩니다.",
    "common.on": "켜짐",
    "common.off": "꺼짐",
    "common.auto": "자동",
    "common.close": "닫기",
    "common.cancel": "취소",
    "common.save": "저장",
    "common.reset": "기본값으로 초기화",
    "common.saved": "저장됨",
    "common.settings": "설정",
    "general.language": "인터페이스 언어",
    "general.languageDesc": "Steam Plus 설정 패널의 언어입니다.",
    "general.saveHint": "변경 사항은 페이지에 즉시 미리보기되며, 저장하면 유지됩니다.",
    "reset.confirm": "모든 설정을 기본값으로 되돌릴까요?",
    "general.toasts": "알림",
    "toasts.enabled": "팝업 알림",
    "toasts.enabledDesc": "설정 및 번역의 성공/오류 팝업을 표시합니다.",
    "toasts.position": "화면 위치",
    "toasts.duration": "자동 숨김 (초)",
    "toasts.durationDesc": "0 = 직접 닫을 때까지 유지.",
    "toastPos.bottom-right": "오른쪽 아래",
    "toastPos.bottom-left": "왼쪽 아래",
    "toastPos.top-right": "오른쪽 위",
    "toastPos.top-left": "왼쪽 위",
    "appearance.themeSection": "테마",
    "appearance.themeSectionDesc": "Steam Plus 인터페이스의 색상 방식.",
    "appearance.enabled": "모양 사용",
    "appearance.enabledDesc": "아래 모든 모양 옵션의 마스터 스위치.",
    "appearance.theme": "인터페이스 테마",
    "appearance.themeDesc": "자동은 페이지를 따릅니다. 어둡게 또는 밝게는 Steam Plus UI를 고정합니다.",
    "appearance.theme.auto": "자동",
    "appearance.theme.dark": "어둡게",
    "appearance.theme.light": "밝게",
    "appearance.siteSkin": "Steam 다시 칠하기",
    "appearance.siteSkinDesc": "이 팔레트로 Steam 자체 인터페이스를 다시 칠합니다. 색상만 변경되며 레이아웃, 이미지, 프로필 배경은 그대로입니다.",
    "appearance.colorsSection": "색상",
    "appearance.colorsSectionDesc": "모든 주입 블록의 강조 색상과 표면 색상.",
    "appearance.accent": "강조 색상",
    "appearance.accentDesc": "버튼, 포커스 링, 활성 행, 하이라이트를 제어합니다.",
    "appearance.preset.steam": "Steam 파랑",
    "appearance.preset.green": "초록",
    "appearance.preset.teal": "청록",
    "appearance.preset.orange": "주황",
    "appearance.preset.red": "빨강",
    "appearance.preset.pink": "분홍",
    "appearance.preset.violet": "보라",
    "appearance.preset.slate": "슬레이트",
    "appearance.preset.sand": "모래",
    "appearance.background": "배경",
    "appearance.backgroundDesc": "테마 표면을 유지하거나 강조 색상으로 물들이거나 캔버스 색상을 선택합니다.",
    "appearance.background.theme": "테마",
    "appearance.background.tint": "강조 색조",
    "appearance.background.custom": "사용자 지정 색상",
    "appearance.backgroundCustom": "캔버스 색상",
    "appearance.backgroundCustomDesc": "표면, 텍스트, 컨트롤이 이 색상에서 파생됩니다.",
    "appearance.typographySection": "타이포그래피",
    "appearance.typographySectionDesc": "Steam Plus가 사용하는 글꼴이며 원하면 Steam에도 적용합니다.",
    "appearance.font": "글꼴",
    "appearance.fontDesc": "글꼴은 다운로드되지 않습니다.",
    "appearance.font.default": "Motiva Sans",
    "appearance.font.system": "시스템",
    "appearance.font.serif": "세리프",
    "appearance.font.mono": "고정폭",
    "appearance.font.custom": "사용자 지정",
    "appearance.fontCustom": "글꼴 패밀리",
    "appearance.fontCustomDesc": `CSS font-family 목록, 예: "'Noto Sans', Arial, sans-serif".`,
    "appearance.siteFont": "Steam에도 사용",
    "appearance.siteFontDesc": "선택한 글꼴을 Steam 텍스트에 적용합니다. 코드 및 아이콘 글꼴은 제외됩니다.",
    "appearance.effectsSection": "효과",
    "appearance.effectsSectionDesc": "표면 및 모션 설정.",
    "appearance.glass": "유리 표면",
    "appearance.glassDesc": "패널, 알림, 대화상자, 검색 뒤를 반투명 표면으로 흐리게 합니다.",
    "appearance.reduceMotion": "모션 줄이기",
    "appearance.reduceMotionDesc": "Steam Plus 애니메이션과 부드러운 스크롤을 제거합니다.",
    "appearance.nightSection": "야간",
    "appearance.nightSectionDesc": "DOM을 변경하지 않고 페이지를 어둡게 하고 색을 따뜻하게 합니다.",
    "appearance.dim": "어둡게",
    "appearance.dimDesc": "전체 페이지를 어둡게 합니다. 0은 끔.",
    "appearance.blueLight": "블루라이트 필터",
    "appearance.blueLightDesc": "전체 페이지에 따뜻한 색조를 더합니다. 0은 끔.",
    "appearance.nightSchedule": "시점",
    "appearance.nightScheduleDesc": "항상, 페이지만 어두울 때, 또는 두 시간 사이.",
    "appearance.nightSchedule.off": "항상",
    "appearance.nightSchedule.system": "페이지가 어두울 때",
    "appearance.nightSchedule.fixed": "일정에 따라",
    "appearance.nightFrom": "시작",
    "appearance.nightFromDesc": "야간 시간대의 시작.",
    "appearance.nightTo": "종료",
    "appearance.nightToDesc": "야간 시간대의 끝. 자정을 넘을 수 있습니다.",
    "appearance.nightWindowHint": "시간대는 자정을 넘을 수 있으며 종료 시간은 포함되지 않습니다.",
    "appearance.demoStore": "상점",
    "appearance.demoPurchase": "게임 구매",
    "appearance.demoButton": "장바구니에 추가",
    "appearance.demoReview": "추천",
    "appearance.demoOff": "모양이 꺼져 있습니다",
    "appearance.demoNight": "야간",
    "translation.title": "번역",
    "translation.behavior": "동작",
    "translation.desc": "Steam 콘텐츠 번역: 설명, 리뷰, 댓글, 뉴스.",
    "translation.enabled": "번역 사용",
    "translation.enabledDesc": "번역 기능의 전체 스위치입니다.",
    "translation.provider": "번역 공급자",
    "translation.providerDesc": "텍스트 번역에 사용할 서비스입니다.",
    "provider.google-free": "Google (무료)",
    "translation.trigger": "번역 모드",
    "translation.triggerDesc": "콘텐츠가 나타날 때 자동으로 번역하거나 버튼으로 번역합니다.",
    "trigger.auto": "자동",
    "trigger.manual": "버튼으로",
    "translation.display": "번역 표시 방식",
    "translation.displayDesc": "원본 텍스트를 대체하거나 아래에 번역을 표시합니다.",
    "display.below": "원본 아래에 표시",
    "display.replace": "텍스트 대체",
    "translation.targetLanguage": "번역 언어",
    "translation.targetLanguageDesc": "콘텐츠를 어떤 언어로 번역할지 지정합니다.",
    "targetLanguage.auto": "Steam / 브라우저와 동일",
    "translation.showCached": "저장된 번역 즉시 표시",
    "translation.showCachedDesc": "번역이 캐시에 있으면 버튼을 누르지 않아도 바로 표시됩니다.",
    "translation.scopes": "번역 대상",
    "translation.scopesDesc": "번역할 콘텐츠 유형을 선택하세요.",
    "scope.gameDescription": "게임 설명",
    "scope.gameReviews": "게임 리뷰",
    "scope.profileComments": "프로필 댓글",
    "scope.gameNews": "뉴스 및 이벤트",
    "scope.newsArticle": "뉴스 기사 페이지",
    "scope.guides": "가이드",
    "gamepage.title": "게임 페이지",
    "gamepage.desc": "Steam 게임 페이지를 정리하세요: 읽지 않는 블록을 숨기세요.",
    "gamepage.enabled": "게임 페이지 블록 숨기기",
    "gamepage.enabledDesc": "게임 페이지에서 블록을 숨기는 마스터 스위치.",
    "gamepage.spotlightRevealed": "임시로 표시됨",
    "gamepage.blocks": "숨긴 블록",
    "gamepage.blocksDesc": "게임 페이지(상점 앱 페이지)에서 숨길 블록을 선택하세요.",
    "block.media": "스크린샷 & 트레일러",
    "block.purchase": "구매 옵션 & 번들",
    "block.description": "이 게임에 대해",
    "block.dlc": "이 게임의 콘텐츠(DLC)",
    "block.sysreq": "시스템 요구 사항",
    "block.reviews": "사용자 리뷰",
    "block.curators": "큐레이터 평가",
    "block.events": "이벤트 & 공지",
    "block.details": "세부 정보 & 사이드바",
    "block.recommendations": "프랜차이즈 & 추천",
    "block.sale": "세일 이벤트 배너",
    "block.edition": "에디션 & 번들 구성",
    "block.earlyaccess": "앞서 해보기 안내",
    "gamepage.earlyAccess": "앞서 해보기 블록",
    "gamepage.earlyAccessDesc": "전체 Q&A 표시, 슬림 헤더만 유지, 또는 블록 전체 숨기기.",
    "earlyAccess.full": "전체",
    "earlyAccess.compact": "간략히",
    "earlyAccess.hidden": "숨김",
    "prices.title": "지역별 가격",
    "prices.desc": "게임 페이지에서 Steam 지역별 게임 가격을 비교하세요.",
    "prices.enabled": "지역별 가격 사용",
    "prices.enabledDesc": "가격 비교 블록의 마스터 스위치.",
    "prices.autoLoad": "가격 자동 불러오기",
    "prices.autoLoadDesc": "끄면 각 게임 페이지에 불러오기 버튼이 표시됩니다.",
    "prices.position": "블록 위치",
    "prices.positionDesc": "게임 페이지에서 비교 블록이 표시될 위치.",
    "pricesPos.purchase": "구매 옵션 위",
    "pricesPos.sidebar": "사이드바",
    "pricesPos.description": "설명 아래",
    "prices.sort": "행 순서",
    "prices.sortDesc": "가격순은 근사 환율을 사용합니다.",
    "pricesSort.custom": "목록 순서대로",
    "pricesSort.priceAsc": "낮은 가격부터",
    "pricesSort.discountDesc": "높은 할인부터",
    "prices.conversion": "통화 변환",
    "prices.conversionDesc": "실시간 환율로 모든 가격을 하나의 통화로 변환합니다.",
    "prices.convertTo": "표시 통화",
    "prices.convertToDesc": "자동은 보고 있는 상점의 통화를 사용합니다.",
    "convertTo.auto": "자동(내 상점 통화)",
    "convertTo.off": "끔(변환 안 함)",
    "prices.showConverted": "변환 가격 표시",
    "prices.fxCache": "환율 캐시 유지 기간",
    "prices.fxCacheDesc": "환율을 새로 요청하기 전까지 재사용하는 기간.",
    "fxTtl.1h": "1시간",
    "fxTtl.6h": "6시간",
    "fxTtl.24h": "24시간",
    "fxTtl.7d": "7일",
    "prices.fxCached": "캐시된 환율: {provider}, {date}",
    "prices.fxCacheEmpty": "캐시된 환율이 없습니다 — 게임 페이지를 한 번 여세요.",
    "prices.fxClear": "환율 캐시 지우기",
    "prices.regions": "비교 지역",
    "prices.regionsDesc": "가격을 불러올 상점 지역(최대 24개).",
    "prices.display": "표시",
    "prices.showOriginal": "원래 가격",
    "prices.showDiscount": "할인 배지",
    "prices.showSavings": "내 가격 대비 절약",
    "prices.highlightCheapest": "최저가 강조",
    "prices.showHomeRow": "내 가격 행",
    "prices.collapsed": "기본적으로 접기",
    "prices.collapsedDesc": "비교 블록을 접힌 상태로 시작해 공간을 절약하세요. 헤더 버튼으로 펼칠 수 있습니다.",
    "prices.colRegion": "지역",
    "prices.colPrice": "가격",
    "prices.colDiscount": "할인",
    "prices.colSavings": "절약",
    "prices.yours": "내 가격",
    "prices.cheapest": "최저",
    "prices.load": "가격 불러오기",
    "prices.loading": "가격 불러오는 중…",
    "prices.retry": "다시 시도",
    "prices.failed": "가격을 불러오지 못했습니다",
    "prices.noRegions": "설정에서 지역을 하나 이상 선택하세요",
    "prices.updated": "{time} 업데이트",
    "prices.refresh": "가격 새로고침",
    "prices.collapse": "블록 접기",
    "prices.expand": "블록 펼치기",
    "prices.fxHint": "환율: {provider} ({date}).",
    "links.title": "외부 링크",
    "links.desc": "게임 페이지에서 다른 상점과 데이터베이스로 바로 이동합니다.",
    "links.enabled": "외부 링크 사용",
    "links.enabledDesc": "외부 링크 블록의 마스터 스위치.",
    "links.position": "블록 위치",
    "links.positionDesc": "게임 페이지에서 링크 블록이 표시될 위치.",
    "links.newTab": "새 탭에서 열기",
    "links.newTabDesc": "외부 링크를 새 탭에서 엽니다.",
    "links.list": "링크",
    "links.listDesc": "게임 페이지에 표시되는 링크. 해석할 수 없는 템플릿은 건너뜁니다.",
    "links.templateHelp": "URL 템플릿: 게임 이름은 {name}, Steam id는 {appid}. 예: https://store.epicgames.com/en-US/browse?q={name} 또는 https://steamdb.info/app/{appid}/",
    "links.name": "이름",
    "links.namePlaceholder": "GOG",
    "links.url": "링크 주소",
    "links.urlPlaceholder": "https://www.gog.com/games?query={name}",
    "links.icon": "아이콘 주소(선택)",
    "links.iconPlaceholder": "https://www.gog.com/favicon.ico",
    "links.add": "링크 추가",
    "links.remove": "이 링크 삭제",
    "links.moveUp": "위로 이동",
    "links.moveDown": "아래로 이동",
    "links.empty": "링크가 없습니다 — 아래에서 추가하세요.",
    "links.restore": "기본값으로 복원",
    "links.preview": "미리 보기",
    "links.open": "열기",
    "dlc.title": "추가 콘텐츠",
    "dlc.desc": "게임의 모든 추가 콘텐츠를 가격과 보유 여부와 함께 표시합니다.",
    "dlc.enabled": "추가 콘텐츠 사용",
    "dlc.enabledDesc": "추가 콘텐츠 블록의 마스터 스위치.",
    "dlc.position": "블록 위치",
    "dlc.positionDesc": "게임 페이지에서 추가 콘텐츠 목록이 표시될 위치.",
    "dlcPos.purchase": "구매 옵션 위",
    "dlcPos.sidebar": "사이드바",
    "dlcPos.description": "설명 아래",
    "dlc.sort": "행 순서",
    "dlc.sortDesc": "“보유하지 않음 우선”은 보유하지 않은 추가 콘텐츠를 맨 위에 표시합니다.",
    "dlcSort.missing": "보유하지 않음 우선",
    "dlcSort.store": "Steam 순서",
    "dlc.display": "표시",
    "dlc.collapsed": "기본적으로 접기",
    "dlc.collapsedDesc": "공간을 절약하기 위해 추가 콘텐츠 목록을 기본적으로 접습니다. 헤더 버튼으로 펼칠 수 있습니다.",
    "dlc.showSummary": "보유 개수",
    "dlc.showOwned": "보유한 추가 콘텐츠 표시",
    "dlc.showPrices": "가격 표시",
    "dlc.showThumbnails": "추가 콘텐츠 이미지",
    "dlc.showReleaseDate": "출시일",
    "dlc.viewerSection": "이미지 뷰어",
    "dlc.viewer": "클릭하여 확대",
    "dlc.viewerDesc": "추가 콘텐츠 이미지를 클릭하면 내장 뷰어가 열립니다: 화면에 맞춤, 휠 또는 +/−로 확대/축소, 드래그하여 이동, 회전, ← →로 모든 추가 콘텐츠 탐색, Esc로 닫기.",
    "dlc.viewerThumbnails": "썸네일 스트립",
    "dlc.viewerLoop": "순환",
    "dlc.cache": "추가 콘텐츠 캐시",
    "dlc.cacheDesc": "추가 콘텐츠 정보(이름, 가격, 이미지, 출시일)는 하루, 보유 여부는 30분 동안 캐시됩니다.",
    "dlc.clearCache": "추가 콘텐츠 캐시 지우기",
    "dlc.cacheCleared": "추가 콘텐츠 캐시를 지웠습니다.",
    "dlc.owned": "보유",
    "dlc.free": "무료",
    "dlc.soon": "출시 예정",
    "dlc.released": "출시됨",
    "dlc.summary": "전체 {total}개 중 {owned}개 보유",
    "dlc.loading": "추가 콘텐츠 불러오는 중…",
    "dlc.loadingProgress": "추가 콘텐츠 불러오는 중 {done}/{total}…",
    "dlc.failed": "추가 콘텐츠 목록을 불러오지 못했습니다",
    "dlc.retry": "다시 시도",
    "dlc.refresh": "추가 콘텐츠 새로고침",
    "dlc.collapse": "블록 접기",
    "dlc.expand": "블록 펼치기",
    "dlc.updated": "{time} 업데이트",
    "dlc.empty": "추가 콘텐츠 없음",
    "dlc.allOwned": "모든 추가 콘텐츠를 보유하고 있습니다",
    "dlc.loginHint": "Steam에 로그인하여 어떤 추가 콘텐츠를 보유했는지 확인하세요.",
    "dlc.truncated": "처음 {count}개 추가 콘텐츠 표시",
    "region.title": "지역 차단 우회",
    "region.desc": "“해당 지역에서 이용할 수 없음” 페이지를 익명 게스트 요청(계정 쿠키 없음)으로 다시 불러옵니다.",
    "region.enabled": "지역 차단 우회 사용",
    "region.enabledDesc": "차단된 상점 페이지를 다시 불러오는 마스터 스위치.",
    "region.showBanner": "알림 배너 표시",
    "region.showBannerDesc": "익명 게스트 요청으로 불러왔음을 표시합니다. 기본적으로 숨겨져 있으며 다음 새로고침부터 적용됩니다.",
    "region.mode": "차단된 페이지에서",
    "region.modeDesc": "자동은 오류 페이지를 즉시 교체하고, 수동은 먼저 버튼을 보여줍니다.",
    "regionMode.auto": "자동",
    "regionMode.manual": "버튼으로",
    "region.country": "상점 국가 (cc)",
    "region.countryDesc": "게스트 요청용 두 글자 국가 코드(선택). 비우면 내 국가를 사용합니다.",
    "region.searchTitle": "검색",
    "region.searchDesc": "상점 검색창을 Steam Plus 검색으로 교체합니다. 평가와 가격이 포함된 게스트 결과.",
    "region.searchEnabled": "지역 검색 사용",
    "region.searchEnabledDesc": "네이티브 검색을 숨기고 이 검색을 표시합니다. 끄면 Steam 검색이 그대로 유지됩니다.",
    "region.searchRows": "결과 행 수",
    "region.searchRowsDesc": "오버레이 검색마다 표시할 게임 수.",
    "region.searchNote": "이 탭의 상점 국가와 프록시 게이트웨이를 사용합니다. 국가가 비어 있으면 게스트 결과가 내 결과와 같아 추가 행이 나타나지 않습니다.",
    "region.searchOpen": "지역 검색 열기",
    "region.searchHotkey": "팁: 상점 어디에서나 /를 누르면 검색이 열립니다.",
    "region.proxy": "프록시 게이트웨이",
    "region.proxyDesc": "IP 기반 차단용: 제한 없는 지역의 HTTP 게이트웨이를 경유해 익명으로 요청합니다.",
    "region.proxyEnabled": "프록시 게이트웨이 사용",
    "region.proxyMode": "게이트웨이 모드",
    "region.proxyModeDesc": "상점 URL을 host:port에 덧붙이는 방식.",
    "regionProxyMode.gateway": "host:port/https://…",
    "regionProxyMode.path": "host:port/store.steampowered.com/…",
    "regionProxyMode.query": "host:port/?url=…",
    "region.proxyHost": "호스트",
    "region.proxyPort": "포트",
    "region.proxyUser": "사용자 이름",
    "region.proxyPass": "비밀번호",
    "region.bannerBadge": "지역 차단됨",
    "region.bannerTitle": "이 페이지는 해당 지역에서 이용할 수 없습니다",
    "region.bannerBody": "익명 게스트 요청으로 표시 중 (계정 쿠키 없음)",
    "region.bannerViaProxy": "프록시 경유",
    "region.reload": "새로고침",
    "region.retry": "다시 시도",
    "region.offer": "이 페이지는 해당 지역에서 차단되었습니다. 계정 쿠키 없이 불러올까요?",
    "region.offerButton": "상점 페이지 표시",
    "region.loading": "계정 쿠키 없이 불러오는 중…",
    "region.errorBlocked": "IP/지역에 의해 계속 차단됩니다. 설정에서 제한 없는 지역으로 프록시 게이트웨이를 지정하세요.",
    "region.errorBlockedProxy": "계속 차단됩니다. 프록시 IP도 제한 지역일 수 있습니다 — 다른 출구를 시도하세요.",
    "region.errorAgeGate": "연령 확인이 표시되었습니다. 다시 시도를 누르세요 — 연령 쿠키는 자동으로 전송됩니다.",
    "region.errorFailed": "불러오기 실패: {error}",
    "search.guestTitle": "다른 지역에서 찾음 ({country})",
    "search.guestHint": "내 지역 검색에 없음 — 게스트 가져오기로 열립니다.",
    "search.title": "모든 지역 검색",
    "search.placeholder": "모든 지역에서 게임 검색…",
    "search.loading": "검색 중…",
    "search.empty": "게임을 찾을 수 없습니다.",
    "search.free": "무료",
    "search.advanced": "고급 검색",
    "cache.usage": "저장 공간 사용량",
    "cache.contents": "저장된 번역",
    "cache.clear": "캐시 지우기",
    "cache.cleared": "캐시를 지웠습니다({count})",
    "cache.empty": "캐시가 비어 있습니다",
    "cache.clearHint": "이 브라우저 프로필에 저장된 모든 번역을 삭제합니다.",
    "cache.listEmpty": "저장된 번역이 아직 없습니다 — 콘텐츠를 번역하면 여기에 표시됩니다.",
    "cache.listMore": "…외 {count}개",
    "cache.removeEntry": "이 항목 삭제",
    "cache.entries": "{count}개 항목",
    "cache.used": "{used} · {count}개 항목",
    "cache.free": "여유",
    "cache.pct": "{pct}% 사용 중",
    "about.blurb": "Steam 상점 및 커뮤니티 페이지를 개선합니다: 캐시를 갖춘 콘텐츠 번역 등 আরও 많은 기능을 준비 중입니다.",
    "about.repo": "GitHub",
    "about.repoHint": "소스 코드, 업데이트 및 문제 보고",
    "backup.export": "내보내기",
    "backup.exportDesc": "현재 모든 설정을 JSON 파일로 저장하거나 클립보드에 복사.",
    "backup.download": "파일 다운로드",
    "backup.copy": "클립보드에 복사",
    "backup.copied": "설정이 클립보드에 복사되었습니다.",
    "backup.copyFailed": "클립보드에 접근할 수 없습니다.",
    "backup.import": "가져오기",
    "backup.importDesc": "내보낸 파일에서 설정을 불러옵니다. 현재 설정은 덮어씁니다.",
    "backup.chooseFile": "파일 선택…",
    "backup.importConfirmTitle": "설정을 가져오겠습니까?",
    "backup.importConfirm": "현재 모든 설정이 파일의 값으로 덮어씁니다.",
    "backup.importDone": "설정을 가져왔습니다.",
    "backup.importInvalid": "설정 파일이 아닙니다. 변경된 내용이 없습니다.",
    "toast.saved": "설정이 저장되었습니다",
    "toast.rateLimited": "번역이 제한됨",
    "toast.rateLimitedDesc": "Google에서 요청을 제한하고 있습니다. 자동으로 다시 시도되며, 나중에 다시 시도를 눌러도 됩니다.",
    "toast.translateFailed": "번역 실패",
    "toast.translateFailedDesc": "문제가 발생했습니다. 블록에서 다시 시도를 눌러주세요.",
    "toast.unknownProvider": "알 수 없는 번역 제공자",
    "toast.unknownProviderDesc": "설정에서 제공자를 확인하고 다시 저장하세요.",
    "toast.cacheCleared": "번역 언어가 변경되어 번역 캐시를 지웠습니다.",
    "translate.button": "번역",
    "translate.original": "원본",
    "translate.loading": "번역 중…",
    "translate.loadingShort": "번역 중",
    "translate.error": "번역 오류",
    "translate.retry": "다시 시도",
    "viewer.title": "이미지 뷰어",
    "viewer.close": "닫기",
    "viewer.prev": "이전 이미지",
    "viewer.next": "다음 이미지",
    "viewer.zoomIn": "확대",
    "viewer.zoomOut": "축소",
    "viewer.reset": "확대/회전 초기화",
    "viewer.rotate": "회전",
    "viewer.counter": "{current} / {total}",
    "viewer.failed": "이미지를 불러올 수 없습니다",
    "viewer.open": "이미지 열기",
    "viewer.thumbs": "이미지",
    "viewer.hint": "휠 또는 +/−로 확대/축소 · 드래그하여 이동 · ← →로 탐색 · Esc로 닫기",
    "queue.addToWishlist": "찜 목록에 추가",
    "queue.onWishlist": "찜 목록에 있음",
    "queue.addedNotice": "아이템이 찜 목록에 추가되었습니다!",
    "queue.oops": "앗, 죄송합니다!",
    "queue.follow": "팔로우",
    "queue.following": "팔로우 중",
    "queue.ignore": "무시",
    "queue.ignored": "무시 중",
    "queue.viewQueue": "대기열 보기",
    "queue.manageWishlist": "찜 목록 관리",
    "queue.removeWishlist": "찜 목록에서 제거",
    "queue.ignoreDefault": "이 항목 무시(기본값)",
    "queue.ignoreDefaultSub": "스토어에서 숨기고, 알림을 무시하며, 다른 추천 생성에 사용하지 않습니다.",
    "queue.playedElsewhere": "다른 플랫폼에서 플레이함",
    "queue.playedElsewhereSub": "스토어에서 숨깁니다. 추천 생성에 사용할 수 있습니다.",
    "queue.actionFailed": "변경 사항을 저장할 수 없습니다",
    "queue.actionFailedDesc": "변경 사항을 저장하는 중 문제가 발생했습니다. 나중에 다시 시도해 주세요."
  };
  const pl = {
    "menu.settings": "Ustawienia Steam Plus",
    "tab.general": "Ogólne",
    "tab.appearance": "Wygląd",
    "tab.translation": "Tłumaczenie",
    "tab.gamepage": "Strona gry",
    "tab.prices": "Ceny",
    "tab.cache": "Pamięć podręczna",
    "tab.about": "O skrypcie",
    "tab.backup": "Kopia zapasowa",
    "tab.general.desc": "Język interfejsu i powiadomienia.",
    "tab.appearance.desc": "Motyw, akcent, czcionka, efekty i tryb nocny.",
    "tab.translation.desc": "Tłumaczy opisy, recenzje, komentarze i wiadomości.",
    "tab.gamepage.desc": "Ukrywa niepotrzebne bloki na stronach gier.",
    "tab.prices.desc": "Porównuje ceny regionalne i przelicza waluty.",
    "tab.links": "Linki zewnętrzne",
    "tab.links.desc": "Szybkie linki do innych sklepów i baz danych.",
    "tab.dlc": "Dodatki",
    "tab.dlc.desc": "Lista DLC z cenami i informacją o posiadaniu.",
    "tab.region": "Region",
    "tab.region.desc": "Wczytuje strony sklepu zablokowane w twoim regionie.",
    "tab.cache.desc": "Zapisane tłumaczenia i wykorzystanie pamięci.",
    "tab.about.desc": "Wersja, autor i kod źródłowy.",
    "tab.backup.desc": "Eksportuj ustawienia do pliku i importuj je z powrotem.",
    "panel.search": "Szukaj ustawień",
    "panel.searchPlaceholder": "Szukaj ustawień",
    "panel.searchEmpty": "Nie znaleziono ustawień",
    "panel.searchEmptyHint": "Spróbuj krótszego słowa lub nazwy innej strony.",
    "panel.searchClear": "Wyczyść wyszukiwanie",
    "panel.searchResults": "Wyniki wyszukiwania",
    "panel.livePreview": "Podgląd na żywo",
    "panel.appliesOnSave": "Stosowane po zapisaniu",
    "panel.unsavedChanges": "{count} niezapisanych zmian",
    "panel.noChanges": "Wszystkie zmiany zapisane",
    "panel.previewTitle": "Podgląd",
    "panel.previewHint": "Najedź na ustawienie, aby podświetlić odpowiednią część strony.",
    "panel.previewCollapse": "Zwiń podgląd",
    "panel.previewExpand": "Rozwiń podgląd",
    "panel.resize": "Zmień rozmiar panelu ustawień",
    "panel.groupSettings": "Ustawienia",
    "panel.groupSystem": "System",
    "panel.onSaveNetwork": "Ta zmiana pobiera nowe dane, więc zostanie zastosowana po zapisaniu.",
    "panel.onSaveReload": "Ta zmiana może przeładować stronę, więc zostanie zastosowana po zapisaniu.",
    "common.on": "Wł.",
    "common.off": "Wył.",
    "common.auto": "Automatycznie",
    "common.close": "Zamknij",
    "common.cancel": "Anuluj",
    "common.save": "Zapisz",
    "common.reset": "Przywróć domyślne",
    "common.saved": "Zapisano",
    "common.settings": "Ustawienia",
    "general.language": "Język interfejsu",
    "general.languageDesc": "Język panelu ustawień Steam Plus.",
    "general.saveHint": "Zmiany są od razu podglądane na stronie; zapisanie je zachowuje.",
    "reset.confirm": "Przywrócić wszystkie ustawienia do wartości domyślnych?",
    "general.toasts": "Powiadomienia",
    "toasts.enabled": "Wyskakujące powiadomienia",
    "toasts.enabledDesc": "Pokazuj wyskakujące powiadomienia o sukcesach i błędach ustawień i tłumaczeń.",
    "toasts.position": "Położenie na ekranie",
    "toasts.duration": "Ukrywaj po (sekund)",
    "toasts.durationDesc": "0 = pozostaje do ręcznego zamknięcia.",
    "toastPos.bottom-right": "Prawy dół",
    "toastPos.bottom-left": "Lewy dół",
    "toastPos.top-right": "Prawa góra",
    "toastPos.top-left": "Lewa góra",
    "appearance.themeSection": "Motyw",
    "appearance.themeSectionDesc": "Sposób kolorowania interfejsu Steam Plus.",
    "appearance.enabled": "Wygląd włączony",
    "appearance.enabledDesc": "Główny przełącznik wszystkich opcji wyglądu poniżej.",
    "appearance.theme": "Motyw interfejsu",
    "appearance.themeDesc": "Automatyczny podąża za stroną; Ciemny lub Jasny ustala interfejs Steam Plus.",
    "appearance.theme.auto": "Automatyczny",
    "appearance.theme.dark": "Ciemny",
    "appearance.theme.light": "Jasny",
    "appearance.siteSkin": "Przemaluj Steam",
    "appearance.siteSkinDesc": "Przemalowuje własny interfejs Steama tą paletą. Tylko kolory; układ, obrazy i tła profilu pozostają nietknięte.",
    "appearance.colorsSection": "Kolory",
    "appearance.colorsSectionDesc": "Kolory akcentu i powierzchni dla wszystkich wstrzykiwanych bloków.",
    "appearance.accent": "Kolor akcentu",
    "appearance.accentDesc": "Steruje przyciskami, obwódkami fokusu, aktywnymi wierszami i wyróżnieniami.",
    "appearance.preset.steam": "Niebieski Steam",
    "appearance.preset.green": "Zielony",
    "appearance.preset.teal": "Turkusowy",
    "appearance.preset.orange": "Pomarańczowy",
    "appearance.preset.red": "Czerwony",
    "appearance.preset.pink": "Różowy",
    "appearance.preset.violet": "Fioletowy",
    "appearance.preset.slate": "Łupkowy",
    "appearance.preset.sand": "Piaskowy",
    "appearance.background": "Tło",
    "appearance.backgroundDesc": "Zachowaj powierzchnie motywu, zabarw je akcentem lub wybierz kolor kanwy.",
    "appearance.background.theme": "Motyw",
    "appearance.background.tint": "Zabarwienie akcentem",
    "appearance.background.custom": "Kolor niestandardowy",
    "appearance.backgroundCustom": "Kolor kanwy",
    "appearance.backgroundCustomDesc": "Powierzchnie, tekst i kontrolki są wyprowadzane z tego koloru.",
    "appearance.typographySection": "Typografia",
    "appearance.typographySectionDesc": "Czcionka używana przez Steam Plus i opcjonalnie przez Steama.",
    "appearance.font": "Czcionka",
    "appearance.fontDesc": "Żadna czcionka nie jest pobierana.",
    "appearance.font.default": "Motiva Sans",
    "appearance.font.system": "Systemowa",
    "appearance.font.serif": "Szeryfowa",
    "appearance.font.mono": "Monospace",
    "appearance.font.custom": "Niestandardowa",
    "appearance.fontCustom": "Rodzina czcionek",
    "appearance.fontCustomDesc": `Lista CSS font-family, na przykład "'Noto Sans', Arial, sans-serif".`,
    "appearance.siteFont": "Używaj także w Steamie",
    "appearance.siteFontDesc": "Stosuje wybraną czcionkę do tekstu Steama; czcionki kodu i ikon są wykluczone.",
    "appearance.effectsSection": "Efekty",
    "appearance.effectsSectionDesc": "Preferencje powierzchni i animacji.",
    "appearance.glass": "Szklane powierzchnie",
    "appearance.glassDesc": "Rozmywa panel, powiadomienia, okna i wyszukiwanie za półprzezroczystą powierzchnią.",
    "appearance.reduceMotion": "Ogranicz animacje",
    "appearance.reduceMotionDesc": "Usuwa animacje Steam Plus i płynne przewijanie.",
    "appearance.nightSection": "Noc",
    "appearance.nightSectionDesc": "Przyciemnia stronę i ociepla kolory bez zmiany DOM.",
    "appearance.dim": "Przyciemnienie",
    "appearance.dimDesc": "Przyciemnia całą stronę. 0 wyłącza.",
    "appearance.blueLight": "Filtr niebieskiego światła",
    "appearance.blueLightDesc": "Dodaje ciepły odcień do całej strony. 0 wyłącza.",
    "appearance.nightSchedule": "Kiedy",
    "appearance.nightScheduleDesc": "Zawsze, tylko gdy strona jest ciemna, lub między dwiema godzinami.",
    "appearance.nightSchedule.off": "Zawsze",
    "appearance.nightSchedule.system": "Gdy strona jest ciemna",
    "appearance.nightSchedule.fixed": "Według harmonogramu",
    "appearance.nightFrom": "Od",
    "appearance.nightFromDesc": "Początek okna nocnego.",
    "appearance.nightTo": "Do",
    "appearance.nightToDesc": "Koniec okna nocnego; może przechodzić przez północ.",
    "appearance.nightWindowHint": "Okno może przechodzić przez północ; godzina końcowa jest wyłączna.",
    "appearance.demoStore": "Sklep",
    "appearance.demoPurchase": "Kup grę",
    "appearance.demoButton": "Do koszyka",
    "appearance.demoReview": "Polecam",
    "appearance.demoOff": "Wygląd jest wyłączony",
    "appearance.demoNight": "Noc",
    "translation.title": "Tłumaczenie",
    "translation.behavior": "Zachowanie",
    "translation.desc": "Tłumaczenie treści Steam: opisów, recenzji, komentarzy i aktualności.",
    "translation.enabled": "Tłumaczenie włączone",
    "translation.enabledDesc": "Główny przełącznik funkcji tłumaczenia.",
    "translation.provider": "Dostawca tłumaczeń",
    "translation.providerDesc": "Usługa używana do tłumaczenia tekstów.",
    "provider.google-free": "Google (darmowy)",
    "translation.trigger": "Tryb tłumaczenia",
    "translation.triggerDesc": "Tłumacz automatycznie po pojawieniu się treści lub przyciskiem.",
    "trigger.auto": "Automatycznie",
    "trigger.manual": "Przyciskiem",
    "translation.display": "Wyświetlanie tłumaczenia",
    "translation.displayDesc": "Zamieniać oryginalny tekst lub pokazywać tłumaczenie pod nim.",
    "display.below": "Pod oryginałem",
    "display.replace": "Zamieniaj tekst",
    "translation.targetLanguage": "Język tłumaczenia",
    "translation.targetLanguageDesc": "Na jaki język tłumaczyć treści.",
    "targetLanguage.auto": "Jak Steam / przeglądarka",
    "translation.showCached": "Pokazuj zapisane tłumaczenia od razu",
    "translation.showCachedDesc": "Jeśli tłumaczenie jest w pamięci, pokaż je bez klikania przycisku.",
    "translation.scopes": "Co tłumaczyć",
    "translation.scopesDesc": "Wybierz rodzaje treści do tłumaczenia.",
    "scope.gameDescription": "Opisy gier",
    "scope.gameReviews": "Recenzje gier",
    "scope.profileComments": "Komentarze w profilu",
    "scope.gameNews": "Aktualności i wydarzenia",
    "scope.newsArticle": "Strony wiadomości",
    "scope.guides": "Poradniki",
    "gamepage.title": "Strona gry",
    "gamepage.desc": "Uporządkuj strony gier Steam: ukrywaj bloki, których nigdy nie czytasz.",
    "gamepage.enabled": "Ukrywaj bloki strony gry",
    "gamepage.enabledDesc": "Główny przełącznik ukrywania bloków na stronach gier.",
    "gamepage.spotlightRevealed": "Tymczasowo pokazane",
    "gamepage.blocks": "Ukryte bloki",
    "gamepage.blocksDesc": "Wybierz bloki do ukrycia na stronach gier (strony aplikacji sklepu).",
    "block.media": "Zrzuty ekranu i zwiastuny",
    "block.purchase": "Opcje zakupu i pakiety",
    "block.description": "O tej grze",
    "block.dlc": "Zawartość do tej gry (DLC)",
    "block.sysreq": "Wymagania systemowe",
    "block.reviews": "Recenzje użytkowników",
    "block.curators": "Co mówią kuratorzy",
    "block.events": "Wydarzenia i ogłoszenia",
    "block.details": "Szczegóły i panel boczny",
    "block.recommendations": "Franczyza i rekomendacje",
    "block.sale": "Banner wydarzenia wyprzedaży",
    "block.edition": "Zawartość edycji i pakietów",
    "block.earlyaccess": "Pasek wczesnego dostępu",
    "gamepage.earlyAccess": "Blok wczesnego dostępu",
    "gamepage.earlyAccessDesc": "Pokaż pełne Q&A, zostaw tylko zwarty nagłówek albo ukryj cały blok.",
    "earlyAccess.full": "Pełny",
    "earlyAccess.compact": "Zwarty",
    "earlyAccess.hidden": "Ukryty",
    "prices.title": "Ceny regionalne",
    "prices.desc": "Porównuj cenę gry w regionach Steam bezpośrednio na stronie gry.",
    "prices.enabled": "Ceny regionalne włączone",
    "prices.enabledDesc": "Główny przełącznik bloku porównania cen.",
    "prices.autoLoad": "Wczytuj ceny automatycznie",
    "prices.autoLoadDesc": "Wyłączone pokazuje przycisk wczytywania na każdej stronie gry.",
    "prices.position": "Położenie bloku",
    "prices.positionDesc": "Gdzie blok porównania pojawia się na stronach gier.",
    "pricesPos.purchase": "Nad opcjami zakupu",
    "pricesPos.sidebar": "Panel boczny",
    "pricesPos.description": "Pod opisem",
    "prices.sort": "Kolejność wierszy",
    "prices.sortDesc": "Kolejność cen używa przybliżonych kursów walut.",
    "pricesSort.custom": "Jak na liście",
    "pricesSort.priceAsc": "Najpierw najtańsze",
    "pricesSort.discountDesc": "Najpierw największe rabaty",
    "prices.conversion": "Przeliczanie walut",
    "prices.conversionDesc": "Przelicza wszystkie ceny na jedną walutę po kursach na żywo.",
    "prices.convertTo": "Waluta wyświetlania",
    "prices.convertToDesc": "Auto używa waluty przeglądanego sklepu.",
    "convertTo.auto": "Auto (waluta twojego sklepu)",
    "convertTo.off": "Nie (bez przeliczania)",
    "prices.showConverted": "Pokazuj cenę po przeliczeniu",
    "prices.fxCache": "Czas cache kursów",
    "prices.fxCacheDesc": "Jak długo kursy są używane ponownie przed nowym zapytaniem.",
    "fxTtl.1h": "1 godzina",
    "fxTtl.6h": "6 godzin",
    "fxTtl.24h": "24 godziny",
    "fxTtl.7d": "7 dni",
    "prices.fxCached": "Kursy w cache: {provider}, {date}",
    "prices.fxCacheEmpty": "Brak kursów w cache — otwórz raz dowolną stronę gry.",
    "prices.fxClear": "Wyczyść cache kursów",
    "prices.regions": "Porównywane regiony",
    "prices.regionsDesc": "Regiony sklepu, dla których wczytywać ceny (do 24).",
    "prices.display": "Wyświetlanie",
    "prices.showOriginal": "Cena pierwotna",
    "prices.showDiscount": "Odznaka rabatu",
    "prices.showSavings": "Oszczędność względem twojej ceny",
    "prices.highlightCheapest": "Wyróżnij najtańszy",
    "prices.showHomeRow": "Wiersz twojej ceny",
    "prices.collapsed": "Zaczynaj zwinięty",
    "prices.collapsedDesc": "Blok porównania jest domyślnie zwinięty, aby zajmować mniej miejsca; rozwiń go przyciskiem w nagłówku.",
    "prices.colRegion": "Region",
    "prices.colPrice": "Cena",
    "prices.colDiscount": "Rabat",
    "prices.colSavings": "Oszczędność",
    "prices.yours": "Twoja cena",
    "prices.cheapest": "Najniższa",
    "prices.load": "Wczytaj ceny",
    "prices.loading": "Wczytywanie cen…",
    "prices.retry": "Ponów",
    "prices.failed": "Nie udało się wczytać cen",
    "prices.noRegions": "Wybierz co najmniej jeden region w ustawieniach",
    "prices.updated": "Zaktualizowano {time}",
    "prices.refresh": "Odśwież ceny",
    "prices.collapse": "Zwiń blok",
    "prices.expand": "Rozwiń blok",
    "prices.fxHint": "Kursy walut: {provider} ({date}).",
    "links.title": "Linki zewnętrzne",
    "links.desc": "Szybkie linki do innych sklepów i baz danych na stronie gry.",
    "links.enabled": "Linki zewnętrzne włączone",
    "links.enabledDesc": "Główny przełącznik bloku linków zewnętrznych.",
    "links.position": "Pozycja bloku",
    "links.positionDesc": "Gdzie blok linków pojawia się na stronach gier.",
    "links.newTab": "Otwieraj w nowej karcie",
    "links.newTabDesc": "Otwieraj linki zewnętrzne w nowej karcie.",
    "links.list": "Linki",
    "links.listDesc": "Linki wyświetlane na stronach gier. Nierozpoznane szablony są pomijane.",
    "links.templateHelp": "Szablon URL: {name} — tytuł gry, {appid} — id Steam. Np.: https://store.epicgames.com/en-US/browse?q={name} lub https://steamdb.info/app/{appid}/",
    "links.name": "Nazwa",
    "links.namePlaceholder": "GOG",
    "links.url": "Adres linku",
    "links.urlPlaceholder": "https://www.gog.com/games?query={name}",
    "links.icon": "Adres ikony (opcjonalnie)",
    "links.iconPlaceholder": "https://www.gog.com/favicon.ico",
    "links.add": "Dodaj link",
    "links.remove": "Usuń ten link",
    "links.moveUp": "Przenieś w górę",
    "links.moveDown": "Przenieś w dół",
    "links.empty": "Brak linków — dodaj poniżej.",
    "links.restore": "Przywróć domyślne",
    "links.preview": "Podgląd",
    "links.open": "Otwórz",
    "dlc.title": "Zawartość dodatkowa",
    "dlc.desc": "Wyświetla wszystkie dodatki do gry wraz z ceną i informacją, czy już je posiadasz.",
    "dlc.enabled": "Zawartość dodatkowa włączona",
    "dlc.enabledDesc": "Główny przełącznik bloku zawartości dodatkowej.",
    "dlc.position": "Położenie bloku",
    "dlc.positionDesc": "Gdzie lista dodatków pojawia się na stronach gier.",
    "dlcPos.purchase": "Nad opcjami zakupu",
    "dlcPos.sidebar": "Panel boczny",
    "dlcPos.description": "Pod opisem",
    "dlc.sort": "Kolejność wierszy",
    "dlc.sortDesc": "„Najpierw nieposiadane” umieszcza brakujące dodatki na górze.",
    "dlcSort.missing": "Najpierw nieposiadane",
    "dlcSort.store": "Kolejność Steam",
    "dlc.display": "Wyświetlanie",
    "dlc.collapsed": "Zaczynaj zwinięty",
    "dlc.collapsedDesc": "Lista dodatków jest domyślnie zwinięta, aby zajmować mniej miejsca; rozwiń ją przyciskiem w nagłówku.",
    "dlc.showSummary": "Licznik posiadanych",
    "dlc.showOwned": "Pokazuj posiadane dodatki",
    "dlc.showPrices": "Pokazuj ceny",
    "dlc.showThumbnails": "Obrazki dodatków",
    "dlc.showReleaseDate": "Daty wydania",
    "dlc.viewerSection": "Przeglądarka obrazów",
    "dlc.viewer": "Powiększ po kliknięciu",
    "dlc.viewerDesc": "Kliknij obrazek dodatku, aby otworzyć wbudowaną przeglądarkę: dopasowanie do ekranu, powiększanie kółkiem lub +/−, przeciągnij, aby przesunąć, obróć, ← → aby przeglądać dodatki, Esc aby zamknąć.",
    "dlc.viewerThumbnails": "Pasek miniatur",
    "dlc.viewerLoop": "Zapętl",
    "dlc.cache": "Pamięć podręczna dodatków",
    "dlc.cacheDesc": "Dane dodatków (nazwy, ceny, obrazki, daty wydania) są zapisywane na dobę, informacja o posiadaniu na 30 minut.",
    "dlc.clearCache": "Wyczyść pamięć podręczną dodatków",
    "dlc.cacheCleared": "Pamięć podręczna dodatków wyczyszczona.",
    "dlc.owned": "Posiadane",
    "dlc.free": "Darmowe",
    "dlc.soon": "Wkrótce",
    "dlc.released": "Wydane",
    "dlc.summary": "Posiadasz {owned} z {total}",
    "dlc.loading": "Wczytywanie dodatków…",
    "dlc.loadingProgress": "Wczytywanie dodatków {done}/{total}…",
    "dlc.failed": "Nie udało się wczytać listy dodatków",
    "dlc.retry": "Ponów",
    "dlc.refresh": "Odśwież dodatki",
    "dlc.collapse": "Zwiń blok",
    "dlc.expand": "Rozwiń blok",
    "dlc.updated": "Zaktualizowano {time}",
    "dlc.empty": "Brak zawartości dodatkowej",
    "dlc.allOwned": "Wszystkie dodatki są posiadane",
    "dlc.loginHint": "Zaloguj się do Steam, aby zobaczyć, które dodatki posiadasz.",
    "dlc.truncated": "Pokazywanie pierwszych {count} dodatków",
    "region.title": "Obejście blokady regionu",
    "region.desc": "Ponownie wczytuje strony z błędem „niedostępne w twoim regionie” anonimowym żądaniem gościa (bez cookies konta).",
    "region.enabled": "Obejście blokady regionu",
    "region.enabledDesc": "Główny przełącznik ponownego wczytywania zablokowanych stron.",
    "region.showBanner": "Pokazuj pasek powiadomienia",
    "region.showBannerDesc": "Pokazuje, że strona pochodzi z anonimowego żądania gościa. Domyślnie ukryte; działa od następnego przeładowania.",
    "region.mode": "Na zablokowanych stronach",
    "region.modeDesc": "Auto od razu podmienia stronę błędu; ręcznie pokazuje najpierw przycisk.",
    "regionMode.auto": "Automatycznie",
    "regionMode.manual": "Przyciskiem",
    "region.country": "Kraj sklepu (cc)",
    "region.countryDesc": "Opcjonalny dwuliterowy kod kraju dla żądań gościa. Puste zachowuje twój kraj.",
    "region.searchTitle": "Wyszukiwanie",
    "region.searchDesc": "Zastępuje wyszukiwarkę sklepu wyszukiwaniem Steam Plus: wyniki gościa z ocenami i cenami.",
    "region.searchEnabled": "Wyszukiwanie regionalne włączone",
    "region.searchEnabledDesc": "Ukrywa natywną wyszukiwarkę i pokazuje naszą. Wyłączona zostawia wyszukiwarkę Steam nietkniętą.",
    "region.searchRows": "Wiersze wyników",
    "region.searchRowsDesc": "Ile gier pokazuje każde wyszukiwanie w nakładce.",
    "region.searchNote": "Używa kraju sklepu i bramy proxy z tej karty. Przy pustym kraju wynik gościa jest taki sam jak twój — dodatkowe wiersze się nie pojawią.",
    "region.searchOpen": "Otwórz wyszukiwanie regionalne",
    "region.searchHotkey": "Wskazówka: naciśnij / w dowolnym miejscu sklepu, aby otworzyć wyszukiwarkę.",
    "region.proxy": "Gateway proxy",
    "region.proxyDesc": "Przy blokadach IP: kieruje anonimowe żądanie przez bramkę HTTP w otwartym regionie.",
    "region.proxyEnabled": "Używaj gateway proxy",
    "region.proxyMode": "Tryb gateway",
    "region.proxyModeDesc": "Sposób dołączania adresu sklepu do host:port.",
    "regionProxyMode.gateway": "host:port/https://…",
    "regionProxyMode.path": "host:port/store.steampowered.com/…",
    "regionProxyMode.query": "host:port/?url=…",
    "region.proxyHost": "Host",
    "region.proxyPort": "Port",
    "region.proxyUser": "Nazwa użytkownika",
    "region.proxyPass": "Hasło",
    "region.bannerBadge": "Region zablokowany",
    "region.bannerTitle": "Ta strona jest niedostępna w twoim regionie",
    "region.bannerBody": "Pokazano anonimowym żądaniem gościa (bez cookies konta)",
    "region.bannerViaProxy": "przez gateway proxy",
    "region.reload": "Odśwież",
    "region.retry": "Ponów",
    "region.offer": "Ta strona jest zablokowana w twoim regionie. Wczytać ją bez cookies konta?",
    "region.offerButton": "Pokaż stronę",
    "region.loading": "Wczytywanie strony bez cookies konta…",
    "region.errorBlocked": "Nadal zablokowane przez IP/region. Włącz gateway proxy do otwartego regionu.",
    "region.errorBlockedProxy": "Nadal zablokowane. IP proxy też jest w ograniczonym regionie — spróbuj innego węzła wyjściowego.",
    "region.errorAgeGate": "Steam pokazał weryfikację wieku. Naciśnij Ponów — cookies wieku wysyłają się same.",
    "region.errorFailed": "Nie udało się wczytać: {error}",
    "search.guestTitle": "Znaleziono w innym regionie ({country})",
    "search.guestHint": "Brak w wyszukiwarce twojego regionu — otworzy się przez pobieranie gościa.",
    "search.title": "Szukaj we wszystkich regionach",
    "search.placeholder": "Szukaj gier w każdym regionie…",
    "search.loading": "Szukanie…",
    "search.empty": "Nie znaleziono gier.",
    "search.free": "Za darmo",
    "search.advanced": "Wyszukiwanie zaawansowane",
    "cache.usage": "Zużycie pamięci",
    "cache.contents": "Zapisane tłumaczenia",
    "cache.clear": "Wyczyść pamięć",
    "cache.cleared": "Wyczyszczono pamięć ({count})",
    "cache.empty": "Pamięć jest pusta",
    "cache.clearHint": "Usuwa wszystkie zapisane tłumaczenia z tego profilu przeglądarki.",
    "cache.listEmpty": "Brak zapisanych tłumaczeń — przetłumacz coś, a pojawi się tutaj.",
    "cache.listMore": "…i {count} więcej",
    "cache.removeEntry": "Usuń ten wpis",
    "cache.entries": "wpisów: {count}",
    "cache.used": "{used} w {count} wpisach",
    "cache.free": "Wolne",
    "cache.pct": "Zapełnienie: {pct}%",
    "about.blurb": "Ulepsza strony sklepu i społeczności Steam: tłumaczenie treści z pamięcią podręczną, a wkrótce więcej.",
    "about.repo": "GitHub",
    "about.repoHint": "Kod źródłowy, aktualizacje i zgłaszanie problemów",
    "backup.export": "Eksport",
    "backup.exportDesc": "Zapisz bieżące ustawienia do pliku JSON albo skopiuj je do schowka.",
    "backup.download": "Pobierz plik",
    "backup.copy": "Kopiuj do schowka",
    "backup.copied": "Skopiowano ustawienia do schowka.",
    "backup.copyFailed": "Brak dostępu do schowka.",
    "backup.import": "Import",
    "backup.importDesc": "Wczytaj ustawienia z wyeksportowanego pliku. Bieżące ustawienia zostaną nadpisane.",
    "backup.chooseFile": "Wybierz plik…",
    "backup.importConfirmTitle": "Zaimportować ustawienia?",
    "backup.importConfirm": "Wszystkie bieżące ustawienia zostaną zastąpione wartościami z pliku.",
    "backup.importDone": "Zaimportowano ustawienia.",
    "backup.importInvalid": "To nie jest plik ustawień: niczego nie zmieniono.",
    "toast.saved": "Zapisano ustawienia",
    "toast.rateLimited": "Tłumaczenie ograniczone",
    "toast.rateLimitedDesc": "Google chwilowo ogranicza zapytania. Bloki ponowią próbę same — lub naciśnij Ponów później.",
    "toast.translateFailed": "Tłumaczenie nie powiodło się",
    "toast.translateFailedDesc": "Coś poszło nie tak. Naciśnij Ponów na bloku.",
    "toast.unknownProvider": "Nieznany dostawca tłumaczeń",
    "toast.unknownProviderDesc": "Sprawdź dostawcę w ustawieniach i zapisz ponownie.",
    "toast.cacheCleared": "Zmieniono język — wyczyszczono pamięć tłumaczeń.",
    "translate.button": "Przetłumacz",
    "translate.original": "Oryginał",
    "translate.loading": "Tłumaczenie…",
    "translate.loadingShort": "Tłumaczenie",
    "translate.error": "Błąd tłumaczenia",
    "translate.retry": "Ponów",
    "viewer.title": "Przeglądarka obrazów",
    "viewer.close": "Zamknij",
    "viewer.prev": "Poprzedni obraz",
    "viewer.next": "Następny obraz",
    "viewer.zoomIn": "Powiększ",
    "viewer.zoomOut": "Pomniejsz",
    "viewer.reset": "Resetuj powiększenie i obrót",
    "viewer.rotate": "Obróć",
    "viewer.counter": "{current} / {total}",
    "viewer.failed": "Nie udało się wczytać obrazu",
    "viewer.open": "Otwórz obraz",
    "viewer.thumbs": "Obrazy",
    "viewer.hint": "Kółko lub +/−, aby powiększyć · przeciągnij, aby przesunąć · ← →, aby przeglądać · Esc, aby zamknąć",
    "queue.addToWishlist": "Dodaj do listy życzeń",
    "queue.onWishlist": "Na liście życzeń",
    "queue.addedNotice": "Dodano do listy życzeń!",
    "queue.oops": "Ups, przepraszamy!",
    "queue.follow": "Obserwuj",
    "queue.following": "Obserwowane",
    "queue.ignore": "Ignoruj",
    "queue.ignored": "Ignorowane",
    "queue.viewQueue": "Zobacz swoją kolejkę",
    "queue.manageWishlist": "Zarządzaj listą życzeń",
    "queue.removeWishlist": "Usuń z listy życzeń",
    "queue.ignoreDefault": "Ignoruj to (domyślnie)",
    "queue.ignoreDefaultSub": "Ukryj w sklepie, ignoruj powiadomienia i nie używaj do generowania innych rekomendacji.",
    "queue.playedElsewhere": "Grano na innej platformie",
    "queue.playedElsewhereSub": "Ukryj w sklepie. Może służyć do generowania rekomendacji.",
    "queue.actionFailed": "Nie udało się zapisać zmian",
    "queue.actionFailedDesc": "Wystąpił problem z zapisaniem zmian. Spróbuj ponownie później."
  };
  const TRANSLATIONS = {
    en,
    ru,
    de,
    es,
    fr,
    "pt-BR": ptBR,
    "zh-CN": zhCN,
    ja,
    ko,
    pl
  };
  let activeLocale = "en";
  function matchLocale(language) {
    const normalized = String(language || "").trim().toLowerCase();
    return LOCALE_ALIASES[normalized] || LOCALE_ALIASES[normalized.split("-")[0]] || null;
  }
  function detectBrowserLocale() {
    var _a;
    const languages = ((_a = navigator.languages) == null ? void 0 : _a.length) ? navigator.languages : [navigator.language];
    for (const language of languages) {
      const locale = matchLocale(language);
      if (locale) return locale;
    }
    return "en";
  }
  function configureLocale(preference = "auto") {
    activeLocale = preference === "auto" ? detectBrowserLocale() : matchLocale(preference) || "en";
    return activeLocale;
  }
  function getLocale() {
    return activeLocale;
  }
  function t(key, vars = {}) {
    var _a, _b, _c;
    const template = (_c = (_b = (_a = TRANSLATIONS[activeLocale]) == null ? void 0 : _a[key]) != null ? _b : TRANSLATIONS.en[key]) != null ? _c : key;
    return Object.entries(vars).reduce(
      (value, [name, replacement]) => value.split(`{${name}}`).join(String(replacement)),
      template
    );
  }
  const HEX_PATTERN = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
  function parseHex(value) {
    if (typeof value !== "string") return null;
    const match = HEX_PATTERN.exec(value.trim());
    if (!match) return null;
    const raw = match[1].length === 3 ? match[1].split("").map((char) => char + char).join("") : match[1];
    return {
      r: parseInt(raw.slice(0, 2), 16),
      g: parseInt(raw.slice(2, 4), 16),
      b: parseInt(raw.slice(4, 6), 16)
    };
  }
  function normalizeHex(value, fallback = null) {
    const parsed = parseHex(value);
    if (parsed) {
      return `#${[parsed.r, parsed.g, parsed.b].map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
    }
    if (fallback == null) return null;
    return normalizeHex(fallback);
  }
  function luminance(hex) {
    var _a;
    const { r, g, b } = (_a = parseHex(hex)) != null ? _a : { r: 0, g: 0, b: 0 };
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }
  function isLight(hex) {
    return luminance(hex) > 0.6;
  }
  function mixHex(a, b, weight) {
    var _a;
    const from = parseHex(a);
    const to = parseHex(b);
    if (!from || !to) return (_a = normalizeHex(a)) != null ? _a : "#000000";
    const t2 = Math.min(1, Math.max(0, Number(weight) || 0));
    const mix = (start, end) => Math.round(start + (end - start) * t2);
    return `#${[mix(from.r, to.r), mix(from.g, to.g), mix(from.b, to.b)].map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
  }
  function rgba(hex, alpha) {
    var _a;
    const { r, g, b } = (_a = parseHex(hex)) != null ? _a : { r: 0, g: 0, b: 0 };
    const a = Math.min(1, Math.max(0, Number(alpha) || 0));
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }
  function relativeLuminance(hex) {
    var _a;
    const { r, g, b } = (_a = parseHex(hex)) != null ? _a : { r: 0, g: 0, b: 0 };
    const channel = (value) => {
      const c = value / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  }
  function contrastRatio(a, b) {
    const first = relativeLuminance(a);
    const second = relativeLuminance(b);
    const lighter = Math.max(first, second);
    const darker = Math.min(first, second);
    return (lighter + 0.05) / (darker + 0.05);
  }
  function ensureContrast(hex, background, min = 4.5) {
    var _a;
    const source = (_a = normalizeHex(hex)) != null ? _a : "#000000";
    if (contrastRatio(source, background) >= min) return source;
    for (const target of ["#000000", "#ffffff"]) {
      for (let step2 = 1; step2 <= 20; step2 += 1) {
        const candidate = mixHex(source, target, step2 / 20);
        if (contrastRatio(candidate, background) >= min) return candidate;
      }
    }
    return contrastRatio("#000000", background) >= contrastRatio("#ffffff", background) ? "#000000" : "#ffffff";
  }
  function bestTextColor(background, candidates = ["#ffffff", "#0f1419"], min = 3) {
    const scored = candidates.map((candidate) => ({
      candidate,
      ratio: contrastRatio(candidate, background)
    }));
    const passing = scored.filter((entry) => entry.ratio >= min);
    const pool = passing.length > 0 ? passing : scored;
    pool.sort((a, b) => b.ratio - a.ratio);
    return pool[0].candidate;
  }
  function normalizeLocale(value, fallback) {
    if (value === "auto" || SUPPORTED_LOCALES.includes(value)) return value;
    return fallback;
  }
  function normalizeTrigger(value) {
    return value === "auto" ? "auto" : "manual";
  }
  function normalizeDisplay(value) {
    return value === "replace" ? "replace" : "below";
  }
  function normalizeProvider(value, fallback) {
    return typeof value === "string" && value ? value : fallback;
  }
  function normalizeTargetLanguage(value) {
    return typeof value === "string" && /^[a-z]{2}(-[A-Za-z]{2,4})?$/.test(value) ? value : "auto";
  }
  function normalizeScopes(raw, fallbackScopes) {
    const result = { ...fallbackScopes };
    if (raw && typeof raw === "object") {
      for (const key of Object.keys(result)) {
        result[key] = raw[key] !== false;
      }
    }
    return result;
  }
  function normalizeToastPosition(value) {
    const positions = ["bottom-right", "bottom-left", "top-right", "top-left"];
    return positions.includes(value) ? value : "bottom-right";
  }
  function normalizeToastDuration(value, fallback) {
    const ms = Number(value);
    if (!Number.isFinite(ms)) return fallback;
    return Math.min(12e4, Math.max(0, Math.round(ms)));
  }
  function normalizeToasts(raw, fallback) {
    return {
      enabled: (raw == null ? void 0 : raw.enabled) !== false,
      position: normalizeToastPosition(raw == null ? void 0 : raw.position),
      duration: normalizeToastDuration(raw == null ? void 0 : raw.duration, fallback.duration)
    };
  }
  function normalizeGamepage(raw, fallback) {
    var _a, _b;
    const hidden = { ...fallback.hidden };
    for (const key of Object.keys(hidden)) {
      hidden[key] = ((_a = raw == null ? void 0 : raw.hidden) == null ? void 0 : _a[key]) === true;
    }
    const compact = { ...fallback.compact };
    for (const key of Object.keys(compact)) {
      compact[key] = ((_b = raw == null ? void 0 : raw.compact) == null ? void 0 : _b[key]) === true;
    }
    return {
      enabled: (raw == null ? void 0 : raw.enabled) !== false,
      hidden,
      compact
    };
  }
  const PRICE_POSITIONS = ["purchase", "sidebar", "description"];
  const PRICE_SORTS = ["custom", "priceAsc", "discountDesc"];
  const FX_TTLS$1 = [36e5, 216e5, 864e5, 6048e5];
  const LINK_POSITIONS = ["purchase", "sidebar", "description"];
  const MAX_LINKS = 30;
  const MAX_LINK_FIELD = 500;
  function makeLinkId() {
    try {
      if (typeof (crypto == null ? void 0 : crypto.randomUUID) === "function") return crypto.randomUUID();
    } catch (e) {
    }
    return `link-${Date.now().toString(36)}-${Math.floor(Math.random() * 65535).toString(16)}`;
  }
  function normalizeLinkItem(raw) {
    const text = (value) => typeof value === "string" ? value.trim().slice(0, MAX_LINK_FIELD) : "";
    const id = typeof (raw == null ? void 0 : raw.id) === "string" && raw.id ? raw.id.slice(0, 64) : makeLinkId();
    return {
      id,
      name: text(raw == null ? void 0 : raw.name).slice(0, 60),
      url: text(raw == null ? void 0 : raw.url),
      icon: text(raw == null ? void 0 : raw.icon),
      enabled: (raw == null ? void 0 : raw.enabled) !== false
    };
  }
  function normalizeLinks(raw, fallback) {
    const items = Array.isArray(raw == null ? void 0 : raw.items) ? raw.items : fallback.items;
    const seen = /* @__PURE__ */ new Set();
    const normalized = [];
    for (const entry of items.slice(0, MAX_LINKS)) {
      const item = normalizeLinkItem(entry);
      if (!item.name || !item.url) continue;
      if (seen.has(item.id)) item.id = makeLinkId();
      seen.add(item.id);
      normalized.push(item);
    }
    return {
      enabled: (raw == null ? void 0 : raw.enabled) !== false,
      position: LINK_POSITIONS.includes(raw == null ? void 0 : raw.position) ? raw.position : fallback.position,
      openInNewTab: (raw == null ? void 0 : raw.openInNewTab) !== false,
      items: normalized
    };
  }
  const DLC_SORTS = ["missing", "store"];
  function normalizeDlc(raw, fallback) {
    return {
      enabled: (raw == null ? void 0 : raw.enabled) !== false,
      position: LINK_POSITIONS.includes(raw == null ? void 0 : raw.position) ? raw.position : fallback.position,
      sort: DLC_SORTS.includes(raw == null ? void 0 : raw.sort) ? raw.sort : fallback.sort,
      collapsed: (raw == null ? void 0 : raw.collapsed) !== false,
      showSummary: (raw == null ? void 0 : raw.showSummary) !== false,
      showOwned: (raw == null ? void 0 : raw.showOwned) !== false,
      showPrices: (raw == null ? void 0 : raw.showPrices) !== false,
      showThumbnails: (raw == null ? void 0 : raw.showThumbnails) !== false,
      showReleaseDate: (raw == null ? void 0 : raw.showReleaseDate) !== false,
      viewer: (raw == null ? void 0 : raw.viewer) !== false,
      viewerThumbnails: (raw == null ? void 0 : raw.viewerThumbnails) !== false,
      viewerLoop: (raw == null ? void 0 : raw.viewerLoop) !== false
    };
  }
  const REGION_MODES = ["auto", "manual"];
  const REGION_PROXY_MODES = ["gateway", "path", "query"];
  function normalizeRegion(raw, fallback) {
    const text = (value, max) => typeof value === "string" ? value.slice(0, max) : "";
    const country = typeof (raw == null ? void 0 : raw.countryCode) === "string" && /^[A-Za-z]{2}$/.test(raw.countryCode.trim()) ? raw.countryCode.trim().toUpperCase() : "";
    return {
      enabled: (raw == null ? void 0 : raw.enabled) !== false,
      mode: REGION_MODES.includes(raw == null ? void 0 : raw.mode) ? raw.mode : fallback.mode,
      showBanner: (raw == null ? void 0 : raw.showBanner) === true,
      countryCode: country,
      searchEnabled: (raw == null ? void 0 : raw.searchEnabled) !== false,
      searchMaxRows: Number.isInteger(raw == null ? void 0 : raw.searchMaxRows) ? Math.min(SEARCH_MAX_ROWS, Math.max(1, raw.searchMaxRows)) : fallback.searchMaxRows,
      proxyEnabled: (raw == null ? void 0 : raw.proxyEnabled) === true,
      proxyHost: text(raw == null ? void 0 : raw.proxyHost, 253).trim(),
      proxyPort: text(raw == null ? void 0 : raw.proxyPort, 5).trim(),
      proxyUser: text(raw == null ? void 0 : raw.proxyUser, 128),
      proxyPass: text(raw == null ? void 0 : raw.proxyPass, 256),
      proxyMode: REGION_PROXY_MODES.includes(raw == null ? void 0 : raw.proxyMode) ? raw.proxyMode : fallback.proxyMode
    };
  }
  function normalizeConvertTo(value, fallback) {
    if (value === "auto" || value === "off") return value;
    if (typeof value === "string" && /^[A-Za-z]{3}$/.test(value)) return value.toUpperCase();
    return fallback;
  }
  function normalizePrices(raw, fallback) {
    const regions = Array.isArray(raw == null ? void 0 : raw.regions) ? [...new Set(raw.regions.map((code) => String(code).toUpperCase()))] : [...fallback.regions];
    return {
      enabled: (raw == null ? void 0 : raw.enabled) !== false,
      autoLoad: (raw == null ? void 0 : raw.autoLoad) !== false,
      regions,
      position: PRICE_POSITIONS.includes(raw == null ? void 0 : raw.position) ? raw.position : fallback.position,
      sort: PRICE_SORTS.includes(raw == null ? void 0 : raw.sort) ? raw.sort : fallback.sort,
      showOriginal: (raw == null ? void 0 : raw.showOriginal) !== false,
      showDiscount: (raw == null ? void 0 : raw.showDiscount) !== false,
      showSavings: (raw == null ? void 0 : raw.showSavings) !== false,
      highlightCheapest: (raw == null ? void 0 : raw.highlightCheapest) !== false,
      showHomeRow: (raw == null ? void 0 : raw.showHomeRow) !== false,
      convertTo: normalizeConvertTo(raw == null ? void 0 : raw.convertTo, fallback.convertTo),
      showConverted: (raw == null ? void 0 : raw.showConverted) !== false,
      collapsed: (raw == null ? void 0 : raw.collapsed) !== false,
      fxTtl: FX_TTLS$1.includes(Number(raw == null ? void 0 : raw.fxTtl)) ? Number(raw.fxTtl) : fallback.fxTtl
    };
  }
  function normalizeTranslation(raw, fallback) {
    return {
      enabled: (raw == null ? void 0 : raw.enabled) !== false,
      provider: normalizeProvider(raw == null ? void 0 : raw.provider, fallback.provider),
      trigger: normalizeTrigger(raw == null ? void 0 : raw.trigger),
      display: normalizeDisplay(raw == null ? void 0 : raw.display),
      targetLanguage: normalizeTargetLanguage(raw == null ? void 0 : raw.targetLanguage),
      showCached: (raw == null ? void 0 : raw.showCached) !== false,
      scopes: normalizeScopes(raw == null ? void 0 : raw.scopes, fallback.scopes)
    };
  }
  const APPEARANCE_FONT_PATTERN = /^[a-zA-Z0-9\s,'"_-]+$/;
  const APPEARANCE_TIME_PATTERN = /^([01]?\d|2[0-3]):([0-5]\d)$/;
  function normalizeAppearanceFont(value) {
    if (typeof value !== "string") return "";
    const trimmed = value.trim();
    if (!trimmed || trimmed.length > APPEARANCE_FONT_MAX) return "";
    return APPEARANCE_FONT_PATTERN.test(trimmed) ? trimmed : "";
  }
  function normalizeAppearanceStrength(value, fallback) {
    const number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.min(APPEARANCE_MAX_STRENGTH, Math.max(0, Math.round(number)));
  }
  function normalizeAppearanceTime(value, fallback) {
    if (typeof value !== "string") return fallback;
    const match = APPEARANCE_TIME_PATTERN.exec(value.trim());
    if (!match) return fallback;
    return `${match[1].padStart(2, "0")}:${match[2]}`;
  }
  function normalizeAppearance(raw, fallback) {
    var _a, _b;
    return {
      enabled: (raw == null ? void 0 : raw.enabled) !== false,
      theme: APPEARANCE_THEMES.includes(raw == null ? void 0 : raw.theme) ? raw.theme : fallback.theme,
      accent: (_a = normalizeHex(raw == null ? void 0 : raw.accent, fallback.accent)) != null ? _a : fallback.accent,
      background: APPEARANCE_BACKGROUNDS.includes(raw == null ? void 0 : raw.background) ? raw.background : fallback.background,
      backgroundCustom: (_b = normalizeHex(raw == null ? void 0 : raw.backgroundCustom, fallback.backgroundCustom)) != null ? _b : fallback.backgroundCustom,
      font: APPEARANCE_FONTS.includes(raw == null ? void 0 : raw.font) ? raw.font : fallback.font,
      fontCustom: normalizeAppearanceFont(raw == null ? void 0 : raw.fontCustom),
      siteFont: (raw == null ? void 0 : raw.siteFont) === true,
      glass: (raw == null ? void 0 : raw.glass) === true,
      reduceMotion: (raw == null ? void 0 : raw.reduceMotion) === true,
      siteSkin: (raw == null ? void 0 : raw.siteSkin) === true,
      dim: normalizeAppearanceStrength(raw == null ? void 0 : raw.dim, fallback.dim),
      blueLight: normalizeAppearanceStrength(raw == null ? void 0 : raw.blueLight, fallback.blueLight),
      nightSchedule: APPEARANCE_NIGHT_SCHEDULES.includes(raw == null ? void 0 : raw.nightSchedule) ? raw.nightSchedule : fallback.nightSchedule,
      nightFrom: normalizeAppearanceTime(raw == null ? void 0 : raw.nightFrom, fallback.nightFrom),
      nightTo: normalizeAppearanceTime(raw == null ? void 0 : raw.nightTo, fallback.nightTo)
    };
  }
  function cloneValue(value) {
    return value === void 0 ? void 0 : JSON.parse(JSON.stringify(value));
  }
  function isPlainObject(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }
  function normalizeSettings(raw) {
    const fallback = getDefaults();
    if (!raw || typeof raw !== "object") return fallback;
    return {
      language: normalizeLocale(raw.language, fallback.language),
      appearance: normalizeAppearance(raw.appearance, fallback.appearance),
      translation: normalizeTranslation(raw.translation, fallback.translation),
      gamepage: normalizeGamepage(raw.gamepage, fallback.gamepage),
      prices: normalizePrices(raw.prices, fallback.prices),
      links: normalizeLinks(raw.links, fallback.links),
      dlc: normalizeDlc(raw.dlc, fallback.dlc),
      region: normalizeRegion(raw.region, fallback.region),
      toasts: normalizeToasts(raw.toasts, fallback.toasts)
    };
  }
  function loadSettings() {
    let raw = null;
    try {
      raw = GM_getValue(SETTINGS_KEY, null);
    } catch (e) {
      raw = null;
    }
    return normalizeSettings(raw);
  }
  function mergeSettingsPatch(target, patch) {
    const next = { ...target };
    for (const key of Object.keys(patch || {})) {
      const value = patch[key];
      next[key] = isPlainObject(value) && isPlainObject(target == null ? void 0 : target[key]) ? { ...target[key], ...cloneValue(value) } : cloneValue(value);
    }
    return next;
  }
  let savedSettings = loadSettings();
  let previewSettings = null;
  const savedListeners = /* @__PURE__ */ new Set();
  function getSettings() {
    return previewSettings != null ? previewSettings : savedSettings;
  }
  function getSavedSettings() {
    return savedSettings;
  }
  function snapshotSettings() {
    return cloneValue(savedSettings);
  }
  function beginSettingsPreview() {
    previewSettings = cloneValue(savedSettings);
  }
  function setSettingsPreview(next) {
    previewSettings = normalizeSettings(next);
    return previewSettings;
  }
  function endSettingsPreview() {
    previewSettings = null;
  }
  function isPreviewing() {
    return previewSettings !== null;
  }
  function onSettingsSaved(listener) {
    savedListeners.add(listener);
    return () => savedListeners.delete(listener);
  }
  function saveSettings(patch) {
    savedSettings = normalizeSettings(mergeSettingsPatch(savedSettings, patch));
    if (previewSettings) {
      previewSettings = normalizeSettings(mergeSettingsPatch(previewSettings, patch));
    }
    try {
      GM_setValue(SETTINGS_KEY, savedSettings);
    } catch (error) {
      logError(Codes.SETTINGS_PERSIST, "failed to persist settings", { error });
    }
    for (const listener of [...savedListeners]) {
      try {
        listener(savedSettings, patch);
      } catch (error) {
        logError(Codes.BUS_LISTENER, "a settings-saved listener threw", { error });
      }
    }
    return savedSettings;
  }
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== void 0) node.textContent = text;
    return node;
  }
  function debounce(fn, delay) {
    let timer2 = null;
    return (...args) => {
      clearTimeout(timer2);
      timer2 = setTimeout(() => fn(...args), delay);
    };
  }
  function eachNode(collection, callback) {
    if (!collection) return;
    for (let index = 0; index < collection.length; index += 1) callback(collection[index], index);
  }
  function toArray(collection) {
    const items = [];
    if (!collection) return items;
    for (let index = 0; index < collection.length; index += 1) items.push(collection[index]);
    return items;
  }
  function isOwnUi(node) {
    return node instanceof Element && !!node.closest(".sp-panel-dock, .sp-confirm-overlay, .sp-toasts, .sp-settings-btn, .sp-translation, .sp-translate-btn, .sp-prices, .sp-links, .sp-dlc, .sp-viewer-overlay, .sp-region-banner, .sp-region-offer, .sp-region-status, .sp-region-loader, .sp-region-othersite-reload, .sp-search-overlay, .sp-searchbox, .sp-live-spotlight__scrim, .sp-live-spotlight__tag, .sp-night-overlay");
  }
  function resolveTargetLanguage(targetSetting) {
    if (targetSetting && targetSetting !== "auto") return targetSetting;
    const htmlLang = document.documentElement.lang;
    if (htmlLang && htmlLang.length >= 2) return htmlLang.slice(0, 2).toLowerCase();
    const browser = (navigator.language || "en").toLowerCase();
    return browser.split("-")[0];
  }
  const memory$1 = /* @__PURE__ */ new Map();
  let dirty = false;
  let persistTimer$2 = null;
  function makeKey(provider, to, text) {
    return `${provider}|${to}|${text}`;
  }
  function loadMemoryCache() {
    try {
      const raw = GM_getValue(TRANSLATION_CACHE_KEY, null);
      if (raw && typeof raw === "object") {
        const now = Date.now();
        for (const [key, entry] of Object.entries(raw)) {
          if (entry && typeof entry.text === "string" && now - entry.time < TRANSLATION_CACHE_TTL_MS) {
            memory$1.set(key, entry);
          }
        }
      }
    } catch (error) {
      logWarn(Codes.CACHE_LOAD, "translation cache unavailable, starting empty", { error });
    }
  }
  function trimToLimit() {
    const entries = [...memory$1.entries()].sort((a, b) => b[1].time - a[1].time).slice(0, TRANSLATION_CACHE_MAX_ENTRIES);
    memory$1.clear();
    for (const [key, entry] of entries) memory$1.set(key, entry);
  }
  function flush() {
    persistTimer$2 = null;
    if (!dirty) return;
    dirty = false;
    try {
      trimToLimit();
      GM_setValue(TRANSLATION_CACHE_KEY, Object.fromEntries(memory$1));
    } catch (error) {
      logWarn(Codes.CACHE_PERSIST, "translation cache write failed, keeping memory copy", {
        entries: memory$1.size,
        error
      });
    }
  }
  function schedulePersist$2() {
    dirty = true;
    if (persistTimer$2 !== null) return;
    persistTimer$2 = setTimeout(flush, CACHE_PERSIST_MS);
  }
  function persistCacheNow() {
    if (persistTimer$2 !== null) {
      clearTimeout(persistTimer$2);
      persistTimer$2 = null;
    }
    flush();
  }
  function getCachedTranslation(provider, to, text) {
    const entry = memory$1.get(makeKey(provider, to, text));
    if (!entry) return null;
    if (Date.now() - entry.time >= TRANSLATION_CACHE_TTL_MS) {
      memory$1.delete(makeKey(provider, to, text));
      return null;
    }
    return entry.text;
  }
  function setCachedTranslation(provider, to, text, translated) {
    memory$1.set(makeKey(provider, to, text), { text: translated, time: Date.now() });
    schedulePersist$2();
  }
  function clearTranslationCache() {
    memory$1.clear();
    try {
      GM_setValue(TRANSLATION_CACHE_KEY, {});
    } catch (e) {
    }
  }
  function entryBytes(entry) {
    const text = typeof (entry == null ? void 0 : entry.text) === "string" ? entry.text : "";
    try {
      return new TextEncoder().encode(text).length;
    } catch (e) {
      return text.length;
    }
  }
  function getTranslationCacheStats() {
    var _a;
    let usedBytes = 0;
    const byProvider = /* @__PURE__ */ new Map();
    for (const [key, entry] of memory$1.entries()) {
      const bytes = entryBytes(entry);
      usedBytes += bytes;
      const provider = String(key).split("|")[0] || "unknown";
      const slot = (_a = byProvider.get(provider)) != null ? _a : { provider, count: 0, bytes: 0 };
      slot.count += 1;
      slot.bytes += bytes;
      byProvider.set(provider, slot);
    }
    const totalCount = memory$1.size;
    return {
      totalCount,
      limitCount: TRANSLATION_CACHE_MAX_ENTRIES,
      usedBytes,
      freeCount: Math.max(0, TRANSLATION_CACHE_MAX_ENTRIES - totalCount),
      providers: [...byProvider.values()].sort((a, b) => b.bytes - a.bytes)
    };
  }
  function listTranslationCacheEntries() {
    return [...memory$1.entries()].map(([key, entry]) => {
      var _a, _b;
      const [provider = "", to = "", ...rest] = String(key).split("|");
      return {
        key,
        provider,
        to,
        source: rest.join("|"),
        translated: (_a = entry == null ? void 0 : entry.text) != null ? _a : "",
        bytes: entryBytes(entry),
        time: (_b = entry == null ? void 0 : entry.time) != null ? _b : 0
      };
    }).sort((a, b) => b.time - a.time);
  }
  function removeTranslationCacheEntry(key) {
    return memory$1.delete(key);
  }
  const providers = /* @__PURE__ */ new Map();
  function registerProvider(provider) {
    if (!provider || !provider.id || typeof provider.translate !== "function") {
      throw new Error("[Steam Plus] invalid translation provider");
    }
    providers.set(provider.id, provider);
  }
  function getProvider(id) {
    return providers.get(id) || null;
  }
  function listProviders() {
    return [...providers.values()];
  }
  const BLOCK_TAGS = /* @__PURE__ */ new Set([
    "P",
    "DIV",
    "SECTION",
    "ARTICLE",
    "HEADER",
    "FOOTER",
    "MAIN",
    "ASIDE",
    "NAV",
    "H1",
    "H2",
    "H3",
    "H4",
    "H5",
    "H6",
    "LI",
    "BLOCKQUOTE",
    "DT",
    "DD",
    "TD",
    "TH",
    "CAPTION",
    "FIGCAPTION",
    "SUMMARY"
  ]);
  const TRANSPARENT_TAGS = /* @__PURE__ */ new Set([
    "UL",
    "OL",
    "DL",
    "TABLE",
    "THEAD",
    "TBODY",
    "TFOOT",
    "TR",
    "FIGURE"
  ]);
  const PRESERVED_TAGS = /* @__PURE__ */ new Set([
    "IMG",
    "VIDEO",
    "AUDIO",
    "SOURCE",
    "TRACK",
    "IFRAME",
    "EMBED",
    "OBJECT",
    "SVG",
    "CANVAS",
    "HR",
    "WBR",
    "BR",
    "CODE",
    "PRE",
    "KBD",
    "SAMP",
    "VAR",
    "TT",
    "SCRIPT",
    "STYLE",
    "NOSCRIPT",
    "TEMPLATE",
    "TEXTAREA",
    "INPUT",
    "BUTTON",
    "SELECT",
    "OPTION"
  ]);
  const MIRROR_BLOCK_TAGS = /* @__PURE__ */ new Set(["P", "DIV", "H1", "H2", "H3", "H4", "H5", "H6", "BLOCKQUOTE"]);
  const INLINE_TAGS = /* @__PURE__ */ new Set([
    "A",
    "B",
    "STRONG",
    "EM",
    "I",
    "U",
    "S",
    "STRIKE",
    "DEL",
    "INS",
    "SUB",
    "SUP",
    "SMALL",
    "BIG",
    "MARK",
    "Q",
    "ABBR",
    "CITE",
    "DFN",
    "TIME",
    "SPAN",
    "FONT"
  ]);
  const SAFE_REL = /* @__PURE__ */ new Set(["noopener", "noreferrer", "ugc", "nofollow", "sponsored"]);
  const TOKEN_PREFIXES = ["__SP", "__SPX", "__SPXX", "__SPXXX"];
  const GENERIC_TOKEN_PATTERN = /__SPX*\d+__/g;
  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function tokenPattern(prefix) {
    return new RegExp(`${escapeRegExp(prefix)}(\\d+)__`, "g");
  }
  function choosePrefix(sample) {
    const text = String(sample || "");
    for (const prefix of TOKEN_PREFIXES) {
      tokenPattern(prefix).lastIndex = 0;
      if (!tokenPattern(prefix).test(text)) return prefix;
    }
    return TOKEN_PREFIXES[TOKEN_PREFIXES.length - 1];
  }
  function stripPlaceholders(text) {
    return String(text || "").replace(GENERIC_TOKEN_PATTERN, "").replace(/ +/g, " ").trim();
  }
  function isTranslatable(text, prefix) {
    const stripped = String(text).replace(tokenPattern(prefix), "").trim();
    return stripped.length > 0 && /\p{L}/u.test(stripped);
  }
  function adjustCutOutsideToken(text, cut) {
    GENERIC_TOKEN_PATTERN.lastIndex = 0;
    let match;
    while ((match = GENERIC_TOKEN_PATTERN.exec(text)) !== null) {
      const start = match.index;
      const end = start + match[0].length;
      if (cut > start && cut < end) return start > 0 ? start : end;
    }
    return cut;
  }
  function isSafeHref(href) {
    return typeof href === "string" && /^(https?:\/\/|steam:\/\/|\/|#)/i.test(href.trim());
  }
  function sanitizedRel(rel) {
    const kept = String(rel || "").split(/\s+/).filter((token) => SAFE_REL.has(token.toLowerCase()));
    return kept.length ? kept.join(" ") : null;
  }
  function mirrorInlineTag(tag) {
    return INLINE_TAGS.has(tag) ? tag.toLowerCase() : "span";
  }
  function applyInlineAttrs(node, desc) {
    if (desc.tag === "A") {
      if (isSafeHref(desc.attrs.href)) node.setAttribute("href", desc.attrs.href);
      if (desc.attrs.title) node.setAttribute("title", desc.attrs.title);
      if (desc.attrs.target === "_blank") node.setAttribute("target", "_blank");
      const rel = sanitizedRel(desc.attrs.rel);
      if (rel) node.setAttribute("rel", rel);
    }
    if (desc.attrs.class) node.setAttribute("class", desc.attrs.class);
  }
  function snapshotChildren(element) {
    return toArray(element.childNodes).map((node) => node.cloneNode(true));
  }
  function startBlock(walker, element, tag) {
    const listKind = tag === "LI" && element.parentElement instanceof Element ? element.parentElement.tagName === "OL" ? "ol" : element.parentElement.tagName === "UL" ? "ul" : null : null;
    const block = {
      element,
      tag: tag.toLowerCase(),
      listKind,
      parent: null,
      liveNodes: [],
      originalNodes: null,
      tokens: /* @__PURE__ */ new Map(),
      parts: [],
      prefix: walker.prefix,
      text: "",
      rendered: [],
      translated: null
    };
    walker.blocks.push(block);
    return block;
  }
  function finishBlockText(block) {
    block.text = block.parts.join("").replace(/ +/g, " ").trim();
    block.parts = [];
  }
  function finalizeAnon(walker) {
    const anon = walker.anon;
    walker.anon = null;
    if (!anon) return;
    finishBlockText(anon);
    anon.originalNodes = anon.liveNodes.map((node) => node.cloneNode(true));
    walker.blocks.push(anon);
  }
  function ensureAnon(walker, parent) {
    if (!walker.anon || walker.anon.parent !== parent) {
      finalizeAnon(walker);
      walker.anon = {
        element: null,
        tag: "p",
        listKind: null,
        parent,
        liveNodes: [],
        originalNodes: null,
        tokens: /* @__PURE__ */ new Map(),
        parts: [],
        prefix: walker.prefix,
        text: "",
        rendered: [],
        translated: null
      };
    }
    return walker.anon;
  }
  function noteLiveNode(walker, target, liveNode) {
    if (target.element === null && !target.liveNodes.includes(liveNode)) {
      target.liveNodes.push(liveNode);
    }
  }
  function emitToken(walker, target, desc) {
    const id = walker.nextId;
    walker.nextId += 1;
    target.tokens.set(id, desc);
    target.parts.push(`${walker.prefix}${id}__`);
  }
  function isSkippedUi(element) {
    return isOwnUi(element) || element.closest instanceof Function && !!element.closest(".sp-replaced-content");
  }
  function visitNode(node, parent, block, walker) {
    var _a, _b, _c, _d, _e;
    if (node.nodeType === Node.TEXT_NODE) {
      const normalized = node.nodeValue.replace(/\s+/g, " ");
      if (!normalized) return;
      const target2 = block != null ? block : ensureAnon(walker, parent);
      target2.parts.push(normalized);
      noteLiveNode(walker, target2, node);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (isSkippedUi(node)) return;
    const tag = node.tagName;
    if (PRESERVED_TAGS.has(tag)) {
      const target2 = block != null ? block : ensureAnon(walker, parent);
      emitToken(walker, target2, { kind: "atomic", node: node.cloneNode(true) });
      noteLiveNode(walker, target2, node);
      return;
    }
    if (BLOCK_TAGS.has(tag)) {
      finalizeAnon(walker);
      const childBlock = startBlock(walker, node, tag);
      walkChildren(node, childBlock, walker);
      finishBlockText(childBlock);
      childBlock.originalNodes = snapshotChildren(node);
      return;
    }
    if (TRANSPARENT_TAGS.has(tag)) {
      walkChildren(node, block, walker);
      return;
    }
    const target = block != null ? block : ensureAnon(walker, parent);
    const attrs = {
      href: (_a = node.getAttribute) == null ? void 0 : _a.call(node, "href"),
      title: (_b = node.getAttribute) == null ? void 0 : _b.call(node, "title"),
      target: (_c = node.getAttribute) == null ? void 0 : _c.call(node, "target"),
      rel: (_d = node.getAttribute) == null ? void 0 : _d.call(node, "rel"),
      class: (_e = node.getAttribute) == null ? void 0 : _e.call(node, "class")
    };
    emitToken(walker, target, { kind: "open", tag, attrs });
    walkChildren(node, target, walker);
    emitToken(walker, target, { kind: "close" });
    noteLiveNode(walker, target, node);
  }
  function walkChildren(parent, block, walker) {
    for (let child = parent.firstChild; child; child = child.nextSibling) {
      visitNode(child, parent, block, walker);
    }
  }
  function extractRich(root) {
    const walker = { prefix: "__SP", nextId: 0, blocks: [], anon: null };
    try {
      walker.prefix = choosePrefix(root.textContent || "");
      walkChildren(root, null, walker);
      finalizeAnon(walker);
    } catch (e) {
      walker.blocks.length = 0;
      walker.anon = null;
    }
    let blocks = walker.blocks.filter((block) => isTranslatable(block.text, block.prefix));
    if (!blocks.length) {
      const fallback = String(root.textContent || "").replace(/\s+/g, " ").trim();
      if (!fallback) return { blocks: [], plainText: "" };
      blocks = [
        {
          element: root,
          tag: (root.tagName || "p").toLowerCase(),
          listKind: null,
          parent: null,
          liveNodes: [],
          originalNodes: snapshotChildren(root),
          tokens: /* @__PURE__ */ new Map(),
          parts: [],
          prefix: walker.prefix,
          text: fallback,
          rendered: [],
          translated: null
        }
      ];
    } else if (blocks.length === 1 && blocks[0].element === null) {
      blocks[0].element = root;
      blocks[0].tag = (root.tagName || "p").toLowerCase();
      blocks[0].originalNodes = snapshotChildren(root);
      blocks[0].parent = null;
      blocks[0].liveNodes = [];
    } else {
      for (const block of blocks) {
        if (block.element) block.originalNodes = snapshotChildren(block.element);
      }
    }
    const plainText = blocks.map((block) => stripPlaceholders(block.text)).join("\n\n");
    return { blocks, plainText };
  }
  function mirrorBlockTag(tag) {
    return MIRROR_BLOCK_TAGS.has(String(tag).toUpperCase()) ? String(tag).toLowerCase() : "p";
  }
  function restoreFragment(block, translatedText) {
    const fragment = document.createDocumentFragment();
    const stack = [fragment];
    const source = translatedText || block.text;
    const pattern = tokenPattern(block.prefix);
    let last = 0;
    let match;
    const pushText = (value) => {
      if (value) stack[stack.length - 1].append(document.createTextNode(value));
    };
    while ((match = pattern.exec(source)) !== null) {
      pushText(source.slice(last, match.index));
      last = match.index + match[0].length;
      const desc = block.tokens.get(Number(match[1]));
      if (!desc) continue;
      if (desc.kind === "open") {
        const node = document.createElement(mirrorInlineTag(desc.tag));
        applyInlineAttrs(node, desc);
        stack[stack.length - 1].append(node);
        stack.push(node);
      } else if (desc.kind === "close") {
        if (stack.length > 1) stack.pop();
      } else {
        stack[stack.length - 1].append(desc.node.cloneNode(true));
      }
    }
    pushText(source.slice(last));
    return fragment;
  }
  const ICONS$1 = {
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"/></svg>',
    engine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"/></svg>',
    cursor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 3.75l14.25 7.5-6.75 1.5-2.25 6.75-5.25-15.75z"/></svg>',
    below: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h9M4 10h9M4 14h5M18 5v11m0 0l-3.5-3.5M18 16l3.5-3.5"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M6 6h.008v.008H6V6Z"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 3.75c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125m16.5 3.75c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>',
    chevronUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z"/></svg>',
    backup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>',
    cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3a9 9 0 0 0 0 18h1.2a2.3 2.3 0 0 0 0-4.6h-1a1.9 1.9 0 0 1 0-3.8H17a4 4 0 0 0 4-4A5.6 5.6 0 0 0 15.5 3H12Z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14" cy="7" r="1"/></svg>'
  };
  function getIconSvg(name) {
    return ICONS$1[name] || "";
  }
  let findCounter = 0;
  function resetFindCounter() {
    findCounter = 0;
  }
  function markFind(node, label2) {
    if (!label2) return node;
    findCounter += 1;
    node.dataset.spFind = String(findCounter);
    node.dataset.spLabel = label2;
    return node;
  }
  function markPreview(node, key) {
    if (key) node.dataset.spPreview = key;
    return node;
  }
  function saveChip(reason) {
    const chip2 = el("span", "sp-save-chip", t("panel.appliesOnSave"));
    chip2.title = t(reason);
    return chip2;
  }
  function createSection({ icon, title, previewKey, saveReason }) {
    const section = el("section", "sp-panel__section");
    const caption = el("div", "sp-panel__section-title");
    caption.setAttribute("role", "heading");
    caption.setAttribute("aria-level", "2");
    if (icon && ICONS$1[icon]) {
      const iconHolder = el("span", "sp-panel__section-icon");
      iconHolder.setAttribute("aria-hidden", "true");
      iconHolder.innerHTML = ICONS$1[icon];
      caption.appendChild(iconHolder);
    }
    caption.appendChild(el("span", "", title));
    if (saveReason) caption.appendChild(saveChip(saveReason));
    section.appendChild(caption);
    return markPreview(markFind(section, title), previewKey);
  }
  function createHint(text) {
    return el("p", "sp-hint", text);
  }
  function createField({ label: label2, control, hint, previewKey, saveReason }) {
    const field = el("div", "sp-field");
    if (label2) {
      const row = el("div", "sp-field__label-row");
      row.appendChild(el("span", "sp-field__label", label2));
      if (saveReason) row.appendChild(saveChip(saveReason));
      field.appendChild(row);
    } else if (saveReason) {
      field.appendChild(saveChip(saveReason));
    }
    if (control) {
      if (label2 && control instanceof HTMLSelectElement && !control.getAttribute("aria-label")) {
        control.setAttribute("aria-label", label2);
      }
      field.appendChild(control);
    }
    if (hint) field.appendChild(el("p", "sp-hint", hint));
    return markPreview(markFind(field, label2), previewKey);
  }
  function syncPill(pill, on2) {
    pill.textContent = on2 ? t("common.on") : t("common.off");
    pill.classList.toggle("is-on", on2);
  }
  function buildSwitch(checked, onChange, label2) {
    const switchControl = el("label", "sp-switch");
    const input2 = document.createElement("input");
    input2.type = "checkbox";
    input2.checked = checked;
    if (label2) input2.setAttribute("aria-label", label2);
    input2.addEventListener("change", () => onChange(input2.checked));
    switchControl.append(input2, el("span", "sp-switch__track"), el("span", "sp-switch__label", label2));
    return { root: switchControl, input: input2 };
  }
  function createSwitchRow({ checked, onChange, label: label2, previewKey, saveReason }) {
    const row = el("div", "sp-toggle-row");
    const { root, input: input2 } = buildSwitch(checked, onChange, label2);
    const pill = el("span", "sp-pill", "");
    syncPill(pill, checked);
    input2.addEventListener("change", () => syncPill(pill, input2.checked));
    const meta = el("span", "sp-toggle-row__meta");
    if (saveReason) meta.appendChild(saveChip(saveReason));
    meta.appendChild(pill);
    row.append(root, meta);
    return markPreview(markFind(row, label2), previewKey);
  }
  function createSwitchCell({ checked, onChange, label: label2, previewKey }) {
    return markPreview(markFind(buildSwitch(checked, onChange, label2).root, label2), previewKey);
  }
  function createSelect(options, value, onChange) {
    const select = el("select", "sp-select");
    for (const option of options) {
      const opt = document.createElement("option");
      opt.value = option.value;
      opt.textContent = option.label;
      select.appendChild(opt);
    }
    select.value = value;
    select.addEventListener("change", () => onChange(select.value));
    return select;
  }
  const thumbPlacements = /* @__PURE__ */ new Set();
  let thumbResizeInstalled = false;
  function installThumbResize() {
    if (thumbResizeInstalled) return;
    thumbResizeInstalled = true;
    window.addEventListener("resize", () => {
      for (const placement of thumbPlacements) {
        if (placement.group.isConnected) placement.move();
        else thumbPlacements.delete(placement);
      }
    });
  }
  function positionSegmentedThumb(group) {
    const thumb = group.querySelector(".sp-segmented__thumb");
    const active2 = group.querySelector(".sp-segmented__option--active");
    if (!thumb || !active2) return;
    thumb.style.width = `${active2.offsetWidth}px`;
    thumb.style.transform = `translateX(${active2.offsetLeft - group.scrollLeft}px)`;
  }
  function refreshSegmented(root) {
    eachNode(root.querySelectorAll(".sp-segmented"), (group) => positionSegmentedThumb(group));
  }
  function createSegmented(options, value, onChange) {
    const group = el("div", "sp-segmented");
    group.setAttribute("role", "group");
    const thumb = el("span", "sp-segmented__thumb");
    thumb.setAttribute("aria-hidden", "true");
    const buttons = /* @__PURE__ */ new Map();
    let current2 = value;
    const moveThumb = () => positionSegmentedThumb(group);
    for (const option of options) {
      const button = el("button", "sp-segmented__option");
      button.type = "button";
      button.dataset.value = option.value;
      if (option.icon && ICONS$1[option.icon]) {
        const icon = el("span", "sp-segmented__icon");
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = ICONS$1[option.icon];
        button.appendChild(icon);
      }
      button.appendChild(el("span", "", option.label));
      button.setAttribute("aria-pressed", String(option.value === current2));
      if (option.value === current2) button.classList.add("sp-segmented__option--active");
      button.addEventListener("click", () => {
        if (option.value === current2) return;
        current2 = option.value;
        for (const [optionValue, b] of buttons) {
          const selected = optionValue === current2;
          b.classList.toggle("sp-segmented__option--active", selected);
          b.setAttribute("aria-pressed", String(selected));
        }
        moveThumb();
        onChange(current2);
      });
      buttons.set(option.value, button);
      group.appendChild(button);
    }
    group.appendChild(thumb);
    requestAnimationFrame(moveThumb);
    installThumbResize();
    thumbPlacements.add({ group, move: moveThumb });
    refreshSegmented(group);
    return group;
  }
  function createNumberInput({ value, min = 0, max = 120, step: step2 = 1, onChange }) {
    const input2 = document.createElement("input");
    input2.type = "number";
    input2.className = "sp-select";
    input2.min = String(min);
    input2.max = String(max);
    input2.step = String(step2);
    input2.value = String(value);
    input2.addEventListener("change", () => {
      let next = Math.round(Number(input2.value));
      if (!Number.isFinite(next)) next = min;
      next = Math.min(max, Math.max(min, next));
      input2.value = String(next);
      onChange(next);
    });
    return input2;
  }
  function createTextInput({ value = "", placeholder = "", maxLength = 253, onChange, inputMode = "text", type = "text" }) {
    const input2 = document.createElement("input");
    input2.type = type === "password" ? "password" : "text";
    input2.className = "sp-input";
    input2.value = value != null ? value : "";
    if (placeholder) input2.placeholder = placeholder;
    if (maxLength) input2.maxLength = maxLength;
    if (inputMode && inputMode !== "text") input2.inputMode = inputMode;
    input2.setAttribute("autocomplete", "off");
    input2.setAttribute("spellcheck", "false");
    input2.addEventListener("change", () => onChange(input2.value));
    return input2;
  }
  function createColorField({ value, presets = [], onChange, label: label2 }) {
    const container = el("div", "sp-color-field");
    const native = document.createElement("input");
    native.type = "color";
    native.className = "sp-color-native";
    if (label2) native.setAttribute("aria-label", label2);
    const hex = document.createElement("input");
    hex.type = "text";
    hex.className = "sp-input";
    hex.maxLength = 7;
    hex.setAttribute("autocomplete", "off");
    hex.setAttribute("spellcheck", "false");
    if (label2) hex.setAttribute("aria-label", label2);
    const swatches = [];
    let current2 = normalizeHex(value, "#000000");
    const paint2 = () => {
      native.value = current2;
      hex.value = current2;
      for (const swatch of swatches) {
        swatch.setAttribute("aria-pressed", String(swatch.dataset.color === current2));
      }
    };
    const apply2 = (next, notify2) => {
      const normalized = normalizeHex(next);
      if (!normalized) return false;
      current2 = normalized;
      paint2();
      onChange(current2);
      return true;
    };
    for (const preset of presets) {
      const color = normalizeHex(preset.color);
      if (!color) continue;
      const swatch = el("button", "sp-color-swatch");
      swatch.type = "button";
      swatch.dataset.color = color;
      swatch.style.backgroundColor = color;
      const name = preset.label || preset.id || color;
      swatch.title = name;
      swatch.setAttribute("aria-label", name);
      swatch.setAttribute("aria-pressed", "false");
      swatch.addEventListener("click", () => apply2(color));
      swatches.push(swatch);
      container.appendChild(swatch);
    }
    native.addEventListener("input", () => apply2(native.value));
    hex.addEventListener("change", () => {
      if (!apply2(hex.value)) paint2();
    });
    container.appendChild(native);
    container.appendChild(hex);
    paint2();
    return container;
  }
  function createRange({ value, min = 0, max = 100, step: step2 = 1, suffix = "", onChange, label: label2 }) {
    const container = el("div", "sp-range");
    const input2 = document.createElement("input");
    input2.type = "range";
    input2.min = String(min);
    input2.max = String(max);
    input2.step = String(step2);
    input2.value = String(value);
    if (label2) input2.setAttribute("aria-label", label2);
    const output = el("output", "", `${value}${suffix}`);
    input2.addEventListener("input", () => {
      output.textContent = `${input2.value}${suffix}`;
      onChange(Number(input2.value));
    });
    container.appendChild(input2);
    container.appendChild(output);
    return container;
  }
  function createTimeInput({ value, onChange, label: label2 }) {
    const input2 = document.createElement("input");
    input2.type = "time";
    input2.className = "sp-time";
    input2.value = value != null ? value : "";
    if (label2) input2.setAttribute("aria-label", label2);
    input2.addEventListener("change", () => onChange(input2.value));
    return input2;
  }
  function createButton(labelText, onClick, className = "") {
    const button = el("button", `sp-button ${className}`.trim(), labelText);
    button.type = "button";
    button.addEventListener("click", onClick);
    return button;
  }
  const CACHE_LIST_LIMIT = 100;
  function cacheFillTone(pct) {
    const n = Math.max(0, Math.min(100, Number(pct) || 0));
    if (n >= 90) return "high";
    if (n >= 70) return "mid";
    return "low";
  }
  function formatBytes(n) {
    const bytes = Math.max(0, Number(n) || 0);
    if (bytes < 1024) return `${Math.round(bytes)} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  function truncate(text, maxLength = 90) {
    const value = String(text || "").replace(/\s+/g, " ").trim();
    if (value.length <= maxLength) return value;
    return `${value.slice(0, maxLength - 1).trim()}…`;
  }
  function providerLabel(id) {
    try {
      const provider = getProvider(id);
      if (provider) return t(provider.labelKey);
    } catch (e) {
    }
    return id;
  }
  function buildBadge(stats) {
    const pct = Math.round(stats.totalCount / Math.max(1, stats.limitCount) * 100);
    const badge = el("span", `sp-panel__tab-badge sp-panel__tab-badge--${cacheFillTone(pct)}`, `${pct}%`);
    badge.dataset.spCacheTabBadge = "";
    return badge;
  }
  function buildMeter(stats) {
    const pct = Math.round(stats.totalCount / Math.max(1, stats.limitCount) * 100);
    const tone = cacheFillTone(pct);
    const usedText = t("cache.used", { used: formatBytes(stats.usedBytes), count: stats.totalCount });
    const meter = el("div", "sp-cache-meter");
    meter.dataset.spCacheMeter = "";
    const head = el("div", "sp-cache-meter__head");
    const pctHolder = el("div", `sp-cache-meter__pct sp-cache-meter__pct--${tone}`);
    pctHolder.appendChild(el("span", "sp-cache-meter__pct-value", t("cache.pct", { pct })));
    const usedWrap = el("div", "sp-cache-meter__used-wrap");
    usedWrap.appendChild(el("span", "sp-cache-meter__used", usedText));
    head.append(pctHolder, usedWrap);
    meter.appendChild(head);
    const bar = el("div", "sp-cache-meter__bar");
    bar.setAttribute("role", "img");
    bar.setAttribute("aria-label", usedText);
    const denom = Math.max(stats.limitCount, 1);
    stats.providers.forEach((slot, index) => {
      const width = Math.max(0, Math.min(100, slot.count / denom * 100));
      if (width <= 0) return;
      const seg = el("span", `sp-cache-meter__seg sp-cache-meter__seg--p${index % 3}`);
      seg.style.width = `${width}%`;
      seg.title = `${providerLabel(slot.provider)}: ${formatBytes(slot.bytes)}`;
      bar.appendChild(seg);
    });
    const freeSeg = el("span", "sp-cache-meter__seg sp-cache-meter__seg--free");
    freeSeg.style.width = `${Math.max(0, Math.min(100, stats.freeCount / denom * 100))}%`;
    bar.appendChild(freeSeg);
    meter.appendChild(bar);
    const legend = el("ul", "sp-cache-meter__legend");
    stats.providers.forEach((slot, index) => {
      const row = el("li", "sp-cache-meter__row");
      row.appendChild(el("span", `sp-cache-meter__swatch sp-cache-meter__swatch--p${index % 3}`));
      row.appendChild(el("span", "sp-cache-meter__name", providerLabel(slot.provider)));
      const meta = el("span", "sp-cache-meter__meta");
      meta.appendChild(el("span", "sp-cache-meter__count", t("cache.entries", { count: slot.count })));
      meta.appendChild(el("span", "sp-cache-meter__size", formatBytes(slot.bytes)));
      row.appendChild(meta);
      legend.appendChild(row);
    });
    const freeRow = el("li", "sp-cache-meter__row sp-cache-meter__row--free");
    freeRow.appendChild(el("span", "sp-cache-meter__swatch sp-cache-meter__swatch--free"));
    freeRow.appendChild(el("span", "sp-cache-meter__name", t("cache.free")));
    const freeMeta = el("span", "sp-cache-meter__meta");
    freeMeta.appendChild(el("span", "sp-cache-meter__count", t("cache.entries", { count: stats.freeCount })));
    freeRow.appendChild(freeMeta);
    legend.appendChild(freeRow);
    meter.appendChild(legend);
    return meter;
  }
  function buildList() {
    const list = el("div", "sp-cache-list");
    list.dataset.spCacheList = "";
    const entries = listTranslationCacheEntries();
    if (!entries.length) {
      list.appendChild(el("div", "sp-cache-list__empty", t("cache.listEmpty")));
      return list;
    }
    for (const entry of entries.slice(0, CACHE_LIST_LIMIT)) {
      const item = el("div", "sp-cache-list__item");
      const main = el("div", "sp-cache-list__main");
      const label2 = el("span", "sp-cache-list__label", truncate(stripPlaceholders(entry.source)));
      label2.title = `${providerLabel(entry.provider)} → ${entry.to}`;
      main.appendChild(label2);
      const meta = el("div", "sp-cache-list__meta");
      meta.appendChild(el("span", "", `→ ${entry.to} · ${formatBytes(entry.bytes)}`));
      const remove = el("button", "sp-button sp-button--ghost sp-cache-list__remove", "×");
      remove.type = "button";
      remove.dataset.sp = "cache-remove";
      remove.dataset.spCacheKey = entry.key;
      remove.title = t("cache.removeEntry");
      remove.setAttribute("aria-label", t("cache.removeEntry"));
      meta.appendChild(remove);
      item.append(main, meta);
      list.appendChild(item);
    }
    if (entries.length > CACHE_LIST_LIMIT) {
      list.appendChild(
        el("div", "sp-cache-list__more", t("cache.listMore", { count: entries.length - CACHE_LIST_LIMIT }))
      );
    }
    return list;
  }
  const cacheTab = {
    id: "cache",
    titleKey: "tab.cache",
    icon: "database",
    descKey: "tab.cache.desc",
    group: "system",
    renderInto(pane) {
      const usageSection = createSection({ icon: "database", title: t("cache.usage") });
      const meterSlot = el("div", "sp-cache-meter-slot");
      meterSlot.dataset.spCacheMeter = "";
      usageSection.appendChild(meterSlot);
      pane.appendChild(usageSection);
      const contentsSection = createSection({ icon: "tag", title: t("cache.contents") });
      const collapser = el("div", "sp-cache-collapser");
      const toggle = el("button", "sp-cache-collapser__toggle");
      toggle.type = "button";
      toggle.dataset.sp = "cache-list-toggle";
      toggle.setAttribute("aria-expanded", "false");
      const chevron = el("span", "sp-cache-collapser__chevron", "▸");
      chevron.setAttribute("aria-hidden", "true");
      toggle.append(chevron, el("span", "", t("cache.contents")));
      const count = el("span", "sp-cache-collapser__count", "");
      count.dataset.spCacheListCount = "";
      toggle.appendChild(count);
      collapser.appendChild(toggle);
      const listSlot = el("div", "");
      listSlot.dataset.spCacheList = "";
      collapser.appendChild(listSlot);
      contentsSection.appendChild(collapser);
      pane.appendChild(contentsSection);
      const clearSection = createSection({ icon: "engine", title: t("cache.clear") });
      const row = el("div", "sp-cache-row");
      const clearButton = createButton(t("cache.clear"), () => {
        const stats = getTranslationCacheStats();
        clearTranslationCache();
        const overlay2 = document.getElementById("sp-settings-dock");
        const status2 = overlay2 == null ? void 0 : overlay2.querySelector("[data-sp-cache-status]");
        if (status2) {
          status2.textContent = stats.totalCount > 0 ? t("cache.cleared", { count: stats.totalCount }) : t("cache.empty");
        }
        if (overlay2) paintCachePane(overlay2);
      }, "sp-button--danger");
      clearButton.dataset.sp = "cache-clear";
      row.appendChild(clearButton);
      clearSection.appendChild(row);
      clearSection.appendChild(createHint(t("cache.clearHint")));
      const status = el("p", "sp-cache-status", "");
      status.dataset.spCacheStatus = "";
      status.setAttribute("aria-live", "polite");
      clearSection.appendChild(status);
      pane.appendChild(clearSection);
    }
  };
  function paintCachePane(root, { removeKey } = {}) {
    var _a, _b, _c, _d, _e, _f, _g;
    if (removeKey) {
      if (removeTranslationCacheEntry(removeKey)) persistCacheNow();
      const status = (_a = root.querySelector) == null ? void 0 : _a.call(root, "[data-sp-cache-status]");
      if (status) status.textContent = t("cache.cleared", { count: 1 });
    }
    const stats = getTranslationCacheStats();
    const meterSlot = (_b = root.querySelector) == null ? void 0 : _b.call(root, "[data-sp-cache-meter]");
    if (meterSlot) meterSlot.replaceWith(buildMeter(stats));
    const listSlot = (_c = root.querySelector) == null ? void 0 : _c.call(root, "[data-sp-cache-list]");
    if (listSlot) {
      const expanded = ((_e = (_d = root.querySelector) == null ? void 0 : _d.call(root, '[data-sp="cache-list-toggle"]')) == null ? void 0 : _e.getAttribute("aria-expanded")) === "true";
      const list = buildList();
      list.hidden = !expanded;
      listSlot.replaceWith(list);
    }
    const badge = (_f = root.querySelector) == null ? void 0 : _f.call(root, "[data-sp-cache-tab-badge]");
    if (badge) badge.replaceWith(buildBadge(stats));
    const countEl = (_g = root.querySelector) == null ? void 0 : _g.call(root, "[data-sp-cache-list-count]");
    if (countEl) countEl.textContent = t("cache.entries", { count: stats.totalCount });
  }
  let openSettle = null;
  function settleOpen(value) {
    if (openSettle) {
      const settle = openSettle;
      openSettle = null;
      settle(value);
    }
  }
  function confirmDialog({
    title,
    message = "",
    confirmLabel,
    cancelLabel = t("common.cancel"),
    tone = "danger"
  } = {}) {
    settleOpen(false);
    return new Promise((resolve) => {
      openSettle = resolve;
      const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const overlay2 = el("div", "sp-confirm-overlay");
      overlay2.setAttribute("role", "presentation");
      const dialog = el("div", "sp-confirm");
      dialog.setAttribute("role", "alertdialog");
      dialog.setAttribute("aria-modal", "true");
      if (title) dialog.setAttribute("aria-label", title);
      if (title) dialog.appendChild(el("div", "sp-confirm__title", title));
      if (message) dialog.appendChild(el("div", "sp-confirm__message", message));
      const actions = el("div", "sp-confirm__actions");
      const cancelButton = createButton(cancelLabel, () => close2(false), "sp-button--ghost");
      const confirmButton = createButton(
        confirmLabel,
        () => close2(true),
        tone === "primary" ? "" : "sp-button--danger"
      );
      actions.append(cancelButton, confirmButton);
      dialog.appendChild(actions);
      overlay2.appendChild(dialog);
      document.body.appendChild(overlay2);
      function close2(value) {
        var _a;
        document.removeEventListener("keydown", onKeyDown2, true);
        overlay2.remove();
        if (openSettle) {
          openSettle = null;
          resolve(value);
        }
        (_a = previouslyFocused == null ? void 0 : previouslyFocused.focus) == null ? void 0 : _a.call(previouslyFocused);
      }
      function onKeyDown2(event) {
        if (event.key === "Escape") {
          event.stopPropagation();
          close2(false);
        }
      }
      overlay2.addEventListener("click", (event) => {
        if (event.target === overlay2) close2(false);
      });
      document.addEventListener("keydown", onKeyDown2, true);
      (tone === "danger" ? cancelButton : confirmButton).focus();
    });
  }
  const MAX_VISIBLE = 3;
  const DEFAULT_DURATION = 5e3;
  const ICONS = {
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"/></svg>',
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/></svg>',
    error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
  };
  const ACTION_TONES = {
    primary: "sp-toast__action",
    ghost: "sp-toast__action sp-toast__action--ghost",
    danger: "sp-toast__action sp-toast__action--danger"
  };
  let toastSeq = 0;
  const visible = /* @__PURE__ */ new Map();
  function getToastSettings() {
    var _a;
    try {
      return (_a = getSettings().toasts) != null ? _a : null;
    } catch (e) {
      return null;
    }
  }
  function ensureContainer() {
    var _a;
    let container = document.querySelector(".sp-toasts");
    if (!container) {
      container = el("div", "sp-toasts");
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    container.classList.remove(
      "sp-toasts--top-right",
      "sp-toasts--top-left",
      "sp-toasts--bottom-left"
    );
    const position = (_a = getToastSettings()) == null ? void 0 : _a.position;
    if (position && position !== "bottom-right") container.classList.add(`sp-toasts--${position}`);
    return container;
  }
  function buildToast(options) {
    var _a, _b, _c;
    const {
      type = "info",
      icon = type,
      title = "",
      message = "",
      duration = DEFAULT_DURATION,
      onClick,
      actions = []
    } = options;
    const node = el("div", `sp-toast sp-toast--${type}`);
    node.setAttribute("role", type === "error" ? "alert" : "status");
    if (onClick) {
      node.classList.add("sp-toast--clickable");
      node.addEventListener("click", (event) => {
        if (event.target.closest("button")) return;
        onClick();
      });
    }
    const iconHolder = el("span", `sp-toast__icon sp-toast__icon--${type}`);
    iconHolder.setAttribute("aria-hidden", "true");
    iconHolder.innerHTML = (_b = (_a = ICONS[icon]) != null ? _a : ICONS[type]) != null ? _b : ICONS.info;
    node.appendChild(iconHolder);
    const body = el("div", "sp-toast__body");
    const titleNode = el("div", "sp-toast__title", title);
    body.appendChild(titleNode);
    const messageNode = el("div", "sp-toast__message", message);
    if (!message) messageNode.hidden = true;
    body.appendChild(messageNode);
    const actionRow = el("div", "sp-toast__actions");
    let hasActions = false;
    for (const action of actions) {
      if (!(action == null ? void 0 : action.label) || typeof action.onClick !== "function") continue;
      hasActions = true;
      const button = el("button", (_c = ACTION_TONES[action.tone]) != null ? _c : ACTION_TONES.primary, action.label);
      button.type = "button";
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        action.onClick();
      });
      actionRow.appendChild(button);
    }
    if (hasActions) {
      actionRow.hidden = false;
      body.appendChild(actionRow);
    }
    node.appendChild(body);
    const closeButton = el("button", "sp-toast__close", "×");
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "×");
    node.appendChild(closeButton);
    if (duration > 0) {
      const progress = el("div", "sp-toast__progress");
      const bar = el("span", "");
      bar.style.animationDuration = `${duration}ms`;
      progress.appendChild(bar);
      node.appendChild(progress);
    }
    return { node, titleNode, messageNode };
  }
  function showToast(options = {}) {
    var _a, _b, _c;
    const toastSettings = getToastSettings();
    if (toastSettings && toastSettings.enabled === false) {
      return { id: `sp-toast-off-${++toastSeq}`, dismiss() {
      }, update() {
      }, touch() {
      } };
    }
    const effective = {
      ...options,
      duration: (_b = (_a = options.duration) != null ? _a : toastSettings == null ? void 0 : toastSettings.duration) != null ? _b : DEFAULT_DURATION
    };
    const key = effective.key;
    const existing = key ? visible.get(key) : null;
    if (existing) {
      existing.update({ title: effective.title, message: effective.message });
      existing.touch();
      return existing.handle;
    }
    const container = ensureContainer();
    const overflow = container.children.length - MAX_VISIBLE + 1;
    if (overflow > 0) {
      const evict = new CustomEvent("sp-toast-evict");
      toArray(container.children).slice(0, overflow).forEach((child) => {
        child.dispatchEvent(evict);
      });
    }
    const id = `sp-toast-${++toastSeq}`;
    const { node, titleNode, messageNode } = buildToast(effective);
    node.dataset.spToast = id;
    const duration = (_c = effective.duration) != null ? _c : DEFAULT_DURATION;
    let timer2 = null;
    let remaining = duration;
    let startedAt = 0;
    let dismissed = false;
    const record = { node, key };
    const handle = {
      id,
      dismiss: () => dismiss(),
      update: ({ title, message }) => {
        if (title !== void 0) titleNode.textContent = title;
        if (message !== void 0) {
          messageNode.textContent = message;
          messageNode.hidden = !message;
        }
      },
      touch: () => {
        if (duration <= 0 || dismissed) return;
        clearTimeout(timer2);
        remaining = duration;
        restartProgress();
        arm();
      }
    };
    function restartProgress() {
      const bar = node.querySelector(".sp-toast__progress span");
      if (!bar) return;
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
    }
    function arm() {
      if (duration <= 0 || dismissed) return;
      startedAt = Date.now();
      timer2 = setTimeout(() => dismiss(), remaining);
    }
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      clearTimeout(timer2);
      if (key) visible.delete(key);
      node.classList.add("sp-toast--leaving");
      setTimeout(() => node.remove(), 180);
    }
    node.querySelector(".sp-toast__close").addEventListener("click", (event) => {
      event.stopPropagation();
      dismiss();
    });
    node.addEventListener("sp-toast-evict", () => dismiss());
    if (duration > 0) {
      node.addEventListener("mouseenter", () => {
        clearTimeout(timer2);
        remaining = Math.max(0, remaining - (Date.now() - startedAt));
      });
      node.addEventListener("mouseleave", arm);
    }
    container.appendChild(node);
    if (key) visible.set(key, { ...record, ...handle });
    arm();
    return handle;
  }
  const DOCK_MIN = 360;
  const DOCK_MAX = 800;
  const DOCK_DEFAULT = 620;
  const DOCK_COMPACT = 470;
  const DOCK_GAP = 16;
  const DOCK_PAGE_MIN = 760;
  const DOCK_FULL = DOCK_MIN + DOCK_GAP + DOCK_PAGE_MIN;
  function normalizeViewport(viewport, fallback) {
    const value = Number(viewport);
    return Number.isFinite(value) && value > 0 ? value : fallback;
  }
  function clampDockWidth(wanted, viewport) {
    const viewportWidth = normalizeViewport(viewport, 1920);
    const requested = Number(wanted) > 0 ? Number(wanted) : DOCK_DEFAULT;
    const available = viewportWidth - DOCK_GAP - DOCK_PAGE_MIN;
    return Math.max(DOCK_MIN, Math.min(requested, DOCK_MAX, available));
  }
  function dockOffset(width, viewport) {
    const viewportWidth = normalizeViewport(viewport, 0);
    if (!viewportWidth || isFullDock(viewportWidth)) return 0;
    return clampDockWidth(width, viewportWidth) + DOCK_GAP;
  }
  function isFullDock(viewport) {
    return normalizeViewport(viewport, 1920) < DOCK_FULL;
  }
  function isCompactDock(width, viewport) {
    const dockWidth = Number(width) > 0 ? Number(width) : DOCK_DEFAULT;
    return dockWidth < DOCK_COMPACT || isFullDock(viewport);
  }
  const PREVIEW_ON_SAVE = [
    "translation.provider",
    "translation.targetLanguage",
    "prices.enabled",
    "prices.autoLoad",
    "prices.regions",
    "prices.convertTo",
    "prices.fxTtl",
    "dlc.enabled",
    "region"
  ];
  function clone$1(value) {
    return JSON.parse(JSON.stringify(value));
  }
  function readPath(source, path) {
    return path.split(".").reduce(
      (value, key) => value && typeof value === "object" ? value[key] : void 0,
      source
    );
  }
  function writePath(target, path, value) {
    const keys = path.split(".");
    const last = keys.pop();
    let cursor = target;
    for (const key of keys) {
      if (!cursor[key] || typeof cursor[key] !== "object") cursor[key] = {};
      cursor = cursor[key];
    }
    cursor[last] = clone$1(value);
  }
  function applySafePreview(draft2, baseline2) {
    const safe = clone$1(draft2);
    for (const path of PREVIEW_ON_SAVE) {
      const value = readPath(baseline2, path);
      if (value === void 0) continue;
      if (path.includes(".")) writePath(safe, path, value);
      else safe[path] = clone$1(value);
    }
    return safe;
  }
  function changedSections(next, prev) {
    return Object.keys(next).filter(
      (key) => JSON.stringify(next[key]) !== JSON.stringify(prev == null ? void 0 : prev[key])
    );
  }
  const DARK_TEXT = "#c7d5e0";
  const LIGHT_TEXT = "#24313f";
  const WHITE = "#ffffff";
  const INK = "#0f1419";
  function accentRoles(accent, surface, accentChanged) {
    const soft = mixHex(accent, WHITE, 0.14);
    const deep = mixHex(accent, "#000000", 0.25);
    const derivedInk = accentChanged || isLight(surface);
    const onAccent = derivedInk ? bestTextColor(mixHex(soft, deep, 0.5), [WHITE, INK], 3) : WHITE;
    return {
      accent,
      accentSoft: soft,
      accentDeep: deep,
      accentTint: rgba(accent, 0.12),
      accentTintStrong: rgba(accent, 0.2),
      accentBorder: rgba(accent, 0.4),
      accentRing: rgba(accent, 0.28),
      accentGlow: rgba(accent, 0.55),
      accentInk: ensureContrast(accent, mixHex(surface, accent, 0.12), 4.5),
      onAccent,
      buttonTextShadow: onAccent === WHITE ? "0 1px 1px rgba(0,0,0,.3)" : "none"
    };
  }
  function statusRoles({ success, success2, danger, danger2 }) {
    return {
      onSuccess: bestTextColor(mixHex(success, success2, 0.5), [WHITE, INK], 3),
      onDanger: bestTextColor(mixHex(danger, danger2, 0.5), [WHITE, INK], 3)
    };
  }
  function createBase(theme, values) {
    const { accent = DEFAULT_ACCENT, bg1 } = values;
    return {
      theme,
      background: "theme",
      customSurface: false,
      lightSurface: theme === "light",
      accentChanged: false,
      ...values,
      ...accentRoles(accent, bg1, false),
      ...statusRoles(values)
    };
  }
  const THEME_BASE = {
    dark: createBase("dark", {
      accent: DEFAULT_ACCENT,
      bg1: "#1b2838",
      bg2: "#16202d",
      bgDeep: "#0e141b",
      wash: rgba("#000000", 0.22),
      washStrong: rgba("#000000", 0.35),
      well: rgba("#000000", 0.25),
      wellStrong: rgba("#080d15", 0.62),
      highlight: rgba(WHITE, 0.04),
      hover: rgba(WHITE, 0.05),
      text: DARK_TEXT,
      textStrong: WHITE,
      textMuted: "#8f98a0",
      textInverse: "#1b2838",
      field: "#316282",
      fieldActive: "#3d7a9c",
      fieldText: WHITE,
      success: "#a4d007",
      successSoft: rgba("#a4d007", 0.14),
      successBorder: rgba("#a4d007", 0.35),
      success2: "#53760d",
      successPillBg: "#1b3708",
      successPillFg: "#d7e69a",
      successGlow: rgba("#beee11", 0.35),
      warning: "#e5b04a",
      warningSoft: rgba("#e5b04a", 0.14),
      warningBorder: rgba("#e5b04a", 0.35),
      warningGlow: rgba("#e5b04a", 0.4),
      danger: "#d94126",
      dangerSoft: rgba("#f1a3a3", 0.14),
      dangerBorder: rgba("#f1a3a3", 0.35),
      danger1: "#c45c5c",
      danger2: "#8a3030",
      dangerInk: "#f1a3a3",
      discountBg: "#4c6b22",
      discountFg: "#beee11",
      border: "#000000",
      line: rgba(WHITE, 0.1),
      shadowSoft: rgba("#000000", 0.45),
      shadowStrong: rgba("#000000", 0.65),
      scrim: rgba("#000000", 0.72),
      scrimStrong: rgba("#000000", 0.9),
      glassBg: rgba("#1b2838", 0.72),
      glassBlur: "14px",
      ghost1: "#3d4450",
      ghost2: "#2c313a"
    }),
    light: createBase("light", {
      accent: DEFAULT_ACCENT,
      bg1: "#f7f9fb",
      bg2: "#e9eef4",
      bgDeep: "#dde5ee",
      wash: rgba("#000000", 0.05),
      washStrong: rgba("#000000", 0.09),
      well: rgba("#000000", 0.06),
      wellStrong: rgba("#000000", 0.1),
      highlight: rgba(WHITE, 0.65),
      hover: rgba("#000000", 0.05),
      text: LIGHT_TEXT,
      textStrong: INK,
      textMuted: "#5b6a7a",
      textInverse: WHITE,
      field: "#d8e6f2",
      fieldActive: "#c9dff2",
      fieldText: "#10202e",
      success: "#3f6b00",
      successSoft: rgba("#3f6b00", 0.12),
      successBorder: rgba("#3f6b00", 0.35),
      success2: "#2f5200",
      successPillBg: "#dff0c0",
      successPillFg: "#2f5200",
      successGlow: rgba("#3f6b00", 0.3),
      warning: "#8a5a00",
      warningSoft: rgba("#8a5a00", 0.12),
      warningBorder: rgba("#8a5a00", 0.35),
      warningGlow: rgba("#8a5a00", 0.3),
      danger: "#a5261a",
      dangerSoft: rgba("#a5261a", 0.12),
      dangerBorder: rgba("#a5261a", 0.35),
      danger1: "#a5261a",
      danger2: "#7d1c13",
      dangerInk: "#a5261a",
      discountBg: "#4c6b22",
      discountFg: "#beee11",
      border: "#000000",
      line: rgba("#000000", 0.12),
      shadowSoft: rgba("#000000", 0.25),
      shadowStrong: rgba("#000000", 0.4),
      scrim: rgba("#000000", 0.55),
      scrimStrong: rgba("#000000", 0.8),
      glassBg: rgba("#f7f9fb", 0.78),
      glassBlur: "14px",
      ghost1: "#c3ccd6",
      ghost2: "#aab6c2"
    })
  };
  function basePalette(theme, live = {}) {
    var _a;
    const base = (_a = THEME_BASE[theme]) != null ? _a : THEME_BASE.dark;
    return { ...base, ...live, theme: base.theme };
  }
  function customSurfaceRoles(canvas, accent) {
    const light = isLight(canvas);
    const statusBase = light ? THEME_BASE.light : THEME_BASE.dark;
    const text = bestTextColor(canvas, light ? [LIGHT_TEXT, DARK_TEXT] : [DARK_TEXT, LIGHT_TEXT], 4.5);
    const textStrong = bestTextColor(canvas, light ? [INK, WHITE] : [WHITE, INK], 7);
    const textMuted = ensureContrast(mixHex(text, canvas, 0.28), canvas, 4.5);
    const field = mixHex(canvas, accent, light ? 0.16 : 0.22);
    const fieldActive = mixHex(canvas, accent, light ? 0.24 : 0.32);
    const success = ensureContrast(statusBase.success, canvas, 4.5);
    const warning = ensureContrast(statusBase.warning, canvas, 4.5);
    const danger = ensureContrast(statusBase.danger, canvas, 4.5);
    const successPillBg = mixHex(canvas, success, light ? 0.12 : 0.25);
    return {
      bg2: mixHex(canvas, "#000000", 0.06),
      bgDeep: mixHex(canvas, "#000000", 0.12),
      wash: rgba("#000000", light ? 0.05 : 0.22),
      washStrong: rgba("#000000", light ? 0.09 : 0.35),
      well: rgba("#000000", light ? 0.06 : 0.25),
      wellStrong: rgba("#000000", light ? 0.1 : 0.4),
      highlight: rgba(WHITE, light ? 0.65 : 0.04),
      hover: rgba(light ? "#000000" : WHITE, 0.05),
      text,
      textStrong,
      textMuted,
      textInverse: light ? WHITE : "#1b2838",
      field,
      fieldActive,
      fieldText: bestTextColor(field, [WHITE, INK], 4.5),
      success,
      successSoft: rgba(success, 0.14),
      successBorder: rgba(success, 0.35),
      success2: ensureContrast(statusBase.success2, canvas, 3),
      successPillBg,
      successPillFg: bestTextColor(successPillBg, [WHITE, INK], 4.5),
      successGlow: rgba(success, 0.35),
      warning,
      warningSoft: rgba(warning, 0.14),
      warningBorder: rgba(warning, 0.35),
      warningGlow: rgba(warning, 0.35),
      danger,
      dangerSoft: rgba(danger, 0.14),
      dangerBorder: rgba(danger, 0.35),
      danger1: ensureContrast(statusBase.danger1, canvas, 4.5),
      danger2: ensureContrast(statusBase.danger2, canvas, 4.5),
      dangerInk: ensureContrast(statusBase.dangerInk, canvas, 4.5),
      border: "#000000",
      line: rgba(light ? "#000000" : WHITE, light ? 0.12 : 0.1),
      shadowSoft: (light ? THEME_BASE.light : THEME_BASE.dark).shadowSoft,
      shadowStrong: (light ? THEME_BASE.light : THEME_BASE.dark).shadowStrong,
      scrim: (light ? THEME_BASE.light : THEME_BASE.dark).scrim,
      scrimStrong: (light ? THEME_BASE.light : THEME_BASE.dark).scrimStrong,
      glassBg: rgba(canvas, 0.78),
      ghost1: light ? THEME_BASE.light.ghost1 : THEME_BASE.dark.ghost1,
      ghost2: light ? THEME_BASE.light.ghost2 : THEME_BASE.dark.ghost2
    };
  }
  function derivePalette({
    theme,
    base,
    accent,
    background,
    backgroundCustom
  } = {}) {
    var _a, _b, _c, _d;
    const source = (_a = base != null ? base : THEME_BASE[theme]) != null ? _a : THEME_BASE.dark;
    const resolvedTheme = theme != null ? theme : source.theme;
    const themeBase = (_b = THEME_BASE[resolvedTheme]) != null ? _b : THEME_BASE.dark;
    const requestedAccent = (_c = normalizeHex(accent, source.accent)) != null ? _c : source.accent;
    const mode = APPEARANCE_BACKGROUNDS.includes(background) ? background : "theme";
    const accentChanged = requestedAccent !== themeBase.accent;
    const palette = {
      ...source,
      theme: resolvedTheme,
      background: mode,
      accent: requestedAccent,
      customSurface: mode !== "theme",
      accentChanged
    };
    if (mode === "tint") {
      palette.bg1 = mixHex(source.bg1, requestedAccent, 0.12);
      palette.bg2 = mixHex(source.bg2, requestedAccent, 0.12);
      palette.bgDeep = mixHex(source.bgDeep, requestedAccent, 0.12);
      palette.lightSurface = isLight(palette.bg1);
      palette.glassBg = rgba(palette.bg1, 0.78);
    } else if (mode === "custom") {
      const canvas = (_d = normalizeHex(backgroundCustom, source.bg1)) != null ? _d : source.bg1;
      palette.bg1 = canvas;
      palette.lightSurface = isLight(canvas);
      Object.assign(palette, customSurfaceRoles(canvas, requestedAccent));
    }
    Object.assign(palette, accentRoles(requestedAccent, palette.bg1, accentChanged));
    Object.assign(palette, statusRoles(palette));
    return palette;
  }
  function skinProfile({ background, backgroundCustom } = {}) {
    if (background === "tint") return { background: "tint" };
    if (background === "custom" && !isLight(normalizeHex(backgroundCustom, "#1b2838"))) {
      return { background: "custom", backgroundCustom };
    }
    return { background: "theme" };
  }
  const TOKEN_NAMES = {
    accent: "accent",
    accentSoft: "accent-soft",
    accentDeep: "accent-deep",
    accentTint: "accent-tint",
    accentTintStrong: "accent-tint-strong",
    accentBorder: "accent-border",
    accentRing: "accent-ring",
    accentGlow: "accent-glow",
    accentInk: "accent-ink",
    onAccent: "on-accent",
    buttonTextShadow: "button-text-shadow",
    bg1: "bg-1",
    bg2: "bg-2",
    bgDeep: "bg-deep",
    wash: "wash",
    washStrong: "wash-strong",
    well: "well",
    wellStrong: "well-strong",
    highlight: "highlight",
    hover: "hover",
    text: "text",
    textStrong: "text-strong",
    textMuted: "text-muted",
    textInverse: "text-inverse",
    field: "field",
    fieldActive: "field-active",
    fieldText: "field-text",
    success: "success",
    successSoft: "success-soft",
    successBorder: "success-border",
    success2: "success-2",
    successPillBg: "success-pill-bg",
    successPillFg: "success-pill-fg",
    successGlow: "success-glow",
    onSuccess: "on-success",
    warning: "warning",
    warningSoft: "warning-soft",
    warningBorder: "warning-border",
    warningGlow: "warning-glow",
    danger: "danger",
    dangerSoft: "danger-soft",
    dangerBorder: "danger-border",
    danger1: "danger-1",
    danger2: "danger-2",
    dangerInk: "danger-ink",
    onDanger: "on-danger",
    discountBg: "discount-bg",
    discountFg: "discount-fg",
    border: "border",
    line: "line",
    shadowSoft: "shadow-soft",
    shadowStrong: "shadow-strong",
    scrim: "scrim",
    scrimStrong: "scrim-strong",
    glassBg: "glass-bg",
    glassBlur: "glass-blur",
    ghost1: "ghost-1",
    ghost2: "ghost-2"
  };
  const ACCENT_KEYS = [
    "accent",
    "accentSoft",
    "accentDeep",
    "accentTint",
    "accentTintStrong",
    "accentBorder",
    "accentRing",
    "accentGlow",
    "accentInk",
    "onAccent",
    "buttonTextShadow"
  ];
  const SURFACE_KEYS = Object.keys(TOKEN_NAMES).filter((key) => !ACCENT_KEYS.includes(key));
  function tokenLines(palette, keys, prefix = "") {
    return keys.filter((key) => palette[key] != null && palette[key] !== "").map((key) => {
      var _a;
      return `--sp-${prefix}${(_a = TOKEN_NAMES[key]) != null ? _a : key}: ${palette[key]} !important;`;
    });
  }
  function buildAppearanceCss(palette, { font, skin } = {}) {
    const lines = [];
    if (palette.accentChanged || palette.customSurface || palette.theme === "light") {
      lines.push(...tokenLines(palette, ACCENT_KEYS));
    }
    if (palette.customSurface || palette.theme === "light") {
      lines.push(...tokenLines(palette, SURFACE_KEYS));
    }
    if (font) lines.push(`--sp-font: ${font} !important;`);
    if (skin) {
      lines.push(...tokenLines(skin, ACCENT_KEYS, "skin-"));
      lines.push(...tokenLines(skin, SURFACE_KEYS, "skin-"));
    }
    if (lines.length === 0) return "";
    return `:root {
${lines.map((line2) => `  ${line2}`).join("\n")}
}`;
  }
  const ACCENT_PRESETS = [
    { id: "steam", color: DEFAULT_ACCENT },
    { id: "green", color: "#a4d007" },
    { id: "teal", color: "#00b8d4" },
    { id: "orange", color: "#e5a00d" },
    { id: "red", color: "#d94126" },
    { id: "pink", color: "#e06c9f" },
    { id: "violet", color: "#8b5cf6" },
    { id: "slate", color: "#7a8b99" },
    { id: "sand", color: "#c9a227" }
  ].map((preset) => ({ ...preset, color: normalizeHex(preset.color, DEFAULT_ACCENT) }));
  const DEFAULT_FONT_STACK = '"Motiva Sans", Arial, Helvetica, sans-serif';
  const FONT_STACKS = {
    default: DEFAULT_FONT_STACK,
    system: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    mono: 'Consolas, "Courier New", monospace'
  };
  const STYLE_ID = "sp-appearance-style";
  const SITE_STYLE_ID = "sp-steam-skin-style";
  const NIGHT_OVERLAY_ID = "sp-night-overlay";
  const THEME_ATTR = "data-sp-theme";
  const GLASS_ATTR = "data-sp-glass";
  const REDUCE_MOTION_ATTR = "data-sp-reduce-motion";
  const FONT_ATTR = "data-sp-font";
  const SITE_FONT_ATTR = "data-sp-site-font";
  const SKIN_ATTR = "data-sp-skin";
  const SCHEME_ATTR = "data-sp-scheme";
  const NIGHT_ATTR = "data-sp-night";
  const FONT_PATTERN = /^[a-zA-Z0-9\s,'"_-]+$/;
  function isValidFont(value) {
    if (typeof value !== "string") return false;
    const trimmed = value.trim();
    return trimmed.length > 0 && trimmed.length <= APPEARANCE_FONT_MAX && FONT_PATTERN.test(trimmed);
  }
  function resolveFont(font, custom) {
    var _a;
    if (font === "custom" && isValidFont(custom)) return custom.trim();
    return (_a = FONT_STACKS[font]) != null ? _a : DEFAULT_FONT_STACK;
  }
  const NIGHT_MAX = APPEARANCE_MAX_STRENGTH;
  const DIM_COLOR = "#000000";
  const BLUE_LIGHT_COLOR = "#ff9d3d";
  const TIME_PATTERN = /^([01]?\d|2[0-3]):([0-5]\d)$/;
  function parseTime(value) {
    if (typeof value !== "string") return null;
    const match = TIME_PATTERN.exec(value.trim());
    if (!match) return null;
    return Number(match[1]) * 60 + Number(match[2]);
  }
  function clampStrength(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return 0;
    return Math.min(NIGHT_MAX, Math.max(0, Math.round(number)));
  }
  function nightActive({
    schedule = "off",
    from = "22:00",
    to = "07:00",
    now = /* @__PURE__ */ new Date(),
    systemDark = false
  } = {}) {
    if (schedule === "system") return Boolean(systemDark);
    if (schedule !== "fixed") return true;
    const start = parseTime(from);
    const end = parseTime(to);
    if (start == null || end == null || start === end) return false;
    const minutes = now.getHours() * 60 + now.getMinutes();
    return start < end ? minutes >= start && minutes < end : minutes >= start || minutes < end;
  }
  function nightLayers({ dim = 0, blueLight = 0 } = {}) {
    const dimStrength = clampStrength(dim);
    const blueStrength = clampStrength(blueLight);
    return {
      dim: dimStrength > 0 ? { color: DIM_COLOR, opacity: dimStrength / 100 } : null,
      blueLight: blueStrength > 0 ? { color: BLUE_LIGHT_COLOR, opacity: blueStrength / 200 } : null
    };
  }
  function hasNightLayers(layers) {
    return Boolean((layers == null ? void 0 : layers.dim) || (layers == null ? void 0 : layers.blueLight));
  }
  function applyHighlight(targets2, key) {
    for (const parts2 of targets2.values()) {
      for (const part of parts2) part.classList.remove("is-highlighted");
    }
    for (const part of targets2.get(key) || []) part.classList.add("is-highlighted");
  }
  function pageTheme() {
    try {
      const match = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(
        getComputedStyle(document.documentElement).backgroundColor || ""
      );
      if (!match) return "dark";
      const luma = (0.299 * Number(match[1]) + 0.587 * Number(match[2]) + 0.114 * Number(match[3])) / 255;
      return luma > 0.6 ? "light" : "dark";
    } catch (e) {
      return "dark";
    }
  }
  function buildLine(width) {
    const line2 = el("span", "sp-preview__line");
    line2.style.width = width;
    return line2;
  }
  function createAppearancePreview() {
    const node = el("div", "sp-preview sp-preview--appearance");
    node.setAttribute("aria-hidden", "true");
    const stage = el("div", "sp-preview__stage");
    const storeLabel = el("span", "sp-preview__appearance-store-label");
    const storeBar = el("div", "sp-preview__store-bar sp-preview__appearance-bar");
    const nav = el("span", "sp-preview__store-nav");
    nav.append(el("i"), el("i"), el("i"));
    storeBar.append(el("span", "sp-preview__store-brand"), nav, el("span", "sp-preview__store-account"));
    const store = el("div", "sp-preview__appearance-store");
    store.append(storeBar, storeLabel);
    const cards = el("div", "sp-preview__appearance-cards");
    const purchase = el("div", "sp-preview__appearance-card");
    const purchaseHead = el("div", "sp-preview__appearance-head");
    const purchaseTitle = el("span", "sp-preview__appearance-title");
    const price = el("span", "sp-preview__appearance-price", "-50%");
    purchaseHead.append(purchaseTitle, price);
    const purchaseButton = el("span", "sp-preview__appearance-btn");
    const purchaseMeta = el("span", "sp-preview__appearance-meta");
    purchaseMeta.append(buildLine("64%"), buildLine("42%"));
    purchase.append(purchaseHead, purchaseButton, purchaseMeta);
    const review = el("div", "sp-preview__appearance-card");
    const reviewHead = el("div", "sp-preview__appearance-head");
    const reviewTitle = el("span", "sp-preview__appearance-title");
    const thumb = el("span", "sp-preview__appearance-thumb");
    reviewHead.append(reviewTitle, thumb);
    const reviewMeta = el("span", "sp-preview__appearance-meta");
    reviewMeta.append(buildLine("88%"), buildLine("70%"), buildLine("54%"));
    review.append(reviewHead, reviewMeta);
    cards.append(purchase, review);
    const dock = el("div", "sp-preview__panel sp-preview__appearance-dock");
    const rail = el("div", "sp-preview__rail");
    rail.append(el("i", "is-active"), el("i"), el("i"));
    const dockBody = el("div", "sp-preview__panel-body");
    const dockLabel = el("span", "sp-preview__label");
    const dockSelect = el("span", "sp-preview__select");
    const dockField = el("span", "sp-preview__appearance-field");
    dockBody.append(dockLabel, dockSelect, dockField);
    dock.append(rail, dockBody);
    const body = el("div", "sp-preview__appearance-body");
    body.append(store, cards);
    const dimLayer2 = el("span", "sp-preview__appearance-layer");
    const blueLayer2 = el("span", "sp-preview__appearance-layer");
    const offNote = el("span", "sp-preview__note sp-preview__appearance-tag");
    const nightTag = el("span", "sp-preview__appearance-night");
    stage.append(body, dock, dimLayer2, blueLayer2, offNote, nightTag);
    node.appendChild(stage);
    const targets2 = /* @__PURE__ */ new Map([
      ["enabled", [stage, offNote]],
      ["theme", [stage]],
      ["siteSkin", [storeBar]],
      ["accent", [purchaseButton, dockSelect, dockField]],
      ["background", [stage]],
      ["backgroundCustom", [stage]],
      ["font", [storeLabel, dock]],
      ["fontCustom", [storeLabel, dock]],
      ["siteFont", [storeLabel]],
      ["glass", [dock]],
      ["reduceMotion", [purchaseButton]],
      ["dim", [dimLayer2]],
      ["blueLight", [blueLayer2]],
      ["nightSchedule", [nightTag]],
      ["nightFrom", [nightTag]],
      ["nightTo", [nightTag]]
    ]);
    function paintLayer2(layer, value) {
      layer.hidden = !value;
      if (!value) return;
      layer.style.backgroundColor = value.color;
      layer.style.opacity = String(value.opacity);
    }
    function update(draft2) {
      const a = draft2.appearance || {};
      const theme = a.theme === "light" || a.theme === "dark" ? a.theme : pageTheme();
      const palette = derivePalette({
        theme,
        accent: a.accent,
        background: a.background,
        backgroundCustom: a.backgroundCustom
      });
      for (const [role, name] of Object.entries(TOKEN_NAMES)) {
        const value = palette[role];
        if (value == null || value === "") continue;
        node.style.setProperty(`--sp-${name}`, String(value));
      }
      node.style.setProperty("--sp-font", resolveFont(a.font, a.fontCustom));
      const enabled = a.enabled !== false;
      node.classList.toggle("is-off", !enabled);
      node.classList.toggle("is-glass", a.glass === true);
      node.classList.toggle("is-still", a.reduceMotion === true);
      node.classList.toggle("is-skinned", a.siteSkin === true);
      node.classList.toggle("is-site-font", a.siteFont === true);
      storeLabel.textContent = t("appearance.demoStore");
      purchaseTitle.textContent = t("appearance.demoPurchase");
      purchaseButton.textContent = t("appearance.demoButton");
      reviewTitle.textContent = t("appearance.demoReview");
      offNote.textContent = t("appearance.demoOff");
      nightTag.textContent = t("appearance.demoNight");
      offNote.hidden = enabled;
      const layers = nightLayers({ dim: a.dim, blueLight: a.blueLight });
      const active2 = enabled && nightActive({
        schedule: a.nightSchedule,
        from: a.nightFrom,
        to: a.nightTo,
        systemDark: theme === "dark"
      });
      const visible2 = active2 && Boolean(layers.dim || layers.blueLight);
      node.classList.toggle("is-night", visible2);
      nightTag.hidden = !visible2;
      paintLayer2(dimLayer2, visible2 ? layers.dim : null);
      paintLayer2(blueLayer2, visible2 ? layers.blueLight : null);
    }
    const highlight = (key) => applyHighlight(targets2, key);
    return { node, update, highlight };
  }
  const SAMPLES$1 = [
    { id: "#101", owned: false, price: "$4.99", date: "2024" },
    { id: "#102", owned: true, price: "", date: "2023" },
    { id: "#103", owned: false, price: "$2.99", date: "2022" }
  ];
  const OWNED_COUNT = SAMPLES$1.filter((entry) => entry.owned).length;
  function buildRow$4(entry, settings) {
    const row = el("div", "sp-preview__dlc-row");
    if (entry.owned) row.classList.add("is-owned");
    if (settings.showThumbnails !== false) row.appendChild(el("span", "sp-preview__dlc-capsule"));
    row.appendChild(el("span", "sp-preview__dlc-name", entry.id));
    if (entry.owned) {
      row.appendChild(el("span", "sp-preview__dlc-owned", t("dlc.owned")));
    } else if (settings.showPrices !== false) {
      row.appendChild(el("span", "sp-preview__dlc-price", entry.price));
    }
    if (settings.showReleaseDate !== false) {
      row.appendChild(el("span", "sp-preview__dlc-date", entry.date));
    }
    return row;
  }
  function createDlcPreview() {
    const node = el("div", "sp-preview sp-preview--dlc");
    const block = el("div", "sp-preview__dlc");
    const head = el("div", "sp-preview__dlc-head");
    head.appendChild(el("span", "sp-preview__dlc-title", t("dlc.title")));
    const pill = el("span", "sp-preview__dlc-pill");
    head.append(pill, el("span", "sp-preview__chevron"));
    const body = el("div", "sp-preview__dlc-body");
    block.append(head, body);
    node.appendChild(block);
    const targets2 = /* @__PURE__ */ new Map([
      ["enabled", [block]],
      ["sort", [block]],
      ["display", [block]]
    ]);
    function update(draft2) {
      const dl = draft2.dlc;
      node.classList.toggle("is-off", dl.enabled === false);
      block.classList.toggle("is-collapsed", dl.collapsed === true);
      pill.hidden = dl.showSummary === false;
      pill.textContent = t("dlc.summary", { owned: OWNED_COUNT, total: SAMPLES$1.length });
      let rows = dl.showOwned === false ? SAMPLES$1.filter((entry) => !entry.owned) : SAMPLES$1.slice();
      if (dl.sort === "missing") rows = [...rows.filter((entry) => !entry.owned), ...rows.filter((entry) => entry.owned)];
      body.replaceChildren(...rows.map((entry) => buildRow$4(entry, dl)));
    }
    const highlight = (key) => applyHighlight(targets2, key);
    return { node, update, highlight };
  }
  const GAMEPAGE_STYLE_ID = "sp-gamepage-style";
  const GAMEPAGE_URL_RE = /^\/app\/\d+(\/|$)|^\/agecheck\/app\/\d+(\/|$)/;
  function isGamePageUrl(url) {
    try {
      const parsed = new URL(String(url), location.href);
      return parsed.hostname === "store.steampowered.com" && GAMEPAGE_URL_RE.test(parsed.pathname);
    } catch (e) {
      return false;
    }
  }
  const GAMEPAGE_BLOCKS = [
    {
      id: "media",
      labelKey: "block.media",
      selectors: ["#game_highlights"]
    },
    {
      id: "purchase",
      labelKey: "block.purchase",
      selectors: ["#game_area_purchase"]
    },
    {
      id: "description",
      labelKey: "block.description",
      selectors: ["#aboutThisGame", "#game_area_description"]
    },
    {
      id: "dlc",
      labelKey: "block.dlc",
      selectors: ["#gameAreaDLCSection"]
    },
    {
      id: "sysreq",
      labelKey: "block.sysreq",
      selectors: [".game_page_autocollapse.sys_req"]
    },
    {
      id: "reviews",
      labelKey: "block.reviews",
      selectors: ["#app_reviews_hash", ".review_ctn", "#userReviews"]
    },
    {
      id: "curators",
      labelKey: "block.curators",
      selectors: [".steam_curators_block"]
    },
    {
      id: "events",
      labelKey: "block.events",
      selectors: [
        "#game_area_event",
        ".announcement_section",
        "#events_row",
        ".event_section",
        '[data-featuretarget="events-row"]',
        ".early_access_announcements"
      ]
    },
    {
      id: "details",
      labelKey: "block.details",
      selectors: [
        "#category_block",
        "#languageTable",
        "#bannerLanguages",
        "#achievement_block",
        "#appDetailsUnderlinedLinks",
        ".glance_tags_ctn"
      ]
    },
    {
      id: "recommendations",
      labelKey: "block.recommendations",
      selectors: [
        "#recommended_block",
        ".recommendation_ctn",
        ".franchise_notice"
      ]
    },
    {
      id: "sale",
      labelKey: "block.sale",
      selectors: [".saleEventBannerLink"]
    },
    // Edition/package descriptions reuse .game_area_description without an id
    // (the main text carries #game_area_description): hide the collapsible
    // container so no empty frame or READ MORE fade remains.
    {
      id: "edition",
      labelKey: "block.edition",
      selectors: [
        ".game_page_autocollapse_ctn:has(.game_area_description:not(#game_area_description):not(#game_area_content_descriptors):not(#game_area_legal))",
        ".game_page_autocollapse:has(> .game_area_description:not(#game_area_description):not(#game_area_content_descriptors):not(#game_area_legal))"
      ]
    },
    {
      id: "earlyaccess",
      labelKey: "block.earlyaccess",
      selectors: ["#earlyAccessHeader"],
      compactSelectors: ["#earlyAccessHeader #earlyAccessBody", "#earlyAccessHeader .heading p"]
    }
  ];
  function getGamepageBlock(id) {
    return GAMEPAGE_BLOCKS.find((block) => block.id === id) || null;
  }
  function buildGamepageCss(hidden, compact, skip) {
    const hide2 = hidden && typeof hidden === "object" ? hidden : {};
    const slim = compact && typeof compact === "object" ? compact : {};
    const skipped = skip instanceof Set ? skip : new Set(skip || []);
    const rules = [];
    for (const block of GAMEPAGE_BLOCKS) {
      if (skipped.has(block.id)) continue;
      if (hide2[block.id] === true) {
        rules.push(`${block.selectors.join(", ")} { display: none !important; }`);
        continue;
      }
      if (slim[block.id] === true && Array.isArray(block.compactSelectors) && block.compactSelectors.length > 0) {
        rules.push(`${block.compactSelectors.join(", ")} { display: none !important; }`);
      }
    }
    return rules.join("\n");
  }
  function createGamepagePreview() {
    const node = el("div", "sp-preview sp-preview--gamepage");
    const page = el("div", "sp-preview__mini-page");
    const rows = /* @__PURE__ */ new Map();
    for (const block of GAMEPAGE_BLOCKS) {
      const row = el("div", "sp-preview__block-row");
      row.dataset.block = block.id;
      const label2 = el("span", "sp-preview__block-label");
      const body = el("span", "sp-preview__block-body");
      const eye = el("span", "sp-preview__block-eye");
      const eyeOn = el("span", "sp-preview__eye-on");
      eyeOn.innerHTML = getIconSvg("eye");
      const eyeOff = el("span", "sp-preview__eye-off");
      eyeOff.innerHTML = getIconSvg("eyeOff");
      eye.append(eyeOn, eyeOff);
      row.append(eye, label2, body);
      rows.set(block.id, { row, label: label2 });
      page.appendChild(row);
    }
    node.appendChild(page);
    const targets2 = /* @__PURE__ */ new Map([["enabled", [page]]]);
    for (const [id, entry] of rows) targets2.set(id, [entry.row]);
    function update(draft2) {
      const gp = draft2.gamepage;
      const hidden = gp.hidden || {};
      const compact = gp.compact || {};
      node.classList.toggle("is-off", gp.enabled === false);
      for (const block of GAMEPAGE_BLOCKS) {
        const entry = rows.get(block.id);
        const isHidden = hidden[block.id] === true;
        entry.label.textContent = t(block.labelKey);
        entry.row.classList.toggle("is-hidden", isHidden);
        entry.row.classList.toggle(
          "is-compact",
          block.id === "earlyaccess" && !isHidden && compact.earlyaccess === true
        );
      }
    }
    const highlight = (key) => applyHighlight(targets2, key);
    return { node, update, highlight };
  }
  const TOAST_CORNERS = {
    "bottom-right": { top: "auto", right: "8px", bottom: "8px", left: "auto" },
    "bottom-left": { top: "auto", right: "auto", bottom: "8px", left: "8px" },
    "top-right": { top: "8px", right: "8px", bottom: "auto", left: "auto" },
    "top-left": { top: "8px", right: "auto", bottom: "auto", left: "8px" }
  };
  function createGeneralPreview() {
    const node = el("div", "sp-preview sp-preview--general");
    const stage = el("div", "sp-preview__stage");
    const store = el("div", "sp-preview__store");
    const bar = el("div", "sp-preview__store-bar");
    bar.appendChild(el("span", "sp-preview__store-brand"));
    const nav = el("span", "sp-preview__store-nav");
    nav.append(el("i"), el("i"), el("i"));
    bar.appendChild(nav);
    const headerBtn = el("span", "sp-preview__header-btn");
    headerBtn.appendChild(el("span", "sp-preview__header-dot"));
    const headerBtnText = el("span", "", SCRIPT_NAME);
    headerBtn.appendChild(headerBtnText);
    bar.append(headerBtn, el("span", "sp-preview__store-account"));
    store.append(bar);
    const panel = el("div", "sp-preview__panel");
    const rail = el("div", "sp-preview__rail");
    rail.append(el("i", "is-active"), el("i"), el("i"), el("i"));
    const panelBody = el("div", "sp-preview__panel-body");
    const languageLabel = el("span", "sp-preview__label", t("general.language"));
    const languageValue = el("span", "sp-preview__select");
    panelBody.append(languageLabel, languageValue);
    panel.append(rail, panelBody);
    const toast = el("div", "sp-preview__toast");
    const toastHead = el("div", "sp-preview__toast-head");
    toastHead.appendChild(el("span", "sp-preview__toast-icon"));
    const toastTitle = el("span", "sp-preview__toast-title", t("toast.saved"));
    const toastState = el("span", "sp-preview__toast-state");
    toastHead.append(toastTitle, toastState);
    const toastBar = el("span", "sp-preview__toast-bar");
    toastBar.appendChild(el("i"));
    toast.append(toastHead, toastBar);
    stage.append(store, panel, toast);
    node.appendChild(stage);
    const targets2 = /* @__PURE__ */ new Map([
      ["language", [panel]],
      ["toast", [toast]]
    ]);
    function update(draft2) {
      const locale = draft2.language === "auto" ? getLocale() : draft2.language;
      languageValue.textContent = LOCALE_NATIVE_NAMES[locale] || locale;
      languageLabel.textContent = t("general.language");
      headerBtnText.textContent = SCRIPT_NAME;
      toastTitle.textContent = t("toast.saved");
      toastState.textContent = draft2.toasts.enabled === false ? t("common.off") : t("common.on");
      toast.classList.toggle("is-off", draft2.toasts.enabled === false);
      const corner = TOAST_CORNERS[draft2.toasts.position] || TOAST_CORNERS["bottom-right"];
      for (const [property, value] of Object.entries(corner)) toast.style[property] = value;
      const duration = Number(draft2.toasts.duration) || 0;
      const fill = toastBar.firstElementChild;
      toastBar.hidden = duration <= 0;
      toast.classList.toggle("is-sticky", duration <= 0);
      fill.style.animation = "none";
      void fill.offsetWidth;
      fill.style.animation = "";
      fill.style.animationDuration = `${duration}ms`;
    }
    const highlight = (key) => applyHighlight(targets2, key);
    return { node, update, highlight };
  }
  const APPID_RE$1 = /\/app\/(\d+)/;
  const NAME_TOKENS = ["{name}", "%s", "{searchterms}"];
  function parseAppId$1(url) {
    const match = APPID_RE$1.exec(String(url != null ? url : ""));
    return match ? match[1] : null;
  }
  function getGameContext() {
    var _a, _b, _c;
    const appid = parseAppId$1(location.href);
    if (!appid) return null;
    const title = (_c = (_b = (_a = document.querySelector("#appHubAppName")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) != null ? _c : "";
    const name = title || document.title.replace(/ on Steam\s*$/, "").trim();
    if (!name) return null;
    return { appid, name };
  }
  function resolveLinkUrl(template, context) {
    var _a;
    const raw = String(template != null ? template : "").trim();
    if (!raw) return null;
    let resolved = raw;
    const name = (_a = context == null ? void 0 : context.name) != null ? _a : "";
    const encodedName = encodeURIComponent(name);
    for (const token of NAME_TOKENS) {
      resolved = resolved.split(token).join(encodedName);
      resolved = resolved.split(token.toUpperCase()).join(encodedName);
    }
    if (context == null ? void 0 : context.appid) {
      resolved = resolved.split("{appid}").join(context.appid);
      resolved = resolved.split("{APPID}").join(context.appid);
    } else if (/\{appid\}/i.test(resolved)) {
      return null;
    }
    let url = null;
    try {
      url = new URL(resolved);
    } catch (e) {
      return null;
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url.href;
  }
  function isValidLinkTemplate(template) {
    return resolveLinkUrl(template, { appid: "440", name: "Team Fortress 2" }) !== null;
  }
  function linkPreviewContext() {
    var _a;
    return (_a = getGameContext()) != null ? _a : { appid: "440", name: "Team Fortress 2" };
  }
  function chipIcon$1(link) {
    const holder = el("span", "sp-preview__chip-icon");
    const letter = () => el("span", "sp-preview__chip-letter", link.name.trim().charAt(0).toUpperCase() || "?");
    if (link.icon) {
      const img = el("img", "sp-preview__chip-img");
      img.src = link.icon;
      img.alt = "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", () => holder.replaceChildren(letter()));
      holder.appendChild(img);
    } else {
      holder.appendChild(letter());
    }
    return holder;
  }
  function createLinksPreview() {
    const node = el("div", "sp-preview sp-preview--links");
    const row = el("div", "sp-preview__chip-row");
    node.appendChild(row);
    const context = linkPreviewContext();
    const chips = /* @__PURE__ */ new Map();
    function update(draft2) {
      const ln = draft2.links;
      const items = Array.isArray(ln.items) ? ln.items : [];
      node.classList.toggle("is-off", ln.enabled === false);
      chips.clear();
      const nodes = [];
      for (const link of items) {
        if (link.enabled === false) continue;
        const name = (link.name || "").trim();
        const href = name && link.url ? resolveLinkUrl(link.url, context) : null;
        const chip2 = el("span", "sp-preview__chip");
        chip2.dataset.linkId = link.id;
        if (!href) chip2.classList.add("is-invalid");
        chip2.appendChild(chipIcon$1(link));
        chip2.appendChild(el("span", "sp-preview__chip-name", name || "—"));
        if (href && ln.openInNewTab !== false) chip2.appendChild(el("span", "sp-preview__chip-out", "↗"));
        chips.set(link.id, chip2);
        nodes.push(chip2);
      }
      if (!nodes.length) nodes.push(el("span", "sp-preview__empty", t("links.empty")));
      row.replaceChildren(...nodes);
    }
    function highlight(key) {
      var _a;
      row.classList.remove("is-highlighted");
      for (const chip2 of chips.values()) chip2.classList.remove("is-highlighted");
      if (!key) return;
      if (key === "list" || key === "enabled" || key === "open") {
        row.classList.add("is-highlighted");
        return;
      }
      if (key.startsWith("link:")) (_a = chips.get(key.slice(5))) == null ? void 0 : _a.classList.add("is-highlighted");
    }
    return { node, update, highlight };
  }
  const PRICE_REGIONS = [
    { cc: "US", name: "United States", currency: "USD" },
    { cc: "GB", name: "United Kingdom", currency: "GBP" },
    { cc: "DE", name: "Germany", currency: "EUR" },
    { cc: "PL", name: "Poland", currency: "PLN" },
    { cc: "UA", name: "Ukraine", currency: "UAH" },
    { cc: "RU", name: "Russia", currency: "RUB" },
    { cc: "KZ", name: "Kazakhstan", currency: "KZT" },
    { cc: "TR", name: "Türkiye", currency: "USD" },
    { cc: "AR", name: "Argentina", currency: "USD" },
    { cc: "BR", name: "Brazil", currency: "BRL" },
    { cc: "MX", name: "Mexico", currency: "MXN" },
    { cc: "CA", name: "Canada", currency: "CAD" },
    { cc: "AU", name: "Australia", currency: "AUD" },
    { cc: "NZ", name: "New Zealand", currency: "NZD" },
    { cc: "JP", name: "Japan", currency: "JPY" },
    { cc: "KR", name: "South Korea", currency: "KRW" },
    { cc: "CN", name: "China", currency: "CNY" },
    { cc: "SG", name: "Singapore", currency: "SGD" },
    { cc: "IN", name: "India", currency: "INR" },
    { cc: "ZA", name: "South Africa", currency: "ZAR" },
    { cc: "AE", name: "UAE", currency: "AED" },
    { cc: "CH", name: "Switzerland", currency: "CHF" },
    { cc: "SE", name: "Sweden", currency: "SEK" },
    { cc: "NO", name: "Norway", currency: "NOK" }
  ];
  function getRegion(cc) {
    var _a;
    return (_a = PRICE_REGIONS.find((region) => region.cc === String(cc).toUpperCase())) != null ? _a : null;
  }
  function isKnownRegion(cc) {
    return getRegion(cc) !== null;
  }
  const HOME = {
    cc: "US",
    usd: 59.99,
    final: "$59.99",
    original: "$69.99",
    discount: 14,
    converted: "≈ 55.20 €",
    save: null
  };
  const SAMPLES = [
    {
      cc: "DE",
      usd: 55.2,
      final: "55,20 €",
      original: "69,99 €",
      discount: 21,
      converted: "≈ $59.99",
      save: 8
    },
    {
      cc: "BR",
      usd: 38.9,
      final: "R$ 149,00",
      original: "",
      discount: 0,
      converted: "≈ 41.10 €",
      save: 35
    },
    {
      cc: "JP",
      usd: 44.1,
      final: "¥ 6,800",
      original: "¥ 9,000",
      discount: 24,
      converted: "≈ 46.60 €",
      save: 26
    }
  ];
  const CHEAPEST = "BR";
  function buildRow$3(entry, settings, home) {
    var _a;
    const row = el("div", "sp-preview__price-row");
    if (home) row.classList.add("is-home");
    if (!home && settings.highlightCheapest !== false && entry.cc === CHEAPEST) {
      row.classList.add("is-cheapest");
    }
    row.appendChild(el("span", "sp-preview__region", ((_a = getRegion(entry.cc)) == null ? void 0 : _a.name) || entry.cc));
    const price = el("span", "sp-preview__price");
    if (settings.showOriginal !== false && entry.discount > 0 && entry.original) {
      price.appendChild(el("span", "sp-preview__price-original", entry.original));
    }
    price.appendChild(el("span", "sp-preview__price-final", entry.final));
    if (settings.showConverted !== false) {
      price.appendChild(el("span", "sp-preview__price-converted", entry.converted));
    }
    row.appendChild(price);
    if (settings.showDiscount !== false && entry.discount > 0) {
      row.appendChild(el("span", "sp-preview__badge", `-${entry.discount}%`));
    }
    if (settings.showSavings !== false && !home && entry.save !== null) {
      row.appendChild(el("span", "sp-preview__save", `−${entry.save}%`));
    }
    return row;
  }
  function createPricesPreview() {
    const node = el("div", "sp-preview sp-preview--prices");
    const table = el("div", "sp-preview__price-table");
    const head = el("div", "sp-preview__price-head");
    head.appendChild(el("span", "sp-preview__price-title", t("prices.title")));
    head.appendChild(el("span", "sp-preview__chevron"));
    const body = el("div", "sp-preview__price-body");
    table.append(head, body);
    const side = el("div", "sp-preview__price-side");
    const map = el("div", "sp-preview__map");
    const zones = /* @__PURE__ */ new Map();
    const marker = el("span", "sp-preview__marker");
    for (const position of ["purchase", "sidebar", "description"]) {
      const zone = el("div", "sp-preview__zone");
      zone.dataset.zone = position;
      zone.appendChild(el("span", "sp-preview__zone-label", t(`pricesPos.${position}`)));
      zones.set(position, zone);
      map.appendChild(zone);
    }
    const note2 = el("div", "sp-preview__note", t("panel.appliesOnSave"));
    note2.title = t("panel.onSaveNetwork");
    side.append(map, note2);
    node.append(table, side);
    const targets2 = /* @__PURE__ */ new Map([
      ["position", [map]],
      ["sort", [table]],
      ["display", [table]],
      ["onsave", [note2]]
    ]);
    function update(draft2) {
      const pr = draft2.prices;
      node.classList.toggle("is-off", pr.enabled === false);
      table.classList.toggle("is-collapsed", pr.collapsed === true);
      head.querySelector(".sp-preview__price-title").textContent = t("prices.title");
      const rows = pr.showHomeRow === false ? SAMPLES.slice() : [HOME, ...SAMPLES];
      if (pr.sort === "priceAsc") rows.sort((a, b) => a.usd - b.usd);
      else if (pr.sort === "discountDesc") rows.sort((a, b) => b.discount - a.discount);
      body.replaceChildren(
        ...rows.map((entry) => buildRow$3(entry, pr, entry === HOME))
      );
      const active2 = zones.get(pr.position) || zones.get("purchase");
      active2.appendChild(marker);
      note2.textContent = t("panel.appliesOnSave");
      note2.title = t("panel.onSaveNetwork");
    }
    const highlight = (key) => applyHighlight(targets2, key);
    return { node, update, highlight };
  }
  function createRegionPreview() {
    const node = el("div", "sp-preview sp-preview--region");
    const page = el("div", "sp-preview__region-page");
    const banner = el("div", "sp-preview__region-banner");
    banner.appendChild(el("span", "sp-preview__region-badge", t("region.bannerBadge")));
    banner.appendChild(el("span", "sp-preview__region-title", t("region.bannerTitle")));
    banner.appendChild(el("span", "sp-preview__region-body", t("region.bannerBody")));
    const state2 = el("div", "sp-preview__region-state");
    const offer = el("div", "sp-preview__offer");
    offer.appendChild(el("p", "sp-preview__offer-text", t("region.offer")));
    offer.appendChild(el("span", "sp-preview__region-btn", t("region.offerButton")));
    const loader = el("div", "sp-preview__loader");
    loader.appendChild(el("span", "sp-preview__spinner"));
    loader.appendChild(el("span", "", t("region.loading")));
    state2.append(offer, loader);
    const country = el("span", "sp-preview__region-country");
    const countryIcon = el("span", "sp-preview__region-country-icon");
    countryIcon.innerHTML = getIconSvg("globe");
    const countryCode = el("span", "", t("common.auto"));
    country.append(countryIcon, countryCode);
    page.append(banner, state2, country);
    node.appendChild(page);
    const note2 = el("div", "sp-preview__note", t("panel.appliesOnSave"));
    note2.title = t("panel.onSaveReload");
    node.appendChild(note2);
    const targets2 = /* @__PURE__ */ new Map([
      ["enabled", [page]],
      ["mode", [state2]],
      ["banner", [banner]],
      ["country", [country]]
    ]);
    function update(draft2) {
      const rg = draft2.region;
      const auto = rg.mode !== "manual";
      node.classList.toggle("is-off", rg.enabled === false);
      node.classList.toggle("is-auto", auto);
      node.classList.toggle("is-manual", !auto);
      banner.hidden = rg.showBanner !== true;
      countryCode.textContent = rg.countryCode || t("common.auto");
      note2.textContent = t("panel.appliesOnSave");
      note2.title = t("panel.onSaveReload");
    }
    const highlight = (key) => applyHighlight(targets2, key);
    return { node, update, highlight };
  }
  const targets = /* @__PURE__ */ new Map();
  function registerTarget(target) {
    if (!target || !target.id || typeof target.selector !== "string") {
      throw new Error("[Steam Plus] invalid translation target");
    }
    targets.set(target.id, target);
  }
  function getTarget(id) {
    return targets.get(id) || null;
  }
  function listTargets() {
    return [...targets.values()];
  }
  function line(width, translated) {
    const node = el("span", `sp-preview__line${translated ? " sp-preview__line--translated" : ""}`);
    node.style.width = `${width}%`;
    return node;
  }
  function createTranslationPreview() {
    const node = el("div", "sp-preview sp-preview--translation");
    const sample = el("div", "sp-preview__review");
    const original = el("div", "sp-preview__text");
    original.append(line(96), line(88), line(72));
    const button = el("button", "sp-preview__translate-btn");
    button.type = "button";
    button.tabIndex = -1;
    button.appendChild(el("span", "sp-preview__translate-icon"));
    const buttonLabel = el("span", "", t("translate.button"));
    button.appendChild(buttonLabel);
    const result = el("div", "sp-preview__translation");
    result.append(line(92, true), line(84, true), line(64, true));
    sample.append(original, button, result);
    const meta = el("div", "sp-preview__meta");
    const triggerChip = el("span", "sp-preview__meta-chip");
    const targetChip = el("span", "sp-preview__meta-chip");
    meta.append(triggerChip, targetChip);
    const scopes = el("div", "sp-preview__scopes");
    const scopeRows = /* @__PURE__ */ new Map();
    for (const target of listTargets()) {
      const row = el("span", "sp-preview__scope");
      row.appendChild(el("span", "sp-preview__scope-dot"));
      row.appendChild(el("span", "", t(target.labelKey)));
      scopeRows.set(target.id, row);
      scopes.appendChild(row);
    }
    const note2 = el("div", "sp-preview__note", t("panel.appliesOnSave"));
    note2.title = t("panel.onSaveNetwork");
    node.append(sample, meta, scopes, note2);
    const targets2 = /* @__PURE__ */ new Map([
      ["enabled", [sample, scopes]],
      ["display", [sample]],
      ["trigger", [sample]],
      ["cached", [sample]],
      ["scopes", [scopes]],
      ["provider", [note2]],
      ["target", [note2]]
    ]);
    for (const [id, row] of scopeRows) targets2.set(`scope:${id}`, [row]);
    function update(draft2) {
      var _a;
      const tr = draft2.translation;
      const replace = tr.display === "replace";
      node.classList.toggle("is-off", tr.enabled === false);
      sample.classList.toggle("is-replace", replace);
      buttonLabel.textContent = t("translate.button");
      triggerChip.textContent = t(`trigger.${tr.trigger === "auto" ? "auto" : "manual"}`);
      targetChip.textContent = tr.targetLanguage === "auto" ? t("targetLanguage.auto") : String(tr.targetLanguage).toUpperCase();
      for (const [id, row] of scopeRows) {
        row.classList.toggle("is-off", ((_a = tr.scopes) == null ? void 0 : _a[id]) === false);
      }
      note2.textContent = t("panel.appliesOnSave");
      note2.title = t("panel.onSaveNetwork");
    }
    const highlight = (key) => applyHighlight(targets2, key);
    return { node, update, highlight };
  }
  const FACTORIES = /* @__PURE__ */ new Map([
    ["appearance", createAppearancePreview],
    ["general", createGeneralPreview],
    ["translation", createTranslationPreview],
    ["gamepage", createGamepagePreview],
    ["prices", createPricesPreview],
    ["links", createLinksPreview],
    ["dlc", createDlcPreview],
    ["region", createRegionPreview]
  ]);
  function getPreview(id) {
    const factory = FACTORIES.get(id);
    return factory ? factory() : null;
  }
  const DIACRITICS = /[̀-ͯ]/g;
  const WHITESPACE = /\s+/g;
  function normalizeSearchText(text) {
    return String(text != null ? text : "").toLowerCase().normalize("NFD").replace(DIACRITICS, "").replace(WHITESPACE, "");
  }
  function tokenize(query) {
    return String(query != null ? query : "").trim().split(WHITESPACE).filter(Boolean).map(normalizeSearchText);
  }
  function searchEntries(entries, query, limit = 40) {
    const tokens = tokenize(query);
    if (!tokens.length) return [];
    const matches = [];
    for (const entry of entries) {
      const haystack = normalizeSearchText(
        `${entry.label} ${entry.hint || ""} ${entry.section || ""} ${entry.pageTitle || ""}`
      );
      if (tokens.every((token) => haystack.includes(token))) matches.push(entry);
      if (matches.length >= limit) break;
    }
    return matches;
  }
  const listeners = /* @__PURE__ */ new Set();
  let installed = false;
  function notify() {
    for (const fn of [...listeners]) {
      try {
        fn(location.href);
      } catch (e) {
      }
    }
  }
  function install() {
    if (installed) return;
    installed = true;
    for (const method of ["pushState", "replaceState"]) {
      try {
        const original = history[method];
        if (typeof original !== "function" || original.__spWrapped) continue;
        const wrapped = function(...args) {
          const result = original.apply(this, args);
          notify();
          return result;
        };
        wrapped.__spWrapped = true;
        history[method] = wrapped;
      } catch (e) {
      }
    }
    window.addEventListener("popstate", notify);
    window.addEventListener("hashchange", notify);
  }
  function watchStoreNavigation(fn) {
    install();
    listeners.add(fn);
    return () => listeners.delete(fn);
  }
  let spotlightSkip = /* @__PURE__ */ new Set();
  function setGamepageSpotlightSkip(ids) {
    const next = new Set(ids || []);
    let same = next.size === spotlightSkip.size;
    if (same) {
      next.forEach((id) => {
        if (!spotlightSkip.has(id)) same = false;
      });
    }
    if (same) return;
    spotlightSkip = next;
    applyGamepageSettings();
  }
  function applyGamepageSettings() {
    var _a;
    const { gamepage } = getSettings();
    const css = (gamepage == null ? void 0 : gamepage.enabled) === false ? "" : buildGamepageCss(gamepage == null ? void 0 : gamepage.hidden, gamepage == null ? void 0 : gamepage.compact, spotlightSkip);
    const wanted = isGamePageUrl(location.href) && css ? css : "";
    const existing = document.getElementById(GAMEPAGE_STYLE_ID);
    if (!wanted) {
      existing == null ? void 0 : existing.remove();
      return;
    }
    if ((existing == null ? void 0 : existing.textContent) === wanted) return;
    const style = existing != null ? existing : document.createElement("style");
    style.id = GAMEPAGE_STYLE_ID;
    style.textContent = wanted;
    if (!existing) {
      ((_a = document.head) != null ? _a : document.documentElement).appendChild(style);
    }
  }
  function watchUrlChanges() {
    watchStoreNavigation(() => applyGamepageSettings());
  }
  let gamepageSubscribed = false;
  function initGamepageFeature() {
    applyGamepageSettings();
    if (gamepageSubscribed) return;
    gamepageSubscribed = true;
    on("settings:gamepage", applyGamepageSettings);
    on("region:injected", applyGamepageSettings);
    watchUrlChanges();
  }
  function formatTime$1(ts) {
    try {
      return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return "";
    }
  }
  function createPricesRoot() {
    const root = el("div", "sp-prices");
    root.dataset.spPrices = "";
    const head = el("div", "sp-prices__head");
    head.appendChild(el("span", "sp-prices__title", t("prices.title")));
    const updated = el("span", "sp-prices__updated", "");
    updated.dataset.spPricesUpdated = "";
    const refresh = el("button", "sp-prices__refresh", "⟳");
    refresh.type = "button";
    refresh.dataset.spPricesRefresh = "";
    refresh.title = t("prices.refresh");
    refresh.setAttribute("aria-label", t("prices.refresh"));
    const toggle = el("button", "sp-prices__toggle", "▾");
    toggle.type = "button";
    toggle.dataset.spPricesToggle = "";
    toggle.setAttribute("aria-expanded", "true");
    toggle.title = t("prices.collapse");
    toggle.setAttribute("aria-label", t("prices.collapse"));
    head.append(updated, refresh, toggle);
    root.appendChild(head);
    const hint = el("p", "sp-prices__hint", "");
    hint.dataset.spPricesHint = "";
    hint.hidden = true;
    root.appendChild(hint);
    const body = el("div", "sp-prices__body");
    body.dataset.spPricesBody = "";
    root.appendChild(body);
    return root;
  }
  function compareMaybe(a, b, dir) {
    if (a === null && b === null) return 0;
    if (a === null) return 1;
    if (b === null) return -1;
    return dir === "asc" ? a - b : b - a;
  }
  function orderRows$1(rows, sort) {
    if (!sort || sort.key === "custom") return rows;
    const dir = sort.dir === "desc" ? "desc" : "asc";
    const ordered = [...rows];
    if (sort.key === "region") {
      ordered.sort((a, b) => {
        const cmp = String(a.name).localeCompare(String(b.name));
        return dir === "asc" ? cmp : -cmp;
      });
    } else if (sort.key === "price") {
      ordered.sort((a, b) => compareMaybe(a.usd, b.usd, dir));
    } else if (sort.key === "discount") {
      ordered.sort((a, b) => compareMaybe(a.discount, b.discount, dir));
    } else if (sort.key === "savings") {
      ordered.sort((a, b) => compareMaybe(a.save, b.save, dir));
    }
    return ordered;
  }
  function sortButton(column, activeSort, onSort) {
    const button = el("button", "sp-prices__sort");
    button.type = "button";
    const active2 = (activeSort == null ? void 0 : activeSort.key) === column.key;
    button.appendChild(el("span", "", t(column.labelKey)));
    if (active2) {
      const arrow = el("span", "sp-prices__arrow", activeSort.dir === "desc" ? "▼" : "▲");
      arrow.setAttribute("aria-hidden", "true");
      button.appendChild(arrow);
    }
    button.addEventListener("click", () => onSort(column.key));
    return button;
  }
  function buildHead(columns, activeSort, onSort) {
    const thead = document.createElement("thead");
    const row = document.createElement("tr");
    for (const column of columns) {
      const cell = document.createElement("th");
      cell.className = `sp-prices__th${column.numeric ? " is-num" : ""}${(activeSort == null ? void 0 : activeSort.key) === column.key ? " is-active" : ""}`;
      if ((activeSort == null ? void 0 : activeSort.key) === column.key) {
        cell.setAttribute("aria-sort", activeSort.dir === "desc" ? "descending" : "ascending");
      }
      cell.appendChild(sortButton(column, activeSort, onSort));
      row.appendChild(cell);
    }
    thead.appendChild(row);
    return thead;
  }
  function textCell(className, text) {
    const cell = document.createElement("td");
    cell.className = className;
    cell.textContent = text;
    return cell;
  }
  function buildRegionCell(name, currency, cheapest) {
    const cell = document.createElement("td");
    cell.className = "sp-prices__td";
    cell.appendChild(el("span", "", name));
    cell.appendChild(el("small", "sp-prices__currency", currency));
    if (cheapest) {
      cell.appendChild(el("span", "sp-pill is-on", t("prices.cheapest")));
    }
    return cell;
  }
  function buildPriceCell(finalFormatted, sub) {
    const cell = document.createElement("td");
    cell.className = "sp-prices__td is-num";
    cell.appendChild(el("div", "sp-prices__price-main", finalFormatted));
    if (sub) {
      const details = el("div", "sp-prices__price-sub");
      if (sub.initial) details.appendChild(el("s", "", sub.initial));
      if (sub.converted) details.appendChild(el("span", "", sub.converted));
      cell.appendChild(details);
    }
    return cell;
  }
  function buildRow$2(cells, { home, cheapest }) {
    const row = document.createElement("tr");
    row.className = `sp-prices__tr${home ? " is-home" : ""}${cheapest ? " is-cheapest" : ""}`;
    for (const cell of cells) row.appendChild(cell);
    return row;
  }
  function homeCells(home, columns, settings) {
    return columns.map((column) => {
      if (column.key === "region") {
        return buildRegionCell(t("prices.yours"), home.currency, false);
      }
      if (column.key === "price") {
        return buildPriceCell(home.final_formatted, {
          initial: settings.showOriginal && home.initial > home.final ? home.initial_formatted : null,
          converted: home.converted
        });
      }
      if (column.key === "discount") {
        const cell = document.createElement("td");
        cell.className = "sp-prices__td is-num";
        if (settings.showDiscount && home.discount > 0) {
          cell.appendChild(el("span", "sp-prices__badge", `-${home.discount}%`));
        }
        return cell;
      }
      return textCell("sp-prices__td is-num", "");
    });
  }
  function regionCells(row, columns, settings, cheapest) {
    return columns.map((column) => {
      if (column.key === "region") {
        return buildRegionCell(row.name, row.currency, cheapest);
      }
      if (column.key === "price") {
        return buildPriceCell(row.final_formatted, {
          initial: settings.showOriginal && row.initial > row.final ? row.initial_formatted : null,
          converted: row.converted
        });
      }
      if (column.key === "discount") {
        const cell = document.createElement("td");
        cell.className = "sp-prices__td is-num";
        if (settings.showDiscount && row.discount > 0) {
          cell.appendChild(el("span", "sp-prices__badge", `-${row.discount}%`));
        }
        return cell;
      }
      if (column.key === "savings") {
        const cell = document.createElement("td");
        cell.className = "sp-prices__td is-num";
        if (row.save !== null && row.save !== void 0) {
          const saveEl = el("span", "sp-prices__save", `${row.save > 0 ? "−" : "+"}${Math.abs(row.save)}%`);
          saveEl.classList.toggle("is-cheap", row.save > 0);
          cell.appendChild(saveEl);
        }
        return cell;
      }
      return textCell("sp-prices__td", "");
    });
  }
  function actionButton(label2, onClick, primary) {
    const button = el("button", `sp-button${primary ? "" : " sp-button--ghost"}`, label2);
    button.type = "button";
    button.addEventListener("click", onClick);
    return button;
  }
  function setPricesCollapsed(root, collapsed) {
    root.classList.toggle("is-collapsed", collapsed);
    const toggle = root.querySelector("[data-sp-prices-toggle]");
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", String(!collapsed));
    const label2 = t(collapsed ? "prices.expand" : "prices.collapse");
    toggle.title = label2;
    toggle.setAttribute("aria-label", label2);
  }
  function paintPrices(root, view, settings, handlers2) {
    const body = root.querySelector("[data-sp-prices-body]");
    const updated = root.querySelector("[data-sp-prices-updated]");
    const hint = root.querySelector("[data-sp-prices-hint]");
    const refresh = root.querySelector("[data-sp-prices-refresh]");
    const toggle = root.querySelector("[data-sp-prices-toggle]");
    if (!body || !hint || !refresh || !toggle) return;
    refresh.onclick = () => handlers2.onRefresh();
    refresh.hidden = view.status !== "ready";
    toggle.onclick = () => setPricesCollapsed(root, !root.classList.contains("is-collapsed"));
    setPricesCollapsed(root, root.classList.contains("is-collapsed"));
    body.replaceChildren();
    hint.textContent = "";
    hint.hidden = true;
    if (view.status === "loading") {
      const loading = el("div", "sp-prices__state");
      loading.appendChild(el("span", "sp-prices__spinner"));
      loading.appendChild(el("span", "", t("prices.loading")));
      body.appendChild(loading);
      if (updated) updated.textContent = "";
      return;
    }
    if (view.status === "manual") {
      body.appendChild(actionButton(t("prices.load"), handlers2.onLoad, true));
      if (updated) updated.textContent = "";
      return;
    }
    if (view.status === "empty-regions") {
      body.appendChild(el("p", "sp-prices__state", t("prices.noRegions")));
      if (updated) updated.textContent = "";
      return;
    }
    if (view.status === "error") {
      const error = el("div", "sp-prices__state");
      error.appendChild(el("span", "", t("prices.failed")));
      error.appendChild(actionButton(t("prices.retry"), handlers2.onRetry, false));
      body.appendChild(error);
      if (updated) updated.textContent = "";
      return;
    }
    const showDiscountCol = settings.showDiscount && [view.home, ...view.rows].some((row) => row && row.discount > 0);
    const showSavingsCol = settings.showSavings && view.rows.some((row) => row.save !== null && row.save !== void 0);
    const columns = [
      { key: "region", labelKey: "prices.colRegion", numeric: false },
      { key: "price", labelKey: "prices.colPrice", numeric: true },
      ...showDiscountCol ? [{ key: "discount", labelKey: "prices.colDiscount", numeric: true }] : [],
      ...showSavingsCol ? [{ key: "savings", labelKey: "prices.colSavings", numeric: true }] : []
    ];
    const scroller = el("div", "sp-prices__scroll");
    const table = document.createElement("table");
    table.className = "sp-prices__table";
    table.appendChild(buildHead(columns, view.sort, handlers2.onSort));
    const tbody = document.createElement("tbody");
    if (settings.showHomeRow && view.home) {
      tbody.appendChild(buildRow$2(homeCells(view.home, columns, settings), { home: true, cheapest: false }));
    }
    for (const row of orderRows$1(view.rows, view.sort)) {
      tbody.appendChild(
        buildRow$2(regionCells(row, columns, settings, settings.highlightCheapest && row.cc === view.cheapestCc), {
          home: false,
          cheapest: settings.highlightCheapest && row.cc === view.cheapestCc
        })
      );
    }
    table.appendChild(tbody);
    scroller.appendChild(table);
    body.appendChild(scroller);
    if (updated) {
      updated.textContent = view.updatedAt ? t("prices.updated", { time: formatTime$1(view.updatedAt) }) : "";
    }
    if (view.fxHint) {
      hint.textContent = t("prices.fxHint", view.fxHint);
      hint.hidden = false;
    }
  }
  function formatTime(ts) {
    try {
      return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return "";
    }
  }
  function createDlcRoot() {
    const root = el("section", "sp-dlc");
    root.dataset.spDlc = "";
    root.setAttribute("aria-label", t("dlc.title"));
    const head = el("div", "sp-dlc__head");
    head.appendChild(el("span", "sp-dlc__title", t("dlc.title")));
    const summary = el("span", "sp-dlc__summary", "");
    summary.dataset.spDlcSummary = "";
    summary.hidden = true;
    const status = el("span", "sp-dlc__status", "");
    status.dataset.spDlcStatus = "";
    const refresh = el("button", "sp-dlc__refresh", "⟳");
    refresh.type = "button";
    refresh.dataset.spDlcRefresh = "";
    refresh.title = t("dlc.refresh");
    refresh.setAttribute("aria-label", t("dlc.refresh"));
    const toggle = el("button", "sp-dlc__toggle", "▾");
    toggle.type = "button";
    toggle.dataset.spDlcToggle = "";
    toggle.setAttribute("aria-expanded", "true");
    toggle.title = t("dlc.collapse");
    toggle.setAttribute("aria-label", t("dlc.collapse"));
    head.append(summary, status, refresh, toggle);
    root.appendChild(head);
    const hint = el("p", "sp-dlc__hint", "");
    hint.dataset.spDlcHint = "";
    hint.hidden = true;
    root.appendChild(hint);
    const body = el("div", "sp-dlc__body");
    body.dataset.spDlcBody = "";
    root.appendChild(body);
    return root;
  }
  function setDlcCollapsed(root, collapsed) {
    root.classList.toggle("is-collapsed", collapsed);
    const toggle = root.querySelector("[data-sp-dlc-toggle]");
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", String(!collapsed));
    const label2 = t(collapsed ? "dlc.expand" : "dlc.collapse");
    toggle.title = label2;
    toggle.setAttribute("aria-label", label2);
  }
  function orderRows(rows, sort, settings) {
    const visible2 = settings.showOwned === false ? rows.filter((row) => !row.owned) : rows.slice();
    if (sort !== "store") {
      visible2.sort((a, b) => Number(a.owned) - Number(b.owned));
    }
    return visible2;
  }
  function priceNode(price) {
    const meta = el("span", "sp-dlc__price");
    if (price == null ? void 0 : price.initial) meta.appendChild(el("s", "sp-dlc__initial", price.initial));
    meta.appendChild(el("span", "sp-dlc__final", (price == null ? void 0 : price.final) || ""));
    if ((price == null ? void 0 : price.discount) > 0) meta.appendChild(el("span", "sp-dlc__badge", `-${price.discount}%`));
    return meta;
  }
  function thumbNode(row, settings) {
    if (settings.showThumbnails === false || !row.image) return null;
    const img = el("img", "sp-dlc__thumb");
    img.src = row.image;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => img.remove());
    if (settings.viewer === false) return img;
    img.dataset.spViewerSrc = row.imageLarge || row.image;
    if (row.imageLarge) img.dataset.spViewerLarge = "1";
    const button = el("button", "sp-dlc__thumb-btn");
    button.type = "button";
    button.title = t("viewer.open");
    button.setAttribute("aria-label", t("viewer.open"));
    button.appendChild(img);
    return button;
  }
  function dateNode(row, settings) {
    var _a;
    if (settings.showReleaseDate === false || !((_a = row.release) == null ? void 0 : _a.date)) return null;
    const date = el("span", "sp-dlc__date", row.release.date);
    date.title = t("dlc.released");
    return date;
  }
  function metaNode(row, settings) {
    const meta = el("span", "sp-dlc__meta");
    if (row.owned) {
      meta.appendChild(el("span", "sp-pill is-on", t("dlc.owned")));
    } else if (settings.showPrices !== false) {
      if (row.comingSoon && !row.price) {
        meta.appendChild(el("span", "sp-dlc__soon", t("dlc.soon")));
      } else if (row.free && !row.price) {
        meta.appendChild(el("span", "sp-dlc__final is-free", t("dlc.free")));
      } else if (row.price) {
        meta.appendChild(priceNode(row.price));
      }
    }
    const date = dateNode(row, settings);
    if (date) meta.appendChild(date);
    return meta;
  }
  function applyRowContent(node, row, settings) {
    node.className = `sp-dlc__row${row.owned ? " is-owned" : ""}`;
    node.textContent = "";
    const thumb = thumbNode(row, settings);
    if (thumb) node.appendChild(thumb);
    const link = el("a", "sp-dlc__name", row.name || `App ${row.appid}`);
    link.href = `/app/${row.appid}/`;
    link.title = link.textContent;
    node.appendChild(link);
    node.appendChild(metaNode(row, settings));
  }
  function buildRow$1(row, settings) {
    const node = el("li", "sp-dlc__row");
    node.dataset.spDlcAppid = String(row.appid);
    applyRowContent(node, row, settings);
    return node;
  }
  function updateDlcRow(root, row, settings) {
    const node = root.querySelector(`[data-sp-dlc-appid="${row.appid}"]`);
    if (!node) return false;
    applyRowContent(node, row, settings);
    return true;
  }
  function setDlcStatus(root, text) {
    const status = root.querySelector("[data-sp-dlc-status]");
    if (status) status.textContent = text || "";
  }
  function setDlcProgress(root, done, total) {
    setDlcStatus(root, total > 0 ? t("dlc.loadingProgress", { done, total }) : "");
  }
  function setDlcUpdated(root, ts) {
    setDlcStatus(root, ts ? t("dlc.updated", { time: formatTime(ts) }) : "");
  }
  function paintDlc(root, view, settings, handlers2) {
    const body = root.querySelector("[data-sp-dlc-body]");
    const summary = root.querySelector("[data-sp-dlc-summary]");
    const hint = root.querySelector("[data-sp-dlc-hint]");
    const refresh = root.querySelector("[data-sp-dlc-refresh]");
    const toggle = root.querySelector("[data-sp-dlc-toggle]");
    if (!body || !summary || !hint || !refresh || !toggle) return;
    refresh.onclick = () => handlers2.onRefresh();
    toggle.onclick = () => {
      const collapsed = !root.classList.contains("is-collapsed");
      setDlcCollapsed(root, collapsed);
      if (!collapsed) handlers2.onExpand();
    };
    body.onclick = (event) => {
      const button = event.target instanceof Element ? event.target.closest(".sp-dlc__thumb-btn") : null;
      const row = button == null ? void 0 : button.closest("[data-sp-dlc-appid]");
      if (row) handlers2.onOpenImage(Number(row.dataset.spDlcAppid));
    };
    setDlcCollapsed(root, root.classList.contains("is-collapsed"));
    refresh.hidden = view.status !== "ready";
    body.replaceChildren();
    hint.textContent = "";
    hint.hidden = true;
    summary.hidden = true;
    if (view.status === "loading") {
      const state2 = el("div", "sp-dlc__state");
      state2.appendChild(el("span", "sp-dlc__spinner"));
      state2.appendChild(el("span", "", t("dlc.loading")));
      body.appendChild(state2);
      setDlcStatus(root, "");
      return;
    }
    if (view.status === "error") {
      const state2 = el("div", "sp-dlc__state");
      state2.appendChild(el("span", "", t("dlc.failed")));
      const retry = el("button", "sp-button sp-button--ghost", t("dlc.retry"));
      retry.type = "button";
      retry.addEventListener("click", () => handlers2.onRefresh());
      state2.appendChild(retry);
      body.appendChild(state2);
      setDlcStatus(root, "");
      return;
    }
    if (settings.showSummary !== false && view.loggedIn) {
      summary.textContent = t("dlc.summary", { owned: view.ownedCount, total: view.total });
      summary.classList.toggle("is-on", view.total > 0 && view.ownedCount === view.total);
      summary.hidden = false;
    }
    const rows = orderRows(view.rows, view.sort, settings);
    if (!rows.length) {
      body.appendChild(el("p", "sp-dlc__state", view.total ? t("dlc.allOwned") : t("dlc.empty")));
    } else {
      const list = el("ul", "sp-dlc__list");
      for (let i = 0; i < rows.length; i += 1) list.appendChild(buildRow$1(rows[i], settings));
      body.appendChild(list);
    }
    let hintText = "";
    if (view.truncated) hintText = t("dlc.truncated", { count: view.total });
    else if (!view.loggedIn) hintText = t("dlc.loginHint");
    if (hintText) {
      hint.textContent = hintText;
      hint.hidden = false;
    }
    if (view.pending) {
      setDlcProgress(root, view.loaded, view.pendingTotal);
    } else {
      setDlcUpdated(root, view.updatedAt);
    }
  }
  const HIGHLIGHT_CLASS = "sp-live-spotlight";
  const REVEALED_CLASS = "sp-live-spotlight--revealed";
  const SCRIM_CLASS = "sp-live-spotlight__scrim";
  const TAG_CLASS = "sp-live-spotlight__tag";
  const TAG_LABEL_CLASS = "sp-live-spotlight__tag-label";
  const TAG_STATE_CLASS = "sp-live-spotlight__tag-state";
  const SCROLL_INTENT_MS = 180;
  const SCRIM_PADDING = 8;
  const LINK_KEY = "link:";
  const SCOPE_KEY = "scope:";
  const PAGE_KEYS = {
    prices: /* @__PURE__ */ new Set(["onsave", "position", "sort", "display"]),
    links: /* @__PURE__ */ new Set(["enabled", "position", "open", "list"]),
    dlc: /* @__PURE__ */ new Set(["enabled", "position", "sort", "display"]),
    translation: /* @__PURE__ */ new Set(["enabled", "provider", "trigger", "display", "target", "cached", "scopes"]),
    region: /* @__PURE__ */ new Set(["enabled", "banner", "mode", "country"])
  };
  const TRANSLATION_LABELS = {
    enabled: "translation.enabled",
    provider: "translation.provider",
    trigger: "translation.trigger",
    display: "translation.display",
    target: "translation.targetLanguage",
    cached: "translation.showCached",
    scopes: "translation.scopes"
  };
  const TRANSLATION_UI_SELECTORS = [".sp-translation", ".sp-translate-btn"];
  const TRANSLATION_UI_KEYS = /* @__PURE__ */ new Set(["enabled", "trigger", "display", "cached"]);
  const REGION_UI_SELECTORS = [".sp-region-offer", ".sp-region-status", ".sp-region-loader"];
  let activeRouteId = null;
  let activeCleanup = null;
  let highlighted = [];
  let scrimNode = null;
  let tagNode = null;
  let scrollTimer = 0;
  let repositionFrame = 0;
  let listening = false;
  function spotlightKeyRoute(pageId, key) {
    var _a;
    if (!pageId || !key) return null;
    if (pageId === "gamepage") {
      if (key === "enabled") return { kind: "gamepage" };
      return getGamepageBlock(key) ? { kind: "gamepage", blockId: key } : null;
    }
    if (pageId === "links" && key.startsWith(LINK_KEY)) {
      return { kind: "links", linkId: key.slice(LINK_KEY.length) };
    }
    if (pageId === "translation" && key.startsWith(SCOPE_KEY)) {
      const scopeId = key.slice(SCOPE_KEY.length);
      return getTarget(scopeId) ? { kind: "translation", scopeId } : null;
    }
    return ((_a = PAGE_KEYS[pageId]) == null ? void 0 : _a.has(key)) ? { kind: pageId } : null;
  }
  function readGamepageState() {
    const gamepage = getSettings().gamepage || {};
    return {
      enabled: gamepage.enabled !== false,
      hidden: gamepage.hidden || {},
      compact: gamepage.compact || {}
    };
  }
  function matchesAny(node, selectors) {
    if (!selectors) return false;
    for (let index = 0; index < selectors.length; index += 1) {
      try {
        if (node.matches(selectors[index])) return true;
      } catch (e) {
      }
    }
    return false;
  }
  function queryElements(selectors) {
    const found = /* @__PURE__ */ new Set();
    for (let index = 0; index < selectors.length; index += 1) {
      try {
        eachNode(document.querySelectorAll(selectors[index]), (node) => found.add(node));
      } catch (e) {
      }
    }
    const elements = [];
    found.forEach((node) => elements.push(node));
    return elements;
  }
  function blockIsHidden(block, state2) {
    return state2.enabled === true && state2.hidden[block.id] === true;
  }
  function blockIsCompact(block, state2) {
    return state2.enabled === true && state2.hidden[block.id] !== true && state2.compact[block.id] === true;
  }
  function hidingBlocksFor(element, state2) {
    const ids = /* @__PURE__ */ new Set();
    let node = element;
    while (node && node.nodeType === 1) {
      for (let index = 0; index < GAMEPAGE_BLOCKS.length; index += 1) {
        const block = GAMEPAGE_BLOCKS[index];
        if (blockIsHidden(block, state2) && matchesAny(node, block.selectors)) ids.add(block.id);
        else if (blockIsCompact(block, state2) && matchesAny(node, block.compactSelectors)) ids.add(block.id);
      }
      node = node.parentElement;
    }
    return ids;
  }
  function gamepagePlan(route) {
    const block = route.blockId ? getGamepageBlock(route.blockId) : null;
    const target = block ? { labelKey: block.labelKey, selectors: block.selectors, block } : {
      labelKey: "gamepage.enabled",
      selectors: GAMEPAGE_BLOCKS.reduce((all, entry) => all.concat(entry.selectors), []),
      block: null
    };
    const elements = queryElements(target.selectors);
    if (!elements.length) return null;
    const state2 = readGamepageState();
    const revealIds = /* @__PURE__ */ new Set();
    if (target.block) {
      revealIds.add(target.block.id);
    } else if (state2.enabled) {
      for (let index = 0; index < GAMEPAGE_BLOCKS.length; index += 1) {
        const block2 = GAMEPAGE_BLOCKS[index];
        if (state2.hidden[block2.id] === true || state2.compact[block2.id] === true) revealIds.add(block2.id);
      }
    }
    const hiddenByElement = /* @__PURE__ */ new Map();
    for (let index = 0; index < elements.length; index += 1) {
      const ids = hidingBlocksFor(elements[index], state2);
      hiddenByElement.set(elements[index], ids);
      ids.forEach((id) => revealIds.add(id));
    }
    const tagRevealed = target.block ? blockIsHidden(target.block, state2) || blockIsCompact(target.block, state2) : false;
    return {
      elements,
      label: t(target.labelKey),
      stateLabel: tagRevealed ? t("gamepage.spotlightRevealed") : "",
      prepare: () => setGamepageSpotlightSkip([...revealIds]),
      cleanup: () => setGamepageSpotlightSkip([]),
      revealed: (element) => {
        let revealed = tagRevealed;
        hiddenByElement.get(element).forEach((id) => {
          if (revealIds.has(id)) revealed = true;
        });
        return revealed;
      },
      scroll: Boolean(target.block)
    };
  }
  function singleBlockPlan(selector, labelKey, collapse) {
    const root = document.querySelector(selector);
    if (!root) return null;
    const wasCollapsed = root.classList.contains("is-collapsed");
    return {
      elements: [root],
      label: t(labelKey),
      stateLabel: wasCollapsed ? t("gamepage.spotlightRevealed") : "",
      prepare: wasCollapsed ? () => collapse(root, false) : null,
      cleanup: wasCollapsed ? () => collapse(root, true) : null,
      revealed: wasCollapsed,
      scroll: true
    };
  }
  function linksPlan(route) {
    var _a, _b;
    const root = document.querySelector(".sp-links");
    if (!root || root.hidden) return null;
    if (!route.linkId) return { elements: [root], label: t("links.title"), scroll: true };
    let chip2 = null;
    eachNode(root.querySelectorAll("[data-sp-link-id]"), (node) => {
      if (!chip2 && node.dataset.spLinkId === route.linkId) chip2 = node;
    });
    if (!chip2) return { elements: [root], label: t("links.title"), scroll: true };
    const label2 = ((_b = (_a = chip2.querySelector(".sp-links__label")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) || t("links.title");
    return { elements: [chip2], label: label2, scroll: true };
  }
  function translationPlan(route, key) {
    if (route.scopeId) {
      const target = getTarget(route.scopeId);
      if (!target) return null;
      const elements2 = queryElements([target.selector]);
      return elements2.length ? { elements: elements2, label: t(target.labelKey), scroll: true } : null;
    }
    const label2 = t(TRANSLATION_LABELS[key] || "translation.title");
    if (TRANSLATION_UI_KEYS.has(key)) {
      const ui = queryElements(TRANSLATION_UI_SELECTORS);
      if (ui.length) return { elements: ui, label: label2, scroll: true };
    }
    const elements = queryElements(listTargets().map((target) => target.selector));
    return elements.length ? { elements, label: label2, scroll: true } : null;
  }
  function regionPlan(key) {
    if (key === "banner") {
      const elements2 = queryElements([".sp-region-banner"]);
      return elements2.length ? { elements: elements2, label: t("region.showBanner"), scroll: true } : null;
    }
    const elements = queryElements(REGION_UI_SELECTORS);
    if (!elements.length) return null;
    const labelKey = key === "mode" ? "region.mode" : key === "country" ? "region.country" : "region.enabled";
    return { elements, label: t(labelKey), scroll: true };
  }
  function revealHiddenAncestors(plan) {
    const state2 = readGamepageState();
    const hiddenByElement = /* @__PURE__ */ new Map();
    let anyHidden = false;
    for (let index = 0; index < plan.elements.length; index += 1) {
      const element = plan.elements[index];
      const ids = hidingBlocksFor(element, state2);
      hiddenByElement.set(element, ids);
      if (ids.size) anyHidden = true;
    }
    if (!anyHidden) return plan;
    const prepare = plan.prepare;
    const cleanup = plan.cleanup;
    const reveal = plan.revealed;
    return {
      ...plan,
      prepare: () => {
        const ids = /* @__PURE__ */ new Set();
        hiddenByElement.forEach((blockIds) => blockIds.forEach((id) => ids.add(id)));
        setGamepageSpotlightSkip([...ids]);
        prepare == null ? void 0 : prepare();
      },
      cleanup: () => {
        cleanup == null ? void 0 : cleanup();
        setGamepageSpotlightSkip([]);
      },
      revealed: (element) => {
        var _a;
        return ((_a = hiddenByElement.get(element)) == null ? void 0 : _a.size) > 0 || (typeof reveal === "function" ? reveal(element) : reveal === true);
      },
      stateLabel: plan.stateLabel || t("gamepage.spotlightRevealed")
    };
  }
  function buildPlan(route, key) {
    let plan = null;
    switch (route.kind) {
      case "gamepage":
        plan = gamepagePlan(route);
        break;
      case "prices":
        plan = singleBlockPlan(".sp-prices", "prices.title", setPricesCollapsed);
        break;
      case "dlc":
        plan = singleBlockPlan(".sp-dlc", "dlc.title", setDlcCollapsed);
        break;
      case "links":
        plan = linksPlan(route);
        break;
      case "translation":
        plan = translationPlan(route, key);
        break;
      case "region":
        plan = regionPlan(key);
        break;
      default:
        plan = null;
    }
    if (!plan || route.kind === "gamepage") return plan;
    return revealHiddenAncestors(plan);
  }
  function prefersReducedMotion() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches === true;
    } catch (e) {
      return false;
    }
  }
  function firstRendered(elements) {
    for (let index = 0; index < elements.length; index += 1) {
      if (elements[index].isConnected && elements[index].getClientRects().length > 0) {
        return elements[index];
      }
    }
    return null;
  }
  function firstInViewport(elements) {
    const viewport = window.innerHeight;
    for (let index = 0; index < elements.length; index += 1) {
      const element = elements[index];
      if (!element.isConnected) continue;
      const rect = element.getBoundingClientRect();
      if (rect.bottom > 8 && rect.top < viewport - 8) return element;
    }
    return null;
  }
  function isStillConnected() {
    if (!highlighted.length) return false;
    for (let index = 0; index < highlighted.length; index += 1) {
      if (highlighted[index].isConnected) return true;
    }
    return false;
  }
  function supportsMask() {
    try {
      return typeof CSS !== "undefined" && typeof CSS.supports === "function" && (CSS.supports("mask-image", "linear-gradient(#fff, #fff)") || CSS.supports("-webkit-mask-image", "linear-gradient(#fff, #fff)"));
    } catch (e) {
      return false;
    }
  }
  function visibleHoleRects(width, height) {
    const rects = [];
    for (let index = 0; index < highlighted.length; index += 1) {
      const element = highlighted[index];
      if (!element.isConnected) continue;
      const rect = element.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;
      if (rect.bottom <= 0 || rect.top >= height || rect.right <= 0 || rect.left >= width) continue;
      const left = Math.max(0, rect.left - SCRIM_PADDING);
      const top = Math.max(0, rect.top - SCRIM_PADDING);
      const right = Math.min(width, rect.right + SCRIM_PADDING);
      const bottom = Math.min(height, rect.bottom + SCRIM_PADDING);
      if (right > left && bottom > top) rects.push({ left, top, right, bottom });
    }
    return rects;
  }
  function updateScrim() {
    if (!scrimNode) return;
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const rects = visibleHoleRects(width, height);
    if (!rects.length) {
      scrimNode.style.opacity = "0";
      return;
    }
    const holes = rects.map((rect) => `<rect x="${Math.round(rect.left)}" y="${Math.round(rect.top)}" width="${Math.round(rect.right - rect.left)}" height="${Math.round(rect.bottom - rect.top)}" rx="6" fill="#000"/>`).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><mask id="h"><rect width="100%" height="100%" fill="#fff"/>${holes}</mask></defs><rect width="100%" height="100%" fill="#fff" mask="url(#h)"/></svg>`;
    const mask = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    scrimNode.style.webkitMaskImage = mask;
    scrimNode.style.maskImage = mask;
    scrimNode.style.webkitMaskSize = "100% 100%";
    scrimNode.style.maskSize = "100% 100%";
    scrimNode.style.opacity = "1";
  }
  function buildScrim() {
    var _a;
    removeScrim();
    if (!supportsMask()) return;
    scrimNode = el("div", SCRIM_CLASS);
    scrimNode.setAttribute("aria-hidden", "true");
    scrimNode.style.opacity = "0";
    ((_a = document.body) != null ? _a : document.documentElement).appendChild(scrimNode);
    scrimNode.getBoundingClientRect();
    updateScrim();
  }
  function removeScrim() {
    if (!scrimNode) return;
    scrimNode.remove();
    scrimNode = null;
  }
  function scheduleReposition() {
    if (repositionFrame) return;
    repositionFrame = requestAnimationFrame(() => {
      repositionFrame = 0;
      positionTag();
      updateScrim();
    });
  }
  function positionTag() {
    if (!tagNode || !highlighted.length) return;
    const element = firstInViewport(highlighted);
    if (!element) {
      tagNode.style.visibility = "hidden";
      return;
    }
    tagNode.style.visibility = "visible";
    const rect = element.getBoundingClientRect();
    const width = tagNode.offsetWidth || 180;
    const height = tagNode.offsetHeight || 24;
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));
    let top = rect.top - height - 8;
    if (top < 8) top = Math.min(Math.max(rect.top + 8, 8), window.innerHeight - height - 8);
    tagNode.style.left = `${Math.round(left)}px`;
    tagNode.style.top = `${Math.round(top)}px`;
  }
  function onViewportChange() {
    scheduleReposition();
  }
  function listenViewport() {
    if (listening) return;
    listening = true;
    window.addEventListener("scroll", onViewportChange, true);
    window.addEventListener("resize", onViewportChange);
  }
  function unlistenViewport() {
    if (!listening) return;
    listening = false;
    window.removeEventListener("scroll", onViewportChange, true);
    window.removeEventListener("resize", onViewportChange);
  }
  function buildTag(label2, stateLabel) {
    var _a;
    removeTag();
    tagNode = el("div", TAG_CLASS);
    tagNode.setAttribute("aria-hidden", "true");
    tagNode.appendChild(el("span", TAG_LABEL_CLASS, label2));
    if (stateLabel) tagNode.appendChild(el("span", TAG_STATE_CLASS, stateLabel));
    ((_a = document.body) != null ? _a : document.documentElement).appendChild(tagNode);
    scheduleReposition();
  }
  function removeTag() {
    if (!tagNode) return;
    tagNode.remove();
    tagNode = null;
  }
  function scheduleScroll(elements) {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(() => {
      scrollTimer = 0;
      const element = firstRendered(elements);
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const visible2 = Math.max(0, Math.min(rect.bottom, viewport) - Math.max(rect.top, 0));
      const wanted = Math.max(120, Math.min(rect.height, viewport) * 0.5);
      if (visible2 >= wanted) return;
      element.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: prefersReducedMotion() ? "auto" : "smooth"
      });
      scheduleReposition();
    }, SCROLL_INTENT_MS);
  }
  function clearHighlightClasses() {
    for (let index = 0; index < highlighted.length; index += 1) {
      highlighted[index].classList.remove(HIGHLIGHT_CLASS, REVEALED_CLASS);
    }
    highlighted = [];
  }
  function showLiveSpotlight(pageId, key) {
    var _a;
    const route = spotlightKeyRoute(pageId, key);
    if (!route) {
      clearLiveSpotlight();
      return;
    }
    const routeId = `${pageId}|${key}`;
    if (routeId === activeRouteId && isStillConnected()) {
      scheduleReposition();
      return;
    }
    clearLiveSpotlight();
    const plan = buildPlan(route, key);
    if (!plan || !plan.elements.length) return;
    activeRouteId = routeId;
    activeCleanup = plan.cleanup || null;
    (_a = plan.prepare) == null ? void 0 : _a.call(plan);
    highlighted = plan.elements;
    for (let index = 0; index < highlighted.length; index += 1) {
      const element = highlighted[index];
      element.classList.add(HIGHLIGHT_CLASS);
      const revealed = typeof plan.revealed === "function" ? plan.revealed(element) : plan.revealed === true;
      if (revealed) element.classList.add(REVEALED_CLASS);
    }
    buildTag(plan.label, plan.stateLabel);
    buildScrim();
    listenViewport();
    if (plan.scroll !== false) scheduleScroll(highlighted);
  }
  function clearLiveSpotlight() {
    window.clearTimeout(scrollTimer);
    scrollTimer = 0;
    if (repositionFrame) {
      cancelAnimationFrame(repositionFrame);
      repositionFrame = 0;
    }
    unlistenViewport();
    clearHighlightClasses();
    removeTag();
    removeScrim();
    activeRouteId = null;
    if (activeCleanup) {
      const cleanup = activeCleanup;
      activeCleanup = null;
      cleanup();
    }
  }
  const SECTION_EVENTS = {
    appearance: "settings:appearance",
    translation: "settings:translation",
    gamepage: "settings:gamepage",
    prices: "settings:prices",
    links: "settings:links",
    dlc: "settings:dlc",
    region: "settings:region"
  };
  const pages = /* @__PURE__ */ new Map();
  let activePageId = null;
  let panelOpen = false;
  let draft = null;
  let baseline = null;
  let lastApplied = null;
  let dockRoot = null;
  let panelEl = null;
  let railEl = null;
  let headTitleEl = null;
  let chipsEl = null;
  let statusEl = null;
  let saveButton = null;
  let searchInput = null;
  let searchClear = null;
  let searchResultsEl = null;
  let searchIndex = null;
  let searchMatches = [];
  let activeResult = -1;
  let previewEl = null;
  let previewBodyEl = null;
  let previewToggle = null;
  let previewModule = null;
  let previewCollapsed = false;
  let previousFocus = null;
  let closeTimer = 0;
  let previewTimer = 0;
  let relabelQueued = false;
  let ownSave = false;
  let unsubscribeSaved = null;
  let dragging = null;
  let resizeRaf = 0;
  let wantedWidth = readStoredWidth();
  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }
  function readStored(key, fallback) {
    try {
      const value = GM_getValue(key, fallback);
      return value === void 0 ? fallback : value;
    } catch (e) {
      return fallback;
    }
  }
  function writeStored(key, value) {
    try {
      GM_setValue(key, value);
    } catch (e) {
    }
  }
  function readStoredWidth() {
    const value = Number(readStored(SETTINGS_DOCK_KEY, DOCK_DEFAULT));
    if (!Number.isFinite(value) || value <= 0) return DOCK_DEFAULT;
    return Math.min(DOCK_MAX, Math.max(DOCK_MIN, Math.round(value)));
  }
  function getScriptVersion() {
    var _a;
    try {
      if (typeof GM_info !== "undefined" && ((_a = GM_info.script) == null ? void 0 : _a.version)) {
        return GM_info.script.version;
      }
    } catch (e) {
    }
    return "";
  }
  function registerPage(page) {
    if (!(page == null ? void 0 : page.id) || typeof page.renderInto !== "function") return;
    pages.set(page.id, page);
  }
  function resolveInitialPage() {
    const stored = readStored(SETTINGS_TAB_KEY, "");
    if (typeof stored === "string" && pages.has(stored)) return stored;
    return pages.keys().next().value || null;
  }
  function updateTriggerState(open) {
    const trigger = document.getElementById("sp-settings-btn");
    if (!trigger) return;
    trigger.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
  }
  function countLeafChanges(next, prev) {
    if (Array.isArray(next) || Array.isArray(prev)) {
      return JSON.stringify(next) === JSON.stringify(prev) ? 0 : 1;
    }
    if (next && prev && typeof next === "object" && typeof prev === "object") {
      const keys = /* @__PURE__ */ new Set([...Object.keys(next), ...Object.keys(prev)]);
      let count = 0;
      for (const key of keys) count += countLeafChanges(next[key], prev[key]);
      return count;
    }
    return next === prev ? 0 : 1;
  }
  function chip(text, tone) {
    return el("span", `sp-panel-dock__chip sp-panel-dock__chip--${tone}`, text);
  }
  function buildHeader() {
    const header = el("header", "sp-panel-dock__header");
    const brand = el("div", "sp-panel-dock__brand");
    brand.appendChild(el("span", "sp-panel__title", SCRIPT_NAME));
    const version = getScriptVersion();
    if (version) brand.appendChild(el("span", "sp-panel__version", `v${version}`));
    const search = el("div", "sp-panel-dock__search");
    const searchIcon = el("span", "sp-panel-dock__search-icon");
    searchIcon.setAttribute("aria-hidden", "true");
    searchIcon.innerHTML = getIconSvg("search");
    searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.className = "sp-panel-dock__search-input";
    searchInput.placeholder = t("panel.searchPlaceholder");
    searchInput.setAttribute("aria-label", t("panel.search"));
    searchInput.setAttribute("autocomplete", "off");
    searchInput.setAttribute("spellcheck", "false");
    searchInput.setAttribute("role", "combobox");
    searchInput.setAttribute("aria-autocomplete", "list");
    searchInput.setAttribute("aria-expanded", "false");
    searchInput.setAttribute("aria-controls", "sp-settings-search-results");
    searchInput.dataset.spSearch = "";
    searchClear = el("button", "sp-panel-dock__search-clear", "×");
    searchClear.type = "button";
    searchClear.setAttribute("aria-label", t("panel.searchClear"));
    searchClear.dataset.spSearchClear = "";
    searchClear.hidden = true;
    searchInput.addEventListener("input", () => {
      searchClear.hidden = !searchInput.value;
      updateSearchResults();
    });
    searchInput.addEventListener("keydown", onSearchKeydown);
    searchInput.addEventListener("focus", () => {
      if (searchInput.value) updateSearchResults();
    });
    searchInput.addEventListener("blur", () => {
      window.setTimeout(() => {
        if (document.activeElement !== searchInput) hideSearchResults();
      }, 120);
    });
    search.append(searchIcon, searchInput, searchClear);
    searchResultsEl = el("div", "sp-panel-dock__results");
    searchResultsEl.id = "sp-settings-search-results";
    searchResultsEl.setAttribute("role", "listbox");
    searchResultsEl.setAttribute("aria-label", t("panel.searchResults"));
    searchResultsEl.hidden = true;
    searchResultsEl.addEventListener("mousedown", (event) => {
      if (event.target.closest("[data-sp-result]")) event.preventDefault();
    });
    searchResultsEl.addEventListener("click", (event) => {
      const option = event.target.closest("[data-sp-result]");
      if (!option) return;
      jumpToResult(Number(option.dataset.spResult));
    });
    searchResultsEl.addEventListener("mousemove", (event) => {
      const option = event.target.closest("[data-sp-result]");
      if (!option) return;
      setActiveResult(Number(option.dataset.spResult));
    });
    const close2 = el("button", "sp-panel__close sp-panel-dock__close", "×");
    close2.type = "button";
    close2.dataset.sp = "close";
    close2.setAttribute("aria-label", t("common.close"));
    header.append(brand, search, close2, searchResultsEl);
    return header;
  }
  function buildRail() {
    railEl.replaceChildren();
    const groups = [
      ["settings", t("panel.groupSettings")],
      ["system", t("panel.groupSystem")]
    ];
    for (const [group, label2] of groups) {
      const groupPages = [...pages.values()].filter(
        (page) => (page.group === "system" ? "system" : "settings") === group
      );
      if (!groupPages.length) continue;
      railEl.appendChild(el("div", "sp-panel-dock__rail-group", label2));
      for (const page of groupPages) {
        const item = el("button", "sp-panel-dock__rail-item");
        item.type = "button";
        item.dataset.spPageId = page.id;
        item.setAttribute("aria-controls", `sp-settings-page-${page.id}`);
        item.setAttribute("aria-current", String(page.id === activePageId));
        item.tabIndex = page.id === activePageId ? 0 : -1;
        item.title = page.descKey ? `${t(page.titleKey)} — ${t(page.descKey)}` : t(page.titleKey);
        if (page.icon && getIconSvg(page.icon)) {
          const icon = el("span", "sp-panel-dock__rail-icon");
          icon.setAttribute("aria-hidden", "true");
          icon.innerHTML = getIconSvg(page.icon);
          item.appendChild(icon);
        }
        item.appendChild(el("span", "sp-panel-dock__rail-label", t(page.titleKey)));
        if (page.id === "cache") {
          const badge = el("span", "sp-panel__tab-badge");
          badge.dataset.spCacheTabBadge = "";
          item.appendChild(badge);
        }
        item.addEventListener("click", () => switchPanelPage(page.id));
        item.addEventListener("keydown", onRailKeydown);
        railEl.appendChild(item);
      }
    }
  }
  function buildFooter() {
    const footer = el("footer", "sp-panel__footer sp-panel-dock__footer");
    statusEl = el("div", "sp-panel-dock__status");
    statusEl.setAttribute("aria-live", "polite");
    const actions = el("div", "sp-panel__footer-actions");
    const resetButton = el("button", "sp-button sp-button--danger", t("common.reset"));
    resetButton.type = "button";
    resetButton.dataset.sp = "reset";
    resetButton.style.marginRight = "auto";
    const cancelButton = el("button", "sp-button sp-button--ghost", t("common.cancel"));
    cancelButton.type = "button";
    cancelButton.dataset.sp = "close";
    saveButton = el("button", "sp-button", t("common.save"));
    saveButton.type = "button";
    saveButton.dataset.sp = "save";
    actions.append(resetButton, cancelButton, saveButton);
    footer.append(statusEl, actions);
    return footer;
  }
  function buildPreview() {
    previewEl = el("div", "sp-panel__preview");
    const bar = el("div", "sp-panel__preview-head");
    bar.appendChild(el("span", "sp-panel__preview-title", t("panel.previewTitle")));
    const hint = el("span", "sp-panel__preview-hint", t("panel.previewHint"));
    hint.title = t("panel.previewHint");
    bar.appendChild(hint);
    previewToggle = el("button", "sp-panel__preview-collapse");
    previewToggle.type = "button";
    previewToggle.dataset.sp = "preview-collapse";
    bar.appendChild(previewToggle);
    previewBodyEl = el("div", "sp-panel__preview-body");
    previewBodyEl.id = "sp-settings-preview-body";
    previewToggle.setAttribute("aria-controls", previewBodyEl.id);
    previewEl.append(bar, previewBodyEl);
    previewEl.hidden = true;
    previewCollapsed = readStored(SETTINGS_PREVIEW_KEY, false) === true;
    applyPreviewState();
    return previewEl;
  }
  function applyPreviewState() {
    if (!previewEl || !previewToggle) return;
    previewEl.classList.toggle("is-collapsed", previewCollapsed);
    previewToggle.innerHTML = getIconSvg(previewCollapsed ? "chevronDown" : "chevronUp");
    previewToggle.setAttribute("aria-expanded", String(!previewCollapsed));
    const label2 = t(previewCollapsed ? "panel.previewExpand" : "panel.previewCollapse");
    previewToggle.title = label2;
    previewToggle.setAttribute("aria-label", label2);
  }
  function togglePreviewCollapsed() {
    previewCollapsed = !previewCollapsed;
    writeStored(SETTINGS_PREVIEW_KEY, previewCollapsed);
    applyPreviewState();
  }
  function renderPreview() {
    var _a;
    if (!previewEl || !previewBodyEl) return;
    const id = (_a = pages.get(activePageId)) == null ? void 0 : _a.preview;
    if (!id || !draft) {
      previewEl.hidden = true;
      unmountPreview();
      return;
    }
    previewEl.hidden = false;
    if ((previewModule == null ? void 0 : previewModule.id) !== id) {
      unmountPreview();
      const board = getPreview(id);
      if (board) {
        previewModule = { id, ...board };
        board.node.setAttribute("aria-hidden", "true");
        previewBodyEl.appendChild(board.node);
      }
    }
    previewModule == null ? void 0 : previewModule.update(draft);
    applyPreviewState();
  }
  function unmountPreview() {
    previewModule = null;
    previewBodyEl == null ? void 0 : previewBodyEl.replaceChildren();
  }
  function onPreviewPoint(event) {
    var _a, _b;
    const node = (_b = (_a = event.target) == null ? void 0 : _a.closest) == null ? void 0 : _b.call(_a, "[data-sp-preview]");
    if (!node) return;
    const key = node.dataset.spPreview || null;
    previewModule == null ? void 0 : previewModule.highlight(key);
    syncLiveSpotlight(key);
  }
  function onPreviewLeave(event) {
    var _a, _b, _c, _d, _e;
    const node = (_b = (_a = event.target) == null ? void 0 : _a.closest) == null ? void 0 : _b.call(_a, "[data-sp-preview]");
    if (!node) return;
    const next = (_d = (_c = event.relatedTarget) == null ? void 0 : _c.closest) == null ? void 0 : _d.call(_c, "[data-sp-preview]");
    if (next === node) return;
    previewModule == null ? void 0 : previewModule.highlight(null);
    syncLiveSpotlight((_e = next == null ? void 0 : next.dataset.spPreview) != null ? _e : null);
  }
  function syncLiveSpotlight(key) {
    if (!panelOpen || !key || isFullDock(window.innerWidth)) {
      clearLiveSpotlight();
      return;
    }
    showLiveSpotlight(activePageId, key);
  }
  function buildDock() {
    dockRoot = el("div", "sp-panel-dock");
    dockRoot.id = "sp-settings-dock";
    dockRoot.hidden = true;
    panelEl = el("div", "sp-panel sp-panel-dock__panel");
    panelEl.setAttribute("role", "complementary");
    panelEl.setAttribute("aria-label", t("menu.settings"));
    const resizer = el("div", "sp-panel-dock__resizer");
    resizer.setAttribute("role", "separator");
    resizer.setAttribute("aria-orientation", "vertical");
    resizer.setAttribute("aria-label", t("panel.resize"));
    resizer.setAttribute("aria-valuemin", String(DOCK_MIN));
    resizer.setAttribute("aria-valuemax", String(DOCK_MAX));
    resizer.tabIndex = 0;
    resizer.addEventListener("pointerdown", onResizeStart);
    resizer.addEventListener("keydown", onResizerKeydown);
    const main = el("div", "sp-panel-dock__main");
    railEl = el("nav", "sp-panel-dock__rail");
    railEl.setAttribute("aria-label", t("menu.settings"));
    buildRail();
    const content = el("div", "sp-panel-dock__content");
    const head = el("div", "sp-panel-dock__head");
    headTitleEl = el("h2", "sp-panel-dock__title");
    chipsEl = el("div", "sp-panel-dock__chips");
    head.append(headTitleEl, chipsEl);
    const pagesEl = el("div", "sp-panel__body sp-panel-dock__pages");
    for (const id of pages.keys()) {
      const section = el("section", "sp-panel-dock__page");
      section.id = `sp-settings-page-${id}`;
      section.dataset.spPage = id;
      section.hidden = true;
      pagesEl.appendChild(section);
    }
    content.append(head, buildPreview(), pagesEl, buildFooter());
    main.append(railEl, content);
    panelEl.append(resizer, buildHeader(), main);
    dockRoot.appendChild(panelEl);
    document.body.appendChild(dockRoot);
  }
  function onRailKeydown(event) {
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(event.key) || !railEl) return;
    const items = toArray(railEl.querySelectorAll("button[data-sp-page-id]"));
    if (!items.length) return;
    event.preventDefault();
    const index = items.indexOf(event.currentTarget);
    let next = index;
    if (event.key === "ArrowDown") next = (index + 1) % items.length;
    if (event.key === "ArrowUp") next = (index - 1 + items.length) % items.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = items.length - 1;
    switchPanelPage(items[next].dataset.spPageId);
  }
  function switchPanelPage(id) {
    var _a;
    if (!panelOpen || !draft || !pages.has(id)) return;
    clearLiveSpotlight();
    activePageId = id;
    writeStored(SETTINGS_TAB_KEY, id);
    renderContent();
    (_a = railEl == null ? void 0 : railEl.querySelector(`button[data-sp-page-id="${id}"]`)) == null ? void 0 : _a.focus({ preventScroll: true });
  }
  function updateHead() {
    const page = pages.get(activePageId);
    headTitleEl.textContent = page ? t(page.titleKey) : "";
    chipsEl.replaceChildren();
    if (!page || page.group === "system") return;
    if (page.livePreview !== false) chipsEl.appendChild(chip(t("panel.livePreview"), "live"));
    if (page.saveReason) {
      const saveChip2 = chip(t("panel.appliesOnSave"), "save");
      saveChip2.title = t(page.saveReason);
      chipsEl.appendChild(saveChip2);
    }
  }
  function updateRailState() {
    if (!railEl) return;
    eachNode(railEl.querySelectorAll("button[data-sp-page-id]"), (item) => {
      const current2 = item.dataset.spPageId === activePageId;
      item.setAttribute("aria-current", String(current2));
      item.tabIndex = current2 ? 0 : -1;
    });
  }
  function updateFooter() {
    if (!statusEl || !draft || !baseline) return;
    const count = countLeafChanges(draft, baseline);
    statusEl.textContent = count ? t("panel.unsavedChanges", { count }) : t("panel.noChanges");
    statusEl.classList.toggle("is-dirty", count > 0);
    if (saveButton) saveButton.disabled = count === 0;
  }
  function ensurePage(id) {
    if (!dockRoot || !draft || !id) return;
    const section = dockRoot.querySelector(`[data-sp-page="${id}"]`);
    const page = pages.get(id);
    if (!section || !page || section.dataset.spBuilt) return;
    section.replaceChildren();
    page.renderInto(section, draft);
    section.dataset.spBuilt = "1";
    refreshSegmented(section);
    if (id === "cache") paintCachePane(dockRoot);
  }
  function rebuildBuiltPages() {
    if (!dockRoot) return;
    clearLiveSpotlight();
    eachNode(dockRoot.querySelectorAll("[data-sp-page]"), (section) => {
      if (!section.dataset.spBuilt) return;
      delete section.dataset.spBuilt;
      section.replaceChildren();
    });
    buildAllPages();
  }
  const SEARCH_INDEX_BUDGET_MS = 50;
  function buildAllPages() {
    if (!dockRoot) return;
    const started = performance.now();
    resetFindCounter();
    eachNode(dockRoot.querySelectorAll("[data-sp-page]"), (section) => {
      ensurePage(section.dataset.spPage);
    });
    const cost = performance.now() - started;
    if (cost > SEARCH_INDEX_BUDGET_MS) {
      searchIndex = null;
    } else {
      buildSearchIndex();
    }
    logInfo$1("settings", "built settings pages", {
      ms: Math.round(cost),
      entries: searchIndex ? searchIndex.length : "lazy"
    });
  }
  function buildSearchIndex() {
    searchIndex = [];
    if (!dockRoot) return;
    eachNode(dockRoot.querySelectorAll("[data-sp-page]"), (section) => {
      const page = pages.get(section.dataset.spPage);
      if (!page) return;
      const pageTitle = t(page.titleKey);
      eachNode(section.querySelectorAll("[data-sp-find]"), (node) => {
        var _a;
        const label2 = node.dataset.spLabel;
        if (!label2) return;
        const hint = node.querySelector(".sp-hint");
        const sectionTitle = (_a = node.closest(".sp-panel__section")) == null ? void 0 : _a.querySelector(".sp-panel__section-title");
        searchIndex.push({
          label: label2,
          hint: hint ? hint.textContent.trim() : "",
          section: sectionTitle ? sectionTitle.textContent.trim() : "",
          pageTitle,
          pageId: page.id,
          node
        });
      });
    });
  }
  function ensureSearchIndex() {
    if (!searchIndex) buildSearchIndex();
    return searchIndex || [];
  }
  function renderContent() {
    if (!dockRoot) return;
    updateHead();
    updateRailState();
    eachNode(dockRoot.querySelectorAll("[data-sp-page]"), (section) => {
      section.hidden = section.dataset.spPage !== activePageId;
    });
    ensurePage(activePageId);
    renderPreview();
    updateFooter();
    paintCachePane(dockRoot);
    requestAnimationFrame(() => refreshSegmented(dockRoot));
  }
  function emitSections(sections, language) {
    for (const section of sections) {
      const event = SECTION_EVENTS[section];
      if (event) {
        emit(event);
        continue;
      }
      if (section === "language" || section === "toasts") {
        emit("settings:language", language);
      }
    }
  }
  function applyPreviewNow() {
    if (!panelOpen || !draft || !baseline) return;
    const safe = applySafePreview(draft, baseline);
    setSettingsPreview(safe);
    const changed = changedSections(safe, lastApplied);
    const languageChanged = safe.language !== (lastApplied == null ? void 0 : lastApplied.language);
    lastApplied = safe;
    if (languageChanged) {
      configureLocale(safe.language);
      queueRelabel();
    }
    emitSections(changed, safe.language);
    previewModule == null ? void 0 : previewModule.update(draft);
    updateFooter();
  }
  function schedulePreview() {
    if (!panelOpen || !draft) return;
    window.clearTimeout(previewTimer);
    previewTimer = window.setTimeout(() => {
      previewTimer = 0;
      applyPreviewNow();
    }, SETTINGS_PREVIEW_DEBOUNCE_MS);
  }
  function relabelChrome() {
    if (!dockRoot) return;
    panelEl == null ? void 0 : panelEl.setAttribute("aria-label", t("menu.settings"));
    railEl == null ? void 0 : railEl.setAttribute("aria-label", t("menu.settings"));
    buildRail();
    const resizer = dockRoot.querySelector(".sp-panel-dock__resizer");
    resizer == null ? void 0 : resizer.setAttribute("aria-label", t("panel.resize"));
    const close2 = dockRoot.querySelector(".sp-panel-dock__close");
    close2 == null ? void 0 : close2.setAttribute("aria-label", t("common.close"));
    if (searchInput) {
      searchInput.placeholder = t("panel.searchPlaceholder");
      searchInput.setAttribute("aria-label", t("panel.search"));
    }
    searchClear == null ? void 0 : searchClear.setAttribute("aria-label", t("panel.searchClear"));
    searchResultsEl == null ? void 0 : searchResultsEl.setAttribute("aria-label", t("panel.searchResults"));
    const previewTitle = dockRoot.querySelector(".sp-panel__preview-title");
    if (previewTitle) previewTitle.textContent = t("panel.previewTitle");
    const previewHint = dockRoot.querySelector(".sp-panel__preview-hint");
    if (previewHint) {
      previewHint.textContent = t("panel.previewHint");
      previewHint.title = t("panel.previewHint");
    }
    applyPreviewVisibility();
    const reset = dockRoot.querySelector('[data-sp="reset"]');
    if (reset) reset.textContent = t("common.reset");
    const cancel = dockRoot.querySelector('[data-sp="close"].sp-button');
    if (cancel) cancel.textContent = t("common.cancel");
    if (saveButton) saveButton.textContent = t("common.save");
    updateHead();
    updateFooter();
  }
  function queueRelabel() {
    if (relabelQueued) return;
    relabelQueued = true;
    queueMicrotask(() => {
      relabelQueued = false;
      if (!panelOpen || !dockRoot) return;
      relabelChrome();
      rebuildBuiltPages();
      paintCachePane(dockRoot);
      if (searchResultsEl && !searchResultsEl.hidden) {
        if (searchInput == null ? void 0 : searchInput.value) updateSearchResults();
        else hideSearchResults();
      }
    });
  }
  function replaceDraft(next) {
    for (const key of Object.keys(draft)) delete draft[key];
    Object.assign(draft, clone(next));
  }
  function handleSettingsSaved(next, patch) {
    if (ownSave || !panelOpen || !draft) return;
    baseline = clone(next);
    replaceDraft(mergeSettingsPatch(draft, patch));
    lastApplied = applySafePreview(draft, baseline);
    const languageChanged = next.language !== (lastApplied == null ? void 0 : lastApplied.language);
    if (languageChanged) {
      configureLocale(next.language);
      queueRelabel();
    }
    rebuildBuiltPages();
    updateFooter();
    schedulePreview();
  }
  function onDockClick(event) {
    var _a, _b, _c, _d, _e;
    if ((_b = (_a = event.target).closest) == null ? void 0 : _b.call(_a, "[data-sp-search-clear]")) {
      clearSearch();
      return;
    }
    const action = (_e = (_d = (_c = event.target).closest) == null ? void 0 : _d.call(_c, "[data-sp]")) == null ? void 0 : _e.dataset.sp;
    if (action === "preview-collapse") {
      togglePreviewCollapsed();
      return;
    }
    if (action === "close") {
      closeDock({ restore: true });
      return;
    }
    if (action === "save") {
      saveDock();
      return;
    }
    if (action === "reset") {
      void resetDock();
      return;
    }
    if (action === "cache-list-toggle") {
      event.preventDefault();
      const toggle = event.target.closest('[data-sp="cache-list-toggle"]');
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      const list = dockRoot.querySelector("[data-sp-cache-list]");
      if (list) list.hidden = expanded;
      return;
    }
    if (action === "cache-remove") {
      event.preventDefault();
      const button = event.target.closest('[data-sp="cache-remove"]');
      paintCachePane(dockRoot, { removeKey: button.dataset.spCacheKey });
    }
  }
  function onDraftMutated(event) {
    var _a, _b;
    if (!panelOpen || !draft) return;
    if ((_b = (_a = event.target).closest) == null ? void 0 : _b.call(_a, "[data-sp-search]")) return;
    updateFooter();
    schedulePreview();
  }
  function clearSearch() {
    if (!searchInput) return;
    searchInput.value = "";
    if (searchClear) searchClear.hidden = true;
    hideSearchResults();
    searchInput.focus({ preventScroll: true });
  }
  function hideSearchResults() {
    if (!searchResultsEl) return;
    searchResultsEl.hidden = true;
    searchResultsEl.replaceChildren();
    searchMatches = [];
    activeResult = -1;
    searchInput == null ? void 0 : searchInput.setAttribute("aria-expanded", "false");
    searchInput == null ? void 0 : searchInput.removeAttribute("aria-activedescendant");
  }
  function updateSearchResults() {
    if (!searchInput || !searchResultsEl) return;
    const query = searchInput.value;
    if (!query.trim()) {
      hideSearchResults();
      return;
    }
    searchMatches = searchEntries(ensureSearchIndex(), query, 40);
    activeResult = searchMatches.length ? 0 : -1;
    renderSearchResults();
  }
  function renderSearchResults() {
    if (!searchResultsEl || !searchInput) return;
    searchResultsEl.replaceChildren();
    searchResultsEl.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
    if (!searchMatches.length) {
      const empty = el("div", "sp-panel-dock__results-empty");
      empty.appendChild(el("div", "sp-panel-dock__result-label", t("panel.searchEmpty")));
      empty.appendChild(el("p", "sp-panel-dock__results-empty-hint", t("panel.searchEmptyHint")));
      const clear = el("button", "sp-button sp-button--ghost", t("panel.searchClear"));
      clear.type = "button";
      clear.dataset.spSearchClear = "";
      empty.appendChild(clear);
      searchResultsEl.appendChild(empty);
      searchInput.removeAttribute("aria-activedescendant");
      return;
    }
    searchMatches.forEach((entry, index) => {
      const option = el("button", "sp-panel-dock__result");
      option.type = "button";
      option.id = `sp-settings-result-${index}`;
      option.dataset.spResult = String(index);
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", String(index === activeResult));
      if (index === activeResult) option.classList.add("is-active");
      const text = el("span", "sp-panel-dock__result-text");
      text.appendChild(el("span", "sp-panel-dock__result-label", entry.label));
      const crumb = [entry.pageTitle, entry.section].filter(Boolean).join(" › ");
      if (crumb) text.appendChild(el("span", "sp-panel-dock__result-crumb", crumb));
      option.appendChild(text);
      if (entry.hint) option.appendChild(el("span", "sp-panel-dock__result-hint", entry.hint));
      searchResultsEl.appendChild(option);
    });
    searchInput.setAttribute("aria-activedescendant", `sp-settings-result-${activeResult}`);
  }
  function setActiveResult(index) {
    if (!searchResultsEl || !searchMatches.length) return;
    const next = Math.min(searchMatches.length - 1, Math.max(0, index));
    if (next === activeResult) return;
    activeResult = next;
    eachNode(searchResultsEl.querySelectorAll("[data-sp-result]"), (option) => {
      const current2 = Number(option.dataset.spResult) === next;
      option.classList.toggle("is-active", current2);
      option.setAttribute("aria-selected", String(current2));
      if (current2) option.scrollIntoView({ block: "nearest" });
    });
    searchInput == null ? void 0 : searchInput.setAttribute("aria-activedescendant", `sp-settings-result-${next}`);
  }
  function onSearchKeydown(event) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!searchResultsEl || searchResultsEl.hidden || !searchMatches.length) return;
      event.preventDefault();
      event.stopPropagation();
      const step2 = event.key === "ArrowDown" ? 1 : -1;
      setActiveResult((activeResult + step2 + searchMatches.length) % searchMatches.length);
      return;
    }
    if (event.key === "Enter") {
      if (!searchResultsEl || searchResultsEl.hidden || activeResult < 0) return;
      event.preventDefault();
      event.stopPropagation();
      jumpToResult(activeResult);
      return;
    }
    if (event.key === "Escape" && (searchInput == null ? void 0 : searchInput.value)) {
      event.preventDefault();
      event.stopPropagation();
      clearSearch();
    }
  }
  function jumpToResult(index) {
    const entry = searchMatches[index];
    if (!entry || !dockRoot) return;
    hideSearchResults();
    if (entry.pageId !== activePageId) switchPanelPage(entry.pageId);
    const node = entry.node;
    if (!node || !node.isConnected) return;
    node.scrollIntoView({ block: "center" });
    const focusable = node.querySelector("input, select, textarea, button, a[href]");
    if (focusable) focusable.focus({ preventScroll: true });
    node.classList.remove("is-found");
    void node.offsetWidth;
    node.classList.add("is-found");
    window.setTimeout(() => node.classList.remove("is-found"), 1200);
  }
  function onWindowKeydown(event) {
    if (!panelOpen || !dockRoot) return;
    const inside = dockRoot.contains(document.activeElement) || document.activeElement === document.body;
    if (!inside) return;
    if (event.key === "Escape") {
      if (searchInput && searchInput.value) {
        event.preventDefault();
        clearSearch();
        return;
      }
      event.preventDefault();
      closeDock({ restore: true });
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      searchInput == null ? void 0 : searchInput.focus();
      searchInput == null ? void 0 : searchInput.select();
    }
  }
  function applyGeometry() {
    if (!dockRoot || !panelEl) return;
    const viewport = window.innerWidth;
    const width = clampDockWidth(wantedWidth, viewport);
    const full = isFullDock(viewport);
    panelEl.style.width = full ? "100%" : `${width}px`;
    document.documentElement.style.setProperty("--sp-settings-panel", `${width}px`);
    document.documentElement.style.setProperty("--sp-settings-dock", `${dockOffset(width, viewport)}px`);
    dockRoot.classList.toggle("is-full", full);
    dockRoot.classList.toggle("is-compact", isCompactDock(width, viewport));
    const resizer = dockRoot.querySelector(".sp-panel-dock__resizer");
    if (resizer) {
      resizer.setAttribute("aria-valuenow", String(width));
      resizer.tabIndex = full ? -1 : 0;
    }
  }
  function onWindowResize() {
    if (!panelOpen) return;
    if (isFullDock(window.innerWidth)) clearLiveSpotlight();
    document.documentElement.classList.toggle("sp-settings-full", isFullDock(window.innerWidth));
    applyGeometry();
  }
  function onResizeStart(event) {
    if (!panelOpen || isFullDock(window.innerWidth)) return;
    event.preventDefault();
    dragging = {
      startX: event.clientX,
      startWidth: clampDockWidth(wantedWidth, window.innerWidth)
    };
    document.documentElement.classList.add("sp-settings-resizing");
    window.addEventListener("pointermove", onResizeMove);
    window.addEventListener("pointerup", onResizeEnd, { once: true });
    window.addEventListener("pointercancel", onResizeEnd, { once: true });
  }
  function onResizeMove(event) {
    if (!dragging) return;
    const next = dragging.startWidth + (dragging.startX - event.clientX);
    wantedWidth = Math.min(DOCK_MAX, Math.max(DOCK_MIN, Math.round(next)));
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      applyGeometry();
    });
  }
  function onResizeEnd() {
    if (!dragging) return;
    dragging = null;
    if (resizeRaf) {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = 0;
    }
    window.removeEventListener("pointermove", onResizeMove);
    window.removeEventListener("pointerup", onResizeEnd);
    window.removeEventListener("pointercancel", onResizeEnd);
    document.documentElement.classList.remove("sp-settings-resizing");
    writeStored(SETTINGS_DOCK_KEY, wantedWidth);
    applyGeometry();
  }
  function onResizerKeydown(event) {
    if (!panelOpen) return;
    const step2 = event.shiftKey ? 48 : 16;
    let next = wantedWidth;
    if (event.key === "ArrowLeft") next += step2;
    else if (event.key === "ArrowRight") next -= step2;
    else if (event.key === "Home") next = DOCK_MIN;
    else if (event.key === "End") next = DOCK_MAX;
    else return;
    event.preventDefault();
    wantedWidth = Math.min(DOCK_MAX, Math.max(DOCK_MIN, Math.round(next)));
    writeStored(SETTINGS_DOCK_KEY, wantedWidth);
    applyGeometry();
  }
  async function resetDock() {
    const confirmed = await confirmDialog({
      title: t("common.reset"),
      message: t("reset.confirm"),
      confirmLabel: t("common.reset")
    });
    if (!confirmed || !panelOpen || !draft) return;
    replaceDraft(getDefaults());
    rebuildBuiltPages();
    updateFooter();
    applyPreviewNow();
  }
  function saveDock() {
    var _a;
    if (!draft) return;
    const previousTarget = (_a = baseline == null ? void 0 : baseline.translation) == null ? void 0 : _a.targetLanguage;
    ownSave = true;
    endSettingsPreview();
    const saved2 = saveSettings(clone(draft));
    ownSave = false;
    baseline = clone(saved2);
    configureLocale(saved2.language);
    emit("settings:language", saved2.language);
    for (const event of Object.values(SECTION_EVENTS)) emit(event);
    if (saved2.translation.targetLanguage !== previousTarget) {
      clearTranslationCache();
      showToast({
        type: "success",
        title: t("toast.saved"),
        message: t("toast.cacheCleared")
      });
    } else {
      showToast({ type: "success", title: t("toast.saved") });
    }
    closeDock({ restore: false });
  }
  function restoreFocus() {
    const target = previousFocus;
    previousFocus = null;
    if (target && target.isConnected && typeof target.focus === "function") {
      target.focus({ preventScroll: true });
    }
  }
  function restorePreview(connected) {
    const sections = lastApplied && baseline ? changedSections(lastApplied, baseline) : [];
    const language = baseline == null ? void 0 : baseline.language;
    endSettingsPreview();
    if (language) configureLocale(language);
    if (connected) emitSections(sections, language);
  }
  function togglePanel(force) {
    const open = typeof force === "boolean" ? force : !panelOpen;
    if (open === panelOpen) return;
    if (open) openDock();
    else closeDock({ restore: true });
  }
  function installWindowListeners() {
    window.addEventListener("resize", onWindowResize);
    window.addEventListener("keydown", onWindowKeydown);
  }
  function removeWindowListeners() {
    window.removeEventListener("resize", onWindowResize);
    window.removeEventListener("keydown", onWindowKeydown);
    onResizeEnd();
  }
  function openDock() {
    if (panelOpen) return;
    clearLiveSpotlight();
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = 0;
    }
    if (dockRoot) {
      dockRoot.remove();
      dockRoot = null;
    }
    previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    baseline = snapshotSettings();
    draft = clone(baseline);
    lastApplied = clone(baseline);
    searchIndex = null;
    searchMatches = [];
    activeResult = -1;
    previewModule = null;
    beginSettingsPreview();
    setSettingsPreview(draft);
    activePageId = resolveInitialPage();
    buildDock();
    dockRoot.addEventListener("click", onDockClick);
    dockRoot.addEventListener("click", onDraftMutated);
    dockRoot.addEventListener("change", onDraftMutated);
    dockRoot.addEventListener("input", onDraftMutated);
    dockRoot.addEventListener("pointerover", onPreviewPoint);
    dockRoot.addEventListener("pointerout", onPreviewLeave);
    dockRoot.addEventListener("focusin", onPreviewPoint);
    dockRoot.addEventListener("focusout", onPreviewLeave);
    panelOpen = true;
    dockRoot.hidden = false;
    installWindowListeners();
    unsubscribeSaved = onSettingsSaved(handleSettingsSaved);
    updateTriggerState(true);
    document.documentElement.classList.add("sp-settings-docked");
    document.documentElement.classList.toggle("sp-settings-full", isFullDock(window.innerWidth));
    applyGeometry();
    buildAllPages();
    renderContent();
    window.setTimeout(() => {
      var _a;
      if (!panelOpen || !dockRoot) return;
      dockRoot.classList.add("is-open");
      (_a = railEl == null ? void 0 : railEl.querySelector('button[aria-current="true"]')) == null ? void 0 : _a.focus({ preventScroll: true });
    }, 20);
  }
  function closeDock({ restore = true } = {}) {
    if (!panelOpen) return;
    clearLiveSpotlight();
    const root = dockRoot;
    const connected = !!(root == null ? void 0 : root.isConnected);
    if (restore) restorePreview(connected);
    panelOpen = false;
    removeWindowListeners();
    unsubscribeSaved == null ? void 0 : unsubscribeSaved();
    unsubscribeSaved = null;
    updateTriggerState(false);
    window.clearTimeout(previewTimer);
    previewTimer = 0;
    document.documentElement.classList.remove(
      "sp-settings-docked",
      "sp-settings-full",
      "sp-settings-resizing"
    );
    document.documentElement.style.removeProperty("--sp-settings-dock");
    document.documentElement.style.removeProperty("--sp-settings-panel");
    restoreFocus();
    draft = null;
    baseline = null;
    lastApplied = null;
    if (root && connected) {
      root.classList.remove("is-open");
      closeTimer = window.setTimeout(() => {
        root.remove();
        if (dockRoot === root) dockRoot = null;
        closeTimer = 0;
      }, 280);
    } else {
      if (dockRoot === root) dockRoot = null;
    }
  }
  function refreshPanelDraft() {
    if (!panelOpen || !dockRoot || !draft) return;
    endSettingsPreview();
    baseline = snapshotSettings();
    replaceDraft(baseline);
    lastApplied = clone(baseline);
    beginSettingsPreview();
    setSettingsPreview(clone(baseline));
    configureLocale(baseline.language);
    relabelChrome();
    rebuildBuiltPages();
    renderContent();
  }
  const TOAST_POSITIONS = ["bottom-right", "bottom-left", "top-right", "top-left"];
  const generalTab = {
    id: "general",
    titleKey: "tab.general",
    icon: "sliders",
    descKey: "tab.general.desc",
    preview: "general",
    renderInto(pane, draft2) {
      const languageSection = createSection({ icon: "globe", title: t("general.language") });
      const languageOptions = [
        { value: "auto", label: t("common.auto") },
        ...SUPPORTED_LOCALES.map((locale) => ({
          value: locale,
          label: LOCALE_NATIVE_NAMES[locale]
        }))
      ];
      const languageSelect = createSelect(
        languageOptions,
        draft2.language,
        (value) => {
          draft2.language = value;
        }
      );
      languageSelect.classList.add("sp-select--block");
      languageSection.appendChild(
        createField({
          control: languageSelect,
          hint: t("general.languageDesc"),
          previewKey: "language"
        })
      );
      pane.appendChild(languageSection);
      const toastsSection = createSection({ icon: "bell", title: t("general.toasts") });
      toastsSection.appendChild(
        createSwitchRow({
          checked: draft2.toasts.enabled !== false,
          label: t("toasts.enabled"),
          previewKey: "toast",
          onChange: (checked) => {
            draft2.toasts.enabled = checked;
          }
        })
      );
      toastsSection.appendChild(createHint(t("toasts.enabledDesc")));
      const positionOptions = TOAST_POSITIONS.map((position) => ({
        value: position,
        label: t(`toastPos.${position}`)
      }));
      toastsSection.appendChild(
        createField({
          label: t("toasts.position"),
          previewKey: "toast",
          control: createSelect(positionOptions, draft2.toasts.position, (value) => {
            draft2.toasts.position = value;
          })
        })
      );
      toastsSection.appendChild(
        createField({
          label: t("toasts.duration"),
          hint: t("toasts.durationDesc"),
          previewKey: "toast",
          control: createNumberInput({
            value: Math.round(draft2.toasts.duration / 1e3),
            min: 0,
            max: 120,
            onChange: (seconds) => {
              draft2.toasts.duration = seconds * 1e3;
            }
          })
        })
      );
      pane.appendChild(toastsSection);
      pane.appendChild(createHint(t("general.saveHint")));
    }
  };
  function accentPresets() {
    return ACCENT_PRESETS.map((preset) => ({
      ...preset,
      label: t(`appearance.preset.${preset.id}`)
    }));
  }
  const appearanceTab = {
    id: "appearance",
    titleKey: "tab.appearance",
    icon: "palette",
    descKey: "tab.appearance.desc",
    preview: "appearance",
    renderInto(pane, draft2) {
      const ap = draft2.appearance;
      const fields = document.createElement("fieldset");
      fields.className = "sp-appearance-fields";
      fields.disabled = ap.enabled === false;
      const themeSection = createSection({
        icon: "palette",
        title: t("appearance.themeSection"),
        previewKey: "theme"
      });
      themeSection.appendChild(createHint(t("appearance.themeSectionDesc")));
      themeSection.appendChild(
        createSwitchRow({
          checked: ap.enabled !== false,
          label: t("appearance.enabled"),
          previewKey: "enabled",
          onChange: (checked) => {
            ap.enabled = checked;
            fields.disabled = !checked;
          }
        })
      );
      themeSection.appendChild(createHint(t("appearance.enabledDesc")));
      themeSection.appendChild(
        createField({
          label: t("appearance.theme"),
          hint: t("appearance.themeDesc"),
          previewKey: "theme",
          control: createSelect(
            [
              { value: "auto", label: t("appearance.theme.auto") },
              { value: "dark", label: t("appearance.theme.dark") },
              { value: "light", label: t("appearance.theme.light") }
            ],
            ap.theme,
            (value) => {
              ap.theme = value;
            }
          )
        })
      );
      themeSection.appendChild(
        createSwitchRow({
          checked: ap.siteSkin === true,
          label: t("appearance.siteSkin"),
          previewKey: "siteSkin",
          onChange: (checked) => {
            ap.siteSkin = checked;
          }
        })
      );
      themeSection.appendChild(createHint(t("appearance.siteSkinDesc")));
      pane.appendChild(themeSection);
      const colorsSection = createSection({
        icon: "tag",
        title: t("appearance.colorsSection"),
        previewKey: "accent"
      });
      colorsSection.appendChild(createHint(t("appearance.colorsSectionDesc")));
      colorsSection.appendChild(
        createField({
          label: t("appearance.accent"),
          hint: t("appearance.accentDesc"),
          previewKey: "accent",
          control: createColorField({
            value: ap.accent,
            label: t("appearance.accent"),
            presets: accentPresets(),
            onChange: (value) => {
              ap.accent = value;
            }
          })
        })
      );
      colorsSection.appendChild(
        createField({
          label: t("appearance.background"),
          hint: t("appearance.backgroundDesc"),
          previewKey: "background",
          control: createSelect(
            [
              { value: "theme", label: t("appearance.background.theme") },
              { value: "tint", label: t("appearance.background.tint") },
              { value: "custom", label: t("appearance.background.custom") }
            ],
            ap.background,
            (value) => {
              ap.background = value;
              customBackgroundField.hidden = value !== "custom";
            }
          )
        })
      );
      const customBackgroundField = createField({
        label: t("appearance.backgroundCustom"),
        hint: t("appearance.backgroundCustomDesc"),
        previewKey: "backgroundCustom",
        control: createColorField({
          value: ap.backgroundCustom,
          label: t("appearance.backgroundCustom"),
          onChange: (value) => {
            ap.backgroundCustom = value;
          }
        })
      });
      customBackgroundField.hidden = ap.background !== "custom";
      colorsSection.appendChild(customBackgroundField);
      fields.appendChild(colorsSection);
      const typographySection = createSection({
        icon: "cursor",
        title: t("appearance.typographySection"),
        previewKey: "font"
      });
      typographySection.appendChild(createHint(t("appearance.typographySectionDesc")));
      const fontCustomField = createField({
        label: t("appearance.fontCustom"),
        hint: t("appearance.fontCustomDesc"),
        previewKey: "fontCustom",
        control: createTextInput({
          value: ap.fontCustom,
          maxLength: 120,
          onChange: (value) => {
            ap.fontCustom = value;
          }
        })
      });
      const siteFontRow = createSwitchRow({
        checked: ap.siteFont === true,
        label: t("appearance.siteFont"),
        previewKey: "siteFont",
        onChange: (checked) => {
          ap.siteFont = checked;
        }
      });
      typographySection.appendChild(
        createField({
          label: t("appearance.font"),
          hint: t("appearance.fontDesc"),
          previewKey: "font",
          control: createSelect(
            [
              { value: "default", label: t("appearance.font.default") },
              { value: "system", label: t("appearance.font.system") },
              { value: "serif", label: t("appearance.font.serif") },
              { value: "mono", label: t("appearance.font.mono") },
              { value: "custom", label: t("appearance.font.custom") }
            ],
            ap.font,
            (value) => {
              ap.font = value;
              fontCustomField.hidden = value !== "custom";
              siteFontRow.hidden = value === "default";
            }
          )
        })
      );
      fontCustomField.hidden = ap.font !== "custom";
      typographySection.appendChild(fontCustomField);
      siteFontRow.hidden = ap.font === "default";
      typographySection.appendChild(siteFontRow);
      typographySection.appendChild(createHint(t("appearance.siteFontDesc")));
      fields.appendChild(typographySection);
      const effectsSection = createSection({
        icon: "grid",
        title: t("appearance.effectsSection"),
        previewKey: "glass"
      });
      effectsSection.appendChild(createHint(t("appearance.effectsSectionDesc")));
      effectsSection.appendChild(
        createSwitchRow({
          checked: ap.glass === true,
          label: t("appearance.glass"),
          previewKey: "glass",
          onChange: (checked) => {
            ap.glass = checked;
          }
        })
      );
      effectsSection.appendChild(createHint(t("appearance.glassDesc")));
      effectsSection.appendChild(
        createSwitchRow({
          checked: ap.reduceMotion === true,
          label: t("appearance.reduceMotion"),
          previewKey: "reduceMotion",
          onChange: (checked) => {
            ap.reduceMotion = checked;
          }
        })
      );
      effectsSection.appendChild(createHint(t("appearance.reduceMotionDesc")));
      fields.appendChild(effectsSection);
      const nightSection = createSection({
        icon: "eye",
        title: t("appearance.nightSection"),
        previewKey: "dim"
      });
      nightSection.appendChild(createHint(t("appearance.nightSectionDesc")));
      nightSection.appendChild(
        createField({
          label: t("appearance.dim"),
          hint: t("appearance.dimDesc"),
          previewKey: "dim",
          control: createRange({
            value: ap.dim,
            min: 0,
            max: 80,
            step: 5,
            suffix: "%",
            label: t("appearance.dim"),
            onChange: (value) => {
              ap.dim = value;
            }
          })
        })
      );
      nightSection.appendChild(
        createField({
          label: t("appearance.blueLight"),
          hint: t("appearance.blueLightDesc"),
          previewKey: "blueLight",
          control: createRange({
            value: ap.blueLight,
            min: 0,
            max: 80,
            step: 5,
            suffix: "%",
            label: t("appearance.blueLight"),
            onChange: (value) => {
              ap.blueLight = value;
            }
          })
        })
      );
      nightSection.appendChild(
        createField({
          label: t("appearance.nightSchedule"),
          hint: t("appearance.nightScheduleDesc"),
          previewKey: "nightSchedule",
          control: createSelect(
            [
              { value: "off", label: t("appearance.nightSchedule.off") },
              { value: "system", label: t("appearance.nightSchedule.system") },
              { value: "fixed", label: t("appearance.nightSchedule.fixed") }
            ],
            ap.nightSchedule,
            (value) => {
              ap.nightSchedule = value;
            }
          )
        })
      );
      nightSection.appendChild(
        createField({
          label: t("appearance.nightFrom"),
          hint: t("appearance.nightFromDesc"),
          previewKey: "nightFrom",
          control: createTimeInput({
            value: ap.nightFrom,
            label: t("appearance.nightFrom"),
            onChange: (value) => {
              ap.nightFrom = value;
            }
          })
        })
      );
      nightSection.appendChild(
        createField({
          label: t("appearance.nightTo"),
          hint: t("appearance.nightToDesc"),
          previewKey: "nightTo",
          control: createTimeInput({
            value: ap.nightTo,
            label: t("appearance.nightTo"),
            onChange: (value) => {
              ap.nightTo = value;
            }
          })
        })
      );
      nightSection.appendChild(createHint(t("appearance.nightWindowHint")));
      fields.appendChild(nightSection);
      pane.appendChild(fields);
    }
  };
  const COMMON_TARGET_LANGUAGES = {
    en: "English",
    ru: "Русский",
    de: "Deutsch",
    es: "Español",
    fr: "Français",
    pt: "Português",
    "zh-CN": "中文（简体）",
    ja: "日本語",
    ko: "한국어",
    pl: "Polski",
    it: "Italiano",
    tr: "Türkçe",
    uk: "Українська",
    ar: "العربية",
    th: "ไทย"
  };
  const translationTab = {
    id: "translation",
    titleKey: "tab.translation",
    icon: "globe",
    descKey: "tab.translation.desc",
    preview: "translation",
    renderInto(pane, draft2) {
      const tr = draft2.translation;
      const engineSection = createSection({ icon: "engine", title: t("translation.title") });
      engineSection.appendChild(createHint(t("translation.desc")));
      engineSection.appendChild(
        createSwitchRow({
          checked: tr.enabled !== false,
          label: t("translation.enabled"),
          previewKey: "enabled",
          onChange: (checked) => {
            tr.enabled = checked;
          }
        })
      );
      engineSection.appendChild(createHint(t("translation.enabledDesc")));
      const providerOptions = listProviders().map((provider) => ({
        value: provider.id,
        label: t(provider.labelKey)
      }));
      engineSection.appendChild(
        createField({
          label: t("translation.provider"),
          hint: t("translation.providerDesc"),
          previewKey: "provider",
          saveReason: "panel.onSaveNetwork",
          control: createSelect(providerOptions, tr.provider, (value) => {
            tr.provider = value;
          })
        })
      );
      pane.appendChild(engineSection);
      const behaviorSection = createSection({ icon: "sliders", title: t("translation.behavior") });
      behaviorSection.appendChild(
        createField({
          label: t("translation.trigger"),
          hint: t("translation.triggerDesc"),
          previewKey: "trigger",
          control: createSegmented(
            [
              { value: "auto", label: t("trigger.auto"), icon: "bolt" },
              { value: "manual", label: t("trigger.manual"), icon: "cursor" }
            ],
            tr.trigger,
            (value) => {
              tr.trigger = value;
            }
          )
        })
      );
      behaviorSection.appendChild(
        createField({
          label: t("translation.display"),
          hint: t("translation.displayDesc"),
          previewKey: "display",
          control: createSegmented(
            [
              { value: "below", label: t("display.below"), icon: "below" },
              { value: "replace", label: t("display.replace"), icon: "swap" }
            ],
            tr.display,
            (value) => {
              tr.display = value;
            }
          )
        })
      );
      const languageOptions = [
        { value: "auto", label: t("targetLanguage.auto") },
        ...Object.entries(COMMON_TARGET_LANGUAGES).map(([code, name]) => ({
          value: code,
          label: name
        }))
      ];
      behaviorSection.appendChild(
        createField({
          label: t("translation.targetLanguage"),
          hint: t("translation.targetLanguageDesc"),
          previewKey: "target",
          saveReason: "panel.onSaveNetwork",
          control: createSelect(languageOptions, tr.targetLanguage, (value) => {
            tr.targetLanguage = value;
          })
        })
      );
      behaviorSection.appendChild(
        createSwitchRow({
          checked: tr.showCached !== false,
          label: t("translation.showCached"),
          previewKey: "cached",
          onChange: (checked) => {
            tr.showCached = checked;
          }
        })
      );
      behaviorSection.appendChild(createHint(t("translation.showCachedDesc")));
      pane.appendChild(behaviorSection);
      const scopesSection = createSection({
        icon: "tag",
        title: t("translation.scopes"),
        previewKey: "scopes"
      });
      scopesSection.appendChild(createHint(t("translation.scopesDesc")));
      const scopesList = el("div", "sp-switch-grid");
      for (const target of listTargets()) {
        scopesList.appendChild(
          createSwitchCell({
            label: t(target.labelKey),
            checked: tr.scopes[target.id] !== false,
            previewKey: `scope:${target.id}`,
            onChange: (checked) => {
              tr.scopes[target.id] = checked;
            }
          })
        );
      }
      scopesSection.appendChild(scopesList);
      pane.appendChild(scopesSection);
    }
  };
  const gamepageTab = {
    id: "gamepage",
    titleKey: "tab.gamepage",
    icon: "grid",
    descKey: "tab.gamepage.desc",
    preview: "gamepage",
    renderInto(pane, draft2) {
      var _a, _b;
      const gp = draft2.gamepage;
      const mainSection = createSection({ icon: "grid", title: t("gamepage.title") });
      mainSection.appendChild(createHint(t("gamepage.desc")));
      mainSection.appendChild(
        createSwitchRow({
          checked: gp.enabled !== false,
          label: t("gamepage.enabled"),
          previewKey: "enabled",
          onChange: (checked) => {
            gp.enabled = checked;
          }
        })
      );
      mainSection.appendChild(createHint(t("gamepage.enabledDesc")));
      pane.appendChild(mainSection);
      const blocksSection = createSection({ icon: "tag", title: t("gamepage.blocks") });
      blocksSection.appendChild(createHint(t("gamepage.blocksDesc")));
      const blocksList = el("div", "sp-switch-grid");
      for (const block of GAMEPAGE_BLOCKS) {
        if (block.id === "earlyaccess") continue;
        blocksList.appendChild(
          createSwitchCell({
            label: t(block.labelKey),
            previewKey: block.id,
            checked: gp.hidden[block.id] === true,
            onChange: (checked) => {
              gp.hidden[block.id] = checked;
            }
          })
        );
      }
      blocksSection.appendChild(blocksList);
      pane.appendChild(blocksSection);
      const eaSection = createSection({ icon: "grid", title: t("gamepage.earlyAccess") });
      eaSection.appendChild(createHint(t("gamepage.earlyAccessDesc")));
      (_a = gp.hidden) != null ? _a : gp.hidden = {};
      (_b = gp.compact) != null ? _b : gp.compact = {};
      const eaMode = gp.hidden.earlyaccess === true ? "hidden" : gp.compact.earlyaccess === true ? "compact" : "full";
      eaSection.appendChild(
        createField({
          previewKey: "earlyaccess",
          control: createSegmented(
            [
              { value: "full", label: t("earlyAccess.full") },
              { value: "compact", label: t("earlyAccess.compact") },
              { value: "hidden", label: t("earlyAccess.hidden") }
            ],
            eaMode,
            (value) => {
              gp.hidden.earlyaccess = value === "hidden";
              gp.compact.earlyaccess = value === "compact";
            }
          )
        })
      );
      pane.appendChild(eaSection);
    }
  };
  const FX_CACHE_KEY = "sp_fx_cache_v1";
  const REQUEST_TIMEOUT_MS$2 = 15e3;
  const PROVIDERS = [
    {
      name: "ExchangeRate-API",
      url: "https://open.er-api.com/v6/latest/USD",
      normalize(payload) {
        var _a;
        if ((payload == null ? void 0 : payload.result) !== "success" || !(payload == null ? void 0 : payload.rates)) return null;
        return { rates: payload.rates, date: (_a = payload.time_last_update_utc) != null ? _a : null };
      }
    },
    {
      name: "jsDelivr currency API",
      url: "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json",
      normalize(payload) {
        var _a;
        if (!(payload == null ? void 0 : payload.usd) || typeof payload.usd !== "object") return null;
        return { rates: payload.usd, date: (_a = payload.date) != null ? _a : null };
      }
    }
  ];
  function getJson(url) {
    if (typeof GM_xmlhttpRequest === "function") {
      return new Promise((resolve, reject) => {
        GM_xmlhttpRequest({
          method: "GET",
          url,
          timeout: REQUEST_TIMEOUT_MS$2,
          onload: (response) => {
            if (response.status !== 200) {
              reject(new Error(`HTTP ${response.status}`));
              return;
            }
            try {
              resolve(JSON.parse(response.responseText));
            } catch (error) {
              reject(error);
            }
          },
          onerror: () => reject(new Error("network error")),
          ontimeout: () => reject(new Error("timed out"))
        });
      });
    }
    const controller = new AbortController();
    const timer2 = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS$2);
    return fetch(url, { signal: controller.signal }).then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    }).finally(() => clearTimeout(timer2));
  }
  function readCache() {
    try {
      const raw = GM_getValue(FX_CACHE_KEY, null);
      if (raw && typeof raw === "object" && raw.rates) return raw;
    } catch (error) {
      logInfo$1("fx", "failed to read rates cache", { error: String(error) });
    }
    return null;
  }
  function writeCache(entry) {
    try {
      GM_setValue(FX_CACHE_KEY, entry);
    } catch (error) {
      logInfo$1("fx", "failed to persist rates cache", { error: String(error) });
    }
  }
  function isFresh$2(entry, ttlMs = FX_RATES_TTL_MS) {
    return !!entry && Date.now() - entry.ts < ttlMs;
  }
  function upperRates(rates) {
    const normalized = { USD: 1 };
    for (const [code, rate] of Object.entries(rates)) {
      if (typeof rate === "number" && rate > 0) normalized[String(code).toUpperCase()] = rate;
    }
    return normalized;
  }
  function peekFxCache() {
    return readCache();
  }
  function clearFxCache() {
    try {
      if (typeof GM_deleteValue === "function") GM_deleteValue(FX_CACHE_KEY);
      else GM_setValue(FX_CACHE_KEY, null);
    } catch (error) {
      logInfo$1("fx", "failed to clear rates cache", { error: String(error) });
    }
  }
  async function loadFxRates({ force } = {}, ttlMs = FX_RATES_TTL_MS) {
    var _a;
    const cached = readCache();
    if (!force && isFresh$2(cached, ttlMs)) return cached;
    for (const provider of PROVIDERS) {
      try {
        const data = provider.normalize(await getJson(provider.url));
        if (!data) continue;
        const entry = {
          ts: Date.now(),
          rates: upperRates(data.rates),
          date: data.date,
          provider: provider.name
        };
        writeCache(entry);
        return entry;
      } catch (error) {
        logInfo$1("fx", `rates provider "${provider.name}" failed`, { error: String((_a = error == null ? void 0 : error.message) != null ? _a : error) });
      }
    }
    if (cached) return cached;
    throw fail(Codes.FX_RATES, "exchange rates are unavailable", {});
  }
  function convertMinor(minorUnits, from, to, rates) {
    const source = rates == null ? void 0 : rates[String(from).toUpperCase()];
    const target = rates == null ? void 0 : rates[String(to).toUpperCase()];
    if (!source || !target || !Number.isFinite(minorUnits)) return null;
    return minorUnits / 100 / source * target;
  }
  function toUsd(minorUnits, currency, rates) {
    return convertMinor(minorUnits, currency, "USD", rates);
  }
  function formatMoney(amount, currency) {
    try {
      return new Intl.NumberFormat(void 0, {
        style: "currency",
        currency: String(currency).toUpperCase()
      }).format(amount);
    } catch (e) {
      return `${amount.toFixed(2)} ${currency}`;
    }
  }
  const POSITIONS$1 = ["purchase", "sidebar", "description"];
  const SORTS$1 = ["custom", "priceAsc", "discountDesc"];
  const FX_TTLS = [
    { value: 36e5, key: "1h" },
    { value: 216e5, key: "6h" },
    { value: 864e5, key: "24h" },
    { value: 6048e5, key: "7d" }
  ];
  function fxCacheStatus() {
    var _a;
    const cached = peekFxCache();
    if (!(cached == null ? void 0 : cached.rates)) return t("prices.fxCacheEmpty");
    let date = "";
    try {
      date = new Date(cached.ts).toLocaleString();
    } catch (e) {
      date = "";
    }
    return t("prices.fxCached", { provider: (_a = cached.provider) != null ? _a : "?", date });
  }
  const TARGET_CURRENCIES = [
    "USD",
    "EUR",
    "GBP",
    "PLN",
    "UAH",
    "RUB",
    "KZT",
    "BRL",
    "JPY",
    "CNY",
    "KRW",
    "INR",
    "CAD",
    "AUD",
    "CHF",
    "SEK",
    "NOK",
    "MXN",
    "AED",
    "SGD",
    "CZK"
  ];
  const pricesTab = {
    id: "prices",
    titleKey: "tab.prices",
    icon: "cash",
    descKey: "tab.prices.desc",
    preview: "prices",
    renderInto(pane, draft2) {
      const pr = draft2.prices;
      const mainSection = createSection({ icon: "cash", title: t("prices.title") });
      mainSection.appendChild(createHint(t("prices.desc")));
      mainSection.appendChild(
        createSwitchRow({
          checked: pr.enabled !== false,
          label: t("prices.enabled"),
          previewKey: "onsave",
          saveReason: "panel.onSaveNetwork",
          onChange: (checked) => {
            pr.enabled = checked;
          }
        })
      );
      mainSection.appendChild(createHint(t("prices.enabledDesc")));
      mainSection.appendChild(
        createSwitchRow({
          checked: pr.autoLoad !== false,
          label: t("prices.autoLoad"),
          previewKey: "onsave",
          saveReason: "panel.onSaveNetwork",
          onChange: (checked) => {
            pr.autoLoad = checked;
          }
        })
      );
      mainSection.appendChild(createHint(t("prices.autoLoadDesc")));
      mainSection.appendChild(
        createField({
          label: t("prices.position"),
          hint: t("prices.positionDesc"),
          previewKey: "position",
          control: createSelect(
            POSITIONS$1.map((position) => ({ value: position, label: t(`pricesPos.${position}`) })),
            pr.position,
            (value) => {
              pr.position = value;
            }
          )
        })
      );
      mainSection.appendChild(
        createField({
          label: t("prices.sort"),
          hint: t("prices.sortDesc"),
          previewKey: "sort",
          control: createSelect(
            SORTS$1.map((sort) => ({ value: sort, label: t(`pricesSort.${sort}`) })),
            pr.sort,
            (value) => {
              pr.sort = value;
            }
          )
        })
      );
      pane.appendChild(mainSection);
      const conversionSection = createSection({ icon: "swap", title: t("prices.conversion") });
      conversionSection.appendChild(createHint(t("prices.conversionDesc")));
      conversionSection.appendChild(
        createField({
          label: t("prices.convertTo"),
          hint: t("prices.convertToDesc"),
          previewKey: "onsave",
          saveReason: "panel.onSaveNetwork",
          control: createSelect(
            [
              { value: "auto", label: t("convertTo.auto") },
              { value: "off", label: t("convertTo.off") },
              ...TARGET_CURRENCIES.map((code) => ({ value: code, label: code }))
            ],
            pr.convertTo,
            (value) => {
              pr.convertTo = value;
            }
          )
        })
      );
      conversionSection.appendChild(
        createSwitchRow({
          checked: pr.showConverted !== false,
          label: t("prices.showConverted"),
          previewKey: "display",
          onChange: (checked) => {
            pr.showConverted = checked;
          }
        })
      );
      conversionSection.appendChild(
        createField({
          label: t("prices.fxCache"),
          hint: t("prices.fxCacheDesc"),
          previewKey: "onsave",
          saveReason: "panel.onSaveNetwork",
          control: createSelect(
            FX_TTLS.map(({ value, key }) => ({ value, label: t(`fxTtl.${key}`) })),
            pr.fxTtl,
            (value) => {
              pr.fxTtl = Number(value);
            }
          )
        })
      );
      const fxStatus = createHint(fxCacheStatus());
      conversionSection.appendChild(fxStatus);
      conversionSection.appendChild(
        createButton(t("prices.fxClear"), () => {
          clearFxCache();
          fxStatus.textContent = t("prices.fxCacheEmpty");
        }, "sp-button--ghost")
      );
      pane.appendChild(conversionSection);
      const regionsSection = createSection({
        icon: "globe",
        title: t("prices.regions"),
        previewKey: "onsave",
        saveReason: "panel.onSaveNetwork"
      });
      regionsSection.appendChild(createHint(t("prices.regionsDesc")));
      const regionsList = el("div", "sp-switch-grid");
      for (const region of PRICE_REGIONS) {
        regionsList.appendChild(
          createSwitchCell({
            label: `${region.name} · ${region.currency}`,
            checked: pr.regions.includes(region.cc),
            onChange: (checked) => {
              const next = new Set(pr.regions);
              if (checked) next.add(region.cc);
              else next.delete(region.cc);
              pr.regions = PRICE_REGIONS.filter((entry) => next.has(entry.cc)).map((entry) => entry.cc);
            }
          })
        );
      }
      regionsSection.appendChild(regionsList);
      pane.appendChild(regionsSection);
      const displaySection = createSection({
        icon: "sliders",
        title: t("prices.display"),
        previewKey: "display"
      });
      displaySection.appendChild(
        createSwitchRow({
          checked: pr.collapsed === true,
          label: t("prices.collapsed"),
          onChange: (checked) => {
            pr.collapsed = checked;
          }
        })
      );
      displaySection.appendChild(createHint(t("prices.collapsedDesc")));
      const toggles = [
        ["showOriginal", "prices.showOriginal"],
        ["showDiscount", "prices.showDiscount"],
        ["showSavings", "prices.showSavings"],
        ["highlightCheapest", "prices.highlightCheapest"],
        ["showHomeRow", "prices.showHomeRow"]
      ];
      for (const [key, labelKey] of toggles) {
        displaySection.appendChild(
          createSwitchRow({
            checked: pr[key] !== false,
            label: t(labelKey),
            onChange: (checked) => {
              pr[key] = checked;
            }
          })
        );
      }
      pane.appendChild(displaySection);
    }
  };
  function faviconPreview(link, sizeClass) {
    const holder = el("span", `sp-link-card__favicon ${""}`.trim());
    if (link.icon) {
      const img = el("img", "sp-links__icon");
      img.src = link.icon;
      img.alt = "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", () => {
        holder.textContent = "";
        holder.appendChild(el("span", "sp-links__letter", link.name.trim().charAt(0).toUpperCase() || "?"));
      });
      holder.appendChild(img);
    } else {
      holder.appendChild(el("span", "sp-links__letter", link.name.trim().charAt(0).toUpperCase() || "?"));
    }
    return holder;
  }
  function moveItem(items, from, to) {
    if (to < 0 || to >= items.length) return false;
    const [entry] = items.splice(from, 1);
    items.splice(to, 0, entry);
    return true;
  }
  const linksTab = {
    id: "links",
    titleKey: "tab.links",
    icon: "cursor",
    descKey: "tab.links.desc",
    preview: "links",
    renderInto(pane, draft2) {
      const ln = draft2.links;
      if (!Array.isArray(ln.items)) ln.items = [];
      const context = linkPreviewContext();
      const mainSection = createSection({ icon: "cursor", title: t("links.title") });
      mainSection.appendChild(createHint(t("links.desc")));
      mainSection.appendChild(
        createSwitchRow({
          checked: ln.enabled !== false,
          label: t("links.enabled"),
          previewKey: "enabled",
          onChange: (checked) => {
            ln.enabled = checked;
          }
        })
      );
      mainSection.appendChild(createHint(t("links.enabledDesc")));
      mainSection.appendChild(
        createField({
          label: t("links.position"),
          hint: t("links.positionDesc"),
          previewKey: "position",
          control: createSelect(
            LINK_POSITIONS.map((position) => ({ value: position, label: t(`pricesPos.${position}`) })),
            ln.position,
            (value) => {
              ln.position = value;
            }
          )
        })
      );
      mainSection.appendChild(
        createSwitchRow({
          checked: ln.openInNewTab !== false,
          label: t("links.newTab"),
          previewKey: "open",
          onChange: (checked) => {
            ln.openInNewTab = checked;
          }
        })
      );
      mainSection.appendChild(createHint(t("links.newTabDesc")));
      pane.appendChild(mainSection);
      const listSection = createSection({ icon: "tag", title: t("links.list"), previewKey: "list" });
      listSection.appendChild(createHint(t("links.listDesc")));
      listSection.appendChild(createHint(t("links.templateHelp")));
      const list = el("div", "sp-link-list");
      listSection.appendChild(list);
      const paintPreview = (card, link) => {
        const line2 = card.querySelector("[data-sp-link-preview]");
        const open = card.querySelector("[data-sp-link-open]");
        const title = card.querySelector("[data-sp-link-name]");
        const icon = card.querySelector("[data-sp-link-favicon]");
        if (title) title.textContent = link.name || "—";
        if (icon) {
          const next = faviconPreview(link);
          icon.replaceWith(next);
          next.setAttribute("data-sp-link-favicon", "");
        }
        const href = link.name && link.url ? resolveLinkUrl(link.url, context) : null;
        if (line2) {
          line2.textContent = href ? `${t("links.preview")}: ${href}` : "";
          line2.hidden = !href;
        }
        if (open) {
          open.hidden = !href;
          if (href) open.href = href;
        }
      };
      const renderList = () => {
        list.textContent = "";
        if (!ln.items.length) {
          list.appendChild(createHint(t("links.empty")));
        }
        ln.items.forEach((link, index) => {
          var _a;
          const card = el("div", "sp-link-card");
          markPreview(card, `link:${link.id}`);
          const top = el("div", "sp-link-card__top");
          const favicon = faviconPreview(link);
          favicon.setAttribute("data-sp-link-favicon", "");
          top.appendChild(favicon);
          top.appendChild(el("span", "sp-link-card__name", link.name || "—"));
          const nameHolder = top.querySelector(".sp-link-card__name");
          nameHolder.setAttribute("data-sp-link-name", "");
          const actions = el("div", "sp-link-card__actions");
          const up = el("button", "sp-button sp-button--ghost sp-link-card__btn", "↑");
          up.type = "button";
          up.title = t("links.moveUp");
          up.setAttribute("aria-label", t("links.moveUp"));
          up.disabled = index === 0;
          up.addEventListener("click", () => {
            if (moveItem(ln.items, index, index - 1)) renderList();
          });
          const down = el("button", "sp-button sp-button--ghost sp-link-card__btn", "↓");
          down.type = "button";
          down.title = t("links.moveDown");
          down.setAttribute("aria-label", t("links.moveDown"));
          down.disabled = index === ln.items.length - 1;
          down.addEventListener("click", () => {
            if (moveItem(ln.items, index, index + 1)) renderList();
          });
          const remove = el("button", "sp-button sp-button--ghost sp-link-card__btn", "×");
          remove.type = "button";
          remove.title = t("links.remove");
          remove.setAttribute("aria-label", t("links.remove"));
          remove.addEventListener("click", () => {
            ln.items.splice(index, 1);
            renderList();
          });
          actions.append(up, down, remove);
          top.appendChild(actions);
          const toggle = el("label", "sp-switch");
          const checkbox = el("input", "");
          checkbox.type = "checkbox";
          checkbox.checked = link.enabled !== false;
          checkbox.setAttribute("aria-label", link.name || t("links.list"));
          checkbox.addEventListener("change", () => {
            link.enabled = checkbox.checked;
          });
          toggle.append(checkbox, el("span", "sp-switch__track"));
          top.appendChild(toggle);
          card.appendChild(top);
          const nameInput = createTextInput({
            value: link.name,
            placeholder: t("links.namePlaceholder"),
            maxLength: 60,
            onChange: (value) => {
              link.name = value.trim().slice(0, 60);
              paintPreview(card, link);
            }
          });
          card.appendChild(createField({ label: t("links.name"), control: nameInput }));
          const urlInput = createTextInput({
            value: link.url,
            placeholder: t("links.urlPlaceholder"),
            maxLength: 500,
            inputMode: "url",
            onChange: (value) => {
              link.url = value.trim().slice(0, 500);
              urlInput.classList.toggle("is-invalid", !!link.url && !isValidLinkTemplate(link.url));
              paintPreview(card, link);
            }
          });
          if (link.url && !isValidLinkTemplate(link.url)) urlInput.classList.add("is-invalid");
          card.appendChild(createField({ label: t("links.url"), control: urlInput }));
          const iconInput = createTextInput({
            value: (_a = link.icon) != null ? _a : "",
            placeholder: t("links.iconPlaceholder"),
            maxLength: 500,
            inputMode: "url",
            onChange: (value) => {
              link.icon = value.trim().slice(0, 500);
              paintPreview(card, link);
            }
          });
          card.appendChild(createField({ label: t("links.icon"), control: iconInput }));
          const preview = el("p", "sp-hint");
          preview.setAttribute("data-sp-link-preview", "");
          card.appendChild(preview);
          const open = el("a", "sp-button sp-button--ghost sp-link-card__open", t("links.open"));
          open.setAttribute("data-sp-link-open", "");
          open.target = "_blank";
          open.rel = "noopener noreferrer";
          card.appendChild(open);
          paintPreview(card, link);
          list.appendChild(card);
        });
      };
      renderList();
      const addCard = el("div", "sp-link-card sp-link-card--add");
      const addName = createTextInput({ value: "", placeholder: t("links.namePlaceholder"), maxLength: 60, onChange: () => {
      } });
      const addUrl = createTextInput({ value: "", placeholder: t("links.urlPlaceholder"), maxLength: 500, inputMode: "url", onChange: () => {
      } });
      const addIcon = createTextInput({ value: "", placeholder: t("links.iconPlaceholder"), maxLength: 500, inputMode: "url", onChange: () => {
      } });
      addCard.appendChild(createField({ label: t("links.name"), control: addName }));
      addCard.appendChild(createField({ label: t("links.url"), control: addUrl }));
      addCard.appendChild(createField({ label: t("links.icon"), control: addIcon }));
      const addRow = el("div", "sp-link-card__add-row");
      const addButton = createButton(t("links.add"), () => {
        const name = addName.value.trim().slice(0, 60);
        const url = addUrl.value.trim().slice(0, 500);
        const valid = !!name && isValidLinkTemplate(url);
        addUrl.classList.toggle("is-invalid", !isValidLinkTemplate(url));
        if (!valid || ln.items.length >= MAX_LINKS) return;
        ln.items.push({ id: makeLinkId(), name, url, icon: addIcon.value.trim().slice(0, 500), enabled: true });
        addName.value = "";
        addUrl.value = "";
        addIcon.value = "";
        renderList();
      });
      const restoreButton = createButton(t("links.restore"), () => {
        ln.items = getDefaults().links.items.map((entry) => ({ ...entry }));
        renderList();
      }, "sp-button--ghost");
      addRow.append(addButton, restoreButton);
      addCard.appendChild(addRow);
      listSection.appendChild(addCard);
      pane.appendChild(listSection);
    }
  };
  const baseCache = /* @__PURE__ */ new Map();
  const detailCache = /* @__PURE__ */ new Map();
  let ownedCache = null;
  let persistTimer$1 = null;
  function isFresh$1(entry, ttl) {
    return !!entry && Date.now() - entry.ts < ttl;
  }
  function schedulePersist$1() {
    clearTimeout(persistTimer$1);
    persistTimer$1 = setTimeout(() => persistDlcCacheNow(), CACHE_PERSIST_MS);
  }
  function loadDlcCache() {
    let raw = null;
    try {
      raw = GM_getValue(DLC_CACHE_KEY, null);
    } catch (error) {
      logWarn(Codes.DLC_CACHE, "failed to read add-on cache", { error });
      return;
    }
    if (!raw || typeof raw !== "object") return;
    const base = raw.base && typeof raw.base === "object" ? raw.base : {};
    const details = raw.details && typeof raw.details === "object" ? raw.details : {};
    for (const appid of Object.keys(base)) {
      const entry = base[appid];
      if (isFresh$1(entry, DLC_CACHE_TTL_MS)) baseCache.set(String(appid), entry);
    }
    for (const appid of Object.keys(details)) {
      const entry = details[appid];
      if (isFresh$1(entry, DLC_CACHE_TTL_MS)) detailCache.set(String(appid), entry);
    }
    if (isFresh$1(raw.owned, DLC_OWNED_TTL_MS)) ownedCache = raw.owned;
  }
  function getCachedDlcBase(appid) {
    const entry = baseCache.get(String(appid));
    return isFresh$1(entry, DLC_CACHE_TTL_MS) ? entry : null;
  }
  function setCachedDlcBase(appid, value) {
    baseCache.set(String(appid), { ...value, ts: Date.now() });
    schedulePersist$1();
  }
  function getCachedDlcDetail(appid) {
    const entry = detailCache.get(String(appid));
    return isFresh$1(entry, DLC_CACHE_TTL_MS) ? entry : null;
  }
  function setCachedDlcDetail(appid, value) {
    detailCache.set(String(appid), { ...value, ts: Date.now() });
    trimDetails();
    schedulePersist$1();
  }
  function trimDetails() {
    if (detailCache.size <= DLC_CACHE_MAX_DETAILS) return;
    const oldest = [];
    detailCache.forEach((entry, key) => oldest.push({ key, ts: Number(entry == null ? void 0 : entry.ts) || 0 }));
    oldest.sort((a, b) => a.ts - b.ts);
    for (let i = 0; i < oldest.length - DLC_CACHE_MAX_DETAILS; i += 1) {
      detailCache.delete(oldest[i].key);
    }
  }
  function getCachedOwnedApps() {
    return isFresh$1(ownedCache, DLC_OWNED_TTL_MS) ? ownedCache : null;
  }
  function setCachedOwnedApps(value) {
    ownedCache = { ...value, ts: Date.now() };
    schedulePersist$1();
  }
  function persistDlcCacheNow() {
    clearTimeout(persistTimer$1);
    persistTimer$1 = null;
    const snapshot = { base: {}, details: {}, owned: null };
    baseCache.forEach((entry, key) => {
      if (isFresh$1(entry, DLC_CACHE_TTL_MS)) snapshot.base[key] = entry;
    });
    detailCache.forEach((entry, key) => {
      if (isFresh$1(entry, DLC_CACHE_TTL_MS)) snapshot.details[key] = entry;
    });
    if (isFresh$1(ownedCache, DLC_OWNED_TTL_MS)) snapshot.owned = ownedCache;
    try {
      GM_setValue(DLC_CACHE_KEY, snapshot);
    } catch (error) {
      logWarn(Codes.DLC_CACHE, "failed to persist add-on cache", { error });
    }
  }
  function clearDlcCache() {
    clearTimeout(persistTimer$1);
    persistTimer$1 = null;
    baseCache.clear();
    detailCache.clear();
    ownedCache = null;
    try {
      GM_deleteValue(DLC_CACHE_KEY);
    } catch (error) {
      logWarn(Codes.DLC_CACHE, "failed to clear add-on cache", { error });
    }
  }
  const POSITIONS = ["purchase", "sidebar", "description"];
  const SORTS = ["missing", "store"];
  const DISPLAY_TOGGLES = [
    ["showSummary", "dlc.showSummary"],
    ["showOwned", "dlc.showOwned"],
    ["showPrices", "dlc.showPrices"],
    ["showThumbnails", "dlc.showThumbnails"],
    ["showReleaseDate", "dlc.showReleaseDate"]
  ];
  const dlcTab = {
    id: "dlc",
    titleKey: "tab.dlc",
    icon: "tag",
    descKey: "tab.dlc.desc",
    preview: "dlc",
    renderInto(pane, draft2) {
      const dl = draft2.dlc;
      const mainSection = createSection({ icon: "tag", title: t("dlc.title") });
      mainSection.appendChild(createHint(t("dlc.desc")));
      mainSection.appendChild(
        createSwitchRow({
          checked: dl.enabled !== false,
          label: t("dlc.enabled"),
          previewKey: "enabled",
          saveReason: "panel.onSaveNetwork",
          onChange: (checked) => {
            dl.enabled = checked;
          }
        })
      );
      mainSection.appendChild(createHint(t("dlc.enabledDesc")));
      mainSection.appendChild(
        createField({
          label: t("dlc.position"),
          hint: t("dlc.positionDesc"),
          previewKey: "position",
          control: createSelect(
            POSITIONS.map((position) => ({ value: position, label: t(`dlcPos.${position}`) })),
            dl.position,
            (value) => {
              dl.position = value;
            }
          )
        })
      );
      mainSection.appendChild(
        createField({
          label: t("dlc.sort"),
          hint: t("dlc.sortDesc"),
          previewKey: "sort",
          control: createSelect(
            SORTS.map((sort) => ({ value: sort, label: t(`dlcSort.${sort}`) })),
            dl.sort,
            (value) => {
              dl.sort = value;
            }
          )
        })
      );
      pane.appendChild(mainSection);
      const displaySection = createSection({ icon: "sliders", title: t("dlc.display"), previewKey: "display" });
      displaySection.appendChild(
        createSwitchRow({
          checked: dl.collapsed === true,
          label: t("dlc.collapsed"),
          previewKey: "display",
          onChange: (checked) => {
            dl.collapsed = checked;
          }
        })
      );
      displaySection.appendChild(createHint(t("dlc.collapsedDesc")));
      for (const [key, labelKey] of DISPLAY_TOGGLES) {
        displaySection.appendChild(
          createSwitchRow({
            checked: dl[key] !== false,
            label: t(labelKey),
            previewKey: "display",
            onChange: (checked) => {
              dl[key] = checked;
            }
          })
        );
      }
      pane.appendChild(displaySection);
      const viewerSection = createSection({ icon: "eye", title: t("dlc.viewerSection") });
      viewerSection.appendChild(
        createSwitchRow({
          checked: dl.viewer !== false,
          label: t("dlc.viewer"),
          onChange: (checked) => {
            dl.viewer = checked;
          }
        })
      );
      viewerSection.appendChild(createHint(t("dlc.viewerDesc")));
      viewerSection.appendChild(
        createSwitchRow({
          checked: dl.viewerThumbnails !== false,
          label: t("dlc.viewerThumbnails"),
          onChange: (checked) => {
            dl.viewerThumbnails = checked;
          }
        })
      );
      viewerSection.appendChild(
        createSwitchRow({
          checked: dl.viewerLoop !== false,
          label: t("dlc.viewerLoop"),
          onChange: (checked) => {
            dl.viewerLoop = checked;
          }
        })
      );
      pane.appendChild(viewerSection);
      const cacheSection = createSection({ icon: "database", title: t("dlc.cache") });
      cacheSection.appendChild(createHint(t("dlc.cacheDesc")));
      const status = createHint("");
      status.setAttribute("aria-live", "polite");
      cacheSection.appendChild(
        createButton(
          t("dlc.clearCache"),
          () => {
            clearDlcCache();
            status.textContent = t("dlc.cacheCleared");
          },
          "sp-button--ghost"
        )
      );
      cacheSection.appendChild(status);
      pane.appendChild(cacheSection);
    }
  };
  const STEAM_LANG_BY_LOCALE = {
    en: "english",
    ru: "russian",
    "zh-CN": "schinese",
    es: "spanish",
    "pt-BR": "brazilian",
    de: "german",
    fr: "french",
    ja: "japanese",
    ko: "koreana",
    pl: "polish"
  };
  const ACCEPT_LANG_BY_STEAM = {
    english: "en-US,en;q=0.9",
    russian: "ru-RU,ru;q=0.9,en;q=0.8",
    schinese: "zh-CN,zh;q=0.9,en;q=0.8",
    tchinese: "zh-TW,zh;q=0.9,en;q=0.8",
    spanish: "es-ES,es;q=0.9,en;q=0.8",
    latam: "es-419,es;q=0.9,en;q=0.8",
    brazilian: "pt-BR,pt;q=0.9,en;q=0.8",
    portuguese: "pt-PT,pt;q=0.9,en;q=0.8",
    german: "de-DE,de;q=0.9,en;q=0.8",
    french: "fr-FR,fr;q=0.9,en;q=0.8",
    japanese: "ja-JP,ja;q=0.9,en;q=0.8",
    koreana: "ko-KR,ko;q=0.9,en;q=0.8",
    polish: "pl-PL,pl;q=0.9,en;q=0.8"
  };
  function getCookie(name) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${escaped}=([^;]*)`));
    return match ? decodeURIComponent(match[1].trim()) : "";
  }
  function getSteamStoreLanguage() {
    const fromCookie = getCookie("Steam_Language");
    if (fromCookie) return fromCookie;
    return STEAM_LANG_BY_LOCALE[getLocale()] || "english";
  }
  function getStoreCountryCode(settings = getSettings().region) {
    var _a;
    if ((settings == null ? void 0 : settings.countryCode) && /^[A-Za-z]{2}$/.test(settings.countryCode.trim())) {
      return settings.countryCode.trim().toUpperCase();
    }
    const fromCookie = getCookie("steamCountry");
    if (fromCookie) {
      const cc = (_a = decodeURIComponent(fromCookie).split("|")[0]) == null ? void 0 : _a.trim();
      if (/^[A-Za-z]{2}$/.test(cc)) return cc.toUpperCase();
    }
    return "";
  }
  function buildTargetUrl(sourceUrl = location.href, settings = getSettings().region) {
    const url = new URL(sourceUrl);
    url.searchParams.delete("snr");
    url.searchParams.set("l", getSteamStoreLanguage());
    const cc = getStoreCountryCode(settings);
    if (cc) url.searchParams.set("cc", cc.toLowerCase());
    return url.toString();
  }
  function buildProxyBase(settings = getSettings().region) {
    const host2 = String((settings == null ? void 0 : settings.proxyHost) || "").trim().replace(/\/+$/, "");
    const port = String((settings == null ? void 0 : settings.proxyPort) || "").trim();
    if (/^https?:\/\//i.test(host2)) {
      if (port && !/:\d+$/.test(host2.replace(/^https?:\/\//i, "").split("/")[0])) {
        return `${host2}:${port}`;
      }
      return host2;
    }
    return port ? `http://${host2}:${port}` : `http://${host2}`;
  }
  function buildRequestUrl(targetUrl, settings = getSettings().region) {
    if (!(settings == null ? void 0 : settings.proxyEnabled) || !String((settings == null ? void 0 : settings.proxyHost) || "").trim()) return targetUrl;
    const base = buildProxyBase(settings);
    const mode = (settings == null ? void 0 : settings.proxyMode) || "gateway";
    if (mode === "path") return `${base}/${targetUrl.replace(/^https?:\/\//, "")}`;
    if (mode === "query") return `${base}/?url=${encodeURIComponent(targetUrl)}`;
    return `${base}/${targetUrl}`;
  }
  function buildRequestHeaders(settings = getSettings().region) {
    const steamLang = getSteamStoreLanguage();
    const cookies = [
      "birthtime=-3338496000",
      "mature_content=1",
      "wants_mature_content=1",
      "lastagecheckage=1-0-1980",
      `Steam_Language=${steamLang}`
    ];
    const cc = getStoreCountryCode(settings);
    if (cc) cookies.push(`steamCountry=${encodeURIComponent(`${cc}|0`)}`);
    return {
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": ACCEPT_LANG_BY_STEAM[steamLang] || navigator.language || "en-US,en;q=0.9",
      Cookie: cookies.join("; ")
    };
  }
  function guestFetch(url, settings = getSettings().region) {
    return new Promise((resolve, reject) => {
      if (typeof GM_xmlhttpRequest !== "function") {
        reject(fail(Codes.REGION_REQUEST, "GM_xmlhttpRequest is unavailable"));
        return;
      }
      const opts = {
        method: "GET",
        url,
        anonymous: true,
        timeout: REGION_REQUEST_TIMEOUT_MS,
        headers: buildRequestHeaders(settings),
        onload: (res) => resolve(res),
        onerror: (res) => reject(
          fail(Codes.REGION_REQUEST, "guest request failed", {
            status: res == null ? void 0 : res.status,
            statusText: res == null ? void 0 : res.statusText
          })
        ),
        ontimeout: () => reject(fail(Codes.REGION_REQUEST, "guest request timed out", { url }))
      };
      if ((settings == null ? void 0 : settings.proxyEnabled) && (settings == null ? void 0 : settings.proxyUser)) {
        opts.user = settings.proxyUser;
        opts.password = settings.proxyPass || "";
      }
      GM_xmlhttpRequest(opts);
    });
  }
  const REGION_PATTERNS = [
    /unavailable in your region/i,
    /not available in your (?:country|region)/i,
    /недоступ[еаоы]?н.*(?:регион|стране|вашем регионе)/i,
    /в вашем регионе недоступн/i,
    /este artículo no está disponible en tu región/i,
    /cet article n'est pas disponible dans votre région/i
  ];
  const APP_RE = /\/(app|bundle|sub)\/(\d+)/i;
  function getStorePageId(url = location.href) {
    const match = String(url).match(APP_RE);
    return match ? { kind: match[1].toLowerCase(), id: match[2] } : null;
  }
  function isSupportedStoreUrl(url = location.href) {
    try {
      const parsed = new URL(String(url));
      if (!/^(store\.steampowered\.com|steamcommunity\.com)$/i.test(parsed.hostname)) return false;
      return APP_RE.test(parsed.pathname);
    } catch (e) {
      return false;
    }
  }
  function isRegionBlockedPage(root = document) {
    var _a, _b, _c, _d;
    const errorEl = (_a = root.querySelector) == null ? void 0 : _a.call(root, "#error_box .error, #error_box");
    if (errorEl) {
      const text = errorEl.textContent || "";
      if (REGION_PATTERNS.some((re) => re.test(text))) return true;
    }
    const oops = (_b = root.querySelector) == null ? void 0 : _b.call(root, ".pageheader");
    if (oops && /oops/i.test(oops.textContent || "")) {
      const bodyText = ((_d = (_c = root.querySelector) == null ? void 0 : _c.call(root, ".page_header_ctn, #error_box, .page_content")) == null ? void 0 : _d.textContent) || "";
      if (REGION_PATTERNS.some((re) => re.test(bodyText))) return true;
    }
    return false;
  }
  function isHostLoggedIn() {
    if (document.querySelector(
      "#account_pulldown, #account_dropdown, #header_notification_area, #global_actions .user_avatar, #global_actions .playerAvatar"
    )) {
      return true;
    }
    return !!document.querySelector(
      '#global_actions a[href*="steamcommunity.com/profiles/"], #global_actions a[href*="steamcommunity.com/id/"]'
    );
  }
  function extractStoreRoot(doc) {
    var _a, _b, _c, _d, _e;
    return ((_a = doc.querySelector) == null ? void 0 : _a.call(doc, ".game_page_background")) || ((_b = doc.querySelector) == null ? void 0 : _b.call(doc, "#tabletGrid")) || ((_c = doc.querySelector) == null ? void 0 : _c.call(doc, ".page_content_ctn[itemscope]")) || ((_e = (_d = doc.querySelector) == null ? void 0 : _d.call(doc, "#game_highlights")) == null ? void 0 : _e.closest(".page_content_ctn")) || null;
  }
  function getContentMount() {
    var _a, _b;
    return document.querySelector("#responsive_page_template_content") || document.querySelector(".responsive_page_content") || ((_b = (_a = document.querySelector("#error_box")) == null ? void 0 : _a.closest(".page_content")) == null ? void 0 : _b.parentElement) || document.body;
  }
  function rewriteDocumentWithGuest(html) {
    const keep = toArray(document.querySelectorAll("style")).filter((node) => {
      var _a;
      return (_a = node.textContent) == null ? void 0 : _a.includes("--sp-");
    });
    document.open();
    document.write(html);
    document.close();
    const head = document.head || document.documentElement;
    keep.forEach((node) => head.appendChild(node.cloneNode(true)));
  }
  function waitForBootComplete(timeoutMs = REGION_BOOT_TIMEOUT_MS) {
    return new Promise((resolve) => {
      if (document.readyState === "complete") {
        resolve();
        return;
      }
      const done = () => resolve();
      window.addEventListener("load", done, { once: true });
      setTimeout(done, Math.max(timeoutMs, 0));
    });
  }
  function stripGuestSignedOutChrome(root, { signedIn = false } = {}) {
    if (!signedIn) return;
    const actions = root.querySelector("#queueActionsCtn") || root.querySelector(".queue_actions_ctn");
    actions == null ? void 0 : actions.querySelectorAll(":scope > p").forEach((p) => {
      if (p.querySelector('a[href*="/login"]')) p.remove();
    });
    root.querySelectorAll(".banner_open_in_steam").forEach((node) => node.remove());
  }
  function createRegionBanner({ viaProxy = false } = {}) {
    const banner = el("div", "sp-region-banner");
    banner.setAttribute("role", "status");
    const badge = el("span", "sp-region-banner__badge", t("region.bannerBadge"));
    const body = el("div", "sp-region-banner__body");
    body.appendChild(el("div", "sp-region-banner__title", t("region.bannerTitle")));
    const details = [t("region.bannerBody")];
    if (viaProxy) details.push(t("region.bannerViaProxy"));
    body.appendChild(el("div", "sp-region-banner__details", details.join(" · ")));
    const reload = el("button", "sp-button sp-button--ghost sp-region-banner__reload", t("region.reload"));
    reload.type = "button";
    reload.addEventListener("click", () => bypassRegionBlock());
    banner.append(badge, body, reload);
    return banner;
  }
  const OTHER_SITE_SELECTOR = ".apphub_OtherSiteInfo";
  const OTHER_SITE_BUTTON_CLASS = "sp-region-othersite-reload";
  function createOtherSiteReloadButton(reloaded) {
    const button = el("a", `btnv6_blue_hoverfade btn_medium ${OTHER_SITE_BUTTON_CLASS}`);
    button.tabIndex = 0;
    button.setAttribute("role", "button");
    button.title = reloaded ? t("region.bannerBody") : t("region.offer");
    button.appendChild(el("span", null, reloaded ? t("region.reload") : t("region.offerButton")));
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      void bypassRegionBlock();
    });
    button.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        void bypassRegionBlock();
      }
    });
    return button;
  }
  function syncOtherSiteReloadButton(visible2, { reloaded = false } = {}) {
    const label2 = reloaded ? t("region.reload") : t("region.offerButton");
    const hint = reloaded ? t("region.bannerBody") : t("region.offer");
    const panels = document.querySelectorAll(OTHER_SITE_SELECTOR);
    if (!visible2) {
      document.querySelectorAll(`.${OTHER_SITE_BUTTON_CLASS}`).forEach((node) => node.remove());
      return false;
    }
    if (!panels.length) return false;
    panels.forEach((panel) => {
      const existing = panel.querySelector(`:scope > .${OTHER_SITE_BUTTON_CLASS}`);
      if (existing) {
        const text = existing.querySelector("span");
        if (text && text.textContent !== label2) text.textContent = label2;
        if (existing.title !== hint) existing.title = hint;
        return;
      }
      panel.appendChild(createOtherSiteReloadButton(reloaded));
    });
    return true;
  }
  function insertBannerIntoGrid(root, banner) {
    var _a, _b, _c, _d, _e;
    const scope = (root == null ? void 0 : root.querySelector) ? root : document;
    const grid = ((_a = scope.querySelector) == null ? void 0 : _a.call(scope, "#tabletGrid")) || ((_b = scope.querySelector) == null ? void 0 : _b.call(scope, ".tablet_grid")) || ((root == null ? void 0 : root.id) === "tabletGrid" || ((_c = root == null ? void 0 : root.classList) == null ? void 0 : _c.contains("tablet_grid")) ? root : null);
    if (grid) {
      grid.insertBefore(banner, grid.firstChild);
      return;
    }
    const mount2 = ((_d = scope.querySelector) == null ? void 0 : _d.call(scope, ".page_content_ctn")) || ((_e = scope.querySelector) == null ? void 0 : _e.call(scope, ".game_page_background")) || scope.body || scope.documentElement || scope;
    mount2.insertBefore(banner, mount2.firstChild);
  }
  function showRegionLoader() {
    hideRegionLoader();
    document.querySelectorAll(".sp-region-status, .sp-region-offer").forEach((node) => node.remove());
    const overlay2 = el("div", "sp-region-loader");
    overlay2.id = "sp-region-loader";
    overlay2.setAttribute("role", "status");
    overlay2.setAttribute("aria-live", "polite");
    overlay2.setAttribute("aria-busy", "true");
    const card = el("div", "sp-region-loader__card");
    card.appendChild(el("div", "sp-region-loader__spinner"));
    card.appendChild(el("div", "sp-region-loader__text", t("region.loading")));
    overlay2.appendChild(card);
    document.body.appendChild(overlay2);
    requestAnimationFrame(() => overlay2.classList.add("is-visible"));
  }
  function hideRegionLoader() {
    var _a;
    (_a = document.getElementById("sp-region-loader")) == null ? void 0 : _a.remove();
  }
  function showRegionStatus(mount2, kind, message, { onRetry = null } = {}) {
    document.querySelectorAll(".sp-region-status, .sp-region-offer").forEach((node) => node.remove());
    hideRegionLoader();
    const box = el("div", `sp-region-status sp-region-status--${kind}`);
    box.setAttribute("role", "alert");
    box.appendChild(el("div", "sp-region-status__text", message));
    if (onRetry) {
      const retry = el("button", "sp-button sp-region-status__retry", t("region.retry"));
      retry.type = "button";
      retry.addEventListener("click", onRetry);
      box.appendChild(retry);
    }
    mount2.appendChild(box);
  }
  function showRegionOffer() {
    const mount2 = getContentMount();
    if (!mount2 || mount2.querySelector(".sp-region-offer")) return;
    const box = el("div", "sp-region-offer");
    box.setAttribute("role", "status");
    box.appendChild(el("div", "sp-region-offer__text", t("region.offer")));
    const action = el("button", "sp-button sp-region-offer__button", t("region.offerButton"));
    action.type = "button";
    action.addEventListener("click", () => bypassRegionBlock());
    box.appendChild(action);
    mount2.appendChild(box);
  }
  const SKIP_SCRIPT_RES = [
    /g_AccountID\s*=/,
    /g_sessionID\s*=/,
    /g_bLoggedIn\s*=/,
    /BuildDefaultHeader/,
    /InitCookiePreferencesPopup/,
    /#global_header/
  ];
  function shouldSkipScript(code) {
    return SKIP_SCRIPT_RES.some((re) => re.test(code));
  }
  function assetKey(url) {
    try {
      return new URL(url, "https://store.steampowered.com").pathname;
    } catch (e) {
      return String(url);
    }
  }
  function syncDocumentTitle(guestDoc) {
    var _a;
    const title = (_a = guestDoc.title) == null ? void 0 : _a.trim();
    if (title) document.title = title;
  }
  function syncDocumentClasses(guestDoc) {
    for (const tag of ["documentElement", "body"]) {
      const from = guestDoc[tag];
      const into = document[tag];
      if (!from || !into) continue;
      from.classList.forEach((name) => {
        if (!into.classList.contains(name)) into.classList.add(name);
      });
    }
  }
  function syncHeadStyles(guestDoc) {
    const liveHead = document.head;
    const guestHead = guestDoc.head;
    if (!liveHead || !guestHead) return 0;
    const liveHrefs = new Set(
      toArray(liveHead.querySelectorAll('link[rel="stylesheet"]')).map(
        (node) => assetKey(node.getAttribute("href") || node.href)
      )
    );
    let added = 0;
    guestHead.querySelectorAll('link[rel="stylesheet"]').forEach((node) => {
      const href = node.getAttribute("href");
      if (!href || liveHrefs.has(assetKey(href))) return;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      const media = node.getAttribute("media");
      if (media) link.media = media;
      link.href = href;
      liveHead.appendChild(link);
      liveHrefs.add(assetKey(href));
      added += 1;
    });
    const liveStyles = new Set(toArray(liveHead.querySelectorAll("style")).map((node) => node.textContent));
    guestHead.querySelectorAll("style").forEach((node) => {
      if (liveStyles.has(node.textContent)) return;
      const style = document.createElement("style");
      style.textContent = node.textContent;
      liveHead.appendChild(style);
      added += 1;
    });
    return added;
  }
  function missingScriptSrcs(guestDoc) {
    const liveSrcs = new Set(
      toArray(document.querySelectorAll("script[src]")).map(
        (node) => assetKey(node.getAttribute("src") || node.src)
      )
    );
    const missing = [];
    guestDoc.querySelectorAll("head script[src]").forEach((node) => {
      const src = node.getAttribute("src");
      if (!src) return;
      const key = assetKey(src);
      if (liveSrcs.has(key)) return;
      liveSrcs.add(key);
      missing.push(src);
    });
    return missing;
  }
  function loadScript(src) {
    return new Promise((resolve) => {
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        if (!ok) logInfo$1("region", "guest bundle failed to load", { src });
        resolve();
      };
      const node = document.createElement("script");
      node.async = false;
      node.onload = () => done(true);
      node.onerror = () => done(false);
      setTimeout(done, Math.max(REGION_ASSET_TIMEOUT_MS, 0));
      node.src = src;
      (document.head || document.documentElement).appendChild(node);
    });
  }
  async function loadGuestScripts(guestDoc) {
    const missing = missingScriptSrcs(guestDoc);
    for (const src of missing) await loadScript(src);
    return missing.length;
  }
  function collectGuestScripts(guestDoc) {
    const codes = [];
    guestDoc.querySelectorAll("script:not([src])").forEach((node) => {
      const code = node.textContent || "";
      if (!code.trim() || shouldSkipScript(code)) return;
      codes.push(code);
    });
    return codes;
  }
  function runGuestScripts(codes) {
    let ran = 0;
    codes.forEach((code) => {
      try {
        const node = document.createElement("script");
        node.textContent = code;
        (document.head || document.documentElement).appendChild(node);
        node.remove();
        ran += 1;
      } catch (error) {
        logInfo$1("region", "guest init script failed", { error: String(error) });
      }
    });
    return ran;
  }
  function keepAdopted(node) {
    var _a, _b;
    if (node.nodeName === "SCRIPT") return false;
    (_a = node.querySelectorAll) == null ? void 0 : _a.call(node, ".banner_open_in_steam").forEach((item) => item.remove());
    (_b = node.querySelectorAll) == null ? void 0 : _b.call(node, "script").forEach((item) => item.remove());
    return true;
  }
  function swapResponsiveShell(guestDoc) {
    const guestShell = guestDoc.querySelector("#responsive_page_template_content");
    const liveShell = document.querySelector("#responsive_page_template_content");
    if (!guestShell || !liveShell) return false;
    const incoming = toArray(guestShell.childNodes).map((node) => document.adoptNode(node)).filter(keepAdopted);
    if (!incoming.length) return false;
    liveShell.replaceChildren(...incoming);
    return true;
  }
  function swapErrorContainer(guestRoot) {
    const errorBox = document.querySelector("#error_box");
    if (!errorBox || !guestRoot) return false;
    const liveContainer = errorBox.closest(".page_content, .page_content_ctn") || errorBox;
    const node = document.adoptNode(guestRoot);
    if (!keepAdopted(node)) return false;
    liveContainer.replaceWith(node);
    return node.isConnected;
  }
  async function transplantGuestContent(guestDoc, guestRoot) {
    syncDocumentTitle(guestDoc);
    syncDocumentClasses(guestDoc);
    const styles = syncHeadStyles(guestDoc);
    const scripts = collectGuestScripts(guestDoc);
    const viaShell = swapResponsiveShell(guestDoc);
    const viaContainer = !viaShell && swapErrorContainer(guestRoot);
    if (!viaShell && !viaContainer) {
      throw fail(Codes.TRANSPLANT, "guest content had no transplant target");
    }
    const bundles = await loadGuestScripts(guestDoc);
    const ran = runGuestScripts(scripts);
    if (isRegionBlockedPage(document)) {
      throw fail(Codes.TRANSPLANT, "transplant left the error page behind");
    }
    logInfo$1("region", "transplanted guest content", {
      target: viaShell ? "shell" : "container",
      styles,
      bundles,
      scripts: ran
    });
  }
  const QUEUE_SNR = "1_5_9_";
  const IMG_SELECTED = "https://store.fastly.steamstatic.com/public/images/v6/ico/ico_selected.png";
  const IMG_ARROW_DOWN = "https://store.fastly.steamstatic.com/public/images/v6/btn_arrow_down_padded.png";
  const IMG_SEL_BRIGHT = "https://store.fastly.steamstatic.com/public/images/v6/ico/ico_selected_bright.png";
  const IMG_UNSEL_BRIGHT = "https://store.fastly.steamstatic.com/public/images/v6/ico/ico_unselected_bright.png";
  const SESSION_RE = /g_sessionID\s*=\s*"([^"]+)"/;
  const ACCOUNT_RE = /g_AccountID\s*=\s*(\d+)/;
  const DYNAMIC_INIT_RE = /GDynamicStore\.Init\(\s*(\d+)/;
  function parseLiveSession(root = document) {
    var _a, _b;
    let sessionId = "";
    let accountId = 0;
    const scripts = (_b = (_a = root.querySelectorAll) == null ? void 0 : _a.call(root, "script:not([src])")) != null ? _b : [];
    for (let index = 0; index < scripts.length; index += 1) {
      const code = scripts[index].textContent || "";
      if (!sessionId) {
        const match = code.match(SESSION_RE);
        if (match) sessionId = match[1];
      }
      if (!accountId) {
        const match = code.match(ACCOUNT_RE) || code.match(DYNAMIC_INIT_RE);
        const parsed = match ? Number.parseInt(match[1], 10) : 0;
        if (parsed > 0) accountId = parsed;
      }
      if (sessionId && accountId) break;
    }
    if (!sessionId) sessionId = getCookie("sessionid");
    return { sessionId, accountId };
  }
  function fetchWithTimeout(url, options = {}) {
    const controller = new AbortController();
    const timer2 = setTimeout(() => controller.abort(), Math.max(REGION_REQUEST_TIMEOUT_MS, 0));
    return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timer2));
  }
  function storePost(path, params) {
    const body = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) body.append(key, String(value));
    return fetchWithTimeout(`https://store.steampowered.com${path}`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
      body: body.toString()
    }).then(async (response) => {
      if (!response.ok) {
        throw fail(Codes.REGION_QUEUE, `queue POST ${path} HTTP ${response.status}`, {
          status: response.status
        });
      }
      const text = await response.text();
      if (!text) return {};
      try {
        return JSON.parse(text);
      } catch (e) {
        return {};
      }
    });
  }
  async function fetchQueueState(accountId, appid) {
    var _a, _b, _c, _d;
    const state2 = { onWishlist: false, ignored: false, ignoreReason: 0 };
    if (!accountId) return state2;
    const cc = getStoreCountryCode();
    const url = `https://store.steampowered.com/dynamicstore/userdata/?id=${accountId}${cc ? `&cc=${cc}` : ""}`;
    try {
      const response = await fetchWithTimeout(url, { credentials: "same-origin" });
      if (!response.ok) throw fail(Codes.REGION_QUEUE, `queue state HTTP ${response.status}`);
      const data = await response.json();
      const wishlist = data == null ? void 0 : data.rgWishlist;
      if (Array.isArray(wishlist)) {
        state2.onWishlist = wishlist.some((id) => String(id) === String(appid));
      } else if (wishlist && typeof wishlist === "object") {
        state2.onWishlist = Object.prototype.hasOwnProperty.call(wishlist, appid) || Object.prototype.hasOwnProperty.call(wishlist, Number(appid));
      }
      const ignored = data == null ? void 0 : data.rgIgnoredApps;
      if (ignored && typeof ignored === "object") {
        const key = Object.prototype.hasOwnProperty.call(ignored, appid) ? appid : Object.prototype.hasOwnProperty.call(ignored, Number(appid)) ? Number(appid) : null;
        if (key !== null) {
          state2.ignored = true;
          const reason = Number((_d = (_c = (_a = ignored[key]) == null ? void 0 : _a.ignored_reason) != null ? _c : (_b = ignored[key]) == null ? void 0 : _b.reason) != null ? _d : 0);
          state2.ignoreReason = reason === 2 ? 2 : 0;
        }
      }
    } catch (error) {
      logInfo$1("region", "queue state fetch failed, keeping defaults", {
        error: String((error == null ? void 0 : error.message) || error)
      });
    }
    return state2;
  }
  function buildQueueHtml() {
    return `
    <div id="add_to_wishlist_area">
      <a class="btnv6_blue_hoverfade btn_medium add_to_wishlist" href="javascript:void(0)">
        <span>${t("queue.addToWishlist")}</span>
      </a>
    </div>
    <div id="add_to_wishlist_area_success" style="display: none; position: relative;">
      <a href="javascript:void(0)" class="btnv6_blue_hoverfade btn_medium queue_btn_active add_to_wishlist" id="view_wishlist_btn">
        <span><img src="${IMG_SELECTED}" border="0"> ${t("queue.onWishlist")}</span>
      </a>
      <div id="wishlistDropDown" class="queue_control_button queue_btn_menu">
        <div class="queue_menu_arrow queue_btn_active btn_medium">
          <span><img src="${IMG_ARROW_DOWN}"></span>
        </div>
        <div class="queue_menu_flyout">
          <div class="queue_menu_flyout_content">
            <div class="queue_menu_option">
              <div class="queue_menu_option_label">
                <a href="https://store.steampowered.com/wishlist/" class="option_title">${t("queue.manageWishlist")}</a>
              </div>
            </div>
            <div class="queue_menu_option">
              <div class="queue_menu_option_label">
                <a href="javascript:void(0)" class="option_title" data-sp-queue-remove>${t("queue.removeWishlist")}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="wishlist_added_temp_notice" style="display: none;">${t("queue.addedNotice")}</div>
    </div>
    <div id="add_to_wishlist_area_fail" style="display: none;">
      <b>${t("queue.oops")}</b>
    </div>
    <div id="queueBtnFollow" class="queue_control_button queue_btn_follow" style="flex-grow: 0;">
      <button class="btnv6_blue_hoverfade btn_medium queue_btn_inactive" data-panel='{"focusable":true,"clickOnActivate":true}' role="button" type="button" data-sp-queue-follow>
        <span>${t("queue.follow")}</span>
      </button>
      <button class="btnv6_blue_hoverfade btn_medium queue_btn_active" data-panel='{"focusable":true,"clickOnActivate":true}' role="button" type="button" style="display: none;" data-sp-queue-unfollow>
        <span><img src="${IMG_SELECTED}" border="0"> ${t("queue.following")}</span>
      </button>
    </div>
    <div id="ignoreBtn" style="position: relative; display: flex;">
      <div class="queue_control_button queue_btn_ignore">
        <button class="btnv6_blue_hoverfade btn_medium queue_btn_inactive" data-panel='{"focusable":true,"clickOnActivate":true}' role="button" type="button" data-sp-queue-ignore>
          <span>${t("queue.ignore")}</span>
        </button>
        <button class="btnv6_blue_hoverfade btn_medium queue_btn_active" data-panel='{"focusable":true,"clickOnActivate":true}' role="button" type="button" style="display: none;" data-sp-queue-unignore>
          <span><img src="${IMG_SELECTED}" border="0"> ${t("queue.ignored")}</span>
        </button>
      </div>
      <div id="queue_btn_ignore_menu" class="queue_control_button queue_btn_menu">
        <button class="queue_menu_arrow btn_medium queue_btn_inactive" id="queue_ignore_menu_arrow" aria-haspopup="menu" aria-expanded="false" aria-controls="ignore_menu_flyout" type="button">
          <span><img alt="Ignore options" src="${IMG_ARROW_DOWN}"></span>
        </button>
        <div class="queue_menu_flyout" id="ignore_menu_flyout" role="menu">
          <div class="queue_menu_flyout_content">
            <button class="queue_menu_option" role="menuitem" id="queue_ignore_menu_option_not_interested" type="button">
              <div>
                <img class="queue_ignore_menu_option_image selected" src="${IMG_SEL_BRIGHT}">
                <img class="queue_ignore_menu_option_image unselected" src="${IMG_UNSEL_BRIGHT}">
              </div>
              <div class="queue_menu_option_label">
                <div class="option_title">${t("queue.ignoreDefault")}</div>
                <div class="option_subtitle">${t("queue.ignoreDefaultSub")}</div>
              </div>
            </button>
            <button class="queue_menu_option" role="menuitem" id="queue_ignore_menu_option_owned_elsewhere" type="button">
              <div>
                <img class="queue_ignore_menu_option_image selected" src="${IMG_SEL_BRIGHT}">
                <img class="queue_ignore_menu_option_image unselected" src="${IMG_UNSEL_BRIGHT}">
              </div>
              <div class="queue_menu_option_label">
                <div class="option_title">${t("queue.playedElsewhere")}</div>
                <div class="option_subtitle">${t("queue.playedElsewhereSub")}</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>`;
  }
  function buildQueueTail() {
    return `
    <div class="expand_to_fill"></div>
    <a href="https://store.steampowered.com/explore/?snr=${QUEUE_SNR}" class="btnv6_blue_hoverfade btn_medium right responsive_hidden">
      <span>${t("queue.viewQueue")}&nbsp;&nbsp;&nbsp;<i class="ico16 arrow_next"></i></span>
    </a>`;
  }
  function setWishlist(container, on2) {
    const area = container.querySelector("#add_to_wishlist_area");
    const success = container.querySelector("#add_to_wishlist_area_success");
    const failArea = container.querySelector("#add_to_wishlist_area_fail");
    if (area) area.style.display = on2 ? "none" : "";
    if (success) success.style.display = on2 ? "" : "none";
    if (failArea) failArea.style.display = "none";
  }
  function setFollow(container, on2) {
    const follow = container.querySelector("[data-sp-queue-follow]");
    const unfollow = container.querySelector("[data-sp-queue-unfollow]");
    if (follow) follow.style.display = on2 ? "none" : "";
    if (unfollow) unfollow.style.display = on2 ? "" : "none";
  }
  function setIgnored(container, ignored, reason = 0) {
    const ignore = container.querySelector("[data-sp-queue-ignore]");
    const unignore = container.querySelector("[data-sp-queue-unignore]");
    if (ignore) ignore.style.display = ignored ? "none" : "";
    if (unignore) unignore.style.display = ignored ? "" : "none";
    const menu = container.querySelector("#queue_btn_ignore_menu");
    const arrow = container.querySelector("#queue_ignore_menu_arrow");
    menu == null ? void 0 : menu.classList.remove("not_interested", "owned_elsewhere");
    arrow == null ? void 0 : arrow.classList.remove("queue_btn_active", "queue_btn_inactive");
    if (ignored) {
      menu == null ? void 0 : menu.classList.add(reason === 2 ? "owned_elsewhere" : "not_interested");
      arrow == null ? void 0 : arrow.classList.add("queue_btn_active");
    } else {
      arrow == null ? void 0 : arrow.classList.add("queue_btn_inactive");
    }
  }
  function reportActionError(action, appid, error) {
    logError(Codes.REGION_QUEUE, `queue ${action} failed`, {
      appid,
      error: String((error == null ? void 0 : error.message) || error)
    });
    showToast({
      type: "error",
      title: t("queue.actionFailed"),
      message: t("queue.actionFailedDesc"),
      key: "sp-queue-action"
    });
  }
  function guardBusy(button) {
    if (button.dataset.spBusy === "1") return false;
    button.dataset.spBusy = "1";
    return true;
  }
  function wireQueueActions(container, { appid, sessionId }) {
    var _a, _b, _c, _d, _e, _f;
    let ignoreReason = 0;
    const base = { sessionid: sessionId, appid };
    const wishAdd = container.querySelector("#add_to_wishlist_area > a");
    const wishRemove = container.querySelector("#view_wishlist_btn");
    const wishRemoveLink = container.querySelector("[data-sp-queue-remove]");
    const wishFail = container.querySelector("#add_to_wishlist_area_fail");
    const wishNotice = container.querySelector(".wishlist_added_temp_notice");
    const doWishlist = async (button, remove) => {
      if (!guardBusy(button)) return;
      try {
        await storePost(remove ? "/api/removefromwishlist" : "/api/addtowishlist", base);
        setWishlist(container, !remove);
        if (!remove && wishNotice) {
          wishNotice.style.display = "";
          setTimeout(() => {
            wishNotice.style.display = "none";
          }, 3e3);
        }
      } catch (error) {
        if (wishFail) wishFail.style.display = "";
        reportActionError(remove ? "remove-wishlist" : "add-wishlist", appid, error);
      } finally {
        delete button.dataset.spBusy;
      }
    };
    wishAdd == null ? void 0 : wishAdd.addEventListener("click", (event) => {
      event.preventDefault();
      void doWishlist(wishAdd, false);
    });
    const doRemove = (event) => {
      event.preventDefault();
      void doWishlist(event.currentTarget, true);
    };
    wishRemove == null ? void 0 : wishRemove.addEventListener("click", doRemove);
    wishRemoveLink == null ? void 0 : wishRemoveLink.addEventListener("click", doRemove);
    const doFollow = async (button, unfollow) => {
      if (!guardBusy(button)) return;
      try {
        await storePost("/explore/followgame/", unfollow ? { ...base, unfollow: 1 } : base);
        setFollow(container, !unfollow);
      } catch (error) {
        reportActionError(unfollow ? "unfollow" : "follow", appid, error);
      } finally {
        delete button.dataset.spBusy;
      }
    };
    (_a = container.querySelector("[data-sp-queue-follow]")) == null ? void 0 : _a.addEventListener("click", (event) => void doFollow(event.currentTarget, false));
    (_b = container.querySelector("[data-sp-queue-unfollow]")) == null ? void 0 : _b.addEventListener("click", (event) => void doFollow(event.currentTarget, true));
    const doIgnore = async (button, remove, reason = 0) => {
      var _a2;
      if (!guardBusy(button)) return;
      try {
        await storePost(
          "/recommended/ignorerecommendation/",
          remove ? { ...base, snr: QUEUE_SNR, remove: 1 } : { ...base, snr: QUEUE_SNR, ignore_reason: reason }
        );
        if (!remove) ignoreReason = reason;
        setIgnored(container, !remove, ignoreReason);
        (_a2 = container.querySelector("#queue_ignore_menu_arrow")) == null ? void 0 : _a2.setAttribute("aria-expanded", "false");
      } catch (error) {
        reportActionError(remove ? "unignore" : "ignore", appid, error);
      } finally {
        delete button.dataset.spBusy;
      }
    };
    (_c = container.querySelector("[data-sp-queue-ignore]")) == null ? void 0 : _c.addEventListener("click", (event) => void doIgnore(event.currentTarget, false, 0));
    (_d = container.querySelector("[data-sp-queue-unignore]")) == null ? void 0 : _d.addEventListener("click", (event) => void doIgnore(event.currentTarget, true));
    (_e = container.querySelector("#queue_ignore_menu_option_not_interested")) == null ? void 0 : _e.addEventListener("click", (event) => {
      const active2 = container.querySelector("[data-sp-queue-unignore]");
      if (active2 && active2.style.display !== "none" && ignoreReason === 0) {
        void doIgnore(active2, true);
      } else {
        void doIgnore(event.currentTarget, false, 0);
      }
    });
    (_f = container.querySelector("#queue_ignore_menu_option_owned_elsewhere")) == null ? void 0 : _f.addEventListener("click", (event) => {
      const active2 = container.querySelector("[data-sp-queue-unignore]");
      if (active2 && active2.style.display !== "none" && ignoreReason === 2) {
        void doIgnore(active2, true);
      } else {
        void doIgnore(event.currentTarget, false, 2);
      }
    });
    const arrow = container.querySelector("#queue_ignore_menu_arrow");
    const flyout = container.querySelector("#ignore_menu_flyout > div");
    arrow == null ? void 0 : arrow.addEventListener("click", () => {
      var _a2;
      const expanded = arrow.getAttribute("aria-expanded") === "true";
      arrow.setAttribute("aria-expanded", String(!expanded));
      if (!expanded) (_a2 = flyout == null ? void 0 : flyout.querySelector(".queue_menu_option")) == null ? void 0 : _a2.focus({ preventScroll: true });
    });
    flyout == null ? void 0 : flyout.addEventListener("focusout", (event) => {
      if (!flyout.contains(event.relatedTarget)) arrow == null ? void 0 : arrow.setAttribute("aria-expanded", "false");
    });
    document.addEventListener("click", (event) => {
      var _a2;
      if ((arrow == null ? void 0 : arrow.getAttribute("aria-expanded")) !== "true") return;
      if (!((_a2 = container.querySelector("#ignoreBtn")) == null ? void 0 : _a2.contains(event.target))) {
        arrow.setAttribute("aria-expanded", "false");
      }
    });
    return {
      applyState(state2) {
        setWishlist(container, state2.onWishlist);
        setIgnored(container, state2.ignored, state2.ignoreReason);
        ignoreReason = state2.ignoreReason;
      }
    };
  }
  function restoreQueueActions() {
    var _a;
    try {
      const page = getStorePageId();
      if (!page || page.kind !== "app") return false;
      if (!isHostLoggedIn()) return false;
      const container = document.querySelector("#queueActionsCtn");
      if (!container || container.dataset.spQueueRestored === "1") return false;
      if (container.querySelector("#add_to_wishlist_area")) return false;
      if (!container.querySelector('a[href*="/login"]')) return false;
      const { sessionId, accountId } = parseLiveSession();
      if (!sessionId) {
        logInfo$1("region", "queue restore skipped: no live session found");
        return false;
      }
      const template = document.createElement("template");
      template.innerHTML = buildQueueHtml().trim();
      const shareBtn = container.querySelector("#shareBtn");
      container.querySelectorAll(":scope > p").forEach((node) => {
        if (node.querySelector('a[href*="/login"]')) node.remove();
      });
      const head = toArray(template.content.children);
      head.forEach((node) => container.insertBefore(node, shareBtn));
      const tail = document.createElement("template");
      tail.innerHTML = buildQueueTail().trim();
      toArray(tail.content.children).forEach((node) => container.appendChild(node));
      if (!document.getElementById("queueCtn")) {
        (_a = container.closest(".queue_ctn")) == null ? void 0 : _a.setAttribute("id", "queueCtn");
      }
      container.setAttribute("data-panel", '{"flow-children":"column"}');
      container.dataset.spQueueRestored = "1";
      const wired = wireQueueActions(container, { appid: page.id, sessionId });
      if (accountId) {
        void fetchQueueState(accountId, page.id).then((state2) => {
          if (container.isConnected) wired.applyState(state2);
        });
      }
      logInfo$1("region", "queue actions restored", { appid: page.id });
      return true;
    } catch (error) {
      logInfo$1("region", "queue restore skipped", { error: String((error == null ? void 0 : error.message) || error) });
      return false;
    }
  }
  let running = false;
  function isRegionInjected() {
    return !!document.querySelector(".sp-region-banner");
  }
  async function bypassRegionBlock() {
    var _a, _b, _c;
    if (running) return;
    const mount2 = getContentMount();
    if (!mount2) return;
    const settings = getSettings().region;
    running = true;
    showRegionLoader();
    try {
      const targetUrl = buildTargetUrl(location.href, settings);
      const requestUrl = buildRequestUrl(targetUrl, settings);
      logInfo$1("region", "guest fetch");
      const response = await guestFetch(requestUrl, settings);
      if (response.status < 200 || response.status >= 400) {
        throw fail(Codes.REGION_REQUEST, `guest request HTTP ${response.status}`, {
          status: response.status
        });
      }
      const html = response.responseText || "";
      const doc = new DOMParser().parseFromString(html, "text/html");
      if (isRegionBlockedPage(doc)) {
        showRegionStatus(
          mount2,
          "error",
          settings.proxyEnabled ? t("region.errorBlockedProxy") : t("region.errorBlocked"),
          { onRetry: () => bypassRegionBlock() }
        );
        return;
      }
      if (doc.querySelector("#agecheck_form, .agegate_birthday_desc, #app_agegate")) {
        showRegionStatus(mount2, "error", t("region.errorAgeGate"), {
          onRetry: () => bypassRegionBlock()
        });
        return;
      }
      const remoteGame = extractStoreRoot(doc);
      if (!remoteGame) {
        throw fail(Codes.REGION_RESPONSE, "guest page held no store content");
      }
      const viaProxy = !!(settings.proxyEnabled && settings.proxyHost.trim());
      const signedIn = isHostLoggedIn();
      let transplanted = false;
      try {
        await transplantGuestContent(doc, remoteGame);
        transplanted = true;
        if (signedIn) restoreQueueActions();
      } catch (error) {
        logInfo$1("region", "transplant failed, falling back to rewrite", {
          error: String((error == null ? void 0 : error.message) || error)
        });
        rewriteDocumentWithGuest(html);
      }
      hideRegionLoader();
      emit("region:rewrote", { url: location.href, viaProxy, signedIn, transplanted });
    } catch (error) {
      const message = (error == null ? void 0 : error.message) && !/^SP-141\d/.test(String(error.message)) ? error.message : t("region.errorFailed", { error: (_c = (_b = (_a = error == null ? void 0 : error.details) == null ? void 0 : _a.status) != null ? _b : error == null ? void 0 : error.message) != null ? _c : "" });
      logError(Codes.REGION_FAILED, "region bypass failed", {
        error: String((error == null ? void 0 : error.message) || error)
      });
      showRegionStatus(mount2, "error", message || t("region.errorFailed", { error: "" }), {
        onRetry: () => bypassRegionBlock()
      });
    } finally {
      running = false;
    }
  }
  const MODAL_CLASS = "sp-modal-open";
  let depth = 0;
  let saved = null;
  function lockPageScroll() {
    depth += 1;
    if (depth > 1 || saved) return;
    const root = document.documentElement;
    if (root.classList.contains(MODAL_CLASS)) return;
    const body = document.body;
    const y = window.scrollY || root.scrollTop || body.scrollTop || 0;
    const pad = Math.max(0, window.innerWidth - root.clientWidth);
    saved = { y, pad: body.style.paddingRight };
    root.classList.add(MODAL_CLASS);
    if (pad) body.style.paddingRight = `${pad}px`;
    body.style.top = `-${y}px`;
  }
  function unlockPageScroll() {
    depth = Math.max(0, depth - 1);
    if (depth > 0 || !saved) return;
    const root = document.documentElement;
    const body = document.body;
    const { y, pad } = saved;
    saved = null;
    root.classList.remove(MODAL_CLASS);
    body.style.top = "";
    body.style.paddingRight = pad;
    window.scrollTo(0, y);
  }
  const APP_ID_RE = /\/app\/(\d+)/i;
  function getGuestCountryCode(settings = getSettings().region) {
    return getStoreCountryCode(settings);
  }
  function getGuestCountryName(cc) {
    var _a, _b;
    if (!cc) return "";
    return (_b = (_a = getRegion(cc)) == null ? void 0 : _a.name) != null ? _b : String(cc).toUpperCase();
  }
  function buildSuggestUrl(term, { cc = "", lang = "english" } = {}) {
    const url = new URL("https://store.steampowered.com/search/suggest");
    url.searchParams.set("term", term);
    url.searchParams.set("f", "games");
    if (cc) url.searchParams.set("cc", cc);
    if (lang) url.searchParams.set("l", lang);
    return url.toString();
  }
  function parseSuggestHtml(html) {
    const doc = new DOMParser().parseFromString(String(html || ""), "text/html");
    const seen = /* @__PURE__ */ new Set();
    const results2 = [];
    eachNode(doc.querySelectorAll("a"), (anchor) => {
      var _a, _b, _c, _d, _e, _f, _g;
      const href = anchor.getAttribute("href") || "";
      const appid = ((_a = anchor.dataset) == null ? void 0 : _a.dsAppid) || ((_b = href.match(APP_ID_RE)) == null ? void 0 : _b[1]) || "";
      if (!appid || seen.has(appid)) return;
      seen.add(appid);
      results2.push({
        appid,
        url: anchor.getAttribute("href") || `https://store.steampowered.com/app/${appid}/`,
        name: ((_d = (_c = anchor.querySelector(".match_name")) == null ? void 0 : _c.textContent) == null ? void 0 : _d.trim()) || "",
        img: ((_e = anchor.querySelector(".match_img img")) == null ? void 0 : _e.getAttribute("src")) || "",
        price: ((_g = (_f = anchor.querySelector(".match_price")) == null ? void 0 : _f.textContent) == null ? void 0 : _g.trim()) || ""
      });
    });
    return results2;
  }
  async function fetchGuestSuggestions(term, settings = getSettings().region, cc = getGuestCountryCode(settings)) {
    const url = buildRequestUrl(buildSuggestUrl(term, { cc, lang: getSteamStoreLanguage() }), settings);
    const response = await guestFetch(url, settings);
    if (response.status < 200 || response.status >= 400) {
      throw fail(Codes.REGION_REQUEST, "guest suggest request failed", { status: response.status });
    }
    return { cc, results: parseSuggestHtml(response.responseText || "") };
  }
  function getSearchRowLimit(settings = getSettings().region) {
    const wanted = settings == null ? void 0 : settings.searchMaxRows;
    return Number.isInteger(wanted) ? Math.min(SEARCH_MAX_ROWS, Math.max(1, wanted)) : 6;
  }
  function textOf(root, selector) {
    var _a, _b, _c;
    return ((_c = (_b = (_a = root.querySelector) == null ? void 0 : _a.call(root, selector)) == null ? void 0 : _b.textContent) == null ? void 0 : _c.trim()) || "";
  }
  function parseReviewSummary(anchor) {
    var _a, _b;
    const node = (_a = anchor.querySelector) == null ? void 0 : _a.call(anchor, ".search_review_summary");
    if (!node) return "";
    const tooltip = node.getAttribute("data-tooltip-html") || "";
    const parts2 = tooltip.split(/<br\s*\/?>|&lt;br\s*\/?&gt;/i);
    const label2 = (parts2[0] || "").replace(/&[^;]+;/g, "").trim();
    const percent = ((_b = (parts2[1] || "").match(/(\d+%)/)) == null ? void 0 : _b[1]) || "";
    return [label2, percent].filter(Boolean).join(" · ");
  }
  const PLATFORM_CLASSES = ["win", "mac", "linux"];
  function parsePlatforms(anchor) {
    var _a;
    const platforms = [];
    eachNode((_a = anchor.querySelectorAll) == null ? void 0 : _a.call(anchor, ".platform_img"), (node) => {
      eachNode(PLATFORM_CLASSES, (name) => {
        var _a2;
        if (((_a2 = node.classList) == null ? void 0 : _a2.contains(name)) && !platforms.includes(name)) platforms.push(name);
      });
    });
    return platforms;
  }
  function parseSearchResults(html) {
    const doc = new DOMParser().parseFromString(String(html || ""), "text/html");
    const rows = /* @__PURE__ */ new Map();
    eachNode(doc.querySelectorAll("a.search_result_row[data-ds-appid]"), (anchor) => {
      var _a, _b, _c;
      const appid = ((_a = anchor.dataset) == null ? void 0 : _a.dsAppid) || "";
      if (!appid || rows.has(appid)) return;
      const priceBox = (_b = anchor.querySelector) == null ? void 0 : _b.call(anchor, ".search_price_discount_combined");
      rows.set(appid, {
        appid,
        date: textOf(anchor, ".search_released"),
        review: parseReviewSummary(anchor),
        platforms: parsePlatforms(anchor),
        discount: textOf(anchor, ".discount_pct"),
        original: textOf(anchor, ".discount_original_price"),
        final: textOf(anchor, ".discount_final_price"),
        free: ((_c = priceBox == null ? void 0 : priceBox.getAttribute) == null ? void 0 : _c.call(priceBox, "data-price-final")) === "0"
      });
    });
    return rows;
  }
  async function fetchSearchDetails(term, { cc = "", lang = "english", count = 10, settings = getSettings().region } = {}) {
    var _a;
    const url = new URL("https://store.steampowered.com/search/results/");
    url.searchParams.set("query", "");
    url.searchParams.set("start", "0");
    url.searchParams.set("count", String(count));
    url.searchParams.set("dynamic_data", "");
    url.searchParams.set("sort_by", "_ASC");
    url.searchParams.set("term", term);
    url.searchParams.set("infinite", "1");
    if (cc) url.searchParams.set("cc", cc);
    if (lang) url.searchParams.set("l", lang);
    const response = await guestFetch(buildRequestUrl(url.toString(), settings), settings);
    if (response.status < 200 || response.status >= 400) {
      throw fail(Codes.REGION_REQUEST, "guest search results request failed", { status: response.status });
    }
    let json;
    try {
      json = JSON.parse(response.responseText || "{}");
    } catch (e) {
      throw fail(Codes.REGION_RESPONSE, "guest search results parse failed");
    }
    if ((json == null ? void 0 : json.success) !== 1 && (json == null ? void 0 : json.success) !== true) {
      throw fail(Codes.REGION_RESPONSE, "guest search results unsuccessful");
    }
    return { cc, total: (_a = json.total_count) != null ? _a : 0, rows: parseSearchResults(json.results_html || "") };
  }
  const MAGNIFIER_SVG$1 = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>';
  let overlay$1 = null;
  let input = null;
  let rowsSelect = null;
  let results = null;
  let note = null;
  let state$1 = null;
  function isSearchEnabled$2() {
    const region = getSettings().region;
    return (region == null ? void 0 : region.enabled) !== false && (region == null ? void 0 : region.searchEnabled) !== false;
  }
  function defaultGuestCc() {
    var _a;
    const cc = (_a = getSettings().region) == null ? void 0 : _a.countryCode;
    return /^[A-Za-z]{2}$/.test(cc || "") ? cc.toUpperCase() : "US";
  }
  function setResults(node) {
    results.textContent = "";
    if (node) results.appendChild(node);
  }
  function updateNote() {
    if (note && state$1) note.textContent = t("search.guestHint", { country: getGuestCountryName(state$1.guestCc) });
  }
  function renderLoading() {
    const wrap2 = el("div", "sp-search__loading");
    wrap2.appendChild(el("span", "sp-search__spinner"));
    wrap2.appendChild(el("span", "", t("search.loading")));
    setResults(wrap2);
  }
  function renderError(term, message) {
    const wrap2 = el("div", "sp-search__notice");
    wrap2.appendChild(el("span", "", t("region.errorFailed", { error: message })));
    const retry = el("button", "sp-button sp-search__retry");
    retry.type = "button";
    retry.textContent = t("region.retry");
    retry.addEventListener("click", () => void requestFor(term, true));
    wrap2.appendChild(retry);
    setResults(wrap2);
  }
  function renderEmpty() {
    const wrap2 = el("div", "sp-search__notice");
    wrap2.appendChild(el("span", "", t("search.empty")));
    setResults(wrap2);
  }
  function metaLine(info) {
    if (!info) return "";
    return [info.date, info.review].filter(Boolean).join(" • ");
  }
  function paintPrice(box, info, fallbackPrice) {
    box.textContent = "";
    if (info && (info.discount || info.original || info.final)) {
      if (info.discount) {
        if (info.original) box.appendChild(el("span", "sp-search__price-old", info.original));
        if (info.final) box.appendChild(el("span", "sp-search__price-final", info.final));
        box.appendChild(el("span", "sp-search__discount", info.discount));
        return;
      }
      if (info.final) {
        box.appendChild(el("span", "sp-search__price-final", info.final));
        return;
      }
    }
    if (info == null ? void 0 : info.free) {
      box.appendChild(el("span", "sp-search__price-final", t("search.free")));
      return;
    }
    if (fallbackPrice) box.appendChild(el("span", "sp-search__price", fallbackPrice));
  }
  function renderRows(rows) {
    var _a;
    const list = el("div", "sp-search__list");
    for (const row of rows.slice(0, (_a = state$1 == null ? void 0 : state$1.rows) != null ? _a : getSearchRowLimit())) {
      const link = el("a", "sp-search__row");
      link.href = row.url;
      if (row.appid) link.dataset.appid = row.appid;
      if (row.img) {
        const thumb = el("span", "sp-search__thumb");
        const img = el("img");
        img.src = row.img;
        img.alt = "";
        img.loading = "lazy";
        thumb.appendChild(img);
        link.appendChild(thumb);
      } else {
        link.appendChild(el("span", "sp-search__letter", (row.name || "?").slice(0, 1).toUpperCase()));
      }
      const main = el("span", "sp-search__main");
      main.appendChild(el("span", "sp-search__name", row.name || row.url));
      main.appendChild(el("span", "sp-search__meta", ""));
      link.appendChild(main);
      const price = el("span", "sp-search__prices");
      if (row.price) {
        price.dataset.fallback = row.price;
        price.appendChild(el("span", "sp-search__price", row.price));
      }
      link.appendChild(price);
      list.appendChild(link);
    }
    setResults(list);
  }
  async function enrichRows(term, rows, cc) {
    var _a, _b;
    const gen = state$1 == null ? void 0 : state$1.gen;
    let details;
    try {
      details = await fetchSearchDetails(term, {
        cc,
        lang: getSteamStoreLanguage(),
        count: rows.length,
        settings: getSettings().region
      });
    } catch (error) {
      logError(Codes.SEARCH_FAILED, "region search details failed", {
        error: String((error == null ? void 0 : error.message) || error),
        term
      });
      return;
    }
    if (!state$1 || gen !== state$1.gen || state$1.term !== term || !results) return;
    for (const [appid, info] of details.rows) {
      const link = results.querySelector(`.sp-search__row[data-appid="${appid}"]`);
      if (!link || !info) continue;
      const meta = link.querySelector(".sp-search__meta");
      if (meta) {
        meta.textContent = metaLine(info);
        if (!meta.textContent) meta.remove();
      }
      if (Array.isArray(info.platforms) && info.platforms.length) {
        const platformsRow = el("div", "sp-search__platforms");
        for (const platform of info.platforms) {
          const icon = el("span", `platform_img ${platform} sp-search__platform`);
          icon.setAttribute("aria-hidden", "true");
          platformsRow.appendChild(icon);
        }
        const anchor = (_a = link.querySelector(".sp-search__meta")) != null ? _a : link.querySelector(".sp-search__name");
        if (anchor) anchor.after(platformsRow);
        else (_b = link.querySelector(".sp-search__main")) == null ? void 0 : _b.appendChild(platformsRow);
      }
      const price = link.querySelector(".sp-search__prices");
      if (price) paintPrice(price, info, price.dataset.fallback || "");
    }
  }
  async function requestFor(term, force = false) {
    var _a;
    if (!state$1 || state$1.term !== term) return;
    const gen = force ? ++state$1.gen : state$1.gen;
    const { guestCc } = state$1;
    renderLoading();
    const settings = getSettings().region;
    try {
      const guest = await fetchGuestSuggestions(term, settings, guestCc);
      if (gen !== state$1.gen || state$1.term !== term) return;
      const shown = guest.results.slice(0, (_a = state$1 == null ? void 0 : state$1.rows) != null ? _a : getSearchRowLimit());
      if (!shown.length) renderEmpty();
      else {
        renderRows(shown);
        void enrichRows(term, shown, guestCc);
      }
    } catch (error) {
      if (gen !== state$1.gen || state$1.term !== term) return;
      logError(Codes.SEARCH_FAILED, "region search suggest failed", {
        error: String((error == null ? void 0 : error.message) || error),
        term
      });
      renderError(term, String((error == null ? void 0 : error.message) || error));
    }
  }
  const debouncedRequest = debounce((term) => {
    if (state$1) void requestFor(term);
  }, SEARCH_SUGGEST_DEBOUNCE_MS);
  function onInput() {
    if (!state$1) return;
    const term = input.value.trim();
    state$1.term = term;
    state$1.gen++;
    if (term.length < SEARCH_MIN_TERM_LENGTH) {
      setResults(null);
      return;
    }
    debouncedRequest(term);
  }
  function buildOverlay() {
    overlay$1 = el("div", "sp-search-overlay");
    overlay$1.setAttribute("hidden", "");
    overlay$1.addEventListener("mousedown", (event) => {
      if (event.target === overlay$1) closeSearchOverlay();
    });
    const card = el("div", "sp-search");
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-label", t("search.title"));
    const head = el("div", "sp-search__head");
    head.appendChild(el("div", "sp-search__title", t("search.title")));
    const close2 = el("button", "sp-search__close");
    close2.type = "button";
    close2.textContent = "×";
    close2.setAttribute("aria-label", t("common.close"));
    close2.addEventListener("click", closeSearchOverlay);
    head.appendChild(close2);
    card.appendChild(head);
    const box = el("div", "sp-search__box");
    const icon = el("span", "sp-search__icon");
    icon.innerHTML = MAGNIFIER_SVG$1;
    box.appendChild(icon);
    input = el("input", "sp-search__input");
    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder = t("search.placeholder");
    input.addEventListener("input", onInput);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSearchOverlay();
      else if (event.key === "Enter" && input.value.trim()) {
        location.href = `https://store.steampowered.com/search/?term=${encodeURIComponent(input.value.trim())}`;
      }
    });
    box.appendChild(input);
    rowsSelect = el("select", "sp-select sp-search__select sp-search__rows");
    rowsSelect.setAttribute("aria-label", t("region.searchRows"));
    for (const rows of SEARCH_ROW_OPTIONS) {
      const opt = document.createElement("option");
      opt.value = rows;
      opt.textContent = rows;
      rowsSelect.appendChild(opt);
    }
    rowsSelect.addEventListener("change", () => {
      if (!state$1) return;
      state$1.rows = Number(rowsSelect.value) || getSearchRowLimit();
      saveSettings({ region: { searchMaxRows: state$1.rows } });
      if (state$1.term.length >= SEARCH_MIN_TERM_LENGTH) void requestFor(state$1.term, true);
    });
    box.appendChild(rowsSelect);
    card.appendChild(box);
    results = el("div", "sp-search__results");
    card.appendChild(results);
    const foot = el("div", "sp-search__foot");
    const advanced = el("a", "sp-search__advanced");
    advanced.href = "https://store.steampowered.com/search/";
    advanced.textContent = t("search.advanced");
    foot.appendChild(advanced);
    note = el("span", "sp-search__note");
    foot.appendChild(note);
    card.appendChild(foot);
    overlay$1.appendChild(card);
    document.documentElement.appendChild(overlay$1);
    document.addEventListener("keydown", onDocumentKeyDown);
  }
  function onDocumentKeyDown(event) {
    if (event.key === "Escape" && overlay$1 && !overlay$1.hasAttribute("hidden")) closeSearchOverlay();
  }
  function isSearchOverlayOpen() {
    return !!overlay$1 && !overlay$1.hasAttribute("hidden");
  }
  function openSearchOverlay(initialTerm = "") {
    if (!isSearchEnabled$2()) return;
    if (!overlay$1) buildOverlay();
    const term = String(initialTerm || "").trim();
    state$1 = { guestCc: defaultGuestCc(), term, gen: 0, rows: getSearchRowLimit() };
    rowsSelect.value = String(state$1.rows);
    input.value = term;
    updateNote();
    setResults(null);
    overlay$1.removeAttribute("hidden");
    lockScroll();
    input.focus();
    if (term.length >= SEARCH_MIN_TERM_LENGTH) void requestFor(term, true);
  }
  function closeSearchOverlay() {
    if (state$1) state$1.gen++;
    state$1 = null;
    overlay$1 == null ? void 0 : overlay$1.setAttribute("hidden", "");
    unlockScroll();
  }
  function onOverlayScrollGuard(event) {
    if (!state$1) return;
    const scroller = overlay$1 == null ? void 0 : overlay$1.querySelector(".sp-search__results");
    if (scroller && event.target instanceof Node && scroller.contains(event.target)) return;
    event.preventDefault();
  }
  function lockScroll() {
    lockPageScroll();
    document.addEventListener("wheel", onOverlayScrollGuard, { passive: false, capture: true });
    document.addEventListener("touchmove", onOverlayScrollGuard, { passive: false, capture: true });
  }
  function unlockScroll() {
    document.removeEventListener("wheel", onOverlayScrollGuard, { capture: true });
    document.removeEventListener("touchmove", onOverlayScrollGuard, { capture: true });
    unlockPageScroll();
  }
  const PROXY_MODES = ["gateway", "path", "query"];
  const regionTab = {
    id: "region",
    titleKey: "tab.region",
    icon: "globe",
    descKey: "tab.region.desc",
    livePreview: false,
    saveReason: "panel.onSaveReload",
    preview: "region",
    renderInto(pane, draft2) {
      const rg = draft2.region;
      const mainSection = createSection({ icon: "globe", title: t("region.title") });
      mainSection.appendChild(createHint(t("region.desc")));
      mainSection.appendChild(
        createSwitchRow({
          checked: rg.enabled !== false,
          label: t("region.enabled"),
          previewKey: "enabled",
          onChange: (checked) => {
            rg.enabled = checked;
          }
        })
      );
      mainSection.appendChild(createHint(t("region.enabledDesc")));
      mainSection.appendChild(
        createSwitchRow({
          checked: rg.showBanner === true,
          label: t("region.showBanner"),
          previewKey: "banner",
          onChange: (checked) => {
            rg.showBanner = checked;
          }
        })
      );
      mainSection.appendChild(createHint(t("region.showBannerDesc")));
      mainSection.appendChild(
        createField({
          label: t("region.mode"),
          hint: t("region.modeDesc"),
          previewKey: "mode",
          control: createSegmented(
            [
              { value: "auto", label: t("regionMode.auto"), icon: "bolt" },
              { value: "manual", label: t("regionMode.manual"), icon: "cursor" }
            ],
            rg.mode,
            (value) => {
              rg.mode = value;
            }
          )
        })
      );
      mainSection.appendChild(
        createField({
          label: t("region.country"),
          hint: t("region.countryDesc"),
          previewKey: "country",
          control: createSelect(
            [
              { value: "", label: t("common.auto") },
              ...PRICE_REGIONS.map((region) => ({ value: region.cc, label: `${region.name} (${region.cc})` }))
            ],
            rg.countryCode || "",
            (value) => {
              rg.countryCode = value;
            }
          )
        })
      );
      if (isRegionBlockedPage() && !isRegionInjected() && rg.enabled !== false) {
        const row = el("div", "sp-cache-row");
        row.appendChild(
          createButton(t("region.reload"), () => {
            bypassRegionBlock();
          })
        );
        mainSection.appendChild(row);
      }
      pane.appendChild(mainSection);
      const searchSection = createSection({ icon: "search", title: t("region.searchTitle") });
      searchSection.appendChild(createHint(t("region.searchDesc")));
      searchSection.appendChild(
        createSwitchRow({
          checked: rg.searchEnabled !== false,
          label: t("region.searchEnabled"),
          onChange: (checked) => {
            rg.searchEnabled = checked;
          }
        })
      );
      searchSection.appendChild(createHint(t("region.searchEnabledDesc")));
      const openRow = el("div", "sp-cache-row");
      openRow.appendChild(
        createButton(t("region.searchOpen"), () => {
          openSearchOverlay();
        })
      );
      searchSection.appendChild(openRow);
      searchSection.appendChild(
        createField({
          label: t("region.searchRows"),
          hint: t("region.searchRowsDesc"),
          control: createSelect(
            SEARCH_ROW_OPTIONS.map((rows) => ({ value: rows, label: String(rows) })),
            rg.searchMaxRows,
            (value) => {
              rg.searchMaxRows = Number(value);
            }
          )
        })
      );
      searchSection.appendChild(createHint(t("region.searchNote")));
      searchSection.appendChild(createHint(t("region.searchHotkey")));
      pane.appendChild(searchSection);
      const proxySection = createSection({ icon: "swap", title: t("region.proxy") });
      proxySection.appendChild(createHint(t("region.proxyDesc")));
      proxySection.appendChild(
        createSwitchRow({
          checked: rg.proxyEnabled === true,
          label: t("region.proxyEnabled"),
          onChange: (checked) => {
            rg.proxyEnabled = checked;
          }
        })
      );
      proxySection.appendChild(
        createField({
          label: t("region.proxyMode"),
          hint: t("region.proxyModeDesc"),
          control: createSelect(
            PROXY_MODES.map((mode) => ({ value: mode, label: t(`regionProxyMode.${mode}`) })),
            rg.proxyMode,
            (value) => {
              rg.proxyMode = value;
            }
          )
        })
      );
      proxySection.appendChild(
        createField({
          label: t("region.proxyHost"),
          control: createTextInput({
            value: rg.proxyHost || "",
            placeholder: "127.0.0.1",
            maxLength: 253,
            onChange: (value) => {
              rg.proxyHost = String(value || "").trim();
            }
          })
        })
      );
      proxySection.appendChild(
        createField({
          label: t("region.proxyPort"),
          control: createTextInput({
            value: rg.proxyPort || "",
            placeholder: "8765",
            maxLength: 5,
            inputMode: "numeric",
            onChange: (value) => {
              rg.proxyPort = String(value || "").trim();
            }
          })
        })
      );
      proxySection.appendChild(
        createField({
          label: t("region.proxyUser"),
          control: createTextInput({
            value: rg.proxyUser || "",
            maxLength: 128,
            onChange: (value) => {
              rg.proxyUser = String(value || "");
            }
          })
        })
      );
      proxySection.appendChild(
        createField({
          label: t("region.proxyPass"),
          control: createTextInput({
            value: rg.proxyPass || "",
            maxLength: 256,
            type: "password",
            onChange: (value) => {
              rg.proxyPass = String(value || "");
            }
          })
        })
      );
      pane.appendChild(proxySection);
    }
  };
  const BACKUP_SETTINGS_KEYS = [
    "language",
    "appearance",
    "translation",
    "gamepage",
    "prices",
    "links",
    "dlc",
    "region",
    "toasts"
  ];
  function buildBackupPayload(settings, version) {
    const picked = {};
    for (const key of BACKUP_SETTINGS_KEYS) {
      if ((settings == null ? void 0 : settings[key]) !== void 0) picked[key] = settings[key];
    }
    return {
      app: SCRIPT_NAME,
      format: 1,
      exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
      version,
      settings: picked
    };
  }
  function parseBackupPayload(text) {
    let data = null;
    try {
      data = JSON.parse(text);
    } catch (e) {
      return { ok: false };
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) return { ok: false };
    if (data.app !== void 0 && data.app !== SCRIPT_NAME) return { ok: false };
    const raw = data.settings && typeof data.settings === "object" ? data.settings : data;
    const patch = {};
    for (const key of BACKUP_SETTINGS_KEYS) {
      if (raw[key] !== void 0) patch[key] = raw[key];
    }
    if (Object.keys(patch).length === 0) return { ok: false };
    return { ok: true, patch };
  }
  function applyImportedSettings(patch) {
    const previousTarget = getSavedSettings().translation.targetLanguage;
    endSettingsPreview();
    saveSettings(patch);
    const next = getSavedSettings();
    configureLocale(next.language);
    emit("settings:language", next.language);
    emit("settings:appearance");
    emit("settings:translation");
    emit("settings:gamepage");
    emit("settings:prices");
    emit("settings:links");
    emit("settings:dlc");
    emit("settings:region");
    if (next.translation.targetLanguage !== previousTarget) clearTranslationCache();
    refreshPanelDraft();
  }
  function downloadTextFile(filename, text) {
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  const backupTab = {
    id: "backup",
    titleKey: "tab.backup",
    icon: "backup",
    descKey: "tab.backup.desc",
    group: "system",
    renderInto(pane) {
      const exportSection = createSection({ icon: "backup", title: t("backup.export") });
      exportSection.appendChild(createHint(t("backup.exportDesc")));
      const exportStatus = createHint("");
      exportStatus.setAttribute("aria-live", "polite");
      exportSection.appendChild(
        createButton(t("backup.download"), () => {
          const payload = buildBackupPayload(getSavedSettings(), getScriptVersion());
          downloadTextFile("steam-plus-settings.json", JSON.stringify(payload, null, 2));
        })
      );
      exportSection.appendChild(
        createButton(
          t("backup.copy"),
          async () => {
            const payload = buildBackupPayload(getSavedSettings(), getScriptVersion());
            try {
              if (!navigator.clipboard) throw new Error("clipboard unavailable");
              await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
              exportStatus.textContent = t("backup.copied");
            } catch (e) {
              exportStatus.textContent = t("backup.copyFailed");
            }
          },
          "sp-button--ghost"
        )
      );
      exportSection.appendChild(exportStatus);
      pane.appendChild(exportSection);
      const importSection = createSection({ icon: "backup", title: t("backup.import") });
      importSection.appendChild(createHint(t("backup.importDesc")));
      const importStatus = createHint("");
      importStatus.setAttribute("aria-live", "polite");
      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = "application/json,.json";
      fileInput.hidden = true;
      fileInput.addEventListener("change", async () => {
        var _a;
        const file = (_a = fileInput.files) == null ? void 0 : _a[0];
        fileInput.value = "";
        if (!file) return;
        let text = "";
        try {
          text = await file.text();
        } catch (e) {
          text = "";
        }
        const parsed = text ? parseBackupPayload(text) : { ok: false };
        if (!parsed.ok) {
          importStatus.textContent = t("backup.importInvalid");
          showToast({ type: "error", title: t("backup.importInvalid") });
          return;
        }
        const confirmed = await confirmDialog({
          title: t("backup.importConfirmTitle"),
          message: t("backup.importConfirm"),
          confirmLabel: t("backup.import")
        });
        if (!confirmed) return;
        applyImportedSettings(parsed.patch);
        importStatus.textContent = t("backup.importDone");
        showToast({ type: "success", title: t("backup.importDone") });
      });
      importSection.appendChild(
        createButton(t("backup.chooseFile"), () => fileInput.click(), "sp-button--ghost")
      );
      importSection.appendChild(fileInput);
      importSection.appendChild(importStatus);
      pane.appendChild(importSection);
    }
  };
  const aboutTab = {
    id: "about",
    titleKey: "tab.about",
    icon: "info",
    descKey: "tab.about.desc",
    group: "system",
    renderInto(pane) {
      const about = el("div", "sp-about");
      const hero = el("div", "sp-about__hero");
      hero.appendChild(el("div", "sp-about__name", SCRIPT_NAME));
      const version = getScriptVersion();
      if (version) hero.appendChild(el("span", "sp-panel__version", `v${version}`));
      about.appendChild(hero);
      about.appendChild(el("p", "sp-about__blurb", t("about.blurb")));
      const author = document.createElement("a");
      author.className = "sp-about__author";
      author.href = AUTHOR_URL;
      author.target = "_blank";
      author.rel = "noopener noreferrer";
      const authorMeta = el("span", "sp-about__author-meta");
      authorMeta.append(el("span", "sp-about__author-name", AUTHOR_NAME));
      authorMeta.appendChild(el("span", "sp-about__author-sub", "github.com/NemoKing1210"));
      author.appendChild(authorMeta);
      about.appendChild(author);
      const actions = el("div", "sp-about__actions");
      const repo = document.createElement("a");
      repo.className = "sp-button sp-button--ghost";
      repo.href = REPO_URL;
      repo.target = "_blank";
      repo.rel = "noopener noreferrer";
      repo.textContent = t("about.repo");
      actions.appendChild(repo);
      about.appendChild(actions);
      about.appendChild(createHint(t("about.repoHint")));
      pane.appendChild(about);
    }
  };
  registerPage(generalTab);
  registerPage(appearanceTab);
  registerPage(translationTab);
  registerPage(gamepageTab);
  registerPage(pricesTab);
  registerPage(linksTab);
  registerPage(dlcTab);
  registerPage(regionTab);
  registerPage(cacheTab);
  registerPage(backupTab);
  registerPage(aboutTab);
  const BUTTON_ID = "sp-settings-btn";
  function waitForElement(selector, timeout = 2e4) {
    return new Promise((resolve) => {
      const existing = document.querySelector(selector);
      if (existing) {
        resolve(existing);
        return;
      }
      const observer = new MutationObserver(() => {
        const element = document.querySelector(selector);
        if (element) {
          observer.disconnect();
          resolve(element);
        }
      });
      observer.observe(document.documentElement, { childList: true, subtree: true });
      setTimeout(() => {
        observer.disconnect();
        resolve(document.querySelector(selector));
      }, timeout);
    });
  }
  function getHeaderHost() {
    return document.getElementById("global_action_menu") || document.getElementById("global_actions");
  }
  function onSettingsTriggerClick(event) {
    event.preventDefault();
    event.stopPropagation();
    togglePanel();
  }
  function createSettingsButton() {
    const button = document.createElement("button");
    button.type = "button";
    button.id = BUTTON_ID;
    button.className = "sp-header-btn sp-settings-btn";
    button.title = t("menu.settings");
    button.setAttribute("aria-controls", "sp-settings-dock");
    button.setAttribute("aria-expanded", "false");
    button.innerHTML = `
    <span class="sp-header-btn__text"></span>
    <span class="sp-header-btn__dot" aria-hidden="true"></span>`;
    button.querySelector(".sp-header-btn__text").textContent = SCRIPT_NAME;
    button.addEventListener("click", onSettingsTriggerClick);
    return button;
  }
  function placeSettingsButton(host2) {
    const button = document.getElementById(BUTTON_ID) || createSettingsButton();
    if (host2.firstElementChild !== button) host2.insertBefore(button, host2.firstElementChild);
    updateSettingsButtonState();
    return button;
  }
  function isCustomized() {
    try {
      return JSON.stringify(getSavedSettings()) !== JSON.stringify(getDefaults());
    } catch (e) {
      return false;
    }
  }
  function updateSettingsButtonState() {
    const dot = document.querySelector(`#${BUTTON_ID}.sp-header-btn .sp-header-btn__dot`);
    if (!dot) return;
    const customized = isCustomized();
    dot.classList.toggle("is-on", customized);
    dot.title = customized ? t("common.on") : t("common.off");
  }
  async function ensureSettingsButton() {
    await waitForElement("#global_actions");
    const host2 = getHeaderHost();
    if (!host2) return null;
    return placeSettingsButton(host2);
  }
  let headerObserver = null;
  function observeHeader() {
    headerObserver == null ? void 0 : headerObserver.disconnect();
    const observer = new MutationObserver(() => {
      const host2 = getHeaderHost();
      if (!host2) return;
      const existing = document.getElementById(BUTTON_ID);
      if (!existing || existing.parentElement !== host2 || host2.firstElementChild !== existing) {
        void ensureSettingsButton();
      }
    });
    headerObserver = observer;
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }
  let settingsSubscribed = false;
  function initSettingsFeature() {
    void ensureSettingsButton();
    observeHeader();
    if (settingsSubscribed) return;
    settingsSubscribed = true;
    on("settings:translation", updateSettingsButtonState);
    on("settings:gamepage", updateSettingsButtonState);
    on("settings:prices", updateSettingsButtonState);
    on("settings:links", updateSettingsButtonState);
    on("settings:dlc", updateSettingsButtonState);
    on("settings:region", updateSettingsButtonState);
    on("settings:language", updateSettingsButtonState);
    on("settings:appearance", updateSettingsButtonState);
    on("region:rewrote", () => togglePanel(false));
    if (typeof GM_registerMenuCommand === "function") {
      GM_registerMenuCommand(t("menu.settings"), () => togglePanel(true));
    }
  }
  const UI_EXCLUSION = ":not(:where(.sp-panel-dock *, .sp-searchbox *, .sp-search-overlay *, .sp-confirm-overlay *, .sp-viewer-overlay *, .sp-toasts *))";
  const CSS$1 = `
html[data-sp-skin] {
  background-color: var(--sp-skin-bg-1) !important;
  color: var(--sp-skin-text) !important;
  scrollbar-color: var(--sp-skin-accent-deep) transparent !important;
}
html[data-sp-skin] :is(body, .responsive_page_content, .page_content, .main_content_ctn, #main, .home_page_content, .game_page_background, .apphub_HomeHeaderContent) {
  background-color: var(--sp-skin-bg-1) !important;
  color: var(--sp-skin-text) !important;
}
html[data-sp-skin] :is(#global_header, #global_header .content, .global_header, .global_header .content, #global_actions, #global_action_menu, .supernav_container, .menubar, .popup_menu, .popup_body, .popup_menu_item) {
  background-color: var(--sp-skin-bg-2) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-text) !important;
  box-shadow: inset 0 1px 0 var(--sp-skin-highlight) !important;
}
html[data-sp-skin] :is(.game_area_purchase_game, .game_area_purchase_game_wrapper, .game_area_purchase_game_dropdown, .game_area_purchase_game_dropdown_selection, .game_area_description, .game_page_autocollapse, .game_area_sys_req, .game_area_dlc_row, .game_area_dlc_section, .game_area_metascore, .game_area_legal, .game_area_details_specs, .game_area_already_owned, .game_area_purchase_notice, .block, .block_content, .rightcol, .leftcol, .game_meta_data) {
  background-color: var(--sp-skin-wash) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-text) !important;
  box-shadow: inset 0 1px 0 var(--sp-skin-highlight) !important;
}
html[data-sp-skin] :is(.block_header, .game_area_purchase_game h1, .game_area_description h1, .game_area_description h2, .game_page_autocollapse h2) {
  background-color: var(--sp-skin-bg-2) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-text-strong) !important;
}
html[data-sp-skin] :is(.commentthread_comment, .commentthread_comment_text, .apphub_Card, .workshopItem) {
  background-color: var(--sp-skin-wash) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-text) !important;
  box-shadow: inset 0 1px 0 var(--sp-skin-highlight) !important;
}
html[data-sp-skin] :is(.game_area_description, .game_page_autocollapse, .commentthread_comment_text, .apphub_Card, .workshopItem) :is(a, h1, h2, h3, h4) {
  color: var(--sp-skin-accent-ink) !important;
}
html[data-sp-skin] :is(.store_main_capsule .info, .home_discount_games_ctn, .deep_dive_key_tags, .recently_updated_desc, .curator_capsule_ctn, .creator_capsule_ctn, .nHdn-Ea4zSg-, .nHdn-Ea4zSg- .maxz19gKOQc-) {
  background-color: var(--sp-skin-bg-2) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-text) !important;
  box-shadow:
    inset 0 1px 0 var(--sp-skin-highlight),
    inset 0 0 0 9999px var(--sp-skin-bg-2) !important;
}
html[data-sp-skin] [data-featuretarget='store-menu-v7'] .Panel {
  background-color: var(--sp-skin-bg-2) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-text) !important;
  box-shadow:
    inset 0 1px 0 var(--sp-skin-highlight),
    inset 0 0 0 9999px var(--sp-skin-bg-2) !important;
}
html[data-sp-skin] :is(input:not([type='checkbox']):not([type='radio']):not([type='range']):not([type='color']):not([type='file']), textarea, select)${UI_EXCLUSION} {
  background-color: var(--sp-skin-field) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-field-text) !important;
  box-shadow: inset 0 1px 0 var(--sp-skin-highlight) !important;
}
html[data-sp-skin] :is(input, textarea, select)${UI_EXCLUSION}:focus {
  background-color: var(--sp-skin-field-active) !important;
  outline-color: var(--sp-skin-accent-ink) !important;
}
html[data-sp-skin] :is(.btn_green_steamui, .btn_blue_steamui, .btn_grey_steamui, .btnv6_blue_hoverfade, .btnv6_green_white_innerfade, .btn_grey_white_innerfade) {
  background-color: var(--sp-skin-accent-deep) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-on-accent) !important;
  box-shadow: inset 0 1px 0 var(--sp-skin-highlight) !important;
  text-shadow: var(--sp-skin-button-text-shadow) !important;
}
html[data-sp-skin] :is(body, .responsive_page_content, .page_content) {
  scrollbar-color: var(--sp-skin-accent-deep) transparent !important;
}
`;
  function buildSiteSkinCss() {
    return CSS$1.trim();
  }
  let current$3 = null;
  let overlay = null;
  let dimLayer = null;
  let blueLayer = null;
  let timer = null;
  let visibilityBound = false;
  let fullscreenBound = false;
  function host() {
    var _a;
    const fullscreen = document.fullscreenElement;
    if (fullscreen && fullscreen.tagName !== "VIDEO") return fullscreen;
    return (_a = document.body) != null ? _a : document.documentElement;
  }
  function createOverlay() {
    overlay = el("div", "sp-night-overlay");
    overlay.id = NIGHT_OVERLAY_ID;
    overlay.setAttribute("aria-hidden", "true");
    dimLayer = el("span", "sp-night-overlay__layer");
    dimLayer.dataset.layer = "dim";
    blueLayer = el("span", "sp-night-overlay__layer");
    blueLayer.dataset.layer = "blue-light";
    overlay.appendChild(dimLayer);
    overlay.appendChild(blueLayer);
  }
  function ensureOverlay$1() {
    if (!overlay) createOverlay();
    const parent = host();
    if (overlay.parentElement !== parent) parent.appendChild(overlay);
    return overlay;
  }
  function paintLayer(node, layer) {
    if (!layer) {
      node.hidden = true;
      node.style.display = "none";
      return;
    }
    node.hidden = false;
    node.style.display = "block";
    node.style.backgroundColor = layer.color;
    node.style.opacity = String(layer.opacity);
  }
  function hide() {
    if (overlay) {
      overlay.hidden = true;
      overlay.style.display = "none";
    }
    document.documentElement.removeAttribute(NIGHT_ATTR);
  }
  function paint$1() {
    const section = current$3;
    if (!section || section.enabled === false) {
      hide();
      return;
    }
    const systemDark = document.documentElement.getAttribute(THEME_ATTR) === "dark";
    const active2 = nightActive({
      schedule: section.nightSchedule,
      from: section.nightFrom,
      to: section.nightTo,
      systemDark
    });
    const layers = nightLayers(section);
    if (!hasNightLayers(layers)) {
      clearNight();
      return;
    }
    if (!active2) {
      hide();
      return;
    }
    ensureOverlay$1();
    paintLayer(dimLayer, layers.dim);
    paintLayer(blueLayer, layers.blueLight);
    overlay.hidden = false;
    overlay.style.display = "block";
    document.documentElement.setAttribute(NIGHT_ATTR, "");
  }
  function stopTimer() {
    if (timer == null) return;
    clearInterval(timer);
    timer = null;
  }
  function startTimer() {
    if (timer != null) return;
    timer = setInterval(paint$1, 60 * 1e3);
  }
  function onVisibilityChange() {
    if ((current$3 == null ? void 0 : current$3.nightSchedule) === "system" || (current$3 == null ? void 0 : current$3.nightSchedule) === "fixed") paint$1();
  }
  function onFullscreenChange() {
    if (overlay && overlay.parentElement !== host()) host().appendChild(overlay);
  }
  function bindListeners() {
    if (!visibilityBound) {
      visibilityBound = true;
      document.addEventListener("visibilitychange", onVisibilityChange);
    }
    if (!fullscreenBound) {
      fullscreenBound = true;
      document.addEventListener("fullscreenchange", onFullscreenChange);
    }
  }
  function unbindListeners() {
    if (visibilityBound) {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      visibilityBound = false;
    }
    if (fullscreenBound) {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      fullscreenBound = false;
    }
  }
  function applyNight(section) {
    current$3 = section != null ? section : getSettings().appearance;
    if (current$3.enabled === false) {
      clearNight();
      return;
    }
    bindListeners();
    const scheduled = current$3.nightSchedule === "system" || current$3.nightSchedule === "fixed";
    if (scheduled) startTimer();
    else stopTimer();
    paint$1();
  }
  function clearNight() {
    stopTimer();
    unbindListeners();
    overlay == null ? void 0 : overlay.remove();
    overlay = null;
    dimLayer = null;
    blueLayer = null;
    current$3 = null;
    document.documentElement.removeAttribute(NIGHT_ATTR);
  }
  const LIVE_TOKENS = {
    "--sp-accent": "accent",
    "--sp-accent-soft": "accentSoft",
    "--sp-accent-deep": "accentDeep",
    "--sp-bg-1": "bg1",
    "--sp-bg-2": "bg2",
    "--sp-bg-deep": "bgDeep",
    "--sp-wash": "wash",
    "--sp-wash-strong": "washStrong",
    "--sp-well": "well",
    "--sp-well-strong": "wellStrong",
    "--sp-highlight": "highlight",
    "--sp-text": "text",
    "--sp-text-strong": "textStrong",
    "--sp-text-muted": "textMuted",
    "--sp-field": "field",
    "--sp-field-active": "fieldActive",
    "--sp-field-text": "fieldText",
    "--sp-border": "border",
    "--sp-line": "line",
    "--sp-ghost-1": "ghost1",
    "--sp-ghost-2": "ghost2"
  };
  const OWNED_ATTRS = [
    THEME_ATTR,
    GLASS_ATTR,
    REDUCE_MOTION_ATTR,
    FONT_ATTR,
    SITE_FONT_ATTR,
    SKIN_ATTR,
    SCHEME_ATTR,
    NIGHT_ATTR
  ];
  let applying = false;
  function removeNode(id) {
    var _a;
    (_a = document.getElementById(id)) == null ? void 0 : _a.remove();
  }
  function readColor(scope) {
    try {
      const value = getComputedStyle(scope).backgroundColor;
      const match = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?/i.exec(value);
      if (!match) return null;
      if (match[4] != null && Number(match[4]) < 0.5) return null;
      const channel = (raw) => Number(raw).toString(16).padStart(2, "0");
      return `#${channel(match[1])}${channel(match[2])}${channel(match[3])}`;
    } catch (e) {
      return null;
    }
  }
  function detectTheme() {
    var _a;
    const page = (_a = readColor(document.documentElement)) != null ? _a : readColor(document.body);
    if (!page) return "dark";
    return luminance(page) < 0.4 ? "dark" : "light";
  }
  function readLivePalette() {
    const result = {};
    try {
      const styles = getComputedStyle(document.documentElement);
      for (const [token, key] of Object.entries(LIVE_TOKENS)) {
        const value = styles.getPropertyValue(token).trim();
        if (value) result[key] = value;
      }
    } catch (e) {
    }
    return result;
  }
  function setAttr(name, value) {
    const html = document.documentElement;
    if (value == null || value === false || value === "") html.removeAttribute(name);
    else html.setAttribute(name, value === true ? "" : String(value));
  }
  function writeSheet(id, css) {
    var _a;
    const existing = document.getElementById(id);
    if (!css) {
      existing == null ? void 0 : existing.remove();
      return;
    }
    const node = existing != null ? existing : document.createElement("style");
    if (!existing) {
      node.id = id;
      ((_a = document.head) != null ? _a : document.documentElement).appendChild(node);
    }
    if (node.textContent !== css) node.textContent = css;
  }
  function applyAppearance(section) {
    const resolved = section != null ? section : getSettings().appearance;
    if (resolved.enabled === false) {
      clearAppearance();
      return false;
    }
    if (applying) return true;
    applying = true;
    try {
      removeNode(STYLE_ID);
      removeNode(SITE_STYLE_ID);
      const theme = resolved.theme === "dark" || resolved.theme === "light" ? resolved.theme : detectTheme();
      const live = theme === "dark" ? readLivePalette() : {};
      const base = theme === "light" ? basePalette("light") : basePalette("dark", live);
      const palette = derivePalette({
        theme,
        base,
        accent: resolved.accent,
        background: resolved.background,
        backgroundCustom: resolved.backgroundCustom
      });
      const font = resolved.font === "default" ? "" : resolveFont(resolved.font, resolved.fontCustom);
      let skin = null;
      if (resolved.siteSkin) {
        skin = derivePalette({
          theme: "dark",
          accent: resolved.accent,
          ...skinProfile(resolved)
        });
      }
      writeSheet(STYLE_ID, buildAppearanceCss(palette, { font, skin }));
      writeSheet(SITE_STYLE_ID, resolved.siteSkin ? buildSiteSkinCss() : "");
      setAttr(THEME_ATTR, theme);
      setAttr(GLASS_ATTR, resolved.glass === true);
      setAttr(REDUCE_MOTION_ATTR, resolved.reduceMotion === true);
      setAttr(FONT_ATTR, resolved.font !== "default" ? resolved.font : "");
      setAttr(SITE_FONT_ATTR, resolved.siteFont && resolved.font !== "default");
      setAttr(SKIN_ATTR, resolved.siteSkin === true);
      setAttr(
        SCHEME_ATTR,
        theme === "light" || palette.customSurface ? palette.lightSurface ? "light" : "dark" : ""
      );
      return true;
    } finally {
      applying = false;
    }
  }
  function clearAppearance() {
    removeNode(STYLE_ID);
    removeNode(SITE_STYLE_ID);
    const html = document.documentElement;
    for (const name of OWNED_ATTRS) html.removeAttribute(name);
    clearNight();
  }
  let subscribed = false;
  function apply() {
    const section = getSettings().appearance;
    applyAppearance(section);
    applyNight(section);
  }
  function initAppearanceFeature() {
    apply();
    if (subscribed) return;
    subscribed = true;
    on("settings:appearance", apply);
    on("region:injected", apply);
    watchStoreNavigation(apply);
  }
  function resolveGameAnchor(position) {
    var _a, _b, _c;
    const pick = (selector) => document.querySelector(selector);
    if (position === "sidebar") {
      const target = (_a = pick(".rightcol.game_meta_data")) != null ? _a : pick("#game_area_purchase");
      return { target, mode: (target == null ? void 0 : target.classList.contains("game_meta_data")) ? "prepend" : "before" };
    }
    if (position === "description") {
      return { target: (_b = pick("#game_area_description")) != null ? _b : pick("#game_area_purchase"), mode: "after" };
    }
    return { target: (_c = pick("#game_area_purchase")) != null ? _c : pick("#game_area_description"), mode: "before" };
  }
  function placeGameBlock(root, anchor) {
    if (!(anchor == null ? void 0 : anchor.target)) return false;
    if (anchor.mode === "prepend") {
      anchor.target.insertBefore(root, anchor.target.firstChild);
    } else if (anchor.mode === "before") {
      anchor.target.before(root);
    } else {
      anchor.target.after(root);
    }
    return root.isConnected;
  }
  const memory = /* @__PURE__ */ new Map();
  let persistTimer = null;
  function cacheKey(appid, cc) {
    return `${appid}|${cc != null ? cc : "home"}`;
  }
  function isFresh(entry) {
    return !!entry && Date.now() - entry.ts < PRICE_CACHE_TTL_MS;
  }
  function schedulePersist() {
    clearTimeout(persistTimer);
    persistTimer = setTimeout(() => void persistPriceCacheNow(), 1e3);
  }
  function loadPriceCache() {
    let raw = null;
    try {
      raw = GM_getValue(PRICES_CACHE_KEY, null);
    } catch (error) {
      logWarn(Codes.PRICE_CACHE, "failed to read price cache", { error });
      return;
    }
    if (!raw || typeof raw !== "object") return;
    for (const [key, entry] of Object.entries(raw)) {
      if (isFresh(entry)) memory.set(key, entry);
    }
  }
  function getCachedPrice(appid, cc) {
    const entry = memory.get(cacheKey(appid, cc));
    if (!isFresh(entry)) {
      memory.delete(cacheKey(appid, cc));
      return void 0;
    }
    return entry.overview;
  }
  function setCachedPrice(appid, cc, overview) {
    memory.set(cacheKey(appid, cc), { ts: Date.now(), overview });
    schedulePersist();
  }
  function persistPriceCacheNow() {
    clearTimeout(persistTimer);
    persistTimer = null;
    const snapshot = {};
    for (const [key, entry] of memory) {
      if (isFresh(entry)) snapshot[key] = entry;
    }
    try {
      GM_setValue(PRICES_CACHE_KEY, snapshot);
    } catch (error) {
      logWarn(Codes.PRICE_CACHE, "failed to persist price cache", { error });
    }
  }
  const REQUEST_TIMEOUT_MS$1 = 15e3;
  function appdetailsUrl$1(appid, cc) {
    const params = new URLSearchParams({
      appids: String(appid),
      filters: "price_overview",
      l: "en"
    });
    if (cc) params.set("cc", cc);
    return `https://store.steampowered.com/api/appdetails?${params}`;
  }
  async function fetchPriceOverview(appid, cc, { force } = {}) {
    var _a, _b;
    if (!force) {
      const cached = getCachedPrice(appid, cc);
      if (cached !== void 0) return cached;
    }
    const controller = new AbortController();
    const timer2 = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS$1);
    let response;
    try {
      response = await fetch(appdetailsUrl$1(appid, cc), {
        credentials: "same-origin",
        signal: controller.signal
      });
    } catch (error) {
      throw fail(Codes.PRICE_REQUEST, `price request failed for app ${appid}`, {
        appid,
        cc: cc != null ? cc : "home",
        error: String(error)
      });
    } finally {
      clearTimeout(timer2);
    }
    if (!response.ok) {
      throw fail(Codes.PRICE_REQUEST, `price request failed for app ${appid}`, {
        appid,
        cc: cc != null ? cc : "home",
        status: response.status
      });
    }
    let payload;
    try {
      payload = await response.json();
    } catch (error) {
      throw fail(Codes.PRICE_RESPONSE, `price response was not JSON for app ${appid}`, {
        appid,
        cc: cc != null ? cc : "home",
        error: String(error)
      });
    }
    const node = payload == null ? void 0 : payload[String(appid)];
    if (!node || typeof node !== "object" || !node.success) {
      throw fail(Codes.PRICE_RESPONSE, `price response failed for app ${appid}`, {
        appid,
        cc: cc != null ? cc : "home"
      });
    }
    const overview = (_b = (_a = node.data) == null ? void 0 : _a.price_overview) != null ? _b : null;
    setCachedPrice(appid, cc, overview);
    return overview;
  }
  async function loadAppPrices(appid, ccs, { force } = {}) {
    const queue2 = [...new Set(ccs)];
    const regions = [];
    const workers = Array.from(
      { length: Math.min(MAX_PRICE_REQUESTS, Math.max(queue2.length, 1)) },
      async () => {
        while (queue2.length) {
          const cc = queue2.shift();
          try {
            regions.push({ cc, overview: await fetchPriceOverview(appid, cc, { force }) });
          } catch (e) {
            regions.push({ cc, overview: null, failed: true });
          }
        }
      }
    );
    let home = null;
    let homeFailed = false;
    try {
      home = await fetchPriceOverview(appid, null, { force });
    } catch (e) {
      homeFailed = true;
    }
    await Promise.all(workers);
    return { home, homeFailed, regions };
  }
  const APPID_RE = /\/app\/(\d+)/;
  const ROOT_SELECTOR = ".sp-prices";
  function parseAppId(url) {
    const match = String(url).match(APPID_RE);
    return match ? match[1] : null;
  }
  function resolveTarget(convertTo, home) {
    var _a;
    if (convertTo === "off") return null;
    if (convertTo === "auto") return (_a = home == null ? void 0 : home.currency) != null ? _a : null;
    return convertTo;
  }
  function formatConverted(final, currency, target, rates) {
    if (!target || currency === target || !rates) return null;
    const amount = convertMinor(final, currency, target, rates);
    return amount === null ? null : `≈ ${formatMoney(amount, target)}`;
  }
  function normalizeOverview(cc, overview, rates, target, showConverted) {
    var _a, _b;
    if (!overview) return null;
    const region = getRegion(cc);
    return {
      cc,
      name: (_a = region == null ? void 0 : region.name) != null ? _a : cc,
      currency: overview.currency,
      final: overview.final,
      final_formatted: overview.final_formatted || `${(overview.final / 100).toFixed(2)} ${overview.currency}`,
      initial: overview.initial,
      initial_formatted: overview.initial_formatted || "",
      discount: (_b = overview.discount_percent) != null ? _b : 0,
      usd: rates ? toUsd(overview.final, overview.currency, rates) : null,
      converted: showConverted ? formatConverted(overview.final, overview.currency, target, rates) : null
    };
  }
  function savingsPct(homeUsd, usd) {
    if (homeUsd === null || usd === null || !(homeUsd > 0)) return null;
    return Math.round((homeUsd - usd) / homeUsd * 100);
  }
  function formatFxDate(fx) {
    if (!(fx == null ? void 0 : fx.date)) return "";
    const parsed = new Date(fx.date);
    return Number.isNaN(parsed.getTime()) ? String(fx.date) : parsed.toLocaleDateString();
  }
  let current$2 = null;
  function sortFromSettings(sort) {
    if (sort === "priceAsc") return { key: "price", dir: "asc" };
    if (sort === "discountDesc") return { key: "discount", dir: "desc" };
    return { key: "custom", dir: "asc" };
  }
  function defaultDir(key) {
    return key === "discount" || key === "savings" ? "desc" : "asc";
  }
  function repaint() {
    if (!(current$2 == null ? void 0 : current$2.data) || !current$2.root.isConnected) return;
    paintPrices(
      current$2.root,
      { ...current$2.data, sort: current$2.sort },
      getSettings().prices,
      handlers$1(current$2.appid, current$2.root)
    );
  }
  function teardown$2() {
    var _a;
    (_a = document.querySelector(ROOT_SELECTOR)) == null ? void 0 : _a.remove();
    current$2 = null;
  }
  async function loadInto(appid, root, settings, { force } = {}) {
    var _a, _b, _c;
    const handlersRef = handlers$1(appid, root);
    paintPrices(root, { status: "loading" }, settings, handlersRef);
    const [prices, fx] = await Promise.all([
      loadAppPrices(appid, settings.regions, { force }),
      loadFxRates({ force }, settings.fxTtl).catch(() => null)
    ]);
    if (!root.isConnected || (current$2 == null ? void 0 : current$2.root) !== root) return;
    const { home, homeFailed, regions } = prices;
    const rates = (_a = fx == null ? void 0 : fx.rates) != null ? _a : null;
    const target = resolveTarget(settings.convertTo, home);
    const showConverted = settings.showConverted && target !== null;
    const rows = regions.map(({ cc, overview }) => normalizeOverview(cc, overview, rates, target, showConverted)).filter(Boolean);
    const homeRow = home ? normalizeOverview("home", home, rates, target, showConverted) : null;
    if (!homeRow && !rows.length) {
      if (homeFailed || regions.some((region) => region.failed)) {
        paintPrices(root, { status: "error" }, getSettings().prices, handlers$1(appid, root));
      } else {
        root.remove();
        if ((current$2 == null ? void 0 : current$2.root) === root) current$2 = null;
      }
      return;
    }
    const homeUsd = (_b = homeRow == null ? void 0 : homeRow.usd) != null ? _b : null;
    for (const row of rows) {
      row.save = settings.showSavings ? savingsPct(homeUsd, row.usd) : null;
    }
    const comparable = rows.filter((row) => row.usd !== null);
    const cheapest = comparable.length ? comparable.reduce((best, row) => row.usd < best.usd ? row : best) : null;
    const conversionShown = showConverted && ((homeRow == null ? void 0 : homeRow.converted) || rows.some((row) => row.converted));
    const rankingShown = settings.showSavings || settings.highlightCheapest || settings.sort !== "custom";
    if ((current$2 == null ? void 0 : current$2.root) === root) {
      current$2.data = {
        status: "ready",
        home: homeRow,
        rows,
        cheapestCc: (_c = cheapest == null ? void 0 : cheapest.cc) != null ? _c : null,
        updatedAt: Date.now(),
        fxHint: fx && (conversionShown || rankingShown) ? { provider: fx.provider, date: formatFxDate(fx) } : null,
        rates,
        target
      };
      repaint();
    }
  }
  function handlers$1(appid, root) {
    return {
      onLoad: () => {
        if ((current$2 == null ? void 0 : current$2.root) === root) void loadInto(appid, root, getSettings().prices);
      },
      onRetry: () => {
        if ((current$2 == null ? void 0 : current$2.root) === root) void loadInto(appid, root, getSettings().prices);
      },
      onRefresh: () => {
        if ((current$2 == null ? void 0 : current$2.root) === root) void loadInto(appid, root, getSettings().prices, { force: true });
      },
      onSort: (key) => {
        if ((current$2 == null ? void 0 : current$2.root) !== root) return;
        current$2.sort = current$2.sort.key === key ? { key, dir: current$2.sort.dir === "desc" ? "asc" : "desc" } : { key, dir: defaultDir(key) };
        repaint();
      }
    };
  }
  function mount$1(appid) {
    teardown$2();
    const settings = getSettings().prices;
    const wanted = settings.regions.filter(isKnownRegion);
    const root = createPricesRoot();
    setPricesCollapsed(root, settings.collapsed === true);
    if (!placeGameBlock(root, resolveGameAnchor(settings.position))) {
      logWarn(Codes.NO_ANCHOR, "no anchor for regional prices", { appid, url: location.href });
      return;
    }
    current$2 = { appid, root, sort: sortFromSettings(settings.sort), settingsSort: settings.sort, data: null };
    if (!wanted.length) {
      paintPrices(root, { status: "empty-regions" }, settings, handlers$1(appid, root));
      return;
    }
    if (!settings.autoLoad) {
      paintPrices(root, { status: "manual" }, settings, handlers$1(appid, root));
      return;
    }
    void loadInto(appid, root, settings);
  }
  function applyPricesSettings() {
    const { prices } = getSettings();
    const appid = isGamePageUrl(location.href) ? parseAppId(location.href) : null;
    if (!prices.enabled || !appid) {
      teardown$2();
      return;
    }
    mount$1(appid);
  }
  function applyPricesPreview() {
    var _a;
    if (!(current$2 == null ? void 0 : current$2.root.isConnected)) return;
    const { prices } = getSettings();
    if (!placeGameBlock(current$2.root, resolveGameAnchor(prices.position))) return;
    setPricesCollapsed(current$2.root, prices.collapsed === true);
    if (!current$2.data) return;
    if (current$2.settingsSort !== prices.sort) {
      current$2.settingsSort = prices.sort;
      current$2.sort = sortFromSettings(prices.sort);
    }
    const { rates, target, home } = current$2.data;
    const showConverted = prices.showConverted !== false && target !== null;
    const withConverted = (row) => row ? {
      ...row,
      converted: showConverted ? formatConverted(row.final, row.currency, target, rates) : null
    } : null;
    const homeUsd = (_a = home == null ? void 0 : home.usd) != null ? _a : null;
    const rows = current$2.data.rows.map((row) => ({
      ...withConverted(row),
      save: prices.showSavings !== false ? savingsPct(homeUsd, row.usd) : null
    }));
    paintPrices(
      current$2.root,
      { ...current$2.data, home: withConverted(home), rows, sort: current$2.sort },
      prices,
      handlers$1(current$2.appid, current$2.root)
    );
  }
  let pricesSubscribed = false;
  function initPricesFeature() {
    loadPriceCache();
    applyPricesSettings();
    if (pricesSubscribed) return;
    pricesSubscribed = true;
    on("settings:prices", () => {
      if (isPreviewing()) applyPricesPreview();
      else applyPricesSettings();
    });
    on("region:injected", applyPricesSettings);
    watchStoreNavigation(() => applyPricesSettings());
  }
  function createLinksRoot() {
    const root = el("section", "sp-links");
    root.setAttribute("aria-label", t("links.title"));
    const head = el("div", "sp-links__head");
    head.appendChild(el("span", "sp-links__title", t("links.title")));
    root.appendChild(head);
    root.appendChild(el("div", "sp-links__body"));
    return root;
  }
  function fallbackLetter(name) {
    const letter = name.trim().charAt(0).toUpperCase() || "?";
    return el("span", "sp-links__letter", letter);
  }
  function chipIcon(link) {
    if (!link.icon) return fallbackLetter(link.name);
    const img = el("img", "sp-links__icon");
    img.src = link.icon;
    img.alt = "";
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => {
      img.replaceWith(fallbackLetter(link.name));
    });
    return img;
  }
  function paintLinks(root, { context, items, openInNewTab }) {
    const body = root.querySelector(".sp-links__body");
    body.textContent = "";
    let painted = 0;
    for (const link of items) {
      if ((link == null ? void 0 : link.enabled) === false) continue;
      const href = resolveLinkUrl(link == null ? void 0 : link.url, context);
      if (!href) continue;
      const chip2 = el("a", "sp-links__chip");
      chip2.href = href;
      chip2.title = href;
      if (link.id) chip2.dataset.spLinkId = link.id;
      if (openInNewTab !== false) {
        chip2.target = "_blank";
        chip2.rel = "noopener noreferrer";
      }
      chip2.append(chipIcon(link), el("span", "sp-links__label", link.name));
      body.appendChild(chip2);
      painted += 1;
    }
    root.hidden = painted === 0;
    return painted;
  }
  let current$1 = null;
  function teardown$1() {
    current$1 == null ? void 0 : current$1.remove();
    current$1 = null;
  }
  function applyLinksSettings() {
    const { links } = getSettings();
    const appid = isGamePageUrl(location.href) ? parseAppId$1(location.href) : null;
    if ((links == null ? void 0 : links.enabled) === false || !appid) {
      teardown$1();
      return;
    }
    teardown$1();
    const items = Array.isArray(links == null ? void 0 : links.items) ? links.items.filter((item) => (item == null ? void 0 : item.enabled) !== false && (item == null ? void 0 : item.name) && (item == null ? void 0 : item.url)) : [];
    if (!items.length) return;
    const root = createLinksRoot();
    if (!placeGameBlock(root, resolveGameAnchor(links == null ? void 0 : links.position))) {
      logWarn(Codes.NO_ANCHOR, "no anchor for external links", { appid, url: location.href });
      return;
    }
    const painted = paintLinks(root, {
      context: getGameContext(),
      items,
      openInNewTab: links == null ? void 0 : links.openInNewTab
    });
    if (!painted) {
      root.remove();
      return;
    }
    current$1 = root;
  }
  let linksSubscribed = false;
  function initLinksFeature() {
    applyLinksSettings();
    if (linksSubscribed) return;
    linksSubscribed = true;
    on("settings:links", applyLinksSettings);
    on("region:injected", applyLinksSettings);
    watchStoreNavigation(() => applyLinksSettings());
  }
  const ROOT_ID = "sp-viewer-overlay";
  const ZOOM_STEP = 0.35;
  const DOUBLE_CLICK_ZOOM = 2;
  const SWIPE_DISTANCE = 60;
  const ROTATION_STEP = 90;
  const defaults = {
    images: [],
    index: 0,
    loop: true,
    thumbnails: true,
    minZoom: 1,
    maxZoom: 8,
    labels: null,
    resolveImage: null,
    onClose: null
  };
  let state = null;
  let listenersInstalled = false;
  function buildState(options) {
    const source = Array.isArray(options.images) ? options.images : [];
    const images = [];
    for (let i = 0; i < source.length; i += 1) {
      const image = source[i];
      if (image && typeof image.src === "string" && image.src) images.push(image);
    }
    return {
      images,
      index: Math.min(Math.max(0, Number(options.index) || 0), Math.max(0, images.length - 1)),
      opts: { ...defaults, ...options },
      zoom: 1,
      rotation: 0,
      offset: { x: 0, y: 0 },
      pointers: /* @__PURE__ */ new Map(),
      drag: null,
      pinch: null,
      press: null,
      token: 0,
      focusReturn: document.activeElement instanceof HTMLElement ? document.activeElement : null
    };
  }
  function label(key) {
    var _a;
    return ((_a = state == null ? void 0 : state.opts.labels) == null ? void 0 : _a[key]) || t(`viewer.${key}`);
  }
  function parts() {
    const root = document.getElementById(ROOT_ID);
    return {
      root,
      dialog: root == null ? void 0 : root.querySelector(".sp-viewer"),
      title: root == null ? void 0 : root.querySelector('[data-sp-viewer="title"]'),
      counter: root == null ? void 0 : root.querySelector('[data-sp-viewer="counter"]'),
      stage: root == null ? void 0 : root.querySelector('[data-sp-viewer="stage"]'),
      image: root == null ? void 0 : root.querySelector('[data-sp-viewer="image"]'),
      spinner: root == null ? void 0 : root.querySelector('[data-sp-viewer="spinner"]'),
      status: root == null ? void 0 : root.querySelector('[data-sp-viewer="status"]'),
      hint: root == null ? void 0 : root.querySelector('[data-sp-viewer="hint"]'),
      thumbs: root == null ? void 0 : root.querySelector('[data-sp-viewer="thumbs"]'),
      prev: root == null ? void 0 : root.querySelector('[data-sp-viewer="prev"]'),
      next: root == null ? void 0 : root.querySelector('[data-sp-viewer="next"]')
    };
  }
  function toolButton(action, glyph, labelKey, extraClass = "") {
    const button = el("button", `sp-viewer__tool ${extraClass}`.trim(), glyph);
    button.type = "button";
    button.dataset.spViewer = action;
    button.title = label(labelKey);
    button.setAttribute("aria-label", label(labelKey));
    return button;
  }
  function ensureOverlay() {
    const existing = document.getElementById(ROOT_ID);
    if (existing) return existing;
    const root = el("div", "sp-viewer-overlay");
    root.id = ROOT_ID;
    root.hidden = true;
    const dialog = el("div", "sp-viewer");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-label", t("viewer.title"));
    const bar = el("div", "sp-viewer__bar");
    const meta = el("div", "sp-viewer__meta");
    const title = el("span", "sp-viewer__title", "");
    title.dataset.spViewer = "title";
    const counter = el("span", "sp-viewer__counter", "");
    counter.dataset.spViewer = "counter";
    meta.append(title, counter);
    const tools = el("div", "sp-viewer__tools");
    tools.append(
      toolButton("zoom-out", "−", "zoomOut"),
      toolButton("zoom-in", "+", "zoomIn"),
      el("span", "sp-viewer__sep"),
      toolButton("rotate", "⟳", "rotate"),
      toolButton("reset", "⤢", "reset"),
      el("span", "sp-viewer__sep"),
      toolButton("close", "×", "close", "sp-viewer__tool--close")
    );
    bar.append(meta, tools);
    const stage = el("div", "sp-viewer__stage");
    stage.dataset.spViewer = "stage";
    const prev = el("button", "sp-viewer__nav sp-viewer__nav--prev", "‹");
    prev.type = "button";
    prev.dataset.spViewer = "prev";
    prev.title = label("prev");
    prev.setAttribute("aria-label", label("prev"));
    const next = el("button", "sp-viewer__nav sp-viewer__nav--next", "›");
    next.type = "button";
    next.dataset.spViewer = "next";
    next.title = label("next");
    next.setAttribute("aria-label", label("next"));
    const image = el("img", "sp-viewer__image");
    image.dataset.spViewer = "image";
    image.alt = "";
    image.draggable = false;
    const spinner = el("span", "sp-viewer__spinner");
    spinner.dataset.spViewer = "spinner";
    const status = el("p", "sp-viewer__status", "");
    status.dataset.spViewer = "status";
    status.hidden = true;
    status.setAttribute("role", "alert");
    stage.append(prev, image, spinner, status, next);
    const hint = el("p", "sp-viewer__hint", t("viewer.hint"));
    hint.dataset.spViewer = "hint";
    const thumbs = el("div", "sp-viewer__thumbs");
    thumbs.dataset.spViewer = "thumbs";
    thumbs.setAttribute("aria-label", t("viewer.thumbs"));
    dialog.append(bar, stage, thumbs, hint);
    root.appendChild(dialog);
    document.body.appendChild(root);
    return root;
  }
  function paint() {
    var _a;
    const { dialog, image, counter, thumbs, prev, next } = parts();
    if (!state || !dialog || !image) return;
    const { zoom, rotation, offset, images, index } = state;
    if (zoom > 1 || rotation % 360 !== 0) {
      const stage = image.parentElement;
      const swapped = rotation % 180 !== 0;
      const width = (swapped ? image.clientHeight : image.clientWidth) * zoom;
      const height = (swapped ? image.clientWidth : image.clientHeight) * zoom;
      const maxX = Math.max(0, (width - stage.clientWidth) / 2);
      const maxY = Math.max(0, (height - stage.clientHeight) / 2);
      offset.x = Math.min(maxX, Math.max(-maxX, offset.x));
      offset.y = Math.min(maxY, Math.max(-maxY, offset.y));
    } else {
      offset.x = 0;
      offset.y = 0;
    }
    image.style.transform = zoom === 1 && rotation % 360 === 0 ? "" : `translate(${offset.x}px, ${offset.y}px) scale(${zoom}) rotate(${rotation}deg)`;
    dialog.classList.toggle("is-zoomed", zoom > 1);
    dialog.classList.toggle("is-rotated", rotation % 360 !== 0);
    if (counter) counter.textContent = images.length > 1 ? t("viewer.counter", { current: index + 1, total: images.length }) : "";
    const multiple = images.length > 1;
    if (prev) prev.hidden = !multiple;
    if (next) next.hidden = !multiple;
    if (prev) prev.disabled = !multiple || !state.opts.loop && index === 0;
    if (next) next.disabled = !multiple || !state.opts.loop && index === images.length - 1;
    if (thumbs) {
      thumbs.hidden = state.opts.thumbnails === false || !multiple;
      const buttons = thumbs.querySelectorAll("[data-sp-viewer-thumb]");
      for (let i = 0; i < buttons.length; i += 1) {
        buttons[i].classList.toggle("is-active", Number(buttons[i].dataset.spViewerThumb) === index);
      }
      (_a = thumbs.querySelector(".is-active")) == null ? void 0 : _a.scrollIntoView({ block: "nearest", inline: "center" });
    }
  }
  function preload() {
    if (!state || state.images.length < 2) return;
    const next = state.images[wrap(state.index + 1)];
    if (next) new Image().src = next.src;
    const previous = state.images[wrap(state.index - 1)];
    if (previous) new Image().src = previous.src;
  }
  const LABEL_KEYS = {
    "zoom-out": "zoomOut",
    "zoom-in": "zoomIn",
    rotate: "rotate",
    reset: "reset",
    close: "close",
    prev: "prev",
    next: "next"
  };
  function refreshLabels() {
    const { root, dialog } = parts();
    if (!root) return;
    const nodes = root.querySelectorAll("[data-sp-viewer]");
    for (let i = 0; i < nodes.length; i += 1) {
      const key = LABEL_KEYS[nodes[i].dataset.spViewer];
      if (!key) continue;
      nodes[i].title = label(key);
      nodes[i].setAttribute("aria-label", label(key));
    }
    if (dialog) dialog.setAttribute("aria-label", label("title"));
    const thumbs = root.querySelector('[data-sp-viewer="thumbs"]');
    if (thumbs) thumbs.setAttribute("aria-label", label("thumbs"));
  }
  function buildThumbs() {
    const { thumbs } = parts();
    if (!thumbs) return;
    thumbs.textContent = "";
    for (let index = 0; index < state.images.length; index += 1) {
      const item = state.images[index];
      const button = el("button", "sp-viewer__thumb");
      button.type = "button";
      button.dataset.spViewerThumb = String(index);
      button.title = item.title || "";
      const image = el("img", "sp-viewer__thumb-img");
      image.src = item.src;
      image.alt = "";
      image.loading = "lazy";
      button.appendChild(image);
      thumbs.appendChild(button);
    }
  }
  function resetView() {
    state.zoom = 1;
    state.rotation = 0;
    state.offset = { x: 0, y: 0 };
    paint();
  }
  function show(index) {
    if (!state || !state.images.length) return;
    state.index = wrap(index);
    state.token += 1;
    const item = state.images[state.index];
    const { image, spinner, status, title } = parts();
    resetView();
    if (title) title.textContent = item.title || "";
    if (status) {
      status.hidden = true;
      status.textContent = "";
    }
    if (spinner) spinner.hidden = false;
    image.classList.add("is-loading");
    image.src = item.src;
    image.alt = item.alt || item.title || "";
    preload();
    void upgrade(state.token, state.index, item);
    paint();
  }
  async function upgrade(token, index, item) {
    const resolve = state == null ? void 0 : state.opts.resolveImage;
    if (!resolve || !item) return;
    let better = null;
    try {
      better = await resolve(item, index);
    } catch (e) {
      return;
    }
    const { image, spinner, thumbs } = parts();
    if (!better || better === item.src || !state || state.token !== token || state.index !== index) return;
    state.images[index] = { ...item, src: better };
    if (spinner) spinner.hidden = false;
    image == null ? void 0 : image.classList.add("is-loading");
    if (image) image.src = better;
    const thumb = thumbs == null ? void 0 : thumbs.querySelector(`[data-sp-viewer-thumb="${index}"] img`);
    if (thumb) thumb.src = better;
  }
  function wrap(index) {
    const total = state.images.length;
    if (!total) return 0;
    if (state.opts.loop) return (index % total + total) % total;
    return Math.min(total - 1, Math.max(0, index));
  }
  function step(delta) {
    if (!state) return;
    const next = state.index + delta;
    if (!state.opts.loop && (next < 0 || next >= state.images.length)) return;
    show(next);
  }
  function setZoom(zoom) {
    if (!state) return;
    state.zoom = Math.min(state.opts.maxZoom, Math.max(state.opts.minZoom, Number(zoom.toFixed(3))));
    paint();
  }
  function close() {
    var _a, _b;
    if (!state) return;
    const { root } = parts();
    const { focusReturn, opts } = state;
    state = null;
    if (root) root.hidden = true;
    document.removeEventListener("keydown", onKeyDown$1);
    unlockPageScroll();
    (_a = focusReturn == null ? void 0 : focusReturn.focus) == null ? void 0 : _a.call(focusReturn);
    (_b = opts.onClose) == null ? void 0 : _b.call(opts);
  }
  function onKeyDown$1(event) {
    if (!state) return;
    const tag = event.target instanceof Element ? event.target.tagName : "";
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
    const keys = {
      Escape: close,
      ArrowLeft: () => step(-1),
      ArrowRight: () => step(1),
      Home: () => show(0),
      End: () => show(state.images.length - 1),
      "+": () => setZoom(state.zoom + ZOOM_STEP),
      "=": () => setZoom(state.zoom + ZOOM_STEP),
      "-": () => setZoom(state.zoom - ZOOM_STEP),
      "0": resetView,
      r: () => {
        state.rotation = (state.rotation + ROTATION_STEP) % 360;
        paint();
      }
    };
    const action = keys[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  }
  function onWheel(event) {
    if (!state) return;
    event.preventDefault();
    setZoom(state.zoom + (event.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP));
  }
  function onDoubleClick() {
    if (!state) return;
    if (state.zoom > 1) resetView();
    else setZoom(DOUBLE_CLICK_ZOOM);
  }
  function activePair() {
    const points = [];
    state.pointers.forEach((point) => points.push(point));
    return points.length === 2 ? points : null;
  }
  function onPointerDown(event) {
    var _a;
    if (!state) return;
    const pressed = event.target instanceof Element ? event.target : null;
    const onControl = !!(pressed && pressed.closest("button"));
    state.press = {
      control: onControl,
      image: !!(pressed && pressed.closest('[data-sp-viewer="image"]')),
      moved: false
    };
    if (onControl) return;
    const stage = parts().stage;
    (_a = stage == null ? void 0 : stage.setPointerCapture) == null ? void 0 : _a.call(stage, event.pointerId);
    state.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const pair = activePair();
    if (pair) {
      state.pinch = {
        distance: Math.hypot(pair[0].x - pair[1].x, pair[0].y - pair[1].y) || 1,
        zoom: state.zoom
      };
      state.drag = null;
      return;
    }
    state.drag = { id: event.pointerId, x: event.clientX, y: event.clientY, ox: state.offset.x, oy: state.offset.y };
  }
  function onPointerMove(event) {
    if (!(state == null ? void 0 : state.pointers.has(event.pointerId))) return;
    state.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const pair = state.pinch ? activePair() : null;
    if (state.pinch && pair) {
      const distance = Math.hypot(pair[0].x - pair[1].x, pair[0].y - pair[1].y) || 1;
      setZoom(state.pinch.zoom * (distance / state.pinch.distance));
      return;
    }
    if (!state.drag || state.drag.id !== event.pointerId || state.zoom <= 1) return;
    const dx = event.clientX - state.drag.x;
    const dy = event.clientY - state.drag.y;
    if (Math.abs(dx) > SWIPE_DISTANCE / 4 || Math.abs(dy) > SWIPE_DISTANCE / 4) state.press.moved = true;
    state.offset = { x: state.drag.ox + dx, y: state.drag.oy + dy };
    const { dialog } = parts();
    dialog == null ? void 0 : dialog.classList.add("is-dragging");
    paint();
  }
  function onPointerUp(event) {
    var _a, _b, _c;
    if (!state) return;
    const drag = state.drag;
    state.pointers.delete(event.pointerId);
    if (state.pointers.size < 2) state.pinch = null;
    if (!drag || drag.id !== event.pointerId) return;
    state.drag = null;
    (_b = (_a = parts().stage) == null ? void 0 : _a.releasePointerCapture) == null ? void 0 : _b.call(_a, event.pointerId);
    (_c = parts().dialog) == null ? void 0 : _c.classList.remove("is-dragging");
    const dx = event.clientX - drag.x;
    if (state.zoom <= 1 && Math.abs(dx) >= SWIPE_DISTANCE) {
      state.press.moved = true;
      step(dx < 0 ? 1 : -1);
    }
  }
  function onOverlayClick(event) {
    var _a, _b;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const pressed = (_a = state == null ? void 0 : state.press) != null ? _a : null;
    if (state) state.press = null;
    if (pressed == null ? void 0 : pressed.moved) return;
    const action = (_b = target.closest("[data-sp-viewer]")) == null ? void 0 : _b.dataset.spViewer;
    if (action === "close") return close();
    if (action === "prev") return step(-1);
    if (action === "next") return step(1);
    if (action === "zoom-in") return setZoom(state.zoom + ZOOM_STEP);
    if (action === "zoom-out") return setZoom(state.zoom - ZOOM_STEP);
    if (action === "reset") return resetView();
    if (action === "rotate") {
      state.rotation = (state.rotation + ROTATION_STEP) % 360;
      return paint();
    }
    const thumb = target.closest("[data-sp-viewer-thumb]");
    if (thumb) return show(Number(thumb.dataset.spViewerThumb));
    if ((pressed == null ? void 0 : pressed.image) || action === "image") return;
    if (action === "stage" || target === parts().root) close();
  }
  function onImageLoad() {
    var _a;
    const { spinner, status } = parts();
    if (spinner) spinner.hidden = true;
    if (status) status.hidden = true;
    (_a = parts().image) == null ? void 0 : _a.classList.remove("is-loading");
    paint();
  }
  function onImageError() {
    const { spinner, status, image } = parts();
    if (spinner) spinner.hidden = true;
    image == null ? void 0 : image.classList.remove("is-loading");
    if (status) {
      status.textContent = label("failed");
      status.hidden = false;
    }
  }
  function installListeners() {
    if (listenersInstalled) return;
    listenersInstalled = true;
    const { root, stage, image, thumbs } = parts();
    root == null ? void 0 : root.addEventListener("click", onOverlayClick);
    stage == null ? void 0 : stage.addEventListener("wheel", onWheel, { passive: false });
    stage == null ? void 0 : stage.addEventListener("pointerdown", onPointerDown);
    stage == null ? void 0 : stage.addEventListener("pointermove", onPointerMove);
    stage == null ? void 0 : stage.addEventListener("pointerup", onPointerUp);
    stage == null ? void 0 : stage.addEventListener("pointercancel", onPointerUp);
    stage == null ? void 0 : stage.addEventListener("dblclick", onDoubleClick);
    image == null ? void 0 : image.addEventListener("load", onImageLoad);
    image == null ? void 0 : image.addEventListener("error", onImageError);
    thumbs == null ? void 0 : thumbs.addEventListener("wheel", (event) => event.stopPropagation());
  }
  function openViewer(options = {}) {
    var _a;
    const next = buildState({ ...defaults, ...options });
    if (!next.images.length) return false;
    ensureOverlay();
    installListeners();
    if (!state) {
      document.addEventListener("keydown", onKeyDown$1);
      lockPageScroll();
    }
    state = next;
    const { root, dialog, hint } = parts();
    root.hidden = false;
    refreshLabels();
    if (hint) hint.textContent = label("hint");
    buildThumbs();
    show(next.index);
    (_a = dialog == null ? void 0 : dialog.focus) == null ? void 0 : _a.call(dialog);
    return true;
  }
  const REQUEST_TIMEOUT_MS = 15e3;
  const APP_HREF_RE = /\/app\/(\d+)/;
  const STORE_ROOT = "https://store.steampowered.com";
  function pageLanguage() {
    const lang = document.documentElement.lang || "";
    return /^[a-z]{2}/i.test(lang) ? lang.slice(0, 2).toLowerCase() : "en";
  }
  function pageCountry() {
    const cc = (getCookie("steamCountry").split("|")[0] || "").trim();
    return /^[A-Za-z]{2}$/.test(cc) ? cc.toUpperCase() : "";
  }
  function appdetailsUrl(appids, filters) {
    const params = new URLSearchParams({
      appids: String(appids),
      filters,
      l: pageLanguage()
    });
    const cc = pageCountry();
    if (cc) params.set("cc", cc);
    return `${STORE_ROOT}/api/appdetails?${params}`;
  }
  async function fetchJson(url, { signal, code, what }) {
    const controller = new AbortController();
    const timer2 = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    const onAbort = () => controller.abort();
    signal == null ? void 0 : signal.addEventListener("abort", onAbort);
    try {
      const response = await fetch(url, { credentials: "same-origin", signal: controller.signal });
      if (!response.ok) throw fail(code, `${what} request failed`, { url, status: response.status });
      return await response.json();
    } catch (error) {
      if (error == null ? void 0 : error.code) throw error;
      throw fail(code, `${what} request failed`, { url, error: String(error) }, error);
    } finally {
      clearTimeout(timer2);
      signal == null ? void 0 : signal.removeEventListener("abort", onAbort);
    }
  }
  function dataNode(payload, appid, code, what) {
    const node = payload == null ? void 0 : payload[String(appid)];
    if (!node || typeof node !== "object" || !node.success || !node.data) {
      throw fail(code, `${what} response failed for app ${appid}`, { appid });
    }
    return node.data;
  }
  function priceFrom(overview) {
    var _a;
    if (!overview) return null;
    return {
      final: overview.final_formatted || "",
      initial: overview.initial > overview.final ? overview.initial_formatted || null : null,
      discount: (_a = overview.discount_percent) != null ? _a : 0
    };
  }
  async function fetchGameAddons(appid, { signal } = {}) {
    const payload = await fetchJson(appdetailsUrl(appid, "basic,dlc"), {
      signal,
      code: Codes.DLC_REQUEST,
      what: "add-on list"
    });
    const data = dataNode(payload, appid, Codes.DLC_RESPONSE, "add-on list");
    const dlcIds = Array.isArray(data.dlc) ? data.dlc.map(Number).filter((id) => Number.isFinite(id) && id > 0) : [];
    return { name: String(data.name || ""), dlcIds };
  }
  async function fetchAddonDetail(appid, { signal } = {}) {
    const payload = await fetchJson(appdetailsUrl(appid, "basic,release_date,price_overview"), {
      signal,
      code: Codes.DLC_REQUEST,
      what: "add-on detail"
    });
    const data = dataNode(payload, appid, Codes.DLC_RESPONSE, "add-on detail");
    const rawDate = data.release_date;
    const release = rawDate && typeof rawDate === "object" ? { date: String(rawDate.date || "").trim(), comingSoon: rawDate.coming_soon === true } : null;
    return {
      name: String(data.name || ""),
      free: data.is_free === true,
      comingSoon: (release == null ? void 0 : release.comingSoon) === true,
      release: (release == null ? void 0 : release.date) ? release : null,
      image: data.capsule_image || data.capsule_imagev5 || data.header_image || "",
      imageLarge: data.header_image || "",
      price: priceFrom(data.price_overview)
    };
  }
  async function loadAddonDetails(appids, { onEach, signal } = {}) {
    const queue2 = appids.slice();
    const workers = Array.from(
      { length: Math.min(MAX_DLC_REQUESTS, Math.max(queue2.length, 1)) },
      async () => {
        while (queue2.length && !(signal == null ? void 0 : signal.aborted)) {
          const appid = queue2.shift();
          let detail = null;
          try {
            detail = await fetchAddonDetail(appid, { signal });
          } catch (error) {
            if (signal == null ? void 0 : signal.aborted) return;
            logInfo$1("dlc", "add-on detail failed", { appid, error: String((error == null ? void 0 : error.message) || error) });
          }
          onEach == null ? void 0 : onEach(appid, detail);
        }
      }
    );
    await Promise.all(workers);
  }
  function readRowPrice(row) {
    var _a, _b, _c, _d, _e, _f, _g;
    const block = row.querySelector(".discount_block");
    const discount = Number((_b = (_a = block == null ? void 0 : block.dataset) == null ? void 0 : _a.discount) != null ? _b : 0);
    const final = ((_d = (_c = row.querySelector(".discount_final_price")) == null ? void 0 : _c.textContent) == null ? void 0 : _d.trim()) || "";
    const initial = ((_f = (_e = row.querySelector(".discount_original_price")) == null ? void 0 : _e.textContent) == null ? void 0 : _f.trim()) || "";
    if (final) {
      return {
        price: { final, initial: discount > 0 && initial ? initial : null, discount: discount > 0 ? discount : 0 },
        known: true
      };
    }
    const text = (((_g = row.querySelector(".game_area_dlc_price")) == null ? void 0 : _g.textContent) || "").replace(/\s+/g, " ").trim();
    if (!text) return { price: null, known: false };
    if (/^(n\/a|—|-)$/i.test(text)) return { price: null, known: true };
    return { price: { final: text, initial: null, discount: 0 }, known: true };
  }
  function readRowName(row) {
    var _a;
    const node = row.querySelector(".game_area_dlc_name");
    if (!node) return "";
    const clone2 = node.cloneNode(true);
    (_a = clone2.querySelector('.dlc_highlight_reason_container, [class*="dlc_highlight"]')) == null ? void 0 : _a.remove();
    return (clone2.textContent || "").replace(/\s+/g, " ").trim();
  }
  function readRowImage(row) {
    const image = row.querySelector("img");
    return (image == null ? void 0 : image.getAttribute("src")) || (image == null ? void 0 : image.getAttribute("data-src")) || "";
  }
  function readRowAppId(row) {
    var _a, _b, _c, _d, _e, _f, _g;
    const candidates = [
      (_a = row.dataset) == null ? void 0 : _a.dsAppid,
      (_b = row.getAttribute) == null ? void 0 : _b.call(row, "data-ds-appid"),
      (_c = row.getAttribute) == null ? void 0 : _c.call(row, "id"),
      (_d = row.getAttribute) == null ? void 0 : _d.call(row, "href"),
      (_e = row.querySelector("[data-ds-appid]")) == null ? void 0 : _e.getAttribute("data-ds-appid"),
      (_f = row.querySelector('a[href*="/app/"]')) == null ? void 0 : _f.getAttribute("href")
    ];
    for (let i = 0; i < candidates.length; i += 1) {
      const value = String((_g = candidates[i]) != null ? _g : "").trim();
      if (!value) continue;
      const bare = value.match(/^(?:dlc_row_)?(\d+)$/);
      if (bare) return Number(bare[1]);
      const match = value.match(APP_HREF_RE);
      if (match) return Number(match[1]);
    }
    return 0;
  }
  function readAddonSection(root = document) {
    const map = /* @__PURE__ */ new Map();
    const rows = root.querySelectorAll(
      "#gameAreaDLCSection .game_area_dlc_row, .game_area_dlc_section .game_area_dlc_row"
    );
    for (let i = 0; i < rows.length; i += 1) {
      const row = rows[i];
      const appid = readRowAppId(row);
      if (!appid || map.has(appid)) continue;
      const { price, known } = readRowPrice(row);
      map.set(appid, { name: readRowName(row), image: readRowImage(row), price, priceKnown: known });
    }
    return map;
  }
  async function fetchOwnedApps({ signal } = {}) {
    if (!isHostLoggedIn()) return { loggedIn: false, ids: [] };
    const { accountId } = parseLiveSession();
    const url = new URL(`${STORE_ROOT}/dynamicstore/userdata/`);
    if (accountId > 0) url.searchParams.set("id", String(accountId));
    const data = await fetchJson(url.toString(), {
      signal,
      code: Codes.DLC_OWNED,
      what: "owned apps"
    });
    const ids = Array.isArray(data == null ? void 0 : data.rgOwnedApps) ? data.rgOwnedApps.map(Number).filter((id) => Number.isFinite(id)) : [];
    return { loggedIn: true, ids };
  }
  let current = null;
  function teardown() {
    var _a;
    current == null ? void 0 : current.controller.abort();
    (_a = document.querySelector(".sp-dlc")) == null ? void 0 : _a.remove();
    current = null;
  }
  function buildRow(appid, { detail, prefill, owned }) {
    var _a, _b, _c;
    return {
      appid,
      name: (detail == null ? void 0 : detail.name) || (prefill == null ? void 0 : prefill.name) || "",
      image: (prefill == null ? void 0 : prefill.image) || (detail == null ? void 0 : detail.image) || "",
      imageLarge: (detail == null ? void 0 : detail.imageLarge) || "",
      price: (_b = (_a = prefill == null ? void 0 : prefill.price) != null ? _a : detail == null ? void 0 : detail.price) != null ? _b : null,
      release: (_c = detail == null ? void 0 : detail.release) != null ? _c : null,
      free: (detail == null ? void 0 : detail.free) === true,
      comingSoon: (detail == null ? void 0 : detail.comingSoon) === true,
      priceKnown: (prefill == null ? void 0 : prefill.priceKnown) === true,
      owned
    };
  }
  function needsDetail(row, settings) {
    if (!row.name) return true;
    if (settings.showThumbnails !== false && !row.image) return true;
    if (settings.showReleaseDate !== false && !row.release) return true;
    if (row.price || row.free || row.comingSoon || row.priceKnown) return false;
    return settings.showPrices !== false;
  }
  function applyDetail(row, detail) {
    var _a, _b;
    if (!row || !detail) return;
    if (!row.name) row.name = detail.name || "";
    if (!row.image) row.image = detail.image || "";
    if (!row.imageLarge) row.imageLarge = detail.imageLarge || "";
    if (!row.price && !row.priceKnown && !row.free && !row.comingSoon) row.price = (_a = detail.price) != null ? _a : null;
    row.free = detail.free === true;
    row.comingSoon = detail.comingSoon === true;
    if (!row.release) row.release = (_b = detail.release) != null ? _b : null;
  }
  function viewOf(state2) {
    return {
      status: "ready",
      rows: state2.rows,
      total: state2.rows.length,
      ownedCount: state2.rows.filter((row) => row.owned).length,
      loggedIn: state2.loggedIn,
      sort: state2.sort,
      truncated: state2.truncated,
      pending: state2.detailsStarted && state2.pendingIds.length > 0,
      loaded: state2.loaded,
      pendingTotal: state2.loaded + state2.pendingIds.length,
      updatedAt: state2.updatedAt
    };
  }
  function startDetails(state2) {
    if (!state2 || state2.detailsStarted || !state2.pendingIds.length) return;
    state2.detailsStarted = true;
    const { root, controller } = state2;
    const settings = getSettings().dlc;
    setDlcProgress(root, state2.loaded, state2.loaded + state2.pendingIds.length);
    void loadAddonDetails(state2.pendingIds, {
      signal: controller.signal,
      onEach: (appid, detail) => {
        if (current !== state2 || !root.isConnected) return;
        const row = state2.rows.find((entry) => entry.appid === appid);
        if (detail) {
          setCachedDlcDetail(appid, detail);
          applyDetail(row, detail);
        }
        state2.loaded += 1;
        const index = state2.pendingIds.indexOf(appid);
        if (index >= 0) state2.pendingIds.splice(index, 1);
        if (row) updateDlcRow(root, row, settings);
        setDlcProgress(root, state2.loaded, state2.loaded + state2.pendingIds.length);
      }
    }).then(() => {
      if (current !== state2 || !root.isConnected) return;
      state2.updatedAt = Date.now();
      paintDlc(root, viewOf(state2), settings, handlers(state2.appid, root));
      setDlcUpdated(root, state2.updatedAt);
    });
  }
  function handlers(appid, root) {
    return {
      onRefresh: () => void load(appid, root, { force: true }),
      onExpand: () => startDetails(current),
      onOpenImage: (rowAppid) => openAddonViewer(root, rowAppid)
    };
  }
  const detailRequests = /* @__PURE__ */ new Map();
  async function ensureAddonDetail(appid) {
    const cached = getCachedDlcDetail(appid);
    if (cached) return cached;
    const pending = detailRequests.get(appid);
    if (pending) return pending;
    const request2 = (async () => {
      try {
        const detail = await fetchAddonDetail(appid);
        setCachedDlcDetail(appid, detail);
        return detail;
      } catch (error) {
        logInfo("dlc", "add-on detail failed", { appid, error: String((error == null ? void 0 : error.message) || error) });
        return null;
      } finally {
        detailRequests.delete(appid);
      }
    })();
    detailRequests.set(appid, request2);
    return request2;
  }
  function openAddonViewer(root, rowAppid) {
    var _a;
    const images = [];
    let index = 0;
    const rows = root.querySelectorAll(".sp-dlc__row");
    for (let i = 0; i < rows.length; i += 1) {
      const image = rows[i].querySelector(".sp-dlc__thumb");
      if (!image) continue;
      if (Number(rows[i].dataset.spDlcAppid) === rowAppid) index = images.length;
      images.push({
        appid: Number(rows[i].dataset.spDlcAppid),
        src: image.dataset.spViewerSrc || image.src,
        title: ((_a = rows[i].querySelector(".sp-dlc__name")) == null ? void 0 : _a.textContent) || "",
        large: image.dataset.spViewerLarge === "1"
      });
    }
    if (!images.length) return;
    const settings = getSettings().dlc;
    openViewer({
      images,
      index,
      loop: settings.viewerLoop !== false,
      thumbnails: settings.viewerThumbnails !== false,
      resolveImage: async (image) => {
        if (image.large) return null;
        const detail = await ensureAddonDetail(image.appid);
        if (!(detail == null ? void 0 : detail.imageLarge)) return null;
        image.large = true;
        return detail.imageLarge;
      }
    });
  }
  async function load(appid, root, { force } = {}) {
    const state2 = current;
    if (!state2 || state2.root !== root) return;
    const settings = getSettings().dlc;
    const signal = state2.controller.signal;
    paintDlc(root, { ...viewOf(state2), status: "loading" }, settings, handlers(appid, root));
    let base = force ? null : getCachedDlcBase(appid);
    if (!base) {
      try {
        base = await fetchGameAddons(appid, { signal });
        setCachedDlcBase(appid, base);
      } catch (error) {
        if (signal.aborted || current !== state2) return;
        logError(Codes.DLC_REQUEST, "failed to load add-on list", {
          appid,
          error: String((error == null ? void 0 : error.message) || error)
        });
        paintDlc(root, { ...viewOf(state2), status: "error" }, settings, handlers(appid, root));
        return;
      }
    }
    if (current !== state2 || !root.isConnected) return;
    const prefill = readAddonSection();
    let owned = force ? null : getCachedOwnedApps();
    if (!owned) {
      try {
        owned = await fetchOwnedApps({ signal });
        setCachedOwnedApps(owned);
      } catch (error) {
        if (signal.aborted || current !== state2) return;
        logError(Codes.DLC_OWNED, "failed to read owned apps", {
          error: String((error == null ? void 0 : error.message) || error)
        });
        owned = { loggedIn: false, ids: [] };
      }
    }
    if (current !== state2 || !root.isConnected) return;
    const ids = base.dlcIds.slice(0, MAX_DLC_ITEMS);
    const ownedSet = new Set(owned.ids);
    state2.loggedIn = owned.loggedIn;
    state2.truncated = base.dlcIds.length > ids.length;
    state2.rows = ids.map((id) => buildRow(id, {
      detail: getCachedDlcDetail(id),
      prefill: prefill.get(id),
      owned: ownedSet.has(id)
    }));
    state2.pendingIds = state2.rows.filter((row) => needsDetail(row, settings)).map((row) => row.appid);
    state2.loaded = 0;
    state2.detailsStarted = false;
    state2.updatedAt = Date.now();
    paintDlc(root, viewOf(state2), settings, handlers(appid, root));
    if (!state2.pendingIds.length) {
      setDlcUpdated(root, state2.updatedAt);
      return;
    }
    if (!root.classList.contains("is-collapsed")) startDetails(state2);
  }
  function mount(appid) {
    teardown();
    const settings = getSettings().dlc;
    const root = createDlcRoot();
    setDlcCollapsed(root, settings.collapsed === true);
    if (!placeGameBlock(root, resolveGameAnchor(settings.position))) {
      logWarn(Codes.NO_ANCHOR, "no anchor for add-on content", { appid, url: location.href });
      return;
    }
    current = {
      appid,
      root,
      controller: new AbortController(),
      rows: [],
      pendingIds: [],
      loaded: 0,
      detailsStarted: false,
      loggedIn: false,
      truncated: false,
      sort: settings.sort,
      updatedAt: 0
    };
    void load(appid, root);
  }
  function applyDlcSettings() {
    const { dlc } = getSettings();
    const appid = isGamePageUrl(location.href) ? parseAppId$1(location.href) : null;
    if (!dlc.enabled || !appid) {
      teardown();
      return;
    }
    mount(appid);
  }
  function applyDlcPreview() {
    if (!(current == null ? void 0 : current.root.isConnected)) return;
    const { dlc } = getSettings();
    if (!placeGameBlock(current.root, resolveGameAnchor(dlc.position))) return;
    setDlcCollapsed(current.root, dlc.collapsed === true);
    current.sort = dlc.sort;
    if (!current.rows.length) return;
    paintDlc(current.root, viewOf(current), dlc, handlers(current.appid, current.root));
  }
  let dlcSubscribed = false;
  function initDlcFeature() {
    loadDlcCache();
    applyDlcSettings();
    if (dlcSubscribed) return;
    dlcSubscribed = true;
    on("settings:dlc", () => {
      if (isPreviewing()) applyDlcPreview();
      else applyDlcSettings();
    });
    on("region:injected", applyDlcSettings);
    watchStoreNavigation(() => applyDlcSettings());
  }
  const LEGACY_GUEST_CACHE_KEY = "sp_region_cache_v1";
  let bypassedUrl = null;
  function buttonState(url) {
    const settings = getSettings().region;
    if (!settings || settings.enabled === false) return { show: false, reloaded: false };
    if (!isSupportedStoreUrl(url)) return { show: false, reloaded: false };
    if (bypassedUrl !== null && url === bypassedUrl) return { show: true, reloaded: !isRegionBlockedPage() };
    if (!isRegionInjected() && isRegionBlockedPage()) return { show: true, reloaded: false };
    return { show: false, reloaded: false };
  }
  function evaluate(url) {
    if (bypassedUrl !== null && url !== bypassedUrl) bypassedUrl = null;
    const { show: show2, reloaded } = buttonState(url);
    syncOtherSiteReloadButton(show2, { reloaded });
    if (!show2 || !isRegionBlockedPage() || isRegionInjected()) return;
    if (getSettings().region.mode === "manual") {
      showRegionOffer();
      return;
    }
    void bypassRegionBlock();
  }
  function refreshOtherSiteButton() {
    if (!document.querySelector(OTHER_SITE_SELECTOR)) return;
    const { show: show2, reloaded } = buttonState(location.href);
    syncOtherSiteReloadButton(show2, { reloaded });
  }
  let regionSubscribed = false;
  let guestCacheWiped = false;
  function wipeGuestCacheOnce() {
    if (guestCacheWiped) return;
    guestCacheWiped = true;
    try {
      if (typeof GM_deleteValue === "function") GM_deleteValue(LEGACY_GUEST_CACHE_KEY);
      else GM_setValue(LEGACY_GUEST_CACHE_KEY, null);
    } catch (error) {
      logInfo$1("region", "failed to drop legacy guest cache", { error: String(error) });
    }
  }
  function initRegionFeature() {
    wipeGuestCacheOnce();
    evaluate(location.href);
    if (regionSubscribed) return;
    regionSubscribed = true;
    on("settings:region", () => {
      var _a;
      if (getSettings().region.showBanner !== true) (_a = document.querySelector(".sp-region-banner")) == null ? void 0 : _a.remove();
      evaluate(location.href);
    });
    on("region:injected", (payload) => {
      bypassedUrl = (payload == null ? void 0 : payload.url) || location.href;
      evaluate(location.href);
    });
    watchStoreNavigation((url) => evaluate(url));
  }
  const STORE_HOST = "store.steampowered.com";
  const FORM_SELECTOR = 'form[action*="/search"]';
  const MAGNIFIER_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>';
  function isSearchEnabled$1() {
    const region = getSettings().region;
    return (region == null ? void 0 : region.enabled) !== false && (region == null ? void 0 : region.searchEnabled) !== false;
  }
  function launch(value) {
    if (isSearchOverlayOpen()) return;
    openSearchOverlay(value);
  }
  function mountIn(form) {
    if (!(form instanceof HTMLFormElement)) return;
    if (form.dataset.spSearchBox === "1") return;
    const termInput = form.querySelector('input[name="term"]');
    if (!termInput || !form.parentElement) return;
    if (form.querySelectorAll("input, select, textarea").length > 4) return;
    form.dataset.spSearchBox = "1";
    form.dataset.spSearchDisplay = form.style.display || "";
    form.style.display = "none";
    const box = el("div", "sp-searchbox");
    const field = el("input", "sp-searchbox__input");
    field.type = "text";
    field.autocomplete = "off";
    field.spellcheck = false;
    field.placeholder = termInput.placeholder || t("search.placeholder");
    field.setAttribute("aria-label", t("search.title"));
    const go = el("button", "sp-searchbox__go");
    go.type = "button";
    go.setAttribute("aria-label", t("search.title"));
    go.innerHTML = MAGNIFIER_SVG;
    const launchWith = () => launch(field.value.trim());
    field.addEventListener("focus", () => launch(field.value.trim()));
    field.addEventListener("input", () => {
      if (!isSearchOverlayOpen()) launch(field.value.trim());
    });
    field.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        launchWith();
      }
    });
    go.addEventListener("click", launchWith);
    box.appendChild(field);
    box.appendChild(go);
    form.parentElement.insertBefore(box, form);
  }
  function mountSearchBoxes(root = document) {
    if (location.hostname !== STORE_HOST || !isSearchEnabled$1()) return;
    if (root instanceof HTMLFormElement && root.matches(FORM_SELECTOR)) mountIn(root);
    if (root == null ? void 0 : root.querySelectorAll) {
      eachNode(root.querySelectorAll(FORM_SELECTOR), (form) => mountIn(form));
    }
  }
  function unmountSearchBoxes(root = document) {
    const scope = root instanceof Element || root instanceof Document ? root : document;
    eachNode(scope.querySelectorAll(".sp-searchbox"), (box) => box.remove());
    eachNode(scope.querySelectorAll('form[data-sp-search-box="1"]'), (form) => {
      delete form.dataset.spSearchBox;
      form.style.display = form.dataset.spSearchDisplay || "";
      delete form.dataset.spSearchDisplay;
    });
  }
  function isStoreUrl(url) {
    try {
      return new URL(String(url)).hostname === "store.steampowered.com";
    } catch (e) {
      return false;
    }
  }
  function isSearchEnabled() {
    const region = getSettings().region;
    return (region == null ? void 0 : region.enabled) !== false && (region == null ? void 0 : region.searchEnabled) !== false;
  }
  function isEditable(target) {
    if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return true;
    return target instanceof Element && (target.isContentEditable || target.tagName === "SELECT");
  }
  function onKeyDown(event) {
    var _a, _b;
    if (event.key !== "/" || event.ctrlKey || event.altKey || event.metaKey) return;
    if (!isStoreUrl(location.href) || !isSearchEnabled() || isSearchOverlayOpen()) return;
    if (isEditable(event.target)) return;
    event.preventDefault();
    mountSearchBoxes(document);
    (_b = (_a = document.querySelector(".sp-searchbox__input")) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
  }
  let searchSubscribed = false;
  function initSearchFeature() {
    if (isStoreUrl(location.href)) mountSearchBoxes(document);
    if (searchSubscribed) return;
    searchSubscribed = true;
    document.addEventListener("keydown", onKeyDown);
    on("settings:region", () => {
      closeSearchOverlay();
      if (isSearchEnabled() && isStoreUrl(location.href)) mountSearchBoxes(document);
      else unmountSearchBoxes(document);
    });
    on("region:injected", () => {
      if (isStoreUrl(location.href)) mountSearchBoxes(document);
    });
    watchStoreNavigation((url) => {
      closeSearchOverlay();
      if (isStoreUrl(url)) mountSearchBoxes(document);
      else unmountSearchBoxes(document);
    });
  }
  registerTarget({
    id: "gameDescription",
    labelKey: "scope.gameDescription",
    selector: "#game_area_description, .game_description_snippet"
  });
  function findActionsRow(element) {
    let node = element.parentElement;
    for (let depth2 = 0; depth2 < 4 && node instanceof Element; depth2 += 1) {
      const row = node.querySelector("div:has(> button + button)");
      if (row && !row.contains(element) && !isOwnUi(row)) return row;
      node = node.parentElement;
    }
    return null;
  }
  function placeReviewButton(button, element) {
    const row = findActionsRow(element);
    if (row) {
      button.classList.add("sp-translate-btn--actions");
      row.insertBefore(button, row.firstChild);
    } else {
      button.classList.add("sp-translate-btn--above");
      element.insertAdjacentElement("beforebegin", button);
    }
  }
  registerTarget({
    id: "gameReviews",
    labelKey: "scope.gameReviews",
    // Store reviews + community hub review cards + the new React review UI
    // (hashed classes, so also anchor on the review title heading for
    // untitled-proof matching when hashes rotate).
    selector: "._1zbKizfCRpoX2D_zOLQes0._3QloCWvWesFo3QI7yfd8sL._3cl9mzgp8WIVuj1VCw9yi0, .review_text, .apphub_CardTextContent, div:has(> h1:first-child)",
    placeButton: placeReviewButton
  });
  registerTarget({
    id: "profileComments",
    labelKey: "scope.profileComments",
    // Comment threads in profiles, hubs and shared files.
    selector: ".commentthread_comment_text"
  });
  registerTarget({
    id: "gameNews",
    labelKey: "scope.gameNews",
    // Event/news detail bodies on the store and community hubs.
    selector: ".eventspage_content_body, .eventText, .news_event_summary, .blotter_daily_rollup_line .blotter_content"
  });
  registerTarget({
    id: "newsArticle",
    labelKey: "scope.newsArticle",
    grouped: true,
    // Store news detail pages (/news/app/<id>/view/<gid>, React client):
    // the headline is the last block before the article wrapper (hashed
    // classes, so anchor on the stable .EventDetail sibling) and the body
    // carries the stable .EventDetailsBody class. Per-element buttons stay
    // hidden: one master button above the headline translates the whole
    // article at once, like guides. Hub summaries keep their per-card
    // buttons through the existing gameNews scope.
    selector: "div:has(+ .EventDetail) > div:last-child, .EventDetailsBody"
  });
  registerTarget({
    id: "guides",
    labelKey: "scope.guides",
    grouped: true,
    // Guide pages (sharedfiles/filedetails): header title scoped to the guide
    // header so other workshop items never match, the top description, and
    // every section title + body. Per-element buttons stay hidden: one master
    // button above the guide translates the whole content at once. Guide
    // comments travel through the existing profileComments scope
    // (.commentthread_comment_text).
    selector: ".guideTop .workshopItemTitle, .guideTopDescription, .subSectionTitle, .subSectionDesc"
  });
  const ENDPOINT = "https://translate.googleapis.com/translate_a/single";
  const FROM = "auto";
  const RETRY_DELAYS_MS = [1e3, 3e3];
  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  function sameLanguage(detected, to) {
    if (typeof detected !== "string" || !detected) return false;
    const source = detected.toLowerCase().split("-")[0];
    const target = String(to).toLowerCase().split("-")[0];
    return source === target;
  }
  function request(text, to) {
    const url = new URL(ENDPOINT);
    url.searchParams.set("client", "gtx");
    url.searchParams.set("sl", FROM);
    url.searchParams.set("tl", to);
    url.searchParams.set("dt", "t");
    url.searchParams.set("q", text);
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: "GET",
        url: url.toString(),
        timeout: 15e3,
        onload: (response) => {
          if (response.status !== 200) {
            reject(
              fail(Codes.REQUEST_FAILED, `Google Translate HTTP ${response.status}`, {
                provider: "google-free",
                status: response.status,
                to,
                chars: text.length
              })
            );
            return;
          }
          try {
            const data = JSON.parse(response.responseText);
            if (sameLanguage(data == null ? void 0 : data[2], to)) {
              resolve(text);
              return;
            }
            const segments = Array.isArray(data == null ? void 0 : data[0]) ? data[0] : [];
            const translated = segments.map((segment) => Array.isArray(segment) ? segment[0] : "").join("");
            if (!translated) {
              reject(
                fail(Codes.BAD_RESPONSE, "Google Translate returned no text", {
                  provider: "google-free",
                  to,
                  chars: text.length
                })
              );
              return;
            }
            resolve(translated);
          } catch (error) {
            reject(
              fail(
                Codes.BAD_RESPONSE,
                "Google Translate returned an unparsable payload",
                { provider: "google-free", to, chars: text.length },
                error
              )
            );
          }
        },
        onerror: () => reject(
          fail(Codes.REQUEST_FAILED, "Google Translate network error", {
            provider: "google-free",
            to,
            chars: text.length
          })
        ),
        ontimeout: () => reject(
          fail(Codes.REQUEST_FAILED, "Google Translate timed out", {
            provider: "google-free",
            to,
            chars: text.length
          })
        )
      });
    });
  }
  function boundaryAfter(rest, needle, width) {
    const at = rest.lastIndexOf(needle, MAX_REQUEST_TEXT_LENGTH);
    return at >= MAX_REQUEST_TEXT_LENGTH / 2 ? at + width : -1;
  }
  function splitLongText(text) {
    if (text.length <= MAX_REQUEST_TEXT_LENGTH) return [text];
    const chunks = [];
    let rest = text;
    while (rest.length > MAX_REQUEST_TEXT_LENGTH) {
      let cut = boundaryAfter(rest, "\n", 1);
      if (cut < 0) {
        cut = Math.max(
          boundaryAfter(rest, ". ", 2),
          boundaryAfter(rest, "! ", 2),
          boundaryAfter(rest, "? ", 2)
        );
      }
      if (cut < 0) {
        cut = MAX_REQUEST_TEXT_LENGTH;
        const space = rest.lastIndexOf(" ", cut);
        if (space > cut - 40 && space > 0) cut = space + 1;
      }
      cut = adjustCutOutsideToken(rest, cut);
      if (cut <= 0 || cut >= rest.length) cut = Math.min(MAX_REQUEST_TEXT_LENGTH, rest.length - 1);
      chunks.push(rest.slice(0, cut));
      rest = rest.slice(cut);
    }
    if (rest) chunks.push(rest);
    return chunks;
  }
  async function requestRetried(text, to) {
    var _a;
    for (let attempt = 0; ; attempt += 1) {
      try {
        return await request(text, to);
      } catch (error) {
        const throttled = (error == null ? void 0 : error.code) === Codes.REQUEST_FAILED && ((_a = error == null ? void 0 : error.details) == null ? void 0 : _a.status) === 429;
        if (!throttled || attempt >= RETRY_DELAYS_MS.length) throw error;
        logInfo$1("provider", `rate-limited, retrying in ${RETRY_DELAYS_MS[attempt]}ms`, {
          provider: "google-free",
          to,
          chars: text.length,
          attempt: attempt + 1
        });
        await sleep(RETRY_DELAYS_MS[attempt]);
      }
    }
  }
  async function translate(texts, { to }) {
    const results2 = await Promise.all(
      texts.map(async (text) => {
        const chunks = splitLongText(text);
        const translatedChunks = await Promise.all(
          chunks.map((chunk) => requestRetried(chunk, to))
        );
        return translatedChunks.join("");
      })
    );
    return results2;
  }
  registerProvider({
    id: "google-free",
    labelKey: "provider.google-free",
    translate
  });
  const ICON_GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"/></svg>';
  function buildTranslateButton(id) {
    const button = el("button", "sp-translate-btn");
    button.id = `${id}-btn`;
    button.type = "button";
    const icon = el("span", "sp-translate-btn__icon");
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = ICON_GLOBE;
    const label2 = el("span", "sp-translate-btn__label", t("translate.button"));
    button.append(icon, label2);
    return { button, label: label2 };
  }
  function setButtonLoading(button, loading) {
    button == null ? void 0 : button.classList.toggle("is-loading", loading);
    const icon = button == null ? void 0 : button.querySelector(".sp-translate-btn__icon");
    if (icon) icon.innerHTML = loading ? '<span class="sp-translate-btn__spinner"></span>' : ICON_GLOBE;
  }
  const _TranslatableNode = class _TranslatableNode {
    /** @param {Element} element */
    constructor(element) {
      this.element = element;
      this.id = `sp-node-${++_TranslatableNode.autoId}`;
      this.scopeId = null;
      this.blocks = [];
      this.originalText = "";
      this.translatedBlocks = null;
      this.translatedTo = null;
      this.translatedProvider = null;
      this.state = "idle";
      this.button = null;
      this.labelNode = null;
      this.translationBox = null;
      this.settings = null;
      this.visible = false;
      this.attached = false;
      this.destroyed = false;
      this.grouped = false;
      this.group = null;
    }
    get blockTexts() {
      return this.blocks.map((block) => block.text);
    }
    /** Bind current settings and attach UI (hidden until revealed). */
    attach(settings, translateFn) {
      if (this.attached) return;
      const { blocks, plainText } = extractRich(this.element);
      if (!blocks.length) return;
      this.blocks = blocks;
      this.originalText = plainText;
      this.attached = true;
      this.translateFn = translateFn;
      this.settings = settings;
      this.button = this.createButton(this.id);
      this.button.classList.add("sp-translate-btn--pending");
      if (!this.grouped) this.positionButton();
    }
    /** Place the button for the current display mode and target hook. */
    positionButton() {
      if (!this.button || this.grouped) return;
      this.button.classList.remove(
        "sp-translate-btn--replace",
        "sp-translate-btn--actions",
        "sp-translate-btn--above"
      );
      if (this.settings.display === "replace") {
        this.button.classList.add("sp-translate-btn--replace");
        this.element.insertBefore(this.button, this.element.firstChild);
      } else if (typeof this.placeButton === "function") {
        this.placeButton(this.button, this.element);
      } else {
        this.button.classList.add("sp-translate-btn--above");
        this.element.insertAdjacentElement("beforebegin", this.button);
      }
    }
    /** Mark near-viewport: show the button (auto-translate is engine-driven). */
    setVisible() {
      var _a;
      this.visible = true;
      (_a = this.button) == null ? void 0 : _a.classList.remove("sp-translate-btn--pending");
    }
    createButton(id) {
      const { button, label: label2 } = buildTranslateButton(id);
      this.labelNode = label2;
      button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        this.onButtonClick();
      });
      return button;
    }
    setLoading(loading) {
      setButtonLoading(this.button, loading);
    }
    onButtonClick() {
      switch (this.state) {
        case "idle":
        case "error":
          void this.translate();
          break;
        case "done":
          if (this.settings.display === "replace") {
            if (this.element.dataset.spTranslated === "true") this.renderOriginal();
            else this.renderTranslation();
          } else {
            this.removeTranslationBox();
            this.state = "idle";
            this.setButtonLabel(t("translate.button"));
          }
          break;
      }
      this.notifyGroup();
    }
    setButtonLabel(label2) {
      if (this.labelNode) this.labelNode.textContent = label2;
    }
    /** Refresh the grouped scope button, if this controller belongs to one. */
    notifyGroup() {
      var _a;
      try {
        (_a = this.group) == null ? void 0 : _a.update();
      } catch (e) {
      }
    }
    currentTargetLanguage() {
      try {
        return resolveTargetLanguage(this.settings.targetLanguage);
      } catch (e) {
        return "";
      }
    }
    async translate() {
      var _a, _b, _c, _d, _e, _f;
      if (this.state === "loading") return;
      this.state = "loading";
      (_a = this.button) == null ? void 0 : _a.classList.remove("sp-translate-btn--error");
      this.setButtonLabel(t("translate.loadingShort"));
      this.setLoading(true);
      try {
        const translated = await this.translateFn(this.blockTexts);
        if (this.destroyed) return;
        this.blocks.forEach((block, index) => {
          var _a2;
          block.translated = (_a2 = translated[index]) != null ? _a2 : "";
        });
        this.translatedBlocks = this.blocks.map((block) => block.translated);
        this.translatedTo = this.currentTargetLanguage();
        this.translatedProvider = this.settings.provider;
        this.state = "done";
        this.setLoading(false);
        this.renderTranslation();
        this.notifyGroup();
      } catch (error) {
        if (this.destroyed) return;
        this.state = "error";
        this.setLoading(false);
        this.setButtonLabel(t("translate.retry"));
        (_b = this.button) == null ? void 0 : _b.classList.add("sp-translate-btn--error");
        logError(Codes.TRANSLATE_FAILED, "translation failed", {
          scope: this.scopeId,
          provider: (_c = error == null ? void 0 : error.details) == null ? void 0 : _c.provider,
          to: (_d = error == null ? void 0 : error.details) == null ? void 0 : _d.to,
          blocks: this.blocks.length,
          chars: (_f = (_e = this.originalText) == null ? void 0 : _e.length) != null ? _f : 0,
          preview: previewText(this.originalText),
          cause: error == null ? void 0 : error.code,
          error
        });
        this.notifyFailure(error);
        this.notifyGroup();
      }
    }
    /** Human-readable toast for a failed block; throttled failures dedup. */
    notifyFailure(error) {
      var _a, _b;
      const retryAction = {
        label: t("translate.retry"),
        tone: "primary",
        onClick: () => {
          if (!this.destroyed) void this.translate();
        }
      };
      if ((error == null ? void 0 : error.code) === Codes.UNKNOWN_PROVIDER) {
        showToast({
          type: "error",
          title: t("toast.unknownProvider"),
          message: t("toast.unknownProviderDesc"),
          key: "sp-translate-provider"
        });
        return;
      }
      if (((_a = error == null ? void 0 : error.details) == null ? void 0 : _a.status) === 429) {
        showToast({
          type: "warning",
          title: t("toast.rateLimited"),
          message: t("toast.rateLimitedDesc"),
          key: "sp-translate-throttled",
          actions: [retryAction]
        });
        return;
      }
      showToast({
        type: "error",
        title: t("toast.translateFailed"),
        message: t("toast.translateFailedDesc"),
        key: `sp-translate-failed-${(_b = this.scopeId) != null ? _b : "block"}`,
        actions: [retryAction]
      });
    }
    renderTranslation() {
      var _a;
      (_a = this.button) == null ? void 0 : _a.classList.remove("sp-translate-btn--error");
      if (this.settings.display === "replace") {
        this.element.dataset.spTranslated = "true";
        this.renderReplace();
        this.setButtonLabel(t("translate.original"));
      } else {
        this.removeTranslationBox();
        this.translationBox = this.renderMirror();
        this.element.insertAdjacentElement("afterend", this.translationBox);
        this.setButtonLabel(t("translate.original"));
      }
    }
    /** Below mode: a mirror of the original structure with translated text. */
    renderMirror() {
      const box = el("div", "sp-translation sp-translation-rich");
      box.id = `${this.id}-translation`;
      const to = this.currentTargetLanguage();
      if (to) box.setAttribute("lang", to);
      let list = null;
      let listKind = null;
      const flushList = () => {
        if (list) box.append(list);
        list = null;
        listKind = null;
      };
      this.blocks.forEach((block, index) => {
        var _a, _b, _c;
        const translated = (_c = (_b = (_a = this.translatedBlocks) == null ? void 0 : _a[index]) != null ? _b : block.translated) != null ? _c : "";
        if (block.listKind && block.tag === "li") {
          if (!list || listKind !== block.listKind) {
            flushList();
            listKind = block.listKind;
            list = el(block.listKind === "ol" ? "ol" : "ul", "sp-translation__list");
          }
          const item = el("li");
          item.append(restoreFragment(block, translated));
          list.append(item);
          return;
        }
        flushList();
        const para = el(mirrorBlockTag(block.tag));
        para.append(restoreFragment(block, translated));
        box.append(para);
      });
      flushList();
      return box;
    }
    /** Replace mode: swap each block's content in place, structure intact. */
    renderReplace() {
      var _a, _b, _c;
      for (const block of this.blocks) {
        const fragment = restoreFragment(block, (_a = block.translated) != null ? _a : "");
        if ((_b = block.element) == null ? void 0 : _b.isConnected) {
          const host2 = block.element;
          [...host2.childNodes].forEach((node) => {
            if (node !== this.button) node.remove();
          });
          host2.append(fragment);
        } else if ((_c = block.parent) == null ? void 0 : _c.isConnected) {
          const anchor = this.anonAnchor(block);
          for (const node of block.liveNodes) {
            if (node.parentNode === block.parent) node.remove();
          }
          const inserted = toArray(fragment.childNodes);
          block.parent.insertBefore(fragment, anchor);
          block.rendered = inserted;
        }
      }
    }
    anonAnchor(block) {
      const last = block.liveNodes[block.liveNodes.length - 1];
      if ((last == null ? void 0 : last.isConnected) && last.parentNode === block.parent) return last.nextSibling;
      return null;
    }
    restoreBlock(block) {
      var _a, _b, _c;
      const clones = () => {
        var _a2;
        return ((_a2 = block.originalNodes) != null ? _a2 : []).map((node) => node.cloneNode(true));
      };
      if ((_a = block.element) == null ? void 0 : _a.isConnected) {
        const host2 = block.element;
        [...host2.childNodes].forEach((node) => {
          if (node !== this.button) node.remove();
        });
        const fragment = document.createDocumentFragment();
        for (const node of clones()) fragment.append(node);
        if (host2 === this.element && ((_b = this.button) == null ? void 0 : _b.parentNode) === host2) {
          this.button.insertAdjacentElement("afterend", fragment);
        } else {
          host2.append(fragment);
        }
        block.rendered = [];
      } else if ((_c = block.parent) == null ? void 0 : _c.isConnected) {
        for (const node of block.rendered) {
          if (node.parentNode === block.parent) node.remove();
        }
        const anchor = this.anonAnchor(block);
        const fragment = document.createDocumentFragment();
        for (const node of clones()) fragment.append(node);
        block.parent.insertBefore(fragment, anchor);
        block.rendered = [];
      }
    }
    restoreOriginalDom() {
      for (const block of this.blocks) {
        try {
          this.restoreBlock(block);
        } catch (e) {
        }
      }
      delete this.element.dataset.spTranslated;
    }
    renderOriginal() {
      if (this.settings.display === "replace") {
        this.restoreOriginalDom();
        this.setButtonLabel(t("translate.button"));
      } else {
        this.removeTranslationBox();
        this.setButtonLabel(t("translate.button"));
        this.state = "idle";
      }
    }
    removeTranslationBox() {
      var _a;
      (_a = this.translationBox) == null ? void 0 : _a.remove();
      this.translationBox = null;
    }
    /** Called when translation settings change. */
    onConfigChange(settings) {
      if (this.destroyed) return;
      const previousTrigger = this.settings.trigger;
      const previousDisplay = this.settings.display;
      this.settings = settings;
      let becameIdle = false;
      if (this.state === "done" && (settings.provider !== this.translatedProvider || this.currentTargetLanguage() !== this.translatedTo)) {
        this.restoreOriginalDom();
        this.removeTranslationBox();
        this.positionButton();
        this.translatedBlocks = null;
        for (const block of this.blocks) block.translated = null;
        this.state = "idle";
        this.setButtonLabel(t("translate.button"));
        becameIdle = true;
      } else if (previousDisplay !== settings.display) {
        this.restoreOriginalDom();
        this.removeTranslationBox();
        this.positionButton();
        if (this.state === "done" && this.translatedBlocks) {
          this.renderTranslation();
        } else {
          this.setButtonLabel(t("translate.button"));
          this.state = "idle";
        }
        this.notifyGroup();
        return;
      }
      if (this.state === "idle" && this.visible && settings.trigger === "auto" && (becameIdle || previousTrigger === "manual") && !isPreviewing()) {
        void this.translate();
      }
      this.notifyGroup();
    }
    /** Render an already-cached translation without any request. */
    renderCached(translated) {
      if (this.state !== "idle") return;
      this.blocks.forEach((block, index) => {
        var _a;
        block.translated = (_a = translated[index]) != null ? _a : "";
      });
      this.translatedBlocks = this.blocks.map((block) => block.translated);
      this.translatedTo = this.currentTargetLanguage();
      this.state = "done";
      this.renderTranslation();
      this.notifyGroup();
    }
    /** Remove all UI and restore original content. */
    destroy() {
      var _a;
      this.destroyed = true;
      try {
        this.restoreOriginalDom();
      } catch (e) {
      }
      this.removeTranslationBox();
      (_a = this.button) == null ? void 0 : _a.remove();
      this.notifyGroup();
    }
  };
  __publicField(_TranslatableNode, "autoId", 0);
  let TranslatableNode = _TranslatableNode;
  const controllers = /* @__PURE__ */ new WeakMap();
  const pendingVisible = /* @__PURE__ */ new Set();
  const VISIBILITY_MARGIN = 500;
  let visibilityCheckQueued = false;
  const queue = [];
  let active = 0;
  function enqueue(task) {
    return new Promise((resolve, reject) => {
      queue.push({ task, resolve, reject });
      pump();
    });
  }
  function pump() {
    while (active < MAX_CONCURRENT_REQUESTS && queue.length > 0) {
      const { task, resolve, reject } = queue.shift();
      active += 1;
      task().then(resolve, reject).finally(() => {
        active -= 1;
        pump();
      });
    }
  }
  function resolveProvider(id) {
    return getProvider(id);
  }
  function translateTexts(texts) {
    const { translation } = getSettings();
    const provider = resolveProvider(translation.provider);
    if (!provider) {
      return Promise.reject(
        fail(Codes.UNKNOWN_PROVIDER, `unknown translation provider "${translation.provider}"`, {
          provider: translation.provider
        })
      );
    }
    const to = resolveTargetLanguage(translation.targetLanguage);
    const results2 = new Array(texts.length).fill(null);
    const missIndexes = [];
    const missTexts = [];
    texts.forEach((text, index) => {
      const cached = getCachedTranslation(provider.id, to, text);
      if (cached !== null) results2[index] = cached;
      else {
        missIndexes.push(index);
        missTexts.push(text);
      }
    });
    if (!missTexts.length) return Promise.resolve(results2);
    const groups = [];
    for (let at = 0; at < missTexts.length; at += MAX_CONCURRENT_REQUESTS) {
      groups.push({ at, texts: missTexts.slice(at, at + MAX_CONCURRENT_REQUESTS) });
    }
    let chain = Promise.resolve();
    for (const group of groups) {
      chain = chain.then(() => enqueue(() => provider.translate(group.texts, { to }))).then((translated) => {
        group.texts.forEach((source, offset) => {
          var _a;
          const output = (_a = translated[offset]) != null ? _a : "";
          results2[missIndexes[group.at + offset]] = output;
          setCachedTranslation(provider.id, to, source, output);
        });
      });
    }
    return chain.then(() => results2);
  }
  function isScopeEnabled(target, translationSettings) {
    return translationSettings.scopes[target.id] !== false;
  }
  function isNearViewport(element, margin = VISIBILITY_MARGIN) {
    try {
      const rect = element.getBoundingClientRect();
      const height = window.innerHeight || 0;
      return rect.bottom >= -margin && rect.top <= height + margin;
    } catch (e) {
      return true;
    }
  }
  function revealNow(controller) {
    pendingVisible.delete(controller);
    const firstSeen = !controller.visible;
    controller.setVisible();
    if (firstSeen && controller.state === "idle" && getSettings().translation.trigger === "auto" && !isPreviewing()) {
      void controller.translate();
    }
  }
  function revealCheck(controller) {
    if (!controller.attached || controller.visible) return;
    if (isNearViewport(controller.element)) revealNow(controller);
    else pendingVisible.add(controller);
  }
  function runVisibilityCheck() {
    for (const controller of [...pendingVisible]) {
      if (!controller.element.isConnected || controller.destroyed) {
        pendingVisible.delete(controller);
        continue;
      }
      if (isNearViewport(controller.element)) revealNow(controller);
    }
  }
  function scheduleVisibilityCheck() {
    if (visibilityCheckQueued) return;
    visibilityCheckQueued = true;
    requestAnimationFrame(() => {
      visibilityCheckQueued = false;
      runVisibilityCheck();
    });
  }
  const groupButtons = /* @__PURE__ */ new Map();
  function liveGroupControllers(target) {
    const live = [];
    forEachTargetElement(target, (element) => {
      const controller = controllers.get(element);
      if (controller && controller.attached && !controller.destroyed) live.push(controller);
    });
    return live;
  }
  function removeGroupButton(targetId) {
    var _a;
    (_a = groupButtons.get(targetId)) == null ? void 0 : _a.button.remove();
    groupButtons.delete(targetId);
  }
  function onGroupButtonClick(target) {
    const live = liveGroupControllers(target);
    if (!live.length) {
      removeGroupButton(target.id);
      return;
    }
    if (live.some((controller) => controller.state === "loading")) return;
    if (live.some((controller) => controller.state !== "done")) {
      for (const controller of live) {
        if (controller.state === "idle" || controller.state === "error") void controller.translate();
      }
    } else {
      for (const controller of live) controller.renderOriginal();
    }
    updateGroupButton(target);
  }
  function ensureGroupButton(target, live) {
    let group = groupButtons.get(target.id);
    if (!group) {
      const { button, label: label2 } = buildTranslateButton(`sp-group-${target.id}`);
      button.classList.add("sp-translate-btn--above");
      button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        onGroupButtonClick(target);
      });
      group = { target, button, label: label2 };
      group.update = () => updateGroupButton(target);
      groupButtons.set(target.id, group);
    }
    for (const controller of live) {
      if (!controller.group) controller.group = group;
    }
    if (!group.button.isConnected && live.length) {
      live[0].element.insertAdjacentElement("beforebegin", group.button);
    }
    return group;
  }
  function updateGroupButton(target) {
    const live = liveGroupControllers(target);
    const group = groupButtons.get(target.id);
    if (!live.length) {
      if (group) removeGroupButton(target.id);
      return;
    }
    const active2 = group != null ? group : ensureGroupButton(target, live);
    for (const controller of live) {
      if (!controller.group) controller.group = active2;
    }
    if (!active2.button.isConnected) {
      live[0].element.insertAdjacentElement("beforebegin", active2.button);
    }
    const hasError = live.some((controller) => controller.state === "error");
    if (live.some((controller) => controller.state === "loading")) {
      active2.button.classList.remove("sp-translate-btn--error");
      setButtonLoading(active2.button, true);
      active2.label.textContent = t("translate.loadingShort");
    } else {
      setButtonLoading(active2.button, false);
      active2.button.classList.toggle("sp-translate-btn--error", hasError);
      if (live.every((controller) => controller.state === "done")) {
        active2.label.textContent = t("translate.original");
      } else if (hasError) {
        active2.label.textContent = t("translate.retry");
      } else {
        active2.label.textContent = t("translate.button");
      }
    }
  }
  function lookupBatchCache(translation, texts) {
    if (!texts.length) return null;
    const provider = resolveProvider(translation.provider);
    if (!provider) return null;
    const to = resolveTargetLanguage(translation.targetLanguage);
    const results2 = texts.map((text) => getCachedTranslation(provider.id, to, text));
    return results2.every((result) => result !== null) ? results2 : null;
  }
  function scanForTranslatable(root) {
    const { translation } = getSettings();
    if (!translation.enabled || !(root instanceof Element || root instanceof Document)) {
      return;
    }
    for (const target of listTargets()) {
      if (!isScopeEnabled(target, translation)) continue;
      let elements;
      try {
        elements = root.querySelectorAll(target.selector);
      } catch (e) {
        logInfo$1("scan", `ignoring invalid selector for scope "${target.id}"`, {
          scope: target.id,
          selector: target.selector
        });
        continue;
      }
      eachNode(elements, (element) => {
        var _a;
        if (isOwnUi(element)) return;
        if (controllers.has(element)) return;
        const controller = new TranslatableNode(element);
        controller.scopeId = target.id;
        controller.placeButton = (_a = target.placeButton) != null ? _a : null;
        controller.grouped = target.grouped === true;
        controller.attach(translation, translateTexts);
        if (!controller.attached) return;
        controllers.set(element, controller);
        if (controller.grouped) {
          controller.setVisible();
          if (translation.showCached !== false) {
            const cached = lookupBatchCache(translation, controller.blockTexts);
            if (cached !== null) controller.renderCached(cached);
          }
          if (translation.trigger === "auto" && controller.state === "idle" && !isPreviewing()) {
            void controller.translate();
          }
          return;
        }
        if (translation.showCached !== false) {
          const cached = lookupBatchCache(translation, controller.blockTexts);
          if (cached !== null) {
            controller.renderCached(cached);
            revealNow(controller);
            return;
          }
        }
        revealCheck(controller);
      });
      if (target.grouped) updateGroupButton(target);
    }
  }
  function forEachTargetElement(target, fn) {
    let elements;
    try {
      elements = document.querySelectorAll(target.selector);
    } catch (e) {
      return;
    }
    eachNode(elements, (element) => fn(element));
  }
  function destroyController(element) {
    const controller = controllers.get(element);
    if (controller) pendingVisible.delete(controller);
    controller == null ? void 0 : controller.destroy();
    controllers.delete(element);
  }
  function pruneDisabledScopes() {
    const { translation } = getSettings();
    const enabledIds = new Set(
      listTargets().filter((target) => isScopeEnabled(target, translation)).map((target) => target.id)
    );
    for (const target of listTargets()) {
      if (!enabledIds.has(target.id)) {
        forEachTargetElement(target, destroyController);
        removeGroupButton(target.id);
      }
    }
  }
  function applyTranslationSettings() {
    const { translation } = getSettings();
    if (!translation.enabled) {
      pruneAll();
      return;
    }
    pruneDisabledScopes();
    scanForTranslatable(document);
    for (const target of listTargets()) {
      forEachTargetElement(target, (element) => {
        var _a;
        (_a = controllers.get(element)) == null ? void 0 : _a.onConfigChange(translation);
      });
      if (target.grouped) updateGroupButton(target);
    }
  }
  function pruneAll() {
    for (const target of listTargets()) {
      forEachTargetElement(target, destroyController);
      removeGroupButton(target.id);
    }
  }
  let engineInitialized = false;
  function initTranslationEngine() {
    if (engineInitialized) return;
    engineInitialized = true;
    loadMemoryCache();
    on("settings:translation", applyTranslationSettings);
    on("region:injected", () => scanForTranslatable(document));
    window.addEventListener("scroll", scheduleVisibilityCheck, { passive: true });
    window.addEventListener("resize", scheduleVisibilityCheck);
  }
  const pendingScanNodes = [];
  let hasInitialScan = false;
  let scanObserver = null;
  let pagehideHooked = false;
  function runScan() {
    const nodes = pendingScanNodes.splice(0, pendingScanNodes.length);
    if (!hasInitialScan) {
      hasInitialScan = true;
      nodes.length = 0;
    }
    const roots = nodes.length ? nodes : [document];
    eachNode(roots, (node) => {
      if (isOwnUi(node)) return;
      mountSearchBoxes(node);
      scanForTranslatable(node);
    });
    refreshOtherSiteButton();
  }
  const scheduleScan = debounce(runScan, SCAN_DEBOUNCE_MS);
  function attachScanObserver() {
    scanObserver == null ? void 0 : scanObserver.disconnect();
    scanObserver = new MutationObserver((mutations) => {
      eachNode(mutations, (mutation) => {
        eachNode(mutation.addedNodes, (node) => {
          if (node.nodeType !== Node.ELEMENT_NODE) return;
          if (node.closest(".sp-panel-dock, .sp-confirm-overlay, .sp-toasts, .sp-settings-btn, .sp-prices, .sp-links, .sp-dlc, .sp-viewer-overlay, .sp-region-banner, .sp-region-offer, .sp-region-status, .sp-region-loader, .sp-region-othersite-reload, .sp-search-overlay, .sp-searchbox, .sp-live-spotlight__scrim, .sp-live-spotlight__tag, .sp-night-overlay")) return;
          pendingScanNodes.push(node);
        });
      });
      if (pendingScanNodes.length) scheduleScan();
    });
    if (document.body) {
      scanObserver.observe(document.body, { childList: true, subtree: true });
    }
  }
  function bootDocument() {
    pendingScanNodes.length = 0;
    hasInitialScan = false;
    initAppearanceFeature();
    initSettingsFeature();
    initGamepageFeature();
    initPricesFeature();
    initLinksFeature();
    initDlcFeature();
    initRegionFeature();
    initSearchFeature();
    initTranslationEngine();
    attachScanObserver();
    scheduleScan();
  }
  async function handleRegionRewrote({ viaProxy = false, signedIn = false, transplanted = false } = {}) {
    if (!transplanted) {
      await waitForBootComplete();
      stripGuestSignedOutChrome(document, { signedIn });
    }
    bootDocument();
    if (getSettings().region.showBanner === true) insertBannerIntoGrid(document, createRegionBanner({ viaProxy }));
    emit("region:injected", { url: location.href, viaProxy });
  }
  function init() {
    configureLocale(getSettings().language);
    if (!pagehideHooked) {
      pagehideHooked = true;
      window.addEventListener("pagehide", persistCacheNow);
      window.addEventListener("pagehide", persistPriceCacheNow);
      window.addEventListener("pagehide", persistDlcCacheNow);
      on("region:rewrote", (payload) => {
        void handleRegionRewrote(payload);
      });
    }
    bootDocument();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();