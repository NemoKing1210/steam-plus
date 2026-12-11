import {
  SCRIPT_NAME,
  SETTINGS_DOCK_KEY,
  SETTINGS_PREVIEW_DEBOUNCE_MS,
  SETTINGS_PREVIEW_KEY,
  SETTINGS_TAB_KEY,
  getDefaults,
} from '../../core/constants.js';
import { configureLocale, t } from '../../i18n/index.js';
import { emit } from '../../core/bus.js';
import {
  beginSettingsPreview,
  endSettingsPreview,
  mergeSettingsPatch,
  onSettingsSaved,
  saveSettings,
  setSettingsPreview,
  snapshotSettings,
} from '../../core/settings.js';
import { eachNode, el, toArray } from '../../utils/dom.js';
import { logInfo } from '../../core/debug.js';
import { paintCachePane } from './tabs/cache-pane.js';
import { clearTranslationCache } from '../../translation/cache.js';
import { confirmDialog } from './confirm.js';
import { showToast } from '../../ui/toast.js';
import { getIconSvg, refreshSegmented, resetFindCounter } from './controls.js';
import {
  DOCK_DEFAULT,
  DOCK_MAX,
  DOCK_MIN,
  clampDockWidth,
  dockOffset,
  isCompactDock,
  isFullDock,
} from './dock.js';
import { applySafePreview, changedSections } from './preview-model.js';
import { getPreview } from './previews/index.js';
import { searchEntries } from './search-index.js';
import { clearLiveSpotlight, showLiveSpotlight } from './spotlight.js';

const SECTION_EVENTS = {
  appearance: 'settings:appearance',
  translation: 'settings:translation',
  gamepage: 'settings:gamepage',
  prices: 'settings:prices',
  links: 'settings:links',
  dlc: 'settings:dlc',
  region: 'settings:region',
};

const pages = new Map();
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
    return value === undefined ? fallback : value;
  } catch {
    return fallback;
  }
}

function writeStored(key, value) {
  try {
    GM_setValue(key, value);
  } catch {
    /* storage unavailable */
  }
}

function readStoredWidth() {
  const value = Number(readStored(SETTINGS_DOCK_KEY, DOCK_DEFAULT));
  if (!Number.isFinite(value) || value <= 0) return DOCK_DEFAULT;
  return Math.min(DOCK_MAX, Math.max(DOCK_MIN, Math.round(value)));
}

export function getScriptVersion() {
  try {
    if (typeof GM_info !== 'undefined' && GM_info.script?.version) {
      return GM_info.script.version;
    }
  } catch {
    /* sandbox without GM_info */
  }
  return '';
}

export function registerPage(page) {
  if (!page?.id || typeof page.renderInto !== 'function') return;
  pages.set(page.id, page);
}

function resolveInitialPage() {
  const stored = readStored(SETTINGS_TAB_KEY, '');
  if (typeof stored === 'string' && pages.has(stored)) return stored;
  return pages.keys().next().value || null;
}

function updateTriggerState(open) {
  const trigger = document.getElementById('sp-settings-btn');
  if (!trigger) return;
  trigger.classList.toggle('is-open', open);
  trigger.setAttribute('aria-expanded', String(open));
}

function countLeafChanges(next, prev) {
  if (Array.isArray(next) || Array.isArray(prev)) {
    return JSON.stringify(next) === JSON.stringify(prev) ? 0 : 1;
  }
  if (next && prev && typeof next === 'object' && typeof prev === 'object') {
    const keys = new Set([...Object.keys(next), ...Object.keys(prev)]);
    let count = 0;
    for (const key of keys) count += countLeafChanges(next[key], prev[key]);
    return count;
  }
  return next === prev ? 0 : 1;
}

function chip(text, tone) {
  return el('span', `sp-panel-dock__chip sp-panel-dock__chip--${tone}`, text);
}

function buildHeader() {
  const header = el('header', 'sp-panel-dock__header');

  const brand = el('div', 'sp-panel-dock__brand');
  brand.appendChild(el('span', 'sp-panel__title', SCRIPT_NAME));
  const version = getScriptVersion();
  if (version) brand.appendChild(el('span', 'sp-panel__version', `v${version}`));

  const search = el('div', 'sp-panel-dock__search');
  const searchIcon = el('span', 'sp-panel-dock__search-icon');
  searchIcon.setAttribute('aria-hidden', 'true');
  searchIcon.innerHTML = getIconSvg('search');
  searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.className = 'sp-panel-dock__search-input';
  searchInput.placeholder = t('panel.searchPlaceholder');
  searchInput.setAttribute('aria-label', t('panel.search'));
  searchInput.setAttribute('autocomplete', 'off');
  searchInput.setAttribute('spellcheck', 'false');
  searchInput.setAttribute('role', 'combobox');
  searchInput.setAttribute('aria-autocomplete', 'list');
  searchInput.setAttribute('aria-expanded', 'false');
  searchInput.setAttribute('aria-controls', 'sp-settings-search-results');
  searchInput.dataset.spSearch = '';
  searchClear = el('button', 'sp-panel-dock__search-clear', '×');
  searchClear.type = 'button';
  searchClear.setAttribute('aria-label', t('panel.searchClear'));
  searchClear.dataset.spSearchClear = '';
  searchClear.hidden = true;
  searchInput.addEventListener('input', () => {
    searchClear.hidden = !searchInput.value;
    updateSearchResults();
  });
  searchInput.addEventListener('keydown', onSearchKeydown);
  searchInput.addEventListener('focus', () => {
    if (searchInput.value) updateSearchResults();
  });
  searchInput.addEventListener('blur', () => {
    window.setTimeout(() => {
      if (document.activeElement !== searchInput) hideSearchResults();
    }, 120);
  });
  search.append(searchIcon, searchInput, searchClear);

  searchResultsEl = el('div', 'sp-panel-dock__results');
  searchResultsEl.id = 'sp-settings-search-results';
  searchResultsEl.setAttribute('role', 'listbox');
  searchResultsEl.setAttribute('aria-label', t('panel.searchResults'));
  searchResultsEl.hidden = true;
  searchResultsEl.addEventListener('mousedown', (event) => {
    if (event.target.closest('[data-sp-result]')) event.preventDefault();
  });
  searchResultsEl.addEventListener('click', (event) => {
    const option = event.target.closest('[data-sp-result]');
    if (!option) return;
    jumpToResult(Number(option.dataset.spResult));
  });
  searchResultsEl.addEventListener('mousemove', (event) => {
    const option = event.target.closest('[data-sp-result]');
    if (!option) return;
    setActiveResult(Number(option.dataset.spResult));
  });

  const close = el('button', 'sp-panel__close sp-panel-dock__close', '×');
  close.type = 'button';
  close.dataset.sp = 'close';
  close.setAttribute('aria-label', t('common.close'));

  header.append(brand, search, close, searchResultsEl);
  return header;
}

function buildRail() {
  railEl.replaceChildren();
  const groups = [
    ['settings', t('panel.groupSettings')],
    ['system', t('panel.groupSystem')],
  ];
  for (const [group, label] of groups) {
    const groupPages = [...pages.values()].filter(
      (page) => (page.group === 'system' ? 'system' : 'settings') === group,
    );
    if (!groupPages.length) continue;
    railEl.appendChild(el('div', 'sp-panel-dock__rail-group', label));
    for (const page of groupPages) {
      const item = el('button', 'sp-panel-dock__rail-item');
      item.type = 'button';
      item.dataset.spPageId = page.id;
      item.setAttribute('aria-controls', `sp-settings-page-${page.id}`);
      item.setAttribute('aria-current', String(page.id === activePageId));
      item.tabIndex = page.id === activePageId ? 0 : -1;
      item.title = page.descKey ? `${t(page.titleKey)} — ${t(page.descKey)}` : t(page.titleKey);
      if (page.icon && getIconSvg(page.icon)) {
        const icon = el('span', 'sp-panel-dock__rail-icon');
        icon.setAttribute('aria-hidden', 'true');
        icon.innerHTML = getIconSvg(page.icon);
        item.appendChild(icon);
      }
      item.appendChild(el('span', 'sp-panel-dock__rail-label', t(page.titleKey)));
      if (page.id === 'cache') {
        const badge = el('span', 'sp-panel__tab-badge');
        badge.dataset.spCacheTabBadge = '';
        item.appendChild(badge);
      }
      item.addEventListener('click', () => switchPanelPage(page.id));
      item.addEventListener('keydown', onRailKeydown);
      railEl.appendChild(item);
    }
  }
}

function buildFooter() {
  const footer = el('footer', 'sp-panel__footer sp-panel-dock__footer');
  statusEl = el('div', 'sp-panel-dock__status');
  statusEl.setAttribute('aria-live', 'polite');

  const actions = el('div', 'sp-panel__footer-actions');
  const resetButton = el('button', 'sp-button sp-button--danger', t('common.reset'));
  resetButton.type = 'button';
  resetButton.dataset.sp = 'reset';
  resetButton.style.marginRight = 'auto';
  const cancelButton = el('button', 'sp-button sp-button--ghost', t('common.cancel'));
  cancelButton.type = 'button';
  cancelButton.dataset.sp = 'close';
  saveButton = el('button', 'sp-button', t('common.save'));
  saveButton.type = 'button';
  saveButton.dataset.sp = 'save';
  actions.append(resetButton, cancelButton, saveButton);
  footer.append(statusEl, actions);
  return footer;
}

function buildPreview() {
  previewEl = el('div', 'sp-panel__preview');
  const bar = el('div', 'sp-panel__preview-head');
  bar.appendChild(el('span', 'sp-panel__preview-title', t('panel.previewTitle')));
  const hint = el('span', 'sp-panel__preview-hint', t('panel.previewHint'));
  hint.title = t('panel.previewHint');
  bar.appendChild(hint);
  previewToggle = el('button', 'sp-panel__preview-collapse');
  previewToggle.type = 'button';
  previewToggle.dataset.sp = 'preview-collapse';
  bar.appendChild(previewToggle);
  previewBodyEl = el('div', 'sp-panel__preview-body');
  previewBodyEl.id = 'sp-settings-preview-body';
  previewToggle.setAttribute('aria-controls', previewBodyEl.id);
  previewEl.append(bar, previewBodyEl);
  previewEl.hidden = true;
  previewCollapsed = readStored(SETTINGS_PREVIEW_KEY, false) === true;
  applyPreviewState();
  return previewEl;
}

function applyPreviewState() {
  if (!previewEl || !previewToggle) return;
  previewEl.classList.toggle('is-collapsed', previewCollapsed);
  previewToggle.innerHTML = getIconSvg(previewCollapsed ? 'chevronDown' : 'chevronUp');
  previewToggle.setAttribute('aria-expanded', String(!previewCollapsed));
  const label = t(previewCollapsed ? 'panel.previewExpand' : 'panel.previewCollapse');
  previewToggle.title = label;
  previewToggle.setAttribute('aria-label', label);
}

function togglePreviewCollapsed() {
  previewCollapsed = !previewCollapsed;
  writeStored(SETTINGS_PREVIEW_KEY, previewCollapsed);
  applyPreviewState();
}

function renderPreview() {
  if (!previewEl || !previewBodyEl) return;
  const id = pages.get(activePageId)?.preview;
  if (!id || !draft) {
    previewEl.hidden = true;
    unmountPreview();
    return;
  }
  previewEl.hidden = false;
  if (previewModule?.id !== id) {
    unmountPreview();
    const board = getPreview(id);
    if (board) {
      previewModule = { id, ...board };
      board.node.setAttribute('aria-hidden', 'true');
      previewBodyEl.appendChild(board.node);
    }
  }
  previewModule?.update(draft);
  applyPreviewState();
}

function unmountPreview() {
  previewModule = null;
  previewBodyEl?.replaceChildren();
}

function onPreviewPoint(event) {
  const node = event.target?.closest?.('[data-sp-preview]');
  if (!node) return;
  const key = node.dataset.spPreview || null;
  previewModule?.highlight(key);
  syncLiveSpotlight(key);
}

function onPreviewLeave(event) {
  const node = event.target?.closest?.('[data-sp-preview]');
  if (!node) return;
  const next = event.relatedTarget?.closest?.('[data-sp-preview]');
  if (next === node) return;
  previewModule?.highlight(null);
  syncLiveSpotlight(next?.dataset.spPreview ?? null);
}

/**
 * Highlight the matching block on the real Steam page. The full-screen dock
 * covers the page, so there is nothing to show (and no page scroll is
 * allowed) in that mode.
 */
function syncLiveSpotlight(key) {
  if (!panelOpen || !key || isFullDock(window.innerWidth)) {
    clearLiveSpotlight();
    return;
  }
  showLiveSpotlight(activePageId, key);
}

function buildDock() {
  dockRoot = el('div', 'sp-panel-dock');
  dockRoot.id = 'sp-settings-dock';
  dockRoot.hidden = true;

  panelEl = el('div', 'sp-panel sp-panel-dock__panel');
  panelEl.setAttribute('role', 'complementary');
  panelEl.setAttribute('aria-label', t('menu.settings'));

  const resizer = el('div', 'sp-panel-dock__resizer');
  resizer.setAttribute('role', 'separator');
  resizer.setAttribute('aria-orientation', 'vertical');
  resizer.setAttribute('aria-label', t('panel.resize'));
  resizer.setAttribute('aria-valuemin', String(DOCK_MIN));
  resizer.setAttribute('aria-valuemax', String(DOCK_MAX));
  resizer.tabIndex = 0;
  resizer.addEventListener('pointerdown', onResizeStart);
  resizer.addEventListener('keydown', onResizerKeydown);

  const main = el('div', 'sp-panel-dock__main');
  railEl = el('nav', 'sp-panel-dock__rail');
  railEl.setAttribute('aria-label', t('menu.settings'));
  buildRail();

  const content = el('div', 'sp-panel-dock__content');
  const head = el('div', 'sp-panel-dock__head');
  headTitleEl = el('h2', 'sp-panel-dock__title');
  chipsEl = el('div', 'sp-panel-dock__chips');
  head.append(headTitleEl, chipsEl);

  const pagesEl = el('div', 'sp-panel__body sp-panel-dock__pages');
  for (const id of pages.keys()) {
    const section = el('section', 'sp-panel-dock__page');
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
  const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
  if (!keys.includes(event.key) || !railEl) return;
  const items = toArray(railEl.querySelectorAll('button[data-sp-page-id]'));
  if (!items.length) return;
  event.preventDefault();
  const index = items.indexOf(event.currentTarget);
  let next = index;
  if (event.key === 'ArrowDown') next = (index + 1) % items.length;
  if (event.key === 'ArrowUp') next = (index - 1 + items.length) % items.length;
  if (event.key === 'Home') next = 0;
  if (event.key === 'End') next = items.length - 1;
  switchPanelPage(items[next].dataset.spPageId);
}

export function switchPanelPage(id) {
  if (!panelOpen || !draft || !pages.has(id)) return;
  clearLiveSpotlight();
  activePageId = id;
  writeStored(SETTINGS_TAB_KEY, id);
  renderContent();
  railEl?.querySelector(`button[data-sp-page-id="${id}"]`)?.focus({ preventScroll: true });
}

function updateHead() {
  const page = pages.get(activePageId);
  headTitleEl.textContent = page ? t(page.titleKey) : '';
  chipsEl.replaceChildren();
  if (!page || page.group === 'system') return;
  if (page.livePreview !== false) chipsEl.appendChild(chip(t('panel.livePreview'), 'live'));
  if (page.saveReason) {
    const saveChip = chip(t('panel.appliesOnSave'), 'save');
    saveChip.title = t(page.saveReason);
    chipsEl.appendChild(saveChip);
  }
}

function updateRailState() {
  if (!railEl) return;
  eachNode(railEl.querySelectorAll('button[data-sp-page-id]'), (item) => {
    const current = item.dataset.spPageId === activePageId;
    item.setAttribute('aria-current', String(current));
    item.tabIndex = current ? 0 : -1;
  });
}

function updateFooter() {
  if (!statusEl || !draft || !baseline) return;
  const count = countLeafChanges(draft, baseline);
  statusEl.textContent = count
    ? t('panel.unsavedChanges', { count })
    : t('panel.noChanges');
  statusEl.classList.toggle('is-dirty', count > 0);
  if (saveButton) saveButton.disabled = count === 0;
}

function ensurePage(id) {
  if (!dockRoot || !draft || !id) return;
  const section = dockRoot.querySelector(`[data-sp-page="${id}"]`);
  const page = pages.get(id);
  if (!section || !page || section.dataset.spBuilt) return;
  section.replaceChildren();
  page.renderInto(section, draft);
  section.dataset.spBuilt = '1';
  refreshSegmented(section);
  if (id === 'cache') paintCachePane(dockRoot);
}

function rebuildBuiltPages() {
  if (!dockRoot) return;
  clearLiveSpotlight();
  eachNode(dockRoot.querySelectorAll('[data-sp-page]'), (section) => {
    if (!section.dataset.spBuilt) return;
    delete section.dataset.spBuilt;
    section.replaceChildren();
  });
  buildAllPages();
}

const SEARCH_INDEX_BUDGET_MS = 50;

/**
 * Render every page into its pane so the search index can see the whole
 * panel, and index the marked controls when that stays inside the open
 * budget; slower opens build the index on first search instead.
 */
function buildAllPages() {
  if (!dockRoot) return;
  const started = performance.now();
  resetFindCounter();
  eachNode(dockRoot.querySelectorAll('[data-sp-page]'), (section) => {
    ensurePage(section.dataset.spPage);
  });
  const cost = performance.now() - started;
  if (cost > SEARCH_INDEX_BUDGET_MS) {
    searchIndex = null;
  } else {
    buildSearchIndex();
  }
  logInfo('settings', 'built settings pages', {
    ms: Math.round(cost),
    entries: searchIndex ? searchIndex.length : 'lazy',
  });
}

function buildSearchIndex() {
  searchIndex = [];
  if (!dockRoot) return;
  eachNode(dockRoot.querySelectorAll('[data-sp-page]'), (section) => {
    const page = pages.get(section.dataset.spPage);
    if (!page) return;
    const pageTitle = t(page.titleKey);
    eachNode(section.querySelectorAll('[data-sp-find]'), (node) => {
      const label = node.dataset.spLabel;
      if (!label) return;
      const hint = node.querySelector('.sp-hint');
      const sectionTitle = node
        .closest('.sp-panel__section')
        ?.querySelector('.sp-panel__section-title');
      searchIndex.push({
        label,
        hint: hint ? hint.textContent.trim() : '',
        section: sectionTitle ? sectionTitle.textContent.trim() : '',
        pageTitle,
        pageId: page.id,
        node,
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
  eachNode(dockRoot.querySelectorAll('[data-sp-page]'), (section) => {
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
    if (section === 'language' || section === 'toasts') {
      emit('settings:language', language);
    }
  }
}

function applyPreviewNow() {
  if (!panelOpen || !draft || !baseline) return;
  const safe = applySafePreview(draft, baseline);
  setSettingsPreview(safe);
  const changed = changedSections(safe, lastApplied);
  const languageChanged = safe.language !== lastApplied?.language;
  lastApplied = safe;
  if (languageChanged) {
    configureLocale(safe.language);
    queueRelabel();
  }
  emitSections(changed, safe.language);
  previewModule?.update(draft);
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
  panelEl?.setAttribute('aria-label', t('menu.settings'));
  railEl?.setAttribute('aria-label', t('menu.settings'));
  buildRail();
  const resizer = dockRoot.querySelector('.sp-panel-dock__resizer');
  resizer?.setAttribute('aria-label', t('panel.resize'));
  const close = dockRoot.querySelector('.sp-panel-dock__close');
  close?.setAttribute('aria-label', t('common.close'));
  if (searchInput) {
    searchInput.placeholder = t('panel.searchPlaceholder');
    searchInput.setAttribute('aria-label', t('panel.search'));
  }
  searchClear?.setAttribute('aria-label', t('panel.searchClear'));
  searchResultsEl?.setAttribute('aria-label', t('panel.searchResults'));
  const previewTitle = dockRoot.querySelector('.sp-panel__preview-title');
  if (previewTitle) previewTitle.textContent = t('panel.previewTitle');
  const previewHint = dockRoot.querySelector('.sp-panel__preview-hint');
  if (previewHint) {
    previewHint.textContent = t('panel.previewHint');
    previewHint.title = t('panel.previewHint');
  }
  applyPreviewVisibility();
  const reset = dockRoot.querySelector('[data-sp="reset"]');
  if (reset) reset.textContent = t('common.reset');
  const cancel = dockRoot.querySelector('[data-sp="close"].sp-button');
  if (cancel) cancel.textContent = t('common.cancel');
  if (saveButton) saveButton.textContent = t('common.save');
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
      if (searchInput?.value) updateSearchResults();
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
  const languageChanged = next.language !== lastApplied?.language;
  if (languageChanged) {
    configureLocale(next.language);
    queueRelabel();
  }
  rebuildBuiltPages();
  updateFooter();
  schedulePreview();
}

function onDockClick(event) {
  if (event.target.closest?.('[data-sp-search-clear]')) {
    clearSearch();
    return;
  }
  const action = event.target.closest?.('[data-sp]')?.dataset.sp;
  if (action === 'preview-collapse') {
    togglePreviewCollapsed();
    return;
  }
  if (action === 'close') {
    closeDock({ restore: true });
    return;
  }
  if (action === 'save') {
    saveDock();
    return;
  }
  if (action === 'reset') {
    void resetDock();
    return;
  }
  if (action === 'cache-list-toggle') {
    event.preventDefault();
    const toggle = event.target.closest('[data-sp="cache-list-toggle"]');
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    const list = dockRoot.querySelector('[data-sp-cache-list]');
    if (list) list.hidden = expanded;
    return;
  }
  if (action === 'cache-remove') {
    event.preventDefault();
    const button = event.target.closest('[data-sp="cache-remove"]');
    paintCachePane(dockRoot, { removeKey: button.dataset.spCacheKey });
  }
}

function onDraftMutated(event) {
  if (!panelOpen || !draft) return;
  if (event.target.closest?.('[data-sp-search]')) return;
  updateFooter();
  schedulePreview();
}

function clearSearch() {
  if (!searchInput) return;
  searchInput.value = '';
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
  searchInput?.setAttribute('aria-expanded', 'false');
  searchInput?.removeAttribute('aria-activedescendant');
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
  searchInput.setAttribute('aria-expanded', 'true');

  if (!searchMatches.length) {
    const empty = el('div', 'sp-panel-dock__results-empty');
    empty.appendChild(el('div', 'sp-panel-dock__result-label', t('panel.searchEmpty')));
    empty.appendChild(el('p', 'sp-panel-dock__results-empty-hint', t('panel.searchEmptyHint')));
    const clear = el('button', 'sp-button sp-button--ghost', t('panel.searchClear'));
    clear.type = 'button';
    clear.dataset.spSearchClear = '';
    empty.appendChild(clear);
    searchResultsEl.appendChild(empty);
    searchInput.removeAttribute('aria-activedescendant');
    return;
  }

  searchMatches.forEach((entry, index) => {
    const option = el('button', 'sp-panel-dock__result');
    option.type = 'button';
    option.id = `sp-settings-result-${index}`;
    option.dataset.spResult = String(index);
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', String(index === activeResult));
    if (index === activeResult) option.classList.add('is-active');
    const text = el('span', 'sp-panel-dock__result-text');
    text.appendChild(el('span', 'sp-panel-dock__result-label', entry.label));
    const crumb = [entry.pageTitle, entry.section].filter(Boolean).join(' › ');
    if (crumb) text.appendChild(el('span', 'sp-panel-dock__result-crumb', crumb));
    option.appendChild(text);
    if (entry.hint) option.appendChild(el('span', 'sp-panel-dock__result-hint', entry.hint));
    searchResultsEl.appendChild(option);
  });
  searchInput.setAttribute('aria-activedescendant', `sp-settings-result-${activeResult}`);
}

function setActiveResult(index) {
  if (!searchResultsEl || !searchMatches.length) return;
  const next = Math.min(searchMatches.length - 1, Math.max(0, index));
  if (next === activeResult) return;
  activeResult = next;
  eachNode(searchResultsEl.querySelectorAll('[data-sp-result]'), (option) => {
    const current = Number(option.dataset.spResult) === next;
    option.classList.toggle('is-active', current);
    option.setAttribute('aria-selected', String(current));
    if (current) option.scrollIntoView({ block: 'nearest' });
  });
  searchInput?.setAttribute('aria-activedescendant', `sp-settings-result-${next}`);
}

function onSearchKeydown(event) {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    if (!searchResultsEl || searchResultsEl.hidden || !searchMatches.length) return;
    event.preventDefault();
    event.stopPropagation();
    const step = event.key === 'ArrowDown' ? 1 : -1;
    setActiveResult((activeResult + step + searchMatches.length) % searchMatches.length);
    return;
  }
  if (event.key === 'Enter') {
    if (!searchResultsEl || searchResultsEl.hidden || activeResult < 0) return;
    event.preventDefault();
    event.stopPropagation();
    jumpToResult(activeResult);
    return;
  }
  if (event.key === 'Escape' && searchInput?.value) {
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
  node.scrollIntoView({ block: 'center' });
  const focusable = node.querySelector('input, select, textarea, button, a[href]');
  if (focusable) focusable.focus({ preventScroll: true });
  node.classList.remove('is-found');
  void node.offsetWidth;
  node.classList.add('is-found');
  window.setTimeout(() => node.classList.remove('is-found'), 1200);
}

function onWindowKeydown(event) {
  if (!panelOpen || !dockRoot) return;
  const inside = dockRoot.contains(document.activeElement) || document.activeElement === document.body;
  if (!inside) return;
  if (event.key === 'Escape') {
    if (searchInput && searchInput.value) {
      event.preventDefault();
      clearSearch();
      return;
    }
    event.preventDefault();
    closeDock({ restore: true });
    return;
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput?.focus();
    searchInput?.select();
  }
}

function applyGeometry() {
  if (!dockRoot || !panelEl) return;
  const viewport = window.innerWidth;
  const width = clampDockWidth(wantedWidth, viewport);
  const full = isFullDock(viewport);
  panelEl.style.width = full ? '100%' : `${width}px`;
  document.documentElement.style.setProperty('--sp-settings-panel', `${width}px`);
  document.documentElement.style.setProperty('--sp-settings-dock', `${dockOffset(width, viewport)}px`);
  dockRoot.classList.toggle('is-full', full);
  dockRoot.classList.toggle('is-compact', isCompactDock(width, viewport));
  const resizer = dockRoot.querySelector('.sp-panel-dock__resizer');
  if (resizer) {
    resizer.setAttribute('aria-valuenow', String(width));
    resizer.tabIndex = full ? -1 : 0;
  }
}

function onWindowResize() {
  if (!panelOpen) return;
  if (isFullDock(window.innerWidth)) clearLiveSpotlight();
  document.documentElement.classList.toggle('sp-settings-full', isFullDock(window.innerWidth));
  applyGeometry();
}

function onResizeStart(event) {
  if (!panelOpen || isFullDock(window.innerWidth)) return;
  event.preventDefault();
  dragging = {
    startX: event.clientX,
    startWidth: clampDockWidth(wantedWidth, window.innerWidth),
  };
  document.documentElement.classList.add('sp-settings-resizing');
  window.addEventListener('pointermove', onResizeMove);
  window.addEventListener('pointerup', onResizeEnd, { once: true });
  window.addEventListener('pointercancel', onResizeEnd, { once: true });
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
  window.removeEventListener('pointermove', onResizeMove);
  window.removeEventListener('pointerup', onResizeEnd);
  window.removeEventListener('pointercancel', onResizeEnd);
  document.documentElement.classList.remove('sp-settings-resizing');
  writeStored(SETTINGS_DOCK_KEY, wantedWidth);
  applyGeometry();
}

function onResizerKeydown(event) {
  if (!panelOpen) return;
  const step = event.shiftKey ? 48 : 16;
  let next = wantedWidth;
  if (event.key === 'ArrowLeft') next += step;
  else if (event.key === 'ArrowRight') next -= step;
  else if (event.key === 'Home') next = DOCK_MIN;
  else if (event.key === 'End') next = DOCK_MAX;
  else return;
  event.preventDefault();
  wantedWidth = Math.min(DOCK_MAX, Math.max(DOCK_MIN, Math.round(next)));
  writeStored(SETTINGS_DOCK_KEY, wantedWidth);
  applyGeometry();
}

async function resetDock() {
  const confirmed = await confirmDialog({
    title: t('common.reset'),
    message: t('reset.confirm'),
    confirmLabel: t('common.reset'),
  });
  if (!confirmed || !panelOpen || !draft) return;
  replaceDraft(getDefaults());
  rebuildBuiltPages();
  updateFooter();
  applyPreviewNow();
}

function saveDock() {
  if (!draft) return;
  const previousTarget = baseline?.translation?.targetLanguage;
  ownSave = true;
  endSettingsPreview();
  const saved = saveSettings(clone(draft));
  ownSave = false;
  baseline = clone(saved);
  configureLocale(saved.language);
  emit('settings:language', saved.language);
  for (const event of Object.values(SECTION_EVENTS)) emit(event);
  if (saved.translation.targetLanguage !== previousTarget) {
    clearTranslationCache();
    showToast({
      type: 'success',
      title: t('toast.saved'),
      message: t('toast.cacheCleared'),
    });
  } else {
    showToast({ type: 'success', title: t('toast.saved') });
  }
  closeDock({ restore: false });
}

function restoreFocus() {
  const target = previousFocus;
  previousFocus = null;
  if (target && target.isConnected && typeof target.focus === 'function') {
    target.focus({ preventScroll: true });
  }
}

function restorePreview(connected) {
  const sections = lastApplied && baseline ? changedSections(lastApplied, baseline) : [];
  const language = baseline?.language;
  endSettingsPreview();
  if (language) configureLocale(language);
  if (connected) emitSections(sections, language);
}

export function togglePanel(force) {
  const open = typeof force === 'boolean' ? force : !panelOpen;
  if (open === panelOpen) return;
  if (open) openDock();
  else closeDock({ restore: true });
}

function installWindowListeners() {
  window.addEventListener('resize', onWindowResize);
  window.addEventListener('keydown', onWindowKeydown);
}

function removeWindowListeners() {
  window.removeEventListener('resize', onWindowResize);
  window.removeEventListener('keydown', onWindowKeydown);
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
  dockRoot.addEventListener('click', onDockClick);
  dockRoot.addEventListener('click', onDraftMutated);
  dockRoot.addEventListener('change', onDraftMutated);
  dockRoot.addEventListener('input', onDraftMutated);
  dockRoot.addEventListener('pointerover', onPreviewPoint);
  dockRoot.addEventListener('pointerout', onPreviewLeave);
  dockRoot.addEventListener('focusin', onPreviewPoint);
  dockRoot.addEventListener('focusout', onPreviewLeave);
  panelOpen = true;
  dockRoot.hidden = false;
  installWindowListeners();
  unsubscribeSaved = onSettingsSaved(handleSettingsSaved);
  updateTriggerState(true);
  document.documentElement.classList.add('sp-settings-docked');
  document.documentElement.classList.toggle('sp-settings-full', isFullDock(window.innerWidth));
  applyGeometry();
  buildAllPages();
  renderContent();
  window.setTimeout(() => {
    if (!panelOpen || !dockRoot) return;
    dockRoot.classList.add('is-open');
    railEl?.querySelector('button[aria-current="true"]')?.focus({ preventScroll: true });
  }, 20);
}

function closeDock({ restore = true } = {}) {
  if (!panelOpen) return;
  clearLiveSpotlight();
  const root = dockRoot;
  const connected = !!root?.isConnected;
  if (restore) restorePreview(connected);
  panelOpen = false;
  removeWindowListeners();
  unsubscribeSaved?.();
  unsubscribeSaved = null;
  updateTriggerState(false);
  window.clearTimeout(previewTimer);
  previewTimer = 0;
  document.documentElement.classList.remove(
    'sp-settings-docked',
    'sp-settings-full',
    'sp-settings-resizing',
  );
  document.documentElement.style.removeProperty('--sp-settings-dock');
  document.documentElement.style.removeProperty('--sp-settings-panel');
  restoreFocus();
  draft = null;
  baseline = null;
  lastApplied = null;
  if (root && connected) {
    root.classList.remove('is-open');
    closeTimer = window.setTimeout(() => {
      root.remove();
      if (dockRoot === root) dockRoot = null;
      closeTimer = 0;
    }, 280);
  } else {
    if (dockRoot === root) dockRoot = null;
  }
}

/**
 * Re-read persisted settings into the open panel draft and repaint every
 * built page. Used after an external change (backup import) that bypasses
 * the footer Save flow.
 */
export function refreshPanelDraft() {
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
