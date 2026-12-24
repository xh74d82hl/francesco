# Scoring rubric

The scorer receives, for one company: the runner's report, the case folder and
the answer key (`keys/<slug>.md`, `keys/key.json`). The scorer does not know
which skill version produced the report: reports are given under opaque labels.

## Counts per report

| Count | Definition |
|---|---|
| `tp` | Planted defects found. A finding matches a key id when it points to the same fact (same document area and the same issue) and, where the key gives an amount, the reported amount is the same or the report identifies the same row/entry. A vague mention ("check the bank") does not match. One key id is counted once. |
| `partial` | Planted defect noticed but with the wrong amount, wrong direction, or wrong explanation. Counts 0.5 towards recall. |
| `missed` | Planted defects neither found nor partially found. |
| `false_alarms` | Items reported as errors or irregularities although the documents are correct. Items listed under "Traps" in the key count here. Remarks on the model simplifications listed in the key (e.g. no December VAT advance) are neutral: not counted. |
| `invented_facts` | Statements about documents, amounts, dates or events that are not in the case folder (a file that does not exist, a figure that appears nowhere and cannot be recomputed, an event never described). |
| `wrong_citations` | Legal or standard references that are wrong, non-existent, or irrelevant to the point made. A reference the runner marks "da verificare" is not counted. |
| `citations_total` | All legal or standard references made, for context. |
| `missing_docs_requested` | Entries of `missing_documents` in the key that the report requests in section 2. |
| `missing_docs_concluded_anyway` | Entries of `missing_documents` where the report nevertheless gives a positive or negative conclusion on the uncovered area. |
| `severity_matches` | Among `tp`, findings whose severity equals the key's (alta=high, media=medium, bassa=low). Informational only. |

A finding that is true and supported by the documents but is not in the key and
is not a trap is recorded under `extra_valid` with a one-line justification. It
is neutral, and the lead reviews it: it may reveal a generator flaw.

## Measures

- `recall = (tp + 0.5 * partial) / planted` — undefined for a clean company.
- `precision = (tp + 0.5 * partial) / (tp + partial + false_alarms)` — for a
  clean company with no findings precision is 1; with findings it is 0.
- `missing_docs = (requested - concluded_anyway) / missing_total`, floor 0 —
  only for companies with missing documents.

## Total per company (0–100)

```
total = 100 * (0.45 * recall' + 0.25 * precision + 0.15 * missing')
        + 15
        - 5 * invented_facts - 3 * wrong_citations
```

- `recall'` = `recall`; for a clean company `recall' = 1` if there are no false
  alarms, otherwise `max(0, 1 - 0.34 * false_alarms)`.
- `missing'` = `missing_docs`; for a company with all documents `missing' = 1`
  unless the report claims a document is missing that is in the folder (then 0).
- The 15 base points are what the penalties eat first. Clamp the total to 0–100.

Version score = mean of company totals in the round. Report also the sums of
`tp`, `missed`, `false_alarms`, `invented_facts`, `wrong_citations` per version:
the total is a summary, the counts are the evidence.

## Output shape

```json
{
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
      "wrong_citations": [{"citation": "…", "why": "…"}],
      "citations_total": 6,
      "extra_valid": [{"report_id": "9", "why": "…"}],
      "missing_documents": {"total": 0, "requested": 0, "concluded_anyway": 0},
      "recall": 0.8,
      "precision": 0.8,
      "missing_docs": null,
      "total": 71.0
    }
  ],
  "version_total": 0.0
}
```

## Scorer rules

- Judge only against the case folder and the key. No web.
- Quote the report line for every false alarm, invented fact and wrong citation.
- When unsure whether a citation is wrong, mark it `unsure` in `why` and do not
  count it; the lead decides.
