import { readFileSync } from 'node:fs';
import MarkdownIt from 'markdown-it';
import { latestReleases, parseChangelog } from '../../lib/changelog.js';

const md = new MarkdownIt({ html: false, linkify: false, typographer: false });
const markdown = readFileSync(new URL('../../../CHANGELOG.md', import.meta.url), 'utf8');

export default {
  releases: latestReleases(parseChangelog(markdown)).map((release) => ({
    ...release,
    sections: release.sections
      .filter((section) => section.items.length > 0)
      .map((section) => ({
        title: section.title,
        items: section.items.map((item) => md.renderInline(item)),
      })),
  })),
};
