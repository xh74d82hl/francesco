---
page: checklist-verifica-trimestrale
entity: "{{ENTE}}"
period: "{{PERIODO}}"
status: bozza
updated: "{{DATA}}"
owner: agente
---

# Checklist verifica periodica — {{ENTE}} — [trimestre / data]

> **Articoli: scegli per data.** Per riunioni, fatti e documenti fino al
> 28-04-2026 valgono i vecchi articoli (art. 2403, 2404, 2408, 2409 c.c.);
> dal 29-04-2026 quelli del D.Lgs. 47/2026 (art. 2396-quinquies, 2396-octies,
> 2396-ter, 2396-quater c.c.), con «già art. …» alla prima citazione. Usa la
> tabella «Citazioni rapide» di `core/11` §0-bis e non citare a memoria
> [fonte: SOC-001, SOC-002, SOC-006, SOC-021, SOC-022].
>
> Procedura: `core/11-organo-di-controllo.md` §3. Togli le voci non
> pertinenti al mandato (`VIG` / `REV` / `VIG+REV`) e aggiungi i follow-up
> del verbale precedente. Esito: `ok` · `rilievo F-###` · `non eseguita
> (motivo)` · `n.a.`

## 0. Prima della seduta

- [ ] Data limite calcolata: ultima verifica [AAAA-MM-GG] + [90] gg = [AAAA-MM-GG]
- [ ] Verbale precedente riletto; rilievi aperti riportati nella sezione G
- [ ] Richiesta documenti inviata il [AAAA-MM-GG] (dopo conferma dell'utente)
- [ ] Riferimenti normativi da usare nel verbale presi da «Citazioni rapide» (`core/11` §0-bis), colonna scelta per la data della riunione; il resto controllato sul registro (`core/12`)

## 1. Documenti da richiedere

| # | Documento | Serve per | Ricevuto | ID |
|---|---|---|---|---|
| 1 | Situazione contabile (bilancio di verifica) a fine periodo | A, F | | D-### |
| 2 | Estratti conto di tutti i rapporti bancari e riconciliazioni | A | | |
| 3 | Prima nota / libro cassa e conteggio del contante alla data | A | | |
| 4 | F24 quietanzati del periodo (cassetto fiscale) | B | | |
| 5 | Prospetti del dovuto: ritenute, contributi, cedolini riepilogativi | B | | |
| 6 | Liquidazioni IVA periodiche e ricevute delle comunicazioni | C | | |
| 7 | Regolarità contributiva e posizione verso erario e riscossione | B, F | | |
| 8 | Libro giornale e registri IVA aggiornati | C, D | | |
| 9 | Libri delle adunanze (assemblea, organo amministrativo) aggiornati | D, E | | |
| 10 | Contratti, finanziamenti, operazioni rilevanti o con parti correlate del periodo | E | | |
| 11 | Budget / piano di tesoreria prospettico | F | | |
| 12 | Contenziosi, ispezioni e verifiche in corso | E, F | | |
| 13 | Evidenze di rimedio sui rilievi precedenti | G | | |

## 2. Esecuzione

### A. Cassa e banche

- [ ] Saldo contabile di cassa vs conteggio / dichiarazione firmata — esito:
- [ ] Ogni conto bancario riconciliato alla data — esito:
- [ ] Partite in riconciliazione vecchie o non spiegate — esito:
- [ ] Movimenti anomali per importo o natura — esito:
- [ ] Utilizzo affidamenti vs accordato; sconfinamenti — esito:

### B. Versamenti fiscali e previdenziali

Vale per tutti i versamenti con F24, contributi compresi [fonte: TAX-001, TAX-002], e per gli adempimenti fiscali di questa sezione: se cadono di sabato o in un giorno festivo slittano al primo giorno lavorativo successivo; dal 1° al 20 agosto, al 20 agosto [fonte: TAX-004, TAX-005]. Applica il rinvio prima di scrivere «tardivo».

- [ ] Ritenute lavoro dipendente: dovuto = versato, nei termini (giorno 16 del mese successivo) [fonte: TAX-001, TAX-003] — esito:
- [ ] Ritenute lavoro autonomo: dovuto = versato, nei termini; ritenuta d'acconto del 20% ai residenti (aliquota nelle note di aggiornamento, non nel corpo dell'articolo) [fonte: TAX-003, TAX-026], salvo esoneri: per esempio i fornitori in regime forfetario, che rilasciano un'apposita dichiarazione [fonte: TAX-029] — esito:
- [ ] Contributi previdenziali e assistenziali: dovuto = versato, nei termini [fonte: TAX-002]; INAIL: autoliquidazione entro il 16 febbraio; se rateizzata anche 16 maggio, 20 agosto, 16 novembre [fonte: TAX-005, TAX-006] — esito:
- [ ] IVA periodica e acconto IVA (mensile: giorno 16; trimestrale: 16 maggio, 20 agosto, 16 novembre, 16 marzo, oppure per il quarto trimestre i termini del saldo delle imposte da dichiarazione con maggiorazione; importi fino a 100 euro: con il periodo successivo; acconto: 27 dicembre, nel 2026 domenica, quindi lunedì 28) [fonte: TAX-004, TAX-007, TAX-008, TAX-010] — esito:
- [ ] Saldo e acconti di IRES e IRAP: termini propri, non il giorno 16. Saldo entro l'ultimo giorno del sesto mese dopo la chiusura (esercizio solare: 30 giugno), seconda rata di acconto a novembre [fonte: TAX-028]; prima rata con il saldo; bilancio che per legge si approva oltre quattro mesi, trenta giorni in più con lo 0,40% ed esercizio non solare: vedi `core/11`, B.1 [fonte: TAX-028]; nel 2026 il termine del 30 giugno è prorogato al 20 luglio solo per chi ha un'attività con ISA (o è forfetario) e ricavi entro il limite; per gli altri resta il 30 giugno, o il 30 luglio con lo 0,40% [fonte: TAX-028] — esito:
- [ ] Compensazioni: credito esistente e utilizzabile — esito:
- [ ] Rateazioni e ravvedimenti in corso regolari — esito:
- [ ] Nessun F24 atteso mancante (altrimenti: verifica non conclusa) — esito:
- [ ] Versamento tardivo o mancante: «non versato» solo se risulta da un documento, altrimenti «F24 non reperito: verifica non conclusa»; fatto, importo, scadenza, data di pagamento, regola con record, regolarizzazione documentata sì/no, richiesta agli amministratori; nessun calcolo di sanzioni se non come stima etichettata (`core/11`, B.3) [fonte: TAX-011, TAX-014] — esito:
- [ ] Importi non versati rispetto alle soglie penali (ritenute certificate oltre 150.000 euro e IVA oltre 250.000 euro per periodo d'imposta; ritenute previdenziali oltre 10.000 euro annui). Ritenute certificate e IVA rilevano solo se non versate entro il 31 dicembre dell'anno successivo a quello della dichiarazione e se il debito non è in corso di estinzione mediante rateazione. Segnale da riferire, non qualificazione del reato [fonte: TAX-015, TAX-016, TAX-017] — esito:
- [ ] Comunicazioni delle liquidazioni periodiche IVA trasmesse entro 31 maggio, 30 settembre, 30 novembre, fine febbraio (quarto trimestre anche con la dichiarazione IVA annuale presentata entro febbraio) [fonte: TAX-009] — esito:

### C. Liquidazioni IVA

- [ ] Liquidazione ricalcolata dai registri — esito:
- [ ] Saldo = F24 / credito riportato coerente — esito:
- [ ] Comunicazioni periodiche inviate nei termini — esito:

### D. Libri sociali e contabili

- [ ] Libro giornale aggiornato, senza salti — esito:
- [ ] Libro inventari, registri IVA, cespiti — esito:
- [ ] Libri delle adunanze aggiornati e sottoscritti — esito:
- [ ] Libro dell'organo di controllo aggiornato con il verbale precedente — esito:

### E. Amministrazione e riunioni

- [ ] Delibere del periodo lette: legge, statuto, conflitti di interesse — esito:
- [ ] Informativa degli organi delegati ricevuta — esito:
- [ ] Operazioni con parti correlate o straordinarie — esito:
- [ ] Presenze dell'organo a consigli e assemblee registrate — esito:

### F. Assetti e continuità

- [ ] Situazione contabile tempestiva e attendibile — esito:
- [ ] Piano di tesoreria prospettico esistente e ragionevole — esito:
- [ ] Retribuzioni scadute da almeno 30 giorni oltre la metà del monte mensile [fonte: CCII-005] — esito:
- [ ] Fornitori scaduti da almeno 90 giorni superiori ai non scaduti [fonte: CCII-006] — esito:
- [ ] Esposizioni bancarie scadute o sconfinate da 60 giorni pari ad almeno il 5 per cento del totale [fonte: CCII-007] — esito:
- [ ] Debiti verso INPS, INAIL, Agenzia delle entrate, AdER rispetto alle soglie di `core/11` §7 [fonte: CCII-013, CCII-014, CCII-015, CCII-016] — esito:
- [ ] Budget di tesoreria a dodici mesi: flussi adeguati alle obbligazioni [fonte: CCII-004, CCII-009] — esito:
- [ ] Patrimonio netto [importo] (s.p.a.: senza la riserva di copertura dei flussi finanziari attesi, se c'è; s.r.l.: punto aperto, se il risultato cambia fai il conto nei due modi e chiedi un parere [fonte: SOC-061]) rispetto al capitale sociale [importo], alla data [AAAA-MM-GG]. Se il patrimonio netto è sotto il capitale, anche di poco: nessuna distribuzione di utili [fonte: SOC-059]. È sotto i due terzi del capitale (misura di prassi, non di legge)? [fonte: SOC-055] Se no: nessun obbligo di convocare per perdite [fonte: SOC-044, SOC-047]. Se sì: art. 2446 c.c. (s.p.a.) o 2482-bis (s.r.l., anche con capitale nominale inferiore a 10.000 euro) [fonte: SOC-044, SOC-047]. Se sì, il **patrimonio netto** è anche sotto il minimo di legge (s.p.a. 50.000 euro; s.r.l. 10.000 euro)? Allora art. 2447 o 2482-ter: riduzione e aumento, o trasformazione [fonte: SOC-046, SOC-049, SOC-050]; s.r.l. con capitale nominale inferiore a 10.000 euro: su questo secondo punto chiedi un parere [fonte: da verificare]. Se è sotto i due terzi, con o senza il minimo: assemblea convocata senza indugio, relazione, osservazioni, deposito, passi di `core/11` §7-bis [fonte: SOC-044, SOC-046, SOC-047, SOC-049]; regimi speciali (codice della crisi, start-up e PMI innovative): `core/11` §7-bis.3, passo 2 [fonte: SOC-058, SOC-062] — esito:
- [ ] Se ci sono perdite 2020, 2021 o 2022: **non** sono sospesi convocazione (anche da parte dell'organo, se gli amministratori sono inerti), relazione, osservazioni e deposito; con patrimonio netto sotto il minimo cerca la delibera di rinvio nel libro delle assemblee [fonte: SOC-052]; la sospensione finisce: perdite 2021, assemblea che approva il bilancio 2026; perdite 2022, bilancio 2027 [fonte: SOC-053]: se la perdita non è scesa sotto il terzo, il capitale va ridotto [fonte: SOC-052]; prospetto in nota integrativa [fonte: SOC-054] — esito:
- [ ] Segnalazioni di creditori pubblici e comunicazioni delle banche ricevute dall'organo [fonte: CCII-017, CCII-019] — esito:
- [ ] Se crisi o insolvenza: data di conoscenza verbalizzata; segnalazione scritta e motivata all'organo amministrativo, tempestiva, con termine fino a 30 giorni per riferire [fonte: CCII-011]. La legge non fissa una scadenza per segnalare: per la sola crisi la segnalazione è in ogni caso considerata tempestiva se interviene entro 60 giorni dalla conoscenza (soglia di sicurezza, non scadenza); per l'insolvenza questa soglia non è prevista [fonte: CCII-012] — esito:
- [ ] Se segnali presenti: scala di reazione valutata (`core/11` §6–7) — esito:

### G. Follow-up

- [ ] Ogni rilievo aperto: stato aggiornato con evidenza — esito:

### H. Solo `REV` / `VIG+REV`

- [ ] Regolare tenuta della contabilità e corretta rilevazione dei fatti di gestione, nel corso dell'esercizio (la legge non fissa una cadenza) [fonte: ISA-024] — esito:
- [ ] Campione di scritture verificato su documento e autorizzazione (conti scelti con l'utente) — esito:
- [ ] Aggiornamento di rischi e pianificazione se emergono fatti nuovi — esito:

## 3. Dopo la seduta

- [ ] Verbale redatto dal modello `verbale-verifica-trimestrale.md`
- [ ] Rilievi registrati in `anomalie-findings.md`, vigilanza e revisione separati, severità motivata con il parametro usato (`core/05` §9)
- [ ] In tabella rilievi solo eccezioni provate dai documenti; il resto in «documenti richiesti» o «aree su cui non è stato possibile concludere»
- [ ] Limitazioni scritte per ogni sezione non eseguita
- [ ] Scadenziario aggiornato: prossima data limite = [AAAA-MM-GG]
- [ ] Numeri delle tabelle ricontrollati sui documenti d'origine
- [ ] Riga aggiunta a `registro-attivita.md`
- [ ] Conferma dell'utente su conclusioni ed eccezioni
