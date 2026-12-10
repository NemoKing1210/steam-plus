import { t } from '../../../i18n/index.js';
import { el } from '../../../utils/dom.js';
import { GAMEPAGE_BLOCKS } from '../../gamepage/blocks.js';
import { getIconSvg } from '../controls.js';
import { applyHighlight } from './highlight.js';

/**
 * Miniature store game page: one bar per hideable block, collapsing to a
 * dim header with an eye-off mark when the draft hides it.
 */
export function createGamepagePreview() {
  const node = el('div', 'sp-preview sp-preview--gamepage');
  const page = el('div', 'sp-preview__mini-page');
  const rows = new Map();

  for (const block of GAMEPAGE_BLOCKS) {
    const row = el('div', 'sp-preview__block-row');
    row.dataset.block = block.id;
    const label = el('span', 'sp-preview__block-label');
    const body = el('span', 'sp-preview__block-body');
    const eye = el('span', 'sp-preview__block-eye');
    const eyeOn = el('span', 'sp-preview__eye-on');
    eyeOn.innerHTML = getIconSvg('eye');
    const eyeOff = el('span', 'sp-preview__eye-off');
    eyeOff.innerHTML = getIconSvg('eyeOff');
    eye.append(eyeOn, eyeOff);
    row.append(eye, label, body);
    rows.set(block.id, { row, label });
    page.appendChild(row);
  }
  node.appendChild(page);

  const targets = new Map([['enabled', [page]]]);
  for (const [id, entry] of rows) targets.set(id, [entry.row]);

  function update(draft) {
    const gp = draft.gamepage;
    const hidden = gp.hidden || {};
    const compact = gp.compact || {};
    node.classList.toggle('is-off', gp.enabled === false);
    for (const block of GAMEPAGE_BLOCKS) {
      const entry = rows.get(block.id);
      const isHidden = hidden[block.id] === true;
      entry.label.textContent = t(block.labelKey);
      entry.row.classList.toggle('is-hidden', isHidden);
      entry.row.classList.toggle(
        'is-compact',
        block.id === 'earlyaccess' && !isHidden && compact.earlyaccess === true,
      );
    }
  }

  const highlight = (key) => applyHighlight(targets, key);

  return { node, update, highlight };
}
