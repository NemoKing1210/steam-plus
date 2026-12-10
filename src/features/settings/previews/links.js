import { t } from '../../../i18n/index.js';
import { el } from '../../../utils/dom.js';
import { getGameContext, resolveLinkUrl } from '../../links/template.js';

/** Game context shared by the editor's per-card preview and the board. */
export function linkPreviewContext() {
  return getGameContext() ?? { appid: '440', name: 'Team Fortress 2' };
}

function chipIcon(link) {
  const holder = el('span', 'sp-preview__chip-icon');
  const letter = () => el('span', 'sp-preview__chip-letter', (link.name.trim().charAt(0).toUpperCase() || '?'));
  if (link.icon) {
    const img = el('img', 'sp-preview__chip-img');
    img.src = link.icon;
    img.alt = '';
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => holder.replaceChildren(letter()));
    holder.appendChild(img);
  } else {
    holder.appendChild(letter());
  }
  return holder;
}

/**
 * Decorative row of external-link chips built from the draft items, with the
 * same favicon fallback and invalid-template marking as the real block.
 */
export function createLinksPreview() {
  const node = el('div', 'sp-preview sp-preview--links');
  const row = el('div', 'sp-preview__chip-row');
  node.appendChild(row);

  const context = linkPreviewContext();
  const chips = new Map();

  function update(draft) {
    const ln = draft.links;
    const items = Array.isArray(ln.items) ? ln.items : [];
    node.classList.toggle('is-off', ln.enabled === false);
    chips.clear();
    const nodes = [];
    for (const link of items) {
      if (link.enabled === false) continue;
      const name = (link.name || '').trim();
      const href = name && link.url ? resolveLinkUrl(link.url, context) : null;
      const chip = el('span', 'sp-preview__chip');
      chip.dataset.linkId = link.id;
      if (!href) chip.classList.add('is-invalid');
      chip.appendChild(chipIcon(link));
      chip.appendChild(el('span', 'sp-preview__chip-name', name || '—'));
      if (href && ln.openInNewTab !== false) chip.appendChild(el('span', 'sp-preview__chip-out', '↗'));
      chips.set(link.id, chip);
      nodes.push(chip);
    }
    if (!nodes.length) nodes.push(el('span', 'sp-preview__empty', t('links.empty')));
    row.replaceChildren(...nodes);
  }

  function highlight(key) {
    row.classList.remove('is-highlighted');
    for (const chip of chips.values()) chip.classList.remove('is-highlighted');
    if (!key) return;
    if (key === 'list' || key === 'enabled' || key === 'open') {
      row.classList.add('is-highlighted');
      return;
    }
    if (key.startsWith('link:')) chips.get(key.slice(5))?.classList.add('is-highlighted');
  }

  return { node, update, highlight };
}
