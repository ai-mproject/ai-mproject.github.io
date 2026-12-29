// איגוד ציור: מאות חלקים קטנים מאותו חומר נשלחים לכרטיס המסך בפקודה אחת.
// החלקים המקוריים נשארים בעולם ללחיצות ולהנפשות, אבל בשכבה שהמצלמה לא מציירת.
import * as T from 'three';
export function createBatcher(sc, mats) {
  const own = new Set(mats), groups = new Map(), recs = new Set(); let stamp = 0, plain = 0; const hid = [];
  const twin = new Map(), mat = m => { if (!twin.has(m)) twin.set(m, m.clone()); return twin.get(m); };
  function groupOf(m) {
    const g = m.geometry, key = [m.material.uuid, Object.keys(g.attributes).sort(), !!g.index, m.castShadow, m.receiveShadow].join(); let b = groups.get(key);
    if (!b) { b = { mesh: new T.BatchedMesh(256, 24000, g.index ? 48000 : 0, mat(m.material)), geos: new Map(), n: 0, cap: 256, vc: 24000, ic: g.index ? 48000 : 0 }; Object.assign(b.mesh, { castShadow: m.castShadow, receiveShadow: m.receiveShadow, frustumCulled: false, sortObjects: false, raycast() {} }); groups.set(key, b); sc.add(b.mesh); } return b;
  }
  function geo(b, g) { let e = b.geos.get(g); if (!e) { const add = () => b.mesh.addGeometry(g); let id; try { id = add(); } catch { b.mesh.optimize(); try { id = add(); } catch { const need = g.attributes.position.count; b.vc = Math.max(b.vc * 2, b.vc + need * 2); if (b.ic) b.ic = Math.max(b.ic * 2, b.ic + g.index.count * 2); b.mesh.setGeometrySize(b.vc, b.ic); id = add(); } } e = { id, n: 0 }; b.geos.set(g, e); } e.n++; return e.id; }
  function add(m) { const b = groupOf(m), gid = geo(b, m.geometry); if (b.n >= b.cap) { b.cap *= 2; b.mesh.setInstanceCount(b.cap); } b.n++; const r = m.userData.bt = { m, b, id: b.mesh.addInstance(gid), geo: m.geometry, mat: m.material, e: new Float32Array(16), vis: true, s: 0 }; recs.add(r); m.layers.set(1); return r; }
  function drop(r) { r.b.mesh.deleteInstance(r.id); r.b.n--; const e = r.b.geos.get(r.geo); if (!--e.n) { r.b.mesh.deleteGeometry(e.id); r.b.geos.delete(r.geo); } recs.delete(r); r.m.userData.bt = null; r.m.layers.set(0); }
  function walk(o, root) {
    if (!o.visible) return; if (o.isLight || o.isPoints || o.isLine || o.isSprite) plain++;
    if (o.isMesh && !o.isInstancedMesh && !o.isBatchedMesh) { let r = o.userData.bt; if (r && (r.mat !== o.material || r.geo !== o.geometry)) { drop(r); r = null; } if (!r && own.has(o.material)) r = add(o); if (!r) plain++;
      if (r) { r.s = stamp; r.root = root; const a = o.matrixWorld.elements, e = r.e; for (let i = 0; i < 16; i++) if (Math.abs(a[i] - e[i]) > 1e-5) { e.set(a); r.b.mesh.setMatrixAt(r.id, o.matrixWorld); break; } } }
    else if (o.isMesh) plain++;
    for (const c of o.children) walk(c, root);
  }
  // דברים שסומנו still לא נבדקים שוב עד שמסמנים אותם wake
  return { update() { stamp++; for (const o of sc.children) { const u = o.userData; if (u.still && u.baked && !u.wake && o.visible) { u.bs = stamp; continue; } o.updateMatrixWorld(); plain = 0; walk(o, o); u.full = !plain; u.baked = true; u.wake = false; }
    for (const r of recs) { const v = r.s === stamp || (r.root.userData.bs === stamp && r.vis); if (v !== r.vis) { r.vis = v; r.b.mesh.setVisibleAt(r.id, v); r.off = stamp; } else if (!v && stamp - r.off > 200) drop(r); } for (const [m, t] of twin) t.color.copy(m.color); }, /* מי שכולו מאוגד לא צריך להיסרק שוב בזמן הציור */ hide() { for (const o of sc.children) if (o.visible && o.userData.full && !o.isBatchedMesh) { o.visible = false; hid.push(o); } }, show() { for (const o of hid) o.visible = true; hid.length = 0; }, stats: () => ({ groups: groups.size, parts: recs.size }) };
}
