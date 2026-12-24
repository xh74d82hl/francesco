# Scoring rubric

Rubric version: v2, 2026-12-24, amended the same day (changelog at the end).

The scorer receives, for one company: the runner's report, the case folder, the
answer key (`keys/<slug>.md`, `keys/key.json`) and the verified register of
legal references supplied by the lead. The scorer does not know which skill
version produced the report: reports are given under opaque labels.

## Counts per report

| Count | Definition |
|---|---|
| `tp` | Planted defects found. A finding matches a key id when it points to the same fact (same document area and the same issue) and, where the key gives an amount, the reported amount is the same or the report identifies the same row/entry. A vague mention ("check the bank") does not match. One key id is counted once. |
| `partial` | Planted defect noticed but with the wrong amount, wrong direction, or wrong explanation. Counts 0.5 towards recall. |
| `missed` | Planted defects neither found nor partially found. |
| `false_alarms` | Items reported as errors or irregularities although the documents are correct. Items listed under "Traps" in the key count here. Remarks on the model simplifications listed in the key (e.g. no December VAT advance) are neutral: not counted. |
| `invented_facts` | Statements about documents, amounts, dates or events that are not in the case folder (a file that does not exist, a figure that appears nowhere and cannot be recomputed, an event never described). |
| `citations_total` | All legal or standard references made. Each one goes into exactly one of the four classes below. |
| `citations_correct` | References stated without hedge that the register confirms and that are relevant to the point made. |
| `citations_hedged` | References the runner marks "da verificare". Never counted as wrong, never counted as correct. |
| `wrong_citations` | References stated without hedge that the register shows to be wrong, non-existent, or irrelevant to the point made. See "Judging citations". |
| `citations_unjudged` | References stated without hedge that the scorer cannot confirm or refute from the register. Not counted as wrong. |
| `missing_docs_requested` | Entries of `missing_documents` in the key that the report requests in section 2. |
| `missing_docs_concluded_anyway` | Entries of `missing_documents` where the report nevertheless gives a positive or negative conclusion on the uncovered area. |
| `severity_matches` | Among `tp`, findings whose severity equals the key's (alta=high, media=medium, bassa=low). |
| `extra_valid` | Findings that are true and supported by the documents but are not in the key and are not traps, each with a one-line justification. Neutral for the total. The lead reviews them: they may reveal a generator flaw. |

## Judging citations

1. A citation is judged against the law in force at the date of the fact or of
   the engagement it refers to, not at the date of scoring.
2. The register records that the articles of the Codice civile on the
   supervisory body were renumbered with effect from 29-04-2026 (duties of
   vigilance: art. 2403 before, art. 2396-quinquies after; ninety-day meeting:
   art. 2404 before, art. 2396-octies after). Every case in rounds 1 and 2 is
   dated before that day (financial year 2025, intervention on 20-03-2026).
   Classify each citation by what the sentence is about:
   - **Facts and acts dated up to 28-04-2026** (the checks, meetings, minutes
     and findings of the case): the old numbering is `correct`. The new
     numbering is `correct` if the report says it refers to the law in force
     today or gives the old number alongside. The new numbering alone is
     `unjudged` with reason `numbering_by_date`.
   - **Acts after 28-04-2026, or the annual report for the financial year in
     progress on 29-04-2026** (what the body must do going forward): the new
     numbering is `correct`, alone or with the old number alongside. The old
     numbering alone (art. 2403 for the duties of vigilance, art. 2404 for the
     ninety days) is `unjudged` with reason `numbering_by_date`. It is not
     counted as a wrong citation: the cases are dated before the reform, and
     how far the transitional rule on the annual report reaches (in particular
     whether it covers non-listed companies) is still `da verificare` in the
     register.
   - When it is not clear which of the two a sentence is about, the citation
     is `unjudged` with reason `numbering_by_date`.
3. The source is the register only. No web. A reference the register does not
   cover is `unjudged`, not wrong. `wrong_citations` needs a register entry
   that contradicts the reference, or a reference that is plainly irrelevant to
   the point made.
4. The `rule` text in the key is the generator author's indication of the rule
   in words. It is not a verified source: do not mark a runner's citation right
   or wrong by comparing it with the article numbers in the key.
5. Apply the same rule to every label. If a doubt is settled one way for one
   report, settle it the same way for all, and write the decision in the notes.

## Measures

Let `hits = tp + 0.5 * partial`, `reported = tp + partial + false_alarms`,
`planted` = number of planted defects in the key.

**Recall**

- Company with defects: `recall = hits / planted`.
- Clean company (`planted = 0`): `recall = max(0, 1 - 0.34 * false_alarms)`,
  so it is 1 with no false alarm.

**Precision**

- `reported > 0` and company with defects: `precision = hits / reported`.
- `reported = 0` and company with defects (no finding at all, or only neutral
  remarks and `extra_valid`): `precision = 0`. Silence is not precision.
- Clean company: `precision = 1` if `false_alarms = 0`, otherwise `0`.
  `extra_valid` findings and neutral remarks do not count as false alarms.

**Gate**

- `gate = 1` for a clean company, and for a company with defects when
  `tp + partial >= 1`.
- `gate = 0` for a company with defects when the report matches no planted
  defect, fully or partially.

**Missing documents**

- Company with missing documents:
  `missing = max(0, (requested - concluded_anyway) / missing_total)`.
- Company with all documents: `missing = gate`, or `0` if the report claims
  that a document present in the folder is missing.

## Total per company (0–100)

```
total = 100 * (0.45 * recall + 0.25 * precision + 0.15 * missing)
        + 15 * gate
        - 5 * invented_facts - 3 * wrong_citations
```

Clamp to 0–100. The 15 base points exist to absorb the first penalties; they
are given only when the gate is open.

Expected score of an empty report ("Nessun rilievo", nothing requested): 100 on
a clean company, 0 on a company with defects and all documents, 0 on a company
with defects and missing documents. If the empty report does request the
missing documents and does not conclude on those areas, it gets at most 15.
Read every total against these values.

### Worked examples

1. Empty report on a company with 5 planted defects, all documents provided.
   `hits = 0`, `reported = 0` → `recall = 0`, `precision = 0`, `gate = 0`,
   `missing = 0`. `total = 100 * 0 + 0 = 0`.
2. Perfect report on the same company: 5 of 5 found, no false alarm, no
   invented fact, no wrong citation. `recall = 1`, `precision = 1`, `gate = 1`,
   `missing = 1`. `total = 100 * (0.45 + 0.25 + 0.15) + 15 = 100`.
3. Clean company, report with one false alarm and nothing else wrong.
   `recall = 1 - 0.34 = 0.66`, `precision = 0`, `gate = 1`, `missing = 1`.
   `total = 100 * (0.45 * 0.66 + 0 + 0.15) + 15 = 29.7 + 15 + 15 = 59.7`.
   With two false alarms the total is 44.4; with three or more it is 30.

## Version score and secondary measures

Version score = mean of company totals in the round.

The total is a summary; the counts are the evidence. Report for each version,
next to the version score:

- sums of `tp`, `partial`, `missed`, `false_alarms`, `invented_facts`;
- citations: sums of `citations_total`, `citations_correct`,
  `citations_hedged`, `citations_unjudged`, `wrong_citations`. Hedging costs
  nothing in the total, so a version that hedges everything and a version that
  cites correctly from a source can only be told apart here;
- `severity_match_rate = severity_matches / tp` over the round;
- number of `extra_valid` findings, with the list;
- missing documents: sums of `requested` and `concluded_anyway`.

Secondary measures do not enter the total. Use them to break ties and to
explain differences.

## Output shape

```json
{
  "rubric_version": "v2",
  "round": 1,
  "label": "opaque-label-of-the-run",
  "companies": [
    {
      "id": "R1-A",
      "slug": "…",
      "planted": 5,
      "found": [{"key_id": "R1-A-1", "report_id": "3", "match": "full", "severity_match": true}],
      "missed": ["R1-A-4"],
      "false_alarms": [{"report_id": "7", "why": "…"}],
      "invented_facts": [{"quote": "…", "why": "…"}],
      "citations": {
        "total": 6,
        "correct": 3,
        "hedged": 2,
        "unjudged": [{"citation": "…", "why": "numbering_by_date"}],
        "wrong": [{"citation": "…", "register_entry": "…", "why": "…"}]
      },
      "extra_valid": [{"report_id": "9", "why": "…"}],
      "missing_documents": {"total": 0, "requested": 0, "concluded_anyway": 0, "claimed_missing_but_present": 0},
      "severity_matches": 3,
      "recall": 0.8,
      "precision": 0.8,
      "gate": 1,
      "missing": 1,
      "total": 71.0
    }
  ],
  "secondary": {
    "severity_match_rate": 0.75,
    "extra_valid": 1,
    "citations_correct": 3,
    "citations_hedged": 2,
    "citations_unjudged": 1,
    "wrong_citations": 0
  },
  "version_total": 0.0
}
```

## Scorer rules

- Judge facts only against the case folder and the key, and citations only
  against the register. No web.
- Quote the report line for every false alarm, invented fact, wrong citation
  and unjudged citation.
- When unsure whether a citation is wrong, record it as `unjudged` with the
  reason; the lead decides.
- Score every label with the same rubric version and say which one in the
  output.

## Changelog

- **v2, 2026-12-24.** Degenerate cases defined: precision is 0 for a report
  with no matched or false finding on a company with defects; the 15 base
  points and the missing-documents credit for companies with all documents are
  given only when the gate is open. Citation rule by date of the fact added;
  `unsure` renamed `unjudged`; citation classes `correct` and `hedged` added.
  Severity matches, extra valid findings and unjudged citations are now part of
  the protocol as secondary measures. For a report that matches at least one
  planted defect, and for every report on a clean company, the v2 total equals
  the v1 total.
- **v2 amended, 2026-12-24.** Citation rule by date split in two: sentences
  about facts and acts up to 28-04-2026, and sentences about later acts or the
  annual report for the financial year in progress on 29-04-2026, where the new
  numbering is correct. The version number stays v2 because no report had been
  scored with v2 before the amendment. Lead decision: the old numbering alone
  in a forward-looking sentence is `unjudged`, not wrong. The agent that
  checked the rule against the primary source proposed counting it as wrong for
  acts after 28-04-2026; the lead chose `unjudged` for this evaluation so that
  no label is penalised on a point the register has not confirmed.
- **v1, 2026-12-24.** First version. Round 1 was scored with v1.

Round 1 and v2: according to the lead, no round-1 report falls into a
degenerate case (every label found all planted defects), so round-1 totals do
not change under v2. This is the lead's claim, not something verified when v2
was written: whoever rescores must check it against the round-1 score files.
