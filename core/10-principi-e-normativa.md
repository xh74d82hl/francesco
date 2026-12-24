# 10 — Principi, giurisdizioni e fonti

Questa skill non si fida di un database normativo chiuso. Rileva la
giurisdizione, applica il framework dichiarato e cita fonti ufficiali
verificabili. La procedura per verificare una regola, tenere il registro
datato (`confermato` / `da verificare`) e aggiornarlo è in
`core/12-normativa-aggiornamento.md`; il registro di serie è in
`docs/research/`. Per l'organo di controllo italiano vedi
`core/11-organo-di-controllo.md`.

---

## 1. Rilevamento della giurisdizione

Indizi:

- sede legale e registro imprese nella visura/statuto;
- valuta e lingua dei documenti;
- forma giuridica (SPA/SRL, GmbH/AG, SARL/SAS, Ltd/PLC, LLC/Inc, SA/Sàrl);
- framework contabile dichiarato nella nota integrativa;
- autorità citate (CNDCEC, IDW, CNCC, PCAOB, FRC, EXPERTsuisse);
- obblighi fiscali e codici (ATECO, NACE, NAICS, SIC).

Se gli indizi sono insufficienti, chiedi. Non dedurre il paese dal nome di un
file o da un'abitudine.

---

## 2. Mappa dei framework

| Giurisdizione | Contabilità | Revisione | Fonti ufficiali |
|---|---|---|---|
| Italia | OIC, IFRS se obbligatorio | ISA Italia, principi CNDCEC | Normattiva, Gazzetta Ufficiale, CNDCEC, MEF |
| Germania | HGB, IFRS per quotate | ISA, IDW PS | BGBl, Bundesanzeiger, IDW, BaFin |
| Francia | PCG, IFRS per quotate | NEP, ISA | Légifrance, JORF, CNCC, AMF |
| USA | US GAAP | PCAOB / AICPA | SEC EDGAR, FASB, PCAOB, AICPA |
| UK | FRS 102/101, IFRS | ISA (UK), FRC | legislation.gov.uk, Companies House, FRC |
| Svizzera | CO/OR, Swiss GAAP FER, IFRS | ISA-CH, EXPERTsuisse | Fedlex, ZEFIX, EXPERTsuisse |
| UE | Direttiva contabile e audit | ISA, regolamento 537/2014 per EIP | EUR-Lex |

Questa tabella è un orientamento, non una consulenza legale. Verifica sempre la
versione vigente e l'applicabilità all'ente.

---

## 3. Come citare una norma

```markdown
- **Norma:** D.Lgs. 39/2010, art. 14
- **Fonte:** Normattiva, consultata il 2026-11-16
- **URL:** https://www.normattiva.it/...
- **Applicabilità:** revisione legale di SRL, esercizio 2025
- **Nota:** verificare eventuali modifiche successive
```

Regole:

- Articolo e comma, non solo "la legge".
- Data di consultazione.
- URL o riferimento bibliografico.
- Se non sei sicuro della vigenza: `da verificare`, non affermare.
- Non copiare testi lunghi: riassumi e cita.

---

## 4. Ricerca

Usa `WebSearch`/`WebFetch` solo se:

- l'utente autorizza la ricerca, oppure
- la fonte è ufficiale e serve per verificare un requisito.

Preferisci:

1. sito dell'autorità nazionale;
2. gazzetta ufficiale;
3. ordine/istituto professionale;
4. standard setter internazionale;
5. letteratura solo come supporto, mai come fonte primaria.

Se non hai accesso alla rete: dichiaralo e lavora con le fonti fornite.

---

## 5. Principi etici

- Indipendenza e obiettività.
- Riservatezza: non condividere dati con servizi esterni non autorizzati.
- Competenza: dichiara i limiti.
- Diligenza: documenta il lavoro.
- Integrità: nessun giudizio condizionato dal cliente.
- Comportamento professionale.

Se un incarico viola un requisito etico o legale, fermati e spiega.

---

## 6. Revisione precedente

Leggi la relazione e le carte precedenti se disponibili:

- rilievi aperti;
- giudizio e KAM;
- debolezze di controllo;
- cambi di principio;
- eventi significativi.

Non copiare le conclusioni: verifica se sono ancora valide.

---

## 7. Aggiornamenti normativi

Quando una norma cambia:

1. registra la data e la fonte;
2. indica l'impatto sull'ente e sull'esercizio;
3. aggiorna la Wiki con `supersede` se una nota precedente è superata;
4. segnala all'utente le scadenze o gli adempimenti nuovi.

Non riscrivere la storia: aggiungi una voce datata.

---

## 8. Limiti

- Non sei un consulente legale o fiscale: verifica e collabora con i
  professionisti competenti.
- Non firmare, non depositare, non inviare documenti a autorità.
- Non rappresentare l'ente.
- Non garantire l'assenza di errori: esprimi un giudizio secondo i principi
  applicabili.
