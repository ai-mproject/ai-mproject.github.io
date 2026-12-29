// AI players. They see only what a person at the table sees: before trying a move the seed is replaced and the
// decks are hidden, so they can't peek at the next draw.
import { R, BLD, points, FAMILY, CFG, apply, clone, vp, split, defense, handLimit, buildCost, missionCost, reqOk, feedCost, feedNeedsBuilding, canTarget, upkeep, wanted, canPay, sum, cap, spill, marketRate } from './engine.js';

const PATHS = { // small leanings, so the four opponents don't all play alike
  missions: { m: 1.15, b: 1, d: .95, w: .9 }, buildings: { m: .97, b: 1.15, d: .95, w: .9 },
  army: { m: .97, b: .97, d: .92, w: 1.5 }, dragon: { m: .97, b: 1, d: 1.25, w: .95 },
};
const ENG = 3; // weight of the economy, found by test/sim.mjs
const EVEN = { m: 1, b: 1, d: 1, w: 1 };

/** How good the position is for player i, in points × 100. */
export function value(s, i, W = EVEN) {
  let p = s.players[i]; const my = vp(p);
  if (sum(p.res) > cap(p)) { p = { ...p, res: { ...p.res } }; spill(p); } // what has no room is lost at the end of the turn
  if (s.over) return s.winner === i ? 1e5 : -1e5;
  const lead = Math.max(...s.players.map(vp)), left = Math.max(.12, 1 - lead / s.target); // how much of the game remains
  let v = my * 100;
  const have0 = points(p), more = (path, n) => Math.min(CFG.pathMax, have0[path] + n) - have0[path]; // points that would really count
  v += Math.min(p.gold, 6) * 11 + Math.max(0, p.gold - 6) * 3;
  // engine pieces are worth more early
  const e = left * W.b * ENG;
  v += [0, 75, 135, 160][p.b.mine] * e + [0, 0, 28, 45][p.b.warehouse] * e + [0, 18, 55, 70][p.b.academy] * e + [0, 14, 26, 36][p.b.market] * e + p.b.treasury * 20 * e;
  for (const r of R) v += Math.min(p.disc[r], 4) * 26 * left;
  v += [0, 40, 125, 135][p.dragon] * left * W.d;
  // plans: how close is each goal
  const plans = [];
  const prog = (c, gain) => { let need = 0, have = 0; for (const r in c) { need += c[r]; have += Math.min(c[r], p.res[r]); } if (need) plans.push(gain * Math.pow(have / need, 1.6) * .8); };
  for (const m of p.hand) { const g = (more('missions', m.vp) * 100 + m.gold * 11 + 26 * left + p.b.treasury * 8) * W.m; v += 10; prog(missionCost(p, m), reqOk(p, m) ? g : g * .55); }
  for (const { id } of BLD) {
    if (s.mode === 'family' && !FAMILY.includes(id)) continue;
    const c = buildCost(p, id); if (!c) continue;
    const l = p.b[id] + 1;
    const pts = Math.max(l < 3 ? 25 * left : 0, more('buildings', id === 'citadel' ? CFG.vpCit[l] - CFG.vpCit[l - 1] : l === 3 ? CFG.vpL3 : 0) * 100);
    prog(c, (pts + (id === 'mine' ? 60 : 20) * left) * W.b);
  }
  const f = feedCost(p); if (f) prog(f, (more('dragon', CFG.vpDragon[p.dragon + 1] - CFG.vpDragon[p.dragon]) * 100 + [40, 85, 20][p.dragon] * left) * W.d * (feedNeedsBuilding(p) ? .5 : 1));
  plans.sort((a, b) => b - a);
  v += (plans[0] || 0) + (plans[1] || 0) * .55 + (plans[2] || 0) * .25;
  for (const r of R) v += Math.min(p.res[r], 5) * (r === 'iron' ? 7 : 5);
  if (s.mode === 'full') {
    v += Math.min(p.guards, 4) * 15 * W.w;
    let best = 0;
    s.players.forEach((t, j) => {
      if (j === i) return;
      const room = p.flags[j] < CFG.flagMax ? 1 : .15, sh = canTarget(s, i, j) ? 1 : .45;
      const loot = sum(split(t).yard);
      const F = more('flags', CFG.flagVp) * 100 + CFG.lootGold * 11;
      if (p.out > defense(t)) best = Math.max(best, (F * .62 + loot * 4) * room * sh);
      else if (p.guards + p.out > defense(t)) best = Math.max(best, F * .3 * room * sh);
      if (p.dragonOut && p.dragon > (t.dragonOut ? 0 : t.dragon)) v += F * .55 * room * sh / (s.players.length - 1) * 1.6;
      // danger at my own gate
      if (canTarget(s, j, i)) {
        if (t.out > defense(p)) v -= 38 + sum(split(p).yard) * 5;
        if (t.dragonOut && t.dragon > (p.dragonOut ? 0 : p.dragon)) v -= 32;
      }
    });
    v += best * W.w;
    if (p.out && p.res.food < upkeep(p.out)) v -= 45;
  }
  let opp = 0; s.players.forEach((t, j) => { if (j !== i) opp = Math.max(opp, vp(t)); });
  return v - opp * 22;
}

const combos = (n, k) => { const o = []; (function f(a, st) { if (a.length === k) { o.push(a); return; } for (let x = st; x < n; x++) f([...a, x], x + 1); })([], 0); return o; };
export function mainActions(s, i) {
  const p = s.players[i], o = [], seen = new Set();
  const k = Math.min(CFG.take, s.market.length);
  for (const ids of combos(s.market.length, k)) { const key = ids.map(x => s.market[x]).sort().join(); if (!seen.has(key)) { seen.add(key); o.push({ a: 'take', ids }); } }
  if (!k) o.push({ a: 'take', ids: [], blind: true });
  p.hand.forEach((m, x) => { if (reqOk(p, m) && canPay(p, missionCost(p, m))) o.push({ a: 'done', i: x }); });
  for (const { id } of BLD) { if (s.mode === 'family' && !FAMILY.includes(id)) continue; const c = buildCost(p, id); if (c && canPay(p, c)) o.push({ a: 'build', id }); }
  for (const t of [1, 2, 3]) s.rows[t].forEach((m, x) => {
    if (p.gold >= m.price && p.hand.length < handLimit(p)) o.push({ a: 'buy', tier: t, i: x });
    if (p.gold >= m.price + CFG.rushGold && reqOk(p, m) && canPay(p, missionCost(p, m))) o.push({ a: 'buy', tier: t, i: x, rush: true });
  });
  const f = feedCost(p); if (f && canPay(p, f) && !feedNeedsBuilding(p)) o.push({ a: 'feed' });
  if (p.gold < CFG.goldCap - 1) o.push({ a: 'gold' });
  if (s.mode === 'full') {
    for (let n = 1; n <= Math.min(4, p.pool, Math.floor(p.gold / CFG.recruit)); n++) o.push({ a: 'recruit', n });
    for (let n = 1; n <= p.guards; n++) o.push({ a: 'out', n });
    if (p.out) o.push({ a: 'back' });
    if (p.dragon >= 2 && !p.dragonOut && p.res.food >= CFG.dragonOut) o.push({ a: 'dout' });
    s.players.forEach((t, j) => { if (!canTarget(s, i, j)) return; if (p.outReady) o.push({ a: 'attack', to: j }); if (p.dragonReady) o.push({ a: 'dattack', to: j }); });
  }
  return o;
}
function tradeActions(s, i) {
  const p = s.players[i], o = []; if (p.trade) return o;
  for (const g of R) {
    if (p.res[g] >= 3) for (const t of R) if (t !== g) o.push({ a: 'bank', give: g, get: t });
    if (p.res[g] >= 2 && p.gold < CFG.goldCap) o.push({ a: 'sell', give: g });
    if (g !== 'food' && marketRate(p) && p.res[g] >= marketRate(p)) o.push({ a: 'shop', give: g });
  }
  if (p.b.mine && p.gold) o.push({ a: 'food' });
  return o;
}
function blindCopy(s, seed) { const c = clone(s); c.rng = seed; return c; }

/** Would the AI accept this offer? */
export function acceptOffer(s, i) {
  const c = blindCopy(s, 7), before = value(c, i); const r = apply(c, i, { a: 'answer', yes: true });
  return !r.err && value(c, i) > before + 6;
}

/** Best {move, v}: one-step look, and for 'hard' also my own next turns after the best few. */
function best(s, i, W, deep, noise, rand) {
  const list = mainActions(s, i).map((a, k) => { const c = blindCopy(s, 1000 + k); return apply(c, i, a).err ? null : { a, c, v: value(c, i, W) + (noise ? (rand() - .5) * noise : 0) }; }).filter(Boolean).sort((x, y) => y.v - x.v);
  if (!list.length) return { a: { a: 'pass' }, v: -1e9 };
  if (deep) {
    for (const x of list.slice(0, 7)) {
      let c = x.c, tot = 0, w = 1;
      for (let d = 0; d < 2; d++) {
        const p = c.players[i]; if (c.over) break;
        p.act = false; p.trade = false; p.outReady = p.out; p.dragonReady = p.dragonOut; // my next turn, the others standing still
        if (p.out) p.res.food = Math.max(0, p.res.food - upkeep(p.out));
        const inc = [0, 1, 2, 2][p.b.mine] + (p.dragon >= 2 ? 1 : 0); for (let k = 0; k < inc; k++) p.res[wanted(p, p.b.mine >= 3)]++;
        const n = best(c, i, W, false, 0); w *= .8; tot += w * (n.v - value(c, i, W)); if (!n.c) break; c = n.c;
      }
      x.v += tot * .55;
    }
    list.sort((x, y) => y.v - x.v);
  }
  return list[0];
}

/** The whole turn of an AI player, as a list of actions ending with 'end'. */
export function plan(s, i, level = s.players[i].ai || 'medium', rand = Math.random) {
  const W = PATHS[s.players[i].path] || EVEN, out = [];
  let c = clone(s);
  const go = a => { if (!apply(c, i, a).err) out.push(a); };
  while (c.players[i].inc.length) { const p = c.players[i], n = out.length; go({ a: 'income', r: wanted(p, p.inc.includes(1)) }); if (out.length === n) break; }
  if (level === 'easy') { // friendly beginner: a random choice among the reasonable moves, no trading
    const l = mainActions(c, i).map((a, k) => { const x = blindCopy(c, k + 1); return apply(x, i, a).err ? null : { a, v: value(x, i, W) + (rand() - .5) * 90 }; }).filter(Boolean).sort((x, y) => y.v - x.v);
    out.push(l[Math.min(l.length - 1, Math.floor(rand() * 2.2))]?.a || { a: 'pass' }, { a: 'end' }); return out;
  }
  { // drop missions that lead nowhere: hand full and nothing close
    const p = c.players[i];
    if (p.hand.length >= handLimit(p)) { const far = m => { const k = missionCost(p, m); let n = 0; for (const r in k) n += Math.max(0, k[r] - p.res[r]); return n + (reqOk(p, m) ? 0 : 3) + (sum(k) > cap(p) ? 9 : 0); };
      const x = p.hand.map(far), w = x.indexOf(Math.max(...x)); if (x[w] >= 5 && Math.min(...x) > 0) go({ a: 'drop', i: w }); }
  }
  if (c.players[i].wounded && c.players[i].res.food >= 4) go({ a: 'heal' });
  const noise = level === 'medium' ? 30 : 0, deep = level === 'hard';
  let top = best(c, i, W, false, 0), tr = null;
  for (const t of tradeActions(c, i)) { const x = blindCopy(c, 5); if (apply(x, i, t).err) continue; const b = best(x, i, W, false, 0); if (b.v > top.v + 8) { top = b; tr = t; } }
  if (tr) go(tr);
  go(best(c, i, W, deep, noise, rand).a);
  if (sum(c.players[i].res) > cap(c.players[i])) { // choose what to keep
    let bv = -1e9, br = null; for (const r of [null, ...R]) { const x = clone(c); x.players[i].first = r; const v = value(x, i, W); if (v > bv) { bv = v; br = r; } }
    if (br !== c.players[i].first) go({ a: 'first', r: br || c.players[i].first });
  }
  out.push({ a: 'end' });
  return out;
}
