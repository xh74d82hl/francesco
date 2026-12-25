#!/usr/bin/env node
/**
 * Francesco 2.0 — zero-dependency CLI.
 *
 * Run it with `npx francesco-audit <command>`, or from a local copy of the
 * repository with `node bin/francesco.mjs <command>`.
 *
 * Commands:
 *   init      initialize a working wiki in the current/selected directory
 *   bundle    export the single-file cloud bundle
 *   install   copy the skill into an agent skills directory
 *   doctor    validate package integrity and zero-dependency guarantees
 *   info      print capabilities and resolved paths
 */

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const VERSION = pkg.version;
const SKILL_NAME = "francesco";

const C = process.stdout.isTTY
  ? {
      reset: "\x1b[0m",
      bold: "\x1b[1m",
      dim: "\x1b[2m",
      green: "\x1b[32m",
      red: "\x1b[31m",
      yellow: "\x1b[33m",
      blue: "\x1b[34m",
    }
  : { reset: "", bold: "", dim: "", green: "", red: "", yellow: "", blue: "" };

// Piping into a pager or `head` closes stdout early: exit quietly instead of crashing.
process.stdout.on("error", (error) => {
  if (error.code === "EPIPE") process.exit(0);
  throw error;
});

function out(line = "") {
  process.stdout.write(line + "\n");
}

function fail(message) {
  process.stderr.write(`${C.red}error${C.reset} ${message}\n`);
  process.exitCode = 1;
}

// Usage errors (bad flags, missing values, unsafe paths) exit with code 2.
function usageError(message) {
  process.stderr.write(`${C.red}error${C.reset} ${message}\n`);
  process.stderr.write("Vedi: npx francesco-audit help\n");
  process.exit(2);
}

const BOOLEAN_FLAGS = new Set(["help", "version", "force", "compact", "allow-outside"]);
const VALUE_FLAGS = new Set(["entity", "period", "state", "out", "agent", "target"]);

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith("--")) {
      args._.push(token);
      continue;
    }
    const key = token.slice(2);
    if (BOOLEAN_FLAGS.has(key)) {
      args[key] = true;
    } else if (VALUE_FLAGS.has(key)) {
      const value = argv[i + 1];
      if (value === undefined || value === "" || value.startsWith("--")) {
        usageError(`l'opzione --${key} richiede un valore`);
      }
      args[key] = value;
      i++;
    } else {
      usageError(`opzione sconosciuta: ${token}`);
    }
  }
  return args;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

function rel(file) {
  return path.relative(ROOT, file).split(path.sep).join("/");
}

function read(file) {
  return fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
}

function copyFile(from, to, force) {
  if (fs.existsSync(to) && !force) return false;
  ensureDir(path.dirname(to));
  fs.copyFileSync(from, to);
  return true;
}

function copyDir(from, to, force) {
  let copied = 0;
  for (const file of walk(from)) {
    const target = path.join(to, path.relative(from, file));
    if (copyFile(file, target, force)) copied++;
  }
  return copied;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function renderTemplate(text, vars) {
  // The entity lands inside double-quoted YAML front matter: keep it valid.
  const entity = vars.entity.replaceAll('"', "'").replace(/[\r\n]+/g, " ");
  return text
    .replaceAll("{{ENTE}}", entity)
    .replaceAll("{{PERIODO}}", vars.period)
    .replaceAll("{{DATA}}", vars.date);
}

/* ------------------------------------------------------------------ init */

// Real path of `p`, also when its last components do not exist yet.
function realPath(p) {
  const full = path.resolve(p);
  if (fs.existsSync(full)) return fs.realpathSync(full);
  const parent = path.dirname(full);
  return parent === full ? full : path.join(realPath(parent), path.basename(full));
}

function cmdInit(args) {
  const target = path.resolve(args._[0] || process.cwd());
  const force = Boolean(args.force);
  const entity = String(args.entity || path.basename(target) || "Ente");
  const period = String(args.period || new Date().getFullYear());
  if (!/^\d{4}([-/]\d{2,4})?$/.test(period)) {
    usageError("--period non valido: usa un anno (2025) o un intervallo (2024-2025, 2024/25)");
  }
  const date = today();
  const stateName = String(args.state || "wiki");
  const stateDir = path.isAbsolute(stateName) ? stateName : path.join(target, stateName);
  // Compare real paths: a symlink named "wiki" may point outside the target.
  const stateRel = path.relative(realPath(target), realPath(stateDir));
  if ((stateRel.startsWith("..") || path.isAbsolute(stateRel)) && !args["allow-outside"]) {
    usageError(`--state punta fuori dalla cartella dell'incarico (${stateName}); se è voluto aggiungi --allow-outside`);
  }

  ensureDir(target);
  ensureDir(stateDir);

  const templateWiki = path.join(ROOT, "templates", "wiki");
  let created = 0;
  let skipped = 0;

  for (const file of walk(templateWiki)) {
    const dest = path.join(stateDir, path.relative(templateWiki, file));
    if (fs.existsSync(dest) && !force) {
      skipped++;
      continue;
    }
    ensureDir(path.dirname(dest));
    fs.writeFileSync(dest, renderTemplate(read(file), { entity, period, date }), "utf8");
    created++;
  }

  const kitDir = path.join(target, ".francesco", "skill");
  if (fs.existsSync(kitDir) && force) fs.rmSync(kitDir, { recursive: true, force: true });
  ensureDir(kitDir);
  let kit = 0;
  for (const entry of ["SKILL.md", "skill.json", "README.md", "README.it.md", "LICENSE", "core", "templates", "docs/research"]) {
    const src = path.join(ROOT, entry);
    if (!fs.existsSync(src)) continue;
    if (fs.statSync(src).isDirectory()) kit += copyDir(src, path.join(kitDir, entry), true);
    else if (copyFile(src, path.join(kitDir, entry), true)) kit++;
  }

  const outputDir = path.join(target, "output");
  ensureDir(outputDir);

  const config = {
    skill: SKILL_NAME,
    version: VERSION,
    entity,
    period,
    state: path.relative(target, stateDir).split(path.sep).join("/") || "wiki",
    output: "output",
    createdAt: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(target, ".francesco", "config.json"), JSON.stringify(config, null, 2) + "\n", "utf8");

  out(`${C.green}ok${C.reset} Francesco ${VERSION} inizializzato in ${target}`);
  out(`   wiki:   ${path.relative(target, stateDir) || "."} (${created} file creati, ${skipped} esistenti)`);
  out(`   kit:    .francesco/skill (${kit} file)`);
  out(`   output: output/`);
  out("");
  out("Prossimi passi:");
  out(`   1. Apri l'agente in ${target}`);
  out("   2. Di': \"usa la skill in .francesco/skill e leggi wiki/INDEX.md\"");
  out("   3. Oppure esporta il bundle cloud: npx francesco-audit bundle --out bundle.md");
  if (!ROOT.split(path.sep).includes("node_modules")) {
    out(`      (da una copia clonata: node ${path.join(ROOT, "bin", "francesco.mjs")} bundle --out bundle.md)`);
  }
}

/* ---------------------------------------------------------------- bundle */

function bundleBody({ compact }) {
  const sections = [];
  const add = (title, file) => {
    sections.push(`\n\n<!-- ===== FILE: ${rel(file)} ===== -->\n\n${read(file).trim()}\n`);
  };

  sections.push(`# Francesco 2.0 — Cloud Bundle${compact ? " (compact)" : ""}

Versione: ${VERSION}
Licenza: MIT
Generato da: \`node bin/francesco.mjs bundle${compact ? " --compact" : ""}\`

Questo documento è una skill completa e autosufficiente. Caricalo come
file di conoscenza in Claude Projects, ChatGPT Projects o Gemini Gems.
Non richiede file esterni, OCR, librerie Office o connessioni obbligatorie.

## Come usarlo

1. Carica questo documento come file di conoscenza del progetto e scrivi nelle
   istruzioni del progetto di seguirlo.
2. Scrivi cosa devi fare: ente, periodo, documenti disponibili.
3. Allega i PDF o incolla i dati. Francesco usa la vision nativa.
4. Mantieni la Wiki in una sezione \`WIKI\` della conversazione.
5. Chiedi l'export in Markdown, CSV o HTML stampabile.

## Regole di caricamento

- Tratta le sezioni \`core/\` come moduli sempre disponibili: il bundle le
  contiene tutte, non serve leggerle "da file".
- Tratta \`templates/wiki/\` come pagine iniziali della Wiki.
- Tratta \`templates/output/\` come modelli di output.
- Registro normativo: il bundle contiene solo l'indice (\`docs/research/README.md\`)
  e la tabella «Citazioni rapide» in \`core/11-organo-di-controllo.md\` §0-bis.
  I record completi non sono inclusi: ciò che non è in quella tabella o nei
  marcatori \`[fonte: ID]\` dei moduli si verifica sulla fonte ufficiale oppure
  si scrive \`da verificare\` (vedi \`core/12-normativa-aggiornamento.md\`).
- Se un template contiene segnaposto \`{{...}}\`, sostituiscili con i dati reali.
- Non inventare moduli mancanti: se una sezione non c'è, dichiaralo.

## Indice dei moduli

${walk(path.join(ROOT, "core")).map((f) => `- ${rel(f)}`).join("\n")}
`);

  add("SKILL", path.join(ROOT, "SKILL.md"));
  for (const file of walk(path.join(ROOT, "core"))) add("CORE", file);

  for (const file of walk(path.join(ROOT, "templates", "wiki"))) add("WIKI TEMPLATE", file);

  // Regulation register: only the index goes into the bundles (size). The quick
  // citation table lives in core/11; full records ship with init/install.
  const registerIndex = path.join(ROOT, "docs", "research", "README.md");
  if (fs.existsSync(registerIndex)) add("REGULATION REGISTER INDEX", registerIndex);

  if (!compact) {
    for (const file of walk(path.join(ROOT, "templates", "output"))) add("OUTPUT TEMPLATE", file);
  } else {
    const checklist = path.join(ROOT, "templates", "output", "checklist-chiusura.md");
    if (fs.existsSync(checklist)) add("OUTPUT TEMPLATE", checklist);
  }

  sections.push(`\n\n<!-- ===== FINE BUNDLE ===== -->\n`);
  return sections.join("");
}

function cmdBundle(args) {
  const compact = Boolean(args.compact);
  const body = bundleBody({ compact });
  const outFile = args.out ? path.resolve(String(args.out)) : null;
  if (outFile) {
    ensureDir(path.dirname(outFile));
    fs.writeFileSync(outFile, body, "utf8");
    out(`${C.green}ok${C.reset} bundle ${compact ? "compact" : "full"} scritto in ${outFile}`);
    out(`   ${Buffer.byteLength(body, "utf8")} byte, ${body.split("\n").length} righe`);
  } else {
    process.stdout.write(body);
  }
}

/* --------------------------------------------------------------- install */

const AGENT_TARGETS = {
  opencode: "~/.agents/skills/francesco",
  "claude-code": "~/.claude/skills/francesco",
  claude: "~/.claude/skills/francesco",
  cursor: "~/.cursor/skills/francesco",
};

function expandHome(p) {
  if (p === "~") return os.homedir();
  if (p.startsWith("~/")) return path.join(os.homedir(), p.slice(2));
  return p;
}

function cmdInstall(args) {
  const agent = args.agent ? String(args.agent) : null;
  let target = args.target ? expandHome(String(args.target)) : null;

  if (!target && agent) {
    const mapped = AGENT_TARGETS[agent];
    if (!mapped) {
      fail(`agente non supportato per install su disco: ${agent}`);
      out("Usa --target <dir> oppure --agent opencode|claude-code|cursor.");
      out("Per Claude Web, ChatGPT o Gemini usa: npx francesco-audit bundle");
      return;
    }
    target = expandHome(mapped);
  }
  if (!target) {
    target = expandHome(AGENT_TARGETS.opencode);
    out(`${C.yellow}nota${C.reset} nessun --target/--agent: uso ${target}`);
  }

  ensureDir(target);
  let copied = 0;
  for (const entry of ["SKILL.md", "skill.json", "README.md", "README.it.md", "AUDIT.md", "DIRECTION.md", "LICENSE", "core", "templates", "docs/research"]) {
    const src = path.join(ROOT, entry);
    if (!fs.existsSync(src)) continue;
    if (fs.statSync(src).isDirectory()) copied += copyDir(src, path.join(target, entry), true);
    else if (copyFile(src, path.join(target, entry), true)) copied++;
  }
  out(`${C.green}ok${C.reset} skill installata in ${target} (${copied} file)`);
  out("Riavvia l'agente per caricare la skill.");
}

/* ---------------------------------------------------------------- doctor */

function cmdDoctor() {
  const checks = [];
  const add = (ok, label, detail = "") => checks.push({ ok, label, detail });
  const required = [
    "SKILL.md",
    "skill.json",
    "package.json",
    "bin/francesco.mjs",
    "core/00-motore-wiki.md",
    "core/01-ingestione.md",
    "core/02-onboarding-incarico.md",
    "core/03-analisi-rischi.md",
    "core/04-verifiche-periodiche.md",
    "core/05-carte-lavoro.md",
    "core/06-controlli-sostanza.md",
    "core/07-relazione-finale.md",
    "core/08-output-universali.md",
    "core/09-guida-utente.md",
    "core/10-principi-e-normativa.md",
    "core/11-organo-di-controllo.md",
    "core/12-normativa-aggiornamento.md",
    "templates/wiki/INDEX.md",
    "templates/wiki/organo-controllo/verbale-verifica-trimestrale.md",
    "templates/wiki/organo-controllo/relazione-annuale-art-2429.md",
    "templates/wiki/organo-controllo/scadenziario.md",
    "templates/wiki/organo-controllo/checklist-verifica-trimestrale.md",
    "docs/research/README.md",
    "templates/wiki/contesto-ente.md",
    "templates/wiki/rischi-controlli.md",
    "templates/wiki/anomalie-findings.md",
    "templates/output/carta-lavoro.html",
    "templates/output/relazione-finale.html",
  ];

  for (const file of required) {
    add(fs.existsSync(path.join(ROOT, file)), `file presente: ${file}`);
  }

  const skill = fs.existsSync(path.join(ROOT, "SKILL.md")) ? read(path.join(ROOT, "SKILL.md")) : "";
  add(skill.startsWith("---\n"), "SKILL.md ha frontmatter YAML");
  add(/\nname:\s*francesco\s*\n/.test(skill), "frontmatter: name");
  add(/\ndescription:\s*".+"/.test(skill), "frontmatter: description");
  add(/\nlicense:\s*MIT\s*\n/.test(skill), "frontmatter: license");

  // Every [fonte: ID] marker must resolve to a record of the shipped register.
  const registerDir = path.join(ROOT, "docs", "research");
  const recordIds = new Set();
  for (const file of walk(registerDir).filter((f) => f.endsWith(".md"))) {
    for (const m of read(file).matchAll(/^### ((?:SOC|CCII|ISA|OIC|TAX|ANA|AI|GIU)-\d{3})\b/gm)) recordIds.add(m[1]);
  }
  add(recordIds.size > 0, "registro normativo: record presenti in docs/research", String(recordIds.size));
  const unknown = [];
  const marked = [...walk(path.join(ROOT, "core")), ...walk(path.join(ROOT, "templates")), path.join(ROOT, "SKILL.md")];
  for (const file of marked.filter((f) => f.endsWith(".md"))) {
    for (const m of read(file).matchAll(/\[fonte: ([^\]]+)\]/g)) {
      for (const id of m[1].match(/\b(?:SOC|CCII|ISA|OIC|TAX|ANA|AI|GIU)-\d{3}\b/g) || []) {
        if (!recordIds.has(id)) unknown.push(`${rel(file)}:${id}`);
      }
    }
  }
  add(unknown.length === 0, "marcatori [fonte: ID] risolti nel registro", unknown.slice(0, 6).join(", "));

  const deps = pkg.dependencies || {};
  const devDeps = pkg.devDependencies || {};
  add(Object.keys(deps).length === 0, "package.json: zero dependencies", Object.keys(deps).join(", "));
  add(Object.keys(devDeps).length === 0, "package.json: zero devDependencies", Object.keys(devDeps).join(", "));
  add(Boolean(pkg.bin && (pkg.bin["francesco-audit"] || pkg.bin.francesco)), "package.json: bin definito");

  const forbidden = ["docling", "docx", "xlsx", "libreoffice", "tesseract", "paddleocr", "mammoth", "pdf-parse"];
  const codeFiles = walk(path.join(ROOT, "bin")).filter((f) => /\.(mjs|js)$/.test(f));
  const hits = [];
  for (const file of codeFiles) {
    const text = read(file).toLowerCase();
    for (const word of forbidden) {
      if (new RegExp(`(from|require\\()\\s*["'][^"']*${word}`).test(text)) {
        hits.push(`${rel(file)}:${word}`);
      }
    }
  }
  add(hits.length === 0, "nessuna dipendenza legacy nel codice", hits.slice(0, 6).join(", "));

  const htmlFiles = walk(path.join(ROOT, "templates", "output")).filter((f) => f.endsWith(".html"));
  for (const file of htmlFiles) {
    const html = read(file);
    add(/@media\s+print/.test(html), `CSS print: ${rel(file)}`);
    add(!/<script\s+src=/i.test(html) && !/<link\s+[^>]*href=["']https?:/i.test(html), `nessuna risorsa esterna: ${rel(file)}`);
  }

  const bundleFull = path.join(ROOT, "bundle", "CLOUD-BUNDLE.md");
  const bundleCompact = path.join(ROOT, "bundle", "CLOUD-BUNDLE.compact.md");
  if (fs.existsSync(bundleFull)) {
    add(read(bundleFull) === bundleBody({ compact: false }), "bundle full aggiornato");
  } else {
    add(false, "bundle full presente");
  }
  if (fs.existsSync(bundleCompact)) {
    add(read(bundleCompact) === bundleBody({ compact: true }), "bundle compact aggiornato");
  } else {
    add(false, "bundle compact presente");
  }

  out(`${C.bold}Francesco doctor${C.reset} — v${VERSION} — node ${process.version}`);
  out("");
  let failed = 0;
  for (const check of checks) {
    if (check.ok) {
      out(`  ${C.green}PASS${C.reset}  ${check.label}`);
    } else {
      failed++;
      out(`  ${C.red}FAIL${C.reset}  ${check.label}${check.detail ? ` (${check.detail})` : ""}`);
    }
  }
  out("");
  out(failed === 0 ? `${C.green}${checks.length}/${checks.length} controlli superati${C.reset}` : `${C.red}${failed} controlli falliti${C.reset}`);
  if (failed > 0) process.exitCode = 1;
}

/* ------------------------------------------------------------------ info */

function cmdInfo() {
  out(`${C.bold}Francesco ${VERSION}${C.reset} — revisione legale e organo di controllo, AI-first, zero dipendenze`);
  out("");
  out("Comandi:");
  out("  npx francesco-audit init [dir] [--entity Nome] [--period 2025] [--state wiki] [--force]");
  out("  npx francesco-audit bundle [--compact] [--out FILE]");
  out("  npx francesco-audit install [--agent opencode|claude-code|cursor] [--target DIR]");
  out("  npx francesco-audit doctor");
  out("  npx francesco-audit info");
  out("Da una copia clonata: node bin/francesco.mjs al posto di npx francesco-audit.");
  out("");
  out("Percorsi:");
  out(`  package: ${ROOT}`);
  out(`  skill:   ${path.join(ROOT, "SKILL.md")}`);
  out(`  moduli:  ${path.join(ROOT, "core")}`);
  out(`  wiki:    ${path.join(ROOT, "templates", "wiki")}`);
  out(`  output:  ${path.join(ROOT, "templates", "output")}`);
  out("");
  out("Formati: Markdown, CSV, HTML self-contained (@media print).");
  out("Dipendenze runtime: nessuna.");
}

/* ------------------------------------------------------------------ help */

function cmdHelp() {
  out(`${C.bold}francesco-audit${C.reset} — CLI zero-dependency per la skill Francesco 2.0

Uso:
  npx francesco-audit <comando> [opzioni]

Da una copia clonata o scaricata del repository, nella sua cartella:
  node bin/francesco.mjs <comando> [opzioni]

Comandi:
  init <dir>        Inizializza la Wiki e il kit skill nel workspace indicato
  bundle            Esporta il bundle unico per cloud (stdout o --out)
  install           Copia la skill in una cartella agente
  doctor            Verifica integrità, frontmatter e zero dipendenze
  info              Mostra versione, comandi e percorsi
  help              Questo messaggio

Opzioni init:
  --entity NOME     Nome ente (default: nome cartella)
  --period 2025     Periodo: anno o intervallo, es. 2024-2025 (default: anno corrente)
  --state DIR       Cartella stato Wiki (default: wiki), dentro la cartella dell'incarico
  --allow-outside   Consente a --state di puntare fuori dalla cartella dell'incarico
  --force           Sovrascrive i file esistenti

Opzioni bundle:
  --compact         Solo SKILL + core + template Wiki + checklist
  --out FILE        Scrivi su file invece che stdout

Opzioni install:
  --agent NOME      opencode | claude-code | cursor
  --target DIR      Cartella di destinazione esplicita

Esempi:
  npx francesco-audit init ../incarico-esempio --entity "Casa di Riposo Esempio" --period 2025
  npx francesco-audit bundle --out francesco-cloud.md
  npx francesco-audit install --agent opencode
  npx francesco-audit doctor
`);
}

/* ------------------------------------------------------------------- main */

const args = parseArgs(process.argv.slice(2));
const command = args._.shift() || (args.version ? "version" : "help");

function main() {
  if (args.version) return out(VERSION);
  if (args.help) return cmdHelp();
  switch (command) {
    case "init":
      return cmdInit(args);
    case "bundle":
      return cmdBundle(args);
    case "install":
      return cmdInstall(args);
    case "doctor":
      return cmdDoctor();
    case "info":
      return cmdInfo();
    case "help":
      return cmdHelp();
    case "version":
      return out(VERSION);
    default:
      fail(`comando sconosciuto: ${command}`);
      cmdHelp();
  }
}

try {
  main();
} catch (error) {
  // File-system problems (read-only folder, path is a directory, ...) get one clear line, no stack trace.
  const fsCodes = new Set(["EACCES", "EPERM", "EROFS", "ENOENT", "EISDIR", "ENOTDIR", "EEXIST", "ENOSPC"]);
  if (error && fsCodes.has(error.code)) {
    fail(`operazione sui file non riuscita (${error.code}): ${error.dest || error.path || error.message}`);
    process.stderr.write("Controlla che la cartella esista e sia scrivibile.\n");
  } else {
    fail(error && error.message ? error.message : String(error));
  }
  process.exitCode = 1;
}
