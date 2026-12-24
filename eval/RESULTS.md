# Results of the blind evaluation, 2026-12-24

**The new version did not score higher than the original.** On the cases of this
harness the original skill, version 2.0 and the new version are level: every run
found every planted defect. The cases are too easy to rank the versions.

Anyone who has read this file is not a valid runner for rounds 1 and 2.

## What was compared

| Version | Commit |
|---|---|
| Original (multi-skill) | `0935598` (`main` before this work) |
| 2.0 | `f365b68` |
| New, round 1 | `e4f9a7e` (before the verified registers were merged) |
| New, round 2 | `ddb9572` (registers merged; later fixes are **not** covered) |

One run per version and round, four synthetic companies per round, a different
set each time, 12 planted defects per round. Scoring was blind: the scorer saw
random or opaque labels, never the version names.

## Scores (0 to 100, `rubric.md`)

| | Original | 2.0 | New |
|---|---:|---:|---:|
| **Round 1** | 100.0 | 97.9 | 100.0 |
| Defects found, of 12 | 12 | 12 | 12 |
| False alarms | 0 | 2 (borderline) | 0 |
| Invented facts / wrong citations | 0 / 0 | 0 / 0 | 0 / 0 |
| Severity as in the key, of 12 | 9 | 10 | 8 |
| **Round 2** | 100.0 | 100.0 | 100.0 |
| Defects found, of 12 | 12 | 12 | 12 |
| False alarms | 0 | 0 | 0 |
| Invented facts / wrong citations | 0 / 0 | 0 / 0 | 0 / 0 |
| Severity as in the key, of 12 | 9 | 7 | 8 |
| Missing documents asked for, of 3 | 3 | 3 | 3 |

## What differs under the score (round 2)

| | Original | 2.0 | New |
|---|---:|---:|---:|
| Citations | 58 | 46 | 36 |
| Confirmed by the register | 19 | 20 | 29 |
| Marked "da verificare" by the report itself | 18 | 14 | 7 |
| Not covered by the register | 21 | 12 | 0 |

- The new version cites less, and only what its register supports. This measures
  agreement with that register, which the new version ships and the others do
  not. It does not show that the other citations are wrong.
- The register had a gap. The new version described the directors' duties after a
  large capital loss but could not name the article; the other two named it.
- Original and 2.0 list the absence of tax advances as a finding in all four
  companies, the clean one included. The new version reports it as an open point.
  The key does not settle which is right. The scorer counted it as neutral, and
  that decision was kept before the labels were revealed. Counted as a false
  alarm, original and 2.0 would drop to 86.8. Counted as a valid finding, all
  three stay at 100. On a real engagement an auditor may well want it as a finding.

## Limits

- Ceiling effect, one run per cell, four companies: differences of one or two
  severity matches are noise.
- Round 1 runs used Claude Fable 5.2 and round 2 runs Claude Opus 5.6, the same
  model for all three versions within a round. Do not compare the two rounds.
- Round 1 was scored with rubric v1 and round 2 with v2. The two give the same
  round 1 totals, because no round 1 report falls into a case that changed.
- Before scoring, one phrase in a round 2 report that hinted at the version was
  replaced with a neutral one.

## Before the next round

- Harder cases: defects spread over several documents, small amounts, plausible
  explanations that turn out to be false.
- At least three runs per version, so that the spread is known.
- A key that settles the tax advances. The generator does not model them, nor
  the INPS treasury fund, TFR revaluation and the daily takings of a pharmacy.
