const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ice-Dlc6HwC6.js","./iceTown-DsC5vdta.js","./robot-BKLN1Z5q.js","./robotCity-DCEQbXu6.js","./fireice-CiRA_pGT.js","./volcano-DosQSl-h.js","./candypirate-B83VWFgA.js","./candy-DHs14nLU.js","./pirate-DSX8q99T.js","./crazy-Bu_IfytE.js","./robovolcano-Clh-4ETn.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,o as r,s as i,t as a}from"./index-YboiorQM.js";var o=1e3,s=1001,c=1002,l=1003,u=1004,d=1005,f=1006,p=1007,m=1008,h=1009,g=1010,_=1011,v=1012,y=1013,b=1014,x=1015,S=1016,C=1017,w=1018,T=1020,E=35902,D=35899,O=1021,k=1022,A=1023,ee=1026,te=1027,j=1028,ne=1029,re=1030,M=1031,ie=1033,ae=33776,oe=33777,se=33778,ce=33779,le=35840,ue=35841,de=35842,fe=35843,pe=36196,me=37492,he=37496,ge=37808,_e=37809,N=37810,ve=37811,ye=37812,be=37813,P=37814,xe=37815,F=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,ut=2400,dt=2401,ft=2402,pt=3200,mt=3201,ht=`srgb`,gt=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,xt=35048,St=2e3,Ct=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tt=Math.PI/180,Et=180/Math.PI;function en(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wt[e&255]+wt[e>>8&255]+wt[e>>16&255]+wt[e>>24&255]+`-`+wt[t&255]+wt[t>>8&255]+`-`+wt[t>>16&15|64]+wt[t>>24&255]+`-`+wt[n&63|128]+wt[n>>8&255]+`-`+wt[n>>16&255]+wt[n>>24&255]+wt[r&255]+wt[r>>8&255]+wt[r>>16&255]+wt[r>>24&255]).toLowerCase()}function I(e,t,n){return Math.max(t,Math.min(n,e))}function tn(e,t){return(e%t+t)%t}function nn(e,t,n){return(1-n)*e+n*t}function rn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function an(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var L=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(I(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sn.copy(this).projectOnVector(e),this.sub(sn)}reflect(e){return this.sub(sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sn=new R,cn=new on,z=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ln.makeScale(e,t)),this}rotate(e){return this.premultiply(ln.makeRotation(-e)),this}translate(e,t){return this.premultiply(ln.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ln=new z;function un(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function dn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function fn(){let e=dn(`canvas`);return e.style.display=`block`,e}var pn={};function mn(e){e in pn||(pn[e]=!0,console.warn(e))}function hn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var gn=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vn=function(){let e={enabled:!0,workingColorSpace:gt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return mn(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return mn(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=dn(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=dn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=en(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var En=0,er=new R,tr=class e extends Ct{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=s,i=s,a=f,o=m,c=A,l=h,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=en(),this.name=``,this.source=new wn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case o:e.x-=Math.floor(e.x);break;case s:e.x=e.x<0?0:1;break;case c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case o:e.y-=Math.floor(e.y);break;case s:e.y=e.y<0?0:1;break;case c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this.w=I(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this.w=I(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends Ct{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:f,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t);let r=new tr({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:f,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},or=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sr=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,lr):lr.fromBufferAttribute(r,t),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),vr.subVectors(this.max,_r),dr.subVectors(e.a,_r),fr.subVectors(e.b,_r),pr.subVectors(e.c,_r),mr.subVectors(fr,dr),hr.subVectors(pr,fr),gr.subVectors(dr,pr);let t=[0,-mr.z,mr.y,0,-hr.z,hr.y,0,-gr.z,gr.y,mr.z,0,-mr.x,hr.z,0,-hr.x,gr.z,0,-gr.x,-mr.y,mr.x,0,-hr.y,hr.x,0,-gr.y,gr.x,0];return!xr(t,dr,fr,pr,vr)||(t=[1,0,0,0,1,0,0,0,1],!xr(t,dr,fr,pr,vr))?!1:(yr.crossVectors(mr,hr),t=[yr.x,yr.y,yr.z],xr(t,dr,fr,pr,vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cr=[new R,new R,new R,new R,new R,new R,new R,new R],lr=new R,ur=new sr,dr=new R,fr=new R,pr=new R,mr=new R,hr=new R,gr=new R,_r=new R,vr=new R,yr=new R,br=new R;function xr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){br.fromArray(e,a);let o=i.x*Math.abs(br.x)+i.y*Math.abs(br.y)+i.z*Math.abs(br.z),s=t.dot(br),c=n.dot(br),l=r.dot(br);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sr=new sr,Cr=new R,wr=new R,Tr=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Sr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(wr)),this.expandByPoint(Cr.copy(e.center).sub(wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Er=new R,ei=new R,ti=new R,ni=new R,ri=new R,ii=new R,ai=new R,oi=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Er.copy(this.origin).addScaledVector(this.direction,t),Er.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ei.copy(e).add(t).multiplyScalar(.5),ti.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(ei);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ti),o=ni.dot(this.direction),s=-ni.dot(ti),c=ni.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ei).addScaledVector(ti,d),f}intersectSphere(e,t){Er.subVectors(e.center,this.origin);let n=Er.dot(this.direction),r=Er.dot(Er)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Er)!==null}intersectTriangle(e,t,n,r,i){ri.subVectors(t,e),ii.subVectors(n,e),ai.crossVectors(ri,ii);let a=this.direction.dot(ai),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,e);let s=o*this.direction.dot(ii.crossVectors(ni,ii));if(s<0)return null;let c=o*this.direction.dot(ri.cross(ni));if(c<0||s+c>a)return null;let l=-o*ni.dot(ai);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},B=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/si.setFromMatrixColumn(e,0).length(),i=1/si.setFromMatrixColumn(e,1).length(),a=1/si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(li,e,ui)}lookAt(e,t,n){let r=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),di.crossVectors(n,pi),di.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),di.crossVectors(n,pi)),di.normalize(),fi.crossVectors(pi,di),r[0]=di.x,r[4]=fi.x,r[8]=pi.x,r[1]=di.y,r[5]=fi.y,r[9]=pi.y,r[2]=di.z,r[6]=fi.z,r[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],ne=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*ne,i[8]=a*C+o*D+s*ee+c*re,i[12]=a*w+o*O+s*te+c*M,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*ne,i[9]=l*C+u*D+d*ee+f*re,i[13]=l*w+u*O+d*te+f*M,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*ne,i[10]=p*C+m*D+h*ee+g*re,i[14]=p*w+m*O+h*te+g*M,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*ne,i[11]=_*C+v*D+y*ee+b*re,i[15]=_*w+v*O+y*te+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=si.set(r[0],r[1],r[2]).length(),a=si.set(r[4],r[5],r[6]).length(),o=si.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],ci.copy(this);let s=1/i,c=1/a,l=1/o;return ci.elements[0]*=s,ci.elements[1]*=s,ci.elements[2]*=s,ci.elements[4]*=c,ci.elements[5]*=c,ci.elements[6]*=c,ci.elements[8]*=l,ci.elements[9]*=l,ci.elements[10]*=l,t.setFromRotationMatrix(ci),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},si=new R,ci=new B,li=new R(0,0,0),ui=new R(1,1,1),di=new R,fi=new R,pi=new R,mi=new B,hi=new on,gi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(I(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-I(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(I(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-I(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(I(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-I(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hi.setFromEuler(this),this.setFromQuaternion(hi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER=`XYZ`;var _i=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vi=0,yi=new R,bi=new on,xi=new B,Si=new R,Ci=new R,wi=new R,Ti=new on,Ei=new R(1,0,0),ea=new R(0,1,0),ta=new R(0,0,1),na={type:`added`},ra={type:`removed`},ia={type:`childadded`,child:null},aa={type:`childremoved`,child:null},oa=class e extends Ct{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vi++}),this.uuid=en(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new gi,r=new on,i=new R(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new B},normalMatrix:{value:new z}}),this.matrix=new B,this.matrixWorld=new B,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _i,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(Ei,e)}rotateY(e){return this.rotateOnAxis(ea,e)}rotateZ(e){return this.rotateOnAxis(ta,e)}translateOnAxis(e,t){return yi.copy(e).applyQuaternion(this.quaternion),this.position.add(yi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ei,e)}translateY(e){return this.translateOnAxis(ea,e)}translateZ(e){return this.translateOnAxis(ta,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Si.copy(e):Si.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ci,Si,this.up):xi.lookAt(Si,Ci,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),bi.setFromRotationMatrix(xi),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(na),ia.child=e,this.dispatchEvent(ia),ia.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ra),aa.child=e,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(na),ia.child=e,this.dispatchEvent(ia),ia.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,e,wi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,Ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};oa.DEFAULT_UP=new R(0,1,0),oa.DEFAULT_MATRIX_AUTO_UPDATE=!0,oa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sa=new R,ca=new R,la=new R,ua=new R,da=new R,fa=new R,pa=new R,ma=new R,ha=new R,ga=new R,_a=new nr,va=new nr,ya=new nr,ba=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sa.subVectors(e,t),r.cross(sa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){sa.subVectors(r,t),ca.subVectors(n,t),la.subVectors(e,t);let a=sa.dot(sa),o=sa.dot(ca),s=sa.dot(la),c=ca.dot(ca),l=ca.dot(la),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ua)!==null&&ua.x>=0&&ua.y>=0&&ua.x+ua.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ua)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ua.x),s.addScaledVector(a,ua.y),s.addScaledVector(o,ua.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return _a.setScalar(0),va.setScalar(0),ya.setScalar(0),_a.fromBufferAttribute(e,t),va.fromBufferAttribute(e,n),ya.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_a,i.x),a.addScaledVector(va,i.y),a.addScaledVector(ya,i.z),a}static isFrontFacing(e,t,n,r){return sa.subVectors(n,t),ca.subVectors(e,t),sa.cross(ca).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sa.subVectors(this.c,this.b),ca.subVectors(this.a,this.b),sa.cross(ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;da.subVectors(r,n),fa.subVectors(i,n),ma.subVectors(e,n);let s=da.dot(ma),c=fa.dot(ma);if(s<=0&&c<=0)return t.copy(n);ha.subVectors(e,r);let l=da.dot(ha),u=fa.dot(ha);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(da,a);ga.subVectors(e,i);let f=da.dot(ga),p=fa.dot(ga);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(fa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return pa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(pa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(da,a).addScaledVector(fa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sa={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function wa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,vn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vn.workingColorSpace){if(e=tn(e,1),t=I(t,0,1),n=I(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wa(i,r,e+1/3),this.g=wa(i,r,e),this.b=wa(i,r,e-1/3)}return vn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=xa[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return vn.workingToColorSpace(Ta.copy(this),e),Math.round(I(Ta.r*255,0,255))*65536+Math.round(I(Ta.g*255,0,255))*256+Math.round(I(Ta.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vn.workingColorSpace){vn.workingToColorSpace(Ta.copy(this),t);let n=Ta.r,r=Ta.g,i=Ta.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vn.workingColorSpace){return vn.workingToColorSpace(Ta.copy(this),t),e.r=Ta.r,e.g=Ta.g,e.b=Ta.b,e}getStyle(e=ht){vn.workingToColorSpace(Ta.copy(this),e);let t=Ta.r,n=Ta.g,r=Ta.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sa),this.setHSL(Sa.h+e,Sa.s+t,Sa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sa),e.getHSL(Ca);let n=nn(Sa.h,Ca.h,t),r=nn(Sa.s,Ca.s,t),i=nn(Sa.l,Ca.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ta=new V;V.NAMES=xa;var Ea=0,eo=class extends Ct{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=en(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},to=class extends eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},no=new R,ro=new L,io=0,ao=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=x,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rn(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rn(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rn(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),r=an(r,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},oo=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},H=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=0,lo=new B,uo=new oa,fo=new R,po=new sr,mo=new sr,ho=new R,go=class e extends Ct{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=en(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(un(e)?so:oo)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new H(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,po.min),this.boundingBox.expandByPoint(ho),ho.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(po.min,mo.min),po.expandByPoint(ho),ho.addVectors(po.max,mo.max),po.expandByPoint(ho)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new ao(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let c=new R,l=new R,u=new R,d=new L,f=new L,p=new L,m=new R,h=new R;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new R,y=new R,b=new R,x=new R;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=new B,vo=new oi,yo=new Tr,bo=new R,xo=new R,So=new R,Co=new R,wo=new R,To=new R,Eo=new R,es=new R,ts=class extends oa{constructor(e=new go,t=new to){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){To.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(wo.fromBufferAttribute(s,e),a?To.addScaledVector(wo,r):To.addScaledVector(wo.sub(t),r))}t.add(To)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(i),vo.copy(e.ray).recast(e.near),yo.containsPoint(vo.origin)===!1&&(vo.intersectSphere(yo,bo)===null||vo.origin.distanceToSquared(bo)>(e.far-e.near)**2)||(_o.copy(i).invert(),vo.copy(e.ray).applyMatrix4(_o),(n.boundingBox===null||vo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ns(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;es.copy(s),es.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(es);return c<n.near||c>n.far?null:{distance:c,point:es.clone(),object:e}}function rs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,xo),e.getVertexPosition(c,So),e.getVertexPosition(l,Co);let u=ns(e,t,n,r,xo,So,Co,Eo);if(u){let e=new R;ba.getBarycoord(Eo,xo,So,Co,e),i&&(u.uv=ba.getInterpolatedAttribute(i,s,c,l,e,new L)),a&&(u.uv1=ba.getInterpolatedAttribute(a,s,c,l,e,new L)),o&&(u.normal=ba.getInterpolatedAttribute(o,s,c,l,e,new R),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new R,materialIndex:0};ba.getNormal(xo,So,Co,t.normal),u.face=t,u.barycoord=e}return u}var is=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new H(c,3)),this.setAttribute(`normal`,new H(l,3)),this.setAttribute(`uv`,new H(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function as(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function os(e){let t={};for(let n=0;n<e.length;n++){let r=as(e[n]);for(let e in r)t[e]=r[e]}return t}function ss(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function cs(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var ls={clone:as,merge:os},us=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ds=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fs=class extends eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=us,this.fragmentShader=ds,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=ss(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ps=class extends oa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new B,this.projectionMatrix=new B,this.projectionMatrixInverse=new B,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new R,hs=new L,gs=new L,_s=class extends ps{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Et*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Et*2*Math.atan(Math.tan(Tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,hs,gs),t.subVectors(gs,hs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vs=-90,ys=1,bs=class extends oa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _s(vs,ys,e,t);r.layers=this.layers,this.add(r);let i=new _s(vs,ys,e,t);i.layers=this.layers,this.add(i);let a=new _s(vs,ys,e,t);a.layers=this.layers,this.add(a);let o=new _s(vs,ys,e,t);o.layers=this.layers,this.add(o);let s=new _s(vs,ys,e,t);s.layers=this.layers,this.add(s);let c=new _s(vs,ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xs=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ss=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new is(5,5,5),i=new fs({name:`CubemapFromEquirect`,uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ts(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=f),new bs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cs=class extends oa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ws={type:`move`},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ws)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Es=class extends oa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ec=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bt,this.updateRanges=[],this.version=0,this.uuid=en()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=en()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=en()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tc=new R,nc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tc.fromBufferAttribute(this,t),tc.applyMatrix4(e),this.setXYZ(t,tc.x,tc.y,tc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tc.fromBufferAttribute(this,t),tc.applyNormalMatrix(e),this.setXYZ(t,tc.x,tc.y,tc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tc.fromBufferAttribute(this,t),tc.transformDirection(e),this.setXYZ(t,tc.x,tc.y,tc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=an(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=rn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=rn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=rn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=rn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=an(t,this.array),n=an(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=an(t,this.array),n=an(n,this.array),r=an(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=an(t,this.array),n=an(n,this.array),r=an(r,this.array),i=an(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ao(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rc=class extends tr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=l,u=l,d,f){super(null,a,o,s,c,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ic=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ac=new B,oc=new B,sc=[],cc=new sr,lc=new B,uc=new ts,dc=new Tr,fc=class extends ts{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,lc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ac),cc.copy(e.boundingBox).applyMatrix4(ac),this.boundingBox.union(cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ac),dc.copy(e.boundingSphere).applyMatrix4(ac),this.boundingSphere.union(dc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(uc.geometry=this.geometry,uc.material=this.material,uc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dc.copy(this.boundingSphere),dc.applyMatrix4(n),e.ray.intersectsSphere(dc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ac),oc.multiplyMatrices(n,ac),uc.matrixWorld=oc,uc.raycast(e,sc);for(let e=0,n=sc.length;e<n;e++){let n=sc[e];n.instanceId=i,n.object=this,t.push(n)}sc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new rc(new Float32Array(r*this.count),r,this.count,j,x));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pc=new R,mc=new R,hc=new z,gc=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pc.subVectors(n,t).cross(mc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hc.getNormalMatrix(e),r=this.coplanarPoint(pc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_c=new Tr,vc=new L(.5,.5),yc=new R,bc=class{constructor(e=new gc,t=new gc,n=new gc,r=new gc,i=new gc,a=new gc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_c.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_c.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_c)}intersectsSprite(e){return _c.center.set(0,0,0),_c.radius=.7071067811865476+vc.distanceTo(e.center),_c.applyMatrix4(e.matrixWorld),this.intersectsSphere(_c)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yc.x=r.normal.x>0?e.max.x:e.min.x,yc.y=r.normal.y>0?e.max.y:e.min.y,yc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xc=class extends eo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sc=new B,Cc=new oi,wc=new Tr,Tc=new R,Ec=class extends oa{constructor(e=new go,t=new xc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(r),wc.radius+=i,e.ray.intersectsSphere(wc)===!1)return;Sc.copy(r).invert(),Cc.copy(e.ray).applyMatrix4(Sc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Tc.fromBufferAttribute(l,n),el(Tc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Tc.fromBufferAttribute(l,a),el(Tc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function el(e,t,n,r,i,a,o){let s=Cc.distanceSqToPoint(e);if(s<n){let n=new R;Cc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tl=class extends tr{constructor(e,t,n=b,r,i,a,o=l,s=l,c,u=ee,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},nl=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rl=class e extends go{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new R,l=new L;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new H(a,3)),this.setAttribute(`normal`,new H(o,3)),this.setAttribute(`uv`,new H(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},il=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new H(u,3)),this.setAttribute(`normal`,new H(d,3)),this.setAttribute(`uv`,new H(f,2));function _(n){let i=p,a=new L,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},al=class e extends il{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class e extends go{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new R,r=new R,i=new R;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new R;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new R;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new H(i,3)),this.setAttribute(`normal`,new H(i.slice(),3)),this.setAttribute(`uv`,new H(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new R,t=new R,n=new R,r=new R,o=new L,s=new L,c=new L;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},sl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn(`THREE.Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new L:new R);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,r=[],i=[],a=[],o=new R,s=new B;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new R)}i[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(I(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(I(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function cl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ll=new R,ul=new cl,dl=new cl,fl=new cl,pl=class extends sl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ll.subVectors(r[0],r[1]).add(r[0]),c=ll);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ll.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ll),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ul.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),dl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),fl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ul.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),dl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),fl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ul.calc(s),dl.calc(s),fl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},ml=class e extends ol{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hl=class e extends go{constructor(e=[new L(0,-.5),new L(.5,0),new L(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=I(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new R,d=new L,f=new R,p=new R,m=new R,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new H(a,3)),this.setAttribute(`uv`,new H(o,2)),this.setAttribute(`normal`,new H(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},gl=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new H(p,3)),this.setAttribute(`normal`,new H(m,3)),this.setAttribute(`uv`,new H(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_l=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new H(p,3)),this.setAttribute(`normal`,new H(m,3)),this.setAttribute(`uv`,new H(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vl=class e extends go{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new R,u=new R,d=new R;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new H(o,3)),this.setAttribute(`normal`,new H(s,3)),this.setAttribute(`uv`,new H(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},yl=class extends eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Sl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Cl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},wl=class extends Cl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Tl=class extends Cl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},El=class extends Cl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},eu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xl(t,this.TimeBufferType),this.values=xl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xl(e.times,Array),values:xl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Sl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};eu.prototype.ValueTypeName=``,eu.prototype.TimeBufferType=Float32Array,eu.prototype.ValueBufferType=Float32Array,eu.prototype.DefaultInterpolation=ct;var tu=class extends eu{constructor(e,t,n){super(e,t,n)}};tu.prototype.ValueTypeName=`bool`,tu.prototype.ValueBufferType=Array,tu.prototype.DefaultInterpolation=st,tu.prototype.InterpolantFactoryMethodLinear=void 0,tu.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}};nu.prototype.ValueTypeName=`color`;var ru=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}};ru.prototype.ValueTypeName=`number`;var iu=class extends Cl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)on.slerpFlat(i,0,a,c-o,a,c,s);return i}},au=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};au.prototype.ValueTypeName=`quaternion`,au.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends eu{constructor(e,t,n){super(e,t,n)}};ou.prototype.ValueTypeName=`string`,ou.prototype.ValueBufferType=Array,ou.prototype.DefaultInterpolation=st,ou.prototype.InterpolantFactoryMethodLinear=void 0,ou.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}};su.prototype.ValueTypeName=`vector`;var cu=class extends ps{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lu=class extends go{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},uu=class extends _s{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},du=RegExp(`[\\[\\]\\.:\\/]`,`g`),fu=`[^\\[\\]\\.:\\/]`,pu=`((?:WC+[\\/:])*)`.replace(`WC`,fu),mu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fu),hu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fu),gu=RegExp(`^`+pu+`([^\\[\\]:\\/]+)?`+mu+hu+`$`),_u=[`material`,`materials`,`bones`,`map`],vu=class{constructor(e,t,n){let r=n||yu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(du,``)}static parseTrackName(e){let t=gu.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_u.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yu.Composite=vu,yu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yu.prototype.GetterByBindingType=[yu.prototype._getValue_direct,yu.prototype._getValue_array,yu.prototype._getValue_arrayElement,yu.prototype._getValue_toArray],yu.prototype.SetterByBindingTypeAndVersioning=[[yu.prototype._setValue_direct,yu.prototype._setValue_direct_setNeedsUpdate,yu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yu.prototype._setValue_array,yu.prototype._setValue_array_setNeedsUpdate,yu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yu.prototype._setValue_arrayElement,yu.prototype._setValue_arrayElement_setNeedsUpdate,yu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yu.prototype._setValue_fromArray,yu.prototype._setValue_fromArray_setNeedsUpdate,yu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bu=class extends ec{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function xu(e,t,n,r){let i=Su(r);switch(n){case O:return e*t;case j:case ne:return e*t/i.components*i.byteLength;case re:case M:return e*t*2/i.components*i.byteLength;case k:return e*t*3/i.components*i.byteLength;case A:case ie:return e*t*4/i.components*i.byteLength;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:case fe:return Math.max(e,16)*Math.max(t,8)/4;case le:case de:return Math.max(e,8)*Math.max(t,8)/2;case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case N:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case P:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case F:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Su(e){switch(e){case h:case g:return{byteLength:1,components:1};case v:case _:case S:return{byteLength:2,components:1};case C:case w:return{byteLength:2,components:4};case b:case y:case x:return{byteLength:4,components:1};case E:case D:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function Cu(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function wu(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},W={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},Tu={basic:{uniforms:os([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:os([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new V(0)}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:os([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:os([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:os([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new V(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:os([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:os([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:os([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:os([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:os([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:os([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distanceRGBA:{uniforms:os([W.common,W.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distanceRGBA_vert,fragmentShader:U.distanceRGBA_frag},shadow:{uniforms:os([W.lights,W.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};Tu.physical={uniforms:os([Tu.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var Eu={r:0,b:0,g:0},ed=new gi,td=new B;function nd(e,t,n,r,i,a,o){let s=new V(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(Eu,cs(e)),r.buffers.color.setClear(Eu.r,Eu.g,Eu.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new ts(new is(1,1,1),new fs({name:`BackgroundCubeMaterial`,uniforms:as(Tu.backgroundCube.uniforms),vertexShader:Tu.backgroundCube.vertexShader,fragmentShader:Tu.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ed.copy(n.backgroundRotation),ed.x*=-1,ed.y*=-1,ed.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(ed.y*=-1,ed.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(td.makeRotationFromEuler(ed)),u.material.toneMapped=vn.getTransfer(r.colorSpace)!==vt,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new ts(new gl(2,2),new fs({name:`BackgroundMaterial`,uniforms:as(Tu.background.uniforms),vertexShader:Tu.background.vertexShader,fragmentShader:Tu.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=vn.getTransfer(r.colorSpace)!==vt,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function rd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=u(e.createVertexArray()),s[a]=c),c}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function id(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function ad(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function od(e){let t=this,n=null,r=0,i=!1,a=!1,o=new gc,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function sd(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Ss(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var cd=4,ld=[.125,.215,.35,.446,.526,.582],ud=20,dd=new cu,fd=new V,pd=null,md=0,hd=0,gd=!1,_d=(1+Math.sqrt(5))/2,vd=1/_d,yd=[new R(-_d,vd,0),new R(_d,vd,0),new R(-vd,0,_d),new R(vd,0,_d),new R(0,_d,-vd),new R(0,_d,vd),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],bd=new R,xd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bd}=i;pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),hd=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pd,md,hd),this._renderer.xr.enabled=gd,e.scissorTest=!1,wd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),hd=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:f,minFilter:f,generateMipmaps:!1,type:S,format:A,colorSpace:gt,depthBuffer:!1},r=Cd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sd(r)),this._blurMaterial=Td(r,e,t)}return r}_compileMaterial(e){let t=new ts(this._lodPlanes[0],e);this._renderer.compile(t,dd)}_sceneToCubeUV(e,t,n,r,i){let a=new _s(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(fd),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new to({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new ts(new is,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(fd),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;wd(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ed());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new ts(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;wd(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,dd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=yd[(r-t-1)%yd.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new ts(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):ud;m>ud&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ud}`);let h=[],g=0;for(let e=0;e<ud;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];wd(t,3*v*(r>_-cd?r-_+cd:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,dd)}};function Sd(e){let t=[],n=[],r=[],i=e,a=e-cd+1+ld.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-cd?s=ld[o-e+cd-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new go;h.setAttribute(`position`,new ao(f,3)),h.setAttribute(`uv`,new ao(p,2)),h.setAttribute(`faceIndex`,new ao(m,1)),t.push(h),i>cd&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function Cd(e,t,n){let r=new ir(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function wd(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Td(e,t,n){let r=new Float32Array(ud),i=new R(0,1,0);return new fs({name:`SphericalGaussianBlur`,defines:{n:ud,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ed(){return new fs({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ef(){return new fs({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function tf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function nf(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(a),l=o===void 0?0:o.texture.pmremVersion;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return n===null&&(n=new xd(e)),o=s?n.fromEquirectangular(a,o):n.fromCubemap(a,o),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),o.texture;if(o!==void 0)return o.texture;{let l=a.image;return s&&l&&l.height>0||c&&l&&r(l)?(n===null&&(n=new xd(e)),o=s?n.fromEquirectangular(a):n.fromCubemap(a),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),a.addEventListener(`dispose`,i),o.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function rf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function af(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(un(n)?so:oo)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function of(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function sf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function cf(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ar(h,p,m,u);g.type=x,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new L(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function lf(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var uf=new tr,df=new tl(1,1),ff=new ar,pf=new or,mf=new xs,hf=[],gf=[],_f=new Float32Array(16),vf=new Float32Array(9),yf=new Float32Array(4);function bf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hf[i];if(a===void 0&&(a=new Float32Array(i),hf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Cf(e,t){let n=gf[t];n===void 0&&(n=new Int32Array(t),gf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xf(n,t))return;e.uniform2fv(this.addr,t),Sf(n,t)}}function Ef(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xf(n,t))return;e.uniform3fv(this.addr,t),Sf(n,t)}}function ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xf(n,t))return;e.uniform4fv(this.addr,t),Sf(n,t)}}function tp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sf(n,t)}else{if(xf(n,r))return;yf.set(r),e.uniformMatrix2fv(this.addr,!1,yf),Sf(n,r)}}function np(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sf(n,t)}else{if(xf(n,r))return;vf.set(r),e.uniformMatrix3fv(this.addr,!1,vf),Sf(n,r)}}function rp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sf(n,t)}else{if(xf(n,r))return;_f.set(r),e.uniformMatrix4fv(this.addr,!1,_f),Sf(n,r)}}function ip(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ap(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xf(n,t))return;e.uniform2iv(this.addr,t),Sf(n,t)}}function op(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xf(n,t))return;e.uniform3iv(this.addr,t),Sf(n,t)}}function sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xf(n,t))return;e.uniform4iv(this.addr,t),Sf(n,t)}}function cp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xf(n,t))return;e.uniform2uiv(this.addr,t),Sf(n,t)}}function up(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xf(n,t))return;e.uniform3uiv(this.addr,t),Sf(n,t)}}function dp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xf(n,t))return;e.uniform4uiv(this.addr,t),Sf(n,t)}}function fp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(df.compareFunction=515,a=df):a=uf,n.setTexture2D(t||a,i)}function pp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pf,i)}function mp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||mf,i)}function hp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ff,i)}function gp(e){switch(e){case 5126:return wf;case 35664:return Tf;case 35665:return Ef;case 35666:return ep;case 35674:return tp;case 35675:return np;case 35676:return rp;case 5124:case 35670:return ip;case 35667:case 35671:return ap;case 35668:case 35672:return op;case 35669:case 35673:return sp;case 5125:return cp;case 36294:return lp;case 36295:return up;case 36296:return dp;case 35678:case 36198:case 36298:case 36306:case 35682:return fp;case 35679:case 36299:case 36307:return pp;case 35680:case 36300:case 36308:case 36293:return mp;case 36289:case 36303:case 36311:case 36292:return hp}}function _p(e,t){e.uniform1fv(this.addr,t)}function vp(e,t){let n=bf(t,this.size,2);e.uniform2fv(this.addr,n)}function yp(e,t){let n=bf(t,this.size,3);e.uniform3fv(this.addr,n)}function bp(e,t){let n=bf(t,this.size,4);e.uniform4fv(this.addr,n)}function xp(e,t){let n=bf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sp(e,t){let n=bf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cp(e,t){let n=bf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wp(e,t){e.uniform1iv(this.addr,t)}function Tp(e,t){e.uniform2iv(this.addr,t)}function Ep(e,t){e.uniform3iv(this.addr,t)}function em(e,t){e.uniform4iv(this.addr,t)}function tm(e,t){e.uniform1uiv(this.addr,t)}function nm(e,t){e.uniform2uiv(this.addr,t)}function rm(e,t){e.uniform3uiv(this.addr,t)}function im(e,t){e.uniform4uiv(this.addr,t)}function am(e,t,n){let r=this.cache,i=t.length,a=Cf(n,i);xf(r,a)||(e.uniform1iv(this.addr,a),Sf(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||uf,a[e])}function om(e,t,n){let r=this.cache,i=t.length,a=Cf(n,i);xf(r,a)||(e.uniform1iv(this.addr,a),Sf(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pf,a[e])}function sm(e,t,n){let r=this.cache,i=t.length,a=Cf(n,i);xf(r,a)||(e.uniform1iv(this.addr,a),Sf(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||mf,a[e])}function cm(e,t,n){let r=this.cache,i=t.length,a=Cf(n,i);xf(r,a)||(e.uniform1iv(this.addr,a),Sf(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ff,a[e])}function lm(e){switch(e){case 5126:return _p;case 35664:return vp;case 35665:return yp;case 35666:return bp;case 35674:return xp;case 35675:return Sp;case 35676:return Cp;case 5124:case 35670:return wp;case 35667:case 35671:return Tp;case 35668:case 35672:return Ep;case 35669:case 35673:return em;case 5125:return tm;case 36294:return nm;case 36295:return rm;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return cm}}var um=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gp(t.type)}},dm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lm(t.type)}},fm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},pm=/(\w+)(\])?(\[|\.)?/g;function mm(e,t){e.seq.push(t),e.map[t.id]=t}function hm(e,t,n){let r=e.name,i=r.length;for(pm.lastIndex=0;;){let a=pm.exec(r),o=pm.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){mm(n,l===void 0?new um(s,e,t):new dm(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fm(s),mm(n,e)),n=e}}}var gm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hm(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _m(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var vm=37297,ym=0;function bm(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var xm=new z;function Sm(e){vn._getMatrix(xm,vn.workingColorSpace,e);let t=`mat3( ${xm.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Cm(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+bm(e.getShaderSource(t),r)}return i}function wm(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Tm=new R;function Em(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function eh(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function th(e){return e!==``}function nh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ih=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(e){return e.replace(ih,sh)}var oh=new Map;function sh(e,t){let n=U[t];if(n===void 0){let e=oh.get(t);if(e!==void 0)n=U[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return ah(n)}var ch=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(e){return e.replace(ch,uh)}function uh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function fh(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function ph(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function mh(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function hh(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function gh(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=fh(n),d=ph(n),f=mh(n),p=hh(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(th).join(`
`),h=Em(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(th).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(th).join(`
`)).length>0&&(v+=`
`)):(_=[dh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(th).join(`
`),v=[dh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:wm(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,function(e,t){let n=Sm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vn.getLuminanceCoefficients(Tm),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Tm.x.toFixed(4)}, ${Tm.y.toFixed(4)}, ${Tm.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(th).join(`
`)),s=ah(s),s=nh(s,n),s=rh(s,n),c=ah(c),c=nh(c,n),c=rh(c,n),s=lh(s),c=lh(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=_m(a,a.VERTEX_SHADER,b),C=_m(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,i=a.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=i.trim(),l=!0,u=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=Cm(a,S,`vertex`),n=Cm(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new gm(a,g),E=eh(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,vm)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ym++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var _h=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yh(e),t.set(e,n)),n}},yh=class{constructor(e){this.id=_h++,this.code=e,this.usedTimes=0}};function bh(e,t,n,r,i,a,o){let s=new _i,c=new vh,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=Tu[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=_.isInstancedMesh===!0,ne=_.isBatchedMesh===!0,re=!!a.map,M=!!a.matcap,ie=!!x,ae=!!a.aoMap,oe=!!a.lightMap,se=!!a.bumpMap,ce=!!a.normalMap,le=!!a.displacementMap,ue=!!a.emissiveMap,de=!!a.metalnessMap,fe=!!a.roughnessMap,pe=a.anisotropy>0,me=a.clearcoat>0,he=a.dispersion>0,ge=a.iridescence>0,_e=a.sheen>0,N=a.transmission>0,ve=pe&&!!a.anisotropyMap,ye=me&&!!a.clearcoatMap,be=me&&!!a.clearcoatNormalMap,P=me&&!!a.clearcoatRoughnessMap,xe=ge&&!!a.iridescenceMap,F=ge&&!!a.iridescenceThicknessMap,Se=_e&&!!a.sheenColorMap,Ce=_e&&!!a.sheenRoughnessMap,we=!!a.specularMap,Te=!!a.specularColorMap,Ee=!!a.specularIntensityMap,et=N&&!!a.transmissionMap,tt=N&&!!a.thicknessMap,nt=!!a.gradientMap,rt=!!a.alphaMap,it=a.alphaTest>0,at=!!a.alphaHash,ot=!!a.extensions,st=0;a.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ne,batchingColor:ne&&_._colorsTexture!==null,instancing:j,instancingColor:j&&_.instanceColor!==null,instancingMorph:j&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:gt,alphaToCoverage:!!a.alphaToCoverage,map:re,matcap:M,envMap:ie,envMapMode:ie&&x.mapping,envMapCubeUVHeight:S,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:f&&le,emissiveMap:ue,normalMapObjectSpace:ce&&a.normalMapType===1,normalMapTangentSpace:ce&&a.normalMapType===0,metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:ve,clearcoat:me,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:P,dispersion:he,iridescence:ge,iridescenceMap:xe,iridescenceThicknessMap:F,sheen:_e,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:N,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:a.combine,mapUv:re&&h(a.map.channel),aoMapUv:ae&&h(a.aoMap.channel),lightMapUv:oe&&h(a.lightMap.channel),bumpMapUv:se&&h(a.bumpMap.channel),normalMapUv:ce&&h(a.normalMap.channel),displacementMapUv:le&&h(a.displacementMap.channel),emissiveMapUv:ue&&h(a.emissiveMap.channel),metalnessMapUv:de&&h(a.metalnessMap.channel),roughnessMapUv:fe&&h(a.roughnessMap.channel),anisotropyMapUv:ve&&h(a.anisotropyMap.channel),clearcoatMapUv:ye&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:be&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:F&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&h(a.sheenRoughnessMap.channel),specularMapUv:we&&h(a.specularMap.channel),specularColorMapUv:Te&&h(a.specularColorMap.channel),specularIntensityMapUv:Ee&&h(a.specularIntensityMap.channel),transmissionMapUv:et&&h(a.transmissionMap.channel),thicknessMapUv:tt&&h(a.thicknessMap.channel),alphaMapUv:rt&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ce||pe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(re||rt),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:re&&a.map.isVideoTexture===!0&&vn.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&a.emissiveMap.isVideoTexture===!0&&vn.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:ot&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&a.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=Tu[t];n=ls.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new gh(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function xh(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Sh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ch(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wh(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Sh),r.length>1&&r.sort(t||Ch),i.length>1&&i.sort(t||Ch)}}}function Th(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new wh,e.set(t,[i])):n>=r.length?(i=new wh,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Eh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new R,color:new V};break;case`SpotLight`:n={position:new R,direction:new R,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function eg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var tg=0;function ng(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function rg(e){let t=new Eh,n=eg(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new R);let i=new R,a=new B,o=new B;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(ng);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=tg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function ig(e){let t=new rg(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function ag(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ig(e),t.set(n,[a])):r>=i.length?(a=new ig(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cg(e,t,n){let r=new bc,i=new L,a=new L,o=new nr,s=new yl({depthPacking:mt}),c=new bl,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:og,fragmentShader:sg}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new go;h.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ts(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let c=0,u=t.length;c<u;c++){let u=t[c],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();if(i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:l,magFilter:l};f.map!==null&&f.map.dispose(),f.map=new ir(i.x,i.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),p.viewport(o),f.updateMatrices(u,e),r=f.getFrustum(),x(n,s,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,s),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,u,f)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new ir(i.x,i.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var lg={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function ug(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=lg[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new V(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(ee)[1]),k=A>=1);let te=null,j={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),M=new nr().fromArray(ne),ie=new nr().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(ce(e.BLEND),f=!1);else if(f===!1&&(se(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(le[n],le[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function fe(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function me(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==T&&(k&&e.lineWidth(t),T=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+O-1:te);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){M.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),M.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},te=null,j={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new V(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,M.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function dg(e,t,n,r,i,a,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new L,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):dn(`canvas`)}function w(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?_t:vn.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=e.target;t.removeEventListener(`dispose`,ee),ne(t),t.isVideoTexture&&y.delete(t)}function j(e){let t=e.target;t.removeEventListener(`dispose`,j),M(t)}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=x.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&x.delete(n)}r.remove(e)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=x.get(i);delete a[n.__cacheKey],h.memory.textures--}function M(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(i[t])}r.remove(t)}let ie=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let se={[o]:e.REPEAT,[s]:e.CLAMP_TO_EDGE,[c]:e.MIRRORED_REPEAT},ce={[l]:e.NEAREST,[u]:e.NEAREST_MIPMAP_NEAREST,[d]:e.NEAREST_MIPMAP_LINEAR,[f]:e.LINEAR,[p]:e.LINEAR_MIPMAP_NEAREST,[m]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=ae(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=vn.getPrimaries(vn.workingColorSpace),r=o.colorSpace===``?null:vn.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=w(o.image,!1,i.maxTextureSize);p=F(o,p);let m=a.convert(o.format,o.colorSpace),h=a.convert(o.type),g=O(o.internalFormat,m,h,o.colorSpace,o.isVideoTexture);ue(c,o);let _,v=o.mipmaps,y=o.isVideoTexture!==!0,b=d.__version===void 0||l===!0,x=u.dataReady,S=A(o,p);if(o.isDepthTexture)g=k(o.format===te,o.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,g,p.width,p.height,0,m,h,null));else if(o.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data);o.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,S,g,p.width,p.height),x&&pe(o,p,m,h)):n.texImage2D(e.TEXTURE_2D,0,g,p.width,p.height,0,m,h,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,p.depth);for(let t=0,r=v.length;t<r;t++)if(_=v[t],o.format!==1023){if(m!==null){if(y){if(x){if(o.layerUpdates.size>0){let r=xu(_.width,_.height,o.format,o.type);for(let i of o.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,p.depth,m,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,p.depth,0,_.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,p.depth,m,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,p.depth,0,m,h,_.data)}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(o.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,p.width,p.height,p.depth),x){if(o.layerUpdates.size>0){let t=xu(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,h,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,p.width,p.height,p.depth,0,m,h,p.data)}else if(o.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,S,g,p.width,p.height,p.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)):n.texImage3D(e.TEXTURE_3D,0,g,p.width,p.height,p.depth,0,m,h,p.data);else if(o.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,S,g,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<S;i++)n.texImage2D(e.TEXTURE_2D,i,g,t,r,0,m,h,null),t>>=1,r>>=1}}}else if(v.length>0){if(y&&b){let t=Se(v[0]);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,_):n.texImage2D(e.TEXTURE_2D,t,g,m,h,_);o.generateMipmaps=!1}else if(y){if(b){let t=Se(p);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,p)}else n.texImage2D(e.TEXTURE_2D,0,g,m,h,p);T(o)&&E(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=vn.getPrimaries(vn.workingColorSpace),r=o.colorSpace===``?null:vn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=F(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=O(o.internalFormat,g,_,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=A(o,h),C;if(ue(e.TEXTURE_CUBE_MAP,o),f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(o)&&E(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,i,o,s,c,l){let u=a.convert(o.format,o.colorSpace),d=a.convert(o.type),f=O(o.internalFormat,u,d,o.colorSpace),p=r.get(i),m=r.get(o);if(m.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,f,t,r,i.depth,0,u,d,null):n.texImage2D(c,l,f,t,r,0,u,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,m.__webglTexture,0,P(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,m.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=P(n);xe(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=O(o.internalFormat,s,c,o.colorSpace),u=P(n);r&&xe(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,n.width,n.height):xe(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,u,l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function N(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),oe(i.depthTexture,0);let o=a.__webglTexture,s=P(i);if(i.depthTexture.format===1026)xe(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)xe(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?N(i.__webglFramebuffer[0],t):N(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[],be=[];function P(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function F(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ie;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,o=r.get(t),s=r.get(i);t.addEventListener(`dispose`,j);let c=t.textures,l=t.isWebGLCubeRenderTarget===!0,u=c.length>1;if(u||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,h.memory.textures++),l){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(u)for(let t=0,n=c.length;t<n;t++){let n=r.get(c[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&xe(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<c.length;n++){let r=c[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),l=O(r.internalFormat,i,s,r.colorSpace,t.isXRRenderTarget===!0),u=P(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(l){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)&&E(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(u){for(let i=0,a=c.length;i<a;i++){let a=c[i],s=r.get(a),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,s.__webglTexture),ue(l,a),ge(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,l,0),T(a)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),ue(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)&&E(r),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let d=t.texture.mipmaps;d&&d.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(ye.length=0,be.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(ye.push(c),be.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,be)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=xe}function fg(e,t){return{convert:function(n,r=``){let i,a=vn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fs({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ts(new gl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gg=class extends Ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,g=new hg,_={},v=t.getContextAttributes(),y=null,x=null,S=[],C=[],w=new L,E=null,D=new _s;D.viewport=new nr;let O=new _s;O.viewport=new nr;let k=[D,O],j=new uu,ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new Ts,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new Ts,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new Ts,S[e]=t),t.getHandSpace()};function M(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}ne=null,re=null,g.reset();for(let e in _)delete _[e];e.setRenderTarget(y),f=null,d=null,u=null,r=null,x=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?te:ee,a=v.stencil?T:b);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ir(d.textureWidth,d.textureHeight,{format:A,type:h,depthTexture:new tl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ir(f.framebufferWidth,f.framebufferHeight,{format:A,type:h,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}let oe=new R,se=new R;function ce(e,t,n){oe.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=oe.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(ne!==j.near||re!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ne=j.near,re=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&3,O.layers.mask=j.layers.mask&5;let i=e.parent,a=j.cameras;le(j,i);for(let e=0;e<a.length;e++)le(a[e],i);a.length===2?ce(j,D,O):j.projectionMatrix.copy(D.projectionMatrix),ue(e,j,i)};function ue(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Et*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(j)},this.getCameraTexture=function(e){return _[e]};let de=null,fe=new Cu;fe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=k[n];o===void 0&&(o=new _s,o.layers.enable(n),o.viewport=new nr,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new nl,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}de&&de(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){de=e},this.dispose=function(){}}},_g=new gi,vg=new B;function yg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,_g.copy(o),_g.x*=-1,_g.y*=-1,_g.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(_g.y*=-1,_g.z*=-1),e.envMapRotation.value.setFromMatrix4(vg.makeRotationFromEuler(_g)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cs(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(e,c):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function bg(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var xg=class{constructor(e={}){let{canvas:t=fn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),g=new Int32Array(4),_=null,v=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,C=!1;this._outputColorSpace=ht;let w=0,T=0,E=null,D=-1,O=null,k=new nr,A=new nr,ee=null,te=new V(0),j=0,ne=t.width,re=t.height,M=1,ie=null,ae=null,oe=new nr(0,0,ne,re),se=new nr(0,0,ne,re),ce=!1,le=new bc,ue=!1,de=!1,fe=new B,pe=new R,me=new nr,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return E===null?M:1}let N=n;function ve(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,yt,!1),t.addEventListener(`webglcontextcreationerror`,bt,!1),N===null){let t=`webgl2`;if((N=ve(t,e))===null)throw ve(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let ye,be,P,xe,F,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt;function mt(){ye=new rf(N),ye.init(),dt=new fg(N,ye),be=new ad(N,ye,e,dt),P=new ug(N,ye),be.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),xe=new sf(N),F=new xh,Se=new dg(N,ye,P,F,be,dt,xe),Ce=new sd(x),we=new nf(x),Te=new wu(N),ft=new rd(N,Te),Ee=new af(N,Te,xe,ft),et=new lf(N,Ee,Te,xe),ct=new cf(N,be,Se),at=new od(F),tt=new bh(x,Ce,we,ye,be,ft,at),nt=new yg(x,F),rt=new Th,it=new ag(ye),st=new nd(x,Ce,we,P,et,f,s),ot=new cg(x,et,be),pt=new bg(N,xe,be,P),lt=new id(N,ye,xe),ut=new of(N,ye,xe),xe.programs=tt.programs,x.capabilities=be,x.extensions=ye,x.properties=F,x.renderLists=rt,x.shadowMap=ot,x.state=P,x.info=xe}mt();let _t=new gg(x,N);this.xr=_t,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return M},this.setPixelRatio=function(e){e!==void 0&&(M=e,this.setSize(ne,re,!1))},this.getSize=function(e){return e.set(ne,re)},this.setSize=function(e,n,r=!0){_t.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ne=e,re=n,t.width=Math.floor(e*M),t.height=Math.floor(n*M),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ne*M,re*M).floor()},this.setDrawingBufferSize=function(e,n,r){ne=e,re=n,M=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(k)},this.getViewport=function(e){return e.copy(oe)},this.setViewport=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),P.viewport(k.copy(oe).multiplyScalar(M).round())},this.getScissor=function(e){return e.copy(se)},this.setScissor=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),P.scissor(A.copy(se).multiplyScalar(M).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(e){P.setScissorTest(ce=e)},this.setOpaqueSort=function(e){ie=e},this.setTransparentSort=function(e){ae=e},this.getClearColor=function(e){return e.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=st.getClearColor(),r=st.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,N.clearBufferiv(N.COLOR,0,g))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),st.dispose(),rt.dispose(),it.dispose(),F.dispose(),Ce.dispose(),we.dispose(),et.dispose(),ft.dispose(),pt.dispose(),tt.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,Tt),_t.removeEventListener(`sessionend`,Et),en.stop()};function vt(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function yt(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=xe.autoReset,t=ot.enabled,n=ot.autoUpdate,r=ot.needsUpdate,i=ot.type;mt(),xe.autoReset=e,ot.enabled=t,ot.autoUpdate=n,ot.needsUpdate=r,ot.type=i}function bt(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xt(e){let t=e.target;t.removeEventListener(`dispose`,xt),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){tt.releaseProgram(e)}),e.isShaderMaterial&&tt.releaseShaderCache(e))})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=he);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=cn(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ee.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ft.setup(i,r,s,n,c);let h,g=lt;if(c!==null&&(h=Te.get(c),(g=ut).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*_e()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*_e()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)mn(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ct(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,L(e,t,n),e.side=0,e.needsUpdate=!0,L(e,t,n),e.side=2):L(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),v=it.get(n),v.init(t),b.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ct(a,n,e),r.add(a)}else Ct(t,n,e),r.add(t)}}),v=b.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){F.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new Cu;en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,_t.setAnimationLoop(e),e===null?en.stop():en.start()},_t.addEventListener(`sessionstart`,Tt),_t.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(x,e,t,E),v=it.get(e,b.length),v.init(t),b.push(v),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),le.setFromProjectionMatrix(fe,St,t.reversedDepth),de=this.localClippingEnabled,ue=at.init(this.clippingPlanes,de),_=rt.get(e,y.length),_.init(),y.push(_),_t.enabled===!0&&_t.isPresenting===!0){let e=x.xr.getDepthSensingMesh();e!==null&&I(e,t,-1/0,x.sortObjects)}I(e,t,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(ie,ae),(ge=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&st.addToRenderList(_,e),this.info.render.frame++,ue===!0&&at.beginShadows();let n=v.state.shadowsArray;ot.render(n,e,t),ue===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=_.opaque,i=_.transmissive;if(v.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)nn(r,i,e,n[t]);ge&&st.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];tn(_,e,r,r.viewport)}}else i.length>0&&nn(r,i,e,t),ge&&st.render(e),tn(_,e,t);E!==null&&T===0&&(Se.updateMultisampleRenderTarget(E),Se.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(x,e,t),ft.resetDefaultState(),D=-1,O=null,b.pop(),b.length>0?(v=b[b.length-1],ue===!0&&at.setGlobalState(x.clippingPlanes,v.state.camera)):v=null,y.pop(),_=y.length>0?y[y.length-1]:null};function I(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||le.intersectsSprite(e)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let t=et.update(e),i=e.material;i.visible&&_.push(e,t,i,n,me.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||le.intersectsObject(e))){let t=et.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),me.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,me.z,o)}}else i.visible&&_.push(e,t,i,n,me.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)I(i[e],t,n,r)}function tn(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;v.setupLightsView(n),ue===!0&&at.setGlobalState(x.clippingPlanes,n),r&&P.viewport(k.copy(r)),i.length>0&&rn(i,t,n),a.length>0&&rn(a,t,n),o.length>0&&rn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function nn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[r.id]===void 0&&(v.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:ye.has(`EXT_color_buffer_half_float`)||ye.has(`EXT_color_buffer_float`)?S:h,minFilter:m,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vn.workingColorSpace}));let a=v.state.transmissionRenderTarget[r.id],o=r.viewport||k;a.setSize(o.z*x.transmissionResolutionScale,o.w*x.transmissionResolutionScale);let s=x.getRenderTarget(),c=x.getActiveCubeFace(),l=x.getActiveMipmapLevel();x.setRenderTarget(a),x.getClearColor(te),(j=x.getClearAlpha())<1&&x.setClearColor(0xffffff,.5),x.clear(),ge&&st.render(n);let u=x.toneMapping;x.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),v.setupLightsView(r),ue===!0&&at.setGlobalState(x.clippingPlanes,r),rn(e,n,r),Se.updateMultisampleRenderTarget(a),Se.updateRenderTargetMipmap(a),ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,an(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(Se.updateMultisampleRenderTarget(a),Se.updateRenderTargetMipmap(a))}x.setRenderTarget(s,c,l),x.setClearColor(te,j),d!==void 0&&(r.viewport=d),x.toneMapping=u}function rn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&an(o,t,n,s,l,c)}}function an(e,t,n,r,i,a){e.onBeforeRender(x,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(x,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=2):x.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(x,t,n,r,i,a)}function L(e,t,n){t.isScene!==!0&&(t=he);let r=F.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=tt.getParameters(e,i.state,a,t,n),c=tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?we:Ce).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xt),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return sn(e,s),u}else s.uniforms=tt.getUniforms(e),e.onBeforeCompile(s,x),u=tt.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=at.uniform),sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function on(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function sn(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function cn(e,t,n,r,i){t.isScene!==!0&&(t=he),Se.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:gt,c=(r.isMeshStandardMaterial?we:Ce).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=x.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=F.get(r),y=v.state.lights;if(ue===!0&&(de===!0||e!==O)){let t=e===O&&r.id===D;at.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==y.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==at.numPlanes||_.numIntersection!==at.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let S=_.currentProgram;b===!0&&(S=L(r,t,i));let C=!1,w=!1,T=!1,k=S.getUniforms(),A=_.uniforms;if(P.useProgram(S.program)&&(T=w=C=!0),r.id!==D&&(D=r.id,w=!0),C||O!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(N,`projectionMatrix`,e.projectionMatrix),k.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(N,pe.setFromMatrixPosition(e.matrixWorld)),be.logarithmicDepthBuffer&&k.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),O!==e&&(O=e,T=w=!0)}if(i.isSkinnedMesh){k.setOptional(N,i,`bindMatrix`),k.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(N,`boneTexture`,e.boneTexture,Se))}i.isBatchedMesh&&(k.setOptional(N,i,`batchingTexture`),k.setValue(N,`batchingTexture`,i._matricesTexture,Se),k.setOptional(N,i,`batchingIdTexture`),k.setValue(N,`batchingIdTexture`,i._indirectTexture,Se),k.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(N,`batchingColorTexture`,i._colorsTexture,Se));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ct.update(i,n,S),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,k.setValue(N,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),w&&(k.setValue(N,`toneMappingExposure`,x.toneMappingExposure),_.needsLights&&z(A,T),a&&r.fog===!0&&nt.refreshFogUniforms(A,a),nt.refreshMaterialUniforms(A,r,M,re,v.state.transmissionRenderTarget[e.id]),gm.upload(N,on(_),A,Se)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gm.upload(N,on(_),A,Se),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(N,`center`,i.center),k.setValue(N,`modelViewMatrix`,i.modelViewMatrix),k.setValue(N,`normalMatrix`,i.normalMatrix),k.setValue(N,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pt.update(n,S),pt.bind(n,S)}}return S}function z(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let ln=N.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=F.get(e);if(s.__useDefaultFramebuffer!==void 0)P.bindFramebuffer(N.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)Se.setupRenderTarget(e);else if(s.__hasExternalTextures)Se.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Se.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&Se.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,k.copy(e.viewport),A.copy(e.scissor),ee=e.scissorTest}else k.copy(oe).multiplyScalar(M).floor(),A.copy(se).multiplyScalar(M).floor(),ee=ce;if(n!==0&&(i=ln),P.bindFramebuffer(N.FRAMEBUFFER,i)&&r&&P.drawBuffers(e,i),P.viewport(k),P.scissor(A),P.setScissorTest(ee),a){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!be.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!be.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),N.readPixels(t,n,r,i,dt.convert(c),dt.convert(l),a))}finally{let e=E===null?null:F.get(E).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!be.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!be.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),N.readPixels(t,n,r,i,dt.convert(l),dt.convert(u),0);let f=E===null?null:F.get(E).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,f);let p=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await hn(N,p,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.deleteBuffer(d),N.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Se.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()};let un=N.createFramebuffer(),dn=N.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(mn(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dt.convert(t.format),_=dt.convert(t.type),v;t.isData3DTexture?(Se.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Se.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(Se.setTexture2D(t,0),v=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(N.UNPACK_ROW_LENGTH),b=N.getParameter(N.UNPACK_IMAGE_HEIGHT),x=N.getParameter(N.UNPACK_SKIP_PIXELS),S=N.getParameter(N.UNPACK_SKIP_ROWS),C=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,l),N.pixelStorei(N.UNPACK_SKIP_ROWS,u),N.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,o,s,f,p,o,s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,un),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,dn);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,o,s,f,p,o,s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(N.UNPACK_ROW_LENGTH,y),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(N.UNPACK_SKIP_PIXELS,x),N.pixelStorei(N.UNPACK_SKIP_ROWS,S),N.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&Se.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Se.setTextureCube(e,0):e.isData3DTexture?Se.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Se.setTexture2DArray(e,0):Se.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,P.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=vn._getUnpackColorSpace()}},G={dot:0,bubble:1,ring:2,spark:3,coin:4,burst:6,streak:7,star:8,heart:9,mark:10,foam:11,link:12,film:13,aim:14,note:15,rewind:16},Sg=()=>({shape:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,wait:0,age:1,life:0,from:.1,to:.1,quick:1,drag:0,lift:0,turn:0,spin:0,r:1,g:1,b:1,a:1,fade:.5,light:0,near:0,seed:0,tail:0,counter:0,flat:0,flow:0,over:!1,mine:!1}),Cg=Sg(),wg=class{plenty=1;flow=0;all;next=0;goal=new R;seed=1;constructor(e){this.all=Array.from({length:e},Sg)}random(e=0,t=1){return this.seed=this.seed*16807%0x7fffffff,e+(t-e)*this.seed/0x7fffffff}some(e){return Math.max(1,Math.round(e*this.plenty))}add(e,t,n,r,i,a,o,s,c=1){let l=this.all[this.next];return this.next=(this.next+1)%this.all.length,Object.assign(l,Cg),l.shape=e,l.x=t,l.y=n,l.z=r,l.life=i,l.age=0,l.from=a,l.to=o,l.a=c,l.r=s[0],l.g=s[1],l.b=s[2],l.seed=this.random(),l.flow=this.flow,l}clear(){for(let e of this.all)e.age=e.life=0}update(e,t,n){let{dt:r,camera:i}=e,{speed:a}=e.swim.me,o=this.goal.set(.88,.86,.5).unproject(i).sub(i.position).normalize().multiplyScalar(5).add(i.position);for(let i of this.all){if(i.age>=i.life)continue;if(i.wait>0){i.wait-=r;continue}i.age+=r;let s=i.age/i.life;if(s>=1)continue;let c=Math.exp(-i.drag*r);if(i.vx*=c,i.vy=i.vy*c+i.lift*r,i.vz*=c,i.x+=i.vx*r,i.y+=i.vy*r,i.z+=(i.vz+(i.counter?a:i.flow))*r,!i.over&&i.y>-.06&&(i.y=-.06,i.shape===G.bubble)||i.over&&i.y<0&&i.vy<0&&!i.flat){i.age=i.life;continue}i.turn+=i.spin*r;let l=i.over?n:t,u=i.x,d=i.y,f=e.z-i.z;i.mine&&(u+=e.x,d+=e.y,f=-i.z);let p=i.from+(i.to-i.from)*(1-(1-s)**i.quick);if(i.counter){let e=Math.max(0,(s-.3)/.7),t=e*e*(3-2*e);u+=(o.x-u)*t,d+=(o.y-d)*t,f+=(o.z-f)*t,p*=1-.62*t}let m=l.start(i.shape,u,d,f,p);m.r=i.r,m.g=i.g,m.b=i.b,m.a=i.a*Math.min(1,(1-s)/i.fade),m.turn=i.turn,m.light=i.light,m.near=i.near,m.seed=i.seed,m.t=s,m.flat=i.flat,i.tail&&(m.wayX=i.vx*i.tail,m.wayY=i.vy*i.tail,m.wayZ=-i.vz*i.tail),l.put()}}},Tg=[0,0,0,0],Eg=new V,e_=new Map;function K(e){let t=e_.get(e);return t||(Eg.setHex(e),t=[Eg.r,Eg.g,Eg.b],e_.set(e,t)),t}var t_=(e,t,n)=>e+(t-e)*n,n_=(e,t,n)=>[t_(e[0],t[0],n),t_(e[1],t[1],n),t_(e[2],t[2],n)],r_=(e,t=0,n=1)=>e<t?t:e>n?n:e,i_=(e,t,n)=>{let r=r_((n-e)/(t-e));return r*r*(3-2*r)},a_=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},o_=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],s_=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n];function c_(e,t){let n=e.pos.slice(),r=e.nor.slice(),i=e.idx.slice();for(let e=0;e<n.length;e+=3)n[e]=-n[e],r[e]=-r[e];for(let e=0;e<i.length;e+=3){let t=i[e+1];i[e+1]=i[e+2],i[e+2]=t}let a=e.bone?.map((e,n)=>n%8<4&&t?t(e):e);return{pos:n,nor:r,col:e.col,glow:e.glow,idx:i,bone:a}}var l_=class{pos=[];nor=[];col=[];glow=[];rig=[];bones=[];weights=[];idx=[];add(e,t=Tg){let n=this.pos.length/3,r=e.pos.length/3;for(let t=0;t<e.pos.length;t++)this.pos.push(e.pos[t]),this.nor.push(e.nor[t]),this.col.push(e.col[t]);for(let n=0;n<r;n++)if(this.glow.push(e.glow[n]),typeof t==`number`)this.bones.push(t,0,0,0),this.weights.push(1,0,0,0);else if(e.bone)for(let t=0;t<4;t++)this.bones.push(e.bone[n*8+t]),this.weights.push(e.bone[n*8+4+t]);else{let r=typeof t==`function`?t(e.pos[n*3],e.pos[n*3+1],e.pos[n*3+2]):t;this.rig.push(r[0],r[1],r[2],r[3])}for(let t of e.idx)this.idx.push(n+t);return this}both(e,t=Tg){return this.add(e,t).add(c_(e),t)}get triangles(){return this.idx.length/3}geometry(){let e=new go,t=this.pos.length/3;if(e.setAttribute(`position`,new ao(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new ao(new Float32Array(this.nor),3)),e.setAttribute(`color`,new ao(new Float32Array(this.col),3)),e.setAttribute(`aGlow`,new ao(new Float32Array(this.glow),1)),this.bones.length===t*4)e.setAttribute(`aBone`,new ao(new Uint8Array(this.bones),4)),e.setAttribute(`aWeight`,new ao(new Float32Array(this.weights),4));else if(this.rig.length===t*4)e.setAttribute(`aRig`,new ao(new Float32Array(this.rig),4));else throw Error(`a model mixes bones and simple movement`);return e.setIndex(new ao(t>65535?new Uint32Array(this.idx):new Uint16Array(this.idx),1)),e.computeBoundingSphere(),e}},u_=K(0xffffff),d_=K(0xe8fbff),f_=K(0xbdf0ff),p_=K(3729663),m_=K(0xffc414),h_=K(0xff62d8),g_=K(0xffb43a),__=K(0xff6a1a),v_=K(0xff4460);K(5111712);var y_=[p_,p_,m_,__,h_,K(0xa070ff)],b_=e=>y_[Math.min(e,y_.length-1)],x_=Math.PI*2;function S_(e,t,n,r,i,a,o,s=.2){for(let c=e.some(i);c>0;c--){let i=e.random(0,x_),c=e.random(-1,1),l=Math.sqrt(1-c*c),u=a*e.random(.35,1),d=o*e.random(.4,1.2),f=e.add(G.bubble,t+Math.cos(i)*s,n+c*s,r,e.random(.6,1.3),d*.5,d,f_,.9);f.vx=Math.cos(i)*l*u,f.vy=c*u,f.vz=Math.sin(i)*l*u,f.drag=3.4,f.lift=3.2,f.quick=4,f.fade=.25}}function C_(e,t,n,r,i,a,o,s,c=.6){for(let l=e.some(i);l>0;l--){let i=e.random(0,x_),l=a*e.random(.5,1),u=c*e.random(.6,1),d=Math.min(.2,o*e.random(.6,1.3)),f=e.add(G.spark,t,n,r,u,d,0,s,.7);f.vx=Math.cos(i)*l,f.vy=Math.sin(i)*l,f.vz=e.random(-.4,.4)*l,f.drag=4,f.light=.9,f.turn=e.random(0,1.5),f.spin=e.random(-3,3)}}function w_(e,t,n,r,i,a,o,s,c=1,l=0){let u=e.add(G.ring,t,n,r,o,i,a,s,Math.min(c,2/Math.max(2,a)));u.quick=2.6,u.light=.3,u.wait=l,u.near=.5,u.fade=.8}function T_(e,t,n,r,i,a,o=0){for(let s=0;s<i;s++){let c=s/i*x_+e.random(0,.8),l=a*e.random(.6,1),u=e.add(G.coin,t,n,r,e.random(.58,.8)+s*.025,.06,.055,m_);u.vx=Math.cos(c)*l,u.vy=Math.sin(c)*l+1.2,u.vz=e.random(-1,2),u.drag=2.8,u.quick=5,u.counter=1,u.wait=o,u.fade=.27}}function E_(e,t,n,r,i,a,o){let s=b_(a),c=1+.12*Math.min(a-1,6),l=Math.min(i*c,.75),u=.055,d=e.add(G.dot,t,n,r,.08499999999999999,l,l*.5,u_,.28);d.light=1,d.fade=.3;let f=e.add(G.dot,t,n,r,.35,l*.7,l*1.6,s,.25);f.light=1,f.quick=4,f.fade=1,f.wait=u;let p=e.add(G.burst,t,n,r,.25,l*.65,l*1.7,s,.45);p.wait=u,p.quick=5,p.fade=.8,p.near=.4,p.light=.85,p.spin=.8,w_(e,t,n,r,l*.8,l*2.1,.36,s,.5,u),a>2&&w_(e,t,n,r,l*.6,l*2.8,.45,u_,.25,.135);for(let i=0;i<7;i++){let a=i/7*x_+.3,o=e.add(G.film,t,n,r,e.random(.25,.45),l*.55,l*.95,s,.45);o.seed=i/7,o.wait=u,o.vx=Math.cos(a)*3.4,o.vy=Math.sin(a)*3.4,o.spin=e.random(-2.4,2.4),o.near=.5,o.quick=3,o.light=.25}S_(e,t,n,r,12+a*2,8*c,.08*c,l*.6),C_(e,t,n,r,8+a*2,9*c,.12*c,s,.6),T_(e,t,n,r,Math.min(2+Math.round(o/4),4),4.5*c,u)}function e1(e,t,n,r,i){w_(e,t,n,r,i*1.9,i*1.05,.28,p_,.9),w_(e,t,n,r,i,i*1.8,.4,u_,.6,.2),S_(e,t,n,r,7,4,.12,i)}function t1(e,t,n,r,i){w_(e,t,n,r,.3,i*.95,.24,p_,.38),S_(e,t,n,r,5,4.5,.09)}function n1(e,t,n,r,i){let a=e.add(G.burst,t,n,r,.4,i,i*2.4,__,.8);a.quick=4,a.fade=.8,a.light=.7,w_(e,t,n,r,i*.7,i*2.2,.4,__,.8),S_(e,t,n,r,18,7,.15,i*.6)}function r1(e,t,n,r){let i=e.add(G.dot,t,n,r,.6,1.2,3.6,__,.3),a=e.add(G.burst,t,n,r,.42,.6,2.7,__,1);i.light=1,i.quick=4,i.fade=1,a.quick=5,a.fade=.8,a.light=.25,a.near=.6,a.spin=.8,w_(e,t,n,r,.7,3,.45,g_,.9),S_(e,t,n,r,16,7,.16,.5);for(let i=e.some(16);i>0;i--){let i=e.random(0,x_),a=e.random(2,8),o=e.add(G.dot,t,n,r,e.random(.7,1.4),e.random(.12,.26),.03,__,1);o.vx=Math.cos(i)*a,o.vy=Math.sin(i)*a,o.vz=e.random(-2,2),o.drag=3,o.lift=-2.4,o.light=.8,o.near=.4}}function i1(e,t,n,r){let i=e.add(G.dot,t,n,r,.45,.8,2.4,__,.32),a=e.add(G.burst,t,n,r,.4,.5,2.1,__,.9);i.light=1,i.quick=4,i.fade=.9,i.near=1.2,a.quick=6,a.fade=.7,a.near=1.4,a.light=.7,w_(e,t,n,r,.6,2.4,.45,f_,.6),S_(e,t,n,r,34,9,.18,.4)}function a1(e,t,n,r){w_(e,t,n,r,.2,1,.26,K(0xb8c4d8),.9);for(let i=0;i<4;i++){let a=.8+i*1.57,o=e.add(G.streak,t,n,r,.2,.07,.03,u_);o.vx=Math.cos(a)*9,o.vy=Math.sin(a)*9,o.tail=.05,o.drag=5,o.near=.9}}function o1(e,t,n,r){let i=e.add(G.ring,t,n,r,.2,.12,.5,f_,.55);i.vz=6,i.quick=3,i.light=.5;for(let i=e.some(5);i>0;i--){let i=e.random(.05,.1),a=e.add(G.bubble,t+e.random(-.15,.15),n+e.random(-.15,.15),r,e.random(.4,.8),i,i*1.3,f_);a.vz=e.random(3,12),a.vx=e.random(-1,1),a.vy=e.random(-.6,1),a.drag=1.5,a.lift=3}}function s1(e,t,n,r){for(let i=0;i<4;i++){let a=e.add(G.bubble,t+e.random(-.1,.1),n,r,.6,.04,.09,f_,.9);a.vz=1,a.vy=e.random(.4,1.2),a.lift=2,a.wait=i*.05}}function c1(e,t){for(let n=0;n<5;n++){let n=e.add(G.streak,t*e.random(.7,1.4),e.random(-.6,.8),e.random(-1,2),.4,.05,.02,u_,.8);n.mine=!0,n.vz=-14,n.tail=.07,n.light=.7}let n=e.add(G.spark,t*.8,.55,.4,.5,.5,.1,p_);n.mine=!0,n.light=.9,n.spin=3,n.near=1}function l1(e){for(let t=0;t<2;t++){let n=e.add(G.ring,0,0,0,.7,.7+t*.3,1.9+t*.5,t?m_:p_,1);n.mine=!0,n.quick=2.5,n.light=.35,n.near=1.2,n.wait=t*.1,n.fade=.8}}function u1(e,t,n,r){let i=e.add(G.dot,t,n,r,1.3,1.2,3.8,m_,.3);i.light=1,i.quick=3,i.fade=.9;let a=e.add(G.burst,t,n,r,.9,.8,3.2,m_,.4);a.light=.9,a.quick=4,a.fade=.9,a.spin=.4,w_(e,t,n,r,.6,3.4,.9,m_,.9);for(let i=0;i<26;i++){let a=i/26*x_*2,o=.5+i*.05,s=i%5==0,c=e.add(s?G.star:G.spark,t+Math.cos(a)*o,n+Math.sin(a)*o,r,e.random(.8,1.3),.04,s?.3:.16,i%3?m_:u_);c.vx=-Math.sin(a)*4+Math.cos(a)*2.4,c.vy=Math.cos(a)*4+Math.sin(a)*2.4,c.drag=2.6,c.lift=2.2,c.wait=i*.012,c.light=.8,c.near=1,c.quick=3,c.fade=.5,c.spin=2}}function d1(e,t,n,r){for(let t=0;t<6;t++){let n=e.add(G.heart,(t-2.5)*.36,e.random(-.2,.5),e.random(-.3,.6),e.random(.8,1.3),.06,.2,v_);n.mine=!0,n.vy=e.random(1,2.2),n.quick=3,n.fade=.3,n.near=1,n.wait=t*.06,n.turn=e.random(-.3,.3)}w_(e,t,n,r,.3,1.8,.5,v_,.9)}function f1(e,t,n,r,i){for(let a=e.some(46);a>0;a--){let o=e.random(0,x_),s=a%3==0,c=e.random(1.4,3.6)*r*(s?.7:1),l=(s?e.random(.22,.46):e.random(.05,.13))*r,u=e.add(s?G.foam:G.dot,t+Math.cos(o)*.45*r,.05,n+Math.sin(o)*.4,e.random(.55,1.1),l*.7,l,d_,s?.7:1);u.over=!0,u.vx=Math.cos(o)*c,u.vz=Math.sin(o)*c+i*.5,u.vy=(s?e.random(1.5,4):e.random(4,8.4))*Math.sqrt(r),u.lift=-13,u.quick=3,u.fade=.4}for(let i=0;i<2;i++){let a=e.add(G.ring,t,.05,n,1.1,.5,(2.6+i*1.6)*r,d_,.45);a.over=!0,a.flat=1,a.wait=i*.14,a.quick=2.2,a.fade=.9}for(let a=e.some(34);a>0;a--){let a=e.random(.05,.2)*r,o=e.add(G.bubble,t+e.random(-.7,.7)*r,e.random(-.7,-.1),n+e.random(-.5,.8),e.random(.7,1.7),a,a*1.2,f_);o.vy=e.random(-6,-1)*r,o.vx=e.random(-2,2),o.vz=i*e.random(.3,1),o.drag=2.4,o.lift=5.5}}var p1=[K(0xff5a6e),K(0xffc21a),K(4188314),K(5941503)],m1=e=>p1[(e%4+4)%4];function h1(e,t,n,r,i,a){for(let o=0;o<3;o++){let s=e.add(G.ring,t,n,r,.75,.7,2.7,m1(i),1);s.wait=o*.13,s.quick=1.6,s.light=.35,s.vz=a,s.fade=.9}let o=e.add(G.note,t+.3,n+.9,r,1,.24,.46,m1(i));o.vz=a,o.vy=1.6,o.vx=.5,o.quick=4,o.fade=.3,o.near=.8,o.turn=-.15}function g1(e,t,n,r,i){w_(e,t,n,r,.6,3,.55,m1(i)),C_(e,t,n,r,12,8,.36,m1(i),.8),S_(e,t,n,r,10,6,.16,.5);for(let a=0;a<3;a++){let o=e.add(G.note,t,n,r,1,.2,.42,m1(i));o.vx=(a-1)*3.4,o.vy=3.6,o.vz=6,o.drag=2.4,o.fade=.3,o.near=.8,o.wait=a*.05}}function _1(e,t,n,r){let i=K(9081e3);for(let a=0;a<9;a++){let a=e.add(G.foam,t+e.random(-.4,.4),n,r,e.random(.6,1),.2,.42,i,.8);a.vx=e.random(-2,2),a.vy=e.random(-1,1.5),a.lift=-4,a.drag=1.6,a.vz=6}}function v1(e,t,n,r,i){let a=e.add(G.dot,t,n+.5,r,1.1,1.5,4,m_,.6);a.light=1,a.quick=2,a.fade=1,w_(e,t,n+.4,r,.5,4,.8,m_);for(let i=e.some(16);i>0;i--){let a=e.add(i%3?G.spark:G.star,t+e.random(-.6,.6),n+.4,r,e.random(.8,1.4),.16,.36,i%2?m_:u_);a.vx=e.random(-2.4,2.4),a.vy=e.random(4,9),a.drag=2.2,a.light=i%3?.8:0,a.spin=4,a.quick=3,a.near=1,a.wait=e.random(0,.25),a.vz=5}i&&T_(e,t,n+.4,r,12,5.5)}function y1(e){let t=e.add(G.star,0,1,1,1.5,.1,.55,m_);t.mine=!0,t.vy=1.3,t.spin=2.2,t.quick=5,t.near=1.5,t.fade=.25;for(let t=0;t<10;t++){let n=t/10*x_,r=e.add(G.spark,0,1.6,1,.9,.34,0,u_);r.mine=!0,r.vx=Math.cos(n)*4.6,r.vy=Math.sin(n)*4.6+.6,r.drag=3,r.light=.8,r.near=1.5,r.wait=.12}}var b1=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),q=(e,t,n)=>e+(t-e)*n,J=(e,t,n)=>{let r=b1((n-e)/(t-e));return r*r*(3-2*r)},Y=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),x1=.62,S1=.9,C1=e=>e.kind===`shark`?e.hz*x1*1.12:Math.max(e.hx,e.hy,.9)*1.42,{sin:w1,cos:T1,abs:E1,hypot:e0}=Math,t0={wave:0,beat:0,jaw:0,lid:0,tilt:0,look:0,glow:0,flap:0,roll:0,size:1,r:1,g:1,b:1},n0={x:0,y:0,z:0,yaw:0,pitch:0},r0=(e,t,n,r)=>{e.r=t,e.g=n,e.b=r};function i0(e,t,n,r){let i=n.id*1.7,a=w1(r*5.2+i);e.beat=3.2,e.wave=.12,e.flap=.55*w1(r*15+i),e.lid=-1,e.tilt=-.25,e.jaw=.3+.2*w1(r*6+i),e.glow=.8,e.look=.4*w1(r*3.4+i),e.roll=.5*w1(r*1.7+i),n0.yaw=r*1.1+i+.5*w1(r*2.3+i),n0.z=.1*a*n.hz,t.dizzy&&(e.lid=.35,e.tilt=-.6,e.beat=.7,e.flap=.15,e.jaw=.55,e.look=w1(r*7),e.roll=.5*w1(r*2.6),n0.yaw=r*2.2)}function a0(e,t,n,r){e.wave=.075,e.beat=1.5+e0(n.vx,n.vy,n.vz)*.12,e.jaw=.05+.04*w1(r*3+n.id),e.lid=-.6,e.flap=.3*w1(r*5+n.id),n.mood===`warn`?(e.lid=-.35,e.tilt=.55,e.jaw=.55,e.glow=1.7,e.beat+=1.2,r0(e,1.22,1.08,.92)):n.mood===`attack`?(e.lid=0,e.tilt=.7,e.jaw=.7,e.glow=2,e.beat+=2):n.mood===`slowed`?(e.lid=.25,e.tilt=-.3,e.beat=.7,e.glow=.6,r0(e,.72,.95,1.25)):n.mood===`angry`&&(e.lid=.05,e.tilt=.95,e.jaw=.5+.2*w1(r*20),e.glow=2,e.beat=5,r0(e,1.55,.62,.5),n0.x=.05*w1(r*47),n0.y=.04*w1(r*39)),n.skin===`puff`&&(e.size=1.08*(1-.06*n.a),n.a>.3&&(e.lid=-.9,e.tilt=.35,e.wave=.02,e.flap=.6*w1(r*22),e.jaw=.1)),n.skin===`angler`&&n.a>.5&&n.mood!==`trapped`&&(r0(e,.03,.035,.07),e.glow=.05,e.lid=.6,e.tilt=0,e.jaw=0,e.beat=.8)}var o0=e=>e.kind===`shark`&&e.a>0&&e.need===1&&(e.mood===`calm`||e.mood===`slowed`)&&E1(e.yaw)>.9;function s0(e,t,n,r){if(e.wave=.062,e.beat=.75+E1(t.vx)*.09,e.jaw=.12,e.tilt=.16,e.lid=0,e.glow=1,e.flap=.1*w1(n*1.4+t.id),o0(t))e.lid=.42,e.tilt=-.5,e.jaw=.34+.14*w1(n*7),e.beat=.45,e.glow=1.7+.7*w1(n*5),e.flap=-.35,e.wave=.045,n0.pitch=.12+.06*w1(n*2);else if(t.mood===`warn`){let i=J(0,1.4,t.moodT);e.jaw=.35+.45*i,e.tilt=.72,e.lid=.1,e.glow=1.6+1.2*i,e.flap=.5,e.beat=1.1+2.6*i,e.wave=.05+.03*i,n0.z=1.1*i,r||(n0.x=.05*i*w1(n*41))}else t.mood===`attack`?(e.jaw=.95,e.tilt=.85,e.lid=.12,e.glow=2.6,e.flap=-.3,e.beat=3.4,e.wave=.05):t.mood===`slowed`?(e.jaw=.2,e.tilt=-.2,e.lid=.3,e.glow=.8,e.beat=.4,e.wave=.04,r0(e,.72,.95,1.2),n0.x=.08*w1(n*9)):t.mood===`angry`&&(e.jaw=.6+.3*w1(n*17),e.tilt=1,e.lid=.05,e.glow=2.6,e.beat=3,e.flap=.5,r0(e,1.5,.66,.6),r||(n0.x=.09*w1(n*39)))}function c0(e,t,n,r,i){e.wave=.036,e.beat=.17,e.flap=.34*w1(r*.75+n.id),e.lid=-.25+.7*J(.93,1,w1(r*.8+n.id)),e.glow=1,e.look=b1(i*.12,-.35,.35),n.mood===`warn`&&(e.lid=-.6,e.glow=1.8)}function l0(e,t){let n=b1((t.moodT-.055)/.28);e.size=(1+.25*w1(Math.min(n*5,1)*Math.PI))*(1-n*n),e.pose.lid=-1,e.pose.tilt=-.5,e.pose.jaw=.8,n0.yaw=n*13,n0.y=2.4*n,n0.z=-5*n,e.roll+=.3*n}function u0(e,t,n){let{dt:r,time:i}=n,a=t.pose,o=t0;if(n0.x=n0.y=n0.z=n0.yaw=n0.pitch=0,e.mood===`gone`)return l0(t,e);o.jaw=o.tilt=o.look=o.roll=o.flap=o.lid=0,o.size=o.glow=1,o.wave=.07,o.beat=1,r0(o,1,1,1),e.kind===`fish`?a0(o,t,e,i):e.kind===`shark`?s0(o,e,i,n.reduced):c0(o,t,e,i,n.x-e.x),e.mood===`trapped`?(i0(o,t,e,i),o.size=e.kind===`shark`?x1:S1):t.dizzy=!1;let s=t.fresh?1:1-Math.exp(-r*(e.mood===`slowed`?6:13)),c=(e,t)=>q(e,t,s);a.wave=c(a.wave,o.wave),a.jaw=c(a.jaw,o.jaw),a.flap=c(a.flap,o.flap),a.lid=c(a.lid,o.lid),a.tilt=c(a.tilt,o.tilt),a.look=c(a.look,o.look),a.glow=c(a.glow,o.glow),a.r=c(a.r,o.r),a.g=c(a.g,o.g),a.b=c(a.b,o.b),t.roll=c(t.roll,o.roll),t.size=c(t.size,o.size),t.cycle+=r*o.beat,a.phase=t.cycle;let l=t.fresh||r<=0?0:b1((e.yaw-t.yaw)/Math.max(r,.004),-5,5);a.turn=Y(a.turn,e.mood===`trapped`?.16*w1(i*4+e.id):-l*.055,7,r),t.yaw=e.yaw,a.puff=e.skin===`puff`?Y(a.puff,e.mood===`trapped`?.25+.2*E1(w1(i*5)):e.a*(1+.05*T1(i*26)),t.fresh?99:14,r):0,t.bump=Math.max(0,t.bump-r*4),a.glow+=t.bump*1.5,t.fresh=!1}var{sin:d0,cos:f0,hypot:p0,PI:m0}=Math,h0=46,g0=(e,t,n)=>{e.brush.r=t[0],e.brush.g=t[1],e.brush.b=t[2],e.brush.a=n},_0=(e,t)=>t.z-e.z-e.vz*t.lead,v0=(e,t)=>e.x+e.vx*t.lead,y0=(e,t)=>e.y+e.vy*t.lead,b0=.034,x0=1.4,S0=0;function C0(e,t,n,r,i,a,o,s){let c=Math.max(i*1.45,-r*b0),l=e.start(G.dot,t,n,r-.5,c*1.5);l.light=1,g0(e,__,.32*o*(.5+.5*a)),e.put();let u=e.start(G.mark,t,n,r,c*1.12);u.t=a,u.turn=s,u.near=i,u.light=.15,g0(e,a>.75?__:g_,o),e.put()}function w0(e,t,n){let r=_0(t,n),i=J(1.5,5,-r-t.hz);if(-r>h0||!i||t.skin===`ember`&&S0++)return;let a=t.kind===`boat`?-t.hy*.4:0;C0(e,v0(t,n),Math.min(y0(t,n)+a,-.5),r+t.hz*.5,Math.max(t.hx,t.hy),J(0,x0,t.moodT),i*J(0,.15,t.moodT),n.reduced?0:.12*d0(n.time*2.2))}function T0(e,t,n,r,i,a,o,s,c,l=1){let u=c?__:g_,d=a-n,f=o-r,p=c?2.2:.7+.6*s;for(let a=0;a<16;a++){let o=(a*.618%1+t.time*p*(.8+.4*(a*.37%1)))%1,m=a*2.4,h=l*(.18+.5*(a*.77%1))*(1-.5*o),g=e.start(G.streak,n+d*o+f0(m)*h,r+f*o+d0(m)*h,i*(1-o),.022+.02*s),_=(c?.09:.055)*(.6+.8*(a*.29%1));g.wayX=d*_,g.wayY=f*_,g.wayZ=-i*_+.001,g.light=.75,g0(e,u,J(0,.14,o)*J(1,.8,o)*(.25+.65*s)),e.put()}let m=e.start(G.aim,a,o,.1,(1.5-.2*s)*l);m.t=s,m.near=1.3,m.seed=t.time*-9,m.light=.1,g0(e,u,.35+.6*s),e.put()}function E0(e,t,n){let{me:r}=n.swim,i=v0(t,n),a=y0(t,n),o=_0(t,n)+t.hz;if(t.mood===`warn`)return T0(e,n,i,a,o,n.x,n.y,J(0,1.5,t.moodT),!1);let s=(t.z-r.z)/Math.max(r.speed-t.vz,1);s>.02&&T0(e,n,i,a,Math.min(o,0),t.x+t.vx*s,t.y+t.vy*s,1,!0)}function ev(e,t,n){let r=t.kind===`shark`?Math.max(0,Math.round(t.b-t.need)):1;for(let i=0;i<r;i++){let a=i/Math.max(r,1)*m0*2+n.time*2.2+t.id,o=t.hx+.45;e.start(G.bubble,v0(t,n)+f0(a)*o,y0(t,n)+d0(a)*o*.8,_0(t,n)+t.hz*.4,t.kind===`shark`?.36:.22),g0(e,p_,1),e.put()}}function tv(e,t,n){for(let r=0;r<12;r++){let i=r%2?1:-1,a=(n.time*2.3+r/12)%1,o=(.05+.09*(r*.618%1))*(t.kind===`shark`?1.8:1);e.start(G.bubble,v0(t,n)+i*(t.hx*.6+a*1.2),y0(t,n)+t.hy*(.4+a*(.3+.7*(r*.41%1))),_0(t,n)+t.hz*.4,o*(.6+a)),g0(e,d_,.9*(1-a*a)),e.put()}}function nv(e,t,n,r,i,a){for(let o=0;o<9;o++){let s=o/9*m0*2+a*3.6,c=o%3==0,l=e.start(c?G.star:G.bubble,t+f0(s)*i,n+i*.7+d0(s*2+1)*i*.1+d0(s)*i*.22,r+d0(s)*i,c?.24:.07+.05*(o*.618%1));l.turn=a*2+o,l.near=.5,c?(l.light=.6,g0(e,m_,1)):g0(e,p_,.9),e.put()}}function rv(e,t,n){for(let r=0;r<2;r++){let i=(n.time*.9+r/2)%1,a=e.start(G.ring,v0(t,n),y0(t,n),_0(t,n)+.7,1.9-1.3*i);a.t=i,a.light=.7,a.near=.6,g0(e,m_,J(0,.3,i)*J(1,.8,i)),e.put()}}var iv=[];function av(e,t){if(!(iv.length<2)){for(let n=0;n<iv.length;n++)for(let r=n+1;r<iv.length;r++){let i=iv[n],a=iv[r],o=p0(i.x-a.x,i.y-a.y,i.z-a.z);if(o>=4.6)continue;let s=Math.min(i.moodT,a.moodT),c=b1((iv.length-1)/4),l=b_(Math.min(iv.length,4)),u=v0(i,t),d=y0(i,t),f=_0(i,t),p=v0(a,t)-u,m=y0(a,t)-d,h=_0(a,t)-f,g=.5-Math.min(.42,C1(i)*.75/Math.max(o,.1))*.8,_=e.start(G.link,u+p*.5,d+m*.5,f+h*.5,.34+.2*c);_.wayX=p*g,_.wayY=m*g,_.wayZ=h*g+.001,_.t=t.time+n,_.seed=.35+.65*c,_.light=.85,_.near=.8,g0(e,l,J(0,.3,s)),e.put()}if(iv.length>2)for(let n of iv){let r=e.start(G.ring,v0(n,t),y0(n,t),_0(n,t),C1(n)*(1.2+.05*d0(t.time*5+n.id)));r.t=1,r.light=.4,r.near=.5,g0(e,b_(Math.min(iv.length,4)),.4),e.put()}}}function ov(e,t){if(t.swim.boss&&t.swim.boss.id!==`gummywhale`)return;let{me:n}=t.swim;for(let r of t.swim.bubbles){if(!r.foe||r.skin!==`spark`)continue;let i=r.x+r.vx*t.lead,a=r.y+r.vy*t.lead,o=t.z-r.z-r.vz*t.lead,s=Math.max(r.r,-o*b0*.6)*Math.min(1,.3+r.age*5);if(o>2)continue;let c=e.start(G.dot,i,a,o-.3,s*4);c.light=1,g0(e,__,.35),e.put();let l=e.start(G.streak,i-r.vx*.05,a-r.vy*.05,o-1,s*.8);l.wayX=-r.vx*.06,l.wayY=-r.vy*.06,l.wayZ=-1.3,l.light=.85,g0(e,__,.8),e.put();let u=e.start(G.burst,i,a,o,s*2.1);u.turn=t.time*4+r.id,u.light=.5,g0(e,__,1),e.put();let d=e.start(G.dot,i,a,o+.1,s*1.3);d.light=.3,g0(e,g_,.7),e.put();let f=(r.z-n.z)/Math.max(n.speed-r.vz,1);if(f<.03)continue;let p=J(1.3,.35,f),m=e.start(G.ring,r.x+r.vx*f,r.y+r.vy*f,0,.95-.4*p);m.t=.75,g0(e,__,.2+.7*p),e.put()}}function sv(e,t,n){if(t.a>=t.b)return;let r=v0(t,n),i=y0(t,n)+2.3,a=_0(t,n)+.6;if(t.back&&t.a>=0){let t=e.start(G.rewind,r,i+Math.max(.9,-a*.016),a,Math.max(.86,-a*.017));t.light=.65,g0(e,p_,J(76,65,-a)*J(0,5,-a)),e.put()}for(let o=0;o<t.b;o++){let s=r+(o-(t.b-1)/2)*.95,c=(t.back?t.b-1-o:o)<t.a,l=e.start(c?G.star:G.ring,s,i+.12*d0(o*1.7+n.time*2),a,c?.5+.05*d0(n.time*6):.34);l.t=1,l.near=.5,t.a<0?g0(e,u_,.25):g0(e,c?m_:u_,c?1:.7),e.put()}}function cv(e,t,n){iv.length=S0=0;for(let r of t.swim.things)_0(r,t)>3||(r.kind===`clam`&&sv(e,r,t),(r.kind===`fish`||r.kind===`shark`||r.kind===`whale`||r.kind===`boat`)&&(r.mood===`trapped`?(iv.push(r),n(r.id)&&nv(e,v0(r,t),y0(r,t),_0(r,t),C1(r)*.8,t.time)):(r.kind===`shark`&&(r.mood===`warn`||r.mood===`attack`)&&E0(e,r,t),(r.mood===`warn`||r.mood===`angry`&&r.kind===`shark`)&&w0(e,r,t),(r.mood===`slowed`||r.kind===`shark`&&r.need<r.b&&r.a===0)&&ev(e,r,t),r.mood===`angry`&&tv(e,r,t),o0(r)&&rv(e,r,t))));av(e,t),ov(e,t)}var lv=()=>({value:new V(0,0,0)}),X={lampAt:{value:Array.from({length:6},()=>new nr(0,1e3,0,1))},lampTint:{value:Array.from({length:6},()=>new V(0,0,0))},time:{value:0},gloom:{value:0},travel:{value:0},rich:{value:1},me:{value:new R},top:lv(),mid:lv(),low:lv(),sunGlow:lv(),sunDir:{value:new R(.4,.42,-.82).normalize()},skyTop:lv(),skyLow:lv(),fog:{value:new R(.0155,.003,84)},lightTop:lv(),lightLow:lv(),lightKey:lv(),keyDir:{value:new R(.66,.68,-.2).normalize()},spill:{value:new L(.5,.75)},rim:{value:0},caustics:{value:1},pools:{value:.85},curve:{value:new nr(1,.2,1.1,.4)},shadeTint:lv(),shineTint:{value:new V(1,1,1)},screen:{value:new L(1/1280,1/800)},lamp:{value:new nr},fill:{value:1.3},lampColor:{value:new V(1,.84,.58)},lampDir:{value:new R(0,-.05,-1).normalize()},peek:{value:new nr},ice:{value:0},iceMap:{value:null},calm:{value:0},town:{value:new R(1e3,45,14)},townLight:lv(),tile:{value:null}},uv={uTime:X.time,uGloom:X.gloom,uTravel:X.travel,uMe:X.me,uRich:X.rich,uTop:X.top,uMid:X.mid,uLow:X.low,uSunGlow:X.sunGlow,uSunDir:X.sunDir,uSkyTop:X.skyTop,uSkyLow:X.skyLow,uFog:X.fog,uLightTop:X.lightTop,uLightLow:X.lightLow,uLightKey:X.lightKey,uKeyDir:X.keyDir,uRim:X.rim,uCaustics:X.caustics,uLamp:X.lamp,uLampDir:X.lampDir,uTile:X.tile,uPools:X.pools,uCurve:X.curve,uShadeTint:X.shadeTint,uShineTint:X.shineTint,uScreen:X.screen,uLampColor:X.lampColor,uFill:X.fill,uPeek:X.peek,uLampAt:X.lampAt,uLampTint:X.lampTint},dv={on:!1,was:!1},fv=`
uniform float uTime, uGloom, uTravel, uRim, uCaustics;
uniform vec3 uMe, uTop, uMid, uLow, uSunGlow, uSunDir, uSkyTop, uSkyLow, uFog;
uniform vec3 uLightTop, uLightLow, uLightKey, uKeyDir, uLampDir;
uniform vec4 uLamp, uCurve;
uniform vec3 uLampColor, uShadeTint, uShineTint;
uniform vec2 uScreen;
uniform float uPools, uRich, uFill;
uniform sampler2D uTile;
uniform vec4 uLampAt[6];
uniform vec3 uLampTint[6];

vec3 waterColor(vec3 dir) {
  vec3 c = mix(uMid, uTop, smoothstep(0.0, 0.7, dir.y));
  c = mix(c, uLow, smoothstep(0.0, 0.5, -dir.y));
  float s = max(dot(dir, uSunDir), 0.0);
  s *= s; s *= s;
  float core = s * s; core *= core;
  // Water colors the light that it scatters.
  return c + uSunGlow * mix(vec3(1.0), uTop * 1.7, 0.6) * (s * 0.34 + core * 0.6);
}
vec3 skyColor(vec3 dir) {
  float down = 1.0 - clamp(dir.y, 0.0, 1.0);
  float s = max(dot(dir, uSunDir), 0.0);
  s *= s; s *= s; s *= s;
  return mix(uSkyTop, uSkyLow, down * down * down * down) + mix(uSunGlow, uSkyLow * 0.55, uGloom * 1.4 * (1.0 - uGloom)) * (s * 0.35 + s * s * s * s * 0.5);
}
vec4 seaHaze(vec3 p) {
  vec3 d = p - cameraPosition;
  float len = max(length(d), 0.001);
  vec3 dir = d / len;
  float hi = max(cameraPosition.y, p.y), lo = min(cameraPosition.y, p.y);
  float under = lo >= 0.0 ? 0.0 : (hi <= 0.0 ? 1.0 : -lo / (hi - lo));
  // Seen from above, the sea is a clear turquoise body and not the blue distance that a swimmer looks into.
  float over = step(0.0, cameraPosition.y);
  float water = len * under * uFog.x * (1.0 + over * 0.9), air = len * (1.0 - under) * uFog.y;
  float keep = exp(-water * water - air * air) * smoothstep(uFog.z, uFog.z * 0.76, len);
  return vec4(mix(skyColor(dir), mix(waterColor(dir), mix(uMid, uTop, 0.4) * 0.8, over), smoothstep(0.0, 0.15, under)), keep);
}
vec3 haze(vec3 color, vec3 worldPos) {
  vec4 h = seaHaze(worldPos);
  return mix(h.rgb, color, h.a);
}
vec3 finish(vec3 c) {
  // Exposure and strength of color, then the curve of a film: soft in the bright, deep in the dark.
  c = max(mix(vec3(dot(c, vec3(0.25, 0.6, 0.15))), c, uCurve.z), 0.0) * uCurve.x;
  c = clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
  c = pow(c, vec3(0.4545));
  // The grade of this depth: more or less contrast, one tint for the light and one for the shade.
  c = mix(c, c * c * (3.0 - 2.0 * c), uCurve.y);
  float l = dot(c, vec3(0.25, 0.6, 0.15)), dark = 1.0 - l;
  c = c * mix(vec3(1.0), uShineTint, l) + uShadeTint * dark * dark;
  #ifndef attribute
    // three.js knows the word attribute only in vertex shaders, so this is for pixels: darker corners.
    vec2 off = gl_FragCoord.xy * uScreen - 0.5;
    c *= 1.0 - uCurve.w * smoothstep(0.12, 0.62, dot(off, off) * 1.25);
  #endif
  return c;
}
`,pv=`
/** The net of light that ripples throw on everything. Two sheets move across each other. */
float causticAt(vec2 a, vec2 b) {
  // The deep has no light pattern, so it does not pay for one. The lowest tier takes one sheet, which slides instead of dancing.
  if (uCaustics <= 0.0) return 0.0;
  float one = texture2D(uTile, a).r;
  if (uRich < 0.5) return one * 1.5;
  float two = texture2D(uTile, b).r;
  return (one + two) * 0.6 + one * two * 2.6;
}
vec4 causticUv(vec3 p) {
  vec2 q = vec2(p.x + p.y * 0.35, p.z - uTravel);
  // The sheets also breathe, so the light dances and does not only slide.
  vec2 sway = 0.05 * sin(q.yx * 0.7854 + uTime * vec2(0.9, 0.7));
  return vec4(q / 5.0 + sway + vec2(uTime * 0.021, uTime * 0.013), q.yx / 8.0 - sway.yx + vec2(-uTime * 0.017, uTime * 0.024));
}
/** Light comes down in pools: 1 where the waves let the sun through, near 0 in the calm shade between them. */
float poolAt(vec2 p) {
  float w = sin(p.y * 0.1309 + 1.7 * sin(p.x * 0.11)) + sin(p.y * 0.20944 - p.x * 0.23 + 2.0) + 0.5 * sin(p.y * 0.41888 + p.x * 0.37);
  return smoothstep(-0.7, 1.35, w);
}
/** Sunlight that arrives at a place: less with the depth, and more or less with the pools. */
float sunAt(vec3 p) {
  if (p.y > 0.0) return 1.25;
  // The light falls along the sun, so the pool of a high place lies beside the one of the ground below it.
  float pool = poolAt(vec2(p.x, p.z - uTravel) - uKeyDir.xz / uKeyDir.y * p.y);
  return exp(p.y * 0.045) * mix(1.0, 0.12 + 1.15 * pool, uPools);
}
/** One random number per 3 m square. The 80 squares are one length of the wrapped travel. */
float hashAt(vec2 p) {
  p = floor(p / 3.0);
  return fract(sin(dot(vec2(p.x, mod(p.y, 80.0)), vec2(12.99, 78.23))) * 437.58);
}
/** Living light: each place wakes at its own moment while it gets dark, with a short flare, and answers the swimmer. */
float wake(vec3 p) {
  float at = 0.2 + 0.32 * hashAt(vec2(p.x, p.z - uTravel));
  float on = smoothstep(at, at + 0.07, uGloom);
  float flare = on * (1.0 - smoothstep(at + 0.05, at + 0.22, uGloom));
  vec3 d = p - uMe;
  float near = 1.0 / (1.0 + dot(d, d) * 0.012);
  return on * (0.55 + 0.9 * near) + flare * 0.8;
}
/** Colored light of the glowing things around a place. For the corners of a mesh, not for pixels. */
vec3 glowAt(vec3 p, vec3 n) {
  vec3 sum = vec3(0.0);
  if (uGloom < 0.15) return sum;
  for (int i = 0; i < 6; i++) {
    vec3 d = uLampAt[i].xyz - p;
    float far = dot(d, d) * uLampAt[i].w, left = max(1.0 - far, 0.0);
    sum += uLampTint[i] * left * left / (1.0 + far * 6.0) * (0.55 + 0.45 * dot(n, d * inversesqrt(dot(d, d) + 0.01)));
  }
  return sum;
}
/** xyz points from the place to the lamp, w is the light that arrives. */
vec4 lampAt(vec3 p) {
  vec3 d = p - uLamp.xyz;
  float len = max(length(d), 0.01);
  d /= len;
  float cone = smoothstep(0.8, 0.985, dot(d, uLampDir)) / (1.0 + len * len * 0.0028);
  // Everything close to the swimmer gets a soft light from the side of the eye, most of all the swimmer.
  float near = 0.42 / (1.0 + len * len * 0.35);
  return vec4(normalize(-d * cone + vec3(-0.25, 0.6, 0.76) * near + 0.0001), uLamp.w * cone + uFill * near);
}
`,mv=640,hv=new ic(new Float32Array(mv*4),4).setUsage(xt),gv=new ic(new Float32Array(mv*4),4).setUsage(xt),_v=new lu;_v.setAttribute(`position`,new H([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),_v.setIndex([0,1,2,0,2,3]),_v.setAttribute(`aPlace`,hv),_v.setAttribute(`aTint`,gv),_v.instanceCount=0;var vv=new ts(_v,new fs({uniforms:uv,vertexShader:`${fv}
    attribute vec4 aPlace;
    attribute vec4 aTint;
    varying vec2 vAt;
    varying vec3 vTint;
    void main() {
      vAt = position.xy;
      // A negative size marks a light of a city on the horizon: the haze takes it later, as in toy({ far }).
      vec3 seen = aPlace.w < 0.0 ? cameraPosition + (aPlace.xyz - cameraPosition) * vec3(0.2, 1.0, 0.2) : aPlace.xyz;
      vec4 h = seaHaze(seen);
      float size = abs(aPlace.w);
      // Light travels farther than shape: a far glow stays while its body has gone.
      vTint = aTint.rgb * sqrt(h.a);
      vec4 p = viewMatrix * vec4(aPlace.xyz, 1.0);
      // A light that comes very close would cover the screen.
      vTint *= smoothstep(0.6, 3.0, -p.z);
      p.xy += position.xy * vec2(size, aTint.w);
      p.z += min(size * 0.5, 0.6);
      gl_Position = projectionMatrix * p;
    }`,fragmentShader:`
    varying vec2 vAt;
    varying vec3 vTint;
    void main() {
      float f = max(1.0 - dot(vAt, vAt), 0.0);
      f *= f;
      gl_FragColor = vec4(vTint * (f * f * 0.75 + f * 0.25), 1.0);
    }`,blending:2,transparent:!0,depthWrite:!1}));vv.name=`glows`,vv.frustumCulled=!1,vv.renderOrder=20;var yv=0,bv=new V,xv=new Map;function Sv(e){let t=xv.get(e);return t||xv.set(e,t=new V(e)),t}var Z={mesh:vv,add(e,t,n,r,i,a=1,o=Math.abs(r)){if(yv>=mv||a<=.004)return;let s=bv.copy(typeof i==`number`?Sv(i):i);hv.setXYZW(yv,e,t,n,r),gv.setXYZW(yv,s.r*a,s.g*a,s.b*a,o),yv++},addFar(e,t,n,r,i,a=1){Z.add(e,t,n,-r,i,a)},clear(){yv=0},flush(){_v.instanceCount=yv,vv.visible=yv>0,yv&&(hv.clearUpdateRanges(),hv.addUpdateRange(0,yv*4),hv.needsUpdate=!0,gv.clearUpdateRanges(),gv.addUpdateRange(0,yv*4),gv.needsUpdate=!0)}},Cv=[],wv=0,Tv={add(e,t,n,r,i,a){let o=a*r*Math.min(1,Math.max(0,(n+46)/12))*Math.min(1,Math.max(0,(7-n)/4));if(o<.02)return;let s=Cv[wv]??={place:new nr,color:new V,weight:0};wv++,s.place.set(e,t,n,1/(r*r)),s.color.copy(typeof i==`number`?Sv(i):i).multiplyScalar(o/r),s.weight=o/(1+.004*(e*e+n*n))},clear(){wv=0},flush(){for(let e=0;e<6;e++){let t=-1;for(let e=0;e<wv;e++)Cv[e].weight>0&&(t<0||Cv[e].weight>Cv[t].weight)&&(t=e);t<0?(X.lampAt.value[e].set(0,1e3,0,1),X.lampTint.value[e].setRGB(0,0,0)):(X.lampAt.value[e].copy(Cv[t].place),X.lampTint.value[e].copy(Cv[t].color),Cv[t].weight=0)}X.lampTint.value[5].multiplyScalar(.5)}},Ev=(e,t)=>`
${fv}${pv}
attribute float aGlow;
uniform float uHasGlow, uSway, uContact;
varying vec3 vBase, vN, vView, vGrain, vBounce;
varying vec4 vHaze, vLamp, vCaustic;
varying float vGlow, vSun, vShade, vThere;
#ifdef MAPPED
  varying vec2 vUv;
#endif
float vGlowBoost;
${e}
void main() {
  vec3 objectNormal = normal;
  vec3 transformed = position;
  vGlowBoost = 1.0;
  ${t}
  #ifdef MAPPED
    vUv = uv;
  #endif
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
    m = modelMatrix * instanceMatrix;
  #endif
  vec4 wp = m * vec4(transformed, 1.0);
  #ifdef SWAY
    // The place of the root sets the beat, so a plant bends as one piece and a meadow moves as a wave.
    float seaZ = m[3].z - uTravel; // times 2 pi * 8 / 240, so the wrapped travel does not show
    float lift = max(wp.y - m[3].y, 0.0) * 0.45;
    float bendBy = uSway * lift * lift / (1.0 + lift);
    wp.x += bendBy * (sin(uTime * 1.1 + m[3].x * 0.4 + seaZ * 0.20944 - lift * 0.9) + 0.35);
    wp.z += bendBy * 0.6 * sin(uTime * 0.83 + m[3].x * 0.7 - lift * 0.7);
  #endif
  #ifdef CLEAR
    wp.xyz = mix(wp.xyz, m[3].xyz, smoothstep(0.7, 3.0, m[3].z));
  #endif
  mat3 turn = mat3(m);
  vN = turn * (objectNormal / vec3(dot(turn[0], turn[0]), dot(turn[1], turn[1]), dot(turn[2], turn[2])));
  vBase = vec3(1.0);
  #ifdef USE_COLOR
    vBase *= color.rgb;
  #endif
  #ifdef USE_INSTANCING_COLOR
    vBase *= instanceColor;
  #endif
  vView = cameraPosition - wp.xyz;
  vThere = 1.0;
  #ifdef FAR
    // Above the water it is in view from far away. What stands under water shows only when it is close.
    float shorten = wp.y > 0.0 ? 0.16 : 0.6;
    vHaze = seaHaze(cameraPosition + (wp.xyz - cameraPosition) * vec3(shorten, 1.0, shorten));
  #else
    vHaze = seaHaze(wp.xyz);
    #ifdef DISSOLVE
      float reach = length(vView);
      if (wp.y > 0.0) {
        vThere = smoothstep(uFog.z, uFog.z * 0.8, reach);
        vHaze.a = exp(-reach * uFog.y);
      }
    #endif
    #ifdef CLEAR
      vHaze.a = sqrt(vHaze.a);
      vThere = smoothstep(1.2, 2.8, length(vView));
    #endif
  #endif
  vLamp = lampAt(wp.xyz);
  vBounce = glowAt(wp.xyz, normalize(vN));
  vCaustic = causticUv(wp.xyz);
  vGrain = vec3(wp.xy, wp.z - uTravel) / 6.0;
  vSun = sunAt(wp.xyz);
  vShade = 1.0;
  #ifdef CONTACT
    vShade = mix(0.3, 1.0, smoothstep(-0.15, uContact, wp.y - m[3].y));
  #endif
  vGlow = mix(1.0, aGlow, uHasGlow) * vGlowBoost;
  #ifdef WAKES
    vGlow *= wake(vec3(m[3].x, wp.y, m[3].z));
  #endif
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,ey=`
${fv}${pv}
uniform vec3 uColor, uRimColor;
uniform float uGloss, uGlow, uOpacity, uGrain, uThrough, uReliefPower, uFrost, uHalo;
uniform sampler2D uMap, uRelief;
uniform vec4 uPeek;
varying vec3 vBase, vN, vView, vGrain, vBounce;
varying vec4 vHaze, vLamp, vCaustic;
varying float vGlow, vSun, vShade, vThere;
#ifdef MAPPED
  varying vec2 vUv;
#endif
#ifdef RELIEF
  // How the picture lies on the surface follows from how both change from pixel to pixel, so no tangents are stored.
  vec3 relieved(vec3 n) {
    vec3 dx = dFdx(-vView), dy = dFdy(-vView), across = cross(dy, n), along = cross(n, dx);
    vec2 ux = dFdx(vUv), uy = dFdy(vUv);
    vec3 t = across * ux.x + along * uy.x, b = across * ux.y + along * uy.y;
    float size = max(dot(t, t), dot(b, b));
    vec3 lean = texture2D(uRelief, vUv).xyz * 2.0 - 1.0;
    lean.xy *= uReliefPower;
    // The green of the map points up in the picture, while v counts down.
    return size == 0.0 ? n : normalize((t * lean.x - b * lean.y) * inversesqrt(size) + n * lean.z);
  }
#endif
void main() {
  #ifdef FADE
    // A fixed grain of the screen, not of the thing: it is calm while the thing passes.
    float close = dot(vView, vView);
    float left = 1.0, ghost = 0.0;
    // Room for the open mouth of a boss: the player must see the target through the swimmer.
    if (uPeek.w > 0.0 && close < 64.0) {
      ghost = uPeek.w * smoothstep(1.0, 0.72, length(gl_FragCoord.xy - uPeek.xy) / uPeek.z);
      // The outline of the body stays, so the player still knows where the swimmer is.
      float line = 1.0 - abs(dot(normalize(vN), normalize(vView)));
      left -= ghost;
      left = max(left, smoothstep(0.55, 0.75, line));
      ghost *= smoothstep(0.4, 0.75, line);
    }
    if (left < 0.999 && left < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584))))) discard;
    if (close < 10.0 && smoothstep(1.4, 3.1, sqrt(close)) < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) + 0.001) discard;
  #endif
  #if defined( DISSOLVE ) || defined( CLEAR )
    if (vThere < 0.999 && vThere < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) + 0.001) discard;
  #endif
  vec3 base = uColor * vBase;
  float gloss = uGloss, self = uGlow * vGlow;
  #if MASK > 0
    vec4 map = texture2D(uMap, vUv);
    base *= map.rgb;
    #if MASK == 1
      gloss *= map.a;
    #elif MASK == 2
      self *= map.a;
    #else
      if (map.a < 0.5) discard;
    #endif
  #endif
  #ifdef FROST
    base = mix(base, vec3(0.72, 0.9, 1.0) * (0.34 + 1.3 * sqrt(dot(base, vec3(0.25, 0.5, 0.25)))), uFrost);
  #endif
  vec3 n = normalize(vN), v = normalize(vView);
  #ifdef GRAIN
    // Seen from the side that the face looks to, so nothing is stretched.
    vec3 way = abs(n);
    vec4 spots = texture2D(uTile, way.y > 0.6 ? vGrain.xz : (way.x > way.z ? vGrain.zy : vGrain.xy));
    base *= 1.0 + uGrain * ((spots.g - 0.5) * 1.9 + (spots.b - 0.5) * 0.5);
  #endif
  #ifdef DOUBLE_SIDED
    n *= gl_FrontFacing ? 1.0 : -1.0;
  #endif
  // The glowing outline follows the big shape. On every small bump it would look like a net of wires.
  #if defined( FADE ) && MASK == 2 && defined( WAKES )
    // Right in front of the camera a glowing patch would be a large pale spot.
    self *= smoothstep(12.0, 80.0, close);
  #endif
  float outline = 1.0 - clamp(dot(n, v), 0.0, 1.0);
  #ifdef HALO
    float halo = outline * outline * uHalo * uGloom;
  #endif
  outline *= outline * outline;
  #ifdef RELIEF
    n = relieved(n);
  #endif
  float up = n.y * 0.5 + 0.5, toSun = dot(n, uKeyDir);
  // The sun reaches a little around the edge, as it does in water.
  float key = clamp((toSun + 0.2) / 1.2, 0.0, 1.0);
  float net = causticAt(vCaustic.xy, vCaustic.zw) * uCaustics * smoothstep(-0.1, 0.8, n.y);
  vec3 light = mix(uLightLow, uLightTop, up * up) * vShade + uLightKey * key * (0.85 + net * 1.9) * vSun * mix(vShade, 1.0, 0.4);
  float beam = vLamp.w * (dot(n, vLamp.xyz) * 0.75 + 0.25);
  light += uLampColor * max(beam, 0.0) * mix(vShade, 1.0, 0.5);
  light += vBounce * mix(vShade, 1.0, 0.6);
  vec3 c = base * light;
  #ifdef THROUGH
    // Seen against the sun, thin things light up in their own deep color.
    float behind = max(dot(-v, uKeyDir) * 0.5 + 0.5, 0.0);
    c += base * base * uLightKey * vSun * uThrough * (0.35 + 1.6 * behind * behind) * clamp(1.0 - toSun, 0.0, 1.0);
  #endif

  // Wet: a broad soft window of light above, one small sharp highlight, and the sun along the edge.
  float edge = 1.0 - clamp(dot(n, v), 0.0, 1.0);
  edge *= edge * edge;
  vec3 r = reflect(-v, n);
  float window = smoothstep(0.35, 0.95, r.y) * (0.08 + 0.6 * edge);
  float spot = pow(max(dot(n, normalize(v + uKeyDir)), 0.0), 48.0);
  c += gloss * (window * uLightTop * vShade + spot * uLightKey * vSun);
  c += uLightKey * vSun * edge * max(toSun + 0.25, 0.0) * mix(0.15, 0.5, clamp(gloss, 0.0, 1.0));
  vec3 shine = base * self * mix(0.7, 1.15, uGloom) + uRimColor * outline * uRim * vShade;
  #ifdef GRAIN
    // Stone does not shine itself. Living dust sits on it, in two colors.
    shine = uRimColor * outline * uRim * 0.45 + mix(vec3(0.05, 0.75, 1.0), vec3(0.75, 0.2, 1.0), smoothstep(0.42, 0.6, spots.g)) * spots.a * self * 2.6;
  #endif
  #ifdef HALO
    // Bright colors read well without it, and it would bleach them.
    shine += vec3(0.32, 0.66, 0.95) * halo * mix(0.5, 1.0, vShade) * clamp(1.0 - 1.6 * max(base.r, max(base.g, base.b)), 0.0, 1.0);
  #endif
  // At an edge the chip may guess a value just below 0, and the root of that is a black dot.
  float keep = max(vHaze.a, 0.0);
  // Glow and edge light reach farther through the haze than the body, so eyes show first.
  #ifdef FAR
    // By day the walls of a far city would be paler than their windows, so both fade alike.
    float reach = mix(keep, sqrt(keep), uGloom);
  #else
    float reach = sqrt(keep);
  #endif
  c = mix(vHaze.rgb, c, keep) + shine * reach;
  #ifdef FADE
    c = mix(c, vec3(0.55, 0.95, 1.1), min(ghost * 1.5, 1.0));
  #endif
  gl_FragColor = vec4(finish(c), uOpacity);
}`,ty={gloss:1,glow:2,cut:3};function ny(e={}){let t={value:0},{map:n,relief:r}=e,i=new fs({uniforms:{...uv,uColor:{value:new V(e.color??0xffffff)},uRimColor:{value:new V(e.rim??3729663)},uGloss:{value:e.gloss??.7},uGlow:{value:e.glow??0},uOpacity:{value:e.opacity??1},uSway:{value:e.sway??0},uGrain:{value:e.grain??0},uThrough:{value:e.through??0},uFrost:{value:e.frost??0},uHalo:{value:e.halo??0},uContact:{value:e.contact??0},uMap:{value:n??null},uRelief:{value:r??null},uReliefPower:{value:e.reliefPower??1},uHasGlow:t,...e.uniforms},defines:{MASK:n?ty[e.mask??`gloss`]:0,...(n||r)&&{MAPPED:1},...r&&{RELIEF:1},...e.through&&{THROUGH:1},...e.contact&&{CONTACT:1},...e.fade&&{FADE:1},...e.frost&&{FROST:1},...e.halo&&{HALO:1},...e.sway&&{SWAY:1},...e.wakes&&{WAKES:1},...e.far&&{FAR:1},...e.grain&&{GRAIN:1},...e.clear&&{CLEAR:1},...e.dissolve&&{DISSOLVE:1}},vertexShader:Ev(e.vertex?.pars??``,e.vertex?.bend??``),fragmentShader:ey,vertexColors:e.vertexColors??!1,transparent:e.transparent??!1,depthWrite:!e.transparent,side:e.doubleSide?2:0});return i.onBeforeRender=(e,n,r,a)=>{let o=+!!a.attributes.aGlow;t.value!==o&&(t.value=o,i.uniformsNeedUpdate=!0)},i}var ry=20,iy=`${fv}
attribute vec4 aAt, aSize, aTint, aWay, aMore;
varying vec2 vP;
varying vec4 vTint, vHaze;
varying vec3 vMore;
flat varying int vShape;
void main() {
  vP = position.xy;
  vTint = aTint;
  vMore = aMore.xyz;
  vShape = int(aAt.w + 0.5);
  vec2 at = position.xy * aSize.xy;
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  if (aWay.w > 0.5) { right = vec3(1.0, 0.0, 0.0); up = vec3(0.0, 0.0, -1.0); } // lies on the water
  float c = cos(aSize.z), s = sin(aSize.z);
  vec3 off = right * (at.x * c - at.y * s) + up * (at.x * s + at.y * c);
  if (dot(aWay.xyz, aWay.xyz) > 1e-6) off = aWay.xyz * position.y + normalize(cross(aWay.xyz, cameraPosition - aAt.xyz) + 1e-5) * at.x;
  vec3 wp = aAt.xyz + off;
  vHaze = seaHaze(aAt.xyz);
  vHaze.a = sqrt(vHaze.a);
  vec4 p = viewMatrix * vec4(wp, 1.0);
  // What comes very close to the eye goes away instead of filling the picture.
  vTint.a *= smoothstep(0.7, 2.2, -p.z);
  gl_Position = projectionMatrix * p;
  // Only its depth moves toward the eye, so that a sprite around a body is not cut by it.
  vec4 near = projectionMatrix * (p + vec4(0.0, 0.0, aSize.w, 0.0));
  gl_Position.z = near.z / near.w * gl_Position.w;
}`,ay=`${fv}
float cut(float edge, float d) { float w = fwidth(d) + 0.001; return 1.0 - smoothstep(edge - w, edge + w, d); }
vec3 film(float x) { return 0.55 + 0.45 * cos(6.2832 * (x + vec3(0.0, 0.33, 0.62))); }
float star5(vec2 p) {
  float a = atan(p.x, p.y) / 6.2832 * 5.0;
  a = abs(fract(a) - 0.5) * 2.0; // 1 at a point, 0 between two
  return length(p) / mix(0.5, 1.0, a * a * (0.6 + 0.4 * a));
}
float heartAt(vec2 p) {
  p = vec2(abs(p.x), p.y + 0.42) / 1.28;
  if (p.x + p.y > 1.0) return length(p - vec2(0.25, 0.75)) - 0.3535;
  vec2 a = p - vec2(0.0, 1.0), b = p - 0.5 * max(p.x + p.y, 0.0);
  return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y);
}
vec4 paint(int shape, vec2 p, vec3 c, float t, float seed) {
  float r = length(p);
  if (shape == 0) { float a = max(1.0 - r, 0.0); return vec4(c, a * a); }
  if (shape == 1) {
    float in1 = cut(0.94, r);
    float rim = pow(clamp(r, 0.0, 1.0), 5.0);
    float shine = cut(0.2, length(p - vec2(-0.36, 0.42))) + 0.5 * cut(0.1, length(p - vec2(0.42, -0.4)));
    return vec4(c * (0.75 + 0.5 * rim) + shine, in1 * min(0.1 + 0.8 * rim + shine, 1.0));
  }
  if (shape == 2) {
    // A wave in the water: one crisp bright line, with a soft trace of color behind it.
    float line = 0.012 + 0.02 * (1.0 - t), d = 0.95 - r;
    float crest = max(1.0 - abs(d) / line, 0.0), trace = d > 0.0 ? exp(-d * (9.0 + 8.0 * t)) : 0.0;
    float a = crest * crest * (3.0 - 2.0 * crest);
    return vec4(mix(c, vec3(1.0), a * 0.45), max(a, trace * 0.42) * step(r, 0.999));
  }
  if (shape == 3) {
    vec2 q = abs(p);
    float d = sqrt(q.x) + sqrt(q.y);
    float core = max(1.0 - r * 2.4, 0.0);
    return vec4(mix(c, vec3(1.0), core), clamp((1.0 - d) * 3.0, 0.0, 1.0) + core * core);
  }
  if (shape == 4) {
    // The coin of the game from afar: a bright rim, a dark field, a raised star, and light that runs over it.
    float turn = cos(t * 11.0 + seed * 6.28), wide = max(abs(turn), 0.14);
    vec2 q = vec2(p.x / wide, p.y);
    float d = length(q), a = cut(0.94, d), rim = smoothstep(0.70, 0.76, d), star = cut(0.52, star5(q * 1.05));
    float light = 0.5 + 0.5 * dot(normalize(vec3(q * 0.7, 1.0)), normalize(vec3(-0.5 + turn, 0.8, 0.4)));
    vec3 g = mix(vec3(0.42, 0.13, 0.01), vec3(1.0, 0.56, 0.07), max(rim, star)) * (0.45 + 0.9 * light);
    g += vec3(1.0, 0.85, 0.5) * 0.7 * smoothstep(0.2, 0.0, abs(q.x * 0.7 + q.y - turn * 1.6)) * max(rim, star);
    return vec4(g, a);
  }
  if (shape == 6) {
    // Light that breaks through torn water: many fine rays of different length around a soft core.
    float a = atan(p.y, p.x), rays = 0.5 + 0.5 * sin(a * 17.0 + seed * 40.0) * sin(a * 7.0 - seed * 23.0);
    rays = mix(rays, 0.5 + 0.5 * sin(a * 41.0 + seed * 90.0), 0.35);
    float reach = mix(0.35, 1.0, rays), fall = max(1.0 - r / reach, 0.0), core = max(1.0 - r * 2.2, 0.0);
    return vec4(mix(c, vec3(1.0, 0.98, 0.92), core), clamp(fall * fall * 1.1 + core * core, 0.0, 1.0));
  }
  if (shape == 7) { float a = max(1.0 - p.x * p.x, 0.0) * max(1.0 - p.y * p.y, 0.0); return vec4(c, a * a); }
  if (shape == 8) {
    // A star of light: a small solid heart and five soft points.
    float d = star5(p), glow = max(1.0 - r, 0.0);
    return vec4(mix(c, vec3(1.0, 0.98, 0.9), cut(0.36, d)), max(smoothstep(0.86, 0.5, d), glow * glow * 0.5));
  }
  if (shape == 9) {
    float d = heartAt(p);
    return vec4(mix(c * 0.6, c, cut(-0.09, d)) + 0.7 * cut(0.13, length(p - vec2(-0.36, 0.3))), cut(0.0, d));
  }
  if (shape == 10) {
    // The one mark of danger: two thin arcs that end in nothing and close in while time runs out (t).
    float at = mix(0.94, 0.70, t), a = abs(p.x) / max(r, 1e-3), arc = smoothstep(0.52, 0.86, a);
    float w = (0.002 + 0.009 * arc) * (1.0 + 0.6 * t), haze = max(1.0 - abs(r - at) * 5.0, 0.0);
    return vec4(c, (cut(w, abs(r - at)) + haze * haze * 0.35) * arc);
  }
  if (shape == 11) {
    // Foam: many small bubbles that cling together, thin at the border.
    vec2 q = p * 3.4 + seed * 31.0, k = floor(q), f = fract(q) - 0.5;
    float h = fract(sin(dot(k, vec2(12.9898, 78.233))) * 43758.5), body = 1.0 - smoothstep(0.35, 0.98, r + 0.16 * sin(atan(p.y, p.x) * 5.0 + seed * 40.0));
    float cell = smoothstep(0.52, 0.25, length(f + 0.22 * vec2(h - 0.5, fract(h * 7.0) - 0.5)));
    return vec4(c * (0.72 + 0.34 * cell + 0.1 * p.y), body * (0.42 + 0.55 * cell * step(0.25, h)));
  }
  if (shape == 12) {
    // Light that hangs between two bubbles, with beads that run along it. t is the time here, seed the strength.
    float sag = 1.0 - p.y * p.y;
    float d1 = abs(p.x - 0.5 * sin(p.y * 5.0 + t * 7.0) * sag), d2 = abs(p.x + 0.5 * sin(p.y * 6.0 - t * 5.0) * sag);
    float thread = 0.05 / (0.05 + d1 * d1 * 9.0) + 0.05 / (0.05 + d2 * d2 * 9.0);
    float bead = max(1.0 - length(vec2(p.x * 1.6, (fract(p.y * 1.5 - t * 1.6) - 0.5) * 2.2)), 0.0);
    float a = (thread * 0.42 + bead * bead * (0.6 + seed)) * max(1.0 - p.x * p.x, 0.0) * (0.5 + 0.7 * seed);
    return vec4(c + bead * bead, a);
  }
  if (shape == 13) {
    // One torn piece of a bubble's skin.
    float a = atan(p.y, p.x) / 6.2832, along = abs(fract(a + seed) - 0.5) * 2.0;
    float d = abs(r - 0.78), w = 0.17 * smoothstep(1.0 - 0.3 * (1.0 - t), 1.0, along) + 0.001;
    return vec4(film(a * 2.0 + seed) * 0.7 + c * 0.6, smoothstep(w, w * 0.4, d) * step(0.01, w));
  }
  if (shape == 14) {
    // Here it will hit: a lens of shaken water. A fine border closes in, ripples run to the middle. t runs to 1.
    float at = mix(0.94, 0.62, t), line = cut(0.004 + 0.006 * t, abs(r - at));
    float inside = 1.0 - smoothstep(at - 0.05, at, r), wave = 0.5 + 0.5 * sin(r * 26.0 + seed);
    return vec4(c, max(line * 0.9, inside * (0.05 + 0.13 * wave * wave) * (0.4 + 0.6 * t) * smoothstep(0.0, 0.5, r)));
  }
  // A music note.
  float head = length((p - vec2(-0.25, -0.5)) * vec2(0.85, 1.15)) - 0.3;
  float stem = max(abs(p.x - 0.03) - 0.07, abs(p.y - 0.12) - 0.62);
  float flag = max(length(p - vec2(-0.02, 0.2)) - 0.62, 0.48 - length(p - vec2(-0.12, 0.04)));
  flag = max(max(flag, -p.x), 0.1 - p.y);
  if (shape == 16) {
    vec2 q = vec2(p.x - (p.x > 0.0 ? 0.44 : -0.44), abs(p.y));
    float d = max(abs(q.x) - 0.35, q.y - (q.x + 0.35) * 0.85);
    return vec4(c, cut(0.0, d));
  }
  float d = min(min(head, stem), flag);
  return vec4(c, cut(0.0, d));
}
varying vec2 vP;
varying vec4 vTint, vHaze;
varying vec3 vMore;
flat varying int vShape;
void main() {
  vec4 k = paint(vShape, vP, vTint.rgb, vMore.x, vMore.y);
  float a = clamp(k.a, 0.0, 1.0) * vTint.a, light = vMore.z;
  if (a < 0.004) discard;
  vec3 solid = finish(mix(vHaze.rgb, k.rgb, vHaze.a));
  vec3 shine = pow(max(k.rgb, 0.0), vec3(0.4545)) * vHaze.a;
  gl_FragColor = vec4(mix(solid, shine, light) * a, a * (1.0 - light));
}`,oy=()=>new fs({uniforms:uv,vertexShader:iy,fragmentShader:ay,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}),sy=class{mesh;brush={shape:0,x:0,y:0,z:0,w:1,h:1,turn:0,near:0,r:1,g:1,b:1,a:1,wayX:0,wayY:0,wayZ:0,flat:0,t:0,seed:0,light:0};data;buffer;geometry=new lu;n=0;room;constructor(e,t,n){this.room=t,this.data=new Float32Array(t*ry),this.buffer=new bu(this.data,ry).setUsage(xt);let{geometry:r}=this;r.setAttribute(`position`,new H([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),[`aAt`,`aSize`,`aTint`,`aWay`,`aMore`].forEach((e,t)=>r.setAttribute(e,new nc(this.buffer,4,t*4))),r.instanceCount=0,this.mesh=new ts(r,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n}begin(){this.n=0}start(e,t,n,r,i){let a=this.brush;return a.shape=e,a.x=t,a.y=n,a.z=r,a.w=a.h=i,a.turn=a.near=a.wayX=a.wayY=a.wayZ=a.flat=a.t=a.seed=a.light=0,a.r=a.g=a.b=a.a=1,a}put(){if(this.n>=this.room)return;let{data:e,brush:t}=this,n=this.n++*ry;e[n++]=t.x,e[n++]=t.y,e[n++]=t.z,e[n++]=t.shape,e[n++]=t.w,e[n++]=t.h,e[n++]=t.turn,e[n++]=t.near,e[n++]=t.r,e[n++]=t.g,e[n++]=t.b,e[n++]=t.a,e[n++]=t.wayX,e[n++]=t.wayY,e[n++]=t.wayZ,e[n++]=t.flat,e[n++]=t.t,e[n++]=t.seed,e[n]=t.light}end(){this.geometry.instanceCount=this.n,this.mesh.visible=this.n>0,this.n&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.n*ry),this.buffer.needsUpdate=!0)}dispose(){this.geometry.dispose()}},cy={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ly={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16},uy={POSITION:`position`,NORMAL:`normal`,TEXCOORD_0:`uv`,COLOR_0:`color`,JOINTS_0:`aBone`,WEIGHTS_0:`aWeight`};async function dy(e){let t=new DataView(e);if(t.getUint32(0,!0)!==0x46546c67)throw Error(`not a GLB file`);let n=t.getUint32(12,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,20,n))),i=28+n,o=new Map,s=(r.bufferViews??[]).flatMap((e,t)=>e.extensions?.EXT_meshopt_compression?[{i:t,...e.extensions.EXT_meshopt_compression}]:[]);if(s.length){let{MeshoptDecoder:t}=await a(async()=>{let{MeshoptDecoder:e}=await import(`./meshopt_decoder.module-BpKPp0ST.js`);return{MeshoptDecoder:e}},[],import.meta.url);await t.ready;for(let n of s){let r=new Uint8Array(n.count*n.byteStride);t.decodeGltfBuffer(r,n.count,n.byteStride,new Uint8Array(e,i+(n.byteOffset??0),n.byteLength),n.mode,n.filter??`NONE`),o.set(n.i,r),await yy()}}return{json:r,read:function(t){let n=r.accessors[t],a=r.bufferViews[n.bufferView??0],s=cy[n.componentType],c=ly[n.type],l=o.get(n.bufferView??0),u=(l?0:i+(a.byteOffset??0))+(n.byteOffset??0),d=c*s.BYTES_PER_ELEMENT,f=a.byteStride??d,p=new s(n.count*c),m=new Uint8Array(p.buffer),h=l??new Uint8Array(e);if(f===d)m.set(h.subarray(u,u+n.count*d));else for(let e=0;e<n.count;e++)m.set(h.subarray(u+e*f,u+e*f+d),e*d);return new ao(p,c,n.normalized??!1)},picture:t=>{let n=r.textures[t],a=r.images[n.extensions?.EXT_texture_webp?.source??n.source??0],o=r.bufferViews[a.bufferView];return new Blob([new Uint8Array(e,i+(o.byteOffset??0),o.byteLength)],{type:a.mimeType})}}}var fy=!1,py=4,my=[];async function hy(e,t){let n={premultiplyAlpha:`none`,colorSpaceConversion:`none`},r=await createImageBitmap(e,n);if(fy&&r.width>(t?1024:256)){let t=await createImageBitmap(e,{...n,resizeWidth:r.width/2,resizeHeight:r.height/2,resizeQuality:`medium`}).catch(()=>null);t&&(r.close(),r=t)}let i=new tr(r);return i.flipY=!1,i.colorSpace=t?ht:``,i.wrapS=i.wrapT=o,i.minFilter=m,i.magFilter=f,i.anisotropy=py,i.needsUpdate=!0,my.push(i),i}var gy=!1,_y=new Set;function vy(e){gy=e,!e&&_y.size&&Sy()}var yy=()=>gy?new Promise(e=>setTimeout(e,8)):void 0,by=()=>my.length===0,xy=e=>!my.includes(e.uniforms.uMap?.value)&&!my.includes(e.uniforms.uRelief?.value);function Sy(){for(let e of _y)gy&&[...e.textures].some(e=>my.includes(e))||(_y.delete(e),e.enter())}function Cy(e,t){return gy?new Promise(n=>{_y.add({textures:t,enter:()=>n(e)})}):e}function wy(e,t=4){let n=performance.now()+t;do{let t=my.shift();if(!t)break;e.initTexture(t)}while(performance.now()<n);_y.size&&Sy()}async function Ty(e,t){for(let n=my.shift();n;n=my.shift())e.initTexture(n),await t()}async function Ey(e){for(let t=1;;t++)try{let t=await fetch(e);if(!t.ok)throw Error(`${t.status}`);return await t.arrayBuffer()}catch(n){if(t===3)throw Error(`model ${e} did not load`,{cause:n});await new Promise(e=>setTimeout(e,t*400))}}async function e2(e){let{json:t,read:n,picture:r}=await dy(e),i=new Map,a=(e,t)=>{if(e===void 0)return;let n=`${e} ${t}`;return i.has(n)||i.set(n,hy(r(e),t)),i.get(n)},o=await Promise.all((t.materials??[]).map(async e=>{let[t,n]=await Promise.all([a(e.pbrMetallicRoughness?.baseColorTexture?.index,!0),a(e.normalTexture?.index,!1)]);return{...t&&{map:t},...n&&{relief:n}}})),s=t.nodes??[],c=new Map;s.forEach((e,t)=>e.children?.forEach(e=>c.set(e,t)));let l=e=>{let t=s[e],n=new R(...t.translation??[0,0,0]),r=new on(...t.rotation??[0,0,0,1]),i=new R(...t.scale??[1,1,1]);return t.matrix&&new B().fromArray(t.matrix).decompose(n,r,i),{at:n,turn:r,scale:i}},u=e=>{let{joints:r,inverseBindMatrices:i}=t.skins[e],a=i===void 0?null:n(i);return r.map((e,t)=>({name:s[e].name??`${e}`,parent:r.indexOf(c.get(e)??-1),...l(e),inverse:a?new B().fromArray(a.array,t*16):new B}))},d=new Map,f=new Map;for(let[e,r]of s.entries()){if(r.mesh===void 0)continue;await yy();let i=r.name??`${e}`,a=t.meshes[r.mesh],s=a.primitives[0],c=new go;a.primitives.length>1&&console.warn(`models: ${i} has more than one material, only the first is shown`);for(let[e,t]of Object.entries(uy))s.attributes[e]!==void 0&&c.setAttribute(t,n(s.attributes[e]));s.indices!==void 0&&c.setIndex(n(s.indices)),c.attributes.normal||c.computeVertexNormals();let p=r.skin===void 0?null:u(r.skin);if(!p){let{turn:t,scale:n}=l(e),r=c.attributes.position;r.array instanceof Float32Array||c.setAttribute(`position`,new ao(Float32Array.from({length:r.count*3},(e,t)=>r.getComponent(Math.floor(t/3),t%3)),3)),c.applyMatrix4(new B().compose(new R,t,n))}if(c.computeBoundingBox(),i.endsWith(`_far`)){f.set(i.slice(0,-4),c);continue}let m=(s.targets??[]).map((e,t)=>({name:a.extras?.targetNames?.[t]??`${t}`,move:Float32Array.from(n(e.POSITION).array),turn:e.NORMAL===void 0?null:Float32Array.from(n(e.NORMAL).array)}));d.set(i,{name:i,near:c,far:c,maps:o[s.material??-1]??{},skin:p,shapes:m,size:c.boundingBox})}for(let[e,t]of f){let n=d.get(e);n&&(n.far=t)}return{names:[...d.keys()],geometries:new Set([...f.values(),...[...d.values()].map(e=>e.near)]),textures:new Set((await Promise.all(i.values())).filter(e=>!!e)),part(e){let t=d.get(e);if(!t)throw Error(`no model part ${e}, only ${[...d.keys()].join(`, `)}`);return t}}}var t2=new Map,n2=new Map;function r2(e,t=!0){let n=t2.get(e);return n||(n=Ey(`./models/${e}.webp`).then(e=>hy(new Blob([e],{type:`image/webp`}),t)).then(e=>Cy(e,[e])),t2.set(e,n),n.then(t=>n2.set(e,t),()=>{}),n.catch(()=>t2.delete(e))),n}var i2=new Map,a2=new Map,o2=new Map,s2,c2=e=>a2.has(e);function l2(e){o2.set(e,performance.now());let t=i2.get(e);return t||(t=Ey(`./models/${e}.glb`).then(e2).then(e=>Cy(e,e.textures)),i2.set(e,t),t.then(t=>{a2.set(e,t),o2.set(e,performance.now())},()=>{}),t.catch(()=>{i2.delete(e),o2.delete(e)})),s2?.add(t),t}function u2(e){let t=s2,n=new Set;s2=n;try{return{picture:e(),ready:Promise.allSettled(n).then(e=>{for(let t of e)if(t.status===`rejected`)throw t.reason})}}finally{s2=t}}function d2(e){let t=my.indexOf(e);t>=0&&my.splice(t,1),e.dispose(),e.image?.close?.()}function f2(e){let t=new Set;return e.traverse(e=>{for(let n of[e.material].flat())for(let e of Object.values(n?.uniforms??{}))e.value?.isTexture&&t.add(e.value)}),t}function p2(e,t){let n=f2(e),r=new Set;e.traverse(e=>{let t=e.geometry;t&&r.add(t.attributes.position)});let i=performance.now();for(let[e,t]of a2)if(!(i-o2.get(e)<1500||[...t.geometries].some(e=>r.has(e.attributes.position))||[...t.textures].some(e=>n.has(e)))){for(let e of t.geometries)e.dispose();for(let e of t.textures)d2(e);i2.delete(e),a2.delete(e),o2.delete(e)}for(let[e,r]of n2)e.startsWith(`seabed-`)||t.has(e)||n.has(r)||(d2(r),t2.delete(e),n2.delete(e))}function m2(e){let t=new Set([...a2.values()].flatMap(e=>[...e.geometries])),n=new Set([...n2.values(),...[...a2.values()].flatMap(e=>[...e.textures])]),r=new Set,i=new Set,a=new Set;e.traverse(e=>{let o=e;o.isInstancedMesh&&o.dispose(),o.geometry&&!t.has(o.geometry)&&r.add(o.geometry);for(let e of[o.material].flat())if(e){i.add(e);for(let t of[e.uniforms?.uMap,e.uniforms?.uRelief]){let e=t?.value;e?.isTexture&&!n.has(e)&&a.add(e)}}});for(let e of r)e.dispose();for(let e of i)e.dispose();for(let e of a)d2(e);e.clear()}function h2(e,t,n,r=t){let i=new Cs,a=e.far!==e.near||r!==t;i.name=e.name;let o=(t,r)=>{let a=new fc(t,r,n);return a.instanceMatrix.setUsage(xt),a.instanceColor=new ic(new Float32Array(n*3).fill(1),3).setUsage(xt),a.frustumCulled=!1,a.name=e.name,a.count=0,i.add(a),a},s=o(e.near,t),c=a?o(e.far,r):s,l=a?[s,c]:[s];return{group:i,begin(){for(let e of l)e.count=0},put(e,t,r=e.elements[14]<-25){let i=r?c:s;return i.count>=n?!1:(e.toArray(i.instanceMatrix.array,i.count*16),t?t.toArray(i.instanceColor.array,i.count*3):i.instanceColor.array.fill(1,i.count*3,i.count*3+3),i.count++,!0)},flush(){for(let e of l){e.visible=e.count>0;for(let[t,n]of[[e.instanceMatrix,16],[e.instanceColor,3]])t.clearUpdateRanges(),t.addUpdateRange(0,e.count*n),t.needsUpdate=!0}},dispose(){for(let e of l)e.dispose()}}}var g2=new WeakSet;function _2(e,t,n){let r=e.attributes.color;if(g2.has(e))return;if(g2.add(e),r?.array instanceof Uint8Array){let{count:t}=r;e.setAttribute(`aRig`,new ao(new Float32Array(t*4),4)),e.setAttribute(`aGlow`,new ao(new Float32Array(t).fill(1),1));return}if(!r){let{count:n}=e.attributes.position;e.setAttribute(`aRig`,new ao(new Float32Array(n*4),4)),e.setAttribute(`aGlow`,new ao(new Float32Array(n).fill(t),1));return}let i=new Float32Array(r.count*4),a=new Float32Array(r.count);for(let e=0;e<r.count;e++){let o=r.getZ(e)*2,s=r.getW(e),c=s<0&&s>-.002,l=c?o:Math.round(o);i.set([r.getX(e),r.getY(e),l,s],e*4),a[e]=l===1?n:Math.max(t,c||l?0:o*2.5)}e.deleteAttribute(`color`),e.setAttribute(`aRig`,new ao(i,4)),e.setAttribute(`aGlow`,new ao(a,1))}function v2(e){let t=new go;t.setIndex(e.index);for(let[n,r]of Object.entries(e.attributes))t.setAttribute(n,r);return t}var y2=()=>({map:new tr,relief:new tr});async function b2([e,t=e],[n,r]=[.05,1]){let i=await l2(e),a=i.part(t),o=i.names.includes(`${t}_mid`)?i.part(`${t}_mid`).near:null;return _2(a.near,n,r),_2(a.far,n,r),o&&_2(o,n,r),{near:v2(a.near),mid:o&&v2(o),far:a.far===a.near?null:v2(a.far),maps:a.maps,triangles:a.near.index.count/3}}function x2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new go,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=S2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=S2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function S2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ao(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function C2(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c={},l={},u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=[`setX`,`setY`,`setZ`,`setW`];for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.attributes[n];c[n]=new r.constructor(new r.array.constructor(r.count*r.itemSize),r.itemSize,r.normalized);let i=e.morphAttributes[n];i&&(l[n]||(l[n]=[]),i.forEach((e,t)=>{let r=new e.array.constructor(e.count*e.itemSize);l[n][t]=new e.constructor(r,e.itemSize,e.normalized)}))}let p=t*.5,m=10**Math.log10(1/t),h=p*m;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${~~(r[d[e]](i)*m+h)},`}if(a in n)u.push(n[a]);else{for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),a=e.morphAttributes[n],u=r.itemSize,p=c[n],m=l[n];for(let e=0;e<u;e++){let t=d[e],n=f[e];if(p[n](o,r[t](i)),a)for(let e=0,r=a.length;e<r;e++)m[e][n](o,a[e][t](i))}}n[a]=o,u.push(o),o++}}let g=e.clone();for(let t in e.attributes){let e=c[t];if(g.setAttribute(t,new e.constructor(e.array.slice(0,o*e.itemSize),e.itemSize,e.normalized)),t in l)for(let e=0;e<l[t].length;e++){let n=l[t][e];g.morphAttributes[t][e]=new n.constructor(n.array.slice(0,o*n.itemSize),n.itemSize,n.normalized)}}return g.setIndex(u),g}function w2(e){let t=(e^0x9e3779b9)>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var Q=(e,t,n)=>t+(n-t)*e(),T2=(e,t)=>t[Math.floor(e()*t.length)],E2=`
attribute vec4 aRig;
attribute vec4 aPose; // phase, wave, jaw, flap
attribute vec4 aFace; // lid down, lid tilt, look ahead, glow
attribute vec3 aMore; // turn, puff, spin
uniform vec4 uBody; // nose, long, waves, vertical
uniform vec4 uJoint; // fin x, fin y, jaw y, jaw z
uniform vec3 uEye;
uniform vec4 uLook; // xyz, stiff
uniform vec3 uBall;
uniform vec2 uHub;
uniform float uSink;
vec3 around(vec3 v, vec3 axis, float a) { float c = cos(a), s = sin(a); return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c); }
`,e4=`{
  vec3 p = transformed, n = objectNormal;
  float side = p.x < 0.0 ? -1.0 : 1.0;
  bool thorn = aRig.w < 0.0 && aRig.w > -0.002; // its axis is in aRig.xyz
  if (!thorn && aRig.z > 0.5) {
    vec3 at = vec3(uEye.x * side, uEye.yz), look = normalize(vec3(uLook.x * side, uLook.yz)), o = p - at;
    if (aRig.z < 1.5) { float a = -aFace.z * side; o = around(o, vec3(0.0, 1.0, 0.0), a); n = around(n, vec3(0.0, 1.0, 0.0), a); }
    else {
      vec3 across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
      o = around(o, across, aFace.x); n = around(n, across, aFace.x);
      o = around(o, look, aFace.y * side); n = around(n, look, aFace.y * side);
    }
    p = at + o;
  }
  if (!thorn && aRig.x > 0.0) {
    vec3 at = vec3(0.0, uJoint.zw); float a = aPose.z * aRig.x;
    p = at + around(p - at, vec3(1.0, 0.0, 0.0), a); n = around(n, vec3(1.0, 0.0, 0.0), a);
  }
  if (!thorn && aRig.y > 0.0) {
    vec3 at = vec3(uJoint.x * side, uJoint.y, 0.0); float a = aPose.w * aRig.y * side;
    p = at + around(p - at, vec3(0.0, 0.0, 1.0), a); n = around(n, vec3(0.0, 0.0, 1.0), a);
  }
  if (aRig.w > 0.0) {
    vec3 at = vec3(uHub, 0.0); float a = aMore.z * aRig.w;
    p = at + around(p - at, vec3(0.0, 0.0, 1.0), a); n = around(n, vec3(0.0, 0.0, 1.0), a);
  }
  if (thorn) p += aRig.xyz * (uBall.z - 0.05) * aMore.y; // thorns wait deep inside
  else if (aMore.y > 0.0) {
    // Fins, eyes and mouth only move outward. The skin itself becomes round.
    vec3 at = vec3(0.0, uBall.xy), o = p - at; vec3 dir = normalize(o + vec3(0.0, 0.0, 1e-4));
    float hold = aRig.x + aRig.y + aRig.z + abs(aRig.w) > 0.0 ? 1.0 : 0.0;
    float far = length(o);
    p = at + mix(o, dir * mix(uBall.z, max(far, uBall.z * 0.94 + far * 0.12), hold), aMore.y);
    n = normalize(mix(n, dir, aMore.y * 0.85 * (1.0 - hold)));
  }
  float s = clamp((uBody.x - p.z) / uBody.y, 0.0, 1.15);
  float env = mix(uLook.w, 1.0, s * s) * aPose.y;
  float w = 6.2831853 * (aPose.x - s * uBody.z) + min(aRig.w, 0.0) * 1.6;
  float off = (sin(w) * env + aMore.x * s * s) * uBody.y;
  float slope = cos(w) * 6.2831853 * uBody.z * env - sin(w) * 2.0 * s * (1.0 - uLook.w) * aPose.y - aMore.x * 2.0 * s;
  if (uBody.w > 0.5) { p.y += off; n.z -= slope * n.y; } else { p.x += off; n.z -= slope * n.x; }
  if (uSink > 0.0) {
    float past = smoothstep(0.7, 4.2, (modelMatrix * instanceMatrix * vec4(p, 1.0)).z);
    p.y -= uSink * past;
  }
  transformed = p; objectNormal = normalize(n);
  vGlowBoost = aFace.w;
}`,t4=[0,0];function n4(e,t={}){let{fin:n=t4,jaw:r=t4,eye:i=[0,0,0],look:a=[1,0,1],ball:o=[0,0,1],hub:s=t4}=e;return ny({vertexColors:!0,glow:1,...t,vertex:{pars:E2,bend:e4},uniforms:{uBody:{value:new nr(e.nose,e.long,e.waves,+!!e.vertical)},uJoint:{value:new nr(n[0],n[1],r[0],r[1])},uEye:{value:new R(...i)},uLook:{value:new nr(...a,e.stiff??.12)},uBall:{value:new R(...o)},uHub:{value:new L(...s)},uSink:{value:e.sink??0}}})}var r4=()=>({phase:0,wave:0,jaw:0,flap:0,lid:0,tilt:0,look:0,glow:1,turn:0,puff:0,spin:0,r:1,g:1,b:1}),i4=(e,t)=>{let n=new ic(new Float32Array(e*t),t);return n.setUsage(xt),n},a4=class{mesh;pose;face;more;color;n=0;material;room;constructor(e,t,n){this.room=n,this.material=t,this.pose=i4(n,4),this.face=i4(n,4),this.more=i4(n,3),this.color=i4(n,3),e.setAttribute(`aPose`,this.pose),e.setAttribute(`aFace`,this.face),e.setAttribute(`aMore`,this.more),this.mesh=new fc(e,t,n),this.mesh.instanceMatrix.setUsage(xt),this.mesh.instanceColor=this.color,this.mesh.frustumCulled=!1,this.mesh.count=0}begin(){this.n=0}put(e,t){if(this.n>=this.room)return;let n=this.n++;e.toArray(this.mesh.instanceMatrix.array,n*16),this.color.setXYZ(n,t.r,t.g,t.b),this.pose.setXYZW(n,t.phase,t.wave,t.jaw,t.flap),this.face.setXYZW(n,t.lid,t.tilt,t.look,t.glow),this.more.setXYZ(n,t.turn,t.puff,t.spin)}end(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n&&(this.mesh.instanceMatrix.needsUpdate=!0,this.color.needsUpdate=this.pose.needsUpdate=this.face.needsUpdate=this.more.needsUpdate=!0)}dispose(){this.mesh.geometry.dispose(),this.material.dispose(),this.mesh.dispose()}};function o4(e,t={},n){return ny({vertexColors:!0,glow:1,...t,vertex:{pars:`attribute vec4 aBone, aWeight;
uniform mat4 uBones[${e.length}];
${n?.pars??``}`,bend:`${n?.bend??``}{
        mat4 m = uBones[int(aBone.x)] * aWeight.x + uBones[int(aBone.y)] * aWeight.y + uBones[int(aBone.z)] * aWeight.z + uBones[int(aBone.w)] * aWeight.w;
        transformed = (m * vec4(transformed, 1.0)).xyz;
        objectNormal = normalize(mat3(m) * objectNormal);
      }`},uniforms:{uBones:{value:e},...n?.uniforms}})}var s4=new R,c4=new B,l4=class{joints;matrices;world;constructor(e){this.joints=e.map(([e,t])=>({parent:e,at:new R(...t),turn:new on,move:new R,size:new R(1,1,1)})),this.matrices=e.map(()=>new B),this.world=e.map(()=>new B)}solve(){for(let e=0;e<this.joints.length;e++){let t=this.joints[e],n=t.parent<0?null:this.joints[t.parent];s4.copy(t.at).add(t.move),n&&s4.sub(n.at),c4.compose(s4,t.turn,t.size),n?this.world[e].multiplyMatrices(this.world[t.parent],c4):this.world[e].copy(c4),this.matrices[e].copy(this.world[e]).multiply(c4.makeTranslation(-t.at.x,-t.at.y,-t.at.z))}}place(e,t){return t.applyMatrix4(this.matrices[e])}};function u4(e){let t={pos:[],nor:[],col:[],glow:[],idx:[]},n=.001;for(let r=0;r<=e.u;r++)for(let i=0;i<=e.v;i++){let a=r/e.u,o=i/e.v,s=e.at(a,o),c=Math.min(Math.max(a,n*3),1-n*3),l=e.at(c+n,o),u=e.at(c-n,o),d=e.round?o:Math.min(Math.max(o,n),.999),f=e.at(c,d+n),p=e.at(c,d-n),m=a_(o_([l[0]-u[0],l[1]-u[1],l[2]-u[2]],[f[0]-p[0],f[1]-p[1],f[2]-p[2]]));e.flip&&(m=[-m[0],-m[1],-m[2]]);let h=typeof e.color==`function`?e.color(a,o,s):e.color;t.pos.push(...s),t.nor.push(...m),t.col.push(h[0],h[1],h[2]),t.glow.push(h[3]??e.glow??0)}let r=e.v+1;for(let n=0;n<e.u;n++)for(let i=0;i<e.v;i++){let a=n*r+i,o=a+r;e.flip?t.idx.push(a,a+1,o,o,a+1,o+1):t.idx.push(a,o,a+1,o,o+1,a+1)}return t}function d4(e){let t=a_(e.across),n=e.front(.2),r=e.back(.2),i=e.front(.7),a=o_([r[0]-n[0],r[1]-n[1],r[2]-n[2]],[i[0]-n[0],i[1]-n[1],i[2]-n[2]]);return a[0]*t[0]+a[1]*t[1]+a[2]*t[2]>0&&(t=[-t[0],-t[1],-t[2]]),u4({u:e.u??8,v:e.v??12,round:!0,color:e.color,glow:e.glow,at:(n,r)=>{let i=Math.sin(n*Math.PI/2),a=e.front(i),o=e.back(i),s=r*Math.PI*2,c=.5-.5*Math.cos(s)*Math.sqrt(1-i**9),l=1+1.4*Math.exp(-i*14),u=e.thick*l*Math.sin(s)*(1-.72*c)*Math.sqrt(Math.max(1-i*i,0)*.86+.14*(1-n));return[t_(a[0],o[0],c)+t[0]*u,t_(a[1],o[1],c)+t[1]*u,t_(a[2],o[2],c)+t[2]*u]}})}function f4(e){let t=e.length-1;return n=>{let r=Math.min(Math.max(n,0),1)*t,i=Math.min(Math.floor(r),t-1),a=r-i,o=e[i],s=e[i+1],c=[s[0]-o[0],s[1]-o[1],s[2]-o[2]],l=e[i-1]??s_(o,c,-1),u=e[i+2]??s_(s,c,1),d=a*a,f=d*a,p=e=>(2*f-3*d+1)*o[e]+(f-2*d+a)*(s[e]-l[e])/2+(-2*f+3*d)*s[e]+(f-d)*(u[e]-o[e])/2;return[p(0),p(1),p(2)]}}function p4(e,t,n,r=10,i=8,a=0){return u4({u:r,v:i,round:!0,color:n,glow:a,at:(n,r)=>{let i=e(n),a=e(Math.min(n+.01,1)),o=e(Math.max(n-.01,0)),s=a_([a[0]-o[0],a[1]-o[1],a[2]-o[2]]),c=a_(o_(Math.abs(s[1])>.9?[1,0,0]:[0,1,0],s)),l=o_(s,c),u=t(n),d=Math.cos(-r*Math.PI*2)*u,f=Math.sin(-r*Math.PI*2)*u;return[i[0]+c[0]*d+l[0]*f,i[1]+c[1]*d+l[1]*f,i[2]+c[2]*d+l[2]*f]}})}function m4(e,t,n,r,i=20){let a=a_(t),o=a_(o_(Math.abs(a[1])>.9?[0,0,1]:[0,1,0],a)),s=o_(a,o),c={pos:[],nor:[],col:[],glow:[],idx:[]},l=n.length-1,u=(e,t)=>n[e][0]===n[t][0]&&n[e][1]===n[t][1];for(let t=0;t<=l;t++){let[d,f]=n[t],p=t>0&&!u(t,t-1)?t-1:t,m=t<l&&!u(t,t+1)?t+1:t,h=n[m][0]-n[p][0],g=n[m][1]-n[p][1],_=Math.hypot(h,g)||1;for(let n=0;n<=i;n++){let l=n/i*Math.PI*2,u=Math.cos(l),p=Math.sin(l),m=r(t,n/i);for(let t=0;t<3;t++){let n=o[t]*u+s[t]*p;c.pos.push(e[t]+n*d+a[t]*f),c.nor.push((n*g-a[t]*h)/_),c.col.push(m[t])}c.glow.push(m[3]??0)}}let d=i+1;for(let e=0;e<l;e++)if(!u(e,e+1))for(let t=0;t<i;t++){let n=e*d+t,r=n+d;c.idx.push(n,n+1,r,r,n+1,r+1)}return c}function h4(e){let t=a_(e.look),n=a_(o_([0,1,0],t)),r=o_(t,n),i=K(e.white??0xffffff),a=K(e.iris),o=K(e.pupil??658460),s=[a[0]*.35,a[1]*.35,a[2]*.35],c=(e.pupilSize??.2)*Math.PI,l=(e.irisSize??.34)*Math.PI,u=e.glow??0,d=[[0,o,0],[c,o,0],[c,s,u*.6],[t_(c,l,.35),a,u],[l*.94,a,u],[l,s,u*.3],[l*1.03,i,u*.7],[t_(l,Math.PI,.35),i,u*.7],[Math.PI*.8,i,0]],f=e.detail??16,p={pos:[],nor:[],col:[],glow:[],idx:[]};for(let[i,a,o]of d)for(let s=0;s<=f;s++){let l=s/f*Math.PI*2,u=Math.sin(i)*Math.cos(l)*(e.slit!==void 0&&i<=c?e.slit:1),d=Math.sin(i)*Math.sin(l),m=Math.sqrt(Math.max(1-u*u-d*d,0))*(i>Math.PI/2?-1:1);for(let i=0;i<3;i++){let o=n[i]*u+r[i]*d+t[i]*m;p.nor.push(o),p.pos.push(e.at[i]+o*e.r),p.col.push(a[i])}p.glow.push(o)}let m=f+1;for(let e=0;e<d.length-1;e++)for(let t=0;t<f;t++){let n=e*m+t,r=n+m;p.idx.push(n,r,n+1,r,r+1,n+1)}return g4(p,e,n,r,t,.36,.42,.15),g4(p,e,n,r,t,-.3,-.28,.075),p}function g4(e,t,n,r,i,a,o,s){let c=Math.min((t.irisSize??.34)*2.2,1),l=e.pos.length/3,u=(a,o)=>{let s=Math.sqrt(Math.max(1-a*a-o*o,0));for(let c=0;c<3;c++){let l=n[c]*a+r[c]*o+i[c]*s;e.nor.push(l),e.pos.push(t.at[c]+l*t.r*1.015),e.col.push(1)}e.glow.push(.85)};u(a*c,o*c);for(let e=0;e<8;e++)u(a*c+Math.cos(e/8*Math.PI*2)*s,o*c+Math.sin(e/8*Math.PI*2)*s);for(let t=0;t<8;t++)e.idx.push(l,l+1+t,l+1+(t+1)%8)}function _4(e,t,n,r,i=.4,a=r){let o=a_(n),s=a_(o_([0,1,0],o)),c=o_(o,s),l=K(r),u=K(a);return u4({u:6,v:11,round:!0,color:e=>e>.62?u:l,flip:!0,at:(n,r)=>{let a=n<.72,l=(a?n/.72:1)*i*Math.PI,u=t*(a?1.14:t_(1.14,.98,(n-.72)/.28)),d=Math.sin(l)*Math.cos(r*Math.PI*2),f=Math.sin(l)*Math.sin(r*Math.PI*2),p=Math.cos(l);return[e[0]+(s[0]*d+c[0]*p+o[0]*f)*u,e[1]+(s[1]*d+c[1]*p+o[1]*f)*u,e[2]+(s[2]*d+c[2]*p+o[2]*f)*u]}})}function v4(e,t,n,r,i,a=6,o=i,s=0){return m4(e,t,[[r,0],[r*.72,n*.4],[r*.2,n*.92],[0,n]],e=>[...e>1?o:i,s],a)}function y4(e,t,n,r,i,a=0,o=14){return m4(e,t,[[n,0],[n,r*.6],[n*.86,r],[n*.86,r],[0,r]],()=>[...i,a],o)}function b4(e,t,n,r,i=0,a=6){return m4(e,t,[[n,0],[0,n*.18]],()=>[...r,i],a)}function x4(e,t,n,r,i=0,a){let o={pos:[],nor:[],col:[],glow:[],idx:[]},[s,c,l]=(a??[0,0,0]).map(Math.cos),[u,d,f]=(a??[0,0,0]).map(Math.sin),p=e=>{let t=e[1]*s-e[2]*u,n=e[1]*u+e[2]*s,r=e[0]*c+n*d;return[r*l-t*f,r*f+t*l,-e[0]*d+n*c]};for(let a=0;a<3;a++)for(let s of[-1,1]){let c=(a+1)%3,l=(a+2)%3,u=o.pos.length/3;for(let u=0;u<4;u++)for(let d=0;d<4;d++){let f=[0,0,0],m=[0,0,0];f[a]=s*t[a],f[c]=[-t[c],n-t[c],t[c]-n,t[c]][u],f[l]=[-t[l],n-t[l],t[l]-n,t[l]][d];for(let e=0;e<3;e++)m[e]=Math.min(Math.max(f[e],n-t[e]),t[e]-n);let h=a_([f[0]-m[0],f[1]-m[1],f[2]-m[2]]),g=[m[0]+h[0]*n,m[1]+h[1]*n,m[2]+h[2]*n],_=typeof r==`function`?r(u/3,d/3,g):r;o.pos.push(...s_(e,p(g))),o.nor.push(...p(h)),o.col.push(_[0],_[1],_[2]),o.glow.push(_[3]??i)}for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=u+e*4+t;s>0?o.idx.push(n,n+4,n+1,n+4,n+5,n+1):o.idx.push(n,n+1,n+4,n+4,n+1,n+5)}}return o}function S4(e,t,n,r,i,a=16,o=8,s=1,c=0){let l=a_(t),u=a_(o_(Math.abs(l[1])>.9?[0,0,1]:[0,1,0],l)),d=o_(l,u);return u4({u:a,v:o,round:!0,color:i,glow:c,at:(t,i)=>{let a=Math.cos(t*Math.PI*2),o=Math.sin(t*Math.PI*2),c=Math.cos(-i*Math.PI*2)*r,f=Math.sin(-i*Math.PI*2)*r,p=o>0?s-1:1-s,m=t=>e[t]+u[t]*a*(n+c)+d[t]*(o*(n+c)+p*n)+l[t]*f;return[m(0),m(1),m(2)]}})}var C4=new V,w4=e=>C4.setRGB(e,e,e),T4=new V,E4=new V,e3=(e,t,n)=>C4.lerpColors(T4.setHex(e),E4.setHex(t),b1(n));function t3(e,t,n=()=>0){let r=e.attributes.position,i=new Float32Array(r.count*3),a=new Float32Array(r.count);for(let e=0;e<r.count;e++)t(r.getX(e),r.getY(e),r.getZ(e),e).toArray(i,e*3),a[e]=b1(n(r.getX(e),r.getY(e),r.getZ(e),e));return e.setAttribute(`color`,new H(i,3)),e.setAttribute(`aGlow`,new H(a,1)),e}function n3(e){for(let t of e)for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`,`aGlow`].includes(e)||t.deleteAttribute(e);let t=x2(e.map(e=>e.index?e:C2(e)));for(let t of e)t.dispose();return t}var r3=(e,t,n,r)=>(Math.sin(e*1.3+1.7*Math.sin(t*.9+r)+r*2.1)+Math.sin(t*1.7+1.3*Math.sin(n*1.1+r*1.7))+Math.sin(n*1.5+1.5*Math.sin(e*1.2-r)))/3;function i3(e,t,n=.28,r=.35){let i=new ml(1,e);i.deleteAttribute(`uv`),i.deleteAttribute(`normal`);let a=C2(i),o=a.attributes.position;for(let e=0;e<o.count;e++){let i=o.getX(e),a=o.getY(e),s=o.getZ(e),c=1+n*r3(i*1.6,a*1.6,s*1.6,t)+n*.45*(1-2*Math.abs(r3(i*3.4,a*3.4,s*3.4,t+9)));o.setXYZ(e,i*c,Math.max(a*c,-r)+r,s*c)}return a.computeVertexNormals(),a}function a3(e,t,n,r,i=!1){let a=new pl(e),o=[],s=[],c=new R,l=new R,u=new R,d=new R(1,0,.01),f=new R,p=i?[]:[[.6,.78],[1,.03]],m=r+p.length;for(let e=0;e<=m;e++){let i=Math.min(e/r,1),m=e>r?p[e-r-1]:[0,1];a.getPoint(i,c),a.getTangent(i,l),f.copy(d),u.crossVectors(l,f).normalize(),d.crossVectors(u,l).normalize();let h=t(i)*m[1];c.addScaledVector(l,t(1)*m[0]);for(let t=0;t<n;t++){let r=t/n*Math.PI*2,i=Math.cos(r)*h,a=Math.sin(r)*h;if(o.push(c.x+u.x*i+d.x*a,c.y+u.y*i+d.y*a,c.z+u.z*i+d.z*a),e){let r=(t+1)%n,i=(e-1)*n,a=e*n;s.push(i+t,a+t,i+r,a+t,a+r,i+r)}}}let h=new go;return h.setAttribute(`position`,new H(o,3)),h.setIndex(s),h.computeVertexNormals(),h}var o3=128,s3=8,c3=1024,l3={white:0,plaster:1,roof:2,red:3,teal:4,yellow:5,rail:6,planks:7,window:8,shop:40,sign:48},u3=(e,t=1)=>`rgba(${e>>16},${e>>8&255},${e&255},${t})`,d3=e=>`rgb(${e*255},${e*255},${e*255})`;function f3(){let e=document.createElement(`canvas`);return e.width=e.height=c3,e.getContext(`2d`,{willReadFrequently:!0})}function p3(e){let t=f3(),n=f3(),r=w2(77);n.fillStyle=`#2c2c2c`,n.fillRect(0,0,c3,c3);let i=(e,r,i)=>{for(let i of[t,n])i.save(),i.beginPath(),i.rect(e%s3*o3,Math.floor(e/s3)*o3,o3*r,o3),i.clip(),i.translate(e%s3*o3,Math.floor(e/s3)*o3);i(t,n);for(let e of[t,n])e.restore()},a=(e,t,n,r,i,a,o,s)=>{e.fillStyle=o,e.fillRect(n,r,i,a),t.fillStyle=d3(s),t.fillRect(n,r,i,a)},o=e=>{e.fillStyle=`#f4f0ea`,e.fillRect(0,0,o3,o3);for(let t=0;t<26;t++)e.fillStyle=r()<.5?u3(0xffffff,.1):u3(9073768,.05),e.beginPath(),e.ellipse(r()*o3,r()*o3,Q(r,8,34),Q(r,4,20),0,0,7),e.fill();let t=e.createLinearGradient(0,0,0,26);t.addColorStop(0,u3(4864080,.42)),t.addColorStop(1,u3(4864080,0)),e.fillStyle=t,e.fillRect(0,0,o3,26),e.fillStyle=u3(0xffffff,.5),e.fillRect(0,123,o3,5)};i(l3.white,1,(e,t)=>a(e,t,0,0,o3,o3,`#fff`,1)),i(l3.plaster,1,o),i(l3.roof,1,e=>{e.fillStyle=`#b9aeb0`,e.fillRect(0,0,o3,o3);for(let t=0;t<8;t++)for(let n=-1;n<9;n++){let i=n*16+t%2*8,a=e.createLinearGradient(i,0,i+16,0),o=Q(r,.72,1);a.addColorStop(0,d3(o*.55)),a.addColorStop(.4,d3(o)),a.addColorStop(1,d3(o*.6)),e.fillStyle=a,e.beginPath(),e.roundRect(i,t*16-4,16,20,[0,0,8,8]),e.fill()}});for(let[e,t]of[[l3.red,0xe8493f],[l3.teal,2074280],[l3.yellow,0xf6b02e]])i(e,1,e=>{for(let n=0;n<6;n++)e.fillStyle=n%2?`#fff8ec`:u3(t),e.fillRect(n*o3/6,0,22.333333333333332,o3);let n=e.createLinearGradient(0,0,0,o3);n.addColorStop(0,u3(2758704,.35)),n.addColorStop(.5,u3(2758704,0)),n.addColorStop(.86,u3(2758704,0)),n.addColorStop(.88,u3(2758704,.25)),e.fillStyle=n,e.fillRect(0,0,o3,o3)});i(l3.rail,1,(e,t)=>{a(e,t,0,0,o3,o3,`#5b4550`,.12);for(let t=0;t<11;t++)e.fillStyle=`#f6eee4`,e.fillRect(t*12,14,5,o3);e.fillStyle=`#fffaf0`,e.fillRect(0,0,o3,18),e.fillRect(0,114,o3,14);for(let t=0;t<16;t++)e.fillStyle=u3(T2(r,[4165450,5744718,0xf0507a,0xffd34d])),e.beginPath(),e.arc(Q(r,6,60),Q(r,60,104),Q(r,4,8),0,7),e.fill()}),i(l3.planks,1,e=>{for(let t=0;t<8;t++)e.fillStyle=d3(Q(r,.7,1)),e.fillRect(0,t*16,o3,15),e.fillStyle=`#4a3a34`,e.fillRect(0,t*16+14,o3,2)});let s=(e,t,n,r,i,o,s,c)=>{if(s<2){let s=e.createLinearGradient(0,r,i*.3,r+o);s.addColorStop(0,`#c98aa0`),s.addColorStop(.35,`#6a5f9c`),s.addColorStop(1,`#232f5c`),a(e,t,n,r,i,o,s,.1);return}let[l,u,d]=[[`#ffe9b0`,`#f09a3c`,1],[`#ffd98a`,`#d9782c`,.85],[`#ffc06a`,`#a8501e`,.55],[`#fff0cf`,`#ffb65c`,.95],[`#ffcf8a`,`#b05c34`,.7],[`#bfe6ff`,`#5a7ad0`,.5]][s-2],f=e.createRadialGradient(n+i*Q(c,.3,.7),r+o*.22,2,n+i/2,r+o*.4,o*.95);f.addColorStop(0,l),f.addColorStop(1,u),a(e,t,n,r,i,o,f,d);let p=t.createLinearGradient(0,r,0,r+o);if(p.addColorStop(0,u3(0,0)),p.addColorStop(1,u3(0,.5)),t.fillStyle=p,t.fillRect(n,r,i,o),s===3||s===5)for(let t of[0,1])e.fillStyle=u3(0xfff2dc,.75),e.beginPath(),e.moveTo(n+t*i,r),e.lineTo(n+i*(t?.58:.42),r),e.quadraticCurveTo(n+i*(t?.86:.14),r+o*.55,n+t*i,r+o*.9),e.fill();else if(s===4||s===6){for(let t=0;t<7;t++)e.fillStyle=u3(6961698,.35),e.fillRect(n,r+t*o*.075,i,3);t.fillStyle=u3(0,.35),t.fillRect(n,r,i,o*.5)}else if(e.fillStyle=u3(4859412,.7),c()<.5)for(let t=0;t<6;t++)e.beginPath(),e.ellipse(n+i*.3+t*3,r+o*.74-t%3*7,4,12,t-3,0,7),e.fill();else e.fillRect(n+i*.68,r+o*.6,3,o*.4),e.beginPath(),e.moveTo(n+i*.58,r+o*.62),e.lineTo(n+i*.84,r+o*.62),e.lineTo(n+i*.76,r+o*.44),e.lineTo(n+i*.66,r+o*.44),e.fill()};for(let e=0;e<4;e++)for(let t=0;t<8;t++)i(l3.window+e*8+t,1,(n,i)=>{o(n);let a=[[[40,26,48,74]],[[36,22,56,82]],[[16,18,96,104]],[[20,28,34,72],[74,28,34,72]]][e];for(let[o,c,l,u]of a){if(n.fillStyle=u3(3811384,.45),n.fillRect(o-7,c-6,l+14,u+12),n.fillStyle=`#fffaf2`,n.fillRect(o-6,c-3,l+12,u+10),n.save(),i.save(),e===1)for(let e of[n,i])e.beginPath(),e.moveTo(o,c+u),e.lineTo(o,c+l/2),e.arc(o+l/2,c+l/2,l/2,Math.PI,0),e.lineTo(o+l,c+u),e.clip();s(n,i,o,c,l,u,t,r),n.restore(),i.restore(),n.fillStyle=u3(2364460,.4),n.fillRect(o,c,l,7),n.fillRect(o,c,4,u);for(let[t,r,a,s]of[[o+l/2-2,c,4,u],[o,c+u*.4,l,4],...e===2?[[o+l/4,c,4,u],[o+l*3/4,c,4,u]]:[]])n.fillStyle=`#e8dccb`,n.fillRect(t,r,a,s),i.fillStyle=`#000`,i.fillRect(t,r,a,s);if(n.fillStyle=`#fff`,n.fillRect(o-9,c+u+5,l+18,6),n.fillStyle=u3(3811384,.35),n.fillRect(o-7,c+u+11,l+14,6),e===0)for(let e of[o-30,o+l+6]){n.fillStyle=u3(T2(r,[3112844,4165482,3498639])),n.fillRect(e,c-3,24,u+8);for(let t=0;t<10;t++)n.fillStyle=u3(1056812,.35),n.fillRect(e+3,c+2+t*7.4,18,3)}}});for(let e=0;e<8;e++)i(l3.shop+e,1,(t,n)=>{o(t),t.fillStyle=u3(T2(r,[2906718,8007477,3820152,9067052])),t.fillRect(4,10,120,118),s(t,n,12,20,104,88,2+e%2*3-(e%4==3),r);for(let e=0;e<2;e++){t.fillStyle=u3(5909524,.7),t.fillRect(12,50+e*26,104,3);for(let n=0;n<9;n++){t.fillStyle=u3(T2(r,[0xff6a5a,4899016,0xffe27a,0xf59ac0,8010268]),.9);let i=Q(r,7,16);t.fillRect(16+n*11,50+e*26-i,Q(r,4,8),i)}}for(let i=0;i<e%3;i++){let e=Q(r,24,100);t.fillStyle=u3(2888736,.85),t.beginPath(),t.arc(e,62,7,0,7),t.fill(),t.beginPath(),t.roundRect(e-10,70,20,50,8),t.fill(),n.fillStyle=`#000`,n.fillRect(e-9,56,18,52)}t.fillStyle=`#f4e4cc`,t.fillRect(e%2?60:36,20,4,88),t.fillRect(8,16,112,5)});i(l3.sign,4,(e,t)=>{a(e,t,0,0,512,o3,`#3a2440`,0);for(let n of[e,t])n.font=`900 104px ui-rounded, 'Arial Rounded MT Bold', system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=n===e?`#ff9f6a`:`#fff`,n.fillText(`HOTEL`,256,o3*.54,o3*3.7)});let c=t.getImageData(0,0,c3,c3).data,l=n.getImageData(0,0,c3,c3).data;for(let e=0;e<c.length;e+=4)c[e+3]=l[e];let u=new rc(new Uint8Array(c.buffer),c3,c3,A);return u.colorSpace=ht,u.minFilter=m,u.magFilter=f,u.generateMipmaps=!0,u.anisotropy=e,u.needsUpdate=!0,u}function m3(e,t=1){let n=1.5/c3;return[e%s3/s3+n,Math.floor(e/s3)/s3+n,t/s3-2*n,1/s3-2*n]}var h3=2.3,g3=2.6,_3=new V,v3=new V(1.9,1.05,.5),y3=new R,b3=new R,x3=class{pos=[];normal=[];uv=[];color=[];glow=[];index=[];street=1.2;far=0;vertex(e,t,n,r,i,a,o){if(this.pos.push(...e),this.normal.push(t.x,t.y,t.z),this.uv.push(n,r),_3.setHex(i),o){let t=e[1]-this.street;_3.multiplyScalar(1-.28*J(3,16,t)).lerp(S3.copy(_3).multiply(v3),.75*Math.exp(-Math.max(t,0)/3.2)*(1-this.far*.6)),_3.lerp(C3,this.far*.55)}this.color.push(_3.r,_3.g,_3.b),this.glow.push(a)}quad(e,t,n=0xffffff,r=1,{wide:i=1,lit:a=!0,repeat:o=1}={}){let[s,c,l,u]=m3(t,i),d=this.pos.length/3,f=y3.set(e[1][0]-e[0][0],e[1][1]-e[0][1],e[1][2]-e[0][2]).cross(b3.set(e[3][0]-e[0][0],e[3][1]-e[0][1],e[3][2]-e[0][2])).normalize(),p=[[s,c+u],[s+l*o,c+u],[s+l*o,c],[s,c]];e.forEach((e,t)=>this.vertex(e,f,p[t][0],p[t][1],n,r,a)),this.index.push(d,d+1,d+2,d,d+2,d+3)}box(e,t,n,r,i,a,o,s=0,c=l3.white){let l=e-r/2,u=e+r/2,d=t+i,f=n+a/2,p=n-a/2,m={lit:s===0};this.quad([[l,t,f],[u,t,f],[u,d,f],[l,d,f]],c,o,s,m),this.quad([[u,t,f],[u,t,p],[u,d,p],[u,d,f]],c,o,s,m),this.quad([[l,t,p],[l,t,f],[l,d,f],[l,d,p]],c,o,s,m),this.quad([[l,d,f],[u,d,f],[u,d,p],[l,d,p]],c,o,s,m)}add(e){let t=e.attributes.position,n=e.attributes.normal,r=e.attributes.color,i=e.attributes.aGlow,[a,o,s,c]=m3(l3.white),l=this.pos.length/3;for(let e=0;e<t.count;e++)this.pos.push(t.getX(e),t.getY(e),t.getZ(e)),this.normal.push(n.getX(e),n.getY(e),n.getZ(e)),this.uv.push(a+s/2,o+c/2),this.color.push(r.getX(e),r.getY(e),r.getZ(e)),this.glow.push(i?i.getX(e):0);for(let n=0;n<(e.index?.count??t.count);n++)this.index.push(l+(e.index?e.index.getX(n):n));e.dispose()}block(e,t,n,r,i,a,o,s,c,l,u=0){let d=i*h3,f=o*h3,p=t-d/2,m=r+f/2,h=0,g=()=>(e()<.6&&(h=e()<l?2+Math.floor(e()*6):Math.floor(e()*2)),l3.window+c*8+h);for(let r=0;r<a;r++){let a=n+r*g3,c=a+g3;for(let t=0;t<i;t++)this.quad([[p+t*h3,a,m],[p+(t+1)*h3,a,m],[p+(t+1)*h3,c,m],[p+t*h3,c,m]],g(),s,Q(e,.7,1.15));let l=t>0?-1:1,f=t+l*d/2;for(let t=0;t<o;t++){let n=m-t*h3,r=n-h3;this.quad(l>0?[[f,a,n],[f,a,r],[f,c,r],[f,c,n]]:[[f,a,r],[f,a,n],[f,c,n],[f,c,r]],g(),s,Q(e,.7,1.15))}if(u&&r)for(let e=0;e<i;e++){if((e+(u>1?r:0))%u)continue;let t=p+(e+.5)*h3,n=u>1?h3*.86:h3;this.box(t,a-.1,m+.4,n,.16,.8,0xf6eee6),this.quad([[t-n/2,a,m+.8],[t+n/2,a,m+.8],[t+n/2,a+.85,m+.8],[t-n/2,a+.85,m+.8]],l3.rail,s)}}return this.box(t,n+a*g3-.12,r,d+.5,.36,f+.5,0xf8f0e8),n+a*g3+.24}roof(e,t,n,r,i,a,o,s,c){let l=e-r/2-.3,u=e+r/2+.3,d=n+i/2+.3,f=n-i/2-.3,p=t+a;if(s)this.quad([[u,t,d],[u,t,f],[e,p,f],[e,p,d]],l3.roof,o,0),this.quad([[l,t,f],[l,t,d],[e,p,d],[e,p,f]],l3.roof,o,0),this.quad([[l+.3,t,d-.35],[u-.3,t,d-.35],[e,p-.1,d-.35],[e,p-.1,d-.35]],l3.plaster,c,0);else{let e=Math.min(r,i)*.45,a=n;this.quad([[l,t,d],[u,t,d],[u-e,p,a],[l+e,p,a]],l3.roof,o,0),this.quad([[u,t,d],[u,t,f],[u-e,p,a],[u-e,p,a]],l3.roof,o,0),this.quad([[l,t,f],[l,t,d],[l+e,p,a],[l+e,p,a]],l3.roof,o,0)}}shop(e,t,n,r,i,a,o,s){let c=i*h3,l=r+a*h3/2,u=t-c/2,d=T2(e,[l3.red,l3.teal,l3.yellow]);for(let t=0;t<i;t++)this.quad([[u+t*h3,n,l],[u+(t+1)*h3,n,l],[u+(t+1)*h3,n+2.9,l],[u+t*h3,n+2.9,l]],l3.shop+Math.floor(e()*8),0xffffff,1.25);for(let e=0;e<i;e++)this.quad([[u+e*h3,n+2.05,l+1.5],[u+(e+1)*h3,n+2.05,l+1.5],[u+(e+1)*h3,n+2.95,l+.05],[u+e*h3,n+2.95,l+.05]],d);return this.box(t,n+2.9,r,c+.3,.3,a*h3+.3,o),s.push([t,n+1.3,l+1.2,2.6,0xffa24a,.42]),n+3.2}tank(e,t,n,r){for(let[i,a]of[[-1,1],[1,1],[1,-1],[-1,-1]])this.box(e+i*r*.6,t,n+a*r*.6,.14,r*1.1,.14,6969950);let i=t+r*1.1,a=i+r*1.7;for(let t=0;t<9;t++){let o=(t,i,a=r)=>[e+Math.sin(t/9*6.2832)*a,i,n+Math.cos(t/9*6.2832)*a];this.quad([o(t,i),o(t+1,i),o(t+1,a),o(t,a)],l3.planks,0xc08a68,0),this.quad([o(t,a,r*1.15),o(t+1,a,r*1.15),o(t,a+r*.8,.01),o(t,a+r*.8,.01)],l3.roof,9067096,0)}}build(){let e=new go;for(let[t,n,r]of[[`position`,this.pos,3],[`normal`,this.normal,3],[`uv`,this.uv,2],[`color`,this.color,3],[`aGlow`,this.glow,1]])e.setAttribute(t,new H(n,r));return e.setIndex(new ao(new Uint32Array(this.index),1)),e}},S3=new V,C3=new V(7166620),w3={mask:`glow`,glow:2.5,wakes:!0,fade:!0,gloss:.32,contact:1.4,rim:1454954},T3={...w3,glow:1.7},E3={mask:`glow`,glow:2,wakes:!0,fade:!0,gloss:.5,contact:.7,through:.35,rim:3111096},e6={mask:`cut`,glow:.5,wakes:!0,fade:!0,gloss:.35,contact:.9,through:.9,doubleSide:!0,rim:5884159},t6={mask:`gloss`,gloss:.8,wakes:!0,fade:!0,contact:.6,rim:5884159},n6=`reef-rocks`,r6=`reef-life`,i6=`reef-toys`,a6=`reef-deep`,o6={boulder:{file:n6,part:`boulder`,look:w3,room:60},stack:{file:n6,part:`stack`,look:w3,room:40},rubble:{file:n6,part:`rubble`,look:w3,room:60,reach:4},reef:{file:n6,part:`reef`,look:T3,room:24},spire:{file:n6,part:`spire`,look:T3,room:30},ridge:{file:a6,part:`ridge`,late:!0,look:T3,room:40},pillar:{file:a6,part:`pillar`,late:!0,look:T3,room:12},arch:{file:a6,part:`arch`,late:!0,look:T3,room:2},wall:{file:a6,part:`wall`,late:!0,look:T3,room:12},statue:{file:a6,part:`statue`,late:!0,look:T3,room:2},wreck:{file:a6,part:`wreck`,late:!0,look:T3,room:2},brain:{file:r6,part:`brain`,look:E3,room:110},table:{file:r6,part:`table`,look:E3,room:90},staghorn:{file:r6,part:`staghorn`,look:E3,room:150,halo:{up:1,radius:1.5,strength:.2,color:0xffb070}},tubes:{file:r6,part:`tubes`,look:E3,room:110,halo:{up:1.3,radius:1.8,strength:.3,color:9075711}},fan:{file:r6,part:`fan`,look:e6,room:90,halo:{up:1.2,radius:1.5,strength:.16,color:0xff5fae}},bush:{file:r6,part:`bush`,look:E3,room:260},grass:{file:r6,part:`grass`,look:{...e6,sway:.3},room:220,reach:4},kelp:{file:r6,part:`kelp`,look:{...e6,sway:.34},room:80,halo:{up:3.4,radius:2,strength:.14,color:0x9fe85a}},lantern:{file:a6,part:`lantern`,late:!0,look:E3,room:50,halo:{up:1.9,radius:2.4,strength:.4,color:8060888}},starfish:{file:r6,part:`starfish`,look:E3,room:60,reach:4},urchin:{file:r6,part:`urchin`,look:E3,room:60,reach:4},shell:{file:r6,part:`shell`,look:E3,room:60,reach:4},pebbles:{file:r6,part:`pebbles`,look:E3,room:80,reach:4},surfboard:{file:i6,part:`surfboard`,look:t6,room:6},beachball:{file:i6,part:`beachball`,look:t6,room:6},buoy:{file:i6,part:`buoy`,look:t6,room:8},pier:{file:i6,part:`pier`,look:t6,room:8}},s6=`rgbrgpbkkkrbgbrpcccrg---rAgrpSnprngbrpccrnnwrpnArkkrbnnrpnr`,c6=[0xffffff,0xffe2c8,0xffd0dc,0xe8dcff],l6=[6740223,0xff78d0,0x9a80ff,7012292,0xffb088],u6=(e,t,n)=>Q(e,t-n,t+n),d6=[`starfish`,`urchin`,`shell`,`pebbles`,`pebbles`,`grass`],f6=[`staghorn`,`brain`,`tubes`,`table`,`fan`,`fan`];function p6({put:e,r:t,deep:n},r,i,a,o,s,c=.45,l=.85){let u=n?l6:c6,d=T2(t,f6),f=T2(t,f6),p=T2(t,u);for(let n=0;n<s;n++){let m=n*2.39996+t()*.5,h=Math.sqrt((n+.5)/s),g=r+Math.cos(m)*h*a,_=i+Math.sin(m)*h*o,v=n%3,y=Q(t,c,l)*(1.15-.4*h);Math.abs(g)<8.9?e(T2(t,d6),g,_,{size:Q(t,.8,1.2),yaw:t()*6.28,rank:v}):n%5==1||n%5==3?e(`bush`,g,_,{size:y*1.35,tall:y*1.7,yaw:t()*6.28,color:T2(t,u),rank:v,up:-.06}):n%5==4?e(`grass`,g,_,{size:Q(t,.8,1.4),yaw:t()*6.28,rank:v}):n%5==2?e(f,g,_,{size:y*.9,yaw:f===`fan`?u6(t,0,.6):t()*6.28,color:T2(t,u),rank:v,up:-.04}):e(d,g,_,{size:y,yaw:d===`fan`?u6(t,0,.6):t()*6.28,color:p,rank:v,up:-.04})}}function m6(e,t,n,r,i){p6(e,t-Math.sign(t)*r*.45,n-r*.35,r*.95,r*1.05,i)}function h6(e,t,n,r,i){let{put:a,r:o,deep:s}=e,c=s?l6:c6,l=n+r*Q(o,.35,.65);if(!i){p6(e,t*Q(o,10.4,13),l,1.5,1.8,5,.5,.9);return}let u=t*Q(o,14,15.4);a(`reef`,u,l,{size:Q(o,.85,1.1),yaw:o()*6.28,up:-.3}),a(`boulder`,u+t*3.6,l+3.6,{size:1.3,tall:1.6,yaw:o()*6.28,up:-.4,rank:1}),a(T2(o,[`staghorn`,`tubes`]),u-t*3.4,l+2.4,{size:1.4,yaw:o()*6.28,color:T2(o,c)}),a(`brain`,u-t*3.6,l-1.8,{size:1.1,yaw:o()*6.28,color:T2(o,c)}),p6(e,u-t*3,l-2.4,2.4,3.6,15,.6,1.1)}function g6(e,t,n,r){let{put:i,r:a,deep:o}=e,s=Math.sign(n),c=-1.4-t.floorAt(n,r),l=o?l6:c6,u=T2(a,l),d=o?Math.min(c,11):c;i(`spire`,n+s,r,{size:1,tall:d/12.2,yaw:a()*6.28,up:-.3}),i(`boulder`,n+s*4,r+2.4,{size:1.4,tall:1.9,yaw:a()*6.28,up:-.4}),i(`fan`,n-s*1.7,r-2,{size:1.6,yaw:u6(a,0,.4),color:u}),i(`brain`,n-s*1.8,r-3.4,{size:1.3,yaw:a()*6.28,color:T2(a,l)}),i(`staghorn`,n+s*1.6,r-3.4,{size:1.5,yaw:a()*6.28,color:T2(a,l)}),m6(e,n,r-1.6,3.2,12)}function _6(e,t,n,r){let{put:i,r:a,deep:o}=e,s=Math.sign(t),c=o?l6:c6;i(`reef`,t,n,{size:r,yaw:a()*6.28,up:-.25}),i(`boulder`,t+s*3.8*r,n+2.6*r,{size:1.5*r,tall:1.9*r,yaw:a()*6.28,up:-.4}),i(`tubes`,t-s*3.7*r,n+1.4*r,{size:1.1*r,yaw:a()*6.28,color:T2(a,c)}),i(`fan`,t-s*3*r,n-2.4*r,{size:1.2*r,yaw:u6(a,0,.5),color:T2(a,c)}),i(`staghorn`,t+s*.6*r,n-3.2*r,{size:1.1*r,yaw:a()*6.28,color:T2(a,c),rank:1}),m6(e,t,n-r,3.2*r,11)}function v6(e,t,n,r){let{put:i,r:a,deep:o}=e,s=T2(a,o?l6:c6),c=T2(a,o?[`lantern`,`tubes`,`lantern`,`staghorn`]:[`staghorn`,`tubes`,`fan`,`staghorn`]),l=c===`lantern`?4:6;for(let e=0;e<l;e++){let o=e*2.4,l=.75*Math.sqrt(e)*r;i(c,t+Math.cos(o)*l*1.25,n+Math.sin(o)*l,{color:s,size:r*Q(a,.75,1.15)*(1.2-e*.07),yaw:c===`fan`?u6(a,0,.6):a()*6.28,rank:+(e>3)})}i(c===`tubes`?`brain`:`tubes`,t+1.7*r,n+1.1*r,{color:T2(a,o?l6:c6),size:1.2*r,yaw:a()*6.28}),m6(e,t,n,2*r,7)}function y6(e,t,n,r){let{put:i,r:a}=e,o=Math.sign(t);i(`spire`,t,n,{size:r,tall:.86*r,yaw:a()*6.28,up:-.4}),i(`spire`,t-o*4.2*r,n-3*r,{size:.55*r,tall:.46*r,yaw:a()*6.28,up:-.3,tilt:.05}),i(`boulder`,t-o*2*r,n-5*r,{size:.9*r,yaw:a()*6.28,up:-.2}),m6(e,t-o*2*r,n-3.6*r,3*r,8)}function b6(e,t){let{put:n,r,deep:i}=e;for(let e of[-1,1]){if(i){r()<.75&&n(T2(r,[`spire`,`stack`]),e*Q(r,24,34),t.z+r()*t.long,{size:Q(r,1,1.5),tall:Q(r,.9,1.3),yaw:r()*6.28,up:-1});continue}let a=e*Q(r,22,30),o=t.z+r()*t.long,s=-1-t.floorAt(a,o);n(`boulder`,a,o,{size:Q(r,1.5,2.3),tall:Math.min(Q(r,1.2,1.9),s/2.7),yaw:r()*6.28,up:-.6}),r()<.6&&n(T2(r,[`brain`,`table`]),e*Q(r,19,25),t.z+r()*t.long,{size:Q(r,1.8,2.8),yaw:r()*6.28,color:T2(r,c6),rank:1}),r()<.5&&n(`spire`,e*Q(r,19,24),t.z+r()*t.long,{size:Q(r,.8,1.1),tall:Q(r,.6,.8),yaw:r()*6.28,up:-.6})}}function x6(e,t,n,r){let i=e.z<4,a=()=>T2(t,c6),o=-11.6,s=i?1:Math.max(2,Math.round(e.z/3)),c=e.z*2/s,l=i?1:c*1.08/6.5;for(let u=0;u<s;u++){let s=-e.z+(u+.5)*c;if(r(i?`pillar`:`ridge`))i?n(`pillar`,0,0,{size:e.x*2/2.6,tall:1.01,y:o,yaw:t()*6.28}):n(`ridge`,0,s,{size:l,thin:e.x*2/(2.7*l),tall:u?Q(t,.99,1.03):.9,y:o,yaw:u%2?Math.PI:0});else{let t=i?e.z/1.72:c/3.4;for(let[r,i]of[[o,1.36],[-5.8,1.42]])n(`stack`,0,s,{size:t,thin:e.x*2.1/(3.67*t),tall:i,y:r,yaw:r>o?Math.PI:0})}for(let r of[-1,1])n(`bush`,r*(e.x+.5),s+u6(t,0,1.4),{size:Q(t,.6,.9),y:-11.35,yaw:t()*6.28,color:a(),rank:+(r>0)}),n(T2(t,[`fan`,`tubes`,`staghorn`]),r*(e.x+.3),s+u6(t,0,2),{size:Q(t,.5,.8),y:-11.4,yaw:u6(t,0,.5),color:a(),rank:1})}}function S6({put:e,r:t},n){if(n<60)for(let t=0;t<2;t++)e(`pier`,-13,n+4+t*8,{y:0});n<30&&(e(`surfboard`,10.5,n+9,{y:-.12,yaw:.7}),e(`beachball`,12.6,n+14,{y:.25})),e(`buoy`,11.6+t(),n+12,{y:0,yaw:t()*6.28})}var C6=[0xfbeed6,0xf4bf9c,0xe99a7c,0xf6d28e,0xf3c6c4,0xdfe6cc,0xfff6e8,0xe8b27a],w6=[0xe07a50,0xc9583f,0xd98a5a],T6=(e,t,n)=>new R(e,t,n),E6=(e,t)=>1.2+J(-20,-58,t)*(1-.9*J(44,92,Math.abs(e)+7*Math.sin(t*.11+e*.05)))*(5+27*J(9,48,Math.abs(e+3))+1.5*Math.sin(e*.21));function eb(e,t,n,r,i,a,o,s,c=0){e.box(t,n-a/2,r,i,a,o,s,c)}function tb(e,t){let n=w2(52);for(let r=-50;r<52;){let i=2+Math.floor(n()*3),a=i*2.3,o=r+a/2,s=-8.5-n()*2.2;if(r+=a+(n()<.3?Q(n,1.6,3):.25),Math.abs(o)<6.5||Math.abs(o-27)<3)continue;let c=T2(n,C6),l=1+Math.floor(n()*2.4),u=e.shop(n,o,1.2,s,i,2,c,t),d=e.block(n,o,u,s,i,l,2,c,Math.floor(n()*4),.7,+(n()<.4)),f=n();f<.45?e.roof(o,d,s,a,4.6,Q(n,1.3,2.1),T2(n,w6),n()<.45,c):(e.box(o,d-.1,s+2.3,a,.8,.16,c),f<.75?e.block(n,o-a*.2,d,s-1,Math.max(1,i-2),1,1,T2(n,C6),2,1):e.tank(o+a*.2,d,s-.6,.8),t.push([o,d+1,s+1.6,1.3,0xffc870,.35]))}e.far=.28;for(let[r,i,a,o,s,c]of[[-40,-20,5,[2,1,1],2,`tank`],[-29,-23,4,[4,2],0,`sign`],[-17.5,-19,4,[3,2],1,`dome`],[15,-20,5,[2,2,2],2,`tank`],[26,-24,4,[4,2,1],0,`dome`],[38,-20,5,[3,1],2,`roof`],[48,-23,4,[3,1],1,`tank`]]){let l=T2(n,C6);e.street=E6(r,i);let u=e.street-.4,d=a,f=0;for(let[a,c]of o.entries())u=e.block(n,r+f,u,i-a*.9,d,c,2,l,s,.85,s===2?1:2),a<o.length-1&&(t.push([r+f,u+.8,i+2-a*.9,1.7,0xffb45a,.4]),d=Math.max(1,d-(d>3?2:1)),f+=(n()-.5)*2.3);let p=d*2.3,m=r+f,h=i-o.length+1;if(c===`tank`)e.tank(m,u,h,1.1);else if(c===`roof`)e.roof(m,u,h,p,4.6,2.2,w6[1],!1,l);else if(c===`dome`)e.block(n,m,u,h,1,1,1,l,1,1),e.add(t3(new hl([[1.5,0],[1.42,.5],[1.05,1.1],[.5,1.5],[.12,1.75],[.1,2.6],[0,2.7]].map(([e,t])=>new L(e,t)),14).translate(m,u+2.84,h),(e,t)=>e3(2068370,8378568,J(u+3,u+5,t))));else{for(let t of[-2.6,2.6])e.box(m+t,u,h+1,.12,1.2,.12,4864592);e.quad([[m-3.6,u+.8,h+1.1],[m+3.6,u+.8,h+1.1],[m+3.6,u+2.6,h+1.1],[m-3.6,u+2.6,h+1.1]],l3.sign,0xffffff,1.3,{wide:4,lit:!1}),t.push([m,u+1.7,h+2,4,0xff7a5a,.3])}}e.far=.62;for(let r=0;r<5;r++)for(let i=0;i<13;i++){let a=-57+i*9.4+r%2*4.5+Q(n,-1.6,1.6),o=-32-r*6.2+Q(n,-1.5,1.5);if(Math.abs(a)<13-r*1.2||n()<.12)continue;let s=2+Math.floor(n()*2),c=T2(n,C6),l=(e.street=E6(a,o))-.6,u=e.block(n,a,l,o,s,1+Math.floor(n()*2.5),1,c,Math.floor(n()*2),.92);e.roof(a,u,o,s*2.3,2.6,Q(n,1.1,1.7),T2(n,w6),n()<.4,c),n()<.3&&t.push([a+2,l+1.6,o+2,1.5,0xffb45a,.3])}let r=(e.street=E6(-33,-57))-.5;e.far=.5,e.block(n,-28.4,r,-57,3,2,2,0xfff2dc,1,.8),e.roof(-28.4,r+5.4,-57,6.9,4.6,2.4,w6[1],!1,0xfff2dc);let i=e.block(n,-33,r,-57,1,4,1,0xfff2dc,1,.5);e.box(-33,i,-57,1.7,1.9,1.7,0xffcf80,.55),e.box(-33,i+1.9,-57,2.6,.3,2.6,0xfff2dc),e.add(t3(new hl([[1.25,0],[1.1,.8],[.5,1.9],[.08,3.4],[0,3.5]].map(([e,t])=>new L(e,t)),10).translate(-33,i+2.2,-57),()=>e3(3116952,7166620,.35))),t.push([-33,i+1,-55.6,4.5,0xffc060,.5]),e.far=0,e.street=1.2;for(let r=0;r<26;r++){let i=-50+r*4;if(!(Math.abs(i-27)<3)){e.box(i,1.1,-4.4,.1,3,.1,3814736),e.box(i,4.1,-4.4,.34,.34,.34,0xffe2a0,1);for(let t=1;t<6;t++){let r=t/6;e.box(i+r*4,4-3.2*r*(1-r),-4.4,.13,.13,.13,T2(n,[0xffd27a,0xffb0c0,0xfff0c0]),1)}r%2==0&&t.push([i,4.2,-4.2,1.9,0xffb85c,.5])}}}function nb(e,t){let n=[],r=1.9;eb(e,-17,r,14,5,.4,44,0xb98a62);for(let t=0;t<11;t++)e.quad([[-19.5,2.12,36-t*4],[-14.5,2.12,36-t*4],[-14.5,2.12,32-t*4],[-19.5,2.12,32-t*4]],l3.planks,0xd8a878,0);for(let t of[-1,1])eb(e,-17+t*2.35,2.95,14,.1,.1,44,0xfff4e4);for(let e=0;e<10;e++)for(let i of[-1,1]){let a=34-e*4.4,o=-17+i*2.1;n.push(t3(a3([T6(o,r,a),T6(o+i*.1,-4,a),T6(o+i*.25,-13,a)],()=>.24,6,4),(e,t)=>e3(5201752,0xa87a55,J(-3,1,t)))),n.push(t3(a3([T6(o,r,a),T6(o,3.2,a),T6(o,4.5,a)],()=>.07,5,2),()=>e3(0xffffff,0xffffff,0))),n.push(t3(i3(1,1,0,1).scale(.22,.22,.22).translate(o,4.5,a),()=>e3(0xffe9a8,0xffe9a8,0),()=>1)),t.push([o,4.699999999999999,a,1.5,0xffc061]),e%2==0&&t.push([o,-2.2,a,2.4,0xffa64d])}let i=(e,t,n)=>[-17+Math.sin(e/12*6.2832)*t,2.1+n,31+Math.cos(e/12*6.2832)*t];for(let t=0;t<12;t++){let n=t%2?0xe8564a:0xfff4e2;e.quad([i(t,2.1,0),i(t+1,2.1,0),i(t+1,2.1,2.3),i(t,2.1,2.3)],t%3?l3.shop+t%8:l3.planks,t%3?0xffffff:0xf6e4cc,t%3?1:.4),e.quad([i(t,3,2.1),i(t+1,3,2.1),i(t+1,1.4,3.6),i(t,1.4,3.6)],l3.white,n,.16),e.quad([i(t,1.4,3.6),i(t+1,1.4,3.6),i(t+1,.05,5.6),i(t,.05,5.6)],l3.white,n,.1)}return t.push([-17,3.5,33.6,3,0xffb45a,.4]),n}function rb(e,t){let n=[t3(i3(3,6,.25,.4).scale(5,3.4,4.4).translate(27,-1.2,4),(e,t)=>e3(3814480,9073776,J(-1,2.4,t)))],r=Array.from({length:29},(e,t)=>new L(q(1.7,.95,t/28),t/28*11));n.push(t3(new hl(r,16).translate(27,1.2,4),(e,t)=>Math.floor((t-1.2)/2.2)%2?e3(0xff4f4a,0xff4f4a,0):e3(0xfffaf0,0xfffaf0,0))),eb(e,27,12.4,4,2.7,.35,2.7,3359070),eb(e,27,13.4,4,1.3,1.7,1.3,0xfff0b0,1);for(let t=0;t<3;t++)eb(e,26.8+t*.1,4.2+t*2.6,5.45-t*.2,.4,.7,.2,0xffc46a,1);return n.push(t3(new hl([[1.25,0],[.8,.7],[0,1.2]].map(([e,t])=>new L(e,t)),14).translate(27,14.2,4),()=>e3(0xff4f4a,0xff4f4a,0))),t.push([27,13.4,4,7,0xffe08a]),n}function ib(e){let t=(e,t)=>(2.5+5*(.5+.5*Math.sin(e*.021+t))**2+2*Math.sin(e*.057+t*2)+.7*Math.sin(e*.19))*(1-J(330,520,Math.abs(e)))+6*(1-J(60,150,Math.abs(e)));for(let[n,r,i,a]of[[.4,-96,8019866,14],[2.2,-74,4865908,11]])for(let o=-528;o<528;o+=a){let s=n>1?.72:1.35,c=Math.max(t(o,n)*s,-1),l=Math.max(t(o+a,n)*s,-1);e.quad([[o,-2.5,r],[o+a,-2.5,r],[o+a,l,r-5],[o,c,r-5]],l3.white,i,n>1?.1:.22,{lit:!1}),n>1&&Math.abs(o)>74&&Math.abs(o)<300&&Math.floor(o*7.3)%3==0&&e.box(o,c*.45,r+1,.9,.7,.2,0xffc070,1)}}function ab(){let e=new gl(190,84,95,34).rotateX(-Math.PI/2).translate(0,0,-34),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=b1((8-t.getZ(e))/84),r=8-84*(.35*n+.65*n*n),i=t.getX(e),a=r+1.6*Math.sin(i*.12)+.5*Math.sin(i*.5);t.setZ(e,r),t.setY(e,r<-20?E6(i,r)-.15+.5*r3(i*.3,0,r*.3,2)*J(-24,-34,r):q(-2.4,1.15,J(7,-3.5,a))+.1*r3(i*.6,0,r*.6,2)*J(-6,-2,r)),t.setY(e,q(t.getY(e),-2.6,J(66,93,Math.abs(i)+3*Math.sin(r*.2))))}e.computeVertexNormals();let n=new V,r=new V(2.3,1.05,.38);return t3(e,(e,t,i)=>{if(i<-30||i<-14&&Math.abs(e)>60)return e3(2377788,4866168,.2+.5*J(-34,-70,i));e3(0xb08a78,0xf4d6a4,J(.1,.9,t));let a=(Math.abs((e+50)%8-4)/4)**3*.9+.1*Math.sin(e*2.3)+.12;return n.setRGB(.55,.36,.42).lerp(r,b1(a)*.75),e3(0xb08a78,0xf4d6a4,J(.1,.9,t)).lerp(n,(1-J(.3,.75,t))*.85)})}function ob(){let e=w2(61),t=[];for(let n of[-38,-30,-24,-8.5,7.5,13,19.5,36,43]){let r=Q(e,-5.5,-2.5),i=Q(e,4.6,7),a=Q(e,-1.2,1.2);t.push(t3(a3([T6(n,.8,r),T6(n+a*.3,i*.5,r),T6(n+a,i,r)],e=>.26-e*.12,6,5),(e,t)=>e3(8017464,0xc39a6b,.5+.5*Math.sin(t*8))));for(let o=0;o<8;o++){let s=o*.785+e()*.3,c=T6(Math.cos(s),0,Math.sin(s)),l=a3([T6(n+a,i,r),T6(n+a+c.x*1.2,i+.75,r+c.z*1.2),T6(n+a+c.x*2.5,i-.5,r+c.z*2.5)],e=>.3*Math.sin(Math.min(1,e*1.1+.12)*3)+.03,3,3);t.push(t3(l,(e,t,i)=>e3(3119704,9428063,Math.hypot(e-n-a,i-r)/2.6)))}}return t}function sb(){let e=w2(70),t=[];for(let n=0;n<13;n++){let r=-11+n*3.1+Q(e,-.7,.7),i=Q(e,-2.5,1.2),a=T2(e,[0xff5f57,0xffc53d,4178920,0xff7ac0]);if(Math.abs(r-27)<6)continue;let o=new hl([[1.25,0],[.8,.42],[0,.66]].map(([e,t])=>new L(e,t)),12).translate(r,2,i);t.push(t3(o,(e,t,n)=>Math.sin(Math.atan2(n-i,e-r)*6+.26)>0?e3(a,a,0):e3(0xffffff,0xffffff,0))),t.push(t3(a3([T6(r,.4,i),T6(r,1.3,i),T6(r,2.5,i)],()=>.05,4,1),()=>e3(0xffffff,0xffffff,0)))}return t}var cb={x:0,y:11.6,z:-13,r:8.6,cabins:12};function lb(){let e=[];for(let t of[-.8,.8])for(let[n,r]of[[cb.r,.17],[cb.r*.55,.1]])e.push(t3(new vl(n,r,6,44).translate(0,0,t),()=>e3(0xffffff,0xffffff,0),()=>.25));for(let t=0;t<cb.cabins;t++){let n=t/cb.cabins*6.283,r=Math.cos(n)*cb.r,i=Math.sin(n)*cb.r;for(let t of[-.8,.8])e.push(t3(a3([T6(0,0,t),T6(r/2,i/2,t),T6(r,i,t)],()=>.075,4,1),()=>e3(0xff8fb8,0xff8fb8,0),()=>.35))}return e.push(t3(i3(2,1,0,1).scale(.9,.9,1.3).translate(0,-.9,0),()=>e3(0xffd34d,0xffd34d,0),()=>.7)),n3(e)}function ub(){return[-1,1].flatMap(e=>[-1.4,1.4].map(t=>t3(a3([T6(cb.x,cb.y,cb.z+t),T6(e*2.4,cb.y/2,cb.z+t*1.2),T6(e*4.8,.6,cb.z+t*1.5)],()=>.26,6,2),()=>e3(0xf4f8ff,0xf4f8ff,0))))}function db(e){let t=new x3;return t.add(e),t.build()}var fb={id:`beach`,water:{sunny:{top:[5239022,.98],mid:[695496,.78],low:[686260,.62],sun:[0xffecd4,.6],skyTop:[0xf62c8,.95],skyLow:[0xa8dcf4,.95],above:[8835839,.46],below:[3838652,.3],key:[0xffdda8,1.9],grade:{exposure:.88,contrast:.32,color:1.12,corners:.28,shade:[673424,.42],shine:[0xfff6e4,1],pools:.88,net:1,haze:.0158,spill:.4,from:.88}},dusk:{top:[4890576,.56],mid:[871558,.6],low:[535132,.6],sun:[0xa8d4ee,.42],skyTop:[2372750,.8],skyLow:[0xff9a78,.85],above:[6266848,.36],below:[2048644,.26],key:[0xc4dcf4,.85],grade:{exposure:.92,contrast:.38,color:1.02,corners:.28,shade:[665168,.3],shine:[0xf4f8ff,1],pools:.92,net:.5,haze:.0168,spill:.55,from:.66}},deep:{top:[2386080,.46],mid:[801900,.62],low:[532548,.85],sun:[5936856,.2],skyTop:[461616,.9],skyLow:[4864668,.6],above:[4622544,.4],below:[2637964,.3],key:[8829183,.2],grade:{exposure:1,contrast:.42,color:1.02,corners:.28,shade:[666204,.34],shine:[0xfff4e4,1],pools:.6,net:0,haze:.0178,spill:.52,from:.62}}},ground:{sand:0xffffff,rock:0xffffff,nightSand:7308984,nightRock:6977712,dust:[2283775,0xc05cff],ripples:.8},props:o6,compose:function(e,t,n){let{z:r,long:i,share:a}=e,o=e.deep>.45,s={put:n,r:t,deep:o},c=Math.floor(a*59),l=s6[c]??`r`;if(r<14)return;let u=c%2?1:-1,d=r+i/2;if(r<90&&S6(s,r),l===`-`)return b6(s,e);switch(b6(s,e),l!==`c`&&l!==`b`&&h6(s,u,r,i,l!==`r`),l!==`c`&&h6(s,-u,r,i,l===`n`),c%4==2&&!`cpSA`.includes(l)&&g6(s,e,-u*Q(t,12.6,14),r+i*.6),p6(s,u*Q(t,2,6),r+t()*i,2.6,3,6),l){case`r`:v6(s,u*Q(t,12,15),d,.8),n(`rubble`,-u*Q(t,9.6,12),d+Q(t,-4,4),{size:.8,yaw:t()*6.28,up:-.1}),m6(s,-u*11,d,1.4,4);break;case`g`:v6(s,u*10.6,d-4,1),v6(s,u*14.6,d+2,1.3),v6(s,-u*11.4,d+4,1.1);break;case`b`:_6(s,u*14,d,1.35),v6(s,-u*11.2,d-3,.9);break;case`k`:for(let e=0;e<11;e++){let a=e%2?1:-1,o=a*(9.6+t()**1.4*9),c=r+(e+t())/11*i;n(`kelp`,o,c,{size:Q(t,.9,1.3),tall:Q(t,.9,1.35),yaw:t()*6.28,rank:+(e>7)}),e%4==0&&(n(`rubble`,o+a,c+1,{size:Q(t,.8,1.2),yaw:t()*6.28,up:-.1}),m6(s,o,c,1.3,4))}break;case`c`:for(let e of[-1,1])n(`wall`,e*15,d,{size:1,yaw:e>0?Math.PI:0,up:-.3}),s6[c-1]!==`c`&&(n(`spire`,e*13,r-2.4,{size:1.05,tall:.96,yaw:t()*6.28,up:-.4}),n(`boulder`,e*11,r-4.6,{size:1.1,yaw:t()*6.28,up:-.3})),n(`fan`,e*10.4,r+Q(t,3,13),{size:1.5,yaw:u6(t,0,.5),up:1.4,color:T2(t,o?l6:c6)}),m6(s,e*11.6,d,1.9,6);break;case`A`:n(`arch`,u*20.6,d+2,{size:.62,tall:.78,yaw:u*.5,up:-.3}),n(`tubes`,u*10.6,d-3,{size:1.3,yaw:t()*6.28}),m6(s,u*11.4,d-1,1.6,7),_6(s,-u*14.6,d+1,1.05);break;case`S`:n(`statue`,u*14.5,d+2,{yaw:-u*.55,up:-.5}),v6(s,u*10.8,d-4,1),y6(s,-u*16,d+3,1.1);break;case`w`:n(`wreck`,u*15,d,{yaw:u*.5,up:-.4}),v6(s,u*10.4,d-5,.9),n(`rubble`,-u*11,d,{size:1,yaw:t()*6.28}),m6(s,-u*11.5,d,1.6,6);break;case`p`:y6(s,u*15,d+2,1.25),v6(s,-u*11.4,d-2,1);break;case`n`:v6(s,u*10.4,d-4,1.15),v6(s,-u*10.8,d+1,1.1),v6(s,u*13.8,d+3,1.5),_6(s,-u*14.8,d+5,.95)}},ridge:x6,skyline:function(){let e=[],t=new Cs,n=ny({map:p3(4),mask:`glow`,vertexColors:!0,glow:1.1,gloss:.12,rim:8228095,far:!0}),r=new x3,i=new x3;tb(r,e),ib(r);for(let t of[ab(),...rb(r,e),...ub()])r.add(t);for(let t of[...nb(i,e),...ob(),...sb()])i.add(t);let a=new ts(r.build(),n),o=new ts(i.build(),n),s=new ts(db(lb()),n);s.position.set(cb.x,cb.y,cb.z);let c=new fc(db(t3(i3(1,1,0,1).scale(.85,.8,.75).translate(0,-1.7,0),(e,t)=>e3(0xffffff,0xd8e4ff,J(0,-.6,t)),(e,t)=>t>-1.05&&t<-.65?1:.1)),n,cb.cabins),l=[0xff5f57,0xffc53d,4178920,0xff7ac0];for(let e=0;e<cb.cabins;e++)c.setColorAt(e,new V(l[e%4]));t.add(a,o,s,c);for(let e of[a,o,s,c])e.frustumCulled=!1;let u=new B;return{group:t,light:[0xffa050,1.1],update(n,r,i){let a=n.time*.16,{z:l}=t.position,d=q(.25,1,i);s.rotation.z=a;for(let e=0;e<cb.cabins;e++){let t=a+e/cb.cabins*6.283,n=cb.x+Math.cos(t)*cb.r,r=cb.y+Math.sin(t)*cb.r;c.setMatrixAt(e,u.makeTranslation(n,r,cb.z)),Z.addFar(n,r,l+cb.z+1,1.7,e%2?0xff6fb8:0xffd36a,.75*d)}o.visible=r<260,c.instanceMatrix.needsUpdate=!0;let f=r>160?3:1,p=1+J(60,300,r)*2.5;for(let t=0;t<e.length;t+=f){let[n,r,i,a,o,s=.6]=e[t];Z.addFar(n,r,l+i,a*p,o,(r<0?.4:s)*d)}}}}},pb=(e,t,n,r)=>{let i=Math.sin(e*12.9898+t*78.233+n*37.719+r*9.13)*43758.5453;return i-Math.floor(i)},mb=e=>[16,8,0].map(t=>((e>>t&255)/255)**2.2),hb=mb(0xdcecf8),gb=mb(9226470),_b=mb(3968200),vb=mb(1329812),yb=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],bb=e=>Math.min(1,Math.max(0,e));function xb({half:e,parts:t,seed:n,rough:r=.16,shape:i,light:a,snow:o=1,frost:s=0}){let c={pos:[],nor:[],col:[],glow:[],idx:[]},l=(t,a,o)=>{let s=(e,i)=>Math.abs(i)>.999?i*(1-r*pb(t,a,o,n+e)):i+(pb(t,a,o,n+e)-.5)*r*.9,c=[s(1,t),s(2,a),s(3,o)],l=i?i(c):c;return[l[0]*e[0],l[1]*e[1],l[2]*e[2]]},u=(t,r,i,l,u)=>{let d=r[0]-t[0],f=r[1]-t[1],p=r[2]-t[2],m=i[0]-t[0],h=i[1]-t[1],g=i[2]-t[2],_=[f*g-p*h,p*m-d*g,d*h-f*m],v=Math.hypot(..._)||1;_=[_[0]/v,_[1]/v,_[2]/v];let y=pb(l,t[0],r[1],n),b=t=>{let n=[t[0]/e[0]**1.5,t[1]/e[1]**1.5*.6,t[2]/e[2]**1.5],r=Math.hypot(...n)||1,i=[_[0]+n[0]/r*.55,_[1]+n[1]/r*.55,_[2]+n[2]/r*.55],a=Math.hypot(...i)||1;return[i[0]/a,i[1]/a,i[2]/a]};for(let l of[t,r,i]){let t=l[1]/e[1]*.5+.5,r=pb(l[0],l[1],l[2],n+5),i=yb(yb(vb,_b,bb(t*.7+y*.2+r*.3)),gb,bb(r*.6+y*.2+t*.35-.35)),d=bb((_[1]-.55)*3)*o,f=yb(i,hb,s*bb(.35+.65*r)),p=a?.([l[0]/e[0],l[1]/e[1],l[2]/e[2]])??0,m=yb(yb(f,hb,d),gb,p*.6);c.idx.push(c.pos.length/3),c.pos.push(...l),c.nor.push(...b(l)),c.col.push(...m),c.glow.push(bb(u*(1-d)+p))}},d=0,f=(e,t,r)=>{for(let i=0;i<e;i++)for(let a=0;a<t;a++){let o=i/e*2-1,s=(i+1)/e*2-1,c=a/t*2-1,l=(a+1)/t*2-1,f=r(o,c),p=r(s,c),m=r(s,l),h=r(o,l),g=.05+.22*pb(d,3,7,n)**4;d++,pb(d,1,2,n)<.5?(u(f,p,m,d,g),u(f,m,h,d+.5,g)):(u(f,p,h,d,g),u(p,m,h,d+.5,g))}},[p,m,h]=t;return f(p,m,(e,t)=>l(e,t,1)),f(p,m,(e,t)=>l(-e,t,-1)),f(h,m,(e,t)=>l(1,t,-e)),f(h,m,(e,t)=>l(-1,t,e)),f(p,h,(e,t)=>l(e,1,-t)),f(p,h,(e,t)=>l(e,-1,t)),c}function Sb(...e){let t=new go,n=t=>new H(e.flatMap(e=>e[t]),t===`glow`?1:3);t.setAttribute(`position`,n(`pos`)),t.setAttribute(`normal`,n(`nor`)),t.setAttribute(`color`,n(`col`)),t.setAttribute(`aGlow`,n(`glow`));let r=0,i=[];for(let t of e){for(let e of t.idx)i.push(r+e);r+=t.pos.length/3}return t.setIndex(i),t}var Cb=(e,t,n,r)=>({...e,pos:e.pos.map((e,i)=>e+[t,n,r][i%3])}),wb=e=>/import\(\s*["'`]([^"'`]+)["'`]/.exec(String(e))?.[1],Tb=e=>new Promise(t=>setTimeout(t,e)),Eb=()=>typeof navigator<`u`&&navigator.onLine===!1;async function e8(e){let t=wb(e);for(let n=1;;n++)try{if(Eb())throw Error(`The connection is offline`);if(t){let e=await fetch(new URL(t,import.meta.url));if(!e.ok)throw Error(`${t}: ${e.status}`);await e.text()}return await e()}catch(e){if(n===3||Eb())throw e;await Tb(n*500)}}function t8(e,t,n){let r=new Map(Object.entries(t)),i=new Map;return{knows:e=>r.has(e)||e in n,get:e=>r.get(e),load(t){let a=r.get(t),o=n[t];if(a||!o)return Promise.resolve(a??null);if(Eb())return Promise.resolve(null);let s=i.get(t);return s||(s=e8(o).then(e=>(r.set(t,e),e),n=>(console.warn(`${e} ${t} did not load:`,n),null)),i.set(t,s),s.then(()=>i.delete(t))),s}}}var n8=t8(`city`,{beach:fb},{pirate:()=>a(()=>import(`./pirate-DSX8q99T.js`).then(e=>e.pirate),[],import.meta.url),ice:()=>a(()=>import(`./ice-Dlc6HwC6.js`).then(e=>e.ice),__vite__mapDeps([0,1]),import.meta.url),robot:()=>a(()=>import(`./robot-BKLN1Z5q.js`).then(e=>e.robot),__vite__mapDeps([2,3]),import.meta.url),volcano:()=>a(()=>import(`./volcano-DosQSl-h.js`).then(e=>e.volcano),[],import.meta.url),candy:()=>a(()=>import(`./candy-DHs14nLU.js`).then(e=>e.candy),[],import.meta.url),fireice:()=>a(()=>import(`./fireice-CiRA_pGT.js`).then(e=>e.fireice),__vite__mapDeps([4,1,5]),import.meta.url),candypirate:()=>a(()=>import(`./candypirate-B83VWFgA.js`).then(e=>e.candypirate),__vite__mapDeps([6,7,8]),import.meta.url),crazy:()=>a(()=>import(`./crazy-Bu_IfytE.js`).then(e=>e.crazy),__vite__mapDeps([9,1,3]),import.meta.url),robovolcano:()=>a(()=>import(`./robovolcano-Clh-4ETn.js`).then(e=>e.robovolcano),__vite__mapDeps([10,3,5]),import.meta.url)}),r8=n8.load,i8=e=>n8.get(e)??fb,a8=e=>n8.get(e)!==void 0,o8=n8.knows,s8=({setup:e})=>a8(e.city)&&e.themes.length>1?i8(e.city).mix:void 0,c8={before:36,after:14};function l8({setup:e,length:t},r){let i=n(e.themes,t);if(r>t-c8.before)return{here:e.themes[0],other:e.themes[1],side:1};let a=Math.max(0,i.findIndex(e=>r<e.to)),o=a%2?-1:1,{from:s,to:c,theme:l}=i[a],u=i[a-1]?.theme,d=i[a+1]?.theme??u;return r>c-c8.before?{here:l,other:d,side:o}:a&&r<s+c8.after?{here:u,other:l,side:o<0?1:-1}:{here:l,other:d,side:0}}var u8={here:i8(`beach`),ahead:i8(`beach`),share:0,of(e){return(u8.here.id===e?1-u8.share:0)+(u8.ahead.id===e?u8.share:0)}},d8=0,f8={from:`beach`,to:`beach`,share:1};function p8(e,t,n){let r=s8(e),{setup:i,boss:a}=e;if(!r){u8.here=i8(e.theme),u8.ahead=i8(e.nextTheme),u8.share=e.themeMix;return}let o=e=>r.seas?.[e]??i8(e);if(i.themes.length>2){if(a){let e=i.themes[Math.max(0,i.bosses.indexOf(a.id))];f8.to!==e&&(f8.from=f8.to,f8.to=e,f8.share=0),f8.share=Y(f8.share,1,1.1,t)}else e.phase!==`bossOut`&&e.phase!==`arrival`&&(f8.from=e.theme,f8.to=e.nextTheme,f8.share=e.themeMix);let r=e.phase===`arrival`;u8.here=o(r?f8.to:f8.from),u8.ahead=r?i8(i.city):o(f8.to),u8.share=r?n:f8.share;return}let[s,c]=i.themes,l=a?i.bosses.indexOf(a.id):-1;e.phase===`arrival`?(u8.here=o(d8<.5?s:c),u8.ahead=i8(i.city),u8.share=n):(d8=l>=0?Y(d8,l,1.1,t):e.phase===`bossOut`?d8:(e.theme===c?1-e.themeMix:0)+(e.nextTheme===c?e.themeMix:0),u8.here=o(s),u8.ahead=o(c),u8.share=q(r.keep,1-r.keep,d8))}var m8={shape:{value:new nr(500,545,1e5,0)}},h8=46,g8=.33,_8=e=>J(m8.shape.value.x-10,m8.shape.value.y,e);function v8(e,t){let{x:n,y:r,z:i}=m8.shape.value,a=Math.abs(e),o=e<0?-1:1,s=_8(t),c=.28*Math.sin(e*.31+t*.17)+.22*Math.sin(t*.39-e*.23)+.12*Math.sin(e*.9+t*.61),l=a+3*Math.sin(t*.053+o)+1.5*Math.sin(t*.17+o*2),u=J(10,32,l)*(6+2.2*Math.sin(t*.071+o*1.3))*(1-s),d=J(10,30,l)*15*s,f=J(n-4+2*Math.sin(e*.4),n+9,t)*(1-J(r-18,r+2*Math.sin(e*.3),t))*4,p=(Math.floor(f)+J(.3,.8,f%1))*4.25,m=-11.3+c+u-d-p,h=1-J(-14,30,t),g=J(i-46,i-2,t);return m*(1-h)*(1-g)-2.2*h+.9*g}var y8=`
uniform vec4 uLand;
float deepAt(float z) { return smoothstep(uLand.x - 10.0, uLand.y, z); }
float floorAt(vec2 p) {
  float x = p.x, z = p.y, s = abs(x), side = x < 0.0 ? -1.0 : 1.0, deep = deepAt(z);
  float dunes = 0.28 * sin(x * 0.31 + z * 0.17) + 0.22 * sin(z * 0.39 - x * 0.23) + 0.12 * sin(x * 0.9 + z * 0.61);
  float edge = s + 3.0 * sin(z * 0.053 + side) + 1.5 * sin(z * 0.17 + side * 2.0);
  float reef = smoothstep(10.0, 32.0, edge) * (6.0 + 2.2 * sin(z * 0.071 + side * 1.3)) * (1.0 - deep);
  float fall = smoothstep(10.0, 30.0, edge) * 15.0 * deep;
  float hole = smoothstep(uLand.x - 4.0 + 2.0 * sin(x * 0.4), uLand.x + 9.0, z)
    * (1.0 - smoothstep(uLand.y - 18.0, uLand.y + 2.0 * sin(x * 0.3), z)) * 4.0;
  float gap = (floor(hole) + smoothstep(0.3, 0.8, fract(hole))) * 4.25;
  float h = -11.3 + dunes + reef - fall - gap;
  float shore = 1.0 - smoothstep(-14.0, 30.0, z);
  float beach = smoothstep(uLand.z - 46.0, uLand.z - 2.0, z);
  return h * (1.0 - shore) * (1.0 - beach) - 2.2 * shore + 0.9 * beach;
}`;function b8(e,t){let n=Math.max(1-t**3.2,0)**.62;return{w:e.wide*n*t_(e.stern,1,i_(0,.45,t)),rail:e.rail+(e.bow-e.rail)*t*t+.12*(1-t)*(1-t),deep:e.deep*Math.max(1-t**5,0)**.7*t_(.72,1,i_(0,.3,t)),z:t_(-e.long,e.long,t)+.12*t}}function x8(e,t,n){let r=b8(e,t),i=Math.cos(n),a=Math.sin(n);return[Math.sign(i)*Math.abs(i)**+t_(.62,1.15,e.sharp)*r.w,r.rail-(r.rail+r.deep)*Math.max(a,0)**+t_(.8,1.05,e.sharp),r.z]}function S8(e,t,n){let r=b8(e,t),i=Math.min(Math.max((r.rail-n)/Math.max(r.rail+r.deep,.01),0),1);return Math.asin(i**(1/t_(.8,1.05,e.sharp)))}function C8(e,t,n,r,i=0){return n===null?[u4({u:16,v:14,color:r,glow:i,at:(n,r)=>{let i=S8(e,n,t(b8(e,n).rail));return x8(e,n,t_(i,Math.PI-i,r))}})]:[0,1].map(a=>u4({u:16,v:3,color:r,glow:i,flip:a===1,at:(r,i)=>{let o=t_(S8(e,r,t(b8(e,r).rail)),S8(e,r,n),i);return x8(e,r,a?Math.PI-o:o)}}))}function w8(e,t,n){let[r,i,a,o,s]=[n.under,n.line,n.side,n.edge,n.deck].map(K);for(let n of[...C8(t,()=>.05,null,r),...C8(t,()=>.24,.05,i),...C8(t,e=>e,.24,a)])e.add(n);e.both(p4(e=>{let n=b8(t,e*.998);return[Math.max(n.w-.02,0),n.rail,n.z]},()=>.075,o,18,6)),e.add(u4({u:14,v:2,color:e=>Math.floor(e*14)%2?s:[s[0]*.86,s[1]*.84,s[2]*.8],at:(e,n)=>{let r=b8(t,e);return[t_(-r.w,r.w,n),r.rail-.2,r.z]}})),e.add(p4(e=>x8(t,.02+e*.95,Math.PI/2),()=>.07,a,16,6)),e.both(p4(e=>x8(t,.02+e*.9,S8(t,.02+e*.9,-t.deep*.45)),()=>.045,i,16,5));let{deep:c,rail:l}=b8(t,0);for(let[n,o,s]of[[-c,.05,r],[.05,.24,i],[.24,l,a]])e.add(u4({u:5,v:2,color:s,at:(e,r)=>{let i=t_(n,o,e),a=x8(t,0,S8(t,0,i));return[a[0]*(r*2-1),i,a[2]]}}))}var T8=[0,0,0,1];function E8(e,t,n,r){let i=K(0xffc65a),a=K(0xb87a24);for(let a=0;a<3;a++){let o=a/3*Math.PI*2,s=Math.cos(o),c=Math.sin(o),l=(e,r,i)=>[s*e-c*r,t+c*e+s*r,n+i];e.add(d4({front:f4([l(.04,-.09*r,.05),l(r*.6,-.36*r,.12),l(r,-.12*r,.08)]),back:f4([l(.04,.09*r,-.05),l(r*.6,.3*r,-.12),l(r,.12*r,-.04)]),across:[.2*c,-.2*s,1],thick:.035,color:i,u:5,v:8}),T8)}e.add(m4([0,t,n-.16],[0,0,-1],[[r*.17,-.3],[r*.17,0],[r*.1,.12],[0,.16]],()=>a,10),T8)}var ex={long:4.4,wide:1.65,deep:1.35,rail:.85,bow:1.7,sharp:.15,stern:.78},tx={long:4.4,wide:1.3,deep:.75,rail:.7,bow:1.05,sharp:.35,stern:.6},nx={long:4.3,wide:1.55,deep:.8,rail:.75,bow:1.15,sharp:.9,stern:.95},rx=(e,t,n,r)=>({build:{nose:4.5,long:9,waves:0,hub:r},half:n,model:t,file:[`boat-${e}`],late:!0,light:[1,1],look:{mask:`glow`,glow:1.8,gloss:.6,rim:5218232},room:4}),ix={fisher:rx(`fisher`,function(){let e=new l_;w8(e,ex,{under:0xd6362f,line:0xfff4e0,side:2068362,edge:0xffb62e,deck:0xc98a4e});let t=K(0xfff4e0),n=K(0xe2443a),r=K(9066032),i=K(1916782),a=K(0xffd98a),o=K(5333102);e.add(x4([0,1.3,-.9],[.85,.75,1],.14,t)),e.add(x4([0,2.12,-.85],[1.05,.1,1.25],.09,n));for(let t of[-.42,.42])e.add(x4([t,1.52,.1],[.3,.28,.06],.05,a,.8));e.both(x4([.84,1.5,-.6],[.05,.26,.3],.04,a,.8)).both(x4([.84,1.5,-1.35],[.05,.26,.26],.04,i)),e.add(p4(e=>[0,2.1+e*.95,-1.5],()=>.17,o,2,10)).add(p4(e=>[0,2.75+e*.2,-1.5],()=>.2,n,2,10)),e.add(p4(e=>[0,1+e*2.4,1.5],e=>.09-e*.03,r,3,8)).add(p4(e=>[0,1.9+e*1.2,1.5+e*2.2],()=>.05,r,3,6)),e.add(y4([0,3.4,1.5],[0,1,0],.14,.2,a,1));for(let t of[-2.4,-.6,1.2])e.both(S4([b8(ex,(t/ex.long+1)/2).w+.06,.5,t],[1,0,0],.26,.1,K(2896960),14,7));e.add(S4([0,1.35,-1.98],[0,0,1],.32,.1,e=>Math.floor(e*8+.01)%2?n:t,16,8));for(let[t,n,r]of[[-.6,-3.2,0xffb62e],[.35,-3,0xe2443a],[.1,-3.6,3837904]])e.add(x4([t,1.02,n],[.3,.24,.26],.07,K(r)));return e.add(d4({front:e=>[0,-.9-e*.55,3.2-e*.7],back:e=>[0,-.7-e*.75,-3.4+e*.1],across:[1,0,0],thick:.1,color:K(0xb02824),u:4,v:10})),e.add(d4({front:e=>[0,-.05-e*1.4,-4.5],back:e=>[0,-.05-e*1.4,-4.95-e*.1],across:[1,0,0],thick:.06,color:r,u:4,v:8})),E8(e,-.85,-4.2,.52),e},[1.7,1.5,4.5],[0,-.85]),sail:rx(`sail`,function(){let e=new l_;w8(e,tx,{under:2310286,line:0xffc53a,side:0xffffff,edge:0xc98a4e,deck:0xd9a15e});let t=K(0xfffaf0),n=K(0xff5a86),r=K(0xa8683a),i=K(0xffd98a);e.add(x4([0,.85,.5],[.6,.3,1.1],.18,t)),e.both(x4([.6,.9,.5],[.04,.12,.7],.035,i,.7)),e.add(p4(e=>[0,.6+e*6.6,.7],e=>.1-e*.04,r,4,8)).add(p4(e=>[0,1.55,.7-e*3.6],()=>.07,r,3,7));let a=(e,r,i,a)=>o=>u4({u:14,v:7,flip:o<0,color:e=>Math.floor(e*7+.01)%3==1?n:t,at:(t,n)=>{let s=(1-t)*n;return[Math.sin(Math.PI*Math.min(n*.9+.05,1))*(1-t)*a+o*.012,1.65+t*i,e+s*r]}});for(let t of[-1,1])e.add(a(.58,-3.4,5.4,.55)(t)),e.add(a(.95,3.2,4.3,.45)(t));return e.add(d4({front:e=>[0,-.5-e*1.6,.9-e*.5],back:e=>[0,-.5-e*1.6,-1+e*.1],across:[1,0,0],thick:.13,color:K(1716076),u:6,v:12})),e.add(p4(e=>[0,-2.12,.9-e*2.1],e=>.24*Math.sin(Math.PI*(.06+e*.9)),K(0xffc53a),8,10)),e.add(d4({front:e=>[0,-.1-e*1.15,-3.7],back:e=>[0,-.1-e*1.15,-4.25],across:[1,0,0],thick:.07,color:K(1716076),u:5,v:8})),e},[1.4,1.5,4.5],[0,0]),speed:rx(`speed`,function(){let e=new l_;w8(e,nx,{under:3426504,line:0xff4f7e,side:0xffc21f,edge:0xffffff,deck:0xf4ead8});let t=K(0xffffff),n=K(2501448),r=K(0xff4f7e),i=K(6277352),a=K(0xffe9a8);e.add(u4({u:8,v:8,color:(e,n)=>Math.abs(n-.5)<.2?r:t,at:(e,t)=>{let n=b8(nx,.5+e*.49),r=(t-.5)*2;return[r*n.w*.96,n.rail-.05+(1-r*r)*.38*(1-e*.8),n.z]}}));for(let t of[-1,1])e.add(u4({u:4,v:10,color:i,glow:.15,flip:t>0,at:(e,n)=>{let r=(n-.5)*2.5;return[Math.sin(r)*(1.1-e*.18),.95+e*.6,-.35+Math.cos(r)*.95-e*.5-t*.02]}}));for(let t of[-.6,.6])e.add(x4([t,.85,-.9],[.38,.16,.36],.12,r)).add(x4([t,1.2,-1.28],[.38,.36,.11],.1,r));e.add(x4([0,.82,-2.3],[1.15,.2,.4],.14,t)),e.both(y4([.5,.92,3.3],[.1,.25,1],.17,.12,a,1,12));for(let t of[-.5,.5])e.add(x4([t,.85,-4.55],[.3,.42,.34],.16,n)).add(x4([t,1.2,-4.55],[.27,.09,.3],.08,r)),e.add(d4({front:e=>[t,.5-e*1.55,-4.4],back:e=>[t,.5-e*1.55,-4.8],across:[1,0,0],thick:.09,color:n,u:5,v:8}));return E8(e,-.72,-4.95,.42),e},[1.6,1.5,4.5],[0,-.72])},ax=class{lumps=[];put(e,t,n,r){let i={dist:e,lo:t,hi:n,cut:r.cut??!1,k:Math.max(r.k??.1,1e-4),color:r.color===void 0?null:K(r.color),edge:r.edge??.18,glow:r.glow??0,bone:r.bone??0};return this.lumps.push(i),r.both&&this.lumps.push({...i,bone:r.bone2??i.bone,dist:(t,n,r)=>e(-t,n,r),lo:[-n[0],t[1],t[2]],hi:[-t[0],n[1],n[2]]}),this}ball(e,t,n={}){let[r,i,a]=typeof t==`number`?[t,t,t]:t,o=cx(e,n.turn),s=[0,0,0],c=Math.max(r,i,a);return this.put((e,t,n)=>{o(e,t,n,s);let c=Math.hypot(s[0]/r,s[1]/i,s[2]/a),l=Math.hypot(s[0]/(r*r),s[1]/(i*i),s[2]/(a*a));return l<1e-6?-Math.min(r,i,a):c*(c-1)/l},n.turn?[e[0]-c,e[1]-c,e[2]-c]:[e[0]-r,e[1]-i,e[2]-a],n.turn?[e[0]+c,e[1]+c,e[2]+c]:[e[0]+r,e[1]+i,e[2]+a],n)}limb(e,t,n,r=n,i={}){let a=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2],c=a*a+o*o+s*s||1e-9,l=Math.max(n,r);return this.put((t,i,l)=>{let u=t-e[0],d=i-e[1],f=l-e[2],p=r_((u*a+d*o+f*s)/c);return Math.hypot(u-a*p,d-o*p,f-s*p)-(n+(r-n)*p)},[Math.min(e[0],t[0])-l,Math.min(e[1],t[1])-l,Math.min(e[2],t[2])-l],[Math.max(e[0],t[0])+l,Math.max(e[1],t[1])+l,Math.max(e[2],t[2])+l],i)}chain(e,t={}){for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n];this.limb([r[0],r[1],r[2]],[i[0],i[1],i[2]],r[3],i[3],t)}return this}trunk(e,t={}){let n=[...e].sort((e,t)=>e[0]-t[0]),r=n.length-1,i=(e,t)=>t>1?n[e][t]*n[e][t]:n[e][t],a=(e,t)=>{let a=Math.max(e-1,0),o=Math.min(e+1,r);return(i(o,t)-i(a,t))/(n[o][0]-n[a][0])},o=(e,t,r)=>{let o=n[e+1][0]-n[e][0],s=t*t,c=s*t;return(2*c-3*s+1)*i(e,r)+(c-2*s+t)*o*a(e,r)+(3*s-2*c)*i(e+1,r)+(c-s)*o*a(e+1,r)},s=0,c=1e9,l=-1e9;for(let e of n)s=Math.max(s,e[2]),c=Math.min(c,e[1]-e[3]),l=Math.max(l,e[1]+e[3]);return this.put((e,t,i)=>{let a=r_(i,n[0][0],n[r][0]),s=0;for(;s<r-1&&n[s+1][0]<a;)s++;let c=(a-n[s][0])/(n[s+1][0]-n[s][0]),l=Math.sqrt(Math.max(o(s,c,2),1e-6)),u=Math.sqrt(Math.max(o(s,c,3),1e-6)),d=t-o(s,c,1),f=Math.hypot(e/l,d/u),p=Math.hypot(e/(l*l),d/(u*u)),m=p<1e-6?-Math.min(l,u):f*(f-1)/p,h=Math.abs(i-a);return h>0?Math.hypot(Math.max(m,0),h):Math.max(m,-Math.min(i-n[0][0],n[r][0]-i))*.8},[-s,c,n[0][0]],[s,l,n[r][0]],t)}box(e,t,n,r={}){let i=cx(e,r.turn),a=[0,0,0],o=r.turn?Math.hypot(t[0],t[1],t[2]):0,s=r.turn?[o,o,o]:t;return this.put((e,r,o)=>{i(e,r,o,a);let s=Math.abs(a[0])-t[0]+n,c=Math.abs(a[1])-t[1]+n,l=Math.abs(a[2])-t[2]+n;return Math.hypot(Math.max(s,0),Math.max(c,0),Math.max(l,0))+Math.min(Math.max(s,c,l),0)-n},[e[0]-s[0],e[1]-s[1],e[2]-s[2]],[e[0]+s[0],e[1]+s[1],e[2]+s[2]],r)}ring(e,t,n,r={}){let i=cx(e,r.turn),a=[0,0,0],o=r.flat?.[0]??1,s=r.flat?.[1]??1,c=Math.min(o,s,1),l=t*Math.max(o,s)+n;return this.put((e,r,l)=>{i(e,r,l,a);let u=(Math.hypot(a[0]/o,a[1]/s)-t)*c;return Math.hypot(u,a[2])-n},[e[0]-l,e[1]-l,e[2]-l],[e[0]+l,e[1]+l,e[2]+l],r)}touch(e,t){let n=a_([t[0]-e[0],t[1]-e[1],t[2]-e[2]]),r=[e[0],e[1],e[2]];for(let e=0;e<60;e++){let e=this.at(r[0],r[1],r[2])*.7;if(e<1e-4)break;for(let t=0;t<3;t++)r[t]+=n[t]*e}let i=.01,[a,o,s]=r;return{at:[a,o,s],out:a_([this.at(a+i,o,s)-this.at(a-i,o,s),this.at(a,o+i,s)-this.at(a,o-i,s),this.at(a,o,s+i)-this.at(a,o,s-i)])}}at(e,t,n){let r=1e3;for(let i of this.lumps){let a=i.dist(e,t,n);if(i.cut){let e=r_(.5-.5*(r+a)/i.k);r=r+(-a-r)*e+i.k*e*(1-e)}else{let e=r_(.5+.5*(r-a)/i.k);r=r+(a-r)*e-i.k*e*(1-e)}}return r}look(e,t,n,r){let i=1e3;for(let a of this.lumps){let o=a.dist(e,t,n),s;if(a.cut?(s=r_(.5-.5*(i+o)/a.k),i=i+(-o-i)*s+a.k*s*(1-s)):(s=r_(.5+.5*(i-o)/a.k),i=i+(o-i)*s-a.k*s*(1-s)),!a.color)continue;let c=i_(.5-a.edge,.5+a.edge,s);r[0]+=(a.color[0]-r[0])*c,r[1]+=(a.color[1]-r[1])*c,r[2]+=(a.color[2]-r[2])*c,r[3]+=(a.glow-r[3])*c}}carry(e,t,n,r,i){let a=new Map,o=1e3;for(let r of this.lumps){if(r.cut)continue;let i=r.dist(e,t,n);o=Math.min(o,i),a.set(r.bone,Math.min(a.get(r.bone)??1e3,i))}let s=[...a].map(([e,t])=>[e,Math.exp((o-t)/r)]).sort((e,t)=>t[1]-e[1]).slice(0,4),c=s.reduce((e,t)=>e+t[1],0);for(let e=0;e<4;e++)i.push(s[e]?.[0]??0);for(let e=0;e<4;e++)i.push((s[e]?.[1]??0)/c)}skin(e){let t=typeof e.cell==`number`?[e.cell,e.cell,e.cell]:e.cell,n=[1e9,1e9,1e9],r=[-1e9,-1e9,-1e9];for(let e of this.lumps)if(!e.cut)for(let t=0;t<3;t++)n[t]=Math.min(n[t],e.lo[t]),r[t]=Math.max(r[t],e.hi[t]);let i=[0,0,0],a=[0,0,0];for(let e=0;e<3;e++)a[e]=Math.floor(n[e]/t[e]-1.5)*t[e],i[e]=Math.ceil((r[e]-a[e])/t[e]+2.5);let o=i[0]+1,s=i[1]+1,c=i[2]+1,l=this.sample(t,a,o,s,c),u=[],d=[],f=new Int32Array(o*s*c).fill(-1),p=[1,o,o*s],m=[0,0,0];for(let e=0;e<i[2];e++)for(let n=0;n<i[1];n++)for(let r=0;r<i[0];r++){let i=r+n*o+e*o*s,c=l[i]<0,d=!1;for(let e=1;e<8&&!d;e++)d=l[i+(e&1)+(e>>1&1)*o+(e>>2)*o*s]<0!==c;if(!d)continue;let h=0,g=0,_=0,v=0;for(let e=0;e<8;e++)for(let t=0;t<3;t++){if(e&1<<t)continue;let n=i+(e&1)+(e>>1&1)*o+(e>>2)*o*s,r=l[n],a=l[n+p[t]];r<0!=a<0&&(m[0]=e&1,m[1]=e>>1&1,m[2]=e>>2,m[t]+=r/(r-a),g+=m[0],_+=m[1],v+=m[2],h++)}f[i]=u.length/3,u.push(a[0]+(r+g/h)*t[0],a[1]+(n+_/h)*t[1],a[2]+(e+v/h)*t[2])}for(let e=1;e<i[2];e++)for(let t=1;t<i[1];t++)for(let n=1;n<i[0];n++){let r=n+t*o+e*o*s,i=l[r]<0;for(let e=0;e<3;e++){if(i===l[r+p[e]]<0)continue;let t=p[(e+1)%3],n=p[(e+2)%3],a=f[r-t-n],o=f[r-n],s=f[r],c=f[r-t];a<0||o<0||s<0||c<0||(i?d.push(a,o,s,a,s,c):d.push(a,s,o,a,c,s))}}return this.finish(u,d,Math.min(t[0],t[1],t[2]),e)}sample(e,t,n,r,i){let a=new Float32Array(n*r*i),o=2*Math.hypot(e[0],e[1],e[2])*1.6;for(let s=0;s<i;s+=4)for(let c=0;c<r;c+=4)for(let l=0;l<n;l+=4){let u=this.at(t[0]+(l+2)*e[0],t[1]+(c+2)*e[1],t[2]+(s+2)*e[2]),d=Math.abs(u)>o;for(let o=s;o<Math.min(s+4,i);o++)for(let i=c;i<Math.min(c+4,r);i++)for(let s=l;s<Math.min(l+4,n);s++)a[s+i*n+o*n*r]=d?u:this.at(t[0]+s*e[0],t[1]+i*e[1],t[2]+o*e[2])}return a}finish(e,t,n,r){let i=[],a=[],o=[],s=[],c=[0,0,0],l=(e,t,n,r)=>{c[0]=this.at(e+r,t,n)-this.at(e-r,t,n),c[1]=this.at(e,t+r,n)-this.at(e,t-r,n),c[2]=this.at(e,t,n+r)-this.at(e,t,n-r);let i=Math.hypot(c[0],c[1],c[2])||1;return c[0]/=i,c[1]/=i,c[2]/=i,i/(2*r)},u=t=>{let r=l(e[t],e[t+1],e[t+2],n*.2),i=r_(this.at(e[t],e[t+1],e[t+2])/Math.max(r,.3),-n*.6,n*.6);e[t]-=c[0]*i,e[t+1]-=c[1]*i,e[t+2]-=c[2]*i};for(let t=0;t<e.length;t+=3)u(t),u(t);let d={pos:e,idx:t,side:Array(e.length).fill(0)};for(let e of r.lines??[])sx(d,e,n,u);let f=[1,1,1,0];for(let t=0;t<e.length;t+=3){let u=e[t],p=e[t+1],m=e[t+2];l(u,p,m,n*.25),i.push(c[0],c[1],c[2]),f[0]=f[1]=f[2]=1,f[3]=0;let h=u+d.side[t],g=p+d.side[t+1],_=m+d.side[t+2];this.look(h,g,_,f),r.paint?.(h,g,_,c[0],c[1],c[2],f),a.push(f[0],f[1],f[2]),o.push(f[3]),r.soft&&this.carry(u,p,m,r.soft,s)}return{pos:e,nor:i,col:a,glow:o,idx:d.idx,bone:r.soft?s:void 0}}};function ox(e,t,n,r=.1){let i={pos:e.pos.slice(),nor:e.nor.slice(),idx:e.idx.slice(),side:Array(e.pos.length).fill(0)};for(let e of t)sx(i,e,r,()=>{});let a=[],o=[],s=[1,1,1,0],{pos:c,side:l}=i,u=i.nor;for(let e=0;e<c.length;e+=3)s[0]=s[1]=s[2]=1,s[3]=0,n(c[e]+l[e],c[e+1]+l[e+1],c[e+2]+l[e+2],u[e],u[e+1],u[e+2],s),a.push(s[0],s[1],s[2]),o.push(s[3]);return{pos:c,nor:u,col:a,glow:o,idx:i.idx}}function sx(e,t,n,r){let{pos:i,side:a,nor:o}=e,s=n*.05,c=[],l=[],u=e=>{let n=i[e*3],r=i[e*3+1],a=i[e*3+2],o=t(n+s,r,a)-t(n-s,r,a),u=t(n,r+s,a)-t(n,r-s,a),d=t(n,r,a+s)-t(n,r,a-s),f=Math.hypot(o,u,d)||1;return l[e*3]=o/f,l[e*3+1]=u/f,l[e*3+2]=d/f,c[e]=t(n,r,a),f/(2*s)},d=e=>{let t=u(e),a=c[e]/Math.max(t,.001);if(!(Math.abs(a)>n*.7)){for(let t=0;t<3;t++)i[e*3+t]-=l[e*3+t]*a;r(e*3)}},f=i.length/3;for(let e=0;e<f;e++){let t=u(e);Math.abs(c[e])<t*n*(o?.001:.28)&&(d(e),d(e),u(e),c[e]=0)}let p=new Map,m=(e,t)=>{let n=e<t?`${e},${t}`:`${t},${e}`,s=p.get(n);if(s===void 0){s=i.length/3;let l=c[e]/(c[e]-c[t]);for(let n=0;n<3;n++)i.push(i[e*3+n]+(i[t*3+n]-i[e*3+n])*l),a.push((a[e*3+n]+a[t*3+n])/2),o?.push(o[e*3+n]+(o[t*3+n]-o[e*3+n])*l);o||(r(s*3),d(s)),u(s),c[s]=0,p.set(n,s)}return s},h=new Map,g=(e,t)=>{if(c[e]!==0)return e;let r=`${e},${t}`,s=h.get(r);if(s===void 0){s=i.length/3;for(let r=0;r<3;r++)i.push(i[e*3+r]),a.push(a[e*3+r]+l[e*3+r]*t*n*.04),o?.push(o[e*3+r]);h.set(r,s)}return s},_=[],v=(e,t,n)=>{let r=Math.sign(c[e]||c[t]||c[n])||1;_.push(g(e,r),g(t,r),g(n,r))};for(let t=0;t<e.idx.length;t+=3){let n=e.idx[t],r=e.idx[t+1],i=e.idx[t+2],a=+(c[n]>0)+ +(c[r]>0)+ +(c[i]>0),o=+(c[n]<0)+ +(c[r]<0)+ +(c[i]<0);if(!a||!o){v(n,r,i);continue}if(a+o===2){for(;c[n]!==0;)[n,r,i]=[r,i,n];let e=m(r,i);v(n,r,e),v(n,e,i);continue}for(;Math.sign(c[r])!==Math.sign(c[i]);)[n,r,i]=[r,i,n];let s=m(n,r),l=m(n,i);v(n,s,l),v(s,r,i),v(s,i,l)}e.idx=_}function cx(e,t){if(!t)return(t,n,r,i)=>{i[0]=t-e[0],i[1]=n-e[1],i[2]=r-e[2]};let[n,r,i]=t.map(Math.cos),[a,o,s]=t.map(Math.sin),c=[r*i,r*s,-o],l=[a*o*i-n*s,a*o*s+n*i,a*r],u=[n*o*i+a*s,n*o*s-a*i,n*r];return(t,n,r,i)=>{let a=t-e[0],o=n-e[1],s=r-e[2];i[0]=a*c[0]+o*c[1]+s*c[2],i[1]=a*l[0]+o*l[1]+s*l[2],i[2]=a*u[0]+o*u[1]+s*u[2]}}function lx(e,t,n,r=e[3]){e[0]+=(t[0]-e[0])*n,e[1]+=(t[1]-e[1])*n,e[2]+=(t[2]-e[2])*n,e[3]+=(r-e[3])*n}var ux=[0,.02,.44],dx={at:[.17,.13,.27],r:.105,look:[.6,.15,.78],iris:8011007,pupilSize:.23,irisSize:.35},fx={half:[.31,.31,.46],more:{ball:ux,fin:[.26,0]}},px=(e,t={})=>({nose:.55,long:1.2,waves:.8,stiff:.1,fin:[.2,-.08],eye:e.at,look:a_(e.look),...t}),mx=px(dx,fx.more),hx=(e,t,n,r)=>({build:px(t,r),half:n,room:24,file:[`fish-${e}`],look:{rim:521e4},light:[.16,.4]}),gx={clown:hx(`clown`,{at:[.128,.08,.372],look:[.8,.1,.6]},[.27,.34,.54]),tang:hx(`tang`,{at:[.084,.076,.318],look:[.9,.08,.43]},[.18,.44,.56],{fin:[.13,-.07]}),puff:hx(`puff`,{at:[.168,.12,.272],look:[.7,.14,.7]},fx.half,fx.more),angler:{...hx(`angler`,{at:[.18,.155,.3],look:[.6,.08,.78]},[.31,.34,.5],{jaw:[-.08,.04],fin:[.25,-.1]}),lamp:[0,.46,.63],late:!0}},_x=(e,t,n)=>Math.abs(Math.abs(e)*1.5+n-.75)-.17,vx=e=>Math.abs(e)-.055,yx=(e,t,n)=>n+Math.abs(e)*1.5-1.42,bx={nose:1,long:2,waves:0},xx=(e,t,n)=>({file:[`reef-toys`,e],late:!0,light:[.12,1],model:t,look:{gloss:.9,rim:n}}),Sx={surfboard:{build:bx,half:[.75,.3,2],...xx(`surfboard`,function(e){let t=new l_,n=K(0xff4d4d),r=K(0xfff3dc),i=K(1226160),a=K(0xffc22e),o=(e,t,o,s,c,l,u)=>{lx(u,n,1),_x(e,t,o)<0&&lx(u,r,1),yx(e,t,o)>0&&lx(u,a,1),vx(e)<0&&lx(u,o>.3?r:i,1)},s=u4({u:e>1?14:20,v:14,round:!0,flip:!0,color:n,at:(e,t)=>{let n=Math.cos(e*Math.PI),r=t*Math.PI*2,i=-n*2+0,a=.72*Math.max(1-Math.abs(n)**(n>0?5:2.3),0)**.55,o=Math.cos(r),s=Math.sin(r);return[Math.sign(o)*Math.abs(o)**.75*a,Math.sign(s)*Math.abs(s)**.9*.12*Math.min(1,a*3)+.3*Math.max(i/2,0)**3,i]}});t.add(ox(s,[_x,vx,yx],o));for(let[e,n,r]of[[0,-1.55,1.15],[.34,-1.15,.85],[-.34,-1.15,.85]])t.add(d4({front:f4([[e,-.06,n+.22*r],[e,-.26*r,n+.08*r],[e*1.1,-.46*r,n-.2*r]]),back:f4([[e,-.06,n-.14*r],[e,-.22*r,n-.13*r],[e*1.1,-.45*r,n-.27*r]]),across:[1,0,0],thick:.035,color:i,u:6,v:8}));return t.add(p4(f4([[0,.12,-1.6],[.25,.2,-1.9],[.1,.05,-2.3],[.3,-.1,-2.7],[.2,-.05,-3]]),()=>.03,K(2831184),12,5)),t},4876922),room:12},beachball:{build:bx,half:[1.25,1.25,1.25],...xx(`beachball`,function(){let e=new l_,t=[0xff4a5a,0xfff6e4,0xffc22e,0xfff6e4,1620184,0xfff6e4].map(K),n=1.25;for(let r=0;r<6;r++)e.add(u4({u:14,v:5,color:t[r],at:(e,t)=>{let i=t_(.17,Math.PI-.17,e),a=(r+t)/6*Math.PI*2,o=n*(1-.018*(Math.abs(t-.5)*2)**8);return[Math.sin(i)*Math.cos(-a)*o,Math.cos(i)*o,Math.sin(i)*Math.sin(-a)*o]}}));for(let t of[-1,1])e.add(m4([0,t*n*.94,0],[0,t,0],[[n*.2,0],[n*.18,.06],[n*.07,.09],[n*.05,.13],[0,.14]],()=>K(1620184),14));return e},4876922),room:8},buoy:{build:bx,half:[.9,5,.9],...xx(`buoy`,function(){let e=new l_,t=K(0xf0403a),n=K(0xfff6ea),r=K(6123140),i=K(3556444),a=K(0xffe23a),o=K(3120746),s=4.55;e.add(m4([0,s,0],[0,1,0],[[0,-.85],[.5,-.8],[.86,-.45],[.92,0],[.92,0],[.86,.22],[.86,.22],[.74,.34],[.5,.42],[.4,.5]],e=>e<4?t:e<6?n:t,22)),e.add(m4([0,s,0],[0,1,0],[[.44,.44],[.36,.85],[.36,.85],[.28,1.25],[.28,1.25],[.2,1.65],[.3,1.68],[.3,1.78],[.12,1.8]],e=>e===2||e===3?n:e>5?i:t,16)),e.add(m4([0,6.33,0],[0,1,0],[[.17,0],[.19,.16],[.13,.32],[0,.38]],()=>[...a,1],14));for(let t=0;t<4;t++){let n=t/4*Math.PI*2;e.add(S4([Math.cos(n)*.93,4.6,Math.sin(n)*.93],[-Math.sin(n),0,Math.cos(n)],.12,.035,r,8,5))}for(let t=0;t<17;t++)e.add(S4([0,3.5999999999999996-t*.49,0],t%2?[1,0,0]:[0,0,1],.12,.05,r,9,5,1.95));for(let[t,n]of[[1.6,.4],[-.6,2.4],[-2.6,4.4]])e.add(p4(f4([[0,t,0],[Math.cos(n)*.3,t-.2,Math.sin(n)*.3],[Math.cos(n+.5)*.42,t-.7,Math.sin(n+.5)*.42],[Math.cos(n)*.3,t-1.2,Math.sin(n)*.3]]),e=>.055*(1-e*.8),o,7,5));return e.add(x4([0,-4.8,0],[.7,.35,.7],.16,i)),e},9062970),room:8,lamp:[0,6.5,0]},sandbank:{build:{...bx,sink:13},half:[10,5,1.3],model:function(e){let t=new l_,n=K(0xf2cf8a),r=K(0xffe9b8),i=K(0xb98a52),a=(e,t)=>Math.sin(t*3.4+Math.sin(e*.7)*1.4),o=new ax().limb([2.6,-4.6,0],[15,-4.6,0],2.7,2.7).limb([1.9,-2.2,0],[15,-2.2,.1],1.75,1.8,{k:1.4}).limb([1.75,.6,.05],[15,1.4,0],1.4,1.45,{k:1.4}).limb([1.5,2.9,0],[6,3.7,.1],1.15,1.2,{k:1.4}).limb([6,3.7,.1],[15,3.2,0],1.2,1.35,{k:1.4}).ball([1.4,4,0],[1.1,.75,.95],{k:.8});for(let e=0;e<6;e++)o.limb([.6,-3.4+e*1.35,1.75-e*.12],[15,-3+e*1.35+Math.sin(e*2)*.4,1.78-e*.12],.16,.2,{k:.5});t.add(o.skin({cell:[.85*e,.42*e,.55*e],paint:(e,t,o,s,c,l,u)=>{lx(u,n,1),lx(u,i,i_(-.5,-5,t)*.75),lx(u,r,i_(.1,.9,c)*.8),lx(u,r,i_(.5,1,a(e,t))*.35)}}));let s=w2(3),c=K(0xff8fa0),l=K(0xff6a4a),u=K(3123308),d=K(0x9ff0a0);for(let e=0;e<7;e++){let n=1.2+s()*11,i=-3+s()*5.5,a=o.touch([n,i,6],[n,i,0]);if(e%2)for(let n=0;n<5;n++){let r=n/5*Math.PI*2+e;t.add(v4(a.at,[Math.cos(r),Math.sin(r),.12],.34,.11,l,5))}else t.add(m4(a.at,a.out,[[.22,-.04],[.2,.08],[.1,.17],[0,.19]],(e,t)=>Math.floor(t*10)%2?c:r,10))}for(let e=0;e<9;e++){let n=.9+e*1.5+s(),r=o.touch([n,9,.3],[n,0,.3]),i=s()-.5;t.add(p4(f4([r.at,[n+i*.3,r.at[1]+.35,.3],[n+i,r.at[1]+.75,.35+i*.3]]),e=>.06*(1-e*.85),e=>e>.6?d:u,5,5))}return t},file:[`reef-deep`,`gate`],late:!0,light:[.16,1],look:{gloss:0,rim:6965808,fade:!0},room:6}},Cx={turtle:{build:{nose:.7,long:1.3,waves:.4,vertical:!0,stiff:.6,fin:[.24,0],eye:[.112,.108,.612],look:a_([.72,.12,.69])},half:[.5,.3,.6],file:[`pet-turtle`],light:[.16,.4],look:{gloss:.8},room:1},dolphin:{build:{nose:.7,long:1.5,waves:.7,vertical:!0,stiff:.12,fin:[.13,-.08],eye:[.158,.042,.42],look:a_([.84,.1,.53])},half:[.25,.25,.7],file:[`pet-dolphin`],light:[.16,.4],look:{gloss:.95},room:1},puffer:{build:{...mx,eye:[.168,.12,.272],look:a_([.7,.14,.7])},half:[.31,.31,.46],file:[`pet-puffer`],light:[.16,.4],room:1}},wx=13.05,Tx={nose:1,long:2,waves:0,sink:13},Ex={gloss:.22,rim:4157576},e5={ridge:{build:Tx,half:[.7,5.6,13],model:function(){let e=new l_,t=K(0x9a5a30),n=K(0xffe0a0),r=K(0xffc23a),i=K(5910552),a=wx;e.add(p4(e=>[0,1.2+e*3.9,a],()=>.13,t,5,8));for(let t of[-1,1]){e.add(x4([t*.62,3.9,13.13],[.62,.24,.07],.05,r,.25)),e.add(x4([t*1.2,3.9,13.13],[.24,.24,.068],.05,r,.25,[0,0,Math.PI/4]));for(let n=0;n<2;n++)e.add(x4([t*(.52+n*.38),3.97,13.22],[.13,.045,.02],.015,i,0,[0,0,t*-.75])).add(x4([t*(.52+n*.38),3.83,13.22],[.13,.045,.02],.015,i,0,[0,0,t*.75]))}return e.add(m4([0,5.05,a],[0,1,0],[[.2,0],[.24,.05],[.24,.05],[.2,.34],[.2,.34],[.26,.38],[0,.56]],e=>e>1&&e<4?[...n,1]:t,12)),e},skin:function(){let e=n4(Tx,{clear:!0,...Ex}),t=`varying float vSignLight;`;return e.vertexShader=t+e.vertexShader.replace(`vThere = 1.0;`,`
    vThere = 1.0;
    float post = -(m * vec4(0.0, 0.0, ${wx}, 1.0)).z;
    vSignLight = smoothstep(${1 .toFixed(1)}, ${6 .toFixed(1)}, post);
  `),e.fragmentShader=t+e.fragmentShader.replace(`void main() {`,`
void main() {
  if (vSignLight < 1.0 && vSignLight <= fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584))))) discard;
`),e},room:3,lamp:[0,5.25,wx]}},t5=K(0xfffdf2),n5=0xff9cac,r5=0xf7869e,i5=[1,0,0,0],a5=(e,t,n)=>m4(e,[0,Math.sign(t),0],[[n,0],[n*.85,Math.abs(t)*.5],[n*.55,Math.abs(t)*.92],[0,Math.abs(t)]],()=>[...t5,0],6),o5=(e,t,n)=>t+.05-.05*Math.sin(n*2.6+.6)-Math.max(n-.75,0)*.1,s5=(e,t,n)=>Math.min(Math.sin(n*9.5+Math.abs(e)*2+Math.sin(t*7)*.5)-.35-i_(.3,-.05,t),(.62-n)*6);function c5(e,t,n){let r=K(8825584),i=K(0xbcd4ff),a=K(5207254),o=K(0xff6a1e),s=K(0xffc04a),c=(e,n,r)=>{let i=t.touch([Math.sin(n)*1.4,.05+Math.cos(n)*1.4,e],[0,.05,e]);return s_(i.at,i.out,r)};[[.88,.56,1.35],[.62,.28,1.5]].forEach(([t,o,s],l)=>e.add(u4({u:Math.round(6/n)+1,v:Math.round(16/n),flip:!0,at:(e,n)=>{let r=Math.min(e*5,(1-e)*5,n*9,(1-n)*9,1);return c(t+(o-t)*e-.1*Math.sin(n*Math.PI)*e,(n-.5)*2*s,.075*Math.sqrt(r)+.012*l-.015)},color:(e,t)=>Math.min(e*6,(1-e)*6,t*12,(1-t)*12)<.9?a:e>.62?i:r})));for(let[t,n]of[[.72,.6],[.72,1.1],[.44,.5],[.44,1.15]])e.both(b4(c(t,n,.07),a_([Math.sin(n),Math.cos(n),.1]),.045,i,0,8));e.both(u4({u:4,v:16,round:!0,flip:!0,at:(e,t)=>{let n=t*Math.PI*2,r=-.34+Math.cos(n)*.5*e;return c(r,1.5-Math.sin(n)*.36*e,.014+.05*(1-e*e))},color:e=>[...n_(s,o,i_(.2,.7,e)),1-.6*e]}))}function l5(e,t){let n=new l_,r=K(e.back),i=K(e.side),a=K(e.belly),o=K(e.stripes??e.back),s=(t,n,s,c,l,u,d)=>{d[0]>d[2]*1.6||(lx(d,i,1),lx(d,r,i_(.1,.42,n+l*.12)),e.stripes&&s5(t,n,s)>0&&lx(d,o,1),lx(d,a,+(o5(t,n,s)<0)))},c=u5(e.hammer),l=new ax().trunk([[1.4,.05,0,0],[1.05,.05,.36,.32],[.5,.05,.53,.5],[-.1,.05,.47,.5],[-.8,.05,.24,.29],[-1.3,.07,.1,.13],[-1.6,.08,0,0]],{color:e.side}).ball([0,.1,1.16],[.34,.22,.46],{k:.22}).ball([.27,-.06,.74],.25,{k:.2,both:!0}).ball([c.at[0]*.92,c.at[1]-.05,c.at[2]-.12],.165,{k:.1,both:!0});e.hammer&&l.limb([0,.1,1.28],[.8,.13,1.06],.16,.13,{k:.12,both:!0}),l.ball([0,-.25,.94],[.36,.13,.52],{k:.05,cut:!0,color:n5,edge:.05}).ball([0,-.2,.7],[.2,.12,.3],{k:.08,cut:!0,color:r5}),n.add(l.skin({cell:[.1*t,.09*t,.115*t],paint:s,lines:e.stripes?[o5,s5]:[o5]})),e.armor&&c5(n,l,t);let u=new ax().ball([0,-.33,.84],[.35,.16,.52],{color:e.belly}).ball([0,-.21,.92],[.28,.13,.43],{k:.05,cut:!0,color:n5,edge:.05}).ball([0,-.32,.9],[.15,.06,.3],{k:.04,color:0xff9fae});n.add(u.skin({cell:.08*t}),(e,t,n)=>[i_(.36,.62,n),0,0,0]);for(let e of[.27,.86])n.both(a5([.32*Math.sin(e),-.15,.9+.44*Math.cos(e)],-.11,.066));n.both(a5([.29*Math.sin(.55),-.27,.86+.42*Math.cos(.55)],.08,.05),i5);let d=K(e.fin),f=a,p=(e,t,n)=>d4({front:f4([[0,t,e+.38*n],[0,t+.42*n,e+.1*n],[0,t+.74*n,e-.34*n]]),back:f4([[0,t,e-.3*n],[0,t+.3*n,e-.26*n],[0,t+.72*n,e-.42*n]]),across:[1,0,0],thick:.075*n,color:d});n.add(p(.1,.4,1)).add(p(-.95,.2,.36));let m=d4({front:f4([[.3,-.12,.55],[.82,-.24,.3],[1.28,-.4,-.22]]),back:f4([[.3,-.14,.02],[.68,-.27,-.06],[1.24,-.42,-.34]]),across:[.25,1,0],thick:.07,color:(e,t)=>t<.5?d:f,v:14});n.both(m,e=>[0,i_(.3,1.2,Math.abs(e)),0,0]),n.both(d4({front:f4([[.12,-.16,-.55],[.3,-.3,-.74],[.42,-.4,-.95]]),back:f4([[.1,-.12,-.85],[.22,-.26,-.9],[.4,-.41,-1]]),across:[.7,1,0],thick:.04,color:d,u:5,v:8}));let h=[0,0,0,-.35];n.add(d4({front:f4([[0,0,-1.2],[0,.42,-1.6],[0,.92,-2.02]]),back:f4([[0,.04,-1.55],[0,.34,-1.74],[0,.88,-2.12]]),across:[1,0,0],thick:.07,color:d}),h),n.add(d4({front:f4([[0,.1,-1.2],[0,-.24,-1.55],[0,-.52,-1.86]]),back:f4([[0,.06,-1.55],[0,-.16,-1.68],[0,-.5,-1.94]]),across:[1,0,0],thick:.06,color:d}),h);let g=[r[0]*.6,r[1]*.6,r[2]*.65];for(let e=0;e<3;e++){let t=.36-e*.14,r=.52-e*.008,i=e=>[Math.cos(e)*r,.05+Math.sin(e)*r,t-Math.cos(e*2.2)*.05];n.both(p4(e=>i(-.42+e*.8),e=>.021*Math.sin(Math.PI*Math.min(Math.max(e,.04),.96)),g,7,6))}n.both(h4({at:c.at,r:c.r,look:c.look,iris:e.iris,pupilSize:.13,irisSize:.22,glow:.3,detail:14}),[0,0,1,0]);let _=_4(c.at,c.r,c.look,e.lid,.12);return n.add(_,[0,0,2,0]).add(c_(_),[0,0,2,0]),n}var u5=e=>e?{at:[.87,.165,1.1],look:a_([.16,.06,.98]),r:.165}:{at:[.235,.325,1.06],look:a_([.34,.06,.94]),r:.17},d5=e=>({build:{nose:1.62,long:3.4,waves:.85,stiff:.08,fin:[.3,-.12],jaw:[-.2,.42],eye:u5(e.hammer).at,look:u5(e.hammer).look},half:[.52,.5,1.62],model:t=>l5(e,t),look:{gloss:.8},room:8}),f5={nose:1.62,long:3.5,waves:.85,stiff:.08,fin:[.3,-.16],jaw:[-.2,.42]},p5={build:{...f5,eye:[.225,.315,1.03],look:a_([.34,.06,.94])},half:[.52,.5,1.62],room:8,light:[.16,.4],look:{rim:4157576},file:[`shark-blue`]},m5=(e,t,n={})=>({...d5(t),build:{...f5,eye:u5(t.hammer).at,look:u5(t.hammer).look},look:{rim:4157576,mask:`glow`,gloss:.55},light:[1,1],file:[`shark-${e}`],late:!0,...n}),h5={blue:p5,tiger:m5(`tiger`,{back:1219724,side:3526064,belly:0xfff0d2,fin:0xf8f86,lid:3526064,iris:0xe0782a,stripes:749174,armor:!0}),hammer:m5(`hammer`,{back:8799988,side:0xae7cff,belly:0xfff0e0,fin:7354592,lid:0xae7cff,iris:2792160,hammer:!0},{seas:[`ice`,`pirate`,`volcano`,`robot`,`candy`]})},g5={nose:1,long:2,waves:0},_5=[0xffb0a0,0xfff0a0,0xb8ffd0,0xb0d8ff],v5=[[.25,.39],[.17,.29],[.3,.29],[.2,.33]],y5=[-.56,-.7,-.79,-.6],b5=e=>({build:{...g5,jaw:[y5[e],.02],eye:[...v5[e],.112],look:[.12,.06,1]},half:[.75,.75,.5],file:[`song`,`tone${e}`],look:{gloss:.9,rim:_5[e]},light:[.1,.65],room:6}),x5={shell:{tone0:b5(0),tone1:b5(1),tone2:b5(2),tone3:b5(3)},clam:{clam:{build:{...g5,jaw:[-.05,-1.35],eye:[.51,.66,.83],look:[.18,.2,1]},half:[2,1.1,1.6],file:[`song`,`clam`],look:{gloss:.85,rim:0xc8a0ff},light:[.16,.55],room:3}},prop:{pearl:{build:g5,half:[.46,.46,.46],file:[`treasure`,`pearl`],look:{gloss:1,rim:0xffe8ff},light:[.35,1],room:3}}},{abs:S5,cos:C5,min:w5,sin:T5,PI:E5}=Math,e7={nose:1,long:2,waves:0},t7=new B,n7=new B,r7=0xbff4ff,i7=()=>2-1.6*X.gloom.value,a7=10.3;function o7(e,t,n,r,i,a,o){t7.makeRotationZ(t).multiply(n7.makeScale(i/a7,a,o)),e.put(t7.setPosition(n,r,e.z),`hazard:iceHalf`)}function s7(e,t,n,r,i){if(e.z>2)return;let a=X.gloom.value,o=.9+.1*T5(e.frame.time*1.7);for(let s=-2;s<=2;s++)Z.add(r===`x`?t+s*i*.4:t,r===`y`?n+s*i*.4:n,e.z-1,2.1,r7,(.1+.2*a)*o);Tv.add(t,n,e.z,11,r7,.4+.9*a)}var c7=e=>new l_().add(xb({half:[.6,1.5,.6],parts:e>1.5?[2,4,2]:[3,7,3],seed:21,rough:.14,frost:1,shape:([e,t,n])=>{let r=.06+.94*J(-1.25,1,t)**.8,i=1-.2*w5(1,S5(e*n));return[e*r*i,t,n*r*i]},light:([,e])=>.35+.6*J(-.2,-1,e)})),l7={build:e7,half:[1,1,1],model:function(e){let t=e>1.5?10:16,n={pos:[],nor:[],col:[],glow:[],idx:[]};for(let e=0;e<2;e++)for(let r=0;r<=t;r++){let i=r/t*E5*2;if(n.pos.push(C5(i),T5(i),e*2-1),n.nor.push(C5(i),T5(i),0),n.col.push(r/t,0,0),n.glow.push(0),e&&r<t){let e=r,i=t+1+r;n.idx.push(e,e+1,i,i,e+1,i+1)}}return new l_().add(n)},room:60,seas:[`ice`],skin:()=>new fs({uniforms:uv,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,vertexShader:`${fv}
    attribute vec4 aPose;
    varying vec3 vN, vView;
    varying vec2 vOn;
    varying float vInner, vLeft;
    void main() {
      vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0);
      vN = normalize(vec3(normal.xy, 0.0));
      vView = cameraPosition - p.xyz;
      vOn = vec2(color.r, uTravel - p.z);
      vInner = aPose.x;
      vLeft = sqrt(seaHaze(p.xyz).a) * (1.0 - smoothstep(-1.5, 2.0, p.z));
      gl_Position = projectionMatrix * viewMatrix * p;
    }`,vertexColors:!0,fragmentShader:`${fv}
    varying vec3 vN, vView;
    varying vec2 vOn;
    varying float vInner, vLeft;
    float line(float around, float along, float many, float seed) {
      float cell = floor(around * many), at = fract(around * many) - 0.5;
      float own = fract(sin(cell * 12.9 + seed * 7.7) * 437.5), wave = 0.16 * sin(along * 0.5236 + own * 6.3);
      // Each line has a bright head and a long tail, and runs ahead.
      float t = fract(along / 15.0 - uTime * (0.9 + 0.5 * own) + own);
      return smoothstep(0.34, 0.02, abs(at + wave)) * t * t * t * smoothstep(1.0, 0.985, t);
    }
    void main() {
      float slant = 1.0 - abs(dot(normalize(vN), normalize(vView)));
      float quick = line(vOn.x, vOn.y, 9.0, 1.0 + vInner * 3.0) + 0.6 * line(vOn.x + 0.04, vOn.y + 5.0, 14.0, 5.0 + vInner);
      // Soft rings that run ahead too, so that the direction is clear from far away.
      float beat = fract(vOn.y / 7.5 - uTime * 1.35), ring = beat * beat * beat * beat * 0.3 * (1.0 - vInner);
      float rim = slant * slant * 0.2 * (1.0 - vInner);
      vec3 tint = mix(vec3(0.42, 0.9, 1.0), vec3(0.22, 0.85, 1.0), uGloom);
      float power = (quick * 0.8 + ring + rim) * vLeft * smoothstep(1.0, 0.7, slant);
      gl_FragColor = vec4(finish(tint * 1.15) * power, power * 0.55);
    }`}),draw:function(e,t){let n=-(e.a/11)*e.hz,r=-(e.b/11)*e.hz;for(let i=0;i<2;i++){let a=i?.45:1;t.pose.phase=i,t.put(t7.set(e.hx*a,0,n,t.x,0,e.hy*a,r,t.y,0,0,e.hz,t.z,0,0,0,1))}}},u7=`ice-things`,d7=(e,t,n,r={})=>({build:e7,half:t,file:[u7,e],light:[.36,1],look:{mask:`glow`,frost:.72,gloss:.8,glow:.75,through:.6,rim:0xc8f4ff,fade:!0},room:n,seas:[`ice`],...r}),f7={gloss:1,glow:.9,through:.5,rim:0xa8ecff,fade:!0},p7=(e,t,n,r={})=>({build:e7,half:t,model:e,look:f7,room:n,seas:[`ice`],...r}),m7={build:{...e7,sink:14}},h7={hazard:{iceberg:d7(`berg`,[2.4,2.6,2],2,{draw:function(e,t){let n=e.hy>4,r=n?`hazard:icepillar`:`hazard:icebergBlock`,i=n?[1.2,5.4,1.2]:[2.4,2.6,2],a=n?e.id%4*(E5/2):e.id%2*E5,o=n&&e.id%2?1:0,s=e.hx/i[0],c=e.hy/i[1],l=e.hz/i[2];if(t.pose.glow=i7(),e.mood===`gone`){let n=w5(1,e.moodT/.35),r=1-n*n;for(let i=0;i<6;i++){let a=i*2.4,o=(.4+2.6*n)*e.hx,s=t.y+(i/5-.5)*e.hy*1.5*(1+.4*n);t.put(t7.makeRotationZ(a+n*3).multiply(n7.makeScale(.42*r,.42*r,.42*r)).setPosition(t.x+C5(a)*o,s,t.z+T5(a)*o),`hazard:icebergBlock`)}n<.6&&Z.add(t.x,t.y,t.z,4*(1+n),r7,.7*(1-n));return}t7.makeRotationY(a),!n&&e.a===1&&t7.multiply(n7.makeRotationZ(E5)),t7.multiply(n7.makeScale(o?l*i[2]/i[0]:s,c,o?s*i[0]/i[2]:l));let u=J(.7+e.hz,3.6+e.hz,t.z);u<1&&t.put(t7.setPosition(t.x,t.y+u*(e.a?-13:7),t.z),r)}}),icebergBlock:d7(`berg`,[2.4,2.6,2],40),icepillar:d7(`icepillar`,[1.2,5.4,1.2],16),crack:d7(`icegate`,[5,5.4,1.2],1,{...m7,draw:function(e,t){let n=e.a+e.b,r=e.a-e.b,i=e.hz/1.2;t.pose.glow=i7(),o7(t,0,n,t.y,11.5-n,e.hy/5.4,i),o7(t,E5,r,t.y,11.5+r,e.hy/5.4,i),s7(t,e.a,t.y,`y`,5)}}),split:d7(`icegate`,[5,5.4,1.2],1,{...m7,draw:function(e,t){let n=e.a+e.b,r=e.a-e.b,i=e.hz/1.2;t.pose.glow=i7();for(let e of[-5.4,5.4])o7(t,E5/2,e,n,.5-n,1,i),o7(t,-E5/2,e,r,r+11.8,1,i);s7(t,0,e.a,`x`,8)}}),iceHalf:d7(`icegate`,[5,5.4,1.2],14,m7),icicle:p7(c7,[.6,1.5,.6],30,{draw:function(e,t){let n=e.vy<-.2,r=n?0:e.a,i=t.frame.time;if(t.pose.glow=1+1.2*e.a,t7.makeRotationZ(r*.07*T5(i*47+e.id)).multiply(n7.makeScale(e.hx/.6,e.hy/1.5,e.hz/.6)),t.put(t7.setPosition(t.x+r*.07*T5(i*61+e.id*2),t.y,t.z)),!(t.z>2||!e.a)&&(Z.add(t.x,t.y+1.3,t.z+.5,.9,0xff9a5c,.55*r*(.6+.4*T5(i*24+e.id))),n))for(let e=1;e<5;e++)Z.add(t.x,t.y+1+e*.7,t.z,.75-e*.12,r7,.4-e*.08)}}),current:l7}},{sin:g7,cos:_7,PI:v7,max:y7}=Math,b7=v7*2,x7=K(0xeca22c),S7=K(0xf0c46a),C7=K(0xa8602a),w7=K(3485770),T7=K(1840168),E7=K(0xffe8cc),e9=K(0xfff0c8),t9=K(0xff6a18),n9=[[.01,.34,.46],[.66,.17,.005],[.52,.02,.02],[.34,.13,.78]],r9=[3135728,0xffa020,0xff4a40,0xb070ff],i9=(e,t)=>Array.from({length:t},(n,r)=>[_7(r/t*b7)*e,g7(r/t*b7)*e]);function a9(e,t,n=0){if(e===0)return i9(t+n,22);let r=e===1?3:e===2?4:10,i=e===1?1.34:1.22,a=e===1?-.14*t:0;return Array.from({length:r},(o,s)=>{let c=s/r*b7+(e===2?v7/4:v7/2),l=e===1?n*1.9:e===2?n*1.4:s%2?n*1.15:n*1.7,u=t*i*(e===3&&s%2?.52:1)+l;return[_7(c)*u,g7(c)*u+a]})}function o9(e,t,n,r,i,a=0){let o={pos:[],nor:[],col:[],glow:[],idx:[]},s=e.length,c=.93,l=(e,r)=>(o.pos.push(e[0]+t,e[1]+n,e[2]),o.nor.push(...r),o.col.push(...i),o.glow.push(a),o.pos.length/3-1);for(let t of[1,-1]){let n=l([0,0,t*r],[0,0,t]);for(let i=0;i<s;i++){let a=e[i],u=e[(i+1)%s],d=[l([a[0]*c,a[1]*c,t*r],[0,0,t]),l([u[0]*c,u[1]*c,t*r],[0,0,t])],f=Math.hypot(u[0]-a[0],u[1]-a[1]),p=[(u[1]-a[1])/f*.8,-(u[0]-a[0])/f*.8,.6*t],m=[l([a[0]*c,a[1]*c,t*r],p),l([u[0]*c,u[1]*c,t*r],p),l([u[0],u[1],0],p),l([a[0],a[1],0],p)],h=[m[0],m[3],m[2],m[0],m[2],m[1]];t>0?o.idx.push(n,d[0],d[1],...h):o.idx.push(n,d[1],d[0],...h.reverse())}}return o}var s9=e=>t=>{let n=new l_,r=t>1.5?6:10,i=.27;n.add(o9(a9(e,.34,.15),0,i,.09,e9,.05)).add(o9(a9(e,.34,.06),0,i,.13,T7)).add(o9(a9(e,.34),0,i,.18,n9[e],.12)),n.add(m4([0,-.13,0],[0,-1,0],[[.16,0],[.16,.07],[.085,.1],[.085,.5],[.13,.54],[.13,.6],[0,.64]],e=>[...e<2||e>3?S7:x7,.1],r));for(let[e,t]of[[-.44,.17],[-.62,.23]])n.add(x4([.06+t/2,e,0],[t/2,.055,.06],.02,x7,.2));return n},c9=e=>t=>{let n=new l_,r=-.42;n.add(x4([0,r,0],[1.02,.86,.36],.24,x7,.12));for(let e of[-1,1])if(n.add(x4([e*.84,r,0],[.09,.89,.4],.05,C7)),t<1.5)for(let t of[-.62,.62])n.add(b4([e*.84,r+t,.4],[0,0,1],.07,S7,.2,8));return n.add(o9(a9(e,.5,.09),0,r,.4,T7)).add(o9(a9(e,.5),0,r,.48,n9[e],.12)),n.add(o9(i9(.12,12),0,-.38,.5,T7)).add(o9([[-.05,0],[-.09,-.24],[.09,-.24],[.05,0]],0,-.39999999999999997,.5,T7)),n},l9=e=>.035*e*e,{atan2:u9,cos:d9,hypot:f9,max:p9,sin:m9}=Math,h9={nose:1,long:2,waves:0},g9=new B,_9=new B,v9=new R,y9=new R,b9=new on,x9=new gi(0,0,0,`YXZ`),S9=0xff7a1e,C9=0xff3a18,w9=0xffa43c,T9=(e,t,n=0)=>({build:{...h9,sink:n},file:[`pirate-world`,e],look:{vertexColors:!0,mask:`glow`,glow:1.3,gloss:.6,rim:4865152,fade:n>0},room:t,seas:[`pirate`]}),E9={hull:20,spar:6.6,boom:7};function eS(e,{z:t,frame:n,put:r}){let i=e.hx<8,{a,b:o}=e;g9.makeTranslation(a,o-E9.hull,t),r(g9,i?e.x>0?`hazard:wreckRight`:`hazard:wreckLeft`:void 0);let s=1-J(-7,-1,t),c=.92+.08*m9(n.time*5.1)*m9(n.time*3.3+e.id),l=X.gloom.value;Z.add(a,o,t-2.6,3.1,w9,(.42+.3*l)*s*c),Z.add(a,o,t-2.4,1.7,0xffdc8a,(.3+.25*l)*s*c);let u=1-J(-2,.6,t);for(let e of[-1,1])Z.add(a+e*3.05,o+1.25,t+2.25,1,w9,(.3+.45*l)*u*c);Tv.add(a,o,t+3,9,w9,(1+1.1*l)*u)}function tS(e,{x:t,y:n,z:r,put:i}){let a=e.a===1||e.hx>e.hy;a?g9.makeScale(e.hx/9,1,e.hz/.45).setPosition(t,n-E9.boom,r):g9.makeScale(e.hx/.45,e.hy/5.4,e.hz/.45).setPosition(t,n-E9.spar*e.hy/5.4,r),i(g9,a?`hazard:mastLies`:void 0)}var nS=5,rS=3.6;function iS(e,{x:t,y:n,z:r,frame:i,put:a}){let o=u9(e.a*rS,nS-n);g9.makeRotationZ(o).setPosition(t,n,r),a(g9);let s=(.25-n)/d9(o)-1.5;s>0&&a(_9.makeScale(1,s,1).setPosition(0,1.5,0).premultiply(g9),`hazard:barrelRope`),Z.add(t,n,r-1.6,2.1,C9,(.2+.28*X.gloom.value)*(.85+.15*m9(i.time*4+e.id))*(1-J(0,2.5,r)))}var aS=(e,{x:t,y:n,z:r,put:i})=>i(g9.makeScale(e.hx/2.4,e.hy/2.6,1).setPosition(t,n,r)),oS=e=>(e.a%4+4)%4,sS=e=>e.mood===`gone`?p9(0,1+3*e.moodT-40*e.moodT*e.moodT):1,cS=new Map,lS={gloss:1,rim:0xffc86a},uS=[0,1,2,3],dS={build:h9,half:[.65,.65,.65],look:lS,room:6},fS={build:h9,half:[1.3,1.3,.5],look:lS,room:6},pS={hazard:{wreck:{...T9(`hull`,4,18),half:[10,5.4,1.4],draw:eS},wreckRight:{...T9(`hull_right`,3,18),half:[5.7,5.4,1.4],draw:eS},wreckLeft:{...T9(`hull_left`,3,18),half:[5.7,5.4,1.4],draw:eS},mast:{...T9(`spar`,16),half:[.45,5.4,.45],draw:tS},mastLies:{...T9(`boom`,8),half:[9,.45,.45],draw:tS},barrel:{...T9(`barrel`,12),half:[.8,.9,.8],draw:iS},barrelRope:{...T9(`rope`,12),half:[.1,.5,.1],draw:iS},net:{...T9(`net`,4),half:[2.4,2.6,.3],draw:aS},cannonball:{build:h9,half:[.6,.6,.6],model:function(e){let t=new l_,n=e>1.5,r=.6;t.add(u4({u:n?8:14,v:n?10:18,round:!0,flip:!1,color:(e,t,[n,r,i])=>Math.abs(g7(n*7+g7(r*6+1)*1.6)+g7(i*8-r*5+2))<.3?[...t9,1]:[...w7,.05],at:(e,t)=>{let n=y7(.001,e)*v7,i=t*b7;return[g7(n)*_7(i)*r,g7(n)*g7(i)*r,_7(n)*r]}}));for(let e=0;e<(n?7:14);e++){let r=e/(n?7:14),i=.75+r*6.4,a=e*2.4,o=.12+.4*r,s=.24+.2*g7(r*v7)-.14*r;t.add(m4([_7(a)*o,g7(a)*o+l9(i),-i],[0,0,1],[[0,-s],[s*.75,-s*.66],[s,0],[s*.75,s*.66],[0,s]],()=>[...E7,.3*(1-r)],n?5:7))}return t},look:{gloss:.8,rim:S9},room:8,seas:[`pirate`],draw:function(e,{x:t,y:n,z:r,frame:i,pose:a,put:o}){let s=e.a===1,c=1-J(.5,3,r),l=.85+.15*m9(i.time*23+e.id);a.glow=s?2.6*l:.7,a.r=s?3.4:1,a.g=s?.9:1,a.b=s?.5:1,x9.set(-u9(e.vy,f9(e.vx,e.vz)),u9(e.vx,-e.vz),0),o(g9.compose(v9.set(t,n,r),b9.setFromEuler(x9),y9.setScalar(1)));let u=(i,a,o,s)=>Z.add(t-e.vx*i/-e.vz,n-e.vy*i/-e.vz+l9(i),r-i,a,o,s*c);u(0,s?1.9:1.1,s?C9:S9,s?.75*l:.3);for(let e=1;e<=7;e++)u(e*(s?.95:.7),(s?1.05:.6)*(1-e*.1),S9,(s?.6:.22)*(1-e/8));if(!s||r>-3)return;let d=-r/(i.swim.me.speed-e.vz);for(let a=0;a<6;a++){let o=(a+i.time*5)%6/6;Z.add(t+e.vx*d*o,n+e.vy*d*o,r*(1-o),.34,C9,.85*J(0,.12,o)*(1-J(.8,1,o)))}}}},token:{key:{...dS,model:s9(0),draw:function(e,{x:t,y:n,z:r,frame:i,put:a}){let o=oS(e),s=sS(e)*(1-J(2.2,6,r))*1.12;s<=.02||(x9.set(0,.5*m9(i.time*1.7+e.id),.1*m9(i.time*1.3+e.id*2)),a(g9.compose(v9.set(t,n,r),b9.setFromEuler(x9),y9.setScalar(s)),`token:key${o}`),Z.add(t,n+.2,r-1.6,1.7*s,r9[o],.22+.1*X.gloom.value))}},...Object.fromEntries(uS.map(e=>[`key${e}`,{...dS,model:s9(e)}]))},gate:{lock:{...fS,model:c9(0),draw:function(e,{x:t,y:n,z:r,frame:i,put:a}){let o=oS(e),{puzzle:s}=i.swim,c=s?.name===`keys`&&s.over&&s.need===e.a&&r>-1.6;c&&!cS.has(e.id)&&(cS.size>8&&cS.clear(),cS.set(e.id,i.time));let l=c?J(0,.16,i.time-cS.get(e.id)):0,u=sS(e)*(1-J(2.2,6,r));u<=.02||(x9.set(0,.16*m9(i.time*1.1+e.id),.04*m9(i.time*1.5+e.id)+.12*l*m9(i.time*24)),a(g9.compose(v9.set(t,n+.08*m9(i.time*1.6+e.id),r),b9.setFromEuler(x9),y9.setScalar(u)),`gate:lock${o}`),a(_9.makeRotationY(-2.2*l).setPosition(-.6,.45+.42*l,0).premultiply(g9),`gate:shackle`),Z.add(t,n-.3,r-1.8,(2.3+2*l)*u,l?0xffd860:r9[o],.16+.1*X.gloom.value+.6*l))}},...Object.fromEntries(uS.map(e=>[`lock${e}`,{...fS,model:c9(e)}])),shackle:{...fS,model:function(e){let t=f4([[0,-.25,0],[0,.2,0],[.16,.62,0],[.6,.82,0],[1.04,.62,0],[1.2,.2,0],[1.2,-.12,0]]);return new l_().add(p4(t,()=>.145,S7,e>1.5?9:18,e>1.5?6:9,.15))}}}},{sin:mS,cos:hS,PI:gS}=Math,_S=gS*2,vS=-11.4,yS=0xff8a2a,bS=0x9ffff0,xS={nose:1,long:2,waves:0},SS=new B,CS=new B,wS=(e,t,n=!1,r={})=>new fs({uniforms:{...uv,...r},transparent:!0,depthWrite:!1,blending:n?2:1,vertexShader:`${fv}
    attribute vec4 aFace; attribute vec3 aMore;
    varying vec3 vAt, vMore; varying vec4 vHaze; varying float vPower, vEdge, vNear;
    void main() {
      vAt = position; vMore = aMore; vPower = aFace.w; vEdge = 1.0;
      mat4 m = modelMatrix * instanceMatrix;
      vec3 p = position;
      vec4 wp;
      ${e}
      vHaze = seaHaze(wp.xyz);
      vHaze.a = sqrt(vHaze.a);
      vNear = length(cameraPosition - wp.xyz);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,fragmentShader:`${fv}
    varying vec3 vAt, vMore; varying vec4 vHaze; varying float vPower, vEdge, vNear;
    void main() { ${t} }`}),TS=e=>{let t=e.pos.length/3;return new l_().add({...e,col:Array(t*3).fill(1),glow:Array(t).fill(0)})};function ES(e,t){let n=[],r=[],i=[];for(let i=0;i<=t;i++)for(let a=0;a<=e;a++){let o=a/e*_S;n.push(mS(o),i/t,hS(o)),r.push(mS(o),0,hS(o))}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=n*(e+1)+t,a=r+e+1;i.push(r,r+1,a,a,r+1,a+1)}return TS({pos:n,nor:r,idx:i})}var eC=()=>TS({pos:[-1,-1,0,1,-1,0,1,1,0,-1,1,0],nor:[0,0,1,0,0,1,0,0,1,0,0,1],idx:[0,1,2,0,2,3]}),tC=()=>wS(`
    float up = position.y * max(aMore.y, step(aFace.w, 0.45)), storm = smoothstep(0.42, 0.75, aFace.w);
    float swell = mix(0.72, 1.0, smoothstep(0.0, 0.9, up)) * (1.0 + 0.10 * storm * sin(up * 17.0 - uTime * 21.0 + position.x * 2.0) + 0.06 * storm * sin(up * 41.0 - uTime * 33.0 + position.z * 5.0));
    // Under the surface it spreads like a mushroom.
    swell += 0.55 * storm * smoothstep(0.80, 0.93, up);
    p = vec3(position.x * swell, up, position.z * swell);
    wp = m * vec4(p, 1.0);
    vec3 n = normalize(vec3(position.x, 0.0, position.z));
    vEdge = abs(dot(n, normalize(cameraPosition - wp.xyz)));
    vAt = vec3(atan(position.x, position.z), up, storm);`,`
    float storm = vAt.z, a = vAt.x, y = vAt.y * 11.8;
    // The storm: tongues that race upward, white in the middle, deep orange at the edge.
    vec2 q = vec2(a * 0.32, y * 0.055 - uTime * 0.95);
    float body = texture2D(uTile, q).g * 0.65 + texture2D(uTile, q * 2.3 + vec2(uTime * 0.08, uTime * -0.5)).g * 0.5;
    float hot = clamp((body - 0.56) * 2.6 + vEdge * 0.95 - 0.12, 0.0, 1.0);
    vec3 c = mix(vec3(0.62, 0.05, 0.005), vec3(1.0, 0.30, 0.03), smoothstep(0.0, 0.55, hot));
    c = mix(c, vec3(1.0, 0.80, 0.42), smoothstep(0.55, 1.0, hot));
    float full = smoothstep(0.02, 0.38, vEdge + body * 0.22 - 0.08) * storm;
    // The sign: rising bubbles with a warm rim, in lanes around the pipe.
    vec2 cell = vec2(a * 1.4324, y * 0.8 - uTime * (3.2 + 2.0 * storm));
    float lane = floor(cell.x); cell.y += fract(sin(lane * 12.9) * 43.7) * 7.0;
    float seed = fract(sin(dot(vec2(lane, floor(cell.y)), vec2(12.9, 78.2))) * 437.5), size = 0.2 + 0.26 * seed;
    float r = length((fract(cell) - 0.5) * vec2(1.0, 1.0) * vec2(1.0, 0.95)) / size;
    float ball = smoothstep(1.0, 0.86, r) * (0.28 + 0.72 * smoothstep(0.45, 0.95, r)) * step(0.3, seed);
    float sign = ball * smoothstep(0.02, 0.3, vPower) * (1.0 - storm) * smoothstep(0.1, 0.4, vEdge);
    vec3 rim = mix(vec3(1.0, 0.45, 0.12), vec3(1.0, 0.86, 0.6), smoothstep(0.6, 1.0, r));
    float alpha = max(full * 0.94, sign * 0.95) * smoothstep(1.2, 4.0, vNear) * vMore.z;
    if (alpha < 0.01) discard;
    vec3 light = mix(rim * 1.1, c * 1.05, step(sign, full));
    gl_FragColor = vec4(finish(mix(vHaze.rgb, light, vHaze.a)), alpha);`),nC=()=>wS(`
    p.x += 0.06 * sin(uTime * 1.3 + position.y * 3.0 + instanceMatrix[3].z);
    wp = m * vec4(p, 1.0);
    vAt = vec3(position.x, position.y * 0.5 + 0.5, instanceMatrix[3].x + aMore.z);`,`
    float x = vAt.x, y = vAt.y * 10.0, side = 1.0 - smoothstep(0.55, 1.0, abs(x)), ends = smoothstep(0.0, 0.12, vAt.y) * smoothstep(1.0, 0.86, vAt.y);
    float flow = uTime * vPower * 0.62;
    // Warm water shimmers in long soft threads.
    float thread = texture2D(uTile, vec2(x * 0.30 + vAt.z * 0.13, y * 0.02 - flow * 0.045)).g, veil = smoothstep(0.35, 0.8, thread) * 0.22;
    // Arrows: rows that are bent upward in the middle.
    float row = y + abs(x) * 1.7 - flow + vMore.z * 1.3, wave = fract(row / 3.4), arrow = smoothstep(0.0, 0.10, wave) * smoothstep(0.34, 0.12, wave) * smoothstep(0.84, 0.6, abs(x));
    vec2 cell = vec2(x * 7.0 + 0.5 * floor(row * 1.6), row * 1.6), inside = fract(cell) - 0.5;
    float bead = smoothstep(0.46, 0.3, length(inside)) * (0.45 + 0.55 * smoothstep(0.1, 0.4, length(inside)));
    float light = (veil + arrow * (0.22 + 0.75 * bead)) * side * ends * smoothstep(1.5, 6.0, vNear);
    gl_FragColor = vec4(mix(vec3(0.16, 0.72, 0.66), vec3(0.72, 1.0, 0.92), arrow * bead) * light * 0.8 * vHaze.a, 1.0);`,!0),rC=6.2,iC=11.5,aC=[-13.2,-6.6,0,6.6,13.2],oC=e=>`
    float at = (instanceMatrix * vec4(transformed, 1.0)).y, down = ${e};
    at = min(at - down * 13.0 * smoothstep(0.7, 4.2, (modelMatrix * instanceMatrix[3]).z), 0.35);
    transformed.y = (at - instanceMatrix[3].y) / instanceMatrix[1][1];`,sC=e=>ny({...e,mask:`glow`,glow:.8,gloss:.4,fade:!0,clear:!0,rim:8014504,color:0xa898b0,vertex:{bend:oC(`sign(instanceMatrix[1][1])`)}}),cC=()=>ny({vertexColors:!0,glow:1.3,gloss:.3,fade:!0,clear:!0,rim:0xffa040,vertex:{pars:`attribute vec4 aFace;`,bend:`${oC(`-sign(instanceMatrix[1][1])`)} vGlowBoost = aFace.w;`}}),lC=Array.from({length:15},(e,t)=>{let n=t*2.39996,r=Math.sqrt((t+.5)/15)*.86;return[hS(n)*r,mS(n)*r*.9,mS(t*4.1)*.55,.74+.2*mS(t*2.7)]}),uC=()=>wS(`
    // A flat picture that always looks at the eye.
    float size = length(m[0].xyz);
    wp = m[3];
    vAt = vec3(position.xy, m[3].x * 0.31 + m[3].y * 0.17);
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    wp.xyz += (right * position.x + up * position.y) * size;
    vEdge = clamp(wp.y / 12.0 + 1.0, 0.0, 1.0);`,`
    float r = length(vAt.xy), a = uTime * 0.05 + vMore.z;
    vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * vAt.xy;
    float puff = texture2D(uTile, q * 0.17 + vAt.z).g * 0.7 + texture2D(uTile, q * 0.41 - vAt.z + uTime * 0.01).g * 0.3;
    float cover = smoothstep(1.0, 0.55, r + (puff - 0.5) * 0.7) * smoothstep(2.0, 7.0, vNear);
    if (cover < 0.01) discard;
    // Dull and dark, with a soft pale rim where the light from above falls on it.
    vec3 c = mix(vec3(0.030, 0.018, 0.045), vec3(0.13, 0.10, 0.15), smoothstep(0.3, 0.85, puff + vAt.y * 0.30)) + uLightTop * 0.12 * smoothstep(-0.2, 0.9, vAt.y) * vEdge;
    gl_FragColor = vec4(finish(mix(vHaze.rgb, c, vHaze.a)), cover * 0.96);`),dC={build:{nose:.55,long:1.4,waves:.8,stiff:.1,fin:[.22,-.07],eye:[.142,.06,.345],look:a_([.74,.06,.66])},half:[.33,.42,.54],file:[`volcano-ember`],late:!0,model:function(e){let t=new l_,n=K(3351598),r=K(0xd8300c),i=K(0xffc04a),a=e>1.5?8:12;t.add(m4([0,0,-.52],[0,0,1],[[.05,0],[.12,.14],[.28,.4],[.33,.62],[.26,.84],[.1,1.02],[0,1.05]],e=>e===3?[...r,.7]:n,a));let o=(e,n,a)=>t.add(d4({front:f4([[e[0],e[1],e[2]+a],[n[0],(e[1]+n[1])/2,(e[2]+n[2])/2+a],n]),back:f4([[e[0],e[1],e[2]-a],[n[0],(e[1]+n[1])/2,(e[2]+n[2])/2-a*.4],n]),across:[1,0,0],thick:.05,color:e=>e>.5?i:r,u:4,v:6}),[0,0,0,-.3]);for(let[e,t]of[[.2,.2],[.02,.3],[-.16,.2]])o([0,.26,e],[0,.28+t,e-.16],.07);return o([0,0,-.5],[0,.3,-.95],.06),o([0,0,-.5],[0,-.28,-.92],.06),t},look:{mask:`glow`,glow:1.5,gloss:.35,rim:0xff5a24},light:[1,.8],room:24,halo:{size:1.5,color:0xff6a1e},seas:[`volcano`,`candy`]},fC=e=>[`volcano-rocks`,e],pC={seas:[`volcano`],build:xS},mC={fish:{ember:dC},hazard:{geyser:{...pC,half:[1,1,1],model:function(){let e=new l_,t=K(2892336),n=K(9072760),r=K(0xff5a1c),i=K(0xffb04a);for(let i=0;i<11;i++){let a=i/11*_S+.2,o=.86+i%2*.2,s=.62+.34*mS(i*2.3)+i%3*.2,c=.25;e.add(m4([mS(a)*o,-.5,hS(a)*o],a_([mS(a)*.12,1,hS(a)*.12]),[[c,0],[c,.5+s*.9],[c,.5+s*.9],[c*.86,.56+s*.9],[0,.56+s*.9]],e=>e>2?n:e>0?t:r,6))}return e.add(y4([0,.12,0],[0,1,0],.72,.12,i,1,14)),e.add(m4([0,-.4,0],[0,1,0],[[1.55,0],[1.2,.36],[.72,.58],[.66,.5]],e=>e<2?t:[...r,.8],14)),e},look:{gloss:.4,rim:0xff6a2a},room:16,draw:function(e,t){let{pose:n}=t,r=e.a,i=J(.42,.75,r),a=t.y+e.hy+1.4-vS,o=1-J(1,5,t.z);if(n.glow=.45+1.4*r+(r>.02?.25*mS(t.frame.time*22):0),n.spin=0,t.put(SS.makeScale(e.hx,e.hx*.95,Math.max(e.hx,1.2)).setPosition(t.x,vS,t.z)),Z.add(t.x,-10.5,t.z,e.hx*(1.1+r),yS,(.22+.7*r)*o),!(r<.02)&&(n.glow=r,n.puff=J(.4,.85,r),n.spin=1-J(.5+e.hx,2.5+e.hx,t.z),t.put(SS.makeScale(e.hx*1.04,a,e.hx*1.04).setPosition(t.x,-11.200000000000001,t.z),`hazard:geyserJet`),i)){for(let n=0;n<3;n++)Z.add(t.x,-9.4+n*3.8,t.z,e.hx*2.6,yS,.3*i*o);Tv.add(t.x,-6,t.z,13,yS,3.2*i)}}},geyserJet:{...pC,half:[1,1,1],model:e=>ES(e>1.5?12:20,e>1.5?8:16),skin:tC,room:16},heatStream:{...pC,half:[1,1,1],model:eC,skin:nC,room:24,draw:function(e,t){let{pose:n}=t;n.glow=e.b;for(let r=0;r<3;r++)n.spin=r,t.put(SS.makeScale(e.hx,e.hy+.3,1).setPosition(t.x,t.y-.2,t.z+(r-1)*e.hz*.66));for(let n of[-.6,0,.6])Z.add(t.x,-11,t.z+n*e.hz,e.hx*.9,bS,.24);Tv.add(t.x,-9.4,t.z,9,bS,.9)}},rock:{...pC,half:[1,1,1],file:fC(`bomb`),look:{mask:`glow`,glow:1.25,gloss:.4,rim:0xff6a2a},light:[1,1],room:12,draw:function(e,t){let{time:n}=t.frame,r=.5+.5*mS(n*9+e.id);Object.assign(t.pose,{glow:.85+.35*r,g:.3,b:.22}),SS.makeRotationY(e.a*.6+e.id).premultiply(CS.makeRotationX(e.a*1.3)).premultiply(CS.makeScale(e.hx*1.04,e.hx*1.04,e.hx*1.04)).setPosition(t.x,t.y,t.z),t.put(SS);let i=1-J(1,4,t.z);Z.add(t.x,t.y,t.z-e.hx,e.hx*2.5,0xff6a1e,(.36+.1*r)*i);for(let r=0;r<6;r++){let a=(n*1.1+r/6+e.id*.37)%1,o=t.y+e.hx*.7+3.4*a;o<-.3&&Z.add(t.x+.35*mS(r*2.6+n*2)*(.4+a),o,t.z,.26+.42*a,r%2?0xffd0b0:0xd8e8f0,.42*(1-a)*i)}}},crust:{...pC,half:[10,5.4,1.2],file:fC(`palisade`),skin:sC,light:[1,1],room:40,draw:function(e,t){let{pose:n}=t,{time:r}=t.frame,i=e.mood===`warn`?.25+.25*mS(r*9):0,a=1-J(.2,2,t.z);for(let o of[-1,1]){let s=e.a+o*e.b;for(let[r,i]of aC.entries())n.glow=1,SS.makeRotationY((r%2?1:-1)*gS/2).premultiply(CS.makeScale(6.75/rC,1,e.hz*2/1.6)).premultiply(CS.makeScale(1,-o,o>0?-1:1)).setPosition(i,s+o*iC,t.z),t.put(SS);n.glow=1.05+.15*mS(r*3)+i,t.put(SS.makeRotationZ(o>0?0:gS).setPosition(0,s,t.z),`hazard:crustLip`);for(let n=-3;n<=3;n++)Z.add(n*3.1,s+o*.2,t.z+e.hz,1.5,yS,(.3+i*.4)*a)}Tv.add(0,e.a,t.z+1,9,yS,1.6)}},crustLip:{...pC,half:[1,1,1],model:function(e){let t=new l_,n=K(0xff5a10),r=K(0xffa03c),i=e>1.5?40:90,a=e=>.1*mS(e*1.9)+.07*mS(e*4.7+1);t.add(p4(e=>[-16+32*e,.14+a(-16+32*e),.95],e=>.27+.08*mS(e*97),(e,t)=>t>.2&&t<.6?r:n,i,6,1)),t.add(p4(e=>[-16+32*e,.16+a(-14+32*e),-.6],()=>.3,n,i>>1,5,.8));for(let i=0;i<17;i++){let a=-15+i*1.86+.5*mS(i*3.1),o=.55+.5*(.5+.5*mS(i*5.3));t.add(p4(e=>[a+.1*mS(e*4+i),.1+o*e*2.1,1.12-.05*e],e=>.17*(1-e)+.02,e=>e<.3?r:n,e>1.5?3:6,5,.9))}return t},skin:cC,room:8},smoke:{...pC,half:[1,1,1],model:eC,skin:uC,room:60,draw:function(e,t){let{time:n}=t.frame,{pose:r}=t;for(let[i,[a,o,s,c]]of lC.entries()){r.spin=i*1.7;let l=c*e.hy*(1+.06*mS(n*.7+i));t.put(SS.makeScale(l,l,l).setPosition(t.x+a*(e.hx-.8)+.2*mS(n*.4+i),t.y+o*(e.hy-.6)+.15*mS(n*.5+i*2),t.z+s*e.hz))}}}}},{sin:hC,cos:gC,PI:_C}=Math,vC={nose:1,long:2,waves:0},yC=new B,bC=new B,xC=0xff2a1c,SC=0xc4f6ff,CC=()=>new l_().add({pos:[-1,-1,0,1,-1,0,1,1,0,-1,1,0],nor:[0,0,1,0,0,1,0,0,1,0,0,1],col:Array(12).fill(1),glow:[1,1,1,1],idx:[0,1,2,0,2,3]}),wC=(e,t)=>new fs({uniforms:uv,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,vertexShader:`${fv}
    attribute vec4 aPose, aFace;
    varying vec2 vAt, vSize;
    varying vec4 vA;
    varying vec3 vTint;
    varying float vB, vLeft;
    void main() {
      vAt = position.xy;
      vA = aPose; vB = aFace.w; vTint = instanceColor;
      vSize = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
      vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0);
      // It fades when the swimmer has passed, and reaches as far through the haze as all that must be seen early.
      vLeft = sqrt(seaHaze(p.xyz).a) * (1.0 - smoothstep(0.4, 2.4, p.z));
      gl_Position = projectionMatrix * viewMatrix * p;
    }`,fragmentShader:`${fv}
    varying vec2 vAt, vSize;
    varying vec4 vA;
    varying vec3 vTint;
    varying float vB, vLeft;
    ${e}
    void main() {
      vec3 light = vec3(0.0);
      float cover = 0.0;
      ${t}
      cover = clamp(cover, 0.0, 1.0) * vLeft;
      gl_FragColor = vec4(finish(light) * vLeft, cover);
    }`}),TC=({pose:e})=>{e.phase=e.wave=e.jaw=e.flap=0},EC={build:vC,half:[1,1,1],model:CC,room:40,seas:[`robot`],skin:()=>wC(``,`
    float a = vA.x, y = abs(vAt.y), along = vAt.x * vSize.x, up = vAt.y * vSize.y, px = fwidth(up) + 0.004;
    float on = smoothstep(0.42, 0.95, a), sign = smoothstep(0.03, 0.3, a) * (1.0 - on);
    float end = smoothstep(vSize.x, vSize.x - 0.25, abs(along));
    // Off: two dotted lines mark the place, so nobody has to guess where the bar will be.
    float rim = smoothstep(0.035 + px, 0.0, abs(abs(up) - vSize.y + 0.05));
    float dots = smoothstep(0.1, 0.3, sin(along * 9.0));
    float guide = rim * dots * 0.42 * (1.0 - on);
    // The sign: one thin line in the middle that trembles, and a breath of red in the whole field.
    float thread = smoothstep(0.045 + px, 0.0, abs(up)) + 0.28 * exp(-up * up * 26.0);
    float warn = sign * thread * (0.85 + 0.15 * sin(uTime * 46.0));
    // On: a wall of light with bright edges exactly where it ends.
    float flow = 0.5 + 0.5 * sin(along * 1.7 - uTime * 21.0 + sin(up * 5.0 + vA.y) * 1.4), strand = pow(0.5 + 0.5 * cos(up * 9.666), 7.0);
    float edge = smoothstep(0.13 + px, 0.02, abs(abs(up) - vSize.y + 0.08));
    float full = on * (0.62 + 0.22 * flow + 0.75 * strand + 1.15 * edge) * smoothstep(1.0, 0.985, y);
    light = vec3(1.0, 0.045, 0.03) * (full * 0.86 + guide * 1.4 + warn * 1.5 + sign * 0.10) + vec3(1.0, 0.62, 0.42) * (on * (0.34 * strand * strand + 0.5 * edge) + warn * 0.7);
    light *= end;
    cover = end * (on * 0.80 * smoothstep(1.0, 0.985, y) + guide * 0.7 + warn * 0.8 + sign * 0.12);`)},ew={build:vC,half:[1,1,1],model:CC,room:8,seas:[`robot`],skin:()=>wC(``,`
    float r = length(vAt), px = fwidth(r) + 0.004, w = fract(-atan(vAt.y, vAt.x) * vA.x / 1.5707963);
    float disc = smoothstep(1.0, 1.0 - px, r) * smoothstep(0.14, 0.3, r);
    float trail = exp(-w * 4.2) * (0.16 + 0.84 * r * r) * (0.86 + 0.14 * sin(r * 60.0));
    float rim = smoothstep(0.022 + px, 0.008, abs(r - 0.975)) * (0.35 + 0.65 * exp(-w * 2.5));
    light = vec3(1.0, 0.05, 0.035) * (disc * trail * 0.95 + rim * 1.2 + disc * 0.03) + vec3(1.0, 0.6, 0.4) * rim * trail * 0.6;
    cover = disc * (trail * 0.72 + 0.05) + rim * 0.7;`)},tw=11.4,nw={mask:`glow`,glow:2.1,gloss:1,rim:6961752},rw=(e,t,n={})=>({build:vC,half:[1,1,1],file:[`robot-works`,e],light:[1,1],look:nw,room:t,seas:[`robot`],...n}),iw={build:{...vC,sink:14},look:{...nw,fade:!0}},aw=[1361128,0xffa81c,0xff3226,0x9a5cff].map(K),ow=K(0xd8f6ff),sw=4,cw={build:vC,half:[1,1,1],model:CC,room:28,skin:()=>wC(`
    float ring(vec2 p) { return length(p) - 0.80; }
    float tri(vec2 p) { p.y += 0.16; const float k = 1.7320508; p.x = abs(p.x) - 0.78; p.y += 0.78 / k; if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0; p.x -= clamp(p.x, -1.56, 0.0); return -length(p) * sign(p.y) - 0.10; }
    float sq(vec2 p) { vec2 d = abs(p) - 0.60; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 0.10; }
    float star(vec2 p) {
      const vec2 k1 = vec2(0.809016994, -0.587785252), k2 = vec2(-0.809016994, -0.587785252);
      p.x = abs(p.x); p -= 2.0 * max(dot(k1, p), 0.0) * k1; p -= 2.0 * max(dot(k2, p), 0.0) * k2; p.x = abs(p.x); p.y -= 0.86;
      vec2 ba = 0.5 * vec2(-k1.y, k1.x) - vec2(0.0, 1.0); float h = clamp(dot(p, ba) / dot(ba, ba), 0.0, 0.86);
      return length(p - ba * h) * sign(p.y * ba.x - p.x * ba.y) - 0.09;
    }
    float ask(vec2 p) {
      vec2 q = p - vec2(0.0, 0.32);
      float bow = abs(length(q) - 0.40), a = atan(q.x, q.y);
      if (a < -1.45 || (a > 2.6)) bow = min(length(q - 0.40 * vec2(-0.993, 0.12)), length(q - 0.40 * vec2(0.515, -0.857)));
      vec2 s = p - vec2(0.03, -0.10); s.y -= clamp(s.y, -0.20, 0.06); s.x -= clamp(s.x, -0.03, 0.10) * step(0.0, s.y);
      return min(min(bow, length(s)) - 0.115, length(p - vec2(0.03, -0.66)) - 0.15);
    }
    float shape(vec2 p, float which) { return which < 0.5 ? ring(p) : which < 1.5 ? tri(p) : which < 2.5 ? sq(p) : which < 3.5 ? star(p) : ask(p); }
  `,`
    vec2 at = vAt * vSize;
    float door = vA.z, lit = vA.y, px;
    if (door > 0.5) {
      // A curtain of light in the frame, with the symbol large in its middle.
      px = fwidth(at.x) + 0.002;
      float d = shape((at - vec2(0.0, 0.5)) / 1.55, vA.x) * 1.55, side = min(vSize.x - abs(at.x), vSize.y - abs(at.y));
      float inside = smoothstep(px, -px, d), line = smoothstep(0.10 + px, 0.04, abs(d)), halo = exp(-max(d, 0.0) * 2.6);
      float frame = smoothstep(0.16, 0.05, side), rain = 0.5 + 0.5 * sin(at.y * 7.0 + uTime * 3.0);
      light = vTint * lit * (0.62 * inside + 0.18 * halo + 0.9 * frame + 0.03 + 0.05 * rain) + vec3(0.9, 0.97, 1.0) * min(lit, 1.2) * (0.75 * line * smoothstep(-0.10, -0.02, d) + 0.18 * frame * frame);
      cover = 0.30 + 0.66 * inside + 0.30 * halo + 0.75 * frame + line;
    } else {
      px = fwidth(at.x) / vSize.x + 0.004;
      // A round glass. The symbol sleeps in it as a dim shape until its turn.
      float r = length(vAt), d = shape(vAt / 0.74, vA.x) * 0.74, glass = smoothstep(1.0, 0.97, r);
      float inside = smoothstep(px, -px, d), halo = exp(-max(d, 0.0) * 5.0);
      light = vec3(0.006, 0.012, 0.035) * glass + vTint * (inside * (0.16 + 0.85 * lit) + halo * lit * 0.35 * glass) + vec3(1.0) * lit * (0.05 * inside + 0.45 * smoothstep(0.035 + px, 0.01, abs(d)));
      light += vec3(0.35, 0.6, 0.7) * smoothstep(0.10, 0.0, abs(r - 0.88)) * smoothstep(0.2, 0.9, vAt.y) * 0.35 * glass;
      cover = glass;
    }`)},lw=(e,t)=>{e.pose.r=t[0],e.pose.g=t[1],e.pose.b=t[2]},uw=[1,1,1],dw=e=>1-J(1.5,5,e);function fw(e,t,n,r,i){let a=1+.16*Math.exp(-e.moodT*5)*(r>.5),o=e.hx/.65*.96*dw(t.z)*a,s=Math.max(.03,Math.abs(gC(i*_C)));o<=.02||(TC(t),lw(t,uw),t.pose.glow=1,t.put(yC.makeScale(o,o,o).setPosition(t.x,t.y,t.z),`token:light`),lw(t,n===sw?ow:aw[n]),t.pose.phase=n,t.pose.wave=r,t.pose.jaw=0,t.put(yC.makeScale(.76*o*s,.76*o,o).setPosition(t.x,t.y,t.z+.1*o),`token:glyph`),r>.3&&t.z<2&&Z.add(t.x,t.y,t.z+.4,1.9*o,pw[n],.28*r))}var pw=[1361128,0xffa81c,0xff3226,0x9a5cff,0xd8f6ff],mw=(e,t)=>fw(e,t,sw,.75+.25*hC(t.frame.time*4),0),hw={gloss:.95,rim:4876472},gw={hazard:{laser:rw(`emitter`,40,{draw:function(e,t){let n=e.hx>e.hy,r=n?e.hx:e.hy,i=n?e.hy:e.hx,a=i/1.3,o=J(.45,.9,e.a),s=t.frame.time,c=r>9?1:.55;TC(t),t.pose.glow=.5+.5*J(.02,.3,e.a)+1.1*o;for(let e of[-1,1])n?yC.makeTranslation(t.x+e*r,t.y,t.z):yC.makeRotationZ(-e*_C/2).setPosition(t.x,e<0?t.y-r:Math.min(t.y+r,-.5),t.z),n&&e>0?t.put(yC.makeScale(c,a,1).setPosition(t.x+r,t.y,t.z),`hazard:emitterBack`):t.put(yC.multiply(bC.makeScale(c,a,1)));t.pose.phase=e.a,t.pose.wave=e.id*1.7;for(let a of[-e.hz,e.hz])n?yC.makeScale(r,i,1):yC.makeRotationZ(_C/2).multiply(bC.makeScale(r,i,1)),t.put(yC.setPosition(t.x,t.y,t.z+a),`hazard:beam`);if(t.z>2)return;let l=n?Math.round(r/2.6):3,u=X.gloom.value;for(let e=-l;e<=l;e++){let a=e/(l+.5)*r,c=n?t.x+a:t.x,d=n?t.y:t.y+a;o>0&&Z.add(c,d,t.z+.5,i*2,xC,o*(.16+.12*u)*(.9+.1*hC(s*30+e)))}o>0&&Tv.add(t.x,t.y,t.z,11,xC,2.2*o)}}),emitterBack:rw(`emitterBack`,20),beam:EC,rotor:rw(`rotor`,8,{draw:function(e,t){let n=e.a+e.b*t.frame.lead,r=e.hx/4.3,i=.5+.5*hC(t.frame.time*5.2);if(TC(t),t.pose.glow=1.15+.35*i,t.put(yC.makeRotationZ(n).multiply(bC.makeScale(r,r,1)).setPosition(t.x,t.y,t.z)),t.pose.phase=Math.sign(e.b||1),t.put(yC.makeRotationZ(n).multiply(bC.makeScale(4.34*r,4.34*r,1)).setPosition(t.x,t.y,t.z-.12),`hazard:sweep`),t.z>2)return;let a=X.gloom.value;for(let e=0;e<4;e++){let i=n+e*_C/2;Z.add(t.x+gC(i)*3.95*r,t.y+hC(i)*3.95*r,t.z+.3,.75,xC,.35+.3*a)}Z.add(t.x,t.y,t.z+.9,1.3,xC,.3+.25*a),Tv.add(t.x,t.y,t.z+1,9,xC,.8*a)}}),sweep:ew,slider:rw(`door`,5,{...iw,draw:function(e,t){let n=e.a,r=e.hy/5.4,i=e.hz/.8;t.pose.glow=1+.25*hC(t.frame.time*5.2),t.put(yC.makeScale(1,r,i).setPosition(n+e.b,t.y,t.z)),t.put(yC.makeScale(1,r,i).setPosition(n-e.b,t.y,t.z),`hazard:doorLeft`);for(let e of[-1,1])t.put(yC.makeScale(1,r,i).setPosition(e*tw,t.y,t.z),`hazard:post`);if(t.z>2)return;let a=X.gloom.value;for(let i of[-1,1])for(let o=0;o<5;o++)Z.add(n+i*(e.b-.05),t.y+(o-2)*2.2*r,t.z+e.hz,1.05,SC,.16+.3*a);Tv.add(n,t.y,t.z+1.5,10,SC,.9*a)}}),doorLeft:rw(`doorLeft`,5,iw),post:rw(`post`,10,iw)},token:{light:{build:vC,half:[.65,.65,.3],model:function(e){let t=new l_,n=K(9150376),r=K(0xcfdcdc),i=K(2897992),a=K(0xb4714a);t.add(m4([0,0,-.22],[0,0,1],[[0,0],[.62,.02],[.86,.12],[.86,.12],[.88,.34],[.88,.34],[.8,.42],[.8,.42],[.74,.3]],e=>e<3?i:e<5?n:r,e>1.5?16:30));for(let e of[-1,1])t.add(x4([e*.93,0,-.05],[.08,.17,.12],.04,a));for(let n=0;n<6&&e<1.5;n++){let e=n*_C/3+.52;t.add(x4([gC(e)*.84,hC(e)*.84,.18],[.035,.035,.03],.02,i))}return t.add(x4([0,.95,-.05],[.1,.12,.1],.04,n)),t},look:hw,room:14,draw:function(e,t){let n=+(e.mood===`warn`);fw(e,t,e.a&3,n?1+.7*Math.exp(-e.moodT*4):.04,n?1-J(0,.22,e.moodT):0)}},question:{build:vC,half:[.65,.65,.3],model:CC,room:1,draw:mw},glyph:cw},gate:{door:{build:vC,half:[2.4,4.6,.4],model:function(e){let t=new l_,n=K(9150376),r=K(0xc8d6d8),i=K(3358799),a=K(0xb4714a),o=K(0xe8fbff);for(let a of[-1,1]){t.add(x4([a*2.22,0,0],[.18,4.3,.3],.07,n)),t.add(x4([a*2.22,-4.25,0],[.32,.36,.44],.09,i)),t.add(x4([a*1.98,4.18,0],[.42,.4,.42],.12,r));for(let e of[-2.2,.2,2.6])t.add(x4([a*2.22,e,0],[.24,.14,.36],.05,r));if(e<1.5)for(let e of[-3.2,-1,1.4,3.4])t.add(x4([a*2.22,e,.31],[.06,.32,.025],.02,o,.8))}return t.add(x4([0,4.32,0],[1.7,.22,.34],.08,n)),t.add(x4([0,-4.5,0],[2.1,.1,.34],.05,i)),t.add(S4([0,4.32,.36],[0,0,1],.26,.07,a,e>1.5?10:18,6)),t},look:hw,room:6,draw:function(e,t){let{puzzle:n}=t.frame.swim,r=dw(t.z),i=n?.name===`pattern`&&t.z>-2.5?n:null;if(r<=.02)return;let a=+(Math.abs(t.frame.x-t.x)<2.65),o=i?.over?+(i.need===e.a):-1,s=o===1?1.8:o===0?.22:.85+.3*a*J(-34,-20,t.z);t.pose.tilt=q(t.pose.tilt||.6,s,1-Math.exp(-7*t.frame.dt)),TC(t),lw(t,uw),t.pose.glow=t.pose.tilt,t.put(yC.makeScale(e.hx/2.4*r,e.hy/4.6*r,r).setPosition(t.x,t.y,t.z)),lw(t,aw[e.a&3]),t.pose.phase=e.a&3,t.pose.wave=t.pose.tilt,t.pose.jaw=1,t.put(yC.makeScale(2.02*(e.hx/2.4)*r,4.12*(e.hy/4.6)*r,1).setPosition(t.x,t.y-.1,t.z),`token:glyph`),t.z<2&&(Z.add(t.x,t.y+.4,t.z,3.4*r,pw[e.a&3],.07*t.pose.tilt),Tv.add(t.x,t.y,t.z,8,pw[e.a&3],.8*t.pose.tilt*X.gloom.value))}}}},_w=e=>`
${fv}${pv}
attribute float aGlow;
attribute vec4 aRig, aPose, aFace;
varying vec3 vP, vEye, vN, vV, vLight, vKey, vTaste, vPaint;
varying vec4 vHaze;
varying float vSolid, vSelf, vNear;
varying vec4 vPose;
void main() {
  vec3 p = position, n = normal;
  mat4 m = modelMatrix * instanceMatrix;
  vPose = aPose; vPaint = color; vSolid = aGlow; vSelf = aFace.w;
  ${e}
  vec4 wp = m * vec4(p, 1.0);
  #ifdef SMALL
    // What has passed shrinks away, as with toy({ clear }).
    wp.xyz = mix(wp.xyz, m[3].xyz, smoothstep(0.7, 3.0, m[3].z));
  #endif
  mat3 turn = mat3(m);
  vN = turn * (n / vec3(dot(turn[0], turn[0]), dot(turn[1], turn[1]), dot(turn[2], turn[2])));
  vP = p;
  vEye = inverse(turn) * (cameraPosition - m[3].xyz);
  vV = cameraPosition - wp.xyz;
  vNear = smoothstep(1.2, 2.8, length(vV));
  vHaze = seaHaze(wp.xyz);
  // As for all that the player must see early: the haze takes only part of it.
  vHaze.a = sqrt(max(vHaze.a, 0.0));
  float sun = sunAt(wp.xyz);
  vLight = mix(uLightLow, uLightTop, 0.7) + glowAt(wp.xyz, vec3(0.0, 1.0, 0.0));
  vKey = uLightKey * sun;
  vTaste = instanceColor;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,vw=`
${fv}
varying vec3 vP, vEye, vN, vV, vLight, vKey, vTaste, vPaint;
varying vec4 vHaze;
varying float vSolid, vSelf, vNear;
varying vec4 vPose;
float grainOf() { return fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))); }
`;function yw(e,t){return new fs({uniforms:{...uv},vertexColors:!0,defines:{SMALL:1,...t&&{FRUIT:1}},vertexShader:_w(`
      // It never stands still: a slow shiver runs up through it. aPose: beat, strength.
      float shake = aPose.y * smoothstep(-1.3, 1.2, p.y);
      p.x += shake * sin(uTime * 5.3 + aPose.x + p.y * 1.7);
      p.z += shake * 0.7 * cos(uTime * 4.6 + aPose.x + p.y * 1.4);`),fragmentShader:`${vw}
    const vec3 HALF = vec3(${e.map(e=>e.toFixed(3)).join(`, `)});
    void main() {
      if (vNear < 0.999 && vNear < grainOf()) discard;
      vec3 n = normalize(vN), v = normalize(vV), d = normalize(vP - vEye);
      float face = clamp(dot(n, v), 0.0, 1.0), edge = pow(1.0 - face, 3.0);
      float key = clamp((dot(n, uKeyDir) + 0.2) / 1.2, 0.0, 1.0);
      vec3 all = vLight + vKey * 0.5, c;
      vec3 r = reflect(-v, n);
      float window = smoothstep(0.35, 0.95, r.y) * (0.10 + 0.7 * edge), spot = pow(max(dot(n, normalize(v + uKeyDir)), 0.0), 70.0);
      if (vSolid > 0.5) c = vPaint * (vLight + vKey * key) + vPaint * 0.12 * vSelf;
      else {
        // The way of the look through it, as through an egg of the same size.
        vec3 q = vP / HALF, e = d / HALF;
        float through = clamp(-2.0 * dot(q, e) / dot(e, e), 0.0, 2.6);
        vec3 keep = exp(-through * (1.04 - vTaste) * 2.1);
        vec3 bent = normalize(refract(-v, n, 0.78) + vec3(0.0, 0.12, 0.0));
        c = waterColor(bent) * keep * 1.1;
        // Light that wandered into it and comes out again, most where the sun leaves it.
        float out_ = pow(max(dot(-v, uKeyDir) * 0.5 + 0.5, 0.0), 2.0);
        // It gathers in the upper half, the foot and the thick middle stay deep and dark.
        float high = clamp(q.y * 0.5 + 0.5, 0.0, 1.0);
        c += (vTaste * 0.55 + vTaste * vTaste * 0.6) * all * (0.10 + 0.55 * high * high + 0.75 * key + 0.55 * out_) * (1.0 - exp(-through * 1.3)) * mix(1.0, 0.6, face * (1.0 - high));
        // A soft light lives in its middle and wakes up in the dark.
        float core = exp(-dot(q.xy, q.xy) * 1.6) * face;
        c += (vTaste * 0.8 + vTaste.gbr * 0.08) * vSelf * (0.10 + 0.62 * uGloom) * (0.25 + core);
        #ifdef FRUIT
        for (int i = 0; i < 11; i++) {
          float k = float(i), big = i < 5 ? 1.0 : 0.0;
          vec3 at = vec3(sin(k * 2.4 + 0.6) * (0.52 + 0.1 * big), -0.72 + fract(k * 0.618 + 0.2) * 1.35 - big * 0.1, cos(k * 2.4 + 0.6) * 0.5 + 0.1);
          at.y += 0.05 * sin(uTime * 1.3 + k);
          float R = big > 0.5 ? 0.25 - 0.015 * k : 0.055 + 0.02 * fract(k * 0.37);
          vec3 o = vP - at;
          float b = dot(o, d), h = b * b - dot(o, o) + R * R;
          if (h <= 0.0 || b > 0.0) continue;
          float far = -b - sqrt(h);
          vec3 m = (o + d * far) / R;
          vec3 veil = exp(-max(far, 0.0) * (1.05 - vTaste) * 0.8);
          float up = m.y * 0.5 + 0.5, rim = pow(1.0 - abs(dot(m, d)), 2.0), soft = smoothstep(0.0, 0.10 * R * R, h);
          // A cherry, a slice of orange, a green grape, and bubbles that catch the light.
          vec3 body = i == 1 || i == 3 ? vec3(1.0, 0.62, 0.05) : vec3(0.75, 0.01, 0.04);
          if (i == 1 || i == 3) body *= 0.75 + 0.45 * step(0.12, abs(fract(atan(m.y, m.x) * 1.273) - 0.5));
          vec3 thing = big > 0.5 ? body * (all * (0.35 + 0.85 * up) + 0.12 * vSelf + 0.3 * uGloom) + 0.35 * all * pow(max(dot(reflect(d, m), vec3(0.4, 0.8, 0.45)), 0.0), 24.0) : c * 1.15 + (0.5 + vTaste * 0.6) * (rim * 0.9 + pow(max(m.y, 0.0), 6.0)) * (all + 0.3);
          c = mix(c, thing * mix(veil, vec3(1.0), 0.25), soft * (big > 0.5 ? 0.92 : 0.85));
        }
        #endif
        c += (vTaste * 0.55 + 0.45) * edge * (vLight * 0.8 + vKey * max(dot(n, uKeyDir) + 0.4, 0.0) * 0.6 + uGloom * 0.18 * vSelf);
      }
      c += window * uLightTop * 1.3 + spot * (vKey * 1.6 + 0.35);
      gl_FragColor = vec4(finish(mix(vHaze.rgb, c, vHaze.a)), 1.0);
    }`})}var bw=()=>new fs({uniforms:{...uv},vertexColors:!0,transparent:!0,depthWrite:!1,side:1,vertexShader:_w(`vPaint = vec3(length(m[0].xyz), length(m[1].xyz), length(m[2].xyz));`),fragmentShader:`${vw}
  void main() {
    vec3 d = normalize(vP - vEye);
    float b = dot(vEye, d), beat = vPose.x * 6.28;
    // Slow lumps push the border in and out: it is heavy and flows.
    vec3 m = vEye - d * b;
    float lump = sin(m.x * 3.1 + uTime * 0.5 + beat) * sin(m.y * 2.7 - uTime * 0.4 + beat * 2.0) + 0.6 * sin(m.y * 5.3 + m.x * 4.1 + uTime * 0.6 + beat);
    float h = b * b - dot(vEye, vEye) + 0.86 + 0.085 * lump;
    if (h <= 0.0) discard;
    float s = sqrt(h), from = max(-b - s, 0.0), to = max(-b + s, from), metre = length(d * vPaint), real = (to - from) * metre;
    vec3 q = vEye + d * from, w0 = vEye * vPaint, w = d * vPaint;
    // The threads: upright lines in metres. The nearest point of the look to each one, and only between the two skins.
    float dark = 0.0, spark = 0.0;
    for (int i = 0; i < 9; i++) {
      float k = float(i), a = k * 2.4 + beat, r = 0.62 * sqrt((k + 0.4) / 9.0);
      vec2 at = vec2(cos(a), sin(a)) * r * vPaint.xz;
      float t = clamp(dot(at - w0.xz, w.xz) / max(dot(w.xz, w.xz), 1e-4), from, to), y = w0.y + w.y * t;
      at += 0.16 * vec2(sin(y * 1.3 + uTime * 0.5 + k), cos(y * 1.1 + uTime * 0.4 + k * 2.0));
      // It sways, so its nearest point has moved a little too.
      t = clamp(dot(at - w0.xz, w.xz) / max(dot(w.xz, w.xz), 1e-4), from, to);
      float side = length(w0.xz + w.xz * t - at), half_ = vPaint.y * sqrt(max(0.72 - r * r, 0.0)), low = -half_ * (0.45 + 0.35 * fract(k * 0.618)) - 0.25 * sin(uTime * 0.35 + k), top = half_ * (0.5 + 0.4 * fract(k * 0.37));
      // Thin above, heavier below, with one drop at its end.
      float thick = mix(0.14, 0.06, clamp((y - low) / (top - low), 0.0, 1.0)), line = smoothstep(thick, thick * 0.35, side) * smoothstep(low, low + 0.15, y) * smoothstep(top, top - 0.7, y);
      float drop = length(vec2(side, y - low)), ball = smoothstep(0.23, 0.15, drop);
      // The deeper it lies, the more amber lies in front of it.
      float seen = exp(-(t - from) * metre * 0.09) * smoothstep(0.0, 0.05, t - from) * smoothstep(0.0, 0.05, to - t);
      dark = max(dark, max(line, ball) * seen);
      spark = max(spark, smoothstep(0.10, 0.02, length(vec2(side, y - low - 0.07))) * seen);
    }
    float thickness = 1.0 - exp(-real * 0.42), outside = smoothstep(0.0, 0.3, from);
    // The skin: round like the ball, with folds that sink slowly.
    vec3 n = normalize(q / vPaint + 0.10 * vec3(sin(q.y * 6.0 + uTime * 0.7 + beat), sin(q.x * 5.0 - uTime * 0.5), sin(q.y * 4.0 + q.x * 3.0)) / vPaint.x), v = -normalize(d * vPaint);
    float face = clamp(dot(n, v), 0.0, 1.0), edge = pow(1.0 - face, 3.0);
    vec3 all = vLight + vKey * 0.6 + 0.12 + 0.25 * uGloom;
    // It stays amber in the berry light of the deep.
    all = mix(all, vec3(dot(all, vec3(0.3333))), 0.75 * uGloom);
    vec3 pale = vec3(0.95, 0.36, 0.02), amber = vec3(0.62, 0.13, 0.003), deep = vec3(0.20, 0.026, 0.001);
    vec3 c = mix(pale, amber, smoothstep(0.1, 0.75, thickness));
    // Light falls in from above and gathers low on the far side, as in a glass of honey.
    c = mix(c, deep, smoothstep(0.5, -0.9, q.y) * 0.62 * thickness) + pale * 0.35 * smoothstep(0.1, 0.9, -n.y) * face * face;
    c = mix(c, vec3(0.055, 0.007, 0.001), dark * 0.94) + pale * spark * 0.9;
    c *= all * 0.8;
    vec3 r = reflect(-v, n), up = normalize(v + uKeyDir);
    float gloss = pow(max(dot(n, up), 0.0), 90.0) * 1.6 + smoothstep(0.55, 0.95, r.y) * (0.16 + 0.6 * edge);
    c += outside * (gloss * (vLight + vKey * 0.7 + 0.15) * vec3(1.0, 0.93, 0.78) + edge * 0.35 * uLightTop);
    float a = clamp(0.30 + 0.72 * thickness + dark * 0.3 + gloss * outside, 0.0, 0.95) * mix(thickness * 0.8, 1.0, outside) * smoothstep(0.0, 0.05, h);
    gl_FragColor = vec4(finish(mix(vHaze.rgb, c, vHaze.a)), a * smoothstep(0.0, 0.35, vHaze.a));
  }`}),xw=()=>new fs({uniforms:{...uv},vertexColors:!0,transparent:!0,depthWrite:!1,vertexShader:_w(`
    float power = aPose.x, awake = smoothstep(0.42, 0.85, power);
    if (aGlow > 0.5) {
      // Few small ones as a sign, a crowd when it lifts.
      float pace = mix(0.22, 0.62, awake) * (0.75 + 0.5 * aRig.z), go = fract(uTime * pace + aRig.z * 7.0 + aPose.y);
      float there = smoothstep(aRig.z * 0.94, aRig.z * 0.94 + 0.06, mix(0.10, 1.0, awake) * step(0.02, power)) * smoothstep(0.0, 0.06, go) * smoothstep(1.0, 0.92, go);
      float a = aRig.y + uTime * 0.6, wide = aRig.x * (0.45 + 0.5 * go);
      vec3 at = vec3(cos(a) * wide, go, sin(a) * wide);
      vec3 mid = (m * vec4(at, 1.0)).xyz;
      float size = aRig.w * there * (0.7 + 0.6 * go);
      vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
      vPaint = vec3(position.xy, 1.0);
      m = mat4(1.0);
      p = mid + (right * position.x + up * position.y) * size;
      n = vec3(0.0, 0.0, 1.0);
    } else {
      float y = p.y;
      p.xz *= (0.42 + 0.58 * sqrt(y)) * mix(0.75, 1.0, awake) * (1.0 + 0.05 * sin(uTime * 9.0 - y * 14.0 + aPose.y * 5.0));
      p.y *= mix(0.5, 1.0, awake);
      vPaint = vec3(aRig.x, y, 0.0);
    }`),fragmentShader:`${vw}
  void main() {
    vec3 all = vLight + vKey * 0.6, white = vec3(0.90, 1.0, 0.96), mint = vec3(0.16, 0.92, 0.66);
    float awake = smoothstep(0.42, 0.85, vPose.x), a; vec3 c;
    if (vPaint.z > 0.5) {
      float r = dot(vPaint.xy, vPaint.xy);
      if (r > 1.0) discard;
      float rim = smoothstep(0.45, 0.95, r), shine = smoothstep(0.10, 0.0, dot(vPaint.xy - vec2(-0.32, 0.38), vPaint.xy - vec2(-0.32, 0.38)));
      c = mix(mint, white, max(rim, shine)) * (all + 0.25 + 0.35 * uGloom);
      a = max(0.16 + 0.70 * rim, shine) * smoothstep(1.0, 0.92, r);
    } else {
      vec3 n = normalize(vN), v = normalize(vV);
      float face = abs(dot(n, v)), y = vPaint.y;
      // Two sheets of foam rush up at their own speed.
      float one = texture2D(uTile, vec2(vPaint.x * 2.0, y * 0.55 - uTime * 0.55)).g, two = texture2D(uTile, vec2(vPaint.x * 3.0 + 0.4, y * 0.9 - uTime * 0.85)).g;
      float foam = smoothstep(0.42, 0.72, one * 0.55 + two * 0.5 + 0.10 * y);
      c = mix(mint, white, 0.12 + 0.88 * foam) * (all * 1.15 + 0.2 + 0.30 * uGloom);
      a = awake * pow(face, 1.1) * (0.42 + 0.55 * foam) * smoothstep(0.0, 0.05, y) * smoothstep(1.0, 0.86, y);
    }
    gl_FragColor = vec4(finish(mix(vHaze.rgb, c, vHaze.a)), a * vNear);
  }`}),Sw=()=>new fs({uniforms:{...uv},vertexColors:!0,transparent:!0,depthWrite:!1,defines:{SMALL:1},vertexShader:_w(``),fragmentShader:`${vw}
  void main() {
    vec3 n = normalize(vN), v = normalize(vV), r = reflect(-v, n);
    float edge = 1.0 - clamp(dot(n, v), 0.0, 1.0), rim = edge * edge;
    float window = smoothstep(0.55, 0.9, r.y) * smoothstep(0.9, 0.2, abs(r.x)), spot = pow(max(dot(n, normalize(v + uKeyDir)), 0.0), 90.0);
    vec3 c = vPaint * vTaste * (vLight + vKey * 0.4 + 0.15 + 0.35 * uGloom) + (window * 0.5 + spot * 1.5) * (uLightTop + vKey);
    float a = clamp(mix(0.10, 0.55, vSolid) + 0.75 * rim + window * 0.25 + spot, 0.0, 0.95);
    gl_FragColor = vec4(finish(mix(vHaze.rgb, c, vHaze.a)), a * vNear);
  }`});function Cw(e,t,n){let r=new Uint8Array(e*t*4),i=new Uint8Array(e*t*4),a=new Float32Array(e*t);for(let i=0;i<t;i++)for(let t=0;t<e;t++){let o=i*e+t,s=n(t,i);for(let e=0;e<4;e++)r[o*4+e]=Math.min(Math.max(s[e],0),1)*255;a[o]=s[4]}for(let n=0;n<t;n++)for(let r=0;r<e;r++){let o=(n,r)=>a[(r+t)%t*e+(n+e)%e],s=(o(r-1,n)-o(r+1,n))/2,c=(o(r,n+1)-o(r,n-1))/2,l=Math.hypot(s,c,1);i.set([s/l*127+128,c/l*127+128,127/l+128,255],(n*e+r)*4)}let s=(n,r)=>{let i=new rc(n,e,t,A,h);return i.colorSpace=r,i.wrapS=i.wrapT=o,i.magFilter=f,i.minFilter=m,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i};return{map:s(r,ht),relief:s(i,``)}}var{sin:ww,cos:Tw,PI:Ew,hypot:eT,floor:tT,abs:nT,max:rT,min:iT}=Math,aT=new B,oT=new R,sT=new R,cT=new on,lT=new gi,uT=(e,t,n,r,i,a=i,o=i,s=0,c=0,l)=>e.put(aT.compose(oT.set(t,n,r),cT.setFromEuler(lT.set(0,c,s)),sT.set(i,a,o)),l),dT=e=>e.mood===`gone`?rT(0,1+3*e.moodT-40*e.moodT*e.moodT):1,fT=(e,[t,n,r])=>{e.pose.r=t,e.pose.g=n,e.pose.b=r},pT={nose:1,long:2,waves:0},mT=K(0xe8124e),hT=K(0xfd08c),gT=K(0xff8a14),_T=K(9059568),vT=[1,1,1],yT=[mT,gT,hT,_T],bT=[hT,mT,gT,_T],xT=[1630362,0xff2a64,0xff9a2a,0x9a58ff],ST=e=>new l_().add(u4({u:e>1.5?8:12,v:20,round:!0,color:vT,at:(e,t)=>{let n=t*Ew*2,r=e*Ew;return[ww(r)*Tw(n),-Tw(r),ww(r)*ww(n)]}})),CT=-11.5,wT=13,TT=()=>Cw(256,320,(e,t)=>{if(t>=288)return ww(e/256*Ew*4+(t-288)/32*Ew*2)>0?[.76,.04,.1,.6,1]:[1,.95,.9,.6,0];if(t>=256)return[1,1,1,.7,0];let n=(e-127.5)/128,r=(t-127.5)/128,i=eT(n,r),a=ww(Math.atan2(r,n)*5+11*i**.8),o=J(0,.22,nT(a)),s=J(-.05,.05,a),c=J(.8,.92,i),l=.94+.06*ww(e*.9)*ww(t*1.1),u=[.98+-.26*s,.9+-.89*s,.84+-.72*s].map(e=>e*(.35+.65*o)*(1-.35*c)*l);return[u[0],u[1],u[2],1,5*Math.sqrt(nT(a))+2*s]}),ET=(e,t,n)=>ny({vertexColors:!0,glow:1,...n,vertex:{pars:`attribute vec4 aRig, aPose, aFace;
${e}`,bend:`${t}
vGlowBoost = aFace.w;`}}),eE=()=>ET(`
  #define uv (aRig.x > 1.5 ? vec2(0.5, 0.85) : aRig.x > 0.5 ? vec2(aRig.y - position.y * 0.55, 0.95) : vec2(position.x / 2.5 + 0.5, (position.y / 2.5 + 0.5) * 0.8))
`,``,{...TT(),gloss:1.3,rim:0xff3a3a,clear:!1,fade:!0}),tE=10,nE=5.4,rE=-7.2,iE=1.4,aE=2.1,oE=()=>{let e=w2(21),t=Array.from({length:170},()=>[e()*256,e()*256,1+3.2*e()*e()]);return Cw(256,256,(e,n)=>{let r=e/256*3%1,i=n/256*3%1,a=iT(r,1-r,i,1-i),o=J(.11,.21,a),s=J(.09,.13,a)*(1-J(.13,.17,a)),c=0;for(let[r,i,a]of t){let t=nT(e-r),o=nT(n-i),s=eT(iT(t,256-t),iT(o,256-o));s<a&&(c=rT(c,1-s/a))}let l=.5+.25*ww(e*.0491+2*ww(n*.0491))+.15*ww(n*.0982+e*.0491),u=1-(o*.3+c*.3+l*.18)+s*.22;return[.95*u,.66*u**1.35,.33*u**1.7,.35+.4*s,-9*o-3*c]})},sE=()=>ET(`
  uniform float uSink;
  #define uv (aRig.w > 0.5 ? vec2(0.02, 0.02) : transformed.xy / 2.4)
`,`
  vec2 mid = aPose.xy;
  // Near the hole the rings are round, farther out they turn into the wall.
  transformed.xy = mix(mid + aRig.xy * ${aE.toFixed(1)}, transformed.xy, aRig.z);
  transformed.y -= uSink * smoothstep(0.7, 4.2, (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).z);
`,{...oE(),gloss:.35,rim:9067056,fade:!0,uniforms:{uSink:{value:13}}}),cE=[[[0,0]],[[-.27,.22],[.27,-.22]],[[-.36,.3],[0,0],[.36,-.3]],[[-.29,.26],[.29,.26],[-.29,-.26],[.29,-.26]]],lE=()=>new l_().add(m4([0,0,0],[0,0,1],[[1,0],[.86,.35],[.5,.58],[0,.66]],()=>[1,1,1,1],12)),uE=()=>new l_().add(S4([0,0,0],[0,0,1],1,.22,[1,1,1],14,6,1,.55)),dE={seas:[`candy`]},fE=[1,1,1],pE={hazard:{jelly:{...dE,build:pT,half:fE,model:function(e){let t=e>1.5?24:48,n=[[0,-1.28,0],[.8,-1.3,0],[1.3,-1.24,.4],[1.46,-1.02,1],[1.43,-.6,1],[1.3,-.12,1],[1.2,.06,.8],[1.06,.14,.8],[1.03,.4,1],[.93,.78,1],[.76,1.02,.7],[.45,1.17,.2],[0,1.2,0]],r=e>1.5?12:24,i=n.length-1,a=e=>{let t=iT(e,1)*i,r=iT(tT(t),i-1),a=t-r,o=n[r],s=n[r+1],c=a*a*(3-2*a)*.35+a*.65;return[o[0]+(s[0]-o[0])*c,o[1]+(s[1]-o[1])*c,o[2]+(s[2]-o[2])*c]},o=new l_().add(u4({u:r,v:t,round:!0,color:vT,at:(e,t)=>{let[n,r,i]=a(e),o=t*Ew*2,s=n*(1-i*.13*(1-nT(ww(o*8/2))**.7));return[Tw(o)*s,r,ww(o)*s]}})),s=K(0xfff0dc),c=K(0xffb0bc);return o.add(u4({u:7,v:e>1.5?8:16,round:!0,color:(e,t)=>[...tT(t*8+e*2)%4?s:c,1],at:(e,t)=>{let n=t*Ew*2,r=.62*rT(1-e*e,0)**.6*(1+.12*Tw(n*6+e*5));return[Tw(n)*r,1.06+.34*e,ww(n)*r]}})),o.add(m4([.04,1.36,0],[0,1,0],[[0,0],[.17,.05],[.24,.18],[.19,.33],[0,.4]],()=>[...K(0xd00a20),1],e>1.5?6:12)),o},skin:()=>yw([1.45,1.35,1.45],!0),draw:function(e,t){let{pose:n,frame:r}=t,i=e.hx/1.5,a=e.id%4,o=e.mood===`gone`||e.a>.32?e.a:0,s=.1*ww(r.time*3.1+e.id)*.5+o*.42*Tw((1-e.a)*26);n.phase=e.id*1.7,n.wave=.03+.1*o,n.glow=1+o,fT(t,yT[a]),uT(t,t.x,t.y,t.z,i*(1+s*.6),i*(1-s),i*(1+s*.6),.07*ww(r.time*1.3+e.id),e.id+r.time*.15);let c=X.gloom.value;c>.1&&Z.add(t.x,t.y,t.z,2.5*i,[0xff2a64,0xff9a2a,1630362,0x9a58ff][a],.26*c)},room:10},syrup:{...dE,build:pT,half:fE,model:ST,skin:bw,draw:function(e,t){t.pose.phase=e.id*.37%1,uT(t,t.x,t.y,t.z,e.hx*1.12,e.hy*1.14,e.hz*1.06),t.pose.glow=.4+.5*X.gloom.value,X.gloom.value>.1&&Z.add(t.x,t.y,t.z,e.hx*1.5,0xffa020,.22*X.gloom.value)},room:6},fizz:{...dE,build:pT,half:fE,model:function(){let e=new l_,t=w2(5);e.add(u4({u:6,v:18,round:!0,color:vT,at:(e,t)=>{let n=t*Ew*2;return[Tw(n),e,ww(n)]}}),(e,t,n)=>[Math.atan2(n,e)/(Ew*2)+.5,0,0,0]);for(let n=0;n<64;n++){let r={pos:[-1,-1,0,1,-1,0,1,1,0,-1,1,0],nor:[0,0,1,0,0,1,0,0,1,0,0,1],col:Array(12).fill(1),glow:[1,1,1,1],idx:[0,1,2,0,2,3]};e.add(r,[Math.sqrt(t()),t()*Ew*2,(n+t())/64,.1+.2*t()*t()])}return e},skin:xw,draw:function(e,t){let{pose:n}=t;n.phase=e.a,n.wave=e.id*.31%1,uT(t,t.x,-10.75,t.z,e.hx,10.8,iT(e.hz,2.4)),n.glow=.5+1.3*e.a;let r=e.hx/1.8;uT(t,t.x,CT,t.z,r,r,r,0,0,`hazard:fizz.vent`);let i=X.gloom.value;Z.add(t.x,-10.2,t.z,1.6+1.6*e.a,5963720,(.1+.3*i)*(.3+e.a)),e.a>.45&&Z.add(t.x,-5,t.z,4,5963720,.22*i*e.a)},room:12},"fizz.vent":{...dE,build:pT,half:fE,model:function(){let e=new l_,t=K(4858902),n=K(2941092),r=K(0xf4fff8);e.add(m4([0,0,0],[0,1,0],[[1.55,-.6],[1.35,.15],[1.02,.62],[.8,.78]],e=>e<2?t:K(9062954),18)),e.add(S4([0,.8,0],[0,1,0],.74,.17,e=>[...tT(e*16)%2?n:r,.35],32,8));for(let t=0;t<11;t++){let i=t*.571+.2,a=.2+.11*(t*7%3);e.add(m4([Tw(i)*1.38,-.12,ww(i)*1.38],[0,1,0],[[a*.8,0],[a,a*.6],[a*.7,a*1.4],[0,a*1.7]],()=>[...t%3?n:r,.25],9))}return e},room:12,look:{gloss:.8,rim:4245664}},lollipop:{...dE,build:pT,half:fE,model:function(e){let t=new l_,n=K(0xffffff),r=K(0xc00820),i=K(0xffd8d0),a=w2(9),o=e>1.5?24:40;t.add(m4([0,0,0],[0,0,1],[[0,.3,0],[.6,.29,0],[1,.24,0],[1.16,.12,0],[1.2,0,0],[1.16,-.12,0],[1,-.24,0],[0,-.3,0]].map(e=>[e[0],e[1]]).reverse(),()=>[...n,.22],o));for(let e=0;e<wT;e++){let n=e/wT*Ew*2+(a()-.5)*.16,o=.4+.22*a();t.add(v4([Tw(n)*1.08,ww(n)*1.08,(a()-.5)*.12],[Tw(n+.3),ww(n+.3),(a()-.5)*.3],o,.21,r,4,i,.9),[2,0,0,0])}return t.add(p4(e=>[0,-1.1-e*8.6,0],()=>.17,n,6,8),(e,t,n)=>[1,(Math.atan2(n,e)/(Ew*2)+1)%1,0,0]),t},skin:eE,draw:function(e,t){let{frame:n,pose:r}=t,i=e.b/1.4;r.glow=1+.6*(e.mood===`warn`)+.25*ww(n.time*3+e.id),uT(t,t.x,e.a,t.z,i,i,i,0,.16*ww(n.time*.9+e.id)),Z.add(t.x,e.a,t.z-.3,2.3*i,0xff2030,.1+.32*X.gloom.value)},room:24},wafer:{...dE,build:pT,half:fE,model:function(e){let t=new l_,n=[],r=e>1.5?1.7:.9,i=(e,t,i,a)=>{let o=Math.ceil(eT(i-e,a-t)/r);for(let r=0;r<o;r++)n.push([e+(i-e)*r/o,t+(a-t)*r/o])};i(-10,nE,-10,rE),i(-10,rE,tE,rE),i(tE,rE,tE,nE),i(tE,nE,-10,nE);let a=K(0xffffff),o=K(9062946),s=K(0xfff0dc),c=K(0xe02a58),l=K(0xffd68a),u=(e,t,n=0)=>[0,e,t,n,-1,0,1],d=[u(-1.4,o),u(-.86,o),u(-.86,c,.25),u(-.42,c,.25),u(-.42,o),u(.12,o),u(.12,s,.3),u(.62,s,.3),u(.62,o),u(1.16,l,.2),[.03,iE,l,.5,-.5,.8,1],[.055,iE,o,0,0,1,0],[.16,iE,a,0,0,1,0],[.55,iE,a,0,0,1,0],[.93,iE,a,0,0,1,0],[1,1.2999999999999998,o,0,.6,.7,0],[1,-1.4,o,0,1,0,1]],f=n.length,p={pos:[],nor:[],col:[],glow:[],idx:[]},m=[];for(let[e,t,r,i,a,o,s]of d)for(let c=0;c<=f;c++){let[l,u]=n[c%f],d=Math.atan2(u/6.3,l/tE),h=Tw(d),g=ww(d),_=e===1?nT(l)>=9.99?[Math.sign(l),0]:[0,Math.sign(u)]:[h,g];p.pos.push(l,u,t),p.nor.push(_[0]*a,_[1]*a,o),p.col.push(...r),p.glow.push(i);let v=1+.035*nT(ww(c*2.7+t))+.05*(c%5==0);m.push([h*v,g*v,e,s])}for(let e=0;e<d.length-1;e++)if(d[e][0]!==d[e+1][0]||d[e][1]!==d[e+1][1])for(let t=0;t<f;t++){let n=e*(f+1)+t,r=n+f+1;p.idx.push(n,r,n+1,r,r+1,n+1)}let h=0;return t.add(p,()=>m[h++])},skin:sE,draw:function(e,t){let{pose:n}=t,r=X.gloom.value;n.phase=e.a-t.x,n.wave=e.b-t.y,n.glow=1,uT(t,t.x,t.y,t.z,1,1,1);for(let n=0;n<6;n++){let i=n/6*Ew*2+.5;Z.add(e.a+Tw(i)*2.3,e.b+ww(i)*2.3,t.z+iE+.1,.75,0xffc060,.22+.5*r)}},room:4}},token:{gum:{build:pT,half:fE,model:function(e){let t=.55,n=(e,t)=>Math.sign(e)*nT(e)**+t;return new l_().add(u4({u:e>1.5?8:12,v:e>1.5?12:20,round:!0,color:vT,at:(e,r)=>{let i=r*Ew*2,a=(e-.5)*Ew;return[n(Tw(a),t)*n(Tw(i),t)*.78,n(ww(a),t)*.7,n(Tw(a),t)*n(ww(i),t)*.46]}}))},skin:()=>yw([.78,.7,.46],!1),draw:function(e,t){let n=b1(e.a,1,4)-1,r=e.hx/.65*dT(e),{time:i}=t.frame,a=.08*ww(i*1.6+e.id);if(!(r<.02)){fT(t,bT[n]),t.pose.phase=e.id,t.pose.wave=.012,t.pose.glow=1.3,uT(t,t.x,t.y,t.z,r,r,r,a),fT(t,vT),t.pose.glow=.9;for(let[e,i]of cE[n])uT(t,t.x+(e*Tw(a)-i*ww(a))*r,t.y+(i*Tw(a)+e*ww(a))*r,t.z+.42*r,.155*r,.155*r,.155*r,0,0,`token:gum.dot`);Z.add(t.x,t.y,t.z-.2,1.5*r,xT[n],.12+.35*X.gloom.value)}},room:16},"gum.dot":{build:pT,half:fE,model:lE,look:{gloss:.6},room:48}},gate:{jar:{build:pT,half:fE,model:function(){let e=K(9049152),t=K(0xd8fff4),n=[[0,-1.22],[.95,-1.22],[1.22,-1.08],[1.3,-.8],[1.3,.55],[1.18,.86],[.94,1],[.94,1.12]],r=m4([0,0,0],[0,1,0],n.map(([e,t])=>[e*.88,t*.94-.02]),()=>[...e,1],20);for(let e=2;e<r.pos.length;e+=3)r.pos[e]=iT(r.pos[e],.1);return new l_().add(r).add(m4([0,0,0],[0,1,0],n,()=>t,24))},skin:Sw,draw:function(e,t){let{pose:n,frame:r}=t,{puzzle:i}=r.swim,a=i?.name===`sum`&&i.need===e.a;a&&i.value>n.spin&&(n.jaw=1),a&&(n.spin=rT(i.value,0));let o=n.spin>=e.a,s=a&&i.over&&!o;n.jaw=Y(n.jaw,0,5,r.dt),n.puff=Y(n.puff,+!!o,6,r.dt),n.flap=Y(n.flap,+!!s,3,r.dt);let c=t.y+.1*ww(r.time*1.7)-5*n.flap*n.flap,l=.05*ww(r.time*1.3)+.9*n.flap+.06*n.jaw*ww(r.time*40),u=1.25*(1+.1*n.jaw),d=Tw(l),f=ww(l),p=(e,n,r,i,a,o=0)=>uT(t,t.x+(e*d-n*f)*u,c+(n*d+e*f)*u,t.z+r*u,i*u,i*u,i*u,l+o,0,a);fT(t,s?[.55,.5,.6]:vT),n.glow=1;let m=b1(e.a,0,10),h=m>5?2:1,g=Math.ceil(m/h);for(let e=0;e<m;e++){let r=tT(e/g),i=r===h-1?m-g*r:g,a=(e-g*r-(i-1)/2)*.45,s=-.08+(h>1?.27-r*.54:0);e<n.spin?(fT(t,K(o?0xffc648:5963704)),n.glow=1+n.jaw,p(a,s,.35,.18,`gate:jar.dot`),Z.add(t.x+a*u,c+s*u,t.z+.6*u,.4,o?0xffc040:3866544,.22)):(fT(t,vT),n.glow=1,p(a,s,.35,.17,`gate:jar.socket`))}fT(t,vT),n.glow=1,p(1.5*n.puff,1.18-.9*n.puff,0,1,`gate:jar.lid`,-1.35*n.puff),p(0,0,0,1),o&&Z.add(t.x,c+1.2,t.z-.6,2.8,0xffc040,.22*n.puff)},room:3},"jar.dot":{build:pT,half:fE,model:lE,look:{gloss:1},room:30},"jar.socket":{build:pT,half:fE,model:uE,look:{gloss:.4},room:30},"jar.lid":{build:pT,half:fE,model:function(){let e=K(0xffb52e),t=K(0xffe6a0),n=1.06;return new l_().add(m4([0,0,0],[0,1,0],[[n,-.16],[n,.12],[n,.12],[.92,.2],[.92,.2],[.3,.26],[0,.27]],(n,r)=>n<2&&tT(r*24)%2?t:e,48)).add(m4([0,.24,0],[0,1,0],[[.12,0],[.17,.12],[.12,.24],[0,.27]],()=>t,10))},look:{gloss:1},room:3}}},mE={nose:1,long:2,waves:0},hE={...mE,jaw:[.05,-.54]},gE=(e,t,n,r,i=mE)=>({[e]:{build:i,half:t,room:n,file:[`treasure`,e],look:{rim:r,fade:!0},light:[e===`coin`?1:.1,1]}}),_E={coin:gE(`coin`,[.4,.4,.15],64,6965788),chest:{...gE(`chest`,[1.33,1.08,1],5,6965788,hE),big:{build:hE,half:[.82,.65,.56],room:4,file:[`chest-big`],look:{rim:9263906,fade:!0},light:[.24,1]}},heart:gE(`heart`,[.5,.5,.3],4,8007752)},vE=[1.62,-.12,2.75],yE=a_([.88,.02,.48]),bE=[1.45,-.75],xE=(e,t,n)=>t+.42-.2*Math.sin(n*.75-.6)+Math.max(-n-1.5,0)*.06,SE={hump:{build:{nose:5.7,long:12.6,waves:.55,vertical:!0,stiff:.1,fin:bE,eye:[1.53,-.1,2.8],look:a_([.9,.02,.42])},half:[1.9,1.75,6.4],model:function(e){let t=new l_,n=K(1781638),r=K(3499471),i=K(0xeaf6ff),a=K(0xa9c8ee),o=K(9434367),s=(e,t,o,s,c,l,u)=>{lx(u,r,1),lx(u,n,i_(.2,1.5,t+c*.5)),xE(e,t,o)<0&&(lx(u,i,1),lx(u,a,i_(-1,-1.9,t)*.5))},c=new ax().trunk([[5.7,.05,0,0],[4.9,.05,1.05,.62],[3.2,.05,1.7,1.3],[.8,.1,1.78,1.62],[-1.8,.15,1.12,1.2],[-4.2,.2,.42,.5],[-5.6,.2,.16,.2],[-6.1,.2,0,0]]).ball([0,-.72,2.7],[1.52,.98,2.95],{k:.5}).ball([0,.92,3.9],[.6,.35,1.3],{k:.6}).ball([0,1.45,-1.9],[.22,.42,.7],{k:.4,turn:[-.35,0,0]}).ball([1.5,.12,2.75],[.3,.32,.5],{k:.35,both:!0});t.add(c.skin({cell:[.36*e,.34*e,.42*e],paint:s,lines:[xE]}));let l=(e,t,n)=>c.touch([e*4,t*4+0,n],[0,-.1,n]).at;for(let e=0;e<5;e++){let n=-Math.PI/2+.16+e*.24;t.both(p4(t=>l(Math.cos(n),Math.sin(n),5-e*.12-t*(4.6-e*.35)),e=>.045*Math.sin(Math.PI*(.08+e*.84)),a,9,5))}let u=f4([[0,-.2,5.62],[.62,-.26,5.25],[1.1,-.34,4.5],[1.45,-.36,3.6],[1.6,-.5,2.9],[1.62,-.72,2.5]]);t.both(p4(e=>{let t=u(e);return c.touch([t[0]*3+.01,t[1],t[2]+(1-e)*(e<.2)],[0,t[1],Math.min(t[2],4.6)]).at},e=>.06*Math.sin(Math.PI*(.12+e*.8)),n,16,6));let d=w2(7);for(let e=0;e<44;e++){let e=4.6-d()*9,n=.05+d()*1.35,r=d(),i=c.touch([Math.cos(n)*4,.1+Math.sin(n)*4,e],[0,.1,e]);i.at[1]<xE(...i.at)+i.at[1]&&xE(...i.at)<.12||t.both(b4(i.at,i.out,.035+r*r*.085,o,.9))}let f=K(0xf3e6cf),p=K(0xffb6a0);for(let[e,n,r,i]of[[.5,.6,5.3,1],[.2,.75,5.2,.7],[.85,.35,5.05,.8],[.6,-.9,5.2,.9],[.3,-1.1,4.9,.7]]){let a=c.touch([e*3,n*3,r+1],[0,0,r-1.2]);t.both(v4([a.at[0]-a.out[0]*.05,a.at[1]-a.out[1]*.05,a.at[2]-a.out[2]*.05],a.out,.19*i,.16*i,f,7,p))}t.both(d4({front:f4([[1.3,-.75,2.5],[2.5,-1.15,2.05],[3.7,-1.55,1.2],[4.75,-1.8,-.2]]),back:f4([[1.25,-.8,1],[2.1,-1.12,.75],[3.4,-1.5,.05],[4.65,-1.82,-.55]]),across:[.3,1,0],thick:.2,u:11,v:12,color:(e,t)=>t<.5?e>.85?i:r:i}),e=>[0,i_(1.4,4.6,Math.abs(e)),0,0]),t.both(d4({front:f4([[0,.2,-5.3],[.9,.24,-5.55],[1.9,.3,-6.3],[2.55,.36,-7.2]]),back:f4([[0,.2,-6.5],[.7,.22,-6.62],[1.6,.28,-6.8],[2.5,.35,-7.35]]),across:[0,1,0],thick:.15,u:9,v:12,color:(e,t)=>t<.5?n:i})),t.both(h4({at:vE,r:.34,look:yE,white:0xf4fbff,iris:2840264,pupilSize:.25,irisSize:.38,glow:.35,detail:16}),[0,0,1,0]);let m=_4(vE,.34,yE,2772916,.38,1781638);return t.add(m,[0,0,2,0]).add(c_(m),[0,0,2,0]),t},file:[`whale-hump`],late:!0,light:[1,1],look:{mask:`glow`,glow:1.8,gloss:.48,rim:4163240},room:4}},CE=[h7,pS,mC,gw,pE],wE={fish:gx,shark:h5,whale:SE,boat:ix,hazard:{...Sx,...e5},pet:Cx,..._E,...x5};for(let e of CE)for(let[t,n]of Object.entries(e))wE[t]={...wE[t],...n};var TE=(e,t)=>!e.seas||e.seas.some(e=>t.includes(e)),EE={skin:0,hold:1,thorn:2,eye:3,lid:4,brow:5,side:6,tail:7,crown:8,prong:9,tooth:11,throat:12},eD={way:[0,-.2,.9798],shut:.12,open:.98,lip:.32,reach:2.3},tD={look:[.34,.04,.94]};function nD(e){let t=e.attributes.color,n=e.attributes.position;if(!t)return;let r=new Float32Array(t.count*4),i=new Float32Array(t.count);for(let e=0;e<t.count;e++){let a=Math.round(t.getX(e)*16),o=t.getY(e)*2,s=t.getZ(e)*2,c=t.getW(e)*2;r.set([a,n.getX(e)<0&&o>.05?-o:o,s,c],e*4);let l=Math.hypot(n.getX(e)-o,n.getY(e)-s,n.getZ(e)-c);i[e]=a===EE.throat?1:a===EE.thorn?.1+.5*J(.15,.4,l):a===EE.eye?.4:a>=EE.crown&&a<=EE.prong+1?.08+.5*J(.45,.75,l):.08}e.deleteAttribute(`color`),e.setAttribute(`aRig`,new ao(r,4)),e.setAttribute(`aGlow`,new ao(i,1))}var rD=e=>e.toFixed(4),iD=e=>`vec3(${e.map(rD).join(`, `)})`,aD=e=>`kind < ${rD(e+.5)}`,oD=`
attribute vec4 aRig; // kind, and the place where the part is fixed
uniform vec4 uSwell; // puff, mouth, thorns, flap
uniform vec4 uFace; // lid, brow, look x, look y
uniform vec4 uCrown; // where the crown flies, and its turn
uniform vec4 uMore; // swing, broken horns, light in the mouth, time
uniform float uWobble;
const vec3 MOUTH = ${iD(eD.way)};
vec3 aroundIt(vec3 v, vec3 axis, float a) { float c = cos(a), s = sin(a); return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c); }
/** How the last point of skinAt turned. */
vec3 turnAxis; float turnBy;
/** Where a point of the calm body goes. The mouth opens as a cone: lips keep their form, the face behind them makes room. */
vec3 skinAt(vec3 p, float soft) {
  float far = max(length(p), 1e-4), angle = acos(clamp(dot(p / far, MOUTH), -1.0, 1.0)), open = mix(${rD(eD.shut)}, ${rD(eD.open)}, uSwell.y), rim = open + ${rD(eD.lip-eD.shut)};
  float to = angle < ${rD(eD.shut)} ? angle * open / ${rD(eD.shut)} : angle < ${rD(eD.lip)} ? open + angle - ${rD(eD.shut)}
    : angle < ${rD(eD.reach)} ? rim + (angle - ${rD(eD.lip)}) * (${rD(eD.reach)} - rim) / ${rD(eD.reach-eD.lip)} : angle;
  turnAxis = cross(MOUTH, p); float size = length(turnAxis);
  turnAxis = size > 1e-4 ? turnAxis / size : vec3(1.0, 0.0, 0.0);
  turnBy = to - angle;
  p = aroundIt(p, turnAxis, turnBy);
  // Air makes it a ball. The way from the middle stays, only the distance changes. Lips stay thick.
  float skin = soft * smoothstep(${rD(eD.lip*.9)}, ${rD(eD.lip*1.7)}, angle);
  p *= mix(1.0, (1.0 + (far - 1.0) * 0.15) / far, uSwell.x * 0.94 * skin);
  // A bubble on the shut body: rings run over it as over a pudding.
  return p * (1.0 + soft * uWobble * 0.075 * sin(to * 9.0 - uMore.w * 30.0));
}`,sD=`{
  float kind = aRig.x;
  vec3 p = transformed, at = aRig.yzw, nn = objectNormal;
  float side = at.x < 0.0 ? -1.0 : 1.0;
  if (${aD(EE.skin)} || kind > ${rD(EE.throat-.5)}) {
    float soft = ${aD(EE.skin)} ? 1.0 : 0.0, angle = acos(clamp(dot(normalize(p), MOUTH), -1.0, 1.0));
    p = skinAt(p, soft);
    nn = aroundIt(nn, turnAxis, turnBy);
    nn = normalize(mix(nn, normalize(p), uSwell.x * 0.75 * soft * smoothstep(${rD(eD.lip)}, ${rD(eD.lip*2)}, angle)));
    nn -= cross(turnAxis, normalize(p)) * (soft * uWobble * 0.6 * cos((angle + turnBy) * 9.0 - uMore.w * 30.0));
    // The edge of the throat ends inside the lips, so that no water shows between them.
    if (soft < 0.5) { vGlowBoost = uMore.z; p = aroundIt(p, turnAxis, 0.07 * smoothstep(0.7, 0.95, length(p))); }
  } else {
    vec3 to = skinAt(at, 1.0), o = p - at;
    float tilt = turnBy;
    if (${aD(EE.hold)}) {}
    else if (${aD(EE.thorn)}) { o *= mix(0.22, 1.0, uSwell.z); vGlowBoost = 0.3 + 2.4 * uSwell.z; }
    else if (${aD(EE.eye)}) {
      tilt *= 0.3;
      o = aroundIt(aroundIt(o, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
      nn = aroundIt(aroundIt(nn, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
    } else if (${aD(EE.lid)}) {
      tilt *= 0.3;
      vec3 look = normalize(${iD(tD.look)} * vec3(side, 1.0, 1.0)), across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
      o = aroundIt(aroundIt(o, across, uFace.x), look, uFace.y * 0.5 * side);
      nn = aroundIt(aroundIt(nn, across, uFace.x), look, uFace.y * 0.5 * side);
    } else if (${aD(EE.brow)}) {
      tilt *= 0.4;
      o = aroundIt(o, vec3(0.0, 0.0, 1.0), uFace.y * 0.7 * side); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), uFace.y * 0.7 * side);
      o.y += 0.1 * max(-uFace.x, 0.0) - 0.05 * max(uFace.y, 0.0); o.z += 0.05;
    } else if (${aD(EE.side)}) { o = aroundIt(o, vec3(0.0, 0.0, 1.0), uSwell.w * side); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), uSwell.w * side); }
    else if (${aD(EE.tail)}) { float a = uMore.x * 1.5; o = aroundIt(o, vec3(0.0, 1.0, 0.0), a); nn = aroundIt(nn, vec3(0.0, 1.0, 0.0), a); o.x += 0.06 * sin(uMore.w * 9.0 - o.z * 5.0 + o.y * 3.0) * length(o); }
    else if (kind < ${rD(EE.tooth-.5)}) {
      // One horn of the crown breaks off after each lost stage and tumbles away.
      float gone = kind > ${rD(EE.crown+.5)} ? clamp(uMore.y - (kind - ${rD(EE.prong)}), 0.0, 1.0) : 0.0;
      if (gone > 0.0) { vec3 off = vec3(sign(kind - ${rD(EE.prong+.5)}), 0.8 - 1.6 * gone, 0.6); o = aroundIt(o, normalize(vec3(0.4, 0.2, 1.0)), gone * 7.0) * (1.0 - gone * gone) + off * gone * 1.6; }
      tilt *= 0.6;
      // It is hard, so it keeps its size while the skin below it swells.
      o *= mix(1.0, 0.6, uSwell.x);
      o = aroundIt(o, normalize(vec3(0.3, 0.1, 1.0)), uCrown.w) + uCrown.xyz;
      nn = aroundIt(nn, normalize(vec3(0.3, 0.1, 1.0)), uCrown.w);
    } else o *= 1.0 + 1.1 * uSwell.y;
    p = to + aroundIt(o, turnAxis, tilt); nn = aroundIt(nn, turnAxis, tilt);
  }
  // The tail end swings.
  float back = smoothstep(0.1, -1.5, p.z);
  p.x += uMore.x * back * back * 0.75;
  transformed = p; objectNormal = normalize(nn);
}`;function cD(){let e=new nr,t=new nr,n=new nr,r=new nr,i={value:0},a=ny({...y2(),glow:1,gloss:.9,rim:9062954,clear:!0,vertex:{pars:oD,bend:sD},uniforms:{uSwell:{value:e},uFace:{value:t},uCrown:{value:n},uMore:{value:r},uWobble:i}}),o=new ts(new go,a);o.frustumCulled=!1,o.visible=!1;let s=!1;return{mesh:o,swell:e,face:t,crown:n,more:r,wobble:i,color:a.uniforms.uColor.value,async load(){let{near:e,maps:t}=(await l2(`boss-puffer`)).part(`boss-puffer`);nD(e),o.geometry=e,a.uniforms.uMap.value=t.map,a.uniforms.uRelief.value=t.relief,s=!0},ready:()=>o.visible||=s&&xy(a),dispose(){a.dispose()}}}var{sin:lD,cos:uD}=Math,dD={lid:.22,brow:.1,flap:4},fD={arrive:{lid:.3,brow:.3,flap:5},idle:{lid:.3,brow:-.15,flap:4},puffUp:{lid:-.45,brow:.22,flap:15},spikes:{lid:.2,brow:.4,flap:9},gulp:{lid:-.6,brow:-.7,flap:8},inhale:{lid:.02,brow:-.35,flap:12},curl:{lid:.7,brow:.4,flap:20},roll:{lid:1,brow:.4,flap:2},back:{lid:-.1,brow:-.8,flap:9},dizzy:{lid:.3,brow:-.9,flap:2},leave:{lid:-.7,brow:-1,flap:24}},pD=e=>e<.36?Math.sin(Math.min(e/.36,1)*Math.PI)**.6:0,mD={lid:1,brow:-.9,flap:18},hD=i({createBosses:()=>_D}),gD=t8(`boss`,{puffer:function(){let e=new Cs,t=cD(),n=oy(),r=new sy(n,256,4),i=new wg(140),a=n4({nose:1,long:2,waves:0},{...y2(),vertexColors:!1,clear:!0,gloss:.7,rim:9062954}),o=null,s=null;e.name=`puffer`,e.add(t.mesh,r.mesh);let c=new B,l=new B,u=new gi(0,0,0,`YXZ`),d=new R,f=new R,p=r4(),m=null,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=0;function C(e,n){let{dt:r,time:i}=n,{act:a,data:o}=e,s=e.hurtT<.38,c=s?mD:fD[a]??dD,l=s?30:10,u=a===`idle`||a===`back`?Math.max(0,lD(i*1.9)-.985)*60:0;t.face.x=Y(t.face.x,Math.min(1,c.lid+u),l,r),t.face.y=Y(t.face.y,c.brow,l,r);let d=+(a===`dizzy`),f=d?.5*uD(i*8):b1((n.x-e.x)*.07,-.4,.4),p=d?.4*lD(i*8):b1((e.y-n.y)*.08,-.3,.3);t.face.z=Y(t.face.z,f,12,r),t.face.w=Y(t.face.w,p,12,r),t.swell.set(o[0]??0,(o[1]??0)*(1-pD(e.hurtT)),o[2]??0,.45*lD(i*c.flap)+(a===`curl`||a===`roll`?.9:0)),_=a===`roll`?0:.42*lD(i*(3+c.flap*.35)),v=Math.min(e.stage,v+r*.9),y=Y(y,J(1,3,e.missed??0),4,r);let m=(a===`inhale`?1.05+.2*lD(i*7)+.7*y:a===`gulp`?.75:a===`leave`?.6:.1)+2.2*Math.exp(-e.hurtT*9);t.more.set(_,v,m,i),t.wobble.value=o[6]??0;let h=Math.exp(-e.hurtT*11);t.color.setRGB(1+.7*h,1+.35*h,1+.5*h),x=a===`leave`?x+r:0;let g=a===`spikes`?.16*Math.exp(-e.actT*5):.1*h;t.crown.set(x*.5,x*1.6-x*x*.7+g,x*.4,x*5+.08*lD(i*3)-.3*h)}function w(e,n){let{time:r,reduced:i}=n,{act:a,actT:o,actLong:s}=e,l=e.data[0]??0,f=e.parts[0]?.r??1.7,p=a===`puffUp`&&!i?.07*J(.3,1,o/Math.max(s,.1)):0,m=e.x+(e.vx??0)*n.lead+p*lD(r*57),g=n.z-e.z-(e.vz??0)*n.lead-2.2*pD(e.hurtT*.6),_=e.y+(e.vy??0)*n.lead+.12*lD(r*1.6)+p*lD(r*49),v=a===`leave`?_:Math.min(_,-.3-f*1.28);b=a===`curl`||a===`roll`?e.data[3]??0:b*Math.exp(-8*n.dt);let y=a===`dizzy`?.35*lD(r*3.1):a===`leave`?o*7:.06*lD(r*1.1),x=a===`gulp`?-.16:a===`inhale`?.05*lD(r*9):0;u.set(e.pitch+x+b,e.yaw+(a===`back`?.35*lD(r*2):0),y);let S=.018*lD(r*2.1),C=1+h+S,w=1-h*.5-S*.5,T=f*q(1.06,1,l)*(1+.1*(e.data[1]??0));return c.makeRotationFromEuler(u),t.mesh.matrixAutoUpdate=!1,t.mesh.matrix.makeScale(T*w,T*C,T*w).premultiply(c).setPosition(m,v,g),t.mesh.matrixWorldNeedsUpdate=!0,d.set(...eD.way).multiplyScalar(.62).applyMatrix4(t.mesh.matrix),T}function T(e,t,n){let i=e.data[1]??0,{time:a}=t;if(i<.25||e.act===`leave`)return;let o=e.act===`inhale`?1:.35;for(let e=0;e<30;e++){let t=(a*1.15+e*.618)%1,n=e*2.4+t*1.1,i=(1-t)*(1-t),s=(1.2+e%5*.75)*i*1.5+.25,c=d.x+uD(n)*s,l=d.y+lD(n)*s,u=d.z+11*i,f=r.start(e%4?G.streak:G.bubble,c,Math.min(l,-.2),u,e%4?.055:.14);e%4&&(f.wayX=-uD(n)*s*.3,f.wayY=-lD(n)*s*.3,f.wayZ=-2.6*i-.3,f.light=.6),g0(r,e%3?f_:h_,o*J(0,.25,t)*J(1,.85,t)),r.put()}if(Z.add(d.x,d.y,d.z+.5,1.5*n*i,0xff9a3a,(.16+.22*y)*i*o),e.act===`inhale`)for(let e=0;e<2;e++){let t=(a*1.1+e/2)%1,i=r.start(G.ring,d.x,d.y,d.z+.3,(1.75-.85*t)*n*.62);i.t=t,i.light=.25,i.near=.8,g0(r,m_,.8*J(0,.3,t)*J(1,.8,t)),r.put()}}function E(e){let{swim:t,lead:n,time:i}=e,{me:a}=t;o?.begin();for(let s of t.bubbles){if(!s.foe)continue;let t=s.x+s.vx*n,l=s.y+s.vy*n,d=e.z-s.z-s.vz*n,m=s.r*1.25*Math.min(1,.3+s.age*5);if(u.set(i*5+s.id,i*4,0),c.makeRotationFromEuler(u).scale(f.setScalar(m)).setPosition(t,l,d),o)o.put(c,p);else{let e=r.start(G.burst,t,l,d,m*1.6);e.turn=i*3+s.id,g0(r,__,1),r.put()}Z.add(t,l,d,.8,0xff8a30,.5);let h=(s.z-a.z)/Math.max(a.speed-s.vz,1);if(h<.03)continue;let g=J(1.3,.35,h),_=r.start(G.ring,s.x+s.vx*h,s.y+s.vy*h,0,.95-.4*g);_.t=.75,g0(r,__,.2+.7*g),r.put()}o?.end()}function D(e,t,n){let{act:i,actT:a,actLong:o}=e,{me:s}=t.swim,c=t.z-e.z;if(i===`curl`&&T0(r,t,e.x,e.y,c+n,t.x,t.y,J(0,.9,a/o),!1,1.2),i===`roll`&&e.z>s.z+1){let i=(e.z-s.z)/Math.max(s.speed-(e.vz??0),1);T0(r,t,e.x,e.y,Math.min(c+n,0),e.x+(e.vx??0)*i,e.y+(e.vy??0)*i,1,!0,1.2)}e.tell&&i===`puffUp`&&C0(r,e.x,e.y,c+n*.4,n*1.25,J(0,1,a/o),J(0,.2,a),.1*lD(t.time*2)),i===`dizzy`&&nv(r,e.x,e.y+n*.5,c,n*1.15,t.time)}function O(e,t){let{act:n}=e;for(S+=t.dt*(n===`leave`?60:n===`roll`?34:n===`puffUp`?0:3);S>1;--S){let r=n===`leave`,a=i.random(.08,r?.34:.2),o=i.add(G.bubble,d.x+i.random(-.2,.2),d.y,t.z-d.z,i.random(.6,1.3),a,a*1.4,f_,.95);o.lift=2.6,o.drag=1.6,o.vz=(e.vz??0)-(r?9:1.5),o.vx=i.random(-1,1)*(r?3:.5),o.vy=i.random(-.5,1)}}return{group:e,async prepare(){let{near:t,maps:n}=await b2([`fish-puff`],[.16,.4]),{build:r}=wE.fish.puff;s=new a4(t,n4(r,{...n,vertexColors:!1,clear:!0,gloss:1,rim:521e4}),1),e.add(s.mesh)},async load(){let[,n]=await Promise.all([t.load(),b2([`boss-spike`],[.1,1])]);a.uniforms.uMap.value=n.maps.map,a.uniforms.uRelief.value=n.maps.relief,o=new a4(n.near,a,40),e.add(o.mesh)},update(e,n){m!==e&&(m=e,v=e.stage,h=g=b=x=0,i.clear()),r.begin(),function(e){g+=(-h*230-g*9)*e,h=b1(h+g*e,-.3,.3)}(Math.min(n.dt,.033)),C(e,n);let a=w(e,n);s?.begin(),t.ready()||(p.puff=e.data[0]??0,p.glow=1,p.lid=-.5*(e.data[1]??0),p.flap=t.swell.w,s?.put(l.makeScale(3,3,3).premultiply(t.mesh.matrix),p)),s?.end(),p.puff=p.lid=p.flap=0,n.dt>0&&O(e,n),T(e,n,a),D(e,n,a),E(n),i.update(n,r,r),r.end()},event(e,t){let n=t.swim.boss;e.type===`bossHurt`&&(g-=4.6,w_(i,e.x,e.y,e.z-.6,.6,3.2,.5,h_),S_(i,e.x,e.y,e.z-.8,10,7,.24,.6)),e.type===`bossAct`&&(g+=e.act===`puffUp`?2.6:e.act===`spikes`?-6:e.act===`gulp`?3:1.2,e.act===`spikes`&&(w_(i,n.x,n.y,n.z-2,2,5.5,.5,__),C_(i,n.x,n.y,n.z-2,10,12,.5,m_))),(e.type===`bossStage`||e.type===`bossOut`)&&(g-=7,w_(i,n.x,n.y,n.z-2.5,1.5,7,.8,m_),w_(i,n.x,n.y,n.z-2.5,1,5,.7,u_,.8,.12),C_(i,n.x,n.y,n.z-2.5,16,13,.6,m_,.9),S_(i,n.x,n.y,n.z-2,24,10,.3,1.5))},setTier(e){i.plenty=e===`low`?.5:1},dispose(){t.dispose(),r.dispose(),n.dispose(),o?.dispose(),s?.dispose(),a.dispose()}}}},{gummywhale:()=>a(()=>import(`./part-2DBRC1qI.js`).then(e=>e.createGummywhale),[],import.meta.url),eel:()=>a(()=>import(`./part-DbsWS49h.js`).then(e=>e.createEel),[],import.meta.url),octopus:()=>a(()=>import(`./part-B7pCwEUb.js`).then(e=>e.createOctopus),[],import.meta.url),walrus:()=>a(()=>import(`./part-Lv3YvhTA.js`).then(e=>e.createWalrus),[],import.meta.url),roboshark:()=>a(()=>import(`./part-6Pf4z8w-.js`).then(e=>e.createRoboshark),[],import.meta.url)});function _D(){let e=new Cs,t=new Map,n=new Set,r=new Map,i=new Set;e.name=`bosses`;let a=`mid`,o=!1,s=0,c=e=>t.get(e)??t.get(`puffer`);async function l(r,i=s){if(t.has(r))return!0;let o=await gD.load(r);if(!o)return!1;let c=o();return c.setTier(a),c.group.visible=!1,await c.prepare(),i===s?(e.add(c.group),t.set(r,c),n.add(c),!0):(d(c),!1)}function u(e){let t=r.get(e);if(t)return t;n.delete(e);let i=e.load().catch(e=>{console.warn(`boss:`,e)});return r.set(e,i),i.then(()=>r.delete(e)),i}function d(t){e.remove(t.group),n.delete(t);let i=()=>{t.dispose(),m2(t.group)},a=r.get(t);a?a.then(i):i()}function f(){s++,o=!1,i.clear();for(let e of t.values())d(e);t.clear()}async function p(){let e=s;o=!0;try{for(let t of[...i]){if(e!==s)return;i.delete(t),await l(t,e)}}finally{e===s&&(o=!1)}}return[{group:e,leaveSwim:f,bossLoading:()=>n.size>0||r.size>0,async finishBossArt(){i.size&&!o&&await p();let e=[...n].map(u);await Promise.all([...e,...r.values()])},async prepare(e){s++,o=!1,i.clear();for(let[n,r]of t)e.bosses.includes(n)||(d(r),t.delete(n));for(let t of e.bosses){await l(t)||(i.add(t),await l(`puffer`));let r=c(t);r&&n.has(r)&&(e.atBoss===void 0?e.first===!1&&u(r):await u(r))}},event(e,t){let{boss:n}=t.swim;n&&c(n.id)?.event?.(e,t)},update(e){let{boss:r}=e.swim;if(e.warming)for(let e of n)u(e);e.warming&&i.size&&!o&&p().catch(e=>{console.warn(`boss:`,e)});let a=r&&c(r.id);for(let e of t.values())e.group.visible=e===a;r&&a?.update(r,e)},setTier(e){a=e;for(let n of t.values())n.setTier(e)},dispose:f}]}var vD={low:.45,mid:.75,high:1},yD=7,bD=[0,1],xD=e=>e===`shark`?1.9:1.15;function SD(e,t){let{crumbs:n,limbs:r,pull:i}=e,a=new Cs,o=oy();a.name=`effects`;let s=new sy(o,512,4),c=new sy(o,128,10);a.add(s.mesh,c.mesh);let l=0,u=0,d=null,f={x:0,y:0,z:0};function p(e,t,r,i){let a=b_(i),o=e-f.x,s=t-f.y,c=r-f.z;for(let e=0;e<5;e++){let t=(e+.5)/5,r=n.add(G.streak,f.x+o*t,f.y+s*t,f.z+c*t,.28,.16+.03*i,.02,a);r.vx=o*1.2,r.vy=s*1.2,r.vz=c*1.2,r.tail=.16,r.light=.85,r.wait=t*.05,r.near=.8,r.drag=4}}function m(e,t){let{me:r}=t.swim;switch(e.type){case`splash`:return f1(n,r.x,r.z,1.15,r.speed);case`shoot`:return o1(n,e.x,e.y,e.z);case`empty`:return s1(n,r.x+.2,r.y,r.z+1);case`bounce`:return e.by===`swimmer`?S_(n,e.x,e.y,e.z-1,14,6,.18,.6):a1(n,e.x,e.y,e.z);case`slow`:return t1(n,e.x,e.y,e.z-.5,xD(e.kind));case`trap`:return e1(n,e.x,e.y,e.z,xD(e.kind));case`escape`:return n1(n,e.x,e.y,e.z,xD(e.kind));case`pop`:return e.chain>1&&p(e.x,e.y,e.z,e.chain),Object.assign(f,{x:e.x,y:e.y,z:e.z}),E_(n,e.x,e.y,e.z,xD(e.kind)*(e.z-r.z<yD?.6:1),e.chain,e.money);case`burst`:return r1(n,e.x,e.y,e.z);case`coin`:return C_(n,e.x,e.y,e.z,4,4,.26,m_,.4),T_(n,e.x,e.y,e.z,1,1.5);case`chest`:return T_(n,e.x,e.y+.3,e.z,9,5),C_(n,e.x,e.y+.3,e.z,12,7,.34,m_,.7);case`heart`:return d1(n,e.x,e.y,e.z);case`hit`:return i1(n,r.x+(e.x-r.x)*.12,r.y+Math.max(-.5,Math.min(.5,(e.y-r.y)*.2)),r.z+.7);case`saved`:return l1(n);case`near`:{let i=t.swim.things.find(t=>t.id===e.id);return c1(n,i&&i.x<r.x?-1:1)}case`clever`:return u1(n,e.x,e.y,e.z);case`goal`:return y1(n);case`bossHurt`:return t1(n,e.x,e.y,e.z-.6,1.6),C_(n,e.x,e.y,e.z-.6,8,8,.4,p_);case`bossStage`:return w_(n,r.x,r.y,r.z+18,2,9,.9,m_);case`song`:return h(e,r.speed,t)}}function h(e,t,r){if(e.what===`sing`){let i=r.swim.things.find(t=>t.kind===`shell`&&Math.hypot(t.x-e.x,t.y-e.y)<1);h1(n,e.x,e.y,e.z,e.tone,i?i.vz:t)}else e.what===`right`?g1(n,e.x,e.y,e.z,e.tone):e.what===`wrong`?_1(n,e.x,e.y,e.z):e.what===`open`?v1(n,e.x,e.y,e.z,0):S_(n,e.x,e.y+.4,e.z,16,5,.22,1.2)}function g(e,t,i){let a=r[t];if(a.y>-.1)return;let o=i*n.random(.45,1.2),s=n.add(G.bubble,a.x+n.random(-.08,.08),a.y+n.random(-.08,.08),e.z-a.z,n.random(.5,1),o,o*1.35,f_,.85);s.vz=e.swim.me.speed*.35,s.vx=n.random(-.5,.5),s.vy=n.random(-.3,.6),s.lift=2.6,s.drag=1.8,s.fade=.3}function _(e){let{me:t}=e.swim;if(!(e.y>0||e.show?.type===`shop`)){for(l=Math.min(l+e.dt*n.plenty*(22+Math.hypot(t.vx,t.vy)*3),6);l>1;){--l;let t=n.random();if(t<.3)g(e,2,.05);else if(t<.6)g(e,3,.05);else for(let t of bD)n.random()<i[t]&&g(e,t,.075)}if(e.y>-.75&&!dv.was){for(let a of bD)if(i[a]>.5&&n.random()<e.dt*16*n.plenty){let e=n.add(G.foam,r[a].x,.04,t.z+.4,.55,.1,.32,d_,.9);e.over=!0,e.vy=n.random(1,2.6),e.vx=n.random(-.8,.8),e.lift=-8,e.vz=t.speed*.6}}}}function v(e){if(!((u+=e.dt*n.plenty)<.05)){u=0;for(let t of e.swim.things){if(t.kind===`whale`&&n.random()<.05&&y(t),t.kind!==`boat`||t.z-e.z>60||t.z<e.z-8)continue;let r=-Math.sin(t.yaw),i=Math.cos(t.yaw),a=t.x+r*t.hz,o=t.z+i*t.hz,s=n.random(-.6,.6),c=n.add(G.foam,a+i*s,.06,o+r*s,1.3,.3,1.25,d_,.75);c.over=!0,c.flat=1,c.quick=2,c.fade=.8;for(let e=0;e<2;e++){let e=n.random(.07,.2),t=n.add(G.bubble,a+n.random(-.3,.3),-.85+n.random(-.25,.2),o,n.random(.7,1.3),e,e*1.5,f_,.9);t.vx=r*3,t.vz=i*3,t.vy=n.random(-1.6,0),t.lift=1.6,t.drag=1.4}}}}function y(e){for(let t=0;t<4;t++){let r=n.random(.12,.34),i=n.add(G.bubble,e.x+n.random(-.4,.4),e.y+e.hy,e.z-e.hz*.45,1.8,r,r*1.4,f_);i.vy=1.5,i.vz=e.vz,i.lift=1.2,i.wait=t*.09}}return{group:a,prepare(){n.clear()},event:function(e,t){let{me:r}=t.swim,i=`z`in e?e.z-r.z:0;n.flow=i<yD&&e.type!==`splash`?r.speed*(e.type===`hit`?1:.75):0,m(e,t),n.flow=0},update(e){d!==e.swim&&(n.clear(),d=e.swim),s.begin(),c.begin(),e.dt>0&&(_(e),v(e)),cv(s,e,t),n.update(e,s,c),s.end(),c.end()},setTier(e){n.plenty=vD[e]},dispose(){s.dispose(),c.dispose(),o.dispose()}}}var CD=`wave`,wD=[{id:`clear`,name:`Clear`},{id:`rainbow`,name:`Rainbow`},{id:`gold`,name:`Gold`},{id:`star`,name:`Star`},{id:`heart`,name:`Heart`}],TD=48,ED=12,eO=`${fv}
attribute vec4 aBall, aFeel, aShow; // place and size · wobble, seed, alarm · look, strength
varying vec2 vP;
varying vec4 vHaze, vFeel;
varying vec2 vShow;
void main() {
  vP = position.xy * 1.22;
  vFeel = aFeel;
  vShow = aShow.xy;
  vHaze = seaHaze(aBall.xyz);
  vHaze.a = sqrt(vHaze.a);
  vec4 p = viewMatrix * vec4(aBall.xyz, 1.0);
  vShow.y *= smoothstep(0.9, 2.6, -p.z);
  p.xy += vP * aBall.w;
  gl_Position = projectionMatrix * p;
  // Its skin lies in front of what it holds.
  vec4 near = projectionMatrix * (p + vec4(0.0, 0.0, aBall.w * 0.9, 0.0));
  gl_Position.z = near.z / near.w * gl_Position.w;
}`,tO=`${fv}
varying vec2 vP;
varying vec4 vHaze, vFeel;
varying vec2 vShow;
float star(vec2 p) {
  float a = abs(fract(atan(p.x, p.y) / 6.2832 * 5.0) - 0.5) * 2.0;
  return length(p) / mix(0.45, 1.0, a * a);
}
float heart(vec2 p) {
  p.y -= 0.12;
  float y = p.y - sqrt(abs(p.x)) * 0.62;
  return length(vec2(p.x * 1.08, y * 1.05));
}
void main() {
  float a = atan(vP.y, vP.x), beat = uTime * 7.0 + vFeel.y * 40.0;
  float skin = 1.0 + vFeel.x * (0.6 * sin(a * 2.0 + beat) + 0.4 * sin(a * 3.0 - beat * 1.3));
  vec2 p = vP / skin;
  float r = length(p), soft = fwidth(r) * 1.2 + 0.001;
  float inside = 1.0 - smoothstep(1.0 - soft, 1.0 + soft, r);
  if (inside < 0.01) discard;
  vec3 n = vec3(p, sqrt(max(1.0 - r * r, 0.0)));
  float edge = 1.0 - n.z;
  float edge2 = edge * edge;
  // Soap runs down and turns slowly. Its thickness makes the color.
  float swirl = sin(p.x * 3.0 + sin(p.y * 4.0 + uTime * 0.9 + vFeel.y * 9.0) * 1.1 - uTime * 0.5);
  float thick = edge * 1.15 + p.y * 0.28 + swirl * 0.13 + vFeel.y;
  vec3 film = 0.5 + 0.5 * cos(6.2832 * (thick + vec3(0.0, 0.34, 0.63)));
  int look = int(vShow.x + 0.5);
  vec3 tone = mix(vec3(0.42, 0.86, 1.0), film, 0.62);
  float fill = 0.05, power = 1.0;
  if (look == 1) { tone = film * film * 1.25 + 0.06; fill = 0.13; power = 1.25; }
  else if (look == 2) { tone = mix(vec3(1.0, 0.42, 0.03), vec3(1.0, 0.86, 0.3), film.g); fill = 0.15; power = 1.15; }
  else if (look == 3) { tone = mix(vec3(0.24, 0.3, 1.0), vec3(0.55, 0.85, 1.0), film.r); fill = 0.12; }
  else if (look == 4) { tone = mix(vec3(1.0, 0.16, 0.42), vec3(1.0, 0.62, 0.82), film.g); fill = 0.13; }
  // The bubble shakes and warms up when it will not hold much longer.
  tone = mix(tone, vec3(1.0, 0.5, 0.12), vFeel.z * 0.65);
  float rim = edge2 * 0.75 + smoothstep(0.86, 0.98, r) * 0.35;
  float cover = clamp(fill + rim * power, 0.0, 0.92);
  // A window of sky at the upper left, and its small twin that went through the glass.
  float day = mix(1.0, 0.55, uGloom);
  vec2 w = p - vec2(-0.4, 0.46);
  float shine;
  if (look == 3) shine = 1.0 - smoothstep(0.24, 0.3, star(w));
  else if (look == 4) shine = 1.0 - smoothstep(0.22, 0.28, heart(w));
  else {
    vec2 q = vec2(w.x * 0.8 + w.y * 0.6, w.y * 0.8 - w.x * 0.6);
    shine = 1.0 - smoothstep(0.7, 1.0, length(q * vec2(3.1, 6.2)));
  }
  shine += 0.55 * (1.0 - smoothstep(0.05, 0.11, length(p - vec2(-0.66, 0.12))));
  float low = smoothstep(0.72, 0.84, r) * (1.0 - smoothstep(0.88, 0.95, r)) * smoothstep(0.55, 0.98, dot(normalize(p + 1e-4), vec2(0.62, -0.78)));
  if (look >= 2) {
    // Little stars or hearts float inside the bought ones.
    vec2 g = p * 2.1 + vec2(vFeel.y * 7.0, uTime * 0.35);
    vec2 cell = fract(g) - 0.5;
    float pick = fract(sin(dot(floor(g), vec2(12.9, 78.2))) * 43758.5);
    float d = look == 4 ? heart(cell * 2.0) : star(cell * (look == 2 ? 2.6 : 2.0));
    float bit = (1.0 - smoothstep(0.26, 0.4, d)) * step(0.45, pick) * (1.0 - r * r);
    tone = mix(tone, vec3(1.0, 0.95, 0.85), bit * 0.7); cover = max(cover, bit * 0.6);
  }
  vec3 solid = finish(mix(vHaze.rgb, tone * mix(1.0, 1.35, uGloom), vHaze.a)) * cover;
  vec3 light = (vec3(shine * 0.95 + low * 0.4) * day + tone * edge2 * uGloom * 0.55) * vHaze.a;
  gl_FragColor = vec4(solid + light, cover + shine * 0.5) * inside * vShow.y;
}`;function nO(){let n=new Float32Array(576),r=new bu(n,ED);r.setUsage(xt);let i=new lu;i.setAttribute(`position`,new H([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),[`aBall`,`aFeel`,`aShow`].forEach((e,t)=>i.setAttribute(e,new nc(r,4,t*4)));let a=new fs({uniforms:uv,vertexShader:eO,fragmentShader:tO,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}),o=new ts(i,a);o.name=`bubbles`,o.frustumCulled=!1,o.renderOrder=3;let s=0,c=0,l=5,u=e=>Math.max(0,wD.findIndex(t=>t.id===e));function d(e,t,r,i,a,o,l,u=1){if(s>=TD)return;let d=s++*ED;n[d++]=e,n[d++]=t,n[d++]=r,n[d++]=i,n[d++]=a,n[d++]=o,n[d++]=l,n[d++]=0,n[d++]=c,n[d]=u}function f(e,t){c=u(t);for(let t=0;t<5;t++){let n=(e.time*.16+t/5)%1,r=t%2?1:-1;d(e.x+r*(1.15+.25*Math.sin(t*2.1))+Math.sin(e.time+t)*.12,e.y-1.5+n*3.4,.5-t%3*.5,(.2+t%3*.1)*Math.min(1,n*6,(1-n)*6),.03,t*.37,0)}}return{group:o,prepare(t,n,r){c=u(r),l=e(t).trapTime},update(e){let{swim:n,lead:a,show:c}=e;s=0,c?.type===`shop`&&f(e,c.bubbleLook);for(let t of n.bubbles){if(t.foe)continue;let n=Math.min(1,.35+t.age*6);d(t.x+t.vx*a,t.y+t.vy*a,e.z-t.z-t.vz*a,t.r*1.12*n,.09*Math.exp(-t.age*5)+.025,t.id*.618%1,0)}for(let r of n.things){let n=r.mood===`gone`&&(r.kind===`fish`||r.kind===`shark`)&&r.moodT<.055;if(r.mood!==`trapped`&&!n)continue;let i=l-r.moodT,o=n?0:Math.min(1,Math.max(0,(t-i)/.4)),s=1-Math.exp(-r.moodT*9)*Math.cos(r.moodT*17),c=C1(r)*(n?1.05+r.moodT*4:s);d(r.x+r.vx*a,r.y+r.vy*a,e.z-r.z-r.vz*a,c,.02+.09*Math.exp(-r.moodT*3)+o*.07,r.id*.618%1,o*(.6+.4*Math.sin(e.time*9)))}i.instanceCount=s,o.visible=s>0,s&&(r.clearUpdateRanges(),r.addUpdateRange(0,s*ED),r.needsUpdate=!0)},setTier(){},dispose(){i.dispose(),a.dispose()}}}var rO=1.12,iO=2.1,aO={low:12,mid:21,high:32},oO=class{group=new Cs;species;sculpted;near;far=null;mid=null;low=!1;from=aO.mid;constructor(e,t){if(this.species=e,this.sculpted=!!t,t){let n=e.skin?.(t.maps)??n4(e.build,{clear:!0,vertexColors:!1,gloss:1,...e.look,...t.maps});if(this.near=new a4(t.near,n,e.room),this.group.add(this.near.mesh),t.mid&&(this.mid=new a4(t.mid,n,e.room),this.group.add(this.mid.mesh)),!t.far)return;this.far=new a4(t.far,n,e.room),this.group.add(this.far.mesh);return}let n=e.skin?.({})??n4(e.build,{clear:!0,...e.look}),r=e.model(rO),i=e.model(iO);this.near=new a4(r.geometry(),n,e.room),this.group.add(this.near.mesh),i.triangles>r.triangles*.9||(this.far=new a4(i.geometry(),n,e.room),this.group.add(this.far.mesh))}setTier(e){let t=e===`low`;this.from=aO[e],this.mid&&(t!==this.low&&(t?this.near:this.mid).mesh.geometry.dispose(),this.near.mesh.userData.skipWarm=t,this.mid.mesh.userData.skipWarm=!t),this.low=t}get idle(){return!this.near.mesh.visible&&!this.mid?.mesh.visible&&!this.far?.mesh.visible}begin(){this.near.begin(),this.mid?.begin(),this.far?.begin()}put(e,t,n){(n>this.from&&this.far||this.low&&this.mid||this.near).put(e,t)}end(){this.near.end(),this.mid?.end(),this.far?.end()}dispose(){this.near.dispose(),this.mid?.dispose(),this.far?.dispose()}},sO=class{all=Array.from({length:96},()=>({id:-1,seen:0,fresh:!0,mood:`calm`,pose:r4(),cycle:0,yaw:0,roll:0,size:1,dizzy:!1,bump:0}));byId=new Map;now=0;nextFrame(){this.now++}clear(){this.byId.clear();for(let e of this.all)e.id=-1}of(e){let t=this.byId.get(e.id);if(!t){t=this.all[0];for(let e of this.all)e.seen<t.seen&&(t=e);this.byId.delete(t.id),t.id=e.id,t.fresh=!0,t.mood=e.mood,t.cycle=e.id*.618%1,t.yaw=e.yaw,t.roll=0,t.size=1,t.dizzy=!1,t.bump=0,Object.assign(t.pose,cO),this.byId.set(e.id,t)}return t.seen=this.now,t}find(e){return this.byId.get(e)}},cO=r4(),{sin:lO,abs:uO,atan2:dO}=Math,$={x:0,y:0,yaw:0,pitch:0,roll:0,sx:1,sy:1,sz:1,size:1},fO=e=>e.mood===`gone`?Math.max(0,1+3*e.moodT-40*e.moodT*e.moodT):1;function pO(e,t,n){let{time:r}=n,i=e.id*1.3;$.y=.1*lO(r*1.5+i),$.pitch=.035*lO(r*1.2+i)-.03,$.roll=.05*lO(r*.9+i)-b1(e.vx*.012,-.06,.06)*Math.cos(e.yaw),t.pose.spin=(t.pose.spin+n.dt*22)%(Math.PI*2),t.pose.glow=e.mood===`warn`?1.7:1}function mO(e,t,n){let{time:r}=n;e.skin===`surfboard`?$.roll=.07*lO(r*2.3+e.id):e.skin===`beachball`?($.sy=1-.28*e.a,$.sx=$.sz=1+.14*e.a,$.roll=.3*lO(r+e.id)):e.skin===`buoy`&&($.roll=-dO(e.a,e.hy*2),$.x=e.a*.5,$.yaw=.2*lO(r*.7+e.id)),t.pose.glow=e.mood===`warn`?1.35+.35*lO(r*8):1}function hO(e,t,n,r){let i=e.mood===`gone`||r<13&&Math.hypot(e.x-n.x,e.y-n.y)<7;t.pose.jaw=Y(t.pose.jaw,i?-1.15:-.2-.05*lO(n.time*3+e.id),i?9:4,n.dt),t.pose.glow=1+.25*lO(n.time*2.4+e.id),$.roll=i?.03*lO(n.time*21):0}var gO=1.05;function _O(e,t,n){let{time:r,dt:i}=n,a=e.mood===`warn`,o=a?gO*J(0,.09,e.moodT)*(1-.25*J(.3,.45,e.moodT)):.1+.05*lO(r*2+e.id);t.pose.jaw=Y(t.pose.jaw,o,22,i),t.pose.glow=Y(t.pose.glow,a?1.5:.45,a?26:7,i),t.pose.lid=Y(t.pose.lid,a?.5:-.5,20,i),t.size=Y(t.size,a?1.28:1,a?24:9,i),$.roll=.12*lO(r*1.3+e.a*1.9)+(a?.1*lO(e.moodT*28):0),$.yaw=.18*lO(r*.9+e.a)}var vO=-1.1;function yO(e,t,n){let{time:r,dt:i}=n,a=t.pose,o=e.a<0,s=e.a>=e.b;t.roll=o?t.roll+i:0;let c=o?0:e.a/e.b,l=.03*lO(r*1.6);a.jaw=Y(a.jaw,o?.06:s?vO:-.2-.3*c+l,o?34:s?7:5,i),a.glow=Y(a.glow,o?.1:s?1.1:.5+.5*c,6,i),a.lid=Y(a.lid,o?1:-.4,14,i),a.tilt=Y(a.tilt,o?.8:-.1,10,i),a.look=.3*lO(r*.8);let u=o?.62:1;a.r=Y(a.r,u,6,i),a.g=Y(a.g,u,6,i),a.b=Y(a.b,u*1.04,6,i);let d=o?Math.exp(-t.roll*5):0;$.y=.7*d*uO(lO(t.roll*13)),$.sy=1-.22*d*Math.cos(t.roll*13),$.sx=1+.1*d,$.roll=o?.1*d*lO(t.roll*30):s?.02*lO(r*5):0}function bO(e,t,n,r){let{time:i}=n;if($.x=$.y=$.yaw=$.pitch=$.roll=0,$.sx=$.sy=$.sz=$.size=1,t.fresh&&(t.pose.jaw=e.kind===`clam`?-.2:0,t.pose.lid=-.4),t.fresh=!1,t.pose.look=0,e.kind===`boat`)pO(e,t,n);else if(e.kind===`hazard`)mO(e,t,n);else if(e.kind===`coin`)$.yaw=i*2.7-e.z*.22,$.y=.05*lO(i*2.4-e.z*.3);else if(e.kind===`chest`)hO(e,t,n,r);else if(e.kind===`heart`){let n=uO(lO(i*2.6))**6;$.yaw=.55*lO(i*1.4+e.id),$.y=.12*lO(i*1.9+e.id),t.size=q(1,1.13,n)}else e.kind===`shell`?_O(e,t,n):e.kind===`clam`&&yO(e,t,n);$.size=t.size*fO(e)}var xO=new B,SO=new R,CO=new R,wO=new on,TO=new gi(0,0,0,`YXZ`),EO=new R,ek=new B().makeRotationY(Math.PI),tk=new B,nk=0xffb52e,rk=0xfff4e0,ik=6285567,ak=0xff5a4a,ok=4,sk=[1,-1],ck=(e,t)=>t===`whale`||t===`boat`||t===`hazard`?1:t===`coin`?1-J(.4,3,e):1-J(2.2,6,e);function lk(e){return e.kind===`shell`?`tone${e.a&3}`:e.kind===`chest`&&e.b===1?`big`:e.kind===`hazard`&&e.skin===`ridge`&&e.hz<ok?``:e.skin}function uk(e){return e.fragmentShader=e.fragmentShader.replace(`void main() {`,`
void main() {
  float passed = cameraPosition.z - vView.z;
  if (passed > 0.0 && smoothstep(0.0, 0.85, passed) > fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584))))) discard;
`),e}function dk(){let e=new Cs;e.name=`life`;let t=new Map,n=new sO,r=new Map,i=new Map,a=new Map,o=`mid`,s=null,c=0;function l(n){c++,r.clear();for(let e of i.values())e.near.dispose(),e.mid?.dispose(),e.far?.dispose();i.clear();for(let[r,i]of t)TE(i.species,n)||r===`whale:hump`||(e.remove(i.group),i.dispose(),t.delete(r))}async function u(e){l(e);let n=performance.now();for(let[i,a]of Object.entries(wE))if(i!==`pet`)for(let[o,s]of Object.entries(a)){let a=`${i}:${o}`;if(!TE(s,e)&&a!==`whale:hump`)continue;let c=t.get(a);if(c?.sculpted||c&&!s.file)continue;let l=s.late&&!c2(s.file[0]);l&&(r.set(a,s),d(s)),(!l||!c&&s.model)&&f(a,s,l||!s.file?void 0:await b2(s.file,s.light)),performance.now()-n<40||(await new Promise(e=>setTimeout(e)),n=performance.now())}}function d({build:t,look:n}){let r=n?.mask??`gloss`;if(a.has(r))return;let i=uk(n4(t,{clear:!0,vertexColors:!1,...n,...y2()})),o=new a4(new go,i,1);o.end(),a.set(r,o),e.add(o.mesh)}function f(n,r,i){let a=t.get(n),s=new oO(r,i),c=new Set;s.group.traverse(e=>{e instanceof ts&&e.material instanceof fs&&e.material.uniforms.uHasGlow&&c.add(e.material)});for(let e of c)uk(e);a&&(e.remove(a.group),a.dispose()),s.setTier(o),t.set(n,s),e.add(s.group)}function p(){for(let[e,t]of r){r.delete(e);let n=c;b2(t.file,t.light).then(t=>{n===c?i.set(e,t):(t.near.dispose(),t.mid?.dispose(),t.far?.dispose())},()=>{})}if(i.size&&by())for(let[e,n]of i){let r=t.get(e),[a,o]=e.split(`:`);if(!r||r.idle){i.delete(e),f(e,wE[a][o],n);return}}}function m(e){let n=t.get(`${e.kind}:${lk(e)}`);return n||e.kind===`hazard`?n:t.get(`${e.kind}:${Object.keys(wE[e.kind]??{})[0]}`)}function h(e,t,n,r,i,a){u0(e,t,r);let o=(e.skin===`puff`?.9:e.hz)/n.species.half[2]*t.size*ck(i,e.kind);SO.set(e.x+e.vx*r.lead+n0.x,e.y+e.vy*r.lead+n0.y,i+n0.z),TO.set(e.pitch+n0.pitch,e.yaw+n0.yaw,t.roll),xO.compose(SO,wO.setFromEuler(TO),CO.setScalar(o)),n.put(xO,t.pose,a-e.hz),g(e,t,wE[e.kind][e.skin]??n.species,r,o)}function g(e,t,n,r,i){let a=X.gloom.value,{eye:o}=n.build;if(e.kind===`shark`&&o){let n=e.mood===`warn`||e.mood===`attack`||e.mood===`angry`,r=(.03+.09*a)*(n?1.25:1)*Math.min(1,t.pose.glow);for(let e of sk)EO.set(o[0]*e,o[1],o[2]+.1).applyMatrix4(xO),Z.add(EO.x,EO.y,EO.z,(n?.46:.4)*i,rk,r)}if(e.mood===`angry`&&Z.add(SO.x,SO.y,SO.z,1.5*e.hz,0xff7a30,.36+.14*Math.sin(r.time*14)),n.halo&&Z.add(SO.x,SO.y,SO.z,n.halo.size*i,n.halo.color,.42+.12*Math.sin(r.time*5+e.id)),e.kind===`fish`&&n.lamp){EO.set(...n.lamp).applyMatrix4(xO);let t=e.a>.5&&e.mood!==`trapped`,i=.5+.5*Math.sin(r.time*4.4+e.id),o=t?.42+.58*i*i:.55+.1*i;Z.add(EO.x,EO.y,EO.z,t?1+.4*i:1.15,t?nk:ik,o*(.35+.65*a)),t&&Z.add(EO.x,EO.y,EO.z,.26,0xfff0c0,.8)}}let _={ahead:0},v={x:0,y:0,z:0,put:(e,n,r=_.ahead)=>(n?t.get(n):_.herd)?.put(e,v.pose,r)};function y(e,t,n,r,i,a){if(bO(e,t,r,a),n.species.draw)return _.herd=n,_.ahead=a-e.hz,v.x=e.x+e.vx*r.lead,v.y=e.y+e.vy*r.lead,v.z=i,v.frame=r,v.pose=t.pose,n.species.draw(e,v);let{half:o}=n.species,s=$.size*ck(i,e.kind),c=e.x+e.vx*r.lead+$.x,l=e.y+e.vy*r.lead+$.y;if(e.skin===`sandbank`)return x(e,t,n,i,a);TO.set(e.pitch+$.pitch,e.yaw+$.yaw,$.roll),CO.set(e.hx/o[0]*$.sx*s,e.hy/o[1]*$.sy*s,e.hz/o[2]*$.sz*s),xO.compose(SO.set(c,l,i),wO.setFromEuler(TO),CO);let u=1;if(e.skin===`ridge`){let e=-EO.set(0,0,wx).applyMatrix4(xO).z;if(e<=1)return;u=J(1,6,e)}if(e.skin===`beachball`&&xO.makeScale(CO.x,CO.y,CO.z).multiply(tk.makeRotationFromEuler(TO)).setPosition(SO),n.put(xO,t.pose,a-e.hz),s<=.05)return;let d=X.gloom.value,f=.8+.2*Math.sin(r.time*2+e.id);if(e.kind===`coin`)d>.2&&Z.add(c,l,i,.62,nk,.3*d);else if(e.kind===`chest`){let n=e.b===1,r=Math.max(0,-t.pose.jaw);Z.add(c,l+(n?.7:.45),i-.7,(n?2.5:1.3)+r*.6,nk,.1+(n?.42:.3)*d-.12*(t.pose.jaw+.2))}else e.kind===`heart`?Z.add(c,l,i,1.3,0xff5a80,(.25+.35*d)*f):e.kind===`shell`?Z.add(c,l,i+.3,1+t.pose.glow*.9,fk[e.a&3],.06+.24*t.pose.glow):e.kind===`clam`?Z.add(c,l+.5,i+.6,2+1.4*t.pose.glow,e.a>=e.b?nk:9075455,e.a<0?0:.1+.1*t.pose.glow):n.species.lamp&&(EO.set(...n.species.lamp).applyMatrix4(xO),Z.add(EO.x,EO.y,EO.z,1.1,e.kind===`boat`?0xfff0c0:ak,(.2+.5*d)*f*u));e.kind===`clam`&&e.a>=e.b&&!t.dizzy&&b(e,t,r,c,l,i,a)}function b(e,n,r,i,a,o,s){let c=J(.2,1,-n.pose.jaw);xO.makeScale(c,c,c).setPosition(i,a+.2+.75*c+.08*Math.sin(r.time*3),o+.35),t.get(`prop:pearl`)?.put(xO,n.pose,s),Z.add(i,a+.95,o,1.5,0xfff2d8,.22*c)}function x(e,t,n,r,i){let{half:a}=n.species;for(let o of sk)xO.makeScale(1,e.hy/a[1],e.hz/a[2]),o<0&&xO.premultiply(ek),xO.premultiply(tk.makeTranslation(e.a+o*e.b,e.y-(n.sculpted?e.hy:0),r)),n.put(xO,t.pose,i-e.hz),Z.add(e.a+o*(e.b+.95),e.y+1.9,r+e.hz+.15,1.1,nk,.35+.4*X.gloom.value)}function S(e,t,r,i){for(let a of e.swim.things)if(a.kind===t&&Math.hypot(a.x-r,a.y-i)<1.5)return n.find(a.id)}return{group:e,isDizzy:e=>n.find(e)?.dizzy??!1,leaveSwim:()=>l([`beach`]),prepare:e=>u(e.themes),event(e,t){if(e.type===`clever`&&e.trick===`bait`){let n=S(t,`shark`,e.x,e.y);n&&(n.dizzy=!0)}if(e.type===`chest`){let n=S(t,`clam`,e.x,e.y);n&&(n.dizzy=!0)}if(e.type===`bounce`){for(let r of t.swim.things)if((r.kind===`shark`||r.kind===`fish`)&&Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z)<r.hz+1){let e=n.find(r.id);e&&(e.bump=1)}}},update(e){s!==e.swim&&(n.clear(),s=e.swim),n.nextFrame(),e.warming&&p();for(let e of t.values())e.begin();for(let t of e.swim.things){let r=m(t);if(!r)continue;let i=e.z-t.z-t.vz*e.lead,a=-i;if(a>80+t.hz)continue;let o=n.of(t);t.kind===`fish`||t.kind===`shark`||t.kind===`whale`?h(t,o,r,e,i,a):y(t,o,r,e,i,a)}for(let e of t.values())e.end()},setTier(e){o=e;for(let n of t.values())n.setTier(e)},dispose(){c++;for(let e of t.values())e.dispose();t.clear();for(let e of a.values())e.dispose();a.clear(),e.clear()}}}var fk=[0xff5a6e,0xffc21a,4188314,5941503],pk={turtle:.62,dolphin:.85,puffer:.5},mk=new B,hk=new R,gk=new R,_k=new on,vk=new gi(0,0,0,`YXZ`);function yk(e){let t=new Cs;t.name=`pets`;let n=new Map,r=new Map,i=r4(),a=`mid`,o=!1,s=null,c=0,l=0,u=0,d=0,f=0,p=0;function m(e){s=e;for(let[r,i]of n)r!==e&&(t.remove(i.group),i.dispose(),n.delete(r))}function h(e){if(n.has(e))return Promise.resolve();let i=r.get(e);if(i)return i;let c=Cx[e],l=b2(c.file,c.light).then(r=>{if(o||s!==e){r.near.dispose(),r.mid?.dispose(),r.far?.dispose();return}let i=new oO(c,r);i.setTier(a),n.set(e,i),t.add(i.group)}).catch(t=>{console.error(`scene: a pet could not load`,e,t)}).finally(()=>r.delete(e));return r.set(e,l),l}return{group:t,prepare(e){if(d=0,m(e.pet),e.pet)return h(e.pet)},event(e){e.type===`saved`&&(d=1)},update(e){for(let e of n.values())e.begin();let{pet:t}=e.swim,{dt:r,time:a}=e;if(e.show&&(t?.id??null)!==s&&m(t?.id??null),t){let o=e.show?.type===`shop`,s=t.busy>0;c=Y(c,t.vx??0,8,r),l=Y(l,t.vy??0,8,r),u+=r*(t.id===`turtle`?.7:1.5)*(s?2.4:1)*(o?.6:1),f=Y(f,s&&t.id===`dolphin`?Math.PI*2:0,s?7:99,r),d=Math.max(0,d-r/1.6),i.phase=u,i.wave=t.id===`turtle`?.03:.075,i.flap=t.id===`turtle`?.15+.55*Math.sin(u*6.28):.3*Math.sin(a*7),i.lid=t.busy<0&&d===0?.3:-.6+1.2*Math.max(0,Math.sin(a*.9)-.96)*25,i.jaw=s?.5:.08,i.puff=Y(i.puff,t.id===`puffer`?d>.2?1:t.busy<0?0:.14+.05*Math.sin(a*2):0,d>.2?24:5,r),i.turn=b1(-c*.02,-.14,.14);let p=t.x+(t.vx??0)*e.lead,m=t.y+(t.vy??0)*e.lead+.06*Math.sin(a*2.3),_=e.z-t.z-(t.vz??0)*e.lead;vk.set(b1(l*.07,-.6,.6),Math.PI+(o?a*.7:b1(-c*.06,-.6,.6)),b1(c*.07,-.6,.6)+f);let v=pk[t.id]/Cx[t.id].half[2];mk.compose(hk.set(p,m,_),_k.setFromEuler(vk),gk.setScalar(v));let y=n.get(t.id);y?y.put(mk,i,0):(o||e.warming)&&h(t.id),g(t.id,s,p,m,e.z-_,r)}for(let e of n.values())e.end()},setTier(e){a=e;for(let e of n.values())e.setTier(a)},dispose(){o=!0;for(let e of n.values())e.dispose();n.clear(),r.clear(),t.clear()}};function g(t,n,r,i,a,o){if(p-=o,!(!n||p>0)){if(p=.16,t===`turtle`){let t=e.crumbs.add(G.ring,r,i,a+1,.4,1.5,.3,m_,.8);t.light=.7,t.vz=11}else{let n=e.crumbs.add(G.bubble,r,i,a,.7,.05,.12,t===`dolphin`?f_:p_);n.vz=7,n.lift=2}}}}var bk=()=>({crumbs:new wg(420),limbs:[new R,new R,new R,new R],pull:[0,0]}),xk={hips:0,chest:1,head:2,hairA:3,hairB:4,armL:5,foreL:6,handL:7,armR:8,foreR:9,handR:10,thighL:11,shinL:12,footL:13,tipL:14,thighR:15,shinR:16,footR:17,tipR:18},Sk={x:.165,y:.42,upper:.255,fore:.225};function Ck(e){let{x:t,y:n,upper:r,fore:i}=Sk,a=e=>[[e*t,n,0],[e*(t+r),n,0],[e*(t+r+i),n,0]],o=e=>[[e*.085,-.04,0],[e*.095,-.36,.01],[e*.1,-.68,0],[e*.1,-.95,0]],[s,c,l]=a(1),[u,d,f]=a(-1),[p,m,h,g]=o(1),[_,v,y,b]=o(-1);return new l4([[-1,[0,0,0]],[0,[0,.17,0]],[1,[0,.52,0]],[2,e.a],[e.back?0:e.chain?3:2,e.b],[1,s],[5,c],[6,l],[1,u],[8,d],[9,f],[0,p],[11,m],[12,h],[13,g],[0,_],[15,v],[16,y],[17,b]])}var wk={puffer:[.12,1.15,1.22,1.08],walrus:[.91,2.67,1.85,1.6],octopus:[-.49,1.39,1.58,1.17],eel:[.13,1.17,1.18,1.03],roboshark:[.42,1.88,1.49,1.12],gummywhale:[.22,3.86,3.95,2.9]},Tk=new R,Ek=new gi(0,0,0,`YXZ`);function eA({swim:e,z:t,lead:n},r){let{boss:i,phase:a}=e;if(!i)return;let o=i.x+(i.vx??0)*n,s=i.y+(i.vy??0)*n,c=t-i.z-(i.vz??0)*n;if(a===`bossIntro`&&i.act===`arrive`){let[e,t,n,a]=wk[i.id],l=i.id===`puffer`?Math.min(s,-.3-i.parts[0].r*1.28):s;Tk.set(0,e,t).applyEuler(Ek.set(i.pitch,i.yaw,0)),Tk.x+=o,Tk.y+=l,Tk.z+=c,r(Tk,n,a,`face`,`entrance`)}else{for(let e of i.parts){if(e.state!==`open`||e.name.startsWith(`arm`)&&i.act!==`armUp`)continue;let{y:n,r:a}=e,l=-e.z,u=a;switch(e.name){case`mouth`:n-=.21,l*=.82,a*=.85,u*=.75;break;case`belly`:l+=1.8;break;case`heart`:l+=.95;break;case`head`:i.id===`eel`?(l+=1,n-=.16):(l+=1.45,n+=.43)}e.name.startsWith(`crack`)?Tk.set(i.x+e.x,i.y+n,t-i.z+l):Tk.set(o+e.x,s+n,c+l),r(Tk,a,u,e.name,i.act)}if(i.id===`roboshark`)for(let a of e.bubbles)a.foe&&a.skin===`rocket`&&(Tk.set(a.x+a.vx*n,a.y+a.vy*n,t-a.z-a.vz*n),r(Tk,a.r,a.r,`rocket`,i.act))}}var tA=4,nA=1.24,rA=.16,iA=.9,aA=.91;function oA(){let e={value:Array.from({length:tA},()=>new nr)},t=new R,n,r=0;function i(i,a,o){if(r===tA)return;t.copy(i).applyMatrix4(n.matrixWorldInverse);let s=-t.z;if(s<=.15)return;let c=.5*n.projectionMatrix.elements[5]/s,l=Math.max(a,o)*nA+rA;e.value[r++].set(t.x*c,t.y*c,l*c,s)}return{update(t){r=0,n=t.camera,t.show||eA(t,i);for(let t=r;t<tA;t++)e.value[t].w=0},material(t){return t.uniforms.uSwimmerRoom=e,t.fragmentShader=t.fragmentShader.replace(`uniform vec4 uPeek;`,`uniform vec4 uSwimmerRoom[${tA}];`).replace(/    \/\/ Room for the open mouth[^]*?(?=    if \(left <)/,`
    vec2 glass = (gl_FragCoord.xy - 0.5 / uScreen) * uScreen.y;
    for (int i = 0; i < ${tA}; i++) {
      vec4 room = uSwimmerRoom[i];
      // A swimmer in front of the target lets it through. The same pixels stay solid behind it.
      if (room.w * gl_FragCoord.w > 1.0)
        ghost = max(ghost, 1.0 - smoothstep(${iA.toFixed(2)}, 1.0, length(glass - room.xy) / room.z));
    }
    left -= ${aA} * ghost;
    ghost *= 0.5;
`),t}}}var sA=Math.PI*2,{sin:cA,cos:lA,max:uA,min:dA,abs:fA,PI:pA}=Math,mA=(e,t,n)=>{let r=dA(uA((n-e)/(t-e),0),1);return r*r*(3-2*r)},hA=()=>({out:0,ahead:0,back:0,elbowOut:1,elbowAhead:0,elbowBack:0}),gA=()=>({hip:0,knee:0,foot:0,tip:0,spread:0}),_A=()=>({trunk:{lean:0,roll:0,chest:0,chestTwist:0,chestSide:0,nod:0,look:0,tilt:0,rise:0},left:hA(),right:hA(),legL:gA(),legR:gA()}),vA=[`trunk`,`left`,`right`,`legL`,`legR`],yA=vA.map(e=>Object.keys(_A()[e]));function bA(e,t,n){for(let r=0;r<vA.length;r++){let i=e[vA[r]],a=t[vA[r]],o=yA[r];for(let e=0;e<o.length;e++)i[o[e]]+=(a[o[e]]-i[o[e]])*n}}function xA(e,t,n,r,i=1,a=0,o=0){e.out=t,e.ahead=n,e.back=r,e.elbowOut=i,e.elbowAhead=a,e.elbowBack=o}function SA(e,t,n,r,i,a){e.hip=t,e.knee=n,e.foot=r,e.tip=i,e.spread=a}function CA(e,t,n,r,i,a=0){e.lean=t,e.roll=n,e.chest=r,e.nod=i,e.rise=a,e.chestTwist=e.chestSide=e.look=e.tilt=0}var wA=[[0,0,.46,.03],[.14,.02,.42,-.14],[.32,.03,.06,-.36],[.5,.05,-.3,-.16],[.6,.12,-.32,.08],[.72,.24,-.08,.26],[.86,.14,.26,.24]];function TA(e,t){let n=wA.length,r=n-1;for(;wA[r][0]>e;)r--;let i=wA[(r+n-1)%n],a=wA[r],o=wA[(r+1)%n],s=wA[(r+2)%n],c=(e-a[0])/((r===n-1?1:o[0])-a[0]),l=c*c,u=l*c;return(2*u-3*l+1)*a[t]+(u-2*l+c)*(o[t]-i[t])/2+(3*l-2*u)*o[t]+(u-l)*(s[t]-a[t])/2}function EA(e,t){let n=t-Math.floor(t);xA(e,TA(n,1),TA(n,2),TA(n,3),.8,.25,.35+1.1*mA(.52,.72,n)*(1-mA(.86,1,n)))}var ej=(e,t,n,r=.045)=>SA(e,cA(t)*.23*n-.05,uA(0,.12-.24*lA(t))*n+.02,-.22*lA(t-.5)*n,-.55*lA(t-1.2)*n,r);function tj(e,t){let n=t.stroke*sA,r=e.trunk;EA(e.right,t.stroke),EA(e.left,t.stroke+.5),CA(r,0,cA(n-.15)*.34,-.08,-.3),r.chestTwist=cA(n)*.16,r.chestSide=cA(n)*.07,r.look=cA(n)*.1,ej(e.legL,n*3,.55),ej(e.legR,n*3+pA,.55)}function nj(e,t){let n=t.stroke*sA*2;xA(e.left,-.1,.45,.03-cA(n+.6)*.05,1,.3,.2),xA(e.right,-.1,.45,.03-cA(n+.6)*.05,1,.3,.2),CA(e.trunk,-cA(n-.2)*.12,0,cA(n)*.24,-.2-cA(n)*.14,cA(n+.5)*.045);for(let t of[e.legL,e.legR])SA(t,cA(n-1.2)*.28,.26-.3*lA(n-1),cA(n-2.5)*.28,cA(n-3.1)*.7,-.03)}function rj(e,t){xA(e.right,.02,.46-t.recoil*.13,.06+t.recoil*.08,.9,-.2,.3),xA(e.left,.16,-.3,.02,.8,0,.6),e.trunk.roll=e.trunk.roll*.3-.2,e.trunk.chestTwist=-.18+t.recoil*.14,e.trunk.nod=-.42}function ij(e,t){let n=t.time*11;xA(e.left,.36,.2+cA(n)*.12,lA(n)*.12,1,0,.4),xA(e.right,.36,.2+cA(n+2)*.12,lA(n+2)*.12,1,0,.4),CA(e.trunk,0,0,.3,.2+cA(n)*.1),ej(e.legL,n,1.5,.4),ej(e.legR,n+2,1.5,.4)}function aj(e,t){let n=t.time*7.5;xA(e.left,.2+cA(n)*.06,.4,.02,1,.1,.1),xA(e.right,.2-cA(n)*.06,.4,.02,1,.1,.1),CA(e.trunk,0,cA(n/2)*.2,0,-.12,fA(cA(n/2))*.12),e.trunk.tilt=-cA(n/2)*.16,ej(e.legL,n,.8),ej(e.legR,n+pA,.8)}function oj(e,t){let n=t.time*1.7;xA(e.left,.26+cA(n)*.03,-.26,-.08,1,-.2,.9),xA(e.right,.26-cA(n)*.03,-.25,-.08,1,-.2,.9),CA(e.trunk,0,0,cA(n)*.03,0,cA(n)*.025),e.trunk.tilt=cA(n*.5)*.09,e.trunk.look=cA(n*.37)*.2;for(let[t,r]of[[e.legL,0],[e.legR,pA]])SA(t,-.14+cA(n*1.6+r)*.12,.3+cA(n*1.6+r+1)*.12,-.55,-.2+cA(n*1.6+r-.6)*.25,.12)}function sj(e,t){let n=t.time*1.1;xA(e.left,.3,.1+cA(n)*.05,-.28,1,0,.8),xA(e.right,.3,.1-cA(n)*.05,-.28,1,0,.8),CA(e.trunk,-.25,cA(n)*.2,.35,.35);for(let t of[e.legL,e.legR])SA(t,-.5,.5,.1,cA(n)*.2,.12)}function cj(e,t){xA(e.left,-.08,.46,.05,1,.2,.2),xA(e.right,-.08,.46,.05,1,.2,.2),CA(e.trunk,.35*t.leap,0,.12,-.3);for(let t of[e.legL,e.legR])SA(t,.12,.25,0,0,.03)}var{sin:lj,max:uj,min:dj,PI:fj}=Math,pj=fj*2,mj=new R(1,0,0),hj=new R(0,1,0),gj=new R(0,0,1),_j=_A(),vj=_A(),yj=new on,bj=new on,xj=new R,Sj=new R,Cj=new R,wj=new R,Tj=new R,Ej=new R,eM=new B,tM=[new B,new B];for(let[e,t]of[[0,1],[1,-1]])Tj.set(t,0,0),wj.set(0,-t,0),Ej.crossVectors(Tj,wj),tM[e].makeBasis(Tj,wj,Ej).transpose();function nM(e,t,n){Ej.crossVectors(t,wj),e.setFromRotationMatrix(eM.makeBasis(t,wj,Ej).multiply(tM[n]))}function rM(e,t,n){let r=t?-1:1,i=Sk.upper,a=Sk.fore+.03;xj.set(r*n.out,n.ahead,-n.back);let o=dj(uj(xj.length(),.09),(i+a)*.995);Tj.copy(xj).normalize(),xj.copy(Tj).multiplyScalar(o),Cj.set(r*n.elbowOut,n.elbowAhead,-n.elbowBack),Cj.addScaledVector(Tj,-Cj.dot(Tj)).normalize();let s=(i*i-a*a+o*o)/(2*o);Sj.copy(Tj).multiplyScalar(s).addScaledVector(Cj,Math.sqrt(uj(i*i-s*s,1e-6))),wj.crossVectors(Sj,xj).normalize(),xj.sub(Sj).normalize(),Sj.normalize();let c=t?xk.armR:xk.armL;nM(bj,Sj,t),e.joints[c].turn.copy(bj),nM(yj,xj,t),e.joints[c+1].turn.copy(bj.invert()).multiply(yj),e.joints[c+2].turn.setFromAxisAngle(gj,r*.12)}function iM(e,t,n,r){e.joints[t].turn.setFromAxisAngle(gj,n*r.spread).multiply(yj.setFromAxisAngle(mj,r.hip)),e.joints[t+1].turn.setFromAxisAngle(mj,r.knee),e.joints[t+2].turn.setFromAxisAngle(mj,r.foot),e.joints[t+3].turn.setFromAxisAngle(mj,r.tip)}function aM(e,t,n){n<=0||(e(vj,t),bA(_j,vj,n))}var oM=.42,sM=.26,cM=()=>({x:0,z:0,vx:0,vz:0}),lM=class{hairA=cM();hairB=cM();chain;back;constructor(e=!1,t=!1){this.chain=e,this.back=t}pose(e,t){tj(_j,t),aM(nj,t,t.dive),aM(cj,t,t.leap),t.aim>0&&(bA(vj,_j,1),rj(vj,t),bA(_j,vj,t.aim)),aM(sj,t,t.limp),aM(oj,t,t.stand),aM(aj,t,t.cheer);let n=0;t.tumble>=0&&(aM(ij,t,dj(1,lj(fj*dj(t.tumble,1))*1.6)),n=t.reduced?lj(t.tumble*pj)*.25:pj*mA(0,1,t.tumble));let r=1-uj(t.cheer,t.stand),i=_j.trunk,{joints:a}=e,o=dj(uj(t.vx,-12),12),s=dj(uj(t.vy,-10),10);a[xk.hips].move.y=i.rise,a[xk.hips].turn.setFromAxisAngle(hj,-o*.045*r).multiply(yj.setFromAxisAngle(mj,(s*.075-fj/2+oM)*r+i.lean+n)).multiply(yj.setFromAxisAngle(hj,fj*r+i.roll+o*(t.reduced?.03:.085)*r)),a[xk.chest].turn.setFromAxisAngle(mj,i.chest).multiply(yj.setFromAxisAngle(hj,i.chestTwist)).multiply(yj.setFromAxisAngle(gj,i.chestSide+o*.022*r)),a[xk.head].turn.setFromAxisAngle(hj,i.look-i.roll*.55*r-o*.035*r).multiply(yj.setFromAxisAngle(mj,i.nod)).multiply(yj.setFromAxisAngle(gj,i.tilt)),rM(e,0,_j.left),rM(e,1,_j.right),iM(e,xk.thighL,1,_j.legL),iM(e,xk.thighR,-1,_j.legR),this.hair(e,t,r)}hair(e,t,n){let r=t.time,i=1-n*.6,a=(.14+lj(r*5.2)*.06+dj(uj(t.vy,-6),6)*.05)*n+lj(r*1.7)*.04*i,o=(-dj(uj(t.vx,-6),6)*.09+lj(r*3.9)*.07+lj(t.stroke*pj)*.1)*n+lj(r*1.3)*.04*i;this.follow(this.hairA,a,o,70,t.dt),this.back?this.follow(this.hairB,n*-.55+lj(t.stroke*pj*2)*.12,o*2.2+lj(r*4.4)*.16*n,40,t.dt):this.follow(this.hairB,a*(this.chain?1.25:.92),o*(this.chain?1.25:.92),this.chain?42:60,t.dt);for(let[t,n]of[[xk.hairA,this.hairA],[xk.hairB,this.hairB]])e.joints[t].turn.setFromAxisAngle(mj,n.x).multiply(yj.setFromAxisAngle(gj,n.z))}follow(e,t,n,r,i){let a=dj(i,.05);e.vx+=((t-e.x)*r-e.vx*9)*a,e.vz+=((n-e.z)*r-e.vz*9)*a;let o=this.chain||this.back?.8:sM;e.x=dj(uj(e.x+e.vx*a,-o),o),e.z=dj(uj(e.z+e.vz*a,-o),o)}},uM={wave:{skin:0xf2b98c,blush:0xf08a70,eyes:4880954,hair:`tousled`,hairColor:7027230,hairLight:0xb8713a,shirt:0xff6420,panel:1785743,trim:0xfff3dc,badge:`wave`,badgeColor:0xfff3dc,sleeve:1,shorts:1785743,stripe:0xffc414,legs:1,flippers:0xffc414,goggles:2147560,girth:1},coral:{skin:0xc98352,blush:0xd8604a,eyes:5911576,hair:`ponytail`,hairColor:3021334,hairLight:8011824,tie:3137744,shirt:0xff4f78,panel:0xffffff,trim:3137744,badge:`star`,badgeColor:0xffd84a,sleeve:0,shorts:0xff4f78,stripe:3137744,legs:0,flippers:3135688,goggles:0xffd84a,girth:.94},mint:{skin:8013352,blush:0x9e4a38,eyes:3809296,hair:`puffs`,hairColor:1971224,hairLight:4862008,tie:0xffd23a,shirt:4186280,panel:6960584,trim:0xffd23a,badge:`bolt`,badgeColor:6960584,sleeve:1,shorts:6960584,stripe:4186280,legs:1,flippers:0xff6fae,goggles:0xff6fae,girth:1.06},sunny:{skin:0xffd3b0,blush:0xff9a88,eyes:3111632,freckles:!0,hair:`braids`,hairColor:0xf5a63a,hairLight:0xffdc8c,tie:0xff4f5a,shirt:0xffd93a,panel:0xff7a3a,trim:0xffffff,badge:`sun`,badgeColor:0xff7a3a,sleeve:0,shorts:2789344,stripe:0xffffff,legs:1,flippers:0xff5a4a,goggles:2789344,girth:.97},berry:{skin:0xf5c89e,blush:0xf5907e,eyes:2890776,hair:`bob`,hairColor:1841710,hairLight:4867704,shirt:9055200,panel:0xff6ad0,trim:0xffd6f2,badge:`heart`,badgeColor:0xff8adc,sleeve:2,shorts:9055200,stripe:0xff6ad0,legs:0,flippers:0xb8ff4a,goggles:0xb8ff4a,girth:.95},storm:{skin:0xffc9a4,blush:0xff8a72,eyes:3119750,freckles:!0,hair:`curls`,hairColor:0xc8421a,hairLight:0xff8a3a,shirt:2372702,panel:4180223,trim:4180223,badge:`drop`,badgeColor:4180223,sleeve:2,shorts:2372702,stripe:4180223,legs:2,flippers:4180223,goggles:0xff8a2a,girth:.92},shark:{suit:`shark`,flippers:0xff7a2a,girth:1.08},astro:{suit:`astro`,flippers:0xff8a2a,girth:1.12},dino:{suit:`dino`,flippers:0xffc23a,girth:1.08},robot:{suit:`robot`,flippers:0xff4a5a,girth:1.05}},dM=[0,.8,0],fM=[0,-.03,-.1],pM=8145456,mM={a:[.05,.8,-.05],b:[-.05,.8,-.05],chain:!1},hM={ponytail:{a:[0,.855,-.243],b:[0,.6,-.41],chain:!0},puffs:{a:[.127,.901,-.052],b:[-.127,.901,-.052],chain:!1},braids:{a:[.181,.65,-.07],b:[-.181,.65,-.07],chain:!1}},gM=new Set([`robot`]),_M=new Map,vM=new Map,yM=e=>Object.hasOwn(uM,e)?e:`wave`,bM=async e=>{vM.has(e)&&c2(e)||vM.set(e,(await l2(e)).part(e))};async function xM(e,t,n){let r=yM(e);await Promise.all([bM(`flippers${t}`),bM(`bubbles${n}`)]),_M.has(r)&&c2(`swimmer-${r}`)||_M.set(r,(await l2(`swimmer-${r}`)).part(`swimmer`))}function SM(e,t,n){let r=yM(e);for(let e of _M.keys())e!==r&&_M.delete(e);for(let e of vM.keys())e!==`flippers${t}`&&e!==`bubbles${n}`&&vM.delete(e)}function CM(e,t,n,r){let i=yM(e),a=uM[i],o=_M.get(i),s=new Cs,c=[],l=oA(),u=a.suit?{a:dM,b:fM,back:!0,chain:!1}:{back:!1,...hM[a.hair]??mM},d=Ck(u),f=0,p=(e,t)=>{let n=new ts(e,l.material(t));n.frustumCulled=!1,s.add(n),c.push(t),f+=e.index.count/3};p(o.near,o4(d.matrices,{...o.maps,vertexColors:!1,...gM.has(i)?{mask:`glow`,glow:1,gloss:.5}:{glow:.12,gloss:1},rim:pM,halo:.4,fade:!0}));for(let e of[`flippers${t}`,`bubbles${n}`]){let t=vM.get(e);p(t.near,o4(d.matrices,{...t.maps,mask:`glow`,vertexColors:!1,glow:1,gloss:.55,rim:pM,halo:.4,fade:!0}))}return{mesh:s,skeleton:d,room:l,moves:new lM(u.chain,u.back),triangles:f,dispose(){for(let e of c)e.dispose()}}}var wM=.75,TM=.5,EM=2,eN=[xk.handL,xk.handR,xk.tipL,xk.tipR];function tN(e){let t=new Cs;t.name=`swimmer`;let n=new Map,r=new Set,i={dt:0,time:0,stroke:0,vx:0,vy:0,dive:0,aim:0,recoil:0,tumble:-1,cheer:0,stand:0,leap:0,limp:0,reduced:!1},a=0,o=0,s=``,c=CD,l=1;function u(e,i,a){let o=`${e||`wave`}:${i}:${a}`,c=n.get(o);if(c){if(o!==s){s=o,c.mesh.visible=!0;for(let[e,r]of n)e!==o&&(t.remove(r.mesh),r.dispose(),n.delete(e));r.size||SM(e,i,a)}return c}return r.has(o)||(r.add(o),xM(e||`wave`,i,a).then(()=>d(o,e,i,a),()=>{}).finally(()=>r.delete(o))),n.get(s)??null}function d(e,r,i,a){let o=CM(r||`wave`,i,a);o.mesh.visible=!1,n.set(e,o),t.add(o.mesh);for(let[r,i]of n){if(n.size<=EM)break;r!==e&&r!==s&&(t.remove(i.mesh),i.dispose(),n.delete(r))}}function f(e){let{swim:t,dt:n,show:r}=e,{me:o,phase:s}=t,c=(e,t,r)=>Y(e,t,r,n);i.dt=n,i.time=e.time,i.reduced=e.reduced,i.stroke=o.stroke,i.vx=c(i.vx,o.vx,11),i.vy=c(i.vy,o.vy,11);let l=Math.max(J(1.6,5,-o.vy),J(2.4,6,o.vy)*.8)*+(s===`swim`||s===`boss`||s===`bossIntro`);i.dive=c(i.dive,l,l>i.dive?9:3.4),a=Math.max(0,a-n),i.aim=c(i.aim,+(a>0),a>0?26:6),i.recoil=c(i.recoil,0,13),i.tumble>=0&&(i.tumble+=n/wM,i.tumble>=1&&(i.tumble=-1)),i.leap=c(i.leap,+(s===`start`&&e.y>0),14),i.cheer=c(i.cheer,+(s===`arrival`),3.6),i.limp=c(i.limp,+(s===`lost`),4),i.stand=+(r?.type===`shop`)}return{group:t,async prepare(e,t){c=t||`wave`,await xM(c,e.upgrades.flippers,e.upgrades.bubbles);let{flippers:r,bubbles:a}=e.upgrades,o=`${c}:${r}:${a}`;n.has(o)||d(o,c,r,a),u(c,r,a),Object.assign(i,{tumble:-1,aim:0,recoil:0,cheer:0,limp:0,leap:0,dive:0})},event(e){e.type===`shoot`&&(a=TM,i.recoil=1),e.type===`hit`&&(i.tumble=0)},update(n){let{show:r,swim:a,dt:s}=n,d=r?.type===`shop`,p=a.setup.upgrades,m=d?u(r.look,r.flippers,r.bubbles):r?.type===`title`?u(r.look,r.flippers,0):u(c,p.flippers,p.bubbles);if(f(n),!m)return;m.room.update(n),m.moves.pose(m.skeleton,i),m.skeleton.solve(),o=d?o+s*.7:0,l=Y(l,a.me.safe>0&&i.tumble<0?1+.05*Math.sin(n.time*13):1,18,s),t.position.set(n.x,n.y,0),t.rotation.y=o,t.scale.setScalar(l*(d?1.12:1)),t.updateMatrixWorld(),eN.forEach((n,r)=>m.skeleton.place(n,e.limbs[r].copy(m.skeleton.joints[n].at)).applyMatrix4(t.matrixWorld));let h=i.stroke-Math.floor(i.stroke),g=(h+.5)%1,_=(1-i.dive)*(1-i.stand)*(1-i.cheer);e.pull[0]=_*J(.05,.2,g)*(1-J(.5,.62,g)),e.pull[1]=_*J(.05,.2,h)*(1-J(.5,.62,h))*b1(1-i.aim)},setTier(){},dispose(){for(let e of n.values())e.dispose();n.clear()}}}var nN=i({createCreatures:()=>rN});function rN(){let e=bk(),t=dk();return[tN(e),t,yk(e),nO(),SD(e,t.isDizzy)]}var iN={share:0,from:new R,to:new R,wide:1,light:1},aN=(e,t,n,r,i)=>J(t,n,e)*(1-J(r,i,e));function oN(){let e=0,t=1,n=99,r=new R;function i({swim:e,x:t,y:i,time:a}){let{phase:o,phaseT:s,boss:c}=e;if(iN.share=0,iN.wide=iN.light=1,o===`start`||o===`swim`&&s<1.2&&e.time<4){let e=o===`start`?s:s+2.2,n=J(.9,3.2,e),r=q(1.12,.1,n),a=q(4.6,6,n);iN.share=1-J(1.7,3.2,e),iN.from.set(t+Math.sin(r)*a,e<.55?.75:q(.75,i+.35,J(.55,1,e)),Math.cos(r)*a-.6),iN.to.set(t*.9-.3,q(.9,i,J(.3,.9,e)),-1.6),iN.wide=1.06}else if(o===`bossIntro`&&c?.act===`arrive`){let e=J(0,c.actLong,s);iN.share=aN(s,0,.6,c.actLong-.8,c.actLong),iN.from.set(t+4.5,i-1.1,q(12.5,10,e)),iN.to.set(q(t,c.x,.48),q(i,c.y,.45)+.95,-12),iN.wide=q(.62,.5,e),iN.light=q(.6,1,J(.5,1.7,s))}else if(n<1.7&&(o===`bossOut`||c?.act===`dizzy`)){let e=o===`bossOut`;iN.share=aN(n,0,.12,e?.9:.35,e?1.7:.9)*(e?1:.6),iN.from.set(q(t,r.x,.35),q(i,r.y,.35)+1,1.5),iN.to.copy(r),iN.wide=q(.62,.72,J(.1,1.4,n)),iN.light=1+.35*(1-J(0,.5,n))}else o===`arrival`&&(iN.light=q(.8,1,J(.8,2.2,s))+.3*aN(s,1.4,1.9,2,4))}return{get light(){return t},cut(){e=0,n=99,t=1},event(t){(t.type===`bossStage`||t.type===`bossOut`)&&(n=0),t.type===`shoot`&&(e=Math.max(e,.4))},lay(a,o,s){let{swim:c,dt:l,reduced:u}=a,{me:d,boss:f}=c;(n+=l)<.1&&f&&r.set(f.x,f.y,a.z-f.z),i(a),e=b1(c.phase!==`start`&&c.phase!==`arrival`&&Math.hypot(d.vx,d.vy)>2.5?e+l*5:e-+(iN.share===0));let p=u?0:iN.share*(1-J(0,1,e));return t=Y(t,q(1,iN.light,u?0:iN.share||+(c.phase===`arrival`)),12,l),p<=0?1:(o.lerp(iN.from,p),s.lerp(iN.to,p),q(1,iN.wide,p))}}}var sN=5.2,cN=.15,lN=.32,uN=-1.15,dN=-1.7,fN=.3,pN=3.4;function mN(){let e=new _s(56,1.6,.15,620),t=new R,n=oN(),r=0,i=-2,a=0,o=.2,s=4.3,c=0,l=0,u=!1,d=!0,f=800,p=0,m=.55,h=4.3,g=4.4,_=56,v=1;function y(t){Math.abs(e.fov-t)<.01||(e.fov=t,e.updateProjectionMatrix())}return{camera:e,resize:function(t,n){f=n,e.aspect=t/n,_=e.fov=b1(q(62,48,(e.aspect-1.33)/.84),48,62),e.updateProjectionMatrix(),m=Math.tan(_*Math.PI/360);let r=sN/2/m;h=r*Math.cos(cN),g=r},cut(){d=!0},event(e,t){n.event(e),t||(e.type===`hit`&&(l=1),(e.type===`bossStage`||e.type===`bossOut`)&&(l=.8),e.type===`pop`&&e.chain>1&&(l=Math.max(l,.25)))},metresPerPixel:()=>sN/f,halfWidth:t=>m*t*e.aspect,get light(){return n.light},follow(f){let{swim:b,dt:x,reduced:S}=f,{me:C}=b,w=b.phase===`arrival`;(u?f.y<dN:f.y>uN)&&(u=!u),b.gloom>fN&&(u=!1),w&&(u=b.phaseT>1.3&&f.y>-1.4);let T=w&&u,E=b.boss?.id===`octopus`&&(b.phase===`boss`||b.phase===`bossIntro`&&b.boss.act!==`arrive`)?1.045:1,D=g*Math.sin(cN),O=u?T?1.5+J(1.5,7,b.phaseT)*1.5:Math.max(1.6,f.y+D):Math.min(f.y+(w?.5:D),-.5),k=f.x*.88,A=f.x*.92+b1(C.vx*.09,-1.1,1.1),ee=w?6.2:h,te=e=>T?.02:w?-.3:Math.atan((e-f.y)/s)-Math.atan(lN*m)-b1(C.vy*.006,-.05,.05);d&&=(s=ee,r=k,i=O,a=A,o=te(i),p=+!!u,v=E,n.cut(),!1),s=Y(s,ee,1.6,x),r=Y(r,k,9,x);let j=Y(i,O,T&&i>.5?2.2:7.5,x),ne=Math.abs(i)<.42?pN*x:1e3;i+=b1(j-i,-ne,ne),a=Y(a,A,6,x),o=Y(o,te(i),w?2:11,x),p=Y(p,+!!u,6,x),c=Y(c,S?0:b1(-C.vx*.0065,-.07,.07),5,x),l=Math.max(0,l-x*2.6);let re=l*l*.2,M=f.time;e.position.set(r,i,s),S||(e.position.y+=Math.sin(M*.9)*.05*(1-J(.9,1,p))),t.set(a,e.position.y-Math.tan(o)*(s+9),-9);let ie=n.lay(f,e.position,t);v=Y(v,E,3,x),y(_*ie*v),e.position.x+=Math.sin(M*61)*re,e.position.y+=Math.sin(M*73+1)*re,e.up.set(Math.sin(c),Math.cos(c),0),e.lookAt(t),e.updateMatrixWorld()},stand(t,n,r,i,a,o){e.up.set(0,1,0),e.position.set(t,n,r),y(_),e.lookAt(i,a,o),e.updateMatrixWorld(),d=!0}}}var hN=`varying vec2 vAt; void main() { vAt = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,gN=`
vec3 softly(sampler2D t, vec2 at, vec2 px) {
  vec3 c = texture2D(t, at).rgb * 0.25;
  c += (texture2D(t, at + px * vec2(1.0, 1.0)).rgb + texture2D(t, at + px * vec2(-1.0, 1.0)).rgb + texture2D(t, at + px * vec2(1.0, -1.0)).rgb + texture2D(t, at - px).rgb) * 0.125;
  c += (texture2D(t, at + px * vec2(1.4, 0.0)).rgb + texture2D(t, at - px * vec2(1.4, 0.0)).rgb + texture2D(t, at + px * vec2(0.0, 1.4)).rgb + texture2D(t, at - px * vec2(0.0, 1.4)).rgb) * 0.0625;
  return c;
}`;function _N(e){let t=new go,n=new cu,r=new Es;t.setAttribute(`position`,new H([-1,-1,0,3,-1,0,-1,3,0],3));let i=e=>new fs({uniforms:{uFrom:{value:null},uMore:{value:null},uPx:{value:new L},uPower:{value:0}},vertexShader:hN,depthTest:!1,depthWrite:!1,blending:0,fragmentShader:`uniform sampler2D uFrom, uMore; uniform vec2 uPx; uniform float uPower; varying vec2 vAt;${gN}
void main() { ${e} }`}),a=i(`vec3 c = softly(uFrom, vAt, uPx * 1.5); float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(uPower, 1.0, l), 1.0);`),o=i(`gl_FragColor = vec4(softly(uFrom, vAt, uPx), 1.0);`),s=i(`gl_FragColor = vec4(texture2D(uMore, vAt).rgb + softly(uFrom, vAt, uPx) * 0.95, 1.0);`),c=i(`vec3 c = texture2D(uFrom, vAt).rgb, b = min(texture2D(uMore, vAt).rgb * uPower, 1.0); gl_FragColor = vec4(1.0 - (1.0 - c) * (1.0 - b), 1.0);`),l=new ts(t,a);l.frustumCulled=!1,r.add(l);let u=(e=0)=>new ir(8,8,{samples:e,depthBuffer:e>0,minFilter:f,magFilter:f,generateMipmaps:!1}),d=u(4),p=[u(),u(),u()],m=[u(),u()],h=!1;function g(t,i,a,o=0,s){let{uFrom:c,uMore:u,uPx:d,uPower:f}=t.uniforms;c.value=i.texture,u.value=s?.texture??null,d.value.set(1/i.width,1/i.height),f.value=o,l.material=t,e.setRenderTarget(a),e.render(r,n)}return{set on(e){if(!(h=e))for(let e of[d,...p,...m])e.setSize(8,8)},resize(e,t){h&&(d.setSize(e,t),p.forEach((n,r)=>n.setSize(Math.max(2,e>>r+2),Math.max(2,t>>r+2))),m.forEach((e,t)=>e.setSize(p[t].width,p[t].height)))},draw(t,n,r,i){h?(e.setRenderTarget(d),e.render(t,n),g(a,d,p[0],i),g(o,p[0],p[1]),g(o,p[1],p[2]),g(s,p[2],m[1],0,p[1]),g(s,m[1],m[0],0,p[0]),g(c,d,null,r,m[0])):(e.setRenderTarget(null),e.render(t,n))},dispose(){for(let e of[d,...p,...m])e.dispose();for(let e of[a,o,s,c])e.dispose();t.dispose()}}}var vN=[`low`,`mid`,`high`],yN={low:1,mid:1.4,high:2},bN={low:105e4,mid:19e5,high:34e5},xN=[1,.82,.68],SN=`destroy-that-sea:tier`,CN=7,wN=1/48,TN=60,EN=22,eP=()=>Math.floor(Date.now()/864e5);function tP(){try{let e=JSON.parse(localStorage.getItem(SN)??`null`);return e&&vN.includes(e.tier)&&xN[e.cut]&&eP()-e.day<CN?e:null}catch{return null}}function nP(e,t){let n=e.toLowerCase(),r=/adreno[^0-9]*(\d)(\d\d)/.exec(n),i=/mali-([a-z])(\d+)/.exec(n);return/swiftshader|llvmpipe|software|basic render|powervr|videocore|tegra|intel.*hd graphics/.test(n)?`low`:r?+r[1]>=6?`mid`:`low`:i?i[1]===`g`&&+i[2]>=68?`mid`:`low`:/apple/.test(n)?t?`mid`:`high`:t?`low`:`high`}function rP(e,t){let n=new URLSearchParams(location.search).get(`tier`),r=vN.includes(n),i=r?null:tP(),a=r?n:i?.tier??nP(e,t),o=i?.cut??0,s=1,c=0,l=0,u=1.5,d=r;function f(e=.8){u=Math.max(u,e),c=l=0}return{get tier(){return a},get dpr(){return s},settle:f,fit(e,t){let n=Math.sqrt(bN[a]/(e*t));return s=Math.max(.6,Math.min(window.devicePixelRatio||1,yN[a],n)*(a===`low`?xN[o]:1))},frame(e){if(d||e<.004||e>.4||!document.hasFocus())return!1;if(u>0)return u-=e,!1;if(c++,e>wN&&l++,l<EN)return c>=TN&&(c=l=0),!1;let t=vN.indexOf(a);if(t>0)a=vN[t-1];else if(o<xN.length-1)o++;else return d=!0,!1;return f(1),function(){try{localStorage.setItem(SN,JSON.stringify({tier:a,cut:o,day:eP()}))}catch{}}(),!0}}}function iP(){let e=new Set,t=new Map;function n(e){if(!t.has(e)){let n=()=>{t.delete(e),e.removeEventListener(`dispose`,n)};e.addEventListener(`dispose`,n)}t.set(e,performance.now())}return{remember:function(t){t.traverse(t=>{let n=t.geometry;if(!n||e.has(n))return;let r=()=>{e.delete(n),n.removeEventListener(`dispose`,r)};e.add(n),n.addEventListener(`dispose`,r)});for(let e of f2(t))n(e)},rememberTexture:n,trim(n,r){let i=new Set,a=new Set,o=f2(n);n.traverse(e=>{let t=e.geometry;t&&(i.add(t),t.attributes.position&&a.add(t.attributes.position))});for(let e of r)o.add(e);for(let t of e)!i.has(t)&&!a.has(t.attributes.position)&&t.dispose();let s=performance.now();for(let[e,n]of t)!o.has(e)&&s-n>=1800&&e.dispose()},dispose(){for(let t of e)t.dispose();for(let e of t.keys())e.dispose()}}}var aP={city:`beach`,themes:[`beach`],bosses:[`puffer`],level:0,seed:7,upgrades:{flippers:0,bubbles:0},pet:null,help:0},oP=500,sP=92,cP=62,lP=1.6,uP={seconds:46,wide:60};function dP(e){let t=(e+9)%uP.seconds/uP.seconds;return{id:-1,kind:`whale`,skin:`hump`,x:uP.wide*(.5-t),y:-3.6+Math.sin(e*.3)*.5,z:sP+e%cP*3.2+27,vx:-uP.wide/uP.seconds,vy:0,vz:0,hx:3.4,hy:3.2,hz:10,yaw:-Math.PI/2+.25,pitch:0,mood:`calm`,moodT:e,need:1/0,a:0,b:0}}function fP(){let e={setup:aP,phase:`swim`,phaseT:0,time:0,length:oP,progress:.3,gloom:0,theme:`beach`,nextTheme:`beach`,themeMix:0,me:{x:0,y:-4,z:sP,vx:0,vy:0,speed:3,hearts:3,safe:0,breath:1,stroke:0},things:[],bubbles:[],boss:null,pet:null,money:0,bestChain:0,retries:0,events:[],goals:[]},t=0,n=0;return{swim:e,setup:aP,length:oP,get veil(){return n},step(r,i,a){t+=i;let{me:o}=e;if(e.time=t,r.type===`title`){let r=t%cP,i=r/cP;e.gloom=.95*J(.12,.6,i),n=Math.max(J(60.4,cP,r),t>cP?1-J(0,lP,r):0),o.speed=3.2,o.z=sP+r*o.speed,o.x=a*.5+Math.sin(t*.31)*.5,o.y=-4.5+Math.sin(t*.43)*.45,o.vx=Math.cos(t*.31)*.15,o.vy=Math.cos(t*.43)*.19,o.stroke=t*.45%1,e.pet=null}else r.type===`shop`&&(e.gloom=.05,n=0,Object.assign(o,{x:0,y:-7.2+Math.sin(t*.9)*.12,z:sP,vx:0,vy:0,speed:.6,stroke:t*.3%1}),e.pet=r.pet&&{id:r.pet,x:1.5,y:-6.6+Math.sin(t*1.2)*.15,z:91.6,busy:0},e.setup={...aP,pet:r.pet,upgrades:{flippers:r.flippers,bubbles:r.bubbles}});return r.type===`map`&&(Object.assign(o,{x:0,y:-60,z:sP,vx:0,vy:0,speed:0}),e.gloom=.46,n=0,e.pet=null),e.things=r.type===`title`?[dP(t)]:[],e.progress=o.z/oP,e}}}var pP=(e,t,n)=>new R(e,t,n),mP=(e,t,n,r,i,a=12)=>new al(r,i,a,4).translate(e,t+i/2,n),hP=(e,t,n,r,i,a,o=14)=>new il(i,r,a,o,3).translate(e,t+a/2,n),gP=(e,t,n)=>i3(4,n,.3,.3).scale(e,t,e*.4).translate(0,-t*.25,-8),_P=(e,t)=>{let n=[gP(30,5,2)];for(let t=0;t<17;t++){let r=(t-8)*3.6+Q(e,-1,1),i=Q(e,6,13)+17*Math.exp(-((r/11)**2)),a=Q(e,1.4,2.6);n.push(hP(r,0,-8-e()*7,a,a*.72,i,6),mP(r,i,-8-e()*7,a*.72,i*.35,6))}return t.push([0,22,-6,7,0x9fe8ff],[-13,10,-5,4,8374527],[15,9,-5,4,0xbfaaff]),n},vP=(e,t)=>{let n=[gP(27,9,5)];for(let[e,r,i]of[[-17,1,1],[2,6,1.5],[20,.5,1.1]]){n.push(i3(3,3,.05,1).scale(8*i,2.6*i,3).translate(e,r-1,-7));for(let[a,o]of[[-4,11],[.5,15],[4.5,10]]){let s=e+a*i,c=r+o*i;n.push(hP(s,r,-7,.32*i,.16*i,o*i,6));for(let[e,t]of[[.5,3.4],[.78,2.3]]){let a=r+o*(e+.12)*i,c=new il(t*.82*i,t*i,o*.24*i,12,3,!1,-1.3,2.6).scale(1,1,.35).translate(s,a-o*.13*i,-7);n.push(c,a3([pP(s-t*i,a,-7),pP(s,a,-7),pP(s+t*i,a,-7)],()=>.14*i,5,3))}t.push([s,c,-6,1.6,0xffb04d])}}return n},yP=(e,t)=>{let n=new il(4.6,33,27,48,16,!0).translate(0,12,-14),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),i=r.getZ(e),a=(n+1.5)/27,o=1-.36*Math.sin(a*3.14),s=r3(t*.22,n*.3,i*.22,4)*2.2*(1-a*.6);r.setXYZ(e,t*o+s,n+s*.4,(i+14)*o-14)}n.computeVertexNormals();let i=[n];for(let e of[-26,-20,19,25,31])i.push(hP(e,0,-4,1.8,1.2,7+e%3,10),new _l(1.9,12,8).scale(1,.8,1).translate(e,7+e%3,-4));return t.push([0,26,-14,13,0xff5a24],[0,31,-14,8,0xff8a3c],[-20,5,-3,3,0xff8a4a],[25,5,-3,3,0xff8a4a]),i},bP=(e,t)=>{let n=[];for(let r=0;r<15;r++){let i=(r-7)*4.4+Q(e,-.8,.8),a=Q(e,8,15)+12*Math.exp(-(((i+6)/12)**2)),o=Q(e,1.5,2.4);n.push(hP(i,0,-9,o,o*.92,a,8),hP(i,a,-9,o*.6,o*.5,1.6,8),hP(i,a+1.4,-9,.12,.06,4.5,5)),r%3==1&&n.push(new vl(o*1.9,.34,8,26).rotateX(1.45).translate(i,a*.72,-9)),r%2&&t.push([i,a+5.6,-8,1.8,r%4==1?0xff5566:5628159])}return n},xP=(e,t)=>{let n=[gP(29,4,7)];for(let r=0;r<11;r++){let i=(r-5)*5.4+Q(e,-1,1),a=Q(e,6,11)+9*Math.exp(-((i/12)**2)),o=Q(e,1.6,2.6);n.push(hP(i,0,-8,o*.62,o*.5,a,12)),r%2?n.push(new _l(o*1.25,16,12).scale(1,.78,1).translate(i,a,-8),mP(i,a+o*.8,-8,o*.4,o*1.4)):n.push(new vl(o*1.2,o*.42,10,22).translate(i,a+o,-8),new _l(o*.8,12,10).scale(1,1,.4).translate(i,a+o,-8)),t.push([i,a,-6,2.6,r%2?0xff8ad8:0xffe08a])}return n},SP={ice:_P,pirate:vP,volcano:yP,robot:bP,candy:xP,fireice:yP,candypirate:vP,robovolcano:bP,crazy:(e,t)=>[...xP(e,[]),..._P(e,t)]};function CP(e){let t=[],n=new Cs,r=new ts(t3(n3((e===`beach`?xP:SP[e])(w2(e.length*31+e.charCodeAt(0)),t)),(e,t)=>e3(3489898,5922706,J(-2,24,t))),ny({vertexColors:!0,gloss:.1,far:!0}));return r.frustumCulled=!1,n.add(r),{group:n,light:[t[0]?.[4]??0xffa050,.35],update(e){let{z:r}=n.position;t.forEach(([t,n,i,a,o],s)=>Z.addFar(t,n,r+i,a,o,.42+.14*Math.sin(e.time*(.7+s*.13)+s*2)))}}}var wP=430,TP=165,EP=36,eF=6,tF=58,nF=.8;function rF(e){let t=new Cs;t.name=`city`;let n=function(){let e=new fs({transparent:!0,depthWrite:!1,uniforms:{drift:{value:0},cover:{value:0}},vertexShader:`
      varying vec2 at;
      void main() {
        at = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float drift, cover;
      varying vec2 at;
      void main() {
        float x = at.x * 28.0 + drift;
        float edge = 0.76 + 0.04 * sin(x) + 0.035 * sin(2.1 * x) + 0.02 * sin(4.2 * x);
        float bank = (1.0 - smoothstep(edge - 0.28, edge, at.y)) * smoothstep(0.0, 0.20, at.y);
        float folds = 0.5 + 0.25 * sin(x * 1.5 + at.y * 12.0) + 0.25 * sin(x * 0.6 - at.y * 9.0);
        vec3 waterLight = mix(vec3(0.33, 0.61, 0.72), vec3(0.83, 0.96, 1.0), folds);
        gl_FragColor = vec4(waterLight, cover * bank * (0.87 + 0.1 * folds));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),t=new ts(new gl(148,47),e);return t.renderOrder=6,t.visible=!1,t}();t.add(n);let r=null,i=TP,a=!1,o=null,s=0,c=1,l=0,u=null,d=!1,f=!1,p=0,m=!1;function h(e){r&&(t.remove(r.group),m2(r.group)),(r=e)&&t.add(r.group)}async function g(t,n,r){let i=null;try{let a=await r8(t);if(!a||n!==p||d)return;let o=u2(a.skyline);if(i=o.picture,await o.ready,n!==p||(r&&await e(i.group,()=>n===p),n!==p))return;h(i),i=null,f=!0}catch(e){console.warn(`city:`,e)}finally{i&&m2(i.group)}}function _(e,t=!1){return e===u&&t===d?!1:(u=e,d=t,f=!1,p++,h(e?CP(e):null),!0)}let v=()=>{m=!0};return window.addEventListener(`online`,v),{group:t,async prepare(e){_(e),f||await g(e,++p,!1)},aim({show:e,dt:t,reduced:n}){if(e?.type!==`map`)return o=null,s=l=0,c=1,{mist:s,sky:c};let{city:r,locked:i}=e,a=d&&u===r,h=_(r,i),v=!i&&o8(r)&&!f,y=a8(r)||!o8(r),b=r!==o||h;return b?(o=r,s=v||a?1:0,c=+!!y):(v||(s=Math.max(0,s-t/nF)),y&&(c=Math.min(1,c+t/nF))),(b||m)&&(i||!f)&&(i?r8(r):g(r,++p,!0)),m=!1,i&&(s=1),i?l=1:n||b&&!a?l=0:v||(l=Math.max(0,l-t/nF)),{mist:J(0,1,s),sky:J(0,1,c)}},update(e){X.townLight.value.setRGB(0,0,0);let{swim:o,show:s}=e,c=s?.type===`map`?s:null,u=o.phase===`arrival`;if(n.visible=!!c&&l>0,s&&!c&&_(null),!r)return;let d=q(wP,TP,b1(o.progress*1.08));if(c?d=tF:u&&(a||(i=d),d=q(i,EP,J(0,eF,o.phaseT))),a=u,m8.shape.value.z=u||c?e.z+d:1e5,t.visible=c!==null||s===null&&(e.camera.position.y>-.2||d<130),!t.visible)return;r.group.position.z=-d;let f=u||c?1:J(0,.5,o.gloom);r.update(e,d,f),X.town.value.x=d,X.townLight.value.setHex(r.light[0]).multiplyScalar(r.light[1]*f),n.visible&&(n.position.set(0,14+18*(1-l),-d+12),n.material.uniforms.drift.value=e.reduced?0:e.time*.14,n.material.uniforms.cover.value=J(0,1,l))},dispose(){window.removeEventListener(`online`,v),p++,h(null),n.geometry.dispose(),n.material.dispose()}}}var iF=20;function aF({me:e,boss:t}){if(t?.id!==`eel`||t.act!==`weave`)return t?.parts.find(n=>n.state===`open`&&Math.abs(t.x+n.x-e.x)<n.r+.3&&Math.abs(t.y+n.y-e.y)<n.r+.6)}function oF(e,t){let n=Array.from({length:3},()=>{let n=new ts(t,new fs({uniforms:{uOpen:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 vAt;
        void main() {
          vAt = position.xy;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform float uOpen;
        varying vec2 vAt;
        void main() {
          float r = length(vAt);
          if (uOpen > 0.5) {
            float rim = 1.0 - smoothstep(0.025, 0.075, abs(r - 0.78));
            gl_FragColor = vec4(1.0, 0.94, 0.58, rim);
          } else {
            gl_FragColor = vec4(0.045, 0.025, 0.09, 0.75 * (1.0 - smoothstep(0.55, 1.0, r)));
          }
        }`}));return n.visible=!1,n.renderOrder=22,e.add(n),n});return{update({swim:e,show:t,z:r}){let i=e.boss,a=!t&&e.phase===`boss`&&i?.id===`eel`&&i.act===`weave`;n.forEach((e,t)=>{let n=a?i.parts[t+1]:void 0;e.visible=!!n&&n.state!==`gone`,n&&i&&(e.position.set(i.x+n.x,i.y+n.y,r-i.z-n.z+1.2),e.scale.setScalar(n.r*1.55),e.material.uniforms.uOpen.value=Number(n.state===`open`))})},dispose(){n.forEach(e=>e.material.dispose())}}}function sF(e,t){let{boss:n,me:r}=e;if(n){if(t===`lane`){let[e,t]=n.data;return{x:e+(e>0?-3:3),y:t,z:r.z+14,r:1.25}}if(t===`ice`){let t=e.things.find(e=>e.skin===`iceberg`&&e.mood!==`gone`&&e.z>r.z+4);if(t)return{x:t.x,y:t.y,z:t.z-t.hz,r:t.hx}}if(t===`rocket`){let t=e.bubbles.find(e=>e.skin===`rocket`&&e.foe&&Number.isFinite(e.age)&&e.z>r.z+3);if(t)return{x:t.x,y:t.y,z:t.z,r:1.1}}if(t===`crack`||t===`arm`){let e=n.parts.find(e=>e.state===`open`&&e.name.startsWith(t));if(e)return{x:n.x+e.x,y:n.y+e.y,z:n.z+e.z-1,r:e.r*(t===`crack`?1.95:1.35)}}}}function cF(){let e=new go,t={value:new nr},n={value:new L};e.setAttribute(`position`,new H([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let r=new fs({uniforms:{...uv,uAt:t,uFeel:n},transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`
      uniform vec4 uAt;
      varying vec2 vAt;
      void main() {
        vAt = position.xy * 1.25;
        gl_Position = projectionMatrix * viewMatrix * vec4(uAt.xyz + position * uAt.w * 1.25, 1.0);
      }`,fragmentShader:`
      uniform vec2 uFeel;
      uniform float uTime, uGloom;
      varying vec2 vAt;
      void main() {
        // A ripple of light: uneven around the edge, and it turns slowly. In line it closes and gets clear.
        float r = length(vAt), a = atan(vAt.y, vAt.x);
        float wave = 0.018 * sin(a * 3.0 + uTime * 1.7) * (1.0 - uFeel.x), d = abs(r - 0.9 + wave);
        float line = smoothstep(0.075, 0.0, d) + 0.32 * smoothstep(0.3, 0.0, d);
        line *= mix(0.55 + 0.45 * sin(a * 2.0 - uTime * 0.8), 1.0, uFeel.x);
        vec3 c = mix(vec3(0.55, 0.85, 1.0), vec3(1.0, 0.93, 0.74), uFeel.x);
        gl_FragColor = vec4(c * line * uFeel.y, 1.0);
      }`}),i=new ts(e,r),a=new Cs;i.frustumCulled=!1,i.renderOrder=21,a.name=`marks`,a.add(i);let o=oF(a,e),s=function(e){let t=new ts(e,new fs({transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 at;
      void main() {
        at = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 at;
      void main() {
        float r = length(at), a = atan(at.y, at.x);
        float line = 1.0 - smoothstep(0.035, 0.085, abs(r - 0.81));
        float arc = smoothstep(0.18, 0.38, abs(sin(a * 2.0)));
        gl_FragColor = vec4(1.0, 0.97, 0.69, line * arc);
      }
    `}));return t.visible=!1,t.renderOrder=22,t}(e);a.add(s);let c=0,l=0,u=0,d=-3,f=iF,p=1.15;return{group:a,update(e){let{swim:r,show:a,dt:m,x:h,y:g,z:_,lead:v}=e,y=!a&&(r.phase===`swim`||r.phase===`boss`||r.phase===`bossIntro`);o.update(e);let b=y&&e.bossLesson?sF(r,e.bossLesson):void 0;s.visible=!!b,b&&(s.position.set(b.x,b.y,_-b.z),s.scale.setScalar(b.r));let{aim:x,boss:S}=r,C=y&&x?.id?r.things.find(e=>e.id===x.id):void 0,w=y&&S?aF(r):void 0;c=Y(c,C||w?1:0,14,m),l=Y(l,+!!y,3,m),i.visible=l>.02;let T=0,E=-.05,D=iF,O=1.15;C?(T=C.x+C.vx*v-h,E=C.y+C.vy*v-g,D=C.z+C.vz*v-_,O=Math.max(C.hx*1.15,D*.034)):w&&S&&(T=S.x+w.x-h,E=S.y+w.y-g,D=S.z+w.z-_,O=w.r*.8);let k=l<.05?1e3:16;if(u=Y(u,T,k,m),d=Y(d,E,k,m),f=Y(f,D,k,m),p=Y(p,O,k,m),t.value.set(h+u,g+d,-f,p),n.value.set(c,l*(.3+.5*c)*(1-.35*X.gloom.value)),!y)return;let A=X.gloom.value;for(let t of r.things){let n=_-t.z-t.vz*v,r=t.x+t.vx*v;if(!(n>4||t.mood===`gone`)){if(t.kind===`boat`){let e=.35+.65*A,i=Math.min(t.y-t.hy,-.3);for(let i of[-1,1])for(let a=0;a<4;a++)Z.add(r+i*(t.hx*.9+a*.33),-.56,n-t.hz*(.6+a*.42),1.45+a*.38,0xcfeaff,(.36-a*.075)*e,.24);Z.add(r,i-.2,n,t.hx*2.1,0x9fd4ff,.34*e)}if(t.kind===`chest`){let i=J(.7,1.4,t.hx),a=J(8,45,-n),o=.9+.1*Math.sin(e.time*2.2+t.id);if(Z.addFar(r,t.y+t.hy*.4,n,1.4+i*1.5+a*1.6,0xffc04a,(.3+.3*i)*(.35+.65*a)*o),i)for(let e=1;e<=3;e++)Z.addFar(r,t.y+e*1.7,n,1.3-e*.2,0xffd98a,.2*i*(1-e*.24)*a*o);Tv.add(r,t.y+.8,n,6+4*i,0xffb648,.8*o)}}}},dispose(){o.dispose(),s.material.dispose(),e.dispose(),r.dispose()}}}var lF=170;function uF(){let e=new gl(2,2,4,4),t=new lu;t.index=e.index,t.setAttribute(`position`,e.attributes.position);let n=new ic(new Float32Array(680),4).setUsage(xt),r=new ic(new Float32Array(lF),1).setUsage(xt);t.setAttribute(`aAt`,n),t.setAttribute(`aPower`,r),t.instanceCount=1;let i=new fs({uniforms:{...uv,uLand:m8.shape},transparent:!0,depthWrite:!1,vertexShader:`${fv}${y8}
      attribute vec4 aAt;
      attribute float aPower;
      varying vec2 vOn;
      varying float vPower;
      void main() {
        vOn = position.xy;
        // Under the thing on one side, and as long as the sun is low on the other.
        vec2 away = -uKeyDir.xz / uKeyDir.y * aAt.w * 0.45, way = normalize(away + 0.0001), side = vec2(-way.y, way.x);
        vec2 p = vec2(aAt.x, uLand.w - aAt.y) + away * 0.5 + way * position.x * (aAt.z + length(away) * 0.5) + side * position.y * aAt.z;
        vec3 w = vec3(p.x, floorAt(vec2(p.x, uLand.w - p.y)), p.y);
        // Over the edge of a cliff this coarse sheet would hang in the water, so there it fades.
        float ledge = smoothstep(2.2, 0.8, abs(w.y - floorAt(aAt.xy)));
        vPower = ledge * aPower * seaHaze(w).a * (1.0 - 0.45 * uGloom) * (1.0 - smoothstep(-1.5, -0.4, w.y));
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
        // The ground is a coarser sheet than this one, so this one steps a little toward the eye.
        gl_Position.z -= 0.0035 * gl_Position.w;
      }`,fragmentShader:`
      varying vec2 vOn;
      varying float vPower;
      void main() {
        float d = 1.0 - dot(vOn, vOn);
        if (d <= 0.0) discard;
        gl_FragColor = vec4(0.012, 0.03, 0.09, d * d * (3.0 - 2.0 * d) * vPower);
      }`}),a=new ts(t,i);a.name=`shade`,a.frustumCulled=!1,a.renderOrder=2;let o=1,s=(e,t,i,a,o,s)=>{n.setXYZW(e,t,i,a,o),r.setX(e,s)};return{mesh:a,begin(){o=1},add(e,t,n,r){o<lF&&s(o++,e,t,n,r,.62)},flush(){t.instanceCount=o,n.needsUpdate=r.needsUpdate=!0},update(e){let t=Math.max(0,e.y+11.3);s(0,e.x+t*.5,e.z,.7+t*.09,.1,e.show?0:.62/(1+t*.13));for(let[e,t]of[[n,4],[r,1]])e.clearUpdateRanges(),e.addUpdateRange(0,o*t),e.needsUpdate=!0},dispose(){t.dispose(),e.dispose(),i.dispose()}}}var dF=16,fF=9,pF=7,mF=3,hF={low:2.6,mid:5.5,high:8},gF={low:30,mid:46,high:64},_F=1.02,vF={low:38e3,mid:66e3,high:94e3},yF={low:700,mid:0,high:0},bF=62,xF=8.8,SF=-10.4,CF={low:0,mid:1,high:2},wF=new on,TF=new gi,EF=new R,eI=new R,tI=new V,nI=({file:e,part:t,dress:n})=>`${e} ${t}${n?` dressed`:``}`,rI=e=>(e.index??e.attributes.position).count/3;function iI(){let e=new Cs;e.name=`scenery`;let t=uF(),n=[],r=[],i=1,a=1e3,o=`high`,s=!0,c=Array.from({length:pF},()=>({chunk:-1e6,count:0,copies:[]})),l=new Map,u=new Set,d=new Set,f=0;async function p(e,t=f){let n=nI(e);if(l.has(n))return;if(e.make){let t=e.make(!1),r=e.make(!0);t.computeBoundingBox(),l.set(n,{name:e.part,near:t,far:r,maps:{},skin:null,shapes:[],size:t.boundingBox}),u.add(n);return}let r=await l2(e.file);if(t!==f||!d.has(n)||!r.names.includes(e.part)||l.has(n))return;let i=r.part(e.part);l.set(n,e.dress?{...i,near:e.dress(i,!1),far:e.dress(i,!0)}:i),e.dress&&u.add(n)}function m(){for(let{copies:t}of n)e.remove(t.group),t.dispose();n=[];for(let e of h.values())e.dispose();h.clear();for(let e of c)e.chunk=-1e6;for(let e of S)e.id=-1,e.count=0}let h=new Map;function g(t=1/0){for(let i of r)for(let r of Object.values(i.props)){let a=l.get(nI(r));if(!a||n.some(e=>e.look===i&&e.prop===r))continue;let{map:o}=a.maps,s=`${r.file} ${o?.uuid} ${JSON.stringify(r.look)}`;h.has(s)||(h.set(s,ny({...a.maps,...r.look})),h.set(`${s} far`,ny({...o&&{map:o},...r.look,fade:!1})));let c=h2(a,h.get(s),r.room,h.get(`${s} far`));if(e.add(c.group),n.push({look:i,prop:r,copies:c,wide:Math.max(a.size.max.x,-a.size.min.x,a.size.max.z),halfX:Math.max(a.size.max.x,-a.size.min.x),halfZ:Math.max(a.size.max.z,-a.size.min.z),tall:a.size.max.y,near:rI(a.near),far:rI(a.far),full:0,extra:0}),--t===0)return!1}return!0}let _=``;function v(e,t){e.length&&(_=`loading`,Promise.allSettled(e.map(e=>p(e,t))).then(e=>{if(t===f){_=`there`;for(let t of e)t.status===`rejected`&&console.warn(`scenery:`,t.reason)}}))}function y(e){if(_===`there`&&by()&&g(1)){_=``;for(let t of c)t.chunk*dF>e+bF&&(t.chunk=-1e6);for(let t of S)t.z>e+bF&&(t.id=-1)}_||b||(b=!0,v(r.flatMap(e=>Object.values(e.props)).filter(e=>e.late&&!l.has(nI(e))),f))}let b=!1;function x(e,t,r,i=!1,a=0,o=0){return(s,c,l,{size:u=1,tall:d=u,yaw:f=0,tilt:p=0,thin:m=1,up:h=0,y:g,color:_=0xffffff,rank:v=0}={})=>{let y=r(a+c),b=o+l,x=n.findIndex(e=>e.look===t&&e.prop===t.props[s]);if(!y||x<0)return!1;let S=a+c;if(!i&&(g??v8(S,b)+h)+n[x].tall*d>SF){let e=(Math.abs(Math.cos(f))*n[x].halfX*m+Math.abs(Math.sin(f))*n[x].halfZ)*u+Math.abs(p)*n[x].tall*d;Math.abs(S)<xF+e&&(S=(S<0?-1:1)*(xF+e))}let C=e.copies[e.count]??={row:0,rank:0,matrix:new B,color:new V,x:0,y:0,z:0,size:1,wide:1,tall:1,low:!0};e.count++;let w=n[x].wide*u*.75,T=g??(w>1?Math.min(v8(S,b),v8(S-Math.sign(S)*w,b),v8(S,b-w)):v8(S,b))+h;return wF.setFromEuler(TF.set(p,f,p*.6)),C.matrix.compose(EF.set(S,T,-b),wF,eI.set(u*m,d,u)),C.color.setHex(_),Object.assign(C,{row:x,rank:v,x:S,y:T+(t.props[s].halo?.up??0)*d,z:b,size:u,wide:n[x].wide*u,tall:n[x].tall*d,low:g===void 0?h<.3:g<-11.5}),!0}}let S=Array.from({length:12},()=>({chunk:0,count:0,copies:[],id:-1,z:0,seen:!1})),C=[...c,...S];function w(e){let t=!1;for(let e of S)e.seen=!1;for(let a of e.swim.things){if(a.kind!==`hazard`||a.skin!==`ridge`)continue;let o=S.find(e=>e.id===a.id);if(!o){if(!(o=S.find(e=>e.id<0)))break;Object.assign(o,{id:a.id,z:a.z-a.hz,count:0});let s=i8(s8(e.swim)?l8(e.swim,a.z).here:e.swim.theme),c=s.ridge?s:r.find(e=>e.ridge);c?.ridge?.({x:a.hx,y:a.hy,z:a.hz},w2(i+a.id*977),x(o,c,()=>!0,!0,a.x,a.z),e=>n.some(t=>t.look===c&&t.prop===c.props[e])),t=!0}o.seen=!0}for(let e of S)!e.seen&&e.id>=0&&(e.id=-1,e.count=0,t=!0);return t}function T(e,t,{swim:n}){e.chunk=t,e.count=0;let o=t*dF,s={z:o,long:dF,share:o/a,deep:_8(o+dF/2),floorAt:v8},c=s8(n);if(c){let{here:r,other:a,side:l}=l8(n,o+dF/2),u=e=>w2(i*7919+t*131+e);i8(r).compose(s,u(0),x(e,i8(r),e=>!l||e*l<0)),l&&i8(a).compose(s,u(1),x(e,i8(a),e=>e*l>0)),c.guests(s,u(2),t=>x(e,t===`own`?c.own:i8(t),()=>!0),r,l,a);return}let l=i8(n.theme).id,u=i8(n.nextTheme).id,d=n.themeMix;for(let n of r){let r=n.id===l&&n.id===u?1:n.id===l?1-d:n.id===u?d:0;if(r<=0)continue;let a=w2(i*7919+t*131),o=w2(i*31+t*17+5),c=x(e,n,()=>o()<r);n.compose(s,a,c)}}let E=-1e6,D=[],O=0,k=e=>Math.max(e.wide,e.tall*.4)*gF[o],A=1;function ee(e){let t=0;for(let r=0;r<O;r++){let{copy:i,ahead:a}=D[r],s=n[i.row];a>k(i)*e||(t+=a>i.wide*hF[o]*e+mF?s.far:s.near)}return t}function te(e,r,i){O=0;for(let t of C){let a=t.chunk-e;for(let e=0;e<t.count;e++){let s=t.copies[e],c=s.z-r,l=s.wide;if(s.rank>CF[o]||a>=(n[s.row].prop.reach??pF)||c<-3.5-l||Math.abs(s.x-i)>(c+5+mF)*_F+l+5)continue;let u=D[O++]??={copy:s,ahead:c};u.copy=s,u.ahead=c}}for(A=Math.abs(r-E)>9?1:Math.min(1,A+.06);A>.2&&ee(A)>vF[o];)A-=.05;E=r;for(let e of n)e.copies.begin(),e.full=e.extra=0;t.begin();let a=(e,t)=>t>e.wide*hF[o]*A+mF;for(let e=0;e<O;e++){let{copy:t,ahead:r}=D[e],i=n[t.row];r>k(t)*A||(a(t,r)?i.extra+=i.near-i.far:i.full++)}for(let e=0;e<O;e++){let{copy:r,ahead:i}=D[e],s=n[r.row];i>k(r)*A||(s.copies.put(r.matrix,r.color,a(r,i)&&!(s.full&&s.extra<=yF[o])),r.low&&r.wide>(o===`low`?1:.5)&&i<(o===`low`?26:40)&&t.add(r.x,r.z,Math.min(r.wide*1.15,4.4),Math.min(r.tall,6)))}for(let{copies:e}of n)e.flush();t.flush()}function j(e){let t=X.gloom.value;if(!(t<.2))for(let r of c)for(let i=0;i<r.count;i++){let a=r.copies[i],s=n[a.row].prop.halo,c=e.z-a.z;if(!s||c>2||a.rank>CF[o])continue;let l=(a.x*7.13+a.z*3.7)%1,u=Math.min(1,Math.max(0,(t-.22-.3*Math.abs(l))*12));if(!u)continue;let d=s.strength*u*(.8+.2*Math.sin(e.time*1.3+l*40));tI.setHex(s.color).multiply(a.color),Z.add(a.x,a.y,c,s.radius*a.size,tI,d),Tv.add(a.x,a.y,c,s.radius*a.size*4.5,tI,d*6)}}return{group:e,shade:t.mesh,restart(e,t){i=e,a=t;for(let e of c)e.chunk=-1e6;for(let e of S)e.id=-1,e.count=0},async use(e,t=!1){let n=++f;d=new Set(e.flatMap(e=>Object.values(e.props).map(nI)));let i=e.length===r.length&&e.every((e,t)=>e===r[t]);i||m();for(let[e,t]of l)d.has(e)||(u.delete(e)&&(t.near.dispose(),t.far!==t.near&&t.far.dispose()),l.delete(e));let a=l.size,o=e.flatMap(e=>Object.values(e.props));_=``,b=t,t&&v(o.filter(e=>e.late&&!c2(e.file)),n);for(let e of await Promise.allSettled(o.filter(e=>!e.late||c2(e.file)).map(e=>p(e,n))))e.status===`rejected`&&console.error(`scenery:`,e.reason);r=e,i&&l.size===a||g()},update(n){e.position.z=n.z,n.warming&&y(n.z);let r=Math.floor((n.z-fF)/dF),i=w(n)||s;for(let e=r;e<r+pF;e++){let t=c[(e%pF+pF)%pF];t.chunk!==e&&(T(t,e,n),i=!0)}(i||Math.abs(n.z-E)>mF)&&te(r,n.z,n.x),s=!1,t.update(n),j(n)},setTier(e){o=e,s=!0},dispose(){f++,m();for(let e of u){let t=l.get(e);t.near.dispose(),t.far!==t.near&&t.far.dispose()}u.clear(),l.clear(),t.dispose()}}}var aI=14,oI=74,sI={low:[36,52],mid:[42,60],high:[52,76]},cI={sand:4.8,shells:4,rock:5,mask:240/7},lI=(e,t,n,r=128)=>{let i=new rc(new Uint8Array([e,t,n,r]),1,1);return i.needsUpdate=!0,i},uI={sand:{value:new V},shore:{value:new V},rock:{value:new V},dustA:{value:new V},dustB:{value:new V},ripples:{value:.7},dust:{value:new V},crumbs:{value:0}},dI=new V,fI=(e,t)=>e===void 0?t.setRGB(.62,.47,.32):t.setHex(e);function pI([e,t]){let n=[],r=[],i=114/t;for(let r=0;r<=t;r++)for(let t=0;t<=e;t++){let a=t/e*2-1;n.push(oI*(a*.45+a*a*a*.55),0,aI-r*i)}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let i=n*(e+1)+t,a=i+e+1;r.push(i,i+1,a,a,i+1,a+1)}let a=new go;return a.setAttribute(`position`,new H(n,3)),a.setIndex(r),{g:a,step:i}}function mI(){let e={value:0},t=[lI(222,190,148),lI(128,128,255),lI(90,40,128)],n={uSandMap:{value:t[0]},uSandRelief:{value:t[1]},uShellMap:{value:t[0]},uRockMap:{value:t[0]},uRockRelief:{value:t[1]},uWhere:{value:t[2]}},r={value:t[0]},i={value:0},a=new fs({uniforms:{...uv,...n,uNextMap:r,uTurn:i,uLand:m8.shape,uSlide:e,uSand:uI.sand,uShore:uI.shore,uRock:uI.rock,uDustA:uI.dustA,uDustB:uI.dustB,uRipples:uI.ripples,uDust:uI.dust,uCrumbs:uI.crumbs},vertexShader:`${fv}${pv}${y8}
      uniform float uSlide;
      varying vec4 vHaze, vCaustic, vLamp, vMix;
      varying vec3 vN, vPlace, vDrink, vBounce, vView;
      void main() {
        // The sheet moves in whole cells against the sea, so its corners never swim over the ground.
        vec3 p = vec3(position.x, 0.0, position.z + uSlide);
        vec2 at = vec2(p.x, uLand.w - p.z);
        p.y = floorAt(at);
        float dx = floorAt(at + vec2(0.7, 0.0)) - p.y, dz = floorAt(at + vec2(0.0, 0.7)) - p.y;
        vN = normalize(vec3(-dx, 0.7, dz));
        vHaze = seaHaze(p);
        vCaustic = causticUv(p);
        vLamp = lampAt(p);
        vBounce = glowAt(p, vN);
        vPlace = vec3(p.x, p.y, p.z - uTravel);
        vView = cameraPosition - p;
        float z = vPlace.z * 0.02618;
        vMix = vec4(
          // Rock comes through where the ground is steep.
          smoothstep(0.95, 0.74, vN.y) + deepAt(at.y) * 0.22
            // In the sun a channel of sand runs between two reefs of old stone.
            + smoothstep(8.5, 13.0, abs(p.x) + 1.6 * sin(at.y * 0.21) + 1.1 * sin(at.y * 0.47 + p.x)) * 0.6,
          exp(min(p.y, 0.0) * 0.045),
          1.0 / (1.0 + dot(p - uMe, p - uMe) * 0.006),
          // Broad fields of finer and coarser, lighter and darker sand.
          sin(z * 4.0 + 1.3 * sin(p.x * 0.13)) * 0.5 + sin(p.x * 0.21 - z * 7.0 + 1.0) * 0.5);
        // Seen from above, water drinks the red light first: sand turns turquoise with depth.
        vDrink = cameraPosition.y > 0.0 ? exp(min(p.y, 0.0) * vec3(0.15, 0.012, 0.02)) : vec3(1.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`${fv}${pv}
      uniform vec3 uSand, uShore, uRock, uDustA, uDustB;
      uniform float uTurn;
      uniform float uRipples, uCrumbs;
      uniform vec3 uDust;
      varying vec4 vHaze, vCaustic, vLamp, vMix;
      varying vec3 vN, vPlace, vDrink, vBounce, vView;
      uniform sampler2D uSandMap, uNextMap, uSandRelief, uShellMap, uRockMap, uRockRelief, uWhere;
      void main() {
        float far = length(vView), full = step(0.5, uRich);
        vec2 at = vPlace.xz, dx = dFdx(at), dy = dFdy(at);
        // Which ground lies here. The lowest tier takes the broad waves of the corners, the others a painted mask with finer edges.
        vec3 where = uRich > 0.5 ? texture2D(uWhere, at / ${cI.mask.toFixed(4)}, 2.6).rgb : vec3(0.0, 0.3 + 0.3 * vMix.w, 0.5 + 0.5 * vMix.w);
        float rocky = clamp(vMix.x * 1.5 + (where.g - 0.62) * 0.95, 0.0, 1.0) * smoothstep(-0.6, -3.0, vPlace.y);
        vec4 ground = vec4(0.0);
        float field = smoothstep(-0.1, 1.1, vMix.w + (where.b - 0.5) * 1.6);
        vec3 lean = vec3(0.0, 0.0, 1.0);
        float rock = 0.0;
        if (rocky > 0.04) {
          ground = textureGrad(uRockMap, at / ${cI.rock.toFixed(1)}, dx / ${cI.rock.toFixed(1)}, dy / ${cI.rock.toFixed(1)});
          // Sand lies in the low places first.
          rock = smoothstep(-0.22, 0.34, ground.a - 1.08 + rocky * 1.12);
          // A thin dust of sand lies on all of it, so rock and sand belong together.
          ground.rgb = mix(ground.rgb, uDust * (0.5 + 0.7 * ground.a), 0.42) * uRock;
        }
        if (rock < 0.99) {
          // Ripples lie in fields. In the calm sand between them the same picture is read softly.
          float bend = 0.75 * sin(at.x * 0.29 + sin(at.y * 0.10472)) + 0.3 * sin(at.x * 0.83 + at.y * 0.20944), calm = 0.42 * (1.0 - field) * (1.0 - field) * (1.0 - uCrumbs);
          vec4 soft = textureGrad(uSandMap, vec2(at.x, at.y + bend) / ${cI.sand.toFixed(1)}, (dx + vec2(calm, 0.0)) / ${cI.sand.toFixed(1)}, (dy + vec2(0.0, calm)) / ${cI.sand.toFixed(1)});
          if (uTurn > 0.0) soft = mix(soft, textureGrad(uNextMap, vec2(at.x, at.y + bend) / ${cI.sand.toFixed(1)}, dx / ${cI.sand.toFixed(1)}, dy / ${cI.sand.toFixed(1)}), uTurn);
          // Rubble and broken shells gather where the rock begins.
          float shell = max(where.r, smoothstep(0.12, 0.42, rocky)) * full * (1.0 - uCrumbs);
          if (shell > 0.03) {
            vec4 shells = textureGrad(uShellMap, at / ${cI.shells.toFixed(1)}, dx / ${cI.shells.toFixed(1)}, dy / ${cI.shells.toFixed(1)});
            soft = mix(soft, shells, smoothstep(-0.12, 0.12, shells.a - 1.0 + shell * 1.15));
          }
          soft.rgb *= mix(uShore, uSand, smoothstep(-0.5, -3.5, vPlace.y));
          ground = mix(soft, ground, rock);
        }
        // Fine relief is only worth its look where it is larger than a pixel.
        if (full * step(far, 30.0) > 0.5) {
          vec2 r = rock > 0.5 ? texture2D(uRockRelief, at / ${cI.rock.toFixed(1)}).xy : texture2D(uSandRelief, vec2(at.x, at.y + 0.75 * sin(at.x * 0.29 + sin(at.y * 0.10472)) + 0.3 * sin(at.x * 0.83 + at.y * 0.20944)) / ${cI.sand.toFixed(1)}).xy;
          lean.xy = (r * 2.0 - 1.0) * mix(uRipples * field, 1.2, rock) * smoothstep(30.0, 12.0, far);
        }
        vec3 n = normalize(vN + vec3(lean.x, 0.0, lean.y));
        vec3 base = ground.rgb * (0.74 + 0.5 * where.b);
        float shade = 0.72 + 0.4 * ground.a, wide = vMix.w + (where.b - 0.5) * 0.9;
        float key = max(dot(n, uKeyDir), 0.0);
        float pool = vPlace.y > 0.0 ? 1.0 : mix(1.0, 0.1 + 1.15 * poolAt(at - uKeyDir.xz / uKeyDir.y * vPlace.y), uPools);
        float net = causticAt(vCaustic.xy, vCaustic.zw) * uCaustics * pool / (1.0 + far * 0.02);
        vec3 light = mix(uLightLow, uLightTop, n.y * 0.5 + 0.5) * shade + uLightKey * vMix.y * pool * (key * 0.8 + net * 1.7);
        light += uLampColor * vLamp.w * (max(dot(n, vLamp.xyz), 0.0) * 1.7 + 0.2) * shade + vBounce * shade * 1.7;
        vec3 c = mix(vHaze.rgb, base * light * vDrink, vHaze.a);
        // Living dust: sleeps in the sun, wakes with the dark and shines where the swimmer passes.
        float on = smoothstep(0.45, 0.75, uGloom + (vMix.w) * 0.12);
        if (on > 0.0) {
          vec4 fine = texture2D(uTile, at / 6.0);
          float dots = fine.a * (0.4 + 0.35 * sin(uTime * 0.9 + fine.g * 20.0 + vMix.w * 6.0)) * smoothstep(-0.2, 0.7, wide);
          c += mix(uDustA, uDustB, smoothstep(-0.3, 0.3, vMix.w)) * dots * on * (0.12 + 1.5 * vMix.z) * vHaze.a;
        }
        gl_FragColor = vec4(finish(c), 1.0);
      }`}),{g:o,step:s}=pI(sI.high),c=new ts(o,a);c.name=`floor`,c.frustumCulled=!1,c.renderOrder=1;let l=null,u=new Map,d=t[0];return{mesh:c,retainedMaps:()=>[d,...u.values(),...Object.entries(n).filter(([e])=>e!==`uSandMap`).map(([,e])=>e.value)],async dress(e,t){let i=new Set(t.map(({ground:e})=>e.map));for(let e of u.keys())i.has(e)||u.delete(e);n.uSandMap.value=r.value=d,await Promise.all([this.basics(e),...t.map(async({ground:{map:e}})=>{e&&!u.has(e)&&await r2(e).then(t=>u.set(e,t),e=>console.error(`floor:`,e))})])},basics:e=>l??=(async()=>{let t=[[`uSandMap`,`seabed-sand`,!0],[`uSandRelief`,`seabed-sand-relief`,!1],[`uShellMap`,`seabed-shells`,!0],[`uRockMap`,`seabed-rock`,!0],[`uRockRelief`,`seabed-rock-relief`,!1],[`uWhere`,`seabed-mask`,!1]].filter(([t])=>e!==`low`||t===`uSandMap`||t===`uRockMap`);(await Promise.allSettled(t.map(([,e,t])=>r2(e,t)))).forEach((e,r)=>{e.status===`fulfilled`?n[t[r][0]].value=e.value:console.error(`floor:`,e.reason)}),d=n.uSandMap.value})(),update(t,a,o,c){let l=u.get(a.ground.map??``),f=u.get(o.ground.map??``);n.uSandMap.value=l??d,r.value=f??d,i.value=l===f?0:c;let p=a.ground.crumbs,m=o.ground.crumbs;uI.crumbs.value=(p===void 0?0:1-c)+(m===void 0?0:c),fI(p,uI.dust.value).lerp(fI(m,dI),c),m8.shape.value.w=t.z,e.value=(t.z%s+s)%s},setTier(e){c.geometry.dispose(),{g:o,step:s}=pI(sI[e]),c.geometry=o},dispose(){c.geometry.dispose(),a.dispose();for(let e of t)e.dispose()}}}var hI=[`top`,`mid`,`low`,`sun`,`skyTop`,`skyLow`,`above`,`below`,`key`],gI=({exposure:e,contrast:t,color:n,corners:r,shade:i,shine:a,pools:o,net:s,haze:c,spill:l,from:u})=>[e,t,n,r,...yI(i).toArray(),...yI(a).toArray(),o,s,c,l,u],_I=[],vI={top:X.top.value,mid:X.mid.value,low:X.low.value,sun:X.sunGlow.value,skyTop:X.skyTop.value,skyLow:X.skyLow.value,above:X.lightTop.value,below:X.lightLow.value,key:X.lightKey.value},yI=([e,t])=>new V(e).multiplyScalar(t),bI=e=>Object.fromEntries(hI.map(t=>[t,yI(e[t])])),xI=e=>({sand:new V(e.sand),rock:new V(e.rock),nightSand:new V(e.nightSand),nightRock:new V(e.nightRock),dustA:new V(e.dust[0]),dustB:new V(e.dust[1])}),SI=.3,CI=.4,wI=11,TI=(e,t,n)=>{for(let r of hI)e[r].lerp(t[r],n);return e},EI=(e,t,n)=>e.map((e,r)=>r===wI?e:q(e,t[r],n)),eL=new Map;function tL(e){let t=eL.get(e);if(!t){let{sunny:n,dusk:r,deep:i}=e.water,a=bI(n),o=gI(n.grade),s=xI(e.ground);s.nightSand.lerp(s.sand,CI),s.nightRock.lerp(s.rock,CI),eL.set(e,t={moments:[a,TI(bI(r),a,SI),TI(bI(i),a,CI)],grades:[o,EI(gI(r.grade),o,SI),EI(gI(i.grade),o,CI)],ground:s})}return t}var nL=new V,rL=new V;function iL(e,t,n,r){let[i,a,o]=t.moments;return r<.5?e.lerpColors(i[n],a[n],r*2):e.lerpColors(a[n],o[n],r*2-1)}var aL=({grades:[e,t,n]},r,i)=>i<.5?q(e[r],t[r],i*2):q(t[r],n[r],i*2-1);function oL(e,t,n,r,i,a){let{swim:o}=e,s=b1(i),c=tL(t),l=tL(n);X.time.value=e.time%3600,X.gloom.value=s,X.travel.value=(e.z%240+240)%240;for(let e=0;e<c.grades[0].length;e++)_I[e]=q(aL(c,e,s),aL(l,e,s),r);let[u,d,f,p,m,h,g,_,v,y,b,x,S,C,w]=_I;X.curve.value.set(u,d,f,p),X.shadeTint.value.setRGB(m,h,g),X.shineTint.value.setRGB(_,v,y);let T=({ceiling:t})=>t?o.phase===`arrival`||e.show?.type===`map`?t[3]:s<.5?q(t[0],t[1],s*2):q(t[1],t[2],s*2-1):0;X.ice.value=X.iceMap.value?q(T(t),T(n),r):0,X.pools.value=b,X.caustics.value=x,X.fog.value.x=S*(1+a*a*30),X.spill.value.set(C,w),X.me.value.set(e.x,e.y,0);for(let e of hI)iL(nL,c,e,s),r>0&&nL.lerp(iL(rL,l,e,s),r),vI[e].copy(nL);let E=Math.exp(Math.min(e.camera.position.y,0)*q(.028,.012,s));for(let e of[X.top.value,X.mid.value,X.low.value])e.multiplyScalar(E);for(let[e,t,n]of[[`sand`,`sand`,`nightSand`],[`rock`,`rock`,`nightRock`],[`dustA`,`dustA`,`dustA`],[`dustB`,`dustB`,`dustB`]])nL.lerpColors(c.ground[t],c.ground[n],J(.02,.38,s)),r>0&&nL.lerp(rL.lerpColors(l.ground[t],l.ground[n],J(.02,.38,s)),r),uI[e].value.copy(nL);uI.shore.value.lerpColors(c.ground.sand,l.ground.sand,r);let D=X.rich.value>.5?0:q(t.ground.lift??0,n.ground.lift??0,r)*(1-J(.15,.6,s));if(D>0)for(let e of[uI.sand,uI.rock,uI.shore])e.value.multiplyScalar(1+D);uI.ripples.value=q(t.ground.ripples,n.ground.ripples,r),X.rim.value=J(.15,.75,s)*.85;let O=J(.35,.7,s);X.lamp.value.set(e.x,e.y+.25,-.9,O*1.7),X.fill.value=q(1.3,.92,O),X.lampColor.value.setRGB(1,q(.84,.95,O),q(.58,.87,O));let{me:k}=o;X.lampDir.value.set(b1(k.vx*.02,-.25,.25),b1(k.vy*.02,-.3,.2)-.2,-1).normalize()}function sL(){let e=new go;e.setAttribute(`position`,new H([-1,-1,0,3,-1,0,-1,3,0],3));let t=new fs({uniforms:uv,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        // The third column is a shifted or zoomed lens. Without it the open water would not meet the sheet above it.
        vec3 ray = vec3((position.xy + projectionMatrix[2].xy) / vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -1.0);
        vDir = ray * mat3(viewMatrix);
        gl_Position = vec4(position.xy, 0.99999, 1.0);
      }`,fragmentShader:`${fv}
      varying vec3 vDir;
      void main() {
        vec3 dir = normalize(vDir);
        vec3 c;
        if (cameraPosition.y < 0.0) {
          c = waterColor(dir);
        } else {
          c = skyColor(dir);
          // Behind the edge of the water sheet lies more sea, and lower down one looks through the water into its depth.
          vec3 open = mix(mix(uMid, uSkyLow, 0.35), mix(uMid, uTop, 0.4) * 0.8, smoothstep(-0.01, -0.05, dir.y));
          c = mix(c, open, smoothstep(0.0, -0.004, dir.y));
          vec2 sky = dir.xz / (max(dir.y, 0.0) + 0.16);
          vec2 drift = vec2(uTime * 0.0025, 0.0);
          float cloud = texture2D(uTile, sky * 0.11 + drift).g * 0.62 + texture2D(uTile, sky * 0.37 - drift).g * 0.38;
          // The side away from the sun is a little darker, which gives the clouds a body.
          float shade = texture2D(uTile, (sky + uSunDir.xz * 0.35) * 0.11 + drift).g - texture2D(uTile, sky * 0.11 + drift).g;
          cloud = smoothstep(0.53, 0.66, cloud) * smoothstep(0.02, 0.16, dir.y);
          float s = max(dot(dir, uSunDir), 0.0);
          vec3 puff = mix(uSkyLow * 1.12, uLightKey, 0.35 * (1.0 - uGloom)) + uSunGlow * pow(s, 10.0) * 0.5;
          puff *= clamp(1.0 - shade * 2.2, 0.72, 1.12);
          c = mix(c, puff, cloud * mix(0.85, 0.4, uGloom));
          float stars = smoothstep(0.35, 1.0, texture2D(uTile, sky * 1.3).a) * smoothstep(0.4, 0.9, uGloom) * (1.0 - cloud) * smoothstep(0.03, 0.3, dir.y);
          c += stars * vec3(0.8, 0.9, 1.0);
          float disc = smoothstep(0.9991, 0.9994, s);
          c += (uSunGlow + uSkyLow * 0.5) * (pow(s, 700.0) * 0.6 + pow(s, 90.0) * 0.18) * (1.0 - cloud * 0.6);
          c += disc * mix(vec3(1.4, 1.25, 0.9), vec3(0.75, 0.85, 1.0), uGloom) * (1.0 - cloud * 0.8);
        }
        gl_FragColor = vec4(finish(c), 1.0);
      }`}),n=new ts(e,t);return n.name=`backdrop`,n.frustumCulled=!1,n.renderOrder=3,{mesh:n,dispose(){e.dispose(),t.dispose()}}}var cL={low:9,mid:13,high:16},lL={low:70,mid:130,high:210},uL=110,dL=[3729663,0xff62d8,0x9a7bff,5111747];function fL(){let e=new hl([[0,1],[.24,.98],[.46,.91],[.66,.79],[.83,.6],[.95,.34],[1,.06],[.9,-.1],[.72,.04],[.4,.3],[0,.42]].map(([e,t])=>new L(e,t)),20);t3(e,(e,t)=>w4(.55+.45*Math.max(0,1-Math.abs(t-.1)*1.6)),(e,t)=>t<.12?1:.42);let t=[e];for(let e=0;e<7;e++){let n=e/7*6.283,r=Math.cos(n)*.55,i=Math.sin(n)*.55,a=[],o=[],s=1.8+e%3*.7;for(let e=0;e<=6;e++){let t=e/6,c=.075*(1-t*.8);a.push(r-Math.sin(n)*c,-t*s,i+Math.cos(n)*c,r+Math.sin(n)*c,-t*s,i-Math.cos(n)*c),e&&o.push(e*2-2,e*2,e*2-1,e*2-1,e*2,e*2+1)}let c=new go;c.setAttribute(`position`,new H(a,3)),c.setIndex(o),c.computeVertexNormals(),t3(c,()=>w4(.8),(e,t)=>.75+t*.2),t.push(c)}return n3(t)}function pL(){let e=new go;return e.setAttribute(`position`,new H([0,0,.5,0,.2,.1,.09,0,.12,0,-.18,.1,-.09,0,.12,0,0,-.34,0,.2,-.58,0,-.18,-.58],3)),e.setIndex([0,2,1,0,3,2,0,4,3,0,1,4,5,1,2,5,2,3,5,3,4,5,4,1,5,6,7,5,7,6]),e.computeVertexNormals(),e}function mL(){let e=w2(19),t=new Cs,n=new fc(fL(),ny({vertexColors:!0,glow:1.3,gloss:.5,doubleSide:!0,fade:!0,rim:0xb8c8ff,vertex:{bend:`
        float beat = sin(uTime * 1.6 + instanceMatrix[3].x * 3.0 + min(transformed.y, 0.0) * 0.9);
        float skirt = 1.0 - clamp(transformed.y, 0.0, 1.0);
        transformed.xz *= 1.0 + 0.16 * beat * skirt;
        transformed.y += 0.1 * beat * skirt;
        transformed.x += sin(uTime * 1.1 + transformed.y * 1.7 + instanceMatrix[3].z) * 0.22 * max(-transformed.y, 0.0);`}}),cL.high),r=Array.from({length:cL.high},(t,n)=>({x:(n%2?1:-1)*Q(e,14,34),y:Q(e,-13,-3),z:n/cL.high*uL*5%uL,size:Q(e,.8,2.1),color:T2(e,dL),beat:e()*6}));r.forEach((e,t)=>n.setColorAt(t,new V(e.color)));let i=new Float32Array(lL.high*4),a=new fc(pL(),ny({color:0xffffff,gloss:1,vertex:{pars:`attribute vec4 aStart;`,bend:`
        float swarm = floor(aStart.w * 6.0), side = mod(swarm, 2.0) * 2.0 - 1.0;
        vec3 own = vec3(aStart.x - 0.5, aStart.y - 0.5, aStart.z - 0.5);
        own *= 1.4 - 1.1 * length(own);
        float t = uTime * (0.3 + 0.03 * swarm) * side + swarm * 2.1, late = t - own.x * 0.5 - own.z * 0.35;
        vec3 middle = vec3(side * (18.5 + swarm * 1.5), -4.2 - mod(swarm * 1.7, 4.0), mod(swarm * 20.0 + uTravel, 120.0) - 100.0);
        vec3 path = vec3(sin(t) * 4.5, sin(t * 2.0) * 0.8, sin(t * 2.0 + 0.6) * 3.4);
        vec3 ahead = normalize(vec3(cos(late) * 4.5, cos(late * 2.0) * 1.2, cos(late * 2.0 + 0.6) * 6.8) * side);
        transformed.x += sin(uTime * 11.0 + aStart.x * 50.0 + transformed.z * 4.0) * 0.12 * (0.5 - transformed.z);
        transformed *= 0.75 + 0.5 * fract(aStart.z * 7.0);
        vec3 right = normalize(vec3(ahead.z, 0.0, -ahead.x));
        mat3 face = mat3(right, cross(ahead, right), ahead);
        transformed = face * transformed + middle + path + own * vec3(7.0, 3.4, 6.0);
        transformed.y += sin(uTime * 0.9 + aStart.x * 40.0) * 0.12;
        objectNormal = face * objectNormal;`}}),lL.high);for(let t=0;t<i.length;t++)i[t]=e();a.geometry.setAttribute(`aStart`,new ic(i,4));let o=new B,s=new V;for(let e=0;e<lL.high;e++)a.setMatrixAt(e,o),a.setColorAt(e,s.setHex([0xffd34d,0x9fd8ff,0xffa06a][Math.floor(i[e*4+3]*6)%3]));n.frustumCulled=a.frustumCulled=!1,n.name=`far jellyfish`,a.name=`far fish`,t.add(n,a);let c=new B;return{group:t,update(e){let t=X.gloom.value,i=J(.22,.6,t);if(a.visible=t<.7,n.visible=i>0,i){for(let t=0;t<n.count;t++){let a=r[t],o=((a.z+e.z)%uL+uL)%uL-100,s=a.y+Math.sin(e.time*.5+a.beat)*.8,l=a.size*i;n.setMatrixAt(t,c.makeScale(l,l,l).setPosition(a.x,s,o));let u=i*(.85+.15*Math.sin(e.time*1.6+a.x*3));Z.add(a.x,s+l*.2,o,l*3,a.color,.4*u),Tv.add(a.x,s,o,9*l,a.color,1.1*u)}n.instanceMatrix.needsUpdate=!0}},setTier(e){n.count=cL[e],a.count=lL[e]},dispose(){for(let e of[n,a])e.geometry.dispose(),e.material.dispose(),e.dispose()}}}var hL=512;function gL(e,t){let n=w2(t),r=Array.from({length:e*e},()=>[n(),n(),n()]);return(t,n)=>{let i=t*e,a=n*e,o=Math.floor(i),s=Math.floor(a),c=9,l=9,u=0;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let d=r[((s+t)%e+e)%e*e+((o+n)%e+e)%e],f=Math.hypot(o+n+d[0]-i,s+t+d[1]-a);f<c?(l=c,c=f,u=d[2]):f<l&&(l=f)}return[l-c,u]}}function _L(e){let t=w2(e),n=Array.from({length:4096},()=>t()*2-1),r=e=>e*e*e*(e*(e*6-15)+10);return(e,t,i)=>{let a=e*i,o=t*i,s=Math.floor(a),c=Math.floor(o),l=r(a-s),u=r(o-c),d=(e,t)=>n[((c+t)%i*61+(s+e)%i*7+i*131)%4096];return(d(0,0)*(1-l)+d(1,0)*l)*(1-u)+(d(0,1)*(1-l)+d(1,1)*l)*u}}function vL(e){let t=new Uint8Array(hL*hL*4),n=gL(4,5),r=gL(7,9),i=_L(3),a=Math.PI*2,s=e=>Math.max(0,Math.min(255,Math.round(e*255)));for(let e=0;e<hL;e++)for(let o=0;o<hL;o++){let c=o/hL,l=e/hL,u=(e*hL+o)*4,d=.012*Math.sin(a*(l*5+c*2))+.005*Math.sin(a*(l*13-c*7)),f=.012*Math.sin(a*(c*4-l*3))+.005*Math.sin(a*(c*11+l*9)),[p,m]=n(c+d,l+f),[h]=r(c+f*1.4,l-d*1.4);t[u]=s(Math.sqrt(p)),t[u+1]=s(.02+m*.96),t[u+2]=s(h*1.6+.9*Math.max(0,Math.sin(a*(c*3+.2))*Math.sin(a*(l*2+.1))+.25)),t[u+3]=s(.5+.62*(.44*i(c,l,5)+.26*i(c,l,11)+.17*i(c,l,23)+.16*i(c,l,61)))}let c=new rc(t,hL,hL,A);return c.wrapS=c.wrapT=o,c.minFilter=m,c.magFilter=f,c.generateMipmaps=!0,c.anisotropy=e,c.needsUpdate=!0,c}var yL={low:12,mid:20,high:30},bL=80;function xL(){let e=new lu,t=w2(8),n=yL.high,r=new Float32Array(n*4);for(let e=0;e<n;e++)r.set([Q(t,-26,26),e/n*bL*3.236%bL,Q(t,.7,1.9)*(e%3?1:2.2),t()],e*4);e.setAttribute(`position`,new H([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setAttribute(`aSeed`,new ic(r,4)),e.setIndex([0,1,2,0,2,3]);let i=new fs({uniforms:uv,transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`${fv}${pv}
      attribute vec4 aSeed;
      varying vec3 vAt;
      varying vec3 vShine;
      void main() {
        float z = mod(aSeed.y + uTravel, ${bL}.0) - 74.0;
        // They come down along the sun. Each stands where a pool of light lies on the ground.
        vec3 axis = -normalize(vec3(uKeyDir.x * 0.6, uKeyDir.y, uKeyDir.z * 1.6));
        float down = position.y;
        vec3 top = vec3(aSeed.x, 0.0, z), p = top + axis * down * 16.0;
        vec3 side = normalize(cross(axis, p - cameraPosition));
        p += side * position.x * aSeed.z * (0.45 + down * 1.5);
        vAt = vec3(position.x, down, aSeed.w * 17.0 + uTime * 0.05);
        float far = length(p - cameraPosition);
        float dance = 0.6 + 0.4 * sin(uTime * (0.35 + aSeed.w * 0.4) + aSeed.w * 40.0);
        float lit = mix(1.0, poolAt(vec2(top.x, top.z - uTravel)), uPools * 0.8);
        // Looking toward the sun, the water itself lights up.
        float toward = 0.35 + 1.5 * pow(max(dot(normalize(p - cameraPosition), normalize(vec3(uSunDir.x, 0.1, uSunDir.z))), 0.0), 6.0);
        vShine = (uTop * 0.25 + uSunGlow * 0.75) * dance * lit * toward * smoothstep(5.0, 16.0, far) * smoothstep(74.0, 40.0, far) * mix(0.5, 0.7, uGloom);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform sampler2D uTile;
      varying vec3 vAt;
      varying vec3 vShine;
      void main() {
        float across = 1.0 - vAt.x * vAt.x;
        // Thinner rays inside each shaft open and close as the waves pass over it.
        float rays = texture2D(uTile, vec2(vAt.x * 0.16 + vAt.z, vAt.z * 0.7)).g * texture2D(uTile, vec2(vAt.x * 0.35 - vAt.z * 1.3, vAt.z)).g * 4.0;
        float fade = (1.0 - vAt.y) * smoothstep(0.0, 0.3, vAt.y);
        gl_FragColor = vec4(vShine * across * across * fade * rays, 1.0);
      }`}),a=new ts(e,i);return a.name=`shafts`,a.frustumCulled=!1,a.renderOrder=8,{mesh:a,update(e){a.visible=e.camera.position.y<0},setTier(t){e.instanceCount=yL[t]},dispose(){e.dispose(),i.dispose()}}}var SL=[[1.5,1.6,.06],[5,3.2,.055],[11,5.4,.05]];function CL(){let{x:e,y:t,z:n,w:r}=X.lamp.value,i=X.lampDir.value;if(r>.01)for(let[a,o,s]of SL)Z.add(e+i.x*a,t+i.y*a,n+i.z*a,o,0xbfe6ff,s*r)}var wL={low:150,mid:260,high:420};function TL(){let e=new lu,t=w2(3),n=new Float32Array(wL.high*4);for(let e=0;e<n.length;e++)n[e]=t();e.setAttribute(`position`,new H([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setAttribute(`aSeed`,new ic(n,4)),e.setIndex([0,1,2,0,2,3]);let r={value:0},i=new fs({uniforms:{...uv,uStretch:r},transparent:!0,depthWrite:!1,blending:2,vertexShader:`${fv}${pv}
      attribute vec4 aSeed;
      uniform float uStretch;
      varying vec2 vAt;
      varying vec3 vShine;
      void main() {
        // A box of 32 x 16 x 40 m around the camera. What leaves it at one side comes back at the other.
        vec3 box = vec3(32.0, 16.0, 40.0);
        vec3 drift = vec3(sin(uTime * 0.4 + aSeed.w * 30.0) * 0.4, uTime * (aSeed.w - 0.4) * 0.25, uTravel);
        vec3 p = mod(aSeed.xyz * box + drift - cameraPosition, box);
        p += cameraPosition - vec3(16.0, 8.0, 38.0);
        float glowing = step(0.45, aSeed.w) * smoothstep(0.25, 0.7, uGloom);
        float size = mix(0.022 + 0.03 * aSeed.x, 0.05 + 0.05 * aSeed.x, glowing);
        vec4 a = viewMatrix * vec4(p, 1.0), b = viewMatrix * vec4(p + vec3(0.0, 0.0, uStretch), 1.0);
        vec2 way = b.xy / min(b.z, -0.1) - a.xy / a.z;
        float run = length(way);
        way = run > 0.0005 ? way / run : vec2(0.0, 1.0);
        vec4 v = position.y > 0.0 ? a : b;
        v.xy += (way * position.y + vec2(-way.y, way.x) * position.x) * size;
        float far = -a.z;
        float twinkle = 0.6 + 0.4 * sin(uTime * 2.2 + aSeed.z * 60.0);
        vec3 living = mix(vec3(0.12, 0.75, 1.0), vec3(1.0, 0.3, 0.8), step(0.82, aSeed.w));
        vShine = mix(uTop * 0.55 + uSunGlow * 0.15, living * twinkle * 1.1, glowing);
        // Dust that drifts through the lamp lights up.
        vShine += vec3(0.9, 0.95, 0.8) * lampAt(p).w * 0.9;
        vShine *= smoothstep(1.5, 5.0, far) * smoothstep(38.0, 22.0, far) * step(p.y, -0.15);
        vAt = position.xy;
        gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      varying vec2 vAt;
      varying vec3 vShine;
      void main() {
        float f = max(1.0 - dot(vAt, vAt), 0.0);
        gl_FragColor = vec4(vShine * f * f, 1.0);
      }`}),a=new ts(e,i);return a.name=`specks`,a.frustumCulled=!1,a.renderOrder=9,{mesh:a,update(e){a.visible=e.camera.position.y<.3,r.value=e.reduced?0:e.swim.me.speed*.012},setTier(t){e.instanceCount=wL[t]},dispose(){e.dispose(),i.dispose()}}}function EL(e,t,n){return .13*Math.sin(t*.41888+n*1.3+e*.15)+.08*Math.sin(t*.70686-n*1.7+e*.52)+.05*Math.sin(e*.9+n*1.1)}var eR=`${fv}
float waveAt(vec2 p) {
  return 0.13 * sin(p.y * 0.41888 + uTime * 1.3 + p.x * 0.15) + 0.08 * sin(p.y * 0.70686 - uTime * 1.7 + p.x * 0.52) + 0.05 * sin(p.x * 0.9 + uTime * 1.1);
}
uniform float uIce;
varying vec3 vWorld;
varying vec2 vSea;
void main() {
  vec3 p = position;
  p.x += cameraPosition.x;
  vSea = vec2(p.x, p.z - uTravel);
  float far = length(p.xz - cameraPosition.xz);
  p.y = waveAt(vec2(p.x, uTravel - p.z)) * smoothstep(70.0, 12.0, far) * (1.0 - 0.85 * uIce);
  vWorld = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,tR=`${fv}
uniform sampler2D uRipple;
varying vec3 vWorld;
varying vec2 vSea;
vec4 rippleAt() {
  vec4 a = texture2D(uRipple, vSea / 12.0 + vec2(uTime * 0.012, uTime * 0.045));
  vec4 b = texture2D(uRipple, vSea.yx / 30.0 + vec2(-uTime * 0.02, uTime * 0.013));
  return vec4((a.xy + b.yx - 1.0), (a.z + b.z) * 0.5, a.w * 0.6 + b.w * 0.4);
}`,nR=`${fv}
uniform sampler2D uRipple;
varying vec3 vWorld;
varying vec2 vSea;

uniform float uIce;
uniform sampler2D uIceMap;
vec3 iceBelow(vec3 water, vec3 v, float far, float sun) {
  vec4 p = texture2D(uIceMap, vSea / 48.0), q = texture2D(uIceMap, vSea.yx / 16.0);
  p.r *= p.r;
  float there = smoothstep(0.0, 0.03, uIce - p.g), blur = far * 0.0009 + far * far * 0.00002;
  // Some cracks are wide open, others only a line.
  float wide = 0.012 + 0.08 * smoothstep(0.42, 0.8, p.a);
  float open = 1.0 - smoothstep(wide, wide + 0.02 + blur, p.r);
  float hair = (1.0 - smoothstep(0.01, 0.07 + blur * 3.0, q.b)) * smoothstep(45.0, 10.0, far);
  float thick = smoothstep(0.05, 0.6, p.r) * (0.75 + 0.5 * p.g);
  vec3 day = uTop * 1.25 + uSunGlow * (0.4 + 2.0 * sun) + uSkyLow * 0.2;
  // At night the northern light wanders over the ice: green here, violet there.
  day *= mix(vec3(1.0), mix(vec3(0.7, 1.35, 1.0), vec3(1.5, 0.65, 1.6), smoothstep(0.35, 0.65, texture2D(uTile, vSea / 120.0 + uTime * 0.004).g)), uGloom);
  // Snow lies on the open cracks here and there.
  day *= 0.8 + 0.4 * q.a;
  vec3 c = mix(uTop * 0.95, uMid * 0.72, thick) * (0.72 + 0.56 * q.a) + uSunGlow * sun * 0.5 * (1.0 - 0.7 * thick);
  c += day * hair * (0.08 + 0.14 * (1.0 - thick));
  if (uRich > 0.5) {
    // The same crack at the upper side of the ice, a metre higher: what lies between is its lit wall.
    float up = texture2D(uIceMap, (vSea + v.xz / max(v.y, 0.16) * 0.9) / 48.0).r;
    up *= up;
    float high = 1.0 - smoothstep(wide, wide + 0.03 + blur, up);
    c = mix(c, mix(uTop * 1.25, day, 0.4), max(open - high, 0.0) * 0.9);
    open *= 0.35 + 0.65 * high;
  }
  c = mix(c * mix(0.72, 1.0, uGloom), day * mix(0.85, 1.0, uGloom), open);
  // A plate that is missing begins behind the same bright line, so its border is as smooth as the crack.
  // Where a mixed sea has nearly no ice, the water stays free of it.
  return mix(mix(water, day * mix(0.85, 1.0, uGloom), open * smoothstep(0.1, 0.4, uIce)), c, there);
}
void main() {
  vec3 d = vWorld - cameraPosition;
  float far = length(d);
  vec3 v = d / far;
  // Three sizes of waves: the long swell that also moves the sheet, wind waves on it, and small facets close to the eye.
  vec4 a = texture2D(uRipple, vSea / 6.0 + vec2(uTime * 0.02, uTime * 0.07)), b = texture2D(uRipple, vSea.yx / 16.0 + vec2(-uTime * 0.03, uTime * 0.02));
  float w1 = -vSea.y * 0.41888 + uTime * 1.3 + vSea.x * 0.15, w2 = -vSea.y * 0.70686 - uTime * 1.7 + vSea.x * 0.52;
  vec2 lean = (a.xy - 0.5) * 0.85 + (b.yx - 0.5) * 1.25 - vec2(0.02 * cos(w1) + 0.05 * cos(w2), 0.12 * cos(w1) + 0.12 * cos(w2)) * smoothstep(90.0, 20.0, far);
  float height = a.z * 0.5 + b.z * 0.5, net = 0.0;
  if (uRich > 0.5 && far < 22.0) { vec4 s = texture2D(uRipple, vSea.yx / 2.5 + vec2(uTime * 0.05, uTime * 0.09)); lean += (s.yx - 0.5) * 0.95 * smoothstep(22.0, 6.0, far);
    // Close above, light runs along the folds of the water in thin bright lines.
    net = texture2D(uTile, vSea / 6.0 + lean * 0.09 + vec2(uTime * 0.015, uTime * 0.03)).r * smoothstep(22.0, 9.0, far); }
  // A face of a wave that leans toward the eye lets the sky in, one that leans away mirrors the sea. So each wave has a bright
  // and a dark side with a clear border. The real window starts at 41 degrees, here lower, so that it is in view while swimming.
  float steep = v.y + dot(v.xz, lean) * 0.8, sharp = 0.035 + far * 0.0012;
  float window = smoothstep(0.29 - sharp, 0.29 + sharp, steep);
  float facing = clamp(0.92 - dot(lean, normalize(uSunDir.xz)) * 1.1, 0.68, 1.3);
  vec3 mirror = waterColor(normalize(vec3(v.x + lean.x * 0.8, -v.y * 0.6 + lean.y * 0.5, v.z)));
  mirror = mix(mirror, uTop, 0.12 + 0.3 * smoothstep(0.0, 0.3, steep)) * (0.45 + 0.6 * facing);
  vec3 out_ = normalize(vec3(v.x + lean.x * 0.4, v.y + 0.1, v.z + lean.y * 0.4));
  float s1 = max(dot(out_, uSunDir), 0.0), s2 = s1 * s1;
  s2 *= s2; s2 *= s2;
  float s3 = s2 * s2; s3 *= s3; s3 *= s3;
  // Through the window: sky in the color of the water, and the sun, a bright place that the waves break into pieces.
  vec3 sky = mix(uTop * 1.15, uSkyLow, smoothstep(0.3, 0.85, steep) * 0.6) * facing * (0.7 + 0.6 * height) + uSunGlow * (s2 * 0.45 + s3 * mix(6.0, 2.5, smoothstep(0.1, 0.5, uGloom))) * (0.12 + 1.5 * smoothstep(0.38, 0.66, height));
  vec3 c = mix(mirror, sky, window * mix(0.55, 0.95, smoothstep(0.12, 0.5, v.y)));
  // The sharp crests catch the light as thin lines.
  float crest = smoothstep(0.64, 0.74, height) * smoothstep(60.0, 15.0, far);
  c += (uTop * 0.3 + uSunGlow * (0.1 + s2)) * crest + (uTop * 0.55 + uSunGlow * (0.25 + s2)) * net;
  if (uIce > 0.0) c = iceBelow(c, v, far, s2);
  // The far rows are too coarse for the haze, so it is worked out for each pixel: no line at the horizon.
  gl_FragColor = vec4(finish(haze(c, vWorld)), 1.0);
}`,rR=`${tR}
uniform vec3 uTown, uTownLight;
uniform float uCalm, uIce;
uniform sampler2D uIceMap;
void main() {
  vec4 r = rippleAt();
  vec4 small = texture2D(uRipple, vSea / 5.0 + vec2(uTime * 0.05, -uTime * 0.03));
  vec3 v = normalize(vWorld - cameraPosition);
  float far = length(vWorld - cameraPosition), calm = 1.0 / (1.0 + far * 0.022);
  vec2 slope = (r.xy * 0.8 + (small.xy - 0.5) * 0.7) * calm;
  // The long swell, from the same waves that move the sheet.
  slope.y += (0.055 * cos(-vSea.y * 0.41888 + uTime * 1.3 + vSea.x * 0.15) + 0.057 * cos(-vSea.y * 0.70686 - uTime * 1.7 + vSea.x * 0.52)) * 1.6;
  vec3 n = normalize(vec3(slope.x, 1.0, slope.y));
  float bounce = 1.0 - max(-dot(v, n), 0.0);
  bounce *= bounce; bounce *= bounce;
  vec3 back = reflect(v, n);
  back.y = abs(back.y);
  float s = max(dot(normalize(vec3(back.x, back.y * 0.9, back.z)), uSunDir), 0.0);
  // The sun breaks into many small stars: a rougher skin than the one that mirrors the sky.
  vec3 star = reflect(v, normalize(vec3(n.x + (small.x - 0.5) * 0.9, 1.0, n.z + (small.y - 0.5) * 0.9)));
  float glint = max(dot(normalize(vec3(star.x, abs(star.y), star.z)), uSunDir), 0.0);
  float spark = smoothstep(0.988, 0.9995, glint) * 1.5 * smoothstep(5.0, 20.0, far) + s * s * s * s * s * s * s * s * 0.22;
  // Light that has been inside a wave comes out turquoise, most of all where the crest is thin.
  float crest = smoothstep(0.42, 0.72, r.z * 0.7 + small.z * 0.3);
  vec3 body = mix(mix(uMid, uLow, 0.35) * vec3(0.5, 0.72, 0.72), uTop * 0.9, crest * crest);
  vec3 c = mix(body, mix(skyColor(back), uMid, 0.35), 0.05 + 0.5 * bounce) + uSunGlow * spark;
  // The lit windows of the city, torn into stripes by the waves: where does the mirrored ray meet the town?
  float reach = (uTown.x + vWorld.z) / max(-back.z, 0.05);
  vec2 hit = vec2(abs(vWorld.x + back.x * reach), back.y * reach);
  c += uTownLight * smoothstep(uTown.z * 1.3, 0.0, hit.y) * smoothstep(uTown.y, uTown.y * 0.6, hit.x) * step(0.0, uTown.x + vWorld.z) * (0.12 + 0.6 * crest * small.w);
  float foam = smoothstep(0.78, 1.0, r.w * 0.62 + crest * 0.42) * calm;
  c = mix(c, (uLightTop + uLightKey * 0.5) * 0.8, foam);
  // Clear near the swimmer, so that fish and coins below stay in sight.
  float cover = clamp(0.1 + 0.45 * bounce + far * 0.009 + abs(crest - 0.45) * 0.42 + foam * 0.5 + spark * 0.5, 0.0, 0.96);
  // In front of the town nobody looks for fish: the evening lies on the water, and only the wet body shows through.
  cover = max(max(cover, uCalm), smoothstep(40.0, 80.0, far));
  // The open sea stays blue as far as the eye reaches and only softens at the horizon.
  c = mix(c, mix(uMid, uSkyLow, 0.35), smoothstep(40.0, 420.0, far) * 0.85);
  if (uIce > 0.0) {
    // Floes, a hand thick: the ray meets the snow on top first, and else the wall of ice at their side.
    float slant = 0.17 / max(-v.y, 0.05);
    vec2 lift = vec2(-v.x, v.z) * slant;
    vec4 p = texture2D(uIceMap, vSea / 48.0), q = texture2D(uIceMap, (vSea + lift) / 48.0);
    p.r *= p.r; q.r *= q.r;
    // A lane of open water leads to the city, right through the swimmer.
    float bend = 1.6 * sin(vSea.y * 0.19) + 0.8 * sin(vSea.y * 0.47), soft = far * 0.001;
    float side = smoothstep(0.0, 0.03, uIce - p.g) * smoothstep(0.1, 0.12 + soft, p.r) * smoothstep(6.0, 6.3 + soft * 9.0, abs(vWorld.x) + bend);
    float top = smoothstep(0.0, 0.03, uIce - q.g) * smoothstep(0.1, 0.12 + soft, q.r) * smoothstep(6.0, 6.3 + soft * 9.0, abs(vWorld.x + lift.x) + bend);
    float edge = 1.0 - smoothstep(0.12, 0.2, q.r), town = smoothstep(80.0, 5.0, uTown.x + vWorld.z);
    // Drifts: the wind laid the snow in soft waves with blue shade between them.
    float drift = smoothstep(0.3, 0.75, q.a + 0.25 * r.z);
    vec3 snow = (uLightTop * 0.75 + uLightKey * 0.22) * mix(vec3(0.5, 0.7, 1.0), vec3(1.0), drift) + uSkyLow * 0.12 + uTownLight * town * drift * 0.16;
    snow = mix(snow, uTop * 1.1 + uLightKey * 0.35, edge * 0.55);
    vec3 cliff = uTop * 0.55 + uLightTop * 0.18;
    float floe = max(side, top);
    c = mix(c, mix(mix(cliff, snow, top), mix(uMid, uSkyLow, 0.35), smoothstep(60.0, 420.0, far) * 0.8), floe);
    cover = max(cover, floe);
  }
  gl_FragColor = vec4(finish(c), cover);
}`,iR={low:[20,44],mid:[24,52],high:[30,66]};function aR([e,t]){let n=[],r=[];for(let r=0;r<=t;r++){let i=r/t,a=12-i*34-i*i*i*i*580;for(let t=0;t<=e;t++){let r=t/e*2-1;n.push((r*.3+r*r*r*.7)*260,0,a)}}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let i=n*(e+1)+t,a=i+e+1;r.push(i,i+1,a,a,i+1,a+1)}let i=new go;return i.setAttribute(`position`,new H(n,3)),i.setIndex(r),i}var oR=.45;function sR(){let e={value:null},t={...uv,uRipple:e,uTown:X.town,uTownLight:X.townLight,uCalm:X.calm,uIce:X.ice,uIceMap:X.iceMap},n=new ts(new go,new fs({uniforms:t,vertexShader:eR,fragmentShader:nR,side:1})),r=new ts(n.geometry,new fs({uniforms:t,vertexShader:eR,fragmentShader:rR,side:0,transparent:!0,depthWrite:!1}));n.name=`surface from below`,r.name=`surface from above`,n.renderOrder=2,r.renderOrder=5,n.frustumCulled=r.frustumCulled=!1;let i=new Cs;return i.add(n,r),{group:i,setRipples(t){e.value=t},update(e){let t=e.camera.position.y;n.visible=t<oR,r.visible=t>-.45},setTier(e){n.geometry.dispose(),n.geometry=r.geometry=aR(iR[e])},dispose(){n.geometry.dispose(),n.material.dispose(),r.material.dispose()}}}var cR=256,lR=Math.PI*2,uR=e=>Math.max(0,Math.min(255,Math.round(e*255))),dR=e=>e*e*(3-2*e);function fR(e,t){let n=new rc(e,cR,cR,A);return n.wrapS=n.wrapT=o,n.minFilter=m,n.magFilter=f,n.generateMipmaps=!0,n.anisotropy=t,n.needsUpdate=!0,n}function pR(e,t){let n=w2(t),r=Array.from({length:e*e},()=>n()),i=(t,n)=>r[(n%e+e)%e*e+(t%e+e)%e];return(t,n)=>{let r=t*e,a=n*e,o=Math.floor(r),s=Math.floor(a),c=dR(r-o),l=dR(a-s);return(i(o,s)*(1-c)+i(o+1,s)*c)*(1-l)+(i(o,s+1)*(1-c)+i(o+1,s+1)*c)*l}}function mR(e,t){let n=w2(t),r=Array.from({length:e*e},()=>[n(),n()]);return(t,n)=>{let i=t*e,a=n*e,o=Math.floor(i),s=Math.floor(a),c=9,l=9;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let u=r[((s+t)%e+e)%e*e+((o+n)%e+e)%e],d=Math.hypot(o+n+u[0]-i,s+t+u[1]-a);d<c?(l=c,c=d):d<l&&(l=d)}return l-c}}function hR(e,t){let n=e*lR-250,r=t*lR-250,i=n,a=r,o=1;for(let e=1;e<=5;e++){let t=2.3*(1-3.5/e),s=n+Math.cos(t-i)+Math.sin(t+a),c=r+Math.sin(t-a)+Math.cos(t+i);i=s,a=c;let l=n*.005/Math.sin(i+t),u=r*.005/Math.cos(a+t);o+=1/Math.sqrt(l*l+u*u)}return Math.min(1,Math.abs(1.17-(o/5)**1.4)**8)}function gR(e){let t=new Uint8Array(cR*cR*4),n=pR(5,11),r=pR(4,21),i=pR(9,22),a=pR(20,23),o=pR(64,24);for(let e=0;e<cR;e++)for(let s=0;s<cR;s++){let c=s/cR,l=e/cR,u=(e*cR+s)*4,d=n(c,l)-.5;t[u]=uR(hR(c,l));let f=r(c,l)*.5+i(c,l)*.3+a(c,l)*.2;t[u+1]=uR(f);let p=Math.sin(lR*(l*7+d*.9+.35*Math.sin(lR*c)+.1*Math.sin(lR*(c*3+l))));t[u+2]=uR(.5+.36*Math.sign(p)*Math.abs(p)**.8+(o(c,l)-.5)*.26)}let s=w2(77);for(let e=0;e<150;e++){let n=e%5,r=s(),i=(n/5+.12*Math.sin(lR*(r+n*.3))+(s()-.5)*.12+1)*cR,a=r*cR,o=1+s()*s()*2.6,c=.35+s()*.65;for(let e=-5;e<=5;e++)for(let n=-5;n<=5;n++){let r=(Math.round(i)+n+cR*2)%cR,s=((Math.round(a)+e+cR*2)%cR*cR+r)*4+3;t[s]=Math.max(t[s],uR(c*Math.exp(-(n*n+e*e)/(o*o))))}}return fR(t,e)}function _R(e){let t=w2(31),n=new Float32Array(cR*cR),r=Array.from({length:26},(e,n)=>{let r=1+n*.42,i=(t()-.5)*2.3,a=Math.round(Math.sin(i)*r),o=Math.round(Math.cos(i)*r)||1;return{kx:a,ky:o,phase:t()*lR,size:1/Math.hypot(a,o)**1.15}}),i=r.reduce((e,t)=>e+t.size,0);for(let e=0;e<cR;e++)for(let t=0;t<cR;t++){let a=0;for(let n of r)a+=n.size*(1-Math.abs(Math.sin(Math.PI*(n.kx*t+n.ky*e)/cR+n.phase))*2);n[e*cR+t]=a/i}let a=new Uint8Array(cR*cR*4),o=(e,t)=>n[(t+cR)%cR*cR+(e+cR)%cR],s=mR(9,41),c=pR(6,42);for(let e=0;e<cR;e++)for(let t=0;t<cR;t++){let n=(e*cR+t)*4,r=t/cR,i=e/cR;a[n]=uR(.5+(o(t+1,e)-o(t-1,e))*7),a[n+1]=uR(.5+(o(t,e+1)-o(t,e-1))*7),a[n+2]=uR(.5+o(t,e)*.9),a[n+3]=uR(Math.exp(-s(r+c(r,i)*.1+1,i+1)*6)*.8+(c(r,i)-.4)*.5)}return fR(a,e)}var vR=.55;function yR(){let e=new go;e.setAttribute(`position`,new H([-1,-1,0,3,-1,0,-1,3,0],3));let t={value:9},n={value:1.6},r=new fs({uniforms:{...uv,uLine:t,uWide:n},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vAt; void main() { vAt = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`${fv}
      uniform float uLine, uWide;
      varying vec2 vAt;
      void main() {
        float x = vAt.x * uWide;
        float d = vAt.y - uLine - 0.05 * sin(x * 2.3 + uTime * 5.0) - 0.022 * sin(x * 6.1 - uTime * 7.0);
        float under = smoothstep(0.012, -0.012, d);
        float torn = texture2D(uTile, vec2(x * 0.35 + uTime * 0.12, uTime * 0.05)).g;
        float lip = exp(-abs(d + 0.03) * mix(16.0, 60.0, torn));
        // Air that the lens drags down: small bubbles, most of them right under the line.
        float foam = smoothstep(0.2, 0.7, texture2D(uTile, vec2(x * 0.5, vAt.y * 0.4 - uTime * 0.35)).a) * under * exp(d * 3.2);
        float shade = exp(-abs(d + 0.13) * 11.0) * under;
        vec3 c = mix(uMid, uTop, 0.35 + 0.4 * exp(d * 2.5));
        float a = under * 0.36;
        c = mix(c, uLow, shade * 0.4);
        float white = max(lip, foam * 0.9);
        c = mix(c, uTop + uLightTop * 0.9, white);
        a = max(a, white * 0.95);
        gl_FragColor = vec4(finish(c), a);
      }`}),i=new ts(e,r),a=new R;return i.name=`waterline`,i.frustumCulled=!1,i.renderOrder=30,{mesh:i,update(e){let r=e.camera,{x:o,y:s,z:c}=r.position,l=EL(o,X.travel.value-c,X.time.value);r.getWorldDirection(a);let u=Math.asin(a.y),d=Math.atan((l-s)/vR);t.value=Math.tan(Math.max(-1.4,Math.min(1.4,d-u)))/Math.tan(r.fov*Math.PI/360),n.value=r.aspect,i.visible=e.show===null&&Math.abs(t.value)<1.15&&!(e.swim.phase===`arrival`&&s>l+.12)},dispose(){e.dispose(),r.dispose()}}}var bR={low:2,mid:4,high:8};function xR(e){let t=new Cs,n=new Cs;t.name=`sea`;let r=sL(),i=mI(),a=sR(),o=xL(),s=TL(),c=mL(),l=iI(),u=rF(e),d=yR(),f=cF();n.add(r.mesh,i.mesh,a.group,o.mesh,s.mesh,c.group,l.group,l.shade,u.group,d.mesh),t.add(n,f.group);let p=[a,o,s,c,l,u,d],m=[i,a,o,s,c,l],h=new Map,g=new Set,_=null,v=`high`,y=0,b=0;function x(e){for(let[t,r]of h)e.includes(t)||(n.remove(r.group),r.dispose(),h.delete(t))}return{group:t,groundMaps:()=>g,retainedMaps:i.retainedMaps,async leaveSwim(){g.clear(),x([]),await Promise.all([l.use([]),i.dress(v,[])])},async prepare(e,t,r,o,s=!1){let c=Promise.all([...e.themes,e.city].map(r8));X.tile.value||(X.tile.value=gR(bR[v]),await o()),await c,_||(a.setRipples(_=_R(bR[v])),await o()),!X.iceMap.value&&e.themes.some(e=>i8(e).ceiling)&&(X.iceMap.value=vL(bR[v]),await o());let d=[...new Set(e.themes.map(i8))];g.clear();for(let{ground:{map:e}}of d)e&&g.add(e);let f=e.themes.length>1?i8(e.city).mix?.own:void 0;await Promise.all([l.use(f?[...d,f]:d,e.first===!1),i.dress(v,d)]),x(d);for(let i of d){if(i.extra&&!h.has(i)){let e=i.extra();e.setTier(v),h.set(i,e),n.add(e.group)}await h.get(i)?.prepare(e,t,r)}await o(),s||await u.prepare(e.city)},begin(e,t){(function(e){m8.shape.value.set(e*g8,e*g8+h8,1e5,0)})(t),l.restart(e,t),y=0},light(e,t){let{swim:n,show:r}=e;y=n.phase===`arrival`?J(0,3,n.phaseT):0;let i=r?.type===`map`?r:null,{mist:a,sky:o}=u.aim(e);p8(n,e.dt,y),oL(e,i?i8(`beach`):u8.here,i?i8(i.city):u8.ahead,i?o:u8.share,n.gloom+(.46-n.gloom)*y,t),X.curve.value.x*=1+.07*b*n.gloom,X.fog.value.y=i?q(.02,.075,a):q(.003,.02,y),X.curve.value.x*=q(1,.8,a),X.curve.value.z*=q(1,.72,a)},update(e){let{show:t,swim:r}=e,a=(t?.type===`map`||r.phase===`arrival`)&&e.camera.position.y>-.1;l.group.visible=l.shade.visible=c.group.visible=s.mesh.visible=!a,X.calm.value=a?.94:0,i.update(e,u8.here,u8.ahead,u8.share);for(let t of p)t.update(e);CL();for(let t of h.values())t.group.visible&&t.update(e);n.visible=!dv.on,dv.on&&(Z.clear(),Tv.clear()),dv.was=dv.on,dv.on=!1,f.update(e)},setTier(e){v=e,b=+(e===`low`),X.rich.value=e===`low`?0:1;for(let t of m)t.setTier(e);for(let t of h.values())t.setTier(e)},dispose(){for(let e of[r,i,a,o,s,c,l,u,d,f,...h.values()])e.dispose();X.tile.value?.dispose(),_?.dispose(),X.tile.value=null}}}var SR=4.4,CR=[],wR=()=>new Promise(e=>{let t=setTimeout(e,60);requestAnimationFrame(()=>{clearTimeout(t),e()})});function TR(){let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return``;let t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)??``);return e.getExtension(`WEBGL_lose_context`)?.loseContext(),n}function ER(e,t){let n=rP(TR(),navigator.maxTouchPoints>0),i=new xg({canvas:e,antialias:!0,alpha:!1,stencil:!1,powerPreference:`high-performance`}),a=iP(),o=i.initTexture.bind(i);i.initTexture=e=>{a.rememberTexture(e),o(e)},i.debug.checkShaderErrors=!1,i.outputColorSpace=gt,i.info.autoReset=!1;let s=_N(i),c=new Es,l=mN(),u=xR(async function(e,t){let n=f2(e);for(let e of n){if(y||b||!t())return;i.initTexture(e),await wR()}await ne(e,t)}),d=fP();c.matrixWorldAutoUpdate=!0,c.add(u.group,Z.mesh,...t.map(e=>e.group));let f=new L,p={swim:d.swim,x:0,y:0,z:0,lead:0,dt:0,time:0,camera:l.camera,reduced:!1,show:null},m=0,h=0,g=0,_=0,v=0,y=!1,b=!1,x=null,S,C=0,w=null,T=``,E=0,D=!1,O=0,k=!1,A=0,ee=0,te=new Set;function j(e,t){try{t()}catch(t){if(te.has(e))return;te.add(e),console.error(`scene: ${e} failed`,t)}}async function ne(e,t){if(y||b||!t())return;let n=C,r=i.compile(e,l.camera,e===c?null:c);for(;n===C&&!b&&t();){for(let e of r){let t=i.properties.get(e).currentProgram;(!t||t.isReady())&&r.delete(e)}if(!r.size)break;await wR()}}function re(e){(function(e){fy=e===`low`,py={low:2,mid:4,high:8}[e]})(e),s.on=e!==`low`,u.setTier(e);for(let n of t)j(n.group.name||`part`,()=>n.setTier(e))}re(n.tier);function M(){if(y||b)return;let t=Math.max(1,e.clientWidth),r=Math.max(1,e.clientHeight),a=n.fit(t,r);(t!==m||r!==h||a!==g)&&(m=t,h=r,g=a,i.setPixelRatio(a),i.setSize(t,r,!1),l.resize(t,r),i.getDrawingBufferSize(f),X.screen.value.set(1/f.x,1/f.y),s.resize(f.x,f.y),n.settle())}function ie(){let e=performance.now();v&&!E&&n.frame((e-v)/1e3)&&(re(n.tier),m=0,M()),v=e}function ae(e,t,r,i){(w!==e||T!==t)&&(w!==e&&u.begin(r,i),w=e,T=t,l.cut(),n.settle())}function oe(){i.info.reset(),s.draw(c,l.camera,X.spill.value.x,X.spill.value.y);let{geometries:e,textures:t}=i.info.memory;(A!==e||ee!==t)&&(A=e,ee=t,a.remember(c))}function se(){a.remember(c),a.trim(c,u.retainedMaps()),p2(c,u.groundMaps())}let ce=new R;function le(){let{boss:e}=p.swim,t=p.show?void 0:e?.parts.find(e=>e.state===`open`),n=X.peek.value;if(n.w=Y(n.w,t?.65:0,14,p.dt),n.w<.01&&(n.w=0),!e||!t)return;ce.set(e.x+t.x,e.y+t.y-t.r*.12,p.z-e.z-t.z);let r=ce.distanceTo(l.camera.position),a=i.getDrawingBufferSize(f);ce.project(l.camera),n.x=(ce.x*.5+.5)*a.x,n.y=(ce.y*.5+.5)*a.y,n.z=t.r*1.15/r/Math.tan(l.camera.fov*Math.PI/360)*a.y*.5}function ue(e,n){u.light(p,n),le(),p.show||(X.curve.value.x*=l.light),Z.clear(),Tv.clear(),j(`sea`,()=>u.update(p));for(let n of t)j(n.group.name||`part`,()=>{for(let t of e)n.event?.(t,p);n.update(p)});Z.flush(),Tv.flush(),oe()}function de(){let e=[];c.traverse(t=>{e.push([t,t.visible,t.frustumCulled]),t.visible=!t.userData.skipWarm,t.frustumCulled=!1}),oe();for(let[t,n,r]of e)t.visible=n,t.frustumCulled=r;oe()}let fe=Promise.resolve(),pe=0;function me(e,t,n,r=()=>{}){let i=++pe;E++,vy(!1);let a=fe.then(()=>he(e,t,n,r,()=>b||e===d.setup&&i!==pe));return fe=a.catch(()=>{}),a}async function he(e,r,a,o,s){try{if(x&&await x,s())return;o(.05),M();let n=.05,l=()=>(o(n=Math.min(.5,n+.08)),wR()),f=e===d.setup;await u.prepare(e,r,a,l,f);for(let[n,i]of t.entries()){if(x&&await x,s())return;try{await i.prepare(e,r,a)}catch(e){console.error(`scene: a part could not prepare`,e)}o(.5+.25*(n+1)/t.length),await wR()}if(x&&await x,s()||(await Ty(i,async()=>{o(.76),await wR(),x&&await x}),s()))return;for(o(.78);;){if(x&&await x,s())return;let e=C;if(await ne(c,()=>!s()),e===C)break}if(s())return;o(.9),de(),await ge(),x&&await x,se(),k=f,D=!0,o(1)}finally{E--,n.settle(1.5)}}async function ge(){let e=C,t=i.getContext(),n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();for(let r=0;n&&r<60&&!y;r++){if(await wR(),e!==C||b)return;if(t.getSyncParameter(n,t.SYNC_STATUS)===t.SIGNALED)break}n&&t.deleteSync(n)}let _e=e=>{e.preventDefault(),y=!0,C++,x??=new Promise(e=>{S=e})},N=()=>{y=!1,m=0,n.settle(2),x=null,S?.(),S=void 0};return e.addEventListener(`webglcontextlost`,_e),e.addEventListener(`webglcontextrestored`,N),{prepare:me,readyBoss:function(){return!t.some(e=>e.bossLoading?.())&&by()?null:(async()=>{vy(!1),await Promise.all(t.map(e=>e.finishBossArt?.())),x&&await x,b||(await Ty(i,async()=>{await wR(),x&&await x}),x&&await x,b||(await ne(c,()=>!0),!y&&!b&&await ge()))})()},draw:function(e,t,n,a,o){if(y||b)return;ie(),M(),ae(e,`swim`,e.setup.seed,e.length);let s=!E&&e.phase===`swim`&&e.progress<.8&&!e.things.some(t=>t.z>e.me.z-1&&t.z<e.me.z+17&&(t.kind===`shark`||t.kind===`whale`||t.kind===`boat`||t.kind===`hazard`&&Math.abs(t.x-e.me.x)<t.hx+2));E||(vy(!0),s&&wy(i));let{me:c}=e,u=a*r;p.dt=Math.min(n,.05),_+=p.dt,Object.assign(p,{swim:e,lead:u,time:_,show:null,warming:s,bossLesson:o,x:c.x+c.vx*u,y:c.y+c.vy*u,z:c.z+c.speed*u}),e.phase===`arrival`&&!p.reduced&&(p.y=Math.min(p.y,-2.1+1.75*J(1.25,1.75,e.phaseT))+.5*J(1.4,1.9,e.phaseT)),l.camera.view?.enabled&&l.camera.clearViewOffset();for(let e of t)l.event(e,p.reduced);l.follow(p),ue(t,0)},show:function(e,n){if(y||b)return;if(vy(!1),!D||!k&&e.type!==`map`){E||me(d.setup,e.type===`map`?``:e.look,``).catch(e=>console.error(`scene:`,e));return}if(T===`swim`&&e.type===`map`&&!E){for(let e of t)e.leaveSwim?.();fe=fe.then(()=>u.leaveSwim()).catch(e=>console.warn(`scene:`,e))}ie(),M(),ae(d.swim,e.type,d.setup.seed,d.length),p.dt=Math.min(n,.05),_+=p.dt;let r=d.step(e,p.dt,l.halfWidth(SR)),{me:i}=r;Object.assign(p,{swim:r,lead:0,time:_,show:e,warming:!1,x:i.x,y:i.y,z:i.z});let{camera:a}=l,o=+!p.reduced;if(e.type===`title`)a.view?.enabled&&a.clearViewOffset(),l.stand(Math.sin(_*.17)*.5*o,-4+Math.sin(_*.23)*.3*o,SR,0,-4.25,-9);else if(e.type===`map`){a.view?.enabled&&a.clearViewOffset();let e=Math.max(0,1.6-a.aspect)*34;l.stand(Math.sin(_*.11)*3*o,1.25+Math.sin(_*.8)*.12*o,e,Math.sin(_*.11+.4)*1.5*o,7.5,-60)}else a.setViewOffset(m,h,m*.29,0,m,h),l.stand(0,i.y+.6,4.3,0,i.y-.1,0);ue(CR,d.veil),!E&&performance.now()-O>=1e3&&(O=performance.now(),se())},resize:M,metresPerPixel:()=>l.metresPerPixel(),setReduced(e){p.reduced=e},stats:()=>({tier:n.tier,calls:i.info.render.calls,triangles:i.info.render.triangles,dpr:g,memory:{...i.info.memory},bossReady:!t.some(e=>e.bossLoading?.())&&by()}),dispose(){b=!0,S?.(),e.removeEventListener(`webglcontextlost`,_e),e.removeEventListener(`webglcontextrestored`,N);for(let e of t)e.dispose();u.dispose(),a.dispose(),s.dispose(),c.traverse(e=>{let{geometry:t,material:n}=e;t?.dispose();for(let e of[n].flat())e?.dispose()}),i.dispose()}}}var ez=Object.assign({"./bosses/index.ts":hD,"./creatures/index.ts":nN});async function tz(e){return ER(e,Object.values(ez).flatMap(e=>Object.entries(e).filter(([e])=>e.startsWith(`create`)).flatMap(([,e])=>e())))}export{Y as $,C2 as A,lu as At,Tv as B,on as Bt,o4 as C,xt as Ct,T2 as D,Cs as Dt,Q as E,x as Et,l2 as F,B as Ft,uv as G,_l as Gt,fv as H,o as Ht,xy as I,ts as It,nv as J,L as Jt,g0 as K,tr as Kt,sy as L,l as Lt,b2 as M,hl as Mt,h2 as N,f as Nt,w2 as O,ml as Ot,r2 as P,m as Pt,J as Q,oy as R,gl as Rt,a4 as S,rc as St,n4 as T,H as Tt,dv as U,ht as Ut,Z as V,A as Vt,X as W,fs as Wt,b1 as X,nr as Xt,C0 as Y,R as Yt,q as Z,t3 as _,go as _t,xb as a,__ as at,u4 as b,V as bt,fb as c,tz as createScene,S_ as ct,x3 as d,e1 as dt,f_ as et,l3 as f,l_ as ft,r3 as g,ao as gt,n3 as h,G as ht,u8 as i,m_ as it,y2 as j,fc as jt,x2 as k,ic as kt,o6 as l,w_ as lt,e3 as m,wg as mt,y8 as n,g_ as nt,Sb as o,h_ as ot,p3 as p,K as pt,T0 as q,vl as qt,s8 as r,d_ as rt,Cb as s,u_ as st,m8 as t,p_ as tt,x6 as u,C_ as ut,i3 as v,rl as vt,r4 as w,gi as wt,l4 as x,il as xt,a3 as y,s as yt,ny as z,Ec as zt};