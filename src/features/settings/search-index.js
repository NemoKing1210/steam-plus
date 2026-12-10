const DIACRITICS = /[̀-ͯ]/g;
const WHITESPACE = /\s+/g;

export function normalizeSearchText(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(DIACRITICS, '')
    .replace(WHITESPACE, '');
}

export function tokenize(query) {
  return String(query ?? '')
    .trim()
    .split(WHITESPACE)
    .filter(Boolean)
    .map(normalizeSearchText);
}

export function searchEntries(entries, query, limit = 40) {
  const tokens = tokenize(query);
  if (!tokens.length) return [];
  const matches = [];
  for (const entry of entries) {
    const haystack = normalizeSearchText(
      `${entry.label} ${entry.hint || ''} ${entry.section || ''} ${entry.pageTitle || ''}`,
    );
    if (tokens.every((token) => haystack.includes(token))) matches.push(entry);
    if (matches.length >= limit) break;
  }
  return matches;
}
