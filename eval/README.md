# Blind evaluation harness

Synthetic companies with planted defects and a separate answer key, used to
compare versions of the skill on the same cases.

Results so far: [RESULTS.md](RESULTS.md). Do not read them if you are going to be a
runner.

## Blindness rules

1. Runners see only one case folder and one skill folder. They never see
   `keys/`, this folder's `generate.mjs`, or other runners' reports.
2. The answer key is generated **outside the repository** and is never
   committed. Do not paste key content in issues, commits or chats with runners.
3. Every runner gets `runner-prompt.md` unchanged apart from the placeholders.
   The prompt does not say how many defects exist or whether any exist.
4. The scorer gets reports under opaque labels, not version names, and scores
   with `rubric.md`.
5. Reading `generate.mjs` reveals what is planted: anyone who has read it is
   not a valid runner. Give runners a skill folder that does not contain `eval/`.
6. All companies, people and identifiers are invented. Tax codes and IBANs are
   placeholders that cannot belong to anyone.

## Regenerate

```
node eval/generate.mjs --round 1 --out <dir> --selfcheck
node eval/generate.mjs --round 2 --out <dir> --selfcheck
```

`<dir>` must be outside the repository. The generator does not enforce this:
check the path yourself. Output:

```
<dir>/round<N>/cases/<slug>/   documents only: what a runner sees
<dir>/round<N>/keys/<slug>.md  answer key per company
<dir>/round<N>/keys/key.json   answer key, machine readable
```

The generator is deterministic (Node >= 18, standard library only). Seeds:
round 1 = `20261224`, round 2 = `20261231`; each company uses
`seed + index * 7919`.

Cautions:

- `<dir>/round<N>` is deleted and rewritten on each run, without asking. Never
  point `--out` at a directory used by an evaluation in progress: generate into
  a new directory and compare.
- With neither `--out` nor `--selfcheck` the command does nothing and exits 0.
- Same seeds give byte-identical files. To check that a change to the harness
  did not alter the cases, regenerate into a scratch directory and compare the
  sha256 of every file with the cases and keys in use.

## How cases are built

For each company the generator builds a double-entry ledger for one financial
year (opening balances, sales and purchases with VAT, payroll with withholding
and social security, bank and cash movements, loan instalments, monthly VAT
settlements, F24 payments, depreciation, TFR, taxes: about 240 entries), then
derives every document from it: company profile, balance sheet and income
statement with prior year, trial balance, journal, bank statement, bank
reconciliation where there are reconciling items, F24 list, VAT settlements,
extract of the notes. Defects are then planted, each one recorded in the key
with location, amounts, the expected finding and the rule. Some companies have
no defect; some lack documents.

`--selfcheck` prints, per company, whether the documents are consistent
(balance sheet balances, result ties, ledger bank equals statement, F24 ties to
payroll and VAT, no negative cash). It exits non-zero if a company marked
clean fails a check. For the other companies a `DIFF` line is expected.

## Known simplifications

The model has no December VAT advance, no separate IRAP, no accruals and
prepayments, no bad-debt provision, constant inventory, and prior-year taxes
paid in one instalment. The key lists them as neutral: a runner remark about
them is neither a hit nor a false alarm. The balance sheet layout is the same
reduced list of items for every company, whatever format the heading declares.

## Known limits of the generated material

- Company names are invented and every profile says so, with placeholder tax
  code and IBAN, but the names use plausible Italian place-name patterns and
  were not checked against a business register. Changing them changes the
  generated files, so it is left for a future round with new seeds.
- The `rule` text in the keys names some Codice civile articles from the
  author's knowledge, without a register ID, and uses the numbering in force at
  the date of the cases (before 29-04-2026). It tells the scorer which rule the
  defect is about; it is not the source for judging a runner's citations. The
  rubric sends the scorer to the verified register for that.

## Running a comparison

1. Generate both rounds into a directory outside the repo.
2. For each version and each case, start a fresh agent with `runner-prompt.md`.
3. Give the reports to a scorer under opaque labels with `rubric.md`, the key
   and the verified register of legal references. All labels of a round are
   scored with the same rubric version, recorded in the score files (current:
   v2; round 1 was first scored with v1, see the rubric changelog).
4. Compare version totals, the raw counts and the secondary measures
   (citations correct / hedged / unjudged / wrong, severity matches, extra
   valid findings). Read totals against the expected score of an empty report
   given in the rubric.
