import { el } from '../../../utils/dom.js';
import { t } from '../../../i18n/index.js';
import {
  createButton,
  createField,
  createHint,
  createSection,
  createSelect,
  createSegmented,
  createSwitchRow,
  createTextInput,
} from '../controls.js';
import { bypassRegionBlock, isRegionInjected } from '../../region/bypass.js';
import { isRegionBlockedPage } from '../../region/detect.js';
import { openSearchOverlay } from '../../search/overlay.js';
import { SEARCH_ROW_OPTIONS } from '../../../core/constants.js';
import { PRICE_REGIONS } from '../../prices/regions.js';
const PROXY_MODES = ['gateway', 'path', 'query'];

export const regionTab = {
  id: 'region',
  titleKey: 'tab.region',
  icon: 'globe',
  descKey: 'tab.region.desc',
  livePreview: false,
  saveReason: 'panel.onSaveReload',
  preview: 'region',
  renderInto(pane, draft) {
    const rg = draft.region;

    const mainSection = createSection({ icon: 'globe', title: t('region.title') });
    mainSection.appendChild(createHint(t('region.desc')));
    mainSection.appendChild(
      createSwitchRow({
        checked: rg.enabled !== false,
        label: t('region.enabled'),
        previewKey: 'enabled',
        onChange: (checked) => {
          rg.enabled = checked;
        },
      }),
    );
    mainSection.appendChild(createHint(t('region.enabledDesc')));
    mainSection.appendChild(
      createSwitchRow({
        checked: rg.showBanner === true,
        label: t('region.showBanner'),
        previewKey: 'banner',
        onChange: (checked) => {
          rg.showBanner = checked;
        },
      }),
    );
    mainSection.appendChild(createHint(t('region.showBannerDesc')));
    mainSection.appendChild(
      createField({
        label: t('region.mode'),
        hint: t('region.modeDesc'),
        previewKey: 'mode',
        control: createSegmented(
          [
            { value: 'auto', label: t('regionMode.auto'), icon: 'bolt' },
            { value: 'manual', label: t('regionMode.manual'), icon: 'cursor' },
          ],
          rg.mode,
          (value) => {
            rg.mode = value;
          },
        ),
      }),
    );
    mainSection.appendChild(
      createField({
        label: t('region.country'),
        hint: t('region.countryDesc'),
        previewKey: 'country',
        control: createSelect(
          [
            { value: '', label: t('common.auto') },
            ...PRICE_REGIONS.map((region) => ({ value: region.cc, label: `${region.name} (${region.cc})` })),
          ],
          rg.countryCode || '',
          (value) => {
            rg.countryCode = value;
          },
        ),
      }),
    );
    if (isRegionBlockedPage() && !isRegionInjected() && rg.enabled !== false) {
      const row = el('div', 'sp-cache-row');
      row.appendChild(
        createButton(t('region.reload'), () => {
          bypassRegionBlock();
        }),
      );
      mainSection.appendChild(row);
    }
    pane.appendChild(mainSection);

    const searchSection = createSection({ icon: 'search', title: t('region.searchTitle') });
    searchSection.appendChild(createHint(t('region.searchDesc')));
    searchSection.appendChild(
      createSwitchRow({
        checked: rg.searchEnabled !== false,
        label: t('region.searchEnabled'),
        onChange: (checked) => {
          rg.searchEnabled = checked;
        },
      }),
    );
    searchSection.appendChild(createHint(t('region.searchEnabledDesc')));
    const openRow = el('div', 'sp-cache-row');
    openRow.appendChild(
      createButton(t('region.searchOpen'), () => {
        openSearchOverlay();
      }),
    );
    searchSection.appendChild(openRow);
    searchSection.appendChild(
      createField({
        label: t('region.searchRows'),
        hint: t('region.searchRowsDesc'),
        control: createSelect(
          SEARCH_ROW_OPTIONS.map((rows) => ({ value: rows, label: String(rows) })),
          rg.searchMaxRows,
          (value) => {
            rg.searchMaxRows = Number(value);
          },
        ),
      }),
    );
    searchSection.appendChild(createHint(t('region.searchNote')));
    searchSection.appendChild(createHint(t('region.searchHotkey')));
    pane.appendChild(searchSection);

    const proxySection = createSection({ icon: 'swap', title: t('region.proxy') });
    proxySection.appendChild(createHint(t('region.proxyDesc')));
    proxySection.appendChild(
      createSwitchRow({
        checked: rg.proxyEnabled === true,
        label: t('region.proxyEnabled'),
        onChange: (checked) => {
          rg.proxyEnabled = checked;
        },
      }),
    );
    proxySection.appendChild(
      createField({
        label: t('region.proxyMode'),
        hint: t('region.proxyModeDesc'),
        control: createSelect(
          PROXY_MODES.map((mode) => ({ value: mode, label: t(`regionProxyMode.${mode}`) })),
          rg.proxyMode,
          (value) => {
            rg.proxyMode = value;
          },
        ),
      }),
    );
    proxySection.appendChild(
      createField({
        label: t('region.proxyHost'),
        control: createTextInput({
          value: rg.proxyHost || '',
          placeholder: '127.0.0.1',
          maxLength: 253,
          onChange: (value) => {
            rg.proxyHost = String(value || '').trim();
          },
        }),
      }),
    );
    proxySection.appendChild(
      createField({
        label: t('region.proxyPort'),
        control: createTextInput({
          value: rg.proxyPort || '',
          placeholder: '8765',
          maxLength: 5,
          inputMode: 'numeric',
          onChange: (value) => {
            rg.proxyPort = String(value || '').trim();
          },
        }),
      }),
    );
    proxySection.appendChild(
      createField({
        label: t('region.proxyUser'),
        control: createTextInput({
          value: rg.proxyUser || '',
          maxLength: 128,
          onChange: (value) => {
            rg.proxyUser = String(value || '');
          },
        }),
      }),
    );
    proxySection.appendChild(
      createField({
        label: t('region.proxyPass'),
        control: createTextInput({
          value: rg.proxyPass || '',
          maxLength: 256,
          type: 'password',
          onChange: (value) => {
            rg.proxyPass = String(value || '');
          },
        }),
      }),
    );
    pane.appendChild(proxySection);
  },
};
