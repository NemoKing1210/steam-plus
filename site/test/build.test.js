import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SUPPORTED_LOCALES } from '../../src/i18n/meta.js';

const siteRoot = fileURLToPath(new URL('..', import.meta.url));
const out = join(siteRoot, '_site');
const read = (path) => readFileSync(path, 'utf8');
const localeJson = (code) =>
  JSON.parse(read(join(siteRoot, 'src', 'locales', `${code}.json`)));

before(() => {
  execSync('npm run build', { cwd: siteRoot, stdio: 'pipe' });
});

test('build produces a landing page per locale', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    const copy = localeJson(code);
    assert.match(html, new RegExp(`<html lang="${code}"`));
    assert.ok(html.includes('https://raw.githubusercontent.com/NemoKing1210/steam-plus/main/steam-plus.user.js'));
    assert.ok(html.includes(copy.landing.hero.title));
    for (const [key, card] of Object.entries(copy.landing.features.cards)) {
      assert.ok(html.includes(`class="feature feature--${key}`), `${code}: ${key} card`);
      assert.ok(
        html.includes(`href="/steam-plus/${code}/docs/#${card.anchor}"`),
        `${code}: ${key} card links to its docs section`,
      );
    }
    assert.ok(html.includes('feature--translation feature--wide'), `${code}: wide lead card`);
  }
});

test('the gallery is a seven-image lightbox with captions', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    const copy = localeJson(code);
    assert.equal((html.match(/class="shot__frame"/g) || []).length, 7, code);
    assert.ok(html.includes('class="shot__caption"'), code);
    for (const name of ['settings-panel', 'translation', 'regional-prices', 'add-ons', 'external-links', 'viewer', 'search']) {
      assert.ok(
        html.includes(`data-lightbox-src="/steam-plus/assets/screenshots/${name}.png"`),
        `${code}: ${name}`,
      );
    }
    assert.ok(html.includes(`data-lightbox-close aria-label="${copy.landing.shots.close}"`), code);
  }
});

test('the family directory lists five sibling scripts', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    const copy = localeJson(code).landing.family.scripts;
    assert.equal((html.match(/class="family__row"/g) || []).length, 5, code);
    for (const [slug, script] of Object.entries(copy)) {
      assert.ok(html.includes(`href="https://github.com/NemoKing1210/${slug}"`), `${code}: ${slug}`);
      assert.ok(html.includes(`class="family__name">${script.name}`), `${code}: ${slug} name`);
      assert.ok(
        html.includes(`href="https://raw.githubusercontent.com/NemoKing1210/${slug}/main/${slug}.user.js"`),
        `${code}: ${slug} install`,
      );
    }
  }
});

test('the raw install URL is copyable and the header shows the version', () => {
  const version = JSON.parse(read(join(siteRoot, '..', 'package.json'))).version;
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    assert.ok(html.includes('id="raw-url"'), code);
    assert.ok(html.includes('data-copy-target="raw-url"'), code);
    assert.ok(html.includes('class="wordmark__version"'), code);
    assert.ok(html.includes(`v${version}`), code);
    assert.ok(html.includes('data-site-menu'), code);
  }
});

test('root page redirects by browser language', () => {
  const html = read(join(out, 'index.html'));
  assert.ok(html.includes('location.replace'));
  assert.ok(html.includes('"pt-br":"pt-BR"'));
  assert.ok(html.includes('"zh-cn":"zh-CN"'));
  assert.ok(html.includes('<noscript>'));
});

test('static assets and screenshots are present', () => {
  for (const file of ['styles.css', 'site.js', 'favicon.svg']) {
    assert.ok(existsSync(join(out, 'assets', file)), file);
  }
  for (const file of [
    'settings-panel.png', 'translation.png', 'regional-prices.png',
    'add-ons.png', 'external-links.png', 'viewer.png', 'search.png',
  ]) {
    assert.ok(existsSync(join(out, 'assets', 'screenshots', file)), file);
  }
  for (const file of ['x.svg', 'youtube.png', 'github.png', 'letterboxd.png', 'backloggd.png']) {
    assert.ok(existsSync(join(out, 'assets', 'favicons', file)), file);
  }
});

test('landing assets are served from the /steam-plus/ base path', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'index.html'));
    assert.ok(html.includes('/steam-plus/assets/styles.css?v='), code);
    assert.ok(!/href="\/assets\//.test(html), `${code}: no root-absolute links`);
    assert.ok(!/src="\/assets\//.test(html), `${code}: no root-absolute sources`);
  }
});

test('404 links to every language', () => {
  const html = read(join(out, '404.html'));
  for (const code of SUPPORTED_LOCALES) {
    assert.ok(html.includes(`/steam-plus/${code}/`), code);
  }
  assert.match(html, /^<!doctype html>/i);
  assert.match(html, /<html lang="en"/);
  assert.ok(html.includes('<meta name="robots" content="noindex">'));
  assert.ok(html.includes('class="site-header"'));
  assert.ok(html.includes('class="site-footer"'));
});

test('build produces a full docs page per locale', () => {
  const sections = [
    'screenshots', 'install', 'install-from-url', 'manual-install', 'updates',
    'features', 'settings', 'translation', 'gamepage', 'prices', 'links',
    'addons', 'appearance', 'region', 'supported-pages', 'development',
    'affiliation', 'license',
  ];
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'docs', 'index.html'));
    assert.match(html, new RegExp(`<html lang="${code}"`));
    for (const id of sections) {
      assert.ok(html.includes(`id="${id}"`), `${code}: ${id}`);
      assert.ok(html.includes(`href="#${id}"`), `${code}: toc ${id}`);
    }
    assert.ok(!html.includes('raw.githubusercontent.com/NemoKing1210/steam-plus/main/docs/screenshots'), code);
    assert.ok(html.includes('data-docs-toc'), code);
    assert.ok(html.includes('data-docs-progress'), code);
  }
});

test('docs images keep the README alt text', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'docs', 'index.html'));
    const markdown = read(join(siteRoot, '..', code === 'en' ? 'README.md' : `README.${code}.md`));
    const alt = /!\[([^\]]+)\]\([^)]*docs\/screenshots\/settings-panel\.png\)/.exec(markdown)?.[1];
    assert.ok(alt, `${code}: README alt text`);
    assert.ok(
      html.includes(`alt="${alt.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"`),
      `${code}: docs image alt`,
    );
  }
});

test('the updates page renders ten releases with localized chrome', () => {
  for (const code of SUPPORTED_LOCALES) {
    const html = read(join(out, code, 'updates', 'index.html'));
    const copy = localeJson(code);
    assert.match(html, new RegExp(`<html lang="${code}"`));
    assert.equal((html.match(/class="updates-release(?: |")/g) || []).length, 10, code);
    assert.ok(html.includes(copy.updates.title), code);
    assert.ok(html.includes(copy.updates.hint), code);
    assert.ok(html.includes(copy.updates.notesInEnglish), code);
    assert.ok(html.includes(copy.updates.changelog), code);
    assert.ok(html.includes('updates-release--latest'), code);
    assert.ok(
      html.includes('href="https://github.com/NemoKing1210/steam-plus/blob/main/CHANGELOG.md"'),
      code,
    );
    assert.ok(!html.includes('updates.notesInEnglish'), `${code}: no raw keys`);
  }
});

test('every page carries canonical, hreflang and social metadata', () => {
  for (const code of SUPPORTED_LOCALES) {
    for (const [file, url] of [
      [`${code}/index.html`, `https://nemoking1210.github.io/steam-plus/${code}/`],
      [`${code}/docs/index.html`, `https://nemoking1210.github.io/steam-plus/${code}/docs/`],
      [`${code}/updates/index.html`, `https://nemoking1210.github.io/steam-plus/${code}/updates/`],
    ]) {
      const html = read(join(out, file));
      assert.ok(html.includes(`<link rel="canonical" href="${url}">`), file);
      assert.equal((html.match(/rel="alternate"/g) || []).length, 11, file);
      assert.ok(html.includes(`<meta property="og:url" content="${url}">`), file);
      assert.ok(html.includes('assets/screenshots/settings-panel.png'), file);
    }
  }
});

test('sitemap and robots cover all localized pages', () => {
  const sitemap = read(join(out, 'sitemap.xml'));
  assert.equal((sitemap.match(/<loc>/g) || []).length, 30);
  assert.ok(sitemap.includes('https://nemoking1210.github.io/steam-plus/ja/docs/'));
  assert.ok(sitemap.includes('https://nemoking1210.github.io/steam-plus/ru/updates/'));
  const robots = read(join(out, 'robots.txt'));
  assert.ok(robots.includes('Sitemap: https://nemoking1210.github.io/steam-plus/sitemap.xml'));
});
