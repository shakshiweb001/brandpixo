// Offline renderer for the BrandPixo illustrations.
// Each picture is the average of many quick renders: the sun and sky light move a little every
// time, which gives soft shadows, natural shading in corners, smooth edges and motion blur.
import * as THREE from 'three';

const NOISE = /* glsl */ `
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.5+vn(p*2.1+3.7)*.28+vn(p*4.3+9.1)*.22;}
`;

export const shared = { uNight: { value: 0 }, uTime: { value: 0 } };

// Lets straight track run through a curve: everything shifts sideways with the square of its distance
// from a pivot (the nose of the train). x is the strength, y the pivot's z. Every material reads this
// one object, shadows included, so the whole scene bends together.
export const bend = { x: 0, y: 0 };
export const bendAt = (z) => { const d = (z - bend.y) ** 2; return (bend.x * d) / (1 + d * 0.000123); };
for (const name of ['basic', 'lambert', 'depth']) THREE.ShaderLib[name].uniforms.uBend = { value: bend };
const BEND = (p) => `{ float bd = ${p}.z - uBend.y; bd *= bd; ${p}.x += uBend.x * bd / (1.0 + bd * 0.000123); }`;
THREE.ShaderChunk.common += '\nuniform vec2 uBend;\n';
THREE.ShaderChunk.project_vertex = THREE.ShaderChunk.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;', `mvPosition = modelMatrix * mvPosition;\n${BEND('mvPosition')}\nmvPosition = viewMatrix * mvPosition;`);
THREE.ShaderChunk.worldpos_vertex = THREE.ShaderChunk.worldpos_vertex.replace('worldPosition = modelMatrix * worldPosition;', `worldPosition = modelMatrix * worldPosition;\n${BEND('worldPosition')}`);

// Adds the hand-painted colour variation, box edge highlights and procedural windows.
export function paint(mat, { amount = 0.16, scale = 0.35, dabs = 0, local = false, boxes = false, taper = false } = {}) {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
        varying vec3 vP; varying vec3 vL; varying vec3 vNo;
        ${boxes ? 'attribute vec3 iSize; attribute vec4 iWin; attribute vec2 iSeed; varying vec3 vSize; varying vec4 vWin; varying vec2 vSeed;' : ''}
        ${taper ? 'attribute float iTaper;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        ${taper ? 'transformed.xz *= mix(1.0, iTaper, position.y + 0.5);' : ''}
        vL = position; vNo = normal;
        ${boxes ? 'vSize = iSize; vWin = iWin; vSeed = iSeed; vL = position * iSize;' : ''}
        vec4 wp0 = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
        wp0 = instanceMatrix * wp0;
        #endif
        vP = ${local ? 'wp0.xyz' : '(modelMatrix * wp0).xyz'};`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vP; varying vec3 vL; varying vec3 vNo; uniform float uNight; uniform float uTime;
        ${boxes ? 'varying vec3 vSize; varying vec4 vWin; varying vec2 vSeed;' : ''}
        ${NOISE}
        float gGlow = 0.0;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          vec3 q = vP * ${scale.toFixed(3)};
          float n = fbm(q) - 0.5;
          float st = vn(vec3(vP.x * 1.7, vP.y * 0.35, vP.z * 1.7)) - 0.5;
          float k = 1.0 + n * ${(amount * 2).toFixed(3)} + st * ${(amount * 0.7).toFixed(3)};
          ${dabs ? `float dd = vn(vP * ${dabs.toFixed(2)}) ; k += (smoothstep(.35,.65,dd) - .5) * .34 + (vn(vP*${(dabs * 2.3).toFixed(2)})-.5)*.22;` : ''}
          diffuseColor.rgb *= k;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 1.0, 0.93), smoothstep(-.2,.3,n));
          ${boxes ? `
          vec3 an = abs(vNo);
          vec2 uv; vec2 hs;
          if (an.y > .5) { uv = vL.xz; hs = vSize.xz * .5; }
          else if (an.x > .5) { uv = vec2(vL.z, vL.y); hs = vec2(vSize.z, vSize.y) * .5; }
          else { uv = vec2(vL.x, vL.y); hs = vec2(vSize.x, vSize.y) * .5; }
          vec2 ed = hs - abs(uv);
          float ew = clamp(min(hs.x, hs.y) * .12, .02, .32);
          float e = 1.0 - smoothstep(0.0, ew, min(ed.x, ed.y));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.22 + .025, e * .6);
          if (vWin.x > 0.0 && an.y < .5) {
            float mx = min(hs.x * .22, vWin.x * .55);
            float cols = max(1.0, floor((hs.x * 2.0 - mx * 2.0) / vWin.x));
            float cw = (hs.x * 2.0 - mx * 2.0) / cols;
            float top = min(hs.y * .2, vWin.y * .7);
            float hh = hs.y * 2.0 - top;
            float rows = max(1.0, floor(hh / vWin.y));
            float rh = hh / rows;
            vec2 g = vec2((uv.x + hs.x - mx) / cw, (uv.y + hs.y) / rh);
            vec2 id = floor(g), f = fract(g) - .5;
            if (id.x >= 0.0 && id.x < cols && id.y >= 0.0 && id.y < rows) {
              float ww = vWin.z * .5, wh = vWin.w * .5;
              float inside = step(abs(f.x), ww) * step(abs(f.y), wh);
              float r = h31(vec3(id, vSeed.x * 91.7 + an.x * 7.0));
              vec3 glass = mix(vec3(.052,.046,.048), vec3(.12,.115,.125), r);
              glass = mix(glass, vec3(.30,.36,.42), step(.86, r) * (1.0 - uNight) * .55);
              float reveal = smoothstep(wh - .10, wh, f.y) * .6 + smoothstep(ww - .09, ww, -f.x) * .45;
              glass *= 1.0 - reveal * .75;
              float sill = step(abs(f.x), ww + .05) * step(abs(f.y + wh + .035), .035);
              diffuseColor.rgb = mix(diffuseColor.rgb, glass, inside * vSeed.y);
              diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.28, sill * (1.0 - inside) * vSeed.y);
              float lit = step(.52, h31(vec3(id.yx + 3.0, vSeed.x * 57.0 + an.x)));
              gGlow = inside * lit * uNight * vSeed.y * (.55 + r * .9);
            }
          }` : ''}
        }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0, .56, .20) * gGlow * 1.35;`);
  };
  mat.customProgramCacheKey = () => JSON.stringify([amount, scale, dabs, local, boxes, taper]);
  return mat;
}

export const M = (color, o = {}) => paint(new THREE.MeshLambertMaterial({ color, side: o.side ?? THREE.FrontSide }), o);

const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };

export class Studio {
  constructor() {
    this.r = new THREE.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    this.r.shadowMap.enabled = true;
    this.r.shadowMap.type = THREE.BasicShadowMap;
    this.r.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.r.setPixelRatio(1);
    this.r.autoClear = false;
    document.body.appendChild(this.r.domElement);
    this.quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const tri = new THREE.PlaneGeometry(2, 2);
    this.mix = new THREE.ShaderMaterial({
      uniforms: { a: { value: null }, b: { value: null }, k: { value: 1 } }, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: 'varying vec2 u;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,u),texture2D(b,u),k);}',
    });
    this.fin = new THREE.ShaderMaterial({
      uniforms: { a: { value: null }, ex: { value: 1 }, sat: { value: 1.06 }, px: { value: new THREE.Vector2() }, warm: { value: 0 }, cv: { value: 1 } }, depthTest: false, depthWrite: false, transparent: false,
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `varying vec2 u;uniform sampler2D a;uniform float ex,sat,warm,cv;uniform vec2 px;
        vec3 s(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));}
        void main(){vec4 t=texture2D(a,u);float al=t.a;vec3 c=t.rgb*ex;if(al>.001&&al<.999)c/=al;
        vec4 n=texture2D(a,u+vec2(px.x,0.)),m=texture2D(a,u-vec2(px.x,0.)),o=texture2D(a,u+vec2(0.,px.y)),p=texture2D(a,u-vec2(0.,px.y));
        if(al>.999)c+=(c-(n.rgb+m.rgb+o.rgb+p.rgb)*.25*ex)*.28;
        c=max(c,0.);if(cv>.5)c=mix(c,1.-exp(-(c-.72)*2.2)*.28,step(.72,c));
        float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c*=mix(vec3(1.),vec3(1.05,1.,.92),warm);
        vec3 g=s(clamp(c,0.,1.));if(cv>.5)g=mix(g,g*g*(3.-2.*g),.14);gl_FragColor=vec4(g*al,al);}`,
    });
    this.q = new THREE.Mesh(tri, this.mix);
    this.qs = new THREE.Scene();
    this.qs.add(this.q);
    this.sun = new THREE.DirectionalLight('#fff', 1);
    this.dome = new THREE.DirectionalLight('#fff', 1);
    this.hemi = new THREE.HemisphereLight('#fff', '#fff', 1);
    for (const l of [this.sun, this.dome]) { l.castShadow = true; l.shadow.bias = -0.0006; l.shadow.normalBias = 0.05; }
  }

  size(w, h) {
    if (this.w === w && this.h === h) return;
    this.w = w; this.h = h;
    this.r.setSize(w, h, false);
    for (const t of [this.t0, this.t1, this.t2]) t?.dispose();
    const o = { type: THREE.FloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true };
    this.t0 = new THREE.WebGLRenderTarget(w, h, { ...o, type: THREE.HalfFloatType });
    this.t1 = new THREE.WebGLRenderTarget(w, h, { ...o, depthBuffer: false });
    this.t2 = new THREE.WebGLRenderTarget(w, h, { ...o, depthBuffer: false });
  }

  // def: { scene, camera, light, update(t) }
  render(def, { w, h, samples = 32, t = 0, shutter = 0, map = 2048, exposure = 1, crop = null }) {
    this.size(w, h);
    def.update?.(t); const { scene, camera, light: L } = def;
    const add = [this.sun, this.sun.target, this.dome, this.dome.target, this.hemi];
    for (const o of add) if (o.parent !== scene) scene.add(o);
    for (const l of [this.sun, this.dome]) {
      if (l.shadow.mapSize.x !== map) { l.shadow.mapSize.set(map, map); l.shadow.map?.dispose(); l.shadow.map = null; }
    }
    this.sun.color.set(L.sun); this.hemi.color.set(L.up); this.hemi.groundColor.set(L.down); this.hemi.intensity = L.fill;
    shared.uNight.value = L.night || 0;
    let A = this.t1, B = this.t2;
    const v = new THREE.Vector3(), up = new THREE.Vector3(...L.dir).normalize();
    const t1 = new THREE.Vector3(0, 1, 0).cross(up).normalize(), t2 = up.clone().cross(t1);
    const zen = new THREE.Color(L.zenith), hor = new THREE.Color(L.horizon);
    for (let i = 0; i < samples; i += 1) {
      const a = halton(i + 1, 2), b = halton(i + 1, 3), c = halton(i + 1, 5), d = halton(i + 1, 7);
      const tt = t + shutter * ((i + 0.5) / samples - 0.5);
      shared.uTime.value = tt;
      def.update?.(tt);
      const S = def.shadow ? (typeof def.shadow === 'function' ? def.shadow(tt) : def.shadow) : { c: [0, 0, 0], r: 60 };
      const ctr = new THREE.Vector3(...S.c);
      // sun: a small disc of directions gives soft-edged shadows
      const ang = a * 6.2832, rad = Math.sqrt(b) * (L.soft ?? 0.035);
      v.copy(up).addScaledVector(t1, Math.cos(ang) * rad).addScaledVector(t2, Math.sin(ang) * rad).normalize();
      this.sun.intensity = L.power * Math.PI;
      // sky: one direction from the dome per pass
      const y = 0.12 + 0.88 * c, ph = d * 6.2832, xz = Math.sqrt(1 - y * y);
      const dv = new THREE.Vector3(Math.cos(ph) * xz, y, Math.sin(ph) * xz);
      this.dome.color.copy(hor).lerp(zen, Math.pow(y, 0.7));
      this.dome.intensity = L.sky * Math.PI * 1.7;
      for (const [l, dir] of [[this.sun, v], [this.dome, dv]]) {
        const D = S.r * 2.2;
        l.position.copy(ctr).addScaledVector(dir, D); l.target.position.copy(ctr); l.target.updateMatrixWorld(); l.updateMatrixWorld();
        const k = l.shadow.camera; k.left = -S.r; k.right = S.r; k.top = S.r; k.bottom = -S.r; k.near = 1; k.far = D * 2.1; k.updateProjectionMatrix();
      }
      const jx = halton(i + 1, 11) - 0.5, jy = halton(i + 1, 13) - 0.5;
      const cr = crop || [0, 0, w, h, w, h];
      camera.setViewOffset(cr[4], cr[5], cr[0] + jx, cr[1] + jy, cr[2], cr[3]);
      this.r.setRenderTarget(this.t0);
      this.r.setClearColor(0x000000, 0); this.r.clear();
      if (def.sky) { this.r.render(def.sky, this.quadCam); this.r.clearDepth(); }
      this.r.render(scene, camera);
      this.q.material = this.mix;
      this.mix.uniforms.a.value = A.texture; this.mix.uniforms.b.value = this.t0.texture; this.mix.uniforms.k.value = 1 / (i + 1);
      this.r.setRenderTarget(B); this.r.render(this.qs, this.quadCam);
      [A, B] = [B, A];
    }
    camera.clearViewOffset();
    this.q.material = this.fin;
    const U = this.fin.uniforms;
    U.a.value = A.texture; U.ex.value = exposure * (L.exposure ?? 1); U.px.value.set(1 / w, 1 / h); U.sat.value = L.sat ?? 1.06; U.warm.value = L.warm ?? 0; U.cv.value = L.flat ? 0 : 1;
    this.r.setRenderTarget(null); this.r.setClearColor(0, 0); this.r.clear(); this.r.render(this.qs, this.quadCam);
    for (const o of add) scene.remove(o);
  }
}

// Painted sky: a vertical gradient that follows the camera pitch, with faint brush texture.
export function makeSky(camera, stops, { sun = null } = {}) {
  const cols = stops.map((s) => new THREE.Color(s));
  const mat = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { c: { value: cols.map((x) => new THREE.Vector3(x.r, x.g, x.b)) }, inv: { value: new THREE.Matrix4() }, pos: { value: new THREE.Vector3() }, sd: { value: new THREE.Vector4(...(sun ? [...new THREE.Vector3(...sun.dir).normalize().toArray(), Math.cos(sun.r)] : [0, -1, 0, 2])) }, sc: { value: new THREE.Color(sun?.color || '#fff') } },
    vertexShader: 'varying vec2 n;void main(){n=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 n;uniform vec3 c[${cols.length}];uniform mat4 inv;uniform vec3 pos;uniform vec4 sd;uniform vec3 sc;${NOISE}
      void main(){vec4 p=inv*vec4(n,.5,1.);vec3 d=normalize(p.xyz/p.w-pos);
      float e=clamp((d.y+.06)/.62,0.,1.);e+=(fbm(d*vec3(9.,26.,9.))-.5)*.05;e=clamp(e,0.,.9999)*${(cols.length - 1).toFixed(1)};
      int i=int(floor(e));vec3 k=mix(c[i],c[min(i+1,${cols.length - 1})],smoothstep(0.,1.,fract(e)));
      k*=1.+(fbm(d*vec3(14.,40.,14.)+4.)-.5)*.07;
      float s=dot(d,sd.xyz);k=mix(k,sc*(1.+(fbm(d*60.)-.5)*.14),smoothstep(sd.w,sd.w+.00003,s));
      gl_FragColor=vec4(k,1.);}`,
  });
  const s = new THREE.Scene();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  m.frustumCulled = false;
  m.onBeforeRender = () => {
    camera.updateMatrixWorld();
    mat.uniforms.inv.value.copy(camera.projectionMatrix).invert().premultiply(camera.matrixWorld);
    mat.uniforms.pos.value.setFromMatrixPosition(camera.matrixWorld);
  };
  s.add(m);
  return s;
}

export { THREE, NOISE };
