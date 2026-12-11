import { getSettings } from '../../core/settings.js';
import { on } from '../../core/bus.js';
import { watchStoreNavigation } from '../../utils/navigation.js';
import { applyAppearance } from './engine.js';
import { applyNight } from './night-mode.js';

let subscribed = false;

function apply() {
  const section = getSettings().appearance;
  applyAppearance(section);
  applyNight(section);
}

/** Apply Appearance at boot and keep it in sync with settings and navigation. */
export function initAppearanceFeature() {
  apply();
  if (subscribed) return;
  subscribed = true;
  on('settings:appearance', apply);
  on('region:injected', apply);
  watchStoreNavigation(apply);
}
