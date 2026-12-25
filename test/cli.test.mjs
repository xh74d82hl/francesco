import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(ROOT, "bin", "francesco.mjs");

function run(args, opts = {}) {
  return spawnSync(process.execPath, [CLI, ...args], {
    encoding: "utf8",
    cwd: opts.cwd || ROOT,
    timeout: 30000,
  });
}

function tempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "francesco-test-"));
}

test("package is zero-dependency and exposes the npx bin", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  assert.deepEqual(pkg.dependencies || {}, {});
  assert.deepEqual(pkg.devDependencies || {}, {});
  assert.ok(pkg.bin["francesco-audit"]);
  assert.ok(fs.existsSync(path.join(ROOT, pkg.bin["francesco-audit"])));
});

test("SKILL.md has standard frontmatter", () => {
  const skill = fs.readFileSync(path.join(ROOT, "SKILL.md"), "utf8");
  assert.ok(skill.startsWith("---\n"));
  assert.match(skill, /\nname: francesco\n/);
  assert.match(skill, /\nlicense: MIT\n/);
  assert.match(skill, /\ndescription: ".*"/);
});

test("init creates a wiki, kit and config with entity placeholders resolved", () => {
  const dir = tempDir();
  const result = run(["init", dir, "--entity", "Ente Test", "--period", "2025"]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /npx francesco-audit bundle --out bundle\.md/);
  assert.ok(result.stdout.includes(`node ${CLI} bundle`), "clone path hint");
  assert.ok(fs.existsSync(path.join(dir, "wiki", "INDEX.md")));
  assert.ok(fs.existsSync(path.join(dir, "wiki", "carte-lavoro", "_TEMPLATE.md")));
  assert.ok(fs.existsSync(path.join(dir, ".francesco", "skill", "SKILL.md")));
  assert.ok(fs.existsSync(path.join(dir, "output")));
  const index = fs.readFileSync(path.join(dir, "wiki", "INDEX.md"), "utf8");
  assert.match(index, /Ente Test/);
  assert.match(index, /2025/);
  const config = JSON.parse(fs.readFileSync(path.join(dir, ".francesco", "config.json"), "utf8"));
  assert.equal(config.entity, "Ente Test");
  assert.equal(config.version, "2.0.0");
});

test("init does not overwrite existing wiki pages without --force", () => {
  const dir = tempDir();
  assert.equal(run(["init", dir, "--entity", "Prima"]).status, 0);
  const index = path.join(dir, "wiki", "INDEX.md");
  fs.writeFileSync(index, "custom\n", "utf8");
  assert.equal(run(["init", dir, "--entity", "Seconda"]).status, 0);
  assert.equal(fs.readFileSync(index, "utf8"), "custom\n");
  assert.equal(run(["init", dir, "--entity", "Seconda", "--force"]).status, 0);
  assert.match(fs.readFileSync(index, "utf8"), /Seconda/);
});

test("init run from an installed package does not print the clone path hint", () => {
  const dir = tempDir();
  const installed = path.join(dir, "node_modules", "francesco-audit");
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  for (const entry of ["package.json", ...pkg.files]) fs.cpSync(path.join(ROOT, entry), path.join(installed, entry), { recursive: true });
  const cli = path.join(installed, "bin", "francesco.mjs");
  const result = spawnSync(process.execPath, [cli, "init", path.join(dir, "incarico")], { encoding: "utf8", timeout: 30000 });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /npx francesco-audit bundle --out bundle\.md/);
  assert.doesNotMatch(result.stdout, /copia clonata/);
  assert.ok(!result.stdout.includes(`node ${fs.realpathSync(cli)} bundle`), "clone path hint");
});

test("bundle exports all modules and the compact variant excludes HTML templates", () => {
  const dir = tempDir();
  const full = path.join(dir, "full.md");
  const compact = path.join(dir, "compact.md");
  assert.equal(run(["bundle", "--out", full]).status, 0);
  assert.equal(run(["bundle", "--compact", "--out", compact]).status, 0);
  const fullText = fs.readFileSync(full, "utf8");
  const compactText = fs.readFileSync(compact, "utf8");
  assert.match(fullText, /FILE: core\/00-motore-wiki\.md/);
  assert.match(fullText, /FILE: core\/10-principi-e-normativa\.md/);
  assert.match(fullText, /FILE: templates\/wiki\/INDEX\.md/);
  assert.match(fullText, /FILE: templates\/output\/relazione-finale\.html/);
  assert.match(compactText, /FILE: templates\/wiki\/rischi-controlli\.md/);
  assert.doesNotMatch(compactText, /FILE: templates\/output\/relazione-finale\.html/);
  assert.ok(fullText.length > compactText.length);
});

test("install copies the skill kit to an explicit target", () => {
  const dir = tempDir();
  const result = run(["install", "--target", dir]);
  assert.equal(result.status, 0, result.stderr);
  assert.ok(fs.existsSync(path.join(dir, "SKILL.md")));
  assert.ok(fs.existsSync(path.join(dir, "core", "00-motore-wiki.md")));
  assert.ok(fs.existsSync(path.join(dir, "templates", "wiki", "INDEX.md")));
});

test("doctor passes on the repository", () => {
  const result = run(["doctor"]);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /controlli superati/);
});

test("HTML outputs are self-contained and print-ready", () => {
  for (const name of ["carta-lavoro.html", "relazione-finale.html"]) {
    const html = fs.readFileSync(path.join(ROOT, "templates", "output", name), "utf8");
    assert.match(html, /@media\s+print/);
    assert.doesNotMatch(html, /<script\s+src=/i);
    assert.doesNotMatch(html, /<link\s+[^>]*href=["']https?:/i);
  }
});

test("supervisory body and regulation modules ship in skill, bundle, init and install", () => {
  const dir = tempDir();
  const full = path.join(dir, "full.md");
  assert.equal(run(["bundle", "--out", full]).status, 0);
  const fullText = fs.readFileSync(full, "utf8");
  assert.match(fullText, /FILE: core\/11-organo-di-controllo\.md/);
  assert.match(fullText, /FILE: core\/12-normativa-aggiornamento\.md/);
  assert.match(fullText, /FILE: templates\/wiki\/organo-controllo\/verbale-verifica-trimestrale\.md/);

  const skill = fs.readFileSync(path.join(ROOT, "SKILL.md"), "utf8");
  assert.match(skill, /collegio sindacale/);
  assert.match(skill, /sindaco unico/);
  assert.match(skill, /core\/11-organo-di-controllo\.md/);
  assert.match(skill, /core\/12-normativa-aggiornamento\.md/);

  const work = path.join(dir, "incarico");
  assert.equal(run(["init", work, "--entity", "Esempio Srl"]).status, 0);
  for (const name of [
    "verbale-verifica-trimestrale.md",
    "relazione-annuale-art-2429.md",
    "scadenziario.md",
    "checklist-verifica-trimestrale.md",
  ]) {
    const page = path.join(work, "wiki", "organo-controllo", name);
    assert.ok(fs.existsSync(page), name);
    assert.doesNotMatch(fs.readFileSync(page, "utf8"), /\{\{ENTE\}\}/);
  }
  assert.ok(fs.existsSync(path.join(work, ".francesco", "skill", "core", "11-organo-di-controllo.md")));
});

test("every legal reference line in the supervisory body module carries a source marker", () => {
  const text = fs.readFileSync(path.join(ROOT, "core", "11-organo-di-controllo.md"), "utf8");
  assert.match(text, /\[fonte: /);
  // Paragraph-level check: a block citing an article must contain a marker.
  const blocks = text.split(/\n\s*\n/).filter((b) => /\bart(t)?\. \d/.test(b) && !b.startsWith("```"));
  const missing = blocks.filter((b) => !/\[fonte: [^\]]+\]/.test(b) && !/\| (SOC|CCII|ISA|OIC|TAX|ANA|AI|GIU)-\d{3}/.test(b) && !/^#+ /.test(b.trim()));
  assert.deepEqual(missing.map((b) => b.slice(0, 80)), []);
});

test("docs and CLI help give npx instructions for real commands and keep the clone path", () => {
  const help = run(["help"]).stdout;
  const info = run(["info"]).stdout;
  const page = fs.readFileSync(path.join(ROOT, "site", "index.html"), "utf8").replace(/<[^>]+>/g, "").replaceAll("&lt;", "<").replaceAll("&gt;", ">");
  const read = (name) => fs.readFileSync(path.join(ROOT, name), "utf8");
  const texts = { "README.md": read("README.md"), "README.it.md": read("README.it.md"), "SKILL.md": read("SKILL.md"), "site/index.html": page, help, info };
  const commands = ["init", "bundle", "install", "doctor", "info", "help"];
  for (const [name, text] of Object.entries(texts)) {
    const used = [...text.matchAll(/npx francesco-audit[ \t]+([<a-z][a-z<>-]*)/g)].map((m) => m[1]);
    assert.ok(used.length > 0, name + " has no npx instruction");
    for (const command of used) assert.ok(commands.includes(command) || /^<\w+>$/.test(command), name + ": npx francesco-audit " + command);
    assert.match(text, /node bin\/francesco\.mjs/, name + " lost the clone path");
  }
  const manifest = JSON.parse(read("skill.json"));
  assert.equal(manifest.distribution.npm.status, "published");
  assert.match(manifest.distribution.cli, /^npx francesco-audit /);
  assert.match(manifest.distribution.cliFromClone, /^node bin\/francesco\.mjs /);
});

test("no shipped or public text still says the package is unpublished", () => {
  const names = ["README.md", "README.it.md", "SKILL.md", "DIRECTION.md", "AUDIT.md", "package.json", "skill.json",
    "bin/francesco.mjs", "site/index.html", "bundle/CLOUD-BUNDLE.md", "bundle/CLOUD-BUNDLE.compact.md"];
  const stale = /not (yet )?(published )?on npm|not (published|on npm) yet|nothing has been published|does not work today|planned[- ](and )?not[- ](yet[- ])?published|npm publication is planned|npm: (planned|previsto)|non (è )?(ancora )?(stato )?(su npm|pubblicato)|pubblicazione su npm è prevista|pacchetto npm previsto|npm previsto|publish the npm package|original multi-skill|originale multi-skill/i;
  for (const name of names) {
    const text = fs.readFileSync(path.join(ROOT, name), "utf8").replace(/<[^>\n]+>/g, "").replace(/\n> ?/g, " ").replace(/\*\*/g, "").replace(/\s+/g, " ");
    assert.doesNotMatch(text, stale, name);
  }
});

test("both READMEs link the website near the top", () => {
  for (const name of ["README.md", "README.it.md"]) {
    const head = fs.readFileSync(path.join(ROOT, name), "utf8").split("\n").slice(0, 12).join("\n");
    assert.match(head, /https:\/\/xh74d82hl\.github\.io\/francesco\//, name);
  }
});

test("the CLI works through a bin symlink, as npm installs it", { skip: process.platform === "win32" }, () => {
  const link = path.join(tempDir(), "francesco-audit");
  fs.symlinkSync(CLI, link);
  const result = spawnSync(process.execPath, [link, "info"], { encoding: "utf8", timeout: 30000 });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Francesco 2\.0\.0/);
});

function mdFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...mdFiles(full));
    else if (entry.name.endsWith(".md")) out.push(full);
  }
  return out;
}

test("every [fonte: ID] marker resolves to a record in docs/research", () => {
  const ids = new Set();
  for (const file of mdFiles(path.join(ROOT, "docs", "research"))) {
    for (const m of fs.readFileSync(file, "utf8").matchAll(/^### ((?:SOC|CCII|ISA|OIC|TAX|ANA|AI|GIU)-\d{3})\b/gm)) ids.add(m[1]);
  }
  assert.ok(ids.size >= 60, "register records found: " + ids.size);
  const unknown = [];
  let resolved = 0;
  const files = [...mdFiles(path.join(ROOT, "core")), ...mdFiles(path.join(ROOT, "templates")), path.join(ROOT, "SKILL.md")];
  for (const file of files) {
    for (const m of fs.readFileSync(file, "utf8").matchAll(/\[fonte: ([^\]]+)\]/g)) {
      const found = m[1].match(/\b(?:SOC|CCII|ISA|OIC|TAX|ANA|AI|GIU)-\d{3}\b/g) || [];
      if (found.length === 0) assert.match(m[1], /da verificare|<ID/, path.basename(file) + ": " + m[0]);
      for (const id of found) (ids.has(id) ? resolved++ : unknown.push(path.basename(file) + ":" + id));
    }
  }
  assert.deepEqual(unknown, []);
  assert.ok(resolved > 50, "resolved markers: " + resolved);
});

test("old article numbers never appear as the law in force", () => {
  const files = [
    ...mdFiles(path.join(ROOT, "templates")),
    path.join(ROOT, "SKILL.md"),
    path.join(ROOT, "README.md"),
    path.join(ROOT, "README.it.md"),
    path.join(ROOT, "DIRECTION.md"),
  ];
  const offenders = [];
  for (const file of files) {
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      if (!/art\. 240[3489](?![-\d])/.test(line)) continue;
      if (/già art|fino al 28-04-2026|prima del D\.Lgs\. 47\/2026|vecchi articoli|non è più/.test(line)) continue;
      offenders.push(path.basename(file) + ": " + line.trim().slice(0, 90));
    }
  }
  assert.deepEqual(offenders, []);
  const module11 = fs.readFileSync(path.join(ROOT, "core", "11-organo-di-controllo.md"), "utf8");
  assert.match(module11, /Fino al 28-04-2026 \| Dal 29-04-2026/);
  assert.match(module11, /art\. 2396-octies/);
  assert.match(module11, /art\. 2396-quinquies/);
  assert.match(module11, /SOC-034 — da verificare/);
  assert.match(module11, /CCII-018 — da verificare/);
});

test("cloud bundles carry the register index and quick citations, not the full records", () => {
  for (const name of ["CLOUD-BUNDLE.md", "CLOUD-BUNDLE.compact.md"]) {
    const text = fs.readFileSync(path.join(ROOT, "bundle", name), "utf8");
    assert.match(text, /FILE: docs\/research\/README\.md/);
    assert.match(text, /Citazioni rapide/);
    assert.doesNotMatch(text, /FILE: docs\/research\/01-/);
  }
  const dir = tempDir();
  assert.equal(run(["install", "--target", dir]).status, 0);
  assert.ok(fs.existsSync(path.join(dir, "docs", "research", "01-diritto-societario-organo-di-controllo.md")));
  assert.ok(fs.existsSync(path.join(dir, "docs", "research", "04-codice-della-crisi.md")));
});

test("digit tests are risk indicators with sourced applicability conditions, never a verdict", () => {
  const text = fs.readFileSync(path.join(ROOT, "core", "06-controlli-sostanza.md"), "utf8");
  assert.doesNotMatch(text, /20,09|15,51/);
  assert.doesNotMatch(text, /\|Z\| > 2,5 → cifra anomala/);
  assert.match(text, /non eseguibile/);
  assert.match(text, /\*\*110\*\* record/);
  assert.match(text, /\*\*1\.146\*\*/);
  assert.match(text, /\[fonte: ANA-001 — da verificare\]/);
  assert.match(text, /Regola ritirata/);
  const guide = fs.readFileSync(path.join(ROOT, "core", "09-guida-utente.md"), "utf8");
  assert.match(guide, /\[fonte: AI-001\]/);
  assert.match(guide, /\[fonte: AI-002\]/);
  assert.match(guide, /Bozza per la lettera di incarico/);
});

test("a value flag without its value is rejected with exit code 2 and writes nothing", () => {
  const dir = tempDir();
  for (const argv of [["install", "--target"], ["bundle", "--out"], ["init", "x", "--state"], ["install", "--target", "--force"], ["init", "x", "--entity", ""]]) {
    const result = run(argv, { cwd: dir });
    assert.equal(result.status, 2, argv.join(" ") + " → " + result.status + " " + result.stderr);
    assert.match(result.stderr, /richiede un valore/);
    assert.doesNotMatch(result.stderr, /\n\s+at /);
  }
  assert.deepEqual(fs.readdirSync(dir), []);
});

test("an unknown flag is rejected with exit code 2 and does not swallow the positional", () => {
  const dir = tempDir();
  const result = run(["init", "--nope", "x1"], { cwd: dir });
  assert.equal(result.status, 2, result.stderr);
  assert.match(result.stderr, /opzione sconosciuta: --nope/);
  assert.deepEqual(fs.readdirSync(dir), []);
  assert.equal(run(["--help"]).status, 0);
  assert.equal(run(["init", "--help"], { cwd: dir }).status, 0);
  assert.deepEqual(fs.readdirSync(dir), []);
});

test("init refuses a --state path that escapes the target unless --allow-outside is given", () => {
  const dir = tempDir();
  const target = path.join(dir, "a", "incarico");
  const escaped = run(["init", target, "--state", "../../fuori"]);
  assert.equal(escaped.status, 2, escaped.stderr);
  assert.match(escaped.stderr, /fuori dalla cartella/);
  assert.ok(!fs.existsSync(path.join(dir, "fuori")));
  assert.ok(!fs.existsSync(target));
  const absolute = run(["init", target, "--state", path.join(dir, "altrove")]);
  assert.equal(absolute.status, 2);
  assert.ok(!fs.existsSync(path.join(dir, "altrove")));
  const allowed = run(["init", target, "--state", "../../fuori", "--allow-outside"]);
  assert.equal(allowed.status, 0, allowed.stderr);
  assert.ok(fs.existsSync(path.join(dir, "fuori", "INDEX.md")));
  const inside = run(["init", path.join(dir, "b"), "--state", "stato/wiki"]);
  assert.equal(inside.status, 0, inside.stderr);
  assert.ok(fs.existsSync(path.join(dir, "b", "stato", "wiki", "INDEX.md")));
});

test("a read-only target gives a one-line error and no stack trace", { skip: typeof process.getuid === "function" && process.getuid() === 0 }, () => {
  const dir = tempDir();
  const ro = path.join(dir, "ro");
  fs.mkdirSync(ro);
  fs.chmodSync(ro, 0o555);
  try {
    for (const argv of [["init", path.join(ro, "x")], ["install", "--target", path.join(ro, "skill")], ["bundle", "--out", ro]]) {
      const result = run(argv);
      assert.equal(result.status, 1, argv.join(" ") + " → " + result.status);
      assert.match(result.stderr, /operazione sui file non riuscita/);
      assert.doesNotMatch(result.stderr, /\n\s+at /);
    }
  } finally {
    fs.chmodSync(ro, 0o755);
  }
});

test("an entity name with a double quote keeps the YAML front matter valid", () => {
  const dir = tempDir();
  assert.equal(run(["init", dir, "--entity", 'Alfa "Esempio" Srl']).status, 0);
  const index = fs.readFileSync(path.join(dir, "wiki", "INDEX.md"), "utf8");
  assert.match(index, /^entity: "Alfa 'Esempio' Srl"$/m);
});

test("templates restate the sixty-day crisis rule only as record CCII-012 states it", () => {
  const files = [...mdFiles(path.join(ROOT, "templates")), path.join(ROOT, "SKILL.md")];
  let seen = 0;
  for (const file of files) {
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      if (!/(sessanta|60) giorni/.test(line) || !/segnalazione/i.test(line) || /INPS|INAIL|creditori pubblici/.test(line)) continue;
      seen++;
      const where = path.basename(file) + ": " + line.trim().slice(0, 80);
      assert.match(line, /\[fonte: [^\]]*CCII-012[^\]]*\]/, where);
      assert.match(line, /sola crisi|conoscenza della crisi/, where);
      assert.match(line, /insolvenza/, where);
      assert.match(line, /non scadenza/, where);
      assert.doesNotMatch(line, /senza indugio/, where);
      assert.match(line, /tempestiva/, where);
      assert.doesNotMatch(line, /scritta entro 60 giorni|60 giorni dalla conoscenza per la segnalazione/, where);
    }
  }
  assert.ok(seen >= 3, "lines checked: " + seen);
  const module11 = fs.readFileSync(path.join(ROOT, "core", "11-organo-di-controllo.md"), "utf8");
  assert.doesNotMatch(module11, /sessanta giorni dalla conoscenza per la segnalazione/);
  assert.match(module11, /soglia di sicurezza, non scadenza/);
  assert.match(module11, /La legge non fissa una scadenza per segnalare/);
  // "senza indugio" is the wording of art. 2446 (capital losses), not of the crisis report.
  const crisis = module11.slice(module11.indexOf("## 7. Codice della crisi"), module11.indexOf("## 7-bis."));
  assert.ok(crisis.length > 1000);
  assert.doesNotMatch(crisis, /senza indugio/);
  for (const unit of textUnits(module11)) if (/sessanta giorni/.test(unit) && /segnalazion/i.test(unit)) assert.doesNotMatch(unit, /senza indugio/);
});

test("docs/research/DA-VERIFICARE.md is in sync with the open markers of the skill", async () => {
  const { buildOpenList, collectOpenMarkers, collectOpenRecords } = await import("../bin/da-verificare.mjs");
  const onDisk = fs.readFileSync(path.join(ROOT, "docs", "research", "DA-VERIFICARE.md"), "utf8");
  assert.equal(onDisk, buildOpenList(), "run: npm run bundle");
  const entries = collectOpenMarkers();
  assert.ok(entries.length > 0);
  for (const e of entries) assert.match(e.where, /^(core|templates)\/.+\.md:\d+$|^SKILL\.md:\d+$/);
  const openIds = new Set(collectOpenRecords().map((r) => r.id));
  for (const id of ["ANA-001", "AI-007", "GIU-010", "GIU-012"]) assert.ok(openIds.has(id), id);
  for (const e of entries.filter((x) => x.kind === "record aperto")) {
    for (const id of e.ids.split(", ")) assert.ok(openIds.has(id), e.where + " cites " + id + " as open but the record is not");
  }
});

test("tax rules carry their record and the sanction article depends on the date of the violation", () => {
  const m11 = fs.readFileSync(path.join(ROOT, "core", "11-organo-di-controllo.md"), "utf8");
  assert.match(m11, /\| Fino al 31-12-2026 \| Dal 1-1-2027 \|/);
  assert.match(m11, /dal 1° gennaio 2027\*\*, non dal 2026\s+\[fonte: TAX-012, TAX-013\]/);
  assert.match(m11, /solo nelle note di aggiornamento di Normattiva/);
  assert.match(m11, /nessun calcolo di sanzioni/);
  const m10 = fs.readFileSync(path.join(ROOT, "core", "10-principi-e-normativa.md"), "utf8");
  assert.match(m10, /\[fonte: GIU-010 — da verificare\]/);
  assert.match(m10, /\[fonte: GIU-012 — da verificare\]/);
});

/** Table rows and checklist items one by one, other text by list item or paragraph. */
function textUnits(text) {
  const units = [];
  let open = false;
  for (const line of text.split("\n")) {
    if (!line.trim()) { open = false; continue; }
    if (/^\|/.test(line)) { units.push(line); open = false; continue; }
    if (!open || /^\s*(?:[-*]|\d+\.) /.test(line)) { units.push(line); open = true; continue; }
    units[units.length - 1] += " " + line.trim();
  }
  return units;
}

test("no template or module ties income-tax payments to day 16 (G1)", () => {
  const files = [...mdFiles(path.join(ROOT, "core")), ...mdFiles(path.join(ROOT, "templates")), path.join(ROOT, "SKILL.md"), path.join(ROOT, "README.md"), path.join(ROOT, "README.it.md")];
  let day16 = 0;
  for (const file of files) {
    for (const unit of textUnits(fs.readFileSync(file, "utf8"))) {
      if (!/giorno\**\s+\**16/.test(unit)) continue;
      day16++;
      if (!/IRES|IRAP|sald[oi]|\(imposte|imposte,|imposte sui redditi/i.test(unit)) continue;
      if (/F24 di ritenute, contributi INPS e IVA/.test(unit) && !/IRES|IRAP/.test(unit)) continue;
      const vatOnly = /IVA periodica e acconto IVA/.test(unit) && !/IRES|IRAP/.test(unit);
      assert.ok(vatOnly || /non\**(?: seguono| segue)? il giorno 16/.test(unit), path.basename(file) + ": " + unit.slice(0, 140));
    }
  }
  assert.ok(day16 >= 6, "units naming day 16: " + day16);
  for (const f of ["core/11-organo-di-controllo.md", "templates/wiki/organo-controllo/checklist-verifica-trimestrale.md", "templates/wiki/organo-controllo/scadenziario.md"]) {
    const text = fs.readFileSync(path.join(ROOT, f), "utf8");
    assert.match(text, /IRES e IRAP[^\n]*sesto mese[^\n]*\[fonte: TAX-028\]/i, f);
  }
});

test("checklist and scadenziario state the weekend and August deferral above the tax dates (G2)", () => {
  for (const [name, heading] of [["checklist-verifica-trimestrale.md", "### B. Versamenti fiscali"], ["scadenziario.md", "## Scadenze fiscali e previdenziali"]]) {
    const text = fs.readFileSync(path.join(ROOT, "templates", "wiki", "organo-controllo", name), "utf8");
    const from = text.indexOf(heading);
    assert.ok(from >= 0, name);
    const first = text.slice(from).split("\n").slice(1).find((l) => l.trim());
    assert.match(first, /sabato o in un giorno festivo.*primo giorno lavorativo successivo.*20 agosto.*\[fonte: TAX-004, TAX-005\]/, name);
    // no tax date may sit above the deferral line
    assert.doesNotMatch(text.slice(0, from), /\[fonte: [^\]]*TAX-(?:00[1-9]|010|018|019|02[01]|028)/, name);
    assert.match(text, /27 dicembre[^\n]*2026[^\n]*lunedì 28/, name);
  }
});

test("--period accepts a year or a range and rejects anything else with exit code 2 (G6)", () => {
  const dir = tempDir();
  for (const bad of ["abc", "garbage/2026", '2026"\nx: y', "2026\n", "20"]) {
    const result = run(["init", path.join(dir, "x"), "--period", bad]);
    assert.equal(result.status, 2, JSON.stringify(bad) + " → " + result.status);
    assert.match(result.stderr, /--period non valido/);
  }
  assert.deepEqual(fs.readdirSync(dir), []);
  for (const [i, good] of ["2025", "2024-2025", "2024/25"].entries()) {
    const target = path.join(dir, "ok" + i);
    assert.equal(run(["init", target, "--period", good]).status, 0, good);
    assert.ok(fs.readFileSync(path.join(target, "wiki", "INDEX.md"), "utf8").includes('period: "' + good + '"'));
  }
});

test("init does not follow a wiki symlink that leaves the target; copy errors name the destination (G19)", () => {
  const dir = tempDir();
  const target = path.join(dir, "incarico");
  const outside = path.join(dir, "fuori");
  fs.mkdirSync(target);
  fs.mkdirSync(outside);
  fs.symlinkSync(outside, path.join(target, "wiki"));
  const refused = run(["init", target]);
  assert.equal(refused.status, 2, refused.stderr);
  assert.deepEqual(fs.readdirSync(outside), []);
  assert.equal(run(["init", target, "--allow-outside"]).status, 0);
  assert.ok(fs.existsSync(path.join(outside, "INDEX.md")));
  if (typeof process.getuid === "function" && process.getuid() !== 0) {
    const ro = path.join(dir, "ro");
    fs.mkdirSync(ro);
    fs.chmodSync(ro, 0o555);
    try {
      const result = run(["install", "--target", ro]);
      assert.equal(result.status, 1);
      assert.ok(result.stderr.includes(ro), result.stderr);
    } finally {
      fs.chmodSync(ro, 0o755);
    }
  }
});

test("page and READMEs agree on the register claim and the bundle size", () => {
  const page = fs.readFileSync(path.join(ROOT, "site", "index.html"), "utf8");
  const it = fs.readFileSync(path.join(ROOT, "README.it.md"), "utf8").replace(/\n> ?/g, " ").replace(/\s+/g, " ");
  const en = fs.readFileSync(path.join(ROOT, "README.md"), "utf8").replace(/\n> ?/g, " ").replace(/\s+/g, " ");
  assert.match(it, /due lettori indipendenti, salvo le voci segnate «una sola lettura»/);
  assert.match(en, /two independent readers, except the entries marked as read once/);
  const kb = fs.statSync(path.join(ROOT, "bundle", "CLOUD-BUNDLE.md")).size / 1000;
  for (const [name, text] of [["page", page], ["it", it], ["en", en]]) {
    const stated = Number((text.match(/(\d+) kB/) || [])[1]);
    assert.ok(Math.abs(stated - kb) <= 15, name + " says " + stated + " kB, bundle is " + kb.toFixed(0));
  }
  const compact = fs.statSync(path.join(ROOT, "bundle", "CLOUD-BUNDLE.compact.md")).size / 1000;
  const saved = (1 - compact / kb) * 100;
  for (const text of [it, en]) {
    const stated = Number((text.match(/(?:circa il|about) (\d+)%/) || [])[1]);
    assert.ok(Math.abs(stated - saved) <= 1, "stated " + stated + "%, measured " + saved.toFixed(1) + "%");
  }
});

test("every template line on the 2020-2022 losses says what is not suspended", () => {
  const dir = path.join(ROOT, "templates", "wiki", "organo-controllo");
  const seen = [];
  for (const file of mdFiles(path.join(ROOT, "templates"))) {
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      if (!/perdit/i.test(line) || !/202[0-2]|23\/2020/.test(line)) continue;
      const where = path.basename(file) + ": " + line.trim().slice(0, 90);
      const inert = "\\(anche da parte dell'organo, se gli amministratori sono inerti\\), relazione, osservazioni e deposito";
      assert.match(line, new RegExp("\\*\\*non\\*\\* sono sospesi convocazione " + inert + "|Convocazione " + inert + " \\*\\*non\\*\\* sono mai stati sospesi"), where);
      assert.match(line, /\[fonte: SOC-052\]/, where);
      seen.push(path.basename(file));
    }
  }
  for (const name of fs.readdirSync(dir)) assert.ok(seen.includes(name), name + " has no line on the 2020-2022 losses");
});

test("capital losses: the module prevents the five misreadings of the records", () => {
  const text = fs.readFileSync(path.join(ROOT, "core", "11-organo-di-controllo.md"), "utf8");
  const part = text.slice(text.indexOf("## 7-bis."), text.indexOf("## 8. Scadenziario")).replace(/\s+/g, " ");
  assert.ok(part.length > 2000);
  assert.match(part, /\*\*convocazione senza indugio \(anche da parte dell'organo, se gli amministratori sono inerti\), relazione, osservazioni dell'organo o del revisore, deposito\*\*/);
  assert.match(part, /In tutti i casi i passi da 3 a 6 restano dovuti/);
  assert.match(part, /serve una \*\*delibera di rinvio\*\*.*orientamento notarile T\.A\.9/);
  assert.match(part, /opera senza una delibera apposita \[fonte: SOC-052\]; l'assemblea va comunque convocata/);
  assert.match(part, /nella primavera 2027 scadono \*\*solo\*\* le perdite 2021/);
  assert.match(part, /orientamento notarile \(T\.A\.5\) \[fonte: SOC-060\]/);
  assert.match(part, /nessuno degli articoli letti gli dà il potere di convocare/);
  assert.match(part, /l'art\. 2446 \*\*non contiene\*\*: non usarla per omettere la convocazione/);
  assert.match(part, /massima 196.*T\.A\.1.*\*\*Non scegliere:\*\*/);
  const skill = fs.readFileSync(path.join(ROOT, "SKILL.md"), "utf8");
  assert.match(skill, /perdita rilevante[^\n]*`core\/11-organo-di-controllo\.md` §7-bis/);
});

test("capital losses: net equity is compared with the legal minimum, and small s.r.l. keep the duty to convene", () => {
  const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8").replace(/\s+/g, " ");
  const raw = fs.readFileSync(path.join(ROOT, "core", "11-organo-di-controllo.md"), "utf8");
  const part = raw.slice(raw.indexOf("## 7-bis."), raw.indexOf("## 8. Scadenziario"));
  assert.match(part.replace(/\s+/g, " "), /\*\*Confronta con il minimo il patrimonio netto, non il capitale nominale\*\*/);
  assert.match(part.replace(/\s+/g, " "), /l'art\. 2482-bis valgono comunque, perché l'articolo non fa eccezioni/);

  // Recompute the worked examples: the numbers must lead to the article written beside them.
  const num = (s) => Number(s.trim().replace(/\./g, ""));
  const rows = part.split("\n").filter((l) => /^\| s\.[pr]\.[al]\./.test(l)).map((l) => l.split("|").slice(1, -1));
  const seen = [];
  for (const [who, capital, equity, twoThirds, rule] of rows) {
    const [c, e, min] = [num(capital), num(equity), /s\.p\.a\./.test(who) ? 50000 : 10000];
    assert.equal(num(twoThirds.match(/[\d.]+/)[0]), Math.round((c * 2) / 3), who + capital);
    const over = e < (c * 2) / 3;
    const below = over && e < min && c >= min;
    const spa = min === 50000;
    const expected = !over ? /nessun obbligo di convocare/ : below ? (spa ? /art\. 2447/ : /art\. 2482-ter/) : spa ? /art\. 2446/ : /art\. 2482-bis/;
    assert.match(rule, expected, who + capital + equity);
    seen.push(c + "/" + e);
  }
  for (const pair of ["100000/8000", "5000/2000", "10000/7000"]) assert.ok(seen.includes(pair), "example missing: " + pair);

  // The checklist and core/04 must reach art. 2482-ter and art. 2482-bis on their own.
  const T = ["templates", "wiki", "organo-controllo"];
  const alone = { "core/04": read("core", "04-verifiche-periodiche.md"), checklist: read(...T, "checklist-verifica-trimestrale.md") };
  for (const [name, text] of Object.entries(alone)) {
    assert.match(text, /2482-bis \(s\.r\.l\., anche con capitale nominale inferiore a 10\.000 euro\)/, name);
    assert.match(text, /\*\*patrimonio netto\*\* è anche sotto il minimo di legge \([^)]*10\.000 euro( s\.r\.l\.)?\)[^.]{0,20}art\. 2447 o 2482-ter/, name);
  }
  // Cases b, e, g, h: each source on its own must not lead to a wrong conclusion.
  const caseB = { "core/04": /Sotto il capitale, ma non sotto i due terzi: nessun obbligo di convocare per perdite \[fonte: SOC-044, SOC-047\]; nessuna distribuzione di utili/, checklist: /anche di poco: nessuna distribuzione di utili .*Se no: nessun obbligo di convocare per perdite .*Se è sotto i due terzi, con o senza il minimo: assemblea convocata/ };
  const caseE = { "core/04": /sospensione finisce: per le perdite 2021 con l'assemblea che approva il bilancio 2026/, checklist: /la sospensione finisce: perdite 2021, assemblea che approva il bilancio 2026; perdite 2022, bilancio 2027/ };
  const caseG = { "core/04": /Prima di concludere apri .core\/11. §7-bis: .*start-up e PMI innovative, con termini più lunghi \[fonte: SOC-062\]/, checklist: /regimi speciali \(codice della crisi, start-up e PMI innovative\): .core\/11. §7-bis\.3, passo 2/ };
  for (const [name, text] of Object.entries(alone)) {
    assert.match(text, caseB[name], "case b, " + name);
    assert.doesNotMatch(text, /In tutti i casi: assemblea/, "case b, " + name);
    assert.match(text, caseE[name], "case e, " + name);
    assert.match(text, caseG[name], "case g, " + name);
    assert.match(text, /\(s\.p\.a\.: (patrimonio netto )?senza la riserva di copertura dei flussi finanziari attesi[^)]*; s\.r\.l\.: punto aperto/, "case h, " + name);
  }
  assert.match(part.replace(/\s+/g, " "), /ne approva il bilancio \*\*deve\*\* deliberare ai sensi degli artt\. 2447 o 2482-ter/, "case g, core/11");
  assert.match(part.replace(/\s+/g, " "), /Vale anche per start-up e PMI innovative: l'art\. 26 sposta solo il termine e non disapplica il ricorso/, "case g, court application");
  assert.match(read(...T, "verbale-verifica-trimestrale.md"), /il patrimonio netto è inferiore al minimo di legge/);
  assert.match(read(...T, "relazione-annuale-art-2429.md"), /patrimonio netto inferiore al minimo di legge/);
  for (const dir of ["core", "templates"]) {
    for (const file of mdFiles(path.join(ROOT, dir))) assert.doesNotMatch(fs.readFileSync(file, "utf8"), /capitale sotto il minimo\?/, file);
  }
});

test("accounting sentences keep the conditions of their records", () => {
  const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8").replace(/\s+/g, " ");
  const paper = (name) => read("templates", "wiki", "carte-lavoro", name + ".md");
  assert.match(paper("magazzino"), /nel costo di produzione non entrano i costi di distribuzione/); // OIC-033
  assert.match(paper("ricavi"), /servizi resi e non ancora fatturati: fatture da emettere/); // OIC-041
  assert.match(paper("acquisti"), /servizi ricevuti e non ancora fatturati dal fornitore: fatture da ricevere/);
  assert.match(paper("acquisti"), /differita è emessa regolarmente entro il 15 del mese dopo e può arrivare più tardi/); // OIC-042
  assert.match(paper("personale"), /prezzi al consumo per le famiglie di operai e impiegati, dicembre su dicembre precedente/); // OIC-038
  assert.match(paper("personale"), /ridotta in proporzione per le frazioni di anno/); // OIC-037
  assert.match(paper("personale"), /esclusi i rimborsi spese, salvo diversa previsione del contratto collettivo/);
  const checks = read("core", "06-controlli-sostanza.md");
  assert.match(checks, /crediti e debiti al costo ammortizzato, tenendo conto per i crediti del presumibile realizzo/); // OIC-032
  assert.match(checks, /beni con documento di trasporto o servizi con idonea documentazione, dello stesso mese e verso lo stesso cliente/); // OIC-042
  assert.match(read("core", "11-organo-di-controllo.md"), /dividendi solo se restano riserve disponibili sufficienti a coprire i costi non ammortizzati; il limite non vale per l'avviamento/); // OIC-044
});
