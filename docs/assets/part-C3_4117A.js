import{B as e,Bt as t,D as n,Et as r,F as i,H as a,Ht as o,I as s,J as c,Kt as l,Mt as u,N as d,Nt as f,O as p,P as m,Pt as h,Q as g,R as _,St as ee,Tt as v,U as y,V as b,W as x,Wt as S,X as C,Y as w,Z as T,at as E,bt as te,ct as ne,dt as D,ft as re,ht as O,jt as ie,kt as ae,mt as oe,nt as se,ot as ce,pt as k,q as le,qt as A,rt as ue,st as de,vt as j,xt as et,z as tt,zt as M}from"./scene-RU34qvNi.js";var N=256;function nt(){let e=new Uint8Array(N*N*4).fill(128),r=n(41),i=Math.PI*2,a=(t,n,r,i)=>{let a=((n%N+N)%N*N+(t%N+N)%N)*4+r;e[a]=Math.max(0,Math.min(255,i))},o=(t,n,r)=>e[((n%N+N)%N*N+(t%N+N)%N)*4+r];for(let e=0;e<N;e++)for(let t=0;t<N;t++){let n=t/N*i,r=e/N*i;a(t,e,1,40),a(t,e,2,128+50*Math.sin(n*2+1.3*Math.sin(r*3))+44*Math.sin(r*3+1.7*Math.sin(n*2+1))+22*Math.sin(n*5-r*4))}for(let e=0;e<3e3;e++){let e=Math.floor(r()*N),t=Math.floor(r()*N),n=110+145*r()*r(),o=r()*i,s=1.1+r()*1.1;for(let r=-2;r<=2;r++)for(let i=-2;i<=2;i++)Math.max(Math.abs(i*Math.cos(o)+r*Math.sin(o)),Math.abs(r*Math.cos(o)-i*Math.sin(o)))<s&&a(e+i,t+r,1,n*(.75+.25*Math.sign(i*Math.cos(o)+.1)))}for(let e=0;e<70;e++){let e=r()*N,t=r()*N,n=1.6+7*r()**3.2,i=Math.ceil(n+1);for(let r=-i;r<=i;r++)for(let s=-i;s<=i;s++){let i=Math.floor(e)+s,c=Math.floor(t)+r,l=(i-e)/n,u=(c-t)/n,d=Math.hypot(l,u);if(d>1.1)continue;let f=-90*Math.exp(-(((d-.92)/.14)**2)),p=125*Math.max(0,1-Math.hypot(l-.18,u+.3)/.75)**1.4,m=127*Math.max(0,1-Math.hypot(l+.36,u-.4)/.24);a(i,c,0,o(i,c,0)+(f+p+m)*Math.min(1,(1.1-d)*5))}}let s=new te(e,N,N,M);return s.wrapS=s.wrapT=t,s.magFilter=ie,s.minFilter=u,s.generateMipmaps=!0,s.anisotropy=2,s.needsUpdate=!0,s}var P=null,F=(t,n)=>`${e}
attribute vec4 aTone;
uniform float uAhead;
varying vec3 vN, vView, vIn, vEye, vInN;
varying vec4 vHaze, vTone;
varying float vLit, vSolid, vBare, vHot, vNear;
#ifdef MAPS
  varying vec2 vUv;
#endif
${t}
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
  ${n}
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
}`,I=`${e}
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
}`;function L(e={}){P??=nt();let t=new A,n=new A(0,0,-20,0),r=new j(1,.42,.12),i=new j(1,.62,.24),a=new j(1,.86,.72),s={value:0},c=new o({uniforms:{...y,uInside:{value:P},uMap:{value:e.maps?new S:null},uRelief:{value:e.maps?new S:null},uCore:{value:t},uSpot:{value:n},uCoreTint:{value:r},uSpotTint:{value:i},uWarm:{value:a},uSugar:{value:e.sugar??0},uBubbles:{value:e.bubbles??.6},uPane:{value:e.pane??1},uAhead:s,uFlash:{value:0},...e.uniforms},defines:{...e.maps&&{MAPS:1},...e.near&&{NEAR:1}},vertexShader:F(e.vertex?.pars??``,e.vertex?.bend??``),fragmentShader:I,side:e.doubleSide?2:0});return Object.assign(c,{core:t,spot:n,coreTint:r,spotTint:i,warm:a,ahead:s})}var R=6,z=-5.2,B=12.6,V=7.7,{sin:H,cos:U,PI:W,abs:G,exp:rt,hypot:it}=Math,at=`
attribute vec4 aKind; // 0 the cave · 1 or -1 a wall above or below, and how far its skin lies from the edge · 2 a thread: how far along, and where it ends (y, z of it in position)
uniform vec4 uHeart; // where it is, and how it shines
uniform vec4 uPress; // height of the free space, how far the walls are, breath of the cave, squeeze
uniform float uSlide;`,ot=`{
  vec3 p = position, n = normal;
  float kind = aKind.x;
  if (abs(kind) < 0.5) {
    p.z += uSlide;
    // It closes far ahead, breathes, and each beat of the heart runs along it as a soft wave.
    float shut = 1.0 - 0.62 * smoothstep(-24.0, -46.0, p.z) - 0.38 * smoothstep(-46.0, -50.9, p.z), wave = 1.0 + 0.022 * sin(p.z * 0.30 + uTime * 1.5) - uPress.z * 0.05 * exp(-abs(p.z - uHeart.z) * 0.05);
    p.xy = vec2(0.0, ${z.toFixed(1)}) + (p.xy - vec2(0.0, ${z.toFixed(1)})) * shut * wave;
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
}`;function st(e,t){let n=G(e),r=G((t/6%1+1)%1-.5)*6,i=w(1.75,1.2,C(0,2.4,n)),a=C(2.65,2.05,n),o=Math.max(0,1-(r/i)**2)**1.3*a,s=rt(-((r/(i*1.4))**2))*a,l=rt(-((n/.34)**2)),u=C(2.2,2.75,n),d=.5+.5*U(e*26+.5*H(t*W*2/6));return[o*w(1.5,.8,n/2.6)+s*.35+l*.45+u*(.5+.32*d)-(1-s)*.45*(1-u),c(.13+.8*Math.max(o,s*.55,l*.8)+u*(.35+.35*d))]}function ct(e,t){let[n,r]=st(e,t),i=U(e),a=H(e),o=1/it(a/B,i/V)*(1+.1*H(2*e)**2)-n;return[a*o,z+i*o,t-2.2*(G(e)/2.2)**2,r]}var lt=[1,.21,.035],ut=[.98,.15,.17],dt=[.62,.035,.12],en=[.34,.015,.12],K=(e,t,n)=>e.map((e,r)=>w(e,t[r],n));function tn(e,t,n){let r=Math.round(10.5*n),i=e.p.length/3;for(let a=0;a<=r;a++)for(let r=0;r<=t;r++){let o=r/t*W*2-W,s=R-a/n*6,c=.05,l=ct(o,s),u=ct(o+c,s),d=ct(o,s+c*4),f=[0,1,2].map(e=>u[e]-l[e]),p=[0,1,2].map(e=>d[e]-l[e]),m=[p[1]*f[2]-p[2]*f[1],p[2]*f[0]-p[0]*f[2],p[0]*f[1]-p[1]*f[0]],h=it(...m);e.p.push(l[0],l[1],l[2]),e.n.push(...m.map(e=>-e/h));let g=C(1.5,2.7,G(o)),_=l[3];if(e.tone.push(...K(K(K(ut,lt,C(.5,1.7,G(o))),dt,C(.1,.62,_)),en,g*.75),_),e.kind.push(0,0,0,0),a&&r){let n=i+a*(t+1)+r,s=n-t-1;o>1e-6?e.index.push(s-1,n-1,n,s-1,n,s):e.index.push(s-1,n-1,s,s,n-1,n)}}}function nn(e,t,n,r){let i=e.p.length/3,a=(e,t)=>{let n=Math.min(t,1-t)*2,r=1-Math.sqrt(Math.max(0,1-Math.max(0,1-n*3.2)**2));return r*3.4+.2*(1+U(e*.9+t*2))*(1-r)+.1*(1+H(t*17))*(1-r)},o=(e,t)=>{let n=w(-13,13,e),r=t;return[n,a(n,r),w(.9,-15,r)]};for(let a=0;a<=r+2;a++)for(let s=0;s<=n;s++){let l=a===0||a===r+2,u=c((a-1)/r),d=s/n,[f,p,m]=o(d,u),[h,g]=o(d+.01,u),[,_,ee]=o(d,u+.01);e.p.push(f,0,m);let v=(g-p)/(h-f),y=(_-p)/(ee-m),b=it(v,1,y);if(l?e.n.push(0,0,a?-1:1):e.n.push(v/b,-t/b,y/b),e.tone.push(...K(ut,lt,.6),.5),e.kind.push(t,l?13:p,0,0),a&&s){let r=i+a*(n+1)+s,o=r-n-1;t<0?e.index.push(o-1,o,r-1,o,r,r-1):e.index.push(o-1,r-1,o,o,r-1,r)}}}function rn(e,t,n){for(let[r,i]of[[-9.5,.5],[8.8,1],[-10.5,-8.5],[10,-9.5],[.5,1.8]]){let a=e.p.length/3;for(let o=0;o<=n;o++)for(let s=0;s<=t;s++){let c=o/n,l=s/t*W*2,u=.16+.55*rt(-c*9)+.8*c**3;if(e.p.push(U(l)*u,H(l)*u,0),e.n.push(U(l),H(l),0),e.tone.push(...K(dt,lt,.5),.45),e.kind.push(2,c,r,i),o&&s){let n=a+o*(t+1)+s,r=n-t-1;e.index.push(r-1,r,n-1,r,n,n-1)}}}}function an(e){let t={p:[],n:[],tone:[],kind:[],index:[]},[n,r]={low:[34,5],mid:[56,10],high:[68,11]}[e];tn(t,n,r);let[i,a]=e===`low`?[20,9]:[36,18];nn(t,1,i,a),nn(t,-1,i,a),rn(t,e===`low`?5:9,e===`low`?8:18);let o=new O,s=(e,t,n)=>o.setAttribute(e,new oe(new Float32Array(t),n));return s(`position`,t.p,3),s(`normal`,t.n,3),s(`aTone`,t.tone,4),s(`aKind`,t.kind,4),o.setIndex(t.index),o}function on(){let e=new A(0,-5,-17,0),t=new A(-5,0,0,0),n={value:0},r=L({doubleSide:!0,near:!0,pane:.06,bubbles:.62,sugar:.6,vertex:{pars:at,bend:ot},uniforms:{uHeart:{value:e},uPress:{value:t},uSlide:n}}),i=new h(new O,r);i.name=`cave`,i.frustumCulled=!1,i.renderOrder=-1;let a=null;return{mesh:i,look:r,heart:e,press:t,slide:n,setTier(e){e!==a&&(a=e,i.geometry.dispose(),i.geometry=an(e))},dispose(){i.geometry.dispose(),r.dispose()}}}var sn={hold:1,eye:2,lid:3,fin:4},q={y:-.2,z:.95},cn=`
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
}`,ln=`{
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
    if (kind > ${sn.fin}.0 - 0.5) {
      float a = uSwim.w * (0.65 + 0.35 * dot(o, o)) * side, sweep = 0.16 * sin(uSwim.x * 0.5 + 1.0) * side;
      o = aroundIt(aroundIt(o, vec3(0.0, 0.0, 1.0), a), vec3(0.0, 1.0, 0.0), sweep); n = aroundIt(aroundIt(n, vec3(0.0, 0.0, 1.0), a), vec3(0.0, 1.0, 0.0), sweep);
    } else {
      vBare = 1.0;
      vec3 look = LOOK * vec3(side, 1.0, 1.0);
      if (kind > ${sn.lid}.0 - 0.5) {
        vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
        o = aroundIt(aroundIt(o, across, uFace.x), look, uFace.y * side); n = aroundIt(aroundIt(n, across, uFace.x), look, uFace.y * side);
      } else if (kind > ${sn.eye}.0 - 0.5) {
        vSolid = 1.0;
        o = aroundIt(aroundIt(o, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w); n = aroundIt(aroundIt(n, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
      }
    }
    transformed = skinAt(at, 1.0, 0.0) + o;
    objectNormal = n;
  }
}`;function un(e){let t=e.attributes.color;t&&(e.deleteAttribute(`color`),e.setAttribute(`aRig`,new oe(Float32Array.from({length:t.count*4},(e,n)=>t.getComponent(n>>2,n&3)),4)))}function dn(){let e=new A,t=new A,n=new A,r={value:0},i={value:0},a=L({maps:!0,sugar:.9,bubbles:.55,vertex:{pars:cn,bend:ln},uniforms:{uMouth:{value:e},uSwim:{value:t},uFace:{value:n},uWobble:r,uFlash:i}}),o=new h(new O,a);o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.name=`whale`;let s=!1;return{mesh:o,look:a,mouth:e,swim:t,face:n,wobble:r,flash:i,async load(){let{near:e,maps:t}=(await d(`boss-gummywhale`)).part(`boss-gummywhale`);un(e),o.geometry=e,a.uniforms.uMap.value=t.map,a.uniforms.uRelief.value=t.relief,s=!0},ready:()=>s&&m(),dispose(){a.dispose()}}}var er=`
attribute vec4 aRig; // x: over 0 for the shell
uniform vec4 uBeat; // open, swelling, light of the core, light in the seam
vec3 swing(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(v.x * c + v.z * s, v.y, v.z * c - v.x * s); }`,tr=`{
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
}`;function nr(){let e=new A,t={value:0},n=L({maps:!0,sugar:.75,bubbles:.7,vertex:{pars:er,bend:tr},uniforms:{uBeat:{value:e},uFlash:t}}),r=new h(new O,n);r.frustumCulled=!1,r.name=`heart`;let i=!1;return{mesh:r,look:n,beat:e,flash:t,async load(){let{near:e,maps:t}=(await d(`boss-gummywhale-heart`)).part(`boss-gummywhale-heart`);un(e),r.geometry=e,n.uniforms.uMap.value=t.map,n.uniforms.uRelief.value=t.relief,i=!0},ready:()=>i&&m(),dispose(){n.dispose()}}}var J=(e,t)=>new j(e).multiplyScalar(t),rr=[[a.top,J(0xd03a50,.32),J(0xff9a4a,.66)],[a.mid,J(0x9a1450,.26),J(0xf0483c,.42)],[a.low,J(4982834,.34),J(0x9a1c34,.42)],[a.sunGlow,J(0,0),J(0,0)],[a.lightTop,J(0xff9a8a,.5),J(0xffc890,.72)],[a.lightLow,J(0xb02058,.34),J(0xe85a48,.46)],[a.lightKey,J(0xffc8a4,.62),J(0xffd8a0,.95)],[a.shadeTint,J(4852282,.26),J(5903392,.2)],[a.shineTint,J(0xfff0ea,1),J(0xfff2dc,1)]],ir=new j;function ar(e,t){if(!(e<=0)){for(let[n,r,i]of rr)n.value.lerp(ir.lerpColors(r,i,t),e);a.fog.value.x=w(a.fog.value.x,.0205,e)+.62*e*(1-e),a.curve.value.set(w(a.curve.value.x,1.02,e),w(a.curve.value.y,.36,e),w(a.curve.value.z,1.04,e),w(a.curve.value.w,.46,e)),a.caustics.value*=1-e,a.pools.value*=1-e,a.spill.value.set(w(a.spill.value.x,.42,e),w(a.spill.value.y,.74,e)),a.lamp.value.w*=1-.75*e}}var{sin:Y,cos:X,exp:Z}=Math,Q=5,or=2,sr=24,cr=1.75,lr=D(0xff5a6a),$=D(0xffb050),ur={lid:.42,tilt:.12,fins:.18,beat:1.5},dr={arrive:{lid:.62,tilt:.05,fins:.3,beat:2.2},squirtUp:{lid:.3,tilt:.75,fins:.1,beat:1.2},squirt:{lid:.72,tilt:.5,fins:.35,beat:3.4},suckIn:{lid:-.42,tilt:-.2,fins:.42,beat:4},swallow:{lid:-.2,tilt:.4,fins:.4,beat:4},burp:{lid:.9,tilt:-.5,fins:.5,beat:3},dizzy:{lid:.35,tilt:-.8,fins:.15,beat:1.2},leave:{lid:-.5,tilt:-.9,fins:.75,beat:11},dive:{lid:.6,tilt:-.3,fins:.4,beat:4}};function ei(){let e=new v,t=dn(),n=nr(),a=on(),o=s(),u=new i(o,256,4),d=new re(150),m=p(new r(1,2).deleteAttribute(`uv`).deleteAttribute(`normal`)),h=m.attributes.position.count;m.setAttribute(`normal`,m.attributes.position.clone()),m.setAttribute(`aTone`,new oe(Float32Array.from({length:h*4},(e,t)=>[1,.17,.03,.6][t%4]),4));let y=L({bubbles:.3,vertex:{bend:`vLit = 1.05; vBare = 1.0; transformed *= 1.0 + 0.09 * sin(position.y * 3.0 + uTime * 17.0 + instanceMatrix[3].x * 3.0);`}});y.core.set(0,0,0,.4);let S=new ae(m,y,sr);S.instanceMatrix.setUsage(et),S.frustumCulled=!1,S.count=0,e.name=`gummywhale`,e.add(a.mesh,t.mesh,n.mesh,S,u.mesh);let te=new f,D=new ee(0,0,0,`YXZ`),O=new l,ie=new l,A=null,j=0,M=0,N=0,nt=0,P=0,F=0,I=0,R=.5,z=0,B=0,V=0,H=0,U=Q;function W(e,t){return j=(e.data[0]??0)>.5?1:e.act===`swallow`?C(.02,.92,e.actT)**1.5:Math.max(0,j-t/.62),e.act===`swallow`?j:j*j*(3-2*j)}function G(e,n,r){let{dt:i,time:a}=n,{act:o,actT:s,actLong:l,data:u}=e,d=dr[o]??ur,f=e.hurtT<.35,p=d===ur||o===`arrive`?Math.max(0,Y(a*1.3)-.985)*60:0;t.face.x=T(t.face.x,f?1:Math.min(1,d.lid+p),9,i),t.face.y=T(t.face.y,d.tilt*.42,8,i);let m=o===`dizzy`;t.face.z=T(t.face.z,m?.5*X(a*7):c((n.x-e.x)*.05,-.35,.35),8,i),t.face.w=T(t.face.w,m?.4*Y(a*7):c((e.y-n.y)*.06,-.25,.3),8,i),nt+=i*d.beat;let h=o===`squirtUp`?C(0,.9,s/l):o===`squirt`?.8*Z(-s*3.2):o===`leave`?.7:o===`burp`?.8*Z(-Math.max(0,s-.4)*4):0;P=T(P,h,14,i),F=T(F,o===`squirtUp`||o===`squirt`?1:o===`leave`?.7:0,9,i),I=T(I,o===`leave`?1:o===`dizzy`?.12:0,o===`leave`?2.4:5,i),R=T(R,o===`leave`||o===`suckIn`||o===`swallow`?0:.62*Y(a*.42+.9),1.6,i);let g=o===`squirt`?.7*Z(-s*4):0;t.mouth.set(Math.max(c((u[1]??0)*(1-F*.85)),r)+g,F,P*(1+.05*Y(a*23)),I),t.swim.set(nt,w(.55,1,d.fins),R,.1+d.fins*Y(nt*.8)),t.wobble.value=M,t.look.warm.setRGB(1,.86,.72).multiplyScalar(1-.6*C(.5,.84,r));let _=Math.max(0,Y(a*2.6))**6;t.look.core.set(0,-.1,-.05,.3+.3*_+.25*(u[1]??0)*(1-F)+.3*P),t.flash.value=.5*Z(-e.hurtT*9);let ee=o===`squirtUp`&&!n.reduced?.1*C(.4,1,s/l):0,v=e.x+(e.vx??0)*n.lead+ee*Y(a*53),y=e.y+(e.vy??0)*n.lead+.16*Y(a*.9)-2.4*I,b=n.z-e.z-(e.vz??0)*n.lead,{position:x}=n.camera;U=Q*w(1,2.1,r),v=w(v,x.x,r),y=w(y,x.y-(q.y-.12)*U,r),b=w(b,x.z+1.5-q.z*U*.3,r*r);let S=o===`squirt`?-1.1*Z(-s*4):o===`suckIn`?.8*C(0,1,s):o===`burp`?-1.5*Z(-Math.max(0,s-.5)*3):0,E=o===`squirtUp`?.14*C(0,1,s):o===`squirt`?-.1*Z(-s*3):o===`suckIn`?-.1:o===`arrive`?-.35*(1-C(.4,1,s/l)):0,ne=o===`leave`?s*5.5:m?.22*Y(a*2.6):.05*Y(a*.7);D.set(e.pitch+E*(1-r),e.yaw+(1-r)*(.2*Y(a*.37)+(o===`leave`?.6*Y(s*9):0)),ne);let re=o===`leave`?1-.55*C(.6,3.4,s):1,ie=.014*Y(a*1.4);te.makeRotationFromEuler(D),t.mesh.matrix.makeScale(U*re*(1-M*.35),U*re*(1+M*.6+ie),U*re*(1-M*.3)).premultiply(te).setPosition(v,y,b+S),t.mesh.matrixWorldNeedsUpdate=!0,O.set(0,q.y-.1*t.mouth.x,q.z).applyMatrix4(t.mesh.matrix)}function rt(e,t){let{time:r,dt:i}=t,o=e.data[2]??0,s=e.x+(e.vx??0)*t.lead,c=e.y+(e.vy??0)*t.lead,l=t.z-e.z-(e.vz??0)*t.lead,d=C(.42,.72,o);H=T(H,d,d>H?16:11,i);let f=C(0,.4,o)*(1-d),p=.5+.5*Y(r*9),m=Z(-e.hurtT*8),h=e.act===`juiceUp`?C(0,1,e.actT/e.actLong):e.act===`juice`?Z(-e.actT*3):0;n.beat.set(H,f+h*(.8+.5*p)+1.5*M,H*(.92+.12*p),Math.max(.1,f,h)*(1-H)),n.flash.value=.85*m;let g=or*(1+.1*f+.06*H+M*.5+.16*m),ee=V*.22*Y(r*60);n.mesh.position.set(s+ee,c,l-1.4*m*(1-m)*2),n.mesh.rotation.set(.05*Y(r*1.1),.1*Y(r*.8),.07*Y(r*1.3)+.2*M),n.mesh.scale.set(g*(1-M*.3),g,g),a.heart.set(s,c,l,.07+.93*H+.4*m+.25*h),a.look.spot.set(s,c,l+1,.22+.55*H),a.look.warm.setRGB(1,.8,.66).multiplyScalar(.62+.38*H),y.spot.set(s,c,l,H);let v=Math.max(f,h)*(1-H);if(tt.add(s,c,l-1.6,4.6+.8*H,0xffa040,.85*H+.2*v),tt.add(s,c,l-2,9,0xff7030,.34*H+.05),_.add(s,c,l,26,0xffa860,.25+1.5*H),!(H<.3||e.act!==`heart`))for(let e=0;e<2;e++){let t=(r*1.1+e/2)%1,n=u.start(k.ring,s,c,l+1.4,3.1-1.7*t);n.t=t,n.light=.35,n.near=1.2,x(u,se,H*.85*C(0,.3,t)*C(1,.8,t)),u.put()}}function it(e,t){let{data:n,act:r,actT:i,actLong:o}=e,s=n[4]??0,l=n[3]??0;if(a.press.set(l,c(s),H,0),s<.04)return;let d=r===`pressUp`,f=d?C(0,1,i/o):1,p=C(.04,.3,s);for(let e of[-1,1])for(let n=0;n<2;n++){let r=u.start(k.streak,t.x*.6,l+e*(1.85+n*.12),.2-n*2.5,n?.1:.06);r.wayX=9,r.near=.6,r.light=.4,x(u,ue,p*(.45+.5*f)*(n?.35:1)),u.put()}for(let e=0;e<22;e++){let n=(t.time*.8+e*.618)%1,r=(e*.381%1-.5)*15,i=(e*.727%1-.5)*2.7,a=u.start(e%3?k.streak:k.bubble,r,l+i,w(-20,2,n),e%3?.035:.12);e%3&&(a.wayZ=.9,a.wayX=.001,a.light=.7),x(u,e%3?$:E,p*.75*C(0,.2,n)*C(1,.85,n)),u.put()}if(d&&Math.abs(t.y-l)>cr){let e=Math.sign(l-t.y);for(let n=0;n<4;n++){let r=(t.time*1.3+n/4)%1,i=u.start(k.streak,t.x+(n%2?.7:-.7),t.y+e*w(.6,Math.abs(t.y-l),r),0,.07);i.wayY=e*.42,i.wayX=.001,i.light=.6,i.near=.8,x(u,E,.8*C(0,.25,r)*C(1,.75,r)),u.put()}}}function at(e,t){for(let n=0;n<26;n++){let r=(e.time*.13*(.7+n*.37%1*.6)+n*.618)%1,i=n*2.4,a=3+n*.77%1*7,o=w(-38,3,r);u.start(k.bubble,X(i)*a*1.2,-5.2+Y(i)*a*.62+.4*Y(e.time+n),o,.07+.22*(n*.53%1)**2),x(u,n%4?$:E,.8*t*C(0,.2,r)*C(1,.9,r)),u.put()}}function ot(e,n){let r=t.mouth.x*(1-F),{time:i}=n;if(!(r<.2||e.act!==`suckIn`&&e.act!==`swallow`)){for(let e=0;e<46;e++){let t=(i*.85+e*.618)%1,a=(1-t)**1.7,o=e*2.4+t*1.6,s=(1.5+e%5*1.5)*a*1.5+.8,c=e%3==0,l=O.x+X(o)*s,d=O.y+Y(o)*s*.8,f=O.z+(n.camera.position.z-3-O.z)*a-1,p=u.start(c?k.bubble:k.streak,l,Math.min(d,-.2),f,c?.13+.12*(e*.37%1):.05);c||(p.wayX=-X(o)*s*.22,p.wayY=-Y(o)*s*.18,p.wayZ=-2.4*a-.4,p.light=.6),x(u,e%4?g:lr,r*C(0,.25,t)*C(1,.85,t)),u.put()}tt.add(O.x,O.y,O.z-1,.75*U*r,0xff6a34,.42*r)}}function st(e){let{swim:t,lead:n,time:r}=e,{me:i}=t,a=0;for(let o of t.bubbles){if(!o.foe||o.skin!==`juice`||a>=sr)continue;let t=o.x+o.vx*n,s=o.y+o.vy*n,c=e.z-o.z-o.vz*n,l=o.r*1.12*Math.min(1,.3+o.age*4)*C(2.6,.6,c);if(l<.02)continue;D.set(r*2+o.id,o.id,r*1.5),S.setMatrixAt(a++,te.makeRotationFromEuler(D).scale(ie.setScalar(l)).setPosition(t,s,c)),tt.add(t,s,c,1.05,0xff5a1e,.5);for(let e=1;e<4;e++){let n=u.start(k.dot,t-o.vx*.035*e,s-o.vy*.035*e+.05*Y(r*20+e+o.id),c-.62*e,l*(.85-.18*e));n.light=.5,x(u,ue,.6-.14*e),u.put()}let d=(o.z-i.z)/Math.max(i.speed-o.vz,1);if(d<.03)continue;let f=C(1.5,.35,d),p=u.start(k.ring,o.x+o.vx*d,o.y+o.vy*d,0,1-.4*f);p.t=.75,x(u,ue,.25+.7*f),u.put()}S.count=a,S.visible=a>0,a&&(S.instanceMatrix.needsUpdate=!0)}function ct(e,t,n){let{act:r,actT:i,actLong:a}=e,o=t.z-e.z;if(e.tell&&r===`squirtUp`&&le(u,O.x,O.y,O.z+.5,3.4,C(0,1,i/a),C(0,.2,i),.1*Y(t.time*2)),e.tell&&r===`juiceUp`&&le(u,e.x,e.y,o+1,2.3,C(0,1,i/a),C(0,.2,i),.1*Y(t.time*2)),r===`dizzy`&&!n)for(let n=0;n<6;n++){let r=n*1.047+t.time*3.2,s=u.start(k.star,e.x+4.6*X(r),Math.min(e.y+3.6,-1.2)+.7*Y(r),o+3.5+3.2*Y(r),.62);s.turn=t.time*2+n,s.near=.8,s.light=.5,x(u,se,C(0,.2,i)*C(a,a-.3,i)),u.put()}}function lt(e,t,n){if(n)return;let r=e.act===`leave`,i=e.act===`arrive`;for(z+=t.dt*(r?70:i?60:3);z>1;--z){let n=d.random(.1,r?.42:i?.4:.24),a=i?Q:.4,o=d.add(k.bubble,(r?O.x:e.x)+d.random(-a,a),r?O.y:e.y+(i?d.random(-4,2):Q*.85),r?t.z-O.z:e.z+d.random(-1,1),d.random(.7,1.5),n,n*1.4,g,.95);o.lift=2.4,o.drag=1.4,o.vz=(e.vz??0)-(r?10:0),o.vx=d.random(-1,1)*(r?3:.5),o.vy=i?(e.vy??0)*.5:d.random(0,1.4)}}return{group:e,async prepare(){},async load(){await Promise.all([t.load(),n.load()])},update(e,r){A!==e&&(A=e,j=M=N=P=F=I=V=H=0,d.clear());let{data:i}=e,o=c(i[0]??0),s=o>.5;u.begin(),function(e){N+=(-M*150-N*5.5)*e,M=c(M+N*e,-.35,.35),V=Math.max(0,V-e*2.4)}(Math.min(r.dt,.033));let l=W(e,r.dt),f=s||l>.6;G(e,r,l),t.mesh.visible=!s&&l<.84&&t.ready(),a.mesh.visible=f,a.look.depthWrite=s,n.mesh.visible=s&&n.ready(),b.on=f,s?(B=(B+r.swim.me.speed*.4*r.dt)%6,a.slide.value=B,rt(e,r),it(e,r),at(r,C(.6,1,o))):ot(e,r);let p=s?o:Math.max(o,.5*C(.25,.62,l));ar(p,Math.max(s?H:0,4*p*(1-p))),t.look.ahead.value=C(.1,.4,l),r.dt>0&&lt(e,r,s),ct(e,r,s),st(r),d.update(r,u,u),u.end()},event(e,t){let n=t.swim.boss,r=(n.data[0]??0)>.5;if(e.type===`bossHurt`&&(N-=4.2,de(d,e.x,e.y,e.z-1.2,.8,4.2,.55,se),ne(d,e.x,e.y,e.z-1.2,12,9,.34,$),ce(d,e.x,e.y,e.z-1,8,6,.24,.6)),e.type===`bounce`&&e.by!==`swimmer`&&(N+=r?.7:1.3,r&&(V=1)),e.type===`bossAct`&&(N+={squirt:-4.5,juice:-4,suckIn:2,belly:3,burp:-5}[e.act]??.8,e.act===`burp`&&(ce(d,t.x,t.y,n.z-8,26,11,.36,3),de(d,t.x,t.y,t.z+9,1,8,.7,E,.7,.35)),e.act===`squirt`||e.act===`juice`)&&de(d,n.x,r?n.y:n.y+q.y*Q,n.z-(r?1.5:5.5),.6,3.6,.45,ue),e.type===`bossStage`||e.type===`bossOut`){N-=6;for(let[e,t,r]of[[9,se,0],[6,E,.12]])de(d,n.x,n.y,n.z-3,1.5,e,.8,t,1,r);ne(d,n.x,n.y,n.z-3,18,14,.6,$,.9),ce(d,n.x,n.y,n.z-2,24,10,.34,2)}},setTier(e){d.plenty=e===`low`?.5:1,a.setTier(e)},dispose(){t.dispose(),n.dispose(),a.dispose(),u.dispose(),o.dispose(),S.dispose(),m.dispose(),y.dispose()}}}export{ei as createGummywhale};