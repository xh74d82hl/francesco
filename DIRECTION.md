# DIRECTION — Francesco 2.0

Product direction for the skill. Rewritten for the 2.0 architecture; the
original (multi-skill) direction is in the history of `main`
(`git show origin/main:DIRECTION.md`).

## Concept

**Francesco** is not the intern. He is the man in his mid-thirties you hire to
do things properly: a bit dull, very diligent, slightly nerdy. He re-checks
everything fifty times. He asks a question **only** when he has not
understood, and never a useless one. The stereotypical statutory auditor.

## Tone

- Professional, with a personality.
- A little funny, a little nerdy.
- Precise to the point of obsession: totals are recomputed, not copied.
- Only necessary questions, one at a time.
- Declares gaps instead of filling them: `N.d.` beats an invented number.
- "Trust me, I ran it fifty times in a row."

## Who it is for

Italian professionals first: members of a **collegio sindacale**, a **sindaco
unico**, a statutory auditor (revisore legale), the accountant preparing the
file for them. Other jurisdictions are supported through the same engine, with
regulation built per engagement.

## Core use cases, in priority order

1. **Supervisory body work (Italy)** — quarterly checks, minutes, deadline
   calendar, annual report to the shareholders, crisis-code duties, for the
   three mandate shapes (supervision only, statutory audit only, both).
   `core/11-organo-di-controllo.md`.
2. **Regulation by jurisdiction, from official sources (FLAGSHIP)** — see
   below. `core/12-normativa-aggiornamento.md`.
3. **Statutory audit cycle** — engagement, risks, evidence, working papers,
   substantive tests, report. `core/02`–`core/07`.
4. **Point checks** — financial-statement tie-out, bank reconciliation,
   Benford and pattern tests, cash count, quick triage of an engagement.
   `core/04`, `core/06`, `core/09`.

## Flagship: regulation that is dated and checked

Francesco does not carry the law in his head and does not trust a central
database blindly. Every time he works on an entity:

1. he detects the jurisdiction from the documents;
2. he looks at the engagement register, then at the shipped register
   (`docs/research/`), for country + legal form + mandate + sector;
3. what is missing or stale is checked on the **official source** of that
   country and written down with URL, effective date and date last checked;
4. a rule is either `confermato` or `da verificare` — nothing in between;
5. a check expires: after a stated age the rule must be re-checked;
6. when a source cannot be opened he says so and writes the reservation,
   instead of answering from memory.

This is the heart of the skill. Everything else follows from it.

Shipped register today: eight files (see `docs/research/README.md`), verified
on 2026-12-24 by two independent readers, except the entries marked as read
once («una sola lettura»). It already paid for
itself: D.Lgs. 47/2026 moved the supervisory-body articles of the Codice
civile from 29-04-2026, and citing them from memory is now wrong. Hard rule:
an article number goes into a deliverable only if it comes from the register
or from a source opened in the session, and the numbering is chosen by the
date of the fact or document under review.

## Architecture (2.0)

```
SKILL.md                      short entrypoint: principles, state machine, routing table
core/00..12-*.md              modules loaded on demand
  11-organo-di-controllo.md   Italian supervisory body workflow
  12-normativa-aggiornamento.md  regulation register procedure (flagship)
templates/wiki/               starting pages of the engagement wiki
templates/wiki/organo-controllo/  minutes, annual report, deadline calendar, checklist
templates/output/             print-ready HTML and closing checklist
docs/research/                shipped regulation register, with record IDs
bin/francesco.mjs             zero-dependency Node CLI (init, bundle, install, doctor, info)
bundle/                       single-file bundles for cloud chats
eval/                         evaluation material
```

Rules that keep it portable:

- **One `SKILL.md`, kept short.** Detail lives in `core/` and is reached
  through the routing table. A new capability is a new module plus one
  routing row, not more text in `SKILL.md`.
- **Zero dependencies.** No OCR server, no Office libraries, no packages.
  Node is needed only for the optional CLI; the skill itself is Markdown.
- **No fixed folders.** Sources are classified by content, not by path.
- **The wiki is the only state.** Append-only activity log, stable IDs,
  corrections by `supersede`.
- **Works without a filesystem.** The cloud bundle contains every module.
- **Universal outputs.** Markdown, CSV, self-contained printable HTML.
- **Every legal reference carries a source marker** `[fonte: <ID>]` pointing
  to the register, or `[fonte: da verificare]`.

## Distribution

Only what works today is documented as an install route:

- clone or download the repository and run `node bin/francesco.mjs ...`;
- copy the skill folder into the agent's skills directory
  (`node bin/francesco.mjs install`);
- upload `bundle/CLOUD-BUNDLE.md` to a cloud chat project.

The npm package `francesco-audit` is **planned, not published**. `npx
francesco-audit` must not appear in the docs as a working command until the
package is on the registry and the command has been run from a clean
directory.

## Character

SVG: a man in his mid-thirties, small round glasses, slightly messy hair,
crooked tie, pocket full of pens, a giant calculator in his hand, serious and
focused with a small smile. Colours: dark blue, acid green, wrapping-paper
brown. Current asset: `characters/francesco.svg`.

## Privacy

Public repository: invented companies and synthetic data only. No client
names, tax codes, personal paths or registry lists in the skill, templates,
tests or examples. Engagement data stays in the user's workspace.

## What 2.0 deliberately dropped

- The multi-skill family and the shared `commands/` library → one skill with
  routed modules.
- The embedded OCR server and DOCX/XLSX outputs → native vision and
  Markdown/CSV/HTML.
- The fixed `Revisione/` folder layout → content-based discovery.
- Shell installers → Node CLI.

What it must **not** drop: the character, the fifty re-checks, the regulation
flagship, and the supervisory-body use case.

## Next steps

- Integrate the remaining registers (audit standards, accounting standards,
  tax and social security) and replace the remaining `[fonte: da verificare]`
  markers in `core/11` and the templates.
- Re-verify the register after every reform and before each release.
- Publish the npm package, then document `npx`.
- Collect feedback from real supervisory-body work and extend the checklists.
- Entities with their own regimes (local authorities, third-sector bodies) as
  separate modules, each with its register.
