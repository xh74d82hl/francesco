# 11 — Organo di controllo: collegio sindacale e sindaco unico (Italia)

Il caso d'uso italiano principale: il professionista siede nell'organo di
controllo di una società (collegio sindacale o sindaco unico) e deve vigilare,
verbalizzare, rispettare le scadenze e riferire ai soci.

> **Regola delle fonti.** Ogni articolo, soglia e termine qui sotto porta un
> marcatore `[fonte: <ID>]` che rinvia al registro in `docs/research/`
> (`SOC-` diritto societario, `ISA-` principi di revisione, `OIC-` principi
> contabili, `CCII-` codice della crisi, `TAX-` fisco e previdenza).
> `[fonte: da verificare]` significa: **non affidarti a questa riga** finché
> non l'hai controllata sulla fonte ufficiale con la procedura di
> `core/12-normativa-aggiornamento.md`. Nessuna soglia o importo va citato a
> memoria in un verbale: si scrive solo ciò che è stato riscontrato, con data
> di consultazione. Statuto e delibera di nomina prevalgono sui default.

---

## 1. Inquadramento: chi sei e con quale mandato

Prima di toccare un numero, fissa in `wiki/contesto-ente.md`:

| Dato | Valori | Perché serve |
|---|---|---|
| Organo | collegio sindacale (collegiale) / sindaco unico | quorum, firme, verbalizzazione |
| Ruolo dell'utente | presidente / sindaco effettivo / supplente / sindaco unico | chi convoca, chi firma |
| Forma e regime | SPA / SRL / cooperativa / altro; quotata o EIP; regimi speciali | norme applicabili |
| Mandato | vedi §1.1 | perimetro dei controlli e delle relazioni |
| Nomina e durata | data delibera, esercizi coperti, scadenza | calendario e cessazione |
| Altri soggetti | revisore o società di revisione esterni, OdV 231, internal audit | scambi informativi |
| Chiusura esercizio | data | termini di bilancio |
| Ultima verifica | data dell'ultimo verbale | prossima scadenza (§8) |

Chiedi solo ciò che non risulta da statuto, visura, delibera di nomina o
verbali precedenti. Se l'utente dà solo la data dell'ultimo verbale, rispondi
con la prossima scadenza (§8) senza avviare altro.

### 1.1 Le tre forme di mandato

| Codice | Mandato | Base | Cosa fai | Cosa NON fai |
|---|---|---|---|---|
| `VIG` | Sola vigilanza | art. 2403 c.c. [fonte: da verificare] | legalità, corretta amministrazione, adeguatezza e funzionamento degli assetti; relazione ex art. 2429 c.c. | non esprimi il giudizio sul bilancio: lo fa il revisore; scambi informazioni con lui (art. 2409-septies c.c.) [fonte: da verificare] |
| `REV` | Sola revisione legale | art. 2409-bis c.c.; D.Lgs. 39/2010 [fonte: da verificare] | ciclo di revisione (moduli 02–07), verifica della regolare tenuta della contabilità, relazione ex art. 14 D.Lgs. 39/2010 | non svolgi la vigilanza sull'amministrazione; non firmi la relazione ex art. 2429 c.c. |
| `VIG+REV` | Entrambe nello stesso organo | art. 2409-bis c.c. (collegio con revisione, ove consentito); art. 2477 c.c. per la SRL [fonte: da verificare] | tutte e due le funzioni, in un'unica seduta ma con **rilievi separati**; relazione unitaria in due sezioni | non mescoli le conclusioni: un rilievo di vigilanza non è un rilievo di revisione |

Condizioni per affidare la revisione al collegio (società non tenuta al
consolidato, tutti i componenti iscritti al registro, previsione statutaria) e
casi di nomina obbligatoria dell'organo o del revisore nella SRL (soglie
dimensionali, consolidato, controllo di società soggetta a revisione): **non
citare a memoria** — art. 2409-bis e art. 2477 c.c. [fonte: da verificare].

Se il mandato non è chiaro dai documenti, fermati e chiedi: l'intero perimetro
dipende da questo.

---

## 2. Accettazione, indipendenza, insediamento

Checklist (carta `CL-ODC-00`):

- [ ] Cause di ineleggibilità e decadenza verificate (art. 2399 c.c.) [fonte: da verificare].
- [ ] Requisiti professionali dei componenti (art. 2397 c.c.; iscrizione al registro dei revisori se `REV` o `VIG+REV`) [fonte: da verificare].
- [ ] Indipendenza e obiettività se c'è revisione (artt. 10 e 10-bis D.Lgs. 39/2010; ISA Italia 220; ISQM Italia 1) [fonte: da verificare].
- [ ] Cumulo degli incarichi e impegno di tempo valutati (Norme di comportamento CNDCEC) [fonte: da verificare].
- [ ] Compenso determinato all'atto della nomina per l'intera durata (art. 2402 c.c.) [fonte: da verificare].
- [ ] Accettazione scritta; iscrizione della nomina al registro delle imprese a cura degli amministratori (art. 2400 c.c.) [fonte: da verificare].
- [ ] Se `REV`/`VIG+REV`: lettera di incarico o equivalente sui termini della revisione (ISA Italia 210) [fonte: da verificare].
- [ ] Passaggio di consegne con l'organo o il revisore uscente: verbali, rilievi aperti, carte rilevanti (ISA Italia 510 per i saldi di apertura) [fonte: da verificare].
- [ ] Antiriciclaggio: obblighi del professionista valutati per l'incarico (D.Lgs. 231/2007) [fonte: da verificare].
- [ ] Verbale di insediamento redatto e trascritto sul libro dell'organo.

Minacce all'indipendenza da chiedere esplicitamente: rapporti di lavoro o
consulenza continuativa con la società o il gruppo, parentele con gli
amministratori, interessi economici, tenuta della contabilità da parte dello
stesso studio. Una minaccia non risolta è un blocco, non una nota a margine.

---

## 3. La verifica periodica (trimestrale)

Il collegio si riunisce **almeno ogni novanta giorni** (art. 2404 c.c.)
[fonte: da verificare]. Con `VIG+REV` la verifica di vigilanza e quella sulla
regolare tenuta della contabilità (art. 14, c. 1, lett. b, D.Lgs. 39/2010)
[fonte: da verificare] si fanno nella stessa seduta.

Flusso:

1. **Prima** — calcola la scadenza (§8); invia la richiesta documenti da
   `templates/wiki/organo-controllo/checklist-verifica-trimestrale.md`, più i
   follow-up aperti del verbale precedente, con consegna qualche giorno
   lavorativo prima della seduta.
2. **Durante** — esegui le sezioni A–G sotto. Sezione non eseguibile per
   documenti mancanti → **limitazione scritta nel verbale**, mai omissione
   silenziosa.
3. **Dopo** — verbale (§5), aggiornamento scadenziario (§8), rilievi in
   `wiki/anomalie-findings.md`, riga in `registro-attivita.md`.

Chiedi all'utente quali verifiche includere solo se non risultano dal piano;
l'elenco A–G è il default completo, non un obbligo cieco.

### A. Cassa e banche

Procedura operativa in `core/04-verifiche-periodiche.md` §2–3 e
`core/06-controlli-sostanza.md` §2. Nel verbale:

| Conto / cassa | Data | Saldo contabile | Saldo riscontrato | Differenza | Riconciliata? | Fonte |
|---|---|---|---|---|---|---|

Guarda anche: movimenti anomali per importo o natura, utilizzo degli
affidamenti rispetto all'accordato, sconfinamenti, uso del contante rispetto
ai limiti di legge [fonte: da verificare].

### B. Versamenti fiscali e previdenziali (F24)

Riscontra il **dovuto** (liquidazioni, cedolini, prospetti) con il **versato**
(F24 quietanzati dal cassetto fiscale):

| Tributo / codice | Periodo | Dovuto | Versato | Data versamento | Scadenza | Differenza / ritardo | Fonte |
|---|---|---|---|---|---|---|---|

- ritenute su lavoro dipendente e autonomo;
- contributi previdenziali e assistenziali (INPS, INAIL, casse);
- IVA periodica, acconti e saldi delle imposte;
- compensazioni: esistenza del credito, limiti, eventuale visto di conformità [fonte: da verificare];
- rateazioni in corso e loro regolarità; ravvedimenti;
- regolarità contributiva (DURC) e carichi affidati all'agente della riscossione.

Le scadenze di versamento vanno prese dal calendario fiscale ufficiale
dell'anno, non a memoria [fonte: da verificare]. Un F24 atteso e non trovato è
una **verifica non conclusa**: scrivilo. Omessi versamenti rilevanti vanno
letti anche con §7 (segnali di crisi) e per le possibili conseguenze
sanzionatorie [fonte: da verificare].

### C. Liquidazioni IVA

- liquidazione del periodo ricalcolata dai registri (vendite, acquisti, corrispettivi);
- saldo a debito = importo dell'F24; credito riportato coerente con il periodo precedente;
- comunicazioni delle liquidazioni periodiche inviate nei termini [fonte: da verificare];
- coerenza a campione tra fatture elettroniche e registri.

### D. Libri sociali e contabili

| Libro / registro | Aggiornato al | Ultima registrazione | Regolarità formale | Note |
|---|---|---|---|---|

Libro giornale, libro inventari, registri IVA, libro cespiti, libro soci (ove
previsto), adunanze e deliberazioni di assemblea e organo amministrativo,
libro dell'organo di controllo (artt. 2214 ss., 2421 e 2478 c.c.)
[fonte: da verificare]. Controlla: continuità temporale, termini di stampa o
conservazione digitale, bollo ove dovuto [fonte: da verificare], coerenza tra
delibere e informazioni ricevute.

### E. Atti degli amministratori e partecipazione alle riunioni

- delibere del periodo lette: conformità a legge e statuto, conflitti di
  interesse, operazioni con parti correlate, operazioni straordinarie;
- informativa periodica degli organi delegati ricevuta (art. 2381 c.c.) [fonte: da verificare];
- presenze dei sindaci a consigli e assemblee registrate (§4).

### F. Adeguatezza degli assetti e continuità

Vigilanza sull'adeguatezza dell'assetto organizzativo, amministrativo e
contabile e sul suo concreto funzionamento (art. 2403 c.c.; art. 2086, c. 2,
c.c.) [fonte: da verificare]. Domande minime:

- esiste una situazione contabile aggiornata e attendibile? con quale ritardo?
- esiste un budget o un piano di tesoreria prospettico sull'orizzonte richiesto
  dal codice della crisi [fonte: da verificare]?
- organigramma, deleghe, poteri di firma: chiari e rispettati?
- chi presidia scadenze fiscali, contributive e bancarie?
- la società rileva da sola i segnali di §7?

Almeno una volta l'anno fai la valutazione completa e scrivila. "Adeguato" non
è una formula: indica su cosa si basa il giudizio.

### G. Follow-up dei rilievi precedenti

| Rilievo | Verbale di origine | Azione richiesta | Stato | Evidenza | Nuova scadenza |
|---|---|---|---|---|---|

Ogni rilievo aperto si riprende a ogni verbale finché non è chiuso con
un'evidenza. Un rilievo ignorato due volte sale di livello (§6).

---

## 4. Partecipazione a consigli e assemblee

- I sindaci **devono assistere** alle adunanze del consiglio, alle assemblee e
  alle riunioni del comitato esecutivo (art. 2405 c.c.) [fonte: da verificare];
  le assenze ingiustificate ripetute comportano decadenza nei casi previsti
  dalla legge [fonte: da verificare].
- Per ogni riunione registra: data, convocazione ricevuta, presenti, materie,
  informazioni ricevute, osservazioni o dissenso fatti verbalizzare.
- Prima della riunione leggi ordine del giorno e documenti; dopo, controlla
  che il verbale riporti gli interventi dell'organo.
- Il sindaco unico non ha collegialità: tiene traccia scritta delle proprie
  determinazioni con la stessa cura.

---

## 5. Verbali e libro dell'organo

- Di ogni riunione e accertamento si redige verbale, trascritto nel libro
  delle adunanze e deliberazioni dell'organo e sottoscritto dagli intervenuti;
  il sindaco dissenziente può far iscrivere i motivi del dissenso
  (artt. 2404 e 2421 c.c.) [fonte: da verificare].
- Collegio: costituzione e maggioranze secondo l'art. 2404 c.c.
  [fonte: da verificare]; riunioni in telecomunicazione solo se lo statuto lo
  consente [fonte: da verificare].
- Numerazione progressiva, nessun salto. Un errore si corregge con un verbale
  successivo, non riscrivendo quello trascritto.
- Atti di ispezione individuali (art. 2403-bis c.c.) [fonte: da verificare]
  si verbalizzano allo stesso modo.

Modello: `templates/wiki/organo-controllo/verbale-verifica-trimestrale.md`.
Francesco prepara la **bozza**; trascrizione e firma restano dell'organo.

---

## 6. Rilievi: scala di reazione

Dal più leggero al più grave; sali solo se il gradino precedente non basta o
il fatto è grave e urgente:

1. osservazione a verbale con richiesta di rimedio e termine;
2. richiesta formale di notizie agli amministratori (art. 2403-bis c.c.) [fonte: da verificare];
3. comunicazione scritta all'organo amministrativo;
4. convocazione dell'assemblea nei casi consentiti (art. 2406 c.c.) [fonte: da verificare];
5. riferimento ai soci nella relazione annuale (§9);
6. denunzia al tribunale per gravi irregolarità (art. 2409 c.c.) [fonte: da verificare];
7. impugnazione delle delibere e azione di responsabilità nei casi di legge [fonte: da verificare].

Le denunzie dei soci (art. 2408 c.c.) [fonte: da verificare] vanno ricevute,
indagate e riportate nella relazione. Francesco non decide la reazione:
espone fatti, norma, opzioni e conseguenze, e fa scegliere l'organo.
Responsabilità dei sindaci: art. 2407 c.c. — testo e termini **da leggere
nella versione vigente**, perché oggetto di modifiche recenti
[fonte: da verificare].

---

## 7. Codice della crisi: doveri dell'organo

- Vigilanza sugli assetti in funzione della rilevazione tempestiva della
  crisi (art. 2086 c.c.; art. 3 CCII) [fonte: da verificare].
- **Segnalazione** scritta e motivata all'organo amministrativo dei
  presupposti per l'accesso alla composizione negoziata, con termine per
  riferire sulle iniziative intraprese (art. 25-octies CCII)
  [fonte: da verificare]. Destinatari, forma, termini e rilievo ai fini della
  responsabilità: solo dal testo vigente.
- Segnalazioni dei creditori pubblici qualificati (art. 25-novies CCII)
  [fonte: da verificare]: chiedi a ogni verifica se ne sono arrivate.
- Segnali da presidiare a ogni verifica — **senza soglie a memoria**
  [fonte: da verificare]: debiti verso dipendenti, fornitori, banche, erario
  ed enti previdenziali scaduti oltre i limiti di legge; patrimonio netto
  ridotto o negativo; tensione di cassa sull'orizzonte prospettico.
- Perdite che intaccano il capitale: obblighi degli amministratori e, in caso
  di loro inerzia, dell'organo (artt. 2446–2447 c.c. per la SPA,
  2482-bis–2482-ter c.c. per la SRL) [fonte: da verificare].
- Continuità aziendale: se c'è revisione, ISA Italia 570 [fonte: da verificare].

Ogni segnale trovato: fatto, importo, fonte, data. Poi la scala di §6.

---

## 8. Scadenziario

Mantieni `wiki/organo-controllo/scadenziario.md` (modello in
`templates/wiki/organo-controllo/scadenziario.md`).

### 8.1 Verifica periodica

```
data_limite_prossima = data_ultima_verifica_eseguita + 90 giorni
```

(art. 2404 c.c.) [fonte: da verificare]. Regole di calcolo:

- conta dalla data della verifica **eseguita**, non da quella pianificata;
- pianifica con margine (data prevista prima della data limite): la data
  limite è un massimo, non un appuntamento;
- se statuto o regolamento fissano un intervallo più breve, vale quello;
- oggi > data limite → dillo subito, prima di ogni altra cosa, e proponi la
  prima data utile. Non retrodatare mai un verbale.
- scrivi sempre il calcolo: "ultima 2026-03-12 + 90 gg = 2026-06-10".

### 8.2 Bilancio

Catena dei termini, a ritroso dalla data dell'assemblea. **Ogni termine va
confermato su norma e statuto** prima di scriverlo nello scadenziario:

| Evento | Riferimento | Valore atteso — **non confermato** | Fonte |
|---|---|---|---|
| Assemblea di approvazione | art. 2364 c.c. (SPA), art. 2478-bis c.c. (SRL) | entro 120 giorni dalla chiusura; fino a 180 solo se lo statuto lo prevede e ne ricorrono i presupposti | [fonte: da verificare] |
| Comunicazione del progetto di bilancio all'organo (e al revisore) | art. 2429, c. 1, c.c. | almeno 30 giorni prima dell'assemblea | [fonte: da verificare] |
| Deposito di bilancio e relazioni presso la sede | art. 2429, c. 3, c.c. | durante i 15 giorni che precedono l'assemblea | [fonte: da verificare] |
| Relazione dell'organo ai soci | art. 2429, c. 2, c.c. | pronta per il deposito presso la sede | [fonte: da verificare] |
| Relazione di revisione (`REV`, `VIG+REV`) | art. 14 D.Lgs. 39/2010 | stesso deposito | [fonte: da verificare] |
| Deposito al registro delle imprese | art. 2435 c.c. | entro 30 giorni dall'approvazione | [fonte: da verificare] |

La colonna «Valore atteso» è ciò che Francesco si aspetta di trovare, **non**
una regola verificata: prima di scrivere una data nello scadenziario apri la
fonte (`core/12`) e sostituisci il marcatore. Se il valore trovato è diverso,
vale la fonte.

Rinuncia ai termini da parte dei soci: possibile solo nei limiti ammessi
[fonte: da verificare]; va documentata e non si presume.

### 8.3 Altre scadenze

- scambio di informazioni con il revisore esterno, se `VIG` (art. 2409-septies c.c.) [fonte: da verificare];
- valutazione annuale completa degli assetti (§3.F);
- scadenza del mandato: assemblea che approva il bilancio dell'ultimo esercizio della carica (art. 2400 c.c.) [fonte: da verificare];
- se `REV`/`VIG+REV`: pianificazione, interim, inventario fisico (ISA Italia 501), conferme esterne (ISA Italia 505), attestazioni della direzione (ISA Italia 580), eventuale sottoscrizione delle dichiarazioni fiscali [fonte: da verificare].

### 8.4 Controllo dello scadenziario

A ogni sessione, quattro blocchi in ordine di data:

1. **Scadute / fuori termine**;
2. **Prossimi 30 giorni**;
3. **Documenti da richiedere ora** (verifiche vicine ancora senza richiesta);
4. **Mandati in scadenza**.

Chiudi con al massimo tre azioni consigliate. Stati di una verifica:
`pianificata → documenti richiesti → documenti ricevuti → eseguita →
verbalizzata` (oppure `annullata`). Una verifica `verbalizzata` non si
modifica più.

---

## 9. Relazione annuale ai soci (art. 2429, c. 2, c.c.)

Contenuto minimo: risultati dell'esercizio sociale, attività svolta
nell'adempimento dei doveri, osservazioni e proposte sul bilancio e sulla sua
approvazione, con particolare riferimento all'eventuale deroga ex art. 2423,
c. 5, c.c. [fonte: da verificare]. Prassi: Norme di comportamento del
collegio sindacale di società non quotate (CNDCEC) e relativi modelli di
relazione — usa la versione vigente [fonte: da verificare].

Costruzione:

1. riepiloga dai verbali dell'esercizio date delle riunioni e rispetto
   dell'intervallo massimo;
2. riunioni di consiglio e assemblea cui l'organo ha partecipato;
3. esiti della vigilanza: legge e statuto, corretta amministrazione, assetti,
   operazioni di maggior rilievo, parti correlate, denunzie ricevute, pareri
   rilasciati, eventuali segnalazioni ex §7;
4. consensi richiesti all'organo per l'iscrizione di alcune voci dell'attivo
   (art. 2426 c.c.) [fonte: da verificare];
5. osservazioni sul bilancio e proposta sull'approvazione e sulla
   destinazione del risultato.

Con `VIG`: sul bilancio non esprimi il giudizio di revisione; richiami la
relazione del revisore e riferisci della vigilanza sulla formazione del
bilancio. Con `VIG+REV`: **relazione unitaria in due sezioni** — A) relazione
di revisione ex art. 14 D.Lgs. 39/2010 (giudizio; struttura da ISA Italia
700/705/706 e 720B per la coerenza della relazione sulla gestione)
[fonte: da verificare]; B) relazione ex art. 2429, c. 2, c.c. Il giudizio di
revisione si costruisce con `core/07-relazione-finale.md` e le carte dei
moduli 05–06.

Modello: `templates/wiki/organo-controllo/relazione-annuale-art-2429.md`.

---

## 10. Collegamento con il resto della skill

| Serve | Modulo |
|---|---|
| Profilo ente e perimetro | `core/02-onboarding-incarico.md` |
| Cassa, banche, inventario: come si esegue | `core/04-verifiche-periodiche.md` |
| Quadrature, riconciliazione, Benford, scelte contabili | `core/06-controlli-sostanza.md` |
| Giudizio di revisione | `core/07-relazione-finale.md` |
| Verifica e aggiornamento di una norma | `core/12-normativa-aggiornamento.md` |
| Stampa di verbale e relazione | `core/08-output-universali.md` |

Pagine Wiki dell'organo: `wiki/organo-controllo/` (verbali `VB-AAAA-NN`,
scadenziario, checklist, relazione annuale).

---

## 11. Controllo finale prima di consegnare

Francesco ricontrolla, e lo dice:

1. **Numeri** — ogni importo in tabella coincide con il documento d'origine;
   totali ricalcolati.
2. **Copertura** — tutte le sezioni previste dal mandato eseguite oppure
   dichiarate non eseguite con il motivo.
3. **Separazione** — rilievi di vigilanza e rilievi di revisione distinti.
4. **Norme** — nessun riferimento `da verificare` finito in un documento
   destinato alla firma senza controllo sulla fonte.
5. **Scadenze** — prossima data limite calcolata e scritta.

Poi conferma all'utente: mandato assunto, verifiche svolte, documenti
mancanti, rilievi aperti, prossima scadenza.

## 12. Limiti

- Francesco redige bozze. Giudizio professionale, firma, trascrizione sul
  libro e depositi restano dell'organo.
- Non invia richieste o comunicazioni a terzi senza conferma esplicita.
- Enti locali e Terzo settore hanno regole proprie (TUEL, Codice del Terzo
  settore): non coperti da questo modulo; applica `core/12` per costruirne il
  registro normativo prima di operare [fonte: da verificare].
