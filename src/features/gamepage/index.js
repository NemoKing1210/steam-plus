import { on } from '../../core/bus.js';
import { getSettings } from '../../core/settings.js';
import { watchStoreNavigation } from '../../utils/navigation.js';
import {
  GAMEPAGE_STYLE_ID,
  buildGamepageCss,
  isGamePageUrl,
} from './blocks.js';

/**
 * Hidden/compact blocks the settings dock is currently previewing on the
 * real page. Their rules are omitted from the generated CSS so a hovered
 * block can be shown without changing the draft.
 */
let spotlightSkip = new Set();

export function setGamepageSpotlightSkip(ids) {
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

/**
 * Hiding is pure CSS: a single style element carries
 * `display: none !important` rules for the blocks the user disabled.
 * Stylesheets keep applying to nodes Steam injects later (including
 * SPA-style re-renders), so no DOM observer is needed here — only a
 * URL watcher, because store navigation swaps pages without reloads.
 */
export function applyGamepageSettings() {
  const { gamepage } = getSettings();
  const css =
    gamepage?.enabled === false
      ? ''
      : buildGamepageCss(gamepage?.hidden, gamepage?.compact, spotlightSkip);
  const wanted = isGamePageUrl(location.href) && css ? css : '';
  const existing = document.getElementById(GAMEPAGE_STYLE_ID);
  if (!wanted) {
    existing?.remove();
    return;
  }
  if (existing?.textContent === wanted) return;
  const style = existing ?? document.createElement('style');
  style.id = GAMEPAGE_STYLE_ID;
  style.textContent = wanted;
  if (!existing) {
    (document.head ?? document.documentElement).appendChild(style);
  }
}

function watchUrlChanges() {
  watchStoreNavigation(() => applyGamepageSettings());
}

let gamepageSubscribed = false;

export function initGamepageFeature() {
  applyGamepageSettings();
  if (gamepageSubscribed) return;
  gamepageSubscribed = true;
  on('settings:gamepage', applyGamepageSettings);
  // Hiding is URL-gated CSS and survives injects on its own; re-apply for a
  // uniform refresh contract every content feature honors.
  on('region:injected', applyGamepageSettings);
  watchUrlChanges();
}
