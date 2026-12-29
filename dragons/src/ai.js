// שחקני מחשב. מעריכים כל מהלך לפי שווי המצב אחריו; רמה קלה טועה יותר, רמה קשה מתכננת שתי פעולות קדימה.
import { R, B, C, apply, points, split, cap, defense, dragonDefense, handLimit, buildCost, missionCost, reqOk, feedCost, canFeed, buildings, marketRate, upkeep, canPay, burnLeft, GUESTS } from './engine.js';
const sum = o => { let s = 0; for (const k in o) s += o[k]; return s; };
function fork(st) { // עותק קל: רק מה שמהלך משנה
  return { ...st, market: st.market.slice(), rows: { 1: st.rows[1].slice(), 2: st.rows[2].slice(), 3: st.rows[3].slice() }, bag: [], decks: { 1: [], 2: [], 3: [] }, evs: [],
    players: st.players.map(p => ({ ...p, res: { ...p.res }, b: { ...p.b }, disc: { ...p.disc }, hand: p.hand.slice(), flags: p.flags.slice(), dFlags: p.dFlags.slice(), guests: p.guests.slice(), dia: p.dia.slice() })), did: null, guests: st.guests.slice(), diamonds: { ...st.diamonds } };
}
const W = { missions: { missions: 1.35 }, buildings: { buildings: 1.5 }, army: { flags: 1.5 }, dragon: { dragon: 1.5 } };
export const K = { m0: .05, m1: .6, d: .25 };
function progress(p, c) { let n = 0, h = 0; for (const r in c) { n += c[r]; h += Math.min(p.res[r], c[r]); } return n ? h / n : 1; }
export function value(st, i) {
  const p = st.players[i], w = W[p.bias] || {}, wm = w.missions || 1, wb = w.buildings || 1, wa = w.flags || 1, wd = w.dragon || 1, pt = points(p);
  const lead = Math.max(...st.players.map(q => points(q).total)), left = Math.max(1.5, Math.min(14 - st.round * .5, (st.target - lead) * .9)), late = 1 / left;
  let v = 10 * (pt.missions * (1 + (wm - 1) * .4) + pt.buildings * (1 + (wb - 1) * .4) + pt.flags * (1 + (wa - 1) * .4) + pt.dragon * (1 + (wd - 1) * .4));
  v += 10 * pt.special; if (pt.total >= st.target) v += 200;
  st.guests.map(g => { const a = GUESTS[g].ok(p), mine = a >= .999 ? 1 : a * a * .5; let r = 0; st.players.forEach((q, k) => { if (k !== i) r = Math.max(r, GUESTS[g].ok(q)); }); return GUESTS[g].vp * 10 * mine * (a >= .999 ? .95 : r >= .999 ? .5 : .85); }).sort((a, b) => b - a).forEach((x, k) => v += x * [1, .6, .3, .1, .1][k]);
  if (st.wall == null) v += [0, 6, 14, 14][Math.min(3, p.dia.length)];
  const over = Math.max(0, sum(p.res) - cap(p)); v += Math.min(sum(p.res), cap(p)) * .9 - over * .3; for (const r of R) v += Math.min(p.res[r], 3) * (r === 'iron' ? .45 : .2);
  v += Math.min(p.gold, 6) * 1.3 + Math.max(0, p.gold - 6) * .3;
  v += [0, 1, 2, 2.4][p.b.mine] * left * .75 + (p.dragon >= 2 ? left * .8 : 0) + p.b.treasury * left * .35 * wm + [0, .5, 1.6, 2][p.b.academy] * left * .3 + [0, .3, .8, 1.5][p.b.market] * left * .2 + p.b.warehouse * left * .25;
  for (const r of R) v += Math.min(p.disc[r], 3) * left * K.d;
  // משימות ביד
  p.hand.map(m => { const pr = progress(p, missionCost(p, m)), ok = reqOk(p, m) ? 1 : .45; return ((C.mVp[m.tier] * 10 + (C.mGold[m.tier] + p.b.treasury) * 1.3 + left * K.d) * ok * (K.m0 + K.m1 * pr * pr)) * wm; }).sort((a, b) => b - a).forEach((x, k) => v += x * [1, .55, .3, .2][k]);
  // המבנה הבא
  let bb = 0; for (const b of buildings(st)) { const c = buildCost(p, b); if (!c) continue; const l = p.b[b], g = b === 'citadel' ? (C.citadelVp[l + 1] - C.citadelVp[l]) * 10 : l === 2 ? C.l3vp * 10 + 4 + (st.diamonds[b] == null && st.wall == null ? 5 + p.dia.length * 4 : 0) : 3 + l * 2; bb = Math.max(bb, g * .5 * progress(p, c) ** 2); } v += bb * wb;
  // דרקון
  const f = feedCost(p); if (f) v += [4, 9, 22][p.dragon] * wd * .45 * progress(p, f) ** 2 * (p.dragon === 1 && !B.some(b => p.b[b] >= 2) ? .5 : 1); v += [0, 4, 9, 9][p.dragon] * wd;
  if (st.mode === 'full') {
    const open = st.players.map((q, k) => k !== i && p.flags[k] < C.flagCap ? k : -1).filter(k => k >= 0);
    // סיכוי לדגל בתור הבא
    const force = (n, fly) => { let b = 0; for (const k of open) { const q = st.players[k], D = fly ? dragonDefense(q) : defense(q); if (fly && p.dFlags[k] >= C.dragonFlagCap) continue; const s = (n > D ? (n > D + 1 ? .8 : .62) : 0) * (st.shield === k ? .35 : 1); b = Math.max(b, s * (10 * C.flagVp + 1 + Math.min(2, sum(split(q).yard)))); } return b; };
    if (!p.knight && st.players.some(q => q.flags.length)) { const mine = sum(p.flags), top = st.knight == null ? C.knightNeed - 1 : sum(st.players[st.knight].flags); v += Math.max(0, 5 - (top + 1 - mine) * 2) * wa; }
    v += force(p.out, false) * .8 * wa + force(p.guards, false) * .42 * wa + (p.dOut ? force(p.dragon, true) * .8 * wd : p.dragon >= 2 ? force(p.dragon, true) * .35 * wd : 0);
    v += (p.guards + p.out + p.hurt * .4) * 1.1 * wa - upkeep(p.out) * 1.3 - Math.max(0, p.guards + p.out - 6) * 1.5;
    let th = 0; st.players.forEach((q, k) => { if (k === i || st.shield === i || q.flags[i] >= C.flagCap) return; if (q.out > defense(p)) th = Math.max(th, 6); else if (q.guards > defense(p)) th = Math.max(th, 1.8); if (q.dOut && q.dragon > dragonDefense(p)) th = Math.max(th, 5); }); v -= th;
  }
  // לעצור את המוביל
  let top = 0; st.players.forEach((q, k) => { if (k !== i) top = Math.max(top, points(q).total + sum(q.res) * .05); }); return v - top * 2 * (1 + late * 2);
}
export function moves(st, i) {
  const p = st.players[i], o = [], full = st.mode === 'full';
  p.hand.forEach((_, k) => o.push({ t: 'complete', i: k })); for (const id of buildings(st)) if (buildCost(p, id) && canPay(p, buildCost(p, id))) o.push({ t: 'build', id });
  if (p.hand.length < handLimit(p)) for (const tier of [1, 2, 3]) if (p.gold >= C.price[tier]) st.rows[tier].forEach((_, k) => o.push({ t: 'buy', tier, i: k }));
  if (canFeed(p)) o.push({ t: 'feed' });
  const seen = new Set(); for (let a = 0; a < st.market.length; a++) for (let b = a + 1; b < st.market.length; b++) { const k = [st.market[a], st.market[b]].sort().join(); if (!seen.has(k)) { seen.add(k); o.push({ t: 'take', i: [a, b] }); } }
  { const k = st.market.indexOf('iron'); if (k >= 0 && !p.b.academy) o.push({ t: 'take', i: [k] }); else if (st.market.length === 1) o.push({ t: 'take', i: [0] }); } if (st.bagN || st.bag.length) o.push({ t: 'mix' });
  if (full) {
    for (let n = 1; n <= Math.min(3, p.pool, Math.floor(p.gold / C.soldier)); n++) o.push({ t: 'recruit', n });
    for (let n = 1; n <= p.guards; n++) o.push({ t: 'out', n }); if (p.out) o.push({ t: 'back' }); if (p.dragon >= 2 && !p.dOut && p.res.food >= C.dragonOut) o.push({ t: 'dout' });
    st.players.forEach((q, k) => { if (k === i || st.shield === k) return; if (p.ready > defense(q)) o.push({ t: 'attack', to: k }); if (p.dReady && p.dragon > dragonDefense(q)) o.push({ t: 'dattack', to: k }); });
  }
  return o;
}
const trades = (st, i) => { const p = st.players[i], o = []; if (st.traded) return o;
  for (const g of R) { if (p.res[g] >= 3) for (const x of R) if (x !== g) o.push({ t: 'bank', give: g, get: x }); if (p.res[g] >= 2) o.push({ t: 'gold', give: g }); if (g !== 'food' && marketRate(p) && p.res[g] >= marketRate(p)) o.push({ t: 'cook', give: g }); }
  if (p.gold >= 1) o.push({ t: 'food' }); return o; };
const NOISE = { easy: 9, mid: 2.5, hard: 0 };
// המהלך הבא של שחקן מחשב. rand מגיע מבחוץ כדי שהסימולציה תהיה חוזרת.
export function choose(st, i, level = 'mid', rand = Math.random, allow = null) {
  const p = st.players[i], nz = () => (rand() - .5) * 2 * NOISE[level], tryM = (s, m) => { const f = fork(s); return apply(f, i, m, true) ? null : f; };
  if (burnLeft(p)) { let n = burnLeft(p); const w = split(p).wh, res = {}; for (const r of [...p.keep].reverse()) { const k = Math.min(n, w[r]); if (k) res[r] = k; n -= k; } return { t: 'burn', res }; }
  if (st.pend) { const o = []; if (st.pend.k === 'pick') st.market.forEach((_, k) => o.push({ t: 'pick', i: k })); else { const y = split(st.players[st.pend.to]).yard, l = R.flatMap(r => Array(y[r]).fill(r)), n = Math.min(st.pend.n, l.length); if (n < 2) for (const r of new Set(l)) o.push({ t: 'loot', res: { [r]: 1 } }); else for (let a = 0; a < l.length; a++) for (let b = a + 1; b < l.length; b++) o.push({ t: 'loot', res: l[a] === l[b] ? { [l[a]]: 2 } : { [l[a]]: 1, [l[b]]: 1 } }); if (!n) o.push({ t: 'loot', res: {} }); }
    return o.map(m => { const f = tryM(st, m); return [f ? value(f, i) : -1e9, m]; }).sort((a, b) => b[0] - a[0])[0][1]; }
  if (p.hurt && p.res.food >= 3) return { t: 'heal' };
  const base = value(st, i);
  if (st.acts < 1) { let best = null, bv = base + .8; if (level !== 'easy') for (const m of trades(st, i)) { const f = tryM(st, m); if (f) { const v = value(f, i); if (v > bv) { bv = v; best = m; } } } return best || { t: 'end' }; }
  const evalAll = (s, tr) => { const o = []; for (const m of [...moves(s, i), ...(tr ? trades(s, i) : [])]) { if (allow && !allow(m)) continue; const f = tryM(s, m); if (f) o.push({ m, f, v: value(f, i) + nz() }); } return o.sort((a, b) => b.v - a.v); };
  const opt = evalAll(st, level !== 'easy'); if (!opt.length) return { t: 'end' };
  if (level === 'hard' || st.acts > 0) for (const x of opt.slice(0, level === 'hard' ? 10 : level === 'mid' ? 4 : 0)) { if (x.f.acts > 0) { const y = evalAll(x.f, false)[0]; if (y) x.v = Math.max(x.v, y.v); } }
  opt.sort((a, b) => b.v - a.v); return opt[0].m;
}
// האם לקבל הצעת סחר
export function wants(st, i) { const f = fork(st); return !apply(f, i, { t: 'accept' }) && value(f, i) > value(st, i) + 1; }
// מריץ את כל תורות המחשב עד שמגיע תור של אדם, ועונה להצעות סחר.
export function runAI(st, rand = Math.random) {
  if (st.offer) { const k = st.players.findIndex((p, i) => p.ai && i !== st.offer.p && wants(st, i)); if (k >= 0) apply(st, k, { t: 'accept' }); }
  st.players.forEach((p, i) => { if (p.ai && burnLeft(p)) apply(st, i, choose(st, i, p.ai, rand)); });
  for (let g = 0; g < 200 && !st.over && st.players[st.turn].ai; g++) playOne(st, st.players[st.turn].ai, rand);
}
export function playOne(st, level, rand = Math.random) { const i = st.turn; if (apply(st, i, choose(st, i, level, rand))) apply(st, i, { t: 'end' }); }
