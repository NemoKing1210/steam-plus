export const PREVIEW_ON_SAVE = [
  'translation.provider',
  'translation.targetLanguage',
  'prices.enabled',
  'prices.autoLoad',
  'prices.regions',
  'prices.convertTo',
  'prices.fxTtl',
  'dlc.enabled',
  'region',
];

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function readPath(source, path) {
  return path.split('.').reduce(
    (value, key) => (value && typeof value === 'object' ? value[key] : undefined),
    source,
  );
}

function writePath(target, path, value) {
  const keys = path.split('.');
  const last = keys.pop();
  let cursor = target;
  for (const key of keys) {
    if (!cursor[key] || typeof cursor[key] !== 'object') cursor[key] = {};
    cursor = cursor[key];
  }
  cursor[last] = clone(value);
}

export function isOnSavePath(path) {
  const candidate = String(path || '');
  return candidate === 'region'
    || candidate.startsWith('region.')
    || PREVIEW_ON_SAVE.includes(candidate);
}

export function applySafePreview(draft, baseline) {
  const safe = clone(draft);
  for (const path of PREVIEW_ON_SAVE) {
    const value = readPath(baseline, path);
    if (value === undefined) continue;
    if (path.includes('.')) writePath(safe, path, value);
    else safe[path] = clone(value);
  }
  return safe;
}

export function changedSections(next, prev) {
  return Object.keys(next).filter(
    (key) => JSON.stringify(next[key]) !== JSON.stringify(prev?.[key]),
  );
}
