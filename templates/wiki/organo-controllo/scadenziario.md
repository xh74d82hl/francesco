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
- **Intervallo tra verifiche:** [90] giorni — massimo di legge: art. 2396-octies, c. 1, c.c. (già art. 2404 c.c.) [fonte: SOC-006]; un intervallo statutario più breve è ammesso (deduzione da «almeno», non testo espresso)
- **Termine dell'assemblea di bilancio:** [120 giorni / fino a 180 solo se lo statuto lo prevede e la società è tenuta al consolidato o lo richiedono particolari esigenze di struttura e oggetto] [fonte: SOC-026, SOC-029]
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
| Relazione di revisione (se `REV` / `VIG+REV`) | art. 14, c. 5, D.Lgs. 39/2010 | deposito in sede nei 15 giorni che precedono l'assemblea e finché il bilancio non è approvato, poi al registro delle imprese entro 30 giorni dall'approvazione; datata e firmata quando il deposito inizia (deduzione) [fonte: ISA-027] | | | |
| Deposito presso la sede | art. 2429, c. 3, c.c. | nei 15 giorni che precedono l'assemblea [fonte: SOC-025] | | | |
| Assemblea di approvazione | art. 2364, c. 2, c.c.; s.r.l.: art. 2478-bis, c. 1, c.c. | entro 120 giorni dalla chiusura; fino a 180 solo se lo statuto lo prevede e la società è tenuta al consolidato o lo richiedono particolari esigenze di struttura e oggetto (ragioni nella relazione sulla gestione) [fonte: SOC-026, SOC-029] | | | |
| Deposito al registro delle imprese | art. 2435, c. 1, c.c.; s.r.l.: art. 2478-bis, c. 2, c.c. | entro 30 giorni dall'approvazione [fonte: SOC-027, SOC-029] | | | |

## Riunioni di consiglio e assemblee

| Data | Organo | Convocazione ricevuta il | Partecipazione | Note |
|---|---|---|---|---|
| | CdA / assemblea | | sì / no (motivo) | |

## Altre scadenze

| Scadenza | Data | Applicabile se | Stato | Note |
|---|---|---|---|---|
| Scambio di informazioni con il revisore: «tempestivo», nessuna cadenza di legge [fonte: ISA-026] | | `VIG` | | |
| Valutazione annuale completa degli assetti | | sempre | | |
| Pianificazione e indipendenza | | `REV` / `VIG+REV` | | |
| Verifiche interim | | `REV` / `VIG+REV` | | |
| Inventario fisico e conferme esterne | | `REV` / `VIG+REV` | | |
| Attestazioni della direzione | | `REV` / `VIG+REV` | | |
| Scadenza del mandato (assemblea sul bilancio del terzo esercizio) [fonte: SOC-013] | | sempre | | |
| Scadenza dell'incarico di revisione (tre esercizi) e proposta motivata per il nuovo conferimento [fonte: ISA-002] | | `REV` / `VIG+REV` / revisore esterno | | |
| S.r.l.: verifica delle soglie di nomina [fonte: SOC-030, SOC-031] | | s.r.l. | | |
| Perdite 2021 sospese: assemblea che approva il bilancio 2026, **primavera 2027** (esercizio solare), o entro il maggior termine di 180 giorni, se applicabile [fonte: SOC-053, SOC-026]: se la perdita non è scesa sotto il terzo deve ridurre il capitale; se era sotto il minimo con delibera di rinvio, riduzione e aumento o trasformazione. Convocazione (anche da parte dell'organo, se gli amministratori sono inerti), relazione, osservazioni e deposito **non** sono mai stati sospesi [fonte: SOC-052] | | se perdite 2021 | | perdite 2022: primavera 2028; perdite 2020: assemblea del 2026 già passata, controlla la delibera [fonte: SOC-053] |
| Perdita oltre un terzo, regime ordinario: assemblea che approva il bilancio dell'esercizio successivo a quello in cui la perdita è emersa (perdita emersa nel 2026: bilancio 2027, primavera 2028; calcolo per esercizio solare). Se la perdita non è scesa sotto il terzo deve ridurre il capitale; in mancanza, ricorso al tribunale [fonte: SOC-045, SOC-048] | | se perdita oltre un terzo | | start-up e PMI innovative: secondo esercizio successivo; il ricorso al tribunale resta dovuto, perché l'art. 26 sposta solo il termine (lettura del testo) [fonte: SOC-045, SOC-048, SOC-062] |
| Crisi nota: segnalazione tempestiva; in ogni caso tempestiva se entro 60 giorni dalla conoscenza della crisi (soglia di sicurezza ai fini della responsabilità, non scadenza; non prevista per l'insolvenza) [fonte: CCII-012] | | se crisi | | l'obbligo di segnalare riguarda anche l'insolvenza [fonte: CCII-011] |

## Scadenze fiscali e previdenziali

Vale per tutti i versamenti con F24, contributi compresi [fonte: TAX-001, TAX-002], e per gli adempimenti fiscali di questa sezione: se cadono di sabato o in un giorno festivo slittano al primo giorno lavorativo successivo; dal 1° al 20 agosto, al 20 agosto [fonte: TAX-004, TAX-005]. Applica il rinvio prima di scrivere «tardivo».

| Scadenza | Data | Applicabile se | Stato | Note |
|---|---|---|---|---|
| Versamenti con F24 di ritenute, contributi INPS e IVA mensile: giorno 16 [fonte: TAX-001, TAX-002, TAX-007] | | sempre | | |
| IVA trimestrale per opzione: 16 maggio, 20 agosto, 16 novembre; quarto trimestre 16 marzo, oppure nei termini del saldo delle imposte da dichiarazione con maggiorazione [fonte: TAX-008] | | liquidazione trimestrale | | |
| Importi IVA fino a 100 euro: si versano con il periodo successivo, comunque entro il 16 dicembre (mensile) o il 16 novembre (trimestrale) [fonte: TAX-007, TAX-008] | | soggetti IVA | | non è un omesso versamento |
| Comunicazioni delle liquidazioni periodiche IVA: 31 maggio, 30 settembre, 30 novembre, fine febbraio (quarto trimestre anche con la dichiarazione IVA annuale presentata entro febbraio) [fonte: TAX-009] | | soggetti IVA | | |
| Acconto IVA: 27 dicembre [fonte: TAX-010]; nel 2026 è domenica, quindi lunedì 28 dicembre [fonte: TAX-004] | | soggetti IVA | | |
| Saldo di IRES e IRAP: ultimo giorno del sesto mese dopo la chiusura (esercizio solare: 30 giugno) [fonte: TAX-028]; se per legge il bilancio si approva oltre quattro mesi dalla chiusura: ultimo giorno del mese successivo all'approvazione; entro i trenta giorni successivi con lo 0,40% [fonte: TAX-028]; nel 2026 il termine del 30 giugno è prorogato al 20 luglio solo per chi ha un'attività con ISA (o è forfetario) e ricavi entro il limite; per gli altri resta il 30 giugno, o il 30 luglio con lo 0,40% (`core/11`, B.1) [fonte: TAX-028] | | soggetti IRES / IRAP | | termini propri, non il giorno 16; negli altri anni controlla le proroghe |
| Acconti di IRES e IRAP: seconda rata a novembre (esercizio solare) [fonte: TAX-028]; prima rata nel termine del saldo [fonte: TAX-028] | | soggetti IRES / IRAP | | termini propri, non il giorno 16 |
| INAIL, autoliquidazione: 16 febbraio; se rateizzata anche 16 maggio, 20 agosto, 16 novembre [fonte: TAX-005, TAX-006] | | datori di lavoro | | |
| Dichiarazioni: IVA annuale 1° febbraio–30 aprile; Certificazione Unica 16 marzo (30 aprile per le CU con soli redditi di lavoro autonomo abituale o provvigioni); Redditi SC, IRAP e modello 770 31 ottobre (esercizio solare) [fonte: TAX-018, TAX-019, TAX-020, TAX-021] | | sempre | | |
| Sottoscrizione dichiarazioni fiscali | | se prevista | | [fonte: da verificare] |

## Controllo dello scadenziario — [AAAA-MM-GG]

1. **Scadute / fuori termine:** [elenco o "nessuna"]
2. **Prossimi 30 giorni:** [elenco]
3. **Documenti da richiedere ora:** [elenco]
4. **Mandati in scadenza:** [elenco]

**Azioni consigliate (max 3):**

1.
2.
3.
