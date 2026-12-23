import{B as e,Ct as t,Dt as n,F as r,Gt as i,H as a,Ht as o,I as s,J as c,K as l,Kt as u,L as d,M as f,N as p,Nt as m,P as h,Pt as g,Q as ee,R as _,Rt as v,St as te,Tt as y,U as ne,W as b,X as x,Y as re,Z as S,ct as ie,et as ae,ft as oe,ht as C,it as se,k as w,kt as T,mt as E,nt as D,ot as ce,pt as O,q as le,qt as k,rt as A,st as ue,vt as j,xt as M,yt as N,z as de}from"./scene-RU34qvNi.js";var P={skull:0,jaw:1,mouth:2,eye:3,lid:4,brow:5,side:6,quiff:7,lock:8,tongue:10,beard:11,body:12},F={look:[.2,.03,.98]},I=[0,-.12,-.4],et=1.35,L=.92,R=1.12,z=e=>.4+.52*x(20,7,e)+.06*x(1,4,e);function B(e,t){let n=e.part(`eel-ring`),r=[{shape:e.part(`eel-head`).near,at:null},{shape:e.part(`eel-tail`).near,at:18.12}];for(let e=0;e<17;e++)r.push({shape:t?n.far:n.near,at:R+e});let i=r.reduce((e,t)=>e+t.shape.attributes.position.count,0),a=[],o=new Float32Array(i*3),s=new Float32Array(i*3),c=new Float32Array(i*2),l=new Float32Array(i*4),u=0;for(let{shape:e,at:t}of r){let{position:n,normal:r,uv:i,color:d}=e.attributes;for(let e=0;e<n.count;e++){let a=u+e,f=n.getX(e),p=t===null?Math.round(d.getX(e)*16):P.body;if(o.set([f,n.getY(e),n.getZ(e)],a*3),s.set([r.getX(e),r.getY(e),r.getZ(e)],a*3),c.set([i.getX(e),i.getY(e)],a*2),t!==null)l.set([p,t-n.getZ(e),0,0],a*4);else if(p===P.mouth)l.set([p,d.getY(e),0,0],a*4);else{let t=d.getY(e)*2;l.set([p,f<0&&t>.05?-t:t,d.getZ(e)*2,d.getW(e)*2],a*4)}}let f=e.index;for(let e=0;e<f.count;e++)a.push(f.getX(e)+u);u+=n.count}let d=new C;return d.setAttribute(`position`,new E(o,3)),d.setAttribute(`normal`,new E(s,3)),d.setAttribute(`uv`,new E(c,2)),d.setAttribute(`aRig`,new E(l,4)),d.setIndex(a),d}var V=e=>e.toFixed(4),H=e=>`vec3(${e.map(V).join(`, `)})`,U=e=>`kind < ${V(e+.5)}`,tt=`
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
  if (kind > ${V(P.body-.5)}) {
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
    if (${U(P.skull)}) {}
    else if (${U(P.jaw)}) lower = 1.0;
    else if (${U(P.mouth)}) { lower = aRig.y; vGlowBoost = uGlow3.x; }
    else if (${U(P.eye)}) {
      vGlowBoost = 1.0;
      o = aroundIt(aroundIt(o, vec3(0.0, 1.0, 0.0), uFace.z - uGlow3.y * side), vec3(1.0, 0.0, 0.0), uFace.w);
      nn = aroundIt(aroundIt(nn, vec3(0.0, 1.0, 0.0), uFace.z - uGlow3.y * side), vec3(1.0, 0.0, 0.0), uFace.w);
    } else if (${U(P.lid)}) {
      vGlowBoost = 1.0;
      vec3 look = normalize(${H(F.look)} * vec3(side, 1.0, 1.0)), across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
      o = aroundIt(aroundIt(o, across, uFace.x), look, uFace.y * 0.45 * side);
      nn = aroundIt(aroundIt(nn, across, uFace.x), look, uFace.y * 0.45 * side);
    } else if (${U(P.brow)}) {
      o = aroundIt(o, vec3(0.0, 0.0, 1.0), uFace.y * 0.55 * side); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), uFace.y * 0.55 * side);
      o.y += 0.16 * max(-uFace.x, 0.0) - 0.06 * max(uFace.y, 0.0);
    } else if (${U(P.side)}) {
      float a = -uPose.w * side + 0.12 * sin(uMore.w * 7.0 + p.y * 3.0) * side;
      o = aroundIt(o, vec3(0.0, 1.0, 0.0), a); nn = aroundIt(nn, vec3(0.0, 1.0, 0.0), a);
    } else if (${U(P.quiff)}) {
      // Weight and swing: the tip comes later than the root.
      float a = uGlow3.w * (0.5 + 0.5 * length(o));
      o = aroundIt(o, vec3(1.0, 0.0, 0.0), a); nn = aroundIt(nn, vec3(1.0, 0.0, 0.0), a);
      float gone = uMore.z;
      if (gone > 0.0) o = aroundIt(o, normalize(vec3(1.0, 0.3, 0.2)), gone * 5.0) + vec3(0.5, 2.4 - 1.0 * gone, 1.0) * gone;
    } else if (kind < ${V(P.tongue-.5)}) {
      // One lock breaks off after each lost stage and tumbles away.
      float gone = clamp(uMore.y - (kind - ${V(P.lock)}), 0.0, 1.0), a = uGlow3.w * 0.6;
      o = aroundIt(o, vec3(1.0, 0.0, 0.0), a); nn = aroundIt(nn, vec3(1.0, 0.0, 0.0), a);
      if (gone > 0.0) o = aroundIt(o, normalize(vec3(0.4, 0.2, 1.0)), gone * 8.0) * (1.0 - gone * gone) + vec3(side * 1.6, 1.4 - 2.4 * gone, 0.8) * gone;
    } else if (${U(P.tongue)}) {
      // It hangs out over the lip.
      lower = 1.0;
      float tip = smoothstep(0.3, 1.1, p.z);
      o.z += uPose.z * (0.16 + 0.34 * tip); o.y += uPose.z * (0.10 * tip - 0.62 * tip * tip * tip);
      o.x += 0.05 * tip * uPose.z * sin(uMore.w * 5.0);
    } else { float a = 0.14 * sin(uMore.w * 2.6 + length(o) * 3.0) * length(o); o.y += a; }
    p = at + o;
    // The jaws. The nape stays with the neck.
    float a = mix(-uPose.x, uPose.y, lower) * smoothstep(-0.95, -0.2, p.z), c = cos(a), s = sin(a);
    p = ${H(I)} + aroundIt(p - ${H(I)}, vec3(1.0, 0.0, 0.0), a); nn = aroundIt(nn, vec3(1.0, 0.0, 0.0), a);
    p *= uSquash; nn = normalize(nn / uSquash);
    p = uSpot[0].xyz + turned(uTurn[0], p * ${V(et)}); nn = turned(uTurn[0], nn);
  }
  transformed = p; objectNormal = normalize(nn);
}`;function rt(e){let t=new k,n=new k,r=new k(1,0,0,0),i=new k,a=new u(1,1,1),o=d({...w(),mask:`glow`,glow:1.15,gloss:.7,rim:0xff7a34,clear:!0,vertex:{pars:tt,bend:nt},uniforms:{uSpot:{value:e.spots},uTurn:{value:e.turns},uFace:{value:t},uPose:{value:n},uMore:{value:r},uGlow3:{value:i},uSquash:{value:a}}}),s=new g(new C,o);s.frustumCulled=!1,s.visible=!1;let c=null,l=!1;function f(){c&&(s.geometry.dispose(),s.geometry=B(c,l))}return{mesh:s,face:t,pose:n,more:r,glow:i,squash:a,color:o.uniforms.uColor.value,fire:o.uniforms.uGlow,rim:o.uniforms.uRimColor.value,async load(){let e=await p(`boss-eel`),{maps:t}=e.part(`eel-head`);return c=e,f(),o.uniforms.uMap.value=t.map,o.uniforms.uRelief.value=t.relief,e},ready:()=>c!==null&&h(),setLight(e){e!==l&&(l=e,f())},dispose(){s.geometry.dispose(),o.dispose()}}}var it=1.6,W=27;function at(){let t=new N(1,1,1,28,10,!0),n=new k,r={value:-3},i=new o({uniforms:{...ne,uLane:{value:n},uUsed:r},vertexShader:`${e}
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
      }`,fragmentShader:`${e}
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
      }`,transparent:!0,depthWrite:!1,blending:2,side:2}),a=new g(t,i);return a.name=`lane`,a.frustumCulled=!1,a.renderOrder=4,a.visible=!1,{mesh:a,state:n,used:r,dispose(){t.dispose(),i.dispose()}}}var G=Math.cos(.62),ot=2.45,st=new u(0,1,0),ct=class{at=Array.from({length:23},()=>new u);spots=Array.from({length:23},()=>new k);turns=Array.from({length:23},()=>new v);way=new u;before=new u;back=new u;off=new u;step=new v;lay(e,t,n,r,i,a){let o=this.way.set(r,i,a).normalize();this.at.forEach((r,i)=>r.set(e,t,n).addScaledVector(o,i*L))}move(e,t,n,r,i,a,o){let{at:s,way:l,before:u,back:d}=this;s[0].set(e,t,n),d.set(0,0,-1).applyQuaternion(r),d.z=-d.z,u.copy(d);for(let r=1;r<23;r++){let f=s[r],p=x(0,6,r);if(f.x+=(i.x+i.beat*Math.sin(a*3.4-r*.55))*p*o,f.y+=(i.y+i.beat*.45*Math.sin(a*2.3-r*.48+1))*p*o,f.z+=i.ahead*o,i.coil>0){let s=a*1.3+L/ot*r,c=ot*x(.5,5,r),l=1-Math.exp(-9*i.coil*o);f.x+=(e+Math.cos(s)*c-f.x)*l,f.y+=(t+Math.sin(s)*c-f.y)*l,f.z+=(n+.9+r*.07-f.z)*l}f.y=c(f.y,-10.2,-1.1),f.z<i.nearest&&(f.z+=(i.nearest-f.z)*(1-Math.exp(-7*o))),l.subVectors(f,s[r-1]),l.lengthSq()<1e-6&&l.copy(u),l.normalize(),r<4&&l.lerp(d,[0,.92,.55,.2][r]).normalize();let m=l.dot(u);m<G&&l.addScaledVector(u,(G-m)*1.15).normalize(),f.copy(s[r-1]).addScaledVector(l,L),u.copy(l)}}show(e){let{at:t,spots:n,turns:r,way:i,before:a,off:o,step:s}=this;r[0].copy(e);for(let e=0;e<23;e++){let c=t[e];if(n[e].set(c.x,c.y,-c.z,z(e)),!e)continue;i.subVectors(t[e-1],t[Math.min(e+1,22)]),i.z=-i.z,i.normalize();let l=r[e].copy(r[e-1]);a.set(0,0,1).applyQuaternion(l),l.premultiply(s.setFromUnitVectors(a,i)),o.copy(st).addScaledVector(i,-i.y);let u=o.length();if(u>.3){a.set(0,1,0).applyQuaternion(l);let e=Math.atan2(i.dot(o.divideScalar(u).cross(a)),a.dot(o));l.premultiply(s.setFromAxisAngle(i,-e*.3*u))}}}},K=48,lt=class{material=d({...w(),mask:`glow`,glow:1.2,gloss:.8,rim:0xff7a34,clear:!0,vertex:{pars:`attribute float aHeat;`,bend:`vGlowBoost = aHeat;`}});mesh=null;heat=new n(new Float32Array(K),1).setUsage(M);n=0;place=new m;turn=new v;angles=new te;at=new u;size=new u;tint=new j;use(e){let{near:t,maps:r}=e.part(`eel-stone`),i=t.clone();i.deleteAttribute(`color`),i.setAttribute(`aHeat`,this.heat),this.material.uniforms.uMap.value=r.map,this.material.uniforms.uRelief.value=r.relief;let a=this.mesh=new T(i,this.material,K);return a.instanceMatrix.setUsage(M),a.instanceColor=new n(new Float32Array(144).fill(1),3).setUsage(M),a.frustumCulled=!1,a.count=0,a.name=`stones`,a}begin(){this.n=0}put(e,t,n,r,i,a,o,s,c,l,u=1){let{mesh:d}=this;if(!d||this.n>=K)return;let f=this.n++;this.place.compose(this.at.set(e,t,n),this.turn.setFromEuler(this.angles.set(o,s,c)),this.size.set(r,i,a)),d.setMatrixAt(f,this.place),d.setColorAt(f,this.tint.setRGB(u,u,u)),this.heat.setX(f,l)}end(){let{mesh:e}=this;e&&(e.count=this.n,e.visible=this.n>0,this.n&&(e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=this.heat.needsUpdate=!0))}dispose(){this.mesh?.geometry.dispose(),this.mesh?.dispose(),this.material.dispose()}},q=11,J=74,ut=7,dt=.55,Y=-.28,en={low:[2.5,16],mid:[1.6,28],high:[1.2,36]},tn=`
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
#define uv wallUv`;function rn(e){let[n,r]=en[e],i=Math.ceil(81/n),a=[],o=[],s=[],c=[],l=[];for(let e=0;e<=200;e++){let t=e/200*2-1,n=Math.abs(t),r=Math.sign(t),i=x(.42,.72,n),a=Math.max(0,n-.5);l.push([Math.min(n,.62)/.62*r*q*(1-.06*i)+r*a*2.4,dt-1.3*x(.25,.6,n)-27*a*a*(1+a*1.6)])}let u=[0];for(let e=1;e<=200;e++)u.push(u[e-1]+Math.hypot(l[e][0]-l[e-1][0],l[e][1]-l[e-1][1]));let d=u[200];for(let e=0;e<=i;e++)for(let t=0;t<=r;t++){let i=1;for(;i<200&&u[i]<t/r*d;)i++;let c=(t/r*d-u[i-1])/(u[i]-u[i-1]),[f,p]=l[i-1],[m,h]=l[i],g=Math.hypot(m-f,h-p);a.push(f+(m-f)*c,p+(h-p)*c,ut-(e+1)*n),o.push((h-p)/g,-(m-f)/g,0),s.push((t/r-.5)*d,0)}for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,i=n+r+1;c.push(n,i,n+1,i,i+1,n+1)}let f=new C;return f.setAttribute(`position`,new t(a,3)),f.setAttribute(`normal`,new t(o,3)),f.setAttribute(`uv`,new t(s,2)),f.setIndex(c),f}function an(){let e=[0,1,2].map(()=>new k(0,0,18,0)),t=new k,n=new k(1,-6,14,0),r=new k,a=new i(0,J),o=d({...w(),mask:`glow`,glow:1,gloss:.55,rim:5909018,reliefPower:1.1,vertex:{pars:tn,bend:nn},uniforms:{uHeat:{value:e},uBeam:{value:t},uHole:{value:n},uEel:{value:r},uEnds:{value:a}}});o.vertexShader=o.vertexShader.replace(/\}\s*$/,`
    if (wp.y > ${Y} && cameraPosition.y < ${Y}) {
      vec4 low = projectionMatrix * viewMatrix * vec4(mix(cameraPosition, wp.xyz, (${Y} - cameraPosition.y) / (wp.y - cameraPosition.y)), 1.0);
      gl_Position.z = max(low.z / low.w, -0.98) * gl_Position.w;
    }
  }`);let s=`mid`,c=!1,l=en[s][0],u=new g(rn(s),o);return u.name=`tunnel`,u.frustumCulled=!1,u.visible=!1,{mesh:u,heat:e,beam:t,hole:n,eel:r,show(e,t,n){a.set(Math.min(e,t),t),u.visible=c&&h()&&t-e>1,u.position.z=(n%l+l)%l},async load(){let[e,t]=await Promise.all([f(`boss-eel-wall`),f(`boss-eel-wall-relief`,!1)]);o.uniforms.uMap.value=e,o.uniforms.uRelief.value=t,c=!0},setTier(e){e!==s&&(s=e,l=en[s][0],u.geometry.dispose(),u.geometry=rn(s))},dispose(){u.geometry.dispose(),o.dispose()}}}var{sin:X,cos:Z,exp:on,PI:Q}=Math,sn={lid:.3,brow:.25,jaw:.1,tongue:0,gill:.25,light:.8},cn={arrive:{lid:.42,brow:.35,jaw:.16,tongue:0,gill:.7,light:1.3},lunge:{lid:0,brow:1,jaw:.5,tongue:0,gill:0,light:1.7},weave:sn,rockFall:{lid:-.95,brow:-1,jaw:.75,tongue:.4,gill:1,light:.8},stunned:{lid:.12,brow:-.8,jaw:1,tongue:1,gill:-.3,light:.55},glowUp:{lid:.1,brow:1,jaw:0,tongue:0,gill:1.1,light:1.6},sparks:{lid:.3,brow:1,jaw:.95,tongue:0,gill:1.2,light:1.8},hide:{lid:-.7,brow:-1,jaw:.2,tongue:0,gill:-.3,light:.8},dizzy:{lid:.1,brow:-1,jaw:.55,tongue:1,gill:-.3,light:.45},dive:{lid:.3,brow:-1,jaw:.2,tongue:0,gill:-.2,light:.6},leave:{lid:-.8,brow:-1,jaw:.6,tongue:0,gill:.9,light:2}},ln={lid:-.75,brow:-.9,jaw:.3,tongue:0,gill:.8,light:.8},un={lid:1,brow:-.7,jaw:.72,tongue:.6,gill:1.2,light:1.4},$=[-5,0,5],dn=-.9,er=18,tr=74;function nr(){let e=new y,t=new ct,n=rt(t),i=an(),o=at(),d=new lt,f=s(),p=new r(f,288,4),m=new oe(170);e.name=`eel`,e.add(i.mesh,n.mesh,o.mesh,p.mesh);let g=new te(0,0,0,`YXZ`),ne=new v,C=new u,w=new u,T={x:0,y:-5,ahead:40},E={x:0,y:0,ahead:0},k={x:0,y:0,ahead:0,beat:0,coil:0,nearest:7},j={...sn},M=[0,0,0],N=[],P=null,F=`mid`,I=``,L=7,R=0,z=0,B=0,V=0,H=0,U=0,tt=0,nt=0,it=0,W=99,G=0,ot=0,st=0,K=0,q=1,J=-1,ut=tr,dt=e=>on(-e.hurtT*10)*(.4+.6*q),Y=(e,t,n,r,i)=>{R=S(R,t,e,i),z=S(z,n,e,i),B=S(B,r,e,i)};function en(e,n){P=e,I=e.act,nt=e.stage,V=H=U=tt=it=ot=G=K=R=z=B=0,W=99,J=-1,ut=tr,M.fill(0),N.length=0,m.clear(),T.x=e.x,T.y=e.y,T.ahead=e.z-n.z,t.lay(T.x,T.y,T.ahead,.2,-.1,1)}function tn(e,n){let{dt:r,time:i,lead:a}=n,o=e.x+(e.vx??0)*a,s=e.y+(e.vy??0)*a,l=e.z+(e.vz??0)*a-n.z;if(I!==e.act&&(e.act===`follow`&&(N.length=0),e.act===`follow`&&T.ahead>5&&(J=0,E.x=T.x<0?-6:6,E.y=0,E.ahead=0),e.act===`lunge`&&(J=-1,R=Q,z=B=0,t.lay(o,s,l,0,0,-1)),I=e.act),J>=0){J+=r;let e=E.x<0?-1:1;E.x+=e*60*r,E.y+=(-6-T.y)*8*r-E.y*3*r,T.x=c(T.x+E.x*r,-34,34),T.y+=E.y*r,T.ahead+=E.ahead*r,Y(12,e*Q*.5,0,0,r);return}if(I===`follow`){T.x=o,T.y=s,T.ahead=l;return}E.x=e.vx??0,E.y=e.vy??0,E.ahead=0,it=S(it,0,3.2,r),T.x=o,T.y=s-1.1*it,T.ahead=l+1.6*dt(e);let u=e.vx??0,d=W<.5?.35*X(W*30)*(1-W*2):0;I===`lunge`?Y(20,Q,0,B+4*r,r):I===`leave`?Y(20,Q,e.pitch,0,r):I===`hide`?Y(9,e.x<0?-1.35:1.35,0,.2*X(i*9),r):I===`stunned`||I===`rockFall`?Y(9,e.yaw*.55,.1*X(i*2.3)-.06,.16*X(i*3.1),r):I===`dizzy`||I===`dive`?Y(8,.4*X(i*2.6),I===`dive`?.7:.12*Z(i*2.6),.4*X(i*2.1),r):I===`weave`&&(e.data[8]??-1)>=0?Y(10,.16*X(i*2.2),-.16,.1*X(i*1.7),r):Y(8,c(u*.15,-1.1,1.1),.06*X(i*1.9),c(-u*.03,-.3,.3),r),R+=d}function nn(e,n){let{dt:r,time:i}=n,a=on(-e.actT*3.5),o=I===`glowUp`?x(0,.5,e.actT):I===`sparks`?1-x(.1,.5,e.actT):0;ot=S(ot,o,8,r),k.coil=ot,k.beat=I===`stunned`?.8:I===`dizzy`?1.4:2.6,k.x=3.4*X(i*.6),k.y=2.2*Z(i*.83)+(I===`stunned`||I===`dizzy`?-1.5:.3),k.ahead=3+26*a*(I===`weave`||I===`glowUp`||I===`sparks`),k.nearest=7,(I===`lunge`||J>=0)&&(k.x=k.y=k.beat=k.ahead=0,k.nearest=-99),ne.setFromEuler(g.set(z,R,B)),(I!==`follow`||J>=0)&&t.move(T.x,T.y,T.ahead,ne,k,i,r),t.show(ne)}function rn(e,t){let{dt:r,time:i}=t,a=e.hurtT<.32&&I!==`rockFall`,o=I===`weave`&&(e.data[8]??-1)>=0,s=a?un:o?ln:cn[I]??sn,l=a?26:11;for(let e of[`lid`,`brow`,`jaw`,`tongue`,`gill`,`light`])j[e]=S(j[e],s[e],l,r);let u=I===`glowUp`?x(0,1,e.actT/Math.max(e.actLong,.1)):0,d=I===`stunned`||I===`dizzy`,f=I===`weave`||I===`arrive`?Math.max(0,X(i*1.7)-.985)*60:0,p=d?.42*Z(i*7):c((t.x-T.x)*.06-R*.4,-.45,.45),m=d?.36*X(i*7):o?-.62:c((T.y-t.y)*.07,-.3,.3);n.face.set(Math.min(1,j.lid+f),j.brow,S(n.face.z,p,12,r),S(n.face.w,m,12,r));let h=d?.05*X(i*6):0,g=c(j.jaw+h);n.pose.set(.42*g,.62*g,j.tongue,j.gill+.12*X(i*5)),nt=Math.min(e.stage,nt+r*.9),K=I===`leave`?K+r*.8:0,tt+=((-U-.05*(e.vy??0)+(j.lid<-.5?-.5:0))*90-tt*7)*r,U=c(U+tt*r,-.7,.7),G=S(G,x(1,3,e.missed??0),4,r),n.more.set(j.light+2.4*u*u+.9*dt(e),nt,K,i);let ee=I===`stunned`?1+.22*X(i*7)+.6*G:I===`sparks`?1.6:.35+.9*g;n.glow.set(ee+.7*dt(e),d?.3*X(i*3.3):.05,u,U);let _=dt(e),v=F===`low`?.92:.72;n.color.setRGB(v*(1+.6*_),v*(1+.3*_),v*(1+.35*_)),H+=(-V*240-H*9)*r,V=c(V+H*r,-.3,.3);let te=u>.3&&!t.reduced?.03*u*X(i*60):0,y=1-V*.5+.12*u+te;n.squash.set(y,1+V+.1*u,1-V*.3),C.set(0,-.12,1.05).multiplyScalar(et).applyQuaternion(ne).add(w.set(T.x,T.y,-T.ahead))}let nr=new Map;function rr(t){if(!nr.get(t)){let n=e;for(;n.parent;)n=n.parent;nr.set(t,n.getObjectByName(t))}let n=nr.get(t);n&&i.mesh.visible&&(n.visible=!1)}function ir(e,t){let{data:r}=e,{dt:a,time:s}=t,l=r[4]??0;if(ut=I===`leave`?re(tr,-6,x(.2,2.2,e.actT)):I===`dive`?re(tr,-6,x(0,1.15,e.actT)):tr,i.show(tr*(1-l)-8,ut,t.z),l>.95&&ut>60)for(let e of[`waterline`,`surface from below`,`surface from above`])rr(e);let u=r[2]??0,d=o.state.w=S(o.state.w,r[3]??0,22,a);o.state.x=r[0],o.state.y=r[1],o.state.z=I===`follow`||I===`lunge`?u*re(.62,1,d):S(o.state.z,0,14,a),I===`lunge`&&(o.state.z*=1-x(.25,.7,e.actT));let f=I===`lunge`?x(-4,1,T.ahead):0;if(o.used.value=I===`lunge`?c(T.ahead,-3,26):-3,o.mesh.visible=o.state.z>.02,i.beam.set(r[0],r[1],o.state.z*(.6+.6*d),0),o.mesh.visible){let e=d>.5?0xff5a18:0xff9a30,t=o.state.z*(.7+.8*d)*(1-.9*f);_.add(r[0],r[1],4.6,9,e,2.2*t),_.add(r[0],r[1],-7,10,e,1.3*t),_.add(r[0],r[1],-17,11,e,1.3*t);let n=p.start(O.aim,r[0],r[1],.2,1.75-.15*d);n.t=d,n.near=1.2,n.seed=s*-9,n.light=.2,b(p,d>.5?A:ae,o.state.z*(.4+.6*d)),p.put()}let m=J>=0?1-x(.6,1.1,J):I===`hide`?x(.15,.6,e.actT):0;m>0?i.hole.set(T.x<0?-1:1,c(T.y,-8,-3),J>=0?i.hole.z:T.ahead,m):i.hole.w=S(i.hole.w,0,6,a);let h=+!!n.mesh.visible;i.eel.set(T.x,T.y,-T.ahead,h*(.35+.35*j.light)),h&&_.add(T.x,T.y+1.5,-T.ahead-2.5,10,0xff7a28,.35+.14*j.light)}function ar(e,t){let{data:n}=e,{dt:r,time:a}=t,o=I===`weave`,s=n[8]??-1;for(let e=0;e<3;e++){let c=(n[5+e]??0)>0,l=i.heat[e];c&&M[e]>.1&&sr(e,t),M[e]=c?0:S(M[e],+!!o,o?7:9,r);let u=M[e],f=$[e],h=o&&s===e?1:0,g=.5+.5*X(a*(h?11:4)+e*2),ee=u*(.75+.25*g+h*(.7+.5*g)+.5*G);if(l.set(f,-.2,er,ee),u<.03)continue;let v=dn+(1-u)*1.9,te=h&&!t.reduced?.035*X(a*47+e):0;for(let t=0;t<L;t++){let n=-Q/2+t/L*Q*2+.3*X(e*3+t*2.1),r=.92+.1*X(t*4.3+e),i=X(n)<0?.2:0;d.put(f+Z(n)*r*1.08+te*Z(t*3),v+X(n)*r*.95+te,-18-.25*Z(t*2.3),.5+.1*X(t*2.7+e),.56+i,.5,t*1.7+e,t*2.3,n+Q/2,.9*ee,1.4)}let y=p.start(O.burst,f,v,-17.9,1.45+.18*g+.25*h);if(y.seed=e*.37,y.turn=.12*X(a*1.3+e),y.light=.55*q,y.near=.3,b(p,h?D:A,u*q*(h?.9:.72)),p.put(),de.add(f,v,-17.4,1.7+.6*h,h?0xffb040:0xff6a20,u*(.3+.3*h*g+.12*G)*q),(h||s<0)&&_.add(f,v-.4,-17.2,7,0xff8a30,.9*ee),h){for(let e=0;e<2;e++){let t=(a*1.2+e/2)%1,n=p.start(O.ring,f,v,-17.1,2.3-t);n.t=t,n.light=.3,n.near=1,b(p,D,.9*u*x(0,.3,t)*x(1,.8,t)),p.put()}if(r>0&&m.random()<r*14){let e=m.add(O.dot,f+m.random(-.9,.9),v-.7,t.z- -18,.9,.07,.03,A);e.vy=-2.4,e.vz=t.swim.me.speed,e.light=.8}}}}function or(e,t){if(I!==`weave`)return;let n=-1;for(let r=0;r<3;r++)!(e.data[5+r]>0)&&(n<0||Math.abs($[r]-t.x)<Math.abs($[n]-t.x))&&(n=r);if(n<0)return;let{camera:r}=t,i=a.peek.value,o=a.screen.value;w.set($[n],-1.1,-18);let s=w.distanceTo(r.position);w.project(r),i.set((w.x*.5+.5)/o.x,(w.y*.5+.5)/o.y,1.5/s*r.projectionMatrix.elements[5]*.5/o.y,i.w)}function sr(e,t){let{me:n}=t.swim,r=t.z+er;for(let t=0;t<L+1;t++){let i=t/L*Q*2,a=m;N.push({x:$[e]+Z(i)*.8,y:dn+X(i)*.6,z:r+a.random(-.4,.4),vx:Z(i)*1.1,vy:-(T.ahead>0?7.5:6)-a.random(0,2.5),vz:n.speed,size:t===L?.85:a.random(.42,.66),turn:a.random(0,6),spin:a.random(-6,6),age:0,met:!1})}ue(m,$[e],dn,r-1,.8,4.2,.45,D),ie(m,$[e],dn,r-1,14,10,.42,D,.6),ce(m,$[e],dn,r-.6,16,7,.24,1)}function cr(e){let{dt:t}=e;for(let n=N.length-1;n>=0;n--){let r=N[n],i=e.z-r.z;r.age+=t,!r.met&&r.age<.7&&r.y<T.y+1.35&&Math.abs(r.x-T.x)<1.7&&Math.abs(i+T.ahead)<2&&(r.met=!0,r.vy=m.random(2.5,5.5),r.vx=(r.x-T.x)*3.4+m.random(-1.5,1.5),r.vz+=m.random(-1,4),r.spin*=2),r.vy-=9*t,r.vy*=on(-1.1*t),r.vx*=on(-.8*t),r.vz*=on(-.5*t),r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.turn+=r.spin*t;let a=1-x(1.5,2.1,r.age);a<=0||r.y<-11.5||i>1?N.splice(n,1):d.put(r.x,r.y,i,r.size*a,r.size*.86*a,r.size*.95*a,r.turn,r.turn*.7,n,1.6*on(-r.age*1.4),1.3)}}function lr(e,t){let{time:n}=t;if(I!==`stunned`)return;let r=x(0,.25,e.actT)*x(0,.3,e.actLong-e.actT+.15);de.add(C.x,C.y,C.z,2.1,0xff8a30,(.13+.2*G)*r*q);for(let e=0;e<2;e++){let t=(n*1.1+e/2)%1,i=p.start(O.ring,C.x,C.y,C.z+.4,2.2-1.1*t);i.t=t,i.light=.25,i.near=1,b(p,D,.85*r*x(0,.3,t)*x(1,.8,t)),p.put()}}function ur(e){let{swim:t,lead:n,time:r}=e,{me:i}=t;for(let a of t.bubbles){if(!a.foe)continue;let t=a.x+a.vx*n,o=a.y+a.vy*n,s=e.z-a.z-a.vz*n,c=a.r*1.12*Math.min(1,.3+a.age*5);if(s>2)continue;d.put(t,o,s,c,c,c,r*5+a.id,r*4,a.id,3.2,2.2);let l=p.start(O.burst,t,o,s-.2,c*2.7);l.seed=a.id*.37%1,l.turn=r*2+a.id,l.light=.8*q,l.near=-.3,b(p,A,.9),p.put();let u=p.start(O.streak,t-a.vx*.03,o-a.vy*.03,s-1.1,c*.8);u.wayX=-a.vx*.05,u.wayY=-a.vy*.05,u.wayZ=-1.4,u.light=.85,b(p,ae,.6),p.put(),de.add(t,o,s,.95,0xff7a24,.55);let f=(a.z-i.z)/Math.max(i.speed-a.vz,1);if(f<.03)continue;let m=x(1.3,.35,f),h=p.start(O.ring,a.x+a.vx*f,a.y+a.vy*f,0,.95-.4*m);h.t=.75,b(p,A,.2+.7*m),p.put()}}function dr(e,n){for(st+=n.dt*(I===`lunge`?90:I===`leave`?60:I===`glowUp`?40:12)*m.plenty;st>1;--st){let r=t.at[Math.floor(m.random(0,20))],i=m.random(.06,.2),a=m.random()<.35;if(r.z<1.5&&I!==`lunge`)continue;let o=m.add(a?O.dot:O.bubble,r.x+m.random(-.8,.8),r.y+m.random(0,.9),n.z+r.z,m.random(.6,1.3),a?.09:i,a?.03:i*1.5,a?A:ee,.9);o.lift=2.8,o.drag=1.4,o.vz=I===`lunge`?n.swim.me.speed:(e.vz??0)*.8,o.vx=m.random(-.6,.6),a&&(o.light=.9)}}return{group:e,async prepare(){},async load(){let[t]=await Promise.all([n.load(),i.load()]);e.add(d.use(t))},update(e,r){P!==e&&en(e,r);let{dt:i}=r;W+=i,p.begin(),d.begin(),tn(e,r),nn(e,r);let a=I!==`follow`||J>=0&&J<1.1;n.mesh.visible=a&&n.ready(),rn(e,r),ir(e,r),ar(e,r),or(e,r),i>0&&dr(e,r),cr(r),lr(e,r),I===`glowUp`&&le(p,T.x,T.y,-T.ahead+1.6,et*1.25,x(0,1,e.actT/e.actLong),x(0,.2,e.actT),.1*X(r.time*2)),(I===`dizzy`||I===`stunned`)&&l(p,T.x,T.y+1.1,-T.ahead,et*1.2,r.time),ur(r),a&&!n.mesh.visible&&t.spots.forEach((e,t)=>de.add(e.x,e.y,e.z,t?e.w*1.4:2.6,t?0xff6a20:0xffb050,.7)),m.update(r,p,p),p.end(),d.end(),d.mesh&&!h()&&(d.mesh.visible=!1)},event(e,t){let n=t.swim.boss;if(e.type===`bossHurt`){H-=5,tt+=9;let t=e.part!==`head`;t&&(it=1,H-=4),ue(m,e.x,e.y,e.z-1,.6,t?4.6:3.2,.5,t?D:se),ie(m,e.x,e.y+(t?.8:0),e.z-1.2,t?18:10,10,.42*(.4+.6*q),D,.7),ce(m,e.x,e.y,e.z-1,12,7,.24,.6)}e.type===`bounce`&&Math.abs(e.z-n.z)<3&&(W=0),e.type===`bossAct`&&(H+=e.act===`glowUp`?2:e.act===`sparks`?-6:1,e.act===`sparks`&&(ue(m,n.x,n.y,n.z-2,1.6,5.5,.5,A),ie(m,n.x,n.y,n.z-2,14,12,.5,D))),(e.type===`bossStage`||e.type===`bossOut`)&&(H-=7,ue(m,n.x,n.y,n.z-2.5,1.5,7,.8,D),ie(m,n.x,n.y,n.z-2.5,16,13,.6,D,.9),ce(m,n.x,n.y,n.z-2,24,10,.3,1.5))},setTier(e){F=e,m.plenty=F===`low`?.5:1,L=F===`low`?5:7,n.setLight(F===`low`),n.fire.value=F===`low`?1.1:.5,n.rim.set(F===`low`?0xdc5a20:0xb8400c),q=F===`low`?1:.55,i.setTier(F)},dispose(){n.dispose(),i.dispose(),o.dispose(),d.dispose(),p.dispose(),f.dispose()}}}export{nr as createEel};