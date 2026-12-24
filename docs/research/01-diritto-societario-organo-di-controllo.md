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
| — | Artt. 2398 (presidenza), 2409-ter … 2409-septies vigenti, 2428, 2423 | Normattiva |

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
