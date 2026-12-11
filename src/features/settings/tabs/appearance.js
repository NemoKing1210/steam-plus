import { t } from '../../../i18n/index.js';
import { ACCENT_PRESETS } from '../../appearance/config.js';
import {
  createColorField,
  createField,
  createHint,
  createRange,
  createSection,
  createSelect,
  createSwitchRow,
  createTextInput,
  createTimeInput,
} from '../controls.js';

function accentPresets() {
  return ACCENT_PRESETS.map((preset) => ({
    ...preset,
    label: t(`appearance.preset.${preset.id}`),
  }));
}

export const appearanceTab = {
  id: 'appearance',
  titleKey: 'tab.appearance',
  icon: 'palette',
  descKey: 'tab.appearance.desc',
  preview: 'appearance',
  renderInto(pane, draft) {
    const ap = draft.appearance;
    const fields = document.createElement('fieldset');
    fields.className = 'sp-appearance-fields';
    fields.disabled = ap.enabled === false;

    const themeSection = createSection({
      icon: 'palette',
      title: t('appearance.themeSection'),
      previewKey: 'theme',
    });
    themeSection.appendChild(createHint(t('appearance.themeSectionDesc')));
    themeSection.appendChild(
      createSwitchRow({
        checked: ap.enabled !== false,
        label: t('appearance.enabled'),
        previewKey: 'enabled',
        onChange: (checked) => {
          ap.enabled = checked;
          fields.disabled = !checked;
        },
      }),
    );
    themeSection.appendChild(createHint(t('appearance.enabledDesc')));
    themeSection.appendChild(
      createField({
        label: t('appearance.theme'),
        hint: t('appearance.themeDesc'),
        previewKey: 'theme',
        control: createSelect(
          [
            { value: 'auto', label: t('appearance.theme.auto') },
            { value: 'dark', label: t('appearance.theme.dark') },
            { value: 'light', label: t('appearance.theme.light') },
          ],
          ap.theme,
          (value) => {
            ap.theme = value;
          },
        ),
      }),
    );
    themeSection.appendChild(
      createSwitchRow({
        checked: ap.siteSkin === true,
        label: t('appearance.siteSkin'),
        previewKey: 'siteSkin',
        onChange: (checked) => {
          ap.siteSkin = checked;
        },
      }),
    );
    themeSection.appendChild(createHint(t('appearance.siteSkinDesc')));
    pane.appendChild(themeSection);

    const colorsSection = createSection({
      icon: 'tag',
      title: t('appearance.colorsSection'),
      previewKey: 'accent',
    });
    colorsSection.appendChild(createHint(t('appearance.colorsSectionDesc')));
    colorsSection.appendChild(
      createField({
        label: t('appearance.accent'),
        hint: t('appearance.accentDesc'),
        previewKey: 'accent',
        control: createColorField({
          value: ap.accent,
          label: t('appearance.accent'),
          presets: accentPresets(),
          onChange: (value) => {
            ap.accent = value;
          },
        }),
      }),
    );
    colorsSection.appendChild(
      createField({
        label: t('appearance.background'),
        hint: t('appearance.backgroundDesc'),
        previewKey: 'background',
        control: createSelect(
          [
            { value: 'theme', label: t('appearance.background.theme') },
            { value: 'tint', label: t('appearance.background.tint') },
            { value: 'custom', label: t('appearance.background.custom') },
          ],
          ap.background,
          (value) => {
            ap.background = value;
            customBackgroundField.hidden = value !== 'custom';
          },
        ),
      }),
    );
    const customBackgroundField = createField({
      label: t('appearance.backgroundCustom'),
      hint: t('appearance.backgroundCustomDesc'),
      previewKey: 'backgroundCustom',
      control: createColorField({
        value: ap.backgroundCustom,
        label: t('appearance.backgroundCustom'),
        onChange: (value) => {
          ap.backgroundCustom = value;
        },
      }),
    });
    customBackgroundField.hidden = ap.background !== 'custom';
    colorsSection.appendChild(customBackgroundField);
    fields.appendChild(colorsSection);

    const typographySection = createSection({
      icon: 'cursor',
      title: t('appearance.typographySection'),
      previewKey: 'font',
    });
    typographySection.appendChild(createHint(t('appearance.typographySectionDesc')));
    const fontCustomField = createField({
      label: t('appearance.fontCustom'),
      hint: t('appearance.fontCustomDesc'),
      previewKey: 'fontCustom',
      control: createTextInput({
        value: ap.fontCustom,
        maxLength: 120,
        onChange: (value) => {
          ap.fontCustom = value;
        },
      }),
    });
    const siteFontRow = createSwitchRow({
      checked: ap.siteFont === true,
      label: t('appearance.siteFont'),
      previewKey: 'siteFont',
      onChange: (checked) => {
        ap.siteFont = checked;
      },
    });
    typographySection.appendChild(
      createField({
        label: t('appearance.font'),
        hint: t('appearance.fontDesc'),
        previewKey: 'font',
        control: createSelect(
          [
            { value: 'default', label: t('appearance.font.default') },
            { value: 'system', label: t('appearance.font.system') },
            { value: 'serif', label: t('appearance.font.serif') },
            { value: 'mono', label: t('appearance.font.mono') },
            { value: 'custom', label: t('appearance.font.custom') },
          ],
          ap.font,
          (value) => {
            ap.font = value;
            fontCustomField.hidden = value !== 'custom';
            siteFontRow.hidden = value === 'default';
          },
        ),
      }),
    );
    fontCustomField.hidden = ap.font !== 'custom';
    typographySection.appendChild(fontCustomField);
    siteFontRow.hidden = ap.font === 'default';
    typographySection.appendChild(siteFontRow);
    typographySection.appendChild(createHint(t('appearance.siteFontDesc')));
    fields.appendChild(typographySection);

    const effectsSection = createSection({
      icon: 'grid',
      title: t('appearance.effectsSection'),
      previewKey: 'glass',
    });
    effectsSection.appendChild(createHint(t('appearance.effectsSectionDesc')));
    effectsSection.appendChild(
      createSwitchRow({
        checked: ap.glass === true,
        label: t('appearance.glass'),
        previewKey: 'glass',
        onChange: (checked) => {
          ap.glass = checked;
        },
      }),
    );
    effectsSection.appendChild(createHint(t('appearance.glassDesc')));
    effectsSection.appendChild(
      createSwitchRow({
        checked: ap.reduceMotion === true,
        label: t('appearance.reduceMotion'),
        previewKey: 'reduceMotion',
        onChange: (checked) => {
          ap.reduceMotion = checked;
        },
      }),
    );
    effectsSection.appendChild(createHint(t('appearance.reduceMotionDesc')));
    fields.appendChild(effectsSection);

    const nightSection = createSection({
      icon: 'eye',
      title: t('appearance.nightSection'),
      previewKey: 'dim',
    });
    nightSection.appendChild(createHint(t('appearance.nightSectionDesc')));
    nightSection.appendChild(
      createField({
        label: t('appearance.dim'),
        hint: t('appearance.dimDesc'),
        previewKey: 'dim',
        control: createRange({
          value: ap.dim,
          min: 0,
          max: 80,
          step: 5,
          suffix: '%',
          label: t('appearance.dim'),
          onChange: (value) => {
            ap.dim = value;
          },
        }),
      }),
    );
    nightSection.appendChild(
      createField({
        label: t('appearance.blueLight'),
        hint: t('appearance.blueLightDesc'),
        previewKey: 'blueLight',
        control: createRange({
          value: ap.blueLight,
          min: 0,
          max: 80,
          step: 5,
          suffix: '%',
          label: t('appearance.blueLight'),
          onChange: (value) => {
            ap.blueLight = value;
          },
        }),
      }),
    );
    nightSection.appendChild(
      createField({
        label: t('appearance.nightSchedule'),
        hint: t('appearance.nightScheduleDesc'),
        previewKey: 'nightSchedule',
        control: createSelect(
          [
            { value: 'off', label: t('appearance.nightSchedule.off') },
            { value: 'system', label: t('appearance.nightSchedule.system') },
            { value: 'fixed', label: t('appearance.nightSchedule.fixed') },
          ],
          ap.nightSchedule,
          (value) => {
            ap.nightSchedule = value;
          },
        ),
      }),
    );
    nightSection.appendChild(
      createField({
        label: t('appearance.nightFrom'),
        hint: t('appearance.nightFromDesc'),
        previewKey: 'nightFrom',
        control: createTimeInput({
          value: ap.nightFrom,
          label: t('appearance.nightFrom'),
          onChange: (value) => {
            ap.nightFrom = value;
          },
        }),
      }),
    );
    nightSection.appendChild(
      createField({
        label: t('appearance.nightTo'),
        hint: t('appearance.nightToDesc'),
        previewKey: 'nightTo',
        control: createTimeInput({
          value: ap.nightTo,
          label: t('appearance.nightTo'),
          onChange: (value) => {
            ap.nightTo = value;
          },
        }),
      }),
    );
    nightSection.appendChild(createHint(t('appearance.nightWindowHint')));
    fields.appendChild(nightSection);

    pane.appendChild(fields);
  },
};
