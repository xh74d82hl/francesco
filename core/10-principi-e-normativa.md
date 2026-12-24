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
| Italia | OIC (elenco in vigore: registro), IFRS se obbligatorio | principi adottati ex art. 11 D.Lgs. 39/2010 (ISA Italia: versione vigente da controllare sulle determine MEF/RGS), norme CNDCEC come prassi | Normattiva, Gazzetta Ufficiale, MEF/RGS, Fondazione OIC, CNDCEC |
| Germania | HGB, IFRS per quotate | ISA, IDW PS | BGBl, Bundesanzeiger, IDW, BaFin |
| Francia | PCG, IFRS per quotate | NEP, ISA | Légifrance, JORF, CNCC, AMF |
| USA | US GAAP | PCAOB / AICPA | SEC EDGAR, FASB, PCAOB, AICPA |
| UK | FRS 102/101, IFRS | ISA (UK), FRC | legislation.gov.uk, Companies House, FRC |
| Svizzera | CO/OR, Swiss GAAP FER, IFRS | ISA-CH, EXPERTsuisse | Fedlex, ZEFIX, EXPERTsuisse |
| UE | Direttiva contabile e audit | ISA, regolamento 537/2014 per EIP | EUR-Lex |

Questa tabella è un orientamento, non una consulenza legale. Verifica sempre la
versione vigente e l'applicabilità all'ente.

### 2.1 Italia: che cosa è verificato nel registro (2026-12-24)

- Revisione legale: principi applicabili [fonte: ISA-001], incarico
  [fonte: ISA-002], relazione [fonte: ISA-004], indipendenza [fonte: ISA-008].
- **Non verificato, da non dichiarare:** versioni vigenti degli ISA Italia
  [fonte: ISA-019 — da verificare]; adozione italiana di ISA 570 (Revised
  2024), ISA 240 (Revised) e ISA for LCE [fonte: ISA-020 — da verificare];
  ISQM Italia [fonte: ISA-021 — da verificare]. Le date IAASB sono fatti a
  livello IAASB [fonte: ISA-015, ISA-016, ISA-017]; rimanda l'utente alla
  determina MEF/RGS.
- Principi contabili: OIC in vigore dal 2 al 35, senza 6, 7, 22, 27
  [fonte: OIC-021]; OIC 34 Ricavi dagli esercizi che iniziano dal 1° gennaio
  2024 [fonte: OIC-010]; emendamenti dell'8 dicembre 2025 dagli esercizi
  2026 [fonte: OIC-015]; Documento Interpretativo 12 per i titoli del
  circolante 2025–2026 [fonte: OIC-016].
- Schemi e soglie di bilancio: `core/06` §11. Organo di controllo e crisi:
  `core/11`.
- Sostenibilità: calendario italiano e soglie transitorie
  [fonte: ISA-011, ISA-012]; direttiva (UE) 2025/794 [fonte: ISA-013];
  direttiva Omnibus (UE) 2026/470, da recepire entro il 19 marzo 2027
  [fonte: ISA-014 — una sola lettura].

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
