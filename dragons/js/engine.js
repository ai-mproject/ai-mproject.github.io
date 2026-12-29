// ממלכת הדרקונים — rules engine. Pure state + actions: the browser, the AI players, the server and the
// simulations all run this same file. No drawing, no network, no Date/Math.random (the seed lives in the state).

export const R = ['wood', 'stone', 'iron', 'food'];
export const RN = { wood: 'עץ', stone: 'אבן', iron: 'ברזל', food: 'מזון' };
export const BLD = [
  { id: 'warehouse', n: 'מחסן' }, { id: 'mine', n: 'מכרה' }, { id: 'market', n: 'שוק' },
  { id: 'academy', n: 'אקדמיה' }, { id: 'treasury', n: 'בית אוצר' }, { id: 'citadel', n: 'מצודה' },
];
export const FAMILY = ['warehouse', 'mine', 'market', 'academy'];
export const STAGE = ['ביצה', 'דרקון צעיר', 'דרקון בוגר', 'דרקון אגדי'];
export const EMB = ['טירה', 'אלון', 'נץ', 'סוס'];
const LV = ['wood', 'stone', 'iron'];
const KEEP = ['iron', 'stone', 'food', 'wood']; // most valuable first

// Every tunable number of the game (balanced by test/sim.mjs)
export const CFG = {
  target: 15, maxRounds: 40,
  pathMax: 8,                        // each of the four paths counts up to 8 points, so nobody wins on one path
  start: 7, gold: [5, 4, 3, 3], goldCap: 10, market: 5, take: 4, // earlier seats get a little more gold: moving first is a disadvantage
  bag1: { wood: 20, stone: 15, food: 16, iron: 8 },
  bag2: { wood: 10, stone: 15, iron: 20, food: 10, wild: 2, harvest: 2, fair: 2 },
  wh: [0, 4, 6, 8], yard: 3,
  build: [2, 2, 3], citadel: [3, 3, 4],
  vpL3: 2, vpCit: [0, 1, 3, 5],
  tier: [null, { n: 3, price: 1, gold: 3, vp: 1 }, { n: 5, price: 2, gold: 3, vp: 2 }, { n: 7, price: 3, gold: 0, vp: 4 }],
  rushGold: 1,                       // buy and complete in one action costs this much more gold
  feed: [{ food: 2 }, { food: 4 }, { food: 6, iron: 1 }], vpDragon: [0, 1, 3, 6],
  recruit: 1, soldiers: 10, infirmary: 3, flagVp: 2, flagMax: 2, loot: 3, lootGold: 3,
  dragonOut: 3, burn: [0, 0, 2, 3], hand: 2, wildGuards: 2,
};

const NAMES = [null,
  ['גשר עץ על הנחל', 'טחנת קמח', 'באר לכפר', 'גדר לעדר', 'מגדל תצפית', 'סככת דייגים', 'רפת חלב', 'בית מלאכה', 'שביל ליער', 'תנור לחם', 'מזח קטן', 'גינת ירק', 'כוורות דבש', 'אסם חיטה', 'שלט דרכים'],
  ['דרך אבן לעיר', 'מקדש הכפר', 'נמל דייגים', 'חומת הכפר', 'מגדל שעון', 'אכסניה לסוחרים', 'בית מרחץ', 'גשר אבן', 'כיכר השוק', 'בית ספר', 'אורוות המלך', 'מזרקת העיר'],
  ['שער הממלכה', 'מבצר ההרים', 'מכרה הכסף העמוק', 'חגיגת הדרקונים', 'סוללת החוף', 'היכל האבירים', 'מגדל הקוסם', 'ארמון הקיץ', 'ספריית העתיקות', 'זירת האלופים']];
export const REQN = { army: '2 חיילים מחוץ לחומה', dragon: 'דרקון צעיר ומעלה', building: 'מבנה ברמה 2' };

// ---------- randomness ----------
function rnd(s, n) { // mulberry32
  s.rng = (s.rng + 0x6D2B79F5) | 0;
  let t = Math.imul(s.rng ^ (s.rng >>> 15), 1 | s.rng);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return Math.floor(((t ^ (t >>> 14)) >>> 0) / 4294967296 * n);
}
const pick = (s, a) => a[rnd(s, a.length)];
function shuffle(s, a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(s, i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; }
export const sum = o => { let t = 0; for (const k in o) t += o[k]; return t; };

// ---------- setup ----------
/** seats: [{name, ai: null|'easy'|'medium'|'hard', path?}] ; opts: {mode:'full'|'family', target, seed} */
export function newGame(seats, opts = {}) {
  const s = {
    v: 4, mode: opts.mode || 'full', target: opts.target || CFG.target, rng: (opts.seed || 1) | 0,
    round: 1, turn: 0, over: false, winner: null, shield: null, shieldEnds: false, offer: null,
    bag: { ...CFG.bag1 }, bag2: false, market: [], rows: { 1: [], 2: [], 3: [] }, decks: { 1: [], 2: [], 3: [] },
    civ: [0, 0, 0, 0],
    players: seats.map((x, i) => ({
      name: x.name, ai: x.ai || null, path: x.path || null, emb: i,
      res: { wood: 0, stone: 0, iron: 0, food: 0 }, gold: CFG.gold[i], first: null,
      b: { warehouse: 1, mine: 0, market: 0, academy: 0, treasury: 0, citadel: 0 }, disc: { wood: 0, stone: 0, iron: 0, food: 0 },
      hand: [], done: 0, vpM: 0, dragon: 0, dragonOut: false, dragonReady: false,
      pool: CFG.soldiers, guards: 0, out: 0, outReady: 0, wounded: 0, flags: seats.map(() => 0),
      act: false, trade: false, inc: [],
    })),
  };
  const ev = [];
  let id = 0;
  for (const t of [1, 2, 3]) {
    const names = shuffle(s, NAMES[t].slice());
    s.decks[t] = names.map(n => mission(s, t, ++id, n));
    for (let j = 0; j < 4; j++) s.rows[t].push(s.decks[t].pop());
  }
  s.players.forEach(p => { for (let i = 0; i < CFG.start; i++) p.res[drawPlain(s)]++; p.hand.push(s.decks[1].pop()); });
  refill(s, ev);
  begin(s, ev);
  return { s, ev };
}
function mission(s, tier, id, name) {
  const T = CFG.tier[tier], cost = { wood: 0, stone: 0, iron: 0, food: 0 };
  const pool = tier === 1 ? ['wood', 'wood', 'stone', 'food'] : tier === 2 ? ['wood', 'stone', 'stone', 'iron', 'food'] : ['stone', 'iron', 'iron', 'food', 'wood'];
  for (let i = 0; i < T.n; i++) cost[pick(s, pool)]++;
  const m = { id, tier, name, cost, sym: pick(s, tier === 1 ? ['wood', 'stone', 'food'] : R), price: T.price, gold: T.gold, vp: T.vp };
  if (tier === 3) m.req = pick(s, s.mode === 'family' ? ['dragon', 'building'] : ['army', 'dragon', 'building']);
  return m;
}

// ---------- bag and market ----------
function drawAny(s) {
  let n = sum(s.bag); if (!n) return null;
  let k = rnd(s, n);
  for (const t in s.bag) { if (k < s.bag[t]) { s.bag[t]--; return t; } k -= s.bag[t]; }
}
function drawPlain(s) { let t; do t = drawAny(s); while (t && !R.includes(t)); return t; }
function draw(s, ev) { for (; ;) { const t = drawAny(s); if (!t || R.includes(t)) return t; event(s, t, ev); } }
function refill(s, ev) {
  const got = [];
  while (s.market.length < CFG.market) { const t = draw(s, ev); if (!t) break; s.market.push(t); got.push(t); }
  if (got.length) ev.push({ t: 'refill', rs: got });
}
function event(s, t, ev) {
  if (t === 'wild') {
    if (s.mode === 'family') { // everyone together gives 6 food, or everyone loses one from the yard
      let need = 6; const give = s.players.map(() => 0);
      if (sum(s.players.map(p => p.res.food)) >= need) {
        for (let i = s.turn; need > 0; i = (i + 1) % s.players.length) if (s.players[i].res.food > 0) { s.players[i].res.food--; give[i]++; need--; }
        ev.push({ t: 'wildCo', ok: true, give }); return;
      }
    }
    const hit = [], brave = [];
    s.players.forEach((p, i) => {
      if (s.mode === 'full' && p.guards >= CFG.wildGuards) { p.gold = Math.min(CFG.goldCap, p.gold + 1); brave.push(i); return; }
      if (defense(p) > 0) return;
      const y = split(p).yard, r = [...KEEP].reverse().find(k => y[k] > 0);
      if (r) { p.res[r]--; hit.push([i, r]); }
    });
    ev.push(s.mode === 'family' ? { t: 'wildCo', ok: false, hit } : { t: 'wild', hit, brave });
  } else if (t === 'harvest') { s.players.forEach(p => p.res.food++); ev.push({ t: 'harvest' }); }
  else if (t === 'fair') { s.market.forEach(r => s.bag[r]++); s.market = []; ev.push({ t: 'fair' }); }
}

// ---------- helpers (also used by the screen) ----------
export function points(p) {
  let l3 = 0; for (const k in p.b) if (k !== 'citadel' && p.b[k] >= 3) l3 += CFG.vpL3;
  const o = { missions: p.vpM, buildings: l3 + CFG.vpCit[p.b.citadel], dragon: CFG.vpDragon[p.dragon], flags: sum(p.flags) * CFG.flagVp };
  for (const k in o) o[k] = Math.min(CFG.pathMax, o[k]);
  o.total = o.missions + o.buildings + o.dragon + o.flags; return o;
}
export const vp = p => points(p).total;
export const cap = p => CFG.wh[p.b.warehouse] + CFG.yard;
/** What sits safely in the warehouse and what lies in the open yard. p.first = the resource the player wants safe first. */
export function split(p) {
  const order = p.first ? [p.first, ...KEEP.filter(r => r !== p.first)] : KEEP;
  const wh = {}, yard = {}; let room = CFG.wh[p.b.warehouse], y = CFG.yard;
  for (const r of order) { const n = Math.min(p.res[r], room); wh[r] = n; room -= n; }
  for (const r of order) { const n = Math.min(p.res[r] - wh[r], y); yard[r] = n; y -= n; }
  return { wh, yard };
}
export const defense = p => p.guards + (p.dragon >= 1 && !p.dragonOut ? 1 : 0);
export const handLimit = p => CFG.hand + (p.b.academy >= 1 ? 1 : 0) + (p.b.academy >= 3 ? 1 : 0);
export function buildCost(p, id) {
  const l = p.b[id]; if (l >= 3) return null;
  const t = LV[l], n = (id === 'citadel' ? CFG.citadel : CFG.build)[l] - p.disc[t] - (p.b.academy >= 2 ? 1 : 0);
  return { [t]: Math.max(1, n) };
}
export function missionCost(p, m) {
  const c = {}; let tot = 0; for (const r of R) { c[r] = Math.max(0, m.cost[r] - p.disc[r]); tot += c[r]; }
  if (!tot) c[R.reduce((a, r) => m.cost[r] > m.cost[a] ? r : a, 'wood')] = 1;
  return c;
}
export const canPay = (p, c) => { for (const r in c) if (p.res[r] < c[r]) return false; return true; };
const pay = (p, c) => { for (const r in c) p.res[r] -= c[r]; };
export const reqOk = (p, m) => !m.req || (m.req === 'army' ? p.out >= 2 : m.req === 'dragon' ? p.dragon >= 1 : Object.values(p.b).some(l => l >= 2));
export const upkeep = n => n === 0 ? 0 : n <= 4 ? 1 : n <= 6 ? 2 : n <= 8 ? 3 : 5;
export function feedCost(p) {
  const f = CFG.feed[p.dragon]; if (!f) return null;
  return { ...f, food: Math.max(1, f.food - p.disc.food) };
}
export const feedNeedsBuilding = p => p.dragon === 1 && !Object.values(p.b).some(l => l >= 2);
export const canTarget = (s, i, j) => i !== j && s.shield !== j;
export const foodPerGold = p => p.b.mine >= 3 ? 3 : 2;
export const marketRate = p => [0, 3, 2, 1][p.b.market];
const nextTurn = (s, i) => (i + 1) % s.players.length;

/** Throws out what has no room, cheapest first, the player's chosen resource last. */
export function spill(p) {
  const lost = [], order = [...KEEP].reverse().filter(r => r !== p.first).concat(p.first ? [p.first] : []);
  for (let over = sum(p.res) - cap(p); over > 0; over--) { const r = order.find(k => p.res[k] > 0); p.res[r]--; lost.push(r); }
  return lost;
}

// ---------- turn flow ----------
function begin(s, ev) {
  const p = s.players[s.turn];
  p.act = false; p.trade = false; p.outReady = p.out; p.dragonReady = p.dragonOut;
  p.inc = Array([0, 1, 2, 2][p.b.mine]).fill(p.b.mine >= 3 ? 1 : 0); // 1 = iron allowed
  if (p.dragon >= 2) p.inc.push(1);
  ev.push({ t: 'turn', p: s.turn, round: s.round });
}
/** The resource this player is most short of, for automatic income. */
export function wanted(p, iron) {
  const need = {}; for (const r of R) need[r] = 0;
  const add = (c, w) => { for (const r in c) need[r] += Math.max(0, c[r] - p.res[r]) * w; };
  p.hand.forEach(m => add(missionCost(p, m), 1));
  const f = feedCost(p); if (f && p.dragon < 3) add(f, .5);
  for (const k in p.b) { const c = buildCost(p, k); if (c) add(c, .15); }
  return R.filter(r => iron || r !== 'iron').reduce((a, r) => need[r] > need[a] ? r : a, 'wood');
}
function takeIncome(s, i, r, ev) {
  const p = s.players[i], k = r === 'iron' ? p.inc.indexOf(1) : Math.max(p.inc.indexOf(0), p.inc.indexOf(0) < 0 ? 0 : -1);
  if (k < 0 || !p.inc.length) return false;
  p.inc.splice(k, 1); p.res[r]++; ev.push({ t: 'income', p: i, r }); return true;
}
function endTurn(s, ev) {
  const i = s.turn, p = s.players[i];
  while (p.inc.length) takeIncome(s, i, wanted(p, p.inc.includes(1)), ev) || p.inc.pop();
  s.offer = null;
  const c = upkeep(p.out);
  if (c) {
    if (p.res.food >= c) { p.res.food -= c; ev.push({ t: 'upkeep', p: i, food: c }); }
    else { ev.push({ t: 'hungry', p: i, n: p.out }); p.guards += p.out; p.out = 0; p.outReady = 0; }
  }
  const lost = spill(p); lost.forEach(r => s.bag[r]++);
  if (lost.length) ev.push({ t: 'spill', p: i, rs: lost });
  if (s.players.length === 2 && s.shield === i) { s.shield = null; ev.push({ t: 'shield', p: null }); }
  s.turn = nextTurn(s, i);
  if (s.turn === 0) {
    if (Math.max(...s.players.map(vp)) >= s.target || s.round >= CFG.maxRounds) return finish(s, ev);
    s.round++;
    if (s.round === 3 && !s.bag2) {
      for (const k in CFG.bag2) if (s.mode === 'full' || k !== 'x') s.bag[k] = (s.bag[k] || 0) + CFG.bag2[k];
      s.bag2 = true; ev.push({ t: 'bag2' });
    }
  }
  begin(s, ev);
}
function finish(s, ev) {
  s.over = true;
  const rank = s.players.map((p, i) => i).sort((a, b) => {
    const A = s.players[a], B = s.players[b];
    return vp(B) - vp(A) || B.dragon - A.dragon || B.done - A.done || B.gold - A.gold;
  });
  s.winner = rank[0]; ev.push({ t: 'over', winner: rank[0], rank });
}
function giveShield(s, j, ev) { s.shield = j; ev.push({ t: 'shield', p: j }); }
function wound(p, n) { const a = Math.min(CFG.infirmary - p.wounded, n); p.wounded += a; p.pool += n - a; }
function flag(p, j) { if (p.flags[j] >= CFG.flagMax) return false; p.flags[j]++; return true; }
const gainGold = (p, n) => { p.gold = Math.min(CFG.goldCap, p.gold + n); };

// ---------- actions ----------
const MAIN = {
  take(s, p, i, a, ev) { // {ids:[market indexes], blind:bool}
    const ids = [...new Set(a.ids || [])].filter(k => Number.isInteger(k) && k >= 0 && k < s.market.length);
    if (ids.length + (a.blind ? 1 : 0) > CFG.take || (!ids.length && !a.blind)) return 'קח עד ' + CFG.take + ' משאבים';
    const rs = ids.sort((x, y) => y - x).map(k => s.market.splice(k, 1)[0]);
    let blind = null;
    if (a.blind) { blind = draw(s, ev); if (blind) rs.push(blind); }
    rs.forEach(r => p.res[r]++);
    ev.push({ t: 'take', p: i, rs, blind });
    refill(s, ev);
    if (s.market.length === CFG.market && R.some(r => s.market.filter(x => x === r).length >= 4)) { s.market.forEach(r => s.bag[r]++); s.market = []; ev.push({ t: 'fair' }); refill(s, ev); }
  },
  gold(s, p, i, a, ev) { if (p.gold >= CFG.goldCap) return 'ארנק הזהב מלא'; gainGold(p, 2); ev.push({ t: 'gold', p: i, n: 2 }); },
  build(s, p, i, a, ev) { // {id}
    if (!(a.id in p.b) || (s.mode === 'family' && !FAMILY.includes(a.id))) return 'אין מבנה כזה';
    const c = buildCost(p, a.id); if (!c) return 'המבנה כבר ברמה הגבוהה ביותר';
    if (!canPay(p, c)) return 'חסרים משאבים';
    pay(p, c); p.b[a.id]++; ev.push({ t: 'build', p: i, id: a.id, l: p.b[a.id], c });
  },
  buy(s, p, i, a, ev) { // {tier, i, rush}
    const m = s.rows[a.tier]?.[a.i]; if (!m) return 'המשימה כבר לא כאן';
    const price = m.price + (a.rush ? CFG.rushGold : 0);
    if (p.gold < price) return 'חסר זהב';
    if (a.rush) { if (!reqOk(p, m)) return 'חסרה דרישה: ' + REQN[m.req]; if (!canPay(p, missionCost(p, m))) return 'חסרים משאבים'; }
    else if (p.hand.length >= handLimit(p)) return 'אין מקום לעוד משימה';
    p.gold -= price; s.rows[a.tier].splice(a.i, 1);
    const nw = s.decks[a.tier].pop(); if (nw) s.rows[a.tier].push(nw);
    ev.push({ t: 'buy', p: i, m, gold: price });
    if (a.rush) complete(p, i, m, ev); else p.hand.push(m);
  },
  done(s, p, i, a, ev) { // {i}
    const m = p.hand[a.i]; if (!m) return 'אין משימה כזו';
    if (!reqOk(p, m)) return 'חסרה דרישה: ' + REQN[m.req];
    if (!canPay(p, missionCost(p, m))) return 'חסרים משאבים';
    p.hand.splice(a.i, 1); complete(p, i, m, ev);
  },
  feed(s, p, i, a, ev) {
    const c = feedCost(p); if (!c) return 'הדרקון כבר אגדי';
    if (feedNeedsBuilding(p)) return 'צריך קודם מבנה ברמה 2';
    if (!canPay(p, c)) return 'חסר אוכל לדרקון';
    pay(p, c); p.dragon++; ev.push({ t: 'feed', p: i, stage: p.dragon, c });
  },
  recruit(s, p, i, a, ev) { // {n}
    const n = Math.min(a.n | 0, p.pool, Math.floor(p.gold / CFG.recruit)); if (n < 1) return 'חסר זהב לגיוס';
    p.gold -= n * CFG.recruit; p.pool -= n; p.guards += n; ev.push({ t: 'recruit', p: i, n });
  },
  out(s, p, i, a, ev) { const n = Math.min(a.n | 0, p.guards); if (n < 1) return 'אין שומרים להוציא'; p.guards -= n; p.out += n; ev.push({ t: 'out', p: i, n }); },
  back(s, p, i, a, ev) { if (!p.out) return 'אין חיילים בחוץ'; ev.push({ t: 'back', p: i, n: p.out }); p.guards += p.out; p.out = 0; p.outReady = 0; },
  dout(s, p, i, a, ev) {
    if (p.dragon < 2) return 'רק דרקון בוגר יוצא'; if (p.dragonOut) return 'הדרקון כבר בחוץ'; if (p.res.food < CFG.dragonOut) return 'צריך ' + CFG.dragonOut + ' מזון';
    p.res.food -= CFG.dragonOut; p.dragonOut = true; ev.push({ t: 'dout', p: i });
  },
  attack(s, p, i, a, ev) { // {to}
    const t = s.players[a.to]; if (!t || !canTarget(s, i, a.to)) return 'השחקן הזה מוגן'; if (p.outReady < 1) return 'רק חיילים שהיו בחוץ בתחילת התור תוקפים';
    const A = p.outReady, D = defense(t), hurt = Math.min(A, Math.ceil(D / 2)), ok = A > D;
    const e = { t: 'attack', p: i, to: a.to, A, D, ok, hurt, loot: [], lost: 0, flag: false, gold: 0 };
    if (ok) {
      e.lost = Math.floor(t.guards / 2); t.guards -= e.lost; wound(t, e.lost);
      const y = split(t).yard;
      for (const r of KEEP) while (y[r] > 0 && e.loot.length < CFG.loot) { y[r]--; t.res[r]--; p.res[r]++; e.loot.push(r); }
      e.gold = CFG.lootGold; gainGold(p, e.gold);
      e.flag = flag(p, a.to);
    }
    p.out -= A; p.outReady = 0; wound(p, hurt); p.guards += A - hurt; ev.push(e);
    if (ok) giveShield(s, a.to, ev);
  },
  dattack(s, p, i, a, ev) { // {to}
    const t = s.players[a.to]; if (!t || !canTarget(s, i, a.to)) return 'השחקן הזה מוגן'; if (!p.dragonReady) return 'הדרקון יתקוף רק בתור הבא';
    const me = p.dragon, them = t.dragonOut ? 0 : t.dragon, ok = me > them;
    const e = { t: 'dattack', p: i, to: a.to, me, them, ok, burn: [], flag: false };
    if (ok) {
      const w = split(t).wh;
      for (const r of [...KEEP].reverse()) while (w[r] > 0 && e.burn.length < CFG.burn[me]) { w[r]--; t.res[r]--; s.bag[r]++; e.burn.push(r); }
      e.flag = flag(p, a.to);
    }
    p.dragonOut = false; p.dragonReady = false; ev.push(e);
    if (ok) giveShield(s, a.to, ev);
  },
  pass(s, p, i, a, ev) { ev.push({ t: 'pass', p: i }); },
};
function complete(p, i, m, ev) {
  const c = missionCost(p, m); pay(p, c); p.done++; p.disc[m.sym]++; p.vpM += m.vp;
  const g = m.gold + p.b.treasury; gainGold(p, g);
  ev.push({ t: 'done', p: i, m, gold: g, vp: m.vp, c });
}
const ARMY = ['recruit', 'out', 'back', 'attack', 'dout', 'dattack'];

const TRADE = { // one per turn
  bank(s, p, i, a, ev) { if (!R.includes(a.give) || !R.includes(a.get) || a.give === a.get || p.res[a.give] < 3) return 'צריך 3 משאבים מאותו סוג'; p.res[a.give] -= 3; p.res[a.get]++; ev.push({ t: 'trade', p: i, give: { [a.give]: 3 }, get: { [a.get]: 1 } }); },
  sell(s, p, i, a, ev) { if (!R.includes(a.give) || p.res[a.give] < 2) return 'צריך 2 משאבים מאותו סוג'; if (p.gold >= CFG.goldCap) return 'ארנק הזהב מלא'; p.res[a.give] -= 2; p.gold++; ev.push({ t: 'trade', p: i, give: { [a.give]: 2 }, get: { gold: 1 } }); },
  food(s, p, i, a, ev) { if (!p.b.mine) return 'צריך מכרה'; if (p.gold < 1) return 'חסר זהב'; const n = foodPerGold(p); p.gold--; p.res.food += n; ev.push({ t: 'trade', p: i, give: { gold: 1 }, get: { food: n } }); },
  shop(s, p, i, a, ev) { const n = marketRate(p); if (!n) return 'צריך שוק'; if (!R.includes(a.give) || a.give === 'food' || p.res[a.give] < n) return 'חסרים משאבים'; p.res[a.give] -= n; p.res.food++; ev.push({ t: 'trade', p: i, give: { [a.give]: n }, get: { food: 1 } }); },
};
const cleanBundle = o => { const c = {}; for (const r of R) { const n = (o?.[r]) | 0; if (n > 0) c[r] = Math.min(n, 11); } return c; };

/**
 * Applies one action of player i. Returns {err} (state untouched) or {ev:[...]} describing what happened, for the animations.
 * Changes s in place; use clone(s) first when only trying.
 */
export function apply(s, i, a) {
  const ev = [], p = s.players[i];
  if (!p || !a || typeof a.a !== 'string') return { err: 'פעולה לא מוכרת' };
  if (a.a === 'civ') { // help a far-away people grow: any time, never affects the score
    if (!(a.i in s.civ)) return { err: 'אין עם כזה' };
    s.civ[a.i] = Math.min(12, s.civ[a.i] + 1); return { ev: [{ t: 'civ', p: i, i: +a.i, l: s.civ[a.i] }] };
  }
  if (s.over) return { err: 'המשחק נגמר' };
  if (a.a === 'answer') { // reply to a trade offer, on the other player's turn
    const o = s.offer; if (!o || o.to !== i) return { err: 'אין הצעה' };
    const from = s.players[s.turn]; s.offer = null;
    if (!a.yes) return { ev: [{ t: 'refuse', p: i, to: s.turn }] };
    if (from.trade || !canPay(from, o.give) || !canPay(p, o.get)) return { err: 'ההצעה כבר לא אפשרית' };
    pay(from, o.give); pay(p, o.get); for (const r in o.give) p.res[r] += o.give[r]; for (const r in o.get) from.res[r] += o.get[r];
    from.trade = true; return { ev: [{ t: 'swap', p: s.turn, to: i, give: o.give, get: o.get }] };
  }
  if (a.a === 'first') { p.first = R.includes(a.r) && p.first !== a.r ? a.r : null; return { ev: [] }; }
  if (s.turn !== i) return { err: 'זה לא התור שלך' };
  if (a.a === 'income') { if (!R.includes(a.r) || !takeIncome(s, i, a.r, ev)) return { err: a.r === 'iron' ? 'ברזל רק ממכרה ברמה 3 או מדרקון בוגר' : 'אין הכנסה לבחור' }; return { ev }; }
  if (a.a === 'drop') { // give up a mission that no longer fits; it goes to the bottom of its deck
    const m = p.hand[a.i]; if (!m) return { err: 'אין משימה כזו' };
    p.hand.splice(a.i, 1); s.decks[m.tier].unshift(m); return { ev: [{ t: 'drop', p: i, m }] };
  }
  if (a.a === 'heal') { if (!p.wounded || p.res.food < 1) return { err: 'צריך פצוע ומזון' }; p.wounded--; p.guards++; p.res.food--; return { ev: [{ t: 'heal', p: i }] }; }
  if (a.a === 'offer') {
    const give = cleanBundle(a.give), get = cleanBundle(a.get), t = s.players[a.to];
    if (p.trade) return { err: 'כבר סחרת בתור הזה' };
    if (!t || a.to === i || !sum(give) || !sum(get)) return { err: 'בחר מה לתת ומה לקבל' };
    if (!canPay(p, give)) return { err: 'חסרים לך משאבים' }; if (!canPay(t, get)) return { err: 'אין לו את זה' };
    if (s.mode === 'family' && Math.max(sum(give) / sum(get), sum(get) / sum(give)) > 2) return { err: 'במצב המשפחתי עד 2 תמורת 1' };
    s.offer = { to: a.to, give, get }; return { ev: [{ t: 'offer', p: i, to: a.to, give, get }] };
  }
  if (a.a === 'end') { endTurn(s, ev); return { ev }; }
  if (TRADE[a.a]) { if (p.trade) return { err: 'כבר סחרת בתור הזה' }; const e = TRADE[a.a](s, p, i, a, ev); if (e) return { err: e }; p.trade = true; return { ev }; }
  if (!Object.hasOwn(MAIN, a.a)) return { err: 'פעולה לא מוכרת' };
  if (p.act) return { err: 'כבר השתמשת בפעולה של התור' };
  if (s.mode === 'family' && ARMY.includes(a.a)) return { err: 'אין צבא במצב המשפחתי' };
  const e = MAIN[a.a](s, p, i, a, ev); if (e) return { err: e };
  p.act = true; return { ev };
}

const cp = o => ({ ...o });
export function clone(s) {
  return { ...s, bag: cp(s.bag), market: s.market.slice(), civ: s.civ, offer: s.offer,
    rows: { 1: s.rows[1].slice(), 2: s.rows[2].slice(), 3: s.rows[3].slice() }, decks: { 1: s.decks[1].slice(), 2: s.decks[2].slice(), 3: s.decks[3].slice() },
    players: s.players.map(p => ({ ...p, res: cp(p.res), b: cp(p.b), disc: cp(p.disc), hand: p.hand.slice(), flags: p.flags.slice(), inc: p.inc.slice() })) };
}
/** What players may see: everything on the table, but not the order of the decks or the next draws. */
export function publicView(s) { const { rng, decks, ...v } = s; return { ...v, left: { 1: decks[1].length, 2: decks[2].length, 3: decks[3].length } }; }
