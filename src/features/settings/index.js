import { getDefaults, SCRIPT_NAME } from '../../core/constants.js';
import { getSavedSettings } from '../../core/settings.js';
import { on } from '../../core/bus.js';
import { t } from '../../i18n/index.js';
import { registerPage, togglePanel } from './panel.js';
import { generalTab } from './tabs/general.js';
import { appearanceTab } from './tabs/appearance.js';
import { translationTab } from './tabs/translation.js';
import { gamepageTab } from './tabs/gamepage.js';
import { pricesTab } from './tabs/prices.js';
import { linksTab } from './tabs/links.js';
import { dlcTab } from './tabs/dlc.js';
import { regionTab } from './tabs/region.js';
import { cacheTab } from './tabs/cache-pane.js';
import { backupTab } from './tabs/backup.js';
import { aboutTab } from './tabs/about.js';

registerPage(generalTab);
registerPage(appearanceTab);
registerPage(translationTab);
registerPage(gamepageTab);
registerPage(pricesTab);
registerPage(linksTab);
registerPage(dlcTab);
registerPage(regionTab);
registerPage(cacheTab);
registerPage(backupTab);
registerPage(aboutTab);

const BUTTON_ID = 'sp-settings-btn';

function waitForElement(selector, timeout = 20000) {
  return new Promise((resolve) => {
    const existing = document.querySelector(selector);
    if (existing) {
      resolve(existing);
      return;
    }
    const observer = new MutationObserver(() => {
      const element = document.querySelector(selector);
      if (element) {
        observer.disconnect();
        resolve(element);
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => {
      observer.disconnect();
      resolve(document.querySelector(selector));
    }, timeout);
  });
}

function getHeaderHost() {
  return document.getElementById('global_action_menu')
    || document.getElementById('global_actions');
}

function onSettingsTriggerClick(event) {
  event.preventDefault();
  event.stopPropagation();
  togglePanel();
}

function createSettingsButton() {
  const button = document.createElement('button');
  button.type = 'button';
  button.id = BUTTON_ID;
  button.className = 'sp-header-btn sp-settings-btn';
  button.title = t('menu.settings');
  button.setAttribute('aria-controls', 'sp-settings-dock');
  button.setAttribute('aria-expanded', 'false');
  button.innerHTML = `
    <span class="sp-header-btn__text"></span>
    <span class="sp-header-btn__dot" aria-hidden="true"></span>`;
  button.querySelector('.sp-header-btn__text').textContent = SCRIPT_NAME;
  button.addEventListener('click', onSettingsTriggerClick);
  return button;
}

/** Keep one compact Steam-blue button first in Steam's account navigation bar. */
function placeSettingsButton(host) {
  const button = document.getElementById(BUTTON_ID) || createSettingsButton();
  if (host.firstElementChild !== button) host.insertBefore(button, host.firstElementChild);
  updateSettingsButtonState();
  return button;
}

function isCustomized() {
  try {
    return JSON.stringify(getSavedSettings()) !== JSON.stringify(getDefaults());
  } catch {
    return false;
  }
}

function updateSettingsButtonState() {
  const dot = document.querySelector(`#${BUTTON_ID}.sp-header-btn .sp-header-btn__dot`);
  if (!dot) return;
  const customized = isCustomized();
  dot.classList.toggle('is-on', customized);
  dot.title = customized ? t('common.on') : t('common.off');
}

export async function ensureSettingsButton() {
  await waitForElement('#global_actions');
  const host = getHeaderHost();
  if (!host) return null;
  return placeSettingsButton(host);
}

/** Watch Steam re-renders: keep exactly one button in the account menu bar. */
let headerObserver = null;

export function observeHeader() {
  headerObserver?.disconnect();
  const observer = new MutationObserver(() => {
    const host = getHeaderHost();
    if (!host) return;
    const existing = document.getElementById(BUTTON_ID);
    if (!existing || existing.parentElement !== host || host.firstElementChild !== existing) {
      void ensureSettingsButton();
    }
  });
  headerObserver = observer;
  observer.observe(document.documentElement, { childList: true, subtree: true });
}

let settingsSubscribed = false;

export function initSettingsFeature() {
  void ensureSettingsButton();
  observeHeader();
  if (settingsSubscribed) return;
  settingsSubscribed = true;
  // Keep the header button dot in sync with persisted settings.
  on('settings:translation', updateSettingsButtonState);
  on('settings:gamepage', updateSettingsButtonState);
  on('settings:prices', updateSettingsButtonState);
  on('settings:links', updateSettingsButtonState);
  on('settings:dlc', updateSettingsButtonState);
  on('settings:region', updateSettingsButtonState);
  on('settings:language', updateSettingsButtonState);
  on('settings:appearance', updateSettingsButtonState);
  on('region:rewrote', () => togglePanel(false));
  if (typeof GM_registerMenuCommand === 'function') {
    GM_registerMenuCommand(t('menu.settings'), () => togglePanel(true));
  }
}
