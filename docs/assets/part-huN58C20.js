import{$ as e,A as t,B as n,Ct as r,Dt as i,F as a,Ft as o,G as s,H as c,Ht as l,I as u,It as d,K as f,Kt as p,L as m,Nt as h,O as g,Ot as _,Pt as v,Q as y,R as b,St as x,U as S,V as C,Vt as w,W as T,Wt as E,X as D,Xt as O,Y as ee,Yt as te,Z as k,_t as A,at as j,bt as M,ct as ne,et as re,gt as ie,ht as N,it as ae,jt as oe,lt as se,mt as ce,pt as P,st as F,ut as le,wt as ue}from"./scene-bfJGsZ_K.js";var I=256;function de(){let e=new Uint8Array(I*I*4).fill(128),t=g(41),n=Math.PI*2,r=(t,n,r,i)=>{let a=((n%I+I)%I*I+(t%I+I)%I)*4+r;e[a]=Math.max(0,Math.min(255,i))},i=(t,n,r)=>e[((n%I+I)%I*I+(t%I+I)%I)*4+r];for(let e=0;e<I;e++)for(let t=0;t<I;t++){let i=t/I*n,a=e/I*n;r(t,e,1,40),r(t,e,2,128+50*Math.sin(i*2+1.3*Math.sin(a*3))+44*Math.sin(a*3+1.7*Math.sin(i*2+1))+22*Math.sin(i*5-a*4))}for(let e=0;e<3e3;e++){let e=Math.floor(t()*I),i=Math.floor(t()*I),a=110+145*t()*t(),o=t()*n,s=1.1+t()*1.1;for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++)Math.max(Math.abs(n*Math.cos(o)+t*Math.sin(o)),Math.abs(t*Math.cos(o)-n*Math.sin(o)))<s&&r(e+n,i+t,1,a*(.75+.25*Math.sign(n*Math.cos(o)+.1)))}for(let e=0;e<70;e++){let e=t()*I,n=t()*I,a=1.6+7*t()**3.2,o=Math.ceil(a+1);for(let t=-o;t<=o;t++)for(let s=-o;s<=o;s++){let o=Math.floor(e)+s,c=Math.floor(n)+t,l=(o-e)/a,u=(c-n)/a,d=Math.hypot(l,u);if(d>1.1)continue;let f=-90*Math.exp(-(((d-.92)/.14)**2)),p=125*Math.max(0,1-Math.hypot(l-.18,u+.3)/.75)**1.4,m=127*Math.max(0,1-Math.hypot(l+.36,u-.4)/.24);r(o,c,0,i(o,c,0)+(f+p+m)*Math.min(1,(1.1-d)*5))}}let a=new x(e,I,I,w);return a.wrapS=a.wrapT=l,a.magFilter=h,a.minFilter=v,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}var L=null,R=(e,t)=>`${c}
attribute vec4 aTone;
uniform float uAhead;
varying vec3 vN, vView, vIn, vEye, vInN;
varying vec4 vHaze, vTone;
varying float vLit, vSolid, vBare, vHot, vNear;
#ifdef MAPS
  varying vec2 vUv;
#endif
${e}
void main() {
  vec3 transformed = position, objectNormal = normal;
  vLit = 1.0; vSolid = 0.0; vBare = 0.0; vHot = 0.0; vNear = 0.0;
  vTone = vec4(1.0);
  #ifdef MAPS
    vUv = uv;
  #else
    vTone = aTone;
  #endif
  vIn = position;
  ${t}
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
    m = modelMatrix * instanceMatrix;
  #endif
  vec4 wp = m * vec4(transformed, 1.0);
  mat3 turn = mat3(m);
  vec3 size = vec3(dot(turn[0], turn[0]), dot(turn[1], turn[1]), dot(turn[2], turn[2]));
  vN = turn * (objectNormal / size);
  vInN = objectNormal;
  vView = cameraPosition - wp.xyz;
  vEye = (vView * turn) / size;
  // What stands out of the water still belongs to it: the cave is higher than the sea, and the whale lifts its head.
  vHaze = seaHaze(vec3(wp.x, min(wp.y, min(-0.02, cameraPosition.y)), wp.z));
  vHaze.a = sqrt(vHaze.a);
  vec4 seen = viewMatrix * wp;
  gl_Position = projectionMatrix * seen;
  // While it comes over the eye, the surface of the water must not cut it. Only its depth moves forward, not past the swimmer.
  if (uAhead > 0.0 && seen.z < -5.4) { vec4 nearer = projectionMatrix * vec4(seen.xy, mix(seen.z, -5.4 + (seen.z + 5.4) * 0.12, uAhead), 1.0); gl_Position.z = nearer.z / nearer.w * gl_Position.w; }
}`,z=`${c}
uniform sampler2D uMap, uRelief, uInside;
uniform vec4 uCore, uSpot;
uniform vec3 uCoreTint, uSpotTint, uWarm;
uniform float uSugar, uBubbles, uFlash, uPane;
varying vec3 vN, vView, vIn, vEye, vInN;
varying vec4 vHaze, vTone;
varying float vLit, vSolid, vBare, vHot, vNear;
#ifdef MAPS
  varying vec2 vUv;
  vec3 relieved(vec3 n) {
    vec3 dx = dFdx(-vView), dy = dFdy(-vView), across = cross(dy, n), along = cross(n, dx);
    vec2 ux = dFdx(vUv), uy = dFdy(vUv);
    vec3 t = across * ux.x + along * uy.x, b = across * ux.y + along * uy.y;
    float size = max(dot(t, t), dot(b, b));
    vec3 lean = texture2D(uRelief, vUv).xyz * 2.0 - 1.0;
    return size == 0.0 ? n : normalize((t * lean.x - b * lean.y) * inversesqrt(size) + n * lean.z);
  }
#endif
/** The light of a photo studio: a large soft window in front, high up on the left. */
const vec3 WINDOW = vec3(-0.46, 0.70, 0.55);
void main() {
  #ifdef NEAR
    float close = length(vView);
    if (vNear > 0.5 && close < 7.0 && smoothstep(2.0, 6.5, close) < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) + 0.001) discard;
  #endif
  vec4 tone = vTone;
  vec3 n = normalize(vN), v = normalize(vView), e = normalize(vEye);
  #ifdef DOUBLE_SIDED
    n *= gl_FrontFacing ? 1.0 : -1.0;
  #endif
  vec3 calm = n;
  #ifdef MAPS
    tone *= texture2D(uMap, vUv);
    if (uRich > 0.5) n = relieved(n);
  #endif
  // What lies under the skin is seen a little shifted. One slanted view of the picture has no seam anywhere.
  vec3 deep = vIn + refract(-e, normalize(vInN), 0.72) * 0.16;
  vec3 look = texture2D(uInside, (deep.xy + deep.z * vec2(0.62, 0.38)) * uBubbles).rgb;
  float grain = texture2D(uInside, vIn.xz * uBubbles * 1.9).g, bubble = look.r * 2.0 - 1.0; // sugar lies on top, so it is seen from above
  if (uRich > 0.5) {
    vec3 more = texture2D(uInside, (vIn.xy + vIn.z * vec2(0.62, 0.38)) * uBubbles * 1.9 + 0.37).rgb;
    vec3 deeper = vIn + refract(-e, normalize(vInN), 0.72) * 0.34;
    bubble += 0.6 * (texture2D(uInside, (deeper.xy + deeper.z * vec2(0.62, 0.38)) * uBubbles * 1.6 + 0.6).r * 2.0 - 1.0);
  }
  float face = clamp(dot(n, v), 0.0, 1.0), thick = tone.a * (0.4 + 0.6 * face);
  // Beer's law: each layer of jelly takes its share, and what is left has the pure color.
  vec3 clear = pow(max(tone.rgb, 0.002), vec3(0.62 + 1.15 * thick));
  float through = 0.5 - 0.5 * dot(n, WINDOW), key = 0.5 - 0.5 * dot(n, uKeyDir);
  vec3 light = uWarm * (0.13 + 0.62 * through * through) + uLightKey * key * key * 0.4 + (uLightTop + uLightLow) * 0.2;
  light *= vLit;
  // The lamp in the body, seen through the jelly: how near does this look pass by it?
  vec3 to = uCore.xyz - vIn, by = cross(to, e);
  float lamp = exp(-dot(by, by) * 3.4) + 0.35 * exp(-dot(by, by) * 0.7);
  light += uCoreTint * uCore.w * lamp * smoothstep(0.36, 0.7, tone.a);
  vec3 c = clear * light;
  // A little of the light turns around right under the skin. That is what makes it milky and soft.
  c += tone.rgb * (0.05 + 0.12 * clamp(dot(n, WINDOW) * 0.5 + 0.5, 0.0, 1.0)) * (uWarm * vLit + uLightTop);
  c *= 1.0 + bubble * (0.55 + 0.35 * (1.0 - thick));
  c += max(bubble, 0.0) * max(bubble, 0.0) * 0.16 * light;
  // Sugar: rough white grains where dust would settle.
  float up = normalize(vInN).y, dust = uSugar * (1.0 - vBare) * smoothstep(0.62, 0.98, up + (look.b - 0.5) * 0.5 + (grain - 0.35) * 0.8);
  vec3 white = vec3(1.0, 0.84, 0.84) * (0.22 + 0.9 * grain) * (uWarm * 0.42 + uLightTop * 0.6 + uLightKey * 0.4 + clear * 0.3);
  // Wet skin mirrors the window, the water, and the glowing heart when there is one.
  vec3 r = reflect(-v, normalize(mix(calm, n, 0.35) + (look.b - 0.5) * vec3(0.05, 0.03, 0.0)));
  vec2 pane = vec2(dot(r, vec3(0.767, 0.0, 0.642)), dot(r, vec3(-0.449, -0.71, 0.537)));
  float shine = smoothstep(0.46, 0.16, abs(pane.x)) * smoothstep(0.32, 0.12, abs(pane.y)) * step(0.0, dot(r, WINDOW)) * uPane * 0.55;
  float edge = 1.0 - face, edge2 = edge * edge, fresnel = 0.05 + 0.75 * edge2 * edge2 * edge;
  vec3 wet = uWarm * shine * (0.55 + fresnel) + mix(uLow, uTop, r.y * 0.5 + 0.5) * fresnel;
  vec3 spot = uSpot.xyz - (cameraPosition - vView);
  float far = length(spot), gleam = max(dot(r, spot / far), 0.0);
  gleam *= gleam; gleam *= gleam; gleam *= gleam;
  wet += uSpotTint * uSpot.w * (gleam * 0.5 + gleam * gleam * 1.6) / (1.0 + far * far * 0.006);
  c = mix(c + wet * (1.0 - 0.8 * dust), white, dust * 0.86);
  // Light gathers at the rim of clear things.
  c += clear * uWarm * edge2 * edge * 0.42 * vLit;
  if (vSolid > 0.5) c = tone.rgb * (0.55 + 0.5 * clamp(dot(n, WINDOW), 0.0, 1.0)) * (uWarm * 0.8 + 0.25) + uWarm * shine * 1.1;
  c += vHot * vec3(1.5, 0.62, 0.12);
  c += uFlash * vec3(1.0, 0.62, 0.34) * (0.35 + 0.65 * edge);
  gl_FragColor = vec4(finish(mix(vHaze.rgb, c, max(vHaze.a, 0.0))), 1.0);
}`;function B(e={}){L??=de();let t=new O,n=new O(0,0,-20,0),r=new M(1,.42,.12),i=new M(1,.62,.24),a=new M(1,.86,.72),o={value:0},c=new E({uniforms:{...s,uInside:{value:L},uMap:{value:e.maps?new p:null},uRelief:{value:e.maps?new p:null},uCore:{value:t},uSpot:{value:n},uCoreTint:{value:r},uSpotTint:{value:i},uWarm:{value:a},uSugar:{value:e.sugar??0},uBubbles:{value:e.bubbles??.6},uPane:{value:e.pane??1},uAhead:o,uFlash:{value:0},...e.uniforms},defines:{...e.maps&&{MAPS:1},...e.near&&{NEAR:1}},vertexShader:R(e.vertex?.pars??``,e.vertex?.bend??``),fragmentShader:z,side:e.doubleSide?2:0});return Object.assign(c,{core:t,spot:n,coreTint:r,spotTint:i,warm:a,ahead:o})}var et=6,V=-5.2,tt=12.6,H=7.7,{sin:U,cos:W,PI:G,abs:K,exp:nt,hypot:rt}=Math,it=`
attribute vec4 aKind; // 0 the cave · 1 or -1 a wall above or below, and how far its skin lies from the edge · 2 a thread: how far along, and where it ends (y, z of it in position)
uniform vec4 uHeart; // where it is, and how it shines
uniform vec4 uPress; // height of the free space, how far the walls are, breath of the cave, squeeze
uniform float uSlide;`,at=`{
  vec3 p = position, n = normal;
  float kind = aKind.x;
  if (abs(kind) < 0.5) {
    p.z += uSlide;
    // It closes far ahead, breathes, and each beat of the heart runs along it as a soft wave.
    float shut = 1.0 - 0.62 * smoothstep(-24.0, -46.0, p.z) - 0.38 * smoothstep(-46.0, -50.9, p.z), wave = 1.0 + 0.022 * sin(p.z * 0.30 + uTime * 1.5) - uPress.z * 0.05 * exp(-abs(p.z - uHeart.z) * 0.05);
    p.xy = vec2(0.0, ${V.toFixed(1)}) + (p.xy - vec2(0.0, ${V.toFixed(1)})) * shut * wave;
    transformed = p; vIn = position * 0.22; vBare = 0.72;
    vLit = (0.30 + 0.85 * (1.0 - aTone.a) * (1.0 - aTone.a)) * (0.85 + 0.15 * sin(uTime * 0.7 + p.z * 0.2 + p.x * 0.3));
  } else if (kind < 1.5) {
    vNear = 1.0;
    float gone = uPress.y < 0.4 ? mix(9.5, 3.7, uPress.y / 0.4) : mix(3.7, 1.75, (uPress.y - 0.4) / 0.6);
    p.y = uPress.x + kind * (gone + aKind.y) + 0.12 * sin(p.x * 0.8 + uTime * 3.0) * (1.0 - uPress.y);
    transformed = p; vIn = vec3(p.x, kind * aKind.y, p.z) * 0.24;
    vLit = 0.62;
    // The edge toward the free space burns as a warning.
    vHot = (0.10 + 0.14 * sin(uTime * 9.0) * sin(uTime * 9.0)) * smoothstep(0.5, 0.0, aKind.y) * smoothstep(0.05, 0.4, uPress.y);
  } else {
    vNear = vBare = 1.0;
    float t = aKind.y;
    vec3 to = vec3(aKind.zw, uHeart.z - 16.0), way = normalize(to - uHeart.xyz);
    transformed = mix(uHeart.xyz + way * 0.9, to, t) + p + vec3(0.35, 0.5, 0.0) * sin(t * 3.1416) * sin(uTime * 1.7 + aKind.z + t * 5.0) * (0.5 + uHeart.w);
    vIn = p + vec3(0.0, 0.0, t * 3.0);
    // Light runs out along the threads with each beat.
    vLit = 0.7 + 2.2 * uHeart.w * exp(-t * 2.2);
  }
  vec3 to = uHeart.xyz - transformed;
  float far = dot(to, to);
  vLit += uHeart.w * (0.35 + 0.65 * max(dot(n, to * inversesqrt(far)), 0.0)) * 1.15 / (1.0 + far * 0.010);
  // Toward the eye it gets darker, so that the look is drawn along the cave to the heart.
  if (kind < 0.5 && kind > -0.5) vLit *= mix(1.0, 0.42, smoothstep(-13.0, 2.0, transformed.z)) * mix(1.0, 0.55, smoothstep(-3.5, 1.5, transformed.y));
  // Bright jelly keeps its color instead of turning white.
  vLit = 1.5 * (1.0 - exp(-vLit / 1.5));
}`;function ot(e,t){let n=K(e),r=K((t/6%1+1)%1-.5)*6,i=k(1.75,1.2,y(0,2.4,n)),a=y(2.65,2.05,n),o=Math.max(0,1-(r/i)**2)**1.3*a,s=nt(-((r/(i*1.4))**2))*a,c=nt(-((n/.34)**2)),l=y(2.2,2.75,n),u=.5+.5*W(e*26+.5*U(t*G*2/6));return[o*k(1.5,.8,n/2.6)+s*.35+c*.45+l*(.5+.32*u)-(1-s)*.45*(1-l),D(.13+.8*Math.max(o,s*.55,c*.8)+l*(.35+.35*u))]}function st(e,t){let[n,r]=ot(e,t),i=W(e),a=U(e),o=1/rt(a/tt,i/H)*(1+.1*U(2*e)**2)-n;return[a*o,V+i*o,t-2.2*(K(e)/2.2)**2,r]}var ct=[1,.21,.035],lt=[.98,.15,.17],ut=[.62,.035,.12],dt=[.34,.015,.12],q=(e,t,n)=>e.map((e,r)=>k(e,t[r],n));function en(e,t,n){let r=Math.round(10.5*n),i=e.p.length/3;for(let a=0;a<=r;a++)for(let r=0;r<=t;r++){let o=r/t*G*2-G,s=et-a/n*6,c=.05,l=st(o,s),u=st(o+c,s),d=st(o,s+c*4),f=[0,1,2].map(e=>u[e]-l[e]),p=[0,1,2].map(e=>d[e]-l[e]),m=[p[1]*f[2]-p[2]*f[1],p[2]*f[0]-p[0]*f[2],p[0]*f[1]-p[1]*f[0]],h=rt(...m);e.p.push(l[0],l[1],l[2]),e.n.push(...m.map(e=>-e/h));let g=y(1.5,2.7,K(o)),_=l[3];if(e.tone.push(...q(q(q(lt,ct,y(.5,1.7,K(o))),ut,y(.1,.62,_)),dt,g*.75),_),e.kind.push(0,0,0,0),a&&r){let n=i+a*(t+1)+r,s=n-t-1;o>1e-6?e.index.push(s-1,n-1,n,s-1,n,s):e.index.push(s-1,n-1,s,s,n-1,n)}}}function tn(e,t,n,r){let i=e.p.length/3,a=(e,t)=>{let n=Math.min(t,1-t)*2,r=1-Math.sqrt(Math.max(0,1-Math.max(0,1-n*3.2)**2));return r*3.4+.2*(1+W(e*.9+t*2))*(1-r)+.1*(1+U(t*17))*(1-r)},o=(e,t)=>{let n=k(-13,13,e),r=t;return[n,a(n,r),k(.9,-15,r)]};for(let a=0;a<=r+2;a++)for(let s=0;s<=n;s++){let c=a===0||a===r+2,l=D((a-1)/r),u=s/n,[d,f,p]=o(u,l),[m,h]=o(u+.01,l),[,g,_]=o(u,l+.01);e.p.push(d,0,p);let v=(h-f)/(m-d),y=(g-f)/(_-p),b=rt(v,1,y);if(c?e.n.push(0,0,a?-1:1):e.n.push(v/b,-t/b,y/b),e.tone.push(...q(lt,ct,.6),.5),e.kind.push(t,c?13:f,0,0),a&&s){let r=i+a*(n+1)+s,o=r-n-1;t<0?e.index.push(o-1,o,r-1,o,r,r-1):e.index.push(o-1,r-1,o,o,r-1,r)}}}function nn(e,t,n){for(let[r,i]of[[-9.5,.5],[8.8,1],[-10.5,-8.5],[10,-9.5],[.5,1.8]]){let a=e.p.length/3;for(let o=0;o<=n;o++)for(let s=0;s<=t;s++){let c=o/n,l=s/t*G*2,u=.16+.55*nt(-c*9)+.8*c**3;if(e.p.push(W(l)*u,U(l)*u,0),e.n.push(W(l),U(l),0),e.tone.push(...q(ut,ct,.5),.45),e.kind.push(2,c,r,i),o&&s){let n=a+o*(t+1)+s,r=n-t-1;e.index.push(r-1,r,n-1,r,n,n-1)}}}}function rn(e){let t={p:[],n:[],tone:[],kind:[],index:[]},[n,r]={low:[34,5],mid:[56,10],high:[68,11]}[e];en(t,n,r);let[i,a]=e===`low`?[20,9]:[36,18];tn(t,1,i,a),tn(t,-1,i,a),nn(t,e===`low`?5:9,e===`low`?8:18);let o=new A,s=(e,t,n)=>o.setAttribute(e,new ie(new Float32Array(t),n));return s(`position`,t.p,3),s(`normal`,t.n,3),s(`aTone`,t.tone,4),s(`aKind`,t.kind,4),o.setIndex(t.index),o}function an(){let e=new O(0,-5,-17,0),t=new O(-5,0,0,0),n={value:0},r=B({doubleSide:!0,near:!0,pane:.06,bubbles:.62,sugar:.6,vertex:{pars:it,bend:at},uniforms:{uHeart:{value:e},uPress:{value:t},uSlide:n}}),i=new d(new A,r);i.name=`cave`,i.frustumCulled=!1,i.renderOrder=-1;let a=null;return{mesh:i,look:r,heart:e,press:t,slide:n,setTier(e){e!==a&&(a=e,i.geometry.dispose(),i.geometry=rn(e))},dispose(){i.geometry.dispose(),r.dispose()}}}var on={hold:1,eye:2,lid:3,fin:4},J={y:-.2,z:.95},sn=`
attribute vec4 aRig; // kind, and the place where the part is fixed. The skin: above or below the mouth, how deep in it
uniform vec4 uMouth; // open, pointed, cheeks, blown up
uniform vec4 uSwim; // beat, size of the beat, curl to the side, fins
uniform vec4 uFace; // lid, tilt, look x, look y
uniform float uWobble;
const vec3 LOOK = vec3(0.5028, 0.0201, 0.8648);
vec3 aroundIt(vec3 v, vec3 axis, float a) { float c = cos(a), s = sin(a); return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c); }
float smileAt(float x) { return -0.23 + 0.3 * pow(abs(x) / 0.8, 2.2); }
/** Where a point of the calm body goes. side: 1 above the mouth, -1 below it, 0 not of the head. deep: 0 at the lips to 1 at the end of the throat. */
vec3 skinAt(vec3 p, float side, float deep) {
  vec3 q = p;
  float dy = p.y - smileAt(p.x), ex = sqrt(max(1.0 - p.x * p.x / 0.74, 0.0)), front = smoothstep(-0.55, 0.5, p.z);
  if (side != 0.0) {
    // Open, the smile becomes a round hole: its corners sink and come together.
    q.y -= uMouth.x * 0.26 * pow(min(abs(p.x) / 0.8, 1.1), 2.2) * front * exp(-dy * dy * 5.0);
    float near = side > 0.0 ? exp(-dy * dy * 4.5) : exp(-dy * dy * 1.1);
    q.y += uMouth.x * near * ex * front * (side > 0.0 ? 0.46 : -0.62) * (1.0 - 0.85 * deep);
    q.z += uMouth.x * near * ex * front * (side > 0.0 ? 0.05 : -0.10);
    q.x *= 1.0 - 0.14 * uMouth.x * exp(-dy * dy * 5.0) * front;
    // For spitting, the lips come together to a tube.
    float lips = exp(-dy * dy * 14.0) * front * uMouth.y;
    q.x *= 1.0 - 0.76 * lips;
    q.y = mix(q.y, -0.2 + dy + side * 0.10 * ex, lips * 0.85);
    q.z += lips * 0.20 + uMouth.y * exp(-dy * dy * 60.0) * front * 0.75 * p.x * p.x; // the corners come forward too, but not the eyes above them
    vec3 cheek = vec3(abs(p.x), p.yz) - vec3(0.74, -0.16, 0.42);
    q += normalize(p + vec3(0.0, 0.05, 0.25)) * 0.36 * uMouth.z * exp(-dot(cheek, cheek) * 4.5);
  }
  vec3 mid = vec3(0.0, -0.05, -0.35), out_ = q - mid;
  float far = length(out_);
  q = mix(q, mid + out_ / max(far, 0.01) * 1.32, uMouth.w * 0.62 * smoothstep(-2.6, -1.0, p.z));
  q += normalize(p + 1e-3) * uWobble * 0.07 * sin(p.z * 7.0 + p.y * 6.0 - uSwim.x * 9.0) * smoothstep(-2.4, -0.4, p.z);
  // The beat runs back through the body and grows toward the flukes.
  float b = max(-0.35 - p.z, 0.0);
  q.y += uSwim.y * b * b * 0.10 * sin(uSwim.x - b * 1.05) + 0.02 * b * b;
  q.x += uSwim.z * b * b * 0.125;
  q.z += abs(uSwim.z) * b * b * 0.03;
  return q;
}`,cn=`{
  float kind = floor(aRig.x * 16.0 + 0.5);
  vec3 p = position, n = objectNormal;
  if (kind < 0.5) {
    float side = p.z > -0.55 ? sign(aRig.y) : 0.0;
    float deep = clamp(aRig.z * 1.3, 0.0, 1.0);
    vec3 a = normalize(cross(n, abs(n.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), c = cross(n, a);
    vec3 at = skinAt(p, side, deep), one = skinAt(p + a * 0.02, side, deep) - at, two = skinAt(p + c * 0.02, side, deep) - at;
    transformed = at;
    vec3 now = cross(one, two);
    if (dot(now, now) > 1e-12) objectNormal = normalize(now);
    // Down in the mouth it glows: this is where the way leads.
    float within = smoothstep(0.0, 0.12, aRig.z);
    vec3 cheek = vec3(abs(p.x), p.yz) - vec3(0.74, -0.16, 0.42);
    // Before it spits, the juice shines in its cheeks and behind its lips.
    vLit = mix(1.0 + 0.9 * uMouth.z * exp(-dot(cheek, cheek) * 5.0), 0.12 + (1.6 * uMouth.x + 1.4 * uMouth.y * uMouth.z) * deep * deep, within);
    vBare = max(within, smoothstep(0.35, 0.0, abs(p.y - smileAt(p.x))) * smoothstep(0.3, 0.7, p.z));
  } else {
    vec3 at = aRig.yzw * 4.0, o = p - at;
    float side = p.x < 0.0 ? -1.0 : 1.0;
    // The file mirrors the corners but not the place.
    at.x = abs(at.x) * side; o = p - at;
    if (kind > ${on.fin}.0 - 0.5) {
      float a = uSwim.w * (0.65 + 0.35 * dot(o, o)) * side, sweep = 0.16 * sin(uSwim.x * 0.5 + 1.0) * side;
      o = aroundIt(aroundIt(o, vec3(0.0, 0.0, 1.0), a), vec3(0.0, 1.0, 0.0), sweep); n = aroundIt(aroundIt(n, vec3(0.0, 0.0, 1.0), a), vec3(0.0, 1.0, 0.0), sweep);
    } else {
      vBare = 1.0;
      vec3 look = LOOK * vec3(side, 1.0, 1.0);
      if (kind > ${on.lid}.0 - 0.5) {
        vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
        o = aroundIt(aroundIt(o, across, uFace.x), look, uFace.y * side); n = aroundIt(aroundIt(n, across, uFace.x), look, uFace.y * side);
      } else if (kind > ${on.eye}.0 - 0.5) {
        vSolid = 1.0;
        o = aroundIt(aroundIt(o, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w); n = aroundIt(aroundIt(n, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
      }
    }
    transformed = skinAt(at, 1.0, 0.0) + o;
    objectNormal = n;
  }
}`;function ln(e){let t=e.attributes.color;t&&(e.deleteAttribute(`color`),e.setAttribute(`aRig`,new ie(Float32Array.from({length:t.count*4},(e,n)=>t.getComponent(n>>2,n&3)),4)))}function un(){let e=new O,t=new O,n=new O,r={value:0},i={value:0},o=B({maps:!0,sugar:.9,bubbles:.55,vertex:{pars:sn,bend:cn},uniforms:{uMouth:{value:e},uSwim:{value:t},uFace:{value:n},uWobble:r,uFlash:i}}),s=new d(new A,o);s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.name=`whale`;let c=!1;return{mesh:s,look:o,mouth:e,swim:t,face:n,wobble:r,flash:i,async load(){let{near:e,maps:t}=(await a(`boss-gummywhale`)).part(`boss-gummywhale`);ln(e),s.geometry=e,o.uniforms.uMap.value=t.map,o.uniforms.uRelief.value=t.relief,c=!0},ready:()=>c&&u(o),dispose(){o.dispose()}}}var dn=`
attribute vec4 aRig; // x: over 0 for the shell
uniform vec4 uBeat; // open, swelling, light of the core, light in the seam
vec3 swing(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(v.x * c + v.z * s, v.y, v.z * c - v.x * s); }`,er=`{
  float side = position.x < 0.0 ? -1.0 : 1.0;
  if (aRig.x > 0.03) {
    vec3 hinge = vec3(0.0, 0.0, -0.42);
    float a = uBeat.x * 1.32 * side;
    transformed = hinge + swing(position * (1.0 + 0.06 * uBeat.y) - hinge, a) + vec3(side * 0.34, 0.0, -0.10) * uBeat.x - vec3(side * 0.03 * (1.0 - uBeat.x), 0.0, 0.0);
    objectNormal = swing(normal, a);
    // The hollow side is lit by the core. The outside stays dark.
    float inner = smoothstep(0.4, 0.9, -normal.x * side);
    vLit = mix(0.42 + 0.35 * uBeat.y, 0.8 + 2.2 * uBeat.z, inner) + uBeat.w * 1.6 * smoothstep(0.10, 0.0, abs(position.x));
    vBare = max(inner, 0.35);
  } else {
    transformed = position * (0.35 + 0.82 * uBeat.x + 0.05 * uBeat.y);
    vLit = 0.7 + 3.6 * uBeat.z;
    vHot = 0.22 * uBeat.z * smoothstep(0.75, 0.1, length(position.xy));
    vBare = 1.0;
  }
}`;function tr(){let e=new O,t={value:0},n=B({maps:!0,sugar:.75,bubbles:.7,vertex:{pars:dn,bend:er},uniforms:{uBeat:{value:e},uFlash:t}}),r=new d(new A,n);r.frustumCulled=!1,r.name=`heart`;let i=!1;return{mesh:r,look:n,beat:e,flash:t,async load(){let{near:e,maps:t}=(await a(`boss-gummywhale-heart`)).part(`boss-gummywhale-heart`);ln(e),r.geometry=e,n.uniforms.uMap.value=t.map,n.uniforms.uRelief.value=t.relief,i=!0},ready:()=>i&&u(n),dispose(){n.dispose()}}}var Y=(e,t)=>new M(e).multiplyScalar(t),nr=[[T.top,Y(0xff7a9a,.52),Y(0xff9a4a,.66)],[T.mid,Y(0xf0609a,.44),Y(0xff8468,.54)],[T.low,Y(0xa83c78,.48),Y(0xc84a64,.48)],[T.sunGlow,Y(0,0),Y(0,0)],[T.lightTop,Y(0xffb4b4,.72),Y(0xffc890,.72)],[T.lightLow,Y(0xe070a0,.46),Y(0xe85a48,.46)],[T.lightKey,Y(0xffc8a4,.62),Y(0xffd8a0,.95)],[T.shadeTint,Y(4852282,.26),Y(5903392,.2)],[T.shineTint,Y(0xfff0ea,1),Y(0xfff2dc,1)]],rr=new M;function ir(e,t){if(!(e<=0)){for(let[n,r,i]of nr)n.value.lerp(rr.lerpColors(r,i,t),e);T.fog.value.x=k(T.fog.value.x,.0205,e)+.62*e*(1-e),T.curve.value.set(k(T.curve.value.x,1.02,e),k(T.curve.value.y,.36,e),k(T.curve.value.z,1.04,e),k(T.curve.value.w,.28,e)),T.caustics.value*=1-e,T.pools.value*=1-e,T.spill.value.set(k(T.spill.value.x,.42,e),k(T.spill.value.y,.74,e)),T.lamp.value.w*=1-.75*e}}var{sin:X,cos:Z,exp:Q}=Math,$=5,ar=2,or=24,sr=1.75,cr=P(0xff5a6a),lr=P(0xffb050),ur={lid:.42,tilt:.12,fins:.18,beat:1.5},dr={arrive:{lid:.62,tilt:.05,fins:.3,beat:2.2},squirtUp:{lid:.3,tilt:.75,fins:.1,beat:1.2},squirt:{lid:.72,tilt:.5,fins:.35,beat:3.4},suckIn:{lid:-.42,tilt:-.2,fins:.42,beat:4},swallow:{lid:-.2,tilt:.4,fins:.4,beat:4},burp:{lid:.9,tilt:-.5,fins:.5,beat:3},dizzy:{lid:.35,tilt:-.8,fins:.15,beat:1.2},leave:{lid:-.5,tilt:-.9,fins:.75,beat:11},dive:{lid:.6,tilt:-.3,fins:.4,beat:4}};function ei(){let a=new i,s=un(),c=tr(),l=an(),u=b(),d=new m(u,256,4),p=new ce(150),h=t(new _(1,2).deleteAttribute(`uv`).deleteAttribute(`normal`)),g=h.attributes.position.count;h.setAttribute(`normal`,h.attributes.position.clone()),h.setAttribute(`aTone`,new ie(Float32Array.from({length:g*4},(e,t)=>[1,.17,.03,.6][t%4]),4));let v=B({bubbles:.3,vertex:{bend:`vLit = 1.05; vBare = 1.0; transformed *= 1.0 + 0.09 * sin(position.y * 3.0 + uTime * 17.0 + instanceMatrix[3].x * 3.0);`}});v.core.set(0,0,0,.4);let x=new oe(h,v,or);x.instanceMatrix.setUsage(r),x.frustumCulled=!1,x.count=0,a.name=`gummywhale`,a.add(l.mesh,s.mesh,c.mesh,x,d.mesh);let w=new o,T=new ue(0,0,0,`YXZ`),E=new te,O=new te,A=null,M=0,P=0,I=0,de=0,L=0,R=0,z=0,et=.5,V=0,tt=0,H=0,U=0,W=$;function G(e,t){return M=(e.data[0]??0)>.5?1:e.act===`swallow`?y(.02,.92,e.actT)**1.5:Math.max(0,M-t/.62),e.act===`swallow`?M:M*M*(3-2*M)}function K(t,n,r){let{dt:i,time:a}=n,{act:o,actT:c,actLong:l,data:u}=t,d=dr[o]??ur,f=t.hurtT<.35,p=d===ur||o===`arrive`?Math.max(0,X(a*1.3)-.985)*60:0;s.face.x=e(s.face.x,f?1:Math.min(1,d.lid+p),9,i),s.face.y=e(s.face.y,d.tilt*.42,8,i);let m=o===`dizzy`;s.face.z=e(s.face.z,m?.5*Z(a*7):D((n.x-t.x)*.05,-.35,.35),8,i),s.face.w=e(s.face.w,m?.4*X(a*7):D((t.y-n.y)*.06,-.25,.3),8,i),de+=i*d.beat;let h=o===`squirtUp`?y(0,.9,c/l):o===`squirt`?.8*Q(-c*3.2):o===`leave`?.7:o===`burp`?.8*Q(-Math.max(0,c-.4)*4):0;L=e(L,h,14,i),R=e(R,o===`squirtUp`||o===`squirt`?1:o===`leave`?.7:0,9,i),z=e(z,o===`leave`?1:o===`dizzy`?.12:0,o===`leave`?2.4:5,i),et=e(et,o===`leave`||o===`suckIn`||o===`swallow`?0:.62*X(a*.42+.9),1.6,i);let g=o===`squirt`?.7*Q(-c*4):0;s.mouth.set(Math.max(D((u[1]??0)*(1-R*.85)),r)+g,R,L*(1+.05*X(a*23)),z),s.swim.set(de,k(.55,1,d.fins),et,.1+d.fins*X(de*.8)),s.wobble.value=P,s.look.warm.setRGB(1,.86,.72).multiplyScalar(1-.6*y(.5,.84,r));let _=Math.max(0,X(a*2.6))**6;s.look.core.set(0,-.1,-.05,.3+.3*_+.25*(u[1]??0)*(1-R)+.3*L),s.flash.value=.5*Q(-t.hurtT*9);let v=o===`squirtUp`&&!n.reduced?.1*y(.4,1,c/l):0,b=t.x+(t.vx??0)*n.lead+v*X(a*53),x=t.y+(t.vy??0)*n.lead+.16*X(a*.9)-2.4*z,S=n.z-t.z-(t.vz??0)*n.lead,{position:C}=n.camera;W=$*k(1,2.1,r),b=k(b,C.x,r),x=k(x,C.y-(J.y-.12)*W,r),S=k(S,C.z+1.5-J.z*W*.3,r*r);let O=o===`squirt`?-1.1*Q(-c*4):o===`suckIn`?.8*y(0,1,c):o===`burp`?-1.5*Q(-Math.max(0,c-.5)*3):0,ee=o===`squirtUp`?.14*y(0,1,c):o===`squirt`?-.1*Q(-c*3):o===`suckIn`?-.1:o===`arrive`?-.35*(1-y(.4,1,c/l)):0,te=o===`leave`?c*5.5:m?.22*X(a*2.6):.05*X(a*.7);T.set(t.pitch+ee*(1-r),t.yaw+(1-r)*(.2*X(a*.37)+(o===`leave`?.6*X(c*9):0)),te);let A=o===`leave`?1-.55*y(.6,3.4,c):1,j=.014*X(a*1.4);w.makeRotationFromEuler(T),s.mesh.matrix.makeScale(W*A*(1-P*.35),W*A*(1+P*.6+j),W*A*(1-P*.3)).premultiply(w).setPosition(b,x,S+O),s.mesh.matrixWorldNeedsUpdate=!0,E.set(0,J.y-.1*s.mouth.x,J.z).applyMatrix4(s.mesh.matrix)}function nt(t,r){let{time:i,dt:a}=r,o=t.data[2]??0,s=t.x+(t.vx??0)*r.lead,u=t.y+(t.vy??0)*r.lead,p=r.z-t.z-(t.vz??0)*r.lead,m=y(.42,.72,o);U=e(U,m,m>U?16:11,a);let h=y(0,.4,o)*(1-m),g=.5+.5*X(i*9),_=Q(-t.hurtT*8),b=t.act===`juiceUp`?y(0,1,t.actT/t.actLong):t.act===`juice`?Q(-t.actT*3):0;c.beat.set(U,h+b*(.8+.5*g)+1.5*P,U*(.92+.12*g),Math.max(.1,h,b)*(1-U)),c.flash.value=.85*_;let x=ar*(1+.1*h+.06*U+P*.5+.16*_),S=H*.22*X(i*60);c.mesh.position.set(s+S,u,p-1.4*_*(1-_)*2),c.mesh.rotation.set(.05*X(i*1.1),.1*X(i*.8),.07*X(i*1.3)+.2*P),c.mesh.scale.set(x*(1-P*.3),x,x),l.heart.set(s,u,p,.07+.93*U+.4*_+.25*b),l.look.spot.set(s,u,p+1,.22+.55*U),l.look.warm.setRGB(1,.8,.66).multiplyScalar(.62+.38*U),v.spot.set(s,u,p,U);let w=Math.max(h,b)*(1-U);if(C.add(s,u,p-1.6,4.6+.8*U,0xffa040,.85*U+.2*w),C.add(s,u,p-2,9,0xff7030,.34*U+.05),n.add(s,u,p,26,0xffa860,.25+1.5*U),!(U<.3||t.act!==`heart`))for(let e=0;e<2;e++){let t=(i*1.1+e/2)%1,n=d.start(N.ring,s,u,p+1.4,3.1-1.7*t);n.t=t,n.light=.35,n.near=1.2,f(d,ae,U*.85*y(0,.3,t)*y(1,.8,t)),d.put()}}function rt(e,t){let{data:n,act:r,actT:i,actLong:a}=e,o=n[4]??0,s=n[3]??0;if(l.press.set(s,D(o),U,0),o<.04)return;let c=r===`pressUp`,u=c?y(0,1,i/a):1,p=y(.04,.3,o);for(let e of[-1,1])for(let n=0;n<2;n++){let r=d.start(N.streak,t.x*.6,s+e*(1.85+n*.12),.2-n*2.5,n?.1:.06);r.wayX=9,r.near=.6,r.light=.4,f(d,j,p*(.45+.5*u)*(n?.35:1)),d.put()}for(let e=0;e<22;e++){let n=(t.time*.8+e*.618)%1,r=(e*.381%1-.5)*15,i=(e*.727%1-.5)*2.7,a=d.start(e%3?N.streak:N.bubble,r,s+i,k(-20,2,n),e%3?.035:.12);e%3&&(a.wayZ=.9,a.wayX=.001,a.light=.7),f(d,e%3?lr:F,p*.75*y(0,.2,n)*y(1,.85,n)),d.put()}if(c&&Math.abs(t.y-s)>sr){let e=Math.sign(s-t.y);for(let n=0;n<4;n++){let r=(t.time*1.3+n/4)%1,i=d.start(N.streak,t.x+(n%2?.7:-.7),t.y+e*k(.6,Math.abs(t.y-s),r),0,.07);i.wayY=e*.42,i.wayX=.001,i.light=.6,i.near=.8,f(d,F,.8*y(0,.25,r)*y(1,.75,r)),d.put()}}}function it(e,t){for(let n=0;n<26;n++){let r=(e.time*.13*(.7+n*.37%1*.6)+n*.618)%1,i=n*2.4,a=3+n*.77%1*7,o=k(-38,3,r);d.start(N.bubble,Z(i)*a*1.2,-5.2+X(i)*a*.62+.4*X(e.time+n),o,.07+.22*(n*.53%1)**2),f(d,n%4?lr:F,.8*t*y(0,.2,r)*y(1,.9,r)),d.put()}}function at(e,t){let n=s.mouth.x*(1-R),{time:r}=t;if(!(n<.2||e.act!==`suckIn`&&e.act!==`swallow`)){for(let e=0;e<46;e++){let i=(r*.85+e*.618)%1,a=(1-i)**1.7,o=e*2.4+i*1.6,s=(1.5+e%5*1.5)*a*1.5+.8,c=e%3==0,l=E.x+Z(o)*s,u=E.y+X(o)*s*.8,p=E.z+(t.camera.position.z-3-E.z)*a-1,m=d.start(c?N.bubble:N.streak,l,Math.min(u,-.2),p,c?.13+.12*(e*.37%1):.05);c||(m.wayX=-Z(o)*s*.22,m.wayY=-X(o)*s*.18,m.wayZ=-2.4*a-.4,m.light=.6),f(d,e%4?re:cr,n*y(0,.25,i)*y(1,.85,i)),d.put()}C.add(E.x,E.y,E.z-1,.75*W*n,0xff6a34,.42*n)}}function ot(e){let{swim:t,lead:n,time:r}=e,{me:i}=t,a=0;for(let o of t.bubbles){if(!o.foe||o.skin!==`juice`||a>=or)continue;let t=o.x+o.vx*n,s=o.y+o.vy*n,c=e.z-o.z-o.vz*n,l=o.r*1.12*Math.min(1,.3+o.age*4)*y(2.6,.6,c);if(l<.02)continue;T.set(r*2+o.id,o.id,r*1.5),x.setMatrixAt(a++,w.makeRotationFromEuler(T).scale(O.setScalar(l)).setPosition(t,s,c)),C.add(t,s,c,1.05,0xff5a1e,.5);for(let e=1;e<4;e++){let n=d.start(N.dot,t-o.vx*.035*e,s-o.vy*.035*e+.05*X(r*20+e+o.id),c-.62*e,l*(.85-.18*e));n.light=.5,f(d,j,.6-.14*e),d.put()}let u=(o.z-i.z)/Math.max(i.speed-o.vz,1);if(u<.03)continue;let p=y(1.5,.35,u),m=d.start(N.ring,o.x+o.vx*u,o.y+o.vy*u,0,1-.4*p);m.t=.75,f(d,j,.25+.7*p),d.put()}x.count=a,x.visible=a>0,a&&(x.instanceMatrix.needsUpdate=!0)}function st(e,t,n){let{act:r,actT:i,actLong:a}=e,o=t.z-e.z;if(e.tell&&r===`squirtUp`&&ee(d,E.x,E.y,E.z+.5,3.4,y(0,1,i/a),y(0,.2,i),.1*X(t.time*2)),e.tell&&r===`juiceUp`&&ee(d,e.x,e.y,o+1,2.3,y(0,1,i/a),y(0,.2,i),.1*X(t.time*2)),r===`dizzy`&&!n)for(let n=0;n<6;n++){let r=n*1.047+t.time*3.2,s=d.start(N.star,e.x+4.6*Z(r),Math.min(e.y+3.6,-1.2)+.7*X(r),o+3.5+3.2*X(r),.62);s.turn=t.time*2+n,s.near=.8,s.light=.5,f(d,ae,y(0,.2,i)*y(a,a-.3,i)),d.put()}}function ct(e,t,n){if(n)return;let r=e.act===`leave`,i=e.act===`arrive`;for(V+=t.dt*(r?70:i?60:3);V>1;--V){let n=p.random(.1,r?.42:i?.4:.24),a=i?$:.4,o=p.add(N.bubble,(r?E.x:e.x)+p.random(-a,a),r?E.y:e.y+(i?p.random(-4,2):$*.85),r?t.z-E.z:e.z+p.random(-1,1),p.random(.7,1.5),n,n*1.4,re,.95);o.lift=2.4,o.drag=1.4,o.vz=(e.vz??0)-(r?10:0),o.vx=p.random(-1,1)*(r?3:.5),o.vy=i?(e.vy??0)*.5:p.random(0,1.4)}}return{group:a,async prepare(){},async load(){await Promise.all([s.load(),c.load()])},update(e,t){A!==e&&(A=e,M=P=I=L=R=z=H=U=0,p.clear());let{data:n}=e,r=D(n[0]??0),i=r>.5;d.begin(),function(e){I+=(-P*150-I*5.5)*e,P=D(P+I*e,-.35,.35),H=Math.max(0,H-e*2.4)}(Math.min(t.dt,.033));let a=G(e,t.dt),o=i||a>.6;K(e,t,a),s.mesh.visible=!i&&a<.84&&s.ready(),l.mesh.visible=o,l.look.depthWrite=i,c.mesh.visible=i&&c.ready(),S.on=o,i?(tt=(tt+t.swim.me.speed*.4*t.dt)%6,l.slide.value=tt,nt(e,t),rt(e,t),it(t,y(.6,1,r))):at(e,t);let u=i?r:Math.max(r,.5*y(.25,.62,a));ir(u,Math.max(i?U:0,4*u*(1-u))),s.look.ahead.value=y(.1,.4,a),t.dt>0&&ct(e,t,i),st(e,t,i),ot(t),p.update(t,d,d),d.end()},event(e,t){let n=t.swim.boss,r=(n.data[0]??0)>.5;if(e.type===`bossHurt`&&(I-=4.2,se(p,e.x,e.y,e.z-1.2,.8,4.2,.55,ae),le(p,e.x,e.y,e.z-1.2,12,9,.34,lr),ne(p,e.x,e.y,e.z-1,8,6,.24,.6)),e.type===`bounce`&&e.by!==`swimmer`&&(I+=r?.7:1.3,r&&(H=1)),e.type===`bossAct`&&(I+={squirt:-4.5,juice:-4,suckIn:2,belly:3,burp:-5}[e.act]??.8,e.act===`burp`&&(ne(p,t.x,t.y,n.z-8,26,11,.36,3),se(p,t.x,t.y,t.z+9,1,8,.7,F,.7,.35)),e.act===`squirt`||e.act===`juice`)&&se(p,n.x,r?n.y:n.y+J.y*$,n.z-(r?1.5:5.5),.6,3.6,.45,j),e.type===`bossStage`||e.type===`bossOut`){I-=6;for(let[e,t,r]of[[9,ae,0],[6,F,.12]])se(p,n.x,n.y,n.z-3,1.5,e,.8,t,1,r);le(p,n.x,n.y,n.z-3,18,14,.6,lr,.9),ne(p,n.x,n.y,n.z-2,24,10,.34,2)}},setTier(e){p.plenty=e===`low`?.5:1,l.setTier(e)},dispose(){s.dispose(),c.dispose(),l.dispose(),d.dispose(),u.dispose(),x.dispose(),h.dispose(),v.dispose()}}}export{ei as createGummywhale};