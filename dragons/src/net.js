// חיבור לשרת החדרים: בקשות, והתראה בזמן אמת כשמישהו שיחק.
const BASE = 'https://enhqzgjqqyubgfysnjib.supabase.co', KEY = 'sb_publishable_w3aqbIxj_ECmMOUhANPebw_thGqD9o1';
export async function call(body) {
  let r; try { r = await fetch(BASE + '/functions/v1/dragons', { method: 'POST', body: JSON.stringify(body), signal: AbortSignal.timeout(15000) }); } catch { throw new Error('אין חיבור לשרת. בדוק את האינטרנט ונסה שוב'); }
  const j = await r.json().catch(() => ({ error: 'תקלה בשרת' })); if (!r.ok) throw new Error(j.error || 'תקלה בשרת'); return j;
}
// ערוץ זמן אמת קטן (פרוטוקול Phoenix), בלי ספרייה
export function channel(code, onMsg, onUp) {
  const topic = 'realtime:dk-' + code; let ws, ref = 0, hb, dead = false, tries = 0;
  const send = (event, payload, tp = topic) => { if (ws?.readyState === 1) ws.send(JSON.stringify({ topic: tp, event, payload, ref: String(++ref), join_ref: '1' })); };
  const open = () => { if (dead) return; ws = new WebSocket(`${BASE.replace('https', 'wss')}/realtime/v1/websocket?apikey=${KEY}&vsn=1.0.0`);
    ws.onopen = () => { tries = 0; send('phx_join', { config: { broadcast: { self: false, ack: false }, presence: { key: '' }, private: false } }); clearInterval(hb); hb = setInterval(() => send('heartbeat', {}, 'phoenix'), 25000); onUp(); };
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.event === 'broadcast') onMsg(m.payload.event, m.payload.payload || {}); };
    ws.onclose = () => { clearInterval(hb); if (!dead) setTimeout(open, Math.min(15000, 800 * 2 ** tries++)); }; };
  open(); return { send: (event, payload) => send('broadcast', { type: 'broadcast', event, payload }), close: () => { dead = true; clearInterval(hb); ws?.close(); } };
}
