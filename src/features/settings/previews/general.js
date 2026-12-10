import { LOCALE_NATIVE_NAMES, getLocale, t } from '../../../i18n/index.js';
import { el } from '../../../utils/dom.js';

const TOAST_CORNERS = {
  'bottom-right': { top: 'auto', right: '8px', bottom: '8px', left: 'auto' },
  'bottom-left': { top: 'auto', right: 'auto', bottom: '8px', left: '8px' },
  'top-right': { top: '8px', right: '8px', bottom: 'auto', left: 'auto' },
  'top-left': { top: '8px', right: 'auto', bottom: 'auto', left: '8px' },
};

/**
 * Decorative sample of the Steam page with the settings entry, the panel
 * language labels and a toast in the draft corner.
 */
export function createGeneralPreview() {
  const node = el('div', 'sp-preview sp-preview--general');
  const stage = el('div', 'sp-preview__stage');

  const store = el('div', 'sp-preview__store');
  const bar = el('div', 'sp-preview__store-bar');
  bar.appendChild(el('span', 'sp-preview__store-brand'));
  const nav = el('span', 'sp-preview__store-nav');
  nav.append(el('i'), el('i'), el('i'));
  bar.appendChild(nav);
  bar.appendChild(el('span', 'sp-preview__store-account'));
  const dropdown = el('div', 'sp-preview__dropdown');
  const menuItem = el('div', 'sp-preview__menu-item');
  menuItem.appendChild(el('span', 'sp-preview__menu-dot'));
  const menuText = el('span', '', t('menu.settings'));
  menuItem.appendChild(menuText);
  dropdown.appendChild(menuItem);
  store.append(bar, dropdown);

  const panel = el('div', 'sp-preview__panel');
  const rail = el('div', 'sp-preview__rail');
  rail.append(el('i', 'is-active'), el('i'), el('i'), el('i'));
  const panelBody = el('div', 'sp-preview__panel-body');
  const languageLabel = el('span', 'sp-preview__label', t('general.language'));
  const languageValue = el('span', 'sp-preview__select');
  panelBody.append(languageLabel, languageValue);
  panel.append(rail, panelBody);

  const toast = el('div', 'sp-preview__toast');
  const toastHead = el('div', 'sp-preview__toast-head');
  toastHead.appendChild(el('span', 'sp-preview__toast-icon'));
  const toastTitle = el('span', 'sp-preview__toast-title', t('toast.saved'));
  const toastState = el('span', 'sp-preview__toast-state');
  toastHead.append(toastTitle, toastState);
  const toastBar = el('span', 'sp-preview__toast-bar');
  toastBar.appendChild(el('i'));
  toast.append(toastHead, toastBar);

  stage.append(store, panel, toast);
  node.appendChild(stage);

  const targets = new Map([
    ['language', [panel]],
    ['toast', [toast]],
  ]);

  function update(draft) {
    const locale = draft.language === 'auto' ? getLocale() : draft.language;
    languageValue.textContent = LOCALE_NATIVE_NAMES[locale] || locale;
    languageLabel.textContent = t('general.language');
    menuText.textContent = t('menu.settings');
    toastTitle.textContent = t('toast.saved');
    toastState.textContent = draft.toasts.enabled === false ? t('common.off') : t('common.on');
    toast.classList.toggle('is-off', draft.toasts.enabled === false);

    const corner = TOAST_CORNERS[draft.toasts.position] || TOAST_CORNERS['bottom-right'];
    for (const [property, value] of Object.entries(corner)) toast.style[property] = value;

    const duration = Number(draft.toasts.duration) || 0;
    const fill = toastBar.firstElementChild;
    toastBar.hidden = duration <= 0;
    toast.classList.toggle('is-sticky', duration <= 0);
    fill.style.animation = 'none';
    void fill.offsetWidth;
    fill.style.animation = '';
    fill.style.animationDuration = `${duration}ms`;
  }

  function highlight(key) {
    for (const [name, parts] of targets) {
      for (const part of parts) part.classList.toggle('is-highlighted', name === key);
    }
  }

  return { node, update, highlight };
}
