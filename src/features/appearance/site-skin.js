export const SITE_SKIN_ROOT = 'html[data-sp-skin]';

const UI_EXCLUSION = ":not(:where(.sp-panel-dock *, .sp-searchbox *, .sp-search-overlay *, .sp-confirm-overlay *, .sp-viewer-overlay *, .sp-toasts *))";

/**
 * Some personalized store-home surfaces use runtime-hashed CSS-module class
 * names (`.nHdn-Ea4zSg- .maxz19gKOQc-`); Steam renames them on redeploys, so
 * those selectors need refreshing then.
 */
const CSS = `
html[data-sp-skin] {
  background-color: var(--sp-skin-bg-1) !important;
  color: var(--sp-skin-text) !important;
  scrollbar-color: var(--sp-skin-accent-deep) transparent !important;
}
html[data-sp-skin] :is(body, .responsive_page_content, .page_content, .main_content_ctn, #main, .home_page_content, .game_page_background, .apphub_HomeHeaderContent) {
  background-color: var(--sp-skin-bg-1) !important;
  color: var(--sp-skin-text) !important;
}
html[data-sp-skin] :is(#global_header, #global_header .content, .global_header, .global_header .content, #global_actions, #global_action_menu, .supernav_container, .menubar, .popup_menu, .popup_body, .popup_menu_item) {
  background-color: var(--sp-skin-bg-2) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-text) !important;
  box-shadow: inset 0 1px 0 var(--sp-skin-highlight) !important;
}
html[data-sp-skin] :is(.game_area_purchase_game, .game_area_purchase_game_wrapper, .game_area_purchase_game_dropdown, .game_area_purchase_game_dropdown_selection, .game_area_description, .game_page_autocollapse, .game_area_sys_req, .game_area_dlc_row, .game_area_dlc_section, .game_area_metascore, .game_area_legal, .game_area_details_specs, .game_area_already_owned, .game_area_purchase_notice, .block, .block_content, .rightcol, .leftcol, .game_meta_data) {
  background-color: var(--sp-skin-wash) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-text) !important;
  box-shadow: inset 0 1px 0 var(--sp-skin-highlight) !important;
}
html[data-sp-skin] :is(.block_header, .game_area_purchase_game h1, .game_area_description h1, .game_area_description h2, .game_page_autocollapse h2) {
  background-color: var(--sp-skin-bg-2) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-text-strong) !important;
}
html[data-sp-skin] :is(.commentthread_comment, .commentthread_comment_text, .apphub_Card, .workshopItem) {
  background-color: var(--sp-skin-wash) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-text) !important;
  box-shadow: inset 0 1px 0 var(--sp-skin-highlight) !important;
}
html[data-sp-skin] :is(.game_area_description, .game_page_autocollapse, .commentthread_comment_text, .apphub_Card, .workshopItem) :is(a, h1, h2, h3, h4) {
  color: var(--sp-skin-accent-ink) !important;
}
html[data-sp-skin] :is(.store_main_capsule .info, .home_discount_games_ctn, .deep_dive_key_tags, .recently_updated_desc, .curator_capsule_ctn, .creator_capsule_ctn, .nHdn-Ea4zSg-, .nHdn-Ea4zSg- .maxz19gKOQc-) {
  background-color: var(--sp-skin-bg-2) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-text) !important;
  box-shadow:
    inset 0 1px 0 var(--sp-skin-highlight),
    inset 0 0 0 9999px var(--sp-skin-bg-2) !important;
}
html[data-sp-skin] [data-featuretarget='store-menu-v7'] .Panel {
  background-color: var(--sp-skin-bg-2) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-text) !important;
  box-shadow:
    inset 0 1px 0 var(--sp-skin-highlight),
    inset 0 0 0 9999px var(--sp-skin-bg-2) !important;
}
html[data-sp-skin] :is(input:not([type='checkbox']):not([type='radio']):not([type='range']):not([type='color']):not([type='file']), textarea, select)${UI_EXCLUSION} {
  background-color: var(--sp-skin-field) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-field-text) !important;
  box-shadow: inset 0 1px 0 var(--sp-skin-highlight) !important;
}
html[data-sp-skin] :is(input, textarea, select)${UI_EXCLUSION}:focus {
  background-color: var(--sp-skin-field-active) !important;
  outline-color: var(--sp-skin-accent-ink) !important;
}
html[data-sp-skin] :is(.btn_green_steamui, .btn_blue_steamui, .btn_grey_steamui, .btnv6_blue_hoverfade, .btnv6_green_white_innerfade, .btn_grey_white_innerfade) {
  background-color: var(--sp-skin-accent-deep) !important;
  border-color: var(--sp-skin-border) !important;
  color: var(--sp-skin-on-accent) !important;
  box-shadow: inset 0 1px 0 var(--sp-skin-highlight) !important;
  text-shadow: var(--sp-skin-button-text-shadow) !important;
}
html[data-sp-skin] :is(body, .responsive_page_content, .page_content) {
  scrollbar-color: var(--sp-skin-accent-deep) transparent !important;
}
`;

/** Steam's own chrome recolored from the dark skin tokens; colors only. */
export function buildSiteSkinCss() {
  return CSS.trim();
}
