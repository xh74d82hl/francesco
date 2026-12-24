# 01 — Diritto societario e organo di controllo

## Esito verifica indipendente (2026-12-24)

- Verificatore diverso dall'autore; fonti riaperte da zero (Normattiva, Gazzetta Ufficiale, sito CNDCEC), senza usare il lavoro precedente.
- Record controllati: 39 su 39. Confermati: 37. Corretti: 1 (SOC-001, nota sulle norme transitorie). Declassati: 0. Già `da verificare` e rimasti tali: 1 (SOC-034, testi confermati ma conseguenza giuridica aperta).
- **Punto critico confermato su due fonti primarie**: il D.Lgs. 27 marzo 2026, n. 47 esiste (GU Serie Generale n. 86 del 14-04-2026, Suppl. Ordinario n. 14; in vigore dal 29/04/2026) — Normattiva e Gazzetta Ufficiale (https://www.gazzettaufficiale.it/eli/id/2026/04/14/26G00064/sg). Su Normattiva oggi: art. 2403 = "Controllo contabile"; art. 2404 = "Partecipazione alle riunioni del collegio sindacale"; artt. 2408 e 2409 = "ARTICOLO ABROGATO DAL D.LGS. 27 MARZO 2026, N. 47"; artt. 2396-ter … 2396-octies esistono con il contenuto riportato nei record.
- Correzione di sostanza: l'art. 11 del D.Lgs. 47/2026 ha dieci commi e il comma 10 contiene una regola temporale che cita l'art. 2396-quinquies c.c. (vedi SOC-001). La nota originaria diceva che non c'era alcuna norma transitoria per l'organo di controllo.
- Correzioni tecniche: parametro `idGruppo` degli artt. 2396-bis … terdecies (303/304, non 305); URN del CCII con la data esatta del decreto (`2019-01-12;14`, non `2019-01-14;14`).
- Controllo "vigente oggi": per gli artt. 2086, 2364, 2397, 2400, 2405, 2407, 2421, 2429, 2435, 2477, 2478-bis la versione letta è l'ultima elencata nell'indice Normattiva (codice civile: ultimo aggiornamento all'atto pubblicato il 15/12/2026).
- Ricerca testuale su tutti i 17 articoli del D.Lgs. 47/2026: nessuna clausola converte i rinvii di altre leggi ai vecchi artt. 2403, 2408, 2409 c.c. (SOC-034 e, nel file 04, CCII-018 restano aperti); gli artt. 1-8 e 12-17 sono stati solo cercati per parole chiave, non letti per intero.
- Non riverificato: relazione illustrativa; fonti secondarie citate nelle note.

- Ambito: collegio sindacale / organo di controllo di s.p.a. e s.r.l. non quotate (codice civile), responsabilità dei sindaci, termini di bilancio, norme di comportamento CNDCEC.
- Consultato: 2026-12-24 (tutte le fonti aperte in questa data).
- Stato dei record: `confermato` solo se il testo citato è stato letto sulla fonte primaria in questa sessione.

## Avvertenza principale

Il **D.Lgs. 27 marzo 2026, n. 47** (in vigore dal 29/04/2026) ha riscritto la sezione del codice civile su amministrazione e controllo. I doveri, i poteri, le riunioni, l'ineleggibilità, la denunzia dei soci e la denunzia al tribunale **non sono più** negli artt. 2403, 2404, 2399 co. 1, 2408 e 2409: sono negli artt. 2396-ter … 2396-novies. Ogni testo, modello o checklist che cita "art. 2403 c.c." per i doveri di vigilanza o "art. 2404 c.c." per la riunione ogni novanta giorni va riallineato (vedi SOC-001 … SOC-008).

## Come riverificare

- Codice civile su Normattiva: `https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art<N>` (es. `~art2407`, `~art2409bis`, `~art2396quinquies`). In un browser l'articolo si carica da solo. Con `curl` la pagina restituisce solo l'indice: va poi chiamato, con gli stessi cookie, `https://www.normattiva.it/atto/caricaArticolo?art.versione=<V>&art.idGruppo=<G>&art.flagTipoArticolo=2&art.codiceRedazionale=042U0262&art.idArticolo=<N>&art.idSottoArticolo=<S>&art.idSottoArticolo1=10&art.dataPubblicazioneGazzetta=1942-04-04&art.progressivo=0&`.
- Parametri usati (N / S / V / G): 2364/1/6/301 · 2396-bis…novies = 2396 con S da 2 a 9, G 303 · 2396-decies…terdecies = 2396 con S da 10 a 13, G 304 (corretto in verifica: l'indice riporta 303/304, non 305) · 2397/1/8/305 · 2399/1/5/305 · 2400/1/5/305 · 2401/1/3/305 · 2402/1/2/305 · 2403/1/4/305 · 2403-bis = 2403/2/3/305 · 2404/1/3/305 · 2405/1/2/305 · 2406/1/3/305 · 2407/1/3/305 · 2408/1/3/305 · 2409/1/3/305 · 2409-bis = 2409/2/3/306 · 2421/1/3/310 · 2429/1/6/311 · 2435/1/10/311 · 2477/1/9/321 · 2478-bis = 2478/2/4/321.
- La data "In vigore dal" è quella mostrata da Normattiva come "Testo in vigore dal" per la versione vigente dell'articolo.
- Le doppie parentesi `(( ))` di Normattiva (testo modificato dall'ultimo atto) sono omesse negli estratti.

---

## A. Riforma 2026 della disciplina dei controlli

### SOC-001 — D.Lgs. 47/2026: nuova collocazione delle norme sull'organo di controllo
- Affermazione: Il D.Lgs. 27 marzo 2026, n. 47 ha riformato le disposizioni del codice civile sulle società di capitali. La sezione VI-bis "Dell'amministrazione e del controllo" ha ora un § 1 "Disposizioni generali" (artt. 2380 … 2396-novies) e un § 2 "Del sistema con collegio sindacale" (da art. 2396-decies). Gli artt. 2408 e 2409 risultano abrogati; gli artt. 2403 e 2404 hanno un contenuto diverso da prima.
- Fonte: D.Lgs. 27 marzo 2026, n. 47 (GU n. 86 del 14-04-2026, Suppl. Ordinario n. 14); indice del codice civile su Normattiva.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2026-03-27;47
- In vigore dal / versione: 29/04/2026 ("Entrata in vigore del provvedimento: 29/04/2026").
- Consultato: 2026-12-24
- Estratto: "Attuazione della delega di cui all'articolo 19 della legge 5 marzo 2024, n. 21, per la riforma organica delle disposizioni in materia di mercati dei capitali […] e delle disposizioni in materia di società di capitali contenute nel codice civile"
- Stato: confermato (corretto in verifica: nota sulle norme transitorie)
- Verifica indipendente (2026-12-24): confermata l'affermazione, **corretta la nota** — decreto riaperto su Normattiva (https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2026-03-27;47: titolo, GU n. 86 del 14-04-2026 S.O. n. 14, in vigore 29/04/2026) e sulla Gazzetta Ufficiale (https://www.gazzettaufficiale.it/eli/id/2026/04/14/26G00064/sg: stessi estremi); art. 9 lett. ff) letto; artt. 2403, 2404, 2408, 2409 e 2396-bis … 2396-decies c.c. riaperti uno per uno. La nota diceva che non esiste alcuna norma transitoria per l'organo di controllo e che l'art. 11 ha cinque commi: l'art. 11 ha dieci commi e il comma 10 cita l'art. 2396-quinquies (vedi Note)
- Note: Le modifiche al codice civile sono nell'art. 9 del decreto (lett. ff: "gli articoli 2408 e 2409 sono abrogati"). L'art. 11 ha **dieci commi** (non cinque): il comma 1 fissa l'entrata in vigore a quindici giorni dalla pubblicazione, "salvo quanto disposto dai commi 2, 3, 4 e 5"; i commi 2-9 riguardano il TUF (D.Lgs. 58/1998) e i regolamenti Consob/Banca d'Italia. Il **comma 10** tocca invece anche l'organo di controllo: "Le informazioni di cui all'articolo 123-bis, comma 2, lettere d-ter) e d-quater), del testo unico di cui al decreto legislativo n. 58 del 1998 e quelle dovute in relazione all'espletamento dei doveri dell'organo di controllo ai sensi dell'articolo 2396-quinquies del codice civile e dell'articolo 149 del testo unico […], come introdotti o modificati dal presente decreto, sono fornite nelle relazioni riferite all'esercizio sociale in corso al momento dell'entrata in vigore del presente decreto." Quindi le relazioni riferite all'esercizio in corso al 29/04/2026 devono già dare le informazioni dovute in base all'art. 2396-quinquies; se il comma valga anche per le società non quotate il testo non lo dice espressamente (da valutare). In nessuno dei 17 articoli del decreto (ricerca testuale ripetuta in verifica; artt. 12-17: GEFIA, EuVECA, SICAV/SICAF, crisi dei gestori, emittenti di nuova quotazione, invarianza finanziaria) c'è una norma che converta i rinvii di altre leggi ai vecchi artt. 2403, 2408, 2409 o regoli gli incarichi in corso; l'art. 10, comma 6, modifica solo l'art. 223-septies disp. att. c.c. (riferimenti delle leggi speciali a "collegio sindacale" e "sindaci" estesi agli organi dei sistemi alternativi): che le nuove regole valgano dal 29/04/2026 anche per gli incarichi in corso resta una deduzione, non testo espresso. Versione precedente errata della nota: "Le modifiche al codice civile sono nell'art. 9 del decreto ('gli articoli 2408 e 2409 sono abrogati'). L'art. 11 fissa l'entrata in vigore a quindici giorni dalla pubblicazione, 'salvo quanto disposto dai commi 2, 3, 4 e 5': i commi 2-4 letti riguardano il TUF (D.Lgs. 58/1998); il comma 5 non è stato letto per intero. Gli artt. 12-16 contengono disposizioni transitorie solo per GEFIA, EuVECA/EuSEF, Sicav/Sicaf, crisi di gestori e OICR, emittenti di nuova quotazione e PMI. Una ricerca testuale nei 17 articoli non ha trovato una norma transitoria per gli organi di controllo in carica né una clausola generale che converta i rinvii ai vecchi articoli: in mancanza, le nuove regole valgono dal 29/04/2026 anche per gli incarichi in corso (deduzione, non testo espresso)."

### SOC-002 — Doveri dell'organo di controllo (ex art. 2403)
- Affermazione: L'organo di controllo vigila su osservanza di legge e statuto, rispetto dei principi di corretta amministrazione, adeguatezza e concreto funzionamento dell'assetto organizzativo, amministrativo e contabile, incluso il sistema di controllo interno e di gestione dei rischi. Riferisce all'assemblea di bilancio sull'attività svolta e su omissioni e fatti censurabili.
- Fonte: Codice civile, art. 2396-quinquies, commi 1 e 2.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2396quinquies
- In vigore dal / versione: 29-4-2026 (articolo inserito dal D.Lgs. 47/2026).
- Consultato: 2026-12-24
- Estratto: "L'organo di controllo vigila sull'osservanza della legge e dello statuto, sul rispetto dei principi di corretta amministrazione, nonché sull'adeguatezza e sul concreto funzionamento dell'assetto organizzativo, amministrativo e contabile adottato dalla società"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono (art. 2396-quinquies, in vigore dal 29-4-2026). Vedi SOC-001 per l'art. 11, comma 10, D.Lgs. 47/2026 sulle relazioni riferite all'esercizio in corso al 29/04/2026
- Note: Novità testuale rispetto al vecchio art. 2403: menzione espressa del "sistema di controllo interno e di gestione dei rischi e il coordinamento delle sue funzioni". Salve le leggi speciali.

### SOC-003 — Art. 2403 oggi riguarda solo il controllo contabile
- Affermazione: L'art. 2403 c.c. vigente è rubricato "Controllo contabile" e dice soltanto che il collegio sindacale esercita il controllo contabile nel caso dell'art. 2409-bis. Non contiene più i doveri di vigilanza.
- Fonte: Codice civile, art. 2403.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2403
- In vigore dal / versione: 29-4-2026.
- Consultato: 2026-12-24
- Estratto: "Fermo restando quanto previsto dall'articolo 2396-quinquies, il collegio sindacale esercita il controllo contabile nel caso previsto dall'articolo 2409-bis."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — art. 2403 riaperto su Normattiva: rubrica "Controllo contabile", unico comma, in vigore dal 29-4-2026 (versione 4, ultima in indice)
- Note: Altre leggi rinviano ancora all'art. 2403 per la vigilanza (es. art. 25-octies CCII, vedi file 04, CCII-018).

### SOC-004 — Poteri dell'organo di controllo
- Affermazione: L'organo di controllo può in ogni momento compiere atti di ispezione e controllo; può convocare l'assemblea, previa comunicazione al presidente del consiglio, per fatti censurabili di rilevante gravità con urgente necessità di provvedere; può chiedere notizie agli amministratori anche sulle controllate. Gli accertamenti devono risultare dal libro dell'art. 2421, n. 5.
- Fonte: Codice civile, art. 2396-sexies.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2396sexies
- In vigore dal / versione: 29-4-2026.
- Consultato: 2026-12-24
- Estratto: "Gli accertamenti eseguiti devono risultare dal libro previsto dall'articolo 2421, primo comma, numero 5)."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: Prevede anche lo scambio di informazioni con i corrispondenti organi delle controllate.

### SOC-005 — Ispezioni individuali e ausiliari
- Affermazione: I sindaci possono procedere anche individualmente ad atti di ispezione e controllo. Per specifiche operazioni possono avvalersi, sotto la propria responsabilità e a proprie spese, di dipendenti e ausiliari che non siano nelle condizioni dell'art. 2396-septies; l'organo amministrativo può negare a questi l'accesso a informazioni riservate.
- Fonte: Codice civile, art. 2403-bis.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2403bis
- In vigore dal / versione: 29-4-2026.
- Consultato: 2026-12-24
- Estratto: "I sindaci possono in qualsiasi momento procedere, anche individualmente, ad atti di ispezione e di controllo."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: Il rinvio per i requisiti degli ausiliari è ora all'art. 2396-septies (prima art. 2399).

### SOC-006 — Riunione almeno ogni novanta giorni
- Affermazione: L'organo di controllo deve riunirsi almeno ogni novanta giorni. La riunione con mezzi di telecomunicazione è ammessa se lo statuto lo consente indicandone le modalità.
- Fonte: Codice civile, art. 2396-octies, primo comma.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2396octies
- In vigore dal / versione: 29-4-2026 (regola prima contenuta nell'art. 2404).
- Consultato: 2026-12-24
- Estratto: "L'organo di controllo deve riunirsi almeno ogni novanta giorni. La riunione può svolgersi, se lo statuto lo consente indicandone le modalità, anche con mezzi di telecomunicazione."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — art. 2396-octies riaperto su Normattiva (in vigore dal 29-4-2026); l'art. 2404 vigente non contiene più i novanta giorni
- Note: Per il sindaco unico la "riunione" coincide con la verifica periodica verbalizzata; il codice non detta una regola specifica per l'organo monocratico (interpretazione, non testo di legge).

### SOC-007 — Verbale, libro, quorum e dissenso
- Affermazione: Di ogni riunione si redige verbale, trascritto nel libro dell'art. 2421, n. 5, e sottoscritto dagli intervenuti. L'organo è regolarmente costituito con la maggioranza dei componenti e delibera a maggioranza assoluta dei presenti; il dissenziente può far iscrivere a verbale i motivi del dissenso.
- Fonte: Codice civile, art. 2396-octies, commi successivi al primo.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2396octies
- In vigore dal / versione: 29-4-2026.
- Consultato: 2026-12-24
- Estratto: "Delle riunioni dell'organo di controllo deve redigersi verbale, che viene trascritto nel libro previsto dall'articolo 2421, primo comma, numero 5), e sottoscritto dagli intervenuti."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: —

### SOC-008 — Decadenza per assenze alle riunioni del collegio
- Affermazione: Il sindaco che senza giustificato motivo non partecipa, in un esercizio sociale, a due riunioni del collegio decade dall'ufficio.
- Fonte: Codice civile, art. 2404 (rubrica "Partecipazione alle riunioni del collegio sindacale").
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2404
- In vigore dal / versione: 29-4-2026.
- Consultato: 2026-12-24
- Estratto: "Il sindaco che, senza giustificato motivo, non partecipa durante un esercizio sociale a due riunioni del collegio decade dall'ufficio."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — art. 2404 riaperto su Normattiva: rubrica "Partecipazione alle riunioni del collegio sindacale", unico comma, in vigore dal 29-4-2026
- Note: L'art. 2404 non contiene più la regola dei novanta giorni (ora art. 2396-octies).

### SOC-009 — Presenza a consigli e assemblee
- Affermazione: I sindaci devono assistere alle adunanze del consiglio di amministrazione, alle assemblee e alle riunioni del comitato esecutivo. Decadono se, senza giustificato motivo, non assistono alle assemblee o, in un esercizio, a due adunanze consecutive del consiglio o del comitato esecutivo.
- Fonte: Codice civile, art. 2405.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2405
- In vigore dal / versione: 1-1-2004 (non modificato dalla riforma 2026).
- Consultato: 2026-12-24
- Estratto: "I sindaci, che non assistono senza giustificato motivo alle assemblee o, durante un esercizio sociale, a due adunanze consecutive del consiglio d'amministrazione o del comitato esecutivo, decadono dall'ufficio."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: —

### SOC-010 — Omissioni degli amministratori
- Affermazione: In caso di omissione o ingiustificato ritardo degli amministratori, il collegio sindacale deve convocare l'assemblea ed eseguire le pubblicazioni prescritte dalla legge.
- Fonte: Codice civile, art. 2406, primo comma.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2406
- In vigore dal / versione: 29-4-2026 (secondo comma abrogato dal D.Lgs. 47/2026; il potere di convocazione per fatti gravi è ora nell'art. 2396-sexies).
- Consultato: 2026-12-24
- Estratto: "In caso di omissione o di ingiustificato ritardo da parte degli amministratori, il collegio sindacale deve convocare l'assemblea ed eseguire le pubblicazioni prescritte dalla legge."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: —

## B. Composizione, nomina, cessazione, compenso

### SOC-011 — Composizione del collegio sindacale
- Affermazione: Il collegio ha tre o cinque membri effettivi e due supplenti. Almeno un effettivo e un supplente devono essere revisori legali iscritti nel registro; gli altri, se non iscritti, devono essere iscritti negli albi professionali individuati con decreto del Ministro della giustizia o professori universitari di ruolo in materie economiche o giuridiche.
- Fonte: Codice civile, art. 2397.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2397
- In vigore dal / versione: 29-4-2026.
- Consultato: 2026-12-24
- Estratto: "Almeno un membro effettivo ed uno supplente devono essere scelti tra i revisori legali iscritti nell'apposito registro."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: Se il collegio esercita la revisione legale tutti i membri devono essere revisori (SOC-023).

### SOC-012 — Ineleggibilità e decadenza
- Affermazione: Non può essere componente dell'organo di controllo chi è nelle condizioni dell'art. 2382; il coniuge, la parte dell'unione civile, i parenti entro il quarto grado, gli affini entro il secondo e i conviventi degli amministratori della società e del gruppo; chi ha con la società o il gruppo un rapporto di lavoro, di consulenza continuativa, di prestazione d'opera retribuita o altri rapporti patrimoniali che compromettano l'indipendenza.
- Fonte: Codice civile, art. 2396-septies, lettere a), b), c); art. 2399 (testo residuo).
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2396septies
- In vigore dal / versione: 29-4-2026 (il primo comma dell'art. 2399 è abrogato dal D.Lgs. 47/2026).
- Consultato: 2026-12-24
- Estratto: "non costituisce di per sé causa di ineleggibilità e decadenza il fatto di ricoprire cariche in organi di controllo delle società controllate dalla società, delle società che la controllano e di quelle sottoposte a comune controllo"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — artt. 2396-septies e 2399 riaperti su Normattiva (primo comma dell'art. 2399: "COMMA ABROGATO DAL D.LGS. 27 MARZO 2026, N. 47")
- Note: Novità: unione civile, conviventi, e la precisazione sulle cariche di controllo nel gruppo. L'art. 2399 conserva la decadenza per cancellazione o sospensione dal registro dei revisori e la facoltà statutaria di aggiungere cause e limiti al cumulo.

### SOC-013 — Nomina, durata e cessazione
- Affermazione: I sindaci restano in carica tre esercizi e scadono alla data dell'assemblea convocata per approvare il bilancio del terzo esercizio; la cessazione per scadenza ha effetto da quando il collegio è ricostituito. La revoca richiede giusta causa e decreto di approvazione del tribunale. Nomina e cessazione si iscrivono nel registro delle imprese entro trenta giorni.
- Fonte: Codice civile, art. 2400.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2400
- In vigore dal / versione: 12-1-2006.
- Consultato: 2026-12-24
- Estratto: "Essi restano in carica per tre esercizi, e scadono alla data dell'assemblea convocata per l'approvazione del bilancio relativo al terzo esercizio della carica."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: Ultimo comma: prima dell'accettazione vanno resi noti all'assemblea gli incarichi di amministrazione e controllo ricoperti in altre società.

### SOC-014 — Sostituzione
- Affermazione: In caso di morte, rinunzia o decadenza subentrano i supplenti in ordine di età, nel rispetto dell'art. 2397, secondo comma; restano in carica fino alla prossima assemblea, che integra il collegio.
- Fonte: Codice civile, art. 2401.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2401
- In vigore dal / versione: 1-1-2004.
- Consultato: 2026-12-24
- Estratto: "In caso di morte, di rinunzia o di decadenza di un sindaco, subentrano i supplenti in ordine di età, nel rispetto dell'articolo 2397, secondo comma."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: —

### SOC-015 — Compenso
- Affermazione: La retribuzione annuale dei sindaci, se non è nello statuto, è determinata dall'assemblea all'atto della nomina per l'intera durata dell'ufficio.
- Fonte: Codice civile, art. 2402.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2402
- In vigore dal / versione: 1-1-2004.
- Consultato: 2026-12-24
- Estratto: "La retribuzione annuale dei sindaci, se non è stabilita nello statuto, deve essere determinata dalla assemblea all'atto della nomina per l'intero periodo di durata del loro ufficio."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: Il compenso annuo è ora anche la base del tetto di responsabilità (SOC-016): va rilevato e conservato agli atti dell'incarico.

## C. Responsabilità dei sindaci (L. 35/2025)

### SOC-016 — Tetto di responsabilità a multipli del compenso
- Affermazione: Fuori dai casi di dolo, i sindaci rispondono dei danni nei limiti di un multiplo del compenso annuo percepito: 15 volte per compensi fino a 10.000 euro; 12 volte per compensi da 10.000 a 50.000 euro; 10 volte per compensi maggiori di 50.000 euro.
- Fonte: Codice civile, art. 2407, secondo comma, come sostituito dall'art. 1 della L. 14 marzo 2025, n. 35.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2407
- In vigore dal / versione: 12-4-2025.
- Consultato: 2026-12-24
- Estratto: "per i compensi fino a 10.000 euro, quindici volte il compenso; per i compensi da 10.000 a 50.000 euro, dodici volte il compenso; per i compensi maggiori di 50.000 euro, dieci volte il compenso"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — art. 2407 (versione 3, in vigore dal 12-4-2025, ultima in indice) e art. 1 L. 35/2025 riaperti su Normattiva: scaglioni 15 / 12 / 10 volte, soglie 10.000 e 50.000 euro
- Note: Dubbi non risolti dal testo: se il tetto valga per singolo sindaco, per singolo evento o per esercizio; quale scaglione si applichi a un compenso di esattamente 10.000 o 50.000 euro; che cosa sia "compenso annuo percepito" se il compenso non è stato pagato. Non dare una risposta automatica.

### SOC-017 — Eccezione del dolo, danneggiati e collegio-revisore
- Affermazione: Il tetto non opera se i sindaci hanno agito con dolo. Copre i danni a società, soci, creditori e terzi e vale anche quando la revisione legale è esercitata dal collegio sindacale a norma dell'art. 2409-bis, secondo comma. Il primo comma richiede professionalità e diligenza, verità delle attestazioni e segreto.
- Fonte: Codice civile, art. 2407, commi 1 e 2.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2407
- In vigore dal / versione: 12-4-2025.
- Consultato: 2026-12-24
- Estratto: "Al di fuori delle ipotesi in cui hanno agito con dolo, anche nei casi in cui la revisione legale è esercitata dal collegio sindacale a norma dell'articolo 2409-bis, secondo comma, i sindaci che violano i propri doveri sono responsabili"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — art. 2407, commi 1-3, riaperto su Normattiva (in vigore dal 12-4-2025)
- Note: Il testo vigente non contiene la parola "solidalmente" né un richiamo ai fatti o alle omissioni degli amministratori; il confronto con il testo anteriore al 12-4-2025 (versione 2 su Normattiva) non è stato fatto in questa sessione. Il terzo comma rinvia, in quanto compatibili, agli artt. 2393, 2393-bis, 2394, 2394-bis e 2395.

### SOC-018 — Prescrizione quinquennale dal deposito della relazione
- Affermazione: L'azione di responsabilità verso i sindaci si prescrive in cinque anni dal deposito della relazione dell'art. 2429 relativa all'esercizio in cui si è verificato il danno.
- Fonte: Codice civile, art. 2407, quarto comma.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2407
- In vigore dal / versione: 12-4-2025.
- Consultato: 2026-12-24
- Estratto: "L'azione di responsabilità verso i sindaci si prescrive nel termine di cinque anni dal deposito della relazione di cui all'articolo 2429 concernente l'esercizio in cui si è verificato il danno"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — art. 2407, ultimo comma, riaperto su Normattiva: cinque anni dal deposito della relazione ex art. 2429
- Note: La data di deposito della relazione diventa un dato da conservare con prova. Dubbio: decorrenza quando la relazione non viene depositata.

### SOC-019 — L. 35/2025: estremi e assenza di norma transitoria
- Affermazione: La L. 14 marzo 2025, n. 35 è composta dal solo art. 1, che sostituisce l'art. 2407 c.c.; pubblicata in GU n. 73 del 28-03-2025, in vigore dal 12/04/2025. Il testo non contiene una disposizione transitoria.
- Fonte: L. 14 marzo 2025, n. 35, art. 1.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2025-03-14;35
- In vigore dal / versione: 12/04/2025.
- Consultato: 2026-12-24
- Estratto: "L'articolo 2407 del codice civile è sostituito dal seguente: «Art. 2407 (Responsabilità). - I sindaci devono adempiere i loro doveri con la professionalità e la diligenza richieste dalla natura dell'incarico"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — L. 35/2025 riaperta su Normattiva: un solo articolo, GU n. 73 del 28-03-2025, in vigore 12/04/2025; nessuna disposizione transitoria nel testo
- Note: L'applicazione del tetto e della nuova prescrizione ai fatti anteriori al 12/04/2025 non è regolata dal testo: è questione rimessa alla giurisprudenza, non verificata qui (tabella finale).

### SOC-020 — Il tetto non vale per il revisore legale esterno
- Affermazione: L'art. 2407 limita la responsabilità dei soli "sindaci", anche quando il collegio esercita la revisione. Il revisore legale o la società di revisione esterni rispondono secondo l'art. 15 del D.Lgs. 39/2010, che non prevede alcun tetto: responsabilità solidale tra loro e con gli amministratori, e prescrizione di cinque anni dalla data della relazione di revisione.
- Fonte: D.Lgs. 27 gennaio 2010, n. 39, art. 15, commi 1 e 3; Codice civile, art. 2407.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2010-01-27;39~art15
- In vigore dal / versione: 5-8-2016 (versione vigente dell'art. 15 mostrata da Normattiva: non modificato dalla L. 35/2025 né dal D.Lgs. 47/2026).
- Consultato: 2026-12-24
- Estratto: "I revisori legali e le società di revisione legale rispondono in solido tra loro e con gli amministratori nei confronti della società che ha conferito l'incarico di revisione legale, dei suoi soci e dei terzi"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — art. 15 D.Lgs. 39/2010 riaperto su Normattiva (in vigore dal 5-8-2016): solidarietà e prescrizione di cinque anni dalla data della relazione di revisione; nessun tetto nel testo
- Note: Decorrenze diverse della prescrizione: per i sindaci dal deposito della relazione ex art. 2429 (SOC-018); per il revisore dalla "data della relazione di revisione sul bilancio d'esercizio o consolidato". Per il sindaco unico che è anche revisore della s.r.l. il testo dell'art. 2407 parla di "collegio sindacale" che esercita la revisione "a norma dell'articolo 2409-bis, secondo comma": l'estensione al sindaco unico-revisore passa per il rinvio dell'art. 2477 ed è un'interpretazione.

## D. Denunzie e revisione legale

### SOC-021 — Denunzia dei soci all'organo di controllo (ex art. 2408)
- Affermazione: Ogni socio può denunziare fatti censurabili all'organo di controllo, che deve tenerne conto e riferirne all'assemblea. Se la denunzia proviene da soci con un ventesimo del capitale (un cinquantesimo nelle società che fanno ricorso al mercato del capitale di rischio) l'organo deve indagare senza ritardo e presentare conclusioni e proposte all'assemblea.
- Fonte: Codice civile, art. 2396-ter.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2396ter
- In vigore dal / versione: 29-4-2026; l'art. 2408 è "ARTICOLO ABROGATO DAL D.LGS. 27 MARZO 2026, N. 47".
- Consultato: 2026-12-24
- Estratto: "Ogni socio può denunziare i fatti che ritiene censurabili all'organo di controllo, il quale deve tener conto della denunzia e riferirne all'assemblea."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — art. 2396-ter riaperto su Normattiva (in vigore dal 29-4-2026); art. 2408: "ARTICOLO ABROGATO DAL D.LGS. 27 MARZO 2026, N. 47"
- Note: Lo statuto può prevedere percentuali minori.

### SOC-022 — Denunzia al tribunale (ex art. 2409)
- Affermazione: Per fondato sospetto di gravi irregolarità gestorie dannose per la società o le controllate, i soci con il decimo del capitale (il ventesimo nelle società che fanno ricorso al mercato del capitale di rischio) possono ricorrere al tribunale. I provvedimenti possono essere chiesti anche dall'organo di controllo.
- Fonte: Codice civile, art. 2396-quater.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2396quater
- In vigore dal / versione: 29-4-2026; l'art. 2409 è "ARTICOLO ABROGATO DAL D.LGS. 27 MARZO 2026, N. 47".
- Consultato: 2026-12-24
- Estratto: "I provvedimenti previsti da questo articolo possono essere adottati anche su richiesta dell'organo di controllo nonché, nelle società che fanno ricorso al mercato del capitale di rischio, del pubblico ministero"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — art. 2396-quater riaperto su Normattiva (in vigore dal 29-4-2026); art. 2409: "ARTICOLO ABROGATO DAL D.LGS. 27 MARZO 2026, N. 47"
- Note: Per l'applicazione alle s.r.l. vedi SOC-034.

### SOC-023 — Chi esercita la revisione legale
- Affermazione: La revisione legale è esercitata da un revisore legale o da una società di revisione iscritti nel registro. Lo statuto delle società non tenute al bilancio consolidato può affidarla al collegio sindacale, che in tal caso è composto solo da revisori legali iscritti.
- Fonte: Codice civile, art. 2396-novies; art. 2409-bis (comma residuo).
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2409bis
- In vigore dal / versione: 29-4-2026 (il primo comma dell'art. 2409-bis è abrogato e la regola generale è nell'art. 2396-novies).
- Consultato: 2026-12-24
- Estratto: "Lo statuto delle società che non siano tenute alla redazione del bilancio consolidato può prevedere che la revisione legale dei conti sia esercitata dal collegio sindacale."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — artt. 2396-novies e 2409-bis riaperti su Normattiva (primo comma del 2409-bis abrogato dal D.Lgs. 47/2026)
- Note: L'art. 2407 continua a citare "l'articolo 2409-bis, secondo comma".

## E. Bilancio: termini e libri

### SOC-024 — Comunicazione del bilancio all'organo di controllo: trenta giorni
- Affermazione: Gli amministratori comunicano il bilancio, con la relazione, al collegio sindacale e al soggetto incaricato della revisione almeno trenta giorni prima dell'assemblea che deve discuterlo.
- Fonte: Codice civile, art. 2429, primo comma.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2429
- In vigore dal / versione: 18-3-2016 (non modificato dalla riforma 2026).
- Consultato: 2026-12-24
- Estratto: "Il bilancio deve essere comunicato dagli amministratori al collegio sindacale e al soggetto incaricato della revisione legale dei conti, con la relazione, almeno trenta giorni prima di quello fissato per l'assemblea che deve discuterlo."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: La rinuncia ai termini da parte dei sindaci è prassi, non testo di legge.

### SOC-025 — Relazione dei sindaci e deposito nei quindici giorni
- Affermazione: Il collegio riferisce all'assemblea sui risultati dell'esercizio e sull'attività svolta, con osservazioni e proposte sul bilancio e sulla sua approvazione, in particolare sulla deroga dell'art. 2423, quarto comma. Bilancio e relazioni restano depositati in sede nei quindici giorni che precedono l'assemblea.
- Fonte: Codice civile, art. 2429, commi 2 e 3.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2429
- In vigore dal / versione: 18-3-2016.
- Consultato: 2026-12-24
- Estratto: "Il collegio sindacale deve riferire all'assemblea sui risultati dell'esercizio sociale e sull'attività svolta nell'adempimento dei propri doveri, e fare le osservazioni e le proposte in ordine al bilancio e alla sua approvazione"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: Si coordina con l'art. 2396-quinquies, secondo comma (SOC-002). La relazione ha quindi di fatto quindici giorni dal ricevimento del progetto.

### SOC-026 — Assemblea di bilancio: 120 / 180 giorni
- Affermazione: L'assemblea ordinaria è convocata almeno una volta l'anno entro il termine statutario, non superiore a centoventi giorni dalla chiusura dell'esercizio. Lo statuto può prevedere fino a centottanta giorni per le società tenute al consolidato o per particolari esigenze di struttura e oggetto; le ragioni vanno indicate nella relazione dell'art. 2428.
- Fonte: Codice civile, art. 2364, secondo comma.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2364
- In vigore dal / versione: 29-4-2026 (il secondo comma non reca segni di modifica).
- Consultato: 2026-12-24
- Estratto: "Lo statuto può prevedere un maggior termine, comunque non superiore a centottanta giorni, nel caso di società tenute alla redazione del bilancio consolidato ovvero quando lo richiedono particolari esigenze relative alla struttura ed all'oggetto della società"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: —

### SOC-027 — Deposito del bilancio entro trenta giorni
- Affermazione: Entro trenta giorni dall'approvazione gli amministratori depositano al registro delle imprese copia del bilancio con le relazioni degli artt. 2428 e 2429 e il verbale di approvazione.
- Fonte: Codice civile, art. 2435, primo comma.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2435
- In vigore dal / versione: 1-1-2004 (come mostrato da Normattiva per la versione vigente).
- Consultato: 2026-12-24
- Estratto: "Entro trenta giorni dall'approvazione una copia del bilancio, corredata dalle relazioni previste dagli articoli 2428 e 2429 e dal verbale di approvazione dell'assemblea o del consiglio di sorveglianza, deve essere, a cura degli amministratori, depositata"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: —

### SOC-028 — Libro delle adunanze e deliberazioni del collegio sindacale
- Affermazione: La società deve tenere il libro delle adunanze e delle deliberazioni del collegio sindacale (n. 5), tenuto a cura del collegio stesso, numerato e bollato prima dell'uso a norma dell'art. 2215.
- Fonte: Codice civile, art. 2421, primo comma n. 5, secondo e terzo comma.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2421
- In vigore dal / versione: 1-1-2004.
- Consultato: 2026-12-24
- Estratto: "il libro delle adunanze e delle deliberazioni del collegio sindacale ovvero del consiglio di sorveglianza o del comitato per il controllo sulla gestione"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: —

### SOC-029 — S.r.l.: presentazione e deposito del bilancio
- Affermazione: Nella s.r.l. il bilancio è presentato ai soci entro il termine dell'atto costitutivo, non superiore a centoventi giorni dalla chiusura dell'esercizio, salvo il maggior termine dell'art. 2364, secondo comma. Entro trenta giorni dalla decisione di approvazione va depositato al registro delle imprese.
- Fonte: Codice civile, art. 2478-bis, commi 1 e 2.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2478bis
- In vigore dal / versione: 1-1-2016.
- Consultato: 2026-12-24
- Estratto: "Entro trenta giorni dalla decisione dei soci di approvazione del bilancio deve essere depositata presso l'ufficio del registro delle imprese, a norma dell'articolo 2435, copia del bilancio approvato."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: —

## F. S.r.l.: obbligo di organo di controllo o revisore (art. 2477)

### SOC-030 — Soglie dell'obbligo di nomina
- Affermazione: La nomina dell'organo di controllo o del revisore è obbligatoria se la s.r.l.: a) è tenuta al bilancio consolidato; b) controlla una società obbligata alla revisione legale; c) ha superato per due esercizi consecutivi almeno uno di questi limiti: attivo 4 milioni di euro, ricavi 4 milioni di euro, 20 dipendenti medi.
- Fonte: Codice civile, art. 2477, secondo comma.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2477
- In vigore dal / versione: 18-6-2019 (versione vigente mostrata da Normattiva).
- Consultato: 2026-12-24
- Estratto: "ha superato per due esercizi consecutivi almeno uno dei seguenti limiti: 1) totale dell'attivo dello stato patrimoniale: 4 milioni di euro; 2) ricavi delle vendite e delle prestazioni: 4 milioni di euro; 3) dipendenti occupati in media durante l'esercizio: 20"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — art. 2477 riaperto su Normattiva (versione 9, in vigore dal 18-6-2019, ultima in indice): almeno **uno** dei limiti 4 milioni / 4 milioni / 20 unità per **due** esercizi consecutivi
- Note: Basta **un** limite superato per due esercizi consecutivi. Non confondere con i criteri dimensionali del bilancio abbreviato (art. 2435-bis, non letto in questa sessione).

### SOC-031 — Cessazione dell'obbligo e termine di nomina
- Affermazione: L'obbligo della lettera c) cessa quando per tre esercizi consecutivi non è superato alcun limite. L'assemblea che approva il bilancio in cui i limiti sono superati nomina entro trenta giorni; in mancanza provvede il tribunale su richiesta di qualsiasi interessato o su segnalazione del conservatore del registro delle imprese.
- Fonte: Codice civile, art. 2477, commi 3 e 5.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2477
- In vigore dal / versione: 18-6-2019.
- Consultato: 2026-12-24
- Estratto: "L'obbligo di nomina dell'organo di controllo o del revisore di cui alla lettera c) del secondo comma cessa quando, per tre esercizi consecutivi, non è superato alcuno dei predetti limiti"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — art. 2477 riaperto su Normattiva: cessazione dopo tre esercizi consecutivi; nomina entro trenta giorni; tribunale su richiesta o segnalazione del conservatore
- Note: Normattiva annota (agg. 224, art. 20, co. 8, D.L. 91/2014) che la sopravvenuta insussistenza dell'obbligo costituisce giusta causa di revoca.

### SOC-032 — Sindaco unico e rinvio alle regole della s.p.a.
- Affermazione: Se lo statuto non dispone diversamente l'organo di controllo della s.r.l. è monocratico. All'organo di controllo, anche monocratico, si applicano le disposizioni sul collegio sindacale delle s.p.a.
- Fonte: Codice civile, art. 2477, commi 1 e 4.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2477
- In vigore dal / versione: 18-6-2019.
- Consultato: 2026-12-24
- Estratto: "Nel caso di nomina di un organo di controllo, anche monocratico, si applicano le disposizioni sul collegio sindacale previste per le società per azioni."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — testo vigente riaperto su Normattiva (ultima versione presente in indice); estratto e affermazione corrispondono
- Note: Dopo il D.Lgs. 47/2026 le regole su doveri, poteri e riunioni sono nel § 1 "Disposizioni generali" riferite all'"organo di controllo": si ritiene che il rinvio le comprenda, ma è un'interpretazione (vedi SOC-034).

### SOC-033 — Storia delle soglie dell'art. 2477
- Affermazione: Versioni dell'art. 2477 su Normattiva: (v. 7) dal 21-8-2014 al 15-3-2019 obbligo se per due esercizi consecutivi erano superati due dei limiti dell'art. 2435-bis, primo comma, con cessazione dopo due esercizi; (v. 8) dal 16-3-2019 al 17-6-2019 almeno uno tra attivo 2 milioni, ricavi 2 milioni, 10 dipendenti, con cessazione dopo tre esercizi; (v. 9) dal 18-6-2019 soglie 4 milioni / 4 milioni / 20.
- Fonte: Codice civile, art. 2477, versioni 7, 8 e 9 (Normattiva, multivigenza).
- URL: https://www.normattiva.it/atto/caricaArticolo?art.versione=8&art.idGruppo=321&art.flagTipoArticolo=2&art.codiceRedazionale=042U0262&art.idArticolo=2477&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.dataPubblicazioneGazzetta=1942-04-04&art.progressivo=0&art.imUpdate=true&
- In vigore dal / versione: vedi affermazione; fino al 20-8-2014 (v. 6) l'obbligo scattava anche se il capitale non era inferiore al minimo delle s.p.a.
- Consultato: 2026-12-24
- Estratto: "1) totale dell'attivo dello stato patrimoniale: 2 milioni di euro; 2) ricavi delle vendite e delle prestazioni: 2 milioni di euro; 3) dipendenti occupati in media durante l'esercizio: 10 unità"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — versioni 7 (21-8-2014 → 15-3-2019), 8 (16-3-2019 → 17-6-2019) e 9 (dal 18-6-2019) dell'art. 2477 riaperte su Normattiva; l'atto che ha fissato le soglie 4/4/20 non è stato riaperto (resta in tabella)
- Note: L'URL apre la versione 8 e richiede i cookie di sessione (vedi "Come riverificare"). L'art. 379 del D.Lgs. 14/2019 (aperto: `…:decreto.legislativo:2019-01-12;14~art379`) ha introdotto le soglie 2 milioni / 2 milioni / 10 e l'ultimo comma sul rinvio all'art. 2409; il suo comma 3, nel testo vigente, fissa la prima nomina per le società già costituite "entro la data di approvazione dei bilanci relativi all'esercizio 2022". L'atto che ha portato le soglie a 4 / 4 / 20 dal 18-6-2019 (indicato come L. 55/2019) non è stato aperto.

### SOC-034 — Rinvio dell'art. 2477 a un articolo abrogato
- Affermazione: L'ultimo comma dell'art. 2477 dice ancora che "si applicano le disposizioni dell'articolo 2409 anche se la società è priva di organo di controllo", ma l'art. 2409 è abrogato dal 29-4-2026 e la denunzia al tribunale è nell'art. 2396-quater.
- Fonte: Codice civile, art. 2477, ultimo comma; art. 2409; art. 2396-quater.
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262~art2477
- In vigore dal / versione: art. 2477 versione dal 18-6-2019; art. 2409 abrogato dal 29-4-2026.
- Consultato: 2026-12-24
- Estratto: "Si applicano le disposizioni dell'articolo 2409 anche se la società è priva di organo di controllo."
- Stato: da verificare (i testi sono confermati; l'art. 9 del D.Lgs. 47/2026 non contiene la stringa "2477" e l'art. 10 "disposizioni di coordinamento" non cita gli artt. 2403, 2408, 2409: resta aperta la conseguenza giuridica del rinvio a un articolo abrogato)
- Verifica indipendente (2026-12-24): testi confermati (art. 2477 ultimo comma rinvia ancora all'art. 2409; art. 2409 abrogato; negli artt. 9 e 10 del D.Lgs. 47/2026 la stringa "2477" non compare) — la conseguenza giuridica resta non verificata su fonte primaria: lo stato rimane `da verificare`. Ricerca testuale ripetuta in verifica su tutti i 17 articoli del D.Lgs. 47/2026: nessuna clausola converte i rinvii di altre leggi ai vecchi artt. 2403, 2408, 2409 c.c.; l'art. 10, comma 6, modifica solo l'art. 223-septies disp. att. c.c. (i riferimenti delle leggi speciali a "collegio sindacale" e "sindaci" valgono, se non diversamente disposto, anche per consiglio di sorveglianza e comitato per il controllo sulla gestione): riguarda gli organi, non i numeri di articolo
- Note: Finché non è verificato, citare per le s.r.l. "art. 2477, ultimo comma, c.c. e art. 2396-quater c.c. (già art. 2409)".

## G. Norme di comportamento CNDCEC

### SOC-035 — Versione vigente delle Norme di comportamento
- Affermazione: Sul sito CNDCEC, sotto "Norme di comportamento in vigore", sono indicate le "Norme di comportamento del collegio sindacale di società non quotate - dicembre 2024" (e quelle per le quotate, dicembre 2024). La versione 2023 è in archivio.
- Fonte: CNDCEC, pagina "Norme di comportamento del Collegio Sindacale, verbali e procedure".
- URL: https://commercialisti.it/norme-per-la-professione/norme-tecniche/norme-di-comportamento-del-collegio-sindacale-verbali-e-procedure/
- In vigore dal / versione: versione dicembre 2024; PDF: https://commercialisti.it/wp-content/uploads/2025/01/non-Quotate_A4.pdf
- Consultato: 2026-12-24
- Estratto: "Norme di comportamento del collegio sindacale di società non quotate - dicembre 2024"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — pagina CNDCEC riaperta: sotto "NORME DI COMPORTAMENTO IN VIGORE" compaiono le due versioni dicembre 2024; le Norme 2023 sono sotto "ARCHIVIO NORME DI COMPORTAMENTO E DOCUMENTI"; nessuna versione 2025 o 2026 in elenco
- Note: Alla data di consultazione la pagina non elenca versioni 2025 o 2026.

### SOC-036 — Decorrenza e norme chiave della versione dicembre 2024
- Affermazione: Le Norme dicembre 2024 (PDF di 214 pagine) si applicano dal 1° gennaio 2025 e sostituiscono le precedenti. Norme chiave: 1.3 nomina, accettazione e cumulo; 2.1 funzionamento (include i criteri "Pianificazione e organizzazione dell'attività" e la riunione almeno ogni novanta giorni); 2.4 libro delle adunanze e verbali; 3.1 modalità della vigilanza; 3.5 assetto organizzativo; 3.6 controllo interno; 3.7 sistema amministrativo-contabile; 7.1 relazione all'assemblea; 11.1-11.4 crisi d'impresa.
- Fonte: CNDCEC, Norme di comportamento del collegio sindacale di società non quotate, dicembre 2024, Premessa e indice.
- URL: https://commercialisti.it/wp-content/uploads/2025/01/non-Quotate_A4.pdf
- In vigore dal / versione: applicazione dal 1° gennaio 2025.
- Consultato: 2026-12-24
- Estratto: "Le presenti Norme sostituiscono quelle precedentemente emanate dal Consiglio Nazionale e si applicano a partire dal 1° gennaio 2025."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — PDF riscaricato (214 pagine, creato 8-1-2025): frase sulla decorrenza dal 1° gennaio 2025 presente; titoli delle Norme 1.3, 2.1, 2.4, 3.1, 3.5, 3.6, 3.7, 7.1, 11.1-11.4 riscontrati nell'indice. Precisazione: la sezione 11 comprende anche la Norma 11.5 "Vigilanza durante la composizione negoziata"
- Note: PDF scaricato e convertito in testo in questa sessione. La Premessa dice che le Norme valgono per i sindaci di s.p.a. e s.r.l. non quotate e per il sindaco unico "che non siano stati incaricati dalla società di effettuare anche la revisione legale": per il sindaco-revisore servono anche i principi di revisione. Sono norme deontologiche, non legge. I numeri di pagina dell'indice non sono stati controllati.

### SOC-037 — Le Norme CNDCEC non sono allineate alle riforme 2025 e 2026
- Affermazione: La versione dicembre 2024 è anteriore alla L. 35/2025 e al D.Lgs. 47/2026: richiama l'art. 2403 c.c. per i doveri di vigilanza e l'art. 2404 c.c. per le riunioni, e nel testo non compaiono né la L. 35/2025 né l'art. 2396-quinquies. La pagina CNDCEC non elenca una versione successiva.
- Fonte: CNDCEC, Norme dicembre 2024, Premessa e Norma 2.1 (riferimenti normativi); pagina CNDCEC delle norme.
- URL: https://commercialisti.it/wp-content/uploads/2025/01/non-Quotate_A4.pdf
- In vigore dal / versione: versione dicembre 2024.
- Consultato: 2026-12-24
- Estratto: "al collegio sindacale, e al sindaco unico di s.r.l., è attribuito, ai sensi dell'art. 2403 c.c., il dovere di vigilare sull'osservanza della legge e dello statuto"
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — nel testo del PDF "2396", "35/2025" e "14 marzo 2025" non compaiono; l'art. 2403 è citato per i doveri di vigilanza e l'art. 2404 tra i riferimenti; la pagina CNDCEC non elenca versioni successive. Non riverificate: la notizia revilaw.it e la commissione di aggiornamento 2026-2030 (fonti non primarie / non aperte)
- Note: Una fonte secondaria (revilaw.it, 31/03/2026) parla di "nuove Norme" approvate in via definitiva: non trova riscontro sulla pagina CNDCEC alla data di consultazione e resta da verificare (tabella finale). Esiste una commissione CNDCEC di aggiornamento per il mandato 2026-2030. Finché le Norme non sono aggiornate, i contenuti restano utilizzabili ma i riferimenti di legge vanno tradotti nei nuovi articoli.

### SOC-038 — Verbali e schema di relazione CNDCEC
- Affermazione: La pagina CNDCEC elenca, tra "Verbali, procedure e schemi di relazione", il documento "Verbali del Collegio sindacale di società non quotate" e lo schema di relazione ex art. 2429, co. 2, c.c. per il bilancio chiuso al 31 dicembre 2025.
- Fonte: CNDCEC, pagina "Norme di comportamento del Collegio Sindacale, verbali e procedure".
- URL: https://commercialisti.it/documenti-studio/verbali-del-collegio-sindacale-di-societa-non-quotate/
- In vigore dal / versione: verbali: "Data pubblicazione: 24/11/2025" sulla pagina CNDCEC del documento (letta in verifica); il numero dell'Informativa (n. 171/2025) viene da fonte non aperta direttamente.
- Consultato: 2026-12-24
- Estratto: "La relazione del Collegio sindacale all'assemblea dei soci in occasione dell'approvazione del bilancio di esercizio chiuso al 31 dicembre 2025 redatta ai sensi dell'art. 2429, co. 2, c.c."
- Stato: confermato (esistenza e titolo dei due documenti; data di pubblicazione dei verbali 24/11/2025 letta sulla pagina CNDCEC; contenuto non verificato)
- Verifica indipendente (2026-12-24): confermata con precisazione — pagina CNDCEC riaperta: i due titoli sono in elenco; la pagina del documento "Verbali…" riporta "Data pubblicazione: 24/11/2025" (data ora confermata su fonte primaria); numero dell'Informativa e contenuto dei modelli non verificati
- Note: I modelli sono stati rielaborati dopo le Norme 2024; non è verificato se tengano conto del D.Lgs. 47/2026.

### SOC-039 — Norme CNDCEC: pianificazione, verbale, relazione, segnalazione
- Affermazione: Norma 2.1: è opportuno che all'inizio dell'incarico il collegio concordi l'agenda degli incontri e una traccia degli argomenti. Norma 2.4: di riunioni, attività e accertamenti si redige verbale trascritto nel libro e sottoscritto dagli intervenuti. Norma 7.1: obbligo di riferire all'assemblea con una relazione. Norma 11.3: segnalazione scritta all'organo amministrativo, dopo scambio di informazioni con il revisore, con termine non superiore a trenta giorni.
- Fonte: CNDCEC, Norme dicembre 2024, Norme 2.1 (criteri applicativi), 2.4, 7.1, 11.3 (principi).
- URL: https://commercialisti.it/wp-content/uploads/2025/01/non-Quotate_A4.pdf
- In vigore dal / versione: applicazione dal 1° gennaio 2025.
- Consultato: 2026-12-24
- Estratto: "È opportuno che all'inizio dell'incarico il collegio concordi, in primis internamente e, successivamente, con i vari soggetti interessati della società, l'agenda degli incontri e una traccia degli argomenti da approfondire."
- Stato: confermato
- Verifica indipendente (2026-12-24): confermata — PDF riscaricato: criterio "Pianificazione e organizzazione dell'attività" (Norma 2.1), principi delle Norme 2.4, 7.1 e 11.3 letti e corrispondenti
- Note: Nel PDF le parole spezzate a fine riga hanno il trattino ("succes-sivamente"): l'estratto le ricompone. Letti solo i "Principi" e l'inizio dei criteri applicativi delle norme citate, non i commenti.

## H. Perdite, riduzione del capitale e scioglimento

Sezione aggiunta il 24-12-2026 da un secondo ricercatore. Ogni articolo è stato
aperto su Normattiva con il suffisso `!vig=2026-12-24` (testo vigente a quella
data) e letto per intero; un secondo lettore ha riaperto le fonti di tutti i
record lo stesso giorno (righe «Verifica indipendente»). SOC-061 e SOC-062 sono
stati aggiunti il 25-12-2026: vale quanto scritto nel loro `Stato`. Le doppie parentesi
`(( ))` sono omesse negli estratti. Confronto con il testo vigente al 15-01-2026: la
riforma del D.Lgs. 47/2026 non ha toccato l'art. 2446 (in vigore dal 1-1-2004);
le versioni vigenti degli artt. 2447, 2482-bis e 2482-ter sono anteriori al 2011.

### SOC-044 — Art. 2446, primo comma: s.p.a., perdita di oltre un terzo del capitale
- Affermazione: quando risulta che il capitale è diminuito di oltre un terzo in conseguenza di perdite, gli amministratori (o il consiglio di gestione) devono convocare senza indugio l'assemblea per gli opportuni provvedimenti; se restano inerti deve farlo il collegio sindacale (o il consiglio di sorveglianza). All'assemblea va sottoposta una relazione sulla situazione patrimoniale della società, con le osservazioni del collegio sindacale o del comitato per il controllo sulla gestione. Relazione e osservazioni restano depositate in copia nella sede negli otto giorni che precedono l'assemblea. In assemblea gli amministratori danno conto dei fatti di rilievo avvenuti dopo la redazione della relazione.
- Fonte: codice civile, art. 2446, primo comma
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2446!vig=2026-12-24
- In vigore dal / versione: 1-1-2004 (versione 2, vigente al 24-12-2026; non modificata dal D.Lgs. 47/2026)
- Consultato: 2026-12-24
- Estratto: "Quando risulta che il capitale è diminuito di oltre un terzo in conseguenza di perdite, gli amministratori o il consiglio di gestione, e nel caso di loro inerzia il collegio sindacale ovvero il consiglio di sorveglianza, devono senza indugio convocare l'assemblea per gli opportuni provvedimenti. All'assemblea deve essere sottoposta una relazione sulla situazione patrimoniale della società, con le osservazioni del collegio sindacale o del comitato per il controllo sulla gestione."
- Stato: confermato
- Note: il testo non traduce «senza indugio» in un numero di giorni e non dice come si misura il terzo (se si tiene conto delle riserve): per la misura vedi SOC-055. La legge non fissa un termine per consegnare la relazione all'organo di controllo: fissa solo il deposito negli otto giorni. Per le perdite 2020-2022 questo comma **resta applicabile** (SOC-052).
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — art. 2446 riaperto ("Testo in vigore dal: 1-1-2004") e letto per intero: "gli amministratori o il consiglio di gestione, e nel caso di loro inerzia il collegio sindacale ovvero il consiglio di sorveglianza, devono senza indugio convocare l'assemblea"; "devono restare depositate in copia nella sede della società durante gli otto giorni che precedono l'assemblea".

### SOC-045 — Art. 2446, secondo e terzo comma: l'esercizio successivo e il tribunale
- Affermazione: se entro l'esercizio successivo la perdita non risulta diminuita a meno di un terzo, l'assemblea ordinaria (o il consiglio di sorveglianza) che approva il bilancio di quell'esercizio deve ridurre il capitale in proporzione delle perdite accertate. Se non lo fa, gli amministratori **e i sindaci** (o il consiglio di sorveglianza) devono chiedere al tribunale la riduzione del capitale in ragione delle perdite risultanti dal bilancio; il tribunale provvede, sentito il pubblico ministero, con decreto soggetto a reclamo, da iscrivere nel registro delle imprese a cura degli amministratori. Solo per le azioni senza valore nominale lo statuto (o una delibera con le maggioranze dell'assemblea straordinaria) può affidare questa riduzione al consiglio di amministrazione.
- Fonte: codice civile, art. 2446, secondo e terzo comma
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2446!vig=2026-12-24
- In vigore dal / versione: 1-1-2004 (vigente al 24-12-2026)
- Consultato: 2026-12-24
- Estratto: "Se entro l'esercizio successivo la perdita non risulta diminuita a meno di un terzo, l'assemblea ordinaria o il consiglio di sorveglianza che approva il bilancio di tale esercizio deve ridurre il capitale in proporzione delle perdite accertate. In mancanza gli amministratori e i sindaci o il consiglio di sorveglianza devono chiedere al tribunale che venga disposta la riduzione del capitale in ragione delle perdite risultanti dal bilancio."
- Stato: confermato
- Note: il ricorso al tribunale è un dovere anche dei sindaci («devono»), non una facoltà. Il testo non fissa il termine del ricorso. Per le perdite 2020, 2021 e 2022 il termine per ridurre la perdita è il quinto esercizio successivo (SOC-052, SOC-053); se dopo quella assemblea torni il dovere di ricorso al tribunale non è scritto nell'art. 6 (tabella «Da verificare»).
- Verifica indipendente (2026-12-24): corretta (seconda lettura, altro lettore) — le regole del codice corrispondono al testo ("In mancanza gli amministratori e i sindaci o il consiglio di sorveglianza devono chiedere al tribunale"; "sentito il pubblico ministero, con decreto soggetto a reclamo"). Corretta la nota: diceva solo che per le perdite 2020-2022 il termine è il quinto esercizio successivo, come se si spostasse anche il ricorso al tribunale; l'art. 6, comma 2, D.L. 23/2020 sposta il termine e l'obbligo dell'assemblea e non nomina il ricorso.

### SOC-046 — Art. 2447: s.p.a., capitale sotto il minimo legale
- Affermazione: se, per la perdita di oltre un terzo del capitale, questo scende sotto il minimo dell'art. 2327, gli amministratori (o il consiglio di gestione) devono convocare senza indugio l'assemblea per deliberare la riduzione del capitale e il contemporaneo aumento a una cifra non inferiore al minimo, oppure la trasformazione della società. In caso di inerzia l'articolo chiama il consiglio di sorveglianza; il collegio sindacale, che qui non è nominato, deve convocare l'assemblea in base all'art. 2406, primo comma (SOC-057).
- Fonte: codice civile, art. 2447; art. 2406, primo comma (per il collegio)
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2447!vig=2026-12-24
- In vigore dal / versione: 1-1-2004 (versione 2, vigente al 24-12-2026)
- Consultato: 2026-12-24
- Estratto: "Se, per la perdita di oltre un terzo del capitale, questo si riduce al disotto del minimo stabilito dall'articolo 2327, gli amministratori o il consiglio di gestione e, in caso di loro inerzia, il consiglio di sorveglianza devono senza indugio convocare l'assemblea per deliberare la riduzione del capitale ed il contemporaneo aumento del medesimo ad una cifra non inferiore al detto minimo, o la trasformazione della società."
- Stato: confermato
- Note: servono **insieme** due condizioni: perdita di oltre un terzo e capitale sotto il minimo. In caso di inerzia l'articolo nomina solo il consiglio di sorveglianza, non il collegio sindacale: per il collegio la base della convocazione è l'art. 2406, primo comma (SOC-010, SOC-057). L'articolo non parla di relazione né di osservazioni; la Norma CNDCEC 10.2 le prevede anche in questo caso (SOC-056). Mancate delibere: SOC-051.
- Verifica indipendente (2026-12-24): corretta (seconda lettura, altro lettore) — testo riaperto e confermato: "gli amministratori o il consiglio di gestione e, in caso di loro inerzia, il consiglio di sorveglianza devono senza indugio convocare l'assemblea". Portato nell'affermazione, dalla nota, chi agisce se gli amministratori sono inerti: letta da sola faceva pensare che il collegio non avesse doveri.

### SOC-047 — Art. 2482-bis, commi 1-3: s.r.l., relazione e osservazioni di sindaco o revisore
- Affermazione: nella s.r.l., quando risulta che il capitale è diminuito di oltre un terzo in conseguenza di perdite, gli amministratori devono convocare senza indugio l'assemblea dei soci. All'assemblea va sottoposta una relazione degli amministratori sulla situazione patrimoniale, con le osservazioni, nei casi dell'art. 2477, del collegio sindacale **o del soggetto incaricato della revisione legale dei conti**. Se l'atto costitutivo non prevede diversamente, copia di relazione e osservazioni è depositata in sede almeno otto giorni prima dell'assemblea, perché i soci possano prenderne visione. In assemblea gli amministratori danno conto dei fatti di rilievo successivi alla relazione.
- Fonte: codice civile, art. 2482-bis, commi 1, 2 e 3
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2482bis!vig=2026-12-24
- In vigore dal / versione: 7-4-2010 (versione 3, vigente al 24-12-2026)
- Consultato: 2026-12-24
- Estratto: "All'assemblea deve essere sottoposta una relazione degli amministratori sulla situazione patrimoniale della società, con le osservazioni nei casi previsti dall'articolo 2477 del collegio sindacale o del soggetto incaricato di effettuare la revisione legale dei conti. Se l'atto costitutivo non prevede diversamente, copia della relazione e delle osservazioni deve essere depositata nella sede della società almeno otto giorni prima dell'assemblea, perché i soci possano prenderne visione."
- Stato: confermato
- Note: differenze dalla s.p.a.: l'atto costitutivo può derogare al deposito degli otto giorni; le osservazioni possono spettare al revisore. Se ci sono sia organo di controllo sia revisore la legge non dice chi le scrive; per la Norma CNDCEC 10.2 le scrive l'organo di controllo se c'è, altrimenti il revisore (SOC-056). L'articolo non dice chi convoca se gli amministratori sono inerti: per l'organo di controllo si passa dal rinvio dell'art. 2477, quarto comma (SOC-032), all'art. 2406 (SOC-010); per il solo revisore il testo letto non dà un potere di convocazione.
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — art. 2482-bis riaperto ("Testo in vigore dal: 7-4-2010"), commi 1-3: "con le osservazioni nei casi previsti dall'articolo 2477 del collegio sindacale ((o del soggetto incaricato di effettuare la revisione legale dei conti))". Riletto anche l'art. 2477: il rinvio alle "disposizioni sul collegio sindacale previste per le società per azioni" vale "nel caso di nomina di un organo di controllo, anche monocratico", non per il solo revisore: nessun potere di convocazione del revisore nei due articoli.

### SOC-048 — Art. 2482-bis, commi 4-6: s.r.l., l'esercizio successivo e il tribunale
- Affermazione: se entro l'esercizio successivo la perdita non risulta diminuita a meno di un terzo, va convocata l'assemblea per approvare il bilancio e ridurre il capitale in proporzione delle perdite accertate. In mancanza, gli amministratori e i sindaci **o il soggetto incaricato della revisione legale** nominati ai sensi dell'art. 2477 devono chiedere al tribunale la riduzione del capitale. Il tribunale provvede, anche su istanza di qualsiasi interessato, con decreto soggetto a reclamo, da iscrivere nel registro delle imprese. Si applica, se compatibile, l'ultimo comma dell'art. 2446.
- Fonte: codice civile, art. 2482-bis, commi 4, 5 e 6
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2482bis!vig=2026-12-24
- In vigore dal / versione: 7-4-2010 (vigente al 24-12-2026)
- Consultato: 2026-12-24
- Estratto: "In mancanza gli amministratori e i sindaci o il soggetto incaricato di effettuare la revisione legale dei conti nominati ai sensi dell'articolo 2477 devono chiedere al tribunale che venga disposta la riduzione del capitale in ragione delle perdite risultanti dal bilancio. Il tribunale, anche su istanza di qualsiasi interessato, provvede con decreto soggetto a reclamo"
- Stato: confermato
- Note: vale anche per l'incarico di **sola revisione** in una s.r.l. senza organo di controllo: il revisore nominato ai sensi dell'art. 2477 è tra i soggetti che «devono» ricorrere al tribunale. Per le perdite 2020-2022: SOC-052, SOC-053.
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — commi 4-6 riaperti: "deve essere convocata l'assemblea per l'approvazione del bilancio e per la riduzione del capitale in proporzione delle perdite accertate. In mancanza gli amministratori e i sindaci ((o il soggetto incaricato di effettuare la revisione legale dei conti)) nominati ai sensi dell'articolo 2477 devono chiedere al tribunale".

### SOC-049 — Art. 2482-ter: s.r.l., capitale sotto il minimo legale
- Affermazione: se, per la perdita di oltre un terzo del capitale, questo scende sotto il minimo dell'art. 2463, numero 4), gli amministratori devono convocare senza indugio l'assemblea per deliberare la riduzione del capitale e il contemporaneo aumento a una cifra non inferiore al minimo; resta possibile deliberare la trasformazione della società.
- Fonte: codice civile, art. 2482-ter
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2482ter!vig=2026-12-24
- In vigore dal / versione: 1-1-2004 (versione 1, vigente al 24-12-2026)
- Consultato: 2026-12-24
- Estratto: "Se, per la perdita di oltre un terzo del capitale, questo si riduce al disotto del minimo stabilito dal numero 4) dell'articolo 2463, gli amministratori devono senza indugio convocare l'assemblea per deliberare la riduzione del capitale ed il contemporaneo aumento del medesimo ad una cifra non inferiore al detto minimo. È fatta salva la possibilità di deliberare la trasformazione della società."
- Stato: confermato
- Note: l'articolo non nomina né organo di controllo né revisore. Per l'organo di controllo il dovere di convocare in caso di inerzia viene dal rinvio dell'art. 2477, quarto comma, all'art. 2406, primo comma (SOC-032, SOC-057); per il solo revisore nessuno degli articoli letti prevede la convocazione (SOC-047). Il rinvio è al minimo di diecimila euro del numero 4): come operi per le s.r.l. con capitale inferiore (SOC-050) non risulta dal testo ed è in tabella «Da verificare». Il dubbio riguarda solo questo articolo: l'art. 2482-bis non rinvia ad alcun minimo e si applica anche a quelle s.r.l. (SOC-047).
- Verifica indipendente (2026-12-24): corretta (seconda lettura, altro lettore) — testo riaperto e confermato ("Testo in vigore dal: 1-1-2004"). Completata la nota: il silenzio dell'articolo sull'organo di controllo non lo esonera.

### SOC-050 — Minimi di capitale: 50.000 euro (s.p.a.), 10.000 euro (s.r.l.), s.r.l. da un euro
- Affermazione: la s.p.a. si costituisce con un capitale non inferiore a cinquantamila euro. Nella s.r.l. l'atto costitutivo indica un capitale non inferiore a diecimila euro, ma l'ammontare può essere inferiore, pari almeno a un euro: in tal caso alla riserva dell'art. 2430 va almeno un quinto degli utili netti, finché riserva e capitale insieme non raggiungono diecimila euro; quella riserva si usa solo per imputazione a capitale e copertura di perdite e va reintegrata se diminuisce. La s.r.l. semplificata ha capitale pari almeno a 1 euro e inferiore a 10.000 euro.
- Fonte: codice civile, art. 2327; art. 2463, secondo comma, n. 4), quarto e quinto comma; art. 2463-bis, secondo comma, n. 3)
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2463!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2327!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2463bis!vig=2026-12-24
- In vigore dal / versione: art. 2327 dal 21-8-2014; art. 2463 dal 23-3-2016; art. 2463-bis dal 23-8-2013 (tutti vigenti al 24-12-2026)
- Consultato: 2026-12-24
- Estratto: "La società per azioni deve costituirsi con un capitale non inferiore a cinquantamila euro." […] "L'ammontare del capitale può essere determinato in misura inferiore a euro diecimila, pari almeno a un euro." […] "deve essere almeno pari a un quinto degli stessi, fino a che la riserva non abbia raggiunto, unitamente al capitale, l'ammontare di diecimila euro"
- Stato: confermato
- Note: per queste s.r.l. la quota a riserva legale è un quinto degli utili, non un ventesimo (OIC-036). Minimi più alti di leggi speciali non cercati.
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — riaperti gli artt. 2327 ("non inferiore a ((cinquantamila)) euro"), 2463 ("non inferiore a diecimila euro"; "in misura inferiore a euro diecimila, pari almeno a un euro"; "almeno pari a un quinto degli stessi") e 2463-bis ("pari almeno ad 1 euro e inferiore all'importo di 10.000 euro"); versioni come indicate.

### SOC-051 — Art. 2484, n. 4: scioglimento per riduzione del capitale sotto il minimo
- Affermazione: s.p.a., s.a.p.a. e s.r.l. si sciolgono per la riduzione del capitale al disotto del minimo legale, salvo quanto dispongono gli artt. 2447 e 2482-ter. Gli effetti decorrono dall'iscrizione nel registro delle imprese della dichiarazione con cui gli amministratori accertano la causa. Gli amministratori devono accertarla senza indugio; se omettono gli adempimenti, il tribunale la accerta su istanza di singoli soci o amministratori **ovvero dei sindaci**. Dal verificarsi della causa gli amministratori gestiscono ai soli fini della conservazione dell'integrità e del valore del patrimonio sociale.
- Fonte: codice civile, art. 2484, primo comma, n. 4), e terzo comma; art. 2485; art. 2486, primo comma
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2484!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2485!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2486!vig=2026-12-24
- In vigore dal / versione: art. 2484 dal 1-9-2021 (la modifica riguarda solo il numero 7-bis, efficace dal 15-7-2022 secondo la nota 316); art. 2485 dal 1-1-2004; art. 2486 dal 16-3-2019
- Consultato: 2026-12-24
- Estratto: "4) per la riduzione del capitale al disotto del minimo legale, salvo quanto è disposto dagli articoli 2447 e 2482-ter;" […] "Quando gli amministratori omettono gli adempimenti di cui al precedente comma, il tribunale, su istanza di singoli soci o amministratori ovvero dei sindaci, accerta il verificarsi della causa di scioglimento"
- Stato: confermato
- Note: la perdita di oltre un terzo che lascia il capitale sopra il minimo **non** è causa di scioglimento secondo il n. 4). L'art. 2485 nomina i sindaci, non il revisore. Norma speciale per le perdite 2020-2022: SOC-052. La legge dà ai sindaci il potere di istanza, senza la parola «devono»; per la prassi CNDCEC il collegio la presenta (SOC-056). Cooperative (art. 2545-duodecies, una sola lettura): si sciolgono per i numeri 1), 2), 3), 5), 6) e 7) dell'art. 2484 "nonché per la perdita del capitale sociale", non per la discesa sotto il minimo.
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — riaperti gli artt. 2484, 2485 e 2486: "4) per la riduzione del capitale al disotto del minimo legale, salvo quanto è disposto dagli articoli 2447 e 2482-ter"; "alla data dell'iscrizione presso l'ufficio del registro delle imprese della dichiarazione con cui gli amministratori ne accertano la causa"; "su istanza di singoli soci o amministratori ovvero dei sindaci"; "ai soli fini della conservazione dell'integrità e del valore del patrimonio sociale". Aggiunte le cooperative (una sola lettura).

### SOC-052 — Art. 6 D.L. 23/2020: che cosa è sospeso e che cosa resta dovuto
- Affermazione: per le perdite coperte dalla norma (SOC-053) non si applicano gli artt. 2446, secondo e terzo comma, 2447, 2482-bis, quarto, quinto e sesto comma, e 2482-ter c.c. e non opera la causa di scioglimento per riduzione o perdita del capitale. Il termine per riportare la perdita a meno di un terzo è posticipato al quinto esercizio successivo; se a quel termine la perdita non è scesa sotto il terzo, l'assemblea che approva il bilancio di quell'esercizio deve ridurre il capitale in proporzione delle perdite accertate. Se il capitale è sotto il minimo, l'assemblea, convocata senza indugio dagli amministratori, può deliberare di rinviare le decisioni alla chiusura dello stesso esercizio; l'assemblea che ne approva il bilancio deve allora prendere le delibere degli artt. 2447 o 2482-ter (riduzione e aumento, o trasformazione), e fino a quella data la causa di scioglimento non opera. **Restano applicabili** il primo comma dell'art. 2446 e i commi 1-3 dell'art. 2482-bis, che la norma non cita: convocazione senza indugio, relazione, osservazioni dell'organo di controllo (o del revisore nella s.r.l.), deposito.
- Fonte: D.L. 8 aprile 2020, n. 23 (conv. L. 5 giugno 2020, n. 40), art. 6, commi 1, 2 e 3
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2020-04-08;23~art6!vig=2026-12-24
- In vigore dal / versione: 30-12-2022 (versione 4, ultima, vigente al 24-12-2026)
- Consultato: 2026-12-24
- Estratto: "non si applicano gli articoli 2446, secondo e terzo comma, 2447, 2482-bis, quarto, quinto e sesto comma, e 2482-ter del codice civile e non opera la causa di scioglimento della società" […] "Il termine entro il quale la perdita deve risultare diminuita a meno di un terzo stabilito dagli articoli 2446, secondo comma, e 2482-bis, quarto comma, del codice civile, è posticipato al quinto esercizio successivo; l'assemblea che approva il bilancio di tale esercizio deve ridurre il capitale in proporzione delle perdite accertate."
- Stato: confermato (corretto in verifica)
- Note: che il primo comma dell'art. 2446 resti dovuto si ricava dall'elenco dei commi disapplicati e dalle parole «l'assemblea convocata senza indugio dagli amministratori» del comma 3. Il rinvio per il capitale sotto il minimo richiede una **delibera** dell'assemblea («può deliberare di rinviare»): va cercata nel libro delle assemblee; che cosa succede se manca: SOC-060 (T.A.9). Per la perdita oltre il terzo con capitale sopra il minimo il comma 2 non chiede alcuna delibera. La condizione («se la perdita non è scesa sotto il terzo») viene dal termine fissato nello stesso comma 2 letto con l'art. 2446, secondo comma. Ricorso al tribunale (SOC-045, SOC-048): il comma 1 disapplica per intero il secondo comma dell'art. 2446 e il quarto e quinto comma dell'art. 2482-bis, dove quel dovere è scritto; il comma 2 rimette a carico dell'assemblea solo la riduzione e l'articolo non contiene la parola «tribunale». Se, mancando la riduzione alla scadenza, il dovere torni non è quindi scritto: nel verbale non darlo né per dovuto né per escluso (tabella «Da verificare»). Il testo vigente nomina solo le perdite dell'esercizio in corso al 31 dicembre 2022; per 2020 e 2021 vedi SOC-053. Nozione di perdite «emerse», con la lettera ministeriale del 2021: SOC-060.
- Verifica indipendente (2026-12-24): corretta (seconda lettura, altro lettore) — art. 6 riaperto con `!vig=2026-12-24` ("Testo in vigore dal: 30-12-2022"). Confermati l'elenco dei commi disapplicati e il quinto esercizio successivo. Corrette due omissioni dell'affermazione: l'obbligo di ridurre il capitale era scritto senza la sua condizione, e mancava il secondo periodo del comma 3: "L'assemblea che approva il bilancio di tale esercizio deve procedere alle deliberazioni di cui agli articoli 2447 o 2482-ter del codice civile. Fino alla data di tale assemblea non opera la causa di scioglimento". Terza lettura (2026-12-25, altro lettore): riletti il comma 1 ("Per le perdite emerse nell'esercizio in corso alla data del 31 dicembre 2022") e il comma 3 per intero: confermati le delibere dovute ("deve procedere alle deliberazioni di cui agli articoli 2447 o 2482-ter"), il blocco della causa di scioglimento fino a quella assemblea e il silenzio sul tribunale.

### SOC-053 — Quali perdite: esercizi in corso al 31 dicembre 2020, 2021 e 2022
- Affermazione: la norma riguarda le perdite emerse nell'esercizio in corso al 31 dicembre 2020 (testo in vigore dal 1-1-2021), poi al 31 dicembre 2021 (dal 1-3-2022), poi al 31 dicembre 2022 (dal 30-12-2022). Per le perdite emerse in esercizi successivi non c'è proroga nel testo vigente al 24-12-2026: vale il regime ordinario. Con esercizio pari all'anno solare il quinto esercizio successivo è il **2025** per le perdite 2020 (assemblea della primavera 2026), il **2026** per le perdite 2021 (assemblea della primavera 2027), il **2027** per le perdite 2022 (assemblea della primavera 2028).
- Fonte: D.L. 23/2020, art. 6, comma 1, nelle versioni 2 (sostituita dalla L. 30 dicembre 2020, n. 178, art. 1, comma 266), 3 e 4; D.L. 30 dicembre 2021, n. 228 (conv. L. 15/2022), art. 3, comma 1-ter; D.L. 29 dicembre 2022, n. 198 (conv. L. 14/2023), art. 3, comma 9; dossier dei Servizi studi di Senato e Camera sul D.L. 198/2022, vol. I, art. 3, comma 9
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2020-04-08;23~art6!vig=2021-06-15 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2020-04-08;23~art6!vig=2022-06-15 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2022-12-29;198~art3!vig=2023-03-01 ; https://documenti.camera.it/leg19/dossier/pdf/D22198bvol1.pdf
- In vigore dal / versione: versione 2 dal 1-1-2021 al 28-2-2022; versione 3 dal 1-3-2022 al 29-12-2022; versione 4 dal 30-12-2022
- Consultato: 2026-12-24
- Estratto: "le parole: «31 dicembre 2021» sono sostituite dalle seguenti: «31 dicembre 2022»" (D.L. 198/2022, art. 3, comma 9) […] "la disapplicazione dei predetti obblighi si estende anche alle perdite emerse nell'esercizio in corso alla data del 31 dicembre 2022" (dossier)
- Stato: confermato
- Note: gli anni 2025, 2026 e 2027 sono un **calcolo** sul testo («quinto esercizio successivo»), non parole della legge. Conseguenza oggi: per le perdite 2020 il termine è già scaduto con l'assemblea che ha approvato il bilancio 2025; per le perdite 2021 scade con l'approvazione del bilancio 2026. Il testo vigente nomina solo il 2022: che le perdite 2020 e 2021 restino coperte si fonda sulle versioni precedenti e sulla parola «anche» del dossier, non su una norma transitoria espressa. Fino al 31-12-2020 la versione 1 aveva una formula diversa («fattispecie verificatesi nel corso degli esercizi chiusi entro la predetta data»). Quali perdite contare: SOC-060. Il conto è per **esercizi**, non per anni: con esercizio 1° luglio - 30 giugno quello «in corso al 31 dicembre 2020» è il 2020/21 e il quinto successivo è il 2025/26 (calcolo); un esercizio più breve di dodici mesi conta come esercizio (lettura, non parole della legge). Ogni anno di perdita ha la sua scadenza.
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — riaperte le versioni 1, 2, 3 e 4 dell'art. 6, l'art. 3, comma 1-ter, D.L. 228/2021 («31 dicembre 2020» → «31 dicembre 2021»), l'art. 3, comma 9, D.L. 198/2022 («31 dicembre 2021» → «31 dicembre 2022») e il dossier ("si estende anche alle perdite emerse nell'esercizio in corso alla data del 31 dicembre 2022"). Conto rifatto sul testo, senza contare l'esercizio di emersione: 2020 → 2021, 2022, 2023, 2024, **2025**; 2021 → **2026**; 2022 → **2027**. Per il 2020 lo stesso risultato è scritto nella lettera MISE del 29 gennaio 2021 ("assemblea che approva il bilancio dell'esercizio 2025") e nell'orientamento T.A.13 ("fino all'approvazione del bilancio relativo al quinto esercizio successivo"). Aggiunti la tabella delle assemblee e l'esercizio non solare. Esempio con esercizio non solare: una sola lettura. Lettera MISE riletta il 2026-12-25 da un altro lettore: confermata.

### SOC-054 — Perdite 2020-2022: che cosa deve mostrare la nota integrativa
- Affermazione: le perdite coperte dall'art. 6 D.L. 23/2020 devono essere indicate distintamente nella nota integrativa, specificando in appositi prospetti la loro origine e le movimentazioni intervenute nell'esercizio.
- Fonte: D.L. 8 aprile 2020, n. 23, art. 6, comma 4
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2020-04-08;23~art6!vig=2026-12-24
- In vigore dal / versione: comma presente dal 1-1-2021 (versione 2), invariato nel testo vigente al 24-12-2026
- Consultato: 2026-12-24
- Estratto: "Le perdite di cui ai commi da 1 a 3 devono essere distintamente indicate nella nota integrativa con specificazione, in appositi prospetti, della loro origine nonché delle movimentazioni intervenute nell'esercizio."
- Stato: confermato
- Note: controllo pratico: cercare il prospetto anno per anno (perdita 2020, 2021, 2022, utilizzi, residuo). Il comma non dice che cosa succede se il prospetto manca. Per le micro-imprese senza nota integrativa (OIC-009) il testo non indica dove dare l'informazione.
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — comma 4 riletto nel testo vigente e nella versione in vigore dal 1-1-2021: "Le perdite di cui ai commi da 1 a 3 devono essere distintamente indicate nella nota integrativa con specificazione, in appositi prospetti, della loro origine nonché delle movimentazioni intervenute nell'esercizio."

### SOC-055 — Come si misura «oltre un terzo»: la legge non lo dice, la Norma CNDCEC 10.2 sì
- Affermazione: gli artt. 2446 e 2482-bis non dicono come si calcola la perdita di oltre un terzo. Secondo il commento alla Norma 10.2 del CNDCEC l'obbligo di attivazione di amministratori e sindaci sorge quando il **patrimonio netto** si riduce durevolmente di oltre un terzo rispetto al capitale sociale; per lo stesso commento la perdita torna sotto la soglia di rilevanza quando il patrimonio netto risale a un valore superiore ai due terzi del capitale.
- Fonte: CNDCEC, Norme di comportamento del collegio sindacale di società non quotate, dicembre 2024, Norma 10.2, Commento
- URL: https://commercialisti.it/wp-content/uploads/2025/01/non-Quotate_A4.pdf
- In vigore dal / versione: edizione dicembre 2024 (SOC-035, SOC-036)
- Consultato: 2026-12-24
- Estratto: "L'obbligo di attivazione degli amministratori (e dei sindaci) sorge soltanto quando il valore del patrimonio netto si riduce durevolmente di oltre un terzo rispetto al capitale sociale"
- Stato: confermato (è prassi professionale, non legge)
- Note: è prassi professionale, non legge: nel verbale citarla come tale. Una regola di legge sul conto però esiste: la riserva per coperture di flussi finanziari attesi si esclude dal patrimonio netto (SOC-061). In formula: patrimonio netto < 2/3 del capitale sociale, cioè perdite al netto delle riserve > 1/3 del capitale. La stessa definizione era nell'OIC 28 di agosto 2014, par. 32 (https://www.fondazioneoic.eu/wp-content/uploads/downloads/2014/09/2014-08-05-OIC-28-Patrimonio-netto.pdf), edizione **superata**; una ricerca testuale nell'OIC 28 di dicembre 2016 aggiornato al 9-6-2022 non trova più «due terzi»: non citare l'OIC 28 vigente per questa formula. Giurisprudenza (Cass. 5740/2004, 8221/2007 sono citate da fonti secondarie) non aperta. Il commento ammette anche di non attivarsi se la perdita è recuperabile «con ragionevole certezza entro la fine dell'esercizio successivo»: è un'opinione («sembra potersi ritenere») che il testo dell'art. 2446 non contiene; non usarla per omettere la convocazione.
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — Norma 10.2, Commento, riaperta: "si riduce durevolmente di oltre un terzo rispetto al capitale sociale"; "il patrimonio netto risalga a un valore superiore ai due terzi del capitale". L'edizione dicembre 2024 è quella che la pagina CNDCEC elenca oggi sotto "NORME DI COMPORTAMENTO IN VIGORE" (https://commercialisti.it/norme-per-la-professione/norme-tecniche/norme-di-comportamento-del-collegio-sindacale-verbali-e-procedure-2). Riaperto l'OIC 28 del 2014, par. 32: "quando l'ammontare complessivo del patrimonio netto è inferiore ai due terzi del capitale sociale". Non riaperto l'OIC 28 vigente. Pagina CNDCEC delle norme in vigore: una sola lettura.

### SOC-056 — Norma CNDCEC 10.2: che cosa fa il collegio e che cosa scrive nelle osservazioni
- Affermazione: per la Norma 10.2 il collegio verifica la convocazione tempestiva e la relazione; nelle osservazioni valuta le ragioni delle perdite, esamina i criteri di valutazione tenendo conto della continuità aziendale, dà atto dei fatti successivi alla relazione e dell'evoluzione della gestione; se gli amministratori non provvedono convoca l'assemblea ex art. 2406. La situazione patrimoniale, formata da stato patrimoniale e conto economico, deve riferirsi a una data non anteriore a centoventi giorni rispetto all'assemblea. Nella s.r.l. le osservazioni le scrive l'organo di controllo se presente, altrimenti il revisore. Verso il tribunale le iniziative sono due, con base diversa. **Riduzione del capitale**: se la perdita non è scesa sotto il terzo, l'assemblea che approva il bilancio dell'esercizio successivo non riduce il capitale e gli amministratori non provvedono, il collegio deve chiedere la riduzione; è un dovere **di legge** (SOC-045 per la s.p.a.; SOC-048 per la s.r.l., anche per il revisore). **Causa di scioglimento** con capitale sotto il minimo: se l'assemblea non adotta i provvedimenti o non accerta la causa, e gli amministratori omettono di accertarla, i sindaci presentano istanza per l'accertamento, solo se la causa è fuori dubbio; qui la legge (art. 2485, secondo comma, c.c.) dà ai sindaci il **potere** di chiederlo, il dovere è scritto solo nella Norma.
- Fonte: CNDCEC, Norme di comportamento del collegio sindacale di società non quotate, dicembre 2024, Norma 10.2, Criteri applicativi e Commento; Norme 9.1 e 10.11; per la base di legge: codice civile, artt. 2446, secondo comma, 2482-bis, quarto comma, e 2485, secondo comma
- URL: https://commercialisti.it/wp-content/uploads/2025/01/non-Quotate_A4.pdf ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2485!vig=2026-12-24
- In vigore dal / versione: edizione dicembre 2024
- Consultato: 2026-12-24
- Estratto: "Qualora gli amministratori non provvedano, il collegio sindacale procede alla convocazione dell'assemblea ex art. 2406 c.c., perché adotti gli opportuni provvedimenti." […] "La situazione patrimoniale deve fare riferimento a una data non antecedente i centoventi giorni rispetto alla data fissata per l'assemblea."
- Stato: confermato (corretto in verifica; le Norme sono prassi professionale, non legge: la base di legge è indicata dove c'è); una sola lettura per l'art. 2485 c.c. e la Norma 9.1
- Note: per la riduzione la legge mette il dovere su amministratori **e** sindaci insieme («devono chiedere»); è la Norma a far agire il collegio solo «ove non provveda l'organo amministrativo»: non leggerla come un permesso di aspettare. Art. 2485: accertare la causa spetta agli amministratori; tra chi può fare istanza ci sono i sindaci, i singoli soci e i singoli amministratori, **non** il revisore. La Norma 9.1 suggerisce prima un sollecito scritto; per la 10.11, se i sindaci non sono d'accordo, può agire il singolo. Perdite 2020-2022 con rinvio deliberato: fino alla scadenza la causa di scioglimento non opera (SOC-052). I centoventi giorni e il conto economico sono prassi CNDCEC: la legge chiede solo «una relazione sulla situazione patrimoniale». Attenzione: la Norma riporta come «attuale formulazione» dell'art. 6 D.L. 23/2020 il testo con il **31 dicembre 2020**, superato dal 1-3-2022: per gli anni coperti usare SOC-053, non la Norma. Nel PDF le parole spezzate a fine riga sono state ricomposte.
- Verifica indipendente (2026-12-24): corretta (seconda lettura, altro lettore) — Norma 10.2 riaperta: contenuto delle osservazioni, art. 2406, centoventi giorni e ruolo del revisore nella s.r.l. confermati. Mancavano le due iniziative verso il tribunale, aggiunte all'affermazione: "il collegio, ove non provveda l'organo amministrativo, deve chiedere al Tribunale l'emissione del provvedimento di riduzione del capitale sociale"; "i sindaci presentano al Tribunale istanza per l'accertamento della causa di scioglimento della società". Norma 10.11: istanza "limitatamente alle situazioni in cui non sussista dubbio alcuno sulla intervenuta causa di scioglimento". Terza lettura (2026-12-25, altro lettore): corretta — le due iniziative ci sono, ma mancavano due condizioni: "se la perdita non risulta ridotta a meno di un terzo" (Norma 10.2) e "in caso di omissione dell'organo amministrativo" (Norma 10.11). Aggiunta la base di legge. Art. 2485, secondo comma: "Quando gli amministratori omettono gli adempimenti di cui al precedente comma, il tribunale, su istanza di singoli soci o amministratori ovvero dei sindaci, accerta il verificarsi della causa di scioglimento".

### SOC-057 — Art. 2406 dopo il 29-04-2026: resta la convocazione per omissione, si sposta quella per fatti gravi
- Affermazione: la riforma ha **mantenuto** nell'art. 2406 il dovere del collegio di convocare l'assemblea e fare le pubblicazioni in caso di omissione o ingiustificato ritardo degli amministratori. Ha abrogato solo il secondo comma (convocazione per fatti censurabili di rilevante gravità), oggi nell'art. 2396-sexies, primo comma, riferito all'«organo di controllo».
- Fonte: codice civile, art. 2406 (testo vigente e testo fino al 28-4-2026); art. 2396-sexies, primo comma
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2406!vig=2026-01-15 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2406!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2396sexies!vig=2026-12-24
- In vigore dal / versione: testo precedente dal 1-1-2004 al 28-4-2026; testo vigente dal 29-4-2026
- Consultato: 2026-12-24
- Estratto: testo fino al 28-4-2026, secondo comma: "Il collegio sindacale può altresì, previa comunicazione al presidente del consiglio di amministrazione, convocare l'assemblea qualora nell'espletamento del suo incarico ravvisi fatti censurabili di rilevante gravità e vi sia urgente necessità di provvedere."
- Stato: confermato
- Note: completa SOC-010 e SOC-004. Per le perdite: nella s.p.a. con perdita di oltre un terzo l'art. 2446 nomina già il collegio (SOC-044); con capitale sotto il minimo si cita l'art. 2406, primo comma (SOC-046). Nella s.r.l. l'art. 2406 si applica all'organo di controllo per il rinvio dell'art. 2477 (SOC-032). Differenza da non perdere: per l'omissione degli amministratori (art. 2406) il collegio **deve** convocare; per i fatti gravi (art. 2396-sexies) **può**, previa comunicazione al presidente del consiglio.
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — aperte le due versioni dell'art. 2406. Fino al 28-4-2026: due commi, il secondo "può altresì, previa comunicazione al presidente del consiglio di amministrazione, convocare l'assemblea". Dal 29-4-2026: "il collegio sindacale deve convocare l'assemblea ed eseguire le pubblicazioni prescritte dalla legge" e "COMMA ABROGATO DAL D.LGS. 27 MARZO 2026, N. 47". Aperto anche l'art. 2396-sexies, primo comma: "può altresì convocare l'assemblea qualora nell'espletamento del suo incarico ravvisi fatti censurabili di rilevante gravità".

### SOC-058 — Codice della crisi: sospensioni degli obblighi sulle perdite
- Affermazione: gli stessi articoli sulle perdite (2446, secondo e terzo comma, 2447, 2482-bis, commi 4-6, 2482-ter) e la causa di scioglimento non si applicano: a) nella composizione negoziata, se l'imprenditore lo dichiara nell'istanza o dopo, dalla pubblicazione nel registro delle imprese fino alla conclusione delle trattative o all'archiviazione; b) dal deposito della domanda di omologazione di accordi di ristrutturazione, o dalla richiesta dell'art. 54, comma 3, fino all'omologazione; c) nel concordato preventivo, dal deposito della domanda fino all'omologazione; d) con la domanda «con riserva» dell'art. 44, dal deposito fino alla scadenza del termine fissato dal tribunale; e) nel piano di ristrutturazione soggetto a omologazione, al quale l'art. 89 si applica in quanto compatibile. Per il periodo anteriore al deposito resta fermo, nei casi b), c) e d), l'art. 2486 c.c., salvo quanto previsto dall'art. 20.
- Fonte: D.Lgs. 12 gennaio 2019, n. 14, art. 20; art. 44, comma 1-bis; art. 64, commi 1 e 2; art. 64-bis, comma 9; art. 89
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art20!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art64!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art89!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art44!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2019-01-12;14~art64bis!vig=2026-12-24
- In vigore dal / versione: art. 20 dal 15-7-2022; artt. 44, 64 e 89 dal 28-9-2024; art. 64-bis dal 28-11-2026
- Consultato: 2026-12-24
- Estratto: "Dalla data del deposito della domanda e sino all'omologazione non si applicano gli articoli 2446, commi secondo e terzo, 2447, 2482-bis, commi quarto, quinto e sesto, e 2482-ter del codice civile." (art. 89)
- Stato: confermato; una sola lettura per i casi d) ed e)
- Note: nella composizione negoziata la sospensione **non è automatica**: servono la dichiarazione e la pubblicazione; con misure protettive cessa dalla pubblicazione del provvedimento che le dichiara inefficaci o le revoca (art. 20, comma 2). Anche qui i primi commi degli artt. 2446 e 2482-bis non sono sospesi. Che l'art. 89 riguardi il concordato preventivo si ricava dalla sua collocazione e dalla Norma CNDCEC, non dal testo dell'articolo, che dice «società in crisi».
- Verifica indipendente (2026-12-24): corretta (seconda lettura, altro lettore) — riaperti gli artt. 20, 64 e 89: confermati i casi a), b) e c) ("gli effetti di cui al primo periodo decorrono dalla pubblicazione"; "Dalla data del deposito della domanda e sino all'omologazione"). Aggiunti due casi che mancavano, letti da un solo lettore: art. 44, comma 1-bis (domanda con riserva) e art. 64-bis, comma 9 (piano di ristrutturazione soggetto a omologazione).

### SOC-059 — Perdita del capitale: divieto di distribuire utili
- Affermazione: se si verifica una perdita del capitale sociale non si possono ripartire utili finché il capitale non è reintegrato o ridotto in misura corrispondente. La regola vale nella s.p.a. e nella s.r.l. e non richiede che la perdita superi un terzo.
- Fonte: codice civile, art. 2433, terzo comma; art. 2478-bis, quinto comma
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2433!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2478bis!vig=2026-12-24
- In vigore dal / versione: art. 2433 dal 1-1-2004; art. 2478-bis dal 1-1-2016 (vigenti al 24-12-2026)
- Consultato: 2026-12-24
- Estratto: "Se si verifica una perdita del capitale sociale, non può farsi luogo a ripartizione di utili fino a che il capitale non sia reintegrato o ridotto in misura corrispondente."
- Stato: confermato
- Note: estratto dall'art. 2433; l'art. 2478-bis dice «ripartizione degli utili». L'art. 6 D.L. 23/2020 non cita questi articoli tra quelli disapplicati (SOC-052). Il testo parla di perdita **del capitale sociale**: una perdita d'esercizio che le riserve assorbono non intacca il capitale (lettura, non parole della legge).
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — riaperti gli artt. 2433, terzo comma ("fino a che il capitale non sia reintegrato o ridotto in misura corrispondente"), e 2478-bis, quinto comma.

### SOC-060 — Perdite 2020-2022: orientamenti notarili e ministeriali su quali perdite contare (non concordi)
- Affermazione: sul testo riferito al 2020 due orientamenti notarili divergono. Per la massima 196 del Consiglio Notarile di Milano le perdite «emerse» sono tutte quelle risultanti dal bilancio o dalla situazione patrimoniale riferiti all'esercizio in corso alla data indicata, **anche se prodotte in esercizi precedenti**. Per l'orientamento T.A.1 dei Consigli notarili delle Tre Venezie sono **la sola perdita di quell'esercizio** (voce 21 del conto economico), al lordo delle riserve. Anche il Ministero dello sviluppo economico (lettera circolare del 29 gennaio 2021) ritiene che sembri da escludere l'applicazione alle perdite di esercizi precedenti, che restano al regime generale. I due orientamenti notarili concordano su due punti: la convocazione senza indugio dell'assemblea resta dovuta; negli anni di sospensione le perdite sospese non si contano per verificare se le perdite successive superano il terzo. Per T.A.13, se il terzo è superato solo sommando le perdite sospese, vale l'art. 6 (rinvio alla stessa scadenza finale); per T.A.5 la riduzione, quando diventa dovuta, copre tutte le perdite residue che a quella data non sono più o non sono mai state sospese: anteriori al 2020, del 2020 e successive.
- Fonte: Consiglio Notarile di Milano, Commissione società, massima n. 196; Comitato interregionale dei Consigli notarili delle Tre Venezie, orientamenti T.A.1, T.A.4, T.A.5, T.A.9 e T.A.13; Ministero dello sviluppo economico, lettera circolare 29 gennaio 2021, prot. 26890
- URL: https://www.consiglionotarilemilano.it/massime-commissione-societa/196/ ; https://www.notaitriveneto.it/orientamenti-societari/orientamenti-societari-ta/ ; https://www.mimit.gov.it/images/stories/normativa/B_-_Lettera_29_gennaio_2021_26890.pdf
- In vigore dal / versione: massima 196 (2021); orientamenti T.A. pubblicati nel 5/2021 e nel 9/2021; tutti, compresa la lettera ministeriale, scritti sul testo con la data del 31 dicembre 2020
- Consultato: 2026-12-24
- Estratto: "a prescindere da quale sia l'esercizio in cui le perdite si siano prodotte" (Milano 196) […] "il risultato economico negativo di un singolo esercizio sociale" (T.A.1) […] "Sembra da escludersi, pertanto, che la disposizione possa riguardare perdite relative ad esercizi antecedenti" (MISE) […] "nel periodo predetto il calcolo per valutare l'incidenza sul capitale non include le vecchie perdite" (Milano 196)
- Stato: confermato (è prassi, non legge); una sola lettura per la divergenza tra T.A.9 e lettera MISE e per il punto 2 di T.A.5, nelle note
- Note: è prassi notarile e ministeriale, non legge: confermato è solo che cosa dicono i testi (le parti con una sola lettura sono indicate nello Stato). Quale lettura sia corretta e se valga allo stesso modo per le perdite 2021 e 2022 resta aperto (tabella «Da verificare»): se il risultato cambia tra le due letture, scriverlo nel verbale e chiedere un parere. Capitale sotto il minimo: per T.A.9, senza delibera di rinvio né altro provvedimento (riduzione e aumento, trasformazione), opera la causa di scioglimento; per T.A.4 serve comunque un documento contabile che evidenzi le perdite, con la relazione dell'organo di controllo. Dopo la delibera di rinvio T.A.9 e Ministero **divergono**: per T.A.9 gli amministratori non possono accertare lo scioglimento, nemmeno volontariamente (resta lo scioglimento deciso dai soci); per il Ministero possono farlo in anticipo, ma solo con il consenso, implicito o esplicito, dell'assemblea, da richiamare nell'atto. T.A.5, punto 2: se il terzo è superato per la prima volta nel 2020 sommando perdite precedenti a quelle del 2020, l'obbligo di riduzione è comunque differito, salvo che le perdite successive, al netto di quelle del 2020, superino il terzo; se il terzo era già superato nel 2019, non è differito.
- Verifica indipendente (2026-12-24): corretta (seconda lettura, altro lettore) — riaperti la massima 196 e gli orientamenti T.A.: le due posizioni sono riportate con le loro parole e il record non ne sceglie una. Aggiunta la terza voce che mancava, il Ministero, che esclude le perdite di esercizi precedenti; precisato il punto sulle perdite successive con T.A.13 e T.A.5. Terza lettura (2026-12-25, altro lettore): riaperti la lettera MISE e T.A.5, T.A.9 e T.A.13. Attribuzioni confermate: "oggetto della norma sono solo le perdite emerse nell'esercizio 2020" (MISE); "la riduzione del capitale dovrà coprire tutte le perdite residue non sterilizzate a quella data (siano essi anteriori all'esercizio 2020, successive a tale esercizio o in esso emerse)" (T.A.5); "solo se sommate a quelle emerse nell'esercizio che comprende il 31 dicembre 2020" (T.A.13). Precisata la frase su T.A.5, che poteva far pensare escluse le perdite del 2020.

### SOC-061 — Art. 2426, n. 11-bis: la riserva per coperture di flussi finanziari attesi non si conta nel confronto con il capitale
- Affermazione: le riserve di patrimonio che derivano dalla valutazione al fair value di derivati usati a copertura dei **flussi finanziari attesi** di un altro strumento finanziario o di un'operazione programmata non si considerano nel computo del patrimonio netto per le finalità degli artt. 2412, 2433, 2442, 2446 e 2447 c.c. La regola vale per la riserva positiva e per quella negativa. Se positive, queste riserve non sono disponibili e non si possono usare per coprire le perdite.
- Fonte: codice civile, art. 2426, primo comma, n. 11-bis), ultimo periodo
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2426!vig=2026-12-24
- In vigore dal / versione: 1-1-2016 (versione 5, vigente al 24-12-2026; bilanci degli esercizi dal 1° gennaio 2016)
- Consultato: 2026-12-25
- Estratto: "Le riserve di patrimonio che derivano dalla valutazione al fair value di derivati utilizzati a copertura dei flussi finanziari attesi di un altro strumento finanziario o di un'operazione programmata non sono considerate nel computo del patrimonio netto per le finalità di cui agli articoli 2412, 2433, 2442, 2446 e 2447 e, se positive, non sono disponibili e non sono utilizzabili a copertura delle perdite."
- Stato: confermato (due letture: regola, elenco degli articoli, riserva positiva e negativa, articoli della s.r.l. non citati, voce di bilancio, micro-imprese); una sola lettura per l'esempio delle note
- Note: **s.r.l.: punto aperto.** L'elenco non cita gli artt. 2482-bis e 2482-ter: se la regola valga anche per la s.r.l. il testo non lo dice (tabella «Da verificare»); se il risultato cambia, fare il conto nei due modi e chiedere un parere. La riserva è la voce A.VII del passivo, «Riserva per operazioni di copertura dei flussi finanziari attesi» (art. 2424). Esempio con numeri inventati, s.p.a.: capitale 120.000, patrimonio netto 75.000 dopo una riserva di copertura negativa di 15.000. Per l'art. 2446 si conta 90.000, sopra i due terzi del capitale (80.000); contando la riserva la soglia sembrerebbe superata. Con una riserva positiva l'errore è opposto: la perdita rilevante resta nascosta. La regola riguarda solo le coperture di flussi finanziari, non tutti i derivati. Alle micro-imprese il n. 11-bis non si applica (art. 2435-ter; OIC-009). Misura di «oltre un terzo»: SOC-055.
- Verifica indipendente (2026-12-25): seconda lettura — il testo coincide con quello citato dal revisore del testo della skill, che lo aveva aperto per conto suo. Il segno della riserva si legge in due punti dello stesso numero: "direttamente ad una riserva positiva o negativa di patrimonio netto" e "e, se positive, non sono disponibili". Letti poi anche dal revisore del testo (2026-12-25): art. 2424, "VII - Riserva per operazioni di copertura dei flussi finanziari attesi"; art. 2435-ter, "Non sono applicabili le disposizioni di cui al quinto comma dell'articolo 2423 e al numero 11-bis del primo comma dell'articolo 2426".

### SOC-062 — Start-up innovative e PMI innovative: termini più lunghi per le perdite
- Affermazione: nelle start-up innovative il termine entro cui la perdita deve scendere a meno di un terzo (art. 2446, secondo comma; art. 2482-bis, quarto comma) è posticipato al **secondo** esercizio successivo. Se il capitale è sotto il minimo legale (artt. 2447 e 2482-ter), l'assemblea, convocata **senza indugio** dagli amministratori, può deliberare di rinviare le decisioni alla chiusura dell'esercizio successivo; fino a quella chiusura non opera la causa di scioglimento per riduzione o perdita del capitale. Se entro l'esercizio successivo il capitale non è tornato sopra il minimo, l'assemblea che ne approva il bilancio deve deliberare ai sensi degli artt. 2447 o 2482-ter. Lo stesso art. 26 si applica alle PMI innovative. Le due categorie sono società di capitali, anche in forma cooperativa: la regola vale quindi per s.p.a. e s.r.l.
- Fonte: D.L. 18 ottobre 2012, n. 179 (conv. L. 17 dicembre 2012, n. 221), art. 26, comma 1; artt. 25, commi 2 e 8, e 31, comma 4; D.L. 24 gennaio 2015, n. 3, art. 4, commi 1, 2, 7 e 9
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art26!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2015-01-24;3~art4!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art25!vig=2026-12-24 ; https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2012-10-18;179~art31!vig=2026-12-24
- In vigore dal / versione: D.L. 179/2012: art. 26 dal 27-3-2024, art. 25 dal 18-12-2024, art. 31 dal 28-9-2024; D.L. 3/2015: art. 4 dal 18-12-2024 (tutti vigenti al 24-12-2026)
- Consultato: 2026-12-25
- Estratto: "Nelle start-up innovative il termine entro il quale la perdita deve risultare diminuita a meno di un terzo stabilito dagli articoli 2446, comma secondo, e 2482-bis, comma quarto, del codice civile, è posticipato al secondo esercizio successivo." […] "l'assemblea convocata senza indugio dagli amministratori, in alternativa all'immediata riduzione del capitale e al contemporaneo aumento del medesimo a una cifra non inferiore al minimo legale, può deliberare di rinviare tali decisioni alla chiusura dell'esercizio successivo" […] "Alle PMI innovative si applicano gli articoli 26"
- Stato: confermato (due letture: secondo esercizio successivo, rinvio alla chiusura dell'esercizio successivo, estensione alle PMI innovative, convocazione senza indugio, scioglimento sospeso, delibera dovuta alla scadenza); una sola lettura per tipi di società, iscrizione e perdita dei requisiti
- Note: **la convocazione senza indugio resta dovuta**. Sotto il minimo lo dice il comma 1; per la perdita oltre il terzo il comma sposta solo il termine del secondo comma dell'art. 2446 e del quarto dell'art. 2482-bis e non cita i commi su convocazione, relazione e osservazioni (SOC-044, SOC-047), che quindi restano (deduzione dal testo). I termini sono **due e diversi**: due esercizi per la perdita oltre il terzo, senza bisogno di delibera; uno solo sotto il minimo, e solo se l'assemblea lo delibera. Per una perdita emersa nel 2026, con esercizio solare (calcolo): bilancio 2028, assemblea della primavera 2029; sotto il minimo bilancio 2027, assemblea della primavera 2028. Qui lo scioglimento è sospeso fino alla **chiusura** dell'esercizio, non fino all'assemblea come nell'art. 6 D.L. 23/2020 (SOC-052). Controllare che la società sia iscritta nella sezione speciale del registro delle imprese alla data che conta: la start-up deve esserlo «al fine di poter beneficiare della disciplina» (art. 25, comma 8). Se la start-up perde un requisito o raggiunge il termine massimo la disciplina cessa (art. 31, comma 4); la PMI è cancellata entro sessanta giorni dalla perdita dei requisiti (art. 4, comma 7). Il testo non dice che cosa succede a un rinvio già in corso (tabella «Da verificare»). Per la perdita oltre il terzo il ricorso al tribunale resta dovuto: l'art. 26 sposta solo il termine e non disapplica il secondo comma dell'art. 2446 né il quarto dell'art. 2482-bis, che invece l'art. 6, comma 1, D.L. 23/2020 disapplica (lettura dei testi).
- Verifica indipendente (2026-12-25): seconda lettura — i passi sul secondo esercizio successivo, sul rinvio e sulle PMI innovative coincidono con quelli citati dal revisore del testo della skill, che li aveva aperti per conto suo. Letti in più, e poi riletti anche dal revisore del testo (2026-12-25) nell'art. 26, comma 1, insieme a "convocata senza indugio": "Fino alla chiusura di tale esercizio non opera la causa di scioglimento della società per riduzione o perdita del capitale sociale"; "Se entro l'esercizio successivo il capitale non risulta reintegrato al di sopra del minimo legale, l'assemblea che approva il bilancio di tale esercizio deve deliberare ai sensi degli articoli 2447 o 2482-ter".

---

## Da verificare

| Rif. | Punto aperto | Che cosa aprire |
|---|---|---|
| SOC-001 | Art. 11 riletto in verifica: dieci commi, il comma 10 cita l'art. 2396-quinquies (portata per le società non quotate da valutare). Ricerca per parole chiave su tutti i 17 articoli fatta in verifica (nessuna conversione dei rinvii); resta la lettura integrale degli artt. 9 e 10 e della relazione illustrativa | D.Lgs. 47/2026 su Normattiva o GU n. 86 del 14-04-2026, S.O. n. 14; relazione illustrativa |
| SOC-016 | Tetto per sindaco / evento / esercizio; valori di confine; compenso non pagato | Lavori preparatori L. 35/2025; documenti CNDCEC; giurisprudenza |
| SOC-019 | Applicazione della L. 35/2025 ai fatti anteriori al 12/04/2025 | Giurisprudenza di legittimità e di merito 2025-2026 |
| SOC-020 | Estensione del tetto dell'art. 2407 al sindaco unico che svolge anche la revisione | Dottrina, documenti CNDCEC, giurisprudenza |
| SOC-033 | Atto che ha fissato le soglie 4 / 4 / 20 dal 18-6-2019 | L. 14 giugno 2019, n. 55 (conversione D.L. 32/2019) |
| SOC-034 | Rinvio dell'art. 2477 all'art. 2409 abrogato: conseguenze | Relazione illustrativa del D.Lgs. 47/2026; eventuali correttivi successivi |
| SOC-037 | Eventuale versione 2026 delle Norme CNDCEC | Pagina CNDCEC; comunicati e informative 2026 |
| — | Regole CNDCEC per il sindaco-revisore e per il sindaco unico (Linee guida 2015 in archivio) | Pagina CNDCEC "Revisione legale dei conti" |
| — | Artt. 2398 (presidenza), 2409-ter … 2409-sexies vigenti, 2428 (letti nella seconda sessione: art. 2409-septies, ISA-026; art. 2423, OIC-027) | Normattiva |
| SOC-044 | «Senza indugio»: nessun termine in giorni nella legge; termine entro cui gli amministratori consegnano la relazione all'organo di controllo | Giurisprudenza; massime notarili |
| SOC-047 | Potere del solo revisore di s.r.l. di convocare l'assemblea se gli amministratori sono inerti: il testo letto non lo prevede | Dottrina; documenti CNDCEC |
| SOC-049 | S.r.l. con capitale inferiore a 10.000 euro e s.r.l. semplificate: come opera l'art. 2482-ter, che rinvia al minimo di 10.000 euro. Il dubbio non tocca l'art. 2482-bis, che non rinvia ad alcun minimo e non fa eccezioni: oltre un terzo la convocazione senza indugio, la relazione e le osservazioni sono dovute (SOC-047) | Massime notarili; giurisprudenza |
| SOC-061 | Se l'esclusione della riserva di copertura dei flussi finanziari attesi valga anche per gli artt. 2482-bis e 2482-ter (s.r.l.), non citati dall'art. 2426, n. 11-bis | OIC 28 e OIC 32; massime notarili; giurisprudenza |
| SOC-062 | Start-up e PMI innovative: effetto della perdita dei requisiti su un rinvio già in corso | Massime notarili; circolari ministeriali; giurisprudenza |
| SOC-053, SOC-060 | Quale lettura di perdite «emerse» prevale (Milano 196: anche le precedenti; Triveneto T.A.1: solo quelle dell'esercizio) e se vale anche per 2021 e 2022; permanenza della copertura 2020 e 2021 dopo le sostituzioni di data (nessuna norma transitoria espressa) | Circolari ministeriali successive a quella del 29 gennaio 2021; giurisprudenza; documenti CNDCEC e OIC |
| SOC-055 | Misura di «oltre un terzo» nella giurisprudenza di legittimità (piste da fonti secondarie: Cass. 5740/2004, 8221/2007) | Sentenze della Corte di cassazione |
| SOC-045, SOC-048, SOC-052 | Perdite 2020-2022: se l'assemblea del quinto esercizio non riduce il capitale, l'art. 6 D.L. 23/2020 non dice se torni per amministratori, sindaci e revisore il dovere di ricorrere al tribunale | Giurisprudenza; documenti CNDCEC; massime notarili |

## Integrazioni dalla confutazione dei rilievi (2026-12-24)

Record aggiunti dopo la verifica indipendente dei rilievi di revisione. SOC-040,
SOC-042 e SOC-043 sono stati poi riletti sulla fonte da un secondo lettore
(riga «Verifica indipendente»); SOC-041 resta `da verificare`.

### SOC-040 — Art. 11 D.Lgs. 47/2026: entrata in vigore e relazioni dell'esercizio in corso
- Affermazione: il D.Lgs. 27 marzo 2026, n. 47 entra in vigore quindici giorni dopo la pubblicazione (29-04-2026), salvo quanto disposto dai commi 2-5 dell'art. 11; il comma 10 dispone che le informazioni dovute in relazione ai doveri dell'organo di controllo ai sensi dell'art. 2396-quinquies c.c. e dell'art. 149 TUF sono fornite nelle relazioni riferite all'esercizio sociale in corso al momento dell'entrata in vigore. L'art. 11 non contiene alcuna regola che applichi i nuovi articoli del codice civile ad atti anteriori.
- Fonte: D.Lgs. 27 marzo 2026, n. 47, art. 11, commi 1 e 10
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2026-03-27;47~art11
- In vigore dal / versione: 29-04-2026 (GU n. 86 del 14-04-2026, Suppl. Ordinario n. 14)
- Consultato: 2026-12-24
- Estratto: "Le informazioni di cui all'articolo 123-bis, comma 2, lettere d-ter) e d-quater), del testo unico di cui al decreto legislativo n. 58 del 1998 e quelle dovute in relazione all'espletamento dei doveri dell'organo di controllo ai sensi dell'articolo 2396-quinquies del codice civile e dell'articolo 149 del testo unico di cui al decreto legislativo n. 58 del 1998, come introdotti o modificati dal presente decreto, sono fornite nelle relazioni riferite all'esercizio sociale in corso al momento dell'entrata in vigore del presente decreto."
- Stato: confermato
- Note: comma 1 letto: "Il presente decreto entra in vigore quindici giorni dopo la sua pubblicazione nella Gazzetta Ufficiale della Repubblica italiana, salvo quanto disposto dai commi 2, 3, 4 e 5."; i commi 2-9 riguardano il TUF. L'art. 11 è stato letto per intero; gli altri sedici articoli del decreto non sono stati riletti. Portata per le società non quotate: SOC-041.
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — art. 11 riaperto con `!vig=2026-12-24` ("Testo in vigore dal: 29-4-2026") e letto per intero, commi 1-10. Comma 10: "sono fornite nelle relazioni riferite all'esercizio sociale in corso al momento dell'entrata in vigore del presente decreto". Nessun comma applica i nuovi articoli del codice civile ad atti anteriori; i commi 2-9 riguardano il TUF.

### SOC-041 — Portata dell'art. 11, c. 10, per le società non quotate; incarichi in corso
- Affermazione: non è verificato se l'art. 11, c. 10, D.Lgs. 47/2026 (relazioni riferite all'esercizio in corso al 29-04-2026) si applichi anche alle società non quotate, né se i nuovi articoli regolino gli incarichi in corso al 29-04-2026.
- Fonte: D.Lgs. 27 marzo 2026, n. 47, art. 11, comma 10 (testo in SOC-040); relazione illustrativa non aperta
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2026-03-27;47~art11
- In vigore dal / versione: 29-04-2026
- Consultato: 2026-12-24
- Estratto: nessuno (il comma unisce l'art. 2396-quinquies c.c. ad articoli del TUF e non dice se riguardi anche le società non quotate)
- Stato: da verificare
- Note: per una relazione riferita all'esercizio in corso al 29-04-2026 non scegliere: scrivere quale numerazione si usa e che il punto è aperto.

### SOC-042 — Art. 2403 c.c. nel testo in vigore fino al 28-04-2026
- Affermazione: fino al 28-04-2026 l'art. 2403 ("Doveri del collegio sindacale") prevedeva la vigilanza su legge e statuto, sui principi di corretta amministrazione e in particolare sull'adeguatezza dell'assetto organizzativo, amministrativo e contabile e sul suo concreto funzionamento. Non nominava il sistema di controllo interno e di gestione dei rischi, che compare espressamente solo nel nuovo art. 2396-quinquies.
- Fonte: codice civile, art. 2403, versione vigente al 2026-01-15
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2403!vig=2026-01-15
- In vigore dal / versione: testo in vigore dal 1-1-2004 al 28-4-2026
- Consultato: 2026-12-24
- Estratto: "Il collegio sindacale vigila sull'osservanza della legge e dello statuto, sul rispetto dei principi di corretta amministrazione ed in particolare sull'adeguatezza dell'assetto organizzativo, amministrativo e contabile adottato dalla società e sul suo concreto funzionamento. Esercita inoltre il controllo contabile nel caso previsto dall'articolo 2409-bis, terzo comma."
- Stato: confermato
- Note: se prima del 29-04-2026 controllo interno e gestione dei rischi fossero già compresi nell'«assetto organizzativo» è questione interpretativa non verificata: per un fatto anteriore alla riforma non affermarlo né negarlo.
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — art. 2403 riaperto con `!vig=2026-04-28`, ultimo giorno di vigenza ("Testo in vigore dal: 1-1-2004 al: 28-4-2026"): "sull'adeguatezza dell'assetto organizzativo, amministrativo e contabile adottato dalla società e sul suo concreto funzionamento". Il controllo interno e la gestione dei rischi non sono nominati.

### SOC-043 — Art. 2404 c.c. nel testo in vigore fino al 28-04-2026
- Affermazione: fino al 28-04-2026 l'art. 2404 ("Riunioni e deliberazioni del collegio") conteneva sia la riunione almeno ogni novanta giorni sia la decadenza del sindaco che, senza giustificato motivo, non partecipa durante un esercizio sociale a due riunioni del collegio, oltre all'obbligo del verbale.
- Fonte: codice civile, art. 2404, versione vigente al 2026-01-15
- URL: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1942-03-16;262:2~art2404!vig=2026-01-15
- In vigore dal / versione: testo in vigore dal 1-1-2004 al 28-4-2026
- Consultato: 2026-12-24
- Estratto: "Il collegio sindacale deve riunirsi almeno ogni novanta giorni. […] Il sindaco che, senza giustificato motivo, non partecipa durante un esercizio sociale a due riunioni del collegio decade dall'ufficio."
- Stato: confermato
- Note: "[…]" sostituisce il secondo comma, letto in seconda lettura: "La riunione può svolgersi, se lo statuto lo consente indicandone le modalità, anche con mezzi di telecomunicazione." Dopo il 28-04-2026 citare «art. 2404» per i novanta giorni è una citazione sbagliata (SOC-006).
- Verifica indipendente (2026-12-24): confermata (seconda lettura, altro lettore) — art. 2404 riaperto con `!vig=2026-04-28` ("Testo in vigore dal: 1-1-2004 al: 28-4-2026"): "deve riunirsi almeno ogni novanta giorni"; "non partecipa durante un esercizio sociale a due riunioni del collegio decade dall'ufficio"; "Delle riunioni del collegio deve redigersi verbale".
