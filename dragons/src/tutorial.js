// מדריך משחק: משחק אמיתי עם מצב מוכן מראש. כל שלב מבקש פעולה אחת, מדגיש איפה ללחוץ וחוסם את השאר.
export function createTutorial({ X, W, C, $, snd, store, newGame, begin, leave, render, apply, view, receive }) {
  let i = 0, done = false, prepped = -1; const st = () => X.st, me = () => X.st.players[0], op = () => X.st.players[1], tab = k => `.tab[data-k="${k}"]`, go = (k, sel) => () => X.tab === k ? sel() : tab(k), res = (w, s, i, f) => { me().res = { wood: w, stone: s, iron: i, food: f }; };
  const S = [
    { h: 'זאת הממלכה שלך', p: 'החומה האדומה מקיפה את העיר שלך. בחוץ מחכה הביצה של הדרקון שלך. אצבע אחת מסובבת, שתי אצבעות מזיזות את הלוח, וצביטה מקרבת.', cam: () => W.focus(0) },
    { h: 'המטרה', p: () => `להגיע ראשון ל־${st().target} נקודות. הנקודות של כל שחקן כתובות למעלה. אפשר לקבל אותן מכמה מסלולים, ומכל מסלול עד ${me().cap}. לכן חייבים לשלב.`, hot: () => '.pl', cam: () => W.overview() },
    { h: 'לוקחים משאבים', p: 'בכל תור יש לך 2 פעולות. הפעולה הכי פשוטה: לקחת 2 משאבים מהשוק שבכיכר. ברזל נדיר: בלי אקדמיה הוא תופס פעולה שלמה לבדו.', d: 'פתח את השוק, בחר 2 משאבים ולחץ "קח".', hot: go('market', () => X.sel.length + X.blind < 2 ? '.tok:not([aria-pressed="true"])' : '[data-do="take"]'), ok: m => m.t === 'take', cam: () => W.overview() },
    { h: 'משלימים משימה', p: 'כל משימה היא משהו שבונים, ורואים אותו קם ליד הממלכה. משימה קלה נותנת 2 זהב, והופכת משאב אחד לזול יותר לתמיד. משימות קשות יותר נותנות גם נקודות.', d: 'פתח משימות והשלם את המשימה שביד שלך.', prep: () => { const c = me().hand[0].cost; me().res = { ...c }; }, hot: go('quest', () => '[data-do="complete"]'), ok: m => m.t === 'complete', cam: () => W.focus(0) },
    { h: 'מסיימים תור', p: 'השתמשת ב־2 הפעולות. מה שלא נכנס למחסן ולחצר חוזר לשק, אז לא כדאי לאגור.', d: 'לחץ "סיים תור".', prep: () => { st().acts = 0; }, hot: () => '[data-do="end"]', ok: m => m.t === 'end' },
    { h: 'בונים מכרה', p: 'רמה 1 נבנית בעץ, רמה 2 באבן ורמה 3 בברזל. מכרה מביא לך משאב בתחילת כל תור.', d: 'פתח בנייה ובנה מכרה.', prep: () => res(4, 1, 0, 1), hot: go('build', () => '[data-do="build"][data-id="mine"]'), ok: m => m.t === 'build' && m.id === 'mine', cam: () => W.focus(0) },
    { h: 'הדרקון בוקע', p: () => `האכלה מגדלת את הדרקון. כל שלב שווה יותר: ${C.dragonVp.slice(1).join(', ')} נקודות. דרקון בוגר גם תוקף ומביא משאב.`, d: 'פתח דרקון והאכל אותו.', prep: () => res(1, 1, 0, 4), hot: go('dragon', () => '[data-do="feed"]'), ok: m => m.t === 'feed', cam: () => W.focus(0) },
    { h: 'סוחרים בחינם', p: 'פעם אחת בכל תור מותר לסחור, וזה לא עולה פעולה. אפשר להחליף עם הבנק, או להציע עסקה לחברים.', d: 'פתח סחר והחלף 3 עץ באבן.', prep: () => { res(3, 0, 0, 1); st().traded = false; X.tr = { give: 'wood', get: 'stone' }; }, hot: go('trade', () => '[data-do="bank"]'), ok: m => m.t === 'bank' && m.give === 'wood' },
    { h: 'מגייסים חיילים', p: () => `כל חייל עולה ${C.soldier} זהב. חיילים בתוך החומה מגינים עליך: מי שתוקף אותך צריך להביא יותר מהם.`, d: 'פתח צבא וגייס 3 חיילים.', prep: () => { me().gold = 7; X.qty.recruit = 3; }, hot: go('army', () => '[data-do="recruit"]'), ok: m => m.t === 'recruit' && m.n === 3, bad: 'בחר 3 חיילים', cam: () => W.focus(0) },
    { h: 'יוצאים מהחומה', p: 'כדי לתקוף מוציאים חיילים בתור אחד, ותוקפים בתור הבא. כולם רואים אותם מחכים בחוץ.', d: 'הוצא את 3 החיילים.', prep: () => { X.qty.out = 3; me().res.food = 3; }, hot: go('army', () => '[data-do="out"]'), ok: m => m.t === 'out' && m.n === 3, bad: 'בחר 3 חיילים' },
    { h: 'מחכים תור', p: 'עכשיו היריב רואה שאתה מגיע, ויכול להתכונן.', d: 'סיים את התור.', prep: () => { st().acts = 0; }, hot: () => '[data-do="end"]', ok: m => m.t === 'end' },
    { h: 'תוקפים', p: () => `לגיל יש שומר אחד, ולך 3 חיילים. ניצחון נותן דגל ששווה ${C.flagVp} נקודות, זהב, ומשאבים מהחצר שלו.`, d: 'פתח צבא ותקוף.', prep: () => { op().guards = 1; op().dragon = 0; op().res = { wood: 5, stone: 2, iron: 0, food: 0 }; st().shield = null; me().ready = me().out = 3; X.tgt = 1; }, hot: go('army', () => '[data-do="attack"]'), ok: m => m.t === 'attack' },
    { h: 'על מה מתחרים', p: 'כאן מנצחים משחקים. דמויות מצטרפות לראשון שעומד בתנאי שלהן. הראשון שמביא מבנה לרמה 3 מקבל יהלום, ומי שאוסף מספיק יהלומים מקבל את חומת הזהב. את תואר האביר אפשר לקחת ממי שמחזיק בו.', d: 'פתח תחרות והסתכל מה הכי קרוב אליך.', prep: () => { X.tab = null; }, hot: () => X.tab === 'race' ? null : tab('race'), see: () => X.tab === 'race' },
    { h: 'משועמם? תשתולל', p: 'כשאחרים משחקים אפשר להרים דמות ולזרוק אותה לים, להעיף ספינה על העיר של היריב, להצית מבנה או לפוצץ את הכדור הפורח. זה לא משנה את המשחק, רק מציק.', d: 'לחץ על כפתור השדון, בחר כלי ותעשה בלגן אחד.', hot: () => X.fun ? null : '[data-do="fun"]', skip: () => W.flat, prep: () => { X.tab = null; }, cam: () => W.focus(1) },
    { h: 'זהו, אתה מוכן', p: 'בזמן המשחק, כרטיס התור מראה מה עשית, מה נשאר ומה חסר לך. השורה "הכי קרוב" אומרת מה הכי כדאי להשיג, והכפתור "רעיון" מציע מהלך. את המדריך אפשר לפתוח שוב מהמסך הראשי.', last: true },
  ];
  const cur = () => S[i], val = x => typeof x === 'function' ? x() : x;
  function enter() { while (cur().skip?.()) i++; done = false; prepped = i; const s = cur(); st().acts = 2; st().traded = false; s.prep?.(); if (s.ok) X.tab = innerWidth < 900 ? null : 'turn'; receive(structuredClone(view(X.st))); setTimeout(() => X.tut && s.cam?.(), 60); }
  function advance() { snd.play('turn'); i++; enter(); }
  return {
    start() { X.tut = true; X.room = null; X.me = 0; i = 0; X.fast = false; X.n = X.n || 3; X.st = newGame({ players: [{ name: X.name || 'אתה' }, { name: 'גיל' }], mode: 'full', seed: 4242 }); X.scr = 'home'; begin(); enter(); },
    stop() { store.set('dk-tut', 1); X.tut = false; leave(); },
    next() { if (cur().last) { this.stop(); X.scr = 'solo'; render(); return; } if (cur().ok && !done) return; advance(); },
    allow: m => { const s = cur(); if (done || !s.ok?.(m)) return false; done = true; return true; },
    hint: () => cur().ok && !done ? cur().bad || val(cur().d) : 'לחץ "המשך" במדריך',
    fun(e) { if (cur().h.startsWith('משועמם') && !done && ['throw', 'torch', 'bomb', 'bolt', 'pop'].includes(e.a)) { done = true; setTimeout(() => X.tut && advance(), 4200); } },
    // נקרא אחרי שכל ההנפשות נגמרו
    settled() { if (!X.tut || prepped !== i) return; if (st().turn !== 0) { apply(st(), st().turn, { t: 'end' }); receive(structuredClone(view(X.st))); return; } if (done && cur().ok) advance(); },
    html() { const s = cur(), wait = (s.ok || s.d) && !s.see?.(); return `<div class="tutc" role="dialog" aria-label="מדריך"><span class="stepn">שלב ${i + 1} מתוך ${S.length}</span><h2>${s.h}</h2><p>${val(s.p)}</p>${s.d ? `<div class="do">${s.d}</div>` : ''}<div class="row"><button class="btn" data-do="tend">${s.last ? 'למסך הראשי' : 'צא מהמדריך'}</button>${wait && !s.last ? '' : `<button class="btn go" data-do="tnext">${s.last ? 'התחל משחק' : 'המשך'}</button>`}</div></div>`; },
    place() { document.querySelectorAll('.hot').forEach(e => e.classList.remove('hot')); if (done || X.busy) return; const q = cur().hot?.(); if (!q) return; const e = $('#ui').querySelector(q + ':not(:disabled)'); if (e) { e.classList.add('hot'); if (e.closest('.sheet')) e.scrollIntoView({ block: 'center' }); } },
  };
}
