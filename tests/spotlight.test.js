import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/translation/targets/all.js';
import { spotlightKeyRoute } from '../src/features/settings/spotlight.js';

/**
 * The same key (`enabled`, `position`, `display`) appears on several settings
 * pages with different targets, so the route must always use the active page.
 */
test('the spotlight route is page-scoped for shared keys', () => {
  assert.deepEqual(spotlightKeyRoute('gamepage', 'enabled'), { kind: 'gamepage' });
  assert.deepEqual(spotlightKeyRoute('links', 'enabled'), { kind: 'links' });
  assert.deepEqual(spotlightKeyRoute('dlc', 'enabled'), { kind: 'dlc' });
  assert.deepEqual(spotlightKeyRoute('prices', 'position'), { kind: 'prices' });
  assert.deepEqual(spotlightKeyRoute('links', 'position'), { kind: 'links' });
  assert.deepEqual(spotlightKeyRoute('dlc', 'position'), { kind: 'dlc' });
});

test('game-page keys resolve only to registered blocks', () => {
  assert.deepEqual(spotlightKeyRoute('gamepage', 'media'), {
    kind: 'gamepage',
    blockId: 'media',
  });
  assert.equal(spotlightKeyRoute('gamepage', 'not-a-block'), null);
});

test('link cards route to their own chip', () => {
  assert.deepEqual(spotlightKeyRoute('links', 'link:l-42'), {
    kind: 'links',
    linkId: 'l-42',
  });
  assert.deepEqual(spotlightKeyRoute('links', 'link:'), { kind: 'links', linkId: '' });
});

test('translation scopes route to a registered target', () => {
  assert.deepEqual(spotlightKeyRoute('translation', 'scope:gameDescription'), {
    kind: 'translation',
    scopeId: 'gameDescription',
  });
  assert.equal(spotlightKeyRoute('translation', 'scope:unknown'), null);
});

test('controls that do not touch page blocks have no route', () => {
  assert.equal(spotlightKeyRoute('general', 'toasts'), null);
  assert.equal(spotlightKeyRoute('prices', 'unknown'), null);
  assert.equal(spotlightKeyRoute('about', 'version'), null);
  assert.equal(spotlightKeyRoute(null, 'enabled'), null);
  assert.equal(spotlightKeyRoute('prices', ''), null);
});

test('appearance controls have no live spotlight', () => {
  for (const key of ['enabled', 'accent', 'background', 'font', 'glass', 'dim']) {
    assert.equal(spotlightKeyRoute('appearance', key), null);
  }
});
