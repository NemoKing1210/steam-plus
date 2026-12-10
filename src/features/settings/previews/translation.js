import { t } from '../../../i18n/index.js';
import { el } from '../../../utils/dom.js';
import { listTargets } from '../../../translation/targets/index.js';
import { applyHighlight } from './highlight.js';

function line(width, translated) {
  const node = el('span', `sp-preview__line${translated ? ' sp-preview__line--translated' : ''}`);
  node.style.width = `${width}%`;
  return node;
}

/**
 * Decorative sample of a reviewed block with the translate button and the
 * result box in the draft display mode, plus the trigger, target and scopes.
 */
export function createTranslationPreview() {
  const node = el('div', 'sp-preview sp-preview--translation');

  const sample = el('div', 'sp-preview__review');
  const original = el('div', 'sp-preview__text');
  original.append(line(96), line(88), line(72));

  const button = el('button', 'sp-preview__translate-btn');
  button.type = 'button';
  button.tabIndex = -1;
  button.appendChild(el('span', 'sp-preview__translate-icon'));
  const buttonLabel = el('span', '', t('translate.button'));
  button.appendChild(buttonLabel);

  const result = el('div', 'sp-preview__translation');
  result.append(line(92, true), line(84, true), line(64, true));

  sample.append(original, button, result);

  const meta = el('div', 'sp-preview__meta');
  const triggerChip = el('span', 'sp-preview__meta-chip');
  const targetChip = el('span', 'sp-preview__meta-chip');
  meta.append(triggerChip, targetChip);

  const scopes = el('div', 'sp-preview__scopes');
  const scopeRows = new Map();
  for (const target of listTargets()) {
    const row = el('span', 'sp-preview__scope');
    row.appendChild(el('span', 'sp-preview__scope-dot'));
    row.appendChild(el('span', '', t(target.labelKey)));
    scopeRows.set(target.id, row);
    scopes.appendChild(row);
  }

  const note = el('div', 'sp-preview__note', t('panel.appliesOnSave'));
  note.title = t('panel.onSaveNetwork');

  node.append(sample, meta, scopes, note);

  const targets = new Map([
    ['enabled', [sample, scopes]],
    ['display', [sample]],
    ['trigger', [sample]],
    ['cached', [sample]],
    ['scopes', [scopes]],
    ['provider', [note]],
    ['target', [note]],
  ]);
  for (const [id, row] of scopeRows) targets.set(`scope:${id}`, [row]);

  function update(draft) {
    const tr = draft.translation;
    const replace = tr.display === 'replace';
    node.classList.toggle('is-off', tr.enabled === false);
    sample.classList.toggle('is-replace', replace);
    buttonLabel.textContent = t('translate.button');
    triggerChip.textContent = t(`trigger.${tr.trigger === 'auto' ? 'auto' : 'manual'}`);
    targetChip.textContent = tr.targetLanguage === 'auto'
      ? t('targetLanguage.auto')
      : String(tr.targetLanguage).toUpperCase();
    for (const [id, row] of scopeRows) {
      row.classList.toggle('is-off', tr.scopes?.[id] === false);
    }
    note.textContent = t('panel.appliesOnSave');
    note.title = t('panel.onSaveNetwork');
  }

  const highlight = (key) => applyHighlight(targets, key);

  return { node, update, highlight };
}
