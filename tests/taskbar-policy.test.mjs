import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

test('selection window skips taskbar when created and when switching modes', () => {
  const code = readFileSync(new URL('../src-tauri/src/main.rs', import.meta.url), 'utf8');
  const dot = code.split('fn show_selection_dot(')[1].split('fn selection_probe_worker(')[0];
  const card = code.split('async fn open_selection_popup(')[1].split('async fn translate_selection(')[0];
  assert.match(code, /\.skip_taskbar\(true\)\.visible\(false\)/);
  assert.match(dot, /set_decorations\(false\)[\s\S]*?set_skip_taskbar\(true\)[\s\S]*?window\.show\(\)/);
  assert.match(card, /set_decorations\(true\)[\s\S]*?set_skip_taskbar\(true\)[\s\S]*?window\.show\(\)/);
});
