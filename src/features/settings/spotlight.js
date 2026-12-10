import { getSettings } from '../../core/settings.js';
import { t } from '../../i18n/index.js';
import { eachNode, el } from '../../utils/dom.js';
import { GAMEPAGE_BLOCKS, getGamepageBlock } from '../gamepage/blocks.js';
import { setGamepageSpotlightSkip } from '../gamepage/index.js';
import { setPricesCollapsed } from '../prices/ui.js';
import { setDlcCollapsed } from '../dlc/ui.js';
import { getTarget, listTargets } from '../../translation/targets/index.js';

const HIGHLIGHT_CLASS = 'sp-live-spotlight';
const REVEALED_CLASS = 'sp-live-spotlight--revealed';
const SCRIM_CLASS = 'sp-live-spotlight__scrim';
const TAG_CLASS = 'sp-live-spotlight__tag';
const TAG_LABEL_CLASS = 'sp-live-spotlight__tag-label';
const TAG_STATE_CLASS = 'sp-live-spotlight__tag-state';

const SCROLL_INTENT_MS = 180;
const SCRIM_PADDING = 8;
const LINK_KEY = 'link:';
const SCOPE_KEY = 'scope:';

const PAGE_KEYS = {
  prices: new Set(['onsave', 'position', 'sort', 'display']),
  links: new Set(['enabled', 'position', 'open', 'list']),
  dlc: new Set(['enabled', 'position', 'sort', 'display']),
  translation: new Set(['enabled', 'provider', 'trigger', 'display', 'target', 'cached', 'scopes']),
  region: new Set(['enabled', 'banner', 'mode', 'country']),
};

const TRANSLATION_LABELS = {
  enabled: 'translation.enabled',
  provider: 'translation.provider',
  trigger: 'translation.trigger',
  display: 'translation.display',
  target: 'translation.targetLanguage',
  cached: 'translation.showCached',
  scopes: 'translation.scopes',
};

const TRANSLATION_UI_SELECTORS = ['.sp-translation', '.sp-translate-btn'];
const TRANSLATION_UI_KEYS = new Set(['enabled', 'trigger', 'display', 'cached']);
const REGION_UI_SELECTORS = ['.sp-region-offer', '.sp-region-status', '.sp-region-loader'];

let activeRouteId = null;
let activeCleanup = null;
let highlighted = [];
let scrimNode = null;
let tagNode = null;
let scrollTimer = 0;
let repositionFrame = 0;
let listening = false;

/**
 * Map an active settings page and its `data-sp-preview` key to the kind of
 * real-page target it controls. Several pages reuse the same key (`enabled`),
 * so the page id is always part of the lookup.
 */
export function spotlightKeyRoute(pageId, key) {
  if (!pageId || !key) return null;
  if (pageId === 'gamepage') {
    if (key === 'enabled') return { kind: 'gamepage' };
    return getGamepageBlock(key) ? { kind: 'gamepage', blockId: key } : null;
  }
  if (pageId === 'links' && key.startsWith(LINK_KEY)) {
    return { kind: 'links', linkId: key.slice(LINK_KEY.length) };
  }
  if (pageId === 'translation' && key.startsWith(SCOPE_KEY)) {
    const scopeId = key.slice(SCOPE_KEY.length);
    return getTarget(scopeId) ? { kind: 'translation', scopeId } : null;
  }
  return PAGE_KEYS[pageId]?.has(key) ? { kind: pageId } : null;
}

function readGamepageState() {
  const gamepage = getSettings().gamepage || {};
  return {
    enabled: gamepage.enabled !== false,
    hidden: gamepage.hidden || {},
    compact: gamepage.compact || {},
  };
}

function matchesAny(node, selectors) {
  if (!selectors) return false;
  for (let index = 0; index < selectors.length; index += 1) {
    try {
      if (node.matches(selectors[index])) return true;
    } catch {
      /* unsupported selector on this engine */
    }
  }
  return false;
}

function queryElements(selectors) {
  const found = new Set();
  for (let index = 0; index < selectors.length; index += 1) {
    try {
      eachNode(document.querySelectorAll(selectors[index]), (node) => found.add(node));
    } catch {
      /* unsupported selector on this engine */
    }
  }
  const elements = [];
  found.forEach((node) => elements.push(node));
  return elements;
}

function blockIsHidden(block, state) {
  return state.enabled === true && state.hidden[block.id] === true;
}

function blockIsCompact(block, state) {
  return state.enabled === true && state.hidden[block.id] !== true && state.compact[block.id] === true;
}

/**
 * Block ids whose rules hide `element` or one of its ancestors, so the
 * spotlight can drop those rules as well when a visible block lives inside a
 * hidden one.
 */
function hidingBlocksFor(element, state) {
  const ids = new Set();
  let node = element;
  while (node && node.nodeType === 1) {
    for (let index = 0; index < GAMEPAGE_BLOCKS.length; index += 1) {
      const block = GAMEPAGE_BLOCKS[index];
      if (blockIsHidden(block, state) && matchesAny(node, block.selectors)) ids.add(block.id);
      else if (blockIsCompact(block, state) && matchesAny(node, block.compactSelectors)) ids.add(block.id);
    }
    node = node.parentElement;
  }
  return ids;
}

function gamepagePlan(route) {
  const block = route.blockId ? getGamepageBlock(route.blockId) : null;
  const target = block
    ? { labelKey: block.labelKey, selectors: block.selectors, block }
    : {
        labelKey: 'gamepage.enabled',
        selectors: GAMEPAGE_BLOCKS.reduce((all, entry) => all.concat(entry.selectors), []),
        block: null,
      };

  const elements = queryElements(target.selectors);
  if (!elements.length) return null;

  const state = readGamepageState();
  const revealIds = new Set();
  if (target.block) {
    revealIds.add(target.block.id);
  } else if (state.enabled) {
    for (let index = 0; index < GAMEPAGE_BLOCKS.length; index += 1) {
      const block = GAMEPAGE_BLOCKS[index];
      if (state.hidden[block.id] === true || state.compact[block.id] === true) revealIds.add(block.id);
    }
  }
  const hiddenByElement = new Map();
  for (let index = 0; index < elements.length; index += 1) {
    const ids = hidingBlocksFor(elements[index], state);
    hiddenByElement.set(elements[index], ids);
    ids.forEach((id) => revealIds.add(id));
  }

  const tagRevealed = target.block
    ? blockIsHidden(target.block, state) || blockIsCompact(target.block, state)
    : false;

  return {
    elements,
    label: t(target.labelKey),
    stateLabel: tagRevealed ? t('gamepage.spotlightRevealed') : '',
    prepare: () => setGamepageSpotlightSkip([...revealIds]),
    cleanup: () => setGamepageSpotlightSkip([]),
    revealed: (element) => {
      let revealed = tagRevealed;
      hiddenByElement.get(element).forEach((id) => {
        if (revealIds.has(id)) revealed = true;
      });
      return revealed;
    },
    scroll: Boolean(target.block),
  };
}

function singleBlockPlan(selector, labelKey, collapse) {
  const root = document.querySelector(selector);
  if (!root) return null;
  const wasCollapsed = root.classList.contains('is-collapsed');
  return {
    elements: [root],
    label: t(labelKey),
    stateLabel: wasCollapsed ? t('gamepage.spotlightRevealed') : '',
    prepare: wasCollapsed ? () => collapse(root, false) : null,
    cleanup: wasCollapsed ? () => collapse(root, true) : null,
    revealed: wasCollapsed,
    scroll: true,
  };
}

function linksPlan(route) {
  const root = document.querySelector('.sp-links');
  if (!root || root.hidden) return null;
  if (!route.linkId) return { elements: [root], label: t('links.title'), scroll: true };
  let chip = null;
  eachNode(root.querySelectorAll('[data-sp-link-id]'), (node) => {
    if (!chip && node.dataset.spLinkId === route.linkId) chip = node;
  });
  if (!chip) return { elements: [root], label: t('links.title'), scroll: true };
  const label = chip.querySelector('.sp-links__label')?.textContent?.trim() || t('links.title');
  return { elements: [chip], label, scroll: true };
}

function translationPlan(route, key) {
  if (route.scopeId) {
    const target = getTarget(route.scopeId);
    if (!target) return null;
    const elements = queryElements([target.selector]);
    return elements.length ? { elements, label: t(target.labelKey), scroll: true } : null;
  }

  const label = t(TRANSLATION_LABELS[key] || 'translation.title');
  if (TRANSLATION_UI_KEYS.has(key)) {
    const ui = queryElements(TRANSLATION_UI_SELECTORS);
    if (ui.length) return { elements: ui, label, scroll: true };
  }
  const elements = queryElements(listTargets().map((target) => target.selector));
  return elements.length ? { elements, label, scroll: true } : null;
}

function regionPlan(key) {
  if (key === 'banner') {
    const elements = queryElements(['.sp-region-banner']);
    return elements.length ? { elements, label: t('region.showBanner'), scroll: true } : null;
  }
  const elements = queryElements(REGION_UI_SELECTORS);
  if (!elements.length) return null;
  const labelKey = key === 'mode' ? 'region.mode' : key === 'country' ? 'region.country' : 'region.enabled';
  return { elements, label: t(labelKey), scroll: true };
}

/**
 * An injected block can sit inside a game-page block the draft hides (the
 * description position, for example). Drop those hiding rules for the hover
 * too, so the spotlight never outlines an invisible element.
 */
function revealHiddenAncestors(plan) {
  const state = readGamepageState();
  const hiddenByElement = new Map();
  let anyHidden = false;
  for (let index = 0; index < plan.elements.length; index += 1) {
    const element = plan.elements[index];
    const ids = hidingBlocksFor(element, state);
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
      const ids = new Set();
      hiddenByElement.forEach((blockIds) => blockIds.forEach((id) => ids.add(id)));
      setGamepageSpotlightSkip([...ids]);
      prepare?.();
    },
    cleanup: () => {
      cleanup?.();
      setGamepageSpotlightSkip([]);
    },
    revealed: (element) => hiddenByElement.get(element)?.size > 0
      || (typeof reveal === 'function' ? reveal(element) : reveal === true),
    stateLabel: plan.stateLabel || t('gamepage.spotlightRevealed'),
  };
}

function buildPlan(route, key) {
  let plan = null;
  switch (route.kind) {
    case 'gamepage':
      plan = gamepagePlan(route);
      break;
    case 'prices':
      plan = singleBlockPlan('.sp-prices', 'prices.title', setPricesCollapsed);
      break;
    case 'dlc':
      plan = singleBlockPlan('.sp-dlc', 'dlc.title', setDlcCollapsed);
      break;
    case 'links':
      plan = linksPlan(route);
      break;
    case 'translation':
      plan = translationPlan(route, key);
      break;
    case 'region':
      plan = regionPlan(key);
      break;
    default:
      plan = null;
  }
  if (!plan || route.kind === 'gamepage') return plan;
  return revealHiddenAncestors(plan);
}

function prefersReducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches === true;
  } catch {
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
    return typeof CSS !== 'undefined'
      && typeof CSS.supports === 'function'
      && (CSS.supports('mask-image', 'linear-gradient(#fff, #fff)') || CSS.supports('-webkit-mask-image', 'linear-gradient(#fff, #fff)'));
  } catch {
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

/**
 * The scrim is one masked layer: white areas paint the dark blur, transparent
 * rects keep every highlighted target sharp. The mask is rebuilt from viewport
 * rects because the page scrolls under the fixed layer.
 */
function updateScrim() {
  if (!scrimNode) return;
  const width = Math.max(1, window.innerWidth);
  const height = Math.max(1, window.innerHeight);
  const rects = visibleHoleRects(width, height);
  if (!rects.length) {
    scrimNode.style.opacity = '0';
    return;
  }
  const holes = rects
    .map((rect) => `<rect x="${Math.round(rect.left)}" y="${Math.round(rect.top)}" width="${Math.round(rect.right - rect.left)}" height="${Math.round(rect.bottom - rect.top)}" rx="6" fill="#000"/>`)
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">`
    + '<defs><mask id="h"><rect width="100%" height="100%" fill="#fff"/>'
    + `${holes}</mask></defs>`
    + '<rect width="100%" height="100%" fill="#fff" mask="url(#h)"/></svg>';
  const mask = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  scrimNode.style.webkitMaskImage = mask;
  scrimNode.style.maskImage = mask;
  scrimNode.style.webkitMaskSize = '100% 100%';
  scrimNode.style.maskSize = '100% 100%';
  scrimNode.style.opacity = '1';
}

function buildScrim() {
  removeScrim();
  if (!supportsMask()) return;
  scrimNode = el('div', SCRIM_CLASS);
  scrimNode.setAttribute('aria-hidden', 'true');
  scrimNode.style.opacity = '0';
  (document.body ?? document.documentElement).appendChild(scrimNode);
  // Flush the transparent first paint so the scrim fades in.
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
    tagNode.style.visibility = 'hidden';
    return;
  }
  tagNode.style.visibility = 'visible';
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
  window.addEventListener('scroll', onViewportChange, true);
  window.addEventListener('resize', onViewportChange);
}

function unlistenViewport() {
  if (!listening) return;
  listening = false;
  window.removeEventListener('scroll', onViewportChange, true);
  window.removeEventListener('resize', onViewportChange);
}

function buildTag(label, stateLabel) {
  removeTag();
  tagNode = el('div', TAG_CLASS);
  tagNode.setAttribute('aria-hidden', 'true');
  tagNode.appendChild(el('span', TAG_LABEL_CLASS, label));
  if (stateLabel) tagNode.appendChild(el('span', TAG_STATE_CLASS, stateLabel));
  (document.body ?? document.documentElement).appendChild(tagNode);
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
    const visible = Math.max(0, Math.min(rect.bottom, viewport) - Math.max(rect.top, 0));
    const wanted = Math.max(120, Math.min(rect.height, viewport) * 0.5);
    if (visible >= wanted) return;
    element.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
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

/**
 * Outline the real page element(s) a settings control affects. The full dock
 * is not handled here — the panel suppresses the call while it covers the page.
 */
export function showLiveSpotlight(pageId, key) {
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
  plan.prepare?.();

  highlighted = plan.elements;
  for (let index = 0; index < highlighted.length; index += 1) {
    const element = highlighted[index];
    element.classList.add(HIGHLIGHT_CLASS);
    const revealed = typeof plan.revealed === 'function' ? plan.revealed(element) : plan.revealed === true;
    if (revealed) element.classList.add(REVEALED_CLASS);
  }

  buildTag(plan.label, plan.stateLabel);
  buildScrim();
  listenViewport();
  if (plan.scroll !== false) scheduleScroll(highlighted);
}

export function clearLiveSpotlight() {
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
