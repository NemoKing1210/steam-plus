import { t } from '../../../i18n/index.js';
import { el } from '../../../utils/dom.js';
import { getIconSvg } from '../controls.js';
import { applyHighlight } from './highlight.js';

/**
 * Decorative blocked-page sample: the offer card, the loader, the notice
 * banner and the country chip react to the draft, which applies on save.
 */
export function createRegionPreview() {
  const node = el('div', 'sp-preview sp-preview--region');
  const page = el('div', 'sp-preview__region-page');

  const banner = el('div', 'sp-preview__region-banner');
  banner.appendChild(el('span', 'sp-preview__region-badge', t('region.bannerBadge')));
  banner.appendChild(el('span', 'sp-preview__region-title', t('region.bannerTitle')));
  banner.appendChild(el('span', 'sp-preview__region-body', t('region.bannerBody')));

  const state = el('div', 'sp-preview__region-state');
  const offer = el('div', 'sp-preview__offer');
  offer.appendChild(el('p', 'sp-preview__offer-text', t('region.offer')));
  offer.appendChild(el('span', 'sp-preview__region-btn', t('region.offerButton')));
  const loader = el('div', 'sp-preview__loader');
  loader.appendChild(el('span', 'sp-preview__spinner'));
  loader.appendChild(el('span', '', t('region.loading')));
  state.append(offer, loader);

  const country = el('span', 'sp-preview__region-country');
  const countryIcon = el('span', 'sp-preview__region-country-icon');
  countryIcon.innerHTML = getIconSvg('globe');
  const countryCode = el('span', '', t('common.auto'));
  country.append(countryIcon, countryCode);

  page.append(banner, state, country);
  node.appendChild(page);

  const note = el('div', 'sp-preview__note', t('panel.appliesOnSave'));
  note.title = t('panel.onSaveReload');
  node.appendChild(note);

  const targets = new Map([
    ['enabled', [page]],
    ['mode', [state]],
    ['banner', [banner]],
    ['country', [country]],
  ]);

  function update(draft) {
    const rg = draft.region;
    const auto = rg.mode !== 'manual';
    node.classList.toggle('is-off', rg.enabled === false);
    node.classList.toggle('is-auto', auto);
    node.classList.toggle('is-manual', !auto);
    banner.hidden = rg.showBanner !== true;
    countryCode.textContent = rg.countryCode || t('common.auto');
    note.textContent = t('panel.appliesOnSave');
    note.title = t('panel.onSaveReload');
  }

  const highlight = (key) => applyHighlight(targets, key);

  return { node, update, highlight };
}
