# Registro normativo di serie

Indice dei registri distribuiti con la skill. I record non si modificano a
mano: si correggono con una nuova verifica sulla fonte ufficiale (procedura
in `core/12-normativa-aggiornamento.md`).

## Registri

| File | Ambito | Record | Consultato | Stato della verifica |
|---|---|---|---|---|
| [01-diritto-societario-organo-di-controllo.md](01-diritto-societario-organo-di-controllo.md) | Codice civile: organo di controllo di s.p.a. e s.r.l. non quotate, responsabilità dei sindaci, termini di bilancio, soglie dell'art. 2477, perdite che intaccano il capitale (comprese quelle 2020-2022), Norme di comportamento CNDCEC | SOC-001 … SOC-062 | 2026-12-24 | due lettori: 60 `confermato` (uno corretto in verifica: SOC-001; SOC-040, SOC-042 e SOC-043 aggiunti dopo la confutazione dei rilievi e riletti; SOC-055, SOC-056 e SOC-060 sono prassi, non legge; una sola lettura per parti di SOC-051, SOC-053, SOC-056, SOC-058, SOC-060, SOC-061 e SOC-062, indicate nei record), 2 `da verificare` (SOC-034, SOC-041) |
| [02-principi-di-revisione.md](02-principi-di-revisione.md) | D.Lgs. 39/2010 (principi, incarico, relazione, indipendenza, qualità), attestazione di sostenibilità e calendario CSRD, principi IAASB rivisti, guida CNDCEC | ISA-001 … ISA-027 | 2026-12-24 | due lettori: 23 `confermato`; 4 `da verificare` (ISA-018 … ISA-021: sito MEF/RGS non raggiungibile, versioni ISA Italia in vigore e adozione italiana dei principi rivisti **non verificate**) |
| [03-oic-e-bilancio.md](03-oic-e-bilancio.md) | Soglie di abbreviato, micro e consolidato; esoneri; OIC 34; emendamenti e documenti interpretativi 2022-2026; norme generali sugli schemi; principi di redazione e criteri di valutazione; TFR; momento IVA e fattura (articoli del 2026 e testo unico dal 1° gennaio 2027) | OIC-001 … OIC-044 | 2026-12-24 | due lettori: 40 `confermato` (cinque corretti in verifica nella seconda sessione: OIC-027, OIC-031, OIC-032, OIC-042, OIC-043; una sola lettura per il termine della fattura trimestrale degli autotrasportatori in OIC-042 e per le rubriche degli artt. 149 e 150 in OIC-043); 4 `da verificare` (OIC-004 decorrenza delle soglie in Italia, OIC-018, OIC-020, OIC-022) |
| [05-verifiche-fiscali-previdenziali.md](05-verifiche-fiscali-previdenziali.md) | Versamenti F24, saldo e acconti IRES e IRAP, rinvii per sabato, festivi e agosto, IVA periodica e comunicazioni, INAIL, sanzioni e ravvedimento (regole del 2026 e testo unico dal 1° gennaio 2027), soglie penali degli omessi versamenti, dichiarazioni, scritture contabili | TAX-001 … TAX-029 | 2026-12-24 | due lettori; nessun record `da verificare`; TAX-028 e TAX-029 aggiunti dopo la seconda revisione e riletti; una sola lettura per la proroga 2026 del saldo (note di TAX-028) e per le condizioni sull'adesione nel ravvedimento (TAX-014); tre regole vigenti solo nelle note di aggiornamento di Normattiva (TAX-006, TAX-010, TAX-026) |
| [08-altre-giurisdizioni.md](08-altre-giurisdizioni.md) | Soglie e obbligo di revisione: direttiva contabile UE, Germania, Regno Unito, Svizzera, Spagna; Francia e USA | GIU-001 … GIU-012 | 2026-12-24 | due lettori; `da verificare`: GIU-010 (Francia), GIU-012 (USA) |
| [06-audit-analytics.md](06-audit-analytics.md) | Legge di Benford e test sulle cifre, campionamento, test sulle scritture, significatività, analisi comparativa, conferme esterne | ANA-001 … ANA-024 | 2026-12-24 | due lettori; `da verificare`: ANA-001 (classi MAD attribuite a Nigrini: solo fonti secondarie), ANA-008, ANA-009 (la vecchia regola Benford della skill non ha fonte) |
| [07-ai-nella-professione.md](07-ai-nella-professione.md) | L. 132/2025 art. 13, date del regolamento UE sull'IA, guide delle autorità di vigilanza, evidenze pubblicate sugli errori dei modelli linguistici, regole pratiche | AI-001 … AI-018 | 2026-12-24 | due lettori; `da verificare`: AI-007 (Garante, segreto professionale, CNDCEC), AI-010, AI-017 |
| [04-codice-della-crisi.md](04-codice-della-crisi.md) | Art. 2086 c.c. e D.Lgs. 14/2019: assetti adeguati, segnali, segnalazioni, composizione negoziata | CCII-001 … CCII-027 | 2026-12-24 | due lettori: 23 `confermato`, 2 `da verificare` (CCII-018, CCII-023); aggiunti dopo la confutazione dei rilievi: CCII-026, CCII-027 (`da verificare`) |

Tutti gli otto registri sono pubblicati. L'elenco di ciò che nella skill
resta da verificare, con file e riga, è in
[DA-VERIFICARE.md](DA-VERIFICARE.md): è generato (`npm run bundle`) e un test
controlla che sia allineato ai marcatori.

## Stati

- `confermato`: testo letto sulla fonte primaria dal ricercatore e riletto
  da un verificatore indipendente (riga «Verifica indipendente» del record).
- `confermato in verifica (una sola lettura)`: letto sulla fonte primaria da
  un solo lettore.
- `da verificare`: non letto su fonte primaria, oppure testo confermato ma
  conseguenza giuridica aperta.

## Da sapere prima di citare

- Il D.Lgs. 27 marzo 2026, n. 47, in vigore dal 29-04-2026, ha spostato le
  norme del codice civile sull'organo di controllo (SOC-001 … SOC-008,
  SOC-012, SOC-021 … SOC-023). La numerazione si sceglie per data del fatto o
  del documento: vedi `core/11-organo-di-controllo.md` §0.
- Punti aperti dichiarati: SOC-034 (rinvio dell'art. 2477 a un articolo
  abrogato), CCII-018 (rinvio dell'art. 25-octies CCII al vecchio art. 2403),
  CCII-023 (storia degli indici di allerta), ISA-018 … ISA-021 (ISA Italia in
  vigore e adozione dei principi IAASB rivisti: controllare le determine
  MEF/RGS), OIC-004 (esercizio di decorrenza delle nuove soglie), OIC-018,
  OIC-020, OIC-022, più le tabelle «Da verificare» in fondo a ciascun
  registro.
- Il registro riporta il testo vigente alla data di consultazione; il
  contenuto delle versioni anteriori non è stato riletto.

## Come riverificare

1. Apri il record e segui il suo URL: ogni registro ha in testa la sezione
   «Come riverificare» con gli indirizzi Normattiva e i parametri usati.
2. Leggi l'articolo intero nella versione vigente («Testo in vigore dal») e
   confrontalo con «Affermazione» ed «Estratto».
3. Se coincide: nel registro dell'incarico annota la data del nuovo controllo.
   Se non coincide: non correggere il record nel tuo workspace; registra la
   differenza nel registro dell'incarico e segnalala ai manutentori con ID,
   fonte e data.
4. Età massima di un controllo: `core/12-normativa-aggiornamento.md` §5.
   Dopo una riforma tutti i numeri di articolo si ricontrollano.
