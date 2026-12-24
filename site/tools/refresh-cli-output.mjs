#!/usr/bin/env node
// Re-runs the CLI and pastes its real output into site/index.html, between the
// `<!-- cli:NAME:start -->` and `<!-- cli:NAME:end -->` markers.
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

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

let page = readFileSync(pagePath, 'utf8');

for (const [name, args] of Object.entries(blocks)) {
  const output = execFileSync(process.execPath, [cli, ...args], { cwd: root, encoding: 'utf8' });
  const html = escapeHtml(output.trimEnd()).replace(
    /^(\s*)PASS\b/gm,
    '$1<span class="ok">PASS</span>',
  );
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
