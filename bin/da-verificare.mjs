#!/usr/bin/env node
// Generates docs/research/DA-VERIFICARE.md: every marker in the skill that still
// needs verification, with file and line, plus the open records of the register.
// Zero dependencies. Run: node bin/da-verificare.mjs (also part of "npm run bundle").
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const OPEN_LIST_PATH = path.join("docs", "research", "DA-VERIFICARE.md");

function mdFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...mdFiles(full));
    else if (entry.name.endsWith(".md")) out.push(full);
  }
  return out;
}

export function collectOpenMarkers(root = ROOT) {
  const files = [...mdFiles(path.join(root, "core")), ...mdFiles(path.join(root, "templates")), path.join(root, "SKILL.md")];
  const entries = [];
  for (const file of files) {
    const rel = path.relative(root, file).split(path.sep).join("/");
    fs.readFileSync(file, "utf8").split("\n").forEach((line, index) => {
      for (const m of line.matchAll(/\[fonte: ([^\]]*)\]/g)) {
        if (line[m.index - 1] === "`") continue; // the marker is being explained, not used
        const body = m[1].trim();
        let kind = null;
        if (body === "da verificare") kind = "senza record";
        else if (/— da verificare$/.test(body)) kind = "record aperto";
        else if (/— una sola lettura$/.test(body)) kind = "una sola lettura";
        if (!kind) continue;
        const ids = (body.match(/\b[A-Z]+-\d{3}\b/g) || []).join(", ");
        const text = line.replace(/\s*\[fonte: [^\]]*\]/g, "").replace(/\|/g, "/").replace(/\s+/g, " ").trim();
        entries.push({ where: rel + ":" + (index + 1), kind, ids, text: text.length > 150 ? text.slice(0, 147) + "…" : text });
      }
    });
  }
  return entries;
}

export function collectOpenRecords(root = ROOT) {
  const records = [];
  for (const file of mdFiles(path.join(root, "docs", "research"))) {
    let current = null;
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      const head = line.match(/^### ([A-Z]+-\d{3})\s*(?:—|-)?\s*(.*)$/);
      if (head) { current = { id: head[1], title: head[2].trim(), file: path.basename(file) }; continue; }
      const state = line.match(/^[-*]\s*\**Stato:?\**:?\s*(.*)$/);
      if (state && current) {
        if (/^\**da verificare/.test(state[1].trim())) records.push(current);
        current = null;
      }
    }
  }
  return records;
}

export function buildOpenList(root = ROOT) {
  const entries = collectOpenMarkers(root);
  const records = collectOpenRecords(root);
  const count = (kind) => entries.filter((e) => e.kind === kind).length;
  const lines = [
    "# Da verificare: elenco generato",
    "",
    "File generato da `node bin/da-verificare.mjs` (parte di `npm run bundle`): non",
    "modificarlo a mano. Un test controlla che sia allineato ai marcatori di",
    "`core/`, `templates/` e `SKILL.md`.",
    "",
    "Come leggerlo: ogni riga è un punto della skill su cui **non fare",
    "affidamento** finché la fonte non è stata aperta e riletta con la procedura",
    "di `core/12-normativa-aggiornamento.md`.",
    "",
    "| Tipo | Significato | Voci |",
    "|---|---|---|",
    "| senza record | affermazione che nessun record del registro copre | " + count("senza record") + " |",
    "| record aperto | il record esiste ma il suo stato è `da verificare` | " + count("record aperto") + " |",
    "| una sola lettura | record letto da un solo lettore | " + count("una sola lettura") + " |",
    "| **Totale** | | **" + entries.length + "** |",
    "",
    "## 1. Marcatori aperti nella skill",
    "",
    "| File:riga | Tipo | Record | Testo |",
    "|---|---|---|---|",
    ...entries.map((e) => "| `" + e.where + "` | " + e.kind + " | " + (e.ids || "—") + " | " + e.text + " |"),
    "",
    "## 2. Record del registro con stato `da verificare`",
    "",
    "Voci: " + records.length + ".",
    "",
    "| Record | Argomento | File |",
    "|---|---|---|",
    ...records.map((r) => "| " + r.id + " | " + r.title.replace(/\|/g, "/") + " | `" + r.file + "` |"),
    "",
  ];
  return lines.join("\n");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const text = buildOpenList();
  fs.writeFileSync(path.join(ROOT, OPEN_LIST_PATH), text);
  const n = collectOpenMarkers().length;
  process.stdout.write("DA-VERIFICARE.md: " + n + " marcatori aperti, " + collectOpenRecords().length + " record aperti\n");
}
