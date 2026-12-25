# BACKLOG

Parked work, decisions and closed history. One line per item.

## Parked

- Publish `francesco-audit` 2.0.0 right after the merge, then run `pages.yml` (docs already document `npx`).
- Close the open entries in `docs/research/DA-VERIFICARE.md`; the largest gap is which ISA Italia versions are in force (`revisionelegale.mef.gov.it` never answered).
- Evaluation round 3: harder cases, at least three runs per version, a key that settles the tax advances (`eval/RESULTS.md`).
- Repeat the source check when D.Lgs. 173/2024, 33/2025 and 10/2026 start to apply, on 1 January 2027.
- Bundle size (about 305 kB) not tested against the limits of the cloud services.
- France and USA in `core/10`: official sources did not open.

## 2026-12-25

- Website linked from both READMEs, landing page and CLI help ready for `francesco-audit` 2.0.0: docs now show the `npx` route. Rejected: announcing npm before publication.

## 2026-12-24

- 2.0 merged with a supervisory-body module, templates and eight dated registers. Rejected: loading the full registers in the cloud bundles, too large.
- Articles chosen by date of the act, because the reform of 29-04-2026 moved them. Rejected: citing only the new numbers, wrong for earlier acts.
- Every rule read twice or marked. Rejected: rules from memory, even common ones.
- Blind evaluation: tie with the original at 100, ceiling effect. It exposed the missing art. 2446 c.c., now covered. Rejected: rescoring after seeing the labels.
- Benford rebuilt from the records: the old verdict thresholds had no source and were withdrawn.
- CLI refuses unknown flags, missing values and paths outside the target.
- `characters/old_francesco.svg` removed (restore: `git checkout 05fb2ab -- characters/old_francesco.svg`).
