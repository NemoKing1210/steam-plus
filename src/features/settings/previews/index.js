import { createAppearancePreview } from './appearance.js';
import { createDlcPreview } from './dlc.js';
import { createGamepagePreview } from './gamepage.js';
import { createGeneralPreview } from './general.js';
import { createLinksPreview } from './links.js';
import { createPricesPreview } from './prices.js';
import { createRegionPreview } from './region.js';
import { createTranslationPreview } from './translation.js';

const FACTORIES = new Map([
  ['appearance', createAppearancePreview],
  ['general', createGeneralPreview],
  ['translation', createTranslationPreview],
  ['gamepage', createGamepagePreview],
  ['prices', createPricesPreview],
  ['links', createLinksPreview],
  ['dlc', createDlcPreview],
  ['region', createRegionPreview],
]);

/** Build the decorative preview board registered for a page id, if any. */
export function getPreview(id) {
  const factory = FACTORIES.get(id);
  return factory ? factory() : null;
}
