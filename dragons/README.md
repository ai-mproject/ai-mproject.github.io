# ממלכת הדרקונים
משחק לוח דיגיטלי תלת־ממדי, עם חברים דרך קישור או מול המחשב: https://ai-mproject.github.io/dragons/

- [ספר התוכנית](https://claude.ai/artifact/UGpyoBJ4yHrLpPhN8TKMBv) · [החוקים](RULES.md)
- `src/engine.js` חוקים, `src/ai.js` שחקני מחשב, `src/world.js` ו־`src/models.js` העולם, `src/terrain.js` ו־`src/post.js` קרקע, ים, אור ועיבוד תמונה, `src/works.js` מה שנבנה ממשימות, `src/trees.js` עצים, `src/mischief.js` השתוללות, `src/tutorial.js` המדריך, `src/main.js` ממשק, `tex/` צילומי חומרים ברישיון חופשי, `server/` השרת (Supabase, פונקציה `dragons`, טבלה `dk_rooms`)
- אחרי שינוי ב־`src`: להריץ `tools/build.sh`. אחרי שינוי ב־`engine.js` או `ai.js`: לפרוס גם את השרת
