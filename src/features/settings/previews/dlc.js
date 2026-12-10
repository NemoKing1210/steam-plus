import { t } from '../../../i18n/index.js';
import { el } from '../../../utils/dom.js';
import { applyHighlight } from './highlight.js';

const SAMPLES = [
  { id: '#101', owned: false, price: '$4.99', date: '2024' },
  { id: '#102', owned: true, price: '', date: '2023' },
  { id: '#103', owned: false, price: '$2.99', date: '2022' },
];

const OWNED_COUNT = SAMPLES.filter((entry) => entry.owned).length;

function buildRow(entry, settings) {
  const row = el('div', 'sp-preview__dlc-row');
  if (entry.owned) row.classList.add('is-owned');
  if (settings.showThumbnails !== false) row.appendChild(el('span', 'sp-preview__dlc-capsule'));
  row.appendChild(el('span', 'sp-preview__dlc-name', entry.id));
  if (entry.owned) {
    row.appendChild(el('span', 'sp-preview__dlc-owned', t('dlc.owned')));
  } else if (settings.showPrices !== false) {
    row.appendChild(el('span', 'sp-preview__dlc-price', entry.price));
  }
  if (settings.showReleaseDate !== false) {
    row.appendChild(el('span', 'sp-preview__dlc-date', entry.date));
  }
  return row;
}

/**
 * Decorative add-on block: sample rows, the owned counter and the collapse
 * chevron react to the draft sort and display switches.
 */
export function createDlcPreview() {
  const node = el('div', 'sp-preview sp-preview--dlc');
  const block = el('div', 'sp-preview__dlc');
  const head = el('div', 'sp-preview__dlc-head');
  head.appendChild(el('span', 'sp-preview__dlc-title', t('dlc.title')));
  const pill = el('span', 'sp-preview__dlc-pill');
  head.append(pill, el('span', 'sp-preview__chevron'));
  const body = el('div', 'sp-preview__dlc-body');
  block.append(head, body);
  node.appendChild(block);

  const targets = new Map([
    ['enabled', [block]],
    ['sort', [block]],
    ['display', [block]],
  ]);

  function update(draft) {
    const dl = draft.dlc;
    node.classList.toggle('is-off', dl.enabled === false);
    block.classList.toggle('is-collapsed', dl.collapsed === true);
    pill.hidden = dl.showSummary === false;
    pill.textContent = t('dlc.summary', { owned: OWNED_COUNT, total: SAMPLES.length });

    let rows = dl.showOwned === false ? SAMPLES.filter((entry) => !entry.owned) : SAMPLES.slice();
    if (dl.sort === 'missing') rows = [...rows.filter((entry) => !entry.owned), ...rows.filter((entry) => entry.owned)];
    body.replaceChildren(...rows.map((entry) => buildRow(entry, dl)));
  }

  const highlight = (key) => applyHighlight(targets, key);

  return { node, update, highlight };
}
