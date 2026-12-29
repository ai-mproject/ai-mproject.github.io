// node test/sim.mjs [games] [level] [mode] [players] — balance report against the targets in the playbook
import { newGame, apply, points, CFG } from '../js/engine.js';
import { plan } from '../js/ai.js';
const [N = 200, level = 'hard', mode = 'full', np = 4] = process.argv.slice(2);
for (const kv of (process.env.CFG || '').split(';').filter(Boolean)) { const [k, v] = kv.split('='); let o = CFG; const ks = k.split('.'); while (ks.length > 1) o = o[ks.shift()]; o[ks[0]] = JSON.parse(v); }
const P = ['missions', 'buildings', 'army', 'dragon'];
let seed = 12345; const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const win = {}, src = { missions: 0, buildings: 0, dragon: 0, flags: 0 }, avg = { missions: 0, buildings: 0, dragon: 0, flags: 0 };
let rounds = [], combo = 0, atk = 0, okk = 0, capd = 0, seat = [0, 0, 0, 0], errs = 0, win2 = 0; const t0 = Date.now(); let turns = 0;
const byPath = {}; P.forEach(p => { win[p] = 0; byPath[p] = [0, 0]; });
for (let g = 0; g < N; g++) {
  const order = P.slice(0).sort(() => rand() - .5).slice(0, +np);
  const { s } = newGame(order.map(p => ({ name: p, ai: level, path: p })), { mode, seed: g * 7919 + 13 });
  let guard = 0;
  while (!s.over && guard++ < 1000) {
    turns++;
    for (const a of plan(s, s.turn, level, rand)) { const r = apply(s, s.turn, a); if (r.err) { errs++; if (errs < 4) console.log('ERR', a, r.err); if (a.a !== 'end') continue; } for (const e of r.ev || []) if (e.t === 'attack' || e.t === 'dattack') { atk++; if (e.ok) okk++; } }
    for (const p of s.players) for (const k in p.res) if (p.res[k] < 0 || p.gold < 0 || p.guards < 0) throw new Error('negative ' + JSON.stringify(p));
    for (const p of s.players) if (p.pool + p.guards + p.out + p.wounded !== CFG.soldiers) throw new Error('soldiers');
  }
  const w = s.players[s.winner], q = points(w); win[w.path]++; seat[s.winner]++; rounds.push(s.round); if (s.round >= CFG.maxRounds) capd++;
  s.players.forEach(p => byPath[p.path][0]++); byPath[w.path][1]++;
  const cats = ['missions', 'buildings', 'dragon', 'flags']; cats.forEach(k => src[k] += q[k] / N);
  if (cats.filter(k => q[k] >= 2).length >= 2 && Math.max(...cats.map(k => q[k])) <= q.total * .75) combo++;
}
rounds.sort((a, b) => a - b);
console.log(`${N} games ${level}/${mode}/${np}p  rounds avg ${(rounds.reduce((a, b) => a + b) / N).toFixed(1)} median ${rounds[N >> 1]} p90 ${rounds[Math.floor(N * .9)]} capped ${capd}`);
console.log('wins %', Object.fromEntries(P.map(p => [p, +(100 * byPath[p][1] / Math.max(1, byPath[p][0]) * (np / 4) * (4 / np)).toFixed(1)])), 'combo %', (100 * combo / N).toFixed(1), 'seats', seat.map(x => (100 * x / N).toFixed(0)).join('/'));
console.log('winner pts', Object.fromEntries(Object.entries(src).map(([k, v]) => [k, +v.toFixed(1)])), `attacks/game ${(atk / N).toFixed(1)} ok ${(100 * okk / Math.max(1, atk)).toFixed(0)}%  errs ${errs}  ${((Date.now() - t0) / turns).toFixed(1)}ms/turn`);
