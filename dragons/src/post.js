// עיבוד התמונה הסופי: הצללה בפינות, זוהר לאש ולחלונות, טשטוש קצוות של צילום מיניאטורה וגוון חם.
import * as T from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
// הצללה במגע: בודק סביב כל נקודה אם יש משהו שחוסם את האור
class AO extends ShaderPass {
  constructor(cam) { super({ uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, P: { value: null }, I: { value: null }, px: { value: new T.Vector2() } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 v; uniform sampler2D tDiffuse, tDepth; uniform mat4 P, I; uniform vec2 px;
vec3 pos(vec2 u){ vec4 q = I*vec4(vec3(u, texture2D(tDepth,u).r)*2.-1., 1.); return q.xyz/q.w; }
void main(){ vec4 c = texture2D(tDiffuse,v); float d = texture2D(tDepth,v).r; if (d>=1.) { gl_FragColor=c; return; } vec3 p = pos(v), l = pos(v-vec2(px.x,0.)), r = pos(v+vec2(px.x,0.)), u = pos(v+vec2(0.,px.y)), b = pos(v-vec2(0.,px.y));
 vec3 dx = abs(l.z-p.z)<abs(r.z-p.z) ? p-l : r-p, dy = abs(b.z-p.z)<abs(u.z-p.z) ? p-b : u-p, n = normalize(cross(dx,dy)); float R = .8, s = P[1][1]*R/-p.z*.5, a = 0., j = fract(52.98*fract(dot(gl_FragCoord.xy, vec2(.0671,.00584)))); 
 for (int i=0;i<16;i++){ float t=(float(i)+j)/16., g=float(i)*2.39996+j*6.283; vec3 q = pos(v+vec2(cos(g)*px.x/px.y,sin(g))*t*s)-p; float k=dot(q,q); a += max(0., dot(q,n)-.02-.002*-p.z)/(sqrt(k)+.05)*smoothstep(R*R*1.6,0.,k); }
 float o = clamp(1.-a/16.*2.1,.25,1.); gl_FragColor = vec4(c.rgb*mix(vec3(o*o*.9+.1,o*o*.95+.05,o), vec3(1.), smoothstep(1.2,3.,dot(c.rgb,vec3(.4)))), c.a); }` }); this.cam = cam; }
  render(r, w, b, ...x) { const u = this.uniforms; u.tDepth.value = b.depthTexture; u.P.value = this.cam.projectionMatrix; u.I.value = this.cam.projectionMatrixInverse; super.render(r, w, b, ...x); }
}
export function createPost(gl, sc, cam, samples = 4) {
  let q = 2, w = 1, h = 1; const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples, depthTexture: new T.DepthTexture(4, 4, T.UnsignedIntType) }), c = new EffectComposer(gl, rt), ao = new AO(cam), bloom = new UnrealBloomPass(new T.Vector2(4, 4), .16, .55, 1.9);
  const lens = new ShaderPass({ uniforms: { tDiffuse: { value: null }, px: { value: new T.Vector2() }, foc: { value: .5 }, amt: { value: 1 }, night: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 v; uniform sampler2D tDiffuse; uniform vec2 px; uniform float foc, amt, night;
void main(){ float d = abs(v.y-foc), b = smoothstep(.2,.62,d)*amt; vec3 c = texture2D(tDiffuse,v).rgb; if (b > .02) { float n=1.; for (int i=1;i<20;i++){ float a=float(i)*2.39996, r=sqrt(float(i)/19.)*b*7.; vec3 s=min(texture2D(tDiffuse, v+vec2(cos(a),sin(a))*r*px).rgb, vec3(3.)); float k=1.+dot(s,vec3(.5)); c+=s*k; n+=k; } c/=n; }
 gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 c=gl_FragColor.rgb; float l=dot(c,vec3(.299,.587,.114)); c=mix(vec3(l),c,1.12-night*.2); c=mix(c,c*c*(3.-2.*c),.22); c+=(vec3(.018,.012,-.012)*(1.-night)+vec3(-.008,.0,.02)*night)*(1.-l); vec2 e=v-.5; c*=1.-dot(e,e)*.46; gl_FragColor=vec4(c,1.); }` });
  c.addPass(new RenderPass(sc, cam)); c.addPass(ao); c.addPass(bloom); c.addPass(lens);
  const apply = () => { ao.enabled = q > 1; bloom.enabled = q > 0; /* המרת הצבע נעשית במעבר האחרון, וכך נחסך מעבר שלם */ lens.uniforms.amt.value = q > 1 ? .28 : 0; };
  return { render: () => c.render(), size: (W, H, pr) => { w = W; h = H; c.setPixelRatio(pr); c.setSize(w, h); { const k = q > 1 ? 2 : 4; bloom.setSize(w * pr / k, h * pr / k); } ao.uniforms.px.value.set(1 / (w * pr), 1 / (h * pr)); lens.uniforms.px.value.set(1.5 / (w * pr) * Math.max(1, pr), 1.5 / (h * pr) * Math.max(1, pr)); }, set quality(v) { q = v; apply(); }, set night(v) { lens.uniforms.night.value = v; }, set focus(v) { lens.uniforms.foc.value = v; } };
}
