---
id: CL-___
entity: "{{ENTE}}"
period: "{{PERIODO}}"
area: Ricavi
assertions: [occorrenza, completezza, accuratezza, cut-off]
risk: R-___
status: bozza
prepared_by: agente
prepared_at: "{{DATA}}"
sources: []
---

# CL-___ — Ricavi e cut-off

## Obiettivo
Verificare che i ricavi siano reali, completi e registrati nel periodo corretto.

## Fonti
- Bilancio e nota integrativa (ricavi per categoria)
- Registro fatture / corrispettivi
- Contratti e ordini
- Documenti di trasporto / prestazioni
- Estratti conto incassi
- Note di credito e resi

## Procedura
1. Ottieni la popolazione delle fatture/ricavi e riconcilia con il bilancio.
2. Analizza per categoria, cliente, periodo e canale.
3. Testa il cut-off: fatture emesse prima/dopo la chiusura, servizi resi.
   Italia: conta la competenza, non l'incasso [fonte: OIC-028]. Beni: ricavo al
   trasferimento sostanziale di rischi e benefici, se l'importo è determinabile
   in modo attendibile [fonte: OIC-013]; il documento di trasporto prova la data
   di consegna o spedizione [fonte: OIC-040]; una fattura di gennaio può
   riguardare consegne di dicembre [fonte: OIC-042]; servizi resi e non ancora
   fatturati: fatture da emettere [fonte: OIC-041]. Articoli IVA dal 2027: `core/06` §8 [fonte: OIC-043].
4. Verifica resi, sconti, note di credito e competenza.
5. Testa contratti significativi e riconoscimento (IFRS 15 / OIC / locale).
6. Verifica parti correlate e operazioni non ordinarie.
7. Analizza incassi successivi e crediti residui.
8. Applica Benford/pattern se la popolazione è adatta.

## Risultati
| Test | Popolazione | Campione | Eccezioni | Importo | Esito |
|---|---|---|---|---|---|
| Cut-off | | | | | |
| Esistenza | | | | | |
| Completezza | | | | | |
| Resi/sconti | | | | | |

## Eccezioni
| # | Descrizione | Importo | Fonte | Finding |
|---|---|---|---|---|
| | | | | |

## Conclusione
- Esito:
- Motivazione:
- Impatto:
- Follow-up:

## Sign-off
- Preparato da: agente, {{DATA}}
- Conferma utente: no
