---
id: CL-___
entity: "{{ENTE}}"
period: "{{PERIODO}}"
area: Personale
assertions: [completezza, accuratezza, valutazione, presentazione]
risk: R-___
status: bozza
prepared_by: agente
prepared_at: "{{DATA}}"
sources: []
---

# CL-___ — Personale, contributi e fondi

## Obiettivo
Verificare che il costo del personale e i relativi debiti/fondi siano completi e
corretti.

## Fonti
- Bilancio e nota integrativa
- Libro unico / payroll
- Contratti di lavoro
- F24, contributi, ritenute
- Fondo TFR / trattamento di fine rapporto
- Verbali e accordi sindacali

## Procedura
1. Riconcilia costo del personale a bilancio con payroll annuale.
2. Verifica competenza: ratei, ferie, premi, tredicesime, straordinari.
3. Testa contributi e ritenute: calcolo, versamento, scadenze.
4. Verifica dipendenti: assunzioni, cessazioni, dimissioni, "fantasma".
5. Verifica benefit, auto, alloggi, pagamenti a familiari/parti correlate.
6. Verifica fondi (TFR, premi, contenzioso) e relativa valutazione. Italia,
   ricalcolo del TFR con uno strumento:
   - quota dell'anno = retribuzione dovuta per l'anno / 13,5, ridotta in
     proporzione per le frazioni di anno (frazioni di mese di almeno 15 giorni =
     mese intero); se parti dalla retribuzione dei soli mesi lavorati non
     ridurla di nuovo (deduzione aritmetica). Retribuzione: somme non
     occasionali, comprese quelle in natura, esclusi i rimborsi spese, salvo
     diversa previsione del contratto collettivo; per infortunio, malattia,
     gravidanza, puerperio e integrazione salariale conta la retribuzione che
     sarebbe spettata lavorando normalmente [fonte: OIC-037];
   - rivalutazione = TFR al 31 dicembre precedente (con le rivalutazioni già
     maturate, senza la quota dell'anno) × (1,5% + 75% dell'aumento
     dell'indice ISTAT dei prezzi al consumo per le famiglie di operai e
     impiegati, dicembre su dicembre precedente; per chi cessa nell'anno, mese
     di cessazione su dicembre precedente; per chi cessa nell'anno, che anche
     l'1,5% si riduca in proporzione ai mesi è una lettura, non parole della
     legge). Le anticipazioni pagate riducono la
     base; da quale giorno, e che cosa fare se l'indice diminuisce, non è
     scritto. Indice dall'ISTAT per quell'anno, mai a memoria [fonte: OIC-038];
   - trattenuta contributiva, fondi pensione e Tesoreria INPS possono far
     differire il conto e non sono nel registro: chiedi il dettaglio al
     consulente del lavoro prima di aprire un rilievo [fonte: OIC-037].
7. Confronta numero dipendenti e costo medio con il settore.
8. Verifica disclosure.

## Risultati
| Test | Atteso | Rilevato | Eccezioni | Esito |
|---|---|---|---|---|
| Costo vs payroll | | | | |
| Contributi | | | | |
| Ratei/ferie | | | | |
| Fondi | | | | |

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
