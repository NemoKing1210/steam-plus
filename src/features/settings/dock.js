export const DOCK_MIN = 360;
export const DOCK_MAX = 800;
export const DOCK_DEFAULT = 620;
export const DOCK_COMPACT = 470;
export const DOCK_GAP = 16;
export const DOCK_PAGE_MIN = 760;
export const DOCK_FULL = DOCK_MIN + DOCK_GAP + DOCK_PAGE_MIN;

function normalizeViewport(viewport, fallback) {
  const value = Number(viewport);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

export function clampDockWidth(wanted, viewport) {
  const viewportWidth = normalizeViewport(viewport, 1920);
  const requested = Number(wanted) > 0 ? Number(wanted) : DOCK_DEFAULT;
  const available = viewportWidth - DOCK_GAP - DOCK_PAGE_MIN;
  return Math.max(DOCK_MIN, Math.min(requested, DOCK_MAX, available));
}

export function dockOffset(width, viewport) {
  const viewportWidth = normalizeViewport(viewport, 0);
  if (!viewportWidth || isFullDock(viewportWidth)) return 0;
  return clampDockWidth(width, viewportWidth) + DOCK_GAP;
}

export function isFullDock(viewport) {
  return normalizeViewport(viewport, 1920) < DOCK_FULL;
}

export function isCompactDock(width, viewport) {
  const dockWidth = Number(width) > 0 ? Number(width) : DOCK_DEFAULT;
  return dockWidth < DOCK_COMPACT || isFullDock(viewport);
}
