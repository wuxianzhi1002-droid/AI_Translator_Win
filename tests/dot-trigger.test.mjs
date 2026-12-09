import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

test('selection dot opens on click, never mouse entry', () => {
  const source = readFileSync(new URL('../src/selection.js', import.meta.url), 'utf8');
  assert.match(source, /\$\('#selection-dot'\)\.addEventListener\('click',\s*openFromDot\)/);
  assert.doesNotMatch(source, /\$\('#selection-dot'\)\.addEventListener\('(?:mouseenter|mouseover)',\s*openFromDot\)/);
  const html = readFileSync(new URL('../src/selection.html', import.meta.url), 'utf8');
  assert.match(html, /title="点击翻译"/);
});
