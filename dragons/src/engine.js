// ממלכת הדרקונים — מנוע החוקים (גרסה 5.1). טהור: רץ בדפדפן, בסימולציה ובשרת.
export const R = ['wood', 'stone', 'iron', 'food'];
export const B = ['warehouse', 'mine', 'market', 'academy', 'treasury', 'citadel'];
export const FAMILY_B = ['warehouse', 'mine', 'market', 'academy'];
export const C = {
  // אורך המשחק: יעד הנקודות, וכמה אפשר לקבל לכל היותר ממסלול אחד
  len: { short: { full: [20, 8], family: [16, 7] }, normal: { full: [30, 11], family: [24, 10] }, long: { full: [40, 15], family: [32, 13] } }, actions: 2, maxRounds: 80, goldCap: 10,
  wh: [0, 4, 6, 8], yard: 3, hand: 2, market: 5, row: 3,
  build: [3, 3, 3], citadelExtra: 1, citadelVp: [0, 1, 3, 5], l3vp: 2, l3set: 2, flagVp: 2, wallVp: 3, wallNeed: { full: 3, family: 2 }, knightVp: 2, knightNeed: 2, trackCap: 8 /* לחדרים ישנים בלי p.cap */,
  price: [0, 1, 2, 3], mGold: [0, 2, 3, 0], mVp: [0, 0, 2, 5], mCost: [0, 3, 5, 7],
  soldier: 2, pool: 10, infirmary: 3, flagCap: 2, dragonFlagCap: 1, loot: 2, lootGold: 1,
  feed: [{ food: 3 }, { food: 4 }, { food: 6, iron: 1 }], dragonVp: [0, 1, 3, 6], dragonOut: 3, burn: [0, 0, 2, 3], dragonLoot: [0, 0, 1, 2],
  bag1: { wood: 20, stone: 15, food: 14, iron: 6 },
  bag2: { wood: 10, stone: 16, iron: 12, food: 10, wild: 2, harvest: 2, fair: 2 },
};
// דמויות אורחות: מגיעות לראשון שעומד בתנאי בסוף תורו. ok מחזיר כמה מהתנאי הושלם (0 עד 1).
const lv = (p, l) => { let n = 0; for (const b of B) if (p.b[b] >= l) n++; return n; }, part = (...a) => a.reduce((s, [x, n]) => s + Math.min(1, x / n), 0) / a.length;
export const GUESTS = {
  architect: { vp: 3, ok: p => part([lv(p, 2), 3]) }, captain: { vp: 3, army: true, ok: p => part([p.guards + p.out, 5]) }, tamer: { vp: 3, ok: p => part([p.dragon, 2], [p.b.warehouse, 2]) },
  merchant: { vp: 3, ok: p => part([p.b.market, 2], [p.gold, 5]) }, sage: { vp: 3, ok: p => part([p.b.academy, 2], [p.done, 3]) }, prince: { vp: 3, army: true, ok: p => part([p.flags.reduce((a, b) => a + b, 0), 2]) },
  miner: { vp: 3, ok: p => part([p.b.mine, 3]) }, traveler: { vp: 3, ok: p => part([lv(p, 1), 4]) }, alchemist: { vp: 3, ok: p => part([p.disc.wood, 1], [p.disc.stone, 1], [p.disc.iron, 1], [p.disc.food, 1]) },
  queen: { vp: 4, ok: p => part([lv(p, 3), 2], [p.dragon, 2]) }, ranger: { vp: 3, army: true, ok: p => part([p.guards + p.out, 3], [p.dragon, 1], [p.done, 2]) }, banker: { vp: 3, full: true, ok: p => part([p.b.treasury, 2], [p.gold, 4]) },
};
export const guestDone = (p, g) => GUESTS[g].ok(p) >= .999;
export const upkeep = n => n === 0 ? 0 : n <= 4 ? 1 : n <= 6 ? 2 : n <= 8 ? 3 : 5;
const LV = ['wood', 'stone', 'iron'];
const zero = () => ({ wood: 0, stone: 0, iron: 0, food: 0 });
const sum = o => { let s = 0; for (const k in o) s += o[k]; return s; };

function rnd(st, n) { // mulberry32
  st.rng = (st.rng + 0x6D2B79F5) | 0; let t = st.rng;
  t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return Math.floor(((t ^ (t >>> 14)) >>> 0) / 4294967296 * n);
}
const shuffle = (st, a) => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(st, i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const spread = o => Object.entries(o).flatMap(([k, n]) => Array(n).fill(k));

// איזה משאב כל משימה מוזילה לתמיד: שביל ליער מוזיל עץ, מכרה מוזיל ברזל
export const SYM = [, ['wood', 'food', 'stone', 'wood', 'food', 'food', 'wood', 'stone'], ['stone', 'food', 'iron', 'food', 'stone', 'iron', 'wood', 'wood'], ['iron', 'stone', 'iron', 'food', 'wood', 'stone', 'wood', 'food']];
function mission(st, tier, id) {
  const cost = zero(), pool = [, ['wood', 'wood', 'stone', 'food'], ['wood', 'stone', 'stone', 'iron', 'food'], ['stone', 'iron', 'iron', 'food', 'wood']][tier];
  for (let i = 0; i < C.mCost[tier]; i++) cost[pool[rnd(st, pool.length)]]++;
  const n = rnd(st, 8), m = { id, tier, n, cost, sym: SYM[tier][n] };
  if (tier === 3) m.req = (st.mode === 'family' ? ['dragon', 'building'] : ['army', 'dragon', 'building'])[id % (st.mode === 'family' ? 2 : 3)];
  return m;
}
export function newGame({ players, mode = 'full', seed = 1, len = 'normal' }) {
  const [target, cap] = C.len[len][mode], st = { v: 5, mode, len, target, rng: seed | 0, round: 1, turn: 0, acts: C.actions, traded: false, over: false, winner: null,
    shield: null, offer: null, guests: [], diamonds: {}, wall: null, knight: null, bag: [], market: [], decks: { 1: [], 2: [], 3: [] }, rows: { 1: [], 2: [], 3: [] }, seq: 0, evs: [], players: [] };
  st.bag = spread(C.bag1);
  let id = 0;
  for (const t of [1, 2, 3]) { for (let i = 0; i < [0, 30, 30, 30][t]; i++) st.decks[t].push(mission(st, t, ++id)); shuffle(st, st.decks[t]); }
  for (const q of players) {
    const p = { name: q.name, ai: q.ai || null, bias: q.bias || null, res: zero(), gold: 3, b: Object.fromEntries(B.map(b => [b, b === 'warehouse' ? 1 : 0])),
      disc: zero(), cap, guests: [], dia: [], wall: false, knight: false, hand: [st.decks[1].pop()], works: [], done: 0, vpM: 0, dragon: 0, dOut: false, dReady: false, pool: C.pool, guards: 0, out: 0, ready: 0, hurt: 0,
      flags: players.map(() => 0), dFlags: players.map(() => 0), keep: ['iron', 'stone', 'food', 'wood'] };
    for (let i = 0; i < 5; i++) p.res[st.bag.splice(rnd(st, st.bag.length), 1)[0]]++;
    st.players.push(p);
  }
  const pool = Object.keys(GUESTS).filter(g => mode === 'full' || !(GUESTS[g].army || GUESTS[g].full)); while (st.guests.length < players.length + 1) st.guests.push(pool.splice(rnd(st, pool.length), 1)[0]);
  for (const t of [1, 2, 3]) while (st.rows[t].length < C.row) st.rows[t].push(st.decks[t].pop());
  fill(st); startTurn(st); return st;
}
const ev = (st, k, o = {}) => { st.evs.push({ s: ++st.seq, k, ...o }); if (st.evs.length > 80) st.evs.shift(); };

function draw(st) {
  while (st.bag.length) {
    const t = st.bag.splice(rnd(st, st.bag.length), 1)[0];
    if (R.includes(t)) return t;
    event(st, t);
  }
  return null;
}
function event(st, t) {
  if (t === 'harvest') { st.players.forEach(p => p.res.food++); ev(st, 'harvest'); }
  else if (t === 'fair') { st.bag.push(...st.market); st.market = []; ev(st, 'fair'); }
  else if (st.mode === 'family') { // הדרקון הפראי במצב משפחתי: כולם יחד מאכילים אותו
    let need = 6; const n = st.players.length; const gave = Array(n).fill(0);
    for (let k = 0; k < 6 && need; k++) for (let i = 0; i < n && need; i++) { const j = (st.turn + i) % n, p = st.players[j]; if (p.res.food > 0) { p.res.food--; gave[j]++; need--; } }
    const hit = []; if (need) st.players.forEach((p, i) => { if (p.dragon >= 1) return; const r = lose(p); if (r) { st.bag.push(r); hit.push([i, r]); } });
    ev(st, 'wild', { coop: true, gave, hit });
  } else {
    const hit = [], won = [];
    st.players.forEach((p, i) => { if (p.guards >= 2) { p.gold = Math.min(C.goldCap, p.gold + 1); won.push(i); } else if (defense(p) === 0) { const r = lose(p); if (r) { st.bag.push(r); hit.push([i, r]); } } });
    ev(st, 'wild', { hit, won });
  }
}
function lose(p) { const y = split(p).yard; for (const r of [...p.keep].reverse()) if (y[r] > 0) { p.res[r]--; return r; } return null; }
function fill(st) { let g = 0; while (st.market.length < C.market && st.bag.length && g++ < 30) { const t = draw(st); if (t) st.market.push(t); } }

// ---------- חישובים ----------
export function points(p) {
  let l3 = 0; for (const b of B) if (b !== 'citadel' && p.b[b] >= 3) l3++;
  const buildings = l3 * C.l3vp + (l3 >= 3 ? C.l3set : 0) + C.citadelVp[p.b.citadel];
  const o = { missions: p.vpM, buildings, dragon: C.dragonVp[p.dragon], flags: sum(p.flags) * C.flagVp };
  o.special = (p.guests || []).reduce((a, g) => a + GUESTS[g].vp, 0) + (p.wall ? C.wallVp : 0) + (p.knight ? C.knightVp : 0);
  for (const k in o) o[k] = Math.min(p.cap || C.trackCap, o[k]);
  o.total = o.missions + o.buildings + o.dragon + o.flags + o.special; return o;
}
export function split(p) {
  const wh = zero(), yard = zero(); let a = C.wh[p.b.warehouse], y = C.yard;
  for (const r of p.keep) { const n = Math.min(p.res[r], a); wh[r] = n; a -= n; }
  for (const r of p.keep) { const n = Math.min(p.res[r] - wh[r], y); yard[r] = n; y -= n; }
  return { wh, yard };
}
export const cap = p => C.wh[p.b.warehouse] + C.yard;
export const defense = p => p.guards + (p.dragon >= 1 && !p.dOut ? 1 : 0);
export const dragonDefense = p => (p.dOut ? 0 : p.dragon) + (p.guards >= 3 ? 1 : 0);
export const handLimit = p => C.hand + (p.b.academy >= 1 ? 1 : 0) + (p.b.academy >= 3 ? 1 : 0);
export function buildCost(p, id) {
  const l = p.b[id]; if (l >= 3) return null; const r = LV[l];
  return { [r]: Math.max(1, C.build[l] + (id === 'citadel' ? C.citadelExtra : 0) - p.disc[r] - (p.b.academy >= 2 ? 1 : 0)) };
}
export function missionCost(p, m) {
  const c = zero(); for (const r of R) c[r] = Math.max(0, m.cost[r] - p.disc[r]);
  if (!sum(c)) c[R.reduce((a, r) => m.cost[r] > m.cost[a] ? r : a, 'wood')] = 1; return c;
}
export const canPay = (p, c) => { for (const r in c) if (p.res[r] < c[r]) return false; return true; };
export const reqOk = (p, m) => !m.req || (m.req === 'army' ? p.guards + p.out >= 3 : m.req === 'dragon' ? p.dragon >= 1 : B.some(b => p.b[b] >= 2));
export const feedCost = p => C.feed[p.dragon] || null;
export const canFeed = p => { const c = feedCost(p); return !!c && canPay(p, c) && (p.dragon !== 1 || B.some(b => p.b[b] >= 2)); };
export const buildings = st => st.mode === 'family' ? FAMILY_B : B;
export const marketRate = p => [0, 3, 2, 1][p.b.market];
export const foodRate = p => [2, 2, 3, 4][p.b.mine];
const pay = (st, p, c) => { for (const r in c) p.res[r] -= c[r]; };
const targetOk = (st, i, t) => Number.isInteger(t) && t !== i && !!st.players[t] && st.shield !== t;

// ---------- תור ----------
function need(p) { // המשאב שהכי חסר לשחקן: משמש להכנסה מהמכרה
  let best = null, gap = 99;
  for (const m of p.hand) { const c = missionCost(p, m); let g = 0; for (const r of R) g += Math.max(0, c[r] - p.res[r]); if (g && g < gap) { gap = g; best = c; } }
  if (best) return R.reduce((a, r) => best[r] - p.res[r] > (a ? best[a] - p.res[a] : 0) ? r : a, null);
  return null;
}
function income(p, iron) {
  let r = p.want && (p.want !== 'iron' || iron) ? p.want : need(p);
  if (!r || (r === 'iron' && !iron)) r = ['wood', 'stone', 'food'].reduce((a, x) => p.res[x] < p.res[a] ? x : a);
  p.res[r]++; return r;
}
function startTurn(st) {
  const p = st.players[st.turn]; st.did = []; st.pend = null; st.acts = C.actions; st.traded = false; st.offer = null; p.ready = p.out; p.dReady = p.dOut;
  const got = []; for (let i = 0; i < [0, 1, 2, 2][p.b.mine]; i++) got.push(income(p, p.b.mine >= 3));
  if (p.dragon >= 2) got.push(income(p, true));
  ev(st, 'turn', { p: st.turn, round: st.round, got });
}
function endTurn(st) {
  const i = st.turn, p = st.players[i], c = upkeep(p.out), g = st.guests?.find(x => guestDone(p, x));
  if (g) { st.guests.splice(st.guests.indexOf(g), 1); p.guests.push(g); ev(st, 'guest', { p: i, g, vp: GUESTS[g].vp }); }
  if (c) { if (p.res.food >= c) { p.res.food -= c; ev(st, 'upkeep', { p: i, n: c }); } else { ev(st, 'starve', { p: i, n: p.out }); p.guards += p.out; p.out = p.ready = 0; } }
  const back = []; for (let over = sum(p.res) - cap(p); over > 0; over--) { const r = [...p.keep].reverse().find(x => p.res[x] > 0); p.res[r]--; st.bag.push(r); back.push(r); }
  if (back.length) ev(st, 'spill', { p: i, res: back });
  if (st.shield === i && st.players.length === 2) { st.shield = null; }
  st.turn = (i + 1) % st.players.length;
  if (st.turn === 0) {
    if (st.players.some(q => points(q).total >= st.target) || st.round >= C.maxRounds) return finish(st);
    st.round++; if (st.round === 3) { st.bag.push(...spread(C.bag2)); ev(st, 'bag2'); }
  }
  startTurn(st);
}
function finish(st) {
  const o = st.players.map((p, i) => [points(p).total, p.dragon, p.done, p.gold, i]).sort((a, b) => b[0] - a[0] || b[1] - a[1] || b[2] - a[2] || b[3] - a[3]);
  st.over = true; st.winner = o[0][4]; ev(st, 'over', { p: st.winner });
}
const hospital = (p, n) => { const a = Math.min(C.infirmary - p.hurt, n); p.hurt += a; p.pool += n - a; };

// אביר הממלכה: הכי הרבה דגלים. אפשר לקחת אותו ממי שמחזיק
function knight(st, i) { const p = st.players[i], n = sum(p.flags); if (!st.diamonds || st.knight === i || n < C.knightNeed || (st.knight != null && n <= sum(st.players[st.knight].flags))) return; const from = st.knight; if (from != null) st.players[from].knight = false; st.knight = i; p.knight = true; ev(st, 'knight', { p: i, from }); }
// שלל: התוקף לוקח עד n מהחצר. כשיש ממה לבחור הוא בוחר, וזה מחכה ב־st.pend. AI ותכנון בוחרים לבד.
function takeLoot(st, i, to, n, dry) {
  const p = st.players[i], t = st.players[to], y = split(t).yard, tot = sum(y), loot = []; n = Math.min(n, tot);
  if (n < tot && R.filter(r => y[r]).length > 1 && !dry && !p.ai) { st.pend = { k: 'loot', to, n }; return { loot, choose: n }; }
  for (const r of p.keep) while (y[r] > 0 && loot.length < n) { y[r]--; t.res[r]--; p.res[r]++; loot.push(r); } return { loot };
}
function doBurn(st, p, o) { const l = spread(o); for (const r of l) { p.res[r]--; st.bag.push(r); } return l; }
const cheapest = (p, n) => { const w = split(p).wh, o = zero(); for (const r of [...p.keep].reverse()) while (w[r] > 0 && n > 0) { w[r]--; o[r]++; n--; } return o; };
export const burnLeft = p => Math.min(p.burn || 0, sum(split(p).wh));
const pickOk = (o, from, n) => o && typeof o === 'object' && !Array.isArray(o) && Object.entries(o).every(([r, k]) => R.includes(r) && Number.isInteger(k) && k >= 0 && k <= from[r]) && sum(o) === n;
const ACT = {
  take(st, p, i, m, dry) {
    const x = m.i; if (!Array.isArray(x) || x.length > 2 || new Set(x).size !== x.length || x.some(k => !Number.isInteger(k) || k < 0 || !st.market[k])) return 'בחירה לא חוקית';
    const blind = Math.max(0, Math.min(2 - x.length, m.blind | 0)); if (!x.length && !blind) return 'לא נבחר דבר';
    const got = x.map(k => st.market[k]); if (got.includes('iron') && !p.b.academy && x.length + blind > 1) return 'בלי אקדמיה, ברזל אחד תופס פעולה שלמה'; st.market = st.market.filter((_, k) => !x.includes(k)); got.forEach(r => p.res[r]++);
    if (dry) return; ev(st, 'take', { p: i, res: got });
    for (let k = 0; k < blind; k++) { const r = draw(st); if (r) { p.res[r]++; ev(st, 'take', { p: i, res: [r], blind: true }); } }
    fill(st);
  },
  mix(st, p, i, m, dry) { // ערבוב השוק: 5 משאבים חדשים, ואז בוחרים אחד
    if (dry) { const n = need(p); p.res[n && n !== 'iron' ? n : 'food']++; return; } if (!st.bag.some(r => R.includes(r))) return 'השק ריק, אין במה להחליף';
    const old = st.market; st.market = []; fill(st); st.bag.push(...old); fill(st); st.pend = { k: 'pick' }; ev(st, 'mix', { p: i });
  },
  build(st, p, i, m) {
    if (!buildings(st).includes(m.id)) return 'אין מבנה כזה'; const c = buildCost(p, m.id); if (!c) return 'המבנה ברמה הגבוהה ביותר'; if (!canPay(p, c)) return 'חסרים משאבים';
    pay(st, p, c); p.b[m.id]++; ev(st, 'build', { p: i, id: m.id, l: p.b[m.id], cost: c });
    if (p.b[m.id] === 3 && st.diamonds && st.diamonds[m.id] == null) { st.diamonds[m.id] = i; p.dia.push(m.id); ev(st, 'diamond', { p: i, id: m.id, n: p.dia.length }); if (st.wall == null && p.dia.length >= C.wallNeed[st.mode]) { st.wall = i; p.wall = true; ev(st, 'wall', { p: i }); } }
  },
  buy(st, p, i, m, dry) {
    const row = [1, 2, 3].includes(m.tier) && st.rows[m.tier], x = row && Number.isInteger(m.i) && row[m.i]; if (!x) return 'אין משימה כזאת'; if (p.gold < C.price[m.tier]) return 'חסר זהב'; if (p.hand.length >= handLimit(p)) return 'אין מקום לעוד משימה';
    p.gold -= C.price[m.tier]; p.hand.push(x); row.splice(m.i, 1); if (dry) return;
    if (st.decks[m.tier].length) row.splice(m.i, 0, st.decks[m.tier].pop()); ev(st, 'buy', { p: i, m: x });
  },
  complete(st, p, i, m) {
    const x = Number.isInteger(m.i) && p.hand[m.i]; if (!x) return 'אין משימה כזאת'; if (!reqOk(p, x)) return 'הדרישה עוד לא מתקיימת'; const c = missionCost(p, x); if (!canPay(p, c)) return 'חסרים משאבים';
    pay(st, p, c); p.hand.splice(m.i, 1); p.done++; if (p.works) p.works = [...p.works, [x.tier, x.n]]; p.disc[x.sym]++; const g = C.mGold[x.tier] + p.b.treasury; p.gold = Math.min(C.goldCap, p.gold + g); p.vpM += C.mVp[x.tier];
    ev(st, 'complete', { p: i, m: x, vp: C.mVp[x.tier], gold: g });
  },
  feed(st, p, i) { const c = feedCost(p); if (!c) return 'הדרקון כבר אגדי'; if (!canFeed(p)) return p.dragon === 1 && canPay(p, c) ? 'צריך מבנה ברמה 2' : 'חסר מזון'; pay(st, p, c); p.dragon++; ev(st, 'feed', { p: i, l: p.dragon }); },
  recruit(st, p, i, m) { const n = m.n | 0; if (n < 1 || n > p.pool || p.gold < n * C.soldier) return 'חסר זהב'; p.gold -= n * C.soldier; p.pool -= n; p.guards += n; ev(st, 'recruit', { p: i, n }); },
  out(st, p, i, m) { const n = m.n | 0; if (n < 1 || n > p.guards) return 'אין מספיק שומרים'; p.guards -= n; p.out += n; ev(st, 'out', { p: i, n }); },
  back(st, p, i) { if (!p.out) return 'אין חיילים בחוץ'; const n = p.out; p.guards += n; p.out = p.ready = 0; ev(st, 'back', { p: i, n }); },
  attack(st, p, i, m, dry) {
    if (!targetOk(st, i, m.to)) return 'אי אפשר לתקוף את השחקן הזה'; if (!p.ready) return 'החיילים עוד לא מוכנים';
    const t = st.players[m.to], A = p.ready, D = defense(t), ok = A > D, hurt = Math.min(A, Math.ceil(D / 2)); let lost = 0, L = { loot: [] }, flag = false, gold = 0;
    if (ok) {
      lost = Math.floor(t.guards / 2); t.guards -= lost; hospital(t, lost); L = takeLoot(st, i, m.to, C.loot, dry);
      if (p.flags[m.to] < C.flagCap) { p.flags[m.to]++; flag = true; } gold = Math.min(C.lootGold, C.goldCap - p.gold); p.gold += gold; st.shield = m.to;
    }
    p.out -= A; p.ready = 0; hospital(p, hurt); p.guards += A - hurt; ev(st, 'attack', { p: i, to: m.to, A, D, ok, hurt, lost, ...L, flag, gold }); knight(st, i);
  },
  dout(st, p, i) { if (p.dragon < 2) return 'הדרקון עוד צעיר'; if (p.dOut) return 'הדרקון כבר בחוץ'; if (p.res.food < C.dragonOut) return 'חסר מזון'; p.res.food -= C.dragonOut; p.dOut = true; ev(st, 'dout', { p: i }); },
  dattack(st, p, i, m, dry) {
    if (!targetOk(st, i, m.to)) return 'אי אפשר לתקוף את השחקן הזה'; if (!p.dReady) return 'הדרקון עוד לא מוכן';
    const t = st.players[m.to], A = p.dragon, D = dragonDefense(t), ok = A > D; let burn = [], burnN = 0, L = { loot: [] }, flag = false;
    if (ok) {
      L = takeLoot(st, i, m.to, C.dragonLoot[A], dry); burnN = Math.min(C.burn[A], sum(split(t).wh)); // המותקף בוחר מה נשרף
      if (dry || t.ai || R.filter(r => split(t).wh[r]).length < 2) { burn = doBurn(st, t, cheapest(t, burnN)); burnN = 0; } else t.burn = (t.burn || 0) + burnN;
      if (p.flags[m.to] < C.flagCap && p.dFlags[m.to] < C.dragonFlagCap) { p.flags[m.to]++; p.dFlags[m.to]++; flag = true; } st.shield = m.to;
    }
    p.dOut = p.dReady = false; ev(st, 'dattack', { p: i, to: m.to, A, D, ok, burn, burnN, ...L, flag }); knight(st, i);
  },
};
const ARMY = ['recruit', 'out', 'back', 'attack', 'dout', 'dattack'];
const FREE = {
  heal(st, p, i) { if (!p.hurt) return 'אין פצועים'; if (!p.res.food) return 'חסר מזון'; p.hurt--; p.guards++; p.res.food--; ev(st, 'heal', { p: i }); },
  end(st) { endTurn(st); },
  bank(st, p, i, m) { if (st.traded) return 'כבר הייתה עסקה בתור הזה'; if (!R.includes(m.give) || !R.includes(m.get) || m.give === m.get || p.res[m.give] < 3) return 'צריך 3 משאבים זהים'; p.res[m.give] -= 3; p.res[m.get]++; st.traded = true; ev(st, 'bank', { p: i, give: m.give, get: m.get }); },
  gold(st, p, i, m) { if (st.traded) return 'כבר הייתה עסקה בתור הזה'; if (!R.includes(m.give) || p.res[m.give] < 2 || p.gold >= C.goldCap) return 'צריך 2 משאבים זהים'; p.res[m.give] -= 2; p.gold++; st.traded = true; ev(st, 'gold', { p: i, give: m.give }); },
  food(st, p, i) { if (st.traded) return 'כבר הייתה עסקה בתור הזה'; if (p.gold < 1) return 'חסר זהב'; p.gold--; p.res.food += foodRate(p); st.traded = true; ev(st, 'food', { p: i, n: foodRate(p) }); },
  cook(st, p, i, m) { const n = marketRate(p); if (st.traded) return 'כבר הייתה עסקה בתור הזה'; if (!n) return 'צריך שוק'; if (!R.includes(m.give) || m.give === 'food') return 'בחירה לא חוקית'; const k = Math.min(3, Math.floor(p.res[m.give] / n)); if (!k) return 'חסרים משאבים'; p.res[m.give] -= k * n; p.res.food += k; st.traded = true; ev(st, 'cook', { p: i, give: m.give, n: k }); },
  offer(st, p, i, m) {
    if (st.traded) return 'כבר הייתה עסקה בתור הזה'; const ok = o => o && typeof o === 'object' && Object.entries(o).every(([r, n]) => R.includes(r) && Number.isInteger(n) && n >= 0 && n <= 9) && sum(o) > 0;
    if (!ok(m.give) || !ok(m.get)) return 'הצעה לא חוקית'; if (!canPay(p, m.give)) return 'אין לך מה להציע'; st.offer = { p: i, give: m.give, get: m.get }; ev(st, 'offer', { p: i, give: m.give, get: m.get });
  },
  unoffer(st) { st.offer = null; },
};
// מהלך של שחקן seat. מחזיר הודעת שגיאה, או undefined כשהצליח. dry = בלי שליפות אקראיות (ל-AI).
export function apply(st, seat, m, dry) {
  if (st.over) return 'המשחק נגמר'; const p = st.players[seat]; if (!p || !m || typeof m.t !== 'string') return 'מהלך לא חוקי';
  if (m.t === 'prefs') { // מה נשמר קודם במחסן, ומה המכרה מביא
    if (m.keep) { if (!Array.isArray(m.keep) || [...m.keep].sort().join() !== [...R].sort().join()) return 'סדר לא חוקי'; p.keep = [...m.keep]; }
    if ('want' in m) p.want = R.includes(m.want) ? m.want : null; return;
  }
  if (m.t === 'burn') { const n = burnLeft(p); if (!n) return 'אין מה לשרוף'; if (!pickOk(m.res, split(p).wh, n)) return `בוחרים ${n} משאבים מהמחסן`; ev(st, 'burn', { p: seat, res: doBurn(st, p, m.res) }); p.burn = 0; return; }
  if (burnLeft(p)) return 'קודם בוחרים מה נשרף במחסן';
  if (m.t === 'accept') {
    const o = st.offer; if (!o || o.p === seat) return 'אין הצעה'; const q = st.players[o.p]; if (!canPay(p, o.get)) return 'חסרים לך משאבים'; if (!canPay(q, o.give)) return 'ההצעה כבר לא תקפה';
    for (const r in o.give) { q.res[r] -= o.give[r]; p.res[r] += o.give[r]; } for (const r in o.get) { p.res[r] -= o.get[r]; q.res[r] += o.get[r]; }
    st.traded = true; if (st.did) st.did.push('deal'); st.offer = null; ev(st, 'deal', { p: o.p, to: seat, give: o.give, get: o.get }); return;
  }
  if (seat !== st.turn) return 'זה לא התור שלך';
  if (st.pend) { // בחירה שחייבים לסיים לפני הכול
    const q = st.pend;
    if (q.k === 'pick') { if (m.t !== 'pick') return 'קודם בוחרים משאב אחד מהשוק'; if (!Number.isInteger(m.i) || !st.market[m.i]) return 'בחירה לא חוקית'; const r = st.market.splice(m.i, 1)[0]; p.res[r]++; st.pend = null; ev(st, 'take', { p: seat, res: [r] }); if (!dry) fill(st); return; }
    if (m.t !== 'loot') return 'קודם בוחרים את השלל'; const t = st.players[q.to]; if (!pickOk(m.res, split(t).yard, Math.min(q.n, sum(split(t).yard)))) return `בוחרים ${q.n} משאבים מהחצר`;
    for (const r in m.res) { t.res[r] -= m.res[r]; p.res[r] += m.res[r]; } st.pend = null; ev(st, 'loot', { p: seat, to: q.to, res: spread(m.res) }); return;
  }
  if (Object.hasOwn(FREE, m.t)) { const err = FREE[m.t](st, p, seat, m), d = st.did; if (!err && m.t !== 'end' && m.t !== 'offer' && m.t !== 'unoffer' && d) d.push(m.t); return err; }
  if (!Object.hasOwn(ACT, m.t)) return 'מהלך לא חוקי';
  if (st.mode === 'family' && ARMY.includes(m.t)) return 'אין צבא במצב המשפחתי';
  if (st.acts < 1) return 'נגמרו הפעולות בתור הזה';
  const err = ACT[m.t](st, p, seat, m, dry); if (!err) { st.acts--; if (st.did) st.did.push(m.t === 'build' ? 'build:' + m.id : m.t); } return err;
}
// מה ששחקן רשאי לראות: בלי תוכן השק, הערימות ומחולל המספרים.
export function view(st) { const { rng, bag, decks, ...o } = st; return { ...o, bagN: bag.length, bag2: st.round >= 3 }; }
export const clone = st => structuredClone(st);
