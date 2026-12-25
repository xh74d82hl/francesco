# 06 — Audit analytics: Benford, campionamento, scritture contabili, significatività

- Ambito: soglie e limiti dei test usati dalla skill (legge di Benford, campionamento ISA 530, test sulle scritture ISA 240, procedure di analisi comparativa ISA 520, significatività ISA 320, conferme esterne ISA 505).
- Data di consultazione di tutte le fonti: 2026-12-24.
- Regola di stato: `confermato` solo se la fonte citata è stata aperta in questa sessione e contiene il testo dell'estratto. Tutto il resto è `da verificare`.
- Avvertenza sui principi di revisione: i testi ISA aperti sono quelli IAASB in inglese (Handbook 2013, ISA "clarified" in vigore per i periodi dal 15 dicembre 2009). Dei testi ISA Italia è stato aperto solo ISA Italia 240 (ANA-024), dove la numerazione differisce da quella dell'Handbook 2013: per gli altri principi la numerazione ISA Italia resta da verificare (vedi tabella finale).

## Esito verifica indipendente (2026-12-24)

- Record controllati: 24 su 24, riaprendo le fonti con download propri (nessun record lasciato senza riga di verifica).
- Confermati: 21 (ANA-002…ANA-007, ANA-010…ANA-024).
- Corretti: 0. Integrazione: ANA-012 (letto anche il fattore 7 dell'Appendice 3 di ISA 530).
- Declassati a `da verificare`: 2. ANA-001 (soglie MAD di Nigrini: viste solo in riproduzioni, discordanti sulla seconda cifra: 0,012 contro 0,011) e ANA-008 (abstract letto solo sull'indice RePEc).
- Già `da verificare` e rimasto tale: 1 (ANA-009, regola senza fonte; esito negativo e calcoli confermati).
- Fonti non apribili: capitolo 7 di Nigrini 2012 su Wiley (HTTP 403); ScienceDirect per Druică et al. (HTTP 403). Testi ISA Italia 530, 320, 520, 505 non cercati.

## A. Legge di Benford

### ANA-001 — Soglie MAD di Nigrini (prima cifra, seconda cifra, prime due cifre)
- Affermazione: le soglie di Mean Absolute Deviation attribuite a Nigrini (2012) sono: prima cifra 0,000–0,006 conformità stretta, 0,006–0,012 accettabile, 0,012–0,015 marginalmente accettabile, oltre 0,015 non conformità; seconda cifra 0,000–0,008 / 0,008–0,010 / 0,010–0,012 / oltre 0,012; prime due cifre 0,0000–0,0012 / 0,0012–0,0018 / 0,0018–0,0022 / oltre 0,0022.
- Fonte: Balakrishnan C., M B., "Testing CO2 Emissions Data During Covid-19 Pandemic Using Benford's Law", Energy RESEARCH LETTERS 4(2), 2023, Appendix 2 (tabella che riproduce Nigrini 2012). Fonte primaria non aperta: Nigrini M.J., "Benford's Law: Applications for Forensic Accounting, Auditing, and Fraud Detection", Wiley 2012, cap. 7, tabella 7.1 (p. 160 secondo ANA-003).
- URL: https://doi.org/10.46557/001c.38783
- In vigore dal / versione: 2023 (riproduzione); 2012 (libro)
- Consultato: 2026-12-24
- Estratto: "0.000 to 0.006 Close conformity First digits 0.006 to 0.012 Acceptable conformity 0.012 to 0.015 Marginally acceptable conformity Above 0.015 Nonconformity"
- Stato: da verificare (solo fonte secondaria)
- Note: la stessa pagina riporta anche le righe "Second digits" e "First two digits" con i valori sopra. Valori di non conformità 0,015 e 0,0022 confermati in modo indipendente da ANA-003. Le soglie valgono per MAD calcolata come media delle differenze assolute fra proporzioni (non percentuali) su 9, 10 o 90 classi. Due altre riproduzioni concordanti viste solo come estratto del motore di ricerca: Johnson, Varnon, Zhang (2017), J. of Business, Industry and Economics 22, tab. 3; SPAS 12/2016, tab. 1.
- Verifica indipendente (2026-12-24): NON confermata sulla fonte primaria — il libro di Nigrini (2012) non è consultabile (https://onlinelibrary.wiley.com/doi/10.1002/9781119203094.ch7 risponde HTTP 403; i metadati Crossref del capitolo non hanno abstract). Le dodici soglie sono identiche nella riproduzione riaperta (Energy RESEARCH LETTERS, Appendix 2, "These are taken from Nigrini (2012)", https://erl.scholasticahq.com/article/38783-testing-co-2-emissions-data-during-covid-19-pandemic-using-benford-s-law); Cerqueti & Lupi (https://ar5iv.labs.arxiv.org/html/2202.05237) riportano solo 0,015 e 0,0022 con rinvio a "Nigrini, 2012, p. 160". Riproduzione discordante sulla seconda cifra: il codice del pacchetto R benford.analysis (https://raw.githubusercontent.com/carloscinelli/benford.analysis/master/R/internal.functions-new-code-2.R) usa 0,008 / 0,010 / 0,011, non 0,012. Nessuna indicazione di Nigrini sul numero minimo di record è stata trovata in una fonte aperta.

### ANA-002 — "Eccesso di potenza" del chi-quadrato con N grande
- Affermazione: la letteratura critica chi-quadrato e altri test di bontà di adattamento perché, con campioni abbastanza grandi, rigettano la conformità a Benford anche per scostamenti minimi e senza rilievo pratico; per questo Drake & Nigrini (2000) e Nigrini (2012) preferiscono la MAD.
- Fonte: Cerqueti R., Lupi C., "Severe testing of Benford's law", arXiv:2202.05237 (v2), sez. 1
- URL: https://arxiv.org/abs/2202.05237
- In vigore dal / versione: 2022 (preprint arXiv, v2)
- Consultato: 2026-12-24
- Estratto: "given a large enough sample size, they tend to reject the null of conformity with Benford's law even in the presence of tiny and practically unimportant deviations"
- Stato: confermato
- Note: testo letto nella resa HTML ar5iv (https://ar5iv.labs.arxiv.org/html/2202.05237). Gli autori citano a sostegno Cho & Gaines 2007, Nigrini 2012, Druică et al. 2018, Kossovsky 2021. Il problema riguarda anche Kolmogorov–Smirnov secondo l'abstract del cap. 7 di Nigrini (non aperto: vedi tabella finale).
- Verifica indipendente (2026-12-24): confermata (estratto e frase su Drake & Nigrini 2000 / Nigrini 2012 riletti su https://ar5iv.labs.arxiv.org/html/2202.05237; la pagina https://arxiv.org/abs/2202.05237 mostra v2 del 15 giugno 2022)

### ANA-003 — Le soglie MAD sono euristiche, non valori critici statistici
- Affermazione: le soglie fisse di Nigrini derivano da esperienza su insiemi di dati reali e non hanno un fondamento statistico formale; gli autori ritengono insoddisfacente basare decisioni sensibili su tali criteri. Le soglie di non conformità citate sono 0,015 (prima cifra) e 0,0022 (prime due cifre).
- Fonte: Cerqueti R., Lupi C., "Severe testing of Benford's law", arXiv:2202.05237, sez. 1 e 4.1
- URL: https://arxiv.org/abs/2202.05237
- In vigore dal / versione: 2022
- Consultato: 2026-12-24
- Estratto: "basing sensitive decisions that may critically affect different aspects of society on criteria that lack solid statistical foundations is not a satisfactory answer to the large n (or \"excess power\") problem"
- Stato: confermato
- Note: lo stesso lavoro scrive che la MAD "allegedly" non dipende da n e propone un test sull'eccesso di MAD rispetto al valore atteso per quel n. Conseguenza pratica: con pochi record la MAD è gonfiata dal solo caso, quindi una MAD "non conforme" su campioni piccoli non è un'anomalia attendibile.
- Verifica indipendente (2026-12-24): confermata (riletti: soglie proposte "on the basis of personal experience and experimentation on many different data sets"; "they seem to lack firm statistical foundations"; 0,015 e 0,0022 con rinvio a Nigrini 2012, p. 160). Vale come citazione di Cerqueti & Lupi, non come lettura del libro di Nigrini.

### ANA-004 — Dimensione minima del campione (regola del conteggio atteso ≥ 5)
- Affermazione: imponendo almeno 5 osservazioni attese in ogni classe servono almeno 110 record per il test sulla prima cifra e almeno 1.146 record per il test sulle prime due cifre.
- Fonte: Cerqueti R., Lupi C., "Severe testing of Benford's law", arXiv:2202.05237, sez. 4 (eq. 18)
- URL: https://arxiv.org/abs/2202.05237
- In vigore dal / versione: 2022
- Consultato: 2026-12-24
- Estratto: "a minimum expected number of observations in each cell equal to 5 (i.e., n min = 110 in the first digit case and n min = 1146 in the first-two digits case)"
- Stato: confermato
- Note: nell'HTML le formule sono rese come "n_{\min}=110" e "n_{\min}=1146"; l'estratto le normalizza. Controllo aritmetico svolto qui: 5 / log10(1+1/9) = 109,3 e 5 / log10(1+1/99) = 1.145,5. È un minimo tecnico per il chi-quadrato, non una soglia di affidabilità: sotto questi valori il test non va eseguito; sopra, resta il problema di ANA-002. Le indicazioni di Nigrini sul numero minimo di record NON sono state lette (vedi tabella finale).
- Verifica indipendente (2026-12-24): confermata (testo riletto; ricalcolo: 5/log10(1+1/9) = 109,27 e 5/log10(1+1/99) = 1.145,53). Precisazione: nell'articolo n_min è il limite inferiore dell'intervallo di numerosità usato dagli autori per la loro funzione di soglia della MAD; la fonte non lo presenta come requisito del chi-quadrato né come indicazione di Nigrini. Il numero minimo di record secondo Nigrini resta non verificato.

### ANA-005 — Quando i dati sono adatti o non adatti
- Affermazione: non tutti gli insiemi di dati seguono Benford. Sono adatti i numeri che misurano la dimensione di fenomeni simili e che non hanno un massimo o un minimo incorporato; i numeri assegnati (codici, numeri di conto, CAP) non sono conformi.
- Fonte: Nigrini M.J., "I've Got Your Number", Journal of Accountancy, maggio 1999
- URL: https://www.journalofaccountancy.com/issues/1999/may/nigrini/
- In vigore dal / versione: 1999
- Consultato: 2026-12-24
- Estratto: "Assigned numbers, such as Social Security numbers, zip codes or bank account numbers will not conform to Benford's law."
- Stato: confermato
- Note: stesso passo: "The numbers do not contain a built-in maximum or minimum value (such as deductible IRA contributions or hourly wage rates)". Applicazione alla skill: escludere o segnalare come non testabili listini a prezzo fisso, canoni ricorrenti, importi con tetto o soglia (es. limiti di autorizzazione), numeri di documento, popolazioni che coprono meno di un ordine di grandezza. L'elenco di esclusioni oltre i tre casi citati è deduzione nostra, non testo della fonte.
- Verifica indipendente (2026-12-24): confermata (estratto e frase sul massimo/minimo incorporato riletti sulla pagina del Journal of Accountancy)

### ANA-006 — Frequenze attese
- Affermazione: frequenza attesa della prima cifra d = log10(1 + 1/d): 30,1% (1), 17,6% (2), 12,5% (3), 9,7% (4), 7,9% (5), 6,7% (6), 5,8% (7), 5,1% (8), 4,6% (9). Per le prime due cifre (10–99) vale la stessa formula: da 4,14% per "10" a 0,44% per "99".
- Fonte: Nigrini M.J., "I've Got Your Number", Journal of Accountancy, maggio 1999 (per il dato 60,2%); valori ricalcolati con la formula in questa sessione
- URL: https://www.journalofaccountancy.com/issues/1999/may/nigrini/
- In vigore dal / versione: 1999
- Consultato: 2026-12-24
- Estratto: "The probability that the first digit is either a 1 , 2 or 3 is 60.2%."
- Stato: confermato (il 60,2% è nel testo; le nove percentuali sono calcolo nostro e sommano 30,1+17,6+12,5 = 60,2)
- Note: la tabella "exhibit 1" dell'articolo (cifre nelle prime quattro posizioni) non è nel testo estratto dalla pagina: la formula non è citata testualmente da una fonte aperta. La skill deve calcolare le attese con la formula, non con una tabella copiata.
- Verifica indipendente (2026-12-24): confermata (60,2% nel testo; le nove percentuali e i valori 4,14% e 0,44% ricalcolati con la formula)

### ANA-007 — Cosa prova e cosa non prova uno scostamento
- Affermazione: uno scostamento da Benford non dimostra una manipolazione. Il test è valido solo se falsi positivi e falsi negativi sono pochi, ed è molto dubbio che la distribuzione di Benford distingua dati manipolati da dati non manipolati.
- Fonte: Diekmann A., Jann B., "Benford's Law and Fraud Detection: Facts and Legends", German Economic Review 11(3), 2010, pp. 397–401, abstract
- URL: https://doi.org/10.1111/j.1468-0475.2010.00510.x
- In vigore dal / versione: 2010
- Consultato: 2026-12-24
- Estratto: "it is very doubtful whether the Benford distribution is an appropriate tool to discriminate between manipulated and non‐manipulated estimates"
- Stato: confermato (abstract, letto su https://ideas.repec.org/a/bla/germec/v11y2010i3p397-401.html)
- Note: il lavoro riguarda coefficienti di regressione pubblicati, non scritture contabili; il principio (dati veri possono non seguire Benford, dati falsi possono seguirla) è generale. Corpo dell'articolo non aperto direttamente.
- Verifica indipendente (2026-12-24): confermata (abstract riletto anche nei metadati depositati dall'editore su Crossref: https://api.crossref.org/works/10.1111/j.1468-0475.2010.00510.x; rivista, volume 11(3) e pagine 397–401 coincidono)

### ANA-008 — Evidenza su dati bancari: conformità "tipica" di ogni processo
- Affermazione: su 14 anni di saldi bancari annuali aggregati, test NHST, MAD ed excess MAD danno risultati da conformità marginale a non conformità marginale; gli autori raccomandano cautela nell'uso in revisione e parlano di un livello di conformità proprio di ciascun insieme di dati.
- Fonte: Druică E., Oancea B., Vâlsan C., "Benford's law and the limits of digit analysis", International Journal of Accounting Information Systems 31, 2018, pp. 75–82, abstract
- URL: https://doi.org/10.1016/j.accinf.2018.09.004
- In vigore dal / versione: 2018
- Consultato: 2026-12-24
- Estratto: "We concur with previous research and urge caution when approaching auditing and fraud detection using these analytic tools."
- Stato: da verificare (solo fonte secondaria: abstract letto sull'indice RePEc, https://ideas.repec.org/a/eee/ijoais/v31y2018icp75-82.html; pagina dell'editore non apribile)
- Note: suggerisce di confrontare la MAD di un periodo con quella dei periodi precedenti della stessa società, non solo con soglie assolute. Corpo dell'articolo non aperto.
- Verifica indipendente (2026-12-24): NON confermata su fonte primaria — il testo dell'abstract coincide parola per parola con quello su https://ideas.repec.org/a/eee/ijoais/v31y2018icp75-82.html (14 anni, saldi annuali aggregati, "marginal conformity to marginal non-conformity", "urge caution"), ma RePEc è un indice: la pagina dell'editore (ScienceDirect) risponde HTTP 403 e i metadati Crossref non contengono l'abstract. Corpo dell'articolo non aperto.

### ANA-009 — La regola attuale della skill ("χ² oltre soglia oppure due cifre con |Z| > 2,5")
- Affermazione: nessuna delle fonti aperte riporta questa regola né la soglia |Z| > 2,5 né il criterio "due cifre". Non è stata trovata base in letteratura. Le fonti aperte indicano anzi che il chi-quadrato da solo non è un criterio affidabile con N grande (ANA-002).
- Fonte: esito negativo della ricerca su ANA-001…ANA-008; calcolo proprio per la parte numerica
- URL: n/d
- In vigore dal / versione: n/d
- Consultato: 2026-12-24
- Estratto: n/d
- Stato: da verificare (regola senza fonte; il capitolo 7 di Nigrini 2012 sullo Z-statistic non è stato aperto)
- Note: calcolo nostro, sotto ipotesi di dati perfettamente Benford e cifre indipendenti (approssimazione): P(|Z| > 2,5) = 0,0124 per cifra. Sulle 9 prime cifre la probabilità di avere almeno due cifre oltre soglia è circa 0,5%; sulle 90 coppie di prime due cifre è circa 31% (1,1 superamenti attesi). La stessa regola quindi è severa sulla prima cifra e genera un falso allarme su tre sulle prime due cifre. Regola difendibile con le fonti aperte: (1) verificare l'idoneità dei dati (ANA-005) e il minimo di record: 110 per la prima cifra, 1.146 per le prime due (ANA-004), altrimenti esito "non eseguibile", non "OK"; (2) riportare la MAD con la classe di ANA-001 dichiarando che è un'euristica (ANA-003); (3) riportare χ² e N solo come informazione, mai come unico motivo di segnalazione; (4) usare gli Z per cifra solo per scegliere quali cifre estrarre e guardare, con correzione per confronti multipli; (5) l'esito massimo di un test Benford è "da approfondire con estrazione delle registrazioni": mai "BLOCCANTE" e mai prova di frode (ANA-007, ANA-008).
- Verifica indipendente (2026-12-24): confermata come esito negativo — nessuna delle fonti riaperte (Cerqueti & Lupi, Journal of Accountancy 1999, riproduzione ERL) contiene la regola o una soglia |Z| > 2,5; il capitolo 7 di Nigrini resta non consultabile (HTTP 403). Calcoli rifatti: P(|Z| > 2,5) = 0,01242; almeno due superamenti su 9 cifre = 0,52%; su 90 coppie = 30,8% (1,12 attesi). Attenzione: il punto (2) della regola proposta usa le classi di ANA-001, ora `da verificare` (seconda cifra con riproduzioni discordanti).

## B. Campionamento di revisione (ISA 530)

### ANA-010 — Definizione di campionamento e di campionamento statistico
- Affermazione: il campionamento è l'applicazione di procedure a meno del 100% degli elementi, con possibilità di selezione per tutte le unità. È statistico solo se ha selezione casuale e valutazione dei risultati con la teoria della probabilità, inclusa la misura del rischio di campionamento; altrimenti è non statistico.
- Fonte: IAASB, ISA 530 "Audit Sampling", par. 5(a) e 5(g), Handbook 2013
- URL: https://www.ifac.org/_flysystem/azure-private/publications/files/A027%202013%20IAASB%20Handbook%20ISA%20530.pdf
- In vigore dal / versione: periodi che iniziano dal 15 dicembre 2009 (ISA clarified); ISA Italia 530 non aperto
- Consultato: 2026-12-24
- Estratto: "Statistical sampling – An approach to sampling that has the following characteristics: (i) Random selection of the sample items; and (ii) The use of probability theory to evaluate sample results, including measurement of sampling risk."
- Stato: confermato
- Note: una selezione "a scelta ragionata" (elementi sopra soglia, elementi anomali) non è campionamento ai sensi dell'ISA 530 e non consente proiezioni sulla popolazione.
- Verifica indipendente (2026-12-24): confermata (testo riaperto nel PDF IFAC dell'Handbook 2013: par. 5(a) e 5(g))

### ANA-011 — Obblighi su dimensione e selezione
- Affermazione: il revisore deve determinare una dimensione del campione sufficiente a ridurre il rischio di campionamento a un livello accettabilmente basso (par. 7) e selezionare in modo che ogni unità abbia una possibilità di selezione (par. 8). L'ISA 530 non fissa numeri minimi di elementi.
- Fonte: IAASB, ISA 530, par. 7–8
- URL: https://www.ifac.org/_flysystem/azure-private/publications/files/A027%202013%20IAASB%20Handbook%20ISA%20530.pdf
- In vigore dal / versione: periodi dal 15 dicembre 2009
- Consultato: 2026-12-24
- Estratto: "The auditor shall determine a sample size sufficient to reduce sampling risk to an acceptably low level."
- Stato: confermato
- Note: qualunque tabella con numeri di elementi (25, 40, 60…) è prassi o metodologia di rete, non principio.
- Verifica indipendente (2026-12-24): confermata (testo riaperto nel PDF IFAC dell'Handbook 2013: par. 7 e 8; nessun numero minimo di elementi nel principio)

### ANA-012 — Fattori che influenzano la dimensione (verifiche di dettaglio)
- Affermazione: secondo l'Appendice 3 la dimensione aumenta se aumentano il rischio di errori significativi valutato, il livello di sicurezza desiderato e l'errore che il revisore si attende di trovare; diminuisce se aumentano le altre procedure di validità sulla stessa asserzione, se aumenta l'errore tollerabile e con una stratificazione appropriata.
- Fonte: IAASB, ISA 530, Appendix 3, fattori 1–6
- URL: https://www.ifac.org/_flysystem/azure-private/publications/files/A027%202013%20IAASB%20Handbook%20ISA%20530.pdf
- In vigore dal / versione: periodi dal 15 dicembre 2009
- Consultato: 2026-12-24
- Estratto: "The higher the auditor's assessment of the risk of material misstatement, the larger the sample size needs to be."
- Stato: confermato
- Note: fattore 5: "The greater the amount of misstatement the auditor expects to find in the population, the larger the sample size needs to be". L'Appendice dà la direzione dell'effetto, non formule.
- Verifica indipendente (2026-12-24): confermata (testo riaperto nel PDF IFAC dell'Handbook 2013, Appendix 3: fattori 1, 3, 5 "Increase"; 2, 4, 6 "Decrease"). Letto anche il fattore 7 (numero di unità di campionamento nella popolazione): "Negligible effect".

### ANA-013 — Errore tollerabile e significatività operativa
- Affermazione: l'errore tollerabile è l'applicazione della significatività operativa (ISA 320) a una specifica procedura di campionamento; può essere uguale o inferiore alla significatività operativa.
- Fonte: IAASB, ISA 530, par. A3
- URL: https://www.ifac.org/_flysystem/azure-private/publications/files/A027%202013%20IAASB%20Handbook%20ISA%20530.pdf
- In vigore dal / versione: periodi dal 15 dicembre 2009
- Consultato: 2026-12-24
- Estratto: "Tolerable misstatement may be the same amount or an amount lower than performance materiality."
- Stato: confermato
- Note: la skill non deve usare la significatività complessiva come errore tollerabile.
- Verifica indipendente (2026-12-24): confermata (testo riaperto nel PDF IFAC dell'Handbook 2013: par. A3)

### ANA-014 — Proiezione degli errori e valutazione
- Affermazione: nelle verifiche di dettaglio gli errori trovati nel campione devono essere proiettati sulla popolazione (par. 14). Se errore proiettato più eventuale errore anomalo supera l'errore tollerabile, il campione non fornisce una base ragionevole per le conclusioni (A22).
- Fonte: IAASB, ISA 530, par. 14 e A22
- URL: https://www.ifac.org/_flysystem/azure-private/publications/files/A027%202013%20IAASB%20Handbook%20ISA%20530.pdf
- In vigore dal / versione: periodi dal 15 dicembre 2009
- Consultato: 2026-12-24
- Estratto: "For tests of details, the auditor shall project misstatements found in the sample to the population."
- Stato: confermato
- Note: A18: la proiezione dà una visione dell'ordine di grandezza ma "may not be sufficient to determine an amount to be recorded". A19: un errore dimostrato anomalo può essere escluso dalla proiezione ma va comunque considerato.
- Verifica indipendente (2026-12-24): confermata (testo riaperto nel PDF IFAC dell'Handbook 2013: par. 14, A18 e A22)

### ANA-015 — Monetary unit sampling e selezione accidentale
- Affermazione: il MUS è una selezione ponderata per valore in cui dimensione, selezione e valutazione portano a una conclusione in importi monetari. La selezione accidentale (haphazard) non è appropriata nel campionamento statistico.
- Fonte: IAASB, ISA 530, Appendix 4, lett. (c) e (d)
- URL: https://www.ifac.org/_flysystem/azure-private/publications/files/A027%202013%20IAASB%20Handbook%20ISA%20530.pdf
- In vigore dal / versione: periodi dal 15 dicembre 2009
- Consultato: 2026-12-24
- Estratto: "Haphazard selection is not appropriate when using statistical sampling."
- Stato: confermato
- Note: l'ISA 530 non dà formule né fattori di confidenza per il MUS. Le tabelle dell'AICPA Audit Sampling Guide non sono state aperte (a pagamento): ogni fattore numerico usato dalla skill va marcato come "metodologia, fonte non verificata".
- Verifica indipendente (2026-12-24): confermata (testo riaperto nel PDF IFAC dell'Handbook 2013: Appendix 4, lett. (c) e (d))

## C. Test sulle scritture contabili (ISA 240)

### ANA-016 — Obbligo di test sulle scritture, versione in vigore
- Affermazione: a prescindere dalla valutazione del rischio di forzatura dei controlli, il revisore deve verificare l'appropriatezza delle scritture e delle altre rettifiche: indagini presso chi partecipa al processo di informativa, selezione delle scritture di fine periodo, valutazione della necessità di testare le scritture dell'intero periodo.
- Fonte: IAASB, ISA 240 "The Auditor's Responsibilities Relating to Fraud in an Audit of Financial Statements", par. 32(a), Handbook 2013
- URL: https://www.ifac.org/_flysystem/azure-private/publications/files/A012%202013%20IAASB%20Handbook%20ISA%20240.pdf
- In vigore dal / versione: periodi dal 15 dicembre 2009, fino all'entrata in vigore di ISA 240 (Revised) (ANA-018)
- Consultato: 2026-12-24
- Estratto: "(ii) Select journal entries and other adjustments made at the end of a reporting period; and (iii) Consider the need to test journal entries and other adjustments throughout the period."
- Stato: confermato (testo IAASB Handbook 2013)
- Note: nell'Handbook 2013 il paragrafo è il 32; in ISA Italia 240 (versione 15.06.2022) lo stesso obbligo è al paragrafo 33: vedi ANA-024. In un verbale italiano citare ISA Italia 240, par. 33.
- Verifica indipendente (2026-12-24): confermata (testo riaperto nel PDF IFAC dell'Handbook 2013: par. 32(a), punti (i)–(iii))

### ANA-017 — Caratteristiche delle scritture a rischio secondo il principio
- Affermazione: il principio elenca come caratteristiche possibili: conti non correlati, inusuali o poco usati; autori che di norma non registrano scritture; scritture di fine periodo o post-chiusura con descrizione scarsa o assente; scritture senza numero di conto; importi tondi o con terminazioni ricorrenti.
- Fonte: IAASB, ISA 240, par. A43 (Handbook 2013)
- URL: https://www.ifac.org/_flysystem/azure-private/publications/files/A012%202013%20IAASB%20Handbook%20ISA%20240.pdf
- In vigore dal / versione: periodi dal 15 dicembre 2009
- Consultato: 2026-12-24
- Estratto: "(c) recorded at the end of the period or as post-closing entries that have little or no explanation or description, (d) made either before or during the preparation of the financial statements that do not have account numbers"
- Stato: confermato
- Note: sono nel principio: conti inusuali, utente inusuale, fine periodo/post-chiusura con poca descrizione, assenza di conto, importi tondi o terminazioni ricorrenti; inoltre conti con stime, non riconciliati, infragruppo. NON sono nel testo letto: registrazioni nel fine settimana, in giorni festivi o fuori orario, ricerca di parole chiave nelle descrizioni, importi appena sotto le soglie di autorizzazione. Questi sono prassi diffusa: la skill deve etichettarli "criterio di prassi", non "richiesto dal principio".
- Verifica indipendente (2026-12-24): confermata (testo riaperto nel PDF IFAC dell'Handbook 2013: par. A43, lett. (a)–(e) e conti a rischio; la parola "weekend" non compare nel PDF)

### ANA-018 — ISA 240 (Revised), luglio 2025: nuovi paragrafi e decorrenza
- Affermazione: ISA 240 (Revised) si applica alle revisioni di bilanci dei periodi che iniziano dal 15 dicembre 2026. I test sulle scritture sono ai par. 47–49: il 49(b) aggiunge l'obbligo di acquisire elementi probativi sulla completezza della popolazione delle scritture; 49(c) selezione di fine periodo; 49(d) determinare la necessità di test sull'intero periodo.
- Fonte: IAASB, "ISA 240 (Revised)", Final Pronouncement, luglio 2025, par. 16 e 47–49
- URL: https://ifacweb.blob.core.windows.net/publicfiles/2025-07/IAASB-ISA-240-Revised-Fraud.pdf
- In vigore dal / versione: periodi che iniziano dal 15 dicembre 2026
- Consultato: 2026-12-24
- Estratto: "48. The auditor shall design and perform audit procedures to test the appropriateness of journal entries recorded in the general ledger and other adjustments made in the preparation of the financial statements."
- Stato: confermato (testo IAASB); recepimento come ISA Italia 240 e relativa decorrenza in Italia: da verificare (non cercato)
- Note: par. 16: "This ISA is effective for audits of financial statements for periods beginning on or after December 15, 2026." Per un esercizio solare la prima applicazione IAASB è il bilancio 2027. Par. A147 (riletto nel PDF): "The auditor may consider the use of automated tools and techniques when testing journal entries and other adjustments". Par. A141–A146 e Appendice 4 visti solo nell'estratto del motore di ricerca.
- Verifica indipendente (2026-12-24): confermata (PDF IAASB riaperto: par. 16; par. 47 che rinvia ai par. 48–52; par. 48; par. 49(a)–(d); A140; A147). Precisazione: il par. 47 è il requisito generale sulla forzatura dei controlli, le scritture sono ai par. 48–49. Recepimento in Italia non verificato.

### ANA-024 — ISA Italia 240: paragrafo 33 e A44 (testo italiano)
- Affermazione: in ISA Italia 240 l'obbligo di verifica delle scritture contabili è al paragrafo 33, lettera a), con linee guida A42–A45; le caratteristiche delle scritture a rischio sono al paragrafo A44 e coincidono con quelle di ANA-017. La versione aperta si applica ai periodi amministrativi che iniziano dal 1° gennaio 2022.
- Fonte: Principio di revisione internazionale (ISA Italia) 240, versione 15.06.2022, par. 10, 33 e A44
- URL: https://revisionelegale.rgs.mef.gov.it/area-pubblica/export/mef/resources/PDF/ISA-Italia-240-15.06.2022.pdf
- In vigore dal / versione: periodi amministrativi che iniziano dal 1° gennaio 2022 o successivamente (par. 10)
- Consultato: 2026-12-24
- Estratto: "c) registrate alla fine del periodo amministrativo ovvero come scritture di chiusura accompagnate da spiegazioni o descrizioni scarse o del tutto assenti"
- Stato: confermato (PDF sul sito MEF-RGS); da verificare (se esiste una versione successiva al 15.06.2022 e quando ISA 240 Revised sarà recepito)
- Note: par. 33: "il revisore deve definire e svolgere procedure di revisione per: a) verificare la correttezza delle scritture registrate nei libri contabili e delle rettifiche apportate in sede di redazione dei bilanci". Il testo italiano dice "importi a cifra tonda o con cifre finali ripetute". Anche qui non compaiono fine settimana, orari o parole chiave: restano criteri di prassi.
- Verifica indipendente (2026-12-24): confermata (PDF MEF-RGS riaperto: frontespizio e par. 10 con decorrenza dal 1° gennaio 2022; par. 33, lett. a); elenco delle caratteristiche con "importi a cifra tonda o con cifre finali ripetute"; "fine settimana" non compare). Non verificato se esista una versione successiva.

## D. Significatività e procedure di analisi comparativa

### ANA-019 — ISA 320: le percentuali sono esempi, non regole
- Affermazione: l'ISA 320 non prescrive percentuali. Come esempio cita il 5% dell'utile ante imposte delle attività in funzionamento per un'impresa manifatturiera con scopo di lucro e l'1% dei ricavi o dei costi totali per un ente non profit, e ammette percentuali più alte o più basse.
- Fonte: IAASB, ISA 320 "Materiality in Planning and Performing an Audit", par. A7 (Handbook 2013)
- URL: https://www.ifac.org/_flysystem/azure-private/publications/files/A018%202013%20IAASB%20Handbook%20ISA%20320.pdf
- In vigore dal / versione: periodi dal 15 dicembre 2009
- Consultato: 2026-12-24
- Estratto: "the auditor may consider five percent of profit before tax from continuing operations to be appropriate for a profit-oriented entity in a manufacturing industry"
- Stato: confermato
- Note: obblighi: par. 10 (significatività per il bilancio nel suo complesso) e par. 11 (significatività operativa). Numerazione ISA Italia 320 non verificata (il CNDCEC cita "ISA Italia 320.A8" e "320.A4" per passi analoghi).
- Verifica indipendente (2026-12-24): confermata (testo riaperto nel PDF IFAC dell'Handbook 2013, al secondo tentativo dopo un HTTP 503: par. A7 con 5% e 1%, "Higher or lower percentages"; par. 10 e 11)

### ANA-020 — Intervalli di prassi per il parametro di riferimento (CNDCEC / Guida IFAC)
- Affermazione: il manuale CNDCEC per le imprese minori riporta, attribuendoli alla Guida IFAC: risultato operativo o reddito ante imposte 3%–7%; ricavi o costi 1%–3%; totale attivo 1%–3%; patrimonio netto 3%–5%.
- Fonte: CNDCEC, "Approccio metodologico alla revisione legale affidata al collegio sindacale nelle imprese di minori dimensioni", seconda edizione (novembre 2025), par. 10.2.1, tabella 10.1
- URL: https://www.mondoprofessionisti.it/wp-content/uploads/2026/02/Manuale-2025_DEF_CL.pdf
- In vigore dal / versione: seconda edizione, novembre 2025 (la prima edizione 2018 riporta la stessa tabella secondo estratti non riaperti)
- Consultato: 2026-12-24
- Estratto: "Risultato operativo (o reddito ante imposte) 3% 7% Ricavi o costi 1% 3% Totale attivo 1% 3%"
- Stato: confermato (PDF aperto su sito non istituzionale; copia sul sito commercialisti.it non aperta)
- Note: è prassi, non principio: lo stesso PDF dice che le percentuali "non rappresentano soglie di sicurezza assoluta" (riletto nel PDF). L'indicazione "seconda edizione, novembre 2025" viene dall'estratto di ricerca e dall'informativa CNDCEC n. 26 del 3 febbraio 2026, non dal testo estratto dal PDF. La Guida IFAC originale non è stata aperta.
- Verifica indipendente (2026-12-24): confermata sul PDF indicato (par. 10.2.1, tabella 10.1, compresa la riga "Patrimonio netto 3% 5%"; frase "non rappresentano soglie di sicurezza assoluta"). Limiti: copia ospitata su sito terzo; nel testo del PDF c'è "seconda edizione" ma non la data "novembre 2025".

### ANA-021 — Significatività operativa: intervallo di prassi 60%–85%
- Affermazione: secondo il manuale CNDCEC la prassi colloca la significatività operativa fra il 60% e l'85% della significatività complessiva (margine di sicurezza dal 15% al 40%).
- Fonte: CNDCEC, "Approccio metodologico…", seconda edizione, par. 10.2.2
- URL: https://www.mondoprofessionisti.it/wp-content/uploads/2026/02/Manuale-2025_DEF_CL.pdf
- In vigore dal / versione: seconda edizione, novembre 2025
- Consultato: 2026-12-24
- Estratto: "La prassi professionale determina la significatività operativa solitamente all'interno di un intervallo tra il 60% e l'85% della significatività per il bilancio nel suo complesso."
- Stato: confermato (stessa avvertenza sul sito di ANA-020)
- Note: l'ISA 320 par. 11 impone solo di determinarla; il par. A12 spiega lo scopo. L'intervallo va presentato come prassi CNDCEC. Non è stato verificato se la prima edizione 2018 riportasse lo stesso intervallo.
- Verifica indipendente (2026-12-24): confermata sul PDF indicato (par. 10.2.2: intervallo 60%–85% e margine di sicurezza fra 15% e 40%); stesso limite di ANA-020 sul sito che ospita il PDF.

### ANA-022 — ISA 520: requisiti delle procedure di analisi comparativa di validità
- Affermazione: il revisore deve valutare l'idoneità della procedura per l'asserzione, l'attendibilità dei dati usati per l'aspettativa, sviluppare un'aspettativa sufficientemente precisa e indagare gli scostamenti significativi con indagini presso la direzione sostenute da elementi probativi e con altre procedure.
- Fonte: IAASB, ISA 520 "Analytical Procedures", par. 5 e 7 (Handbook 2013)
- URL: https://www.ifac.org/_flysystem/azure-private/publications/files/A026%202013%20IAASB%20Handbook%20ISA%20520.pdf
- In vigore dal / versione: periodi dal 15 dicembre 2009
- Consultato: 2026-12-24
- Estratto: "Evaluate the reliability of data from which the auditor's expectation of recorded amounts or ratios is developed, taking account of source, comparability, and nature and relevance of information available, and controls over preparation"
- Stato: confermato
- Note: par. 6: procedure di analisi comparativa anche in prossimità della conclusione. Un semplice confronto anno su anno senza aspettativa e senza soglia definita non soddisfa il par. 5. La risposta della direzione da sola non basta (par. 7(a): "obtaining appropriate audit evidence relevant to management's responses").
- Verifica indipendente (2026-12-24): confermata (testo riaperto nel PDF IFAC dell'Handbook 2013: par. 5(a)–(c), par. 6, par. 7(a)–(b))

## E. Conferme esterne e riconciliazioni bancarie

### ANA-023 — Gerarchia di attendibilità degli elementi probativi
- Affermazione: sono più attendibili gli elementi probativi da fonti indipendenti esterne, quelli acquisiti direttamente dal revisore e quelli in forma documentale. Le conferme negative sono meno persuasive delle positive e non possono essere l'unica procedura di validità salvo condizioni cumulative.
- Fonte: IAASB, ISA 505 "External Confirmations", par. 2 e 15 (Handbook 2013)
- URL: https://www.ifac.org/_flysystem/azure-private/publications/files/A024%202013%20IAASB%20Handbook%20ISA%20505.pdf
- In vigore dal / versione: periodi dal 15 dicembre 2009
- Consultato: 2026-12-24
- Estratto: "Audit evidence obtained directly by the auditor is more reliable than audit evidence obtained indirectly or by inference."
- Stato: confermato
- Note: par. 6(a): la conferma esterna è una risposta scritta diretta al revisore da un terzo. Deduzione nostra per la skill: un estratto conto consegnato dal cliente (PDF o XLSX) è un documento di terzi ricevuto tramite la società, quindi meno attendibile di una conferma bancaria ricevuta direttamente; la riconciliazione fatta su quel file va descritta così nel verbale. Il par. 7 (controllo del revisore sul processo di conferma) è stato visto solo in parte.
- Verifica indipendente (2026-12-24): confermata (testo riaperto nel PDF IFAC dell'Handbook 2013: par. 2, par. 6(a), par. 15 con le quattro condizioni cumulative (a)–(d))

## Da verificare

| ID | Cosa manca | Motivo |
| --- | --- | --- |
| ANA-001 | Lettura della tabella 7.1 nel libro Nigrini (2012), cap. 7 (p. 160), per tutte le dodici soglie; in particolare il limite di non conformità della seconda cifra | Libro Wiley non consultabile (HTTP 403); la copia su Internet Archive (benfordslawappli0000nigr) è in solo prestito e la ricerca nel testo risponde HTTP 403; soglie viste solo in riproduzioni; il pacchetto R benford.analysis usa 0,011 anziché 0,012 per la seconda cifra |
| ANA-001, ANA-004 | Indicazioni di Nigrini sul numero minimo di record | Non trovate in alcuna fonte aperta; 110 e 1.146 sono di Cerqueti & Lupi |
| ANA-002 | Critica a Kolmogorov–Smirnov con N grande; formula dello Z-statistic e valore critico | Abstract Wiley del cap. 7 (https://doi.org/10.1002/9781119203094.ch7) visto solo come estratto di ricerca |
| ANA-006 | Tabella delle frequenze attese in una fonte citabile | Exhibit dell'articolo non presente nel testo estratto |
| ANA-008 | Abstract e corpo di Druică et al. (2018) sulla pagina dell'editore | ScienceDirect risponde HTTP 403; abstract letto solo su RePEc |
| ANA-009 | Origine della regola "due cifre con \|Z\| > 2,5" | Nessuna fonte trovata, neppure in verifica indipendente |
| — | Cho & Gaines (2007), "Breaking the (Benford) Law", The American Statistician 61(3) | Pagina editore non accessibile (risposta vuota); non letto |
| — | Barney & Schulzke (2016), excess MAD, J. of Forensic Accounting Research 1(1) | Non aperto; la formula dell'excess MAD non va usata senza fonte |
| — | Cerqueti & Maggi (2021), Chaos, Solitons & Fractals 144 | Non aperto |
| — | Durtschi, Hillison, Pacini (2004), tabella "quando Benford è utile" | URL provato restituisce una pagina di errore |
| ANA-015 | Tabelle AICPA Audit Sampling Guide (fattori di confidenza, dimensioni) | A pagamento, non consultabile |
| ANA-010…ANA-023 | Numerazione dei paragrafi e testo italiano di ISA Italia 530, 320, 520, 505 | Testi ISA Italia non aperti (tranne il 240, ANA-024); letti solo i testi IAASB Handbook 2013 |
| ANA-024 | Versione vigente di ISA Italia 240 dopo il 15.06.2022 | Non controllato l'elenco dei principi sul sito MEF |
| ANA-018 | Recepimento in Italia di ISA 240 (Revised) e data di prima applicazione; Appendice 4 del principio | Non cercato; PDF letto solo ai par. 16 e 47–49 |
| ANA-020, ANA-021 | Guida IFAC originale, copia del manuale sul sito CNDCEC, data "novembre 2025" | Non aperte; PDF letto su sito terzo; la data non è nel testo del PDF |
