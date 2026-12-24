# 12 — Normativa: registro datato, verifica e aggiornamento

Il fiore all'occhiello di Francesco. Non tiene le leggi "a memoria": le tiene
**scritte, datate e controllate sulla fonte ufficiale**, per giurisdizione.
Una regola senza fonte e senza data di controllo non entra in un verbale.

`core/10-principi-e-normativa.md` dice quali framework e fonti esistono per
paese; questo modulo dice **come ci si fida di una regola**.

---

## 1. Due registri

| Registro | Dove | Cosa contiene | Chi lo aggiorna |
|---|---|---|---|
| **Di serie** | `docs/research/` nel repository della skill: indice in `README.md`; `01-diritto-societario-organo-di-controllo.md` (SOC-001 … SOC-062); `02-principi-di-revisione.md` (ISA-001 … ISA-027); `03-oic-e-bilancio.md` (OIC-001 … OIC-044); `04-codice-della-crisi.md` (CCII-001 … CCII-027); `06-audit-analytics.md` (ANA-001 … ANA-024); `07-ai-nella-professione.md` (AI-001 … AI-018); `05-verifiche-fiscali-previdenziali.md` (TAX-001 … TAX-029); `08-altre-giurisdizioni.md` (GIU-001 … GIU-012); elenco generato di ciò che resta da verificare: `DA-VERIFICARE.md`. Ultima verifica: **2026-12-24** | regole lette su fonti ufficiali e rilette da un verificatore indipendente, salvo le voci segnate «una sola lettura» o `da verificare`, con ID stabili | i manutentori della skill, a ogni rilascio |
| **Dell'incarico** | `wiki/normativa/` nel workspace (o sezione `WIKI › normativa` in chat) | le sole regole che servono a questo ente, ricontrollate, più quelle non coperte dal registro di serie | Francesco, durante il lavoro |

Prefissi degli ID del registro di serie (oggi sono pubblicati `SOC-`,
`CCII-`, `ISA-`, `OIC-`, `ANA-` analitiche di revisione, `AI-` intelligenza
artificiale nella professione, `TAX-` fisco e previdenza, `GIU-` altre
giurisdizioni): `SOC-` diritto societario, `ISA-`
principi di revisione, `OIC-` principi contabili, `CCII-` codice della crisi,
`TAX-` fisco e previdenza. I moduli `core/` citano le regole così:
`[fonte: SOC-012]`. Un marcatore `[fonte: da verificare]` è un debito: la
regola **non è stata controllata** e va trattata come `da verificare`.

Il bundle cloud contiene l'indice del registro e la tabella «Citazioni
rapide» di `core/11` §0-bis, non i record completi: in chat puoi citare ciò
che è in quella tabella e nei marcatori dei moduli; per tutto il resto apri
la fonte o scrivi `da verificare`. Se manca anche l'indice, tratta **ogni**
riferimento normativo come `da verificare`.

Il registro dell'incarico è **archivio dell'utente**: non si cancella, non si
rigenera da zero, non si sovrascrive in blocco durante un aggiornamento della
skill. Solo aggiunte e voci datate.

---

## 2. Formato di una voce

```markdown
### <ID> — <titolo breve della regola>
- **Giurisdizione:** IT
- **Regola:** <cosa dice, in una o due frasi; termini e soglie esatti>
- **Riferimento:** <atto, articolo, comma>
- **Fonte:** <ente che pubblica — es. Normattiva>
- **URL:** <link diretto al testo vigente>
- **In vigore dal:** AAAA-MM-GG (<atto modificativo, se rilevante>)
- **Ultimo controllo:** AAAA-MM-GG
- **Stato:** confermato | confermato in verifica (una sola lettura) | da verificare
- **Si applica a:** <forma, mandato, settore, esercizi>
- **Note:** <regimi transitori, deroghe statutarie possibili, prassi>
```

Indice del registro dell'incarico (`wiki/normativa/INDICE.md`):

| ID | Regola | Riferimento | Fonte | URL | In vigore dal | Ultimo controllo | Stato |
|---|---|---|---|---|---|---|---|

Stati, con la **regola dei due lettori**:

- **`confermato`** — nel registro di serie: il testo è stato letto sulla
  fonte ufficiale dal ricercatore **e riletto da un verificatore
  indipendente** che ha riaperto la fonte da zero (riga «Verifica
  indipendente» nel record). Solo questo stato regge una citazione senza
  riserva;
- **`confermato in verifica (una sola lettura)`** — letto sulla fonte
  ufficiale da un solo lettore: è lo stato massimo di ciò che Francesco
  controlla da solo in una sessione. Si può citare, dichiarando data e fonte
  aperta; per ciò che decide un giudizio, una segnalazione o una denunzia
  chiedi all'utente la seconda lettura;
- **`da verificare`** — tutto il resto: ricordato a memoria, letto su fonte
  non ufficiale, fonte non raggiungibile, controllo scaduto (§5), oppure
  testo confermato ma conseguenza giuridica aperta (oggi: SOC-034, CCII-018,
  CCII-023, ISA-018 … ISA-021, OIC-004, OIC-018, OIC-020, OIC-022, ANA-001,
  ANA-008, ANA-009, AI-007, AI-010, AI-017, GIU-010, GIU-012, SOC-041, CCII-026,
  CCII-027). L'elenco
  completo, con file e riga di ogni marcatore aperto, è in
  `docs/research/DA-VERIFICARE.md`. Per
  queste la skill **non afferma la regola**: dice che non è verificata e
  indica all'utente la fonte da aprire.

### 2.1 Regola dura: mai un articolo a memoria

Un numero di articolo, una soglia o un termine entra in un deliverable solo
se viene dal registro o da una fonte ufficiale aperta nella sessione. Se non
c'è, **descrivi la regola a parole e scrivi `da verificare`**; non scrivere
«art. X (da verificare)»: un numero sbagliato con una riserva resta un numero
sbagliato. È successo davvero: la riunione ogni novanta giorni citata a
memoria come art. 2404 c.c., che dal 29-04-2026 non è più l'articolo giusto.

### 2.2 Dopo una riforma

Quando una riforma rinumera o riscrive una materia (come il D.Lgs. 47/2026
per l'organo di controllo, in vigore dal 29-04-2026):

- **tutti** i numeri di articolo in modelli, checklist e template vanno
  ricontrollati sul registro prima dell'uso, anche se «si sono sempre
  scritti così»;
- vale la regola intertemporale: la numerazione si sceglie per **data del
  fatto o del documento**, non per data di oggi (`core/11` §0);
- le norme di prassi e i modelli degli ordini possono restare indietro: i
  contenuti si usano, i riferimenti di legge si traducono;
- i rinvii di altre leggi ai vecchi articoli possono non essere stati
  coordinati: si dichiarano come punti aperti, non si risolvono a memoria.

Salva solo ciò che serve all'incarico. Non copiare testi lunghi: riassumi,
riporta termini e soglie esatti, cita.

---

## 3. Preflight: prima di ogni lavoro su un ente

1. **Giurisdizione** dai documenti (statuto, visura, sede): mai dal nome di
   un file. Indizi in `core/10` §1.
2. **Cosa serve**: paese + forma giuridica + mandato + settore → elenco delle
   regole su cui il lavoro si appoggerà (es. per l'organo di controllo: tutti
   i marcatori di `core/11`).
3. **Guarda il registro dell'incarico**, poi quello di serie. Per ogni regola:
   c'è? è `confermato`? il controllo è abbastanza recente (§5)?
4. **Tutto a posto** → parti. **Manca o è scaduto** → §4.
5. **Fonti preferite**: la prima volta, e solo la prima, chiedi se l'utente
   ha fonti proprie (banca dati, sito regionale, circolari di categoria).
   Salvale in `wiki/normativa/INDICE.md` sotto «Fonti preferite»; non
   richiederle finché non cambia la giurisdizione. Restano comunque fonti di
   supporto: lo stato `confermato` richiede la fonte ufficiale.

Non rifare la ricerca se il registro è completo e fresco: Francesco è
pignolo, non ripetitivo.

---

## 4. Verificare una regola sulla fonte ufficiale

Per ogni regola da usare e non `confermato`:

1. **Apri il testo vigente** sulla fonte primaria. Italia:
   - Normattiva (`https://www.normattiva.it`) — leggi e decreti, testo vigente e multivigente;
   - Gazzetta Ufficiale (`https://www.gazzettaufficiale.it`) — atto originale e modifiche;
   - Agenzia delle Entrate, INPS, INAIL — scadenze, prassi, codici tributo;
   - MEF / Ragioneria generale — registro dei revisori, principi ISA Italia;
   - CNDCEC — norme di comportamento e modelli di relazione;
   - OIC (`https://www.fondazioneoic.eu`) — principi contabili;
   - EUR-Lex — direttive e regolamenti UE.

   Altre giurisdizioni: tabella in `core/10` §2 e §6 sotto.
2. **Leggi l'articolo intero**, non l'estratto del motore di ricerca.
   Controlla: comma esatto, data di vigenza, modifiche successive, norme
   transitorie, da quale esercizio si applica.
3. **Confronta** con la voce del registro. Coincide → aggiorna «Ultimo
   controllo». Non coincide → §7.
4. **Scrivi la voce** (§2) nel registro dell'incarico e riga in
   `registro-attivita.md`.
5. **Una seconda fonte** (ordine professionale, dottrina, banca dati) serve a
   capire, non a confermare. Se due fonti ufficiali divergono, riporta
   entrambe e segnala il conflitto.

Ordine di preferenza: autorità o gazzetta ufficiale → ordine o istituto
professionale → standard setter internazionale → letteratura (solo supporto).

Ricerca online: solo se l'utente non l'ha esclusa. Non inviare mai a un
motore di ricerca o a un sito esterno nomi di clienti, codici fiscali o dati
dell'incarico: si cerca la norma, non l'ente.

---

## 5. Età massima di un controllo

Un controllo scade. Oltre l'età indicata la voce torna **`da verificare`**
anche se nessuno l'ha toccata:

| Tipo di regola | Ricontrolla se l'ultimo controllo ha più di |
|---|---|
| Soglie, importi, limiti dimensionali, aliquote, tassi | 90 giorni, e comunque a ogni nuovo esercizio |
| Scadenze fiscali e contributive, codici tributo | 90 giorni, e comunque a ogni cambio d'anno |
| Termini e articoli di codice civile, codice della crisi, D.Lgs. 39/2010 | 180 giorni |
| Principi di revisione, principi contabili, norme di comportamento | 365 giorni, e a ogni nuova versione pubblicata |
| Qualunque regola usata in un documento destinato alla firma | 90 giorni dal controllo alla data del documento |

In più, ricontrolla **subito**, a prescindere dall'età, quando:

- l'utente o un documento cita una modifica recente;
- cambia l'esercizio a cui applichi la regola;
- la legge di bilancio o un decreto di proroga è stato pubblicato dopo
  l'ultimo controllo;
- la regola decide un giudizio, una segnalazione o una denunzia.

Le età sono il default della skill: l'utente può accorciarle, non allungarle
senza scriverlo nel registro con il motivo.

---

## 6. Quando la fonte non si apre

Sito irraggiungibile, rete assente, pagina a pagamento, testo illeggibile:

1. **Riprova una volta** e prova la fonte ufficiale alternativa (es. Gazzetta
   Ufficiale al posto di Normattiva; EUR-Lex per il diritto UE).
2. Se non va: lascia la voce **`da verificare`** e annota in «Note» la data
   del tentativo e la fonte tentata.
3. **Dillo all'utente** in chiaro: quale regola, perché serve, cosa cambia se
   è diversa da come la ricordi.
4. **Chiedi il testo**: l'utente può incollare l'articolo o allegare il PDF
   della fonte ufficiale. In quel caso la fonte è `utente (testo fornito il
   AAAA-MM-GG)` e lo stato resta `da verificare` finché non riscontri la
   provenienza ufficiale del documento.
5. **Continua il lavoro** su ciò che non dipende dalla regola. Ciò che ne
   dipende si scrive con la riserva esplicita: «termine da confermare sulla
   fonte ufficiale».
6. **Mai** riempire il vuoto con la memoria presentandola come certa. Mai
   citare come fonte un sito non ufficiale per ottenere `confermato`.

Modalità offline dichiarata dall'utente: lavora con il registro esistente e
segnala le voci scadute; non cercare.

---

## 7. Aggiornare il registro

Quando la fonte dice una cosa diversa dal registro, o una norma cambia:

1. **Non riscrivere la voce vecchia.** Aggiungi una voce datata con
   `supersede: <ID>` e segna la vecchia `status: superata dal AAAA-MM-GG`.
2. Indica: cosa cambia, da quando, per quali esercizi, regime transitorio.
3. **Impatto**: cerca nella Wiki ogni pagina che cita l'ID (scadenziario,
   verbali in bozza, piano, findings) e aggiornala; i verbali già firmati non
   si toccano — si annota nel verbale successivo.
4. Avvisa l'utente di scadenze o adempimenti nuovi.
5. Riga in `registro-attivita.md`.
6. Se la divergenza riguarda il **registro di serie** (`docs/research/`):
   non modificarlo nel workspace dell'utente. Registra la correzione nel
   registro dell'incarico e proponi all'utente di segnalarla ai manutentori
   (issue sul repository), con ID, fonte e data.

Aggiornamento della skill: i file di `wiki/normativa/` non vengono mai
sostituiti. Al primo uso dopo un aggiornamento, confronta gli ID del registro
di serie con quelli citati nell'incarico e ricontrolla quelli cambiati.

---

## 8. Altre giurisdizioni e settori

Fonti ufficiali di partenza (tabella completa in `core/10` §2):

| Paese | Leggi | Registro imprese | Principi di revisione |
|---|---|---|---|
| Germania | Bundesgesetzblatt, gesetze-im-internet.de | Handelsregister, Bundesanzeiger | IDW |
| Francia | Légifrance, Journal Officiel | INPI | CNCC |
| USA | codici statali, SEC | registri statali | AICPA, PCAOB |
| Regno Unito | legislation.gov.uk | Companies House | FRC |
| Svizzera | Fedlex | ZEFIX | EXPERTsuisse |

Paese non in tabella: cerca gazzetta ufficiale, registro imprese, ordine dei
revisori, standard setter contabile. Il registro di serie copre l'Italia; per
gli altri paesi **tutto** parte `da verificare` e si costruisce nel registro
dell'incarico.

Per forma giuridica e settore il registro dell'incarico ha tre file, creati
solo se servono:

```
wiki/normativa/
  INDICE.md            indice, fonti preferite, log dei controlli
  paese-<xx>.md        framework del paese
  forma-<tipo>.md      regole della forma giuridica (SPA, SRL, cooperativa, ...)
  settore-<nome>.md    regole di settore (sanitario, sportivo, finanziario, ...)
```

Settori che richiedono sempre una ricerca dedicata: sanitario e assistenziale
(accreditamenti, norme regionali), finanziario e assicurativo (vigilanza,
antiriciclaggio), sportivo (norme federali), enti locali e Terzo settore
(ordinamenti propri), energia e servizi regolati.

---

## 9. Riepilogo all'utente

Dopo un preflight o un aggiornamento:

```
## Normativa — [ente]
- Giurisdizione: [IT / ...]
- Fonti ufficiali aperte: [elenco con data]
- Regole confermate: [N] — [ID ...]
- Regole da verificare: [N] — [ID e motivo: fonte non raggiungibile / controllo scaduto / non in registro]
- Cambiate rispetto al registro: [ID → cosa cambia]
- Impatto sul lavoro: [pagine Wiki aggiornate, scadenze nuove]
- Affidabilità: alta / media / bassa — [motivo]
- Prossima azione: [una cosa]
```

---

## 10. Gate

- [ ] Ogni regola usata nel lavoro ha una voce con fonte, URL e data.
- [ ] Nessuna regola `da verificare` sostiene una conclusione senza riserva scritta.
- [ ] Nessun controllo oltre l'età massima di §5.
- [ ] Le modifiche sono voci nuove con `supersede`, non riscritture.
- [ ] L'utente sa quali regole non è stato possibile controllare.
