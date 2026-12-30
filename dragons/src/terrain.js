// השטח, הים, השמיים והערפל. טקסטורות צילומיות בשש שכבות שמתערבבות לפי גובה ושיפוע.
import * as T from 'three';
import { EXRLoader } from 'three/examples/jsm/loaders/EXRLoader.js';
import * as D from './models.js';
export const V = (x, y, z) => new T.Vector3(x, y, z), { lerp, smoothstep, clamp } = T.MathUtils, rnd = (a, b) => a + Math.random() * (b - a);
export const KR = 14.2, SEA = -.25, ANG = [0, Math.PI, Math.PI / 2, -Math.PI / 2]; // מושבים 0 ו-1 זה מול זה
export const kpos = i => V(Math.sin(ANG[i]) * KR, 1.15, Math.cos(ANG[i]) * KR);
export const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, z) => { const a = Math.floor(x), b = Math.floor(z), u = smoothstep(x - a, 0, 1), v = smoothstep(z - b, 0, 1); return lerp(lerp(hash(a, b), hash(a + 1, b), u), lerp(hash(a, b + 1), hash(a + 1, b + 1), u), v); };
export const fbm = (x, z) => noise(x, z) * .55 + noise(x * 2.1, z * 2.1) * .3 + noise(x * 4.3, z * 4.3) * .15;
export const PEAK = [[13.4, 13.4, 6.4, 5.2], [-13.6, 13, 3.4, 5.4], [13, -13.6, 3.6, 5], [-13.4, -13.4, 7.4, 5.4]]; // הרים באלכסונים
export function height(x, z) {
  const d = Math.hypot(x, z), edge = 23.5 + (fbm(x * .22 + 9, z * .22) - .5) * 5; let h = lerp(-1.5, .75, smoothstep(edge - d, -1.2, 2.2)) + (fbm(x * .3, z * .3) - .5) * .8 * smoothstep(edge - d, 0, 4);
  for (const [px, pz, ph, pr] of PEAK) { const q = Math.hypot(x - px, z - pz) / pr; if (q < 1) { const r = 1 - Math.abs(fbm(x * .5 + 31, z * .5) * 2 - 1), r2 = 1 - Math.abs(noise(x * 1.7, z * 1.7) * 2 - 1); h += ph * (1 - q) ** 1.55 * (.42 + r * .72 + r2 * .16 * (1 - q)); } }
  const riv = Math.abs(x + z * -.12 - 6.9 - Math.sin(z * .3) * 1); if (z < -3 && riv < 1.7) h = lerp(-.75, h, smoothstep(riv, .45, 1.7)); // נהר
  for (let i = 0; i < 4; i++) { const k = kpos(i), q = Math.hypot(x - k.x, z - k.z); h = lerp(1.15, h, smoothstep(q, 6.6, 8.6)); const a = ANG[i], u = x * Math.sin(a) + z * Math.cos(a), w = Math.abs(x * Math.cos(a) - z * Math.sin(a)); if (u > 0 && u < 9) h = lerp(.95, h, smoothstep(w, .7, 1.7)); }
  return lerp(.95, h, smoothstep(d, 4.1, 5.6)) - smoothstep(d, 25.5, 28.5) * .9;
}

// לכל ממלכה עונה משלה: סתיו, אביב, חורף ולבנדר. כאן ובשיידר (reg) אותו חישוב
export const region = (x, z, k) => 1 - smoothstep(Math.hypot(x - Math.sin(ANG[k]) * KR, z - Math.cos(ANG[k]) * KR) + (fbm(x * .35, z * .35) - .5) * 3, 7.5, 12.5);

// ---------- ערפל גובה: נצמד לים ולעמקים וזז לאט. fogNear נושא את הזמן ו-fogFar את הצפיפות ----------
// הרעש אפוי לטקסטורה אחת: דגימה אחת במקום ארבעה חישובים לכל פיקסל
{ const n = 256, d = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) d[i * 4] = Math.floor(hash(i % n, Math.floor(i / n)) * 256); const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; for (const k in T.ShaderLib) if (T.ShaderLib[k].uniforms?.fogNear) T.ShaderLib[k].uniforms.noiT = { value: t }; }
T.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\nvarying vec3 vFw;\n#endif';
T.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n{ vec4 fw = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\nfw = instanceMatrix * fw;\n#endif\n#ifdef USE_BATCHING\nfw = batchingMatrix * fw;\n#endif\nvFw = (modelMatrix * fw).xyz; }\n#endif';
T.ShaderChunk.fog_pars_fragment = `#ifdef USE_FOG
uniform vec3 fogColor; uniform float fogNear; uniform float fogFar; varying vec3 vFw;
uniform sampler2D noiT; float fn2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return texture2D(noiT, (i + f + .5) / 256.).r; }
float reg(vec2 p, vec2 c){ float d = distance(p, c); if (d < 6.) return 1.; if (d > 14.) return 0.; return 1. - smoothstep(7.5, 12.5, d + (fn2(p*.35)-.5)*3.); }
#endif`;
T.ShaderChunk.fog_fragment = `#ifdef USE_FOG
{ float n = fn2(vFw.xz*.1 + fogNear*vec2(.05,.03))*.62 + fn2(vFw.xz*.29 - fogNear*vec2(.03,-.045))*.38;
  float r = length(vFw.xz), low = exp(-max(vFw.y + .1, 0.) * 1.25);
  float f = fogFar * low * smoothstep(.36, .8, n) * smoothstep(6., 17., r) * (1. - smoothstep(20., 26., r)) * .7;
  gl_FragColor.rgb *= 1. - .34 * smoothstep(.5, .72, fn2(vFw.xz*.075 + fogNear*vec2(.03,.018))*.7 + n*.3); // צללי עננים
  f += (1. - exp(-max(length(cameraPosition - vFw) - 30., 0.) * .0035)) * .5;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, clamp(f, 0., .78)); }
#endif`;

// שלג על כל מה שפונה למעלה באזור החורף
T.ShaderChunk.color_fragment += `
#if defined(USE_FOG) && defined(STANDARD) && !defined(BARE)
if (vFw.x > 5. && vFw.y > .4) { float up = normalize(cross(dFdx(vFw), dFdy(vFw))).y; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86,.9,.96), reg(vFw.xz, vec2(14.2,0.)) * smoothstep(.45, .8, up + (fn2(vFw.xz*3.)-.5)*.35) * .74); }
#endif`;
const LAY = ['grass', 'dirt', 'rock', 'sand', 'snow', 'cobble'];
function arrayTex(suffix, srgb, onDone) { // שש תמונות למרקם אחד
  const S = D.HI ? 1024 : 512, data = new Uint8Array(S * S * 4 * 6).fill(srgb ? 110 : 128), t = new T.DataArrayTexture(data, S, S, 6); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true;
  Promise.all(LAY.map(async (n, i) => { const im = new Image(); im.src = new URL(`tex/${D.HI ? 'hi/' : ''}${n}${suffix}.webp`, document.baseURI); await im.decode(); const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, S, S); data.set(g.getImageData(0, 0, S, S).data, i * S * S * 4); })).then(() => { t.needsUpdate = true; onDone?.(); }).catch(e => console.warn('טקסטורה חסרה', e)); return t;
}
const slope = (x, z) => { const e = .18, h = height(x, z); return Math.hypot(height(x + e, z) - h, height(x, z + e) - h) / e; };
export function road(x, z) { let r = 0; for (let k = 0; k < 4; k++) { const an = ANG[k], u = x * Math.sin(an) + z * Math.cos(an), w = Math.abs(x * Math.cos(an) - z * Math.sin(an)); if (u > 2 && u < 9.6) r = Math.max(r, 1 - smoothstep(w, .6, 1.15)); } return r; }
export function terrain(sc, q) {
  const n = q > 1 ? 300 : q ? 230 : 180, W = 58, g = new T.PlaneGeometry(W, W, n, n); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, height(p.getX(i), p.getZ(i))); g.computeVertexNormals();
  const nn = g.attributes.normal, w1 = new Float32Array(p.count * 3), w2 = new Float32Array(p.count * 3), sh = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), h = p.getY(i), up = nn.getY(i), f = fbm(x * .9, z * .9), d = Math.hypot(x, z); let rock = smoothstep(.9 - up + (f - .5) * .12, 0, .13) + smoothstep(h + f, 2.4, 3.6), sand = smoothstep(.42 - h + (f - .5) * .3, 0, .22), snow = smoothstep(h + (f - .5) * 1.6, 3.5, 4.5) * smoothstep(up, .42, .72), cob = 0, dirt = smoothstep(f, .6, .74) * .75; const rd = road(x, z);
    for (let k = 0; k < 4; k++) { const c = kpos(k), kd = Math.hypot(x - c.x, z - c.z); const a = 1 - smoothstep(kd + f * .5, 4.9, 5.5); dirt = Math.max(dirt, a * .8); cob = Math.max(cob, a * smoothstep(f, .42, .56) * .9); } cob = Math.max(cob, rd * .85, 1 - smoothstep(d, 4, 4.7)); dirt = Math.max(dirt, rd * .5);
    rock = Math.min(1, rock) * (1 - cob); snow = Math.min(1, snow); sand = Math.min(1, sand) * (1 - cob) * (1 - rock * .5); const over = Math.max(rock, snow, sand, cob, dirt); w1.set([Math.max(0, 1 - over), dirt * (1 - Math.max(rock, snow, sand)), rock * (1 - snow)], i * 3); w2.set([sand, snow, cob], i * 3); sh[i] = h; }
  g.setAttribute('w1', new T.BufferAttribute(w1, 3)); g.setAttribute('w2', new T.BufferAttribute(w2, 3));
  const m = new T.MeshStandardMaterial({ roughness: .93, defines: q > 1 ? { STANDARD: '', BARE: '' } : { STANDARD: '', BARE: '', LITE: '' } }), tA = { value: arrayTex('', true) }, tN = { value: arrayTex('_n', false) };
  m.onBeforeCompile = s => { s.uniforms.tA = tA; s.uniforms.tN = tN;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 w1; attribute vec3 w2; varying vec3 vA; varying vec3 vB; varying vec3 vWn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvA = w1; vB = w2; vWn = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
precision highp sampler2DArray; uniform sampler2DArray tA; uniform sampler2DArray tN; varying vec3 vA; varying vec3 vB; varying vec3 vWn; vec3 gTn = vec3(0.);`).replace('#include <map_fragment>', `
{ float w[6]; w[0]=vA.x; w[1]=vA.y; w[2]=vA.z; w[3]=vB.x; w[4]=vB.y; w[5]=vB.z; vec3 cs[6]; float tot = 0.; vec2 uv = vFw.xz * .23; float r0=reg(vFw.xz,vec2(0.,14.2)), r1=reg(vFw.xz,vec2(0.,-14.2)), r2=reg(vFw.xz,vec2(14.2,0.)), r3=reg(vFw.xz,vec2(-14.2,0.)); { float sn = r2*smoothstep(.12,.5,vWn.y)*smoothstep(-.05,.5,vFw.y); w[4] = max(w[4], sn*mix(.95, .75*smoothstep(.45,.6,fn2(vFw.xz*.9)), w[5])); w[0] *= 1.-sn*.85; }
 vec3 bl = pow(abs(vWn), vec3(4.)); bl /= bl.x+bl.y+bl.z;
  for (int i=0;i<6;i++){ cs[i]=vec3(0.); if (w[i] < .02) { w[i]=0.; continue; } float l=float(i); vec2 u = i==5 ? uv*1.5 : uv;
    
#ifdef LITE
    vec3 c = texture(tA, vec3(u,l)).rgb;
#else
    vec3 c = i==2 ? texture(tA, vec3(vFw.zy*.2,l)).rgb*bl.x + texture(tA, vec3(u*.87,l)).rgb*bl.y + texture(tA, vec3(vFw.xy*.2,l)).rgb*bl.z : mix(texture(tA, vec3(u,l)).rgb, texture(tA, vec3(u*.31+.37,l)).rgb, i==5 ? .15 : .42);
#endif
    if (i==0) c *= vec3(1.12,1.18,.95) * mix(vec3(1.), vec3(1.75,.95,.4), r0) * mix(vec3(1.), vec3(.95,1.25,.7), r1) * mix(vec3(1.), vec3(1.25,.9,1.5), r3);
    cs[i]=c; float lum = dot(c, vec3(.4)); w[i] = pow(w[i]*(.55+lum), 3.); tot += w[i]; }
  vec3 col = vec3(0.); for (int i=0;i<6;i++){ if (w[i]<=0.) continue; float k=w[i]/max(tot,1e-5); col += cs[i]*k; if (k>.12){ vec3 t = texture(tN, vec3((i==5?uv*1.5:uv), float(i))).xyz*2.-1.; gTn += t*k*(i==2?1.5:i==4?.5:1.); } }
  diffuseColor.rgb = col * mix(.86, 1.12, fn2(vFw.xz*.45)); if (vFw.y < -.2) diffuseColor.rgb = mix(diffuseColor.rgb*.75, vec3(.05,.2,.22), smoothstep(-.2,-1.2,vFw.y)); }`).replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(normalize(vWn + vec3(gTn.x, 0., -gTn.y) * .85), 0.)).xyz);'); };
  const o = new T.Mesh(g, m); o.receiveShadow = o.castShadow = true; sc.add(o); return o;
}
// ---------- ים ----------
export function water(sc, islets) {
  const N = 256, W = 92, d = new Uint8Array(N * N * 4); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = (i + .5) / N * W - W / 2, z = (j + .5) / N * W - W / 2; let h = Math.abs(x) < 29 && Math.abs(z) < 29 ? height(x, z) : -1.6; for (const [a, b, r] of islets) h = Math.max(h, .5 - (Math.hypot(x - a, z - b) / r / (.98 + (fbm(x * .8, z * .8) - .5) * .25)) ** 2 * .82); const v = Math.max(0, Math.min(255, (h + 1.6) / 3.2 * 255)), k = (j * N + i) * 4; d[k] = d[k + 1] = d[k + 2] = v; d[k + 3] = 255; }
  const hm = new T.DataTexture(d, N, N); hm.minFilter = hm.magFilter = T.LinearFilter; hm.needsUpdate = true;
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), im = g.createImageData(512, 512), P = 6.28318 / 512, L = Array.from({ length: 34 }, (_, i) => { const a = hash(i, 3) * 6.28, k = 2 + Math.floor(hash(i, 9) * 26); return [Math.round(Math.cos(a) * k), Math.round(Math.sin(a) * k), hash(i, 5) * 6.28, 1 / (2 + k)]; }), hh = new Float32Array(512 * 512); for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { let s = 0; for (const [a, b, f, m] of L) s += (1 - Math.abs(Math.sin((a * x + b * y) * P / 2 * 2 + f))) * m; hh[y * 512 + x] = s; } for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const i = y * 512 + x, h = hh[i], k = i * 4; im.data[k] = 128 + (h - hh[y * 512 + (x + 1) % 512]) * 520; im.data[k + 1] = 128 + (h - hh[((y + 1) % 512) * 512 + x]) * 520; im.data[k + 2] = 255; im.data[k + 3] = 255; } g.putImageData(im, 0, 0);
  const nm = new T.CanvasTexture(c); nm.wrapS = nm.wrapT = T.RepeatWrapping; nm.repeat.set(7, 7); nm.anisotropy = 8;
  const m = new T.MeshStandardMaterial({ roughness: .09, metalness: .02, normalMap: nm, normalScale: new T.Vector2(.42, .42), transparent: true, envMapIntensity: 1.5 });
  m.onBeforeCompile = s => { s.uniforms.tH = { value: hm }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tH;').replace('#include <map_fragment>', `
{ float t = fogNear, h = texture2D(tH, vFw.xz/92.+.5).r*3.2-1.6, dep = -.25-h, n = fn2(vFw.xz*1.6+t*.25), n2 = fn2(vFw.xz*5.-t*.4);
  vec3 col = mix(vec3(.16,.6,.56), vec3(.03,.25,.33), smoothstep(.05,.95,dep)); col = mix(col, vec3(.012,.11,.18), smoothstep(.8,1.4,dep));
  { float ca = 1.-abs(fn2(vFw.xz*2.3+t*.35)-fn2(vFw.xz*2.3-t*.3+7.))*3.2; col += vec3(.16,.34,.3)*pow(max(0.,ca),5.)*smoothstep(.9,.15,dep)*.55; } // ריצודי אור במים רדודים
  float edge = smoothstep(.17+n*.12, .02, dep), wave = smoothstep(.62,.95, sin(dep*17. - t*1.25 + n*4.5)) * smoothstep(.85,.1,dep);
  float foam = clamp(edge*.95 + wave*.6*smoothstep(.3,.7,n2), 0., 1.); diffuseColor.rgb = mix(col, vec3(.93,.96,.95), foam); diffuseColor.a = mix(mix(.62,.97,smoothstep(0.,.7,dep)), .95, foam); }`).replace('#include <normal_fragment_maps>', `
{ vec3 a = texture2D(normalMap, vNormalMapUv + fogNear*vec2(.004,.006)).xyz*2.-1., b = texture2D(normalMap, vNormalMapUv*2.4 - fogNear*vec2(.009,.005)).xyz*2.-1.; vec3 mapN = normalize(vec3((a.xy + b.xy*.7) * normalScale, 1.)); normal = normalize(tbn * mapN); }`); };
  const o = new T.Mesh(new T.CircleGeometry(43, 96), m); o.rotation.x = -Math.PI / 2; o.position.y = SEA; o.receiveShadow = true; sc.add(o); return o;
}
// ---------- דשא, פרחים וסלעים ----------
export function meadow(sc, q) {
  const N = [2500, 7000, 34000][q], g = new T.BufferGeometry(), v = [], c = [], nr = []; for (let k = 0; k < 4; k++) { const a = k * 1.7, x = Math.cos(a) * .05, z = Math.sin(a) * .05, w = .018, lx = Math.cos(a * 2.3) * .06, lz = Math.sin(a * 2.3) * .06, h = .13 + k * .025; v.push(x - w, 0, z, x + w, 0, z, x + lx, h, z + lz); c.push(.42, .42, .42, .42, .42, .42, 1.25, 1.25, 1.1); for (let j = 0; j < 3; j++) nr.push(0, 1, 0); }
  g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nr, 3));
  const m = sway(new T.MeshStandardMaterial({ vertexColors: true, roughness: .85, side: T.DoubleSide }), 1.6), im = new T.InstancedMesh(g, m, N), o = new T.Object3D(), col = new T.Color(), tq = new T.Color(); let n = 0; for (let i = 0; i < N * 6 && n < N; i++) { const a = hash(i, 1.3) * 6.283, d = Math.sqrt(hash(i, 7.7)) * 23.4, x = Math.sin(a) * d, z = Math.cos(a) * d, h = height(x, z); if (h < .5 || h > 2.5 || d < 4.9 || road(x, z) > .15) continue; if ([0, 1, 2, 3].some(k => { const c = kpos(k); return Math.hypot(x - c.x, z - c.z) < 5.7; })) continue; if (region(x, z, 2) > .35 && hash(i, 14) > .16) continue; const f = fbm(x * .9, z * .9); if (f > .66 || slope(x, z) > .5) continue; o.position.set(x, h - .01, z); o.rotation.y = a * 9; o.scale.setScalar(.75 + hash(z, x) * .9 + (fbm(x * .4, z * .4) > .55 ? .5 : 0)); o.updateMatrix(); im.setMatrixAt(n, o.matrix); { const [a0, a1, a2, a3] = [0, 1, 2, 3].map(k => region(x, z, k)); col.setRGB(.2 + f * .16 + hash(x, 2) * .05, .34 + hash(x, z) * .1, .09 + hash(z, 3) * .03); col.lerp(tq.setRGB(.62, .33 + hash(x, z) * .12, .07), a0 * .75).lerp(tq.setRGB(.2, .5, .1), a1 * .7).lerp(tq.setRGB(.95, 1.0, 1.0), a2 * .9).lerp(hash(z, x) > .45 ? tq.setRGB(.5, .27, .72) : tq.setRGB(.3, .4, .2), a3 * .85); im.setColorAt(n, col); } n++; } im.count = n; im.receiveShadow = true; im.frustumCulled = false; sc.add(im);
  const fl = new T.InstancedMesh(new T.IcosahedronGeometry(.045, 0), new T.MeshStandardMaterial({ roughness: .7 }), 420); n = 0; for (let i = 0; i < 4000 && n < 420; i++) { const a = hash(i, 21) * 6.283, d = 5 + hash(i, 33) * 17.5, x = Math.sin(a) * d, z = Math.cos(a) * d, h = height(x, z); if (h < .6 || h > 1.8 || road(x, z) > .1 || fbm(x * .7 + 5, z * .7) < .55 || [0, 1, 2, 3].some(k => { const c = kpos(k); return Math.hypot(x - c.x, z - c.z) < 5.8; })) continue; o.position.set(x, h + .16, z); o.scale.setScalar(.7 + hash(x, z) * .8); o.updateMatrix(); fl.setMatrixAt(n, o.matrix); fl.setColorAt(n, col.set([0xf4e6a0, 0xe8685a, 0xf6f3ff, 0xb68ae0][Math.floor(hash(i, 4) * 4)])); n++; } fl.count = n; sc.add(fl);
  const rk = new T.InstancedMesh(D.rockGeo(), D.MAT.rock, 170); n = 0; for (let i = 0; i < 6000 && n < 170; i++) { const a = hash(i, 51) * 6.283, d = 6 + hash(i, 63) * 18, x = Math.sin(a) * d, z = Math.cos(a) * d, h = height(x, z); if (h < -.6 || road(x, z) > .02 || [0, 1, 2, 3].some(k => { const c = kpos(k); return Math.hypot(x - c.x, z - c.z) < 6.9; }) || (slope(x, z) < .35 && hash(i, 8) < .8)) continue; o.position.set(x, h - .05, z); o.rotation.set(hash(i, 1) * 6, hash(i, 2) * 6, 0); const s = .12 + hash(i, 6) ** 3 * .75; o.scale.set(s, s * .75, s); o.updateMatrix(); rk.setMatrixAt(n, o.matrix); rk.setColorAt(n, col.setScalar(.5 + hash(i, 9) * .28)); n++; } rk.count = n; rk.castShadow = rk.receiveShadow = true; sc.add(rk);
}
// רוח בעלים ובדשא
export function sway(m, k) { m.onBeforeCompile = s => { if (m.userData.card) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', T.ShaderChunk.normal_fragment_begin.replace(/float faceDirection = [^;]+;/, 'float faceDirection = 1.;')); s.uniforms.uT = wind; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
{ vec2 ip = instanceMatrix[3].xz; float a = sin(uT*1.7 + ip.x*.6 + ip.y*.4) + sin(uT*3.1 + ip.x*1.9)*.4; transformed.x += a*position.y*.045*${k.toFixed(2)}; transformed.z += cos(uT*1.3 + ip.y*.7)*position.y*.03*${k.toFixed(2)}; }
#endif`); if (m.userData.snow) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n{ float sn = max(smoothstep(2.7, 4.3, vFw.y + fn2(vFw.xz*2.)), reg(vFw.xz, vec2(14.2,0.))*.95) * smoothstep(.1,.65, normalize(cross(dFdx(vFw), dFdy(vFw))).y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86,.9,.95), sn * .8); }'); }; return m; }
export const wind = { value: 0 };
// ---------- שמיים: צילום שקיעה אמיתי, גם לאור וגם להשתקפויות ----------
export function sky(gl, sc) { new EXRLoader().load(new URL('tex/sky.exr', document.baseURI).href, t => { t.mapping = T.EquirectangularReflectionMapping; const pm = new T.PMREMGenerator(gl); sc.environment = pm.fromEquirectangular(t).texture; sc.background = sc.environment; sc.backgroundBlurriness = .32; pm.dispose(); }, undefined, e => console.warn('שמיים', e)); }
