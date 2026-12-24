---
page: scadenziario
entity: "{{ENTE}}"
period: "{{PERIODO}}"
status: attivo
updated: "{{DATA}}"
owner: agente
---

# Scadenziario dell'organo di controllo — {{ENTE}}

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
- **Intervallo tra verifiche:** [90] giorni — fonte: [norma / statuto] [fonte: da verificare]
- **Termine dell'assemblea di bilancio:** [ordinario / maggior termine da statuto] [fonte: da verificare]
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
| Comunicazione del progetto all'organo e al revisore | art. 2429, c. 1, c.c. | [fonte: da verificare] | | | |
| Relazione dell'organo ai soci | art. 2429, c. 2, c.c. | [fonte: da verificare] | | | |
| Relazione di revisione (se `REV` / `VIG+REV`) | art. 14 D.Lgs. 39/2010 | [fonte: da verificare] | | | |
| Deposito presso la sede | art. 2429, c. 3, c.c. | [fonte: da verificare] | | | |
| Assemblea di approvazione | art. 2364 / 2478-bis c.c. | [fonte: da verificare] | | | |
| Deposito al registro delle imprese | art. 2435 c.c. | [fonte: da verificare] | | | |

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
| Sottoscrizione dichiarazioni fiscali | | se prevista | | [fonte: da verificare] |
| Scadenza del mandato | | sempre | | |

## Controllo dello scadenziario — [AAAA-MM-GG]

1. **Scadute / fuori termine:** [elenco o "nessuna"]
2. **Prossimi 30 giorni:** [elenco]
3. **Documenti da richiedere ora:** [elenco]
4. **Mandati in scadenza:** [elenco]

**Azioni consigliate (max 3):**

1.
2.
3.
