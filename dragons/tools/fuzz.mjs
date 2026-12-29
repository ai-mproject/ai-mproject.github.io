// בדיקת עמידות: מהלכים אקראיים ומקולקלים, עם שמירה על כללי ברזל אחרי כל מהלך.
import * as E from '../src/engine.js'; import { moves, choose } from '../src/ai.js';
const pick = a => a[Math.floor(Math.random() * a.length)], junk = [null, undefined, -1, 0, 1, 2, 3, 99, 1.5, NaN, 'x', '__proto__', 'constructor', [], [0, 0], [0, 1], {}, { wood: -5 }, { wood: 1 }, { iron: 1e9 }, 'wood', 'mine'];
const T = ['take', 'build', 'buy', 'complete', 'feed', 'recruit', 'out', 'back', 'attack', 'dout', 'dattack', 'heal', 'end', 'bank', 'gold', 'food', 'cook', 'offer', 'unoffer', 'accept', 'prefs', 'mix', 'pick', 'loot', 'burn', 'toString', '__proto__', ''];
let n = 0, ok = 0, over = 0;
for (let g = 0; g < 400; g++) { const np = 2 + g % 3, st = E.newGame({ players: Array.from({ length: np }, (_, i) => ({ name: 'p' + i })), mode: g % 4 ? 'full' : 'family', seed: g });
  for (let k = 0; k < 700 && !st.over; k++) { const seat = Math.random() < .85 ? st.turn : Math.floor(Math.random() * (np + 1)); let m = st.pend || st.players[st.turn].burn ? choose(st, st.turn, 'easy') : Math.random() < .5 && st.acts ? pick(moves(st, st.turn)) || { t: 'end' } : { t: pick(T) }; if (Math.random() < .5) m = { ...m, ...Object.fromEntries(['i', 'res', 'id', 'n', 'to', 'tier', 'give', 'get', 'blind', 'keep', 'want'].filter(() => Math.random() < .4).map(x => [x, pick(junk)])) };
    const before = JSON.stringify(st), e = E.apply(st, seat, m); n++; if (!e) ok++; else if (JSON.stringify(st) !== before) throw Error('שגיאה שינתה מצב: ' + JSON.stringify(m) + e);
    for (const p of st.players) { if (E.R.some(r => !Number.isInteger(p.res[r]) || p.res[r] < 0) || !Number.isInteger(p.gold) || p.gold < 0 || p.gold > 10 || p.pool + p.guards + p.out + p.hurt !== 10 || Math.min(p.pool, p.guards, p.out, p.hurt) < 0 || p.hurt > 3 || p.flags.some(f => f > E.C.flagCap)) throw Error('מצב לא חוקי אחרי ' + JSON.stringify(m) + JSON.stringify(p)); }
    const v = E.view(st); if ('bag' in v || 'decks' in v || 'rng' in v) throw Error('דליפת מידע'); } over += st.over; }
console.log(`${n} מהלכים, ${ok} חוקיים, ${over} משחקים הסתיימו, בלי תקלות`);
