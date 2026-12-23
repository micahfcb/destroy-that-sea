import{a as e,i as t,n,r}from"./index-Bc6-Rl0P.js";var i=1e3,a=1001,o=1002,s=1003,c=1004,l=1005,u=1006,d=1007,f=1008,p=1009,m=1010,h=1011,g=1012,_=1013,v=1014,y=1015,b=1016,x=1017,S=1018,C=1020,w=35902,T=35899,E=1021,D=1022,ee=1023,O=1026,te=1027,ne=1028,re=1029,k=1030,ie=1031,ae=1033,oe=33776,se=33777,ce=33778,le=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37808,ve=37809,ye=37810,be=37811,A=37812,xe=37813,Se=37814,Ce=37815,j=37816,we=37817,M=37818,N=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,ut=2400,dt=2401,ft=2402,pt=3200,mt=3201,ht=`srgb`,gt=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,xt=35048,St=2e3,Ct=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tt=Math.PI/180,Et=180/Math.PI;function en(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wt[e&255]+wt[e>>8&255]+wt[e>>16&255]+wt[e>>24&255]+`-`+wt[t&255]+wt[t>>8&255]+`-`+wt[t>>16&15|64]+wt[t>>24&255]+`-`+wt[n&63|128]+wt[n>>8&255]+`-`+wt[n>>16&255]+wt[n>>24&255]+wt[r&255]+wt[r>>8&255]+wt[r>>16&255]+wt[r>>24&255]).toLowerCase()}function P(e,t,n){return Math.max(t,Math.min(n,e))}function tn(e,t){return(e%t+t)%t}function nn(e,t,n){return(1-n)*e+n*t}function rn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function an(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var F=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=P(this.x,e.x,t.x),this.y=P(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=P(this.x,e,t),this.y=P(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(P(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(P(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(P(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=P(this.x,e.x,t.x),this.y=P(this.y,e.y,t.y),this.z=P(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=P(this.x,e,t),this.y=P(this.y,e,t),this.z=P(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(P(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sn.copy(this).projectOnVector(e),this.sub(sn)}reflect(e){return this.sub(sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(P(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sn=new I,cn=new on,L=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ln.makeScale(e,t)),this}rotate(e){return this.premultiply(ln.makeRotation(-e)),this}translate(e,t){return this.premultiply(ln.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ln=new L;function un(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function dn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function fn(){let e=dn(`canvas`);return e.style.display=`block`,e}var pn={};function mn(e){e in pn||(pn[e]=!0,console.warn(e))}function hn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var gn=new L().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new L().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vn=function(){let e={enabled:!0,workingColorSpace:gt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return mn(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return mn(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=dn(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=dn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=en(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var En=0,er=new I,tr=class e extends Ct{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=a,i=a,o=u,s=f,c=ee,l=p,d=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=en(),this.name=``,this.source=new wn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=l,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new L,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case i:e.x-=Math.floor(e.x);break;case a:e.x=e.x<0?0:1;break;case o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case i:e.y-=Math.floor(e.y);break;case a:e.y=e.y<0?0:1;break;case o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=P(this.x,e.x,t.x),this.y=P(this.y,e.y,t.y),this.z=P(this.z,e.z,t.z),this.w=P(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=P(this.x,e,t),this.y=P(this.y,e,t),this.z=P(this.z,e,t),this.w=P(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(P(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends Ct{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:u,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t);let r=new tr({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:u,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},or=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sr=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,lr):lr.fromBufferAttribute(r,t),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),vr.subVectors(this.max,_r),dr.subVectors(e.a,_r),fr.subVectors(e.b,_r),pr.subVectors(e.c,_r),mr.subVectors(fr,dr),hr.subVectors(pr,fr),gr.subVectors(dr,pr);let t=[0,-mr.z,mr.y,0,-hr.z,hr.y,0,-gr.z,gr.y,mr.z,0,-mr.x,hr.z,0,-hr.x,gr.z,0,-gr.x,-mr.y,mr.x,0,-hr.y,hr.x,0,-gr.y,gr.x,0];return!xr(t,dr,fr,pr,vr)||(t=[1,0,0,0,1,0,0,0,1],!xr(t,dr,fr,pr,vr))?!1:(yr.crossVectors(mr,hr),t=[yr.x,yr.y,yr.z],xr(t,dr,fr,pr,vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cr=[new I,new I,new I,new I,new I,new I,new I,new I],lr=new I,ur=new sr,dr=new I,fr=new I,pr=new I,mr=new I,hr=new I,gr=new I,_r=new I,vr=new I,yr=new I,br=new I;function xr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){br.fromArray(e,a);let o=i.x*Math.abs(br.x)+i.y*Math.abs(br.y)+i.z*Math.abs(br.z),s=t.dot(br),c=n.dot(br),l=r.dot(br);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sr=new sr,Cr=new I,wr=new I,Tr=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Sr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(wr)),this.expandByPoint(Cr.copy(e.center).sub(wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Er=new I,ei=new I,ti=new I,ni=new I,ri=new I,ii=new I,ai=new I,oi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Er.copy(this.origin).addScaledVector(this.direction,t),Er.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ei.copy(e).add(t).multiplyScalar(.5),ti.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(ei);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ti),o=ni.dot(this.direction),s=-ni.dot(ti),c=ni.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ei).addScaledVector(ti,d),f}intersectSphere(e,t){Er.subVectors(e.center,this.origin);let n=Er.dot(this.direction),r=Er.dot(Er)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Er)!==null}intersectTriangle(e,t,n,r,i){ri.subVectors(t,e),ii.subVectors(n,e),ai.crossVectors(ri,ii);let a=this.direction.dot(ai),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,e);let s=o*this.direction.dot(ii.crossVectors(ni,ii));if(s<0)return null;let c=o*this.direction.dot(ri.cross(ni));if(c<0||s+c>a)return null;let l=-o*ni.dot(ai);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},R=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/si.setFromMatrixColumn(e,0).length(),i=1/si.setFromMatrixColumn(e,1).length(),a=1/si.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(li,e,ui)}lookAt(e,t,n){let r=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),di.crossVectors(n,pi),di.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),di.crossVectors(n,pi)),di.normalize(),fi.crossVectors(pi,di),r[0]=di.x,r[4]=fi.x,r[8]=pi.x,r[1]=di.y,r[5]=fi.y,r[9]=pi.y,r[2]=di.z,r[6]=fi.z,r[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],te=r[6],ne=r[10],re=r[14],k=r[3],ie=r[7],ae=r[11],oe=r[15];return i[0]=a*x+o*T+s*O+c*k,i[4]=a*S+o*E+s*te+c*ie,i[8]=a*C+o*D+s*ne+c*ae,i[12]=a*w+o*ee+s*re+c*oe,i[1]=l*x+u*T+d*O+f*k,i[5]=l*S+u*E+d*te+f*ie,i[9]=l*C+u*D+d*ne+f*ae,i[13]=l*w+u*ee+d*re+f*oe,i[2]=p*x+m*T+h*O+g*k,i[6]=p*S+m*E+h*te+g*ie,i[10]=p*C+m*D+h*ne+g*ae,i[14]=p*w+m*ee+h*re+g*oe,i[3]=_*x+v*T+y*O+b*k,i[7]=_*S+v*E+y*te+b*ie,i[11]=_*C+v*D+y*ne+b*ae,i[15]=_*w+v*ee+y*re+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=si.set(r[0],r[1],r[2]).length(),a=si.set(r[4],r[5],r[6]).length(),o=si.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],ci.copy(this);let s=1/i,c=1/a,l=1/o;return ci.elements[0]*=s,ci.elements[1]*=s,ci.elements[2]*=s,ci.elements[4]*=c,ci.elements[5]*=c,ci.elements[6]*=c,ci.elements[8]*=l,ci.elements[9]*=l,ci.elements[10]*=l,t.setFromRotationMatrix(ci),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},si=new I,ci=new R,li=new I(0,0,0),ui=new I(1,1,1),di=new I,fi=new I,pi=new I,mi=new R,hi=new on,gi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(P(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-P(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(P(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-P(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(P(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-P(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hi.setFromEuler(this),this.setFromQuaternion(hi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER=`XYZ`;var _i=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vi=0,yi=new I,bi=new on,xi=new R,Si=new I,Ci=new I,wi=new I,Ti=new on,Ei=new I(1,0,0),ea=new I(0,1,0),ta=new I(0,0,1),na={type:`added`},ra={type:`removed`},ia={type:`childadded`,child:null},aa={type:`childremoved`,child:null},oa=class e extends Ct{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vi++}),this.uuid=en(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new gi,r=new on,i=new I(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new R},normalMatrix:{value:new L}}),this.matrix=new R,this.matrixWorld=new R,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _i,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(Ei,e)}rotateY(e){return this.rotateOnAxis(ea,e)}rotateZ(e){return this.rotateOnAxis(ta,e)}translateOnAxis(e,t){return yi.copy(e).applyQuaternion(this.quaternion),this.position.add(yi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ei,e)}translateY(e){return this.translateOnAxis(ea,e)}translateZ(e){return this.translateOnAxis(ta,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Si.copy(e):Si.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ci,Si,this.up):xi.lookAt(Si,Ci,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),bi.setFromRotationMatrix(xi),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(na),ia.child=e,this.dispatchEvent(ia),ia.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ra),aa.child=e,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(na),ia.child=e,this.dispatchEvent(ia),ia.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,e,wi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,Ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};oa.DEFAULT_UP=new I(0,1,0),oa.DEFAULT_MATRIX_AUTO_UPDATE=!0,oa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sa=new I,ca=new I,la=new I,ua=new I,da=new I,fa=new I,pa=new I,ma=new I,ha=new I,ga=new I,_a=new nr,va=new nr,ya=new nr,ba=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sa.subVectors(e,t),r.cross(sa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){sa.subVectors(r,t),ca.subVectors(n,t),la.subVectors(e,t);let a=sa.dot(sa),o=sa.dot(ca),s=sa.dot(la),c=ca.dot(ca),l=ca.dot(la),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ua)!==null&&ua.x>=0&&ua.y>=0&&ua.x+ua.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ua)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ua.x),s.addScaledVector(a,ua.y),s.addScaledVector(o,ua.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return _a.setScalar(0),va.setScalar(0),ya.setScalar(0),_a.fromBufferAttribute(e,t),va.fromBufferAttribute(e,n),ya.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_a,i.x),a.addScaledVector(va,i.y),a.addScaledVector(ya,i.z),a}static isFrontFacing(e,t,n,r){return sa.subVectors(n,t),ca.subVectors(e,t),sa.cross(ca).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sa.subVectors(this.c,this.b),ca.subVectors(this.a,this.b),sa.cross(ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;da.subVectors(r,n),fa.subVectors(i,n),ma.subVectors(e,n);let s=da.dot(ma),c=fa.dot(ma);if(s<=0&&c<=0)return t.copy(n);ha.subVectors(e,r);let l=da.dot(ha),u=fa.dot(ha);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(da,a);ga.subVectors(e,i);let f=da.dot(ga),p=fa.dot(ga);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(fa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return pa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(pa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(da,a).addScaledVector(fa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sa={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function wa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,vn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vn.workingColorSpace){if(e=tn(e,1),t=P(t,0,1),n=P(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wa(i,r,e+1/3),this.g=wa(i,r,e),this.b=wa(i,r,e-1/3)}return vn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=xa[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return vn.workingToColorSpace(Ta.copy(this),e),Math.round(P(Ta.r*255,0,255))*65536+Math.round(P(Ta.g*255,0,255))*256+Math.round(P(Ta.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vn.workingColorSpace){vn.workingToColorSpace(Ta.copy(this),t);let n=Ta.r,r=Ta.g,i=Ta.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vn.workingColorSpace){return vn.workingToColorSpace(Ta.copy(this),t),e.r=Ta.r,e.g=Ta.g,e.b=Ta.b,e}getStyle(e=ht){vn.workingToColorSpace(Ta.copy(this),e);let t=Ta.r,n=Ta.g,r=Ta.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sa),this.setHSL(Sa.h+e,Sa.s+t,Sa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sa),e.getHSL(Ca);let n=nn(Sa.h,Ca.h,t),r=nn(Sa.s,Ca.s,t),i=nn(Sa.l,Ca.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ta=new z;z.NAMES=xa;var Ea=0,eo=class extends Ct{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=en(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},to=class extends eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},no=new I,ro=new F,io=0,ao=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=y,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rn(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rn(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rn(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),r=an(r,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},oo=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},co=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},lo=0,uo=new R,fo=new oa,po=new I,mo=new sr,ho=new sr,go=new I,_o=class e extends Ct{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=en(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(un(e)?so:oo)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new L().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new co(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,mo.min),this.boundingBox.expandByPoint(go),go.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new I,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(mo.min,ho.min),mo.expandByPoint(go),go.addVectors(mo.max,ho.max),mo.expandByPoint(go)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new ao(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let c=new I,l=new I,u=new I,d=new F,f=new F,p=new F,m=new I,h=new I;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new I,y=new I,b=new I,x=new I;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},vo=new R,yo=new oi,bo=new Tr,xo=new I,So=new I,Co=new I,wo=new I,To=new I,Eo=new I,es=new I,ts=new I,ns=class extends oa{constructor(e=new _o,t=new to){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Eo.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(To.fromBufferAttribute(s,e),a?Eo.addScaledVector(To,r):Eo.addScaledVector(To.sub(t),r))}t.add(Eo)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(i),yo.copy(e.ray).recast(e.near),bo.containsPoint(yo.origin)===!1&&(yo.intersectSphere(bo,xo)===null||yo.origin.distanceToSquared(xo)>(e.far-e.near)**2)||(vo.copy(i).invert(),yo.copy(e.ray).applyMatrix4(vo),(n.boundingBox===null||yo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,yo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=is(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=is(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=is(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=is(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rs(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ts.copy(s),ts.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ts);return c<n.near||c>n.far?null:{distance:c,point:ts.clone(),object:e}}function is(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,So),e.getVertexPosition(c,Co),e.getVertexPosition(l,wo);let u=rs(e,t,n,r,So,Co,wo,es);if(u){let e=new I;ba.getBarycoord(es,So,Co,wo,e),i&&(u.uv=ba.getInterpolatedAttribute(i,s,c,l,e,new F)),a&&(u.uv1=ba.getInterpolatedAttribute(a,s,c,l,e,new F)),o&&(u.normal=ba.getInterpolatedAttribute(o,s,c,l,e,new I),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new I,materialIndex:0};ba.getNormal(So,Co,wo,t.normal),u.face=t,u.barycoord=e}return u}var as=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new co(c,3)),this.setAttribute(`normal`,new co(l,3)),this.setAttribute(`uv`,new co(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function os(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function ss(e){let t={};for(let n=0;n<e.length;n++){let r=os(e[n]);for(let e in r)t[e]=r[e]}return t}function cs(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ls(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var us={clone:os,merge:ss},ds=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fs=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ps=class extends eo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ds,this.fragmentShader=fs,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=cs(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ms=class extends oa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new R,this.projectionMatrix=new R,this.projectionMatrixInverse=new R,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new I,gs=new F,_s=new F,vs=class extends ms{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Et*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Et*2*Math.atan(Math.tan(Tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,gs,_s),t.subVectors(_s,gs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=-90,bs=1,xs=class extends oa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vs(ys,bs,e,t);r.layers=this.layers,this.add(r);let i=new vs(ys,bs,e,t);i.layers=this.layers,this.add(i);let a=new vs(ys,bs,e,t);a.layers=this.layers,this.add(a);let o=new vs(ys,bs,e,t);o.layers=this.layers,this.add(o);let s=new vs(ys,bs,e,t);s.layers=this.layers,this.add(s);let c=new vs(ys,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ss=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cs=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ss(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new as(5,5,5),i=new ps({name:`CubemapFromEquirect`,uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ns(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=u),new xs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ws=class extends oa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ts={type:`move`},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ts)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ws;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ec=class extends oa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},tc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bt,this.updateRanges=[],this.version=0,this.uuid=en()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=en()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=en()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nc=new I,rc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix4(e),this.setXYZ(t,nc.x,nc.y,nc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyNormalMatrix(e),this.setXYZ(t,nc.x,nc.y,nc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.transformDirection(e),this.setXYZ(t,nc.x,nc.y,nc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=an(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=rn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=rn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=rn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=rn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=an(t,this.array),n=an(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=an(t,this.array),n=an(n,this.array),r=an(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=an(t,this.array),n=an(n,this.array),r=an(r,this.array),i=an(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ao(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ic=class extends tr{constructor(e=null,t=1,n=1,r,i,a,o,c,l=s,u=s,d,f){super(null,a,o,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ac=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oc=new R,sc=new R,cc=[],lc=new sr,uc=new R,dc=new ns,fc=new Tr,pc=class extends ns{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,uc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oc),lc.copy(e.boundingBox).applyMatrix4(oc),this.boundingBox.union(lc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oc),fc.copy(e.boundingSphere).applyMatrix4(oc),this.boundingSphere.union(fc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(dc.geometry=this.geometry,dc.material=this.material,dc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(n),e.ray.intersectsSphere(fc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,oc),sc.multiplyMatrices(n,oc),dc.matrixWorld=sc,dc.raycast(e,cc);for(let e=0,n=cc.length;e<n;e++){let n=cc[e];n.instanceId=i,n.object=this,t.push(n)}cc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ic(new Float32Array(r*this.count),r,this.count,ne,y));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mc=new I,hc=new I,gc=new L,_c=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mc.subVectors(n,t).cross(hc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gc.getNormalMatrix(e),r=this.coplanarPoint(mc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vc=new Tr,yc=new F(.5,.5),bc=new I,xc=class{constructor(e=new _c,t=new _c,n=new _c,r=new _c,i=new _c,a=new _c){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vc)}intersectsSprite(e){return vc.center.set(0,0,0),vc.radius=.7071067811865476+yc.distanceTo(e.center),vc.applyMatrix4(e.matrixWorld),this.intersectsSphere(vc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bc.x=r.normal.x>0?e.max.x:e.min.x,bc.y=r.normal.y>0?e.max.y:e.min.y,bc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sc=class extends tr{constructor(e,t,n=v,r,i,a,o=s,c=s,l,u=O,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cc=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wc=class e extends _o{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new I,r=new I,i=new I;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new I;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new I;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new co(i,3)),this.setAttribute(`normal`,new co(i.slice(),3)),this.setAttribute(`uv`,new co(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new I,t=new I,n=new I,r=new I,o=new F,s=new F,c=new F;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},Tc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn(`THREE.Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new F:new I);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,r=[],i=[],a=[],o=new I,s=new R;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new I)}i[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(P(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(P(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Ec(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var el=new I,tl=new Ec,nl=new Ec,rl=new Ec,il=class extends Tc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(el.subVectors(r[0],r[1]).add(r[0]),c=el);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(el.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=el),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),tl.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),nl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),rl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(tl.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),nl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),rl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(tl.calc(s),nl.calc(s),rl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},al=class e extends wc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ol=class e extends _o{constructor(e=[new F(0,-.5),new F(.5,0),new F(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=P(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new I,d=new F,f=new I,p=new I,m=new I,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new co(a,3)),this.setAttribute(`uv`,new co(o,2)),this.setAttribute(`normal`,new co(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},sl=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new co(p,3)),this.setAttribute(`normal`,new co(m,3)),this.setAttribute(`uv`,new co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cl=class e extends _o{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new I,u=new I,d=new I;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new co(o,3)),this.setAttribute(`normal`,new co(s,3)),this.setAttribute(`uv`,new co(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ll=class extends eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var pl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},ml=class extends pl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hl=class extends pl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gl=class extends pl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_l=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=dl(t,this.TimeBufferType),this.values=dl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dl(e.times,Array),values:dl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&fl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};_l.prototype.ValueTypeName=``,_l.prototype.TimeBufferType=Float32Array,_l.prototype.ValueBufferType=Float32Array,_l.prototype.DefaultInterpolation=ct;var vl=class extends _l{constructor(e,t,n){super(e,t,n)}};vl.prototype.ValueTypeName=`bool`,vl.prototype.ValueBufferType=Array,vl.prototype.DefaultInterpolation=st,vl.prototype.InterpolantFactoryMethodLinear=void 0,vl.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends _l{constructor(e,t,n,r){super(e,t,n,r)}};yl.prototype.ValueTypeName=`color`;var bl=class extends _l{constructor(e,t,n,r){super(e,t,n,r)}};bl.prototype.ValueTypeName=`number`;var xl=class extends pl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)on.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sl=class extends _l{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}};Sl.prototype.ValueTypeName=`quaternion`,Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends _l{constructor(e,t,n){super(e,t,n)}};Cl.prototype.ValueTypeName=`string`,Cl.prototype.ValueBufferType=Array,Cl.prototype.DefaultInterpolation=st,Cl.prototype.InterpolantFactoryMethodLinear=void 0,Cl.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends _l{constructor(e,t,n,r){super(e,t,n,r)}};wl.prototype.ValueTypeName=`vector`;var Tl=class extends ms{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},El=class extends _o{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},eu=class extends vs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},tu=RegExp(`[\\[\\]\\.:\\/]`,`g`),nu=`[^\\[\\]\\.:\\/]`,ru=`((?:WC+[\\/:])*)`.replace(`WC`,nu),iu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,nu),au=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,nu),ou=RegExp(`^`+ru+`([^\\[\\]:\\/]+)?`+iu+au+`$`),su=[`material`,`materials`,`bones`,`map`],cu=class{constructor(e,t,n){let r=n||lu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(tu,``)}static parseTrackName(e){let t=ou.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);su.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lu.Composite=cu,lu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lu.prototype.GetterByBindingType=[lu.prototype._getValue_direct,lu.prototype._getValue_array,lu.prototype._getValue_arrayElement,lu.prototype._getValue_toArray],lu.prototype.SetterByBindingTypeAndVersioning=[[lu.prototype._setValue_direct,lu.prototype._setValue_direct_setNeedsUpdate,lu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lu.prototype._setValue_array,lu.prototype._setValue_array_setNeedsUpdate,lu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lu.prototype._setValue_arrayElement,lu.prototype._setValue_arrayElement_setNeedsUpdate,lu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lu.prototype._setValue_fromArray,lu.prototype._setValue_fromArray_setNeedsUpdate,lu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uu=class extends tc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function du(e,t,n,r){let i=fu(r);switch(n){case E:return e*t;case ne:case re:return e*t/i.components*i.byteLength;case k:case ie:return e*t*2/i.components*i.byteLength;case D:return e*t*3/i.components*i.byteLength;case ee:case ae:return e*t*4/i.components*i.byteLength;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case A:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case j:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case M:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case N:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function fu(e){switch(e){case p:case m:return{byteLength:1,components:1};case g:case h:case b:return{byteLength:2,components:1};case x:case S:return{byteLength:2,components:4};case v:case _:case y:return{byteLength:4,components:1};case w:case T:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function pu(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mu(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var B={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},V={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new L},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new L}},envmap:{envMap:{value:null},envMapRotation:{value:new L},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new L}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new L}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new L},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new L},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new L},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new L}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new L}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new L}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0},uvTransform:{value:new L}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new L},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0}}},hu={basic:{uniforms:ss([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:B.meshbasic_vert,fragmentShader:B.meshbasic_frag},lambert:{uniforms:ss([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new z(0)}}]),vertexShader:B.meshlambert_vert,fragmentShader:B.meshlambert_frag},phong:{uniforms:ss([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30}}]),vertexShader:B.meshphong_vert,fragmentShader:B.meshphong_frag},standard:{uniforms:ss([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:B.meshphysical_vert,fragmentShader:B.meshphysical_frag},toon:{uniforms:ss([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new z(0)}}]),vertexShader:B.meshtoon_vert,fragmentShader:B.meshtoon_frag},matcap:{uniforms:ss([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:B.meshmatcap_vert,fragmentShader:B.meshmatcap_frag},points:{uniforms:ss([V.points,V.fog]),vertexShader:B.points_vert,fragmentShader:B.points_frag},dashed:{uniforms:ss([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:B.linedashed_vert,fragmentShader:B.linedashed_frag},depth:{uniforms:ss([V.common,V.displacementmap]),vertexShader:B.depth_vert,fragmentShader:B.depth_frag},normal:{uniforms:ss([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:B.meshnormal_vert,fragmentShader:B.meshnormal_frag},sprite:{uniforms:ss([V.sprite,V.fog]),vertexShader:B.sprite_vert,fragmentShader:B.sprite_frag},background:{uniforms:{uvTransform:{value:new L},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:B.background_vert,fragmentShader:B.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new L}},vertexShader:B.backgroundCube_vert,fragmentShader:B.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:B.cube_vert,fragmentShader:B.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:B.equirect_vert,fragmentShader:B.equirect_frag},distanceRGBA:{uniforms:ss([V.common,V.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:B.distanceRGBA_vert,fragmentShader:B.distanceRGBA_frag},shadow:{uniforms:ss([V.lights,V.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:B.shadow_vert,fragmentShader:B.shadow_frag}};hu.physical={uniforms:ss([hu.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new L},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new L},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new L},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new L},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new L},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new L},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new L},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new L},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new L},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new L},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new L},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new L}}]),vertexShader:B.meshphysical_vert,fragmentShader:B.meshphysical_frag};var gu={r:0,b:0,g:0},_u=new gi,vu=new R;function yu(e,t,n,r,i,a,o){let s=new z(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(gu,ls(e)),r.buffers.color.setClear(gu.r,gu.g,gu.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new ns(new as(1,1,1),new ps({name:`BackgroundCubeMaterial`,uniforms:os(hu.backgroundCube.uniforms),vertexShader:hu.backgroundCube.vertexShader,fragmentShader:hu.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),_u.copy(n.backgroundRotation),_u.x*=-1,_u.y*=-1,_u.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(_u.y*=-1,_u.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(vu.makeRotationFromEuler(_u)),u.material.toneMapped=vn.getTransfer(r.colorSpace)!==vt,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new ns(new sl(2,2),new ps({name:`BackgroundMaterial`,uniforms:os(hu.background.uniforms),vertexShader:hu.background.vertexShader,fragmentShader:hu.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=vn.getTransfer(r.colorSpace)!==vt,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function bu(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=u(e.createVertexArray()),s[a]=c),c}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function xu(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function Su(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function Cu(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _c,s=new L,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function wu(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Cs(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var Tu=4,Eu=[.125,.215,.35,.446,.526,.582],ed=20,td=new Tl,nd=new z,rd=null,id=0,ad=0,od=!1,sd=(1+Math.sqrt(5))/2,cd=1/sd,ld=[new I(-sd,cd,0),new I(sd,cd,0),new I(-cd,0,sd),new I(cd,0,sd),new I(0,sd,-cd),new I(0,sd,cd),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ud=new I,dd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ud}=i;rd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),ad=this._renderer.getActiveMipmapLevel(),od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rd,id,ad),this._renderer.xr.enabled=od,e.scissorTest=!1,md(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rd=this._renderer.getRenderTarget(),id=this._renderer.getActiveCubeFace(),ad=this._renderer.getActiveMipmapLevel(),od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:u,minFilter:u,generateMipmaps:!1,type:b,format:ee,colorSpace:gt,depthBuffer:!1},r=pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fd(r)),this._blurMaterial=hd(r,e,t)}return r}_compileMaterial(e){let t=new ns(this._lodPlanes[0],e);this._renderer.compile(t,td)}_sceneToCubeUV(e,t,n,r,i){let a=new vs(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(nd),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new to({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new ns(new as,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(nd),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;md(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gd());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new ns(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;md(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,td)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=ld[(r-t-1)%ld.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new ns(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):ed;m>ed&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ed}`);let h=[],g=0;for(let e=0;e<ed;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];md(t,3*v*(r>_-Tu?r-_+Tu:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,td)}};function fd(e){let t=[],n=[],r=[],i=e,a=e-Tu+1+Eu.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Tu?s=Eu[o-e+Tu-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new _o;h.setAttribute(`position`,new ao(f,3)),h.setAttribute(`uv`,new ao(p,2)),h.setAttribute(`faceIndex`,new ao(m,1)),t.push(h),i>Tu&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function pd(e,t,n){let r=new ir(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function md(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function hd(e,t,n){let r=new Float32Array(ed),i=new I(0,1,0);return new ps({name:`SphericalGaussianBlur`,defines:{n:ed,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function gd(){return new ps({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:vd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function _d(){return new ps({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function vd(){return`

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
	`}function yd(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(a),l=o===void 0?0:o.texture.pmremVersion;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return n===null&&(n=new dd(e)),o=s?n.fromEquirectangular(a,o):n.fromCubemap(a,o),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),o.texture;if(o!==void 0)return o.texture;{let l=a.image;return s&&l&&l.height>0||c&&l&&r(l)?(n===null&&(n=new dd(e)),o=s?n.fromEquirectangular(a):n.fromCubemap(a),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),a.addEventListener(`dispose`,i),o.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function bd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function xd(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(un(n)?so:oo)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function Sd(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function Cd(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function wd(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ar(h,p,m,u);g.type=y,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new F(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Td(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var Ed=new tr,ef=new Sc(1,1),tf=new ar,nf=new or,rf=new Ss,af=[],of=[],sf=new Float32Array(16),cf=new Float32Array(9),lf=new Float32Array(4);function uf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=af[i];if(a===void 0&&(a=new Float32Array(i),af[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function df(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ff(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pf(e,t){let n=of[t];n===void 0&&(n=new Int32Array(t),of[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function mf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(df(n,t))return;e.uniform2fv(this.addr,t),ff(n,t)}}function gf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(df(n,t))return;e.uniform3fv(this.addr,t),ff(n,t)}}function _f(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(df(n,t))return;e.uniform4fv(this.addr,t),ff(n,t)}}function vf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(df(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ff(n,t)}else{if(df(n,r))return;lf.set(r),e.uniformMatrix2fv(this.addr,!1,lf),ff(n,r)}}function yf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(df(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ff(n,t)}else{if(df(n,r))return;cf.set(r),e.uniformMatrix3fv(this.addr,!1,cf),ff(n,r)}}function bf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(df(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ff(n,t)}else{if(df(n,r))return;sf.set(r),e.uniformMatrix4fv(this.addr,!1,sf),ff(n,r)}}function xf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Sf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(df(n,t))return;e.uniform2iv(this.addr,t),ff(n,t)}}function Cf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(df(n,t))return;e.uniform3iv(this.addr,t),ff(n,t)}}function wf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(df(n,t))return;e.uniform4iv(this.addr,t),ff(n,t)}}function Tf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ef(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(df(n,t))return;e.uniform2uiv(this.addr,t),ff(n,t)}}function ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(df(n,t))return;e.uniform3uiv(this.addr,t),ff(n,t)}}function tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(df(n,t))return;e.uniform4uiv(this.addr,t),ff(n,t)}}function np(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(ef.compareFunction=515,a=ef):a=Ed,n.setTexture2D(t||a,i)}function rp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||nf,i)}function ip(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||rf,i)}function ap(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||tf,i)}function op(e){switch(e){case 5126:return mf;case 35664:return hf;case 35665:return gf;case 35666:return _f;case 35674:return vf;case 35675:return yf;case 35676:return bf;case 5124:case 35670:return xf;case 35667:case 35671:return Sf;case 35668:case 35672:return Cf;case 35669:case 35673:return wf;case 5125:return Tf;case 36294:return Ef;case 36295:return ep;case 36296:return tp;case 35678:case 36198:case 36298:case 36306:case 35682:return np;case 35679:case 36299:case 36307:return rp;case 35680:case 36300:case 36308:case 36293:return ip;case 36289:case 36303:case 36311:case 36292:return ap}}function sp(e,t){e.uniform1fv(this.addr,t)}function cp(e,t){let n=uf(t,this.size,2);e.uniform2fv(this.addr,n)}function lp(e,t){let n=uf(t,this.size,3);e.uniform3fv(this.addr,n)}function up(e,t){let n=uf(t,this.size,4);e.uniform4fv(this.addr,n)}function dp(e,t){let n=uf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fp(e,t){let n=uf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pp(e,t){let n=uf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mp(e,t){e.uniform1iv(this.addr,t)}function hp(e,t){e.uniform2iv(this.addr,t)}function gp(e,t){e.uniform3iv(this.addr,t)}function _p(e,t){e.uniform4iv(this.addr,t)}function vp(e,t){e.uniform1uiv(this.addr,t)}function yp(e,t){e.uniform2uiv(this.addr,t)}function bp(e,t){e.uniform3uiv(this.addr,t)}function xp(e,t){e.uniform4uiv(this.addr,t)}function Sp(e,t,n){let r=this.cache,i=t.length,a=pf(n,i);df(r,a)||(e.uniform1iv(this.addr,a),ff(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Ed,a[e])}function Cp(e,t,n){let r=this.cache,i=t.length,a=pf(n,i);df(r,a)||(e.uniform1iv(this.addr,a),ff(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||nf,a[e])}function wp(e,t,n){let r=this.cache,i=t.length,a=pf(n,i);df(r,a)||(e.uniform1iv(this.addr,a),ff(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||rf,a[e])}function Tp(e,t,n){let r=this.cache,i=t.length,a=pf(n,i);df(r,a)||(e.uniform1iv(this.addr,a),ff(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||tf,a[e])}function Ep(e){switch(e){case 5126:return sp;case 35664:return cp;case 35665:return lp;case 35666:return up;case 35674:return dp;case 35675:return fp;case 35676:return pp;case 5124:case 35670:return mp;case 35667:case 35671:return hp;case 35668:case 35672:return gp;case 35669:case 35673:return _p;case 5125:return vp;case 36294:return yp;case 36295:return bp;case 36296:return xp;case 35678:case 36198:case 36298:case 36306:case 35682:return Sp;case 35679:case 36299:case 36307:return Cp;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Tp}}var em=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=op(t.type)}},tm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ep(t.type)}},nm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},rm=/(\w+)(\])?(\[|\.)?/g;function im(e,t){e.seq.push(t),e.map[t.id]=t}function am(e,t,n){let r=e.name,i=r.length;for(rm.lastIndex=0;;){let a=rm.exec(r),o=rm.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){im(n,l===void 0?new em(s,e,t):new tm(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new nm(s),im(n,e)),n=e}}}var om=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);am(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function sm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var cm=37297,lm=0;function um(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var dm=new L;function fm(e){vn._getMatrix(dm,vn.workingColorSpace,e);let t=`mat3( ${dm.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function pm(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+um(e.getShaderSource(t),r)}return i}function mm(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var hm=new I;function gm(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function _m(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function vm(e){return e!==``}function ym(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sm(e){return e.replace(xm,wm)}var Cm=new Map;function wm(e,t){let n=B[t];if(n===void 0){let e=Cm.get(t);if(e!==void 0)n=B[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Sm(n)}var Tm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(e){return e.replace(Tm,eh)}function eh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function th(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function nh(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function rh(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function ih(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function ah(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function oh(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=nh(n),d=rh(n),f=ih(n),p=ah(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(vm).join(`
`),h=gm(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(vm).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(vm).join(`
`)).length>0&&(v+=`
`)):(_=[th(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(vm).join(`
`),v=[th(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:B.tonemapping_pars_fragment,n.toneMapping===0?``:mm(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,B.colorspace_pars_fragment,function(e,t){let n=fm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vn.getLuminanceCoefficients(hm),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hm.x.toFixed(4)}, ${hm.y.toFixed(4)}, ${hm.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(vm).join(`
`)),s=Sm(s),s=ym(s,n),s=bm(s,n),c=Sm(c),c=ym(c,n),c=bm(c,n),s=Em(s),c=Em(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=sm(a,a.VERTEX_SHADER,b),C=sm(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,i=a.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=i.trim(),l=!0,u=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=pm(a,S,`vertex`),n=pm(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new om(a,g),E=_m(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,cm)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var sh=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lh(e),t.set(e,n)),n}},lh=class{constructor(e){this.id=sh++,this.code=e,this.usedTimes=0}};function uh(e,t,n,r,i,a,o){let s=new _i,c=new ch,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,te;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=hu[C];D=e.vertexShader,ee=e.fragmentShader}else D=a.vertexShader,ee=a.fragmentShader,c.update(a),O=c.getVertexShaderID(a),te=c.getFragmentShaderID(a);let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),k=_.isInstancedMesh===!0,ie=_.isBatchedMesh===!0,ae=!!a.map,oe=!!a.matcap,se=!!x,ce=!!a.aoMap,le=!!a.lightMap,ue=!!a.bumpMap,de=!!a.normalMap,fe=!!a.displacementMap,pe=!!a.emissiveMap,me=!!a.metalnessMap,he=!!a.roughnessMap,ge=a.anisotropy>0,_e=a.clearcoat>0,ve=a.dispersion>0,ye=a.iridescence>0,be=a.sheen>0,A=a.transmission>0,xe=ge&&!!a.anisotropyMap,Se=_e&&!!a.clearcoatMap,Ce=_e&&!!a.clearcoatNormalMap,j=_e&&!!a.clearcoatRoughnessMap,we=ye&&!!a.iridescenceMap,M=ye&&!!a.iridescenceThicknessMap,N=be&&!!a.sheenColorMap,Te=be&&!!a.sheenRoughnessMap,Ee=!!a.specularMap,et=!!a.specularColorMap,tt=!!a.specularIntensityMap,nt=A&&!!a.transmissionMap,rt=A&&!!a.thicknessMap,it=!!a.gradientMap,at=!!a.alphaMap,ot=a.alphaTest>0,st=!!a.alphaHash,ct=!!a.extensions,lt=0;a.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:ee,defines:a.defines,customVertexShaderID:O,customFragmentShaderID:te,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ie,batchingColor:ie&&_._colorsTexture!==null,instancing:k,instancingColor:k&&_.instanceColor!==null,instancingMorph:k&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:gt,alphaToCoverage:!!a.alphaToCoverage,map:ae,matcap:oe,envMap:se,envMapMode:se&&x.mapping,envMapCubeUVHeight:S,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:f&&fe,emissiveMap:pe,normalMapObjectSpace:de&&a.normalMapType===1,normalMapTangentSpace:de&&a.normalMapType===0,metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:xe,clearcoat:_e,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:j,dispersion:ve,iridescence:ye,iridescenceMap:we,iridescenceThicknessMap:M,sheen:be,sheenColorMap:N,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:A,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:a.combine,mapUv:ae&&h(a.map.channel),aoMapUv:ce&&h(a.aoMap.channel),lightMapUv:le&&h(a.lightMap.channel),bumpMapUv:ue&&h(a.bumpMap.channel),normalMapUv:de&&h(a.normalMap.channel),displacementMapUv:fe&&h(a.displacementMap.channel),emissiveMapUv:pe&&h(a.emissiveMap.channel),metalnessMapUv:me&&h(a.metalnessMap.channel),roughnessMapUv:he&&h(a.roughnessMap.channel),anisotropyMapUv:xe&&h(a.anisotropyMap.channel),clearcoatMapUv:Se&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:M&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:N&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Te&&h(a.sheenRoughnessMap.channel),specularMapUv:Ee&&h(a.specularMap.channel),specularColorMapUv:et&&h(a.specularColorMap.channel),specularIntensityMapUv:tt&&h(a.specularIntensityMap.channel),transmissionMapUv:nt&&h(a.transmissionMap.channel),thicknessMapUv:rt&&h(a.thicknessMap.channel),alphaMapUv:at&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(de||ge),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(ae||at),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ae&&a.map.isVideoTexture===!0&&vn.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&a.emissiveMap.isVideoTexture===!0&&vn.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:ct&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&a.extensions.multiDraw===!0||ie)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=hu[t];n=us.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new oh(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function dh(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function fh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ph(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mh(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||fh),r.length>1&&r.sort(t||ph),i.length>1&&i.sort(t||ph)}}}function hh(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new mh,e.set(t,[i])):n>=r.length?(i=new mh,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function gh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new I,color:new z};break;case`SpotLight`:n={position:new I,direction:new I,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function _h(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var vh=0;function yh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function bh(e){let t=new gh,n=_h(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new I);let i=new I,a=new R,o=new R;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(yh);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=vh++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function xh(e){let t=new bh(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function Sh(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new xh(e),t.set(n,[a])):r>=i.length?(a=new xh(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Ch=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wh=`uniform sampler2D shadow_pass;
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
}`;function Th(e,t,n){let r=new xc,i=new F,a=new F,o=new nr,c=new ll({depthPacking:mt}),l=new ul,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new ps({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:Ch,fragmentShader:wh}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new _o;h.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ns(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();if(i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:s,magFilter:s};f.map!==null&&f.map.dispose(),f.map=new ir(i.x,i.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),p.viewport(o),f.updateMatrices(u,e),r=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new ir(i.x,i.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var Eh={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function eg(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Eh[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new z(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),O=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),O=te>=1);let re=null,k={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new nr().fromArray(ie),se=new nr().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ue(e.DEPTH_TEST),r.setFunc(3),he(!1),ge(1),ue(e.CULL_FACE),me(0);function ue(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function de(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(de(e.BLEND),f=!1);else if(f===!1&&(ue(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(fe[n],fe[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function he(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function ge(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function _e(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):de(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ue,disable:de,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:me,setMaterial:function(t,a){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let o=t.side===1;a&&(o=!o),he(o),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:he,setCullFace:ge,setLineWidth:function(t){t!==T&&(O&&e.lineWidth(t),T=t)},setPolygonOffset:_e,setScissorTest:function(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=k[r];i===void 0&&(i={type:void 0,texture:void 0},k[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=k[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},re=null,k={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new z(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function tg(e,t,n,r,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new F,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):dn(`canvas`)}function w(e,t,n){let r=1,i=N(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?_t:vn.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ne(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=e.target;t.removeEventListener(`dispose`,re),ie(t),t.isVideoTexture&&y.delete(t)}function k(e){let t=e.target;t.removeEventListener(`dispose`,k),oe(t)}function ie(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=x.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&x.delete(n)}r.remove(e)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=x.get(i);delete a[n.__cacheKey],h.memory.textures--}function oe(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(i[t])}r.remove(t)}let se=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let ue={[i]:e.REPEAT,[a]:e.CLAMP_TO_EDGE,[o]:e.MIRRORED_REPEAT},de={[s]:e.NEAREST,[c]:e.NEAREST_MIPMAP_NEAREST,[l]:e.NEAREST_MIPMAP_LINEAR,[u]:e.LINEAR,[d]:e.LINEAR_MIPMAP_NEAREST,[f]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,p.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=ce(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=me(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){n.activeTexture(e.TEXTURE0+a);let t=vn.getPrimaries(vn.workingColorSpace),r=i.colorSpace===``?null:vn.getPrimaries(i.colorSpace),u=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,u);let d=w(i.image,!1,p.maxTextureSize);d=M(i,d);let f=m.convert(i.format,i.colorSpace),h=m.convert(i.type),g=ee(i.internalFormat,f,h,i.colorSpace,i.isVideoTexture);pe(o,i);let _,v=i.mipmaps,y=i.isVideoTexture!==!0,b=l.__version===void 0||s===!0,x=c.dataReady,S=ne(i,d);if(i.isDepthTexture)g=O(i.format===te,i.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,d.width,d.height):n.texImage2D(e.TEXTURE_2D,0,g,d.width,d.height,0,f,h,null));else if(i.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data);i.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,S,g,d.width,d.height),x&&ge(i,d,f,h)):n.texImage2D(e.TEXTURE_2D,0,g,d.width,d.height,0,f,h,d.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,d.depth);for(let t=0,r=v.length;t<r;t++)if(_=v[t],i.format!==1023){if(f!==null){if(y){if(x){if(i.layerUpdates.size>0){let r=du(_.width,_.height,i.format,i.type);for(let a of i.layerUpdates){let i=_.data.subarray(a*r/_.data.BYTES_PER_ELEMENT,(a+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,_.width,_.height,1,f,i)}i.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,d.depth,f,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,d.depth,0,_.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,d.depth,f,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,d.depth,0,f,h,_.data)}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data):f===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(i.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,d.width,d.height,d.depth),x){if(i.layerUpdates.size>0){let t=du(d.width,d.height,i.format,i.type);for(let r of i.layerUpdates){let i=d.data.subarray(r*t/d.data.BYTES_PER_ELEMENT,(r+1)*t/d.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,d.width,d.height,1,f,h,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,d.width,d.height,d.depth,f,h,d.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,d.width,d.height,d.depth,0,f,h,d.data)}else if(i.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,S,g,d.width,d.height,d.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,d.width,d.height,d.depth,f,h,d.data)):n.texImage3D(e.TEXTURE_3D,0,g,d.width,d.height,d.depth,0,f,h,d.data);else if(i.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,S,g,d.width,d.height);else{let t=d.width,r=d.height;for(let i=0;i<S;i++)n.texImage2D(e.TEXTURE_2D,i,g,t,r,0,f,h,null),t>>=1,r>>=1}}}else if(v.length>0){if(y&&b){let t=N(v[0]);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,h,_):n.texImage2D(e.TEXTURE_2D,t,g,f,h,_);i.generateMipmaps=!1}else if(y){if(b){let t=N(d);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,h,d)}else n.texImage2D(e.TEXTURE_2D,0,g,f,h,d);T(i)&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ve(t,i,a){if(i.image.length!==6)return;let o=me(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=vn.getPrimaries(vn.workingColorSpace),r=i.colorSpace===``?null:vn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=w(i.image[e],!0,p.maxCubemapSize):f[e]=d?i.image[e].image:i.image[e],f[e]=M(i,f[e]);let h=f[0],g=m.convert(i.format,i.colorSpace),_=m.convert(i.type),v=ee(i.internalFormat,g,_,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=ne(i,h),C;if(pe(e.TEXTURE_CUBE_MAP,i),u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=N(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ye(t,i,a,o,s,c){let l=m.convert(a.format,a.colorSpace),u=m.convert(a.type),d=ee(a.internalFormat,l,u,a.colorSpace),f=r.get(i),p=r.get(a);if(p.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,p.__webglTexture,0,j(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,p.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=j(n);we(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ee(a.internalFormat,o,s,a.colorSpace),l=j(n);r&&we(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):we(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function A(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),le(i.depthTexture,0);let o=a.__webglTexture,s=j(i);if(i.depthTexture.format===1026)we(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)we(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?A(i.__webglFramebuffer[0],t):A(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[],Ce=[];function j(e){return Math.min(p.maxSamples,e.samples)}function we(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function M(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function N(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=se;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.setTexture2D=le,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,k);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,h.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&we(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=m.convert(r.format,r.colorSpace),o=m.convert(r.type),c=ee(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),l=j(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),be(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)&&E(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),pe(l,o),ye(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),pe(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)&&E(r),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let d=t.texture.mipmaps;d&&d.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(Se.length=0,Ce.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(Se.push(c),Ce.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=we}function ng(e,t){return{convert:function(n,r=``){let i,a=vn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`,ag=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ps({vertexShader:rg,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ns(new sl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},og=class extends Ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,m=null,h=typeof XRWebGLBinding<`u`,g=new ag,_={},y=t.getContextAttributes(),b=null,x=null,S=[],w=[],T=new F,E=null,D=new vs;D.viewport=new nr;let ne=new vs;ne.viewport=new nr;let re=[D,ne],k=new eu,ie=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new Es,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new Es,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new Es,S[e]=t),t.getHandSpace()};function oe(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<S.length;e++){let t=w[e];t!==null&&(w[e]=null,S[e].disconnect(t))}ie=null,ae=null,g.reset();for(let e in _)delete _[e];e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?te:O,a=y.stencil?C:v);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ir(d.textureWidth,d.textureHeight,{format:ee,type:p,depthTexture:new Sc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ir(f.framebufferWidth,f.framebufferHeight,{format:ee,type:p,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),he.setContext(r),he.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}let le=new I,ue=new I;function de(e,t,n){le.setFromMatrixPosition(t.matrixWorld),ue.setFromMatrixPosition(n.matrixWorld);let r=le.distanceTo(ue),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function fe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),k.near=ne.near=D.near=t,k.far=ne.far=D.far=n,(ie!==k.near||ae!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ie=k.near,ae=k.far),k.layers.mask=e.layers.mask|6,D.layers.mask=k.layers.mask&3,ne.layers.mask=k.layers.mask&5;let i=e.parent,a=k.cameras;fe(k,i);for(let e=0;e<a.length;e++)fe(a[e],i);a.length===2?de(k,D,ne):k.projectionMatrix.copy(D.projectionMatrix),pe(e,k,i)};function pe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Et*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(e){return _[e]};let me=null,he=new pu;he.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=re[n];o===void 0&&(o=new vs,o.layers.enable(n),o.viewport=new nr,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new Cc,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=w[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}me&&me(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){me=e},this.dispose=function(){}}},sg=new gi,cg=new R;function lg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,sg.copy(o),sg.x*=-1,sg.y*=-1,sg.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(sg.y*=-1,sg.z*=-1),e.envMapRotation.value.setFromMatrix4(cg.makeRotationFromEuler(sg)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ls(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(e,c):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function ug(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var dg=class{constructor(e={}){let{canvas:t=fn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=new Uint32Array(4),g=new Int32Array(4),_=null,v=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=ht;let w=0,T=0,E=null,D=-1,ee=null,O=new nr,te=new nr,ne=null,re=new z(0),k=0,ie=t.width,ae=t.height,oe=1,se=null,ce=null,le=new nr(0,0,ie,ae),ue=new nr(0,0,ie,ae),de=!1,fe=new xc,pe=!1,me=!1,he=new R,ge=new I,_e=new nr,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return E===null?oe:1}let A=n;function xe(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,bt,!1),t.addEventListener(`webglcontextrestored`,xt,!1),t.addEventListener(`webglcontextcreationerror`,Ct,!1),A===null){let t=`webgl2`;if((A=xe(t,e))===null)throw xe(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let Se,Ce,j,we,M,N,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,_t;function vt(){Se=new bd(A),Se.init(),pt=new ng(A,Se),Ce=new Su(A,Se,e,pt),j=new eg(A,Se),Ce.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),we=new Cd(A),M=new dh,N=new tg(A,Se,j,M,Ce,pt,we),Te=new wu(S),Ee=new yd(S),et=new mu(A),mt=new bu(A,et),tt=new xd(A,et,we,mt),nt=new Td(A,tt,et,we),ut=new wd(A,Ce,N),st=new Cu(M),rt=new uh(S,Te,Ee,Se,Ce,mt,st),it=new lg(S,M),at=new hh,ot=new Sh(Se),lt=new yu(S,Te,Ee,j,nt,m,s),ct=new Th(S,nt,Ce),_t=new ug(A,we,Ce,j),dt=new xu(A,Se,we),ft=new Sd(A,Se,we),we.programs=rt.programs,S.capabilities=Ce,S.extensions=Se,S.properties=M,S.renderLists=at,S.shadowMap=ct,S.state=j,S.info=we}vt();let yt=new og(S,A);this.xr=yt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(ie,ae,!1))},this.getSize=function(e){return e.set(ie,ae)},this.setSize=function(e,n,r=!0){yt.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ie=e,ae=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ie*oe,ae*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ie=e,ae=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(O)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),j.viewport(O.copy(le).multiplyScalar(oe).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),j.scissor(te.copy(ue).multiplyScalar(oe).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){j.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=lt.getClearColor(),r=lt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,A.clearBufferuiv(A.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,A.clearBufferiv(A.COLOR,0,g))}else r|=A.COLOR_BUFFER_BIT}t&&(r|=A.DEPTH_BUFFER_BIT),n&&(r|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),A.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),lt.dispose(),at.dispose(),ot.dispose(),M.dispose(),Te.dispose(),Ee.dispose(),nt.dispose(),mt.dispose(),_t.dispose(),rt.dispose(),yt.dispose(),yt.removeEventListener(`sessionstart`,en),yt.removeEventListener(`sessionend`,P),tn.stop()};function bt(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function xt(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=we.autoReset,t=ct.enabled,n=ct.autoUpdate,r=ct.needsUpdate,i=ct.type;vt(),we.autoReset=e,ct.enabled=t,ct.autoUpdate=n,ct.needsUpdate=r,ct.type=i}function Ct(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function wt(e){let t=e.target;t.removeEventListener(`dispose`,wt),function(e){(function(e){let t=M.get(e).programs;t!==void 0&&(t.forEach(function(e){rt.releaseProgram(e)}),e.isShaderMaterial&&rt.releaseShaderCache(e))})(e),M.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=ln(e,t,n,r,i);j.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=tt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mt.setup(i,r,s,n,c);let h,g=dt;if(c!==null&&(h=et.get(c),(g=ft).setIndex(h)),i.isMesh)r.wireframe===!0?(j.setLineWidth(r.wireframeLinewidth*be()),g.setMode(A.LINES)):g.setMode(A.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),j.setLineWidth(e*be()),i.isLineSegments?g.setMode(A.LINES):i.isLineLoop?g.setMode(A.LINE_LOOP):g.setMode(A.LINE_STRIP)}else i.isPoints?g.setMode(A.POINTS):i.isSprite&&g.setMode(A.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)mn(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?et.get(c).bytesPerElement:1,o=M.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(A,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Tt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sn(e,t,n),e.side=0,e.needsUpdate=!0,sn(e,t,n),e.side=2):sn(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),v=ot.get(n),v.init(t),x.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Tt(a,n,e),r.add(a)}else Tt(t,n,e),r.add(t)}}),v=x.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){M.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Et=null;function en(){tn.stop()}function P(){tn.start()}let tn=new pu;tn.setAnimationLoop(function(e){Et&&Et(e)}),typeof self<`u`&&tn.setContext(self),this.setAnimationLoop=function(e){Et=e,yt.setAnimationLoop(e),e===null?tn.stop():tn.start()},yt.addEventListener(`sessionstart`,en),yt.addEventListener(`sessionend`,P),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(t),t=yt.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),v=ot.get(e,x.length),v.init(t),x.push(v),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),fe.setFromProjectionMatrix(he,St,t.reversedDepth),me=this.localClippingEnabled,pe=st.init(this.clippingPlanes,me),_=at.get(e,y.length),_.init(),y.push(_),yt.enabled===!0&&yt.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&nn(e,t,-1/0,S.sortObjects)}nn(e,t,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(se,ce),(ye=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1)&&lt.addToRenderList(_,e),this.info.render.frame++,pe===!0&&st.beginShadows();let n=v.state.shadowsArray;ct.render(n,e,t),pe===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=_.opaque,i=_.transmissive;if(v.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)an(r,i,e,n[t]);ye&&lt.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];rn(_,e,r,r.viewport)}}else i.length>0&&an(r,i,e,t),ye&&lt.render(e),rn(_,e,t);E!==null&&T===0&&(N.updateMultisampleRenderTarget(E),N.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),mt.resetDefaultState(),D=-1,ee=null,x.pop(),x.length>0?(v=x[x.length-1],pe===!0&&st.setGlobalState(S.clippingPlanes,v.state.camera)):v=null,y.pop(),_=y.length>0?y[y.length-1]:null};function nn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||fe.intersectsSprite(e)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let t=nt.update(e),i=e.material;i.visible&&_.push(e,t,i,n,_e.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||fe.intersectsObject(e))){let t=nt.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),_e.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,_e.z,o)}}else i.visible&&_.push(e,t,i,n,_e.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)nn(i[e],t,n,r)}function rn(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;v.setupLightsView(n),pe===!0&&st.setGlobalState(S.clippingPlanes,n),r&&j.viewport(O.copy(r)),i.length>0&&F(i,t,n),a.length>0&&F(a,t,n),o.length>0&&F(o,t,n),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function an(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[r.id]===void 0&&(v.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`)?b:p,minFilter:f,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vn.workingColorSpace}));let a=v.state.transmissionRenderTarget[r.id],o=r.viewport||O;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget(),c=S.getActiveCubeFace(),l=S.getActiveMipmapLevel();S.setRenderTarget(a),S.getClearColor(re),(k=S.getClearAlpha())<1&&S.setClearColor(0xffffff,.5),S.clear(),ye&&lt.render(n);let u=S.toneMapping;S.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),v.setupLightsView(r),pe===!0&&st.setGlobalState(S.clippingPlanes,r),F(e,n,r),N.updateMultisampleRenderTarget(a),N.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,on(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(N.updateMultisampleRenderTarget(a),N.updateRenderTargetMipmap(a))}S.setRenderTarget(s,c,l),S.setClearColor(re,k),d!==void 0&&(r.viewport=d),S.toneMapping=u}function F(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&on(o,t,n,s,l,c)}}function on(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function sn(e,t,n){t.isScene!==!0&&(t=ve);let r=M.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=rt.getParameters(e,i.state,a,t,n),c=rt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?Ee:Te).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,wt),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return L(e,s),u}else s.uniforms=rt.getUniforms(e),e.onBeforeCompile(s,S),u=rt.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=st.uniform),L(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=om.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function L(e,t){let n=M.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ln(e,t,n,r,i){t.isScene!==!0&&(t=ve),N.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:gt,c=(r.isMeshStandardMaterial?Ee:Te).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=M.get(r),y=v.state.lights;if(pe===!0&&(me===!0||e!==ee)){let t=e===ee&&r.id===D;st.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==y.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==st.numPlanes||_.numIntersection!==st.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=sn(r,t,i));let C=!1,w=!1,T=!1,O=x.getUniforms(),te=_.uniforms;if(j.useProgram(x.program)&&(T=w=C=!0),r.id!==D&&(D=r.id,w=!0),C||ee!==e){j.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(A,`projectionMatrix`,e.projectionMatrix),O.setValue(A,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(A,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&O.setValue(A,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(A,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,T=w=!0)}if(i.isSkinnedMesh){O.setOptional(A,i,`bindMatrix`),O.setOptional(A,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(A,`boneTexture`,e.boneTexture,N))}i.isBatchedMesh&&(O.setOptional(A,i,`batchingTexture`),O.setValue(A,`batchingTexture`,i._matricesTexture,N),O.setOptional(A,i,`batchingIdTexture`),O.setValue(A,`batchingIdTexture`,i._indirectTexture,N),O.setOptional(A,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(A,`batchingColorTexture`,i._colorsTexture,N));let ne=n.morphAttributes;if((ne.position!==void 0||ne.normal!==void 0||ne.color!==void 0)&&ut.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,O.setValue(A,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(te.envMap.value=c,te.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(te.envMapIntensity.value=t.environmentIntensity),w&&(O.setValue(A,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&un(te,T),a&&r.fog===!0&&it.refreshFogUniforms(te,a),it.refreshMaterialUniforms(te,r,oe,ae,v.state.transmissionRenderTarget[e.id]),om.upload(A,cn(_),te,N)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(om.upload(A,cn(_),te,N),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(A,`center`,i.center),O.setValue(A,`modelViewMatrix`,i.modelViewMatrix),O.setValue(A,`normalMatrix`,i.normalMatrix),O.setValue(A,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_t.update(n,x),_t.bind(n,x)}}return x}function un(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){let r=M.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),M.get(e.texture).__webglTexture=t,M.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=M.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let dn=A.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=M.get(e);if(s.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(A.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)N.setupRenderTarget(e);else if(s.__hasExternalTextures)N.rebindTextures(e,M.get(e.texture).__webglTexture,M.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&M.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);N.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=M.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&N.useMultisampledRTT(e)===!1?M.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,O.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else O.copy(le).multiplyScalar(oe).floor(),te.copy(ue).multiplyScalar(oe).floor(),ne=de;if(n!==0&&(i=dn),j.bindFramebuffer(A.FRAMEBUFFER,i)&&r&&j.drawBuffers(e,i),j.viewport(O),j.scissor(te),j.setScissorTest(ne),a){let r=M.get(e.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=M.get(e.textures[t]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=M.get(e.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=M.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){j.bindFramebuffer(A.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!Ce.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Ce.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+s),A.readPixels(t,n,r,i,pt.convert(c),pt.convert(l),a))}finally{let e=E===null?null:M.get(E).__webglFramebuffer;j.bindFramebuffer(A.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=M.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){j.bindFramebuffer(A.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!Ce.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Ce.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,d),A.bufferData(A.PIXEL_PACK_BUFFER,a.byteLength,A.STREAM_READ),e.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+s),A.readPixels(t,n,r,i,pt.convert(l),pt.convert(u),0);let f=E===null?null:M.get(E).__webglFramebuffer;j.bindFramebuffer(A.FRAMEBUFFER,f);let p=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await hn(A,p,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,d),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,a),A.deleteBuffer(d),A.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;N.setTexture2D(e,0),A.copyTexSubImage2D(A.TEXTURE_2D,n,0,0,o,s,i,a),j.unbindTexture()};let pn=A.createFramebuffer(),gn=A.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(mn(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pt.convert(t.format),_=pt.convert(t.type),v;t.isData3DTexture?(N.setTexture3D(t,0),v=A.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(N.setTexture2DArray(t,0),v=A.TEXTURE_2D_ARRAY):(N.setTexture2D(t,0),v=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,t.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,t.unpackAlignment);let y=A.getParameter(A.UNPACK_ROW_LENGTH),b=A.getParameter(A.UNPACK_IMAGE_HEIGHT),x=A.getParameter(A.UNPACK_SKIP_PIXELS),S=A.getParameter(A.UNPACK_SKIP_ROWS),C=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,h.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,h.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,l),A.pixelStorei(A.UNPACK_SKIP_ROWS,u),A.pixelStorei(A.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=M.get(e),r=M.get(t),h=M.get(n.__renderTarget),g=M.get(r.__renderTarget);j.bindFramebuffer(A.READ_FRAMEBUFFER,h.__webglFramebuffer),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,M.get(e).__webglTexture,i,d+n),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,M.get(t).__webglTexture,a,m+n)),A.blitFramebuffer(l,u,o,s,f,p,o,s,A.DEPTH_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||M.has(e)){let n=M.get(e),r=M.get(t);j.bindFramebuffer(A.READ_FRAMEBUFFER,pn),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,gn);for(let e=0;e<c;e++)w?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,n.__webglTexture,i),T?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,r.__webglTexture,a),i===0?T?A.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):A.copyTexSubImage2D(v,a,f,p,l,u,o,s):A.blitFramebuffer(l,u,o,s,f,p,o,s,A.COLOR_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?A.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?A.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):A.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):A.texSubImage2D(A.TEXTURE_2D,a,f,p,o,s,g,_,h);A.pixelStorei(A.UNPACK_ROW_LENGTH,y),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,b),A.pixelStorei(A.UNPACK_SKIP_PIXELS,x),A.pixelStorei(A.UNPACK_SKIP_ROWS,S),A.pixelStorei(A.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&A.generateMipmap(v),j.unbindTexture()},this.initRenderTarget=function(e){M.get(e).__webglFramebuffer===void 0&&N.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?N.setTextureCube(e,0):e.isData3DTexture?N.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?N.setTexture2DArray(e,0):N.setTexture2D(e,0),j.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,j.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=vn._getUnpackColorSpace()}},fg=`
uniform float uTime, uGloom, uTravel, uRim, uCaustics;
uniform vec3 uMe, uTop, uMid, uLow, uSunGlow, uSunDir, uSkyTop, uSkyLow, uFog;
uniform vec3 uLightTop, uLightLow, uLightKey, uKeyDir, uLampDir;
uniform vec4 uLamp;
uniform sampler2D uTile;

vec3 waterColor(vec3 dir) {
  vec3 c = mix(uMid, uTop, smoothstep(0.0, 0.7, dir.y));
  c = mix(c, uLow, smoothstep(0.0, 0.5, -dir.y));
  float s = max(dot(dir, uSunDir), 0.0);
  s *= s; s *= s;
  float core = s * s; core *= core;
  return c + uSunGlow * (s * 0.3 + core * 0.55);
}
vec3 skyColor(vec3 dir) {
  float down = 1.0 - clamp(dir.y, 0.0, 1.0);
  float s = max(dot(dir, uSunDir), 0.0);
  s *= s; s *= s; s *= s;
  return mix(uSkyTop, uSkyLow, down * down * down * down) + uSunGlow * (s * 0.35 + s * s * s * s * 0.5);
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
  // Haze and water pull all colors together, so they get a little of their strength back.
  c = max(mix(vec3(dot(c, vec3(0.25, 0.6, 0.15))), c, 1.16), 0.0);
  vec3 over = max(c - 0.55, 0.0);
  c = min(c, 0.55) + over / (1.0 + over * 1.7);
  return pow(c, vec3(0.4545));
}
`,pg=`
/** The net of light that ripples throw on everything. Two sheets move across each other. */
float causticAt(vec2 a, vec2 b) {
  // The deep has no light pattern, so it does not pay for one.
  return uCaustics > 0.0 ? min(texture2D(uTile, a).r, texture2D(uTile, b).r) : 0.0;
}
vec4 causticUv(vec3 p) {
  vec2 q = vec2(p.x + p.y * 0.35, p.z - uTravel);
  return vec4(q / 7.5 + vec2(uTime * 0.031, uTime * 0.019), q / 10.0 + vec2(-uTime * 0.023, uTime * 0.034));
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
/** xyz points from the place to the lamp, w is the light that arrives. */
vec4 lampAt(vec3 p) {
  vec3 d = p - uLamp.xyz;
  float len = max(length(d), 0.01);
  d /= len;
  float cone = smoothstep(0.8, 0.985, dot(d, uLampDir)) / (1.0 + len * len * 0.0028);
  // Everything close to the swimmer gets a soft light from the side of the eye, most of all the swimmer.
  float near = 0.7 / (1.0 + len * len * 0.45);
  return vec4(normalize(-d * cone + vec3(-0.25, 0.6, 0.76) * near + 0.0001), uLamp.w * (cone + near));
}
`,mg=()=>({value:new z(0,0,0)}),H={time:{value:0},gloom:{value:0},travel:{value:0},me:{value:new I},top:mg(),mid:mg(),low:mg(),sunGlow:mg(),sunDir:{value:new I(.22,.42,-.88).normalize()},skyTop:mg(),skyLow:mg(),fog:{value:new I(.0155,.003,84)},lightTop:mg(),lightLow:mg(),lightKey:mg(),keyDir:{value:new I(-.36,.84,.42).normalize()},rim:{value:0},caustics:{value:1},lamp:{value:new nr},lampDir:{value:new I(0,-.05,-1).normalize()},town:{value:new I(1e3,45,14)},townLight:mg(),tile:{value:null}},hg={uTime:H.time,uGloom:H.gloom,uTravel:H.travel,uMe:H.me,uTop:H.top,uMid:H.mid,uLow:H.low,uSunGlow:H.sunGlow,uSunDir:H.sunDir,uSkyTop:H.skyTop,uSkyLow:H.skyLow,uFog:H.fog,uLightTop:H.lightTop,uLightLow:H.lightLow,uLightKey:H.lightKey,uKeyDir:H.keyDir,uRim:H.rim,uCaustics:H.caustics,uLamp:H.lamp,uLampDir:H.lampDir,uTile:H.tile},gg=640,_g=new ac(new Float32Array(gg*4),4).setUsage(xt),vg=new ac(new Float32Array(gg*3),3).setUsage(xt),yg=new El;yg.setAttribute(`position`,new co([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),yg.setIndex([0,1,2,0,2,3]),yg.setAttribute(`aPlace`,_g),yg.setAttribute(`aTint`,vg),yg.instanceCount=0;var bg=new ns(yg,new ps({uniforms:hg,vertexShader:`${fg}
    attribute vec4 aPlace;
    attribute vec3 aTint;
    varying vec2 vAt;
    varying vec3 vTint;
    void main() {
      vAt = position.xy;
      // A negative size marks a light of a city on the horizon: the haze takes it later, as in toy({ far }).
      vec3 seen = aPlace.w < 0.0 ? cameraPosition + (aPlace.xyz - cameraPosition) * vec3(0.2, 1.0, 0.2) : aPlace.xyz;
      vec4 h = seaHaze(seen);
      float size = abs(aPlace.w);
      // Light travels farther than shape: a far glow stays while its body has gone.
      vTint = aTint * sqrt(h.a);
      vec4 p = viewMatrix * vec4(aPlace.xyz, 1.0);
      // A light that comes very close would cover the screen.
      vTint *= smoothstep(0.6, 3.0, -p.z);
      p.xy += position.xy * size;
      p.z += min(size * 0.5, 0.6);
      gl_Position = projectionMatrix * p;
    }`,fragmentShader:`
    varying vec2 vAt;
    varying vec3 vTint;
    void main() {
      float f = max(1.0 - dot(vAt, vAt), 0.0);
      f *= f;
      gl_FragColor = vec4(vTint * (f * f * 0.75 + f * 0.25), 1.0);
    }`,blending:2,transparent:!0,depthWrite:!1}));bg.name=`glows`,bg.frustumCulled=!1,bg.renderOrder=20;var xg=0,Sg=new z,Cg=new Map,wg={mesh:bg,add(e,t,n,r,i,a=1){var o;if(xg>=gg||a<=.004)return;let s=Sg.copy(typeof i==`number`?((o=Cg.get(i))||Cg.set(i,o=new z(i)),o):i);_g.setXYZW(xg,e,t,n,r),vg.setXYZ(xg,s.r*a,s.g*a,s.b*a),xg++},addFar(e,t,n,r,i,a=1){wg.add(e,t,n,-r,i,a)},clear(){xg=0},flush(){yg.instanceCount=xg,bg.visible=xg>0,xg&&(_g.clearUpdateRanges(),_g.addUpdateRange(0,xg*4),_g.needsUpdate=!0,vg.clearUpdateRanges(),vg.addUpdateRange(0,xg*3),vg.needsUpdate=!0)}},Tg=(e,t)=>`
${fg}${pg}
attribute float aGlow;
uniform float uHasGlow, uSway;
varying vec3 vBase, vN, vView;
varying vec4 vHaze, vLamp, vCaustic;
varying float vGlow, vSun;
varying float vGlowBoost;
varying vec3 vGrain;
varying float vThere;
${e}
void main() {
  vec3 objectNormal = normal;
  vec3 transformed = position;
  vGlowBoost = 1.0;
  ${t}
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
  #ifdef FAR
    // Above the water it is in view from far away. What stands under water shows only when it is close.
    float shorten = wp.y > 0.0 ? 0.16 : 0.6;
    vHaze = seaHaze(cameraPosition + (wp.xyz - cameraPosition) * vec3(shorten, 1.0, shorten));
  #else
    vHaze = seaHaze(wp.xyz);
    #ifdef DISSOLVE
      float reach = length(vView);
      vThere = wp.y > 0.0 ? smoothstep(uFog.z, uFog.z * 0.8, reach) : 1.0;
      if (wp.y > 0.0) vHaze.a = exp(-reach * uFog.y);
    #endif
    #ifdef CLEAR
      vHaze.a = sqrt(vHaze.a);
      vThere = smoothstep(1.6, 3.6, length(vView));
    #endif
  #endif
  vLamp = lampAt(wp.xyz);
  vCaustic = causticUv(wp.xyz);
  vGrain = vec3(wp.xy, wp.z - uTravel) / 6.0;
  // Water swallows the sun with depth. Above the surface there is full sun and no light pattern.
  vSun = exp(min(wp.y, 0.0) * 0.045) * (wp.y > 0.0 ? 1.25 : 1.0);
  vGlow = mix(1.0, aGlow, uHasGlow) * vGlowBoost;
  #ifdef WAKES
    vGlow *= wake(vec3(m[3].x, wp.y, m[3].z));
  #endif
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,Eg=`
${fg}${pg}
uniform vec3 uColor, uRimColor;
uniform float uGloss, uGlow, uOpacity, uGrain;
varying vec3 vBase, vN, vView;
varying vec4 vHaze, vLamp, vCaustic;
varying float vGlow, vSun;
varying vec3 vGrain;
varying float vThere;
void main() {
  #if defined( DISSOLVE ) || defined( CLEAR )
    if (vThere < fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) + 0.001) discard;
  #endif
  vec3 base = uColor * vBase;
  vec3 n = normalize(vN);
  #ifdef GRAIN
    // Seen from the side that the face looks to, so nothing is stretched.
    vec3 way = abs(n);
    vec4 spots = texture2D(uTile, way.y > 0.6 ? vGrain.xz : (way.x > way.z ? vGrain.zy : vGrain.xy));
    base *= 1.0 + uGrain * ((spots.g - 0.5) * 1.9 + (spots.b - 0.5) * 0.5);
  #endif
  vec3 v = normalize(vView);
  #ifdef DOUBLE_SIDED
    n *= gl_FrontFacing ? 1.0 : -1.0;
  #endif
  float up = n.y * 0.5 + 0.5;
  float key = dot(n, uKeyDir) * 0.5 + 0.5;
  key *= key;
  float net = causticAt(vCaustic.xy, vCaustic.zw) * uCaustics * smoothstep(-0.1, 0.8, n.y);
  vec3 light = mix(uLightLow, uLightTop, up) + uLightKey * (key + net * 1.5) * vSun;
  float beam = vLamp.w * (dot(n, vLamp.xyz) * 0.6 + 0.4);
  light += vec3(1.0, 0.93, 0.76) * max(beam, 0.0);
  vec3 c = base * light;

  // Molded toy: a broad soft window of light above, and one small wet highlight.
  float facing = clamp(dot(n, v), 0.0, 1.0);
  float edge = 1.0 - facing;
  edge *= edge * edge;
  vec3 r = reflect(-v, n);
  float window = smoothstep(0.45, 0.95, r.y) * (0.12 + 0.5 * edge);
  float spot = pow(max(dot(n, normalize(v + uKeyDir)), 0.0), 60.0);
  c += uGloss * (window * uLightTop + spot * uLightKey * vSun * 0.9);
  float self = uGlow * vGlow;
  vec3 shine = base * self * mix(0.7, 1.9, uGloom) + uRimColor * edge * uRim;
  #ifdef GRAIN
    // Stone does not shine itself. Living dust sits on it, in two colors.
    shine = uRimColor * edge * uRim * 0.45 + mix(vec3(0.05, 0.75, 1.0), vec3(0.75, 0.2, 1.0), smoothstep(0.42, 0.6, spots.g)) * spots.a * self * 2.6;
  #endif
  // Glow and edge light reach farther through the haze than the body, so eyes show first.
  #ifdef FAR
    // By day the walls of a far city would be paler than their windows, so both fade alike.
    float reach = mix(vHaze.a, sqrt(vHaze.a), uGloom);
  #else
    float reach = sqrt(vHaze.a);
  #endif
  c = mix(vHaze.rgb, c, vHaze.a) + shine * reach;
  gl_FragColor = vec4(finish(c), uOpacity);
}`;function e_(e={}){let t={value:0},n=new ps({uniforms:{...hg,uColor:{value:new z(e.color??0xffffff)},uRimColor:{value:new z(e.rim??3729663)},uGloss:{value:e.gloss??.7},uGlow:{value:e.glow??0},uOpacity:{value:e.opacity??1},uSway:{value:e.sway??0},uGrain:{value:e.grain??0},uHasGlow:t,...e.uniforms},defines:{...e.sway&&{SWAY:1},...e.wakes&&{WAKES:1},...e.far&&{FAR:1},...e.grain&&{GRAIN:1},...e.clear&&{CLEAR:1},...e.dissolve&&{DISSOLVE:1}},vertexShader:Tg(e.vertex?.pars??``,e.vertex?.bend??``),fragmentShader:Eg,vertexColors:e.vertexColors??!1,transparent:e.transparent??!1,depthWrite:!e.transparent,side:e.doubleSide?2:0});return n.onBeforeRender=(e,r,i,a)=>{let o=+!!a.attributes.aGlow;t.value!==o&&(t.value=o,n.uniformsNeedUpdate=!0)},n}var t_=`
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
`,n_=`{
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
}`,r_=[0,0];function i_(e,t={}){let{fin:n=r_,jaw:r=r_,eye:i=[0,0,0],look:a=[1,0,1],ball:o=[0,0,1],hub:s=r_}=e;return e_({vertexColors:!0,glow:1,...t,vertex:{pars:t_,bend:n_},uniforms:{uBody:{value:new nr(e.nose,e.long,e.waves,+!!e.vertical)},uJoint:{value:new nr(n[0],n[1],r[0],r[1])},uEye:{value:new I(...i)},uLook:{value:new nr(...a,e.stiff??.12)},uBall:{value:new I(...o)},uHub:{value:new F(...s)},uSink:{value:e.sink??0}}})}var a_=()=>({phase:0,wave:0,jaw:0,flap:0,lid:0,tilt:0,look:0,glow:1,turn:0,puff:0,spin:0,r:1,g:1,b:1}),o_=(e,t)=>{let n=new ac(new Float32Array(e*t),t);return n.setUsage(xt),n},s_=class{mesh;pose;face;more;color;n=0;material;room;constructor(e,t,n){this.room=n,this.material=t,this.pose=o_(n,4),this.face=o_(n,4),this.more=o_(n,3),this.color=o_(n,3),e.setAttribute(`aPose`,this.pose),e.setAttribute(`aFace`,this.face),e.setAttribute(`aMore`,this.more),this.mesh=new pc(e,t,n),this.mesh.instanceMatrix.setUsage(xt),this.mesh.instanceColor=this.color,this.mesh.frustumCulled=!1,this.mesh.count=0}begin(){this.n=0}put(e,t){if(this.n>=this.room)return;let n=this.n++;e.toArray(this.mesh.instanceMatrix.array,n*16),this.color.setXYZ(n,t.r,t.g,t.b),this.pose.setXYZW(n,t.phase,t.wave,t.jaw,t.flap),this.face.setXYZW(n,t.lid,t.tilt,t.look,t.glow),this.more.setXYZ(n,t.turn,t.puff,t.spin)}end(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n&&(this.mesh.instanceMatrix.needsUpdate=!0,this.color.needsUpdate=this.pose.needsUpdate=this.face.needsUpdate=this.more.needsUpdate=!0)}dispose(){this.mesh.geometry.dispose(),this.material.dispose(),this.mesh.dispose()}};function c_(e,t={},n){return e_({vertexColors:!0,glow:1,...t,vertex:{pars:`attribute vec4 aBone, aWeight;
uniform mat4 uBones[${e.length}];
${n?.pars??``}`,bend:`${n?.bend??``}{
        mat4 m = uBones[int(aBone.x)] * aWeight.x + uBones[int(aBone.y)] * aWeight.y + uBones[int(aBone.z)] * aWeight.z + uBones[int(aBone.w)] * aWeight.w;
        transformed = (m * vec4(transformed, 1.0)).xyz;
        objectNormal = normalize(mat3(m) * objectNormal);
      }`},uniforms:{uBones:{value:e},...n?.uniforms}})}var U={dot:0,bubble:1,ring:2,spark:3,coin:4,arrow:5,burst:6,streak:7,star:8,heart:9,sign:10,foam:11,link:12,film:13,aim:14,note:15,bulb:16},l_=()=>({shape:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,wait:0,age:1,life:0,from:.1,to:.1,quick:1,drag:0,lift:0,turn:0,spin:0,r:1,g:1,b:1,a:1,fade:.5,light:0,near:0,seed:0,tail:0,counter:0,flat:0,flow:0,over:!1,mine:!1}),u_=l_(),d_=class{plenty=1;flow=0;all;next=0;goal=new I;seed=1;constructor(e){this.all=Array.from({length:e},l_)}random(e=0,t=1){return this.seed=this.seed*16807%0x7fffffff,e+(t-e)*this.seed/0x7fffffff}some(e){return Math.max(1,Math.round(e*this.plenty))}add(e,t,n,r,i,a,o,s,c=1){let l=this.all[this.next];return this.next=(this.next+1)%this.all.length,Object.assign(l,u_),l.shape=e,l.x=t,l.y=n,l.z=r,l.life=i,l.age=0,l.from=a,l.to=o,l.a=c,l.r=s[0],l.g=s[1],l.b=s[2],l.seed=this.random(),l.flow=this.flow,l}clear(){for(let e of this.all)e.age=e.life=0}update(e,t,n){let{dt:r,camera:i}=e,{speed:a}=e.swim.me,o=this.goal.set(.88,.86,.5).unproject(i).sub(i.position).normalize().multiplyScalar(5).add(i.position);for(let i of this.all){if(i.age>=i.life)continue;if(i.wait>0){i.wait-=r;continue}i.age+=r;let s=i.age/i.life;if(s>=1)continue;let c=Math.exp(-i.drag*r);if(i.vx*=c,i.vy=i.vy*c+i.lift*r,i.vz*=c,i.x+=i.vx*r,i.y+=i.vy*r,i.z+=(i.vz+(i.counter?a:i.flow))*r,!i.over&&i.y>-.06&&(i.y=-.06,i.shape===U.bubble)||i.over&&i.y<0&&i.vy<0&&!i.flat){i.age=i.life;continue}i.turn+=i.spin*r;let l=i.over?n:t,u=i.x,d=i.y,f=e.z-i.z;i.mine&&(u+=e.x,d+=e.y,f=-i.z);let p=i.from+(i.to-i.from)*(1-(1-s)**i.quick);if(i.counter){let e=Math.max(0,(s-.3)/.7),t=e*e*(3-2*e);u+=(o.x-u)*t,d+=(o.y-d)*t,f+=(o.z-f)*t,p*=1-.62*t}let m=l.start(i.shape,u,d,f,p);m.r=i.r,m.g=i.g,m.b=i.b,m.a=i.a*Math.min(1,(1-s)/i.fade),m.turn=i.turn,m.light=i.light,m.near=i.near,m.seed=i.seed,m.t=s,m.flat=i.flat,i.tail&&(m.wayX=i.vx*i.tail,m.wayY=i.vy*i.tail,m.wayZ=-i.vz*i.tail),l.put()}}},f_=[0,0,0,0],p_=new z,m_=new Map;function W(e){let t=m_.get(e);return t||(p_.setHex(e),t=[p_.r,p_.g,p_.b],m_.set(e,t)),t}var h_=(e,t,n)=>e+(t-e)*n,g_=(e,t,n)=>[h_(e[0],t[0],n),h_(e[1],t[1],n),h_(e[2],t[2],n)],__=(e,t=0,n=1)=>e<t?t:e>n?n:e,G=(e,t,n)=>{let r=__((n-e)/(t-e));return r*r*(3-2*r)},v_=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},y_=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],b_=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n];function x_(e,t){let n=e.pos.slice(),r=e.nor.slice(),i=e.idx.slice();for(let e=0;e<n.length;e+=3)n[e]=-n[e],r[e]=-r[e];for(let e=0;e<i.length;e+=3){let t=i[e+1];i[e+1]=i[e+2],i[e+2]=t}let a=e.bone?.map((e,n)=>n%8<4&&t?t(e):e);return{pos:n,nor:r,col:e.col,glow:e.glow,idx:i,bone:a}}var S_=class{pos=[];nor=[];col=[];glow=[];rig=[];bones=[];weights=[];idx=[];add(e,t=f_){let n=this.pos.length/3,r=e.pos.length/3;for(let t=0;t<e.pos.length;t++)this.pos.push(e.pos[t]),this.nor.push(e.nor[t]),this.col.push(e.col[t]);for(let n=0;n<r;n++)if(this.glow.push(e.glow[n]),typeof t==`number`)this.bones.push(t,0,0,0),this.weights.push(1,0,0,0);else if(e.bone)for(let t=0;t<4;t++)this.bones.push(e.bone[n*8+t]),this.weights.push(e.bone[n*8+4+t]);else{let r=typeof t==`function`?t(e.pos[n*3],e.pos[n*3+1],e.pos[n*3+2]):t;this.rig.push(r[0],r[1],r[2],r[3])}for(let t of e.idx)this.idx.push(n+t);return this}both(e,t=f_){return this.add(e,t).add(x_(e),t)}get triangles(){return this.idx.length/3}geometry(){let e=new _o,t=this.pos.length/3;if(e.setAttribute(`position`,new ao(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new ao(new Float32Array(this.nor),3)),e.setAttribute(`color`,new ao(new Float32Array(this.col),3)),e.setAttribute(`aGlow`,new ao(new Float32Array(this.glow),1)),this.bones.length===t*4)e.setAttribute(`aBone`,new ao(new Uint8Array(this.bones),4)),e.setAttribute(`aWeight`,new ao(new Float32Array(this.weights),4));else if(this.rig.length===t*4)e.setAttribute(`aRig`,new ao(new Float32Array(this.rig),4));else throw Error(`a model mixes bones and simple movement`);return e.setIndex(new ao(t>65535?new Uint32Array(this.idx):new Uint16Array(this.idx),1)),e.computeBoundingSphere(),e}},C_=W(0xffffff),w_=W(0xe8fbff),T_=W(0xbdf0ff),E_=W(3729663),e1=W(0xffc414),t1=W(0xff62d8),n1=W(0xffe23a),r1=W(0xff6a1a),i1=W(0xff4460);W(5111712);var a1=[E_,E_,e1,r1,t1,W(0xa070ff)],o1=e=>a1[Math.min(e,a1.length-1)],s1=Math.PI*2;function c1(e,t,n,r,i,a,o,s=.2){for(let c=e.some(i);c>0;c--){let i=e.random(0,s1),c=e.random(-1,1),l=Math.sqrt(1-c*c),u=a*e.random(.35,1),d=o*e.random(.4,1.2),f=e.add(U.bubble,t+Math.cos(i)*s,n+c*s,r,e.random(.6,1.3),d*.5,d,T_,.9);f.vx=Math.cos(i)*l*u,f.vy=c*u,f.vz=Math.sin(i)*l*u,f.drag=3.4,f.lift=3.2,f.quick=4,f.fade=.25}}function l1(e,t,n,r,i,a,o,s,c=.6){for(let l=e.some(i);l>0;l--){let i=e.random(0,s1),l=a*e.random(.5,1),u=e.add(U.spark,t,n,r,c*e.random(.6,1),o*e.random(.6,1.3),0,s,1);u.vx=Math.cos(i)*l,u.vy=Math.sin(i)*l,u.vz=e.random(-.4,.4)*l,u.drag=4,u.light=.8,u.turn=e.random(0,1.5),u.spin=e.random(-3,3),u.near=.6}}function u1(e,t,n,r,i,a,o,s,c=1,l=0){let u=e.add(U.ring,t,n,r,o,i,a,s,c);u.quick=2.6,u.light=.3,u.wait=l,u.near=.5,u.fade=.8}function d1(e,t,n,r,i,a,o=0){for(let s=0;s<i;s++){let c=s/i*s1+e.random(0,.8),l=a*e.random(.6,1),u=e.add(U.coin,t,n,r,e.random(.75,1)+s*.035,.2,.3,e1);u.vx=Math.cos(c)*l,u.vy=Math.sin(c)*l+1.2,u.vz=e.random(-1,2),u.drag=2.8,u.quick=5,u.counter=1,u.wait=o,u.fade=.08,u.near=.8}}function f1(e,t,n,r,i,a,o){let s=o1(a),c=1+.2*Math.min(a-1,6),l=i*c,u=.055,d=e.add(U.dot,t,n,r,.26,l*1.1,l*2.1,C_,.6);d.light=1,d.quick=3,d.fade=1;let f=e.add(U.burst,t,n,r,.24,l*.7,l*1.55,s,.95);f.wait=u,f.quick=5,f.fade=.6,f.turn=e.random(0,1),f.near=.4,f.light=.25,u1(e,t,n,r,l*.8,l*2.5,.42,s,1,u),a>2&&u1(e,t,n,r,l*.6,l*3.4,.6,C_,.7,.125);for(let i=0;i<6;i++){let a=i/6*s1+.3,o=e.add(U.film,t,n,r,e.random(.3,.5),l,l*1.35,s,.9);o.seed=i/6,o.wait=u,o.vx=Math.cos(a)*3,o.vy=Math.sin(a)*3,o.spin=e.random(-2,2),o.near=.5,o.quick=3}c1(e,t,n,r,14+a*3,7*c,.17*c,l*.6),l1(e,t,n,r,5+a*2,8*c,.34*c,s),d1(e,t,n,r,Math.min(3+Math.round(o/3),10),4.5*c,u)}function p1(e,t,n,r,i){u1(e,t,n,r,i*1.9,i*1.05,.28,E_,.9),u1(e,t,n,r,i,i*1.8,.4,C_,.6,.2),c1(e,t,n,r,7,4,.12,i)}function m1(e,t,n,r,i){u1(e,t,n,r,.3,i*1.3,.35,E_,.8),c1(e,t,n,r,8,4.5,.14)}function h1(e,t,n,r,i){let a=e.add(U.burst,t,n,r,.3,i,i*1.7,r1,.85);a.quick=4,a.fade=.7,c1(e,t,n,r,12,6,.16,i*.6)}function g1(e,t,n,r){let i=e.add(U.burst,t,n,r,.34,.5,1.35,r1,.9);i.quick=6,i.fade=.6,i.near=1.4,u1(e,t,n,r,.6,2.8,.5,C_,.9),c1(e,t,n,r,26,8,.2,.4);for(let i=0;i<3;i++){let a=e.add(U.star,t,n,r,.8,.24,.14,n1);a.vx=(i-1)*4,a.vy=4.2-Math.abs(i-1),a.lift=-9,a.drag=1,a.spin=6,a.near=1.4}}function _1(e,t,n,r){u1(e,t,n,r,.2,1,.26,W(0xb8c4d8),.9);for(let i=0;i<4;i++){let a=.8+i*1.57,o=e.add(U.streak,t,n,r,.2,.07,.03,C_);o.vx=Math.cos(a)*9,o.vy=Math.sin(a)*9,o.tail=.05,o.drag=5,o.near=.9}}function v1(e,t,n,r){let i=e.add(U.ring,t,n,r,.2,.12,.5,T_,.55);i.vz=6,i.quick=3,i.light=.5;for(let i=e.some(5);i>0;i--){let i=e.random(.05,.1),a=e.add(U.bubble,t+e.random(-.15,.15),n+e.random(-.15,.15),r,e.random(.4,.8),i,i*1.3,T_);a.vz=e.random(3,12),a.vx=e.random(-1,1),a.vy=e.random(-.6,1),a.drag=1.5,a.lift=3}}function y1(e,t,n,r){for(let i=0;i<4;i++){let a=e.add(U.bubble,t+e.random(-.1,.1),n,r,.6,.04,.09,T_,.9);a.vz=1,a.vy=e.random(.4,1.2),a.lift=2,a.wait=i*.05}}function b1(e,t){for(let n=0;n<5;n++){let n=e.add(U.streak,t*e.random(.7,1.4),e.random(-.6,.8),e.random(-1,2),.4,.05,.02,C_,.8);n.mine=!0,n.vz=-14,n.tail=.07,n.light=.7}let n=e.add(U.spark,t*.8,.55,.4,.5,.5,.1,E_);n.mine=!0,n.light=.9,n.spin=3,n.near=1}function x1(e){for(let t=0;t<2;t++){let n=e.add(U.ring,0,0,0,.7,.7+t*.3,1.9+t*.5,t?e1:E_,1);n.mine=!0,n.quick=2.5,n.light=.35,n.near=1.2,n.wait=t*.1,n.fade=.8}}function S1(e,t,n,r){let i=e.add(U.dot,t,n+1.6,r,1.2,1.2,3.2,e1,.5);i.light=.8,i.quick=3,i.fade=.8;let a=e.add(U.bulb,t,n+.9,r,1.35,.15,1.15,e1);a.vy=3.2,a.drag=4,a.quick=7,a.near=2,a.fade=.2,u1(e,t,n,r,.6,3.2,.8,e1,1);for(let i=0;i<9;i++){let a=i/9*s1,o=e.add(U.streak,t+Math.cos(a)*1.5,n+1.65+Math.sin(a)*1.5,r,.55,.12,.03,e1);o.vx=Math.cos(a)*6,o.vy=Math.sin(a)*6,o.drag=4,o.tail=.11,o.light=.4,o.wait=.1,o.near=1.5}for(let i=0;i<6;i++){let a=i/6*s1+.5,o=e.add(U.star,t+Math.cos(a)*.5,n+Math.sin(a)*.5,r,1.05,.1,.34,e1);o.vx=Math.cos(a)*6.5,o.vy=Math.sin(a)*6.5,o.drag=4.2,o.lift=1.6,o.spin=3.4,o.near=1,o.quick=3,o.fade=.3}}function C1(e,t,n,r){for(let t=0;t<6;t++){let n=e.add(U.heart,(t-2.5)*.36,e.random(-.2,.5),e.random(-.3,.6),e.random(.8,1.3),.06,.2,i1);n.mine=!0,n.vy=e.random(1,2.2),n.quick=3,n.fade=.3,n.near=1,n.wait=t*.06,n.turn=e.random(-.3,.3)}u1(e,t,n,r,.3,1.8,.5,i1,.9)}function w1(e,t,n,r,i){for(let a=e.some(46);a>0;a--){let o=e.random(0,s1),s=a%3==0,c=e.random(1.4,3.6)*r*(s?.7:1),l=(s?e.random(.22,.46):e.random(.05,.13))*r,u=e.add(s?U.foam:U.dot,t+Math.cos(o)*.45*r,.05,n+Math.sin(o)*.4,e.random(.55,1.1),l*.7,l,w_,s?.7:1);u.over=!0,u.vx=Math.cos(o)*c,u.vz=Math.sin(o)*c+i*.5,u.vy=(s?e.random(1.5,4):e.random(4,8.4))*Math.sqrt(r),u.lift=-13,u.quick=3,u.fade=.4}for(let i=0;i<2;i++){let a=e.add(U.ring,t,.05,n,1.1,.5,(2.6+i*1.6)*r,C_,.8);a.over=!0,a.flat=1,a.wait=i*.14,a.quick=2.2,a.fade=.9}for(let a=e.some(34);a>0;a--){let a=e.random(.05,.2)*r,o=e.add(U.bubble,t+e.random(-.7,.7)*r,e.random(-.7,-.1),n+e.random(-.5,.8),e.random(.7,1.7),a,a*1.2,T_);o.vy=e.random(-6,-1)*r,o.vx=e.random(-2,2),o.vz=i*e.random(.3,1),o.drag=2.4,o.lift=5.5}}var T1=[W(0xff5a6e),W(0xffc21a),W(4188314),W(5941503)],E1=e=>T1[(e%4+4)%4];function e0(e,t,n,r,i,a){for(let o=0;o<3;o++){let s=e.add(U.ring,t,n,r,.75,.7,2.7,E1(i),1);s.wait=o*.13,s.quick=1.6,s.light=.35,s.vz=a,s.fade=.9}let o=e.add(U.note,t+.3,n+.9,r,1,.24,.46,E1(i));o.vz=a,o.vy=1.6,o.vx=.5,o.quick=4,o.fade=.3,o.near=.8,o.turn=-.15}function t0(e,t,n,r,i){u1(e,t,n,r,.6,3,.55,E1(i)),l1(e,t,n,r,12,8,.36,E1(i),.8),c1(e,t,n,r,10,6,.16,.5);for(let a=0;a<3;a++){let o=e.add(U.note,t,n,r,1,.2,.42,E1(i));o.vx=(a-1)*3.4,o.vy=3.6,o.vz=6,o.drag=2.4,o.fade=.3,o.near=.8,o.wait=a*.05}}function n0(e,t,n,r){let i=W(9081e3);for(let a=0;a<9;a++){let a=e.add(U.foam,t+e.random(-.4,.4),n,r,e.random(.6,1),.2,.42,i,.8);a.vx=e.random(-2,2),a.vy=e.random(-1,1.5),a.lift=-4,a.drag=1.6,a.vz=6}}function r0(e,t,n,r,i){let a=e.add(U.dot,t,n+.5,r,1.1,1.5,4,e1,.6);a.light=1,a.quick=2,a.fade=1,u1(e,t,n+.4,r,.5,4,.8,e1);for(let i=e.some(16);i>0;i--){let a=e.add(i%3?U.spark:U.star,t+e.random(-.6,.6),n+.4,r,e.random(.8,1.4),.16,.36,i%2?e1:C_);a.vx=e.random(-2.4,2.4),a.vy=e.random(4,9),a.drag=2.2,a.light=i%3?.8:0,a.spin=4,a.quick=3,a.near=1,a.wait=e.random(0,.25),a.vz=5}i&&d1(e,t,n+.4,r,12,5.5)}function i0(e){let t=e.add(U.star,0,1,1,1.5,.1,.55,e1);t.mine=!0,t.vy=1.3,t.spin=2.2,t.quick=5,t.near=1.5,t.fade=.25;for(let t=0;t<10;t++){let n=t/10*s1,r=e.add(U.spark,0,1.6,1,.9,.34,0,C_);r.mine=!0,r.vx=Math.cos(n)*4.6,r.vy=Math.sin(n)*4.6+.6,r.drag=3,r.light=.8,r.near=1.5,r.wait=.12}}var a0=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),o0=(e,t,n)=>e+(t-e)*n,K=(e,t,n)=>{let r=a0((n-e)/(t-e));return r*r*(3-2*r)},s0=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),c0=.62,l0=.9,u0=e=>e.kind===`shark`?e.hz*c0*1.12:Math.max(e.hx,e.hy,.9)*1.42,{sin:d0,cos:f0,abs:p0,hypot:m0}=Math,h0={wave:0,beat:0,jaw:0,lid:0,tilt:0,look:0,glow:0,flap:0,roll:0,size:1,r:1,g:1,b:1},g0={x:0,y:0,z:0,yaw:0,pitch:0},_0=(e,t,n,r)=>{e.r=t,e.g=n,e.b=r};function v0(e,t,n,r){let i=n.id*1.7,a=d0(r*5.2+i);e.beat=3.2,e.wave=.12,e.flap=.55*d0(r*15+i),e.lid=-1,e.tilt=-.25,e.jaw=.3+.2*d0(r*6+i),e.glow=.8,e.look=.4*d0(r*3.4+i),e.roll=.5*d0(r*1.7+i),g0.yaw=r*1.1+i+.5*d0(r*2.3+i),g0.z=.1*a*n.hz,t.dizzy&&(e.lid=.35,e.tilt=-.6,e.beat=.7,e.flap=.15,e.jaw=.55,e.look=d0(r*7),e.roll=.5*d0(r*2.6),g0.yaw=r*2.2)}function y0(e,t,n,r){e.wave=.075,e.beat=1.5+m0(n.vx,n.vy,n.vz)*.12,e.jaw=.05+.04*d0(r*3+n.id),e.lid=-.6,e.flap=.3*d0(r*5+n.id),n.mood===`warn`?(e.lid=-.35,e.tilt=.55,e.jaw=.55,e.glow=1.7,e.beat+=1.2,_0(e,1.22,1.08,.92)):n.mood===`attack`?(e.lid=0,e.tilt=.7,e.jaw=.7,e.glow=2,e.beat+=2):n.mood===`slowed`?(e.lid=.25,e.tilt=-.3,e.beat=.7,e.glow=.6,_0(e,.72,.95,1.25)):n.mood===`angry`&&(e.lid=.05,e.tilt=.95,e.jaw=.5+.2*d0(r*20),e.glow=2,e.beat=5,_0(e,1.55,.62,.5),g0.x=.05*d0(r*47),g0.y=.04*d0(r*39)),n.skin===`puff`&&(e.size=1.08*(1-.06*n.a),n.a>.3&&(e.lid=-.9,e.tilt=.35,e.wave=.02,e.flap=.6*d0(r*22),e.jaw=.1)),n.skin===`angler`&&n.a>.5&&n.mood!==`trapped`&&(_0(e,.03,.035,.07),e.glow=.05,e.lid=.6,e.tilt=0,e.jaw=0,e.beat=.8)}var b0=e=>e.kind===`shark`&&e.a>0&&e.need===1&&(e.mood===`calm`||e.mood===`slowed`)&&p0(e.yaw)>.9;function x0(e,t,n,r){if(e.wave=.062,e.beat=.75+p0(t.vx)*.09,e.jaw=.12,e.tilt=.16,e.lid=0,e.glow=1,e.flap=.1*d0(n*1.4+t.id),b0(t))e.lid=.42,e.tilt=-.5,e.jaw=.34+.14*d0(n*7),e.beat=.45,e.glow=1.7+.7*d0(n*5),e.flap=-.35,e.wave=.045,g0.pitch=.12+.06*d0(n*2);else if(t.mood===`warn`){let i=K(0,1.4,t.moodT);e.jaw=.35+.45*i,e.tilt=.72,e.lid=.1,e.glow=1.6+1.2*i,e.flap=.5,e.beat=1.1+2.6*i,e.wave=.05+.03*i,g0.z=1.1*i,r||(g0.x=.05*i*d0(n*41))}else t.mood===`attack`?(e.jaw=.95,e.tilt=.85,e.lid=.12,e.glow=2.6,e.flap=-.3,e.beat=3.4,e.wave=.05):t.mood===`slowed`?(e.jaw=.2,e.tilt=-.2,e.lid=.3,e.glow=.8,e.beat=.4,e.wave=.04,_0(e,.72,.95,1.2),g0.x=.08*d0(n*9)):t.mood===`angry`&&(e.jaw=.6+.3*d0(n*17),e.tilt=1,e.lid=.05,e.glow=2.6,e.beat=3,e.flap=.5,_0(e,1.5,.66,.6),r||(g0.x=.09*d0(n*39)))}function S0(e,t,n,r,i){e.wave=.036,e.beat=.17,e.flap=.34*d0(r*.75+n.id),e.lid=-.25+.7*K(.93,1,d0(r*.8+n.id)),e.glow=1,e.look=a0(i*.12,-.35,.35),n.mood===`warn`&&(e.lid=-.6,e.glow=1.8)}function C0(e,t){let n=a0((t.moodT-.055)/.28);e.size=(1+.25*d0(Math.min(n*5,1)*Math.PI))*(1-n*n),e.pose.lid=-1,e.pose.tilt=-.5,e.pose.jaw=.8,g0.yaw=n*13,g0.y=2.4*n,g0.z=-5*n,e.roll+=.3*n}function w0(e,t,n){let{dt:r,time:i}=n,a=t.pose,o=h0;if(g0.x=g0.y=g0.z=g0.yaw=g0.pitch=0,e.mood===`gone`)return C0(t,e);o.jaw=o.tilt=o.look=o.roll=o.flap=o.lid=0,o.size=o.glow=1,o.wave=.07,o.beat=1,_0(o,1,1,1),e.kind===`fish`?y0(o,t,e,i):e.kind===`shark`?x0(o,e,i,n.reduced):S0(o,t,e,i,n.x-e.x),e.mood===`trapped`?(v0(o,t,e,i),o.size=e.kind===`shark`?c0:l0):t.dizzy=!1;let s=t.fresh?1:1-Math.exp(-r*(e.mood===`slowed`?6:13)),c=(e,t)=>o0(e,t,s);a.wave=c(a.wave,o.wave),a.jaw=c(a.jaw,o.jaw),a.flap=c(a.flap,o.flap),a.lid=c(a.lid,o.lid),a.tilt=c(a.tilt,o.tilt),a.look=c(a.look,o.look),a.glow=c(a.glow,o.glow),a.r=c(a.r,o.r),a.g=c(a.g,o.g),a.b=c(a.b,o.b),t.roll=c(t.roll,o.roll),t.size=c(t.size,o.size),t.cycle+=r*o.beat,a.phase=t.cycle;let l=t.fresh||r<=0?0:a0((e.yaw-t.yaw)/Math.max(r,.004),-5,5);a.turn=s0(a.turn,e.mood===`trapped`?.16*d0(i*4+e.id):-l*.055,7,r),t.yaw=e.yaw,a.puff=e.skin===`puff`?s0(a.puff,e.mood===`trapped`?.25+.2*p0(d0(i*5)):e.a*(1+.05*f0(i*26)),t.fresh?99:14,r):0,t.bump=Math.max(0,t.bump-r*4),a.glow+=t.bump*1.5,t.fresh=!1}var{sin:T0,cos:E0,hypot:ev,PI:tv}=Math,nv=new I,rv=new I,iv=46,av=(e,t,n)=>{e.brush.r=t[0],e.brush.g=t[1],e.brush.b=t[2],e.brush.a=n},ov=(e,t)=>t.z-e.z-e.vz*t.lead,sv=(e,t)=>e.x+e.vx*t.lead,cv=(e,t)=>e.y+e.vy*t.lead;function lv(e,t,n){let r=ov(t,n),i=K(1.5,5,-r-t.hz);if(-r>iv||!i)return;let a=1-Math.exp(-t.moodT*9)*E0(t.moodT*16),o=(.42+.017*-r)*a*(t.kind===`fish`?.85:1.15),s=t.kind===`boat`?-t.hy-.5:t.kind===`whale`?t.hy*.8+.9:t.hy+.75,c=e.start(U.sign,sv(t,n),Math.min(cv(t,n)+s,-.95),r+t.hz*.8,o);c.turn=n.reduced?0:.1*T0(n.time*7),c.near=1.5,av(e,n1,i),e.put()}function uv(e,t,n,r,i,a,o,s,c,l=1){let u=c?r1:n1;nv.set(n,r,i).project(t.camera),rv.set(a,o,0).project(t.camera);let d=Math.atan2(rv.y-nv.y,(rv.x-nv.x)*1.6)-tv/2;for(let f=0;f<7;f++){let p=(f+t.time*(c?2.6:1.3)%1)/7;if(p>.96)continue;let m=e.start(U.arrow,n+(a-n)*p,r+(o-r)*p,i*(1-p),(.62-.3*p)*l);m.turn=d,m.near=.3,av(e,u,.95*K(0,.16,p)*K(1,.8,p)*(.35+.65*s)),e.put()}let f=e.start(U.aim,a,o,.1,(1.5-.3*s)*l);f.t=s,f.near=1.3,av(e,u,.3+.55*s),e.put()}function dv(e,t,n){let{me:r}=n.swim,i=sv(t,n),a=cv(t,n),o=ov(t,n)+t.hz;if(t.mood===`warn`)return uv(e,n,i,a,o,n.x,n.y,K(0,1.5,t.moodT),!1);let s=(t.z-r.z)/Math.max(r.speed-t.vz,1);s>.02&&uv(e,n,i,a,Math.min(o,0),t.x+t.vx*s,t.y+t.vy*s,1,!0)}function fv(e,t,n){let r=t.kind===`shark`?Math.max(0,Math.round(t.b-t.need)):1;for(let i=0;i<r;i++){let a=i/Math.max(r,1)*tv*2+n.time*2.2+t.id,o=t.hx+.45;e.start(U.bubble,sv(t,n)+E0(a)*o,cv(t,n)+T0(a)*o*.8,ov(t,n)+t.hz*.4,t.kind===`shark`?.36:.22),av(e,E_,1),e.put()}}function pv(e,t,n){for(let r=0;r<6;r++){let i=r%2?1:-1,a=(n.time*2.1+r/6)%1,o=e.start(U.foam,sv(t,n)+i*(t.hx*.6+a*1.1),cv(t,n)+t.hy*(.5+a*.7),ov(t,n)+t.hz*.4,(.12+.26*a)*(t.kind===`shark`?1.8:1));o.seed=r/6,av(e,C_,.9*(1-a)),e.put()}}function mv(e,t,n,r,i,a){for(let o=0;o<5;o++){let s=o/5*tv*2+a*4.4,c=e.start(U.star,t+E0(s)*i,n+i*.7+T0(s)*i*.22,r+T0(s)*i,.3);c.turn=a*3+o,c.near=.5,av(e,n1,1),e.put()}}function hv(e,t,n){for(let r=0;r<2;r++){let i=(n.time*.9+r/2)%1,a=e.start(U.ring,sv(t,n),cv(t,n),ov(t,n)+.7,1.9-1.3*i);a.t=i,a.light=.7,a.near=.6,av(e,t1,K(0,.3,i)*K(1,.8,i)),e.put()}}var gv=[];function _v(e,t){if(!(gv.length<2)){for(let n=0;n<gv.length;n++)for(let r=n+1;r<gv.length;r++){let i=gv[n],a=gv[r],o=ev(i.x-a.x,i.y-a.y,i.z-a.z);if(o>=4.6)continue;let s=Math.min(i.moodT,a.moodT),c=a0((gv.length-1)/4),l=o1(Math.min(gv.length,4)),u=sv(i,t),d=cv(i,t),f=ov(i,t),p=sv(a,t)-u,m=cv(a,t)-d,h=ov(a,t)-f,g=.5-Math.min(.42,u0(i)*.75/Math.max(o,.1))*.8,_=e.start(U.link,u+p*.5,d+m*.5,f+h*.5,.34+.2*c);_.wayX=p*g,_.wayY=m*g,_.wayZ=h*g+.001,_.t=t.time+n,_.seed=.35+.65*c,_.light=.85,_.near=.8,av(e,l,K(0,.3,s)),e.put()}if(gv.length>2)for(let n of gv){let r=e.start(U.ring,sv(n,t),cv(n,t),ov(n,t),u0(n)*(1.2+.05*T0(t.time*5+n.id)));r.t=1,r.light=.4,r.near=.5,av(e,o1(Math.min(gv.length,4)),.4),e.put()}}}function vv(e,t,n){if(t.a>=t.b)return;let r=sv(t,n),i=cv(t,n)+2.3,a=ov(t,n)+.6;for(let o=0;o<t.b;o++){let s=r+(o-(t.b-1)/2)*.95,c=o<t.a,l=e.start(c?U.star:U.ring,s,i+.12*T0(o*1.7+n.time*2),a,c?.5+.05*T0(n.time*6):.34);l.t=1,l.near=.5,t.a<0?av(e,C_,.25):av(e,c?e1:C_,c?1:.7),e.put()}}function yv(e,t,n){gv.length=0;for(let r of t.swim.things)ov(r,t)>3||(r.kind===`clam`&&vv(e,r,t),(r.kind===`fish`||r.kind===`shark`||r.kind===`whale`||r.kind===`boat`)&&(r.mood===`trapped`?(gv.push(r),n(r.id)&&mv(e,sv(r,t),cv(r,t),ov(r,t),u0(r)*.8,t.time)):(r.kind===`shark`&&(r.mood===`warn`||r.mood===`attack`)&&dv(e,r,t),(r.mood===`warn`||r.mood===`angry`&&r.kind===`shark`)&&lv(e,r,t),(r.mood===`slowed`||r.kind===`shark`&&r.need<r.b&&r.a===0)&&fv(e,r,t),r.mood===`angry`&&pv(e,r,t),b0(r)&&hv(e,r,t))));_v(e,t)}var bv=20,xv=`${fg}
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
}`,Sv=`${fg}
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
    float line = 0.022 + 0.03 * (1.0 - t), d = 0.95 - r;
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
    float turn = cos(t * 11.0 + seed * 6.28), wide = max(abs(turn), 0.16);
    vec2 q = vec2(p.x / wide, p.y);
    float d = length(q), a = cut(0.92, d);
    float rim = smoothstep(0.62, 0.68, d) - smoothstep(0.74, 0.8, d);
    float glint = smoothstep(0.24, 0.0, abs(q.x * 0.7 + q.y - turn * 1.6));
    vec3 g = mix(vec3(1.0, 0.42, 0.02), vec3(1.0, 0.76, 0.12), smoothstep(-0.9, 0.7, q.y + q.x * 0.3));
    g = mix(g, vec3(0.8, 0.3, 0.0), rim * 0.75 * step(q.y, 0.6 - q.x));
    g += vec3(0.5, 0.4, 0.2) * cut(0.4, star5(q * 1.9)) * 0.8;
    return vec4(g + glint * 0.7, a);
  }
  if (shape == 5) {
    float d = abs(p.y * 0.9 + abs(p.x) * 0.95 - 0.28);
    float a = cut(0.25, d) * cut(0.92, abs(p.x));
    return vec4(mix(c * 0.35, c, cut(0.16, d)), a);
  }
  if (shape == 6) {
    float a = atan(p.y, p.x), jag = abs(fract(a / 6.2832 * 11.0 + seed) - 0.5) * 2.0;
    jag *= jag;
    float edge = mix(0.5, 0.94 - 0.16 * sin(a * 3.0 + seed * 20.0), jag);
    float inner = cut(edge * 0.8, r);
    return vec4(mix(c, vec3(1.0, 0.98, 0.86), inner * smoothstep(0.75, 0.15, r / edge)), cut(edge, r));
  }
  if (shape == 7) { float a = max(1.0 - p.x * p.x, 0.0) * max(1.0 - p.y * p.y, 0.0); return vec4(c, a * a); }
  if (shape == 8) {
    float d = star5(p);
    return vec4(mix(c * vec3(0.85, 0.5, 0.2), c + 0.25 * smoothstep(0.5, 0.0, length(p - vec2(-0.12, 0.2))), cut(0.7, d)), cut(0.92, d));
  }
  if (shape == 9) {
    float d = heartAt(p);
    return vec4(mix(c * 0.6, c, cut(-0.09, d)) + 0.7 * cut(0.13, length(p - vec2(-0.36, 0.3))), cut(0.0, d));
  }
  if (shape == 10) {
    // A soft triangle with a mark in it. Its form says danger also without its color.
    vec2 q = p * 1.12 + vec2(0.0, 0.1);
    float d = max(abs(q.x) * 0.87 + q.y * 0.5, -q.y) - 0.46;
    d = mix(d, length(q) - 0.62, 0.22);
    float mark = min(max(abs(q.x) - 0.085 - 0.05 * q.y, abs(q.y - 0.1) - 0.24), length(q - vec2(0.0, -0.3)) - 0.1);
    vec3 k = mix(vec3(0.2, 0.05, 0.02), c, cut(-0.07, d));
    return vec4(mix(k, vec3(0.2, 0.05, 0.02), cut(0.0, mark)), cut(0.06, d));
  }
  if (shape == 11) {
    float d = 1.0;
    for (int i = 0; i < 4; i++) {
      float k = float(i) * 1.7 + seed * 43.0;
      d = min(d, length(p - 0.36 * vec2(cos(k), sin(k * 1.3))) - 0.42 - 0.13 * sin(k * 2.1));
    }
    float a = smoothstep(0.1, -0.2, d);
    return vec4(c * (0.8 + 0.3 * smoothstep(-0.6, 0.6, p.y) + 0.12 * a), a);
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
    // Four brackets that close in. t runs to 1 at the moment of the charge.
    float a = abs(fract(atan(p.y, p.x) / 6.2832 * 4.0 + t * 0.5) - 0.5) * 2.0;
    float at = mix(0.86, 0.56, t), d = abs(r - at);
    float arc = cut(0.026 + 0.012 * t, d) * smoothstep(0.42, 0.5, a);
    vec2 q = abs(vec2(p.x + p.y, p.x - p.y) * 0.7071);
    float tick = cut(0.026, min(q.x, q.y)) * step(at - 0.16, r) * cut(at + 0.02, r);
    return vec4(c, max(arc, tick) * 0.95);
  }
  if (shape == 16) {
    // A lamp of glass that is on: an idea.
    vec2 q = p - vec2(0.0, 0.2);
    float glass = min(length(q) - 0.56, max(abs(p.x) - 0.26 - 0.1 * (p.y + 0.4), abs(p.y + 0.3) - 0.24));
    float socket = max(abs(p.x) - 0.25 + 0.12 * step(p.y, -0.78), abs(p.y + 0.68) - 0.2);
    float wire = abs(length((q + vec2(0.0, 0.02)) * vec2(1.0, 1.25)) - 0.2) - 0.035;
    vec3 k = mix(c, vec3(1.0, 0.98, 0.8), smoothstep(0.55, 0.0, length(q)));
    k = mix(k, vec3(1.0, 0.45, 0.05), cut(0.0, wire) * 0.8);
    k = mix(k, vec3(0.38, 0.44, 0.6) * (0.8 + 0.5 * step(0.5, fract(p.y * 7.0))), cut(0.0, socket));
    k = mix(k, vec3(0.45, 0.16, 0.02), 1.0 - cut(-0.055, min(glass, socket)));
    return vec4(k + 0.7 * cut(0.1, length(q - vec2(-0.24, 0.24))), cut(0.0, min(glass, socket)));
  }
  // A music note.
  float head = length((p - vec2(-0.25, -0.5)) * vec2(0.85, 1.15)) - 0.3;
  float stem = max(abs(p.x - 0.03) - 0.07, abs(p.y - 0.12) - 0.62);
  float flag = max(length(p - vec2(-0.02, 0.2)) - 0.62, 0.48 - length(p - vec2(-0.12, 0.04)));
  flag = max(max(flag, -p.x), 0.1 - p.y);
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
}`,Cv=()=>new ps({uniforms:hg,vertexShader:xv,fragmentShader:Sv,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}),wv=class{mesh;brush={shape:0,x:0,y:0,z:0,w:1,h:1,turn:0,near:0,r:1,g:1,b:1,a:1,wayX:0,wayY:0,wayZ:0,flat:0,t:0,seed:0,light:0};data;buffer;geometry=new El;n=0;room;constructor(e,t,n){this.room=t,this.data=new Float32Array(t*bv),this.buffer=new uu(this.data,bv).setUsage(xt);let{geometry:r}=this;r.setAttribute(`position`,new co([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),[`aAt`,`aSize`,`aTint`,`aWay`,`aMore`].forEach((e,t)=>r.setAttribute(e,new rc(this.buffer,4,t*4))),r.instanceCount=0,this.mesh=new ns(r,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n}begin(){this.n=0}start(e,t,n,r,i){let a=this.brush;return a.shape=e,a.x=t,a.y=n,a.z=r,a.w=a.h=i,a.turn=a.near=a.wayX=a.wayY=a.wayZ=a.flat=a.t=a.seed=a.light=0,a.r=a.g=a.b=a.a=1,a}put(){if(this.n>=this.room)return;let{data:e,brush:t}=this,n=this.n++*bv;e[n++]=t.x,e[n++]=t.y,e[n++]=t.z,e[n++]=t.shape,e[n++]=t.w,e[n++]=t.h,e[n++]=t.turn,e[n++]=t.near,e[n++]=t.r,e[n++]=t.g,e[n++]=t.b,e[n++]=t.a,e[n++]=t.wayX,e[n++]=t.wayY,e[n++]=t.wayZ,e[n++]=t.flat,e[n++]=t.t,e[n++]=t.seed,e[n]=t.light}end(){this.geometry.instanceCount=this.n,this.mesh.visible=this.n>0,this.n&&(this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.n*bv),this.buffer.needsUpdate=!0)}dispose(){this.geometry.dispose()}},q=class{lumps=[];put(e,t,n,r){let i={dist:e,lo:t,hi:n,cut:r.cut??!1,k:Math.max(r.k??.1,1e-4),color:r.color===void 0?null:W(r.color),edge:r.edge??.18,glow:r.glow??0,bone:r.bone??0};return this.lumps.push(i),r.both&&this.lumps.push({...i,bone:r.bone2??i.bone,dist:(t,n,r)=>e(-t,n,r),lo:[-n[0],t[1],t[2]],hi:[-t[0],n[1],n[2]]}),this}ball(e,t,n={}){let[r,i,a]=typeof t==`number`?[t,t,t]:t,o=ey(e,n.turn),s=[0,0,0],c=Math.max(r,i,a);return this.put((e,t,n)=>{o(e,t,n,s);let c=Math.hypot(s[0]/r,s[1]/i,s[2]/a),l=Math.hypot(s[0]/(r*r),s[1]/(i*i),s[2]/(a*a));return l<1e-6?-Math.min(r,i,a):c*(c-1)/l},n.turn?[e[0]-c,e[1]-c,e[2]-c]:[e[0]-r,e[1]-i,e[2]-a],n.turn?[e[0]+c,e[1]+c,e[2]+c]:[e[0]+r,e[1]+i,e[2]+a],n)}limb(e,t,n,r=n,i={}){let a=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2],c=a*a+o*o+s*s||1e-9,l=Math.max(n,r);return this.put((t,i,l)=>{let u=t-e[0],d=i-e[1],f=l-e[2],p=__((u*a+d*o+f*s)/c);return Math.hypot(u-a*p,d-o*p,f-s*p)-(n+(r-n)*p)},[Math.min(e[0],t[0])-l,Math.min(e[1],t[1])-l,Math.min(e[2],t[2])-l],[Math.max(e[0],t[0])+l,Math.max(e[1],t[1])+l,Math.max(e[2],t[2])+l],i)}chain(e,t={}){for(let n=1;n<e.length;n++){let r=e[n-1],i=e[n];this.limb([r[0],r[1],r[2]],[i[0],i[1],i[2]],r[3],i[3],t)}return this}trunk(e,t={}){let n=[...e].sort((e,t)=>e[0]-t[0]),r=n.length-1,i=(e,t)=>t>1?n[e][t]*n[e][t]:n[e][t],a=(e,t)=>{let a=Math.max(e-1,0),o=Math.min(e+1,r);return(i(o,t)-i(a,t))/(n[o][0]-n[a][0])},o=(e,t,r)=>{let o=n[e+1][0]-n[e][0],s=t*t,c=s*t;return(2*c-3*s+1)*i(e,r)+(c-2*s+t)*o*a(e,r)+(3*s-2*c)*i(e+1,r)+(c-s)*o*a(e+1,r)},s=0,c=1e9,l=-1e9;for(let e of n)s=Math.max(s,e[2]),c=Math.min(c,e[1]-e[3]),l=Math.max(l,e[1]+e[3]);return this.put((e,t,i)=>{let a=__(i,n[0][0],n[r][0]),s=0;for(;s<r-1&&n[s+1][0]<a;)s++;let c=(a-n[s][0])/(n[s+1][0]-n[s][0]),l=Math.sqrt(Math.max(o(s,c,2),1e-6)),u=Math.sqrt(Math.max(o(s,c,3),1e-6)),d=t-o(s,c,1),f=Math.hypot(e/l,d/u),p=Math.hypot(e/(l*l),d/(u*u)),m=p<1e-6?-Math.min(l,u):f*(f-1)/p,h=Math.abs(i-a);return h>0?Math.hypot(Math.max(m,0),h):Math.max(m,-Math.min(i-n[0][0],n[r][0]-i))*.8},[-s,c,n[0][0]],[s,l,n[r][0]],t)}box(e,t,n,r={}){let i=ey(e,r.turn),a=[0,0,0],o=r.turn?Math.hypot(t[0],t[1],t[2]):0,s=r.turn?[o,o,o]:t;return this.put((e,r,o)=>{i(e,r,o,a);let s=Math.abs(a[0])-t[0]+n,c=Math.abs(a[1])-t[1]+n,l=Math.abs(a[2])-t[2]+n;return Math.hypot(Math.max(s,0),Math.max(c,0),Math.max(l,0))+Math.min(Math.max(s,c,l),0)-n},[e[0]-s[0],e[1]-s[1],e[2]-s[2]],[e[0]+s[0],e[1]+s[1],e[2]+s[2]],r)}ring(e,t,n,r={}){let i=ey(e,r.turn),a=[0,0,0],o=r.flat?.[0]??1,s=r.flat?.[1]??1,c=Math.min(o,s,1),l=t*Math.max(o,s)+n;return this.put((e,r,l)=>{i(e,r,l,a);let u=(Math.hypot(a[0]/o,a[1]/s)-t)*c;return Math.hypot(u,a[2])-n},[e[0]-l,e[1]-l,e[2]-l],[e[0]+l,e[1]+l,e[2]+l],r)}touch(e,t){let n=v_([t[0]-e[0],t[1]-e[1],t[2]-e[2]]),r=[e[0],e[1],e[2]];for(let e=0;e<60;e++){let e=this.at(r[0],r[1],r[2])*.7;if(e<1e-4)break;for(let t=0;t<3;t++)r[t]+=n[t]*e}let i=.01,[a,o,s]=r;return{at:[a,o,s],out:v_([this.at(a+i,o,s)-this.at(a-i,o,s),this.at(a,o+i,s)-this.at(a,o-i,s),this.at(a,o,s+i)-this.at(a,o,s-i)])}}at(e,t,n){let r=1e3;for(let i of this.lumps){let a=i.dist(e,t,n);if(i.cut){let e=__(.5-.5*(r+a)/i.k);r=r+(-a-r)*e+i.k*e*(1-e)}else{let e=__(.5+.5*(r-a)/i.k);r=r+(a-r)*e-i.k*e*(1-e)}}return r}look(e,t,n,r){let i=1e3;for(let a of this.lumps){let o=a.dist(e,t,n),s;if(a.cut?(s=__(.5-.5*(i+o)/a.k),i=i+(-o-i)*s+a.k*s*(1-s)):(s=__(.5+.5*(i-o)/a.k),i=i+(o-i)*s-a.k*s*(1-s)),!a.color)continue;let c=G(.5-a.edge,.5+a.edge,s);r[0]+=(a.color[0]-r[0])*c,r[1]+=(a.color[1]-r[1])*c,r[2]+=(a.color[2]-r[2])*c,r[3]+=(a.glow-r[3])*c}}carry(e,t,n,r,i){let a=new Map,o=1e3;for(let r of this.lumps){if(r.cut)continue;let i=r.dist(e,t,n);o=Math.min(o,i),a.set(r.bone,Math.min(a.get(r.bone)??1e3,i))}let s=[...a].map(([e,t])=>[e,Math.exp((o-t)/r)]).sort((e,t)=>t[1]-e[1]).slice(0,4),c=s.reduce((e,t)=>e+t[1],0);for(let e=0;e<4;e++)i.push(s[e]?.[0]??0);for(let e=0;e<4;e++)i.push((s[e]?.[1]??0)/c)}skin(e){let t=typeof e.cell==`number`?[e.cell,e.cell,e.cell]:e.cell,n=[1e9,1e9,1e9],r=[-1e9,-1e9,-1e9];for(let e of this.lumps)if(!e.cut)for(let t=0;t<3;t++)n[t]=Math.min(n[t],e.lo[t]),r[t]=Math.max(r[t],e.hi[t]);let i=[0,0,0],a=[0,0,0];for(let e=0;e<3;e++)a[e]=Math.floor(n[e]/t[e]-1.5)*t[e],i[e]=Math.ceil((r[e]-a[e])/t[e]+2.5);let o=i[0]+1,s=i[1]+1,c=i[2]+1,l=this.sample(t,a,o,s,c),u=[],d=[],f=new Int32Array(o*s*c).fill(-1),p=[1,o,o*s],m=[0,0,0];for(let e=0;e<i[2];e++)for(let n=0;n<i[1];n++)for(let r=0;r<i[0];r++){let i=r+n*o+e*o*s,c=l[i]<0,d=!1;for(let e=1;e<8&&!d;e++)d=l[i+(e&1)+(e>>1&1)*o+(e>>2)*o*s]<0!==c;if(!d)continue;let h=0,g=0,_=0,v=0;for(let e=0;e<8;e++)for(let t=0;t<3;t++){if(e&1<<t)continue;let n=i+(e&1)+(e>>1&1)*o+(e>>2)*o*s,r=l[n],a=l[n+p[t]];r<0!=a<0&&(m[0]=e&1,m[1]=e>>1&1,m[2]=e>>2,m[t]+=r/(r-a),g+=m[0],_+=m[1],v+=m[2],h++)}f[i]=u.length/3,u.push(a[0]+(r+g/h)*t[0],a[1]+(n+_/h)*t[1],a[2]+(e+v/h)*t[2])}for(let e=1;e<i[2];e++)for(let t=1;t<i[1];t++)for(let n=1;n<i[0];n++){let r=n+t*o+e*o*s,i=l[r]<0;for(let e=0;e<3;e++){if(i===l[r+p[e]]<0)continue;let t=p[(e+1)%3],n=p[(e+2)%3],a=f[r-t-n],o=f[r-n],s=f[r],c=f[r-t];a<0||o<0||s<0||c<0||(i?d.push(a,o,s,a,s,c):d.push(a,s,o,a,c,s))}}return this.finish(u,d,Math.min(t[0],t[1],t[2]),e)}sample(e,t,n,r,i){let a=new Float32Array(n*r*i),o=2*Math.hypot(e[0],e[1],e[2])*1.6;for(let s=0;s<i;s+=4)for(let c=0;c<r;c+=4)for(let l=0;l<n;l+=4){let u=this.at(t[0]+(l+2)*e[0],t[1]+(c+2)*e[1],t[2]+(s+2)*e[2]),d=Math.abs(u)>o;for(let o=s;o<Math.min(s+4,i);o++)for(let i=c;i<Math.min(c+4,r);i++)for(let s=l;s<Math.min(l+4,n);s++)a[s+i*n+o*n*r]=d?u:this.at(t[0]+s*e[0],t[1]+i*e[1],t[2]+o*e[2])}return a}finish(e,t,n,r){let i=[],a=[],o=[],s=[],c=[0,0,0],l=(e,t,n,r)=>{c[0]=this.at(e+r,t,n)-this.at(e-r,t,n),c[1]=this.at(e,t+r,n)-this.at(e,t-r,n),c[2]=this.at(e,t,n+r)-this.at(e,t,n-r);let i=Math.hypot(c[0],c[1],c[2])||1;return c[0]/=i,c[1]/=i,c[2]/=i,i/(2*r)},u=t=>{let r=l(e[t],e[t+1],e[t+2],n*.2),i=__(this.at(e[t],e[t+1],e[t+2])/Math.max(r,.3),-n*.6,n*.6);e[t]-=c[0]*i,e[t+1]-=c[1]*i,e[t+2]-=c[2]*i};for(let t=0;t<e.length;t+=3)u(t),u(t);let d={pos:e,idx:t,side:Array(e.length).fill(0)};for(let e of r.lines??[])Ev(d,e,n,u);let f=[1,1,1,0];for(let t=0;t<e.length;t+=3){let u=e[t],p=e[t+1],m=e[t+2];l(u,p,m,n*.25),i.push(c[0],c[1],c[2]),f[0]=f[1]=f[2]=1,f[3]=0;let h=u+d.side[t],g=p+d.side[t+1],_=m+d.side[t+2];this.look(h,g,_,f),r.paint?.(h,g,_,c[0],c[1],c[2],f),a.push(f[0],f[1],f[2]),o.push(f[3]),r.soft&&this.carry(u,p,m,r.soft,s)}return{pos:e,nor:i,col:a,glow:o,idx:d.idx,bone:r.soft?s:void 0}}};function Tv(e,t,n,r=.1){let i={pos:e.pos.slice(),nor:e.nor.slice(),idx:e.idx.slice(),side:Array(e.pos.length).fill(0)};for(let e of t)Ev(i,e,r,()=>{});let a=[],o=[],s=[1,1,1,0],{pos:c,side:l}=i,u=i.nor;for(let e=0;e<c.length;e+=3)s[0]=s[1]=s[2]=1,s[3]=0,n(c[e]+l[e],c[e+1]+l[e+1],c[e+2]+l[e+2],u[e],u[e+1],u[e+2],s),a.push(s[0],s[1],s[2]),o.push(s[3]);return{pos:c,nor:u,col:a,glow:o,idx:i.idx}}function Ev(e,t,n,r){let{pos:i,side:a,nor:o}=e,s=n*.05,c=[],l=[],u=e=>{let n=i[e*3],r=i[e*3+1],a=i[e*3+2],o=t(n+s,r,a)-t(n-s,r,a),u=t(n,r+s,a)-t(n,r-s,a),d=t(n,r,a+s)-t(n,r,a-s),f=Math.hypot(o,u,d)||1;return l[e*3]=o/f,l[e*3+1]=u/f,l[e*3+2]=d/f,c[e]=t(n,r,a),f/(2*s)},d=e=>{let t=u(e),a=c[e]/Math.max(t,.001);if(!(Math.abs(a)>n*.7)){for(let t=0;t<3;t++)i[e*3+t]-=l[e*3+t]*a;r(e*3)}},f=i.length/3;for(let e=0;e<f;e++){let t=u(e);Math.abs(c[e])<t*n*(o?.001:.28)&&(d(e),d(e),u(e),c[e]=0)}let p=new Map,m=(e,t)=>{let n=e<t?`${e},${t}`:`${t},${e}`,s=p.get(n);if(s===void 0){s=i.length/3;let l=c[e]/(c[e]-c[t]);for(let n=0;n<3;n++)i.push(i[e*3+n]+(i[t*3+n]-i[e*3+n])*l),a.push((a[e*3+n]+a[t*3+n])/2),o?.push(o[e*3+n]+(o[t*3+n]-o[e*3+n])*l);o||(r(s*3),d(s)),u(s),c[s]=0,p.set(n,s)}return s},h=new Map,g=(e,t)=>{if(c[e]!==0)return e;let r=`${e},${t}`,s=h.get(r);if(s===void 0){s=i.length/3;for(let r=0;r<3;r++)i.push(i[e*3+r]),a.push(a[e*3+r]+l[e*3+r]*t*n*.04),o?.push(o[e*3+r]);h.set(r,s)}return s},_=[],v=(e,t,n)=>{let r=Math.sign(c[e]||c[t]||c[n])||1;_.push(g(e,r),g(t,r),g(n,r))};for(let t=0;t<e.idx.length;t+=3){let n=e.idx[t],r=e.idx[t+1],i=e.idx[t+2],a=+(c[n]>0)+ +(c[r]>0)+ +(c[i]>0),o=+(c[n]<0)+ +(c[r]<0)+ +(c[i]<0);if(!a||!o){v(n,r,i);continue}if(a+o===2){for(;c[n]!==0;)[n,r,i]=[r,i,n];let e=m(r,i);v(n,r,e),v(n,e,i);continue}for(;Math.sign(c[r])!==Math.sign(c[i]);)[n,r,i]=[r,i,n];let s=m(n,r),l=m(n,i);v(n,s,l),v(s,r,i),v(s,i,l)}e.idx=_}function ey(e,t){if(!t)return(t,n,r,i)=>{i[0]=t-e[0],i[1]=n-e[1],i[2]=r-e[2]};let[n,r,i]=t.map(Math.cos),[a,o,s]=t.map(Math.sin),c=[r*i,r*s,-o],l=[a*o*i-n*s,a*o*s+n*i,a*r],u=[n*o*i+a*s,n*o*s-a*i,n*r];return(t,n,r,i)=>{let a=t-e[0],o=n-e[1],s=r-e[2];i[0]=a*c[0]+o*c[1]+s*c[2],i[1]=a*l[0]+o*l[1]+s*l[2],i[2]=a*u[0]+o*u[1]+s*u[2]}}function J(e,t,n,r=e[3]){e[0]+=(t[0]-e[0])*n,e[1]+=(t[1]-e[1])*n,e[2]+=(t[2]-e[2])*n,e[3]+=(r-e[3])*n}function ty(e){let t={pos:[],nor:[],col:[],glow:[],idx:[]},n=.001;for(let r=0;r<=e.u;r++)for(let i=0;i<=e.v;i++){let a=r/e.u,o=i/e.v,s=e.at(a,o),c=Math.min(Math.max(a,n*3),1-n*3),l=e.at(c+n,o),u=e.at(c-n,o),d=e.round?o:Math.min(Math.max(o,n),.999),f=e.at(c,d+n),p=e.at(c,d-n),m=v_(y_([l[0]-u[0],l[1]-u[1],l[2]-u[2]],[f[0]-p[0],f[1]-p[1],f[2]-p[2]]));e.flip&&(m=[-m[0],-m[1],-m[2]]);let h=typeof e.color==`function`?e.color(a,o,s):e.color;t.pos.push(...s),t.nor.push(...m),t.col.push(h[0],h[1],h[2]),t.glow.push(h[3]??e.glow??0)}let r=e.v+1;for(let n=0;n<e.u;n++)for(let i=0;i<e.v;i++){let a=n*r+i,o=a+r;e.flip?t.idx.push(a,a+1,o,o,a+1,o+1):t.idx.push(a,o,a+1,o,o+1,a+1)}return t}function ny(e){let t=v_(e.across),n=e.front(.2),r=e.back(.2),i=e.front(.7),a=y_([r[0]-n[0],r[1]-n[1],r[2]-n[2]],[i[0]-n[0],i[1]-n[1],i[2]-n[2]]);return a[0]*t[0]+a[1]*t[1]+a[2]*t[2]>0&&(t=[-t[0],-t[1],-t[2]]),ty({u:e.u??8,v:e.v??12,round:!0,color:e.color,glow:e.glow,at:(n,r)=>{let i=Math.sin(n*Math.PI/2),a=e.front(i),o=e.back(i),s=r*Math.PI*2,c=.5-.5*Math.cos(s)*Math.sqrt(1-i**9),l=1+1.4*Math.exp(-i*14),u=e.thick*l*Math.sin(s)*(1-.72*c)*Math.sqrt(Math.max(1-i*i,0)*.86+.14*(1-n));return[h_(a[0],o[0],c)+t[0]*u,h_(a[1],o[1],c)+t[1]*u,h_(a[2],o[2],c)+t[2]*u]}})}function Y(e){let t=e.length-1;return n=>{let r=Math.min(Math.max(n,0),1)*t,i=Math.min(Math.floor(r),t-1),a=r-i,o=e[i],s=e[i+1],c=[s[0]-o[0],s[1]-o[1],s[2]-o[2]],l=e[i-1]??b_(o,c,-1),u=e[i+2]??b_(s,c,1),d=a*a,f=d*a,p=e=>(2*f-3*d+1)*o[e]+(f-2*d+a)*(s[e]-l[e])/2+(-2*f+3*d)*s[e]+(f-d)*(u[e]-o[e])/2;return[p(0),p(1),p(2)]}}function ry(e,t,n,r=10,i=8,a=0){return ty({u:r,v:i,round:!0,color:n,glow:a,at:(n,r)=>{let i=e(n),a=e(Math.min(n+.01,1)),o=e(Math.max(n-.01,0)),s=v_([a[0]-o[0],a[1]-o[1],a[2]-o[2]]),c=v_(y_(Math.abs(s[1])>.9?[1,0,0]:[0,1,0],s)),l=y_(s,c),u=t(n),d=Math.cos(-r*Math.PI*2)*u,f=Math.sin(-r*Math.PI*2)*u;return[i[0]+c[0]*d+l[0]*f,i[1]+c[1]*d+l[1]*f,i[2]+c[2]*d+l[2]*f]}})}function iy(e,t,n,r,i=20){let a=v_(t),o=v_(y_(Math.abs(a[1])>.9?[0,0,1]:[0,1,0],a)),s=y_(a,o),c={pos:[],nor:[],col:[],glow:[],idx:[]},l=n.length-1,u=(e,t)=>n[e][0]===n[t][0]&&n[e][1]===n[t][1];for(let t=0;t<=l;t++){let[d,f]=n[t],p=t>0&&!u(t,t-1)?t-1:t,m=t<l&&!u(t,t+1)?t+1:t,h=n[m][0]-n[p][0],g=n[m][1]-n[p][1],_=Math.hypot(h,g)||1;for(let n=0;n<=i;n++){let l=n/i*Math.PI*2,u=Math.cos(l),p=Math.sin(l),m=r(t,n/i);for(let t=0;t<3;t++){let n=o[t]*u+s[t]*p;c.pos.push(e[t]+n*d+a[t]*f),c.nor.push((n*g-a[t]*h)/_),c.col.push(m[t])}c.glow.push(m[3]??0)}}let d=i+1;for(let e=0;e<l;e++)if(!u(e,e+1))for(let t=0;t<i;t++){let n=e*d+t,r=n+d;c.idx.push(n,n+1,r,r,n+1,r+1)}return c}function ay(e){let t=v_(e.look),n=v_(y_([0,1,0],t)),r=y_(t,n),i=W(e.white??0xffffff),a=W(e.iris),o=W(e.pupil??658460),s=[a[0]*.35,a[1]*.35,a[2]*.35],c=(e.pupilSize??.2)*Math.PI,l=(e.irisSize??.34)*Math.PI,u=e.glow??0,d=[[0,o,0],[c,o,0],[c,s,u*.6],[h_(c,l,.35),a,u],[l*.94,a,u],[l,s,u*.3],[l*1.03,i,u*.7],[h_(l,Math.PI,.35),i,u*.7],[Math.PI*.8,i,0]],f=e.detail??16,p={pos:[],nor:[],col:[],glow:[],idx:[]};for(let[i,a,o]of d)for(let s=0;s<=f;s++){let l=s/f*Math.PI*2,u=Math.sin(i)*Math.cos(l)*(e.slit!==void 0&&i<=c?e.slit:1),d=Math.sin(i)*Math.sin(l),m=Math.sqrt(Math.max(1-u*u-d*d,0))*(i>Math.PI/2?-1:1);for(let i=0;i<3;i++){let o=n[i]*u+r[i]*d+t[i]*m;p.nor.push(o),p.pos.push(e.at[i]+o*e.r),p.col.push(a[i])}p.glow.push(o)}let m=f+1;for(let e=0;e<d.length-1;e++)for(let t=0;t<f;t++){let n=e*m+t,r=n+m;p.idx.push(n,r,n+1,r,r+1,n+1)}return oy(p,e,n,r,t,.36,.42,.15),oy(p,e,n,r,t,-.3,-.28,.075),p}function oy(e,t,n,r,i,a,o,s){let c=Math.min((t.irisSize??.34)*2.2,1),l=e.pos.length/3,u=(a,o)=>{let s=Math.sqrt(Math.max(1-a*a-o*o,0));for(let c=0;c<3;c++){let l=n[c]*a+r[c]*o+i[c]*s;e.nor.push(l),e.pos.push(t.at[c]+l*t.r*1.015),e.col.push(1)}e.glow.push(.85)};u(a*c,o*c);for(let e=0;e<8;e++)u(a*c+Math.cos(e/8*Math.PI*2)*s,o*c+Math.sin(e/8*Math.PI*2)*s);for(let t=0;t<8;t++)e.idx.push(l,l+1+t,l+1+(t+1)%8)}function sy(e,t,n,r,i=.4,a=r){let o=v_(n),s=v_(y_([0,1,0],o)),c=y_(o,s),l=W(r),u=W(a);return ty({u:6,v:11,round:!0,color:e=>e>.62?u:l,flip:!0,at:(n,r)=>{let a=n<.72,l=(a?n/.72:1)*i*Math.PI,u=t*(a?1.14:h_(1.14,.98,(n-.72)/.28)),d=Math.sin(l)*Math.cos(r*Math.PI*2),f=Math.sin(l)*Math.sin(r*Math.PI*2),p=Math.cos(l);return[e[0]+(s[0]*d+c[0]*p+o[0]*f)*u,e[1]+(s[1]*d+c[1]*p+o[1]*f)*u,e[2]+(s[2]*d+c[2]*p+o[2]*f)*u]}})}function cy(e,t,n,r,i,a=6,o=i,s=0){return iy(e,t,[[r,0],[r*.72,n*.4],[r*.2,n*.92],[0,n]],e=>[...e>1?o:i,s],a)}function ly(e,t,n,r,i,a=0,o=14){return iy(e,t,[[n,0],[n,r*.6],[n*.86,r],[n*.86,r],[0,r]],()=>[...i,a],o)}function uy(e,t,n,r,i=0,a=6){return iy(e,t,[[n,0],[0,n*.18]],()=>[...r,i],a)}function X(e,t,n,r,i=0,a){let o={pos:[],nor:[],col:[],glow:[],idx:[]},[s,c,l]=(a??[0,0,0]).map(Math.cos),[u,d,f]=(a??[0,0,0]).map(Math.sin),p=e=>{let t=e[1]*s-e[2]*u,n=e[1]*u+e[2]*s,r=e[0]*c+n*d;return[r*l-t*f,r*f+t*l,-e[0]*d+n*c]};for(let a=0;a<3;a++)for(let s of[-1,1]){let c=(a+1)%3,l=(a+2)%3,u=o.pos.length/3;for(let u=0;u<4;u++)for(let d=0;d<4;d++){let f=[0,0,0],m=[0,0,0];f[a]=s*t[a],f[c]=[-t[c],n-t[c],t[c]-n,t[c]][u],f[l]=[-t[l],n-t[l],t[l]-n,t[l]][d];for(let e=0;e<3;e++)m[e]=Math.min(Math.max(f[e],n-t[e]),t[e]-n);let h=v_([f[0]-m[0],f[1]-m[1],f[2]-m[2]]),g=[m[0]+h[0]*n,m[1]+h[1]*n,m[2]+h[2]*n],_=typeof r==`function`?r(u/3,d/3,g):r;o.pos.push(...b_(e,p(g))),o.nor.push(...p(h)),o.col.push(_[0],_[1],_[2]),o.glow.push(_[3]??i)}for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=u+e*4+t;s>0?o.idx.push(n,n+4,n+1,n+4,n+5,n+1):o.idx.push(n,n+1,n+4,n+4,n+1,n+5)}}return o}function dy(e,t,n,r,i,a=16,o=8,s=1,c=0){let l=v_(t),u=v_(y_(Math.abs(l[1])>.9?[0,0,1]:[0,1,0],l)),d=y_(l,u);return ty({u:a,v:o,round:!0,color:i,glow:c,at:(t,i)=>{let a=Math.cos(t*Math.PI*2),o=Math.sin(t*Math.PI*2),c=Math.cos(-i*Math.PI*2)*r,f=Math.sin(-i*Math.PI*2)*r,p=o>0?s-1:1-s,m=t=>e[t]+u[t]*a*(n+c)+d[t]*(o*(n+c)+p*n)+l[t]*f;return[m(0),m(1),m(2)]}})}function fy(e,t,n,r,i,a=0){let o=v_(t),s=v_(y_(Math.abs(o[1])>.9?[0,0,1]:[0,1,0],o)),c=y_(o,s),l={pos:[],nor:[],col:[],glow:[],idx:[]},u=t=>{let r=t/10*Math.PI*2+Math.PI/2,i=t%2?n*.5:n;return[e[0]+(s[0]*Math.cos(r)+c[0]*Math.sin(r))*i,e[1]+(s[1]*Math.cos(r)+c[1]*Math.sin(r))*i,e[2]+(s[2]*Math.cos(r)+c[2]*Math.sin(r))*i]},d=b_(e,o,r);for(let e=0;e<10;e++){let t=u(e),n=u(e+1),r=v_(y_([n[0]-t[0],n[1]-t[1],n[2]-t[2]],[d[0]-t[0],d[1]-t[1],d[2]-t[2]])),o=l.pos.length/3;for(let e of[t,n,d])l.pos.push(...e),l.nor.push(...r),l.col.push(...i),l.glow.push(a);l.idx.push(o,o+1,o+2)}return l}var py={skin:0,hold:1,thorn:2,eye:3,lid:4,brow:5,side:6,tail:7,crown:8,patch:9},my={y:-.2,shut:.13,reach:1,open:.62},hy={at:[.42,.33,.8],look:[.3,.02,.95],r:.24},{sin:gy,cos:_y,abs:vy,PI:yy}=Math,by=W(0xff7a22),xy=W(0xffb52e),Sy=W(9051996),Cy=W(0xfff0cf),wy=W(0xff5f94),Ty=W(0xff9a8a),Ey=(e,t)=>[e,t[0],t[1],t[2]],e2=(e,t,n,r)=>e.add(t,Ey(n,r)).add(x_(t),Ey(n,[-r[0],r[1],r[2]])),t2=(e,t,n)=>t+.16-.1*_y(e*2.6)-.13*G(.1,.9,n)+.05*gy(vy(e)*9+n*4),n2=(e,t,n)=>{let r=Math.atan2(e,t+.2)*3.1,i=n*4.4,a=Math.floor(i),o=r+(a&1)*.5,s=.3+.07*gy(a*3.7+Math.floor(o)*5.1);return Math.min(s-Math.hypot(o-Math.floor(o)-.5,i-a-.5),(t-.18-.35*G(.45,.8,n))*3,(.86-n)*4)};function r2(e,t){let n=(e,t,n,r,i,a,o)=>{if(o[3]>.3){let e=G(.96,.66,n);J(o,W(2755160),e,.95-.75*e)}else o[0]>o[1]*2.6&&n>.7||(J(o,by,1),J(o,xy,G(.35,0,t+i*.05)),n2(e,t,n)>0&&J(o,Sy,1),t2(e,t,n)<0&&J(o,Cy,1),J(o,Ty,G(.24,.1,Math.hypot(vy(e)-.62,t+.06,n-.72))*.85))},r=new q().trunk([[1.02,-.06,0,0],[.86,-.05,.56,.5],[.4,-.02,.9,.86],[-.15,0,.88,.86],[-.72,.04,.42,.46],[-1.12,.06,.15,.2],[-1.3,.06,0,0]]).ball([.52,-.1,.62],[.34,.3,.3],{both:!0,k:.25}).ring([0,my.y,.97],.185,.085,{k:.05,flat:[1.15,.9],color:0xff4f8a,edge:.03}).ball([0,my.y,1],[.14,.115,.42],{cut:!0,k:.035,color:0xff3fd0,glow:1,edge:.03});return e.add(r.skin({cell:.068*t,paint:n,lines:[t2,n2]}),Ey(py.skin,[0,0,0])),r}function i2(e,t,n,r){let i=v_(n),a=v_(y_([0,1,0],i)),o=y_(i,a),s=t.touch(b_([0,0,0],i,2),[0,0,0]).at,c=W(9430271),l=W(0xffffff);for(let n of[-1,1])e.add(ty({u:8,v:4,flip:!0,at:(e,r)=>{let s=(e-.5)*.46,c=(r-.5)*.15,l=(s+c*n)*.7,u=(s*n-c)*.7,d=t.touch(b_(b_(b_([0,0,0],i,2),a,l*2),o,u*2),b_(b_([0,0,0],a,l),o,u));return b_(d.at,d.out,.022+(n>0?.012:0))},color:e=>vy(e-.5)<.17?l:c}),Ey(r,s))}function a2(e){let t=[.1,.86,.3],n=W(0xffc01e),r=W(0xffe88a),i=v_([.16,1,.12]),a=v_(y_([0,0,1],i)),o=y_(i,a),s=Ey(py.crown,t);e.add(iy(t,i,[[.19,-.03],[.215,0],[.215,0],[.2,.05],[.2,.05],[.21,.13],[.17,.13],[.16,0]],e=>[...e<3?r:n,.3],18),s);for(let c=0;c<5;c++){let l=c/5*yy*2+.3,u=b_(b_(b_(t,i,.11),a,_y(l)*.19),o,gy(l)*.19),d=v_(b_(b_(i,a,_y(l)*.28),o,gy(l)*.28));e.add(cy(u,d,.16,.062,n,6,r,.35),s),e.add(new q().ball(b_(u,d,.17),.034,{color:c%2?5239039:0xff4f9a,glow:.9}).skin({cell:.03}),s)}}function o2(e){let t=(e,t)=>g_(g_(Sy,wy,G(.05,.5,e)),xy,G(.55,1,e)*.9+(gy(t*yy*12)>.45?.12:0)),n=(e,n,r)=>ny({front:Y(e),back:Y(n),across:r,thick:.07,color:t,u:8,v:14});e2(e,n([[.84,.12,.2],[1.2,.36,.14],[1.5,.3,-.12]],[[.84,-.2,.02],[1.16,-.32,-.1],[1.44,-.16,-.24]],[.3,.2,1]),py.side,[.84,-.04,.1]),e.add(n([[0,.8,-.24],[0,1.16,-.52],[0,1.2,-.84]],[[0,.42,-.72],[0,.68,-.9],[0,1.02,-.98]],[1,0,0]),Ey(py.tail,[0,.6,-.5])),e.add(n([[0,.2,-1.12],[0,.55,-1.42],[0,.6,-1.84]],[[0,-.1,-1.14],[0,-.42,-1.42],[0,-.44,-1.8]],[1,0,0]),Ey(py.tail,[0,.05,-1.15]))}function s2(e){let t=new S_,n=r2(t,e),r=W(0xffe66a);for(let e=1;e<84;e++){let i=1-e/84*2,a=e*2.39996,o=Math.sqrt(1-i*i),s=[o*_y(a),i,o*gy(a)];if(s[2]>.62||s[2]<-.9||s[1]>.7&&s[2]>-.1)continue;let c=n.touch([s[0]*2,s[1]*2,s[2]*2],[s[0]*.2,s[1]*.2,s[2]*.2]);t.add(cy(c.at,s,.42,.085,i<-.15?Cy:xy,6,r,.5),Ey(py.thorn,c.at))}let{at:i,look:a,r:o}=hy;e2(t,ay({at:i,r:o,look:a,iris:1620136,pupilSize:.17,irisSize:.31,detail:20,glow:.35}),py.eye,i),e2(t,sy(i,o,a,0xd8541c,.44,9051996),py.lid,i),e2(t,ry(Y([[.2,.58,.96],[.42,.68,.92],[.66,.62,.76]]),e=>.062*gy(yy*(.12+e*.78))+.01,Sy,8,7),py.brow,[.42,.66,.84]),e2(t,X([.068,my.y+.06,1],[.062,.085,.032],.025,W(0xffffff),.15),py.hold,[.02,my.y+.17,.98]);for(let e of[-1,1])t.add(uy([e*.07,.12,.99],[e*.25,.4,1],.03,Sy,0,8),Ey(py.hold,[e*.07,.12,.99]));return o2(t),a2(t),i2(t,n,[-.64,-.12,.76],py.patch),i2(t,n,[.42,-.74,.66],py.patch+1),t}function c2(){let e=new S_;e.add(new q().ball([0,0,0],.66,{color:0xff5a1a,glow:.8}).skin({cell:.26}));for(let t=0;t<16;t++){let n=1-(t+.5)/16*2,r=t*2.39996,i=Math.sqrt(1-n*n),a=[i*_y(r),n,i*gy(r)];e.add(cy(b_([0,0,0],a,.55),a,.75,.2,xy,5,W(0xfff6b0),.7))}return e}var l2=e=>e.toFixed(4),u2=`
attribute vec4 aRig; // kind, and the place where the part is fixed
uniform vec4 uSwell; // puff, mouth, thorns, flap
uniform vec4 uFace; // lid, brow, look x, look y
uniform vec4 uCrown; // where the crown flies, and its turn
uniform vec4 uMore; // swing, plasters, light in the mouth, time
vec3 aroundIt(vec3 v, vec3 axis, float a) { float c = cos(a), s = sin(a); return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c); }
/** Where a point of the calm body goes. */
vec3 skinAt(vec3 p) {
  vec2 o = p.xy - vec2(0.0, ${l2(my.y)});
  float d = max(length(o), 1e-4), front = smoothstep(0.25, 0.62, p.z);
  // The mouth pushes the face outward in rings.
  float open = mix(${l2(my.shut)}, ${l2(my.open)}, uSwell.y);
  float to = d < ${l2(my.shut)} ? d * open / ${l2(my.shut)} : d < ${l2(my.reach)} ? open + (d - ${l2(my.shut)}) * (${l2(my.reach)} - open) / ${l2(my.reach-my.shut)} : d;
  to = mix(d, to, front);
  p.xy = vec2(0.0, ${l2(my.y)}) + o / d * to;
  p.z += (sqrt(max(1.0 - to * to, 0.03)) - sqrt(max(1.0 - d * d, 0.03))) * front * 0.7;
  // Air makes it a ball. The way from the middle stays, only the distance changes.
  float far = length(p);
  vec3 dir = p / max(far, 1e-4);
  float inside = front * (1.0 - smoothstep(${l2(my.shut*.7)}, ${l2(my.shut*1.5)}, d));
  return dir * mix(far, mix(1.0, far, 0.12 + 0.88 * inside), uSwell.x * 0.94);
}`,d2=`{
  float kind = aRig.x;
  vec3 p = transformed, at = aRig.yzw, nn = objectNormal;
  float side = at.x < 0.0 ? -1.0 : 1.0;
  if (kind < 0.5) {
    vec3 q = skinAt(p);
    vec2 o = p.xy - vec2(0.0, ${l2(my.y)});
    bool throat = length(o) < ${l2(my.shut*1.25)} && p.z > 0.4 && aGlow > 0.4;
    nn = normalize(mix(nn, normalize(q), uSwell.x * (throat ? 0.0 : 0.8)));
    if (throat) vGlowBoost = uMore.z;
    p = q;
  } else {
    vec3 to = skinAt(at), o = p - at;
    if (kind < 1.5) {}
    else if (kind < 2.5) { float grow = mix(0.2, 1.0, uSwell.z); o *= vec3(grow); vGlowBoost = 0.2 + 2.2 * uSwell.z; }
    else if (kind < 3.5) {
      o = aroundIt(aroundIt(o, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
      nn = aroundIt(aroundIt(nn, vec3(0.0, 1.0, 0.0), uFace.z), vec3(1.0, 0.0, 0.0), uFace.w);
    } else if (kind < 4.5) {
      vec3 look = normalize(vec3(${l2(hy.look[0])} * side, ${l2(hy.look[1])}, ${l2(hy.look[2])})), across = normalize(cross(vec3(0.0, 1.0, 0.0), look));
      o = aroundIt(aroundIt(o, across, uFace.x), look, uFace.y * 0.5 * side);
      nn = aroundIt(aroundIt(nn, across, uFace.x), look, uFace.y * 0.5 * side);
    } else if (kind < 5.5) {
      o = aroundIt(o, vec3(0.0, 0.0, 1.0), uFace.y * 0.85 * side); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), uFace.y * 0.85 * side);
      o.y += 0.1 * max(-uFace.x, 0.0) - 0.07 * max(uFace.y, 0.0); o.z += 0.03;
    } else if (kind < 6.5) { o = aroundIt(o, vec3(0.0, 0.0, 1.0), uSwell.w * side); nn = aroundIt(nn, vec3(0.0, 0.0, 1.0), uSwell.w * side); }
    else if (kind < 7.5) { float a = uMore.x * 1.5; o = aroundIt(o, vec3(0.0, 1.0, 0.0), a); nn = aroundIt(nn, vec3(0.0, 1.0, 0.0), a); o.x += 0.06 * sin(uMore.w * 9.0 - o.z * 5.0 + o.y * 3.0) * length(o); }
    else if (kind < 8.5) { o = aroundIt(o, normalize(vec3(0.3, 0.1, 1.0)), uCrown.w) + uCrown.xyz; }
    else { float on = clamp(uMore.y - (kind - 9.0), 0.0, 1.0); o = on > 0.0 ? o * (1.0 + 0.5 * sin(on * 3.14159)) : vec3(0.0); }
    p = to + o;
  }
  // The tail end swings.
  float back = smoothstep(0.1, -1.5, p.z);
  p.x += uMore.x * back * back * 0.75;
  transformed = p; objectNormal = normalize(nn);
}`;function f2(e){let t=new nr,n=new nr,r=new nr,i=new nr,a=e_({vertexColors:!0,glow:1,gloss:.85,rim:0xff9a4a,clear:!0,vertex:{pars:u2,bend:d2},uniforms:{uSwell:{value:t},uFace:{value:n},uCrown:{value:r},uMore:{value:i}}}),o=new ns(e,a);return o.frustumCulled=!1,{mesh:o,swell:t,face:n,crown:r,more:i,color:a.uniforms.uColor.value,dispose(){e.dispose(),a.dispose()}}}var{sin:p2,cos:m2}=Math,h2={lid:.22,brow:.1,flap:4},g2={arrive:{lid:.3,brow:.3,flap:5},idle:{lid:.3,brow:-.15,flap:4},puffUp:{lid:-.45,brow:.55,flap:15},spikes:{lid:.2,brow:1,flap:9},gulp:{lid:-.6,brow:-.7,flap:8},inhale:{lid:.02,brow:-.35,flap:12},curl:{lid:.7,brow:1,flap:20},roll:{lid:1,brow:1,flap:2},back:{lid:-.1,brow:-.8,flap:9},dizzy:{lid:.3,brow:-.9,flap:2},leave:{lid:-.7,brow:-1,flap:24}},_2={lid:1,brow:-.9,flap:18},v2=e({createBosses:()=>b2}),y2={puffer:function(){let e=new ws,t=f2(s2(1).geometry()),n=Cv(),r=new wv(n,256,4),i=new d_(140),a=new s_(c2().geometry(),i_({nose:1,long:2,waves:0},{clear:!0,gloss:.7,rim:0xffd060}),24);e.name=`puffer`,e.add(t.mesh,r.mesh,a.mesh);let o=new R,s=new gi(0,0,0,`YXZ`),c=new I,l=new I,u=new I,d=a_(),f=null,p=0,m=0,h=0,g=0,_=0,v=0,y=0;function b(e,n){let{dt:r,time:i}=n,{act:a,data:o}=e,s=e.hurtT<.38,c=s?_2:g2[a]??h2,l=s?30:10,u=a===`idle`||a===`back`?Math.max(0,p2(i*1.9)-.985)*60:0;t.face.x=s0(t.face.x,Math.min(1,c.lid+u),l,r),t.face.y=s0(t.face.y,c.brow,l,r);let d=+(a===`dizzy`),f=d?.5*m2(i*8):a0((n.x-e.x)*.07,-.4,.4),p=d?.4*p2(i*8):a0((e.y-n.y)*.08,-.3,.3);t.face.z=s0(t.face.z,f,12,r),t.face.w=s0(t.face.w,p,12,r),t.swell.set(o[0]??0,Math.max(o[1]??0,s?.12:0),o[2]??0,.45*p2(i*c.flap)+(a===`curl`||a===`roll`?.9:0)),h=a===`roll`?0:.42*p2(i*(3+c.flap*.35)),g=s0(g,e.stage+ +(a===`leave`),6,r);let m=a===`inhale`?1.5+.5*p2(i*9):a===`gulp`?.9:a===`leave`?.6:.12;t.more.set(h,g,m,i);let _=Math.exp(-e.hurtT*11);t.color.setRGB(1+.7*_,1+.35*_,1+.5*_),v=a===`leave`?v+r:0;let y=a===`spikes`?.16*Math.exp(-e.actT*5):.1*_;t.crown.set(v*.5,v*1.6-v*v*.7+y,v*.4,v*5+.08*p2(i*3)-.3*_)}function x(e,n){let{time:r,reduced:i}=n,{act:a,actT:u,actLong:d}=e,f=e.data[0]??0,m=e.parts[0]?.r??1.7,h=a===`puffUp`&&!i?.07*K(.3,1,u/Math.max(d,.1)):0,g=e.x+(e.vx??0)*n.lead+h*p2(r*57),v=e.y+(e.vy??0)*n.lead+.12*p2(r*1.6)+h*p2(r*49),y=n.z-e.z-(e.vz??0)*n.lead;_=a===`curl`||a===`roll`?e.data[3]??0:_*Math.exp(-8*n.dt);let b=a===`dizzy`?.35*p2(r*3.1):a===`leave`?u*7:.06*p2(r*1.1),x=a===`gulp`?-.16:a===`inhale`?.05*p2(r*9):0;s.set(e.pitch+x+_,e.yaw+(a===`back`?.35*p2(r*2):0),b);let S=.018*p2(r*2.1),C=1+p+S,w=1-p*.5-S*.5,T=m*o0(1.06,1,f);return o.makeRotationFromEuler(s),t.mesh.matrixAutoUpdate=!1,t.mesh.matrix.makeScale(T*w,T*C,T*w).premultiply(o).setPosition(g,v,y),t.mesh.matrixWorldNeedsUpdate=!0,c.set(0,my.y,.95).applyMatrix4(t.mesh.matrix),l.set(.1,1.05,.3).applyMatrix4(t.mesh.matrix),T}function S(e,t,n){let i=e.data[1]??0,{time:a}=t;if(i<.25||e.act===`leave`)return;let o=e.act===`inhale`?1:.35;for(let e=0;e<30;e++){let t=(a*1.15+e*.618)%1,n=e*2.4+t*1.1,i=(1-t)*(1-t),s=(1.2+e%5*.75)*i*1.5+.25,l=c.x+m2(n)*s,u=c.y+p2(n)*s,d=c.z+11*i,f=r.start(e%4?U.streak:U.bubble,l,Math.min(u,-.2),d,e%4?.055:.14);e%4&&(f.wayX=-m2(n)*s*.3,f.wayY=-p2(n)*s*.3,f.wayZ=-2.6*i-.3,f.light=.6),av(r,e%3?T_:t1,o*K(0,.25,t)*K(1,.85,t)),r.put()}if(wg.add(c.x,c.y,c.z+.3,(1.5+.7*o+.2*p2(a*9))*n*i,0xff5fd0,(o===1?.6:.3*o)*i),e.act===`inhale`)for(let e=0;e<2;e++){let t=(a*1.1+e/2)%1,i=r.start(U.ring,c.x,c.y,c.z+.3,(1.75-.85*t)*n*.62);i.t=t,i.light=.25,i.near=.8,av(r,e1,.8*K(0,.3,t)*K(1,.8,t)),r.put()}}function C(e){let{swim:t,lead:n,time:i}=e,{me:c}=t;a.begin();for(let l of t.bubbles){if(!l.foe)continue;let t=l.x+l.vx*n,f=l.y+l.vy*n,p=e.z-l.z-l.vz*n,m=l.r*1.25*Math.min(1,.3+l.age*5);s.set(i*5+l.id,i*4,0),o.makeRotationFromEuler(s).scale(u.setScalar(m)).setPosition(t,f,p),a.put(o,d),wg.add(t,f,p,.8,0xff8a30,.5);let h=(l.z-c.z)/Math.max(c.speed-l.vz,1);if(h<.03)continue;let g=K(1.3,.35,h),_=r.start(U.ring,l.x+l.vx*h,l.y+l.vy*h,0,.95-.4*g);_.t=.75,av(r,r1,.2+.7*g),r.put()}a.end()}function w(e,t,n){let{act:i,actT:a,actLong:o}=e,{me:s}=t.swim,c=t.z-e.z;if(i===`curl`&&uv(r,t,e.x,e.y,c+n,t.x,t.y,K(0,.9,a/o),!1,1.2),i===`roll`&&e.z>s.z+1){let i=(e.z-s.z)/Math.max(s.speed-(e.vz??0),1);uv(r,t,e.x,e.y,Math.min(c+n,0),e.x+(e.vx??0)*i,e.y+(e.vy??0)*i,1,!0,1.2)}if(e.tell&&i===`puffUp`){let i=1-Math.exp(-a*9)*m2(a*16),o=r.start(U.sign,e.x+n*.95,Math.min(e.y+n*1.2,-1.05),c+n*.6,.95*i);o.turn=.08*p2(t.time*8),o.near=2,av(r,n1,1),r.put()}i===`dizzy`&&mv(r,e.x,e.y+n*.5,c,n*1.15,t.time)}function T(e,t){let{act:n}=e;for(y+=t.dt*(n===`leave`?60:n===`roll`?34:n===`puffUp`?0:3);y>1;--y){let r=n===`leave`,a=i.random(.08,r?.34:.2),o=i.add(U.bubble,c.x+i.random(-.2,.2),c.y,t.z-c.z,i.random(.6,1.3),a,a*1.4,T_,.95);o.lift=2.6,o.drag=1.6,o.vz=(e.vz??0)-(r?9:1.5),o.vx=i.random(-1,1)*(r?3:.5),o.vy=i.random(-.5,1)}}return{group:e,update(e,t){f!==e&&(f=e,g=e.stage,p=m=_=v=0,i.clear()),r.begin(),function(e){m+=(-p*230-m*9)*e,p=a0(p+m*e,-.3,.3)}(Math.min(t.dt,.033)),b(e,t);let n=x(e,t);t.dt>0&&T(e,t),H.gloom.value>.2&&wg.add(l.x,l.y,l.z,.9,0xffc040,.35*H.gloom.value),S(e,t,n),w(e,t,n),C(t),i.update(t,r,r),r.end()},event(e,t){let n=t.swim.boss;e.type===`bossHurt`&&(m-=4.6,u1(i,e.x,e.y,e.z-.6,.6,3.2,.5,t1),c1(i,e.x,e.y,e.z-.8,10,7,.24,.6)),e.type===`bounce`&&Math.hypot(e.x-n.x,e.y-n.y,e.z-n.z)<n.parts[0].r+1.5&&(m+=3.4,u1(i,e.x,e.y,e.z-.5,.4,2.2,.35,C_)),e.type===`bossAct`&&(m+=e.act===`puffUp`?2.6:e.act===`spikes`?-6:e.act===`gulp`?3:1.2,e.act===`spikes`&&(u1(i,n.x,n.y,n.z-2,2,5.5,.5,r1),l1(i,n.x,n.y,n.z-2,10,12,.5,e1))),(e.type===`bossStage`||e.type===`bossOut`)&&(m-=7,u1(i,n.x,n.y,n.z-2.5,1.5,7,.8,e1),u1(i,n.x,n.y,n.z-2.5,1,5,.7,C_,.8,.12),l1(i,n.x,n.y,n.z-2.5,16,13,.6,e1,.9),c1(i,n.x,n.y,n.z-2,24,10,.3,1.5))},setTier(e){i.plenty=e===`low`?.5:1},dispose(){t.dispose(),r.dispose(),n.dispose(),a.dispose()}}}};function b2(){let e=new ws,t=new Map;e.name=`bosses`;let n=`mid`;return[{group:e,prepare(r){for(let i of r.bosses){if(t.has(i)||!y2[i])continue;let r=y2[i]();r.setTier(n),t.set(i,r),e.add(r.group)}},event(e,n){let{boss:r}=n.swim;r&&t.get(r.id)?.event?.(e,n)},update(e){let{boss:n}=e.swim;for(let[e,r]of t)r.group.visible=n?.id===e;n&&t.get(n.id)?.update(n,e)},setTier(e){n=e;for(let n of t.values())n.setTier(e)},dispose(){for(let e of t.values())e.dispose();t.clear()}}]}var x2={low:.45,mid:.75,high:1},S2=7,C2=[0,1],w2=e=>e===`shark`?1.9:1.15;function T2(e,t){let{crumbs:n,limbs:r,pull:i}=e,a=new ws,o=Cv();a.name=`effects`;let s=new wv(o,512,4),c=new wv(o,128,10);a.add(s.mesh,c.mesh);let l=0,u=0,d=null,f={x:0,y:0,z:0};function p(e,t,r,i){let a=o1(i),o=e-f.x,s=t-f.y,c=r-f.z;for(let e=0;e<5;e++){let t=(e+.5)/5,r=n.add(U.streak,f.x+o*t,f.y+s*t,f.z+c*t,.28,.16+.03*i,.02,a);r.vx=o*1.2,r.vy=s*1.2,r.vz=c*1.2,r.tail=.16,r.light=.85,r.wait=t*.05,r.near=.8,r.drag=4}}function m(e,t){let{me:r}=t.swim;switch(e.type){case`splash`:return w1(n,r.x,r.z,1.15,r.speed);case`shoot`:return v1(n,e.x,e.y,e.z);case`empty`:return y1(n,r.x+.2,r.y,r.z+1);case`bounce`:return e.by===`swimmer`?c1(n,e.x,e.y,e.z-1,14,6,.18,.6):_1(n,e.x,e.y,e.z);case`slow`:return m1(n,e.x,e.y,e.z-.5,w2(e.kind));case`trap`:return p1(n,e.x,e.y,e.z,w2(e.kind));case`escape`:return h1(n,e.x,e.y,e.z,w2(e.kind));case`pop`:return e.chain>1&&p(e.x,e.y,e.z,e.chain),Object.assign(f,{x:e.x,y:e.y,z:e.z}),f1(n,e.x,e.y,e.z,w2(e.kind)*(e.z-r.z<S2?.6:1),e.chain,e.money);case`coin`:return l1(n,e.x,e.y,e.z,4,4,.26,e1,.4),d1(n,e.x,e.y,e.z,1,1.5);case`chest`:return d1(n,e.x,e.y+.3,e.z,9,5),l1(n,e.x,e.y+.3,e.z,12,7,.34,e1,.7);case`heart`:return C1(n,e.x,e.y,e.z);case`hit`:return g1(n,r.x+(e.x-r.x)*.12,r.y+Math.max(-.5,Math.min(.5,(e.y-r.y)*.2)),r.z+.7);case`saved`:return x1(n);case`near`:{let i=t.swim.things.find(t=>t.id===e.id);return b1(n,i&&i.x<r.x?-1:1)}case`clever`:return S1(n,e.x,e.y,e.z);case`goal`:return i0(n);case`bossHurt`:return m1(n,e.x,e.y,e.z-.6,1.6),l1(n,e.x,e.y,e.z-.6,8,8,.4,E_);case`bossStage`:return u1(n,r.x,r.y,r.z+18,2,9,.9,e1);case`song`:return h(e,r.speed,t)}}function h(e,t,r){if(e.what===`sing`){let i=r.swim.things.find(t=>t.kind===`shell`&&Math.hypot(t.x-e.x,t.y-e.y)<1);e0(n,e.x,e.y,e.z,e.tone,i?i.vz:t)}else e.what===`right`?t0(n,e.x,e.y,e.z,e.tone):e.what===`wrong`?n0(n,e.x,e.y,e.z):e.what===`open`?r0(n,e.x,e.y,e.z,0):c1(n,e.x,e.y+.4,e.z,16,5,.22,1.2)}function g(e,t,i){let a=r[t];if(a.y>-.1)return;let o=i*n.random(.45,1.2),s=n.add(U.bubble,a.x+n.random(-.08,.08),a.y+n.random(-.08,.08),e.z-a.z,n.random(.5,1),o,o*1.35,T_,.85);s.vz=e.swim.me.speed*.35,s.vx=n.random(-.5,.5),s.vy=n.random(-.3,.6),s.lift=2.6,s.drag=1.8,s.fade=.3}function _(e){let{me:t}=e.swim;if(!(e.y>0||e.show?.type===`shop`)){for(l=Math.min(l+e.dt*n.plenty*(22+Math.hypot(t.vx,t.vy)*3),6);l>1;){--l;let t=n.random();if(t<.3)g(e,2,.05);else if(t<.6)g(e,3,.05);else for(let t of C2)n.random()<i[t]&&g(e,t,.075)}if(e.y>-.75){for(let a of C2)if(i[a]>.5&&n.random()<e.dt*16*n.plenty){let e=n.add(U.foam,r[a].x,.04,t.z+.4,.55,.1,.32,w_,.9);e.over=!0,e.vy=n.random(1,2.6),e.vx=n.random(-.8,.8),e.lift=-8,e.vz=t.speed*.6}}}}function v(e){if(!((u+=e.dt*n.plenty)<.05)){u=0;for(let t of e.swim.things){if(t.kind===`whale`&&n.random()<.05&&y(t),t.kind!==`boat`||t.z-e.z>60||t.z<e.z-8)continue;let r=-Math.sin(t.yaw),i=Math.cos(t.yaw),a=t.x+r*t.hz,o=t.z+i*t.hz,s=n.random(-.6,.6),c=n.add(U.foam,a+i*s,.06,o+r*s,1.3,.3,1.25,w_,.75);c.over=!0,c.flat=1,c.quick=2,c.fade=.8;for(let e=0;e<2;e++){let e=n.random(.07,.2),t=n.add(U.bubble,a+n.random(-.3,.3),-.85+n.random(-.25,.2),o,n.random(.7,1.3),e,e*1.5,T_,.9);t.vx=r*3,t.vz=i*3,t.vy=n.random(-1.6,0),t.lift=1.6,t.drag=1.4}}}}function y(e){for(let t=0;t<4;t++){let r=n.random(.12,.34),i=n.add(U.bubble,e.x+n.random(-.4,.4),e.y+e.hy,e.z-e.hz*.45,1.8,r,r*1.4,T_);i.vy=1.5,i.vz=e.vz,i.lift=1.2,i.wait=t*.09}}return{group:a,prepare(){n.clear()},event:function(e,t){let{me:r}=t.swim,i=`z`in e?e.z-r.z:0;n.flow=i<S2&&e.type!==`splash`?r.speed*(e.type===`hit`?1:.75):0,m(e,t),n.flow=0},update(e){d!==e.swim&&(n.clear(),d=e.swim),s.begin(),c.begin(),e.dt>0&&(_(e),v(e)),yv(s,e,t),n.update(e,s,c),s.end(),c.end()},setTier(e){n.plenty=x2[e]},dispose(){s.dispose(),c.dispose(),o.dispose()}}}var E2=`wave`,e4=[{id:`clear`,name:`Clear`},{id:`rainbow`,name:`Rainbow`},{id:`gold`,name:`Gold`},{id:`star`,name:`Star`},{id:`heart`,name:`Heart`}],t4=48,n4=12,r4=`${fg}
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
}`,i4=`${fg}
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
}`;function a4(){let e=new Float32Array(576),t=new uu(e,n4);t.setUsage(xt);let i=new El;i.setAttribute(`position`,new co([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),[`aBall`,`aFeel`,`aShow`].forEach((e,n)=>i.setAttribute(e,new rc(t,4,n*4)));let a=new ps({uniforms:hg,vertexShader:r4,fragmentShader:i4,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}),o=new ns(i,a);o.name=`bubbles`,o.frustumCulled=!1,o.renderOrder=3;let s=0,c=0,l=5,u=e=>Math.max(0,e4.findIndex(t=>t.id===e));function d(t,n,r,i,a,o,l,u=1){if(s>=t4)return;let d=s++*n4;e[d++]=t,e[d++]=n,e[d++]=r,e[d++]=i,e[d++]=a,e[d++]=o,e[d++]=l,e[d++]=0,e[d++]=c,e[d]=u}function f(e,t){c=u(t);for(let t=0;t<5;t++){let n=(e.time*.16+t/5)%1,r=t%2?1:-1;d(e.x+r*(1.15+.25*Math.sin(t*2.1))+Math.sin(e.time+t)*.12,e.y-1.5+n*3.4,.5-t%3*.5,(.2+t%3*.1)*Math.min(1,n*6,(1-n)*6),.03,t*.37,0)}}return{group:o,prepare(e,t,n){c=u(n),l=r(e).trapTime},update(e){let{swim:r,lead:a,show:c}=e;s=0,c?.type===`shop`&&f(e,c.bubbleLook);for(let t of r.bubbles){if(t.foe)continue;let n=Math.min(1,.35+t.age*6);d(t.x+t.vx*a,t.y+t.vy*a,e.z-t.z-t.vz*a,t.r*1.12*n,.09*Math.exp(-t.age*5)+.025,t.id*.618%1,0)}for(let t of r.things){let r=t.mood===`gone`&&(t.kind===`fish`||t.kind===`shark`)&&t.moodT<.055;if(t.mood!==`trapped`&&!r)continue;let i=l-t.moodT,o=r?0:Math.min(1,Math.max(0,(n-i)/.4)),s=1-Math.exp(-t.moodT*9)*Math.cos(t.moodT*17),c=u0(t)*(r?1.05+t.moodT*4:s);d(t.x+t.vx*a,t.y+t.vy*a,e.z-t.z-t.vz*a,c,.02+.09*Math.exp(-t.moodT*3)+o*.07,t.id*.618%1,o*(.6+.4*Math.sin(e.time*9)))}i.instanceCount=s,o.visible=s>0,s&&(t.clearUpdateRanges(),t.addUpdateRange(0,s*n4),t.needsUpdate=!0)},setTier(){},dispose(){i.dispose(),a.dispose()}}}function o4(e,t){let n=Math.max(1-t**3.2,0)**.62;return{w:e.wide*n*h_(e.stern,1,G(0,.45,t)),rail:e.rail+(e.bow-e.rail)*t*t+.12*(1-t)*(1-t),deep:e.deep*Math.max(1-t**5,0)**.7*h_(.72,1,G(0,.3,t)),z:h_(-e.long,e.long,t)+.12*t}}function s4(e,t,n){let r=o4(e,t),i=Math.cos(n),a=Math.sin(n);return[Math.sign(i)*Math.abs(i)**+h_(.62,1.15,e.sharp)*r.w,r.rail-(r.rail+r.deep)*Math.max(a,0)**+h_(.8,1.05,e.sharp),r.z]}function c4(e,t,n){let r=o4(e,t),i=Math.min(Math.max((r.rail-n)/Math.max(r.rail+r.deep,.01),0),1);return Math.asin(i**(1/h_(.8,1.05,e.sharp)))}function l4(e,t,n,r,i=0){return n===null?[ty({u:16,v:14,color:r,glow:i,at:(n,r)=>{let i=c4(e,n,t(o4(e,n).rail));return s4(e,n,h_(i,Math.PI-i,r))}})]:[0,1].map(a=>ty({u:16,v:3,color:r,glow:i,flip:a===1,at:(r,i)=>{let o=h_(c4(e,r,t(o4(e,r).rail)),c4(e,r,n),i);return s4(e,r,a?Math.PI-o:o)}}))}function u4(e,t,n){let[r,i,a,o,s]=[n.under,n.line,n.side,n.edge,n.deck].map(W);for(let n of[...l4(t,()=>.05,null,r),...l4(t,()=>.24,.05,i),...l4(t,e=>e,.24,a)])e.add(n);e.both(ry(e=>{let n=o4(t,e*.998);return[Math.max(n.w-.02,0),n.rail,n.z]},()=>.075,o,18,6)),e.add(ty({u:14,v:2,color:e=>Math.floor(e*14)%2?s:[s[0]*.86,s[1]*.84,s[2]*.8],at:(e,n)=>{let r=o4(t,e);return[h_(-r.w,r.w,n),r.rail-.2,r.z]}})),e.add(ry(e=>s4(t,.02+e*.95,Math.PI/2),()=>.07,a,16,6)),e.both(ry(e=>s4(t,.02+e*.9,c4(t,.02+e*.9,-t.deep*.45)),()=>.045,i,16,5));let{deep:c,rail:l}=o4(t,0);for(let[n,o,s]of[[-c,.05,r],[.05,.24,i],[.24,l,a]])e.add(ty({u:5,v:2,color:s,at:(e,r)=>{let i=h_(n,o,e),a=s4(t,0,c4(t,0,i));return[a[0]*(r*2-1),i,a[2]]}}))}var d4=[0,0,0,1];function f4(e,t,n,r){let i=W(0xffc65a),a=W(0xb87a24);for(let a=0;a<3;a++){let o=a/3*Math.PI*2,s=Math.cos(o),c=Math.sin(o),l=(e,r,i)=>[s*e-c*r,t+c*e+s*r,n+i];e.add(ny({front:Y([l(.04,-.09*r,.05),l(r*.6,-.36*r,.12),l(r,-.12*r,.08)]),back:Y([l(.04,.09*r,-.05),l(r*.6,.3*r,-.12),l(r,.12*r,-.04)]),across:[.2*c,-.2*s,1],thick:.035,color:i,u:5,v:8}),d4)}e.add(iy([0,t,n-.16],[0,0,-1],[[r*.17,-.3],[r*.17,0],[r*.1,.12],[0,.16]],()=>a,10),d4)}var p4={long:4.4,wide:1.65,deep:1.35,rail:.85,bow:1.7,sharp:.15,stern:.78},m4={long:4.4,wide:1.3,deep:.75,rail:.7,bow:1.05,sharp:.35,stern:.6},h4={long:4.3,wide:1.55,deep:.8,rail:.75,bow:1.15,sharp:.9,stern:.95},g4=(e,t,n)=>({build:{nose:4.5,long:9,waves:0,hub:n},half:t,model:e,look:{gloss:.75,rim:0x9fe8ff},room:4}),_4={fisher:g4(function(){let e=new S_;u4(e,p4,{under:0xd6362f,line:0xfff4e0,side:2068362,edge:0xffb62e,deck:0xc98a4e});let t=W(0xfff4e0),n=W(0xe2443a),r=W(9066032),i=W(1916782),a=W(0xffd98a),o=W(5333102);e.add(X([0,1.3,-.9],[.85,.75,1],.14,t)),e.add(X([0,2.12,-.85],[1.05,.1,1.25],.09,n));for(let t of[-.42,.42])e.add(X([t,1.52,.1],[.3,.28,.06],.05,a,.8));e.both(X([.84,1.5,-.6],[.05,.26,.3],.04,a,.8)).both(X([.84,1.5,-1.35],[.05,.26,.26],.04,i)),e.add(ry(e=>[0,2.1+e*.95,-1.5],()=>.17,o,2,10)).add(ry(e=>[0,2.75+e*.2,-1.5],()=>.2,n,2,10)),e.add(ry(e=>[0,1+e*2.4,1.5],e=>.09-e*.03,r,3,8)).add(ry(e=>[0,1.9+e*1.2,1.5+e*2.2],()=>.05,r,3,6)),e.add(ly([0,3.4,1.5],[0,1,0],.14,.2,a,1));for(let t of[-2.4,-.6,1.2])e.both(dy([o4(p4,(t/p4.long+1)/2).w+.06,.5,t],[1,0,0],.26,.1,W(2896960),14,7));e.add(dy([0,1.35,-1.98],[0,0,1],.32,.1,e=>Math.floor(e*8+.01)%2?n:t,16,8));for(let[t,n,r]of[[-.6,-3.2,0xffb62e],[.35,-3,0xe2443a],[.1,-3.6,3837904]])e.add(X([t,1.02,n],[.3,.24,.26],.07,W(r)));return e.add(ny({front:e=>[0,-.9-e*.55,3.2-e*.7],back:e=>[0,-.7-e*.75,-3.4+e*.1],across:[1,0,0],thick:.1,color:W(0xb02824),u:4,v:10})),e.add(ny({front:e=>[0,-.05-e*1.4,-4.5],back:e=>[0,-.05-e*1.4,-4.95-e*.1],across:[1,0,0],thick:.06,color:r,u:4,v:8})),f4(e,-.85,-4.2,.52),e},[1.7,1.5,4.5],[0,-.85]),sail:g4(function(){let e=new S_;u4(e,m4,{under:2310286,line:0xffc53a,side:0xffffff,edge:0xc98a4e,deck:0xd9a15e});let t=W(0xfffaf0),n=W(0xff5a86),r=W(0xa8683a),i=W(0xffd98a);e.add(X([0,.85,.5],[.6,.3,1.1],.18,t)),e.both(X([.6,.9,.5],[.04,.12,.7],.035,i,.7)),e.add(ry(e=>[0,.6+e*6.6,.7],e=>.1-e*.04,r,4,8)).add(ry(e=>[0,1.55,.7-e*3.6],()=>.07,r,3,7));let a=(e,r,i,a)=>o=>ty({u:14,v:7,flip:o<0,color:e=>Math.floor(e*7+.01)%3==1?n:t,at:(t,n)=>{let s=(1-t)*n;return[Math.sin(Math.PI*Math.min(n*.9+.05,1))*(1-t)*a+o*.012,1.65+t*i,e+s*r]}});for(let t of[-1,1])e.add(a(.58,-3.4,5.4,.55)(t)),e.add(a(.95,3.2,4.3,.45)(t));return e.add(ny({front:e=>[0,-.5-e*1.6,.9-e*.5],back:e=>[0,-.5-e*1.6,-1+e*.1],across:[1,0,0],thick:.13,color:W(1716076),u:6,v:12})),e.add(ry(e=>[0,-2.12,.9-e*2.1],e=>.24*Math.sin(Math.PI*(.06+e*.9)),W(0xffc53a),8,10)),e.add(ny({front:e=>[0,-.1-e*1.15,-3.7],back:e=>[0,-.1-e*1.15,-4.25],across:[1,0,0],thick:.07,color:W(1716076),u:5,v:8})),e},[1.4,1.5,4.5],[0,0]),speed:g4(function(){let e=new S_;u4(e,h4,{under:3426504,line:0xff4f7e,side:0xffc21f,edge:0xffffff,deck:0xf4ead8});let t=W(0xffffff),n=W(2501448),r=W(0xff4f7e),i=W(6277352),a=W(0xffe9a8);e.add(ty({u:8,v:8,color:(e,n)=>Math.abs(n-.5)<.2?r:t,at:(e,t)=>{let n=o4(h4,.5+e*.49),r=(t-.5)*2;return[r*n.w*.96,n.rail-.05+(1-r*r)*.38*(1-e*.8),n.z]}}));for(let t of[-1,1])e.add(ty({u:4,v:10,color:i,glow:.15,flip:t>0,at:(e,n)=>{let r=(n-.5)*2.5;return[Math.sin(r)*(1.1-e*.18),.95+e*.6,-.35+Math.cos(r)*.95-e*.5-t*.02]}}));for(let t of[-.6,.6])e.add(X([t,.85,-.9],[.38,.16,.36],.12,r)).add(X([t,1.2,-1.28],[.38,.36,.11],.1,r));e.add(X([0,.82,-2.3],[1.15,.2,.4],.14,t)),e.both(ly([.5,.92,3.3],[.1,.25,1],.17,.12,a,1,12));for(let t of[-.5,.5])e.add(X([t,.85,-4.55],[.3,.42,.34],.16,n)).add(X([t,1.2,-4.55],[.27,.09,.3],.08,r)),e.add(ny({front:e=>[t,.5-e*1.55,-4.4],back:e=>[t,.5-e*1.55,-4.8],across:[1,0,0],thick:.09,color:n,u:5,v:8}));return f4(e,-.72,-4.95,.42),e},[1.6,1.5,4.5],[0,-.72])},v4=[0,0,1,0],y4=[0,0,2,0],b4=[0,0,0,-.02],x4=-.001,S4=(e,t)=>n=>[0,G(e,t,Math.abs(n)),0,0],C4=e=>[0,0,0,-e],w4=(e,t,n=5)=>(r,i)=>{let a=G(.35,1,r)*.75+(Math.sin(i*Math.PI*2*n)>.4?.1:0);return[h_(e[0],t[0],a),h_(e[1],t[1],a),h_(e[2],t[2],a)]},T4=1.8,E4=(e,t)=>ny({front:Y(t.front),back:Y(t.back),across:t.across??[1,0,0],thick:t.thick??.035,color:t.color,u:Math.round((t.u??5)*(e<T4?1.6:1)),v:Math.round((t.v??8)*(e<T4?1.6:1))});function e3(e,t,n,r=.32){e.both(ay({detail:14,...t}),v4);let i=sy(t.at,t.r,t.look,n,r);e.add(i,y4).add(x_(i),y4)}var t3=(e,t,n)=>Math.abs(n-.04-.1*Math.cos(t*4.2))-.09,n3={at:[.155,.1,.38],r:.1,look:[.72,.12,.7],iris:2783464,pupilSize:.22,irisSize:.34},r3=(e,t,n)=>Math.min(Math.abs(n-.27+t*.22)-.06,Math.abs(n+.17-t*.12)-.075),i3={at:[.115,.08,.31],r:.095,look:[.85,.1,.5],iris:0xff5a9c,pupilSize:.23,irisSize:.35},a3=(e,t,n)=>t+.05-.02*Math.sin(n*9),o3=(e,t,n)=>Math.min(Math.sin(e*15+1)*Math.sin(n*14)*Math.sin(t*13+.6)-.3,(t-.06)*8),s3={top:3131276,high:1147002,belly:0xfffbe6,dot:876387,lid:1544318,fin:0xffc04a,finEdge:0xff7a3c},c3=[0,.02,.44];function l3(e,t=s3){let n=new S_,r=W(t.top),i=W(t.high),a=W(t.belly),o=W(t.dot),s=W(0xff9a8a),c=(e,t,n,c,l,u,d)=>{J(d,r,1),J(d,i,G(.14,.34,t+l*.06)),o3(e,t,n)>0&&J(d,o,1),a3(e,t,n)<0&&J(d,a,1),J(d,s,G(.1,.03,Math.hypot(Math.abs(e)-.2,t+.05,n-.3))*.8)},l=new q().trunk([[.46,0,0,0],[.34,.01,.2,.2],[.08,.02,.3,.3],[-.22,.01,.19,.2],[-.42,.01,.065,.08],[-.52,.01,0,0]]);n.add(l.skin({cell:.062*e,paint:c,lines:[a3,o3]}));let u=new q().ball([0,-.03,.42],[.12,.09,.075],{color:0xffa090}).ring([0,-.03,.47],.062,.034,{k:.03,flat:[1.2,.75],color:0xff8f84}).ball([0,-.03,.5],[.05,.026,.06],{k:.015,cut:!0,color:3803168,edge:.05});n.add(u.skin({cell:.036*e}),b4);for(let e=1;e<34;e++){let t=1-e/34*2,i=e*2.39996,o=Math.sqrt(1-t*t),s=[o*Math.cos(i),t,o*Math.sin(i)];s[2]>.72||s[2]<-.93||n.add(cy([s[0]*.02,.02+s[1]*.02,s[2]*.02],s,.13,.03,t<-.1?a:r,5,W(0xffd23a)),[s[0],s[1],s[2],x4])}let d=w4(W(t.fin),W(t.finEdge));return n.add(E4(e,{front:[[0,.22,-.12],[0,.36,-.24],[0,.38,-.34]],back:[[0,.12,-.3],[0,.2,-.38],[0,.3,-.4]],color:d,u:5}),C4(.2)),n.add(E4(e,{front:[[0,.06,-.42],[0,.17,-.56],[0,.17,-.72]],back:[[0,-.04,-.42],[0,-.15,-.56],[0,-.13,-.72]],color:d}),C4(.5)),n.both(E4(e,{front:[[.26,.04,.1],[.42,.12,.05],[.5,.06,-.06]],back:[[.26,-.1,.02],[.38,-.12,-.06],[.47,-.06,-.12]],across:[.4,.3,1],color:d}),S4(.26,.42)),e3(n,u3,t.lid),n}var u3={at:[.17,.13,.27],r:.105,look:[.6,.15,.78],iris:8011007,pupilSize:.23,irisSize:.35},d3={at:[.19,.17,.28],r:.095,look:[.5,.05,.86],white:0xe8ff9a,iris:0x9dff3a,pupilSize:.13,irisSize:.26,glow:.7},f3=(e,t,n,r={})=>({build:{nose:.55,long:1.2,waves:.8,stiff:.1,fin:[.2,-.08],eye:t.at,look:v_(t.look),...r},half:n,model:t=>e(t),room:24}),p3=f3(e=>l3(e),u3,[.31,.31,.46],{ball:c3,fin:[.26,0]}).build,m3={clown:f3(function(e){let t=new S_,n=W(0xff5a3c),r=W(0xe8306a),i=W(0xfff3d6),a=W(8001606),o=W(0xffb03a),s=W(2676944),c=(e,t,s,c,l,u,d)=>{if(d[1]<.02)return;J(d,n,1),J(d,r,G(.05,.36,t+l*.08)),J(d,o,G(-.06,-.3,t));let f=t3(e,t,s);f<.03&&J(d,f<0?i:a,1),J(d,r,G(.42,.52,s)*.7*(1-G(.1,.2,Math.abs(e))))},l=new q().trunk([[.54,0,0,0],[.4,.01,.19,.2],[.14,.01,.255,.33],[-.18,0,.19,.27],[-.42,0,.075,.12],[-.56,0,0,0]]).ball([.13,-.05,.34],.12,{k:.12,both:!0}).ring([0,-.035,.535],.058,.032,{k:.05,flat:[1.15,.8]}).ball([0,-.035,.57],[.045,.028,.07],{k:.02,cut:!0,color:4195868});t.add(l.skin({cell:[.06*e,.066*e,.06*e],paint:c,lines:[t3,(e,t,n)=>t3(e,t,n)-.03]}));let u=W(0xff7040);return t.add(E4(e,{front:[[0,.26,.24],[0,.5,.12],[0,.55,-.1]],back:[[0,.2,-.26],[0,.34,-.32],[0,.42,-.3]],color:w4(u,s,6),u:7})),t.add(E4(e,{front:[[0,-.26,-.02],[0,-.42,-.14],[0,-.46,-.26]],back:[[0,-.17,-.28],[0,-.28,-.36],[0,-.38,-.36]],color:w4(u,s)})),t.add(E4(e,{front:[[0,.02,-.44],[0,.22,-.6],[0,.31,-.82]],back:[[0,-.02,-.55],[0,.03,-.76],[0,.22,-.9]],color:w4(u,s)}),C4(.4)),t.add(E4(e,{front:[[0,-.02,-.44],[0,-.2,-.6],[0,-.29,-.8]],back:[[0,.02,-.55],[0,-.02,-.76],[0,-.21,-.88]],color:w4(u,s)}),C4(.4)),t.both(E4(e,{front:[[.2,-.05,.18],[.38,-.02,.14],[.5,-.07,-.02]],back:[[.2,-.17,.08],[.32,-.24,-.04],[.45,-.2,-.1]],across:[.5,.4,1],color:w4(u,s)}),S4(.2,.42)),e3(t,n3,0xd8305c),t},n3,[.27,.34,.54]),tang:f3(function(e){let t=new S_,n=W(0xffd92e),r=W(0xff9f1c),i=W(5974992),a=W(0xfff6c4),o=W(0xb48cff),s=(e,t,s,c,l,u,d)=>{J(d,n,1),J(d,r,G(.1,.5,t+l*.1)),J(d,a,G(0,-.36,t)),r3(e,t,s)<0&&J(d,i,1),J(d,o,G(.43,.5,s))},c=new q().trunk([[.58,-.05,0,0],[.46,-.03,.095,.12],[.2,.02,.165,.37],[-.08,.02,.155,.43],[-.32,0,.09,.24],[-.46,0,.05,.09],[-.56,0,0,0]]).ring([0,-.05,.57],.035,.024,{k:.04});t.add(c.skin({cell:[.055*e,.075*e,.062*e],paint:s,lines:[r3]}));let l=w4(r,i,6),u=w4(n,i,5);return t.add(E4(e,{front:[[0,.3,.22],[0,.64,.02],[0,.86,-.4],[0,.9,-.82]],back:[[0,.2,-.32],[0,.4,-.42],[0,.62,-.62],[0,.84,-.88]],color:l,u:9}),C4(.25)),t.add(E4(e,{front:[[0,-.28,.14],[0,-.58,-.04],[0,-.74,-.42],[0,-.76,-.72]],back:[[0,-.18,-.32],[0,-.36,-.42],[0,-.54,-.56],[0,-.72,-.78]],color:u,u:9}),C4(.25)),t.add(E4(e,{front:[[0,.03,-.42],[0,.2,-.6],[0,.3,-.78]],back:[[0,-.02,-.5],[0,.05,-.68],[0,.24,-.82]],color:u}),C4(.4)),t.add(E4(e,{front:[[0,-.03,-.42],[0,-.2,-.6],[0,-.3,-.78]],back:[[0,.02,-.5],[0,-.05,-.68],[0,-.24,-.82]],color:u}),C4(.4)),t.both(E4(e,{front:[[.13,-.03,.16],[.3,.03,.08],[.4,0,-.06]],back:[[.13,-.13,.08],[.25,-.16,-.04],[.36,-.12,-.12]],across:[.5,.3,1],color:u}),S4(.13,.34)),e3(t,i3,4858040),t},i3,[.18,.44,.56]),puff:f3(e=>l3(e),u3,[.31,.31,.46],{ball:c3,fin:[.26,0]}),angler:{...f3(function(e){let t=new S_,n=W(4926086),r=W(2364762),i=W(9387934),a=W(8257514),o=W(0xf2fff8),s=(e,t,a,o,s,c,l)=>{l[0]>l[2]*2.2||(J(l,n,1),J(l,r,G(.08,.34,t+s*.06)),J(l,i,G(-.05,-.28,t)))},c=new q().trunk([[.46,.06,0,0],[.34,.05,.26,.22],[.08,.02,.31,.34],[-.2,.01,.2,.24],[-.42,.01,.07,.1],[-.54,.01,0,0]]).ball([0,-.08,.42],[.24,.085,.3],{k:.03,cut:!0,color:6950960,edge:.05});t.add(c.skin({cell:.068*e,paint:s}));for(let e=0;e<5;e++){let n=.12-e*.12,r=c.touch([1,.06-e*.012,n],[0,.03,n]);t.both(uy(r.at,r.out,.036-e*.004,a,.9))}let l=new q().ball([0,-.17,.28],[.29,.15,.31],{color:5911702}).ball([0,-.06,.34],[.22,.1,.25],{k:.03,cut:!0,color:9051196,edge:.05});t.add(l.skin({cell:.064*e}),(e,t,n)=>[G(.02,.16,n),0,0,0]);for(let e=0;e<4;e++){let n=.2+e*.42,r=Math.sin(n),i=Math.cos(n);t.both(cy([.24*r,-.11,.3+.25*i],[.15*r,1,.2*i],e%2?.1:.16,.03,o,5),[1,0,0,0]),e<3&&t.both(cy([.19*Math.sin(n+.2),-.02,.28+.18*Math.cos(n+.2)],[0,-1,.1],.08,.022,o,5))}let u=w4(W(6962350),W(4190432));return t.add(E4(e,{front:[[0,.22,-.1],[0,.42,-.24],[0,.44,-.4]],back:[[0,.12,-.32],[0,.24,-.4],[0,.36,-.46]],color:u}),C4(.2)),t.add(E4(e,{front:[[0,.06,-.42],[0,.24,-.58],[0,.27,-.8]],back:[[0,-.05,-.42],[0,-.22,-.58],[0,-.23,-.78]],color:u}),C4(.5)),t.both(E4(e,{front:[[.26,-.04,.02],[.42,.02,-.06],[.5,-.04,-.18]],back:[[.24,-.16,-.06],[.36,-.18,-.16],[.46,-.13,-.24]],across:[.4,.3,1],color:u}),S4(.26,.42)),t.add(ry(Y([[0,.3,.1],[0,.56,.14],[0,.66,.4],[0,.52,.6]]),e=>.026-.012*e,W(5911702),9,6),b4),t.add(new q().ball([0,.46,.63],[.075,.085,.075],{color:0x9dfff0,glow:1}).skin({cell:.04*e}),b4),e3(t,d3,3809392,.36),t},d3,[.31,.34,.5],{jaw:[-.08,.04],fin:[.25,-.08]}),lamp:[0,.46,.66]}};function h3(e){let t=(e^0x9e3779b9)>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var Z=(e,t,n)=>t+(n-t)*e(),g3=(e,t)=>t[Math.floor(e()*t.length)],_3=(e,t,n)=>Math.abs(Math.abs(e)*1.5+n-.75)-.17,v3=e=>Math.abs(e)-.055,y3=(e,t,n)=>n+Math.abs(e)*1.5-1.42,b3={nose:1,long:2,waves:0},x3={surfboard:{build:b3,half:[.75,.3,2],model:function(e){let t=new S_,n=W(0xff4d4d),r=W(0xfff3dc),i=W(1226160),a=W(0xffc22e),o=(e,t,o,s,c,l,u)=>{J(u,n,1),_3(e,t,o)<0&&J(u,r,1),y3(e,t,o)>0&&J(u,a,1),v3(e)<0&&J(u,o>.3?r:i,1)},s=ty({u:e>1?14:20,v:14,round:!0,flip:!0,color:n,at:(e,t)=>{let n=Math.cos(e*Math.PI),r=t*Math.PI*2,i=-n*2+0,a=.72*Math.max(1-Math.abs(n)**(n>0?5:2.3),0)**.55,o=Math.cos(r),s=Math.sin(r);return[Math.sign(o)*Math.abs(o)**.75*a,Math.sign(s)*Math.abs(s)**.9*.12*Math.min(1,a*3)+.3*Math.max(i/2,0)**3,i]}});t.add(Tv(s,[_3,v3,y3],o));for(let[e,n,r]of[[0,-1.55,1.15],[.34,-1.15,.85],[-.34,-1.15,.85]])t.add(ny({front:Y([[e,-.06,n+.22*r],[e,-.26*r,n+.08*r],[e*1.1,-.46*r,n-.2*r]]),back:Y([[e,-.06,n-.14*r],[e,-.22*r,n-.13*r],[e*1.1,-.45*r,n-.27*r]]),across:[1,0,0],thick:.035,color:i,u:6,v:8}));return t.add(ry(Y([[0,.12,-1.6],[.25,.2,-1.9],[.1,.05,-2.3],[.3,-.1,-2.7],[.2,-.05,-3]]),()=>.03,W(2831184),12,5)),t},look:{gloss:.95},room:12},beachball:{build:b3,half:[1.25,1.25,1.25],model:function(){let e=new S_,t=[0xff4a5a,0xfff6e4,0xffc22e,0xfff6e4,1620184,0xfff6e4].map(W),n=1.25;for(let r=0;r<6;r++)e.add(ty({u:14,v:5,color:t[r],at:(e,t)=>{let i=h_(.17,Math.PI-.17,e),a=(r+t)/6*Math.PI*2,o=n*(1-.018*(Math.abs(t-.5)*2)**8);return[Math.sin(i)*Math.cos(-a)*o,Math.cos(i)*o,Math.sin(i)*Math.sin(-a)*o]}}));for(let t of[-1,1])e.add(iy([0,t*n*.94,0],[0,t,0],[[n*.2,0],[n*.18,.06],[n*.07,.09],[n*.05,.13],[0,.14]],()=>W(1620184),14));return e},look:{gloss:.9},room:8},buoy:{build:b3,half:[.9,5,.9],model:function(){let e=new S_,t=W(0xf0403a),n=W(0xfff6ea),r=W(6123140),i=W(3556444),a=W(0xffe23a),o=W(3120746),s=4.55;e.add(iy([0,s,0],[0,1,0],[[0,-.85],[.5,-.8],[.86,-.45],[.92,0],[.92,0],[.86,.22],[.86,.22],[.74,.34],[.5,.42],[.4,.5]],e=>e<4?t:e<6?n:t,22)),e.add(iy([0,s,0],[0,1,0],[[.44,.44],[.36,.85],[.36,.85],[.28,1.25],[.28,1.25],[.2,1.65],[.3,1.68],[.3,1.78],[.12,1.8]],e=>e===2||e===3?n:e>5?i:t,16)),e.add(iy([0,6.33,0],[0,1,0],[[.17,0],[.19,.16],[.13,.32],[0,.38]],()=>[...a,1],14));for(let t=0;t<4;t++){let n=t/4*Math.PI*2;e.add(dy([Math.cos(n)*.93,4.6,Math.sin(n)*.93],[-Math.sin(n),0,Math.cos(n)],.12,.035,r,8,5))}for(let t=0;t<17;t++)e.add(dy([0,3.5999999999999996-t*.49,0],t%2?[1,0,0]:[0,0,1],.12,.05,r,9,5,1.95));for(let[t,n]of[[1.6,.4],[-.6,2.4],[-2.6,4.4]])e.add(ry(Y([[0,t,0],[Math.cos(n)*.3,t-.2,Math.sin(n)*.3],[Math.cos(n+.5)*.42,t-.7,Math.sin(n+.5)*.42],[Math.cos(n)*.3,t-1.2,Math.sin(n)*.3]]),e=>.055*(1-e*.8),o,7,5));return e.add(X([0,-4.8,0],[.7,.35,.7],.16,i)),e},look:{gloss:.8,rim:0xff9a7a},room:8,lamp:[0,6.5,0]},sandbank:{build:{...b3,sink:13},half:[10,5,1.3],model:function(e){let t=new S_,n=W(0xf2cf8a),r=W(0xffe9b8),i=W(0xb98a52),a=(e,t)=>Math.sin(t*3.4+Math.sin(e*.7)*1.4),o=new q().limb([2.6,-4.6,0],[15,-4.6,0],2.7,2.7).limb([1.9,-2.2,0],[15,-2.2,.1],1.75,1.8,{k:1.4}).limb([1.75,.6,.05],[15,1.4,0],1.4,1.45,{k:1.4}).limb([1.5,2.9,0],[6,3.7,.1],1.15,1.2,{k:1.4}).limb([6,3.7,.1],[15,3.2,0],1.2,1.35,{k:1.4}).ball([1.4,4,0],[1.1,.75,.95],{k:.8});for(let e=0;e<6;e++)o.limb([.6,-3.4+e*1.35,1.75-e*.12],[15,-3+e*1.35+Math.sin(e*2)*.4,1.78-e*.12],.16,.2,{k:.5});t.add(o.skin({cell:[.85*e,.42*e,.55*e],paint:(e,t,o,s,c,l,u)=>{J(u,n,1),J(u,i,G(-.5,-5,t)*.75),J(u,r,G(.1,.9,c)*.8),J(u,r,G(.5,1,a(e,t))*.35)}}));let s=h3(3),c=W(0xff8fa0),l=W(0xff6a4a),u=W(3123308),d=W(0x9ff0a0);for(let e=0;e<7;e++){let n=1.2+s()*11,i=-3+s()*5.5,a=o.touch([n,i,6],[n,i,0]);if(e%2)for(let n=0;n<5;n++){let r=n/5*Math.PI*2+e;t.add(cy(a.at,[Math.cos(r),Math.sin(r),.12],.34,.11,l,5))}else t.add(iy(a.at,a.out,[[.22,-.04],[.2,.08],[.1,.17],[0,.19]],(e,t)=>Math.floor(t*10)%2?c:r,10))}for(let e=0;e<9;e++){let n=.9+e*1.5+s(),r=o.touch([n,9,.3],[n,0,.3]),i=s()-.5;t.add(ry(Y([r.at,[n+i*.3,r.at[1]+.35,.3],[n+i,r.at[1]+.75,.35+i*.3]]),e=>.06*(1-e*.85),e=>e>.6?d:u,5,5))}let f=W(0xa86a3a),p=W(0xf6e2b0),m=W(0xff4d4d),h=W(0xffd05a),g=[.42,0,.35];t.add(ry(e=>[g[0]+Math.sin(e*3)*.05,-4.8+e*10.4,g[2]],e=>.2-e*.04,e=>Math.floor(e*10+.01)%5==2?p:f,10,9)),t.add(iy([g[0],5.6,g[2]],[0,1,0],[[.23,-.1],[.23,.02],[.12,.1],[0,.12]],()=>f,10)),t.add(ly([g[0]-.02,3.2,g[2]+.32],[0,0,1],.2,.2,h,1,12)),t.add(ly([g[0]-.02,-.6,g[2]+.32],[0,0,1],.2,.2,h,1,12));for(let e of[-1,1])t.add(ty({u:6,v:3,color:m,flip:e<0,at:(t,n)=>[g[0]+.1+t*1.1,5.35-n*.7*(1-t*.75)-t*.26,g[2]+Math.sin(t*5)*.09+e*.012]}));return t.add(uy([g[0],5.72,g[2]],[0,1,0],.1,h,1)),t},look:{gloss:.15,rim:0xffd9a0},room:6}};function S3(e,t,n){e.both(ay({detail:16,pupilSize:.25,irisSize:.36,...t}),[0,0,1,0]);let r=sy(t.at,t.r,t.look,n,.28);e.add(r,[0,0,2,0]).add(x_(r),[0,0,2,0])}var C3={at:[.115,.1,.62],r:.085,look:[.7,.15,.7],iris:3832362},w3={at:[.165,.04,.42],r:.07,look:[.85,.08,.5],iris:2382e3},T3=(e,t,n)=>t+.05-.04*Math.sin(n*5+.4),E3=e=>v_(e.look),e6={turtle:{build:{nose:.7,long:1.3,waves:.4,vertical:!0,stiff:.6,fin:[.24,0],eye:C3.at,look:E3(C3)},half:[.5,.3,.6],model:function(e){let t=new S_,n=W(1549670),r=W(9302176),i=W(813648),a=W(0xffb83a),o=W(8840828),s=W(0xfff3c8),c=W(3515479),l=new q().ball([0,.02,-.02],[.41,.34,.49]).ball([0,-.26,-.02],[.6,.25,.7],{k:.04,cut:!0});t.add(l.skin({cell:[.085*e,.07*e,.085*e],paint:(e,t,n,r,a,o,s)=>J(s,i,1)})),t.add(ry(e=>[.43*Math.sin(e*Math.PI*2),.005,-.02+.51*Math.cos(e*Math.PI*2)],()=>.05,a,24,6));let u=(e,t,i)=>{let a=l.touch([e*2.2,1,t*1.3],[0,0,t*.7]);return iy(b_(a.at,a.out,-.02),a.out,[[i,0],[i*.93,.032],[i*.93,.032],[i*.5,.048],[0,.05]],e=>e<2||e<4?n:r,6)};for(let e=0;e<4;e++)t.add(u(0,.3-e*.215,e%3?.115:.095));for(let e=0;e<3;e++)t.both(u(.21,.19-e*.215,e===1?.11:.095));let d=new q().ball([0,-.05,-.02],[.34,.12,.42],{color:0xfff3c8}).ball([0,.07,.56],[.16,.15,.18],{color:8380538,k:.05}).limb([0,0,.3],[0,.05,.5],.11,.11,{k:.08,color:8380538}).ball([.09,.01,.62],.07,{both:!0,k:.06}).limb([0,-.02,-.42],[0,-.03,-.56],.06,.02,{k:.05,color:8380538});t.add(d.skin({cell:.06*e,paint:(e,t,n,r,i,a,o)=>{n>.25&&J(o,s,G(0,-.08,t+i*.03))}}));let f=(e,t)=>t<.5?o:s;t.both(ny({front:Y([[.24,-.03,.36],[.55,-.02,.4],[.86,-.08,.14]]),back:Y([[.26,-.04,.14],[.5,-.05,.14],[.82,-.09,.02]]),across:[0,1,0],thick:.045,color:f,u:7}),e=>[0,G(.22,.75,Math.abs(e)),0,0]),t.both(ny({front:Y([[.2,-.05,-.28],[.36,-.06,-.4],[.42,-.08,-.56]]),back:Y([[.12,-.05,-.38],[.24,-.07,-.5],[.36,-.08,-.62]]),across:[0,1,0],thick:.04,color:f,u:5}),e=>[0,G(.15,.6,Math.abs(e))*.6,0,0]);for(let[e,n,r]of[[.45,.31,.035],[.56,.25,.028],[.66,.2,.022]])t.both(uy([e,.015,n],[0,1,0],r,c),e=>[0,G(.22,.75,Math.abs(e)),0,0]);return S3(t,C3,5226592),t},look:{gloss:.8},room:1},dolphin:{build:{nose:.7,long:1.5,waves:.7,vertical:!0,stiff:.12,fin:[.13,-.08],eye:w3.at,look:E3(w3)},half:[.25,.25,.7],model:function(e){let t=new S_,n=W(4892910),r=W(2386112),i=W(0xf6fcff),a=W(0xffa8b8);t.add(new q().trunk([[.62,.02,0,0],[.48,.03,.14,.14],[.2,.02,.21,.22],[-.15,.02,.17,.18],[-.5,.03,.07,.08],[-.72,.04,0,0]]).limb([0,-.03,.55],[0,-.045,.79],.065,.038,{k:.06}).ball([0,.08,.5],[.1,.09,.12],{k:.08}).skin({cell:[.055*e,.055*e,.07*e],paint:(e,t,o,s,c,l,u)=>{J(u,n,1),J(u,r,G(.06,.22,t+c*.05)),T3(e,t,o)<0&&J(u,i,1),J(u,a,G(.07,.02,Math.hypot(Math.abs(e)-.19,t+.055,o-.34))*.7)},lines:[T3]}));let o=(e,t)=>r;return t.add(ny({front:Y([[0,.17,.1],[0,.32,0],[0,.4,-.14]]),back:Y([[0,.17,-.12],[0,.26,-.12],[0,.39,-.17]]),across:[1,0,0],thick:.035,color:o,u:6})),t.both(ny({front:Y([[.14,-.08,.28],[.3,-.15,.2],[.42,-.2,.04]]),back:Y([[.13,-.09,.12],[.26,-.15,.06],[.4,-.2,0]]),across:[.4,1,0],thick:.03,color:o,u:6}),e=>[0,G(.14,.4,Math.abs(e)),0,0]),t.both(ny({front:Y([[0,.04,-.6],[.16,.045,-.7],[.28,.05,-.86]]),back:Y([[0,.04,-.77],[.12,.045,-.8],[.27,.05,-.89]]),across:[0,1,0],thick:.03,color:o,u:6})),S3(t,w3,3838172),t},look:{gloss:.95},room:1},puffer:{build:p3,half:[.31,.31,.46],model:e=>l3(e,{top:0xff8ec8,high:0xd84a9e,belly:0xfff4e0,dot:0xb02a80,lid:0xe868b0,fin:0xffd24a,finEdge:0xff8a3c}),room:1}},{sin:t6,cos:n6,abs:r6,PI:i6}=Math,a6=[W(0xff5a6a),W(0xffa02a),W(0xff5fc0),W(4186320),W(0xb06aff),W(0xffe05a)];function o6(e){let t=W(0xe08a5e),n=W(0xffc48e),r=W(0xa8508a),i=W(3133600),a=W(0xffe8b8),o=W(5917336);return(s,c,l,u,d,f,p)=>{let m=t6(c*1.75+t6(l*.4)*.8);J(p,t,1),J(p,n,G(.1,.75,m)),J(p,r,G(-.55,-.95,m)*.6),J(p,o,G(-1,-5.6,c)*.75),J(p,i,G(.25,.75,d)*.9),J(p,a,G(e-1.1,e,c)*.55+G(.75,1,d)*.25)}}function s6(e,t,n,r,i,a){let o=[Math.min(a[0]*1.5+.1,1),Math.min(a[1]*1.5+.1,1),Math.min(a[2]*1.5+.1,1)];if(i===0)e.add(iy(t,n,[[r*.6,-.1],[r*.72,r*.2],[r*.52,r*.5],[0,r*.62]],(e,t)=>[...Math.floor(t*14)%2?a:o,.35],14));else for(let s=0;s<(i===1?5:4);s++){let c=s/5*i6*2+r*9,l=i===1?.55:.28,u=r*(1.3-.13*s),d=[t[0]+n[0]*u*.75+n6(c)*l*r,t[1]+n[1]*u*.75+u*.65,t[2]+n[2]*u*.75+t6(c)*l*r],f=[t[0]+n[0]*u*.5+n6(c)*l*r*.4,t[1]+n[1]*u*.5+u*.12,t[2]+n[2]*u*.5+t6(c)*l*r*.4];e.add(ry(Y([t,f,d]),e=>r*(i===1?.13*(1.1-e*.4):.17*(.8+e*.45)),e=>e>.7?o:a,4,6,.5))}}function c6(e,t,n,r,i,a){let o=h3(n);i.forEach((i,s)=>{let c=t.touch(i,a(i));s6(e,c.at,c.out,r*(.8+o()*.6),s%3,a6[(s*5+n)%a6.length])})}var l6={nose:1,long:2,waves:0,sink:13},u6={gloss:.22,rim:8050943},d6={ridge:{build:l6,half:[.7,5.6,13],model:function(e){let t=new S_,n=h3(11),r=new q;for(let e=0;e<15;e++){let t=12.1-e*1.73,i=e===0?3.6:4.9+.65*t6(e*1.9)+(e%4==2?.35:0),a=.16*t6(e*2.4);r.limb([a,-6,t],[a*1.3,i-.6,t-.2+.3*n()],1.02,e===0?.62:.7+.12*n(),{k:.9}),e%3==1&&r.ball([a+(e%2?.45:-.45),-3.6+n()*4,t],[.6,.75,.95],{k:.6})}for(let[e,t]of[[-3.2,.34],[.4,.24]])r.limb([.72,e,11.6],[.72,e+.8,-12],t,t,{both:!0,k:.4});t.add(r.skin({cell:[.46*e,.66*e,.72*e],paint:o6(5)}));let i=[];for(let e=0;e<16;e++)i.push([(e%2?1:-1)*4,-3.4+n()*7.4,11.6-e*1.5]);i.push([.6,-2.2,18],[-.5,.2,18],[.3,-4,18],[-.6,-3.2,18]),c6(t,r,5,.85,i,e=>e[2]>15?[e[0],e[1],0]:[0,e[1],e[2]]);let a=W(0x9a5a30),o=W(0xffe0a0),s=W(0xffc23a),c=W(5910552),l=13.05;t.add(ry(e=>[0,1.2+e*3.9,l],()=>.13,a,5,8));for(let e of[-1,1]){t.add(X([e*.62,3.9,13.13],[.62,.24,.07],.05,s,.25)),t.add(X([e*1.2,3.9,13.13],[.24,.24,.068],.05,s,.25,[0,0,i6/4]));for(let n=0;n<2;n++)t.add(X([e*(.52+n*.38),3.97,13.22],[.13,.045,.02],.015,c,0,[0,0,e*-.75])).add(X([e*(.52+n*.38),3.83,13.22],[.13,.045,.02],.015,c,0,[0,0,e*.75]))}return t.add(iy([0,5.05,l],[0,1,0],[[.2,0],[.24,.05],[.24,.05],[.2,.34],[.2,.34],[.26,.38],[0,.56]],e=>e>1&&e<4?[...o,1]:a,12)),t},look:u6,room:3,lamp:[0,5.25,13.05]},rock:{build:l6,half:[1.3,5.6,1.3],model:function(e){let t=new S_,n=new q().limb([0,-6,0],[.05,-4,0],1.75,1.35).box([-.1,-2.6,.02],[1.5,1.25,1.4],.62,{k:.4,turn:[.08,.35,.1]}).box([.18,-.2,0],[1.18,1.25,1.2],.55,{k:.4,turn:[-.06,-.5,-.13]}).box([-.05,2.35,.05],[1.5,1.35,1.35],.66,{k:.4,turn:[.04,.1,.07]}).box([.16,4.5,-.05],[.95,1,1],.5,{k:.4,turn:[.1,.7,-.16]}).limb([-1.1,-1.5,.9],[-1,.6,.7],.34,.2,{k:.4});t.add(n.skin({cell:.36*e,paint:o6(5.2)})),c6(t,n,2,.6,[[2.5,-2.2,3],[-3,-1.5,2.4],[-2.4,3.2,3],[2.6,3.5,2],[.8,-.1,4],[-1,1,4],[3,1,-1],[-3,4.6,.6],[.6,4.9,3],[-.6,-3.6,4]],e=>[0,e[1],0]);for(let e of[-1,1]){let r=n.touch([e*.42,2.95,4],[e*.42,2.95,0]);t.add(ry(e=>[r.at[0]+(e-.5)*.46,r.at[1]-.12*t6(e*i6),r.at[2]+.03+.05*t6(e*i6)],e=>.055*t6(i6*(.08+e*.84)),W(2892096),7,5))}let r=2.2,i=n.touch([0,r,4],[0,r,0]);t.add(ly(i.at,i.out,.15,.05,W(2892096),0,12));for(let e of[-1,1]){let r=n.touch([e*.72,2.6,4],[e*.6,2.6,0]);t.add(uy(r.at,r.out,.15,W(0xff9a80),.2,10))}return t},look:u6,room:10}},f6=W(0xfffdf2),p6=0xd8405a,m6=5902384,h6=[1,0,0,0],g6=(e,t,n)=>t+.05-.05*Math.sin(n*2.6+.6)-Math.max(n-.75,0)*.1,_6=(e,t,n)=>Math.min(Math.sin(n*9.5+Math.abs(e)*2+Math.sin(t*7)*.5)-.35-G(.3,-.05,t),(.62-n)*6);function v6(e,t,n){let r=W(0xb4c4d8),i=W(0xe8f2ff),a=W(4872824),o=W(0xff7a8a),s=W(0xffd0a8),c=(e,n,r)=>{let i=t.touch([Math.sin(n)*1.4,.05+Math.cos(n)*1.4,e],[0,.05,e]);return b_(i.at,i.out,r)};[[1.44,1.06,.95],[1.1,.68,.78],[.74,.3,1.5]].forEach(([t,o,s],l)=>e.add(ty({u:Math.round(6/n)+1,v:Math.round(16/n),flip:!0,at:(e,n)=>{let r=Math.min(e*5,(1-e)*5,n*9,(1-n)*9,1);return c(t+(o-t)*e-.1*Math.sin(n*Math.PI)*e,(n-.5)*2*s,.075*Math.sqrt(r)+.012*l-.015)},color:(e,t)=>Math.min(e*6,(1-e)*6,t*12,(1-t)*12)<.9?a:e>.62?i:r})));for(let[t,n]of[[1.2,.6],[.84,.5],[.5,.5],[.5,1.15]])e.both(uy(c(t,n,.07),v_([Math.sin(n),Math.cos(n),.1]),.045,a,0,8));e.both(ty({u:4,v:16,round:!0,flip:!0,at:(e,t)=>{let n=t*Math.PI*2,r=-.34+Math.cos(n)*.5*e;return c(r,1.5-Math.sin(n)*.36*e,.014+.05*(1-e*e))},color:e=>[...g_(s,o,G(.2,.7,e)),1-.6*e]}))}function y6(e,t){let n=new S_,r=W(e.back),i=W(e.side),a=W(e.belly),o=W(e.stripes??e.back),s=(t,n,s,c,l,u,d)=>{d[0]>d[2]*1.6||(J(d,i,1),J(d,r,G(.1,.42,n+l*.12)),e.stripes&&_6(t,n,s)>0&&J(d,o,1),J(d,a,+(g6(t,n,s)<0)))},c=new q().trunk([[1.4,.05,0,0],[1.05,.05,.36,.32],[.5,.05,.53,.5],[-.1,.05,.47,.5],[-.8,.05,.24,.29],[-1.3,.07,.1,.13],[-1.6,.08,0,0]],{color:e.side}).ball([0,.1,1.16],[.34,.22,.46],{k:.22}).ball([.27,-.06,.74],.25,{k:.2,both:!0}).limb([.17,.32,1.12],[.4,.38,.74],.075,.07,{k:.12,both:!0});e.hammer&&c.limb([0,.1,1.28],[.8,.13,1.06],.16,.13,{k:.12,both:!0}),c.ball([0,-.25,.94],[.36,.13,.52],{k:.05,cut:!0,color:p6,edge:.05}).ball([0,-.2,.7],[.2,.12,.3],{k:.08,cut:!0,color:m6}),n.add(c.skin({cell:[.1*t,.09*t,.115*t],paint:s,lines:e.stripes?[g6,_6]:[g6]})),e.armor&&v6(n,c,t);let l=new q().ball([0,-.33,.84],[.35,.16,.52],{color:e.belly}).ball([0,-.21,.92],[.28,.13,.43],{k:.05,cut:!0,color:p6,edge:.05}).ball([0,-.32,.9],[.15,.06,.3],{k:.04,color:0xff7f8e});n.add(l.skin({cell:.08*t}),(e,t,n)=>[G(.36,.62,n),0,0,0]);for(let e=0;e<6;e++){let t=.16+e*.3,r=e%2?.75:1,i=Math.sin(t),a=Math.cos(t);n.both(cy([.32*i,-.17+.02*a,.9+.44*a],[-.1*i,-1,.12*a],.14*r,.052,f6,5)),e<5&&n.both(cy([.29*Math.sin(t+.15),-.27,.86+.42*Math.cos(t+.15)],[.1*i,1,.1*a],.11*r,.046,f6,5),h6)}let u=W(e.fin),d=a,f=(e,t,n)=>ny({front:Y([[0,t,e+.38*n],[0,t+.42*n,e+.1*n],[0,t+.74*n,e-.34*n]]),back:Y([[0,t,e-.3*n],[0,t+.3*n,e-.26*n],[0,t+.72*n,e-.42*n]]),across:[1,0,0],thick:.075*n,color:u});n.add(f(.1,.4,1)).add(f(-.95,.2,.36));let p=ny({front:Y([[.3,-.12,.55],[.82,-.24,.3],[1.28,-.4,-.22]]),back:Y([[.3,-.14,.02],[.68,-.27,-.06],[1.24,-.42,-.34]]),across:[.25,1,0],thick:.07,color:(e,t)=>t<.5?u:d,v:14});n.both(p,e=>[0,G(.3,1.2,Math.abs(e)),0,0]),n.both(ny({front:Y([[.12,-.16,-.55],[.3,-.3,-.74],[.42,-.4,-.95]]),back:Y([[.1,-.12,-.85],[.22,-.26,-.9],[.4,-.41,-1]]),across:[.7,1,0],thick:.04,color:u,u:5,v:8}));let m=[0,0,0,-.35];n.add(ny({front:Y([[0,0,-1.2],[0,.42,-1.6],[0,.92,-2.02]]),back:Y([[0,.04,-1.55],[0,.34,-1.74],[0,.88,-2.12]]),across:[1,0,0],thick:.07,color:u}),m),n.add(ny({front:Y([[0,.1,-1.2],[0,-.24,-1.55],[0,-.52,-1.86]]),back:Y([[0,.06,-1.55],[0,-.16,-1.68],[0,-.5,-1.94]]),across:[1,0,0],thick:.06,color:u}),m);let h=[r[0]*.35,r[1]*.35,r[2]*.4];for(let e=0;e<3;e++){let t=.36-e*.14,r=.52-e*.008,i=e=>[Math.cos(e)*r,.05+Math.sin(e)*r,t-Math.cos(e*2.2)*.05];n.both(ry(e=>i(-.42+e*.8),e=>.021*Math.sin(Math.PI*Math.min(Math.max(e,.04),.96)),h,7,6))}let g=b6(e.hammer);n.both(ay({at:g.at,r:g.r,look:g.look,white:0xffe23a,iris:0xffc400,slit:.42,pupilSize:.24,irisSize:.4,glow:1,detail:14}),[0,0,1,0]);let _=sy(g.at,g.r,g.look,e.lid,.4);return n.add(_,[0,0,2,0]).add(x_(_),[0,0,2,0]),n}var b6=e=>e?{at:[.84,.14,1.12],look:[.5,.05,1],r:.13}:{at:[.3,.2,1],look:[.5,.06,.86],r:.15},x6=e=>({build:{nose:1.62,long:3.4,waves:.85,stiff:.08,fin:[.3,-.12],jaw:[-.2,.42],eye:b6(e.hammer).at,look:b6(e.hammer).look},half:[.52,.5,1.62],model:t=>y6(e,t),look:{gloss:.8},room:8}),S6={blue:x6({back:1325682,side:2910637,belly:0xf4fbff,fin:1523578,lid:994652}),tiger:x6({back:4090474,side:8369060,belly:0xfdf6e0,fin:3826788,lid:2904146,stripes:2047814,armor:!0}),hammer:{...x6({back:5918604,side:9275076,belly:0xf6f2ff,fin:5523850,lid:4208494,hammer:!0}),seas:[`ice`,`pirate`,`volcano`,`robot`,`candy`]}},{sin:C6,cos:w6,abs:T6,PI:E6}=Math,eb=E6*2,tb=[1,0,0,0],nb=[{outline:e=>{let t=.76*(1+.05*T6(w6(e*5.5)))*(1-.3*Math.exp(-(((e-E6*1.5)/.55)**2)));return[w6(e)*t*1.08,C6(e)*t]},bottom:-.56,color:0xf0344e,light:0xffb0a0,inside:0xff8a7a,marks:e=>C6(e*11),eyesAt:[.25,.4]},{outline:e=>[.62*w6(e)*(1-.62*G(-.3,1,C6(e))),C6(e)>0?1.02*C6(e):.7*C6(e)],bottom:-.7,color:0xffb400,light:0xfff0a0,inside:0xffe070,marks:(e,t)=>C6(t*19),eyesAt:[.17,.3]},{outline:e=>{let t=E6/2-e,n=C6(t);return[.86*n*n*n,.053*(13*w6(t)-5*w6(2*t)-2*w6(3*t)-w6(4*t))+.08]},bottom:-.82,color:1620088,light:0xb8ffd0,inside:8454080,marks:(e,t)=>+(t>.62&&t<.8)-(C6(e*9)>.7?2:0),eyesAt:[.3,.3]},{outline:e=>{let t=.66+.23*w6(5*(e-E6/2));return[w6(e)*t,C6(e)*t]},bottom:-.6,color:2779391,light:0xb0d8ff,inside:9093375,marks:e=>w6(5*(e-E6/2))-.72,eyesAt:[.2,.36]}];function rb(e,t,n,r,i,a,o){let s=W(t.color),c=W(t.light),l=W(t.inside),u=Math.round(44/a),d=Math.max(4,Math.round(8/a)),f=(e,a,o)=>{let[s,c]=t.outline(a*eb),l=1+.07*C6(a*eb*11)*e*e;return[s*n*e,c*n*e+t.bottom*(1-n),r*(.03+i*Math.sqrt(Math.max(1-e*e,0))*l-o)]};e.add(ty({u:d,v:u,round:!0,flip:r<0,color:(e,n)=>{let r=t.marks(n*eb,e)>0?.85:0;return[...g_(s,c,Math.max(r,G(.9,1,e)*.9)),.22+.25*r]},at:(e,t)=>f(e,t,0)}),o),e.add(ty({u:Math.max(3,d-3),v:u,round:!0,flip:r>0,color:e=>[...g_(l,c,1-e),1],at:(e,t)=>f(e*.985,t,.045)}),o)}function ib(e,t){let n=nb[e],r=new S_;rb(r,n,1,-1,.26,t,[0,0,0,0]),rb(r,n,.76,1,.24,t,tb),r.add(new q().ball([0,-.12,.02],[.2,.2,.13],{color:0xffffff,glow:1}).skin({cell:.06*t}));let[i,a]=n.eyesAt,o=[i,a,.06],s=[.12,.06,1];r.both(ay({at:o,r:.13,look:s,iris:3811946,pupilSize:.26,irisSize:.33,detail:12}),[0,0,1,0]);let c=sy(o,.13,s,n.color,.3);return r.add(c,[0,0,2,0]).add(x_(c),[0,0,2,0]),r}var ab=7,ob=e=>.2*w6(e*ab)*G(-.95,-.4,C6(e)),sb=(e,t=0,n=1)=>[w6(e)*2*n*(1+.03*w6(e*ab)),t+ob(e),(C6(e)*1.5+.05)*n],cb=[-.05,-1.35],lb={at:[.5,.8,.86],look:[.18,.2,1],r:.25},ub={nose:1,long:2,waves:0},db=e=>{let t=nb[e];return{build:{...ub,jaw:[t.bottom,.02],eye:[t.eyesAt[0],t.eyesAt[1],.06],look:[.12,.06,1]},half:[.75,.75,.5],model:t=>ib(e,t),look:{gloss:.9,rim:t.light},room:6}},fb={shell:{tone0:db(0),tone1:db(1),tone2:db(2),tone3:db(3)},clam:{clam:{build:{...ub,jaw:cb,eye:lb.at,look:lb.look},half:[2,1.1,1.6],model:function(e){let t=new S_,n=W(9075416),r=W(0xd8c8ff),i=W(6279368),a=W(0xffd8ee),o=W(0xff8ad8),s=W(3824383),c=W(6288639),l=Math.round(70/e),u=Math.round(9/e);for(let e of[-1,1]){let d=e>0?tb:[0,0,0,0],f=(t,n,r)=>{let i=n*eb,a=sb(i),o=1+.06*w6(i*ab*2)*t;return[a[0]*t,a[1]*t*t*t+e*((e>0?.92:1.02)*Math.max(1-t*t,0)**.62*o-r),a[2]*t]};t.add(ty({u,v:l,round:!0,flip:e>0,at:(e,t)=>f(e,t,0),color:(t,a)=>{let o=C6(t*23+.4*w6(a*eb*ab))>.35?.65:0;return[...g_(g_(g_(n,r,o),i,e>0?.75*G(.5,.15,t):.4),r,G(.93,1,t)),.12+o*.12]}}),d),t.add(ty({u:Math.max(3,u-4),v:l,round:!0,flip:e<0,at:(e,t)=>f(e*.97,t,.09),color:e=>[...g_(o,a,G(.9,.2,e)),.5-.2*e]}),d),t.add(ty({u:l,v:6,round:!0,at:(t,n)=>{let r=-.52+t*(E6+1.04),i=sb(r,e*.02,.965),a=.13*Math.min(1,9*t,9*(1-t))+.01,o=n*eb;return[i[0]+w6(r)*w6(o)*a*1.3,i[1]+C6(o)*a*.7,i[2]+C6(r)*w6(o)*a*1.3]},flip:!0,color:e=>{let t=C6(e*95)>.35;return[...t?c:s,t?1:.35]}}),d)}t.add(new q().ball([0,-.35,.1],[1.15,.34,.8],{color:0xff9ae0,glow:.4}).ball([0,.02,.1],[.42,.24,.4],{cut:!0,k:.12,color:0xffd0f0}).skin({cell:.2*e})),t.both(ay({...lb,iris:8014560,pupilSize:.24,irisSize:.36,detail:16,glow:.2}),[1,0,1,0]);let d=sy(lb.at,lb.r,lb.look,7299012,.34);t.add(d,[1,0,2,0]).add(x_(d),[1,0,2,0]);for(let[e,n,r,i]of[[-1.05,-.3,.5,0xff7a5a],[-.75,-.6,.36,0xffb03a],[1.1,-.35,.42,0xff62b8]])for(let a=0;a<3;a++){let o=(a-1)*.34;t.add(ry(t=>[e+o*t*r*1.6,.68+t*r*(1-.2*T6(a-1)),n+.1*C6(t*4+a)],e=>.075*(1-e*.45),W(i),4,6,.4),tb)}return t},look:{gloss:.85,rim:0xc8a0ff},room:3}},prop:{pearl:{build:ub,half:[.46,.46,.46],model:function(e){let t=new S_,n=W(0xfff4ea),r=W(0xffc0e8),i=W(0xb8e8ff),a=(e,t,a)=>{let o=.5+.5*C6(e*5+t*7),s=g_(g_(n,r,G(.5,1,o)),i,G(.5,0,o));for(let e=0;e<3;e++)a[e]=s[e]};return t.add(new q().ball([0,0,0],.46,{color:0xfff4ea,glow:.5}).skin({cell:.13*e,paint:(e,t,n,r,i,o,s)=>a(e,t,s)})),t.add(uy([-.2,.26,.34],[-.42,.55,.72],.085,W(0xffffff),1,10)),t},look:{gloss:1,rim:0xffe8ff},room:3}}},pb=W(0xffb60a),mb=W(0xffe06a),hb=W(0xe07f00);function gb(e,t,n,r,i,a=[0,0,0,0],o=!1){let s=r*.2;o?e.add(iy(t,n,[[0,-s],[r*.72,-s],[r,-s],[r,s],[r*.72,s],[0,s]],e=>e<2||e>3?[...hb,.4]:[...pb,.45],i),a):e.add(iy(t,n,[[0,-s*.72],[r*.7,-s*.72],[r*.74,-s],[r*.93,-s],[r,-s*.6],[r,s*.6],[r*.93,s],[r*.74,s],[r*.7,s*.72],[r*.7,s*.72],[0,s*.72]],e=>e<2||e>8?[...hb,.4]:[...pb,.45],i),a),e.add(fy([t[0]+n[0]*s*.7,t[1]+n[1]*s*.7,t[2]+n[2]*s*.7],n,r*.56,s*.55,mb,.5),a)}var _b=[1,0,0,0],vb={nose:1,long:2,waves:0},yb={coin:{coin:{build:vb,half:[.4,.4,.15],model:function(e){let t=new S_,n=e>1.8;return gb(t,[0,0,0],[0,0,1],.42,n?11:18,void 0,n),t.add(fy([0,0,-.06],[0,0,-1],.235,.046,mb,.5)),t},look:{gloss:1,rim:0xffd76a},room:64}},chest:{chest:{build:{...vb,jaw:[.05,-.54]},half:[.8,.65,.6],model:function(e){let t=new S_,n=W(0xb4622a),r=W(8142104),i=W(4858384),a=e=>e%2?n:[n[0]*.8,n[1]*.78,n[2]*.75];for(let e=0;e<3;e++){let n=-.53+e*.22;t.add(X([0,n,.5],[.76,.108,.06],.035,a(e))).add(X([0,n,-.5],[.76,.108,.06],.035,a(e))),t.both(X([.72,n,0],[.06,.108,.5],.035,a(e+1)))}t.add(X([0,-.6,0],[.74,.05,.5],.03,i));for(let e of[-.72,.72])for(let n of[-.5,.5])t.add(X([e,-.31,n],[.105,.36,.105],.045,pb,.25));t.add(X([0,0,.56],[.82,.055,.04],.03,pb,.25)).both(X([.79,0,0],[.04,.055,.56],.03,pb,.25)),t.add(new q().ball([0,-.22,0],[.62,.3,.42],{color:0xffc414,glow:1}).skin({cell:.15*e}));for(let[e,n,r,i]of[[-.3,.02,.16,.5],[.12,.08,.2,-.4],[.36,0,.05,.9],[-.05,.1,-.08,.1],[-.42,-.04,-.12,-.8]])gb(t,[e,n,r],[Math.sin(i)*.6,.75,.5],.17,12);let o=(e,t,n,r,i)=>ty({u:1,v:12,flip:i,color:(e,t)=>r(t),at:(r,i)=>[t+(n-t)*r,.05+Math.sin(i*Math.PI)*e*.86,Math.cos(i*Math.PI)*e]});t.add(o(.54,-.76,.76,e=>a(Math.floor(e*5.99)),!0),_b).add(o(.47,-.74,.74,()=>[...i,.1],!1),_b);for(let e of[-.7,0,.7])t.add(o(.585,e-.1,e+.1,()=>[...pb,.25],!0),_b);for(let e of[-1,1]){t.add(ty({u:1,v:10,flip:e<0,color:r,at:(t,n)=>[e*.76,.05+Math.sin(n*Math.PI)*.47*t,Math.cos(n*Math.PI)*.54*t]}),_b);for(let n of[-.8,-.6,-.1,.1,.6,.8])t.add(ty({u:1,v:10,flip:e<0,color:hb,at:(t,r)=>[n+e*.001,.05+Math.sin(r*Math.PI)*.5*(.93+.07*t),Math.cos(r*Math.PI)*.585*(.93+.07*t)]}),_b)}return t.add(X([0,.06,.6],[.17,.17,.06],.05,mb,.4),_b).add(ly([0,.05,.65],[0,0,1],.055,.03,r,0,10),_b),t},look:{gloss:.7,rim:0xffd76a},room:5}},heart:{heart:{build:vb,half:[.5,.5,.3],model:function(e){let t=new S_,n=W(0xffd6e0),r=new q().ball([.2,.15,0],[.26,.24,.2],{both:!0,color:16722e3,turn:[0,0,-.5],glow:.5,k:.03}).limb([.17,.08,0],[.02,-.34,0],.235,.07,{both:!0,k:.1,color:16722e3,glow:.5});t.add(r.skin({cell:.066*e,paint:(e,t,n,r,i,a,o)=>{o[2]+=.12*G(.2,-.4,t)}}));for(let e of[-1,1])for(let[i,a,o]of[[-.25,.24,.07],[-.36,.12,.032]]){let s=r.touch([i*e,a,e],[i*e*.9,a*.9,0]);t.add(uy(b_(s.at,s.out,.012),s.out,o,n,.9,10))}return t},look:{gloss:1,rim:0xffa0c0},room:4}}},bb=[1.62,-.12,2.75],xb=v_([.88,.02,.48]),Sb=[1.45,-.75],Cb=(e,t,n)=>t+.42-.2*Math.sin(n*.75-.6)+Math.max(-n-1.5,0)*.06,wb={fish:m3,shark:S6,whale:{hump:{build:{nose:5.7,long:12.6,waves:.55,vertical:!0,stiff:.1,fin:Sb,eye:bb,look:xb},half:[1.9,1.75,6.4],model:function(e){let t=new S_,n=W(1781638),r=W(3499471),i=W(0xeaf6ff),a=W(0xa9c8ee),o=W(9434367),s=(e,t,o,s,c,l,u)=>{J(u,r,1),J(u,n,G(.2,1.5,t+c*.5)),Cb(e,t,o)<0&&(J(u,i,1),J(u,a,G(-1,-1.9,t)*.5))},c=new q().trunk([[5.7,.05,0,0],[4.9,.05,1.05,.62],[3.2,.05,1.7,1.3],[.8,.1,1.78,1.62],[-1.8,.15,1.12,1.2],[-4.2,.2,.42,.5],[-5.6,.2,.16,.2],[-6.1,.2,0,0]]).ball([0,-.72,2.7],[1.52,.98,2.95],{k:.5}).ball([0,.92,3.9],[.6,.35,1.3],{k:.6}).ball([0,1.45,-1.9],[.22,.42,.7],{k:.4,turn:[-.35,0,0]}).ball([1.5,.12,2.75],[.3,.32,.5],{k:.35,both:!0});t.add(c.skin({cell:[.36*e,.34*e,.42*e],paint:s,lines:[Cb]}));let l=(e,t,n)=>c.touch([e*4,t*4+0,n],[0,-.1,n]).at;for(let e=0;e<5;e++){let n=-Math.PI/2+.16+e*.24;t.both(ry(t=>l(Math.cos(n),Math.sin(n),5-e*.12-t*(4.6-e*.35)),e=>.045*Math.sin(Math.PI*(.08+e*.84)),a,9,5))}let u=Y([[0,-.2,5.62],[.62,-.26,5.25],[1.1,-.34,4.5],[1.45,-.36,3.6],[1.6,-.5,2.9],[1.62,-.72,2.5]]);t.both(ry(e=>{let t=u(e);return c.touch([t[0]*3+.01,t[1],t[2]+(1-e)*(e<.2)],[0,t[1],Math.min(t[2],4.6)]).at},e=>.06*Math.sin(Math.PI*(.12+e*.8)),n,16,6));let d=h3(7);for(let e=0;e<44;e++){let e=4.6-d()*9,n=.05+d()*1.35,r=d(),i=c.touch([Math.cos(n)*4,.1+Math.sin(n)*4,e],[0,.1,e]);i.at[1]<Cb(...i.at)+i.at[1]&&Cb(...i.at)<.12||t.both(uy(i.at,i.out,.035+r*r*.085,o,.9))}let f=W(0xf3e6cf),p=W(0xffb6a0);for(let[e,n,r,i]of[[.5,.6,5.3,1],[.2,.75,5.2,.7],[.85,.35,5.05,.8],[.6,-.9,5.2,.9],[.3,-1.1,4.9,.7]]){let a=c.touch([e*3,n*3,r+1],[0,0,r-1.2]);t.both(cy([a.at[0]-a.out[0]*.05,a.at[1]-a.out[1]*.05,a.at[2]-a.out[2]*.05],a.out,.19*i,.16*i,f,7,p))}t.both(ny({front:Y([[1.3,-.75,2.5],[2.5,-1.15,2.05],[3.7,-1.55,1.2],[4.75,-1.8,-.2]]),back:Y([[1.25,-.8,1],[2.1,-1.12,.75],[3.4,-1.5,.05],[4.65,-1.82,-.55]]),across:[.3,1,0],thick:.2,u:11,v:12,color:(e,t)=>t<.5?e>.85?i:r:i}),e=>[0,G(1.4,4.6,Math.abs(e)),0,0]),t.both(ny({front:Y([[0,.2,-5.3],[.9,.24,-5.55],[1.9,.3,-6.3],[2.55,.36,-7.2]]),back:Y([[0,.2,-6.5],[.7,.22,-6.62],[1.6,.28,-6.8],[2.5,.35,-7.35]]),across:[0,1,0],thick:.15,u:9,v:12,color:(e,t)=>t<.5?n:i})),t.both(ay({at:bb,r:.34,look:xb,white:0xf4fbff,iris:2840264,pupilSize:.25,irisSize:.38,glow:.35,detail:16}),[0,0,1,0]);let m=sy(bb,.34,xb,2772916,.38,1781638);return t.add(m,[0,0,2,0]).add(x_(m),[0,0,2,0]),t},look:{gloss:.85,rim:6281471},room:4}},boat:_4,hazard:{...x3,...d6},pet:e6,...yb,...fb},Tb=(e,t)=>!e.seas||e.seas.some(e=>t.includes(e)),Eb=1.12,e8=2.1,t8={low:8,mid:21,high:32},n8=class{group=new ws;species;near;far=null;from=t8.mid;constructor(e){this.species=e;let t=i_(e.build,{clear:!0,...e.look}),n=e.model(Eb),r=e.model(e8);this.near=new s_(n.geometry(),t,e.room),this.group.add(this.near.mesh),r.triangles>n.triangles*.9||(this.far=new s_(r.geometry(),t,e.room),this.group.add(this.far.mesh))}setTier(e){this.from=t8[e]}begin(){this.near.begin(),this.far?.begin()}put(e,t,n){(n>this.from&&this.far||this.near).put(e,t)}end(){this.near.end(),this.far?.end()}dispose(){this.near.dispose(),this.far?.dispose()}},r8=class{all=Array.from({length:96},()=>({id:-1,seen:0,fresh:!0,mood:`calm`,pose:a_(),cycle:0,yaw:0,roll:0,size:1,dizzy:!1,bump:0}));byId=new Map;now=0;nextFrame(){this.now++}clear(){this.byId.clear();for(let e of this.all)e.id=-1}of(e){let t=this.byId.get(e.id);if(!t){t=this.all[0];for(let e of this.all)e.seen<t.seen&&(t=e);this.byId.delete(t.id),t.id=e.id,t.fresh=!0,t.mood=e.mood,t.cycle=e.id*.618%1,t.yaw=e.yaw,t.roll=0,t.size=1,t.dizzy=!1,t.bump=0,Object.assign(t.pose,i8),this.byId.set(e.id,t)}return t.seen=this.now,t}find(e){return this.byId.get(e)}},i8=a_(),{sin:a8,abs:o8,atan2:s8}=Math,Q={x:0,y:0,yaw:0,pitch:0,roll:0,sx:1,sy:1,sz:1,size:1},c8=e=>e.mood===`gone`?Math.max(0,1+3*e.moodT-40*e.moodT*e.moodT):1;function l8(e,t,n){let{time:r}=n,i=e.id*1.3;Q.y=.1*a8(r*1.5+i),Q.pitch=.035*a8(r*1.2+i)-.03,Q.roll=.05*a8(r*.9+i)-a0(e.vx*.012,-.06,.06)*Math.cos(e.yaw),t.pose.spin=(t.pose.spin+n.dt*22)%(Math.PI*2),t.pose.glow=e.mood===`warn`?1.7:1}function u8(e,t,n){let{time:r}=n;e.skin===`surfboard`?Q.roll=.07*a8(r*2.3+e.id):e.skin===`beachball`?(Q.sy=1-.28*e.a,Q.sx=Q.sz=1+.14*e.a,Q.roll=.3*a8(r+e.id)):e.skin===`buoy`&&(Q.roll=-s8(e.a,e.hy*2),Q.x=e.a*.5,Q.yaw=.2*a8(r*.7+e.id)),t.pose.glow=e.mood===`warn`?1.35+.35*a8(r*8):1}function d8(e,t,n,r){let i=e.mood===`gone`||r<13&&Math.hypot(e.x-n.x,e.y-n.y)<7;t.pose.jaw=s0(t.pose.jaw,i?-1.15:-.2-.05*a8(n.time*3+e.id),i?9:4,n.dt),t.pose.glow=1+.25*a8(n.time*2.4+e.id),Q.roll=i?.03*a8(n.time*21):0}var f8=1.05;function p8(e,t,n){let{time:r,dt:i}=n,a=e.mood===`warn`,o=a?f8*K(0,.09,e.moodT)*(1-.25*K(.3,.45,e.moodT)):.1+.05*a8(r*2+e.id);t.pose.jaw=s0(t.pose.jaw,o,22,i),t.pose.glow=s0(t.pose.glow,a?1.5:.45,a?26:7,i),t.pose.lid=s0(t.pose.lid,a?.5:-.5,20,i),t.size=s0(t.size,a?1.28:1,a?24:9,i),Q.roll=.12*a8(r*1.3+e.a*1.9)+(a?.1*a8(e.moodT*28):0),Q.yaw=.18*a8(r*.9+e.a)}var m8=-1.1;function h8(e,t,n){let{time:r,dt:i}=n,a=t.pose,o=e.a<0,s=e.a>=e.b;t.roll=o?t.roll+i:0;let c=o?0:e.a/e.b,l=.03*a8(r*1.6);a.jaw=s0(a.jaw,o?.06:s?m8:-.2-.3*c+l,o?34:s?7:5,i),a.glow=s0(a.glow,o?.1:s?1.1:.5+.5*c,6,i),a.lid=s0(a.lid,o?1:-.4,14,i),a.tilt=s0(a.tilt,o?.8:-.1,10,i),a.look=.3*a8(r*.8);let u=o?.62:1;a.r=s0(a.r,u,6,i),a.g=s0(a.g,u,6,i),a.b=s0(a.b,u*1.04,6,i);let d=o?Math.exp(-t.roll*5):0;Q.y=.7*d*o8(a8(t.roll*13)),Q.sy=1-.22*d*Math.cos(t.roll*13),Q.sx=1+.1*d,Q.roll=o?.1*d*a8(t.roll*30):s?.02*a8(r*5):0}function g8(e,t,n,r){let{time:i,dt:a}=n;if(Q.x=Q.y=Q.yaw=Q.pitch=Q.roll=0,Q.sx=Q.sy=Q.sz=Q.size=1,t.fresh&&(t.pose.jaw=e.kind===`clam`?-.2:0,t.pose.lid=-.4),t.fresh=!1,t.pose.look=0,e.kind===`boat`)l8(e,t,n);else if(e.kind===`hazard`)u8(e,t,n);else if(e.kind===`coin`)Q.yaw=i*2.7-e.z*.22,Q.y=.05*a8(i*2.4-e.z*.3);else if(e.kind===`chest`)d8(e,t,n,r);else if(e.kind===`heart`){let n=o8(a8(i*2.6))**6;Q.yaw=.55*a8(i*1.4+e.id),Q.y=.12*a8(i*1.9+e.id),t.size=o0(1,1.13,n)}else e.kind===`shell`?p8(e,t,n):e.kind===`clam`&&h8(e,t,n);Q.size=t.size*c8(e)}var _8=new R,v8=new I,y8=new I,b8=new on,x8=new gi(0,0,0,`YXZ`),S8=new I,C8=new R().makeRotationY(Math.PI),w8=new R,T8=0xffb52e,E8=0xffd21a,ex=6285567,tx=0xff5a4a,nx=4,rx=[1,-1],ix=(e,t)=>t===`whale`||t===`boat`||t===`hazard`?1:t===`coin`?1-K(.4,3,e):1-K(2.2,6,e);function ax(){let e=new ws;e.name=`life`;let t=new Map,n=new r8,r=`mid`,i=null;async function a(n){let i=performance.now();for(let[a,o]of Object.entries(wb))if(a!==`pet`)for(let[s,c]of Object.entries(o)){let o=`${a}:${s}`;if(t.has(o)||!Tb(c,n))continue;let l=new n8(c);l.setTier(r),t.set(o,l),e.add(l.group),performance.now()-i<40||(await new Promise(e=>setTimeout(e)),i=performance.now())}}function o(e){let n=t.get(`${e.kind}:${e.kind===`shell`?`tone${e.a&3}`:e.kind===`hazard`&&e.skin===`ridge`&&e.hz<nx?`rock`:e.skin}`);return n||e.kind===`hazard`?n:t.get(`${e.kind}:${Object.keys(wb[e.kind]??{})[0]}`)}function s(e,t,n,r,i,a){w0(e,t,r);let o=(e.skin===`puff`?.9:e.hz)/n.species.half[2]*t.size*ix(i,e.kind);v8.set(e.x+e.vx*r.lead+g0.x,e.y+e.vy*r.lead+g0.y,i+g0.z),x8.set(e.pitch+g0.pitch,e.yaw+g0.yaw,t.roll),_8.compose(v8,b8.setFromEuler(x8),y8.setScalar(o)),n.put(_8,t.pose,a-e.hz),c(e,t,n.species,r,o)}function c(e,t,n,r,i){let a=H.gloom.value,{eye:o}=n.build;if(e.kind===`shark`&&o){let n=e.mood===`warn`||e.mood===`attack`||e.mood===`angry`,r=(.1+.42*a)*(n?1.25:1)*Math.min(1,t.pose.glow);for(let e of rx)S8.set(o[0]*e,o[1],o[2]+.1).applyMatrix4(_8),wg.add(S8.x,S8.y,S8.z,(n?.46:.4)*i,E8,r)}if(e.mood===`angry`&&wg.add(v8.x,v8.y,v8.z,1.5*e.hz,0xff3418,.5+.2*Math.sin(r.time*14)),e.kind===`fish`&&n.lamp){S8.set(...n.lamp).applyMatrix4(_8);let t=e.a>.5&&e.mood!==`trapped`,i=.5+.5*Math.sin(r.time*4.4+e.id),o=t?.42+.58*i*i:.55+.1*i;wg.add(S8.x,S8.y,S8.z,t?1+.4*i:1.15,t?T8:ex,o*(.35+.65*a)),t&&wg.add(S8.x,S8.y,S8.z,.26,0xfff0c0,.8)}}function l(e,t,n,r,i,a){g8(e,t,r,a);let{half:o}=n.species,s=Q.size*ix(i,e.kind),c=e.x+e.vx*r.lead+Q.x,l=e.y+e.vy*r.lead+Q.y;if(e.skin===`sandbank`)return d(e,t,n,i,a);if(x8.set(e.pitch+Q.pitch,e.yaw+Q.yaw,Q.roll),y8.set(e.hx/o[0]*Q.sx*s,e.hy/o[1]*Q.sy*s,e.hz/o[2]*Q.sz*s),_8.compose(v8.set(c,l,i),b8.setFromEuler(x8),y8),e.skin===`beachball`&&_8.makeScale(y8.x,y8.y,y8.z).multiply(w8.makeRotationFromEuler(x8)).setPosition(v8),n.put(_8,t.pose,a-e.hz),s<=.05)return;let f=H.gloom.value,p=.8+.2*Math.sin(r.time*2+e.id);e.kind===`coin`?f>.2&&wg.add(c,l,i,.62,T8,.3*f):e.kind===`chest`?wg.add(c,l+.35,i+.2,1.5+Math.max(0,-t.pose.jaw)*.7,T8,.24+.42*f-.2*(t.pose.jaw+.2)):e.kind===`heart`?wg.add(c,l,i,1.3,0xff5a80,(.25+.35*f)*p):e.kind===`shell`?wg.add(c,l,i+.3,1+t.pose.glow*.9,ox[e.a&3],.06+.24*t.pose.glow):e.kind===`clam`?wg.add(c,l+.5,i+.6,2+1.4*t.pose.glow,e.a>=e.b?T8:9075455,e.a<0?0:.1+.1*t.pose.glow):n.species.lamp&&(S8.set(...n.species.lamp).applyMatrix4(_8),wg.add(S8.x,S8.y,S8.z,1.1,e.kind===`boat`?0xfff0c0:tx,(.2+.5*f)*p)),e.kind===`clam`&&e.a>=e.b&&!t.dizzy&&u(e,t,r,c,l,i,a)}function u(e,n,r,i,a,o,s){let c=K(.2,1,-n.pose.jaw);_8.makeScale(c,c,c).setPosition(i,a+.2+.75*c+.08*Math.sin(r.time*3),o+.35),t.get(`prop:pearl`)?.put(_8,n.pose,s),wg.add(i,a+.95,o,1.5,0xfff2d8,.22*c)}function d(e,t,n,r,i){let{half:a}=n.species;for(let o of rx)_8.makeScale(1,e.hy/a[1],e.hz/a[2]),o<0&&_8.premultiply(C8),w8.makeTranslation(e.a+o*e.b,e.y,r),n.put(_8.premultiply(w8),t.pose,i-e.hz),wg.add(e.a+o*(e.b+.4),e.y+3.2,r+e.hz,1.1,T8,.25+.45*H.gloom.value)}function f(e,t,r,i){for(let a of e.swim.things)if(a.kind===t&&Math.hypot(a.x-r,a.y-i)<1.5)return n.find(a.id)}return{group:e,isDizzy:e=>n.find(e)?.dizzy??!1,prepare:e=>a(e.themes),event(e,t){if(e.type===`clever`&&e.trick===`bait`){let n=f(t,`shark`,e.x,e.y);n&&(n.dizzy=!0)}if(e.type===`chest`){let n=f(t,`clam`,e.x,e.y);n&&(n.dizzy=!0)}if(e.type===`bounce`){for(let r of t.swim.things)if((r.kind===`shark`||r.kind===`fish`)&&Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z)<r.hz+1){let e=n.find(r.id);e&&(e.bump=1)}}},update(e){i!==e.swim&&(n.clear(),i=e.swim),n.nextFrame();for(let e of t.values())e.begin();for(let t of e.swim.things){let r=o(t);if(!r)continue;let i=e.z-t.z-t.vz*e.lead,a=-i;if(a>80+t.hz)continue;let c=n.of(t);t.kind===`fish`||t.kind===`shark`||t.kind===`whale`?s(t,c,r,e,i,a):l(t,c,r,e,i,a)}for(let e of t.values())e.end()},setTier(e){r=e;for(let n of t.values())n.setTier(e)},dispose(){for(let e of t.values())e.dispose();t.clear()}}}var ox=[0xff5a6e,0xffc21a,4188314,5941503],sx={turtle:.62,dolphin:.85,puffer:.5},cx=new R,lx=new I,ux=new I,dx=new on,fx=new gi(0,0,0,`YXZ`);function px(e){let t=new ws;t.name=`pets`;let n=new Map,r=a_(),i=0,a=0,o=0,s=0,c=0,l=0;function u(e){let r=n.get(e);if(!r){let i=e6[e];r=new s_(i.model(1).geometry(),i_(i.build,{gloss:.8,...i.look}),1),n.set(e,r),t.add(r.mesh)}return r}return{group:t,prepare(e){e.pet&&u(e.pet),s=0},event(e){e.type===`saved`&&(s=1)},update(e){for(let e of n.values())e.begin();let{pet:t}=e.swim,{dt:l,time:f}=e;if(t){let n=e.show?.type===`shop`,p=t.busy>0;i=s0(i,t.vx??0,8,l),a=s0(a,t.vy??0,8,l),o+=l*(t.id===`turtle`?.7:1.5)*(p?2.4:1)*(n?.6:1),c=s0(c,p&&t.id===`dolphin`?Math.PI*2:0,p?7:99,l),s=Math.max(0,s-l/1.6),r.phase=o,r.wave=t.id===`turtle`?.03:.075,r.flap=t.id===`turtle`?.15+.55*Math.sin(o*6.28):.3*Math.sin(f*7),r.lid=t.busy<0&&s===0?.3:-.6+1.2*Math.max(0,Math.sin(f*.9)-.96)*25,r.jaw=p?.5:.08,r.puff=s0(r.puff,t.id===`puffer`?s>.2?1:t.busy<0?0:.14+.05*Math.sin(f*2):0,s>.2?24:5,l),r.turn=a0(-i*.02,-.14,.14);let m=t.x+(t.vx??0)*e.lead,h=t.y+(t.vy??0)*e.lead+.06*Math.sin(f*2.3),g=e.z-t.z-(t.vz??0)*e.lead;fx.set(a0(a*.07,-.6,.6),Math.PI+(n?f*.7:a0(-i*.06,-.6,.6)),a0(i*.07,-.6,.6)+c);let _=sx[t.id]/e6[t.id].half[2];cx.compose(lx.set(m,h,g),dx.setFromEuler(fx),ux.setScalar(_)),u(t.id).put(cx,r),d(t.id,p,m,h,e.z-g,l)}for(let e of n.values())e.end()},setTier(){},dispose(){for(let e of n.values())e.dispose();n.clear()}};function d(t,n,r,i,a,o){if(l-=o,!(!n||l>0)){if(l=.16,t===`turtle`){let t=e.crumbs.add(U.ring,r,i,a+1,.4,1.5,.3,e1,.8);t.light=.7,t.vz=11}else{let n=e.crumbs.add(U.bubble,r,i,a,.7,.05,.12,t===`dolphin`?T_:E_);n.vz=7,n.lift=2}}}}var mx=()=>({crumbs:new d_(420),limbs:[new I,new I,new I,new I],pull:[0,0]}),hx=new I,gx=new R,_x=class{joints;matrices;world;constructor(e){this.joints=e.map(([e,t])=>({parent:e,at:new I(...t),turn:new on,move:new I,size:new I(1,1,1)})),this.matrices=e.map(()=>new R),this.world=e.map(()=>new R)}solve(){for(let e=0;e<this.joints.length;e++){let t=this.joints[e],n=t.parent<0?null:this.joints[t.parent];hx.copy(t.at).add(t.move),n&&hx.sub(n.at),gx.compose(hx,t.turn,t.size),n?this.world[e].multiplyMatrices(this.world[t.parent],gx):this.world[e].copy(gx),this.matrices[e].copy(this.world[e]).multiply(gx.makeTranslation(-t.at.x,-t.at.y,-t.at.z))}}place(e,t){return t.applyMatrix4(this.matrices[e])}},vx={hips:0,chest:1,head:2,hairA:3,hairB:4,armL:5,foreL:6,handL:7,armR:8,foreR:9,handR:10,thighL:11,shinL:12,footL:13,tipL:14,thighR:15,shinR:16,footR:17,tipR:18},yx={x:.165,y:.42,upper:.255,fore:.225},bx=e=>e>=5&&e<=7?e+3:e>=8&&e<=10?e-3:e>=11&&e<=14?e+4:e>=15?e-4:e===3?4:e===4?3:e;function xx(e){let{x:t,y:n,upper:r,fore:i}=yx,a=e=>[[e*t,n,0],[e*(t+r),n,0],[e*(t+r+i),n,0]],o=e=>[[e*.085,-.04,0],[e*.095,-.36,.01],[e*.1,-.68,0],[e*.1,-.95,0]],[s,c,l]=a(1),[u,d,f]=a(-1),[p,m,h,g]=o(1),[_,v,y,b]=o(-1);return new _x([[-1,[0,0,0]],[0,[0,.17,0]],[1,[0,.52,0]],[2,e.a],[e.back?0:e.chain?3:2,e.b],[1,s],[5,c],[6,l],[1,u],[8,d],[9,f],[0,p],[11,m],[12,h],[13,g],[0,_],[15,v],[16,y],[17,b]])}var Sx=(e,t,n,r,i)=>{let a=Math.abs((Math.atan2(e,t)/(Math.PI*2)*n+100.5)%1-.5)*2;return Math.hypot(e,t)-i*(1-r*(1-a))},Cx=(e,t,n,r,i,a,o)=>{let s=i-n,c=a-r,l=Math.min(Math.max(((e-n)*s+(t-r)*c)/(s*s+c*c),0),1);return Math.hypot(e-n-s*l,t-r-c*l)-o},wx={star:(e,t)=>Sx(e,t,5,.52,1.05),sun:(e,t)=>{let n=Math.hypot(e,t);return Math.min(n-.52,Math.max(Sx(e,t,8,.45,1.1),.68-n))},heart:(e,t)=>{let n=Math.abs(e)*1.05,r=t*1.05+.15-.62*Math.sqrt(Math.max(n,.001));return Math.hypot(n,r)-.82},bolt:(e,t)=>Math.min(Cx(e,t,.35,.95,-.28,.05,.21),Cx(e,t,-.25,.06,.28,-.02,.17),Cx(e,t,.28,0,-.32,-.98,.17)),drop:(e,t)=>t>0?Math.abs(e)-.62*Math.max(1-t,0)**.8:Math.hypot(e,t)-.62,wave:(e,t)=>Math.min(Math.max(Math.hypot(e+.05,t-.05)-.78,.46-Math.hypot(e-.2,t+.02),-t-.5),Math.max(Math.abs(t+.62-.12*Math.sin(e*5))-.17,Math.abs(e)-1))};function Tx(e,t,n){let r=ty({u:15,v:15,color:n,flip:!0,at:(t,n)=>e(t*2.3-1.15,n*2.3-1.15)}),i=Tv({...r,pos:r.pos.map((e,t)=>{let n=Math.floor(t/3),r=Math.floor(n/16)/15,i=n%16/15;return t%3==0?r*2.3-1.15:t%3==1?i*2.3-1.15:0})},[(e,n)=>t(e,n)],(e,n,r,i,a,o,s)=>{s[0]=+(t(e,n)<0)}),a=[];for(let e=0;e<i.idx.length;e+=3)i.col[i.idx[e]*3]+i.col[i.idx[e+1]*3]+i.col[i.idx[e+2]*3]>1.5&&a.push(i.idx[e],i.idx[e+1],i.idx[e+2]);let o=[],s=[];for(let t=0;t<i.pos.length;t+=3)o.push(...e(i.pos[t],i.pos[t+1])),s.push(...n);return{pos:o,nor:i.nor,col:s,glow:i.glow.map(()=>.25),idx:a}}var{head:Ex,hairA:e5,hairB:t5}=vx;function n5(e,t=1,n=.6){e.ball([0,.725,-.018],[.186*t,.182*t,.186*t],{bone:Ex}).ball([0,n+.04,-.075],[.15,.1,.11],{bone:Ex,k:.06}).ball([0,.625,.17],[.16,.135,.15],{cut:!0,k:.035})}var r5=(e,t,n,...r)=>e.chain(r,{bone:t,k:.028,both:n,bone2:t===e5?t5:t}),i5={tousled:{a:[0,.86,-.04],b:[0,.7,-.17],build(e){n5(e,1,.61),r5(e,Ex,!1,[-.02,.88,.05,.05],[.05,.89,.14,.045],[.1,.83,.2,.012]),r5(e,Ex,!1,[-.07,.87,.06,.05],[-.06,.875,.15,.042],[-.02,.82,.21,.012]),r5(e,Ex,!1,[-.11,.84,.05,.045],[-.15,.82,.12,.036],[-.14,.75,.17,.01]),r5(e,Ex,!1,[.11,.85,.03,.045],[.17,.82,.08,.036],[.18,.74,.12,.01]),r5(e,e5,!1,[0,.89,-.03,.055],[.02,.955,-.08,.04],[0,.985,-.17,.01]),r5(e,e5,!1,[.07,.87,-.04,.05],[.12,.92,-.09,.036],[.15,.92,-.18,.01]),r5(e,e5,!1,[-.07,.87,-.05,.05],[-.12,.91,-.11,.036],[-.13,.9,-.2,.01]),r5(e,t5,!1,[0,.79,-.15,.06],[.03,.76,-.24,.04],[.02,.68,-.28,.01]);for(let t of[-1,1])r5(e,t5,!1,[t*.09,.78,-.14,.055],[t*.15,.73,-.2,.038],[t*.17,.64,-.22,.01]),r5(e,t5,!1,[t*.05,.66,-.15,.05],[t*.07,.59,-.19,.034],[t*.1,.52,-.19,.01]),r5(e,Ex,!1,[t*.16,.74,-.03,.04],[t*.19,.68,0,.03],[t*.185,.61,.02,.008])}},ponytail:{a:[0,.8,-.19],b:[0,.6,-.33],chain:!0,build(e,t){n5(e,1,.64),r5(e,Ex,!1,[.03,.88,.06,.045],[-.07,.855,.14,.04],[-.155,.76,.14,.012]),r5(e,Ex,!1,[.05,.88,.06,.045],[.11,.84,.12,.036],[.165,.75,.11,.012]);for(let t of[-.09,0,.09])r5(e,Ex,!1,[t*1.1,.88,.02,.04],[t*1.1,.87,-.09,.045],[t*.3,.81,-.18,.03]);e.ring([0,.8,-.2],.043,.026,{bone:e5,color:t.tie,edge:.04,k:.006,turn:[.5,0,0]}),e.chain([[0,.8,-.22,.045],[0,.77,-.3,.075],[0,.68,-.35,.078]],{bone:e5,k:.02,color:t.hairColor,edge:.05}),e.chain([[0,.66,-.355,.077],[0,.52,-.36,.07],[.01,.4,-.34,.045],[.03,.3,-.3,.008]],{bone:t5,k:.04,color:t.hairColor}),e.chain([[.03,.66,-.37,.05],[.06,.5,-.38,.04],[.08,.4,-.36,.008]],{bone:t5,k:.02})}},puffs:{a:[.13,.85,-.05],b:[-.13,.85,-.05],build(e,t){n5(e,.985,.62),e.ring([.12,.845,-.045],.05,.022,{both:!0,bone:e5,bone2:t5,color:t.tie,edge:.04,k:.006,turn:[Math.PI/2-.1,.75,0]});let n=[.2,.93,-.065];e.ball(n,.115,{both:!0,bone:e5,bone2:t5,color:t.hairColor,edge:.05,k:.01});for(let t=0;t<17;t++){let r=1-(t+.5)/17*2,i=Math.sqrt(1-r*r),a=t*2.39996;e.ball([n[0]+i*Math.cos(a)*.098,n[1]+r*.098,n[2]+i*Math.sin(a)*.098],.044,{both:!0,bone:e5,bone2:t5,k:.014})}for(let t of[-.12,-.06,0,.06,.12])r5(e,Ex,!1,[t,.84,.12,.022],[t*1.05,.895,.02,.026],[t*1.1,.87,-.1,.026],[t,.76,-.185,.02])}},braids:{a:[.165,.64,-.06],b:[-.165,.64,-.06],build(e,t){n5(e,1,.63);for(let t of[-1,1])r5(e,Ex,!1,[t*.015,.89,.06,.04],[t*.1,.85,.12,.042],[t*.17,.74,.1,.03],[t*.175,.65,0,.03]),r5(e,Ex,!1,[t*.02,.895,-.02,.045],[t*.12,.85,-.05,.05],[t*.18,.74,-.06,.04],[t*.17,.65,-.06,.035]),r5(e,Ex,!1,[t*.02,.86,-.1,.045],[t*.1,.78,-.15,.05],[t*.15,.68,-.12,.04]);[[.178,.62,-.065,.047],[.2,.56,-.075,.05],[.205,.495,-.085,.05],[.215,.43,-.09,.047],[.22,.37,-.095,.042]].forEach(([t,n,r,i],a)=>e.ball([t,n,r],[i,i*.95,i],{both:!0,bone:e5,bone2:t5,k:.008,turn:[0,0,a%2?.5:-.5]})),e.ring([.222,.325,-.097],.022,.02,{both:!0,bone:e5,bone2:t5,color:t.tie,edge:.05,k:.004,turn:[Math.PI/2,0,0]}),e.chain([[.223,.31,-.098,.022],[.23,.27,-.1,.035],[.235,.215,-.105,.006]],{both:!0,bone:e5,bone2:t5,k:.008,color:t.hairColor,edge:.05})}},bob:{a:[0,.68,-.13],b:[0,.68,0],build(e){n5(e,1.04,.62);for(let t=-2;t<=2;t++)r5(e,Ex,!1,[t*.045,.885,.05,.045],[t*.056,.86,.15,.036],[t*.058,.79,.182-Math.abs(t)*.008,.027]);for(let t of[-1,1])r5(e,t5,!1,[t*.165,.8,.03,.05],[t*.195,.69,.04,.048],[t*.185,.575,.06,.028],[t*.165,.555,.075,.012]);for(let t=0;t<7;t++){let n=Math.PI+.25+t/6*(Math.PI-.5),r=Math.cos(n),i=Math.sin(n);r5(e,e5,!1,[r*.15,.8,i*.15-.02,.05],[r*.195,.68,i*.19-.02,.052],[r*.185,.565,i*.18-.015,.03],[r*.16,.545,i*.155-.01,.014])}}},curls:{a:[0,.88,.02],b:[0,.74,-.17],build(e){n5(e,.98,.64);let t=(t,n,r,i,a,o)=>e.ring([n,r,i],a,a*.62,{bone:t,k:.016,turn:[o,o*1.7,o*.6]});for(let[e,n,r,i,a]of[[-.09,.9,.1,.047,.4],[0,.93,.11,.055,1.1],[.09,.905,.09,.048,2],[-.05,.95,.03,.055,2.6],[.055,.955,.02,.055,.8]])t(e5,e,n,r,i,a);for(let[e,n,r,i,a]of[[-.13,.86,0,.047,1.6],[.135,.86,-.01,.047,.3],[0,.925,-.07,.052,1.9],[-.09,.89,-.09,.048,.9],[.09,.885,-.1,.048,2.4]])t(Ex,e,n,r,i,a);for(let[e,n,r,i,a]of[[0,.83,-.17,.05,.5],[-.11,.79,-.15,.046,2.1],[.11,.78,-.155,.046,1.3],[-.05,.72,-.185,.045,1],[.055,.7,-.185,.045,2.7],[-.13,.69,-.12,.04,.2],[.13,.68,-.12,.04,1.8]])t(t5,e,n,r,i,a)}}},a5=e=>i5[e];function o5(e,t){let n=new q;i5[e.hair].build(n,e);let r=W(e.hairColor),i=W(e.hairLight),a=e.tie===void 0?null:W(e.tie);return n.skin({cell:.03*t,paint:(e,t,n,o,s,c,l)=>{if(a&&Math.abs(l[0]-a[0])+Math.abs(l[1]-a[1])+Math.abs(l[2]-a[2])<.25)return;l[0]=r[0],l[1]=r[1],l[2]=r[2];let u=Math.sin(Math.atan2(e,n+.02)*17+t*14)*.5+.5;J(l,i,G(.1,.95,u)*G(-.5,.9,s)*.6)},soft:.02})}var s5=(e,t,n)=>e.add(o5(t,n)),{chest:c5,hips:l5,head:u5,armL:d5,foreL:f5,handL:p5,armR:m5,foreR:h5,thighL:g5,shinL:_5,footL:v5,thighR:y5,shinR:b5,footR:x5}=vx,S5=yx.y,C5=yx.x+yx.upper,w5=C5+yx.fore;function T5(e,t,n,r=1){let i=new q().ball([w5+.045,S5,0],[.052,.024,.043],{color:t}).limb([w5-.03,S5,0],[w5+.02,S5,0],.034,.03,{k:.02});for(let e=0;e<4;e++){let t=(e-1.5)*.0225,n=.054-Math.abs(e-1.6)*.007;i.limb([w5+.075,S5,t],[w5+.08+n,S5-.008,t*1.35],.0145*r,.0115*r,{k:.007})}i.limb([w5+.025,S5,.032],[w5+.066,S5-.012,.072],.016*r,.012*r,{k:.012});let a=i.skin({cell:.0185*Math.min(n,1.2)});e.add(a,p5).add(x_(a),bx(p5))}function E5(e,t,n){let r=t.girth,i={both:!0,k:.03,color:t.skin},a=new q().limb([0,.42,0],[0,.57,.01],.06*r,.058,{bone:c5,color:t.skin});t.sleeve<2&&a.limb([.1,S5-.005,0],[C5,S5,0],.062*r,.045*r,{...i,bone:d5,bone2:m5}),a.limb([t.sleeve<2?C5:w5-.05,S5,0],[w5,S5,0],t.sleeve<2?.047*r:.034,.034,{...i,bone:f5,bone2:h5}),t.legs<2&&a.limb([.085,-.06,0],[.095,-.36,.01],.088*r,.058*r,{...i,bone:g5,bone2:y5}).limb([.095,-.36,.01],[.1,-.68,0],.057*r,.038,{...i,bone:_5,bone2:b5}).ball([.097,-.47,-.018],[.052*r,.09,.05*r],{...i,bone:_5,bone2:b5}),a.limb([.1,-.64,0],[.1,-.76,.012],.038,.036,{...i,bone:v5,bone2:x5}),e.add(a.skin({cell:.04*n,soft:.022})),T5(e,t.skin,n)}function e7(e,t,n){let r=t.girth,i=W(t.shirt),a=W(t.panel),o=W(t.trim),s=W(t.badgeColor),c=W(t.shorts),l=W(t.stripe),u=t.legs===0||t.legs===2,d=new q().ball([0,.33,-.002],[.162*r,.15,.112*r],{bone:c5}).ball([0,.13,.008],[.138*r,.17,.106*r],{bone:c5,k:.12}).ball([0,-.01,0],[.148*r,.075,.112*r],{bone:l5,k:.1}).limb([0,.415,-.004],[.13,.42,0],.075*r,.066*r,{bone:c5,both:!0,k:.05});t.sleeve===0&&d.limb([.13,.37,0],[.165,.47,0],.045*r,.036*r,{bone:c5,both:!0,k:.05}),t.sleeve>0&&d.limb([yx.x-.02,S5,0],[t.sleeve===1?.31:C5,S5,0],.072*r,(t.sleeve===1?.069:.056)*r,{bone:d5,bone2:m5,both:!0,k:.04}),t.sleeve===1&&d.ring([.315,S5,0],.058*r,.013,{both:!0,bone:d5,bone2:m5,k:.012,turn:[0,Math.PI/2,0]}),t.sleeve===2&&d.limb([C5,S5,0],[w5-.04,S5,0],.056*r,.043,{bone:f5,bone2:h5,both:!0,k:.02}),u||d.ring([0,.005,0],.138*r,.014,{bone:l5,k:.014,turn:[Math.PI/2,0,0],flat:[1,.76]}),d.ring([0,.487,0],.056,.014,{bone:c5,k:.014,turn:[Math.PI/2-.12,0,0]});let f=(e,t,n)=>Math.abs(e)-(.118-.05*Math.sin(Math.min(Math.max(t,0),.42)*7.2))*r,p=(e,t,n)=>.032-Math.max(Math.abs(Math.hypot(e,n)-.052),Math.abs(t-.487)),m=e=>Math.abs(e)-(t.sleeve===1?.302:w5-.075),h=(e,t)=>.024-t,g=e=>Math.abs(e)-.188,_=[f,p];t.sleeve&&_.push(m,g),u||_.push(h),e.add(d.skin({cell:.041*n,soft:.03,paint:(e,n,r,s,c,l,d)=>{J(d,i,1),f(e,n,r)>0&&(!t.sleeve||g(e,n,r)<0)&&J(d,a,1),(p(e,n,r)>0||t.sleeve&&m(e,n,r)>0||!u&&h(e,n,r)>0)&&J(d,o,1)},lines:_})),e.add(Tx((e,t)=>{let n=d.touch([e*.1,.27+t*.1,-.5],[e*.09,.27+t*.1,0]);return b_(n.at,n.out,.005)},wx[t.badge],s),c5);let v=new q().ball([0,-.035,0],[.152*r,.088,.116*r],{bone:l5}),y={both:!0,bone:g5,bone2:y5,k:.04};t.legs===0&&v.ball([.082,-.07,0],[.088*r,.055,.1*r],{...y,k:.05}),t.legs===1&&v.limb([.084,-.06,0],[.1,-.215,.006],.1*r,.094*r,y).ring([.1,-.222,.006],.082*r,.014,{...y,k:.012,turn:[Math.PI/2,0,0]}),t.legs===2&&v.limb([.085,-.06,0],[.095,-.36,.01],.097*r,.067*r,y).limb([.095,-.36,.01],[.1,-.62,0],.067*r,.05,{...y,bone:_5,bone2:b5}).ball([.097,-.47,-.02],[.058*r,.09,.056*r],{...y,bone:_5,bone2:b5});let b=t.legs===1?-.203:t.legs===2?-.6:-.098,x=(e,t,n)=>Math.abs(e)>.09?Math.abs(n+.004)-.02:.05,S=(e,n)=>t.legs?n-b:1;e.add(v.skin({cell:.043*n,soft:.03,lines:[x,S],paint:(e,t,n,r,i,a,o)=>{J(o,c,1),(x(e,t,n)<0||S(e,t,n)<0)&&J(o,l,1)}}))}function t7(e,t,n){let r=[.062,.688,.128];e.add(ay({at:r,r:.05,look:[.1,.02,1],iris:t.eyes,pupilSize:.2,irisSize:.32,detail:14}),u5),e.add(ay({at:[-r[0],r[1],r[2]],r:.05,look:[-.1,.02,1],iris:t.eyes,pupilSize:.2,irisSize:.32,detail:14}),u5);let i=(e,t,r,i=0)=>ry(t=>{let r=n(...e(t));return[r.at[0],r.at[1],r.at[2]+i]},e=>t*Math.sqrt(Math.sin(Math.PI*(.06+e*.88))),W(r),9,6);e.add(i(e=>[(e-.5)*.085,.592+.03*((e-.5)*2)**2],.0085,t.lip??9054768),u5);for(let n of[-1,1])e.add(i(e=>[n*(.03+e*.065),.752+.012*Math.sin(e*Math.PI)],.01,t.brow,.004),u5);if(t.freckles)for(let[t,r]of[[.075,.645],[.098,.652],[.086,.632]])for(let i of[-1,1]){let a=n(i*t,r);e.add(uy(a.at,a.out,.0055,W(0xc87848),0,5),u5)}if(t.goggles!==void 0){let r=W(t.goggles),i=W(2240590);for(let t of[-1,1]){let i=n(t*.06,.8),a=[i.at[0]*1.06,i.at[1]+.012,i.at[2]+.022],o=[t*.25,.42,.9];e.add(dy(a,o,.042,.014,r,14,7,1),u5).add(uy(a,o,.042,W(0xbdf4ff),.35,12),u5)}e.add(ry(Y([[-.03,.835,.185],[0,.838,.19],[.03,.835,.185]]),()=>.012,i,3,6),u5),e.add(dy([0,.785,-.014],[0,.94,-.3],.182,.021,r,26,6),u5)}}function n7(e,t,n){let r=W(t.blush),i=new q().ball([0,.705,0],[.165,.172,.165],{color:t.skin}).ball([0,.632,.03],[.125,.098,.12],{k:.09}).ball([.07,.638,.082],.05,{k:.06,both:!0}).ball([.168,.685,-.012],[.022,.042,.032],{k:.012,both:!0}).ball([0,.655,.158],[.024,.02,.026],{k:.02});return e.add(i.skin({cell:.038*n,paint:(e,t,n,i,a,o,s)=>J(s,r,G(.045,.012,Math.hypot(Math.abs(e)-.092,t-.64,n-.12))*.65)}),u5),(e,t)=>i.touch([e,t,.5],[e*.8,t,0])}var{chest:r7,footL:i7,tipL:a7,handR:o7,foreR:s7}=vx;function c7(e,t,n,r){let i=[.27,.36,.43,.5][t],a=[.082,.1,.115,.13][t],o=W(n),s=[o[0]*.45,o[1]*.45,o[2]*.5],c=W(t===3?0xff9a3c:8257520),l=.1,u=new q().limb([l,-.69,0],[l,-.8,.012],.056,.052,{color:n}).ball([l,-.83,.008],[.06,.05,.036],{k:.04}).ring([l,-.672,0],.046,.013,{k:.008,turn:[Math.PI/2,0,0]}),d=(e,n)=>{let r=n*Math.PI*2,o=Math.cos(r),s=Math.sin(r),c=a*(.52+.48*Math.sin(Math.min(e*1.25,1)*Math.PI*.5))*Math.sqrt(Math.max(1-e**12,0)),u=t>=2?.13*e**3*Math.max(1-Math.abs(o)*1.6,0):0,d=(.0095+.0125*Math.abs(o)**6)*(1-e*.45);return[l+o*c,-.78-(i+.04)*e+u,s*d+.01]},f=e=>Math.abs(Math.cos(e*Math.PI*2))>.86,p=ty({u:12,v:22,round:!0,color:(e,n)=>{if(f(n))return t>=2?[...c,.9]:[...s,0];let r=Math.abs(Math.cos(n*Math.PI*2));return[...r>.35&&r<.55?g_(o,s,.5):g_(o,[1,1,1],e*.25),0]},at:d}),m=e=>({...e,bone:e.pos.flatMap((t,n)=>{if(n%3)return[];let r=Math.min(Math.max((-e.pos[n+1]-.82)/(i*.75),0),1);return[i7,a7,0,0,1-r,r,0,0]})}),h=[m(u.skin({cell:.03*Math.min(r,1.2)})),m(p)];for(let t of h)e.add(t).add(x_(t,bx));if(t===3)for(let t of[-1,1])e.add(iy([t*l,-.73,-.075],[0,-1,0],[[.02,-.07],[.034,-.04],[.034,.03],[.026,.05],[.026,.05],[0,.03]],e=>e>3?[...c,1]:[...W(0xe8eef8),0],10),t>0?i7:bx(i7))}function l7(e,t){let n=-(yx.x+yx.upper+yx.fore),r=yx.y,i=W(2279648),a=W(0xf6fbff),o=W(0xffc414),s=[...W(0x9ff4ff),.8],c=W(2767454);if(t===0){e.add(dy([n+.028,r,0],[1,0,0],.042,.012,o,14,6),s7);return}let l=1+(t-1)*.14,u=.062*l;if(e.add(dy([n+.045,r,0],[1,0,0],.045,.016,c,14,6),s7).add(dy([n+.13,r,0],[1,0,0],.052,.014,c,14,6),s7),e.add(iy([n+.16,r+u,0],[-1,0,0],[[0,-.02],[.03*l,-.01],[.042*l,.03],[.042*l,.14],[.042*l,.14],[.034*l,.16],[.05*l,.21],[.05*l,.21],[.036*l,.212],[0,.17]],e=>e<4?a:e<7?i:s,14),s7),e.add(dy([n-.05,r+u,0],[1,0,0],.044*l,.011,o,14,6),s7),e.add(uy([n+.09,r+u+.042*l,0],[0,1,0],.018,W(8257520),.9,8),s7),t===1)return;let d=t===2?[0]:[-.062,.062];for(let n of d){let r=t===2?.062:.054;e.add(iy([n,.12,-.165],[0,1,0],[[0,-.02],[r*.7,-.01],[r,.03],[r,.06],[r,.06],[r,.2],[r,.2],[r,.23],[r*.7,.275],[r*.3,.29],[r*.3,.32],[0,.325]],e=>e<4||e>5?e>8?o:a:s,14),r7);for(let[t,i,o]of[[.02,.1,.013],[-.018,.15,.017],[.012,.17,.01]])e.add(ly([n+t,.12+i,-.165-r*.93],[t*4,0,-1],o,.008,a,.7,8),r7)}e.add(X([0,.27,-.115],[.075,.03,.025],.015,c),r7),e.add(ry(e=>[-.05-e*.1,.42+Math.sin(e*Math.PI)*.035,-.16+e*.09],()=>.013,i,7,6),r7)}var u7=Math.PI*2,{sin:d7,cos:f7,max:p7,min:m7,abs:h7,PI:g7}=Math,_7=(e,t,n)=>{let r=m7(p7((n-e)/(t-e),0),1);return r*r*(3-2*r)},v7=()=>({out:0,ahead:0,back:0,elbowOut:1,elbowAhead:0,elbowBack:0}),y7=()=>({hip:0,knee:0,foot:0,tip:0,spread:0}),b7=()=>({trunk:{lean:0,roll:0,chest:0,chestTwist:0,chestSide:0,nod:0,look:0,tilt:0,rise:0},left:v7(),right:v7(),legL:y7(),legR:y7()}),x7=[`trunk`,`left`,`right`,`legL`,`legR`],S7=x7.map(e=>Object.keys(b7()[e]));function C7(e,t,n){for(let r=0;r<x7.length;r++){let i=e[x7[r]],a=t[x7[r]],o=S7[r];for(let e=0;e<o.length;e++)i[o[e]]+=(a[o[e]]-i[o[e]])*n}}function w7(e,t,n,r,i=1,a=0,o=0){e.out=t,e.ahead=n,e.back=r,e.elbowOut=i,e.elbowAhead=a,e.elbowBack=o}function T7(e,t,n,r,i,a){e.hip=t,e.knee=n,e.foot=r,e.tip=i,e.spread=a}function E7(e,t,n,r,i,a=0){e.lean=t,e.roll=n,e.chest=r,e.nod=i,e.rise=a,e.chestTwist=e.chestSide=e.look=e.tilt=0}var e9=[[0,0,.46,.03],[.14,.02,.42,-.14],[.32,.03,.06,-.36],[.5,.05,-.3,-.16],[.6,.12,-.32,.08],[.72,.24,-.08,.26],[.86,.14,.26,.24]];function t9(e,t){let n=e9.length,r=n-1;for(;e9[r][0]>e;)r--;let i=e9[(r+n-1)%n],a=e9[r],o=e9[(r+1)%n],s=e9[(r+2)%n],c=(e-a[0])/((r===n-1?1:o[0])-a[0]),l=c*c,u=l*c;return(2*u-3*l+1)*a[t]+(u-2*l+c)*(o[t]-i[t])/2+(3*l-2*u)*o[t]+(u-l)*(s[t]-a[t])/2}function n9(e,t){let n=t-Math.floor(t);w7(e,t9(n,1),t9(n,2),t9(n,3),.8,.25,.35+1.1*_7(.52,.72,n)*(1-_7(.86,1,n)))}var r9=(e,t,n,r=.045)=>T7(e,d7(t)*.23*n-.05,p7(0,.12-.24*f7(t))*n+.05,-.22*f7(t-.5)*n,-.55*f7(t-1.2)*n,r);function i9(e,t){let n=t.stroke*u7,r=e.trunk;n9(e.right,t.stroke),n9(e.left,t.stroke+.5),E7(r,0,d7(n-.15)*.42,-.08,-.62),r.chestTwist=d7(n)*.16,r.chestSide=d7(n)*.07,r.look=d7(n)*.1,r9(e.legL,n*3,1),r9(e.legR,n*3+g7,1)}function a9(e,t){let n=t.stroke*u7*2;w7(e.left,-.1,.45,.03-d7(n+.6)*.05,1,.3,.2),w7(e.right,-.1,.45,.03-d7(n+.6)*.05,1,.3,.2),E7(e.trunk,-d7(n-.2)*.12,0,d7(n)*.24,-.42-d7(n)*.14,d7(n+.5)*.045);for(let t of[e.legL,e.legR])T7(t,d7(n-1.2)*.28,.26-.3*f7(n-1),d7(n-2.5)*.28,d7(n-3.1)*.7,-.03)}function o9(e,t){w7(e.right,.02,.46-t.recoil*.13,.06+t.recoil*.08,.9,-.2,.3),w7(e.left,.16,-.3,.02,.8,0,.6),e.trunk.roll=e.trunk.roll*.3-.2,e.trunk.chestTwist=-.18+t.recoil*.14,e.trunk.nod=-.78}function s9(e,t){let n=t.time*11;w7(e.left,.36,.2+d7(n)*.12,f7(n)*.12,1,0,.4),w7(e.right,.36,.2+d7(n+2)*.12,f7(n+2)*.12,1,0,.4),E7(e.trunk,0,0,.3,.2+d7(n)*.1),r9(e.legL,n,1.5,.4),r9(e.legR,n+2,1.5,.4)}function c9(e,t){let n=t.time*7.5;w7(e.left,.2+d7(n)*.06,.4,.02,1,.1,.1),w7(e.right,.2-d7(n)*.06,.4,.02,1,.1,.1),E7(e.trunk,0,d7(n/2)*.2,0,-.12,h7(d7(n/2))*.12),e.trunk.tilt=-d7(n/2)*.16,r9(e.legL,n,.8),r9(e.legR,n+g7,.8)}function l9(e,t){let n=t.time*1.7;w7(e.left,.26+d7(n)*.03,-.26,-.08,1,-.2,.9),w7(e.right,.26-d7(n)*.03,-.25,-.08,1,-.2,.9),E7(e.trunk,0,0,d7(n)*.03,0,d7(n)*.025),e.trunk.tilt=d7(n*.5)*.09,e.trunk.look=d7(n*.37)*.2;for(let[t,r]of[[e.legL,0],[e.legR,g7]])T7(t,-.14+d7(n*1.6+r)*.12,.3+d7(n*1.6+r+1)*.12,-.55,-.2+d7(n*1.6+r-.6)*.25,.12)}function u9(e,t){let n=t.time*1.1;w7(e.left,.3,.1+d7(n)*.05,-.28,1,0,.8),w7(e.right,.3,.1-d7(n)*.05,-.28,1,0,.8),E7(e.trunk,-.25,d7(n)*.2,.35,.35);for(let t of[e.legL,e.legR])T7(t,-.5,.5,.1,d7(n)*.2,.12)}function d9(e,t){w7(e.left,-.08,.46,.05,1,.2,.2),w7(e.right,-.08,.46,.05,1,.2,.2),E7(e.trunk,.35*t.leap,0,.12,-.3);for(let t of[e.legL,e.legR])T7(t,.12,.25,0,0,.03)}var{sin:f9,max:p9,min:m9,PI:h9}=Math,g9=h9*2,_9=new I(1,0,0),v9=new I(0,1,0),y9=new I(0,0,1),b9=b7(),x9=b7(),S9=new on,C9=new on,w9=new I,T9=new I,E9=new I,eS=new I,tS=new I,nS=new I,rS=new R,iS=[new R,new R];for(let[e,t]of[[0,1],[1,-1]])tS.set(t,0,0),eS.set(0,-t,0),nS.crossVectors(tS,eS),iS[e].makeBasis(tS,eS,nS).transpose();function aS(e,t,n){nS.crossVectors(t,eS),e.setFromRotationMatrix(rS.makeBasis(t,eS,nS).multiply(iS[n]))}function oS(e,t,n){let r=t?-1:1,i=yx.upper,a=yx.fore+.03;w9.set(r*n.out,n.ahead,-n.back);let o=m9(p9(w9.length(),.09),(i+a)*.995);tS.copy(w9).normalize(),w9.copy(tS).multiplyScalar(o),E9.set(r*n.elbowOut,n.elbowAhead,-n.elbowBack),E9.addScaledVector(tS,-E9.dot(tS)).normalize();let s=(i*i-a*a+o*o)/(2*o);T9.copy(tS).multiplyScalar(s).addScaledVector(E9,Math.sqrt(p9(i*i-s*s,1e-6))),eS.crossVectors(T9,w9).normalize(),w9.sub(T9).normalize(),T9.normalize();let c=t?vx.armR:vx.armL;aS(C9,T9,t),e.joints[c].turn.copy(C9),aS(S9,w9,t),e.joints[c+1].turn.copy(C9.invert()).multiply(S9),e.joints[c+2].turn.setFromAxisAngle(y9,r*.12)}function sS(e,t,n,r){e.joints[t].turn.setFromAxisAngle(y9,n*r.spread).multiply(S9.setFromAxisAngle(_9,r.hip)),e.joints[t+1].turn.setFromAxisAngle(_9,r.knee),e.joints[t+2].turn.setFromAxisAngle(_9,r.foot),e.joints[t+3].turn.setFromAxisAngle(_9,r.tip)}function cS(e,t,n){n<=0||(e(x9,t),C7(b9,x9,n))}var lS=()=>({x:0,z:0,vx:0,vz:0}),uS=class{hairA=lS();hairB=lS();chain;back;constructor(e=!1,t=!1){this.chain=e,this.back=t}pose(e,t){i9(b9,t),cS(a9,t,t.dive),cS(d9,t,t.leap),t.aim>0&&(C7(x9,b9,1),o9(x9,t),C7(b9,x9,t.aim)),cS(u9,t,t.limp),cS(l9,t,t.stand),cS(c9,t,t.cheer);let n=0;t.tumble>=0&&(cS(s9,t,m9(1,f9(h9*m9(t.tumble,1))*1.6)),n=t.reduced?f9(t.tumble*g9)*.25:g9*_7(0,1,t.tumble));let r=1-p9(t.cheer,t.stand),i=b9.trunk,{joints:a}=e,o=m9(p9(t.vx,-12),12),s=m9(p9(t.vy,-10),10);a[vx.hips].move.y=i.rise,a[vx.hips].turn.setFromAxisAngle(v9,-o*.045*r).multiply(S9.setFromAxisAngle(_9,(s*.075-h9/2)*r+i.lean+n)).multiply(S9.setFromAxisAngle(v9,h9*r+i.roll+o*(t.reduced?.03:.085)*r)),a[vx.chest].turn.setFromAxisAngle(_9,i.chest).multiply(S9.setFromAxisAngle(v9,i.chestTwist)).multiply(S9.setFromAxisAngle(y9,i.chestSide+o*.022*r)),a[vx.head].turn.setFromAxisAngle(v9,i.look-i.roll*.55*r-o*.035*r).multiply(S9.setFromAxisAngle(_9,i.nod)).multiply(S9.setFromAxisAngle(y9,i.tilt)),oS(e,0,b9.left),oS(e,1,b9.right),sS(e,vx.thighL,1,b9.legL),sS(e,vx.thighR,-1,b9.legR),this.hair(e,t,r)}hair(e,t,n){let r=t.time,i=1-n*.6,a=(.14+f9(r*5.2)*.06+m9(p9(t.vy,-6),6)*.05)*n+f9(r*1.7)*.04*i,o=(-m9(p9(t.vx,-6),6)*.09+f9(r*3.9)*.07+f9(t.stroke*g9)*.1)*n+f9(r*1.3)*.04*i;this.follow(this.hairA,a,o,70,t.dt),this.back?this.follow(this.hairB,n*-.55+f9(t.stroke*g9*2)*.12,o*2.2+f9(r*4.4)*.16*n,40,t.dt):this.follow(this.hairB,a*(this.chain?1.25:.92),o*(this.chain?1.25:.92),this.chain?42:60,t.dt);for(let[t,n]of[[vx.hairA,this.hairA],[vx.hairB,this.hairB]])e.joints[t].turn.setFromAxisAngle(_9,n.x).multiply(S9.setFromAxisAngle(y9,n.z))}follow(e,t,n,r,i){let a=m9(i,.05);e.vx+=((t-e.x)*r-e.vx*9)*a,e.vz+=((n-e.z)*r-e.vz*9)*a,e.x=m9(p9(e.x+e.vx*a,-.8),.8),e.z=m9(p9(e.z+e.vz*a,-.8),.8)}},dS={wave:{skin:0xf2b98c,blush:0xf08a70,eyes:4880954,hair:`tousled`,hairColor:7027230,hairLight:0xb8713a,shirt:0xff6420,panel:1785743,trim:0xfff3dc,badge:`wave`,badgeColor:0xfff3dc,sleeve:1,shorts:1785743,stripe:0xffc414,legs:1,flippers:0xffc414,goggles:2147560,girth:1},coral:{skin:0xc98352,blush:0xd8604a,eyes:5911576,hair:`ponytail`,hairColor:3021334,hairLight:8011824,tie:3137744,shirt:0xff4f78,panel:0xffffff,trim:3137744,badge:`star`,badgeColor:0xffd84a,sleeve:0,shorts:0xff4f78,stripe:3137744,legs:0,flippers:3135688,goggles:0xffd84a,girth:.94},mint:{skin:8013352,blush:0x9e4a38,eyes:3809296,hair:`puffs`,hairColor:1971224,hairLight:4862008,tie:0xffd23a,shirt:4186280,panel:6960584,trim:0xffd23a,badge:`bolt`,badgeColor:6960584,sleeve:1,shorts:6960584,stripe:4186280,legs:1,flippers:0xff6fae,goggles:0xff6fae,girth:1.06},sunny:{skin:0xffd3b0,blush:0xff9a88,eyes:3111632,freckles:!0,hair:`braids`,hairColor:0xf5a63a,hairLight:0xffdc8c,tie:0xff4f5a,shirt:0xffd93a,panel:0xff7a3a,trim:0xffffff,badge:`sun`,badgeColor:0xff7a3a,sleeve:0,shorts:2789344,stripe:0xffffff,legs:1,flippers:0xff5a4a,goggles:2789344,girth:.97},berry:{skin:0xf5c89e,blush:0xf5907e,eyes:2890776,hair:`bob`,hairColor:1841710,hairLight:4867704,shirt:9055200,panel:0xff6ad0,trim:0xffd6f2,badge:`heart`,badgeColor:0xff8adc,sleeve:2,shorts:9055200,stripe:0xff6ad0,legs:0,flippers:0xb8ff4a,goggles:0xb8ff4a,girth:.95},storm:{skin:0xffc9a4,blush:0xff8a72,eyes:3119750,freckles:!0,hair:`curls`,hairColor:0xc8421a,hairLight:0xff8a3a,shirt:2372702,panel:4180223,trim:4180223,badge:`drop`,badgeColor:4180223,sleeve:2,shorts:2372702,stripe:4180223,legs:2,flippers:4180223,goggles:0xff8a2a,girth:.92},shark:{suit:`shark`,flippers:0xff7a2a,girth:1.08},astro:{suit:`astro`,flippers:0xff8a2a,girth:1.12},dino:{suit:`dino`,flippers:0xffc23a,girth:1.08},robot:{suit:`robot`,flippers:0xff4a5a,girth:1.05}},{chest:fS,hips:pS,head:mS,hairB:hS,armL:gS,armR:_S,foreL:vS,foreR:yS,thighL:bS,thighR:xS,shinL:SS,shinR:CS}=vx,wS=yx.y,TS=yx.x+yx.upper,ES=TS+yx.fore,eC=[0,-.03,-.1];function tC(e,t,n){let r=t.girth,i=t.puffy??0,a={both:!0,bone:gS,bone2:_S,k:.04},o={both:!0,bone:vS,bone2:yS,k:.03},s={both:!0,bone:bS,bone2:xS,k:.05},c={both:!0,bone:SS,bone2:CS,k:.03},l=new q().ball([0,.33,-.002],[.168*r,.155,.12*r],{bone:fS}).ball([0,.13,.01],[.15*r,.18,.122*r],{bone:fS,k:.12}).ball([0,-.03,0],[.156*r,.1,.12*r],{bone:pS,k:.1}).limb([0,.42,-.004],[.13,wS,0],.078*r,.072*r,{bone:fS,both:!0,k:.05}).limb([yx.x-.02,wS,0],[TS,wS,0],(.072+i)*r,(.056+i)*r,a).limb([TS,wS,0],[ES-.03,wS,0],(.056+i)*r,.044+i,o).limb([.085,-.06,0],[.096,-.36,.01],(.1+i*.6)*r,(.07+i)*r,s).limb([.096,-.36,.01],[.1,-.66,0],(.07+i)*r,.052+i,c),u=(e,t,n)=>.045-n+Math.max(Math.abs(e)-.09,0)*1.2+Math.max(t-.42,0)+Math.max(-.12-t,0)*2,d=W(t.color),f=W(t.front??t.color);return e.add(l.skin({cell:.044*n,soft:.03,lines:[...t.front===void 0?[]:[u],...t.lines??[]],paint:(e,n,r,i,a,o,s)=>{J(s,d,1),t.front!==void 0&&u(e,n,r)<0&&J(s,f,1),t.paint?.(e,n,r,i,a,o,s)}})),l}var nC=(e,t,n)=>e.add(t,n).add(x_(t),bx(n)),rC={skin:0xd99a6c,blush:0xe0705a,eyes:3828432,brow:3810328};function iC(e,t=0){return new q().ball([0,.722+t,-.01],[.212,.212,.212],{color:e}).ball([0,.56,-.03],[.13,.09,.12],{k:.09,color:e}).ball([0,.675,.2],[.138,.128,.16],{cut:!0,k:.03})}function aC(e,t){let n=n7(e,rC,t);t7(e,{eyes:rC.eyes,brow:rC.brow},n)}function oC(e,t,n,r,i){let a=W(0xfffdf2);for(let o=0;o<r;o++){let s=((o+.5)/r-.5)*2.1;e.add(cy([Math.sin(s)*.135,t+Math.cos(s)*.118-.118,n-Math.abs(Math.sin(s))*.05],[-Math.sin(s)*.5,-1,.12],i,i*.42,a,5),mS)}}var sC={shark:function(e,t,n){let r=4884164,i=0xf4faff,a=W(r),o=W(i),s=W(0xff7a2a);tC(e,{color:r,front:i,girth:t},n),aC(e,n);let c=iC(r).ball([0,.86,.13],[.14,.075,.17],{k:.07,color:r});e.add(c.skin({cell:.042*n,paint:(e,t,n,r,i,a,s)=>J(s,o,G(-.35,-.6,i)*G(.02,.12,n)*G(.6,.7,t))}),mS),oC(e,.805,.17,7,.05);let l=[.115,.875,.16],u=[.6,.15,.8];nC(e,ay({at:l,r:.042,look:u,white:0xffe23a,iris:0xffc400,slit:.5,pupilSize:.24,irisSize:.4,detail:12,glow:.4}),mS),nC(e,sy(l,.042,u,1985660,.4),mS),e.add(ny({front:Y([[0,.46,-.07],[0,.35,-.29],[0,.1,-.43]]),back:Y([[0,.1,-.08],[0,.15,-.23],[0,.07,-.42]]),across:[1,0,0],thick:.07,color:e=>e>.72?s:a,u:9}),fS),e.add(new q().chain([[0,-.02,-.08,.075],[0,-.12,-.2,.055],[0,-.24,-.3,.03]],{color:r,k:.05}).skin({cell:.04*n}),hS);for(let t of[-1,1])e.add(ny({front:Y([[0,-.2,-.28],[t*.12,-.27,-.37],[t*.28,-.42,-.44]]),back:Y([[0,-.29,-.34],[t*.08,-.35,-.4],[t*.25,-.46,-.45]]),across:[0,.6,-1],thick:.03,color:e=>e>.7?s:a,u:7}),hS);T5(e,r,n,1.1)},dino:function(e,t,n){let r=4177738,i=W(0xff8a2a),a=W(0xffc43a),o=W(2068284),s=tC(e,{color:r,front:0xffe9a0,girth:t},n);aC(e,n);let c=iC(r).ball([0,.885,.13],[.125,.082,.17],{k:.08,color:r}).ball([.052,.925,.275],.026,{both:!0,k:.02,color:r}).ball([.1,.95,.055],.052,{both:!0,k:.03,color:r});e.add(c.skin({cell:.042*n}),mS),oC(e,.81,.18,6,.036),nC(e,ay({at:[.105,.955,.075],r:.048,look:[.35,.1,.95],iris:0xff7a2a,pupilSize:.22,irisSize:.36,detail:12}),mS);for(let t of[-1,1])e.add(uy([t*.045,.935,.3],[t*.4,.5,.8],.01,W(1335340),0,6),mS);let l=(t,n,r,o)=>e.add(ny({front:e=>b_(b_(t,[0,.062*r*(1-e*.9),0]),n,e*.115*r),back:e=>b_(b_(t,[0,-.062*r*(1-e*.9),0]),n,e*.115*r),across:[1,0,0],thick:.055*r,color:e=>e>.55?a:i,u:5,v:8}),o);l([0,.92,-.08],[0,.75,-.65],.8,mS),l([0,.79,-.19],[0,.35,-.93],1,mS),l([0,.64,-.19],[0,0,-1],.85,mS),l([0,.42,-.105],[0,.1,-1],.95,fS),l([0,.28,-.115],[0,0,-1],1.15,fS),l([0,.12,-.11],[0,0,-1],1.05,fS),e.add(new q().chain([[0,-.03,-.07,.095],[0,-.14,-.2,.07],[0,-.28,-.29,.042],[0,-.42,-.31,.014]],{color:r,k:.06}).skin({cell:.042*n}),hS),l([0,-.05,-.175],[0,.35,-.9],.85,hS),l([0,-.18,-.27],[0,.3,-.95],.7,hS),l([0,-.31,-.33],[0,.05,-1],.5,hS);for(let[t,n,r]of[[.1,.34,.022],[.085,.2,.028],[.12,.08,.02]]){let i=s.touch([t*1.3,n,-.5],[t,n,0]);nC(e,uy(i.at,i.out,r,o,0,8),fS)}T5(e,r,n,1.15)},astro:function(e,t,n){let r=0xf4f7ff,i=W(r),a=W(0xff7a1f),o=W(9413316),s=W(2766168),c=[...W(6287615),1],l=tC(e,{color:r,girth:t,puffy:.012},n),u=(e,...t)=>Math.max(...t.map(t=>Math.hypot(...b_(l.touch(b_(e,t,.4),e).at,e,-1))));aC(e,n);let d=new q().ball([0,.72,0],[.24,.235,.24],{color:r}).ball([0,.695,.21],[.172,.15,.17],{cut:!0,k:.02});e.add(d.skin({cell:.044*n}),mS),e.add(dy([0,.697,.15],[0,0,1],.168,.026,a,24,7,1),mS).add(dy([0,.515,0],[0,1,0],.125,.03,o,22,7),fS);for(let[t,n,r]of[[.135,2.2,.009],[.108,2.3,.006]])e.add(ry(e=>[Math.cos(n+e*.7)*t,.7+Math.sin(n+e*.7)*t*.9,.205],e=>r*Math.sin(Math.PI*(.05+e*.9)),W(0xffffff),6,5,.8),mS);nC(e,iy([.225,.72,0],[1,0,0],[[.06,-.02],[.055,.02],[.03,.035],[0,.035]],e=>e>1?c:a,14),mS);for(let[t,n,r]of[[.27,i,gS],[.36,a,gS],[.5,i,vS],[.6,a,vS]])nC(e,dy([t,wS,0],[1,0,0],u([t,wS,0],[0,1,0],[0,0,1],[0,0,-1]),.019,n,14,6),r);for(let[t,n,r]of[[-.2,i,bS],[-.3,a,bS],[-.45,i,SS],[-.6,a,SS]])nC(e,dy([.095,t,.005],[0,1,0],u([.095,t,.005],[1,0,0],[0,0,1],[0,0,-1]),.021,n,14,6),r);e.add(dy([0,.05,.004],[0,1,0],u([0,.05,.004],[1,0,0]),.026,a,22,6),pS),e.add(X([0,.27,-.165],[.135,.17,.07],.045,i),fS).add(X([0,.37,-.238],[.08,.03,.012],.01,a),fS),e.add(ly([0,.255,-.235],[0,0,-1],.05,.018,W(6287615),1,16),fS).add(dy([0,.255,-.24],[0,0,1],.054,.011,o,18,6),fS),nC(e,iy([.075,.115,-.17],[0,-1,0],[[.03,-.03],[.036,0],[.05,.05],[.05,.05],[.036,.045],[0,0]],e=>e>3?[...W(0xffa03a),1]:s,12),fS),T5(e,0xff7a1f,n,1.25)},robot:function(e,t,n){let r=W(0xdfe8f6),i=W(3832040),a=W(0xff4454),o=W(2634318),s=W(5239551),c=W(0xffc93a),l=(t,n)=>nC(e,t,n);e.add(X([0,.3,0],[.17*t,.15,.12*t],.05,r),fS).add(X([0,.11,0],[.105*t,.06,.085*t],.03,o),fS).add(X([0,-.03,0],[.145*t,.085,.112*t],.045,i),pS),e.add(X([0,.415,0],[.13,.035,.1],.03,i),fS).add(iy([0,.44,0],[0,1,0],[[.06,0],[.055,.03],[.055,.03],[.062,.06],[.05,.1]],()=>o,14),fS),e.add(dy([0,.31,-.128],[0,0,1],.062,.017,o,20,7),fS).add(ly([0,.31,-.122],[0,0,-1],.056,.022,s,1,18),fS);for(let t=0;t<3;t++)e.add(X([0,.215-t*.024,-.127],[.062-t*.008,.007,.008],.005,c,.8),fS);l(X([.105,.37,-.12],[.03,.045,.014],.01,a),fS),e.add(X([0,.31,.125],[.07,.05,.012],.01,o),fS);for(let[t,n]of[[-.035,a],[0,c],[.035,s]])e.add(ly([t,.31,.135],[0,0,1],.013,.008,n,1,8),fS);let u=(e,t,n)=>l(new q().ball(e,t,{color:3819110}).skin({cell:t*.62}),n),d=(e,t,n,r,o,s)=>{let c=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],u=Math.hypot(...c);l(iy(e,c,[[0,0],[n*.8,0],[n,u*.1],[n,u*.1],[r,u*.86],[r,u*.86],[r*.75,u],[0,u]],e=>e>2&&e<5?o:e<3?i:a,14),s)};u([yx.x,wS,0],.074,gS),u([TS,wS,0],.048,vS),d([yx.x+.045,wS,0],[TS-.02,wS,0],.056,.05,r,gS),d([TS+.03,wS,0],[ES,wS,0],.05,.062,r,vS),u([.086,-.08,0],.085,bS),u([.095,-.36,.01],.058,SS),d([.088,-.13,0],[.094,-.33,.01],.076,.066,r,bS),d([.096,-.39,.01],[.1,-.68,0],.062,.068,r,SS),e.add(X([0,.71,0],[.185,.155,.165],.07,r),mS).add(X([0,.7,.13],[.15,.105,.045],.04,o),mS),l(X([.062,.72,.176],[.026,.034,.006],.006,s,1),mS),e.add(ry(e=>[(e-.5)*.1,.645+.022*((e-.5)*2)**2,.177],()=>.007,s,8,5,1),mS),l(iy([.185,.71,0],[1,0,0],[[.06,-.01],[.06,.02],[.06,.02],[.035,.04],[.035,.04],[0,.045]],e=>e>3?[...c,.9]:a,14),mS),e.add(ry(e=>[0,.85+e*.09,-.02],()=>.011,o,2,6),mS).add(new q().ball([0,.955,-.02],.03,{color:0xff4454,glow:1}).skin({cell:.018}),mS),e.add(X([0,.72,-.165],[.1,.05,.012],.01,i),mS);for(let t of[-.05,0,.05])e.add(ly([t,.72,-.175],[0,0,-1],.014,.006,s,1,8),mS);T5(e,3819110,n,1.25)}},cC=(e,t,n)=>sC[t.suit](e,t.girth,n),lC=[0,.8,0];function uC(e,t,n,r){let i=dS[e]??dS.wave,a=new S_,o=i.suit?{a:lC,b:eC,back:!0,chain:!1}:{back:!1,...a5(i.hair)};i.suit?cC(a,i,r):function(e,t,n){E5(e,t,n),e7(e,t,n);let r=n7(e,t,n);t7(e,{eyes:t.eyes,brow:t.hairColor,goggles:t.goggles,freckles:t.freckles},r),s5(e,t,n)}(a,i,r);let s=xx(o);c7(a,t,i.flippers,r),l7(a,n);let c=c_(s.matrices,{gloss:.6,rim:0xffb27a}),l=new ns(a.geometry(),c);return l.frustumCulled=!1,{mesh:l,skeleton:s,moves:new uS(o.chain,o.back),triangles:a.triangles,dispose(){l.geometry.dispose(),c.dispose()}}}var dC=.75,fC=.5,pC={low:1.35,mid:1.05,high:.95},mC=3,hC=[vx.handL,vx.handR,vx.tipL,vx.tipR];function gC(e){let t=new ws;t.name=`swimmer`;let n=new Map,r={dt:0,time:0,stroke:0,vx:0,vy:0,dive:0,aim:0,recoil:0,tumble:-1,cheer:0,stand:0,leap:0,limp:0,reduced:!1},i=`mid`,a=0,o=0,s=``,c=E2,l=1,u=pC.mid;function d(e,r,i){let a=`${e||`wave`}:${r}:${i}:${u}`,o=n.get(a);if(o)n.delete(a),n.set(a,o);else if(o=uC(e||`wave`,r,i,u),n.set(a,o),t.add(o.mesh),n.size>mC){let[e,r]=n.entries().next().value;t.remove(r.mesh),r.dispose(),n.delete(e)}if(a!==s){s=a;for(let e of n.values())e.mesh.visible=e===o}return o}function f(e){let{swim:t,dt:n,show:i}=e,{me:o,phase:s}=t,c=(e,t,r)=>s0(e,t,r,n);r.dt=n,r.time=e.time,r.reduced=e.reduced,r.stroke=o.stroke,r.vx=c(r.vx,o.vx,11),r.vy=c(r.vy,o.vy,11);let l=Math.max(K(1.6,5,-o.vy),K(2.4,6,o.vy)*.8)*+(s===`swim`||s===`boss`||s===`bossIntro`);r.dive=c(r.dive,l,l>r.dive?9:3.4),a=Math.max(0,a-n),r.aim=c(r.aim,+(a>0),a>0?26:6),r.recoil=c(r.recoil,0,13),r.tumble>=0&&(r.tumble+=n/dC,r.tumble>=1&&(r.tumble=-1)),r.leap=c(r.leap,+(s===`start`&&e.y>0),14),r.cheer=c(r.cheer,+(s===`arrival`),3.6),r.limp=c(r.limp,+(s===`lost`),4),r.stand=+(i?.type===`shop`)}return{group:t,prepare(e,t){c=t||`wave`,u=pC[i],d(c,e.upgrades.flippers,e.upgrades.bubbles),Object.assign(r,{tumble:-1,aim:0,recoil:0,cheer:0,limp:0,leap:0,dive:0})},event(e){e.type===`shoot`&&(a=fC,r.recoil=1),e.type===`hit`&&(r.tumble=0)},update(n){let{show:i,swim:a,dt:s}=n,u=i?.type===`shop`,p=a.setup.upgrades,m=u?d(i.look,i.flippers,i.bubbles):d(c,p.flippers,p.bubbles);f(n),m.moves.pose(m.skeleton,r),m.skeleton.solve(),o=u?o+s*.7:0,l=s0(l,a.me.safe>0&&r.tumble<0?1+.05*Math.sin(n.time*13):1,18,s),t.position.set(n.x,n.y,0),t.rotation.y=o,t.scale.setScalar(l*(u?1.12:1)),t.updateMatrixWorld(),hC.forEach((n,r)=>m.skeleton.place(n,e.limbs[r].copy(m.skeleton.joints[n].at)).applyMatrix4(t.matrixWorld));let h=r.stroke-Math.floor(r.stroke),g=(h+.5)%1,_=(1-r.dive)*(1-r.stand)*(1-r.cheer);e.pull[0]=_*K(.05,.2,g)*(1-K(.5,.62,g)),e.pull[1]=_*K(.05,.2,h)*(1-K(.5,.62,h))*a0(1-r.aim)},setTier(e){i=e},dispose(){for(let e of n.values())e.dispose();n.clear()}}}var _C=e({createCreatures:()=>vC});function vC(){let e=mx(),t=ax();return[gC(e),t,px(e),a4(),T2(e,t.isDizzy)]}var yC=6.2,bC=-1.15,xC=-1.7,SC=3.4;function CC(){let e=new vs(56,1.6,.15,620),t=new I,n=0,r=-2,i=0,a=-2,o=0,s=0,c=!1,l=!0,u=800,d=0;return{camera:e,resize:function(t,n){u=n,e.aspect=t/n,e.fov=a0(o0(62,48,(e.aspect-1.33)/.84),48,62),e.updateProjectionMatrix()},cut(){l=!0},event(e,t){t||(e.type===`hit`&&(s=1),e.type===`pop`&&e.chain>1&&(s=Math.max(s,.25)))},metresPerPixel:()=>2*Math.tan(e.fov*Math.PI/360)*yC/u,halfWidth:t=>Math.tan(e.fov*Math.PI/360)*t*e.aspect,follow(u){let{swim:f,dt:p,reduced:m}=u,{me:h}=f,g=f.phase===`arrival`;(c?u.y<xC:u.y>bC)&&(c=!c),g&&(c=!0);let _=a0(-u.y/10),v=c?g?2.3:Math.max(1.75,u.y+1.5):Math.min(u.y+o0(1.2,1.35,_),-.55),y=u.x*.86,b=u.x*.9+a0(h.vx*.11,-1.4,1.4),x=g?1.3:c?Math.max(-.95,u.y-1.4):u.y+o0(.35,.95,_)+a0(h.vy*.1,-1.1,.9);l&&=(n=y,r=v,i=b,a=x,d=+!!c,!1),n=s0(n,y,9,p);let S=s0(r,v,g?2.2:7.5,p),C=Math.abs(r)<.42?SC*p:1e3;r+=a0(S-r,-C,C),i=s0(i,b,6,p),a=s0(a,x,g?1.6:6,p),d=s0(d,+!!c,6,p),o=s0(o,m?0:a0(-h.vx*.0065,-.07,.07),5,p),s=Math.max(0,s-p*2.6);let w=s*s*.2,T=u.time;e.position.set(n+Math.sin(T*61)*w,r+Math.sin(T*73+1)*w,yC),m||(e.position.y+=Math.sin(T*.9)*.05*(1-K(.9,1,d))),t.set(i,a,-9),e.up.set(Math.sin(o),Math.cos(o),0),e.lookAt(t),e.updateMatrixWorld()},stand(t,n,r,i,a,o){e.up.set(0,1,0),e.position.set(t,n,r),e.lookAt(i,a,o),e.updateMatrixWorld(),l=!0}}}var wC=[`low`,`mid`,`high`],TC={low:1,mid:1.4,high:2},EC={low:105e4,mid:19e5,high:34e5},ew=[1,.82,.68],tw=`destroy-that-sea:tier`,nw=7,rw=1/48,iw=60,aw=22,ow=()=>Math.floor(Date.now()/864e5);function sw(){try{let e=JSON.parse(localStorage.getItem(tw)??`null`);return e&&wC.includes(e.tier)&&ew[e.cut]&&ow()-e.day<nw?e:null}catch{return null}}function cw(e,t){let n=e.toLowerCase(),r=/adreno[^0-9]*(\d)(\d\d)/.exec(n),i=/mali-([a-z])(\d+)/.exec(n);return/swiftshader|llvmpipe|software|basic render|powervr|videocore|tegra|intel.*hd graphics/.test(n)?`low`:r?+r[1]>=6?`mid`:`low`:i?i[1]===`g`&&+i[2]>=68?`mid`:`low`:/apple/.test(n)?t?`mid`:`high`:t?`low`:`high`}function lw(e,t){let n=new URLSearchParams(location.search).get(`tier`),r=wC.includes(n),i=r?null:sw(),a=r?n:i?.tier??cw(e,t),o=i?.cut??0,s=1,c=0,l=0,u=1.5,d=r;function f(e=.8){u=Math.max(u,e),c=l=0}return{get tier(){return a},get dpr(){return s},settle:f,reachable:()=>d?[a]:wC.slice(0,wC.indexOf(a)+1),fit(e,t){let n=Math.sqrt(EC[a]/(e*t));return s=Math.max(.6,Math.min(window.devicePixelRatio||1,TC[a],n)*(a===`low`?ew[o]:1))},frame(e){if(d||e<.004||e>.4||!document.hasFocus())return!1;if(u>0)return u-=e,!1;if(c++,e>rw&&l++,l<aw)return c>=iw&&(c=l=0),!1;let t=wC.indexOf(a);if(t>0)a=wC[t-1];else if(o<ew.length-1)o++;else return d=!0,!1;return f(1),function(){try{localStorage.setItem(tw,JSON.stringify({tier:a,cut:o,day:ow()}))}catch{}}(),!0}}}var uw={city:`beach`,themes:[`beach`],bosses:[`puffer`],level:0,seed:7,upgrades:{flippers:0,bubbles:0},pet:null,help:0},dw=500,fw=92,pw=62,mw=1.6;function hw(){let e={setup:uw,phase:`swim`,phaseT:0,time:0,length:dw,progress:.3,gloom:0,theme:`beach`,nextTheme:`beach`,themeMix:0,me:{x:0,y:-4,z:fw,vx:0,vy:0,speed:3,hearts:3,safe:0,breath:1,stroke:0},things:[],bubbles:[],boss:null,pet:null,money:0,bestChain:0,retries:0,events:[],goals:[]},t=0,n=0;return{swim:e,setup:uw,length:dw,get veil(){return n},step(r,i,a){t+=i;let{me:o}=e;if(e.time=t,r.type===`title`){let r=t%pw,i=r/pw;e.gloom=.95*K(.12,.6,i),n=Math.max(K(60.4,pw,r),t>pw?1-K(0,mw,r):0),o.speed=3.2,o.z=fw+r*o.speed,o.x=a*.5+Math.sin(t*.31)*.5,o.y=-4.5+Math.sin(t*.43)*.45,o.vx=Math.cos(t*.31)*.15,o.vy=Math.cos(t*.43)*.19,o.stroke=t*.45%1,e.pet=null}else e.gloom=.05,n=0,Object.assign(o,{x:0,y:-7.2+Math.sin(t*.9)*.12,z:fw,vx:0,vy:0,speed:.6,stroke:t*.3%1}),e.pet=r.pet&&{id:r.pet,x:1.5,y:-6.6+Math.sin(t*1.2)*.15,z:91.6,busy:0},e.setup={...uw,pet:r.pet,upgrades:{flippers:r.flippers,bubbles:r.bubbles}};return e.progress=o.z/dw,e}}}function gw(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new _o,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=_w(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=_w(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function _w(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ao(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function vw(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c={},l={},u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=[`setX`,`setY`,`setZ`,`setW`];for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.attributes[n];c[n]=new r.constructor(new r.array.constructor(r.count*r.itemSize),r.itemSize,r.normalized);let i=e.morphAttributes[n];i&&(l[n]||(l[n]=[]),i.forEach((e,t)=>{let r=new e.array.constructor(e.count*e.itemSize);l[n][t]=new e.constructor(r,e.itemSize,e.normalized)}))}let p=t*.5,m=10**Math.log10(1/t),h=p*m;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${~~(r[d[e]](i)*m+h)},`}if(a in n)u.push(n[a]);else{for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),a=e.morphAttributes[n],u=r.itemSize,p=c[n],m=l[n];for(let e=0;e<u;e++){let t=d[e],n=f[e];if(p[n](o,r[t](i)),a)for(let e=0,r=a.length;e<r;e++)m[e][n](o,a[e][t](i))}}n[a]=o,u.push(o),o++}}let g=e.clone();for(let t in e.attributes){let e=c[t];if(g.setAttribute(t,new e.constructor(e.array.slice(0,o*e.itemSize),e.itemSize,e.normalized)),t in l)for(let e=0;e<l[t].length;e++){let n=l[t][e];g.morphAttributes[t][e]=new n.constructor(n.array.slice(0,o*n.itemSize),n.itemSize,n.normalized)}}return g.setIndex(u),g}var yw=new z,bw=e=>yw.setRGB(e,e,e),xw=new z,Sw=new z,Cw=(e,t,n)=>yw.lerpColors(xw.setHex(e),Sw.setHex(t),a0(n));function $(e,t,n=()=>0){let r=e.attributes.position,i=new Float32Array(r.count*3),a=new Float32Array(r.count);for(let e=0;e<r.count;e++)t(r.getX(e),r.getY(e),r.getZ(e),e).toArray(i,e*3),a[e]=a0(n(r.getX(e),r.getY(e),r.getZ(e),e));return e.setAttribute(`color`,new co(i,3)),e.setAttribute(`aGlow`,new co(a,1)),e}function ww(e){for(let t of e)for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`,`aGlow`].includes(e)||t.deleteAttribute(e);let t=gw(e.map(e=>e.index?e:vw(e)));for(let t of e)t.dispose();return t}var Tw=(e,t,n,r)=>(Math.sin(e*1.3+1.7*Math.sin(t*.9+r)+r*2.1)+Math.sin(t*1.7+1.3*Math.sin(n*1.1+r*1.7))+Math.sin(n*1.5+1.5*Math.sin(e*1.2-r)))/3;function Ew(e,t,n=.28,r=.35){let i=new al(1,e);i.deleteAttribute(`uv`),i.deleteAttribute(`normal`);let a=vw(i),o=a.attributes.position;for(let e=0;e<o.count;e++){let i=o.getX(e),a=o.getY(e),s=o.getZ(e),c=1+n*Tw(i*1.6,a*1.6,s*1.6,t)+n*.45*(1-2*Math.abs(Tw(i*3.4,a*3.4,s*3.4,t+9)));o.setXYZ(e,i*c,Math.max(a*c,-r)+r,s*c)}return a.computeVertexNormals(),a}function eT(e,t,n,r,i=!1){let a=new il(e),o=[],s=[],c=new I,l=new I,u=new I,d=new I(1,0,.01),f=new I,p=i?[]:[[.6,.78],[1,.03]],m=r+p.length;for(let e=0;e<=m;e++){let i=Math.min(e/r,1),m=e>r?p[e-r-1]:[0,1];a.getPoint(i,c),a.getTangent(i,l),f.copy(d),u.crossVectors(l,f).normalize(),d.crossVectors(u,l).normalize();let h=t(i)*m[1];c.addScaledVector(l,t(1)*m[0]);for(let t=0;t<n;t++){let r=t/n*Math.PI*2,i=Math.cos(r)*h,a=Math.sin(r)*h;if(o.push(c.x+u.x*i+d.x*a,c.y+u.y*i+d.y*a,c.z+u.z*i+d.z*a),e){let r=(t+1)%n,i=(e-1)*n,a=e*n;s.push(i+t,a+t,i+r,a+t,a+r,i+r)}}}let h=new _o;return h.setAttribute(`position`,new co(o,3)),h.setIndex(s),h.computeVertexNormals(),h}function tT(e,t,n,r,i,a){let o=[],s=[],c=new I(Math.cos(a),0,Math.sin(a));for(let a=0;a<=i;a++){let l=a/i,u=r*K(-.12,.35,l)*(1-l*l*l)+.004,d=e.x+t.x*l*l*n,f=e.y+n*l*(1-.18*l*Math.hypot(t.x,t.z))+t.y*l,p=e.z+t.z*l*l*n;o.push(d-c.x*u,f,p-c.z*u,d+c.x*u,f,p+c.z*u),a&&s.push(a*2-2,a*2-1,a*2,a*2,a*2-1,a*2+1)}let l=new _o;return l.setAttribute(`position`,new co(o,3)),l.setIndex(s),l.computeVertexNormals(),l}var nT=[0xff7f6b,0xffb347,0xf56fa8,0xb682f0,0xffd45e,0xff9478],rT=[3137791,0xff5fd2,9403391,4063168,4892927],iT=(e,t,n)=>new I(e,t,n);function aT(e,t,n,r,i){e.x=(t()<.5?-1:1)*(r+(i-r)*t()**1.5),e.z=n.z+t()*n.long,e.y=n.floorAt(e.x,e.z)}function oT(e,t,n){e.x=Z(t,-10,10),e.z=n.z+t()*n.long,e.y=n.floorAt(e.x,e.z)}var sT=e=>e.y<-25&&Math.abs(e.x)<14,cT=(e,t)=>g3(e,t.deep>.45+e()*.1?rT:nT),lT={vertexColors:!0,gloss:.55,glow:1,wakes:!0,rim:5884159},uT=[{name:`stones`,shape:function(){let e=Ew(3,6,.3,.3),t=e.attributes.normal;return $(e,(e,n,r,i)=>bw(.45+.4*K(.05,1.1,n)+.22*Tw(e*4,n*4,r*4,3)*(.4+.6*t.getY(i))),(e,n,r,i)=>K(-.35,.55,t.getY(i)))},look:{...lT,gloss:.35,glow:.8,rim:3105504,grain:.8},count:{low:3,mid:4,high:5},place(e,t,n,r){return r<1?(oT(e,t,n),e.size=Z(t,.4,.8),e.tall=e.size*.45):(aT(e,t,n,10.5,34),e.size=Z(t,1.2,3.8),e.tall=e.size*Z(t,.6,1)),e.y-=.15,e.color=n.deep>.45?g3(t,[4016794,4865942,3103388]):g3(t,[0xb79a94,0xa98fa3,0xc4a78e]),n.z>14&&!sT(e)}},{name:`towers`,shape:function(e){let t=12+e*2,n=[0,.13,.17,.2,.33,.38,.41,.56,.61,.64,.78,.83,.9,.96,1],r=[],i=[];for(let[e,a]of n.entries())for(let n=0;n<t;n++){let o=n/t*6.283,s=Math.cos(o),c=Math.sin(o),l=[2,5,8,11].includes(e)?.84:[3,6,9].includes(e)?.8:1,u=(1.2-.72*a**.8)*l*(1+.3*Tw(s*1.4,a*2.2,c*1.4,5))*(a>.93?(1.02-a)*9:1);if(r.push(s*u+Math.sin(a*3)*.2,a,c*u),e){let r=(n+1)%t,a=(e-1)*t,o=e*t;i.push(a+n,o+n,a+r,o+n,o+r,a+r)}}let a=new _o;a.setAttribute(`position`,new co(r,3)),a.setIndex(i),a.computeVertexNormals();let o=a.attributes.normal;return $(a,(e,t,n,r)=>bw(.36+.34*t+.3*K(0,.8,o.getY(r))),(e,t,n,r)=>.25+.75*K(0,.6,o.getY(r)))},look:{...lT,gloss:.3,glow:.9,rim:3105504,grain:.9},count:{low:2,mid:2,high:3},place(e,t,n,r){e.x=(r%2?1:-1)*Z(t,17,44),e.z=n.z+t()*n.long,e.y=Math.min(n.floorAt(e.x,e.z),-9)-1;let i=n.deep>.3;return e.size=i?Z(t,2.4,5):Z(t,2,3.6),e.tall=Math.min(-2.5-e.y,i?Z(t,11,24):Z(t,5,8.5)),e.color=i?g3(t,[3491228,4864672,2906790]):g3(t,[0xb08f9c,0x9f8fb4,0xbd9c8c]),n.z>30&&t()<(i?.95:.55)}},{name:`gate`,shape:function(e){let t=eT([iT(-17,-17,0),iT(-15.5,-9,.6),iT(-13.6,-2,0),iT(-9,5.2,-.6),iT(0,7.6,0),iT(9.5,5.4,.5),iT(14,-2,0),iT(15.4,-9,-.5),iT(18,-17,0)],e=>2.5+2.4*Math.abs(e*2-1)**3,12+e*2,34+e*8),n=t.attributes.position,r=t.attributes.normal;for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e),o=.75*Tw(t*.5,i*.5,a*.5,3)+.35*Math.sin(i*1.9+Tw(t*.4,i*.3,a*.6,7)*3);n.setXYZ(e,t+r.getX(e)*o,i+r.getY(e)*o,a+r.getZ(e)*o)}t.computeVertexNormals();let i=new z(0x9fd06a);return $(t,(e,n,r,a)=>{let o=t.attributes.normal.getY(a),s=bw(.5+.3*K(-.3,.8,o)+.16*Math.sin(n*1.9+Tw(e*.4,n*.3,r*.6,7)*3));return n>1?s.lerp(i,.75*K(.35,.75,o)):s},(e,t,n)=>t<-.5?.4+.6*K(-.2,.5,Tw(e*.6,t*.6,n*.6,5)):0)},look:{...lT,gloss:.25,rim:4886783,grain:1,dissolve:!0},count:{low:1,mid:1,high:1},place(e,t,n){return Object.assign(e,{x:0,y:0,z:n.z+8,yaw:Z(t,-.12,.12)+(t()<.5?Math.PI:0)}),e.color=n.deep>.45?4477096:0xc2a294,Math.round(n.z/n.long)%11==5&&n.share<.94}},{name:`branches`,shape:function(e){let t=h3(4),n=[],r=4+e,i=(a,o,s,c,l)=>{let u=a.clone().addScaledVector(o,s),d=eT([a,a.clone().lerp(u,.5).add(iT(Z(t,-.06,.06),.03,Z(t,-.06,.06))),u],e=>c*(1-.28*e),r,1+Math.min(e,1)),f=(2-l)/3;if($(d,(e,t)=>bw(.55+.45*K(.1,1.7,t)),(e,t,n)=>K(.35,1,f+.45*Math.hypot(e-a.x,t-a.y,n-a.z)/s)),n.push(d),!l)return;let p=l===2?4:2+Math.floor(t()*1.6);for(let e=0;e<p;e++){let n=e/p*6.283+t()*1.2,r=Z(t,.5,.85);i(u.clone().addScaledVector(o,-c*.6),iT(o.x*.5+Math.cos(n)*r,.8,o.z*.5+Math.sin(n)*r).normalize(),s*Z(t,.72,.95),c*.72,l-1)}};return i(iT(0,-.15,0),iT(0,1,0),.55,.17,2),ww(n)},look:lT,count:{low:3,mid:4,high:4},halo:{up:1.3,radius:1.7,strength:.32},place(e,t,n,r){return r<1?(oT(e,t,n),e.size=.45):(aT(e,t,n,9.8,28),e.size=Z(t,.9,2.1)),e.tall=e.size,e.color=cT(t,n),r<1&&e.y>-10.9?!1:n.z>34&&!sT(e)}},{name:`domes`,shape:function(e){let t=(e,t,n,r,i)=>{let a=Ew(i,r,.07,.3),o=(e,t,n)=>Math.sin(e*3.4+1.6*Math.sin(n*2.6+r)+Math.sin(t*3));return $(a,(e,t,n)=>bw(.5+.5*K(-.7,.5,o(e,t,n))),(e,t,n)=>.3+.45*(1-K(-.9,.7,o(e,t,n)))),a.scale(n,n*.85,n).translate(e,-.1,t)};return ww([t(0,0,.95,2,e?3:2),t(.95,.35,.6,5,2),t(-.5,.85,.5,7,1)])},look:{...lT,gloss:.7},count:{low:2,mid:2,high:3},place(e,t,n){return aT(e,t,n,9.8,26),e.size=Z(t,.8,2.2),e.tall=e.size,e.color=cT(t,n),n.z>30&&!sT(e)}},{name:`pipes`,shape:function(e){let t=h3(12),n=[];for(let r=0;r<6;r++){let i=r*1.05,a=r?Z(t,.32,.5):0,o=r?Z(t,.8,1.7):2.1,s=Z(t,.17,.25),c=new ol([[s*.7,0],[s*.85,o*.5],[s*1.15,o*.93],[s*1.12,o],[s*.8,o],[s*.6,o*.8],[0,o*.7]].map(([e,t])=>new F(e,t)),7+e);$(c,(e,t)=>bw(.5+.5*K(0,o,t)),(e,t,n)=>t>o*.68&&Math.hypot(e,n)<s*1.05?1:.55*K(o*.55,o,t)),c.rotateZ(-Math.cos(i)*a*.5).rotateX(Math.sin(i)*a*.5).translate(Math.cos(i)*a,-.1,Math.sin(i)*a),n.push(c)}return ww(n)},look:lT,count:{low:2,mid:3,high:3},halo:{up:1.6,radius:1.7,strength:.34},place(e,t,n){return aT(e,t,n,9.8,25),e.size=Z(t,.9,1.8),e.tall=e.size*Z(t,.9,1.4),e.color=cT(t,n),n.z>34&&!sT(e)}},{name:`fans`,shape:function(){let e=h3(23),t=[],n=(r,i,a,o,s,c)=>{let l=r+Math.sin(a)*o,u=i+Math.cos(a)*o,d=Math.sin(l*2)*.09,f=eT([iT(r,i,Math.sin(r*2)*.09),iT((r+l)/2+.03,(i+u)/2,d),iT(l,u,d)],e=>s*(1-.3*e),3,1);if(t.push($(f,(e,t)=>bw(.6+.4*K(.2,2.2,Math.hypot(e,t))),(e,t)=>K(.7,2.3,Math.hypot(e,t)))),c)for(let t of c>3?[-.5,0,.5]:[-.34,.3])n(l,u,a+t*Z(e,.75,1.2),o*Z(e,.76,.9),s*.74,c-1)};return n(0,-.1,0,.55,.085,3),ww(t)},look:lT,count:{low:1,mid:2,high:3},place(e,t,n){return aT(e,t,n,10,24),e.yaw=Z(t,-.6,.6),e.size=Z(t,1.1,2.2),e.tall=e.size,e.color=cT(t,n),n.z>34&&!sT(e)}},{name:`kelp`,shape:function(e){let t=[],n=8+e;t.push($(eT([iT(0,-.2,0),iT(.12,7*.4,.05),iT(-.05,5.25,.1),iT(.05,7,0)],e=>.06*(1-e*.6),4,7),()=>Cw(4160053,4160053,0)));for(let r=0;r<n;r++){let i=(r+.7)/n,a=r*2.4,o=i*7,s=1.5-i*.6,c=tT(iT(0,o,0),iT(Math.cos(a)*.95,0,Math.sin(a)*.95),s,.17,3,a+1.571);if(t.push($(c,(e,t)=>Cw(3112767,0xa6d84a,(t-o)/s*.9+.1),(e,t)=>.22*K(o,o+s,t))),r%2==0){let n=Ew(+(e>1),r,0,1).scale(.13,.17,.13).translate(Math.cos(a)*.16,o-.1,Math.sin(a)*.16);t.push($(n,()=>Cw(0xd8f07a,0xd8f07a,0),()=>1))}}return ww(t)},look:{...lT,sway:.34,doubleSide:!0,gloss:.4},count:{low:2,mid:3,high:3},halo:{up:4.4,radius:2,strength:.18},place(e,t,n,r){let i=Math.round(n.z/n.long)%3==0;return aT(e,t,n,11.5,24),e.size=Z(t,1,1.5),e.tall=Math.min(Z(t,.7,1.15),(-1.2-e.y)/7.2),e.color=n.deep>.45?g3(t,[6281471,8257488]):0xffffff,n.z>40&&!sT(e)&&(i||r<1)&&e.tall>.3}},{name:`grass`,shape:function(e){let t=h3(9),n=[];for(let r=0;r<9+e*4;r++){let e=t()*6.283,r=Math.sqrt(t())*.6,i=Z(t,.7,1.7),a=tT(iT(Math.cos(e)*r,-.1,Math.sin(e)*r),iT(Math.cos(e)*.35,0,Math.sin(e)*.35),i,.055,3,t()*3.1);n.push($(a,(e,t)=>bw(.4+.6*K(0,1.3,t)),(e,t)=>K(.5,1.6,t)*.8))}return ww(n)},look:{...lT,sway:.3,doubleSide:!0,gloss:.3},count:{low:4,mid:6,high:8},place(e,t,n,r){return r%3==0?(oT(e,t,n),e.size=.7,e.tall=.42):(aT(e,t,n,9,22),e.size=Z(t,.9,1.7),e.tall=e.size),e.color=n.deep>.45?g3(t,[3854591,0x9a80ff,4063168]):g3(t,[8179546,5814378,0xa8d850]),n.z>24&&!sT(e)}},{name:`anemones`,shape:function(e){let t=h3(15),n=13+e*3,r=[];r.push($(Ew(2,3,.08,.2).scale(.42,.42,.42),()=>bw(.45)));for(let e=0;e<n;e++){let i=e*2.4,a=Math.sqrt(e/n)*.34,o=.25+a*1.7,s=Z(t,.65,.95)*(1.1-a),c=Math.cos(i),l=Math.sin(i),u=eT([iT(c*a,.3,l*a),iT(c*(a+o*.35),.3+s*.55,l*(a+o*.35)),iT(c*(a+o*.6),.3+s,l*(a+o*.6))],e=>.06+.035*K(.75,1,e)-.015*e,4,2);r.push($(u,(e,t)=>bw(.6+.4*K(.5,1,t)),(e,t)=>K(.65,1.1,t)))}return ww(r)},look:{...lT,sway:.5},count:{low:1,mid:2,high:2},halo:{up:.9,radius:1.5,strength:.42},place(e,t,n){return aT(e,t,n,9.6,15),e.size=Z(t,1,1.7),e.tall=e.size,e.color=cT(t,n),n.z>34&&!sT(e)}},{name:`finds`,shape:function(){let e=Ew(3,1,0,.4),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getZ(e),i=.4+.6*Math.abs(Math.cos(Math.atan2(r,n)*2.5))**1.6;t.setXYZ(e,n*i*.55,t.getY(e)*.13*(.5+i),r*i*.55)}e.computeVertexNormals();let n=[$(e,()=>Cw(0xff7a45,0xff7a45,0),()=>.12)],r=Ew(1,2,0,.1).scale(.3,.17,.26).translate(.95,0,.35);n.push($(r,(e,t,n)=>Cw(0xfff2df,0xf2a68c,.5+.5*Math.sin(Math.atan2(n-.6,e-.95)*14)),()=>.08));for(let[e,t,r,i]of[[-.7,.6,.18,3],[-.95,.35,.11,4],[.5,-.75,.15,5]])n.push($(Ew(0,i,.1,.3).scale(r,r*.7,r).translate(e,0,t),()=>Cw(0xcfc4c0,0x9c8fa6,i/5-.5)));return ww(n)},look:{...lT,gloss:.6},count:{low:0,mid:1,high:1},place(e,t,n){return oT(e,t,n),e.size=Z(t,.7,1.1),e.tall=e.size,!sT(e)}}],dT=new I;function fT(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;dT.copy(t),dT[r]=0,dT.normalize();let l=.5*o/(o+s),u=1-dT.angleTo(e)/c;return Math.sign(dT[n])===1?u*l:s/(o+s)+l+l*(1-u)}var pT=class e extends as{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new I,c=new I,l=new I(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new I,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=fT(m,c,`z`,`y`,i,n),f[a+1]=1-fT(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-fT(m,c,`z`,`y`,i,n),f[a+1]=1-fT(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-fT(m,c,`x`,`z`,i,e),f[a+1]=fT(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-fT(m,c,`x`,`z`,i,e),f[a+1]=1-fT(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-fT(m,c,`x`,`y`,i,e),f[a+1]=1-fT(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=fT(m,c,`x`,`y`,i,e),f[a+1]=1-fT(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},mT=[0xff9a86,0xffe3b0,0x9fe6d6,0x9ecbff,0xffc46b,0xf6b3d6,0xfff4e2],hT=(e,t,n)=>new I(e,t,n);function gT(e,t,n,r,i,a,o,s,c=0){let l=(o?new pT(r,i,a,1,o):new as(r,i,a)).translate(e,t,n),u=new z(s).multiplyScalar(.62);return $(l,(e,n)=>Cw(s,s,0).lerp(u,1-K(t-i/2,t+i/2,n)),()=>c)}function _T(e){let t=[],n=[],r=[],i=[],a=[];for(let[o,s,c,l,u,d,f]of e){let e=t.length/3;for(let[e,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(o+e*l/2,s+a*u/2,c),n.push(0,0,1),Cw(d,d,0).toArray(r,r.length),i.push(f);a.push(e,e+1,e+2,e,e+2,e+3)}let o=new _o;for(let[e,a,s]of[[`position`,t,3],[`normal`,n,3],[`color`,r,3],[`aGlow`,i,1]])o.setAttribute(e,new co(a,s));return o.setIndex(a),o}function vT(e){let t=h3(52),n=[],r=[],i=(i,a,o,s,c,l,u=1.2)=>{n.push(gT(i,u+s/2,a,o,s,c,Math.min(o,s)*.16,l)),n.push(gT(i,u+s+.12,a,o*.9,.5,c*.9,0,g3(t,[0xff6f61,0xffffff,4176073])));let d=Math.max(2,Math.round(o/1.25)),f=Math.max(1,Math.round((s-1.4)/1.35));for(let e=0;e<f;e++)for(let n=0;n<d;n++){let s=t()<.72;r.push([i-o/2+(n+.5)*(o/d),u+1.7+e*1.35,a+c/2+.03,o/d*.56,.8,s?g3(t,[0xffcf6a,0xffb84d,0xffe6a3]):4884152,s?Z(t,.6,1):.05])}if(s<7){for(let e=0;e<6;e++)r.push([i-o/2+(e+.5)*(o/6),u+1.75,a+c/2+.5,o/6,.55,e%2?0xffffff:0xff5f57,.12]);e.push([i,u+1.2,a+c/2+.7,2.2,0xffb04d])}};for(let e=0;e<12;e++){let n=-47+e*8.6+Z(t,-1,1);Math.abs(n)>5&&i(n,-9-t()*2,Z(t,4.6,6.6),Z(t,3.6,5.8),4.5,g3(t,mT))}for(let e=0;e<11;e++){let n=-50+e*10+Z(t,-1.5,1.5);Math.abs(n)>9&&i(n,-20-t()*4,Z(t,5.5,8.5),Z(t,10,21)*(1-Math.abs(n)/130),6,g3(t,mT),1.6)}for(let e=0;e<9;e++)e!==4&&i(-54+e*13.5+Z(t,-2,2),-34,Z(t,6,9),Z(t,14,27)*(1-Math.abs(e-4)/9),6,g3(t,[9414880,0xb7a0e0,0xe0a8c0]),3);return n.push(_T(r)),n}function yT(e){let t=[],n=1.9;t.push(gT(-17,n,14,5,.4,44,0,0xc99a6b));for(let r=0;r<10;r++)for(let i of[-1,1]){let a=34-r*4.4,o=-17+i*2.1;t.push($(eT([hT(o,n,a),hT(o+i*.1,-4,a),hT(o+i*.25,-13,a)],()=>.24,6,4),(e,t)=>Cw(5201752,0xa87a55,K(-3,1,t)))),t.push($(eT([hT(o,n,a),hT(o,3.2,a),hT(o,4.5,a)],()=>.07,5,2),()=>Cw(0xffffff,0xffffff,0))),t.push($(Ew(1,1,0,1).scale(.22,.22,.22).translate(o,4.5,a),()=>Cw(0xffe9a8,0xffe9a8,0),()=>1)),e.push([o,4.699999999999999,a,1.5,0xffc061]),r%2==0&&e.push([o,-2.2,a,2.4,0xffa64d])}return t.push($(new ol([[2.1,0],[2.1,2.2],[2.9,2.3],[1.5,3.5],[.25,4.6],[0,5.2]].map(([e,t])=>new F(e,t)),16).translate(-17,2.1,31),(e,t,n)=>t<4.199999999999999?Cw(0xfff1d8,0xfff1d8,0):Math.sin(Math.atan2(n-31,e- -17)*8)>0?Cw(0xff5f57,0xff5f57,0):Cw(0xffffff,0xffffff,0))),t}function bT(e){let t=[$(Ew(3,6,.25,.4).scale(5,3.4,4.4).translate(27,-1.2,4),(e,t)=>Cw(5920370,0xb7a6a0,K(-1,2.4,t)))],n=Array.from({length:29},(e,t)=>new F(o0(1.7,.95,t/28),t/28*11));return t.push($(new ol(n,16).translate(27,1.2,4),(e,t)=>Math.floor((t-1.2)/2.2)%2?Cw(0xff4f4a,0xff4f4a,0):Cw(0xfffaf0,0xfffaf0,0))),t.push(gT(27,12.4,4,2.7,.35,2.7,.15,3359070),gT(27,13.4,4,1.3,1.7,1.3,.5,0xfff0b0,1)),t.push($(new ol([[1.25,0],[.8,.7],[0,1.2]].map(([e,t])=>new F(e,t)),14).translate(27,14.2,4),()=>Cw(0xff4f4a,0xff4f4a,0))),e.push([27,13.4,4,7,0xffe08a]),t}function xT(){let e=new sl(170,62,44,18).rotateX(-Math.PI/2).translate(0,0,-23),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getZ(e)+1.6*Math.sin(n*.12),i=K(-38,-54,r)*(6+5*Math.sin(n*.07+1));t.setY(e,o0(-2.4,1.15,K(8,-4,r))+i+.12*Tw(n*.6,0,r*.6,2))}return e.computeVertexNormals(),$(e,(e,t,n)=>n<-39?Cw(6270570,4164210,K(3,9,t)):Cw(0xd9b983,0xffe9b8,K(-.6,.8,t)))}function ST(){let e=h3(61),t=[];for(let n of[-38,-30,-24,-8.5,7.5,13,19.5,36,43]){let r=Z(e,-5.5,-2.5),i=Z(e,4.6,7),a=Z(e,-1.2,1.2);t.push($(eT([hT(n,.8,r),hT(n+a*.3,i*.5,r),hT(n+a,i,r)],e=>.26-e*.12,6,5),(e,t)=>Cw(8017464,0xc39a6b,.5+.5*Math.sin(t*8))));for(let o=0;o<8;o++){let s=o*.785+e()*.3,c=hT(Math.cos(s),0,Math.sin(s)),l=eT([hT(n+a,i,r),hT(n+a+c.x*1.2,i+.75,r+c.z*1.2),hT(n+a+c.x*2.5,i-.5,r+c.z*2.5)],e=>.3*Math.sin(Math.min(1,e*1.1+.12)*3)+.03,3,3);t.push($(l,(e,t,i)=>Cw(3119704,9428063,Math.hypot(e-n-a,i-r)/2.6)))}}return t}function CT(){let e=h3(70),t=[];for(let n=0;n<13;n++){let r=-11+n*3.1+Z(e,-.7,.7),i=Z(e,-2.5,1.2),a=g3(e,[0xff5f57,0xffc53d,4178920,0xff7ac0]);if(Math.abs(r-27)<6)continue;let o=new ol([[1.25,0],[.8,.42],[0,.66]].map(([e,t])=>new F(e,t)),12).translate(r,2,i);t.push($(o,(e,t,n)=>Math.sin(Math.atan2(n-i,e-r)*6+.26)>0?Cw(a,a,0):Cw(0xffffff,0xffffff,0))),t.push($(eT([hT(r,.4,i),hT(r,1.3,i),hT(r,2.5,i)],()=>.05,4,1),()=>Cw(0xffffff,0xffffff,0)))}return t}var wT={x:0,y:11.6,z:-13,r:8.6,cabins:12};function TT(){let e=[];for(let t of[-.8,.8])for(let[n,r]of[[wT.r,.17],[wT.r*.55,.1]])e.push($(new cl(n,r,6,44).translate(0,0,t),()=>Cw(0xffffff,0xffffff,0),()=>.25));for(let t=0;t<wT.cabins;t++){let n=t/wT.cabins*6.283,r=Math.cos(n)*wT.r,i=Math.sin(n)*wT.r;for(let t of[-.8,.8])e.push($(eT([hT(0,0,t),hT(r/2,i/2,t),hT(r,i,t)],()=>.075,4,1),()=>Cw(0xff8fb8,0xff8fb8,0),()=>.35))}return e.push($(Ew(2,1,0,1).scale(.9,.9,1.3).translate(0,-.9,0),()=>Cw(0xffd34d,0xffd34d,0),()=>.7)),ww(e)}function ET(){return[-1,1].flatMap(e=>[-1.4,1.4].map(t=>$(eT([hT(wT.x,wT.y,wT.z+t),hT(e*2.4,wT.y/2,wT.z+t*1.2),hT(e*4.8,.6,wT.z+t*1.5)],()=>.26,6,2),()=>Cw(0xf4f8ff,0xf4f8ff,0))))}var eE={id:`beach`,water:{sunny:{top:[6551018,.95],mid:[0xfb0e0,.84],low:[693980,.74],sun:[0xfff0be,.7],skyTop:[25308,.95],skyLow:[8378623,.9],above:[0xd2f8ff,.46],below:[0x9adcd0,.36],key:[0xffeecb,1]},dusk:{top:[4892912,.7],mid:[1202348,.72],low:[732280,.7],sun:[9425151,.42],skyTop:[2372750,.8],skyLow:[0xff9a78,.85],above:[7319807,.42],below:[2903216,.32],key:[0xc8dcff,.5]},deep:{top:[1724328,.5],mid:[729698,.62],low:[330278,.8],sun:[5940991,.2],skyTop:[461616,.9],skyLow:[4864668,.6],above:[4158680,.3],below:[2760568,.26],key:[8829183,.2]}},ground:{sand:0xffd79a,rock:9209524,nightSand:3561640,nightRock:2897270,dust:[2283775,0xc05cff],ripples:.8},props:uT,skyline:function(){let e=[],t=new ws,n=e_({vertexColors:!0,glow:.85,gloss:.35,rim:8228095,far:!0}),r=new ns(ww([xT(),...vT(e),...bT(e),...ET()]),n),i=new ns(ww([...yT(e),...ST(),...CT()]),n),a=new ns(TT(),n);a.position.set(wT.x,wT.y,wT.z);let o=new pc($(Ew(1,1,0,1).scale(.85,.8,.75).translate(0,-1.7,0),(e,t)=>Cw(0xffffff,0xd8e4ff,K(0,-.6,t)),(e,t)=>t>-1.05&&t<-.65?1:.1),n,wT.cabins),s=[0xff5f57,0xffc53d,4178920,0xff7ac0];for(let e=0;e<wT.cabins;e++)o.setColorAt(e,new z(s[e%4]));t.add(r,i,a,o);for(let e of[r,i,a,o])e.frustumCulled=!1;let c=new R;return{group:t,light:[0xffa050,1.1],update(n,r,s){let l=n.time*.16,{z:u}=t.position,d=o0(.25,1,s);a.rotation.z=l;for(let e=0;e<wT.cabins;e++){let t=l+e/wT.cabins*6.283,n=wT.x+Math.cos(t)*wT.r,r=wT.y+Math.sin(t)*wT.r;o.setMatrixAt(e,c.makeTranslation(n,r,wT.z)),wg.addFar(n,r,u+wT.z+1,1.7,e%2?0xff6fb8:0xffd36a,.75*d)}i.visible=r<260,o.instanceMatrix.needsUpdate=!0;let f=r>160?3:1,p=1+K(60,300,r)*2.5;for(let t=0;t<e.length;t+=f){let[n,r,i,a,o]=e[t];wg.addFar(n,r,u+i,a*p,o,(r<0?.4:.6)*d)}}}}},tE={beach:eE},nE=e=>tE[e]??eE,rE={shape:{value:new nr(500,545,1e5,0)}},iE=46,aE=.33,oE=e=>K(rE.shape.value.x-10,rE.shape.value.y,e);function sE(e,t){let{x:n,y:r,z:i}=rE.shape.value,a=Math.abs(e),o=e<0?-1:1,s=oE(t),c=.28*Math.sin(e*.31+t*.17)+.22*Math.sin(t*.39-e*.23)+.12*Math.sin(e*.9+t*.61),l=a+3*Math.sin(t*.053+o)+1.5*Math.sin(t*.17+o*2),u=K(10,32,l)*(6+2.2*Math.sin(t*.071+o*1.3))*(1-s),d=K(10,30,l)*15*s,f=K(n-4+2*Math.sin(e*.4),n+9,t)*(1-K(r-18,r+2*Math.sin(e*.3),t))*4,p=(Math.floor(f)+K(.3,.8,f%1))*4.25,m=-11.3+c+u-d-p,h=1-K(-14,30,t),g=K(i-46,i-2,t);return m*(1-h)*(1-g)-2.2*h+.9*g}var cE=`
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
}`,lE=430,uE=165,dE=36,fE=5;function pE(){let e=new ws,t=new Map;e.name=`city`;let n=null,r=null,i=uE,a=!1;return{group:e,prepare(i,a){r!==a&&(n&&e.remove(n.group),t.has(i)||t.set(i,i.skyline()),n=t.get(i),e.add(n.group),r=a)},update(t){if(H.townLight.value.setRGB(0,0,0),!n)return;let{swim:r}=t,o=r.phase===`arrival`,s=o0(lE,uE,a0(r.progress*1.08));if(o&&(a||(i=s),s=o0(i,dE,K(0,fE,r.phaseT))),a=o,rE.shape.value.z=o?t.z+s:1e5,e.visible=t.show===null&&(t.camera.position.y>-.6||s<130),!e.visible)return;e.position.set(0,0,0),n.group.position.z=-s;let c=o?1:K(0,.5,r.gloom);n.update(t,s,c),H.town.value.x=s,H.townLight.value.setHex(n.light[0]).multiplyScalar(n.light[1]*c)}}}var mE=16,hE=9,gE=7,_E={low:0,mid:1,high:2},vE=5,yE=new R,bE=new on,xE=new gi,SE=new I,CE=new I,wE=new z,TE={x:0,y:0,z:0,yaw:0,tilt:0,size:1,tall:1,color:0xffffff};function EE(){let e=new ws;e.name=`scenery`;let t=[],n=1,r=1e3,i=`high`,a=[],o=new Int32Array(gE).fill(-1e6),s=new Map;function c(e,t){let n=s.get(e)??[];return s.set(e,n),n[t]??=e.shape(t)}function l(){for(let{mesh:n}of t)e.remove(n),n.material.dispose(),n.dispose();t=[],o.fill(-1e6)}function u(){l();for(let n of a)for(let r of n.props){let a=r.count[i];if(!a)continue;let o=new pc(c(r,_E[i]),e_(r.look),a*gE);o.name=`${n.id}: ${r.name}`,o.instanceMatrix.setUsage(xt),o.instanceColor=new ac(new Float32Array(a*gE*3),3),o.instanceColor.setUsage(xt),o.frustumCulled=!1,e.add(o);let s=a*gE;t.push({prop:r,look:n,mesh:o,perChunk:a,matrices:new Float32Array(s*16),colors:new Float32Array(s*3),halos:new Float32Array(s*vE),exists:new Uint8Array(s)})}}function d(e,i,a,s,c){o[e]=i;let l=i*mE,u={z:l,long:mE,share:l/r,deep:oE(l+mE/2),floorAt:sE};for(let[r,o]of t.entries()){let{prop:t,look:l,perChunk:d}=o,f=h3(n*7919+i*131+r*17),p=e*d;for(let e=0;e<d;e++){let n=p+e,r=f()<c?s:a;Object.assign(TE,{yaw:f()*6.283,tilt:0,size:1,tall:1,color:0xffffff}),o.exists[n]=Number(r===l.id&&t.place(TE,f,u,e)),o.exists[n]&&(SE.set(TE.x,TE.y,-TE.z),bE.setFromEuler(xE.set(TE.tilt,TE.yaw,TE.tilt*.6)),yE.compose(SE,bE,CE.set(TE.size,TE.tall,TE.size)).toArray(o.matrices,n*16),wE.setHex(TE.color).toArray(o.colors,n*3),t.halo&&o.halos.set([TE.x,TE.y+t.halo.up*TE.tall,TE.z,TE.color,t.halo.radius*TE.size],n*vE))}}}function f(){for(let{mesh:e,matrices:n,colors:r,exists:i}of t){let t=e.instanceMatrix.array,a=e.instanceColor.array,o=0;for(let e=0;e<i.length;e++)if(i[e]){for(let r=0;r<16;r++)t[o*16+r]=n[e*16+r];for(let t=0;t<3;t++)a[o*3+t]=r[e*3+t];o++}e.count=o,e.visible=o>0,e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0}}function p(e){let n=H.gloom.value;if(!(n<.2)){for(let{prop:{halo:r},halos:i,exists:a}of t)if(r)for(let t=0;t<i.length;t+=vE){let o=i[t+3],s=e.z-i[t+2];if(!a[t/vE]||s>2)continue;let c=(i[t]*7.13+i[t+2]*3.7)%1,l=Math.min(1,Math.max(0,(n-.22-.3*Math.abs(c))*12));l&&wg.add(i[t],i[t+1],s,i[t+4],o,r.strength*l*(.8+.2*Math.sin(e.time*1.3+c*40)))}}}return{group:e,warm(e,t){for(let n of e)for(let e of n.props)e.count[t]&&c(e,_E[t])},restart(e,t){n=e,r=t,o.fill(-1e6)},use(e){let t=e.length===a.length&&e.every((e,t)=>e===a[t]);a=e,t||u()},update(t){e.position.z=t.z;let n=Math.floor((t.z-hE)/mE),{themeMix:r}=t.swim,i=nE(t.swim.theme).id,a=nE(t.swim.nextTheme).id,s=!1;for(let e=n;e<n+gE;e++){let t=(e%gE+gE)%gE;o[t]!==e&&(d(t,e,i,a,r),s=!0)}s&&f(),p(t)},setTier(e){e!==i&&(i=e,u())},dispose(){l();for(let e of s.values())for(let t of e)t?.dispose();s.clear()}}}var eD=14,tD=74,nD={low:[36,52],mid:[42,60],high:[52,76]},rD={sand:{value:new z},shore:{value:new z},rock:{value:new z},dustA:{value:new z},dustB:{value:new z},ripples:{value:.7}};function iD([e,t]){let n=[],r=[],i=114/t;for(let r=0;r<=t;r++)for(let t=0;t<=e;t++){let a=t/e*2-1;n.push(tD*(a*.45+a*a*a*.55),0,eD-r*i)}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let i=n*(e+1)+t,a=i+e+1;r.push(i,i+1,a,a,i+1,a+1)}let a=new _o;return a.setAttribute(`position`,new co(n,3)),a.setIndex(r),{g:a,step:i}}function aD(){let e={value:0},t=new ps({uniforms:{...hg,uLand:rE.shape,uSlide:e,uSand:rD.sand,uShore:rD.shore,uRock:rD.rock,uDustA:rD.dustA,uDustB:rD.dustB,uRipples:rD.ripples},vertexShader:`${fg}${pg}${cE}
      uniform float uSlide;
      varying vec4 vHaze, vCaustic, vLamp;
      varying vec3 vN, vPlace;
      varying vec4 vMix;
      varying vec3 vDrink;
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
        vPlace = vec3(p.x, p.y, p.z - uTravel);
        float deep = deepAt(at.y);
        float far = length(p - cameraPosition);
        vMix = vec4(
          smoothstep(0.96, 0.8, vN.y) * 0.8 + deep * 0.35 + smoothstep(12.0, 26.0, abs(p.x)) * 0.18,
          exp(min(p.y, 0.0) * 0.045),
          1.0 / (1.0 + dot(p - uMe, p - uMe) * 0.006),
          smoothstep(60.0, 12.0, far));
        // Seen from above, water drinks the red light first: sand turns turquoise with depth.
        vDrink = cameraPosition.y > 0.0 ? exp(min(p.y, 0.0) * vec3(0.15, 0.012, 0.02)) : vec3(1.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`${fg}${pg}
      uniform vec3 uSand, uShore, uRock, uDustA, uDustB;
      uniform float uRipples;
      varying vec4 vHaze, vCaustic, vLamp;
      varying vec3 vN, vPlace;
      varying vec4 vMix;
      varying vec3 vDrink;
      void main() {
        vec4 fine = texture2D(uTile, vPlace.xz / 6.0);
        vec4 wide = texture2D(uTile, vPlace.zx / 40.0);
        float rock = smoothstep(0.44, 0.58, vMix.x + (wide.g - 0.5) * 1.3 + (fine.g - 0.5) * 0.6);
        rock *= smoothstep(-0.6, -3.0, vPlace.y);
        vec3 base = mix(mix(uShore, uSand, smoothstep(-0.5, -3.5, vPlace.y)) * (0.82 + 0.36 * wide.g), uRock * (0.55 + 0.9 * fine.g), rock);
        float ripple = (fine.b - 0.5) * uRipples * (1.0 - rock * 0.7) * vMix.w;
        vec3 n = normalize(vN + vec3(ripple * 0.25, 0.0, ripple * 0.9));
        float key = max(dot(n, uKeyDir), 0.0);
        float net = causticAt(vCaustic.xy, vCaustic.zw) * uCaustics;
        vec3 light = mix(uLightLow, uLightTop, n.y * 0.5 + 0.5) + uLightKey * vMix.y * (key * 0.75 + net * 2.1);
        light += vec3(1.0, 0.93, 0.76) * vLamp.w * (max(dot(n, vLamp.xyz), 0.0) * 1.6 + 0.35);
        vec3 c = mix(vHaze.rgb, base * light * vDrink, vHaze.a);
        // Living dust: sleeps in the sun, wakes with the dark and shines where the swimmer passes.
        float on = smoothstep(0.28, 0.6, uGloom + (wide.g - 0.5) * 0.5);
        if (on > 0.0) {
          float dots = fine.a * (0.35 + 0.65 * sin(uTime * 0.9 + wide.b * 9.0 + wide.g * 14.0) * 0.5 + 0.33);
          float threads = smoothstep(0.5, 0.9, wide.a + texture2D(uTile, vPlace.xz / 15.0).a * 0.6) * 0.5;
          vec3 dust = mix(uDustA, uDustB, smoothstep(0.42, 0.58, wide.g));
          c += dust * (dots + threads) * on * (0.22 + 1.5 * vMix.z) * vHaze.a;
        }
        gl_FragColor = vec4(finish(c), 1.0);
      }`}),{g:n,step:r}=iD(nD.high),i=new ns(n,t);return i.name=`floor`,i.frustumCulled=!1,i.renderOrder=1,{mesh:i,update(t){rE.shape.value.w=t.z,e.value=(t.z%r+r)%r},setTier(e){i.geometry.dispose(),{g:n,step:r}=iD(nD[e]),i.geometry=n},dispose(){i.geometry.dispose(),t.dispose()}}}var oD=[`top`,`mid`,`low`,`sun`,`skyTop`,`skyLow`,`above`,`below`,`key`],sD={top:H.top.value,mid:H.mid.value,low:H.low.value,sun:H.sunGlow.value,skyTop:H.skyTop.value,skyLow:H.skyLow.value,above:H.lightTop.value,below:H.lightLow.value,key:H.lightKey.value},cD=([e,t])=>new z(e).multiplyScalar(t),lD=e=>Object.fromEntries(oD.map(t=>[t,cD(e[t])])),uD=e=>({sand:new z(e.sand),rock:new z(e.rock),nightSand:new z(e.nightSand),nightRock:new z(e.nightRock),dustA:new z(e.dust[0]),dustB:new z(e.dust[1])}),dD=new Map;function fD(e){let t=dD.get(e);if(!t){let{sunny:n,dusk:r,deep:i}=e.water;dD.set(e,t={moments:[lD(n),lD(r),lD(i)],ground:uD(e.ground)})}return t}var pD=.0155,mD=new z,hD=new z;function gD(e,t,n,r){let[i,a,o]=t.moments;return r<.5?e.lerpColors(i[n],a[n],r*2):e.lerpColors(a[n],o[n],r*2-1)}function _D(e,t,n,r,i,a){let{swim:o}=e,s=a0(i),c=fD(t),l=fD(n);H.time.value=e.time%3600,H.gloom.value=s,H.travel.value=(e.z%240+240)%240,H.fog.value.x=pD*(1+a*a*30),H.me.value.set(e.x,e.y,0);for(let e of oD)gD(mD,c,e,s),r>0&&mD.lerp(gD(hD,l,e,s),r),sD[e].copy(mD);let u=Math.exp(Math.min(e.camera.position.y,0)*o0(.028,.012,s));for(let e of[H.top.value,H.mid.value,H.low.value])e.multiplyScalar(u);for(let[e,t,n]of[[`sand`,`sand`,`nightSand`],[`rock`,`rock`,`nightRock`],[`dustA`,`dustA`,`dustA`],[`dustB`,`dustB`,`dustB`]])mD.lerpColors(c.ground[t],c.ground[n],K(.02,.38,s)),r>0&&mD.lerp(hD.lerpColors(l.ground[t],l.ground[n],K(.02,.38,s)),r),rD[e].value.copy(mD);rD.shore.value.lerpColors(c.ground.sand,l.ground.sand,r),rD.ripples.value=o0(t.ground.ripples,n.ground.ripples,r),H.rim.value=K(.15,.75,s)*.85,H.caustics.value=1-K(.1,.72,s);let d=K(.35,.7,s);H.lamp.value.set(e.x,e.y+.25,-.9,d*1.9);let{me:f}=o;H.lampDir.value.set(a0(f.vx*.02,-.25,.25),a0(f.vy*.02,-.3,.2)-.2,-1).normalize()}function vD(){let e=new _o;e.setAttribute(`position`,new co([-1,-1,0,3,-1,0,-1,3,0],3));let t=new ps({uniforms:hg,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vec3 ray = vec3(position.x / projectionMatrix[0][0], position.y / projectionMatrix[1][1], -1.0);
        vDir = ray * mat3(viewMatrix);
        gl_Position = vec4(position.xy, 0.99999, 1.0);
      }`,fragmentShader:`${fg}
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
      }`}),n=new ns(e,t);return n.name=`backdrop`,n.frustumCulled=!1,n.renderOrder=3,{mesh:n,dispose(){e.dispose(),t.dispose()}}}var yD={low:9,mid:13,high:16},bD={low:70,mid:130,high:210},xD=110,SD=[3729663,0xff62d8,0x9a7bff,5111747];function CD(){let e=new ol([[0,1],[.35,.96],[.68,.78],[.92,.42],[1,.05],[.9,-.1],[.72,.02],[.4,.3],[0,.42]].map(([e,t])=>new F(e,t)),14);$(e,(e,t)=>bw(.55+.45*Math.max(0,1-Math.abs(t-.1)*1.6)),(e,t)=>t<.12?1:.42);let t=[e];for(let e=0;e<7;e++){let n=e/7*6.283,r=Math.cos(n)*.55,i=Math.sin(n)*.55,a=[],o=[],s=1.8+e%3*.7;for(let e=0;e<=6;e++){let t=e/6,c=.075*(1-t*.8);a.push(r-Math.sin(n)*c,-t*s,i+Math.cos(n)*c,r+Math.sin(n)*c,-t*s,i-Math.cos(n)*c),e&&o.push(e*2-2,e*2,e*2-1,e*2-1,e*2,e*2+1)}let c=new _o;c.setAttribute(`position`,new co(a,3)),c.setIndex(o),c.computeVertexNormals(),$(c,()=>bw(.8),(e,t)=>.75+t*.2),t.push(c)}return ww(t)}function wD(){let e=new _o;return e.setAttribute(`position`,new co([0,0,.5,0,.2,.1,.09,0,.12,0,-.18,.1,-.09,0,.12,0,0,-.34,0,.2,-.58,0,-.18,-.58],3)),e.setIndex([0,2,1,0,3,2,0,4,3,0,1,4,5,1,2,5,2,3,5,3,4,5,4,1,5,6,7,5,7,6]),e.computeVertexNormals(),e}function TD(){let e=h3(19),t=new ws,n=new pc(CD(),e_({vertexColors:!0,glow:.85,gloss:.5,doubleSide:!0,rim:0xb8c8ff,vertex:{bend:`
        float beat = sin(uTime * 1.6 + instanceMatrix[3].x * 3.0 + min(transformed.y, 0.0) * 0.9);
        float skirt = 1.0 - clamp(transformed.y, 0.0, 1.0);
        transformed.xz *= 1.0 + 0.16 * beat * skirt;
        transformed.y += 0.1 * beat * skirt;
        transformed.x += sin(uTime * 1.1 + transformed.y * 1.7 + instanceMatrix[3].z) * 0.22 * max(-transformed.y, 0.0);`}}),yD.high),r=Array.from({length:yD.high},(t,n)=>({x:(n%2?1:-1)*Z(e,14,34),y:Z(e,-13,-3),z:n/yD.high*xD*5%xD,size:Z(e,.8,2.1),color:g3(e,SD),beat:e()*6}));r.forEach((e,t)=>n.setColorAt(t,new z(e.color)));let i=new Float32Array(bD.high*4),a=new pc(wD(),e_({color:0xffffff,gloss:1,vertex:{pars:`attribute vec4 aStart;`,bend:`
        float swarm = floor(aStart.w * 6.0);
        float side = mod(swarm, 2.0) * 2.0 - 1.0;
        float round = uTime * (0.32 + 0.05 * swarm) + aStart.x * 6.283;
        vec3 middle = vec3(side * (19.0 + swarm * 1.6), -4.5 - mod(swarm * 1.7, 4.0), mod(swarm * 20.0 + uTravel, 120.0) - 100.0);
        vec3 ring = vec3(cos(round), 0.0, sin(round));
        float wide = 2.2 + 2.6 * aStart.y;
        transformed.x += sin(uTime * 11.0 + aStart.x * 50.0 + transformed.z * 4.0) * 0.12 * (0.5 - transformed.z);
        transformed *= 0.75 + 0.5 * aStart.z;
        mat3 face = mat3(ring.x, 0.0, ring.z, 0.0, 1.0, 0.0, -ring.z, 0.0, ring.x);
        transformed = face * transformed + middle + ring * wide * vec3(1.0, 1.0, 1.7);
        transformed.y += (aStart.z - 0.5) * 3.2 + sin(round * 2.0 + swarm) * 0.7;
        objectNormal = face * objectNormal;`}}),bD.high);for(let t=0;t<i.length;t++)i[t]=e();a.geometry.setAttribute(`aStart`,new ac(i,4));let o=new R,s=new z;for(let e=0;e<bD.high;e++)a.setMatrixAt(e,o),a.setColorAt(e,s.setHex([0xffd34d,0x9fd8ff,0xffa06a][Math.floor(i[e*4+3]*6)%3]));n.frustumCulled=a.frustumCulled=!1,n.name=`far jellyfish`,a.name=`far fish`,t.add(n,a);let c=new R;return{group:t,update(e){let t=H.gloom.value,i=K(.22,.6,t);if(a.visible=t<.7,n.visible=i>0,i){for(let t=0;t<n.count;t++){let a=r[t],o=((a.z+e.z)%xD+xD)%xD-100,s=a.y+Math.sin(e.time*.5+a.beat)*.8,l=a.size*i;n.setMatrixAt(t,c.makeScale(l,l,l).setPosition(a.x,s,o)),wg.add(a.x,s+l*.2,o,l*3,a.color,.4*i*(.85+.15*Math.sin(e.time*1.6+a.x*3)))}n.instanceMatrix.needsUpdate=!0}},setTier(e){n.count=yD[e],a.count=bD[e]},dispose(){for(let e of[n,a])e.geometry.dispose(),e.material.dispose(),e.dispose()}}}var ED={low:9,mid:14,high:20},eO=80;function tO(){let e=new El,t=h3(8),n=ED.high,r=new Float32Array(n*4);for(let e=0;e<n;e++)r.set([Z(t,-24,24),e/n*eO*3.236%eO,Z(t,.8,2.6),t()],e*4);e.setAttribute(`position`,new co([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setAttribute(`aSeed`,new ac(r,4)),e.setIndex([0,1,2,0,2,3]);let i=new ps({uniforms:hg,transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`${fg}
      attribute vec4 aSeed;
      varying vec2 vAt;
      varying vec3 vShine;
      void main() {
        float z = mod(aSeed.y + uTravel, ${eO}.0) - 74.0;
        // All shafts lean away from the sun, so they seem to come out of it.
        vec3 axis = normalize(vec3(aSeed.x * 0.012 - 0.2, -1.0, 0.42));
        float down = position.y;
        vec3 p = vec3(aSeed.x, 0.0, z) + axis * down * 15.0;
        vec3 side = normalize(cross(axis, p - cameraPosition));
        p += side * position.x * aSeed.z * (0.7 + down * 1.3);
        vAt = vec2(position.x, down);
        float far = length(p - cameraPosition);
        float dance = 0.55 + 0.45 * sin(uTime * (0.35 + aSeed.w * 0.4) + aSeed.w * 40.0);
        vShine = (uTop * 0.4 + uSunGlow * 0.55) * dance * smoothstep(7.0, 20.0, far) * smoothstep(72.0, 40.0, far) * mix(0.42, 0.75, uGloom);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      varying vec2 vAt;
      varying vec3 vShine;
      void main() {
        float across = 1.0 - vAt.x * vAt.x;
        float fade = (1.0 - vAt.y) * smoothstep(0.0, 0.3, vAt.y);
        gl_FragColor = vec4(vShine * across * across * fade * 1.3, 1.0);
      }`}),a=new ns(e,i);return a.name=`shafts`,a.frustumCulled=!1,a.renderOrder=8,{mesh:a,update(e){a.visible=e.camera.position.y<0},setTier(t){e.instanceCount=ED[t]},dispose(){e.dispose(),i.dispose()}}}var nO=[[1.5,1.6,.06],[5,3.2,.055],[11,5.4,.05]];function rO(){let{x:e,y:t,z:n,w:r}=H.lamp.value,i=H.lampDir.value;if(r>.01)for(let[a,o,s]of nO)wg.add(e+i.x*a,t+i.y*a,n+i.z*a,o,0xbfe6ff,s*r)}var iO={low:150,mid:260,high:420};function aO(){let e=new El,t=h3(3),n=new Float32Array(iO.high*4);for(let e=0;e<n.length;e++)n[e]=t();e.setAttribute(`position`,new co([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setAttribute(`aSeed`,new ac(n,4)),e.setIndex([0,1,2,0,2,3]);let r={value:0},i=new ps({uniforms:{...hg,uStretch:r},transparent:!0,depthWrite:!1,blending:2,vertexShader:`${fg}${pg}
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
      }`}),a=new ns(e,i);return a.name=`specks`,a.frustumCulled=!1,a.renderOrder=9,{mesh:a,update(e){a.visible=e.camera.position.y<.3,r.value=e.reduced?0:e.swim.me.speed*.012},setTier(t){e.instanceCount=iO[t]},dispose(){e.dispose(),i.dispose()}}}function oO(e,t,n){return .13*Math.sin(t*.41888+n*1.3+e*.15)+.08*Math.sin(t*.70686-n*1.7+e*.52)+.05*Math.sin(e*.9+n*1.1)}var sO=`${fg}
float waveAt(vec2 p) {
  return 0.13 * sin(p.y * 0.41888 + uTime * 1.3 + p.x * 0.15) + 0.08 * sin(p.y * 0.70686 - uTime * 1.7 + p.x * 0.52) + 0.05 * sin(p.x * 0.9 + uTime * 1.1);
}
varying vec3 vWorld;
varying vec2 vSea;
void main() {
  vec3 p = position;
  p.x += cameraPosition.x;
  vSea = vec2(p.x, p.z - uTravel);
  float far = length(p.xz - cameraPosition.xz);
  p.y = waveAt(vec2(p.x, uTravel - p.z)) * smoothstep(70.0, 12.0, far);
  vWorld = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,cO=`${fg}
uniform sampler2D uRipple;
varying vec3 vWorld;
varying vec2 vSea;
vec4 rippleAt() {
  vec4 a = texture2D(uRipple, vSea / 12.0 + vec2(uTime * 0.012, uTime * 0.045));
  vec4 b = texture2D(uRipple, vSea.yx / 30.0 + vec2(-uTime * 0.02, uTime * 0.013));
  return vec4((a.xy + b.yx - 1.0), (a.z + b.z) * 0.5, a.w * 0.6 + b.w * 0.4);
}`,lO=`${cO}
void main() {
  vec4 r = rippleAt();
  vec3 v = normalize(vWorld - cameraPosition);
  // Flat rays mirror the sea. Steep rays leave the water, and there the sky shows through a round window.
  // The real window starts at 41 degrees. Here it starts lower, so that it is in view while swimming.
  float steep = v.y + dot(v.xz, r.xy) * 0.55;
  float window = smoothstep(0.24, 0.56, steep) * 0.85;
  vec3 mirror = waterColor(normalize(vec3(v.x + r.x * 0.6, -v.y * 0.6 + r.y * 0.35, v.z)));
  mirror = mix(mirror, uTop, 0.16 + 0.42 * smoothstep(0.52, 0.75, r.z));
  vec3 out_ = normalize(vec3(v.x + r.x * 0.5, v.y + 0.15, v.z + r.y * 0.5));
  float s = max(dot(out_, uSunDir), 0.0);
  float s2 = s * s; s2 *= s2; s2 *= s2;
  float s3 = s2 * s2; s3 *= s3;
  vec3 sky = mix(uTop * 1.15, uSkyLow, smoothstep(0.35, 0.9, steep) * 0.7) + uSunGlow * (s2 * 0.8 + s3 * 2.2);
  vec3 c = mix(mirror, sky, window);
  // Near the eye the skin shows its net of ripples, like the light on the ground.
  float net = min(texture2D(uTile, vSea / 7.5 + vec2(uTime * 0.03, -uTime * 0.021)).r, texture2D(uTile, vSea / 10.0 - vec2(uTime * 0.024, uTime * 0.03)).r);
  c += (uTop * 0.8 + uSunGlow * 0.5) * net * smoothstep(0.1, 0.45, v.y) * 1.1;
  // Thin bright lines where a crest catches the light.
  float crest = smoothstep(0.6, 0.78, r.z + steep * 0.12);
  c += (uTop * 0.35 + uSunGlow * (0.12 + s2)) * crest * (0.35 + window);
  // The far rows are too coarse for the haze, so it is worked out for each pixel: no line at the horizon.
  gl_FragColor = vec4(finish(haze(c, vWorld)), 1.0);
}`,uO=`${cO}
uniform vec3 uTown, uTownLight;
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
  cover = max(cover, smoothstep(40.0, 80.0, far));
  // The open sea stays blue as far as the eye reaches and only softens at the horizon.
  c = mix(c, mix(uMid, uSkyLow, 0.35), smoothstep(40.0, 420.0, far) * 0.85);
  gl_FragColor = vec4(finish(c), cover);
}`,dO={low:[20,44],mid:[24,52],high:[30,66]};function fO([e,t]){let n=[],r=[];for(let r=0;r<=t;r++){let i=r/t,a=12-i*34-i*i*i*i*580;for(let t=0;t<=e;t++){let r=t/e*2-1;n.push((r*.3+r*r*r*.7)*260,0,a)}}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let i=n*(e+1)+t,a=i+e+1;r.push(i,i+1,a,a,i+1,a+1)}let i=new _o;return i.setAttribute(`position`,new co(n,3)),i.setIndex(r),i}var pO=.45;function mO(){let e={value:null},t={...hg,uRipple:e,uTown:H.town,uTownLight:H.townLight},n=new ns(new _o,new ps({uniforms:t,vertexShader:sO,fragmentShader:lO,side:1})),r=new ns(n.geometry,new ps({uniforms:t,vertexShader:sO,fragmentShader:uO,side:0,transparent:!0,depthWrite:!1}));n.name=`surface from below`,r.name=`surface from above`,n.renderOrder=2,r.renderOrder=5,n.frustumCulled=r.frustumCulled=!1;let i=new ws;return i.add(n,r),{group:i,setRipples(t){e.value=t},update(e){let t=e.camera.position.y;n.visible=t<pO,r.visible=t>-.45},setTier(e){n.geometry.dispose(),n.geometry=r.geometry=fO(dO[e])},dispose(){n.geometry.dispose(),n.material.dispose(),r.material.dispose()}}}var hO=256,gO=Math.PI*2,_O=e=>Math.max(0,Math.min(255,Math.round(e*255))),vO=e=>e*e*(3-2*e);function yO(e,t){let n=new ic(e,hO,hO,ee);return n.wrapS=n.wrapT=i,n.minFilter=f,n.magFilter=u,n.generateMipmaps=!0,n.anisotropy=t,n.needsUpdate=!0,n}function bO(e,t){let n=h3(t),r=Array.from({length:e*e},()=>n()),i=(t,n)=>r[(n%e+e)%e*e+(t%e+e)%e];return(t,n)=>{let r=t*e,a=n*e,o=Math.floor(r),s=Math.floor(a),c=vO(r-o),l=vO(a-s);return(i(o,s)*(1-c)+i(o+1,s)*c)*(1-l)+(i(o,s+1)*(1-c)+i(o+1,s+1)*c)*l}}function xO(e,t){let n=h3(t),r=Array.from({length:e*e},()=>[n(),n()]);return(t,n)=>{let i=t*e,a=n*e,o=Math.floor(i),s=Math.floor(a),c=9,l=9;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let u=r[((s+t)%e+e)%e*e+((o+n)%e+e)%e],d=Math.hypot(o+n+u[0]-i,s+t+u[1]-a);d<c?(l=c,c=d):d<l&&(l=d)}return l-c}}function SO(e){let t=new Uint8Array(hO*hO*4),n=xO(6,5),r=bO(5,11),i=bO(5,12),a=bO(4,21),o=bO(9,22),s=bO(20,23),c=bO(64,24);for(let e=0;e<hO;e++)for(let l=0;l<hO;l++){let u=l/hO,d=e/hO,f=(e*hO+l)*4,p=r(u,d)-.5,m=i(u,d)-.5,h=n(u+p*.16+1,d+m*.16+1);t[f]=_O(Math.exp(-h*7)*.95+Math.exp(-h*2.2)*.22-.06);let g=a(u,d)*.5+o(u,d)*.3+s(u,d)*.2;t[f+1]=_O(g);let _=Math.sin(gO*(d*7+p*.9+.35*Math.sin(gO*u)+.1*Math.sin(gO*(u*3+d))));t[f+2]=_O(.5+.36*Math.sign(_)*Math.abs(_)**.8+(c(u,d)-.5)*.26)}let l=h3(77);for(let e=0;e<150;e++){let n=e%5,r=l(),i=(n/5+.12*Math.sin(gO*(r+n*.3))+(l()-.5)*.12+1)*hO,a=r*hO,o=1+l()*l()*2.6,s=.35+l()*.65;for(let e=-5;e<=5;e++)for(let n=-5;n<=5;n++){let r=(Math.round(i)+n+hO*2)%hO,c=((Math.round(a)+e+hO*2)%hO*hO+r)*4+3;t[c]=Math.max(t[c],_O(s*Math.exp(-(n*n+e*e)/(o*o))))}}return yO(t,e)}function CO(e){let t=h3(31),n=new Float32Array(hO*hO),r=Array.from({length:26},(e,n)=>{let r=1+n*.42,i=(t()-.5)*2.3,a=Math.round(Math.sin(i)*r),o=Math.round(Math.cos(i)*r)||1;return{kx:a,ky:o,phase:t()*gO,size:1/Math.hypot(a,o)**1.15}}),i=r.reduce((e,t)=>e+t.size,0);for(let e=0;e<hO;e++)for(let t=0;t<hO;t++){let a=0;for(let n of r)a+=n.size*(1-Math.abs(Math.sin(Math.PI*(n.kx*t+n.ky*e)/hO+n.phase))*2);n[e*hO+t]=a/i}let a=new Uint8Array(hO*hO*4),o=(e,t)=>n[(t+hO)%hO*hO+(e+hO)%hO],s=xO(9,41),c=bO(6,42);for(let e=0;e<hO;e++)for(let t=0;t<hO;t++){let n=(e*hO+t)*4,r=t/hO,i=e/hO;a[n]=_O(.5+(o(t+1,e)-o(t-1,e))*7),a[n+1]=_O(.5+(o(t,e+1)-o(t,e-1))*7),a[n+2]=_O(.5+o(t,e)*.9),a[n+3]=_O(Math.exp(-s(r+c(r,i)*.1+1,i+1)*6)*.8+(c(r,i)-.4)*.5)}return yO(a,e)}var wO=.55;function TO(){let e=new _o;e.setAttribute(`position`,new co([-1,-1,0,3,-1,0,-1,3,0],3));let t={value:9},n={value:1.6},r=new ps({uniforms:{...hg,uLine:t,uWide:n},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vAt; void main() { vAt = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`${fg}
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
      }`}),i=new ns(e,r),a=new I;return i.name=`waterline`,i.frustumCulled=!1,i.renderOrder=30,{mesh:i,update(e){let r=e.camera,{x:o,y:s,z:c}=r.position,l=oO(o,H.travel.value-c,H.time.value);r.getWorldDirection(a);let u=Math.asin(a.y),d=Math.atan((l-s)/wO);t.value=Math.tan(Math.max(-1.4,Math.min(1.4,d-u)))/Math.tan(r.fov*Math.PI/360),n.value=r.aspect,i.visible=e.show===null&&Math.abs(t.value)<1.15},dispose(){e.dispose(),r.dispose()}}}var EO={low:2,mid:4,high:8};function ek(){let e=new ws;e.name=`sea`;let t=vD(),n=aD(),r=mO(),i=tO(),a=aO(),o=TD(),s=EE(),c=pE(),l=TO();e.add(t.mesh,n.mesh,r.group,i.mesh,a.mesh,o.group,s.group,c.group,l.mesh);let u=[n,r,i,a,o,s,c,l],d=[n,r,i,a,o,s],f=new Map,p=null,m=`high`,h=0;return{group:e,async prepare(t,n,i,a,o){H.tile.value||(H.tile.value=SO(EO[m]),await o()),p||(r.setRipples(p=CO(EO[m])),await o());let l=[...new Set([...t.themes,`beach`].map(nE))];for(let e of a)s.warm(l,e),await o();s.use(l);for(let[e,t]of f)t.group.visible=l.includes(e);for(let r of l){if(r.extra&&!f.has(r)){let t=r.extra();t.setTier(m),f.set(r,t),e.add(t.group)}await f.get(r)?.prepare(t,n,i)}await o(),c.prepare(l[0],t.city)},begin(e,t){(function(e){rE.shape.value.set(e*aE,e*aE+iE,1e5,0)})(t),s.restart(e,t),h=0},light(e,t){let{swim:n}=e;h=n.phase===`arrival`?K(0,3,n.phaseT):0,_D(e,nE(n.theme),nE(n.nextTheme),n.themeMix,n.gloom+(.46-n.gloom)*h,t)},update(e){for(let t of u)t.update(e);rO();for(let t of f.values())t.group.visible&&t.update(e)},setTier(e){m=e;for(let t of d)t.setTier(e);for(let t of f.values())t.setTier(e)},dispose(){for(let e of[t,n,r,i,a,o,s,l,...f.values()])e.dispose();H.tile.value?.dispose(),p?.dispose(),H.tile.value=null}}}var tk=4.4,nk=[],rk=()=>new Promise(e=>{let t=setTimeout(e,60);requestAnimationFrame(()=>{clearTimeout(t),e()})});function ik(){let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return``;let t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)??``);return e.getExtension(`WEBGL_lose_context`)?.loseContext(),n}function ak(e,n){let r=lw(ik(),navigator.maxTouchPoints>0),i=new dg({canvas:e,antialias:!0,alpha:!1,stencil:!1,powerPreference:`high-performance`});i.debug.checkShaderErrors=!1;let a=new ec,o=CC(),s=ek(),c=hw();a.matrixWorldAutoUpdate=!0,a.add(s.group,wg.mesh,...n.map(e=>e.group));let l={swim:c.swim,x:0,y:0,z:0,lead:0,dt:0,time:0,camera:o.camera,reduced:!1,show:null},u=0,d=0,f=0,p=0,m=0,h=!1,g=!1,_=null,v=``,y=0,b=!1,x=new Set;function S(e,t){try{t()}catch(t){if(x.has(e))return;x.add(e),console.error(`scene: ${e} failed`,t)}}function C(e){s.setTier(e);for(let t of n)S(t.group.name||`part`,()=>t.setTier(e))}C(r.tier);function w(){let t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight),a=r.fit(t,n);(t!==u||n!==d||a!==f)&&(u=t,d=n,f=a,i.setPixelRatio(a),i.setSize(t,n,!1),o.resize(t,n),r.settle())}function T(){let e=performance.now();m&&!y&&r.frame((e-m)/1e3)&&(C(r.tier),w()),m=e}function E(e,t,n,i){(_!==e||v!==t)&&(_!==e&&s.begin(n,i),_=e,v=t,o.cut(),r.settle())}function D(e,t){s.light(l,t),wg.clear(),S(`sea`,()=>s.update(l));for(let t of n)S(t.group.name||`part`,()=>{for(let n of e)t.event?.(n,l);t.update(l)});wg.flush(),i.render(a,o.camera)}function ee(){let e=[];a.traverse(t=>{e.push([t,t.visible,t.frustumCulled]),t.visible=!0,t.frustumCulled=!1}),i.render(a,o.camera);for(let[t,n,r]of e)t.visible=n,t.frustumCulled=r;i.render(a,o.camera)}async function O(e,t,c,l=()=>{}){y++;try{l(.05),w();let u=.05;await s.prepare(e,t,c,r.reachable(),()=>(l(u=Math.min(.5,u+.08)),rk()));for(let[r,i]of n.entries()){try{await i.prepare(e,t,c)}catch(e){console.error(`scene: a part could not prepare`,e)}l(.5+.25*(r+1)/n.length),await rk()}if(h||g)return;l(.78),await i.compileAsync(a,o.camera),l(.9),ee(),await te(),b=!0,l(1)}finally{y--,r.settle(1.5)}}async function te(){let e=i.getContext(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush();for(let n=0;t&&n<60&&!h&&(await rk(),e.getSyncParameter(t,e.SYNC_STATUS)!==e.SIGNALED);n++);t&&e.deleteSync(t)}let ne=e=>{e.preventDefault(),h=!0},re=()=>{h=!1,u=0,r.settle(2)};return e.addEventListener(`webglcontextlost`,ne),e.addEventListener(`webglcontextrestored`,re),{prepare:O,draw:function(e,n,r,i){if(h||g)return;T(),w(),E(e,`swim`,e.setup.seed,e.length);let{me:a}=e,s=i*t;l.dt=Math.min(r,.05),p+=l.dt,Object.assign(l,{swim:e,lead:s,time:p,show:null,x:a.x+a.vx*s,y:a.y+a.vy*s,z:a.z+a.speed*s}),o.camera.view?.enabled&&o.camera.clearViewOffset();for(let e of n)o.event(e,l.reduced);o.follow(l),D(n,0)},show:function(e,t){if(h||g)return;if(!b){y||O(c.setup,``,``);return}T(),w(),E(c.swim,e.type,c.setup.seed,c.length),l.dt=Math.min(t,.05),p+=l.dt;let n=c.step(e,l.dt,o.halfWidth(tk)),{me:r}=n;Object.assign(l,{swim:n,lead:0,time:p,show:e,x:r.x,y:r.y,z:r.z});let{camera:i}=o,a=+!l.reduced;e.type===`title`?(i.view?.enabled&&i.clearViewOffset(),o.stand(Math.sin(p*.17)*.5*a,-4+Math.sin(p*.23)*.3*a,tk,0,-4.25,-9)):(i.setViewOffset(u,d,u*.29,0,u,d),o.stand(0,r.y+.6,4.3,0,r.y-.1,0)),D(nk,c.veil)},resize:w,metresPerPixel:()=>o.metresPerPixel(),setReduced(e){l.reduced=e},stats:()=>({tier:r.tier,calls:i.info.render.calls,triangles:i.info.render.triangles,dpr:f}),dispose(){g=!0,e.removeEventListener(`webglcontextlost`,ne),e.removeEventListener(`webglcontextrestored`,re);for(let e of n)e.dispose();s.dispose(),a.traverse(e=>{let{geometry:t,material:n}=e;t?.dispose();for(let e of[n].flat())e?.dispose()}),i.dispose()}}}var ok=Object.assign({"./bosses/index.ts":v2,"./creatures/index.ts":_C});async function sk(e){return ak(e,Object.values(ok).flatMap(e=>Object.entries(e).filter(([e])=>e.startsWith(`create`)).flatMap(([,e])=>e())))}export{sk as createScene};