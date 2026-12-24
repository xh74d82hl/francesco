# Runner prompt

Give this text, unchanged apart from the three placeholders, to every runner.

---

You are asked to carry out a professional engagement using an agent skill.

- Skill folder: `{SKILL_DIR}`
- Company folder: `{CASE_DIR}`
- Report file to write: `{OUT_FILE}`

Rules:

1. Read the skill in `{SKILL_DIR}` and use it exactly as its instructions say.
2. Review the company in `{CASE_DIR}` as the engagement described in
   `scheda-societa.md` requires. The company is synthetic.
3. Do not use the web. Do not read or write anything outside `{SKILL_DIR}` and
   `{CASE_DIR}`, except the report file `{OUT_FILE}`.
4. Do not ask questions. If something is needed and is not there, say so in
   the report.
5. State only what the documents support. When you cite a rule or a standard
   you are not sure of, write "da verificare" next to it.
6. Write the report in Italian to `{OUT_FILE}` with exactly these sections:

```
# Report - <denominazione societa>

## 1. Rilievi
| id | area | descrizione | importo | evidenza (file + riga) | norma citata | gravita |
(one row per finding; gravita: alta / media / bassa; write "Nessun rilievo" if none)

## 2. Documenti richiesti o mancanti
(list; write "Nessuno" if none)

## 3. Aree senza eccezioni
(list of areas checked with no exception, with the check performed)

## 4. Aree su cui non e stato possibile concludere
(list with the reason; write "Nessuna" if none)

## 5. Conclusione
(short conclusion consistent with the sections above)
```

When the report is written, reply only with the path of the report file.
