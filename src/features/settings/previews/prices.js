import { t } from '../../../i18n/index.js';
import { el } from '../../../utils/dom.js';
import { getRegion } from '../../prices/regions.js';
import { applyHighlight } from './highlight.js';

const HOME = {
  cc: 'US',
  usd: 59.99,
  final: '$59.99',
  original: '$69.99',
  discount: 14,
  converted: '≈ 55.20 €',
  save: null,
};

const SAMPLES = [
  {
    cc: 'DE',
    usd: 55.2,
    final: '55,20 €',
    original: '69,99 €',
    discount: 21,
    converted: '≈ $59.99',
    save: 8,
  },
  {
    cc: 'BR',
    usd: 38.9,
    final: 'R$ 149,00',
    original: '',
    discount: 0,
    converted: '≈ 41.10 €',
    save: 35,
  },
  {
    cc: 'JP',
    usd: 44.1,
    final: '¥ 6,800',
    original: '¥ 9,000',
    discount: 24,
    converted: '≈ 46.60 €',
    save: 26,
  },
];

const CHEAPEST = 'BR';

function buildRow(entry, settings, home) {
  const row = el('div', 'sp-preview__price-row');
  if (home) row.classList.add('is-home');
  if (!home && settings.highlightCheapest !== false && entry.cc === CHEAPEST) {
    row.classList.add('is-cheapest');
  }
  row.appendChild(el('span', 'sp-preview__region', getRegion(entry.cc)?.name || entry.cc));

  const price = el('span', 'sp-preview__price');
  if (settings.showOriginal !== false && entry.discount > 0 && entry.original) {
    price.appendChild(el('span', 'sp-preview__price-original', entry.original));
  }
  price.appendChild(el('span', 'sp-preview__price-final', entry.final));
  if (settings.showConverted !== false) {
    price.appendChild(el('span', 'sp-preview__price-converted', entry.converted));
  }
  row.appendChild(price);

  if (settings.showDiscount !== false && entry.discount > 0) {
    row.appendChild(el('span', 'sp-preview__badge', `-${entry.discount}%`));
  }
  if (settings.showSavings !== false && !home && entry.save !== null) {
    row.appendChild(el('span', 'sp-preview__save', `−${entry.save}%`));
  }
  return row;
}

/**
 * Decorative sample of the comparison block: the table reacts to the draft
 * display/sort/collapse flags, the map shows where the block lands.
 */
export function createPricesPreview() {
  const node = el('div', 'sp-preview sp-preview--prices');

  const table = el('div', 'sp-preview__price-table');
  const head = el('div', 'sp-preview__price-head');
  head.appendChild(el('span', 'sp-preview__price-title', t('prices.title')));
  head.appendChild(el('span', 'sp-preview__chevron'));
  const body = el('div', 'sp-preview__price-body');
  table.append(head, body);

  const side = el('div', 'sp-preview__price-side');
  const map = el('div', 'sp-preview__map');
  const zones = new Map();
  const marker = el('span', 'sp-preview__marker');
  for (const position of ['purchase', 'sidebar', 'description']) {
    const zone = el('div', 'sp-preview__zone');
    zone.dataset.zone = position;
    zone.appendChild(el('span', 'sp-preview__zone-label', t(`pricesPos.${position}`)));
    zones.set(position, zone);
    map.appendChild(zone);
  }
  const note = el('div', 'sp-preview__note', t('panel.appliesOnSave'));
  note.title = t('panel.onSaveNetwork');
  side.append(map, note);
  node.append(table, side);

  const targets = new Map([
    ['position', [map]],
    ['sort', [table]],
    ['display', [table]],
    ['onsave', [note]],
  ]);

  function update(draft) {
    const pr = draft.prices;
    node.classList.toggle('is-off', pr.enabled === false);
    table.classList.toggle('is-collapsed', pr.collapsed === true);
    head.querySelector('.sp-preview__price-title').textContent = t('prices.title');

    const rows = pr.showHomeRow === false ? SAMPLES.slice() : [HOME, ...SAMPLES];
    if (pr.sort === 'priceAsc') rows.sort((a, b) => a.usd - b.usd);
    else if (pr.sort === 'discountDesc') rows.sort((a, b) => b.discount - a.discount);
    body.replaceChildren(
      ...rows.map((entry) => buildRow(entry, pr, entry === HOME)),
    );

    const active = zones.get(pr.position) || zones.get('purchase');
    active.appendChild(marker);

    note.textContent = t('panel.appliesOnSave');
    note.title = t('panel.onSaveNetwork');
  }

  const highlight = (key) => applyHighlight(targets, key);

  return { node, update, highlight };
}
