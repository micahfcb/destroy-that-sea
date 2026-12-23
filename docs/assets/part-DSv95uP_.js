import{$ as e,B as t,Bt as n,Ct as r,Dt as i,F as a,Ft as o,G as s,H as c,I as l,It as u,J as d,Jt as f,K as p,L as m,P as h,Q as g,R as _,Tt as v,V as y,W as b,Wt as x,X as S,Xt as C,Y as ee,Yt as w,Z as te,_t as T,at as E,bt as D,ct as ne,et as re,gt as O,ht as k,it as A,j,jt as M,kt as N,lt as ie,mt as ae,nt as oe,ot as se,ut as ce,wt as le,xt as ue,z as P}from"./scene-CI9CNu1X.js";var F={skull:0,jaw:1,mouth:2,eye:3,lid:4,brow:5,side:6,quiff:7,lock:8,tongue:10,beard:11,body:12},I={look:[.2,.03,.98]},L=[0,-.12,-.4],de=1.35,R=.92,z=1.12,et=e=>.4+.52*g(20,7,e)+.06*g(1,4,e);function B(e,t){let n=e.part(`eel-ring`),r=[{shape:e.part(`eel-head`).near,at:null},{shape:e.part(`eel-tail`).near,at:18.12}];for(let e=0;e<17;e++)r.push({shape:t?n.far:n.near,at:z+e});let i=r.reduce((e,t)=>e+t.shape.attributes.position.count,0),a=[],o=new Float32Array(i*3),s=new Float32Array(i*3),c=new Float32Array(i*2),l=new Float32Array(i*4),u=0;for(let{shape:e,at:t}of r){let{position:n,normal:r,uv:i,color:d}=e.attributes;for(let e=0;e<n.count;e++){let a=u+e,f=n.getX(e),p=t===null?Math.round(d.getX(e)*16):F.body;if(o.set([f,n.getY(e),n.getZ(e)],a*3),s.set([r.getX(e),r.getY(e),r.getZ(e)],a*3),c.set([i.getX(e),i.getY(e)],a*2),t!==null)l.set([p,t-n.getZ(e),0,0],a*4);else if(p===F.mouth)l.set([p,d.getY(e),0,0],a*4);else{let t=d.getY(e)*2;l.set([p,f<0&&t>.05?-t:t,d.getZ(e)*2,d.getW(e)*2],a*4)}}let f=e.index;for(let e=0;e<f.count;e++)a.push(f.getX(e)+u);u+=n.count}let d=new T;return d.setAttribute(`position`,new O(o,3)),d.setAttribute(`normal`,new O(s,3)),d.setAttribute(`uv`,new O(c,2)),d.setAttribute(`aRig`,new O(l,4)),d.setIndex(a),d}var V=e=>e.toFixed(4),H=e=>`vec3(${e.map(V).join(`, `)})`,U=e=>`kind < ${V(e+.5)}`,tt=`
attribute vec4 aRig; // kind, then the place where the part is fixed. For the body: its place on the spine
uniform vec4 uSpot[23], uTurn[23];
uniform vec4 uFace; // lid, brow, look x, look y
uniform vec4 uPose; // upper jaw, lower jaw, tongue, gills
uniform vec4 uMore; // light, broken locks, seconds since the haircut left, time
uniform vec4 uGlow3; // light in the mouth, squint, pulse, wave of the haircut
uniform vec3 uSquash;
vec3 aroundIt(vec3 v, vec3 axis, float a) { float c = cos(a), s = sin(a); return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c); }
vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
`,nt=`{
  float kind = aRig.x;
  vec3 p = transformed, nn = objectNormal;
  if (kind > ${V(F.body-.5)}) {
    float s = min(aRig.y, ${V(21.999)});
    int i = int(s);
    float f = s - float(i), g = 1.0 - f;
    vec4 a = uSpot[i], b = uSpot[i + 1], q0 = uTurn[i], q1 = uTurn[i + 1];
    vec4 q = normalize(q0 * g + q1 * (dot(q0, q1) < 0.0 ? -f : f));
    float far = length(b.xyz - a.xyz);
    vec3 out0 = turned(q0, vec3(0.0, 0.0, -far)), out1 = turned(q1, vec3(0.0, 0.0, -far));
    vec3 middle = a.xyz * (1.0 + 2.0 * f) * g * g + out0 * f * g * g + b.xyz * f * f * (3.0 - 2.0 * f) - out1 * f * f * g;
    // The comb on its back runs in waves of its own.
    float comb = smoothstep(1.12, 1.6, p.y);
    p.x += comb * 0.16 * sin(uMore.w * 6.0 - s * 1.7);
    float beat = 0.5 + 0.5 * sin(uMore.w * 5.0 - s * 0.9);
    p = middle + turned(q, vec3(p.xy * mix(a.w, b.w, f) * (1.0 + 0.05 * uGlow3.z * beat), 0.0));
    nn = turned(q, nn);
    vGlowBoost = uMore.x * (0.65 + 0.9 * beat * beat);
  } else {
    vec3 at = aRig.yzw, o = p - at;
    float side = at.x < 0.0 ? -1.0 : 1.0, lower = 0.0;
    vGlowBoost = uMore.x;
    if (${U(F.skull)}) {}
    else if (${U(F.jaw)}) lower = 1.0;
    else if (${U(F.mouth)}) { lower = aRig.y; vGlowBoost = uGlow3.x; }
    else if (${U(F.eye)}) {
      vGlowBoost = 1.0;
      o = aroundIt(aroundIt(o, vec3(0.0, 1.0, 0.0), uFace.z - uGlow3.y * side), vec3(1.0, 0.0, 0.0), uFace.w);
      nn = aroundIt(aroundIt(nn, vec3(0.0, 1.0, 0.0), uFace.z - uGlow3.y * side), vec3(1.0, 0.0, 0.0), uFace.w);
    } else if (${U(F.lid)}) {
      vGlowBoost = 1.0;
      vec3 look = normalize(${H(I.look)} * vec3(side, 1.0, 1.0)), across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
      o = aroundIt(aroundIt(o, across, uFace.x), look, uFace.y * 0.45 * side);
      nn = aroundIt(aroundIt(nn, across, uFace.x), look, uFace.y * 0.45 * side);
    } else if (${U(F.brow)}) {
      o = aroundIt(o, vec3(0.0, 0.0, 1.0), uFace.y * 0.55 * side); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), uFace.y * 0.55 * side);
      o.y += 0.16 * max(-uFace.x, 0.0) - 0.06 * max(uFace.y, 0.0);
    } else if (${U(F.side)}) {
      float a = -uPose.w * side + 0.12 * sin(uMore.w * 7.0 + p.y * 3.0) * side;
      o = aroundIt(o, vec3(0.0, 1.0, 0.0), a); nn = aroundIt(nn, vec3(0.0, 1.0, 0.0), a);
    } else if (${U(F.quiff)}) {
      // Weight and swing: the tip comes later than the root.
      float a = uGlow3.w * (0.5 + 0.5 * length(o));
      o = aroundIt(o, vec3(1.0, 0.0, 0.0), a); nn = aroundIt(nn, vec3(1.0, 0.0, 0.0), a);
      float gone = uMore.z;
      if (gone > 0.0) o = aroundIt(o, normalize(vec3(1.0, 0.3, 0.2)), gone * 5.0) + vec3(0.5, 2.4 - 1.0 * gone, 1.0) * gone;
    } else if (kind < ${V(F.tongue-.5)}) {
      // One lock breaks off after each lost stage and tumbles away.
      float gone = clamp(uMore.y - (kind - ${V(F.lock)}), 0.0, 1.0), a = uGlow3.w * 0.6;
      o = aroundIt(o, vec3(1.0, 0.0, 0.0), a); nn = aroundIt(nn, vec3(1.0, 0.0, 0.0), a);
      if (gone > 0.0) o = aroundIt(o, normalize(vec3(0.4, 0.2, 1.0)), gone * 8.0) * (1.0 - gone * gone) + vec3(side * 1.6, 1.4 - 2.4 * gone, 0.8) * gone;
    } else if (${U(F.tongue)}) {
      // It hangs out over the lip.
      lower = 1.0;
      float tip = smoothstep(0.3, 1.1, p.z);
      o.z += uPose.z * (0.16 + 0.34 * tip); o.y += uPose.z * (0.10 * tip - 0.62 * tip * tip * tip);
      o.x += 0.05 * tip * uPose.z * sin(uMore.w * 5.0);
    } else { float a = 0.14 * sin(uMore.w * 2.6 + length(o) * 3.0) * length(o); o.y += a; }
    p = at + o;
    // The jaws. The nape stays with the neck.
    float a = mix(-uPose.x, uPose.y, lower) * smoothstep(-0.95, -0.2, p.z), c = cos(a), s = sin(a);
    p = ${H(L)} + aroundIt(p - ${H(L)}, vec3(1.0, 0.0, 0.0), a); nn = aroundIt(nn, vec3(1.0, 0.0, 0.0), a);
    p *= uSquash; nn = normalize(nn / uSquash);
    p = uSpot[0].xyz + turned(uTurn[0], p * ${V(de)}); nn = turned(uTurn[0], nn);
  }
  transformed = p; objectNormal = normalize(nn);
}`;function rt(e){let t=new C,n=new C,r=new C(1,0,0,0),i=new C,o=new w(1,1,1),s=P({...j(),mask:`glow`,glow:1.15,gloss:.7,rim:0xff7a34,clear:!0,vertex:{pars:tt,bend:nt},uniforms:{uSpot:{value:e.spots},uTurn:{value:e.turns},uFace:{value:t},uPose:{value:n},uMore:{value:r},uGlow3:{value:i},uSquash:{value:o}}}),c=new u(new T,s);c.frustumCulled=!1,c.visible=!1;let d=null,f=!1;function p(){d&&(c.geometry.dispose(),c.geometry=B(d,f))}return{mesh:c,face:t,pose:n,more:r,glow:i,squash:o,color:s.uniforms.uColor.value,fire:s.uniforms.uGlow,rim:s.uniforms.uRimColor.value,async load(){let e=await a(`boss-eel`),{maps:t}=e.part(`eel-head`);return d=e,p(),s.uniforms.uMap.value=t.map,s.uniforms.uRelief.value=t.relief,e},ready:()=>d!==null&&l(s),setLight(e){e!==f&&(f=e,p())},dispose(){c.geometry.dispose(),s.dispose()}}}var it=1.6,W=27;function at(){let e=new ue(1,1,1,28,10,!0),t=new C,n={value:-3},r=new x({uniforms:{...s,uLane:{value:t},uUsed:n},vertexShader:`${c}
      uniform vec4 uLane; uniform float uUsed;
      varying vec2 vAt; varying float vEdge, vLeft;
      void main() {
        float ahead = mix(uUsed, ${W.toFixed(1)}, position.y + 0.5), firm = uLane.w;
        // Loose it breathes and is wider. When it stays, it closes to its true size.
        float r = ${it.toFixed(2)} * (1.0 + (1.0 - firm) * (0.16 + 0.06 * sin(ahead * 0.9 - uTime * 6.0)));
        vec3 p = vec3(uLane.x + position.x * r, uLane.y + position.z * r, -ahead);
        vec3 v = normalize(cameraPosition - p);
        vEdge = 1.0 - abs(dot(v, vec3(position.x, position.z, 0.0)));
        vAt = vec2(uv.x, ahead);
        vLeft = smoothstep(${W.toFixed(1)}, ${18 .toFixed(1)}, ahead) * smoothstep(1.2, 4.5, length(cameraPosition - p));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`${c}
      uniform vec4 uLane;
      varying vec2 vAt; varying float vEdge, vLeft;
      void main() {
        float firm = uLane.w, k = vAt.x * 14.0, line = floor(k), at = fract(k) - 0.5;
        float seed = fract(sin(line * 12.99) * 437.58);
        // Threads of light run forward, faster when it is about to happen.
        float run = fract(vAt.y * 0.09 - uTime * mix(0.8, 1.9, firm) * (0.7 + 0.6 * seed) + seed * 7.0);
        float thread = smoothstep(0.42, 0.0, abs(at)) * smoothstep(0.0, 0.75, run) * smoothstep(1.0, 0.92, run);
        float wave = fract(vAt.y * 0.2 - uTime * mix(1.2, 2.6, firm)), ring = smoothstep(0.80, 0.97, wave) * smoothstep(1.0, 0.985, wave);
        float light = thread * mix(0.42, 0.75, firm) + ring * mix(0.30, 0.75, firm) + vEdge * vEdge * mix(0.10, 0.26, firm);
        vec3 c = mix(vec3(1.0, 0.50, 0.10), vec3(1.0, 0.22, 0.03), firm) + vec3(0.35, 0.28, 0.12) * thread * firm;
        gl_FragColor = vec4(c * light * uLane.z * vLeft, 1.0);
      }`,transparent:!0,depthWrite:!1,blending:2,side:2}),i=new u(e,r);return i.name=`lane`,i.frustumCulled=!1,i.renderOrder=4,i.visible=!1,{mesh:i,state:t,used:n,dispose(){e.dispose(),r.dispose()}}}var G=Math.cos(.62),ot=2.45,st=new w(0,1,0),ct=class{at=Array.from({length:23},()=>new w);spots=Array.from({length:23},()=>new C);turns=Array.from({length:23},()=>new n);way=new w;before=new w;back=new w;off=new w;step=new n;lay(e,t,n,r,i,a){let o=this.way.set(r,i,a).normalize();this.at.forEach((r,i)=>r.set(e,t,n).addScaledVector(o,i*R))}move(e,t,n,r,i,a,o){let{at:s,way:c,before:l,back:u}=this;s[0].set(e,t,n),u.set(0,0,-1).applyQuaternion(r),u.z=-u.z,l.copy(u);for(let r=1;r<23;r++){let d=s[r],f=g(0,6,r);if(d.x+=(i.x+i.beat*Math.sin(a*3.4-r*.55))*f*o,d.y+=(i.y+i.beat*.45*Math.sin(a*2.3-r*.48+1))*f*o,d.z+=i.ahead*o,i.coil>0){let s=a*1.3+R/ot*r,c=ot*g(.5,5,r),l=1-Math.exp(-9*i.coil*o);d.x+=(e+Math.cos(s)*c-d.x)*l,d.y+=(t+Math.sin(s)*c-d.y)*l,d.z+=(n+.9+r*.07-d.z)*l}d.y=S(d.y,-10.2,-1.1),d.z<i.nearest&&(d.z+=(i.nearest-d.z)*(1-Math.exp(-7*o))),c.subVectors(d,s[r-1]),c.lengthSq()<1e-6&&c.copy(l),c.normalize(),r<4&&c.lerp(u,[0,.92,.55,.2][r]).normalize();let p=c.dot(l);p<G&&c.addScaledVector(l,(G-p)*1.15).normalize(),d.copy(s[r-1]).addScaledVector(c,R),l.copy(c)}}show(e){let{at:t,spots:n,turns:r,way:i,before:a,off:o,step:s}=this;r[0].copy(e);for(let e=0;e<23;e++){let c=t[e];if(n[e].set(c.x,c.y,-c.z,et(e)),!e)continue;i.subVectors(t[e-1],t[Math.min(e+1,22)]),i.z=-i.z,i.normalize();let l=r[e].copy(r[e-1]);a.set(0,0,1).applyQuaternion(l),l.premultiply(s.setFromUnitVectors(a,i)),o.copy(st).addScaledVector(i,-i.y);let u=o.length();if(u>.3){a.set(0,1,0).applyQuaternion(l);let e=Math.atan2(i.dot(o.divideScalar(u).cross(a)),a.dot(o));l.premultiply(s.setFromAxisAngle(i,-e*.3*u))}}}},K=48,lt=class{material=P({...j(),mask:`glow`,glow:1.2,gloss:.8,rim:0xff7a34,clear:!0,vertex:{pars:`attribute float aHeat;`,bend:`vGlowBoost = aHeat;`}});mesh=null;heat=new N(new Float32Array(K),1).setUsage(r);n=0;place=new o;turn=new n;angles=new le;at=new w;size=new w;tint=new D;use(e){let{near:t,maps:n}=e.part(`eel-stone`),i=t.clone();i.deleteAttribute(`color`),i.setAttribute(`aHeat`,this.heat),this.material.uniforms.uMap.value=n.map,this.material.uniforms.uRelief.value=n.relief;let a=this.mesh=new M(i,this.material,K);return a.instanceMatrix.setUsage(r),a.instanceColor=new N(new Float32Array(144).fill(1),3).setUsage(r),a.frustumCulled=!1,a.count=0,a.name=`stones`,a}begin(){this.n=0}put(e,t,n,r,i,a,o,s,c,l,u=1){let{mesh:d}=this;if(!d||this.n>=K)return;let f=this.n++;this.place.compose(this.at.set(e,t,n),this.turn.setFromEuler(this.angles.set(o,s,c)),this.size.set(r,i,a)),d.setMatrixAt(f,this.place),d.setColorAt(f,this.tint.setRGB(u,u,u)),this.heat.setX(f,l)}end(){let{mesh:e}=this;e&&(e.count=this.n,e.visible=this.n>0,this.n&&(e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=this.heat.needsUpdate=!0))}dispose(){this.mesh?.geometry.dispose(),this.mesh?.dispose(),this.material.dispose()}},q=11,J=74,ut=7,dt=.55,Y=-.28,en={low:[2.5,16],mid:[1.6,28],high:[1.2,36]},tn=`
uniform vec4 uHeat[3]; // cracks: x, y, metres ahead, strength
uniform vec4 uBeam; // lane: x, y, strength
uniform vec4 uHole; // a hole in the wall: side, y, metres ahead, strength
uniform vec4 uEel; // place and glow of its head
uniform vec2 uEnds; // metres ahead where the tunnel begins and ends
vec2 wallUv;
/** How far the stone stands out into the tunnel. l runs from wall to wall in metres, 0 in the middle of the roof. */
float bump(float l, float z) {
  float t = z * ${(Math.PI*2/240).toFixed(6)}, side = smoothstep(6.0, 11.0, abs(l)), s = l < 0.0 ? 1.7 : 0.0;
  // Old rings of lava every 15 m, and lumps between them.
  float ring = pow(0.5 + 0.5 * cos(t * 16.0 + 0.5 * sin(l * 0.4 + s)), 3.0);
  float lumps = sin(t * 23.0 + l * 0.55 + s) * sin(l * 0.8 - t * 9.0) + 0.6 * sin(t * 41.0 - l * 0.9 + s);
  return mix(ring * 0.4 + lumps * 0.26 - 0.2, ring * 1.1 + lumps * 0.7 - 1.0, side);
}`,nn=`{
  // Nothing behind the eye: there the trick with the depth, below, does not hold.
  float ahead = max(clamp(-(position.z + modelMatrix[3].z), uEnds.x, uEnds.y), 0.3 - cameraPosition.z), z = -ahead, l = uv.x;
  float q = z - uTravel;
  float d = bump(l, q), dl = bump(l + 0.4, q) - d, dz = bump(l, q + 0.4) - d;
  // At both ends the stone opens like the bell of a trumpet.
  float lip = max(smoothstep(7.0, 0.0, ahead - uEnds.x) * smoothstep(-3.0, 1.0, uEnds.x), smoothstep(7.0, 0.0, uEnds.y - ahead));
  d -= lip * lip * 5.0;
  vec3 inward = normal, along = vec3(-inward.y, inward.x, 0.0);
  vec3 p = vec3(position.xy, z) + inward * d;
  // The eel digs itself a hole.
  vec2 off = vec2(p.y - uHole.y, ahead - uHole.z);
  float dig = uHole.w * step(0.0, p.x * uHole.x) * smoothstep(6.0, 9.0, abs(l)) * exp(-dot(off, off) / 5.0);
  p -= inward * dig * 6.0;
  transformed = vec3(p.xy, z - modelMatrix[3].z);
  objectNormal = normalize(inward - along * (dl / 0.4) - vec3(0.0, 0.0, dz / 0.4));
  wallUv = vec2(l, q) / ${6 .toFixed(1)};
  float hot = 0.13 + dig * 1.5;
  for (int i = 0; i < 3; i++) { vec3 o = p - vec3(uHeat[i].xy, -uHeat[i].z); hot += uHeat[i].w * exp(-dot(o, o) * 0.16) * 3.0; }
  vec2 b = p.xy - uBeam.xy;
  hot += uBeam.z * exp(-dot(b, b) * 0.022) * smoothstep(34.0, 20.0, ahead) * 2.6;
  vec3 e = p - uEel.xyz;
  hot += uEel.w * exp(-dot(e, e) * 0.03) * 1.1;
  vGlowBoost = hot;
}
#define uv wallUv`;function rn(e){let[t,n]=en[e],r=Math.ceil(81/t),i=[],a=[],o=[],s=[],c=[];for(let e=0;e<=200;e++){let t=e/200*2-1,n=Math.abs(t),r=Math.sign(t),i=g(.42,.72,n),a=Math.max(0,n-.5);c.push([Math.min(n,.62)/.62*r*q*(1-.06*i)+r*a*2.4,dt-1.3*g(.25,.6,n)-27*a*a*(1+a*1.6)])}let l=[0];for(let e=1;e<=200;e++)l.push(l[e-1]+Math.hypot(c[e][0]-c[e-1][0],c[e][1]-c[e-1][1]));let u=l[200];for(let e=0;e<=r;e++)for(let r=0;r<=n;r++){let s=1;for(;s<200&&l[s]<r/n*u;)s++;let d=(r/n*u-l[s-1])/(l[s]-l[s-1]),[f,p]=c[s-1],[m,h]=c[s],g=Math.hypot(m-f,h-p);i.push(f+(m-f)*d,p+(h-p)*d,ut-(e+1)*t),a.push((h-p)/g,-(m-f)/g,0),o.push((r/n-.5)*u,0)}for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*(n+1)+t,i=r+n+1;s.push(r,i,r+1,i,i+1,r+1)}let d=new T;return d.setAttribute(`position`,new v(i,3)),d.setAttribute(`normal`,new v(a,3)),d.setAttribute(`uv`,new v(o,2)),d.setIndex(s),d}function an(){let e=[0,1,2].map(()=>new C(0,0,18,0)),t=new C,n=new C(1,-6,14,0),r=new C,i=new f(0,J),a=P({...j(),mask:`glow`,glow:1,gloss:.55,rim:8016528,reliefPower:1.1,vertex:{pars:tn,bend:nn},uniforms:{uHeat:{value:e},uBeam:{value:t},uHole:{value:n},uEel:{value:r},uEnds:{value:i}}});a.uniforms.uColor.value.setRGB(2.6,2.3,3.4),a.vertexShader=a.vertexShader.replace(/\}\s*$/,`
    if (wp.y > ${Y} && cameraPosition.y < ${Y}) {
      vec4 low = projectionMatrix * viewMatrix * vec4(mix(cameraPosition, wp.xyz, (${Y} - cameraPosition.y) / (wp.y - cameraPosition.y)), 1.0);
      gl_Position.z = max(low.z / low.w, -0.98) * gl_Position.w;
    }
  }`);let o=`mid`,s=!1,c=en[o][0],d=new u(rn(o),a);return d.name=`tunnel`,d.frustumCulled=!1,d.visible=!1,{mesh:d,heat:e,beam:t,hole:n,eel:r,show(e,t,n){i.set(Math.min(e,t),t),d.visible=s&&l(a)&&t-e>1,d.position.z=(n%c+c)%c},async load(){let[e,t]=await Promise.all([h(`boss-eel-wall`),h(`boss-eel-wall-relief`,!1)]);a.uniforms.uMap.value=e,a.uniforms.uRelief.value=t,s=!0},setTier(e){e!==o&&(o=e,c=en[o][0],d.geometry.dispose(),d.geometry=rn(o))},dispose(){d.geometry.dispose(),a.dispose()}}}var{sin:X,cos:Z,exp:on,PI:Q}=Math,sn={lid:.3,brow:.25,jaw:.1,tongue:0,gill:.25,light:.8},cn={arrive:{lid:.42,brow:.35,jaw:.16,tongue:0,gill:.7,light:1.3},lunge:{lid:0,brow:.4,jaw:.5,tongue:0,gill:0,light:1.7},weave:sn,rockFall:{lid:-.95,brow:-1,jaw:.75,tongue:.4,gill:1,light:.8},stunned:{lid:.12,brow:-.8,jaw:1,tongue:1,gill:-.3,light:.55},glowUp:{lid:.1,brow:.4,jaw:0,tongue:0,gill:1.1,light:1.6},sparks:{lid:.3,brow:.4,jaw:.95,tongue:0,gill:1.2,light:1.8},hide:{lid:-.7,brow:-1,jaw:.2,tongue:0,gill:-.3,light:.8},dizzy:{lid:.1,brow:-1,jaw:.55,tongue:1,gill:-.3,light:.45},dive:{lid:.3,brow:-1,jaw:.2,tongue:0,gill:-.2,light:.6},leave:{lid:-.8,brow:-1,jaw:.6,tongue:0,gill:.9,light:2}},ln={lid:-.75,brow:-.9,jaw:.3,tongue:0,gill:.8,light:.8},un={lid:1,brow:-.7,jaw:.72,tongue:.6,gill:1.2,light:1.4},$=[-5,0,5],dn=-.9,er=18,tr=74;function nr(){let r=new i,a=new ct,o=rt(a),s=an(),c=at(),u=new lt,f=_(),h=new m(f,288,4),v=new ae(170);r.name=`eel`,r.add(s.mesh,o.mesh,c.mesh,h.mesh);let x=new le(0,0,0,`YXZ`),C=new n,T=new w,D=new w,O={x:0,y:-5,ahead:40},j={x:0,y:0,ahead:0},M={x:0,y:0,ahead:0,beat:0,coil:0,nearest:7},N={...sn},ue=[0,0,0],P=[],F=null,I=`mid`,L=``,R=7,z=0,et=0,B=0,V=0,H=0,U=0,tt=0,nt=0,it=0,W=99,G=0,ot=0,st=0,K=0,q=1,J=-1,ut=tr,dt=e=>on(-e.hurtT*10)*(.4+.6*q),Y=(t,n,r,i,a)=>{z=e(z,n,t,a),et=e(et,r,t,a),B=e(B,i,t,a)};function en(e,t){F=e,L=e.act,nt=e.stage,V=H=U=tt=it=ot=G=K=z=et=B=0,W=99,J=-1,ut=tr,ue.fill(0),P.length=0,v.clear(),O.x=e.x,O.y=e.y,O.ahead=e.z-t.z,a.lay(O.x,O.y,O.ahead,.2,-.1,1)}function tn(t,n){let{dt:r,time:i,lead:o}=n,s=t.x+(t.vx??0)*o,c=t.y+(t.vy??0)*o,l=t.z+(t.vz??0)*o-n.z;if(L!==t.act&&(t.act===`follow`&&(P.length=0),t.act===`follow`&&O.ahead>5&&(J=0,j.x=O.x<0?-6:6,j.y=0,j.ahead=0),t.act===`lunge`&&(J=-1,z=Q,et=B=0,a.lay(s,c,l,0,0,-1)),L=t.act),J>=0){J+=r;let e=j.x<0?-1:1;j.x+=e*60*r,j.y+=(-6-O.y)*8*r-j.y*3*r,O.x=S(O.x+j.x*r,-34,34),O.y+=j.y*r,O.ahead+=j.ahead*r,Y(12,e*Q*.5,0,0,r);return}if(L===`follow`){O.x=s,O.y=c,O.ahead=l;return}j.x=t.vx??0,j.y=t.vy??0,j.ahead=0,it=e(it,0,3.2,r),O.x=s,O.y=c-1.1*it,O.ahead=l+1.6*dt(t);let u=t.vx??0,d=W<.5?.35*X(W*30)*(1-W*2):0;L===`lunge`?Y(20,Q,0,B+4*r,r):L===`leave`?Y(20,Q,t.pitch,0,r):L===`hide`?Y(9,t.x<0?-1.35:1.35,0,.2*X(i*9),r):L===`stunned`||L===`rockFall`?Y(9,t.yaw*.55,.1*X(i*2.3)-.06,.16*X(i*3.1),r):L===`dizzy`||L===`dive`?Y(8,.4*X(i*2.6),L===`dive`?.7:.12*Z(i*2.6),.4*X(i*2.1),r):L===`weave`&&(t.data[8]??-1)>=0?Y(10,.16*X(i*2.2),-.16,.1*X(i*1.7),r):Y(8,S(u*.15,-1.1,1.1),.06*X(i*1.9),S(-u*.03,-.3,.3),r),z+=d}function nn(t,n){let{dt:r,time:i}=n,o=on(-t.actT*3.5),s=L===`glowUp`?g(0,.5,t.actT):L===`sparks`?1-g(.1,.5,t.actT):0;ot=e(ot,s,8,r),M.coil=ot,M.beat=L===`stunned`?.8:L===`dizzy`?1.4:2.6,M.x=3.4*X(i*.6),M.y=2.2*Z(i*.83)+(L===`stunned`||L===`dizzy`?-1.5:.3),M.ahead=3+26*o*(L===`weave`||L===`glowUp`||L===`sparks`),M.nearest=7,(L===`lunge`||J>=0)&&(M.x=M.y=M.beat=M.ahead=0,M.nearest=-99),C.setFromEuler(x.set(et,z,B)),(L!==`follow`||J>=0)&&a.move(O.x,O.y,O.ahead,C,M,i,r),a.show(C)}function rn(t,n){let{dt:r,time:i}=n,a=t.hurtT<.32&&L!==`rockFall`,s=L===`weave`&&(t.data[8]??-1)>=0,c=a?un:s?ln:cn[L]??sn,l=a?26:11;for(let t of[`lid`,`brow`,`jaw`,`tongue`,`gill`,`light`])N[t]=e(N[t],c[t],l,r);let u=L===`glowUp`?g(0,1,t.actT/Math.max(t.actLong,.1)):0,d=L===`stunned`||L===`dizzy`,f=L===`weave`||L===`arrive`?Math.max(0,X(i*1.7)-.985)*60:0,p=d?.42*Z(i*7):S((n.x-O.x)*.06-z*.4,-.45,.45),m=d?.36*X(i*7):s?-.62:S((O.y-n.y)*.07,-.3,.3);o.face.set(Math.min(1,N.lid+f),N.brow,e(o.face.z,p,12,r),e(o.face.w,m,12,r));let h=d?.05*X(i*6):0,_=S(N.jaw+h);o.pose.set(.42*_,.62*_,N.tongue,N.gill+.12*X(i*5)),nt=Math.min(t.stage,nt+r*.9),K=L===`leave`?K+r*.8:0,tt+=((-U-.05*(t.vy??0)+(N.lid<-.5?-.5:0))*90-tt*7)*r,U=S(U+tt*r,-.7,.7),G=e(G,g(1,3,t.missed??0),4,r),o.more.set(N.light+2.4*u*u+.9*dt(t),nt,K,i);let v=L===`stunned`?1+.22*X(i*7)+.6*G:L===`sparks`?1.6:.35+.9*_;o.glow.set(v+.7*dt(t),d?.3*X(i*3.3):.05,u,U);let y=dt(t),b=I===`low`?.92:.72;o.color.setRGB(b*(1+.6*y),b*(1+.3*y),b*(1+.35*y)),H+=(-V*240-H*9)*r,V=S(V+H*r,-.3,.3);let x=u>.3&&!n.reduced?.03*u*X(i*60):0,ee=1-V*.5+.12*u+x;o.squash.set(ee,1+V+.1*u,1-V*.3),T.set(0,-.12,1.05).multiplyScalar(de).applyQuaternion(C).add(D.set(O.x,O.y,-O.ahead))}let nr=new Map;function rr(e){if(!nr.get(e)){let t=r;for(;t.parent;)t=t.parent;nr.set(e,t.getObjectByName(e))}let t=nr.get(e);t&&s.mesh.visible&&(t.visible=!1)}function ir(n,r){let{data:i}=n,{dt:a,time:l}=r,u=i[4]??0;if(ut=L===`leave`?te(tr,-6,g(.2,2.2,n.actT)):L===`dive`?te(tr,-6,g(0,1.15,n.actT)):tr,s.show(tr*(1-u)-8,ut,r.z),u>.95&&ut>60)for(let e of[`waterline`,`surface from below`,`surface from above`])rr(e);let d=i[2]??0,f=c.state.w=e(c.state.w,i[3]??0,22,a);c.state.x=i[0],c.state.y=i[1],c.state.z=L===`follow`||L===`lunge`?d*te(.62,1,f):e(c.state.z,0,14,a),L===`lunge`&&(c.state.z*=1-g(.25,.7,n.actT));let m=L===`lunge`?g(-4,1,O.ahead):0;if(c.used.value=L===`lunge`?S(O.ahead,-3,26):-3,c.mesh.visible=c.state.z>.02,s.beam.set(i[0],i[1],c.state.z*(.6+.6*f),0),c.mesh.visible){let e=f>.5?0xff5a18:0xff9a30,n=c.state.z*(.7+.8*f)*(1-.9*m);t.add(i[0],i[1],4.6,9,e,2.2*n),t.add(i[0],i[1],-7,10,e,1.3*n),t.add(i[0],i[1],-17,11,e,1.3*n);let r=h.start(k.aim,i[0],i[1],.2,1.75-.15*f);r.t=f,r.near=1.2,r.seed=l*-9,r.light=.2,p(h,f>.5?E:oe,c.state.z*(.4+.6*f)),h.put()}let _=J>=0?1-g(.6,1.1,J):L===`hide`?g(.15,.6,n.actT):0;_>0?s.hole.set(O.x<0?-1:1,S(O.y,-8,-3),J>=0?s.hole.z:O.ahead,_):s.hole.w=e(s.hole.w,0,6,a);let v=+!!o.mesh.visible;s.eel.set(O.x,O.y,-O.ahead,v*(.35+.35*N.light)),v&&t.add(O.x,O.y+1.5,-O.ahead-2.5,10,0xff7a28,.35+.14*N.light)}function ar(n,r){let{data:i}=n,{dt:a,time:o}=r,c=L===`weave`,l=i[8]??-1;for(let n=0;n<3;n++){let d=(i[5+n]??0)>0,f=s.heat[n];d&&ue[n]>.1&&sr(n,r),ue[n]=d?0:e(ue[n],+!!c,c?7:9,a);let m=ue[n],_=$[n],b=c&&l===n?1:0,x=.5+.5*X(o*(b?11:4)+n*2),S=m*(.75+.25*x+b*(.7+.5*x)+.5*G);if(f.set(_,-.2,er,S),m<.03)continue;let C=dn+(1-m)*1.9,ee=b&&!r.reduced?.035*X(o*47+n):0;for(let e=0;e<R;e++){let t=-Q/2+e/R*Q*2+.3*X(n*3+e*2.1),r=.92+.1*X(e*4.3+n),i=X(t)<0?.2:0;u.put(_+Z(t)*r*1.08+ee*Z(e*3),C+X(t)*r*.95+ee,-18-.25*Z(e*2.3),.5+.1*X(e*2.7+n),.56+i,.5,e*1.7+n,e*2.3,t+Q/2,.9*S,1.4)}let w=h.start(k.burst,_,C,-17.9,1.45+.18*x+.25*b);if(w.seed=n*.37,w.turn=.12*X(o*1.3+n),w.light=.55*q,w.near=.3,p(h,b?A:E,m*q*(b?.9:.72)),h.put(),y.add(_,C,-17.4,1.7+.6*b,b?0xffb040:0xff6a20,m*(.3+.3*b*x+.12*G)*q),(b||l<0)&&t.add(_,C-.4,-17.2,7,0xff8a30,.9*S),b){for(let e=0;e<2;e++){let t=(o*1.2+e/2)%1,n=h.start(k.ring,_,C,-17.1,2.3-t);n.t=t,n.light=.3,n.near=1,p(h,A,.9*m*g(0,.3,t)*g(1,.8,t)),h.put()}if(a>0&&v.random()<a*14){let e=v.add(k.dot,_+v.random(-.9,.9),C-.7,r.z- -18,.9,.07,.03,E);e.vy=-2.4,e.vz=r.swim.me.speed,e.light=.8}}}}function or(e,t){if(L!==`weave`)return;let n=-1;for(let r=0;r<3;r++)!(e.data[5+r]>0)&&(n<0||Math.abs($[r]-t.x)<Math.abs($[n]-t.x))&&(n=r);if(n<0)return;let{camera:r}=t,i=b.peek.value,a=b.screen.value;D.set($[n],-1.1,-18);let o=D.distanceTo(r.position);D.project(r),i.set((D.x*.5+.5)/a.x,(D.y*.5+.5)/a.y,1.5/o*r.projectionMatrix.elements[5]*.5/a.y,i.w)}function sr(e,t){let{me:n}=t.swim,r=t.z+er;for(let t=0;t<R+1;t++){let i=t/R*Q*2,a=v;P.push({x:$[e]+Z(i)*.8,y:dn+X(i)*.6,z:r+a.random(-.4,.4),vx:Z(i)*1.1,vy:-(O.ahead>0?7.5:6)-a.random(0,2.5),vz:n.speed,size:t===R?.85:a.random(.42,.66),turn:a.random(0,6),spin:a.random(-6,6),age:0,met:!1})}ie(v,$[e],dn,r-1,.8,4.2,.45,A),ce(v,$[e],dn,r-1,14,10,.42,A,.6),ne(v,$[e],dn,r-.6,16,7,.24,1)}function cr(e){let{dt:t}=e;for(let n=P.length-1;n>=0;n--){let r=P[n],i=e.z-r.z;r.age+=t,!r.met&&r.age<.7&&r.y<O.y+1.35&&Math.abs(r.x-O.x)<1.7&&Math.abs(i+O.ahead)<2&&(r.met=!0,r.vy=v.random(2.5,5.5),r.vx=(r.x-O.x)*3.4+v.random(-1.5,1.5),r.vz+=v.random(-1,4),r.spin*=2),r.vy-=9*t,r.vy*=on(-1.1*t),r.vx*=on(-.8*t),r.vz*=on(-.5*t),r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.turn+=r.spin*t;let a=1-g(1.5,2.1,r.age);a<=0||r.y<-11.5||i>1?P.splice(n,1):u.put(r.x,r.y,i,r.size*a,r.size*.86*a,r.size*.95*a,r.turn,r.turn*.7,n,1.6*on(-r.age*1.4),1.3)}}function lr(e,t){let{time:n}=t;if(L!==`stunned`)return;let r=g(0,.25,e.actT)*g(0,.3,e.actLong-e.actT+.15);y.add(T.x,T.y,T.z,2.1,0xff8a30,(.13+.2*G)*r*q);for(let e=0;e<2;e++){let t=(n*1.1+e/2)%1,i=h.start(k.ring,T.x,T.y,T.z+.4,2.2-1.1*t);i.t=t,i.light=.25,i.near=1,p(h,A,.85*r*g(0,.3,t)*g(1,.8,t)),h.put()}}function ur(e){let{swim:t,lead:n,time:r}=e,{me:i}=t;for(let a of t.bubbles){if(!a.foe)continue;let t=a.x+a.vx*n,o=a.y+a.vy*n,s=e.z-a.z-a.vz*n,c=a.r*1.12*Math.min(1,.3+a.age*5);if(s>2)continue;u.put(t,o,s,c,c,c,r*5+a.id,r*4,a.id,3.2,2.2);let l=h.start(k.burst,t,o,s-.2,c*2.7);l.seed=a.id*.37%1,l.turn=r*2+a.id,l.light=.8*q,l.near=-.3,p(h,E,.9),h.put();let d=h.start(k.streak,t-a.vx*.03,o-a.vy*.03,s-1.1,c*.8);d.wayX=-a.vx*.05,d.wayY=-a.vy*.05,d.wayZ=-1.4,d.light=.85,p(h,oe,.6),h.put(),y.add(t,o,s,.95,0xff7a24,.55);let f=(a.z-i.z)/Math.max(i.speed-a.vz,1);if(f<.03)continue;let m=g(1.3,.35,f),_=h.start(k.ring,a.x+a.vx*f,a.y+a.vy*f,0,.95-.4*m);_.t=.75,p(h,E,.2+.7*m),h.put()}}function dr(e,t){for(st+=t.dt*(L===`lunge`?90:L===`leave`?60:L===`glowUp`?40:12)*v.plenty;st>1;--st){let n=a.at[Math.floor(v.random(0,20))],r=v.random(.06,.2),i=v.random()<.35;if(n.z<1.5&&L!==`lunge`)continue;let o=v.add(i?k.dot:k.bubble,n.x+v.random(-.8,.8),n.y+v.random(0,.9),t.z+n.z,v.random(.6,1.3),i?.09:r,i?.03:r*1.5,i?E:re,.9);o.lift=2.8,o.drag=1.4,o.vz=L===`lunge`?t.swim.me.speed:(e.vz??0)*.8,o.vx=v.random(-.6,.6),i&&(o.light=.9)}}return{group:r,async prepare(){},async load(){let[e]=await Promise.all([o.load(),s.load()]);r.add(u.use(e))},update(e,t){F!==e&&en(e,t);let{dt:n}=t;W+=n,h.begin(),u.begin(),tn(e,t),nn(e,t);let r=L!==`follow`||J>=0&&J<1.1;o.mesh.visible=r&&o.ready(),rn(e,t),ir(e,t),ar(e,t),or(e,t),n>0&&dr(e,t),cr(t),lr(e,t),L===`glowUp`&&ee(h,O.x,O.y,-O.ahead+1.6,de*1.25,g(0,1,e.actT/e.actLong),g(0,.2,e.actT),.1*X(t.time*2)),(L===`dizzy`||L===`stunned`)&&d(h,O.x,O.y+1.1,-O.ahead,de*1.2,t.time),ur(t),r&&!o.mesh.visible&&a.spots.forEach((e,t)=>y.add(e.x,e.y,e.z,t?e.w*1.4:2.6,t?0xff6a20:0xffb050,.7)),v.update(t,h,h),h.end(),u.end(),u.mesh&&!l(u.material)&&(u.mesh.visible=!1)},event(e,t){let n=t.swim.boss;if(e.type===`bossHurt`){H-=5,tt+=9;let t=e.part!==`head`;t&&(it=1,H-=4),ie(v,e.x,e.y,e.z-1,.6,t?4.6:3.2,.5,t?A:se),ce(v,e.x,e.y+(t?.8:0),e.z-1.2,t?18:10,10,.42*(.4+.6*q),A,.7),ne(v,e.x,e.y,e.z-1,12,7,.24,.6)}e.type===`bounce`&&Math.abs(e.z-n.z)<3&&(W=0),e.type===`bossAct`&&(H+=e.act===`glowUp`?2:e.act===`sparks`?-6:1,e.act===`sparks`&&(ie(v,n.x,n.y,n.z-2,1.6,5.5,.5,E),ce(v,n.x,n.y,n.z-2,14,12,.5,A))),(e.type===`bossStage`||e.type===`bossOut`)&&(H-=7,ie(v,n.x,n.y,n.z-2.5,1.5,7,.8,A),ce(v,n.x,n.y,n.z-2.5,16,13,.6,A,.9),ne(v,n.x,n.y,n.z-2,24,10,.3,1.5))},setTier(e){I=e,v.plenty=I===`low`?.5:1,R=I===`low`?5:7,o.setLight(I===`low`),o.fire.value=I===`low`?1.1:.5,o.rim.set(I===`low`?0xdc5a20:0xb8400c),q=I===`low`?1:.55,s.setTier(I)},dispose(){o.dispose(),s.dispose(),c.dispose(),u.dispose(),h.dispose(),f.dispose()}}}export{nr as createEel};