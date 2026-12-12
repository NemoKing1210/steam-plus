import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  UPDATES_RELEASE_LIMIT,
  latestReleases,
  parseChangelog,
} from '../lib/changelog.js';

const FIXTURE = `# Changelog

## [Unreleased]

## [1.2.0] - 2026-01-02

### Added

- A **bold** item
  that wraps.

### Fixed

- One fix

[1.2.0]: https://example.com
`;

test('releases, sections and wrapped bullets are parsed', () => {
  const releases = parseChangelog(FIXTURE);
  assert.equal(releases.length, 2);
  assert.deepEqual(releases[0], { version: 'Unreleased', date: '', upcoming: true, sections: [] });
  assert.equal(releases[1].version, '1.2.0');
  assert.equal(releases[1].date, '2026-01-02');
  assert.equal(releases[1].upcoming, false);
  assert.deepEqual(releases[1].sections, [
    { title: 'Added', items: ['A **bold** item that wraps.'] },
    { title: 'Fixed', items: ['One fix'] },
  ]);
});

test('empty releases are dropped before the limit is applied', () => {
  const releases = latestReleases(parseChangelog(FIXTURE));
  assert.equal(releases.length, 1);
  assert.equal(releases[0].version, '1.2.0');
});

test('the real changelog parses and the newest release matches package.json', () => {
  const markdown = readFileSync(fileURLToPath(new URL('../../CHANGELOG.md', import.meta.url)), 'utf8');
  const pkg = JSON.parse(
    readFileSync(fileURLToPath(new URL('../../package.json', import.meta.url)), 'utf8'),
  );
  const releases = latestReleases(parseChangelog(markdown));
  assert.equal(UPDATES_RELEASE_LIMIT, 10);
  assert.equal(releases.length, 10);
  assert.equal(releases[0].version, pkg.version);
  for (const release of releases) {
    assert.ok(release.sections.length > 0, release.version);
  }
});
