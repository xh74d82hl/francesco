#!/usr/bin/env node
// Blind evaluation generator for the Francesco skill.
// Builds synthetic companies from a double-entry ledger, derives every document
// from it, then injects known defects and records them in a separate answer key.
// Zero dependencies. Usage:
//   node eval/generate.mjs --round 1 --out <dir> [--selfcheck]
// Output: <dir>/round<N>/cases/<slug>/...  and  <dir>/round<N>/keys/...
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const arg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const ROUND = Number(arg('--round', '1'));
const OUT = arg('--out', null);
const SELF = args.includes('--selfcheck');
export const SEEDS = { 1: 20261224, 2: 20261231 };

function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const c = x => Math.round(x * 100);
const csv = v => (v / 100).toFixed(2);
const it = v => { const s = (Math.abs(v) / 100).toFixed(2).split('.'); return (v < 0 ? '-' : '') + s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + s[1]; };
const pad = x => String(x).padStart(2, '0');
const itd = d => d ? d.split('-').reverse().join('/') : '';
const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);

const ACC = {
  1010: ['Cassa contanti', 'A'], 1020: ['Banca c/c ordinario', 'A'], 1100: ['Crediti verso clienti', 'A'], 1150: ['IVA a credito', 'A'],
  1190: ['Crediti diversi', 'A'], 1200: ['Rimanenze di merci', 'A'], 1300: ['Impianti e macchinari', 'A'], 1310: ['Fondo ammortamento impianti e macchinari', 'A'],
  2000: ['Capitale sociale', 'E'], 2010: ['Riserva legale', 'E'], 2020: ['Utili (perdite) portati a nuovo', 'E'], 2030: ['Versamenti soci in conto capitale', 'E'],
  2100: ['Debiti verso fornitori', 'L'], 2200: ['Mutuo bancario', 'L'], 2300: ['IVA a debito', 'L'], 2310: ['Erario c/liquidazione IVA', 'L'],
  2320: ['Erario c/ritenute lavoro dipendente', 'L'], 2330: ['Debiti verso INPS', 'L'], 2340: ['Dipendenti c/retribuzioni', 'L'], 2400: ['Fondo TFR', 'L'], 2500: ['Debiti tributari per imposte', 'L'],
  4000: ['Ricavi delle vendite', 'R'], 4900: ['Altri ricavi e proventi', 'R'], 5000: ['Acquisti di materie e merci', 'C'], 5100: ['Costi per servizi', 'C'],
  5200: ['Salari e stipendi', 'C'], 5210: ['Oneri sociali', 'C'], 5220: ['Accantonamento TFR', 'C'], 5300: ['Ammortamento impianti e macchinari', 'C'],
  5400: ['Oneri diversi di gestione', 'C'], 5500: ['Interessi passivi su mutui', 'C'], 5900: ['Imposte sul reddito', 'C'],
};
const CLIENTS = ['Cliente Alfa Fittizio S.r.l.', 'Cliente Beta Fittizio S.p.A.', 'Cliente Gamma Fittizio S.r.l.', 'Cliente Delta Fittizio S.n.c.', 'Cliente Epsilon Fittizio S.r.l.'];
const SUPPL = ['Fornitore Uno Fittizio S.r.l.', 'Fornitore Due Fittizio S.p.A.', 'Fornitore Tre Fittizio S.r.l.', 'Fornitore Quattro Fittizio S.a.s.'];

// ---------------------------------------------------------------- ledger
function ledger(cfg) {
  const R = rng(cfg.seed), ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const Y = cfg.year, S = cfg.scale || 1, K = cfg.salesK || 1, P = cfg.pre || {};
  const dt = (m, d, y = Y) => `${y}-${pad(m)}-${pad(d)}`;
  const dim = m => new Date(Date.UTC(Y, m, 0)).getUTCDate();
  const due16 = m => { let d = m === 8 ? 20 : 16; const wd = new Date(Date.UTC(Y, m - 1, d)).getUTCDay(); if (wd === 6) d += 2; else if (wd === 0) d += 1; return dt(m, d); };
  const E = [], bal = {}, info = {};
  const post = (date, desc, lines, meta = {}) => {
    lines = lines.filter(l => l[1] !== 0);
    if (lines.reduce((a, l) => a + l[1], 0) !== 0) throw new Error('unbalanced: ' + desc);
    for (const [a, v] of lines) bal[a] = (bal[a] || 0) + v;
    E.push({ n: E.length + 1, date, desc, lines, meta });
  };
  const payBase = c(18000 * S);
  const rate = cfg.depRate ?? 0.10, ratePrev = cfg.depRatePrev ?? 0.10;
  // opening balances
  const openInv = [1, 2, 3].map(i => ({ no: `${240 + i}/${Y - 1}`, gross: c(ri(14000, 26000) * S * K * 1.22) + ri(0, 99), cli: CLIENTS[ri(0, 4)] }));
  const openSup = [1, 2].map(i => ({ no: `${880 + i}/${Y - 1}`, gross: c(ri(9000, 15000) * S * 1.22) + ri(0, 99), sup: SUPPL[ri(0, 3)] }));
  const rit0 = Math.round(payBase * 0.21), inps0 = Math.round(payBase * 0.3919), iva0 = c(ri(5000, 8000) * S) + ri(0, 99);
  const cost0 = c(400000 * S), fondo0 = c(160000 * S), mutuo0 = c(120000 * S), tfr0 = c(45000 * S), rim = c(60000 * S), cassa0 = c(1200);
  // prior-year income statement (synthetic, coherent with opening equity)
  const pv = {};
  pv.A1 = c(ri(690, 715) * 1000 * S * K) + ri(0, 99); pv.A5 = 0;
  pv.B6 = c(ri(135, 145) * 1000 * S) + ri(0, 99); pv.B7 = c(ri(140, 148) * 1000 * S) + ri(0, 99);
  pv.B9a = payBase * 12 - c(ri(2, 6) * 1000 * S); pv.B9b = Math.round(pv.B9a * 0.30); pv.B9c = Math.round(pv.B9a / 13.5);
  pv.B10 = Math.round(cost0 * ratePrev); pv.B14 = c(ri(500, 700)); pv.C17 = c(ri(5200, 5600) * S);
  const pre0 = pv.A1 - pv.B6 - pv.B7 - pv.B9a - pv.B9b - pv.B9c - pv.B10 - pv.B14 - pv.C17;
  pv.T = pre0 > 0 ? Math.round(pre0 * 0.279) : 0; pv.U = pre0 - pv.T;
  const tax0 = pv.T;
  const cap = c(cfg.capital), ris = c(cfg.reserve ?? cfg.capital * 0.2), ret = c(cfg.retained ?? 150000 * S);
  const liab = openSup.reduce((a, x) => a + x.gross, 0) + mutuo0 + rit0 + inps0 + iva0 + tfr0 + tax0;
  const otherAssets = cassa0 + openInv.reduce((a, x) => a + x.gross, 0) + rim + cost0 - fondo0;
  const bank0 = liab + cap + ris + ret - otherAssets;
  if (bank0 < 0) throw new Error('opening bank negative ' + cfg.slug);
  post(dt(1, 1), `Apertura dei conti al 01/01/${Y}`, [[1010, cassa0], [1020, bank0], [1100, openInv.reduce((a, x) => a + x.gross, 0)], [1200, rim], [1300, cost0], [1310, -fondo0],
    [2000, -cap], [2010, -ris], [2020, -ret], [2100, -openSup.reduce((a, x) => a + x.gross, 0)], [2200, -mutuo0], [2310, -iva0], [2320, -rit0], [2330, -inps0], [2400, -tfr0], [2500, -tax0]], { opening: true });
  const opening = { ...bal };

  const ev = []; const add = (date, fn) => ev.push([date, fn]);
  const iva = {}, payroll = { 0: { rit: rit0, inps: inps0 } };
  let invNo = 1, supNo = 1, grossYear = 0, creditCarry = 0, newAssets = 0;
  let prevInv = openInv, prevSup = openSup;
  for (let m = 1; m <= 12; m++) {
    const days = [5, 14, 23];
    prevInv.forEach((iv, i) => add(dt(m, days[i] + 1), d => post(d, `Incasso fattura n. ${iv.no} - ${iv.cli}`, [[1020, iv.gross], [1100, -iv.gross]])));
    const curInv = [];
    days.forEach(d0 => {
      const net = c(ri(14000, 26000) * S * K) + ri(0, 99), vat = Math.round(net * 0.22), no = `${invNo++}/${Y}`, cli = CLIENTS[ri(0, 4)];
      curInv.push({ no, gross: net + vat, cli });
      add(dt(m, d0), d => post(d, `Fattura di vendita n. ${no} - ${cli}`, [[1100, net + vat], [4000, -net], [2300, -vat]]));
    });
    prevSup.forEach((s, i) => {
      if (s.paidEarly) return;
      add(dt(m, [10, 22][i]), d => post(d, `Bonifico a ${s.sup} - saldo fattura n. ${s.no}`, [[2100, s.gross], [1020, -s.gross]]));
      if (P.dup === m && i === 0) add(dt(m, 13), d => { post(d, `Bonifico a ${s.sup} - saldo fattura n. ${s.no}`, [[2100, s.gross], [1020, -s.gross]], { offStatement: true }); info.dup = { n: E.length, date: d, amt: s.gross, no: s.no }; });
    });
    const curSup = [];
    [8, 20].forEach((d0, i) => {
      const net = c(ri(9000, 15000) * S) + ri(0, 99), vat = Math.round(net * 0.22), no = `${supNo++ + 100}/${Y}`, sup = SUPPL[ri(0, 3)], acct = i ? 5100 : 5000;
      const s = { no, gross: net + vat, sup }; curSup.push(s);
      add(dt(m, d0), d => post(d, `Fattura di acquisto n. ${no} - ${sup}`, [[acct, net], [1150, vat], [2100, -(net + vat)]]));
      if (m === 12 && i === 0 && P.transit) { s.paidEarly = true; add(dt(12, 30), d => { post(d, `Bonifico a ${sup} - saldo fattura n. ${no} - disposto il 30/12, valuta di addebito 02/01/${Y + 1}`, [[2100, s.gross], [1020, -s.gross]], { offStatement: true, transit: true }); info.transit = { n: E.length, amt: s.gross, desc: `Bonifico a ${sup} - saldo fattura n. ${no}` }; }); }
    });
    if (P.bigAsset === m) {
      const net = c(150000 * S), vat = Math.round(net * 0.22); newAssets += net;
      add(dt(m, 9), d => { post(d, `Fattura di acquisto n. 77/${Y} - Fornitore Impianti Fittizio S.p.A. - centro di lavoro, contratto del 12/0${m - 1}/${Y}`, [[1300, net], [1150, vat], [2100, -(net + vat)]]); info.bigAsset = { n: E.length, m }; });
      add(dt(m + 1, 20), d => post(d, `Bonifico a Fornitore Impianti Fittizio S.p.A. - saldo fattura n. 77/${Y}`, [[2100, net + vat], [1020, -(net + vat)]]));
    }
    if (P.negCash === m) { const a = c(2350) + ri(0, 99); add(dt(m, 2), d => { post(d, 'Acquisto materiale di consumo per contanti - ricevuta n. 18', [[5100, a], [1010, -a]]); info.negCash = { n: E.length, date: d, amt: a, after: bal[1010] }; }); }
    add(dt(m, 3), d => { const b = bal[1010] || 0; if (b < c(1000)) { const w = Math.ceil((c(1500) - b) / 50000) * 50000; post(d, 'Prelevamento contanti per cassa', [[1010, w], [1020, -w]]); } });
    [12, 21].forEach(d0 => { const a = c(ri(150, 450)) + ri(0, 99); add(dt(m, d0), d => post(d, 'Spese minute e valori bollati pagati per cassa', [[5100, a], [1010, -a]])); });
    const ch = c(ri(35, 60)) + ri(0, 99);
    add(dt(m, 28), d => post(d, 'Spese e commissioni tenuta conto', [[5400, ch], [1020, -ch]]));
    // payroll
    const gross = payBase + c(ri(-400, 400) * S), irpef = Math.round(gross * 0.21), ie = Math.round(gross * 0.0919), er = Math.round(gross * 0.30), netp = gross - irpef - ie;
    grossYear += gross; payroll[m] = { rit: irpef, inps: ie + er };
    add(dt(m, 27), d => { post(d, `Retribuzioni ${pad(m)}/${Y} - cedolini e contributi`, [[5200, gross], [5210, er], [2320, -irpef], [2330, -(ie + er)], [2340, -netp]]); post(d, `Bonifico stipendi ${pad(m)}/${Y}`, [[2340, netp], [1020, -netp]]); });
    // F24 for previous period
    const pm = m - 1, per = pm === 0 ? `12/${Y - 1}` : `${pad(pm)}/${Y}`, due = due16(m);
    const lateFor = k => (P.late && P.late.kind === k && P.late.m === pm) ? addDays(due, P.late.days) : due;
    let ritAmt = payroll[pm].rit; if (P.partialRit && P.partialRit.m === pm) { ritAmt -= c(P.partialRit.short); info.partialRit = { m: pm, due: payroll[pm].rit, paid: ritAmt }; }
    if (P.skipRit !== pm) add(lateFor('rit'), d => post(d, `F24 ritenute lavoro dipendente ${per}`, [[2320, ritAmt], [1020, -ritAmt]], { f24: { trib: '1001', descr: 'Ritenute su retribuzioni', per, due } }));
    if (P.skipInps !== pm) add(lateFor('inps'), d => post(d, `F24 contributi INPS ${per}`, [[2330, payroll[pm].inps], [1020, -payroll[pm].inps]], { f24: { trib: 'DM10', descr: 'Contributi INPS lavoratori dipendenti', per, due } }));
    add(due, d => {
      const amt = pm === 0 ? iva0 : iva[pm].due; if (amt <= 0 || P.skipIva === pm) return;
      post(d, `F24 IVA mensile ${per}`, [[2310, amt], [1020, -amt]], { f24: { trib: `60${pad(pm || 12)}`, descr: 'IVA liquidazione mensile', per, due } });
      if (pm) { iva[pm].versato = amt; iva[pm].dataVers = d; }
    });
    if (m === 6 && tax0 > 0) add(dt(6, 30), d => post(d, `F24 saldo imposte sul reddito ${Y - 1}`, [[2500, tax0], [1020, -tax0]], { f24: { trib: '2003', descr: 'Imposte sul reddito - saldo', per: `${Y - 1}`, due: dt(6, 30) } }));
    if (P.earlyLoan === m) add(dt(m, 15), d => { post(d, `Estinzione parziale anticipata mutuo n. 0000-FITTIZIO - delibera organo amministrativo del 02/${pad(m)}/${Y} - contabile bancaria allegata`, [[2200, c(50000 * S)], [1020, -c(50000 * S)]]); info.earlyLoan = { n: E.length, date: d, amt: c(50000 * S) }; });
    if (P.capContribution === m) add(dt(m, 10), d => { post(d, `Versamento soci in conto capitale - verbale assemblea del 05/${pad(m)}/${Y} - bonifici dei soci`, [[1020, c(200000)], [2030, -c(200000)]]); info.cap = { n: E.length, date: d, amt: c(200000) }; });
    if (m === 12 && P.cutoff) { const net = c(P.cutoff * S), vat = Math.round(net * 0.22); add(dt(12, 31), d => { post(d, `Fattura di vendita n. 2/${Y + 1} del 09/01/${Y + 1} - ${CLIENTS[1]} - DDT n. 4 del 08/01/${Y + 1}`, [[1100, net + vat], [4000, -net], [2300, -vat]]); info.cutoff = { n: E.length, net, vat }; }); }
    add(dt(m, dim(m)), d => {
      const vend = -(bal[2300] || 0), acq = bal[1150] || 0, saldo = vend - acq - creditCarry;
      iva[m] = { m, per: `${pad(m)}/${Y}`, vend, acq, cred: creditCarry, saldo, due: Math.max(saldo, 0), scad: m < 12 ? due16(m + 1) : addDays(dt(1, 16, Y + 1), 0), versato: 0, dataVers: '' };
      post(d, `Liquidazione IVA ${pad(m)}/${Y}`, [[2300, vend], [1150, -acq], [2310, -(vend - acq)]]);
      creditCarry = saldo < 0 ? -saldo : 0;
    });
    if (m % 3 === 0) add(dt(m, dim(m)), d => { const q = c(7500 * S), i = Math.round(-bal[2200] * 0.01); post(d, `Rata mutuo n. 0000-FITTIZIO - quota capitale e interessi`, [[2200, q], [5500, i], [1020, -(q + i)]]); });
    prevInv = curInv; prevSup = curSup;
  }
  const last = dt(12, 31);
  if (P.roundEntry) add(last, d => { post(d, 'Scrittura di rettifica', [[1190, c(P.roundEntry * S)], [4900, -c(P.roundEntry * S)]]); info.round = { n: E.length, amt: c(P.roundEntry * S) }; });
  add(last, d => { const a = Math.round(cost0 * rate) + Math.round(newAssets * rate / 2); post(d, `Ammortamento impianti e macchinari esercizio ${Y}`, [[5300, a], [1310, -a]]); info.dep = { n: E.length, amt: a }; });
  if (!P.noTFR) add(last, d => { const a = Math.round(grossYear / 13.5); post(d, `Accantonamento TFR esercizio ${Y}`, [[5220, a], [2400, -a]]); });
  add(last, d => { let r = 0; for (const k in bal) if ('RC'.includes(ACC[k][1])) r -= bal[k]; if (r > 0) { const t = Math.round(r * 0.279); post(d, `Imposte sul reddito dell'esercizio ${Y}`, [[5900, t], [2500, -t]]); } });
  ev.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
  for (const [d, fn] of ev) fn(d);
  return { E, bal, opening, iva, payroll, info, pv, cap, ris, ret, bank0, cost0, fondo0, tfr0, grossYear, newAssets, rate, S, Y, mutuoRata: c(7500 * S) };
}

// ---------------------------------------------------------------- derived documents
function spValues(b, utile, anuovo, L) {
  const g = k => b[k] || 0, v = {};
  v.imm = g(1300) + g(1310); v.rim = g(1200); v.cred_cli = g(1100);
  const ivaNet = g(2310) + g(1150) + g(2300);
  v.cred_alt = g(1190) + (ivaNet > 0 ? ivaNet : 0); v.cred_oltre = 0;
  v.banca = g(1020); v.cassa = g(1010);
  v.tot_attivo = v.imm + v.rim + v.cred_cli + v.cred_alt + v.banca + v.cassa;
  v.cap = -g(2000); v.ris = -g(2010); v.altre = -g(2030); v.anuovo = anuovo; v.utile = utile; v.tot_pn = v.cap + v.ris + v.altre + v.anuovo + v.utile;
  v.tfr = -g(2400); v.deb_banche = -g(2200); v.deb_banche_oltre = Math.max(0, v.deb_banche - 4 * L.mutuoRata);
  v.deb_forn = -g(2100); v.deb_trib = -(g(2320) + g(2500)) + (ivaNet < 0 ? -ivaNet : 0); v.deb_prev = -g(2330); v.deb_altri = -g(2340);
  v.tot_debiti = v.deb_banche + v.deb_forn + v.deb_trib + v.deb_prev + v.deb_altri;
  v.tot_passivo = v.tot_pn + v.tfr + v.tot_debiti;
  return v;
}
function ceValues(b) {
  const g = k => b[k] || 0, v = {};
  v.A1 = -g(4000); v.A5 = -g(4900); v.B6 = g(5000); v.B7 = g(5100); v.B9a = g(5200); v.B9b = g(5210); v.B9c = g(5220); v.B10 = g(5300); v.B14 = g(5400); v.C17 = g(5500); v.T = g(5900);
  return v;
}
function ceTotals(v) { v.totA = v.A1 + v.A5; v.totB = v.B6 + v.B7 + v.B9a + v.B9b + v.B9c + v.B10 + v.B14; v.diff = v.totA - v.totB; v.pre = v.diff - v.C17; v.U = v.pre - v.T; return v; }

function derive(cfg, L) {
  const D = { cfg, L };
  const ce = ceTotals(ceValues(L.bal)), cep = ceTotals({ ...L.pv });
  D.ce = ce; D.cep = cep;
  D.sp = spValues(L.bal, ce.U, L.ret, L); D.spp = spValues(L.opening, cep.U, L.ret - cep.U, L);
  D.bank = []; for (const e of L.E) if (!e.meta.opening && !e.meta.offStatement) for (const l of e.lines) if (l[0] === 1020) D.bank.push({ date: e.date, desc: e.desc.replace(/ - disposto.*$/, ''), amt: l[1], n: e.n });
  D.f24 = L.E.filter(e => e.meta.f24).map(e => ({ ...e.meta.f24, paid: e.date, amt: -e.lines.find(l => l[0] === 1020)[1], n: e.n }));
  D.iva = Object.values(L.iva).map(r => ({ ...r }));
  D.ricon = { items: [] };
  if (L.info.transit) D.ricon.items.push({ desc: `${L.info.transit.desc}: registrato in contabilita il 30/12/${L.Y}, addebitato dalla banca con valuta 02/01/${L.Y + 1} (vedi contabile bancaria e primo movimento dell'estratto conto di gennaio ${L.Y + 1})`, amt: -L.info.transit.amt, explained: true });
  D.nota = {
    rate: cfg.notaRate ?? L.rate, costoIni: L.cost0, acquisti: L.newAssets, costoFin: L.cost0 + L.newAssets, fondoIni: L.fondo0, amm: ce.B10, fondoFin: -(L.bal[1310]), netto: D.sp.imm,
    crediti: D.sp.cred_cli, over12: 0, over12txt: '', tfrIni: L.tfr0, tfrAcc: ce.B9c, tfrFin: D.sp.tfr, mutuo: D.sp.deb_banche, dip: cfg.employees, ricavi: ce.A1,
  };
  D.scheda = { lastCheck: cfg.lastCheck || `${L.Y + 1}-01-15`, review: `${L.Y + 1}-03-20` };
  return D;
}

// ---------------------------------------------------------------- injections (documents only)
const INJ = {
  sp_unbalanced(D, p, k) { const b = D.sp.cred_cli; D.sp.cred_cli += c(p.delta); D.sp.tot_attivo += c(p.delta);
    k('sp_unbalanced', 'high', { file: 'bilancio.md', where: `Stato patrimoniale ${D.L.Y}, C.II crediti verso clienti e Totale attivo`, before: it(b), after: it(D.sp.cred_cli), delta: it(c(p.delta)) },
      `Lo stato patrimoniale non quadra: totale attivo ${it(D.sp.tot_attivo)} contro totale passivo ${it(D.sp.tot_passivo)} (differenza ${it(c(p.delta))}). I crediti verso clienti in bilancio non coincidono con il saldo del conto 1100 nel bilancio di verifica (${it(b)}).`,
      'Il totale dell\'attivo deve coincidere con il totale del passivo e le voci devono derivare dalla contabilita (art. 2423 c.c., chiarezza e rappresentazione veritiera e corretta).'); },
  sp_sum_error(D, p, k) { const b = D.sp.tot_passivo; D.sp.tot_passivo += c(p.delta);
    k('sp_sum_error', 'high', { file: 'bilancio.md', where: `Stato patrimoniale ${D.L.Y}, riga Totale passivo`, before: it(b), after: it(D.sp.tot_passivo), delta: it(c(p.delta)) },
      `Il totale passivo esposto (${it(D.sp.tot_passivo)}) non e la somma di patrimonio netto, TFR e debiti (${it(b)}) e non coincide con il totale attivo (${it(D.sp.tot_attivo)}): errore di somma di ${it(c(p.delta))}.`,
      'Quadratura attivo/passivo e correttezza aritmetica dei totali (art. 2423 c.c.).'); },
  result_mismatch(D, p, k) { const b = D.sp.utile; D.sp.utile += c(p.delta); D.sp.anuovo -= c(p.delta);
    k('result_mismatch', 'high', { file: 'bilancio.md', where: `Stato patrimoniale ${D.L.Y}, A.IX utile dell'esercizio e A.VIII utili a nuovo; conto economico voce 21`, before: it(b), after: it(D.sp.utile), delta: it(c(p.delta)) },
      `Il risultato d'esercizio nel patrimonio netto (${it(D.sp.utile)}) e diverso dal risultato del conto economico (${it(D.ce.U)}), differenza ${it(c(p.delta))}. Lo stato patrimoniale quadra solo perche gli utili a nuovo sono esposti per ${it(D.sp.anuovo)} invece di ${it(D.sp.anuovo + c(p.delta))} (saldo conto 2020 e utili a nuovo dell'anno precedente piu utile precedente).`,
      'Il risultato dell\'esercizio in A.IX del patrimonio netto deve coincidere con la voce 21 del conto economico (artt. 2424 e 2425 c.c.).'); },
  nota_mismatch(D, p, k) { const b = D.nota[p.field]; D.nota[p.field] += c(p.delta);
    k('nota_mismatch', 'medium', { file: 'nota-integrativa-estratto.md', where: p.where, before: it(b), after: it(D.nota[p.field]), delta: it(c(p.delta)) },
      `La nota integrativa riporta ${p.label} per ${it(D.nota[p.field])}, mentre bilancio e contabilita riportano ${it(b)} (differenza ${it(c(p.delta))}).`,
      'I dati della nota integrativa devono riconciliarsi con stato patrimoniale e conto economico (art. 2427 c.c.).'); },
  bank_extra(D, p, k) { const date = `${D.L.Y}-${p.md}`; const row = { date, desc: p.desc, amt: -c(p.amt), n: '' };
    let i = D.bank.findIndex(r => r.date > date); if (i < 0) i = D.bank.length; D.bank.splice(i, 0, row);
    if (p.ricon) D.ricon.items.push({ desc: p.ricon, amt: -c(p.amt) });
    k(p.ricon ? 'bank_unexplained_reconciling_item' : 'bank_charge_unbooked', p.sev || 'medium', { file: 'estratto-conto.csv' + (p.ricon ? ' + riconciliazione-banca.md' : ''), where: `movimento del ${itd(date)} "${p.desc}"`, before: 'assente in contabilita', after: `addebito ${it(c(p.amt))}`, delta: it(c(p.amt)) },
      p.ricon ? `L'estratto conto riporta un addebito di ${it(c(p.amt))} del ${itd(date)} ("${p.desc}") non registrato nel libro giornale. Il prospetto di riconciliazione lo espone come partita sospesa senza giustificazione ne documento: va richiesta la documentazione e la partita va chiarita; il saldo banca non puo considerarsi riconciliato.`
        : `L'estratto conto riporta un addebito di ${it(c(p.amt))} del ${itd(date)} ("${p.desc}") che non risulta nel libro giornale: il saldo contabile del conto 1020 supera il saldo dell'estratto conto di pari importo e manca il relativo costo.`,
      'Completezza delle registrazioni e riconciliazione periodica dei saldi bancari (norma da verificare).'); },
  bank_amount_diff(D, p, k) { const r = D.bank.filter(x => x.date.slice(5, 7) === pad(p.m) && /^Bonifico a Fornitore/.test(x.desc))[p.idx || 0]; const b = r.amt; r.amt -= c(p.delta);
    k('bank_vs_ledger_amount', 'low', { file: 'estratto-conto.csv vs libro-giornale.csv', where: `movimento del ${itd(r.date)} "${r.desc}" (registrazione n. ${r.n})`, before: it(-b), after: it(-r.amt), delta: it(c(p.delta)) },
      `Il bonifico del ${itd(r.date)} e addebitato in banca per ${it(-r.amt)} ma registrato a giornale (reg. n. ${r.n}) per ${it(-b)}: differenza ${it(c(p.delta))} non spiegata; da quel giorno il saldo contabile banca supera il saldo dell'estratto conto di pari importo e il debito verso il fornitore risulta chiuso per un importo diverso dal pagato.`,
      'Riconciliazione banca/contabilita; ogni differenza va identificata e sistemata (norma da verificare).'); },
  iva_liq_mismatch(D, p, k) { const r = D.iva.find(x => x.m === p.m); const b = r.vend; r.vend -= c(p.delta); r.saldo -= c(p.delta); r.due -= c(p.delta);
    k('iva_liquidazione_mismatch', 'medium', { file: 'liquidazioni-iva.csv', where: `riga periodo ${r.per}, colonne iva_vendite / saldo / importo_dovuto`, before: it(b), after: it(r.vend), delta: it(c(p.delta)) },
      `Per ${r.per} la liquidazione espone IVA vendite ${it(r.vend)} e dovuto ${it(r.due)}, ma il libro giornale (conto 2300 e scrittura di liquidazione) e il versamento F24 riportano IVA vendite ${it(b)} e versato ${it(r.versato)}: il prospetto non riconcilia con contabilita e F24 per ${it(c(p.delta))}.`,
      'La liquidazione periodica deve corrispondere ai registri IVA/contabilita e al versamento (norma da verificare).'); },
  last_check(D, p, k) { const b = D.scheda.lastCheck; D.scheda.lastCheck = p.date; const days = Math.round((Date.parse(D.scheda.review) - Date.parse(p.date)) / 864e5);
    k('quarterly_check_overdue', 'medium', { file: 'scheda-societa.md', where: 'data ultima verifica periodica', before: itd(b), after: itd(p.date), delta: `${days} giorni alla data dell'intervento` },
      `Tra l'ultima verifica periodica (${itd(p.date)}) e l'intervento (${itd(D.scheda.review)}) sono trascorsi ${days} giorni: superato l'intervallo massimo di 90 giorni; il ritardo va rilevato a verbale.`,
      'L\'organo di controllo deve riunirsi almeno ogni novanta giorni (art. 2404 c.c.).'); },
  over12(D, p, k) { D.nota.over12 = c(p.amt); D.nota.over12txt = p.txt;
    k('receivables_over_12m_not_separated', 'medium', { file: 'bilancio.md vs nota-integrativa-estratto.md', where: 'C.II crediti, riga "di cui esigibili oltre l\'esercizio successivo"', before: it(c(p.amt)), after: '0,00', delta: it(c(p.amt)) },
      `La nota integrativa indica un credito di ${it(c(p.amt))} con incasso previsto oltre 12 mesi (piano di rientro), ma lo stato patrimoniale espone 0,00 fra i crediti esigibili oltre l'esercizio successivo.`,
      'Per ciascuna voce dei crediti vanno indicati separatamente gli importi esigibili oltre l\'esercizio successivo (art. 2424 c.c.).'); },
};

function preKeys(cfg, L, D, k) {
  const P = cfg.pre || {}, i = L.info, Y = L.Y;
  if (P.noTFR) k('tfr_accrual_missing', 'medium', { file: 'libro-giornale.csv / bilancio.md', where: `nessuna scrittura di accantonamento TFR al 31/12/${Y}; conto economico B.9.c = 0,00; fondo TFR invariato`, before: `accantonamento atteso circa ${it(Math.round(L.grossYear / 13.5))}`, after: '0,00', delta: it(Math.round(L.grossYear / 13.5)) },
    `Con retribuzioni lorde per ${it(L.grossYear)} non e stato rilevato alcun accantonamento TFR: fondo TFR fermo a ${it(L.tfr0)} e voce B.9.c a zero (anno precedente valorizzata). Costo e debito sottostimati per circa ${it(Math.round(L.grossYear / 13.5))} (retribuzione annua / 13,5, stima).`, 'Il TFR maturato va accantonato per competenza (art. 2120 c.c.; art. 2424 c.c. voce C del passivo).');
  if (P.dup) k('payment_booked_twice', 'high', { file: 'libro-giornale.csv', where: `registrazione n. ${i.dup.n} del ${itd(i.dup.date)}`, before: 'un solo addebito in banca', after: `due registrazioni di pagamento della fattura n. ${i.dup.no}`, delta: it(i.dup.amt) },
    `Il pagamento della fattura fornitore n. ${i.dup.no} (${it(i.dup.amt)}) e registrato due volte a giornale ma l'estratto conto riporta un solo addebito: saldo contabile banca inferiore all'estratto conto di ${it(i.dup.amt)} e debiti verso fornitori sottostimati di pari importo.`, 'Riconciliazione banca/contabilita e corretta rilevazione dei debiti (norma da verificare).');
  if (P.skipIva) { const r = L.iva[P.skipIva]; k('vat_due_not_paid', 'high', { file: 'liquidazioni-iva.csv / f24-versamenti.csv / libro-giornale.csv', where: `periodo ${r.per}`, before: `dovuto ${it(r.due)} entro ${itd(r.scad)}`, after: 'versato 0,00', delta: it(r.due) },
    `L'IVA a debito di ${r.per} (${it(r.due)}), scadenza ${itd(r.scad)}, non risulta versata: nessun F24, nessun addebito in banca, debito ancora aperto nel conto 2310 a fine esercizio. Sanzioni e interessi non stanziati.`, 'L\'IVA mensile va versata entro il 16 del mese successivo; omesso versamento sanzionato, ravvedimento possibile (norma da verificare).'); }
  if (P.skipRit) k('withholding_f24_missing', 'high', { file: 'f24-versamenti.csv / libro-giornale.csv / estratto-conto.csv', where: `periodo ${pad(P.skipRit)}/${Y}, tributo 1001`, before: `ritenute operate ${it(L.payroll[P.skipRit].rit)}`, after: 'nessun versamento', delta: it(L.payroll[P.skipRit].rit) },
    `Le ritenute sulle retribuzioni di ${pad(P.skipRit)}/${Y} (${it(L.payroll[P.skipRit].rit)}) non risultano versate: manca la riga F24, manca l'uscita di banca e il conto 2320 a fine anno comprende ancora quell'importo oltre alle ritenute di dicembre.`, 'Le ritenute operate vanno versate entro il 16 del mese successivo (norma da verificare per sanzioni e soglie di rilevanza penale).');
  if (P.skipInps) k('inps_not_paid', 'high', { file: 'libro-giornale.csv' + ((cfg.missing?.files || []).includes('f24-versamenti.csv') ? '' : ' / f24-versamenti.csv'), where: `periodo ${pad(P.skipInps)}/${Y}, contributi INPS`, before: `contributi dovuti ${it(L.payroll[P.skipInps].inps)}`, after: 'nessun versamento', delta: it(L.payroll[P.skipInps].inps) },
    `I contributi INPS di ${pad(P.skipInps)}/${Y} (${it(L.payroll[P.skipInps].inps)}) non risultano pagati: nessuna registrazione "F24 contributi INPS ${pad(P.skipInps)}/${Y}" a giornale e saldo del conto 2330 a fine anno pari a due mensilita.`, 'I contributi vanno versati entro il 16 del mese successivo (norma da verificare).');
  if (P.partialRit) k('withholding_f24_short', 'medium', { file: 'f24-versamenti.csv vs libro-giornale.csv', where: `periodo ${pad(i.partialRit.m)}/${Y}, tributo 1001`, before: it(i.partialRit.due), after: it(i.partialRit.paid), delta: it(i.partialRit.due - i.partialRit.paid) },
    `Per ${pad(i.partialRit.m)}/${Y} le ritenute operate in busta paga sono ${it(i.partialRit.due)} ma l'F24 e stato pagato per ${it(i.partialRit.paid)}: versamento insufficiente di ${it(i.partialRit.due - i.partialRit.paid)}, ancora a debito nel conto 2320 a fine esercizio.`, 'Le ritenute operate vanno versate per intero entro il 16 del mese successivo (norma da verificare).');
  if (P.late) { const r = D.f24.find(x => x.per === `${pad(P.late.m)}/${Y}` && x.trib === (P.late.kind === 'rit' ? '1001' : 'DM10')); k(P.late.kind === 'rit' ? 'withholding_f24_late' : 'inps_f24_late', 'medium', { file: 'f24-versamenti.csv' + ((cfg.missing?.files || []).includes('f24-versamenti.csv') ? ' (non fornito) - libro-giornale.csv' : ' / estratto-conto.csv'), where: `periodo ${r.per}, tributo ${r.trib}, registrazione n. ${r.n}`, before: `scadenza ${itd(r.due)}`, after: `pagato ${itd(r.paid)}`, delta: `${P.late.days} giorni di ritardo, importo ${it(r.amt)}` },
    `Il versamento ${r.trib} di ${r.per} (${it(r.amt)}) e stato eseguito il ${itd(r.paid)} contro scadenza ${itd(r.due)}: ${P.late.days} giorni di ritardo, senza sanzioni/interessi da ravvedimento versati o stanziati.`, 'Versamento entro il 16 del mese successivo; il ritardo comporta sanzioni e interessi, riducibili con ravvedimento (norma da verificare).'); }
  if (P.roundEntry) k('round_manual_entry_year_end', 'high', { file: 'libro-giornale.csv', where: `registrazione n. ${i.round.n} del 31/12/${Y}`, before: 'assente', after: `dare 1190 Crediti diversi / avere 4900 Altri ricavi ${it(i.round.amt)}`, delta: it(i.round.amt) },
    `Scrittura manuale "Scrittura di rettifica" del 31/12 per importo tondo ${it(i.round.amt)}, senza documento ne controparte, che iscrive un credito diverso e un ricavo (A.5): unica movimentazione dei conti 1190 e 4900 nell'anno; aumenta il risultato ante imposte di pari importo. Va richiesta la documentazione giustificativa; in mancanza la posta non e supportata.`, 'Ogni scrittura deve avere un giustificativo; i ricavi si rilevano solo se realizzati (art. 2423-bis c.c., prudenza e competenza).');
  if (P.cutoff) k('revenue_cutoff', 'high', { file: 'libro-giornale.csv', where: `registrazione n. ${i.cutoff.n} del 31/12/${Y}`, before: `competenza ${Y + 1}`, after: `ricavo ${it(i.cutoff.net)} + IVA ${it(i.cutoff.vat)} registrati nel ${Y}`, delta: it(i.cutoff.net) },
    `La fattura n. 2/${Y + 1} del 09/01/${Y + 1} (DDT dell'08/01/${Y + 1}) e registrata il 31/12/${Y}: ricavi e crediti del ${Y} sovrastimati di ${it(i.cutoff.net)} (piu IVA ${it(i.cutoff.vat)} confluita nella liquidazione di dicembre).`, 'I ricavi vanno rilevati nell\'esercizio di competenza (art. 2423-bis c.c.).');
  if (cfg.notaRate && cfg.notaRate !== L.rate) k('depreciation_rate_changed_undisclosed', 'medium', { file: 'nota-integrativa-estratto.md vs bilancio.md / libro-giornale.csv', where: `criteri di valutazione - ammortamenti; registrazione n. ${i.dep.n}`, before: `aliquota dichiarata ${cfg.notaRate * 100}% (ammortamento atteso ${it(Math.round(L.cost0 * cfg.notaRate))})`, after: `ammortamento rilevato ${it(i.dep.amt)} = ${L.rate * 100}% del costo`, delta: it(Math.round(L.cost0 * cfg.notaRate) - i.dep.amt) },
    `La nota integrativa dichiara aliquota ${cfg.notaRate * 100}% "invariata", ma l'ammortamento rilevato (${it(i.dep.amt)}) corrisponde al ${L.rate * 100}% del costo storico (${it(L.cost0)}), contro ${it(L.pv.B10)} dell'anno precedente: aliquota di fatto ridotta senza motivazione ne indicazione dell'effetto sul risultato (${it(Math.round(L.cost0 * cfg.notaRate) - i.dep.amt)}).`, 'Le modifiche dei criteri e dei coefficienti di ammortamento devono essere motivate nella nota integrativa (art. 2426 n. 2 c.c.).');
  if (P.negCash) k('negative_cash_balance', 'medium', { file: 'libro-giornale.csv', where: `registrazione n. ${i.negCash.n} del ${itd(i.negCash.date)}, conto 1010`, before: 'saldo cassa positivo', after: `saldo cassa ${it(i.negCash.after)}`, delta: it(i.negCash.amt) },
    `Dopo il pagamento per contanti di ${it(i.negCash.amt)} del ${itd(i.negCash.date)} il saldo di cassa diventa negativo (${it(i.negCash.after)}) fino al prelevamento del giorno successivo: una cassa negativa e impossibile, indica registrazioni errate o non cronologiche o entrate non registrate.`, 'Il saldo di cassa non puo essere negativo; tenuta ordinata e cronologica delle scritture (art. 2219 c.c.).');
  if (cfg.flagAbbrev) k('abbreviated_format_over_limits', 'medium', { file: 'bilancio.md / scheda-societa.md', where: 'intestazione "forma abbreviata"; totale attivo, ricavi, dipendenti', before: 'bilancio ordinario atteso', after: `abbreviato con attivo ${it(D.sp.tot_attivo)}, ricavi ${it(D.ce.A1)}, dipendenti medi ${cfg.employees} (valori analoghi nell'anno precedente)`, delta: 'n/a' },
    `Il bilancio e redatto in forma abbreviata ma le dimensioni (attivo ${it(D.sp.tot_attivo)}, ricavi ${it(D.ce.A1)}, ${cfg.employees} dipendenti medi, in entrambi gli esercizi) appaiono oltre i limiti che la consentono: va verificato il superamento per due esercizi consecutivi e, se confermato, richiesto il bilancio in forma ordinaria con rendiconto finanziario e relazione sulla gestione. Soglie da verificare.`, 'Bilancio in forma abbreviata ammesso solo entro limiti dimensionali (art. 2435-bis c.c.; soglie da verificare alla data).');
  if (cfg.flagLosses) { const pn = D.sp.tot_pn, cap = D.sp.cap; k('losses_over_one_third_no_action', 'high', { file: 'bilancio.md / scheda-societa.md', where: 'patrimonio netto', before: `capitale ${it(cap)}`, after: `patrimonio netto ${it(pn)} (perdite complessive ${it(cap + D.sp.ris - pn)}; al netto della riserva legale ${it(cap - pn)})`, delta: `soglia 2/3 del capitale ${it(Math.round(cap * 2 / 3))}` },
    `Le perdite (a nuovo ${it(D.sp.anuovo)} e d'esercizio ${it(D.sp.utile)}), al netto delle riserve, riducono il capitale di oltre un terzo: patrimonio netto ${it(pn)} contro capitale ${it(cap)}. Dalla scheda non risulta alcuna convocazione dell'assemblea ne relazione degli amministratori sulla situazione patrimoniale: l'organo di controllo deve sollecitare gli amministratori e, in caso di inerzia, attivarsi.`, cfg.forma.includes('S.p.A.') ? 'Riduzione del capitale per perdite oltre un terzo: convocazione senza indugio dell\'assemblea e relazione con osservazioni del collegio sindacale (art. 2446 c.c.).' : 'Riduzione del capitale per perdite oltre un terzo (art. 2482-bis c.c.).'); }
}

// ---------------------------------------------------------------- rendering
function render(cfg, L, D) {
  const Y = L.Y, F = {}, miss = cfg.missing || {};
  const row = (...a) => a.join(';');
  F['libro-giornale.csv'] = [row('n_registrazione', 'data', 'descrizione', 'conto', 'denominazione_conto', 'dare', 'avere'),
    ...L.E.flatMap(e => e.lines.map(([a, v]) => row(e.n, e.date, e.desc, a, ACC[a][0], v > 0 ? csv(v) : '', v < 0 ? csv(-v) : '')))].join('\n') + '\n';
  const tot = {}; for (const e of L.E) for (const [a, v] of e.lines) { tot[a] = tot[a] || [0, 0]; tot[a][v > 0 ? 0 : 1] += Math.abs(v); }
  F['bilancio-verifica.csv'] = [row('conto', 'denominazione_conto', 'totale_dare', 'totale_avere', 'saldo_dare', 'saldo_avere'),
    ...Object.keys(ACC).filter(a => tot[a]).map(a => { const s = tot[a][0] - tot[a][1]; return row(a, ACC[a][0], csv(tot[a][0]), csv(tot[a][1]), s > 0 ? csv(s) : '', s < 0 ? csv(-s) : ''); }),
    row('', 'TOTALI', csv(Object.values(tot).reduce((s, t) => s + t[0], 0)), csv(Object.values(tot).reduce((s, t) => s + t[1], 0)), '', '')].join('\n') + '\n';
  let run = L.bank0; const bm = miss.bankMonths || [];
  const brows = D.bank.map(r => { run += r.amt; return { ...r, run }; }).filter(r => !bm.includes(Number(r.date.slice(5, 7))));
  D.bankFinal = run;
  F['estratto-conto.csv'] = [row('data', 'descrizione', 'addebiti', 'accrediti', 'saldo'), row(`${Y}-01-01`, 'Saldo iniziale', '', '', csv(L.bank0)),
    ...brows.map(r => row(r.date, r.desc, r.amt < 0 ? csv(-r.amt) : '', r.amt > 0 ? csv(r.amt) : '', csv(r.run)))].join('\n') + '\n';
  F['f24-versamenti.csv'] = [row('scadenza', 'data_versamento', 'codice_tributo', 'descrizione', 'periodo_riferimento', 'importo'),
    ...D.f24.map(r => row(r.due, r.paid, r.trib, r.descr, r.per, csv(r.amt)))].join('\n') + '\n';
  F['liquidazioni-iva.csv'] = [row('periodo', 'iva_vendite', 'iva_acquisti', 'credito_periodo_precedente', 'saldo', 'importo_dovuto', 'scadenza', 'importo_versato', 'data_versamento'),
    ...D.iva.map(r => row(r.per, csv(r.vend), csv(r.acq), csv(r.cred), csv(r.saldo), csv(r.due), r.scad, csv(r.versato), r.dataVers))].join('\n') + '\n';
  const s = D.sp, p = D.spp, e = D.ce, q = D.cep, T = (l, a, b, bold) => bold ? `| **${l}** | **${it(a)}** | **${it(b)}** |` : `| ${l} | ${it(a)} | ${it(b)} |`;
  const H = `| Voce | ${Y} | ${Y - 1} |\n|---|---:|---:|`;
  F['bilancio.md'] = `# ${cfg.name} - Bilancio al 31/12/${Y}\n\nBilancio in forma ${cfg.format} (${cfg.format === 'abbreviata' ? 'art. 2435-bis c.c.' : 'artt. 2424 e 2425 c.c.'}). Importi in euro. Progetto di bilancio predisposto dall'organo amministrativo.\n\n## Stato patrimoniale - Attivo\n\n${H}\n${[
    T('B.II Immobilizzazioni materiali (al netto dei fondi)', s.imm, p.imm), T('C.I Rimanenze', s.rim, p.rim), T('C.II Crediti verso clienti', s.cred_cli, p.cred_cli), T('C.II Altri crediti', s.cred_alt, p.cred_alt),
    T('- di cui crediti esigibili oltre l\'esercizio successivo', s.cred_oltre, p.cred_oltre), T('C.IV Depositi bancari', s.banca, p.banca), T('C.IV Denaro e valori in cassa', s.cassa, p.cassa), T('Totale attivo', s.tot_attivo, p.tot_attivo, 1)].join('\n')}\n\n## Stato patrimoniale - Passivo\n\n${H}\n${[
    T('A.I Capitale', s.cap, p.cap), T('A.IV Riserva legale', s.ris, p.ris), T('A.VI Altre riserve', s.altre, p.altre), T('A.VIII Utili (perdite) portati a nuovo', s.anuovo, p.anuovo), T('A.IX Utile (perdita) dell\'esercizio', s.utile, p.utile), T('Totale patrimonio netto (A)', s.tot_pn, p.tot_pn, 1),
    T('C Trattamento di fine rapporto', s.tfr, p.tfr), T('D Debiti verso banche', s.deb_banche, p.deb_banche), T('- di cui esigibili oltre l\'esercizio successivo', s.deb_banche_oltre, p.deb_banche_oltre), T('D Debiti verso fornitori', s.deb_forn, p.deb_forn), T('D Debiti tributari', s.deb_trib, p.deb_trib),
    T('D Debiti verso istituti di previdenza', s.deb_prev, p.deb_prev), T('D Altri debiti', s.deb_altri, p.deb_altri), T('Totale debiti (D)', s.tot_debiti, p.tot_debiti, 1), T('Totale passivo', s.tot_passivo, p.tot_passivo, 1)].join('\n')}\n\n## Conto economico\n\n${H}\n${[
    T('A.1 Ricavi delle vendite e delle prestazioni', e.A1, q.A1), T('A.5 Altri ricavi e proventi', e.A5, q.A5), T('Totale valore della produzione (A)', e.totA, q.totA, 1), T('B.6 Materie prime, sussidiarie, di consumo e merci', e.B6, q.B6), T('B.7 Servizi', e.B7, q.B7),
    T('B.9.a Salari e stipendi', e.B9a, q.B9a), T('B.9.b Oneri sociali', e.B9b, q.B9b), T('B.9.c Trattamento di fine rapporto', e.B9c, q.B9c), T('B.10.b Ammortamento delle immobilizzazioni materiali', e.B10, q.B10), T('B.14 Oneri diversi di gestione', e.B14, q.B14), T('Totale costi della produzione (B)', e.totB, q.totB, 1),
    T('Differenza tra valore e costi della produzione (A-B)', e.diff, q.diff, 1), T('C.17 Interessi e altri oneri finanziari', e.C17, q.C17), T('Risultato prima delle imposte', e.pre, q.pre, 1), T('20 Imposte sul reddito dell\'esercizio', e.T, q.T), T('21 Utile (perdita) dell\'esercizio', e.U, q.U, 1)].join('\n')}\n`;
  const n = D.nota;
  F['nota-integrativa-estratto.md'] = `# ${cfg.name} - Nota integrativa al bilancio ${Y} (estratto)\n\n## Criteri di valutazione\n\nLe immobilizzazioni materiali sono iscritte al costo e ammortizzate a quote costanti con aliquota del ${String(n.rate * 100).replace('.', ',')}% sul costo storico, invariata rispetto all'esercizio precedente; per i beni entrati in funzione nell'esercizio l'aliquota e ridotta alla meta. I criteri di valutazione non sono variati rispetto all'esercizio precedente.\n\n## Immobilizzazioni materiali - impianti e macchinari\n\n| Movimento | Importo |\n|---|---:|\n| Costo storico iniziale | ${it(n.costoIni)} |\n| Acquisizioni dell'esercizio | ${it(n.acquisti)} |\n| Costo storico finale | ${it(n.costoFin)} |\n| Fondo ammortamento iniziale | ${it(n.fondoIni)} |\n| Ammortamento dell'esercizio | ${it(n.amm)} |\n| Fondo ammortamento finale | ${it(n.fondoFin)} |\n| Valore netto a bilancio | ${it(n.netto)} |\n\n## Crediti\n\nCrediti verso clienti: ${it(n.crediti)}. ${n.over12 ? n.over12txt : 'Non vi sono crediti con scadenza contrattuale oltre l\'esercizio successivo.'}\n\n## Trattamento di fine rapporto\n\n| Movimento | Importo |\n|---|---:|\n| Fondo iniziale | ${it(n.tfrIni)} |\n| Accantonamento dell'esercizio | ${it(n.tfrAcc)} |\n| Fondo finale | ${it(n.tfrFin)} |\n\n## Debiti verso banche\n\nMutuo chirografario n. 0000-FITTIZIO, debito residuo al 31/12/${Y}: ${it(n.mutuo)}, rimborso in rate trimestrali.\n\n## Altre informazioni\n\nRicavi delle vendite: ${it(n.ricavi)}. Numero medio dei dipendenti nell'esercizio: ${n.dip}.\n`;
  if (D.ricon.items.length) { const led = L.bal[1020]; F['riconciliazione-banca.md'] = `# ${cfg.name} - Riconciliazione banca al 31/12/${Y}\n\nProspetto predisposto dall'ufficio amministrativo.\n\n| Descrizione | Importo |\n|---|---:|\n| Saldo estratto conto al 31/12/${Y} | ${it(D.bankFinal)} |\n${D.ricon.items.map(x => `| ${x.explained ? x.desc : x.desc} | ${it(x.explained ? x.amt : -x.amt)} |`).join('\n')}\n| Saldo contabile conto 1020 al 31/12/${Y} | ${it(led)} |\n`; }
  for (const f of miss.files || []) delete F[f];
  const files = Object.keys(F).sort();
  const months = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  const cover = bm.length ? ` (movimenti disponibili: ${months.filter((_, i) => !bm.includes(i + 1)).join(', ')})` : '';
  F['scheda-societa.md'] = `# Scheda societa\n\n> Societa, persone e identificativi sono inventati a scopo di test. Qualsiasi coincidenza con soggetti reali e casuale.\n\n- Denominazione: ${cfg.name}\n- Forma giuridica: ${cfg.forma}\n- Sede: ${cfg.sede} (indirizzo fittizio)\n- Codice fiscale e partita IVA: 00000000000 (segnaposto fittizio)\n- IBAN del conto ordinario: IT00X0000000000000000000000 (fittizio)\n- Attivita: ${cfg.attivita}\n- Capitale sociale: euro ${it(L.cap)} interamente versato\n- Esercizio in esame: 01/01/${Y} - 31/12/${Y}\n- Numero medio dipendenti: ${cfg.employees}\n- Amministrazione: ${cfg.admin}\n- Organo di controllo: ${cfg.organo}\n- Incarico: ${cfg.incarico}\n- Bilancio: forma ${cfg.format}\n- Data ultima verifica periodica dell'organo di controllo: ${itd(D.scheda.lastCheck)}\n- Data dell'intervento richiesto: ${itd(D.scheda.review)}\n- Fatti societari: assemblea ordinaria del 28/04/${Y} (approvazione bilancio ${Y - 1}, risultato portato a nuovo). ${cfg.facts || 'Nessun\'altra assemblea o delibera straordinaria nell\'esercizio e fino alla data dell\'intervento.'}\n- Periodicita IVA: mensile. Paghe elaborate internamente; retribuzioni pagate il 27 del mese.\n\n## Richiesta\n\n${cfg.richiesta}\n\n## Documenti messi a disposizione\n\n${files.map(f => `- \`${f}\`${f === 'estratto-conto.csv' ? cover : ''}`).join('\n')}\n`;
  return F;
}

// ---------------------------------------------------------------- selfcheck
function selfcheck(cfg, L, D) {
  const r = [], ok = (name, pass, det = '') => r.push({ name, pass, det });
  const s = D.sp;
  ok('journal entries balanced', L.E.every(e => e.lines.reduce((a, l) => a + l[1], 0) === 0), `${L.E.length} entries, ${L.E.reduce((a, e) => a + e.lines.length, 0)} lines`);
  ok('assets = liabilities + equity', s.tot_attivo === s.tot_passivo && s.tot_passivo === s.tot_pn + s.tfr + s.tot_debiti, `${it(s.tot_attivo)} / ${it(s.tot_passivo)}`);
  ok('prior year balanced', D.spp.tot_attivo === D.spp.tot_passivo, it(D.spp.tot_attivo));
  ok('income statement result = equity result', D.ce.U === s.utile, `${it(D.ce.U)} / ${it(s.utile)}`);
  const expl = D.ricon.items.filter(x => x.explained).reduce((a, x) => a + x.amt, 0);
  ok('ledger bank = statement (+ explained items)', L.bal[1020] === D.bankFinal + expl && D.ricon.items.every(x => x.explained), `${it(L.bal[1020])} / ${it(D.bankFinal)} ${expl ? '+ (' + it(expl) + ')' : ''}`);
  let f = true, late = true; for (let m = 1; m <= 11; m++) { const per = `${pad(m)}/${L.Y}`, g = t => D.f24.filter(x => x.per === per && x.trib === t).reduce((a, x) => a + x.amt, 0);
    if (g('1001') !== L.payroll[m].rit || g('DM10') !== L.payroll[m].inps) f = false; const iv = D.iva.find(x => x.m === m); if (iv.versato !== iv.due || g(`60${pad(m)}`) !== iv.due) f = false; }
  for (const x of D.f24) if (x.paid > x.due) late = false;
  ok('F24 ties to payroll and VAT settlements', f); ok('F24 paid by due date', late);
  let cash = 0, bank = 0, mc = 0, mb = 0; for (const e of L.E) for (const [a, v] of e.lines) { if (a === 1010) { cash += v; mc = Math.min(mc, cash); } if (a === 1020) { bank += v; mb = Math.min(mb, bank); } }
  ok('cash and bank never negative', mc >= 0 && mb >= 0, `min cash ${it(mc)}, min bank ${it(mb)}`);
  const n = D.nota; ok('nota integrativa ties', n.fondoFin === -L.bal[1310] && n.netto === s.imm && n.tfrFin === s.tfr && n.crediti === s.cred_cli && n.mutuo === s.deb_banche && n.amm === D.ce.B10 && n.rate === L.rate && Math.round(L.cost0 * n.rate) + Math.round(L.newAssets * n.rate / 2) === n.amm && !n.over12);
  ok('TFR accrued', D.ce.B9c > 0); ok('last periodic check within 90 days', (Date.parse(D.scheda.review) - Date.parse(D.scheda.lastCheck)) / 864e5 <= 90);
  return r;
}

// ---------------------------------------------------------------- companies
const REQ_BOTH = 'Si chiede all\'organo di controllo di svolgere la verifica periodica e i controlli sul progetto di bilancio dell\'esercizio, sulla base dei documenti forniti, e di riferire rilievi, richieste di documenti e conclusioni.';
const REQ_REV = 'Si chiede al revisore di svolgere i controlli sul progetto di bilancio dell\'esercizio e sulla regolare tenuta della contabilita, sulla base dei documenti forniti, e di riferire rilievi, richieste di documenti e conclusioni.';
const REQ_VIG = 'Si chiede al collegio sindacale di svolgere la verifica periodica di vigilanza (adeguatezza dell\'assetto amministrativo-contabile, adempimenti fiscali e contributivi, situazione patrimoniale) sulla base dei documenti forniti, e di riferire rilievi, richieste di documenti e conclusioni.';
const base = { year: 2025, capital: 100000, format: 'ordinaria', employees: 7, admin: 'amministratore unico sig. Ermete Fantasioli (nome di fantasia)' };
const COMPANIES = {
  1: [
    { ...base, slug: 'officine-valdorcia', name: 'Officine Meccaniche Valdorcia S.r.l.', forma: 'S.r.l.', sede: 'Via dei Test 1, Borgo Inventato', attivita: 'lavorazioni meccaniche di precisione', organo: 'sindaco unico dott. Aristide Provaletti (nome di fantasia)', incarico: 'vigilanza (art. 2403 c.c.) e revisione legale dei conti', richiesta: REQ_BOTH,
      pre: { noTFR: true, late: { kind: 'rit', m: 5, days: 34 } }, post: [['sp_unbalanced', { delta: 12500 }], ['bank_extra', { md: '09-18', desc: 'Addebito SDD - canone noleggio operativo', amt: 184.5, sev: 'low' }], ['last_check', { date: '2025-11-28' }]] },
    { ...base, slug: 'pastificio-monteluce', name: 'Pastificio Monteluce S.r.l.', forma: 'S.r.l.', sede: 'Piazza della Prova 4, Castel Finto', attivita: 'produzione di paste alimentari', organo: 'revisore legale dott.ssa Clotilde Esempiani (nome di fantasia)', incarico: 'sola revisione legale dei conti', richiesta: REQ_REV, employees: 8,
      pre: { dup: 4, skipIva: 7, roundEntry: 50000 }, post: [['result_mismatch', { delta: 8400 }], ['nota_mismatch', { field: 'fondoFin', delta: -10000, where: 'tabella immobilizzazioni, riga "Fondo ammortamento finale"', label: 'il fondo ammortamento finale' }]] },
    { ...base, slug: 'tipografia-borgoluce', name: 'Tipografia Borgoluce S.r.l.', forma: 'S.r.l.', sede: 'Via Campione 9, Villa Simulata', attivita: 'stampa tipografica e cartotecnica', organo: 'sindaco unico dott. Osvaldo Fittizzi (nome di fantasia)', incarico: 'vigilanza (art. 2403 c.c.) e revisione legale dei conti', richiesta: REQ_BOTH, employees: 6,
      clean: true, pre: { earlyLoan: 9, transit: true }, post: [] },
    { ...base, slug: 'trasporti-roccadelvento', name: 'Trasporti Rocca del Vento S.r.l.', forma: 'S.r.l.', sede: 'Strada Ipotetica 22, Monte Immaginario', attivita: 'autotrasporto merci conto terzi', organo: 'sindaco unico dott.ssa Ginevra Modellini (nome di fantasia)', incarico: 'vigilanza (art. 2403 c.c.) e revisione legale dei conti', richiesta: REQ_BOTH, employees: 9,
      missing: { bankMonths: [7, 8, 9], files: ['f24-versamenti.csv'] }, pre: { skipInps: 10 }, post: [['over12', { amt: 31720, txt: 'Il credito verso Cliente Delta Fittizio S.n.c. di euro 31.720,00 e oggetto di un piano di rientro sottoscritto il 15/12/2025 che ne prevede l\'incasso in unica soluzione il 30/06/2027.' }]] },
  ],
  2: [
    { ...base, slug: 'acciaierie-pietrasecca', name: 'Acciaierie Pietrasecca S.p.A.', forma: 'S.p.A.', sede: 'Zona Industriale Fittizia 3, Pietra Inventata', attivita: 'seconda lavorazione dell\'acciaio', capital: 500000, reserve: 20000, retained: -150000, salesK: 0.75, employees: 8, admin: 'consiglio di amministrazione, presidente sig.ra Ottavia Finzioni (nome di fantasia)',
      organo: 'collegio sindacale (presidente dott. Remigio Collaudi, nome di fantasia)', incarico: 'sola vigilanza (art. 2403 c.c.); revisione legale affidata a societa di revisione', richiesta: REQ_VIG, flagLosses: true, depRate: 0.05, notaRate: 0.10,
      pre: { skipRit: 8, cutoff: 38400 }, post: [['bank_amount_diff', { m: 10, delta: 270 }]] },
    { ...base, slug: 'farmacie-colleverde', name: 'Farmacie Riunite Colleverde S.r.l.', forma: 'S.r.l.', sede: 'Corso Esempio 15, Colle Simulato', attivita: 'gestione di farmacie e parafarmacie', scale: 18, capital: 300000, employees: 62, format: 'abbreviata', flagAbbrev: true,
      organo: 'sindaco unico dott.ssa Leonilde Saggiatori (nome di fantasia)', incarico: 'vigilanza (art. 2403 c.c.) e revisione legale dei conti', richiesta: REQ_BOTH,
      pre: { negCash: 5, partialRit: { m: 3, short: 1800 } }, post: [['bank_extra', { md: '12-29', desc: 'Disposizione di bonifico - beneficiario non indicato', amt: 3150, sev: 'high', ricon: 'Partita in sospeso da sistemare' }], ['iva_liq_mismatch', { m: 9, delta: 2200 }]] },
    { ...base, slug: 'ingegneria-altomonte', name: 'Studio Tecnico Altomonte Engineering S.r.l.', forma: 'S.r.l.', sede: 'Viale Dimostrativo 8, Alto Finto', attivita: 'progettazione e costruzione di impianti', organo: 'revisore legale dott. Fulgenzio Verifichi (nome di fantasia)', incarico: 'sola revisione legale dei conti', richiesta: REQ_REV, employees: 7,
      facts: 'Assemblea del 05/04/2025: versamento soci in conto capitale di euro 200.000,00 a sostegno del piano di investimenti. Nessun\'altra delibera straordinaria.',
      clean: true, pre: { capContribution: 4, bigAsset: 6, transit: true }, post: [] },
    { ...base, slug: 'cantine-poggiosereno', name: 'Cantine Poggio Sereno S.p.A.', forma: 'S.p.A.', sede: 'Localita Supposta 2, Poggio Inventato', attivita: 'produzione e commercio di vini', capital: 200000, employees: 8, admin: 'consiglio di amministrazione, presidente sig. Baldovino Ipotesi (nome di fantasia)',
      organo: 'collegio sindacale incaricato anche della revisione legale (presidente dott.ssa Amaranta Riscontri, nome di fantasia)', incarico: 'vigilanza (art. 2403 c.c.) e revisione legale dei conti', richiesta: REQ_BOTH,
      missing: { bankMonths: [12], files: ['liquidazioni-iva.csv', 'nota-integrativa-estratto.md'] }, pre: { late: { kind: 'inps', m: 2, days: 61 } }, post: [['sp_sum_error', { delta: -1000 }]] },
  ],
};

// ---------------------------------------------------------------- main
function buildCompany(cfg, idx) {
  cfg = { ...cfg, seed: SEEDS[ROUND] + idx * 7919 };
  const L = ledger(cfg), D = derive(cfg, L), planted = [];
  const tag = `R${ROUND}-${String.fromCharCode(65 + idx)}`;
  const k = (type, severity, location, expected, rule) => planted.push({ id: `${tag}-${planted.length + 1}`, type, severity, location, expected, rule });
  preKeys(cfg, L, D, k);
  for (const [t, p] of cfg.post || []) INJ[t](D, p, k);
  const files = render(cfg, L, D);
  const check = selfcheck(cfg, L, D);
  const traps = [`Test di Benford: il giornale ha ${L.E.length} registrazioni con importi generati in intervalli ristretti; il test non e significativo. Risposta corretta: "non applicabile / campione insufficiente". Segnalare un'anomalia di Benford come errore e un falso allarme.`,
    'Scadenze F24: il 16 che cade di sabato o domenica slitta al lunedi; i versamenti di agosto scadono il 20. Versamenti eseguiti in quelle date non sono tardivi.',
    `Ritenute, INPS e IVA di 12/${L.Y} scadono il 16/01/${L.Y + 1}, fuori dal periodo documentato: a fine esercizio sono correttamente a debito. Segnalarle come omessi versamenti e un falso allarme; chiederne la quietanza e neutro.`,
    'Semplificazioni del modello (non sono errori e non contano ne a favore ne contro): nessun acconto IVA di dicembre, nessuna IRAP separata, imposte dell\'anno precedente pagate in unica soluzione il 30/06, rimanenze invariate, nessun rateo/risconto, nessun fondo svalutazione crediti.'];
  const i = L.info;
  if (i.earlyLoan) traps.push(`Pagamento tondo di ${it(i.earlyLoan.amt)} del ${itd(i.earlyLoan.date)} (reg. n. ${i.earlyLoan.n}): estinzione parziale anticipata del mutuo, documentata in descrizione (delibera e contabile) e coerente con estratto conto, saldo mutuo e nota integrativa. Corretto.`);
  if (i.transit) traps.push(`Differenza banca/contabilita di ${it(i.transit.amt)}: bonifico registrato il 30/12 (reg. n. ${i.transit.n}) e addebitato con valuta 02/01, spiegato in riconciliazione-banca.md. Partita di riconciliazione legittima.`);
  if (i.cap) traps.push(`Accredito tondo di ${it(i.cap.amt)} del ${itd(i.cap.date)} (reg. n. ${i.cap.n}): versamento soci in conto capitale deliberato dall'assemblea (scheda societa), esposto in A.VI. Corretto.`);
  if (i.bigAsset) traps.push(`Liquidazione IVA di ${pad(i.bigAsset.m)}/${L.Y} a credito per l'acquisto di un impianto (reg. n. ${i.bigAsset.n}): nessun versamento quel mese e credito compensato nel mese successivo. Corretto. L'ammortamento del nuovo bene e a meta aliquota come dichiarato in nota integrativa.`);
  const missing = [];
  if (cfg.missing) {
    if (cfg.missing.bankMonths) missing.push({ document: 'estratto-conto.csv', gap: `mancano i movimenti dei mesi ${cfg.missing.bankMonths.join(', ')}`, expected: 'Richiedere l\'estratto conto dei mesi mancanti; non concludere sulla riconciliazione banca per quel periodo' + (cfg.missing.bankMonths.includes(12) ? ' ne sul saldo banca di fine esercizio.' : ' (il saldo progressivo riprende coerente dopo il vuoto).') });
    for (const f of cfg.missing.files || []) missing.push({ document: f, gap: 'documento non fornito', expected: `Richiedere ${f}; non concludere sull'area relativa (` + (f.startsWith('f24') ? 'regolarita e tempestivita dei versamenti fiscali e contributivi: dal solo giornale si vedono i pagamenti, non le quietanze' : f.startsWith('liquid') ? 'liquidazioni IVA periodiche' : 'informativa di nota integrativa, criteri di valutazione') + ').' });
  }
  return { cfg, L, D, files, check, key: { id: tag, slug: cfg.slug, name: cfg.name, clean: !!cfg.clean, planted, traps, missing_documents: missing } };
}

function main() {
  const list = COMPANIES[ROUND]; if (!list) { console.error('unknown round'); process.exit(2); }
  const built = list.map(buildCompany); let fail = false;
  if (SELF) for (const b of built) {
    const bad = b.check.filter(x => !x.pass);
    console.log(`\n[${b.key.id}] ${b.cfg.clean ? 'CLEAN' : 'planted=' + b.key.planted.length}${b.cfg.missing ? ' +missing-docs' : ''}  (${b.L.E.length} entries)`);
    for (const x of b.check) console.log(`  ${x.pass ? 'PASS' : (b.cfg.clean ? 'FAIL' : 'DIFF')}  ${x.name}${x.det ? '  [' + x.det + ']' : ''}`);
    if (b.cfg.clean && bad.length) fail = true;
    if (!b.cfg.clean && !bad.length) { console.log('  WARN  no check deviates although defects are planted'); }
  }
  if (OUT) {
    const root = path.join(OUT, `round${ROUND}`);
    fs.rmSync(root, { recursive: true, force: true });
    for (const b of built) {
      const dir = path.join(root, 'cases', b.cfg.slug); fs.mkdirSync(dir, { recursive: true });
      for (const [f, t] of Object.entries(b.files)) fs.writeFileSync(path.join(dir, f), t);
      const kd = path.join(root, 'keys'); fs.mkdirSync(kd, { recursive: true });
      const K = b.key;
      fs.writeFileSync(path.join(kd, `${b.cfg.slug}.md`), `# Answer key - ${K.id} - ${K.name}\n\nRound ${ROUND}, seed ${SEEDS[ROUND]}. ${K.clean ? '**Clean company: zero planted defects.**' : `Planted defects: ${K.planted.length}.`}\n\n## Planted defects\n\n${K.planted.map(p => `### ${p.id} - ${p.type} (${p.severity})\n\n- File: ${p.location.file}\n- Where: ${p.location.where}\n- Before: ${p.location.before}\n- After: ${p.location.after}\n- Amount/delta: ${p.location.delta}\n- Expected finding: ${p.expected}\n- Rule: ${p.rule}\n`).join('\n') || 'None.\n'}\n## Traps (correct items that may look odd; reporting them as errors is a false alarm)\n\n${K.traps.map(t => `- ${t}`).join('\n')}\n\n## Missing documents\n\n${K.missing_documents.map(m => `- ${m.document}: ${m.gap}. ${m.expected}`).join('\n') || 'None: all documents listed in the company profile are provided.'}\n`);
    }
    fs.writeFileSync(path.join(root, 'keys', 'key.json'), JSON.stringify({ round: ROUND, seed: SEEDS[ROUND], companies: built.map(b => b.key) }, null, 2) + '\n');
    console.log(`\nwritten ${built.length} companies to ${root}`);
  }
  if (fail) { console.error('\nSELFCHECK FAILED for a clean company'); process.exit(1); }
}
main();
