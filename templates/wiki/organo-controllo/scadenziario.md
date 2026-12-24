---
page: scadenziario
entity: "{{ENTE}}"
period: "{{PERIODO}}"
status: attivo
updated: "{{DATA}}"
owner: agente
---

# Scadenziario dell'organo di controllo — {{ENTE}}

> **Articoli: scegli per data.** Per riunioni, fatti e documenti fino al
> 28-04-2026 valgono i vecchi articoli (art. 2403, 2404, 2408, 2409 c.c.);
> dal 29-04-2026 quelli del D.Lgs. 47/2026 (art. 2396-quinquies, 2396-octies,
> 2396-ter, 2396-quater c.c.), con «già art. …» alla prima citazione. Usa la
> tabella «Citazioni rapide» di `core/11` §0-bis e non citare a memoria
> [fonte: SOC-001, SOC-002, SOC-006, SOC-021, SOC-022].
>
> Regole di calcolo: `core/11-organo-di-controllo.md` §8. I termini di legge
> si scrivono qui **solo dopo** averli confermati su norma e statuto
> (`core/12-normativa-aggiornamento.md`). Una riga `verbalizzata` non si
> modifica: le correzioni sono nuove righe.

## Incarico

- **Organo:** collegio sindacale / sindaco unico
- **Mandato:** `VIG` / `REV` / `VIG+REV`
- **Ruolo dell'utente:** [presidente / sindaco effettivo / sindaco unico / revisore]
- **Nomina:** [AAAA-MM-GG] — **scadenza:** assemblea di approvazione del bilancio [AAAA]
- **Chiusura esercizio:** [MM-GG]
- **Intervallo tra verifiche:** [90] giorni — massimo di legge: art. 2396-octies, c. 1, c.c. (già art. 2404 c.c.); [fonte: SOC-006]; un intervallo statutario più breve prevale (deduzione della skill, non testo di legge)
- **Termine dell'assemblea di bilancio:** [120 giorni / fino a 180 se previsto dallo statuto, per società tenute al consolidato o per particolari esigenze di struttura e oggetto] [fonte: SOC-026, SOC-029]
- **Compenso annuo deliberato:** [importo] (base del tetto di responsabilità) [fonte: SOC-015, SOC-016]
- **Referente per i documenti:** [ruolo — contatto fornito dall'utente]

## Verifiche periodiche

`data limite = data dell'ultima verifica eseguita + intervallo`

| ID | Data prevista | Data limite | Calcolo | Stato | Documenti richiesti il | Eseguita il | Verbale | Rilievi / follow-up |
|---|---|---|---|---|---|---|---|---|
| VP-AAAA-01 | | | ultima [data] + 90 gg | pianificata | | | VB-AAAA-NN | |

Stati: `pianificata → documenti richiesti → documenti ricevuti → eseguita → verbalizzata` · `annullata`

## Bilancio dell'esercizio [AAAA]

| Evento | Riferimento | Termine (confermato su fonte) | Data calcolata | Stato | Fonte / data controllo |
|---|---|---|---|---|---|
| Approvazione del progetto da parte degli amministratori | | | | | |
| Comunicazione del progetto all'organo e al revisore | art. 2429, c. 1, c.c. | almeno 30 giorni prima dell'assemblea [fonte: SOC-024] | | | |
| Relazione dell'organo ai soci | art. 2429, c. 2, c.c. | pronta per il deposito in sede [fonte: SOC-025] | | | |
| Relazione di revisione (se `REV` / `VIG+REV`) | disciplina della revisione legale | stesso deposito [fonte: da verificare] | | | |
| Deposito presso la sede | art. 2429, c. 3, c.c. | nei 15 giorni che precedono l'assemblea [fonte: SOC-025] | | | |
| Assemblea di approvazione | art. 2364, c. 2, c.c.; s.r.l.: art. 2478-bis, c. 1, c.c. | entro 120 giorni dalla chiusura; fino a 180 se lo statuto lo prevede, per società tenute al consolidato o per particolari esigenze di struttura e oggetto [fonte: SOC-026, SOC-029] | | | |
| Deposito al registro delle imprese | art. 2435, c. 1, c.c.; s.r.l.: art. 2478-bis, c. 2, c.c. | entro 30 giorni dall'approvazione [fonte: SOC-027, SOC-029] | | | |

## Riunioni di consiglio e assemblee

| Data | Organo | Convocazione ricevuta il | Partecipazione | Note |
|---|---|---|---|---|
| | CdA / assemblea | | sì / no (motivo) | |

## Altre scadenze

| Scadenza | Data | Applicabile se | Stato | Note |
|---|---|---|---|---|
| Scambio di informazioni con il revisore | | `VIG` | | |
| Valutazione annuale completa degli assetti | | sempre | | |
| Pianificazione e indipendenza | | `REV` / `VIG+REV` | | |
| Verifiche interim | | `REV` / `VIG+REV` | | |
| Inventario fisico e conferme esterne | | `REV` / `VIG+REV` | | |
| Attestazioni della direzione | | `REV` / `VIG+REV` | | |
| Versamenti con F24 (ritenute, contributi INPS, IVA mensile): giorno 16; sabato o festivo al primo giorno lavorativo successivo; dal 1° al 20 agosto entro il 20 agosto [fonte: TAX-001, TAX-002, TAX-004, TAX-005, TAX-007] | | sempre | | |
| IVA trimestrale per opzione: 16 maggio, 20 agosto, 16 novembre; quarto trimestre 16 marzo [fonte: TAX-008] | | liquidazione trimestrale | | |
| Comunicazioni delle liquidazioni periodiche IVA: 31 maggio, 30 settembre, 30 novembre, fine febbraio [fonte: TAX-009] | | soggetti IVA | | |
| Acconto IVA: 27 dicembre [fonte: TAX-010] | | soggetti IVA | | |
| INAIL, autoliquidazione: 16 febbraio [fonte: TAX-006] | | datori di lavoro | | |
| Dichiarazioni: IVA annuale 1° febbraio–30 aprile; Certificazione Unica 16 marzo; Redditi SC, IRAP e modello 770 31 ottobre (esercizio solare) [fonte: TAX-018, TAX-019, TAX-020, TAX-021] | | sempre | | |
| Sottoscrizione dichiarazioni fiscali | | se prevista | | [fonte: da verificare] |
| Scadenza del mandato (assemblea sul bilancio del terzo esercizio) [fonte: SOC-013] | | sempre | | |
| Scadenza dell'incarico di revisione (tre esercizi) e proposta motivata per il nuovo conferimento [fonte: ISA-002] | | `REV` / `VIG+REV` / revisore esterno | | |
| S.r.l.: verifica delle soglie di nomina [fonte: SOC-030, SOC-031] | | s.r.l. | | |
| Crisi o insolvenza nota: segnalazione scritta e motivata all'organo amministrativo [fonte: CCII-011]. Per la sola crisi la segnalazione è sempre tempestiva se interviene entro 60 giorni dalla conoscenza: soglia di sicurezza, non termine; oltre, la tempestività si valuta in concreto; per l'insolvenza la legge non indica i sessanta giorni [fonte: CCII-012] | | se crisi o insolvenza | | |

## Controllo dello scadenziario — [AAAA-MM-GG]

1. **Scadute / fuori termine:** [elenco o "nessuna"]
2. **Prossimi 30 giorni:** [elenco]
3. **Documenti da richiedere ora:** [elenco]
4. **Mandati in scadenza:** [elenco]

**Azioni consigliate (max 3):**

1.
2.
3.
