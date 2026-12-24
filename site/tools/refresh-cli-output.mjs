#!/usr/bin/env node
// Re-runs the CLI and pastes its real output into site/index.html, between the
// `<!-- cli:NAME:start -->` and `<!-- cli:NAME:end -->` markers.
//
// `--help` goes inside its <pre> as it is. `doctor` is long, so it is split in
// three: the header and the first checks, the remaining checks inside a
// <details>, and the closing line with the total, which stays visible.
//
//   node site/tools/refresh-cli-output.mjs
//
// Run it again whenever the CLI output changes (new checks in `doctor`, new
// commands in `--help`). Zero dependencies.

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const pagePath = join(root, 'site', 'index.html');
const cli = join(root, 'bin', 'francesco.mjs');

const blocks = {
  doctor: ['doctor'],
  help: ['--help'],
};

// How many checks of `doctor` stay visible before the <details>.
const VISIBLE_CHECKS = 6;

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

let page = readFileSync(pagePath, 'utf8');

for (const [name, args] of Object.entries(blocks)) {
  const output = execFileSync(process.execPath, [cli, ...args], { cwd: root, encoding: 'utf8' });
  const mark = (text) =>
    escapeHtml(text).replace(/^(\s*)PASS\b/gm, '$1<span class="ok">PASS</span>');
  let html = mark(output.trimEnd());
  if (name === 'doctor') {
    const lines = output.trimEnd().split('\n');
    const total = lines.pop();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    const firstCheck = lines.findIndex((line) => /^\s*(PASS|FAIL)\b/.test(line));
    if (firstCheck === -1) throw new Error('no PASS/FAIL line in the doctor output');
    const shown = firstCheck + VISIBLE_CHECKS;
    const rest = lines.slice(shown);
    const pre = (text, extra = '') =>
      `<pre class="out${extra}" tabindex="0" role="region" aria-labelledby="t-doctor">${mark(text)}</pre>`;
    html = [
      '',
      `        ${pre(lines.slice(0, shown).join('\n'))}`,
      rest.length
        ? `        <details>\n          <summary>Mostra gli altri ${rest.length} controlli</summary>\n          ${pre(rest.join('\n'))}\n        </details>`
        : '',
      `        ${pre(total, ' total')}`,
      '        ',
    ]
      .filter((part, index) => part || index === 0)
      .join('\n');
  }
  const start = `<!-- cli:${name}:start -->`;
  const end = `<!-- cli:${name}:end -->`;
  const from = page.indexOf(start);
  const to = page.indexOf(end);
  if (from === -1 || to === -1 || to < from) {
    throw new Error(`markers for "${name}" not found in ${pagePath}`);
  }
  page = page.slice(0, from + start.length) + html + page.slice(to);
  console.log(`${name}: ${output.trimEnd().split('\n').length} lines`);
}

writeFileSync(pagePath, page);
