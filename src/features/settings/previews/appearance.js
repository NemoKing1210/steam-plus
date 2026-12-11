import { t } from '../../../i18n/index.js';
import { el } from '../../../utils/dom.js';
import { derivePalette, TOKEN_NAMES } from '../../appearance/palette.js';
import { resolveFont } from '../../appearance/config.js';
import { nightActive, nightLayers } from '../../appearance/night.js';
import { applyHighlight } from './highlight.js';

function pageTheme() {
  try {
    const match = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(
      getComputedStyle(document.documentElement).backgroundColor || '',
    );
    if (!match) return 'dark';
    const luma = (0.299 * Number(match[1]) + 0.587 * Number(match[2]) + 0.114 * Number(match[3])) / 255;
    return luma > 0.6 ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function buildLine(width) {
  const line = el('span', 'sp-preview__line');
  line.style.width = width;
  return line;
}

/**
 * Decorative miniature of the store, a purchase card, a review card and the
 * dock, colored from the draft palette and covered by the night layers.
 */
export function createAppearancePreview() {
  const node = el('div', 'sp-preview sp-preview--appearance');
  node.setAttribute('aria-hidden', 'true');

  const stage = el('div', 'sp-preview__stage');
  const storeLabel = el('span', 'sp-preview__appearance-store-label');
  const storeBar = el('div', 'sp-preview__store-bar sp-preview__appearance-bar');
  const nav = el('span', 'sp-preview__store-nav');
  nav.append(el('i'), el('i'), el('i'));
  storeBar.append(el('span', 'sp-preview__store-brand'), nav, el('span', 'sp-preview__store-account'));
  const store = el('div', 'sp-preview__appearance-store');
  store.append(storeBar, storeLabel);

  const cards = el('div', 'sp-preview__appearance-cards');
  const purchase = el('div', 'sp-preview__appearance-card');
  const purchaseHead = el('div', 'sp-preview__appearance-head');
  const purchaseTitle = el('span', 'sp-preview__appearance-title');
  const price = el('span', 'sp-preview__appearance-price', '-50%');
  purchaseHead.append(purchaseTitle, price);
  const purchaseButton = el('span', 'sp-preview__appearance-btn');
  const purchaseMeta = el('span', 'sp-preview__appearance-meta');
  purchaseMeta.append(buildLine('64%'), buildLine('42%'));
  purchase.append(purchaseHead, purchaseButton, purchaseMeta);

  const review = el('div', 'sp-preview__appearance-card');
  const reviewHead = el('div', 'sp-preview__appearance-head');
  const reviewTitle = el('span', 'sp-preview__appearance-title');
  const thumb = el('span', 'sp-preview__appearance-thumb');
  reviewHead.append(reviewTitle, thumb);
  const reviewMeta = el('span', 'sp-preview__appearance-meta');
  reviewMeta.append(buildLine('88%'), buildLine('70%'), buildLine('54%'));
  review.append(reviewHead, reviewMeta);
  cards.append(purchase, review);

  const dock = el('div', 'sp-preview__panel sp-preview__appearance-dock');
  const rail = el('div', 'sp-preview__rail');
  rail.append(el('i', 'is-active'), el('i'), el('i'));
  const dockBody = el('div', 'sp-preview__panel-body');
  const dockLabel = el('span', 'sp-preview__label');
  const dockSelect = el('span', 'sp-preview__select');
  const dockField = el('span', 'sp-preview__appearance-field');
  dockBody.append(dockLabel, dockSelect, dockField);
  dock.append(rail, dockBody);

  const body = el('div', 'sp-preview__appearance-body');
  body.append(store, cards);

  const dimLayer = el('span', 'sp-preview__appearance-layer');
  const blueLayer = el('span', 'sp-preview__appearance-layer');
  const offNote = el('span', 'sp-preview__note sp-preview__appearance-tag');
  const nightTag = el('span', 'sp-preview__appearance-night');

  stage.append(body, dock, dimLayer, blueLayer, offNote, nightTag);
  node.appendChild(stage);

  const targets = new Map([
    ['enabled', [stage, offNote]],
    ['theme', [stage]],
    ['siteSkin', [storeBar]],
    ['accent', [purchaseButton, dockSelect, dockField]],
    ['background', [stage]],
    ['backgroundCustom', [stage]],
    ['font', [storeLabel, dock]],
    ['fontCustom', [storeLabel, dock]],
    ['siteFont', [storeLabel]],
    ['glass', [dock]],
    ['reduceMotion', [purchaseButton]],
    ['dim', [dimLayer]],
    ['blueLight', [blueLayer]],
    ['nightSchedule', [nightTag]],
    ['nightFrom', [nightTag]],
    ['nightTo', [nightTag]],
  ]);

  function paintLayer(layer, value) {
    layer.hidden = !value;
    if (!value) return;
    layer.style.backgroundColor = value.color;
    layer.style.opacity = String(value.opacity);
  }

  function update(draft) {
    const a = draft.appearance || {};
    const theme = a.theme === 'light' || a.theme === 'dark' ? a.theme : pageTheme();
    const palette = derivePalette({
      theme,
      accent: a.accent,
      background: a.background,
      backgroundCustom: a.backgroundCustom,
    });
    for (const [role, name] of Object.entries(TOKEN_NAMES)) {
      const value = palette[role];
      if (value == null || value === '') continue;
      node.style.setProperty(`--sp-${name}`, String(value));
    }
    node.style.setProperty('--sp-font', resolveFont(a.font, a.fontCustom));

    const enabled = a.enabled !== false;
    node.classList.toggle('is-off', !enabled);
    node.classList.toggle('is-glass', a.glass === true);
    node.classList.toggle('is-still', a.reduceMotion === true);
    node.classList.toggle('is-skinned', a.siteSkin === true);
    node.classList.toggle('is-site-font', a.siteFont === true);

    storeLabel.textContent = t('appearance.demoStore');
    purchaseTitle.textContent = t('appearance.demoPurchase');
    purchaseButton.textContent = t('appearance.demoButton');
    reviewTitle.textContent = t('appearance.demoReview');
    offNote.textContent = t('appearance.demoOff');
    nightTag.textContent = t('appearance.demoNight');
    offNote.hidden = enabled;

    const layers = nightLayers({ dim: a.dim, blueLight: a.blueLight });
    const active = enabled && nightActive({
      schedule: a.nightSchedule,
      from: a.nightFrom,
      to: a.nightTo,
      systemDark: theme === 'dark',
    });
    const visible = active && Boolean(layers.dim || layers.blueLight);
    node.classList.toggle('is-night', visible);
    nightTag.hidden = !visible;
    paintLayer(dimLayer, visible ? layers.dim : null);
    paintLayer(blueLayer, visible ? layers.blueLight : null);
  }

  const highlight = (key) => applyHighlight(targets, key);

  return { node, update, highlight };
}
