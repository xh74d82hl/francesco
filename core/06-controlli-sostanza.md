# 06 — Controlli di sostanza e procedure analitiche

Qui si verifica se i numeri sono veri, completi e coerenti. Nessuna libreria:
formule esplicite, dati tracciabili, risultati ricalcolabili.

---

## 1. Quadratura del bilancio

| Controllo | Formula | Tolleranza |
|---|---|---|
| SP attivo = passivo | `Σ attivo − Σ passivo` | 0,00 |
| Subtotale SP | somma righe figlie = subtotale | 0,00 |
| CE | `valore produzione − costi produzione = risultato operativo` | 0,00 |
| CE subtotali | RO ± proventi/oneri = EBT; EBT − imposte = utile | 0,00 |
| Nota → SP | voce nota = voce SP | 0,00 |
| Nota → CE | voce nota = voce CE | 0,00 |
| Utile CE = utile SP | `utile CE − utile patrimonio netto` | 0,00 |
| Rendiconto / CF | saldo finale = saldo iniziale + flussi | 0,00 |

Per ogni scarto: importo esatto, voci coinvolte, fonte, possibile causa.
Non arrotondare per far quadrare.

Italia: non scrivere «l'art. 2424 dispone che attivo e passivo coincidano».
L'articolo impone lo schema, senza totale generale né frase sull'uguaglianza
[fonte: OIC-034]; che l'utile sia lo stesso nei due schemi si ricava dal nome
delle voci (A.IX e n. 21) [fonte: OIC-035]. Se non quadra, fonda il rilievo su
chiarezza e rappresentazione veritiera e corretta (art. 2423, c. 2, c.c.)
[fonte: OIC-027] e sull'ordinata contabilità (art. 2219 c.c.) [fonte: OIC-039].

Quando il patrimonio netto quadra, confrontalo con il capitale sociale: una
perdita di oltre un terzo (misurata sul patrimonio netto, non sulla sola
perdita dell'esercizio) fa scattare obblighi precisi, anche per il solo
revisore di s.r.l. (Italia: `core/11` §7-bis) [fonte: SOC-044, SOC-047].

Agganci nota → schemi da non dimenticare: immobilizzazioni nette, TFR,
imposte, ammortamenti (nota = SP/CE). Se riclassifichi: totale fonti =
totale impieghi.

### 1.1 Scelte contabili: dichiarate, coerenti, applicate

Per ogni voce verifica **dichiarazione in nota + coerenza con l'esercizio
precedente + applicazione effettiva**:

- principi adottati (OIC / IFRS / altri GAAP) e perimetro di consolidamento;
- criteri di valutazione: costo vs valore recuperabile, fair value, metodo di
  magazzino (FIFO / LIFO / costo medio), cambi;
- ammortamenti: aliquote e fondi coerenti con il piano e con l'anno prima;
- accantonamenti (TFR, rischi) e imposte differite;
- riconoscimento dei ricavi e dei contributi;
- eventi successivi e continuità aziendale.

Esito per voce: `OK` / `CAMBIATA: [effetto quantificato]` /
`NON DOCUMENTATA`. Un cambio di criterio non spiegato in nota è un finding.

Italia, codice civile:

- i criteri restano costanti; deroga solo in casi eccezionali, motivata in nota
  con gli effetti [fonte: OIC-028];
- immobilizzazioni al costo di acquisto, con i costi accessori, o di
  produzione; titoli immobilizzati al costo ammortizzato, ove applicabile
  [fonte: OIC-029]; se l'utilizzazione è limitata nel tempo, ammortamento
  sistematico secondo la residua possibilità di utilizzazione, non secondo
  l'aliquota fiscale; le modifiche di criteri e coefficienti si motivano in nota
  [fonte: OIC-030]; svalutazione se il valore è durevolmente inferiore al costo
  al netto degli ammortamenti, ripristino se i motivi cessano, salvo
  l'avviamento [fonte: OIC-031];
- crediti e debiti al costo ammortizzato, tenendo conto per i crediti del
  presumibile realizzo; nel bilancio abbreviato e delle micro-imprese è ammesso
  iscrivere i crediti al presumibile realizzo e i debiti al nominale. Un credito
  inesigibile si svaluta in tutti i casi; la legge non dà percentuali. Alle
  operazioni anteriori non ancora esaurite le regole del 2015 possono non essere
  applicate [fonte: OIC-032];
- rimanenze al costo di acquisto o di produzione o, se minore, al valore di
  realizzazione desumibile dall'andamento del mercato [fonte: OIC-033];
- riserva legale: almeno il 5% degli utili netti finché la riserva non arriva al
  20% del capitale; se diminuisce va reintegrata [fonte: OIC-036]. S.r.l. con
  capitale sotto 10.000 euro: almeno un quinto degli utili netti finché riserva
  e capitale insieme non arrivano a 10.000 euro; si usa solo per imputazione a
  capitale e copertura di perdite e va reintegrata se diminuisce (art. 2463,
  c. 5, c.c.) [fonte: SOC-050].

---

## 2. Riconciliazione bancaria

Per ogni conto e periodo:

```
saldo contabile
+ movimenti contabili non ancora in banca (transitanti)
− movimenti bancari non ancora in contabilità (unreconciled)
= saldo estratto conto
```

Classificazione movimenti:

- **match** — data/descrizione/importo compatibili;
- **solo banca** — commissioni, interessi, addebiti, accrediti non registrati;
- **solo contabilità** — assegni emessi, bonifici in transito, effetti;
- **discorde** — importo o segno diverso.

Attendibilità della fonte: sono più attendibili gli elementi da fonti esterne
indipendenti e quelli acquisiti direttamente dal revisore (ISA 505, par. 2)
[fonte: ANA-023]. Un estratto conto consegnato dal cliente è un documento di
terzi ricevuto tramite la società, meno attendibile di una conferma bancaria
ricevuta direttamente: nel verbale descrivi la riconciliazione così
(deduzione della skill dal principio).

Differenza ≠ 0: quantifica, elenca le voci sospette, chiedi conferma.
Attenzione a: duplicati, storni, valuta estera, giroconti, conti di transito.

Per ogni voce «solo banca» o «discorde» indica la natura: commissioni, bolli
e interessi non contabilizzati; accrediti non registrati; duplicato; errore
di segno (incasso registrato come uscita o viceversa); valuta non
riconvertita. Ogni incongruenza riporta data, descrizione, importo, lato,
fonte.

Dopo i singoli conti chiudi il **perimetro complessivo** (somma dei conti) e,
se esiste una verifica di cassa, l'incrocio di liquidità:

```
liquidità contabile = cassa fisica + saldi bancari riconciliati
```

Un buco tra contabile, fisico e bancario è un finding, non un arrotondamento.
Verdetto per conto: OK / WARNING / BLOCCANTE, con l'azione consigliata.

---

## 3. Analitiche sostanziali

Costruisci tabelle comparative:

| Voce | 2025 | 2024 | Δ assoluto | Δ % | Spiegazione | Fonte |
|---|---|---|---|---|---|---|

Requisiti del principio (ISA 520, par. 5 e 7, Handbook IAASB 2013)
[fonte: ANA-022]: procedura idonea all'asserzione; dati attendibili;
**aspettativa sufficientemente precisa sviluppata prima di guardare il
dato**; scostamenti significativi indagati con indagini presso la direzione
**sostenute da elementi probativi**. Un confronto anno su anno senza
aspettativa e senza soglia non basta, e la sola risposta della direzione
nemmeno.

Soglie di indagine: sono scelte di lavoro da concordare in
`piano-revisione.md` e da dichiarare, non numeri del principio:

- variazione assoluta > significatività operativa;
- variazione % oltre la soglia concordata sulle voci significative;
- margini fuori range storico;
- rapporto anomalo con driver (ricavi, ore, test, posti letto, contratti).

Un'analitica è conclusa solo quando la spiegazione è documentata o diventa un
test/finding.

---

## 4. Test di sostanza

### 4.1 Esistenza e diritti
- conferme esterne (banche, clienti, fornitori, legali);
- ispezione fisica;
- visure e certificati;
- documenti di titolarità.

### 4.2 Completezza
- ricerca di passività non registrate (fatture successive, solleciti, avvisi);
- cut-off acquisti e ricavi;
- riconciliazioni di sottoconti;
- test su conti sospesi e transitori.

### 4.3 Valutazione
- crediti: aging, incassi successivi, solvibilità, fondo svalutazione;
- magazzino: rotazione, obsolescenza, valore netto realizzo;
- immobilizzazioni: impairment, ammortamenti, vita utile;
- partecipazioni: patrimonio, risultati, impairment;
- fondi: congruità, eventi successivi, stime.

### 4.4 Presentazione
- classificazioni corrette;
- compensazioni vietate;
- disclosure complete e coerenti;
- comparativi allineati.

---

## 5. Stime contabili

Per ogni stima significativa:

1. comprendi il metodo della direzione;
2. verifica input e assunzioni;
3. ricalcola o confronta con metodo indipendente;
4. confronta con anni precedenti e risultati consuntivi;
5. valuta sensitività e bias;
6. documenta range e conclusione.

Esempi: svalutazione crediti, fondo rischi, TFR, imposte differite, fair value,
ammortamenti, fondo manutenzione, contenzioso.

---

## 6. Test sulle scritture contabili

**Principio.** A prescindere dal rischio valutato, il revisore verifica
l'appropriatezza delle scritture e delle rettifiche: indagini presso chi
partecipa al processo di informativa, selezione delle scritture di fine
periodo, valutazione della necessità di testare l'intero periodo (ISA 240,
par. 32(a), Handbook IAASB 2013) [fonte: ANA-016]. Nel testo ISA Italia 240
versione 15.06.2022 l'obbligo è al par. 33, lett. a); se esista una versione
successiva non è verificato: controllala prima di citare il paragrafo in un
documento [fonte: ANA-024]. L'ISA 240 (Revised) aggiunge, a livello IAASB e
per i periodi che iniziano dal 15 dicembre 2026, la prova della completezza
della popolazione delle scritture; il recepimento italiano non è verificato
[fonte: ANA-018].

**Prima di tutto: completezza della popolazione.** Quadra il libro giornale
con il bilancio di verifica e dichiara l'esito; senza quadratura il test è
parziale e va scritto [fonte: ANA-018].

Criteri di selezione, **etichettati per origine**:

| Origine | Criteri | Fonte |
|---|---|---|
| Principio (ISA 240, par. A43; ISA Italia 240, par. A44) | conti non correlati, inusuali o poco usati; autori che di norma non registrano scritture; scritture di fine periodo o post-chiusura con descrizione scarsa o assente; scritture senza numero di conto; importi a cifra tonda o con cifre finali ripetute; conti con stime, non riconciliati, infragruppo | [fonte: ANA-017, ANA-024] |
| Prassi (non richiesti dal principio) | registrazioni nel fine settimana, nei festivi o fuori orario; parole chiave nelle descrizioni («giroconto», «rettifica», «altro»); importi appena sotto le soglie di autorizzazione; storni e riregistrazioni; utenti con privilegi elevati | [fonte: ANA-017] |

Nella carta di lavoro scrivi «criterio di principio» o «criterio di prassi».
Per ogni scrittura selezionata: documento, autorizzazione, giustificazione,
impatto. Non è una prova di frode: è un test di anomalia.

---

## 7. Legge di Benford e test sulle cifre

**Che cos'è e che cosa non è.** Un test sulle cifre è un **indicatore di
rischio che orienta le verifiche manuali**. Non è un rilievo da solo, non è
una prova di manipolazione e non produce mai un esito «bloccante»: uno
scostamento non dimostra una manipolazione, dati veri possono non seguire
Benford e dati falsi possono seguirla [fonte: ANA-007]. L'esito massimo è
«da approfondire con estrazione delle registrazioni»
[fonte: ANA-009 — da verificare].

### 7.1 Condizioni di applicabilità (prima di calcolare)

1. **Dati adatti.** Numeri che misurano la dimensione di fenomeni simili e
   senza massimo o minimo incorporato; i numeri assegnati (codici, numeri di
   conto, CAP) non sono conformi (Nigrini, 1999) [fonte: ANA-005]. Per
   deduzione della skill, non testo della fonte: escludi anche listini a
   prezzo fisso, canoni ricorrenti, importi con tetto o soglia, numeri di
   documento, popolazioni che coprono meno di un ordine di grandezza, totali
   e subtotali.
2. **Numerosità minima.** Con la regola di almeno 5 osservazioni attese per
   classe servono almeno **110** record per la prima cifra e almeno **1.146**
   per le prime due cifre (Cerqueti e Lupi) [fonte: ANA-004]. È un minimo
   tecnico per il chi-quadrato, non una soglia di affidabilità.
3. **Se una condizione manca:** l'esito è «**non eseguibile**: n = …, motivo
   …», mai «OK»; non calcolare e non interpretare [fonte: ANA-004, ANA-005].

Dichiara sempre `n`, come è stata costruita la popolazione e che cosa è
stato escluso.

### 7.2 Calcolo

Frequenze attese con la formula, non con una tabella copiata:
`P(d) = log10(1 + 1/d)`, da 30,1% per la cifra 1 a 4,6% per la 9; per le
prime due cifre (10–99) stessa formula, da 4,14% a 0,44% [fonte: ANA-006].
Ogni conteggio e ogni statistica si calcola con uno strumento e il calcolo si
conserva (`core/09`, regole di lavoro).

Che cosa riportare, e come leggerlo:

| Misura | Come si usa | Fonte |
|---|---|---|
| `n` e frequenze osservate / attese | sempre | [fonte: ANA-006] |
| MAD (media delle differenze assolute tra proporzioni) | orientamento, con le classi sotto dichiarate come euristica | [fonte: ANA-003] |
| χ² | solo come informazione, mai come unico motivo di segnalazione: con campioni grandi rigetta anche scostamenti minimi senza rilievo pratico («eccesso di potenza») | [fonte: ANA-002] |
| Z per cifra | solo per scegliere quali cifre estrarre e guardare; nessuna soglia di Z ha una fonte verificata | [fonte: ANA-009 — da verificare] |

**Classi MAD attribuite a Nigrini (2012): riportate da fonti secondarie, non
verificate sul testo di Nigrini** [fonte: ANA-001 — da verificare]. Usabili
come orientamento, da etichettare così in ogni carta di lavoro:

| Test | Conformità stretta | Accettabile | Marginale | Non conformità |
|---|---|---|---|---|
| Prima cifra | 0,000–0,006 | 0,006–0,012 | 0,012–0,015 | oltre 0,015 |
| Prime due cifre | 0,0000–0,0012 | 0,0012–0,0018 | 0,0018–0,0022 | oltre 0,0022 |

Per la seconda cifra i valori non sono certi (le riproduzioni non
concordano): non usarli. I limiti di non conformità 0,015 e 0,0022 sono
citati anche da una fonte letta, che però li definisce euristiche senza
fondamento statistico formale, e avverte che con pochi record la MAD è
gonfiata dal caso [fonte: ANA-003]. Più utile del confronto con soglie
assolute è il confronto con la MAD dei periodi precedenti della stessa
società [fonte: ANA-008 — da verificare].

**Regola ritirata.** Le versioni precedenti della skill segnalavano «χ² oltre
soglia oppure due cifre con |Z| > 2,5» e davano un verdetto. Quella regola non
ha fonte in letteratura e non va usata [fonte: ANA-009 — da verificare].

### 7.3 Pattern complementari

Stessa natura: indicatori che orientano l'estrazione, non rilievi.

| Pattern | Come si rileva | Origine |
|---|---|---|
| Importi a cifra tonda o con cifre finali ripetute | quota di importi con finale `000` / `,00` o terminazioni ricorrenti | principio [fonte: ANA-017] |
| Duplicati | importo, data e descrizione identici | prassi |
| Addensamento sotto soglia | picchi appena sotto i limiti di autorizzazione | prassi [fonte: ANA-017] |
| Fine settimana e festivi | date di registrazione | prassi [fonte: ANA-017] |
| Numerazione | salti o duplicati nei numeri di documento | prassi |

Ogni anomalia: popolazione, numerosità, valore, fonte, registrazioni
estratte, spiegazione richiesta. **Non accusare.** Scrivi «pattern anomalo,
estratte N registrazioni per verifica manuale». Diventa un rilievo solo ciò
che la verifica manuale sui documenti conferma (`core/05` §9).

### 7.4 Output CSV

```csv
test,popolazione,n,misura,valore,esito,origine_soglia,fonte
benford_prima_cifra,importi_mastri,420,MAD,0.009,da_orientamento_accettabile,euristica_non_verificata,D-012
benford_prime_due_cifre,importi_mastri,420,,,non_eseguibile_n_inferiore_a_1146,,D-012
importi_tondi,importi_mastri,420,quota,0.63,da_approfondire_estratte_25_registrazioni,prassi,D-012
```

---

## 8. Cut-off

- ricavi: fatture emesse dopo la chiusura, merce spedita non fatturata, resi;
- acquisti: fatture ricevute dopo, merce ricevuta non fatturata;
- cassa/banche: valuta e data di registrazione;
- personale: competenze, premi, ferie;
- imposte: competenza dell'esercizio.

**Italia: il momento IVA non decide la competenza.** Proventi e oneri seguono
la competenza, non l'incasso o il pagamento; gli utili contano solo se
realizzati alla chiusura; rischi e perdite di competenza contano anche se
conosciuti dopo (art. 2423-bis, nn. 2, 3 e 4, c.c.) [fonte: OIC-028]. Per
leggere le date delle fatture:

- beni mobili: di regola consegna o spedizione; immobili: stipulazione;
  eccezioni, tra cui effetti traslativi posteriori, somministrazione, contratti
  estimatori (altre eccezioni: art. 6, c. 1 e 2, D.P.R. 633/1972) [fonte:
  OIC-040]; anche qui una fattura o un pagamento anticipati spostano la data,
  per quell'importo [fonte: OIC-041]. Il ricavo da vendita di beni segue
  invece il trasferimento sostanziale di rischi e benefici [fonte: OIC-013];
- servizi: di regola pagamento del corrispettivo; i servizi generici con
  l'estero hanno una regola diversa. Una fattura o un pagamento anticipati
  spostano la data, per quell'importo (per i servizi generici con
  l'estero solo il pagamento). Un
  servizio di dicembre pagato e fatturato a febbraio resta di dicembre: cercalo
  tra le fatture da emettere o da ricevere [fonte: OIC-041];
- fattura entro dodici giorni dall'operazione (per i servizi, di regola, dal
  pagamento), o differita entro il 15 del mese successivo, per beni con
  documento di trasporto o servizi con idonea documentazione, dello stesso mese
  e verso lo stesso cliente; altre deroghe: art. 21, c. 4,
  D.P.R. 633/1972. Una fattura di gennaio
  può quindi riguardare, regolarmente, consegne di dicembre: guarda la data
  dell'operazione o il documento di trasporto [fonte: OIC-042];
- **dal 1° gennaio 2027** cambiano gli articoli: 24 e 72 del testo unico IVA
  (D.Lgs. 10/2026) al posto di 6 e 21 del D.P.R. 633/1972. Termini di fattura
  uguali; per i regimi speciali degli artt. 149 e 150 non valgono le deroghe
  dell'art. 24, c. 2, 3, 4 e 5. Cita secondo la data dell'operazione e a inizio
  2027 controlla che la decorrenza non sia stata rinviata [fonte: OIC-043];
- **autotrasportatori per conto terzi:** nel testo unico la regola sull'imposta
  esigibile al pagamento non è stata trovata. Non dare per scontato che
  continui, né che sia abolita: punto aperto, fallo controllare
  [fonte: OIC-043].

Documenta il test e l'eventuale aggiustamento proposto.

---

## 9. Report dei controlli

Salva in `wiki/carte-lavoro/CL-###.md` e, se serve, CSV in `output/`:

```
## Esito controlli — [ente] — [periodo]
- Quadratura SP/CE: OK / scarto ...
- Riconciliazioni: N conti, differenza ...
- Analitiche: N test, N spiegazioni mancanti
- Campioni: N, eccezioni N
- Benford e cifre: n ..., eseguibile sì/no, MAD ... (euristica), registrazioni estratte ... — indicatore, non rilievo
- Pattern: ...
- Findings aperti: F-...
- Conclusione: soddisfacente / con eccezioni / non soddisfacente
- Verdetto: OK / WARNING / BLOCCANTE — azione consigliata: ...
```

`BLOCCANTE` = uno scarto di quadratura non spiegato o un'area non
verificabile: non si passa alla relazione finché resta aperto. I test sulle
cifre non concorrono mai al verdetto [fonte: ANA-007].

---

## 10. Gate

- [ ] Tutti i totali ricalcolati.
- [ ] Ogni scarto quantificato e spiegato.
- [ ] Campioni documentati.
- [ ] Anomalie collegate a finding.
- [ ] Conclusione proporzionata alle evidenze.
- [ ] Conferma utente prima della chiusura.

---

## 11. Italia: titolo allo schema e controlli sugli schemi

Soglie e controlli dal registro (`docs/research/03-oic-e-bilancio.md`).

| Schema | Condizione: non superare due limiti su tre, nel primo esercizio o per due esercizi consecutivi | Fonte |
|---|---|---|
| Abbreviato (art. 2435-bis c.c.) | attivo 5.500.000 euro · ricavi 11.000.000 euro · 50 dipendenti medi | [fonte: OIC-001] |
| Micro (art. 2435-ter c.c.) | attivo 220.000 euro · ricavi 440.000 euro · 5 dipendenti medi | [fonte: OIC-002] |
| Esonero dal consolidato (art. 27 D.Lgs. 127/1991) | su base consolidata, due esercizi consecutivi: attivo 25.000.000 euro · ricavi 50.000.000 euro · 250 dipendenti medi | [fonte: OIC-003] |

**Da quale esercizio valgono in Italia queste soglie non è verificato**
(limiti precedenti: 4.400.000 / 8.800.000 per l'abbreviato, 175.000 / 350.000
per le micro): non dichiararlo, segnala il punto e fallo controllare
[fonte: OIC-004 — da verificare]. Le soglie di nomina dell'organo di controllo
nelle s.r.l. sono un'altra cosa: `core/11` §1.1.

Controlli di schema:

- [ ] La società ha titolo allo schema adottato (tabella sopra) [fonte: OIC-001, OIC-002].
- [ ] Abbreviato senza rendiconto finanziario: corretto; ordinario senza rendiconto: anomalia [fonte: OIC-005, OIC-023].
- [ ] Abbreviato: crediti e debiti esigibili oltre l'esercizio successivo indicati separatamente [fonte: OIC-006].
- [ ] Nota integrativa abbreviata: presenti le informazioni minime richieste [fonte: OIC-007].
- [ ] Niente relazione sulla gestione: informazioni su azioni proprie e di controllanti presenti in nota integrativa (in calce allo stato patrimoniale per le micro) [fonte: OIC-008, OIC-009].
- [ ] Micro senza nota integrativa: informazioni richieste in calce allo stato patrimoniale [fonte: OIC-009].
- [ ] Comparativi per ogni voce; nessuna compensazione di partite; non comparabilità commentata in nota [fonte: OIC-025].
- [ ] Irrilevanza invocata: criteri illustrati in nota integrativa [fonte: OIC-023].
- [ ] Prudenza, continuità, sostanza dell'operazione [fonte: OIC-026].
- [ ] Rendiconto finanziario, se dovuto: disponibilità iniziali e finali, flussi operativi, di investimento e di finanziamento, operazioni con i soci [fonte: OIC-024].
- [ ] Ricavi: politica contabile OIC 34 (dal 2024) e scelta di prima applicazione descritte in nota [fonte: OIC-010, OIC-011, OIC-014]; ricavo da vendita di beni rilevato al trasferimento sostanziale di rischi e benefici con ammontare determinabile [fonte: OIC-013].
- [ ] Titoli del circolante valutati in deroga (esercizi 2025 e 2026): effetto sul risultato indicato in nota [fonte: OIC-016].
- [ ] Emendamenti OIC dell'8 dicembre 2025 (OIC 13, 16, 24, 25, 31): si applicano dagli esercizi che iniziano dal 1° gennaio 2026, anticipabili al 2025; contenuto non letto nel registro, leggilo prima di trarre conclusioni [fonte: OIC-015].
- [ ] Sospensione degli ammortamenti e altri regimi derogatori: non affermare che siano o non siano utilizzabili senza riaprire la norma [fonte: OIC-022 — da verificare].

- [ ] Nell'attivo costi di impianto e ampliamento, costi di sviluppo aventi utilità pluriennale, avviamento acquisito a titolo oneroso (nei limiti del costo): consenso del collegio sindacale, se esiste. Ammortamento: impianto e ampliamento entro cinque anni; sviluppo e avviamento secondo la vita utile o, nei casi eccezionali in cui non è stimabile, entro cinque e dieci anni [fonte: OIC-044]; vedi `core/11` §9.

Base di legge della quadratura: §1.
