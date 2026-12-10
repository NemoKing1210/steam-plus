import { createGamepagePreview } from './gamepage.js';
import { createGeneralPreview } from './general.js';
import { createPricesPreview } from './prices.js';
import { createTranslationPreview } from './translation.js';

const FACTORIES = new Map([
  ['general', createGeneralPreview],
  ['translation', createTranslationPreview],
  ['gamepage', createGamepagePreview],
  ['prices', createPricesPreview],
]);

/** Build the decorative preview board registered for a page id, if any. */
export function getPreview(id) {
  const factory = FACTORIES.get(id);
  return factory ? factory() : null;
}
