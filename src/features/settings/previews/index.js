import { createGeneralPreview } from './general.js';

const FACTORIES = new Map([['general', createGeneralPreview]]);

/** Build the decorative preview board registered for a page id, if any. */
export function getPreview(id) {
  const factory = FACTORIES.get(id);
  return factory ? factory() : null;
}
