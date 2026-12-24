# 05 — Carte di lavoro

La carta di lavoro è la prova che una procedura è stata pianificata, eseguita e
conclusa. Deve bastare a un revisore indipendente per capire cosa hai fatto e
perché.

Formato: Markdown per il lavoro, HTML self-contained per la stampa.

---

## 1. Struttura obbligatoria

```markdown
---
id: CL-004
entity: Casa di Riposo Esempio
period: 2025
area: Ricavi
assertions: [occorrenza, cut-off]
risk: R-001
status: bozza            # bozza | in revisione | conclusa | bloccata
prepared_by: agente
prepared_at: 2026-11-16
reviewed_by:
reviewed_at:
sources: [D-003, D-007]
---

# CL-004 — Test cut-off ricavi

## 1. Obiettivo
Verificare che i ricavi 2025 siano registrati nel periodo di competenza.

## 2. Perimetro e assertioni
- Periodo: 01/01/2025–31/12/2025
- Assertioni: occorrenza, cut-off
- Rischio collegato: R-001
- Controllo collegato: C-001

## 3. Fonti
| ID | Documento | Pagina/sezione |
|---|---|---|
| D-003 | Bilancio 2025 | p. 12, 18 |
| D-007 | Registro fatture dicembre | righe 1–420 |

## 4. Procedura
1. ...
2. ...
3. ...

## 5. Campione
- Popolazione:
- Metodo:
- Dimensione:
- Criteri:
- Elenco:

## 6. Risultati
| Test | Atteso | Rilevato | Esito |
|---|---|---|---|
| ... | ... | ... | OK / eccezione |

## 7. Eccezioni
| # | Descrizione | Importo | Fonte | Impatto | Finding |
|---|---|---|---|---|---|
| 1 | ... | ... | ... | ... | F-002 |

## 8. Conclusione
- Esito: soddisfacente / con eccezioni / non soddisfacente
- Motivazione:
- Impatto sulla relazione:
- Follow-up:

## 9. Sign-off
- Preparato da: agente, 2026-11-16
- Revisionato da:
- Conferma utente: sì/no, data
```

Campi minimi: ID, ente, periodo, area, assertioni, rischio, fonti, procedura,
risultati, eccezioni, conclusione, stato, firme.

---

## 2. Ciclo di vita

| Stato | Significato | Transizione |
|---|---|---|
| `bozza` | impostata, non eseguita | dopo pianificazione |
| `in revisione` | eseguita, da verificare | dopo risultati |
| `conclusa` | verificata e confermata | dopo gate utente/reviewer |
| `bloccata` | manca una fonte o una decisione | quando il gap è critico |

Regole:

- Non passare a `conclusa` senza aver letto i risultati e le eccezioni.
- Una carta `conclusa` non si modifica: si aggiunge una nota datata.
- Se cambia la conclusione, crea una nuova versione e registra `supersede`.

---

## 3. Evidenze

Tipi ammessi:

- documento con pagina/sezione;
- tabella o CSV prodotto;
- calcolo ricalcolato (mostra formula e input);
- conferma esterna (data, mittente, contenuto);
- osservazione fisica (data, luogo, presenti);
- dichiarazione della direzione (data, firmatario);
- analitica (periodo, dati, spiegazione).

Per ogni evidenza: ID fonte, cosa prova, limiti. "Ho visto il file" non è
un'evidenza sufficiente: serve cosa contiene e perché è rilevante.

---

## 4. Campionamento

Zero dipendenze: il campione si documenta, non si genera con librerie.

Metodi:

- **Casuale semplice:** elenca la popolazione, assegna numeri, estrai con un
  metodo dichiarato (anche sorteggio manuale registrato).
- **Sistematico:** intervallo = popolazione / dimensione, punto di partenza
  dichiarato.
- **Mirato:** seleziona items per rischio, importo, anomalia, related party.
- **Tutti:** per popolazioni piccole o aree critiche.

Documenta sempre: popolazione, dimensione, metodo, criteri, risultato,
proiezione (se applicabile). Non dichiarare un campione statistico se non lo è.

Regole dal principio (ISA 530, Handbook IAASB 2013; numerazione ISA Italia
non verificata):

- è **campionamento** solo se tutte le unità possono essere selezionate; è
  **statistico** solo con selezione casuale e valutazione probabilistica dei
  risultati (par. 5). Una selezione mirata non è campionamento e non consente
  proiezioni sulla popolazione [fonte: ANA-010];
- la dimensione deve ridurre il rischio di campionamento a un livello
  accettabilmente basso (par. 7–8); **il principio non fissa numeri minimi**:
  ogni tabella con numeri di elementi è prassi o metodologia, e va chiamata
  così [fonte: ANA-011];
- la dimensione cresce con il rischio valutato, la sicurezza desiderata e
  l'errore atteso; diminuisce con altre procedure sulla stessa asserzione,
  con un errore tollerabile più alto e con la stratificazione (Appendice 3)
  [fonte: ANA-012];
- l'errore tollerabile deriva dalla significatività operativa, non da quella
  complessiva (par. A3) [fonte: ANA-013];
- nelle verifiche di dettaglio gli errori del campione si **proiettano**
  sulla popolazione; se errore proiettato più errore anomalo supera l'errore
  tollerabile, il campione non regge la conclusione (par. 14, A22)
  [fonte: ANA-014];
- la selezione accidentale non è appropriata nel campionamento statistico;
  per il campionamento per unità monetarie il principio non dà formule: ogni
  fattore numerico usato è «metodologia, fonte non verificata»
  [fonte: ANA-015].

---

## 5. Revisione interna

Prima di chiudere:

1. **Aderenza:** la procedura risponde al rischio e all'assertion?
2. **Calcolo:** i totali sono ricalcolati? Le formule sono visibili?
3. **Fonti:** ogni numero ha una fonte? Le pagine sono corrette?
4. **Eccezioni:** tutte valutate? Hanno un finding o una spiegazione?
5. **Conclusione:** coerente con i risultati? Non più ampia delle evidenze?
6. **Coerenza:** la Wiki e la relazione dicono la stessa cosa?

Se un punto fallisce, torna in `bozza`/`in revisione` e correggi.

---

## 6. Conferma utente

Messaggio standard:

> "Ho chiuso la carta CL-004 (cut-off ricavi). Risultato: 3 eccezioni per
> € 12.400, tutte spiegate tranne una da € 4.100. Ho aperto il finding F-002.
> Confermi la conclusione 'con eccezioni' o vuoi che approfondisca?"

Solo dopo `sì` la carta passa a `conclusa`.

---

## 7. Export HTML

Per la stampa usa `templates/output/carta-lavoro.html`:

- sostituisci i segnaposto `{{...}}`;
- mantieni il CSS `@media print` incorporato;
- verifica che le tabelle non si spezzino male e che l'header si ripeta;
- salva in `output/CL-004.html` (nome libero, ID dentro il documento).

Non serve Word. Il browser stampa in PDF con "Stampa → Salva come PDF".

---

## 8. Errori tipici

- Carta senza obiettivo o senza assertion.
- Procedura copiata da un'altra area.
- Risultati senza importi o senza fonte.
- Eccezioni non quantificate.
- Conclusione "OK" con eccezioni aperte.
- Sign-off mancante.
- Carta chiusa senza conferma.

---

## 9. Rilievi: cosa entra in tabella e con quale severità

Regole generali, valide per carte di lavoro, verbali e relazioni.

### 9.1 Severità per criteri dichiarati, non a istinto

Prima di classificare, **dichiara il parametro di riferimento** (es.
materialità del piano, oppure una percentuale motivata di attivo, patrimonio
netto, ricavi o risultato) e scrivilo nel documento. Il principio non
prescrive percentuali: quelle che cita sono esempi (ISA 320, par. A7)
[fonte: ANA-019]. Intervalli **di prassi** (manuale CNDCEC, che li attribuisce
alla Guida IFAC; non soglie di sicurezza): risultato operativo o ante imposte
3%–7%; ricavi o costi 1%–3%; totale attivo 1%–3%; patrimonio netto 3%–5%
[fonte: ANA-020]; significatività operativa tra il 60% e l'85% di quella
complessiva [fonte: ANA-021]. Scrivi «prassi» accanto alla percentuale
scelta e il motivo della scelta. Poi valuta tre cose:

| Criterio | Domanda |
|---|---|
| Importo | quanto pesa rispetto al parametro dichiarato? |
| Natura | è un'irregolarità fiscale o contributiva, la violazione di un dovere di legge o di statuto, un indicatore di frode, un fatto che tocca la continuità? |
| Pervasività | è un caso isolato o il sintomo di qualcosa di sistematico (ripetuto, più conti, più periodi, controllo che non funziona)? |

| Severità | Quando |
|---|---|
| `alta` | importo rilevante rispetto al parametro, **oppure** natura grave a prescindere dall'importo (indicatore di frode, omesso versamento fiscale o contributivo, violazione di un dovere di legge, segnale di crisi), **oppure** errore pervasivo |
| `media` | importo non trascurabile ma sotto il parametro, o debolezza di controllo che può produrre errori rilevanti, senza gli elementi di gravità sopra |
| `bassa` | importo trascurabile, isolato, senza implicazioni di natura; errori formali |

Un piccolo addebito bancario non contabilizzato è `bassa`, salvo che riveli
qualcosa di sistematico. Le scale più fini della skill si raccordano così:
`critico` è un `alta` che incide sul giudizio; `osservazione` sta sotto
`bassa`. Per ogni rilievo scrivi in una riga **perché** ha quella severità.

### 9.2 Solo eccezioni provate

- La tabella dei rilievi contiene **solo eccezioni sostenute dai documenti**
  esaminati, con importo, fonte e criterio violato.
- Ciò che **non è ancora scaduto** alla data di riferimento non è un rilievo:
  va annotato come scadenza da seguire.
- Ciò che **non si è potuto verificare** perché manca un documento non è un
  rilievo con importo: va in «documenti richiesti» e in «aree su cui non è
  stato possibile concludere».

### 9.3 Documenti mancanti

Richiedi il documento, **non concludere** su quell'area e non scrivere frasi
rassicuranti altrove nel report («regolare salvo…», «nel complesso
corretto»). Un'area non verificata resta non verificata in ogni sezione,
sintesi compresa.

### 9.4 Importi mancanti ma stimabili

Se un importo manca ma si può ricavare dai documenti con un metodo esplicito,
dai la **stima, etichettata come stima**, con il calcolo e i dati usati
(«stima: 3 mensilità × canone 1.200 = 3.600; fonte D-007»). Senza metodo
dichiarabile: `N.d.`.

### 9.5 Due mandati, due elenchi

Se l'organo ha vigilanza e revisione, i rilievi restano distinguibili: due
elenchi o una colonna «funzione» (`vigilanza` / `revisione`). Lo stesso
fatto può generare due rilievi con conseguenze diverse.
