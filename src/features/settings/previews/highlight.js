/**
 * Highlight the parts of one preview board registered under a key, clearing
 * every other part first — several keys may share one part.
 */
export function applyHighlight(targets, key) {
  for (const parts of targets.values()) {
    for (const part of parts) part.classList.remove('is-highlighted');
  }
  for (const part of targets.get(key) || []) part.classList.add('is-highlighted');
}
