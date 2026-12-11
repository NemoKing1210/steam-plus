import { getSettings } from '../../core/settings.js';
import { el } from '../../utils/dom.js';
import { NIGHT_ATTR, NIGHT_OVERLAY_ID, THEME_ATTR } from './config.js';
import { nightActive, nightLayers, hasNightLayers } from './night.js';

let current = null;
let overlay = null;
let dimLayer = null;
let blueLayer = null;
let timer = null;
let visibilityBound = false;
let fullscreenBound = false;

function host() {
  const fullscreen = document.fullscreenElement;
  if (fullscreen && fullscreen.tagName !== 'VIDEO') return fullscreen;
  return document.body ?? document.documentElement;
}

function createOverlay() {
  overlay = el('div', 'sp-night-overlay');
  overlay.id = NIGHT_OVERLAY_ID;
  overlay.setAttribute('aria-hidden', 'true');
  dimLayer = el('span', 'sp-night-overlay__layer');
  dimLayer.dataset.layer = 'dim';
  blueLayer = el('span', 'sp-night-overlay__layer');
  blueLayer.dataset.layer = 'blue-light';
  overlay.appendChild(dimLayer);
  overlay.appendChild(blueLayer);
}

function ensureOverlay() {
  if (!overlay) createOverlay();
  const parent = host();
  if (overlay.parentElement !== parent) parent.appendChild(overlay);
  return overlay;
}

function paintLayer(node, layer) {
  if (!layer) {
    node.hidden = true;
    node.style.display = 'none';
    return;
  }
  node.hidden = false;
  node.style.display = 'block';
  node.style.backgroundColor = layer.color;
  node.style.opacity = String(layer.opacity);
}

function hide() {
  if (overlay) {
    overlay.hidden = true;
    overlay.style.display = 'none';
  }
  document.documentElement.removeAttribute(NIGHT_ATTR);
}

function paint() {
  const section = current;
  if (!section || section.enabled === false) {
    hide();
    return;
  }
  const systemDark = document.documentElement.getAttribute(THEME_ATTR) === 'dark';
  const active = nightActive({
    schedule: section.nightSchedule,
    from: section.nightFrom,
    to: section.nightTo,
    systemDark,
  });
  const layers = nightLayers(section);
  if (!hasNightLayers(layers)) {
    clearNight();
    return;
  }
  if (!active) {
    hide();
    return;
  }
  ensureOverlay();
  paintLayer(dimLayer, layers.dim);
  paintLayer(blueLayer, layers.blueLight);
  overlay.hidden = false;
  overlay.style.display = 'block';
  document.documentElement.setAttribute(NIGHT_ATTR, '');
}

function stopTimer() {
  if (timer == null) return;
  clearInterval(timer);
  timer = null;
}

function startTimer() {
  if (timer != null) return;
  timer = setInterval(paint, 60 * 1000);
}

function onVisibilityChange() {
  if (current?.nightSchedule === 'system' || current?.nightSchedule === 'fixed') paint();
}

function onFullscreenChange() {
  if (overlay && overlay.parentElement !== host()) host().appendChild(overlay);
}

function bindListeners() {
  if (!visibilityBound) {
    visibilityBound = true;
    document.addEventListener('visibilitychange', onVisibilityChange);
  }
  if (!fullscreenBound) {
    fullscreenBound = true;
    document.addEventListener('fullscreenchange', onFullscreenChange);
  }
}

function unbindListeners() {
  if (visibilityBound) {
    document.removeEventListener('visibilitychange', onVisibilityChange);
    visibilityBound = false;
  }
  if (fullscreenBound) {
    document.removeEventListener('fullscreenchange', onFullscreenChange);
    fullscreenBound = false;
  }
}

/**
 * Apply the night filter for the current appearance section.
 * @param {object} [section]
 */
export function applyNight(section) {
  current = section ?? getSettings().appearance;
  if (current.enabled === false) {
    clearNight();
    return;
  }
  bindListeners();
  const scheduled = current.nightSchedule === 'system' || current.nightSchedule === 'fixed';
  if (scheduled) startTimer();
  else stopTimer();
  paint();
}

/** Remove the overlay, its timer and its listeners. */
export function clearNight() {
  stopTimer();
  unbindListeners();
  overlay?.remove();
  overlay = null;
  dimLayer = null;
  blueLayer = null;
  current = null;
  document.documentElement.removeAttribute(NIGHT_ATTR);
}
