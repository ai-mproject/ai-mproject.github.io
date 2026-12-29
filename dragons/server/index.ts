// שרת החדרים של ממלכת הדרקונים. השרת מחזיק את המצב ובודק כל מהלך; הדפדפן מקבל רק מה שמותר לראות.
import { createClient } from "npm:@supabase/supabase-js@2";
import { newGame, apply, view } from "./engine.js";
import { runAI, playOne } from "./ai.js";
const url = Deno.env.get("SUPABASE_URL")!, key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const db = createClient(url, key, { auth: { persistSession: false } });
const CORS = { "Access-Control-Allow-Origin": "https://ai-mproject.github.io", "Access-Control-Allow-Headers": "content-type, apikey, authorization", "Vary": "Origin" };
const LEVELS = ["easy", "mid", "hard"], AI_NAMES = ["אורי", "בת-אל", "גיל", "דנה"], IDLE = 60_000;
const len = (l: unknown) => ["short", "normal", "long"].includes(String(l)) ? String(l) : "normal"; // נשמר על המושב הראשון, בלי לשנות את הטבלה
const hash = async (s: string) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join("");
const rand = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
const clean = (s: unknown) => String(s ?? "").replace(/[\p{C}<>]/gu, "").trim().slice(0, 14) || "שחקן";
class Bad extends Error {}
// deno-lint-ignore no-explicit-any
type Room = any;
const load = async (code: unknown): Promise<Room> => {
  const { data } = await db.from("dk_rooms").select("*").eq("code", String(code ?? "").toUpperCase()).maybeSingle();
  if (!data) throw new Bad("החדר לא נמצא"); return data;
};
async function save(r: Room) { // שמירה רק אם איש לא שמר לפנינו
  const { data, error } = await db.from("dk_rooms").update({ seats: r.seats, state: r.state, mode: r.mode, v: r.v + 1, updated_at: new Date().toISOString() }).eq("code", r.code).eq("v", r.v).select("v,updated_at");
  if (error) throw error; if (!data.length) throw new Bad("מישהו הקדים אותך, נסה שוב"); r.v++; r.updated_at = data[0].updated_at;
  await fetch(`${url}/realtime/v1/api/broadcast`, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ messages: [{ topic: `dk-${r.code}`, event: "v", payload: { v: r.v } }] }) }).catch(() => {});
}
const out = (r: Room, me: number) => ({ code: r.code, v: r.v, me, mode: r.mode, len: len(r.seats[0]?.len), idle: Date.now() - Date.parse(r.updated_at), seats: r.seats.map((s: Room) => ({ name: s.name, ai: s.ai })), state: r.state ? view(r.state) : null });

async function handle(b: Room) {
  if (b.a === "create") {
    const hour = new Date(Date.now() - 3600_000).toISOString();
    const { count } = await db.from("dk_rooms").select("code", { count: "exact", head: true }).gt("created_at", hour);
    if ((count ?? 0) >= 60) throw new Bad("נפתחו הרבה חדרים בשעה האחרונה, נסה שוב מאוחר יותר");
    await db.from("dk_rooms").delete().lt("updated_at", new Date(Date.now() - 7 * 86400_000).toISOString());
    const token = crypto.randomUUID(), code = Array.from({ length: 5 }, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(rand() * 31)]).join("");
    const { data, error } = await db.from("dk_rooms").insert({ code, mode: b.mode === "family" ? "family" : "full", seats: [{ name: clean(b.name), h: await hash(token), len: len(b.len) }] }).select().single();
    if (error) throw error; return { ...out(data, 0), token };
  }
  const r = await load(b.code), h = b.token ? await hash(String(b.token)) : "", me = h ? r.seats.findIndex((s: Room) => s.h === h) : -1;
  if (b.a === "get") return b.v === r.v ? { v: r.v, same: true, idle: Date.now() - Date.parse(r.updated_at) } : out(r, me);
  if (b.a === "join") {
    if (me >= 0) return out(r, me); if (r.state) throw new Bad("המשחק כבר התחיל"); if (r.seats.length >= 4) throw new Bad("החדר מלא");
    const token = crypto.randomUUID(); r.seats.push({ name: clean(b.name), h: await hash(token) }); await save(r); return { ...out(r, r.seats.length - 1), token };
  }
  if (me < 0) throw new Bad("אתה לא יושב בחדר הזה");
  if (!r.state) {
    if (me !== 0) throw new Bad("רק מי שפתח את החדר יכול לשנות");
    if (b.a === "ai") { if (r.seats.length >= 4) throw new Bad("החדר מלא"); r.seats.push({ name: AI_NAMES[r.seats.length], ai: LEVELS.includes(b.level) ? b.level : "mid" }); }
    else if (b.a === "kick") { if (!(b.i > 0 && b.i < r.seats.length)) throw new Bad("אין מושב כזה"); r.seats.splice(b.i, 1); }
    else if (b.a === "mode") r.mode = b.mode === "family" ? "family" : "full";
    else if (b.a === "len") r.seats[0].len = len(b.len);
    else if (b.a === "start") { if (r.seats.length < 2) throw new Bad("צריך לפחות שני שחקנים"); start(r); }
    else throw new Bad("המשחק עוד לא התחיל");
  } else if (b.a === "move") { const e = apply(r.state, me, b.m); if (e) throw new Bad(e); runAI(r.state, rand); }
  else if (b.a === "nudge") { // שחקן שנעלם: המחשב משלים את התור במקומו
    if (r.state.over || Date.now() - Date.parse(r.updated_at) < IDLE) throw new Bad("עוד מוקדם"); const t = r.state.turn; for (let g = 0; g < 30 && r.state.turn === t && !r.state.over; g++) playOne(r.state, "mid", rand); runAI(r.state, rand);
  } else if (b.a === "again") { if (!r.state.over) throw new Bad("המשחק עוד לא נגמר"); start(r); }
  else throw new Bad("פעולה לא מוכרת");
  await save(r); return out(r, me);
}
function start(r: Room) { r.state = newGame({ players: r.seats.map((s: Room, i: number) => ({ name: s.name, ai: s.ai, bias: s.ai ? ["missions", "buildings", "army", "dragon"][(i + Math.floor(rand() * 4)) % 4] : null })), mode: r.mode, len: len(r.seats[0].len), seed: Math.floor(rand() * 2 ** 31) }); runAI(r.state, rand); }

Deno.serve(async (q) => {
  if (q.method === "OPTIONS") return new Response(null, { headers: CORS });
  const send = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });
  try { const t = await q.text(); if (t.length > 4000) throw new Bad("הבקשה גדולה מדי"); return send(await handle(JSON.parse(t))); }
  catch (e) { if (e instanceof Bad) return send({ error: e.message }, 400); console.error(e); return send({ error: "תקלה בשרת" }, 500); }
});
