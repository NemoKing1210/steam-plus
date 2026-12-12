export const UPDATES_RELEASE_LIMIT = 10;

const RELEASE = /^## \[([^\]]+)\](?:\s+-\s+(\d{4}-\d{2}-\d{2}))?\s*$/;
const SECTION = /^###\s+(.+?)\s*$/;
const BULLET = /^-\s+(.+)$/;

/** Parse Keep a Changelog headings, sections and bullets; ignore link refs. */
export function parseChangelog(markdown) {
  const releases = [];
  let release = null;
  let section = null;
  let item = null;

  const flushItem = () => {
    if (item && section) {
      section.items.push(item.join(' ').replace(/\s+/g, ' ').trim());
    }
    item = null;
  };

  for (const raw of markdown.split(/\r?\n/)) {
    const line = raw.trimEnd();
    const releaseMatch = RELEASE.exec(line);
    if (releaseMatch) {
      flushItem();
      release = {
        version: releaseMatch[1],
        date: releaseMatch[2] || '',
        upcoming: releaseMatch[1] === 'Unreleased',
        sections: [],
      };
      releases.push(release);
      section = null;
      continue;
    }
    const sectionMatch = SECTION.exec(line);
    if (sectionMatch && release) {
      flushItem();
      section = { title: sectionMatch[1], items: [] };
      release.sections.push(section);
      continue;
    }
    const bulletMatch = BULLET.exec(line);
    if (bulletMatch && section) {
      flushItem();
      item = [bulletMatch[1]];
      continue;
    }
    if (item && line.trim() && !/^\[[^\]]+\]:/.test(line)) {
      item.push(line.trim());
      continue;
    }
    if (!line.trim()) flushItem();
  }
  flushItem();
  return releases;
}

/** Drop releases with no items and keep the newest `limit`. */
export function latestReleases(releases, limit = UPDATES_RELEASE_LIMIT) {
  return releases
    .filter((release) => release.sections.some((section) => section.items.length > 0))
    .slice(0, limit);
}
