import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = fileURLToPath(new URL('../src/', import.meta.url));

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) files.push(...walk(path));
    else if (path.endsWith('.js')) files.push(path);
  }
  return files;
}

/**
 * DOM collections are not iterable in every engine Steam runs in, so
 * `for...of` / spread over them throws. The repo rule is `eachNode`.
 */
test('DOM collections are iterated with eachNode', () => {
  const collection = String.raw`(querySelectorAll|getElementsBy\w+|\.children\b|classList|addedNodes)`;
  const loop = new RegExp(String.raw`for\s*\([^)]*\bof\b[^)]*${collection}`);
  const spread = new RegExp(String.raw`\[\s*\.\.\.[^\]]*${collection}`);
  const offenders = [];
  for (const file of walk(SRC)) {
    const lines = readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, index) => {
      if (loop.test(line) || spread.test(line)) {
        offenders.push(`${relative(SRC, file)}:${index + 1}: ${line.trim()}`);
      }
    });
  }
  assert.deepEqual(offenders, []);
});
