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

Soglie di indagine (da concordare in `piano-revisione.md`):

- variazione assoluta > materialità di performance;
- variazione % > 10–15% su voci significative;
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

## 6. Journal entry testing

Obiettivi: frode, override, errori di chiusura.

Seleziona scritture per:

- importo tondo o appena sotto soglia;
- data fuori orario/festivi;
- utenti con privilegi elevati;
- descrizioni generiche ("giroconto", "rettifica", "altro");
- reverse e repost;
- conti insoliti;
- parti correlate.

Per ogni scrittura: documento, autorizzazione, giustificazione, impatto.
Non è una prova di frode: è un test di anomalia.

---

## 7. Benford e pattern

Usa quando la popolazione è numerosa e adatta (importi eterogenei, più ordini
di grandezza). Non applicarlo a totali, percentuali, codici o dati con range
stretto. Prendi solo importi elementari sopra una soglia di significatività
concordata e dichiarata; escludi subtotali e righe calcolate.

### 7.1 Prima cifra

Attesi, `P(d) = log10(1 + 1/d)`:

| d | P(d) |
|---|---|
| 1 | 30,1% |
| 2 | 17,6% |
| 3 | 12,5% |
| 4 | 9,7% |
| 5 | 7,9% |
| 6 | 6,7% |
| 7 | 5,8% |
| 8 | 5,1% |
| 9 | 4,6% |

Calcoli:

```
f_att(d) = P(d) × n
χ² = Σ (f_obs(d) − f_att(d))² / f_att(d)
Z(d) = (f_obs(d) − f_att(d)) / sqrt(n × P(d) × (1 − P(d)))
```

Soglie indicative:

- χ²(8) ≈ 20,09 a p = 0,01; ≈ 15,51 a p = 0,05.
- |Z| > 2,5 → cifra anomala.
- **Flag** se χ² supera la soglia **oppure** almeno due cifre hanno |Z| > 2,5.
- Popolazione minima consigliata: 100–300 importi; sotto, conclusioni prudenti
  [fonte: da verificare].

**Condizioni di applicabilità (regola dura).** Dichiara sempre la numerosità
`n` della popolazione e come è stata costruita. Se le condizioni non sono
soddisfatte (popolazione piccola, importi su pochi ordini di grandezza,
valori con minimi o massimi imposti, prezzi fissi) **non eseguire il test e
non interpretarlo**: scrivi «test non applicabile: n = …, motivo …» e usa
altri controlli. Lo stesso vale per i test sulle cifre di §7.2. Soglie di χ²,
di Z e di numerosità sono in attesa del registro delle analitiche
[fonte: da verificare].

### 7.2 Pattern complementari

| Pattern | Come si rileva | Cosa suggerisce |
|---|---|---|
| Round-number bias | % importi con finale `000`/`,00` | arrotondamenti fittizi, soglie |
| Duplicati | importi+data+descrizione identici | copia/incolla, doppio pagamento |
| Terminal digit | distribuzione ultima cifra | prezzi manipolati, arrotondamenti |
| Threshold clustering | picchi appena sotto soglie | aggiramento autorizzazioni |
| Weekend/festivi | date di registrazione | scritture di comodo |
| Numerazione | gap o duplicati | fatture mancanti |

Ogni anomalia: popolazione, numerosità, valore, fonte, spiegazione richiesta.
**Non accusare.** Scrivi "pattern anomalo, raccomandata verifica manuale".

### 7.3 Output CSV

```csv
test,popolazione,n,valore,soglia,esito,fonte
benford_prima_cifra,importi_mastri,420,chi2=18.4,20.09,ok,D-012
round_number,importi_mastri,420,0.63,0.60,flag,D-012
```

---

## 8. Cut-off

- ricavi: fatture emesse dopo la chiusura, merce spedita non fatturata, resi;
- acquisti: fatture ricevute dopo, merce ricevuta non fatturata;
- cassa/banche: valuta e data di registrazione;
- personale: competenze, premi, ferie;
- imposte: competenza dell'esercizio.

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
- Benford: χ² ..., esito ...
- Pattern: ...
- Findings aperti: F-...
- Conclusione: soddisfacente / con eccezioni / non soddisfacente
- Verdetto: OK / WARNING / BLOCCANTE — azione consigliata: ...
```

`BLOCCANTE` = uno scarto di quadratura non spiegato o un'area non
verificabile: non si passa alla relazione finché resta aperto.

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

La base di legge della quadratura (attivo = passivo e netto; utile del conto
economico = utile dello stato patrimoniale) non è stata letta nel registro
[fonte: da verificare]: il controllo aritmetico di §1 si esegue comunque.
