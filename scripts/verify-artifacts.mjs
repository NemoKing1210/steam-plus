import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ARTIFACT_FILES,
  MAIN_ARTIFACT,
  META_ARTIFACT,
  MIN_ARTIFACT,
} from './lib/artifacts.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const READABLE_LINE_LIMIT = 5000;

function fail(message) {
  console.error(`verify-artifacts: ${message}`);
  process.exit(1);
}

function hash(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

function longestLine(text) {
  let longest = 0;
  for (const line of text.split('\n')) {
    const length = line.endsWith('\r') ? line.length - 1 : line.length;
    if (length > longest) longest = length;
  }
  return longest;
}

function formatBytes(bytes) {
  return `${(bytes / 1024).toFixed(1)} KiB`;
}

function headerValue(text, directive) {
  const start = text.indexOf('// ==UserScript==');
  const end = text.indexOf('// ==/UserScript==');
  if (start === -1 || end === -1 || end < start) return null;
  const header = text.slice(start, end);
  const match = header.match(new RegExp(`^//\\s+@${directive}\\s+(.+)$`, 'm'));
  return match ? match[1].trim() : null;
}

function assertSameHeader(left, right, leftName, rightName) {
  for (const directive of ['name', 'namespace', 'version']) {
    const leftValue = headerValue(left, directive);
    const rightValue = headerValue(right, directive);
    if (!leftValue || !rightValue) {
      fail(`missing @${directive} in ${leftName} or ${rightName}`);
    }
    if (leftValue !== rightValue) {
      fail(
        `@${directive} differs: ${leftName} has "${leftValue}", ` +
          `${rightName} has "${rightValue}"`,
      );
    }
  }
}

function assertOwnUrls(text, fileName, label) {
  for (const directive of ['updateURL', 'downloadURL']) {
    const value = headerValue(text, directive);
    if (!value) fail(`${label}: missing @${directive}`);
    if (!value.endsWith(`/${fileName}`)) {
      fail(`${label}: @${directive} must end with /${fileName} (got ${value})`);
    }
  }
}

for (const name of ARTIFACT_FILES) {
  const built = join(dist, name);
  const install = join(root, name);
  if (!existsSync(built) || !existsSync(install)) {
    fail(`missing ${name}; run npm run build`);
  }
  if (hash(built) !== hash(install)) {
    fail(`${name} differs from dist/${name}`);
  }
  console.log(`ok  dist ↔ root  ${name}`);
}

const mainPath = join(root, MAIN_ARTIFACT);
const minPath = join(root, MIN_ARTIFACT);
const metaPath = join(root, META_ARTIFACT);
const main = readFileSync(mainPath, 'utf8');
const min = readFileSync(minPath, 'utf8');
const meta = readFileSync(metaPath, 'utf8');

const mainLine = longestLine(main);
if (mainLine >= READABLE_LINE_LIMIT) {
  fail(
    `${MAIN_ARTIFACT} looks minified: longest line is ${mainLine} ` +
      `characters (limit ${READABLE_LINE_LIMIT})`,
  );
}

const minLine = longestLine(min);
if (minLine <= READABLE_LINE_LIMIT) {
  fail(
    `${MIN_ARTIFACT} is not minified: longest line is only ${minLine} ` +
      `characters`,
  );
}

const mainSize = statSync(mainPath).size;
const minSize = statSync(minPath).size;
if (minSize >= mainSize) {
  fail(
    `${MIN_ARTIFACT} (${formatBytes(minSize)}) is not smaller than ` +
      `${MAIN_ARTIFACT} (${formatBytes(mainSize)})`,
  );
}

assertSameHeader(main, min, MAIN_ARTIFACT, MIN_ARTIFACT);
assertSameHeader(main, meta, MAIN_ARTIFACT, META_ARTIFACT);
assertOwnUrls(main, MAIN_ARTIFACT, MAIN_ARTIFACT);
assertOwnUrls(min, MIN_ARTIFACT, MIN_ARTIFACT);
assertOwnUrls(meta, MAIN_ARTIFACT, META_ARTIFACT);

console.log(
  `ok  readable      ${MAIN_ARTIFACT} (${formatBytes(mainSize)}, ` +
    `longest line ${mainLine})`,
);
console.log(
  `ok  minified      ${MIN_ARTIFACT} (${formatBytes(minSize)}, ` +
    `${Math.round((minSize / mainSize) * 100)}% of readable)`,
);
console.log(`ok  metadata      ${META_ARTIFACT} matches ${MAIN_ARTIFACT}`);
