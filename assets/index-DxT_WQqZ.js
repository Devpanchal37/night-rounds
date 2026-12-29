var ir=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)ir(n,r,{get:e[r],enumerable:!0});return t&1||ir(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ys=1e3,bl=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,M=1031,N=1033,P=33776,F=33777,ee=33778,I=33779,L=35840,te=35841,R=35842,ne=35843,z=36196,re=37492,ie=37496,ae=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,et=36284,tt=36285,nt=36286,rt=2300,it=2301,B=2302,at=2303,ot=2400,st=2401,V=2402,ct=3200,lt=`srgb`,H=`srgb-linear`,ut=`linear`,dt=`srgb`,ft=7680,pt=35044,mt=2e3;function ht(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var gt={};function _t(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function vt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=vt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=vt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function yt(...e){let t=e.join(` `);t in gt||(gt[t]=!0,U(...e))}var bt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},xt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},St=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ct=1234567,wt=Math.PI/180,Tt=180/Math.PI;function Et(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(St[e&255]+St[e>>8&255]+St[e>>16&255]+St[e>>24&255]+`-`+St[t&255]+St[t>>8&255]+`-`+St[t>>16&15|64]+St[t>>24&255]+`-`+St[n&63|128]+St[n>>8&255]+`-`+St[n>>16&255]+St[n>>24&255]+St[r&255]+St[r>>8&255]+St[r>>16&255]+St[r>>24&255]).toLowerCase()}function en(e,t,n){return Math.max(t,Math.min(n,e))}function tn(e,t){return(e%t+t)%t}function nn(e,t,n){return(1-n)*e+n*t}function rn(e){return 2**Math.floor(Math.log2(e))}function an(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function on(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=an(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function sn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=an(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var cn={DEG2RAD:wt,RAD2DEG:Tt,generateUUID:Et,clamp:en,euclideanModulo:tn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:nn,damp:function(e,t,n,r){return nn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(tn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Ct=e);let t=Ct+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*wt},radToDeg:function(e){return e*Tt},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:rn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:sn,denormalize:on},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return un.copy(this).projectOnVector(e),this.sub(un)}reflect(e){return this.sub(un.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(en(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},un=new K,dn=new ln,fn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return yt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pn.makeScale(e,t)),this}rotate(e){return yt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pn.makeRotation(-e)),this}translate(e,t){return yt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pn=new fn,mn=new fn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hn=new fn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gn=function(){let e={enabled:!0,workingColorSpace:H,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ut:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[H]:{primaries:t,whitePoint:r,transfer:ut,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:mn,fromXYZ:hn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),e}();function _n(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yn,bn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yn===void 0&&(yn=ht(`canvas`)),yn.width=e.width,yn.height=e.height;let t=yn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ht(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_n(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_n(t[e]/255)*255):t[e]=_n(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xn=0,Sn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xn++}),this.uuid=Et(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Cn(r[t].image)):e.push(Cn(r[t]))}else e=Cn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Cn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var wn=0,Tn=new K,En=class e extends xt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=bl,i=bl,a=c,o=u,s=E,l=d,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=Et(),this.name=``,this.source=new Sn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=s,this.internalFormat=null,this.type=l,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tn).x}get height(){return this.source.getSize(Tn).y}get depth(){return this.source.getSize(Tn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ys:e.x-=Math.floor(e.x);break;case bl:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ys:e.y-=Math.floor(e.y);break;case bl:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null,En.DEFAULT_MAPPING=300,En.DEFAULT_ANISOTROPY=1;var er=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=en(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=en(this.x,e.x,t.x),this.y=en(this.y,e.y,t.y),this.z=en(this.z,e.z,t.z),this.w=en(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=en(this.x,e,t),this.y=en(this.y,e,t),this.z=en(this.z,e,t),this.w=en(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(en(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tr=class extends xt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new er(0,0,e,t),this.scissorTest=!1,this.viewport=new er(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new En({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Sn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},nr=class extends tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=bl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends En{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=bl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ar=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),i=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cr,e,lr)}lookAt(e,t,n){let r=this.elements;return fr.subVectors(e,t),fr.lengthSq()===0&&(fr.z=1),fr.normalize(),ur.crossVectors(n,fr),ur.lengthSq()===0&&(Math.abs(n.z)===1?fr.x+=1e-4:fr.z+=1e-4,fr.normalize(),ur.crossVectors(n,fr)),ur.normalize(),dr.crossVectors(fr,ur),r[0]=ur.x,r[4]=dr.x,r[8]=fr.x,r[1]=ur.y,r[5]=dr.y,r[9]=fr.y,r[2]=ur.z,r[6]=dr.z,r[10]=fr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=or.set(r[0],r[1],r[2]).length(),o=or.set(r[4],r[5],r[6]).length(),s=or.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sr.copy(this);let c=1/a,l=1/o,u=1/s;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=l,sr.elements[5]*=l,sr.elements[6]*=l,sr.elements[8]*=u,sr.elements[9]*=u,sr.elements[10]*=u,t.setFromRotationMatrix(sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new K,sr=new ar,cr=new K(0,0,0),lr=new K(1,1,1),ur=new K,dr=new K,fr=new K,pr=new ar,mr=new ln,hr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-en(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(en(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mr.setFromEuler(this),this.setFromQuaternion(mr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hr.DEFAULT_ORDER=`XYZ`;var gr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_r=0,vr=new K,yr=new ln,br=new ar,xr=new K,Sr=new K,Cr=new K,wr=new ln,Tr=new K(1,0,0),Er=new K(0,1,0),ei=new K(0,0,1),ti={type:`added`},ni={type:`removed`},ri={type:`childadded`,child:null},ii={type:`childremoved`,child:null},ai=!0,oi=!0,si=class e extends xt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=Et(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new hr,r=new ln,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ar},normalMatrix:{value:new fn}}),this.matrix=new ar,this.matrixWorld=new ar,this.matrixAutoUpdate=ai,this.matrixWorldAutoUpdate=oi,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Tr,e)}rotateY(e){return this.rotateOnAxis(Er,e)}rotateZ(e){return this.rotateOnAxis(ei,e)}translateOnAxis(e,t){return vr.copy(e).applyQuaternion(this.quaternion),this.position.add(vr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tr,e)}translateY(e){return this.translateOnAxis(Er,e)}translateZ(e){return this.translateOnAxis(ei,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Sr,xr,this.up):br.lookAt(xr,Sr,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(br),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?W(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Cr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,wr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi=e}};si.DEFAULT_UP=new K(0,1,0);var ci=class extends si{constructor(){super(),this.isGroup=!0,this.type=`Group`}},li={type:`move`},ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(li)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},di={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fi={h:0,s:0,l:0},pi={h:0,s:0,l:0};function mi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gn.workingColorSpace){return this.r=e,this.g=t,this.b=n,gn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gn.workingColorSpace){if(e=tn(e,1),t=en(t,0,1),n=en(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mi(i,r,e+1/3),this.g=mi(i,r,e),this.b=mi(i,r,e-1/3)}return gn.colorSpaceToWorking(this,r),this}setStyle(e,t=lt){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=di[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return gn.workingToColorSpace(hi.copy(this),e),Math.round(en(hi.r*255,0,255))*65536+Math.round(en(hi.g*255,0,255))*256+Math.round(en(hi.b*255,0,255))}getHexString(e=lt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gn.workingColorSpace){gn.workingToColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gn.workingColorSpace){return gn.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=lt){gn.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(pi),fi.s===0&&(fi.h=pi.h),pi.s===0&&(pi.h=fi.h);let n=nn(fi.h,pi.h,t),r=nn(fi.s,pi.s,t),i=nn(fi.l,pi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new q;q.NAMES=di;var gi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},_i=class extends si{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new K,yi=new K,bi=new K,xi=new K,Si=new K,Ci=new K,wi=new K,Ti=new K,Ei=new K,ea=new K,ta=new er,na=new er,ra=new er,ia=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vi.subVectors(e,t),r.cross(vi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vi.subVectors(r,t),yi.subVectors(n,t),bi.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(yi),s=vi.dot(bi),c=yi.dot(yi),l=yi.dot(bi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)!==null&&xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xi.x),s.addScaledVector(a,xi.y),s.addScaledVector(o,xi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ta.setScalar(0),na.setScalar(0),ra.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ta,i.x),a.addScaledVector(na,i.y),a.addScaledVector(ra,i.z),a}static isFrontFacing(e,t,n,r){return vi.subVectors(n,t),yi.subVectors(e,t),vi.cross(yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),vi.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Si.subVectors(r,n),Ci.subVectors(i,n),Ti.subVectors(e,n);let s=Si.dot(Ti),c=Ci.dot(Ti);if(s<=0&&c<=0)return t.copy(n);Ei.subVectors(e,r);let l=Si.dot(Ei),u=Ci.dot(Ei);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Si,a);ea.subVectors(e,i);let f=Si.dot(ea),p=Ci.dot(ea);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ci,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Si,a).addScaledVector(Ci,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},aa=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sa):sa.fromBufferAttribute(r,t),sa.applyMatrix4(e.matrixWorld),this.expandByPoint(sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,sa),sa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),ga.subVectors(this.max,ha),la.subVectors(e.a,ha),ua.subVectors(e.b,ha),da.subVectors(e.c,ha),!ba(ya,la,ua,da,ga)))return!1;fa.subVectors(ua,la),pa.subVectors(da,ua),ma.subVectors(la,da);let t=[0,-fa.z,fa.y,0,-pa.z,pa.y,0,-ma.z,ma.y,fa.z,0,-fa.x,pa.z,0,-pa.x,ma.z,0,-ma.x,-fa.y,fa.x,0,-pa.y,pa.x,0,-ma.y,ma.x,0];return ba(t,la,ua,da,ga)?(_a.crossVectors(fa,pa),t=[_a.x,_a.y,_a.z],ba(t,la,ua,da,ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oa=[new K,new K,new K,new K,new K,new K,new K,new K],sa=new K,ca=new aa,la=new K,ua=new K,da=new K,fa=new K,pa=new K,ma=new K,ha=new K,ga=new K,_a=new K,va=new K,ya=[1,0,0,0,1,0,0,0,1];function ba(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){va.fromArray(e,a);let o=i.x*Math.abs(va.x)+i.y*Math.abs(va.y)+i.z*Math.abs(va.z),s=t.dot(va),c=n.dot(va),l=r.dot(va);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xa=new K,Sa=new G,Ca=0,wa=class extends xt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pt,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:an(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?on(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?sn(e,this.array):Math.round(e*t)}},Ta=class extends wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},eo=class extends wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},to=new aa,no=new K,ro=new K,io=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?to.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(no,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ro)),this.expandByPoint(no.copy(e.center).sub(ro)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ao=0,oo=new ar,so=new si,co=new K,lo=new aa,uo=new aa,fo=new K,po=new K,mo=new K,ho=class e extends xt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=Et(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new fn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oo.makeRotationFromQuaternion(e),this.applyMatrix4(oo),this}rotateX(e){return oo.makeRotationX(e),this.applyMatrix4(oo),this}rotateY(e){return oo.makeRotationY(e),this.applyMatrix4(oo),this}rotateZ(e){return oo.makeRotationZ(e),this.applyMatrix4(oo),this}translate(e,t,n){return oo.makeTranslation(e,t,n),this.applyMatrix4(oo),this}scale(e,t,n){return oo.makeScale(e,t,n),this.applyMatrix4(oo),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new eo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,lo.min),mo.addVectors(this.boundingBox.max,lo.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(lo.min),this.boundingBox.expandByPoint(lo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(lo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(lo.min,uo.min),mo.addVectors(lo.max,uo.max),lo.expandByPoint(po),lo.expandByPoint(mo)):(lo.expandByPoint(uo.min),lo.expandByPoint(uo.max))}lo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fo.fromBufferAttribute(a,t),o&&(co.fromBufferAttribute(e,t),fo.add(co)),r=Math.max(r,n.distanceToSquared(fo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fo.fromBufferAttribute(e,t),fo.normalize(),e.setXYZ(t,fo.x,fo.y,fo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wa(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=pt,this.updateRanges=[],this.version=0,this.uuid=Et()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_o(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_o(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _o(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Et()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var vo=new K,yo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:an(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix4(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyNormalMatrix(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.transformDirection(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){_t(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new wa(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_t(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?on(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?sn(e,this.data.array):Math.round(e*t)}},bo=new K,xo=new K,So=new fn,Co=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bo.subVectors(n,t).cross(xo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||So.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wo=0,To=class extends xt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=Et(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ft,this.stencilZFail=ft,this.stencilZPass=ft,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Eo=class extends To{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},es,ts=new K,ns=new K,rs=new K,is=new G,as=new G,os=new ar,ss=new K,cs=new K,ls=new K,us=new G,ds=new G,fs=new G,ps=class extends si{constructor(e=new Eo){if(super(),this.isSprite=!0,this.type=`Sprite`,es===void 0){es=new ho;let e=new go(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);es.setIndex([0,1,2,0,2,3]),es.setAttribute(`position`,new yo(e,3,0,!1)),es.setAttribute(`uv`,new yo(e,2,3,!1))}this.geometry=es,this.material=e,this.center=new G(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&W(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ns.setFromMatrixScale(this.matrixWorld),os.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-rs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ms(ss.set(-.5,-.5,0),rs,a,ns,r,i),ms(cs.set(.5,-.5,0),rs,a,ns,r,i),ms(ls.set(.5,.5,0),rs,a,ns,r,i),us.set(0,0),ds.set(1,0),fs.set(1,1);let o=e.ray.intersectTriangle(ss,cs,ls,!1,ts);if(o===null&&(ms(cs.set(-.5,.5,0),rs,a,ns,r,i),ds.set(0,1),(o=e.ray.intersectTriangle(ss,ls,cs,!1,ts))===null))return;let s=e.ray.origin.distanceTo(ts);s<e.near||s>e.far||t.push({distance:s,point:ts.clone(),uv:ia.getInterpolation(ts,ss,cs,ls,us,ds,fs,new G),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ms(e,t,n,r,i,a){is.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?as.copy(is):(as.x=a*is.x-i*is.y,as.y=i*is.x+a*is.y),e.copy(t),e.x+=as.x,e.y+=as.y,e.applyMatrix4(os)}var hs=new K,gs=new K,_s=new K,vs=new K,n=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gs.copy(e).add(t).multiplyScalar(.5),_s.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(gs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(_s),o=vs.dot(this.direction),s=-vs.dot(_s),c=vs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gs).addScaledVector(_s,d),f}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),r=hs.dot(hs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,I=T-P*D,L=E-F*D,te=O-P*A,R=k-F*A,ne=j-P*N,z=M-F*N,re=ne*R-z*te,ie=I*z-L*ne,ae=te*L-R*I;if(r){if(re<0||ie<0||ae<0)return null}else if((re<0||ie<0||ae<0)&&(re>0||ie>0||ae>0))return null;let oe=re+ie+ae;if(oe===0)return null;let se=ee*(re*D+ie*A+ae*N);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bs=class extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xs=new ar,Ss=new n,Cs=new io,ws=new K,Ts=new K,Es=new K,ec=new K,tc=new K,nc=new K,rc=new K,ic=new G,ac=new G,oc=new G,sc=new er,cc=new er,lc=new K,uc=new K,dc=class extends si{constructor(e=new ho,t=new bs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){cc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(sc.fromBufferAttribute(a[e],t),o?cc.addScaledVector(sc,r):cc.addScaledVector(sc.sub(n),r))}n.add(cc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(i),Ss.copy(e.ray).recast(e.near),Cs.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Cs,ws)===null||Ss.origin.distanceToSquared(ws)>(e.far-e.near)**2)||(xs.copy(i).invert(),Ss.copy(e.ray).applyMatrix4(xs),(n.boundingBox===null||Ss.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Ts),e.getVertexAttribute(`position`,c,Es),e.getVertexAttribute(`position`,l,ec);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;uc.copy(s),uc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(uc);return c<n.near||c>n.far?null:{distance:c,point:uc.clone(),object:e}}(e,t,n,r,Ts,Es,ec,lc);if(u){let t=new K;ia.getBarycoord(lc,Ts,Es,ec,t),i&&(e.getVertexAttribute(`uv`,s,ic),e.getVertexAttribute(`uv`,c,ac),e.getVertexAttribute(`uv`,l,oc),u.uv=new G().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ic),e.getVertexAttribute(`uv1`,c,ac),e.getVertexAttribute(`uv1`,l,oc),u.uv1=new G().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z)),o&&(e.getVertexAttribute(`normal`,s,tc),e.getVertexAttribute(`normal`,c,nc),e.getVertexAttribute(`normal`,l,rc),u.normal=new K().addScaledVector(tc,t.x).addScaledVector(nc,t.y).addScaledVector(rc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};ia.getNormal(Ts,Es,ec,n.normal),u.face=n,u.barycoord=t}return u}var pc=class extends En{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mc=class extends wa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hc=new ar,gc=new ar,_c=[],vc=new aa,yc=new ar,bc=new dc,xc=new io,Sc=class extends dc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,yc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new aa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hc),vc.copy(e.boundingBox).applyMatrix4(hc),this.boundingBox.union(vc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new io),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hc),xc.copy(e.boundingSphere).applyMatrix4(hc),this.boundingSphere.union(xc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bc.geometry=this.geometry,bc.material=this.material,bc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(n),e.ray.intersectsSphere(xc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,hc),gc.multiplyMatrices(n,hc),bc.matrixWorld=gc,bc.raycast(e,_c);for(let e=0,n=_c.length;e<n;e++){let n=_c[e];n.instanceId=i,n.object=this,t.push(n)}_c.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pc(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cc=new io,wc=new G(.5,.5),Tc=new K,Ec=class{constructor(e=new Co,t=new Co,n=new Co,r=new Co,i=new Co,a=new Co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cc)}intersectsSprite(e){return Cc.center.set(0,0,0),Cc.radius=.7071067811865476+wc.distanceTo(e.center),Cc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Tc.x=r.normal.x>0?e.max.x:e.min.x,Tc.y=r.normal.y>0?e.max.y:e.min.y,Tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},el=new ar,tl=class e{constructor(){this.coordinateSystem=mt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];el.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ec),n[e].setFromProjectionMatrix(el,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ec),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nl=class extends To{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rl=new ar,il=new n,al=new io,ol=new K,sl=class extends si{constructor(e=new ho,t=new nl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),al.radius+=i,e.ray.intersectsSphere(al)===!1)return;rl.copy(r).invert(),il.copy(e.ray).applyMatrix4(rl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ol.fromBufferAttribute(l,n),cl(ol,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ol.fromBufferAttribute(l,a),cl(ol,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cl(e,t,n,r,i,a,o){let s=il.distanceSqToPoint(e);if(s<n){let n=new K;il.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ll=class extends En{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ul=class extends En{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dl=class extends En{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fl=class extends dl{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pl=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ml=class e extends ho{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new eo(c,3)),this.setAttribute(`normal`,new eo(l,3)),this.setAttribute(`uv`,new eo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hl=class e extends ho{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new eo(a,3)),this.setAttribute(`normal`,new eo(o,3)),this.setAttribute(`uv`,new eo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gl=class e extends ho{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new eo(u,3)),this.setAttribute(`normal`,new eo(d,3)),this.setAttribute(`uv`,new eo(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_l=class e extends gl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){U(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new G:new K);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new ar;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(en(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(en(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yl=class extends vl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},r=class extends yl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function xl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Sl=new K,Cl=new K,wl=new xl,Tl=new xl,El=new xl,eu=class extends vl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(Cl.subVectors(n[0],n[1]).add(n[0]),s=Cl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Sl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Sl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),wl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Tl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),El.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(wl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Tl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),El.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(wl.calc(o),Tl.calc(o),El.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function nu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function ru(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var iu=class extends vl{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ru(e,n.x,r.x,i.x,a.x),ru(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},au=class extends vl{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ru(e,n.x,r.x,i.x,a.x),ru(e,n.y,r.y,i.y,a.y),ru(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ou=class extends vl{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},su=class extends vl{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cu=class extends vl{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(nu(e,n.x,r.x,i.x),nu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lu=class extends vl{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(nu(e,n.x,r.x,i.x),nu(e,n.y,r.y,i.y),nu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uu=Object.freeze({__proto__:null,ArcCurve:r,CatmullRomCurve3:eu,CubicBezierCurve:iu,CubicBezierCurve3:au,EllipseCurve:yl,LineCurve:ou,LineCurve3:su,QuadraticBezierCurve:cu,QuadraticBezierCurve3:lu,SplineCurve:class extends vl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(tu(a,o.x,s.x,c.x,l.x),tu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}}}),du=class e extends ho{constructor(e=[new G(0,-.5),new G(.5,0),new G(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=en(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new G,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new eo(a,3)),this.setAttribute(`uv`,new eo(o,2)),this.setAttribute(`normal`,new eo(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},fu=class e extends ho{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pu=class e extends ho{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new eo(p,3)),this.setAttribute(`normal`,new eo(m,3)),this.setAttribute(`uv`,new eo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mu=class e extends ho{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new eo(c,3)),this.setAttribute(`normal`,new eo(l,3)),this.setAttribute(`uv`,new eo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},hu=class e extends ho{constructor(e=new lu(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,s=new K,c=new G,l=new K,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new eo(u,3)),this.setAttribute(`normal`,new eo(d,3)),this.setAttribute(`uv`,new eo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new uu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function gu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vu(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _u(e){let t={};for(let n=0;n<e.length;n++){let r=gu(e[n]);for(let e in r)t[e]=r[e]}return t}function vu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gn.workingColorSpace}var bu={clone:gu,merge:_u},xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cu=class extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=Su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new er().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new fn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ar().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wu=class extends Cu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Tu=class extends To{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eu=class extends To{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ed=class extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ct,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},td=class extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var id=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ad=class extends id{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ot,endingEnd:ot}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case st:i=e,o=2*t-n;break;case V:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case st:a=e,s=2*n-t;break;case V:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},od=class extends id{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},sd=class extends id{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cd=class extends id{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=dd(n,t,g,y,r);i[p]=ld(x,o,_,b,m)}return i}};function ld(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ud(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function dd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ld(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ud(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=nd(t,this.TimeBufferType),this.values=nd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nd(e.times,Array),values:nd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rd(e.settings)&&(n.settings={inTangents:nd(e.settings.inTangents,Array),outTangents:nd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ad(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case it:t=this.InterpolantFactoryMethodLinear;break;case B:t=this.InterpolantFactoryMethodSmooth;break;case at:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return it;case this.InterpolantFactoryMethodSmooth:return B;case this.InterpolantFactoryMethodBezier:return at}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rd(this.settings)&&(pd(this.settings.inTangents,e),pd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rd(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===B,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function md(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fd.prototype.ValueTypeName=``,fd.prototype.TimeBufferType=Float32Array,fd.prototype.ValueBufferType=Float32Array,fd.prototype.DefaultInterpolation=it;var hd=class extends fd{constructor(e,t,n){super(e,t,n)}};hd.prototype.ValueTypeName=`bool`,hd.prototype.ValueBufferType=Array,hd.prototype.DefaultInterpolation=rt,hd.prototype.InterpolantFactoryMethodLinear=void 0,hd.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends fd{constructor(e,t,n,r){super(e,t,n,r)}};gd.prototype.ValueTypeName=`color`;var _d=class extends fd{constructor(e,t,n,r){super(e,t,n,r)}};_d.prototype.ValueTypeName=`number`;var vd=class extends id{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ln.slerpFlat(i,0,a,c-o,a,c,s);return i}},yd=class extends fd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vd(this.times,this.values,this.getValueSize(),e)}};yd.prototype.ValueTypeName=`quaternion`,yd.prototype.InterpolantFactoryMethodSmooth=void 0;var bd=class extends fd{constructor(e,t,n){super(e,t,n)}};bd.prototype.ValueTypeName=`string`,bd.prototype.ValueBufferType=Array,bd.prototype.DefaultInterpolation=rt,bd.prototype.InterpolantFactoryMethodLinear=void 0,bd.prototype.InterpolantFactoryMethodSmooth=void 0;var xd=class extends fd{constructor(e,t,n,r){super(e,t,n,r)}};xd.prototype.ValueTypeName=`vector`;var Sd=class extends si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cd=new ar,wd=new K,Td=new K,Ed=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new ar,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ec,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new er(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(wd),Td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Td),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Cd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Cd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ef=new K,tf=new ln,nf=new K,rf=class extends si{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ar,this.projectionMatrix=new ar,this.projectionMatrixInverse=new ar,this.coordinateSystem=mt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ef,tf,nf),nf.x===1&&nf.y===1&&nf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ef,tf,nf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ef,tf,nf),nf.x===1&&nf.y===1&&nf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ef,tf,nf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},af=new K,of=new G,sf=new G,cf=class extends rf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tt*2*Math.atan(Math.tan(wt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){af.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(af.x,af.y).multiplyScalar(-e/af.z),af.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(af.x,af.y).multiplyScalar(-e/af.z)}getViewSize(e,t){return this.getViewBounds(e,of,sf),t.subVectors(sf,of)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lf=class extends Ed{constructor(){super(new cf(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Tt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},uf=class extends Sd{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new lf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},df=class extends Ed{constructor(){super(new cf(90,1,.5,500)),this.isPointLightShadow=!0}},ff=class extends Sd{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new df}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},pf=class extends rf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mf=class extends Sd{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},hf=-90,gf=1,_f=class extends si{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cf(hf,gf,e,t);r.layers=this.layers,this.add(r);let i=new cf(hf,gf,e,t);i.layers=this.layers,this.add(i);let a=new cf(hf,gf,e,t);a.layers=this.layers,this.add(a);let o=new cf(hf,gf,e,t);o.layers=this.layers,this.add(o);let s=new cf(hf,gf,e,t);s.layers=this.layers,this.add(s);let c=new cf(hf,gf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vf=class extends cf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yf=RegExp(`[\\[\\]\\.:\\/]`,`g`),bf=`[^\\[\\]\\.:\\/]`,xf=`((?:WC+[\\/:])*)`.replace(`WC`,bf),Sf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bf),Cf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bf),wf=RegExp(`^`+xf+`([^\\[\\]:\\/]+)?`+Sf+Cf+`$`),Tf=[`material`,`materials`,`bones`,`map`],Ef=[`__proto__`,`constructor`,`prototype`],ep=class{constructor(e,t,n){let r=n||tp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(yf,``)}static parseTrackName(e){let t=wf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Tf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Ef.includes(r)||Ef.includes(n.objectIndex)||Ef.includes(i)||Ef.includes(a)){W(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){W(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function np(e,t,n,r){let i=function(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case N:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ee:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case ne:return Math.max(e,16)*Math.max(t,8)/4;case L:case R:return Math.max(e,8)*Math.max(t,8)/2;case z:case re:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}tp.Composite=ep,tp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},tp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},tp.prototype.GetterByBindingType=[tp.prototype._getValue_direct,tp.prototype._getValue_array,tp.prototype._getValue_arrayElement,tp.prototype._getValue_toArray],tp.prototype.SetterByBindingTypeAndVersioning=[[tp.prototype._setValue_direct,tp.prototype._setValue_direct_setNeedsUpdate,tp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tp.prototype._setValue_array,tp.prototype._setValue_array_setNeedsUpdate,tp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tp.prototype._setValue_arrayElement,tp.prototype._setValue_arrayElement_setNeedsUpdate,tp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tp.prototype._setValue_fromArray,tp.prototype._setValue_fromArray_setNeedsUpdate,tp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function rp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ip(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var ap={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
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
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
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
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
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
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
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
#include <envmap_physical_pars_fragment>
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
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
#include <envmap_physical_pars_fragment>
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
	#include <premultiplied_alpha_fragment>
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
}`},op=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ll(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ml(5,5,5),i=new Cu({name:`CubemapFromEquirect`,uniforms:gu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new dc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new _f(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},sp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _f(1,10,null),this._boxMesh=new dc(new ml(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=up(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cp(e,t,n){return new op(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:H,depthBuffer:n})}function lp(e,t,n){return new Cu({name:e,uniforms:t,vertexShader:ap.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function up(e){return lp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dp(e){return lp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fp=256,pp=256,mp=512,hp=class{constructor(e){this._cubeMapGenerator=new sp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(rn(6/i),16),fp),o=Math.min(2*a,pp),s=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-s*s/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=cp(a,!1,!1),n.texture.minFilter=c);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rn(n),pp),mp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new fn},alphaMap:{value:null},alphaMapTransform:{value:new fn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fn}},envmap:{envMap:{value:null},envMapRotation:{value:new fn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fn},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fn},alphaTest:{value:0},uvTransform:{value:new fn}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fn},alphaMap:{value:null},alphaMapTransform:{value:new fn},alphaTest:{value:0}}},gp={basic:{uniforms:_u([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:ap.meshbasic_vert,fragmentShader:ap.meshbasic_frag},lambert:{uniforms:_u([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:ap.meshlambert_vert,fragmentShader:ap.meshlambert_frag},phong:{uniforms:_u([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ap.meshphong_vert,fragmentShader:ap.meshphong_frag},standard:{uniforms:_u([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ap.meshphysical_vert,fragmentShader:ap.meshphysical_frag},toon:{uniforms:_u([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new q(0)}}]),vertexShader:ap.meshtoon_vert,fragmentShader:ap.meshtoon_frag},matcap:{uniforms:_u([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:ap.meshmatcap_vert,fragmentShader:ap.meshmatcap_frag},points:{uniforms:_u([J.points,J.fog]),vertexShader:ap.points_vert,fragmentShader:ap.points_frag},dashed:{uniforms:_u([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ap.linedashed_vert,fragmentShader:ap.linedashed_frag},depth:{uniforms:_u([J.common,J.displacementmap]),vertexShader:ap.depth_vert,fragmentShader:ap.depth_frag},normal:{uniforms:_u([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:ap.meshnormal_vert,fragmentShader:ap.meshnormal_frag},sprite:{uniforms:_u([J.sprite,J.fog]),vertexShader:ap.sprite_vert,fragmentShader:ap.sprite_frag},background:{uniforms:{uvTransform:{value:new fn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ap.background_vert,fragmentShader:ap.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fn}},vertexShader:ap.backgroundCube_vert,fragmentShader:ap.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ap.cube_vert,fragmentShader:ap.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ap.equirect_vert,fragmentShader:ap.equirect_frag},distance:{uniforms:_u([J.common,J.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ap.distance_vert,fragmentShader:ap.distance_frag},shadow:{uniforms:_u([J.lights,J.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:ap.shadow_vert,fragmentShader:ap.shadow_frag}};gp.physical={uniforms:_u([gp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fn},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fn},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fn},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fn},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fn},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fn}}]),vertexShader:ap.meshphysical_vert,fragmentShader:ap.meshphysical_frag};var _p={r:0,b:0,g:0},vp=new ar,yp=new fn;yp.set(-1,0,0,0,1,0,0,0,1);function bp(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new hp(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(_p,yu(e)),n.buffers.color.setClear(_p.r,_p.g,_p.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new dc(new ml(1,1,1),new Cu({name:`BackgroundCubeMaterial`,uniforms:gu(gp.backgroundCube.uniforms),vertexShader:gp.backgroundCube.vertexShader,fragmentShader:gp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yp),l.material.toneMapped=gn.getTransfer(i.colorSpace)!==dt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new dc(new fu(2,2),new Cu({name:`BackgroundMaterial`,uniforms:gu(gp.background.uniforms),vertexShader:gp.background.vertexShader,fragmentShader:gp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gn.getTransfer(i.colorSpace)!==dt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function xp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Sp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Cp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function wp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Co,s=new fn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Tp=256,Ep=3,em=20,tm=256,nm=16,rm=3,im=new K,am=new q,om=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=im}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(am));let h=new _f(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tp,rn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Tp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cp(e,!1,!1),n=Math.log2(e)-Ep;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=lp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/nm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-rm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(tm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${em}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function sm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new om(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new om(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new op(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function cm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&yt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function lm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function um(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function dm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function fm(e,t,n){let r=new WeakMap,i=new er;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new rr(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function pm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var mm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function hm(e,t,n,r,i,a){let o=new nr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ho;u.setAttribute(`position`,new eo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new eo([0,2,0,0,2,0],2));let d=new wu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new dc(u,d),p=new pf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new nr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new nr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new dl(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},gn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=mm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var gm=new En,_m=new dl(1,1),vm=new fl(1),ym=new rr,bm=new t,xm=new ll,Sm=[],Cm=[],wm=new Float32Array(16),Tm=new Float32Array(9),Em=new Float32Array(4);function eh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Sm[i];if(a===void 0&&(a=new Float32Array(i),Sm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function th(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function nh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function rh(e,t){let n=Cm[t];n===void 0&&(n=new Int32Array(t),Cm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ih(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(th(n,t))return;e.uniform2fv(this.addr,t),nh(n,t)}}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(th(n,t))return;e.uniform3fv(this.addr,t),nh(n,t)}}function sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(th(n,t))return;e.uniform4fv(this.addr,t),nh(n,t)}}function ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(th(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),nh(n,t)}else{if(th(n,r))return;Em.set(r),e.uniformMatrix2fv(this.addr,!1,Em),nh(n,r)}}function lh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(th(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),nh(n,t)}else{if(th(n,r))return;Tm.set(r),e.uniformMatrix3fv(this.addr,!1,Tm),nh(n,r)}}function uh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(th(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),nh(n,t)}else{if(th(n,r))return;wm.set(r),e.uniformMatrix4fv(this.addr,!1,wm),nh(n,r)}}function dh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(th(n,t))return;e.uniform2iv(this.addr,t),nh(n,t)}}function ph(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(th(n,t))return;e.uniform3iv(this.addr,t),nh(n,t)}}function mh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(th(n,t))return;e.uniform4iv(this.addr,t),nh(n,t)}}function hh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(th(n,t))return;e.uniform2uiv(this.addr,t),nh(n,t)}}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(th(n,t))return;e.uniform3uiv(this.addr,t),nh(n,t)}}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(th(n,t))return;e.uniform4uiv(this.addr,t),nh(n,t)}}function yh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function bh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?yh(_m):gm,n.setTexture2D(t||a,i)}function xh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||bm,i)}function Sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?yh(vm):xm,n.setTextureCube(t||a,i)}function Ch(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ym,i)}function wh(e,t){e.uniform1fv(this.addr,t)}function Th(e,t){let n=eh(t,this.size,2);e.uniform2fv(this.addr,n)}function Eh(e,t){let n=eh(t,this.size,3);e.uniform3fv(this.addr,n)}function eg(e,t){let n=eh(t,this.size,4);e.uniform4fv(this.addr,n)}function tg(e,t){let n=eh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ng(e,t){let n=eh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rg(e,t){let n=eh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ig(e,t){e.uniform1iv(this.addr,t)}function ag(e,t){e.uniform2iv(this.addr,t)}function og(e,t){e.uniform3iv(this.addr,t)}function sg(e,t){e.uniform4iv(this.addr,t)}function cg(e,t){e.uniform1uiv(this.addr,t)}function lg(e,t){e.uniform2uiv(this.addr,t)}function ug(e,t){e.uniform3uiv(this.addr,t)}function dg(e,t){e.uniform4uiv(this.addr,t)}function fg(e,t,n){let r=this.cache,i=t.length,a=rh(n,i),o;th(r,a)||(e.uniform1iv(this.addr,a),nh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?yh(_m):gm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function pg(e,t,n){let r=this.cache,i=t.length,a=rh(n,i);th(r,a)||(e.uniform1iv(this.addr,a),nh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||bm,a[e])}function mg(e,t,n){let r=this.cache,i=t.length,a=rh(n,i),o;th(r,a)||(e.uniform1iv(this.addr,a),nh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?yh(vm):xm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function hg(e,t,n){let r=this.cache,i=t.length,a=rh(n,i);th(r,a)||(e.uniform1iv(this.addr,a),nh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ym,a[e])}var gg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ih;case 35664:return ah;case 35665:return oh;case 35666:return sh;case 35674:return ch;case 35675:return lh;case 35676:return uh;case 5124:case 35670:return dh;case 35667:case 35671:return fh;case 35668:case 35672:return ph;case 35669:case 35673:return mh;case 5125:return hh;case 36294:return gh;case 36295:return _h;case 36296:return vh;case 35678:case 36198:case 36298:case 36306:case 35682:return bh;case 35679:case 36299:case 36307:return xh;case 35680:case 36300:case 36308:case 36293:return Sh;case 36289:case 36303:case 36311:case 36292:return Ch}}(t.type)}},_g=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return wh;case 35664:return Th;case 35665:return Eh;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return rg;case 5124:case 35670:return ig;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return sg;case 5125:return cg;case 36294:return lg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return hg}}(t.type)}},vg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},yg=/(\w+)(\])?(\[|\.)?/g;function bg(e,t){e.seq.push(t),e.map[t.id]=t}function xg(e,t,n){let r=e.name,i=r.length;for(yg.lastIndex=0;;){let a=yg.exec(r),o=yg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){bg(n,l===void 0?new gg(s,e,t):new _g(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vg(s),bg(n,e)),n=e}}}var Sg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Cg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var wg=37297,Tg=0,Eg=new fn;function e_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var t_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},n_=new K;function r_(e){return e!==``}function i_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function a_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o_=/^[ \t]*#include +<([\w\d./]+)>/gm;function s_(e){return e.replace(o_,c_)}function c_(e,t){let n=ap[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return s_(n)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u_(e){return e.replace(l_,d_)}function d_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function f_(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var p_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},m_={302:`ENVMAP_MODE_REFRACTION`},h_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function g_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return p_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:m_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:h_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(r_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(r_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(r_).join(`
`)).length>0&&(g+=`
`)):(h=[f_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(r_).join(`
`),g=[f_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ap.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=t_[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ap.colorspace_pars_fragment,function(e,t){let n=function(e){gn._getMatrix(Eg,gn.workingColorSpace,e);let t=`mat3( ${Eg.elements.map(e=>e.toFixed(4))} )`;switch(gn.getTransfer(e)){case ut:return[t,`LinearTransferOETF`];case dt:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(gn.getLuminanceCoefficients(n_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${n_.x.toFixed(4)}, ${n_.y.toFixed(4)}, ${n_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(r_).join(`
`)),o=s_(o),o=i_(o,n),o=a_(o,n),s=s_(s),s=i_(s,n),s=a_(s,n),o=u_(o),s=u_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Cg(i,i.VERTEX_SHADER,v),x=Cg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=e_(i,b,`vertex`),n=e_(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Sg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,wg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var __=0,v_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new y_(e),t.set(e,n)),n}},y_=class{constructor(e){this.id=__++,this.code=e,this.usedTimes=0}};function b_(e,t,n,r,i,a){let o=new gr,s=new v_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=gp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,I=!!x,L=I&&x.isPMREMTexture===!0,te=!!i.aoMap,R=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,z=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=me&&!!i.transmissionMap,tt=me&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,B=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=L?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,V={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:gn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:L,envMapMaxLod:L?st.length-1:null,envMapSize:L?st[0].width:null,aoMap:te,lightMap:R,bumpMap:ne,normalMap:z,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:z&&i.normalMapType===1,normalMapTangentSpace:z&&i.normalMapType===0,packedNormalMap:z&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:B,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:z&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(z||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&z===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&gn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&gn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=gp[t];n=bu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new g_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function x_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function S_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function w_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||S_),r.length>1&&r.sort(t||C_),i.length>1&&i.sort(t||C_)}}}function T_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new w_,e.set(t,[i])):n>=r.length?(i=new w_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function E_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new q};break;case`SpotLight`:n={position:new K,direction:new K,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var e1=0;function t1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function n1(e){let t=new E_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new ar,o=new ar;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(t1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=e1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function r1(e){let t=new n1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function i1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new r1(e),t.set(n,[a])):r>=i.length?(a=new r1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,s1=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],c1=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],l1=new ar,u1=new K,d1=new K;function f1(e,t,n){let r=new Ec,i=new G,o=new G,s=new er,l=new ed,u=new td,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Cu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:a1,fragmentShader:o1}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new ho;y.setAttribute(`position`,new wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new dc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){U(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new nr(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new dl(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new op(i.x),p.map.depthTexture=new fl(i.x,g)):(p.map=new nr(i.x,i.y),p.map.depthTexture=new dl(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),u1.setFromMatrixPosition(d.matrixWorld),e.position.copy(u1),d1.copy(e.position),d1.add(s1[t]),e.up.copy(c1[t]),e.lookAt(d1),e.updateMatrixWorld(),n.makeTranslation(-u1.x,-u1.y,-u1.z),l1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(l1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new nr(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function p1(e,t){let n=new function(){let t=!1,n=new er,r=null,i=new er(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ne(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=bt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ne(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),I=new er().fromArray(F),L=new er().fromArray(ee);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ne(e.DEPTH_TEST),r.setFunc(3),oe(!1),se(1),ne(e.CULL_FACE),ae(0);function ne(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function z(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let re={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};re[103]=e.MIN,re[104]=e.MAX;let ie={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ae(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(z(e.BLEND),p=!1);else if(p===!1&&(ne(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(re[n],re[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ie[r],ie[i],ie[o],ie[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function oe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function se(t){t===0?z(e.CULL_FACE):(ne(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ce(t,n,i){t?(ne(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):z(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ne,disable:z,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ae,setMaterial:function(t,a){t.side===2?z(e.CULL_FACE):ne(e.CULL_FACE);let o=t.side===1;a&&(o=!o),oe(o),t.blending===1&&t.transparent===!1?ae(0):ae(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:oe,setCullFace:se,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ce,setScissorTest:function(t){t?ne(e.SCISSOR_TEST):z(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function m1(e,t,n,r,d,f,p){let m=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new G,_=new WeakMap,v=new Set,y,b=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):ht(`canvas`)}function T(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=w(n,a));let o=t?w(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function D(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ut:gn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,x.add(t),S.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function F(e){I(e.target)}function ee(e){L(e.target)}function I(e){e.removeEventListener(`dispose`,F),P(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=b.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&b.delete(n)}r.remove(e)}(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function L(t){t.removeEventListener(`dispose`,ee),P(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&I(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),p.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=b.get(i);delete a[n.__cacheKey],p.memory.textures--}let R=0;function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=p.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function z(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=se(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=gn.getPrimaries(gn.workingColorSpace),r=i.colorSpace===``?null:gn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=T(i.image[e],!0,d.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=_e(i,m[e]);let h=m[0],g=f.convert(i.format,i.colorSpace),_=f.convert(i.type),v=A(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=M(i,h),C;if(oe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=j(i.format===O,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(i)&&i.mipmapsAutoUpdate===!0&&D(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[ys]:e.REPEAT,[bl]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},ie={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,i){let s=i.magFilter,c=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&yt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=a,c=c!==1003&&c!==1006&&i.mipmaps.length>0?o:a),e.texParameteri(n,e.TEXTURE_WRAP_S,re[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[c]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,d.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,F),N(n));let i=n.source,a=b.get(i);a===void 0&&(a={},b.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},p.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=se(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=gn.getPrimaries(gn.workingColorSpace),r=i.colorSpace===``?null:gn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=T(i.image,!1,d.maxTextureSize);r=_e(i,r);let u=f.convert(i.format,i.colorSpace),p=f.convert(i.type),m=A(i.internalFormat,u,p,i.normalized,i.colorSpace,i.isVideoTexture);oe(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=M(i,r);if(i.isDepthTexture)m=j(i.format===O,i.type),y&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,p,null));else if(i.isDataTexture){if(g.length>0){_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data);i.generateMipmaps=!1}else _?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,u,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,u,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(b){if(i.layerUpdates.size>0){let r=np(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,u,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,u,p,h.data):u===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=np(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,u,p,r.data)}else if(i.isData3DTexture)_?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,u,p,r.data);else if(i.isFramebufferTexture){if(y){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,u,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),v.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&y){let t=ve(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,p,h):n.texImage2D(e.TEXTURE_2D,t,m,u,p,h);i.generateMipmaps=!1}else if(_){if(y){let t=ve(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,u,p,r);E(i)&&i.mipmapsAutoUpdate===!0&&D(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ue(t,i,a,o,s,c){let l=f.convert(a.format,a.colorSpace),u=f.convert(a.type),d=A(a.internalFormat,l,u,a.normalized,a.colorSpace),p=r.get(i),h=r.get(a);if(h.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,he(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=f.convert(a.format,a.colorSpace),s=f.convert(a.type),c=A(a.internalFormat,o,s,a.normalized,a.colorSpace);ge(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?z(i.depthTexture,0):ne(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ge(i)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(d.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=R;return e>=d.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=z,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ee),N(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,p.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),p.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=A(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)?D(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),oe(l,o),ue(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),E(o)&&D(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)?D(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)&&a.mipmapsAutoUpdate===!0){let t=k(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),h===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?L(t):I(t))}x.clear(),v.clear()}}function h1(e,t){return{convert:function(n,r=``){let i,a=gn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var g1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`,v1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cu({vertexShader:g1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dc(new fu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},y1=class extends xt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new v1,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new G,k=null,A=null,j=new cf;j.viewport=new er;let M=new cf;M.viewport=new er;let N=[j,M],P=new vf,F=null,ee=null;function I(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,ee=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function R(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new nr(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new dl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new nr(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),z.setContext(r),z.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||ee!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,ee=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;R(P,i);for(let e=0;e<a.length;e++)R(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ne=null,z=new rp;z.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new cf,o.layers.enable(n),o.viewport=new er,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new pl,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},b1=new ar,x1=new fn;x1.set(-1,0,0,0,1,0,0,0,1);function S1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(b1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(x1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function C1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var w1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),T1=null,E1=class{constructor(e={}){let{canvas:t=function(){let e=ht(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:_=d}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=_,w=new Set([N,M,A]),T=new Set([d,g,m,x,y,b]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,P=null,F=[],ee=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,te=!1,R=null,ne=null,z=null,re=null;this._outputColorSpace=lt;let ie=0,ae=0,oe=null,se=-1,ce=null,le=new er,ue=new er,de=null,fe=new q(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new er(0,0,me,he),be=new er(0,0,me,he),xe=!1,Se=new Ec,Ce=new tl,we=!1,Te=!1,Ee=new ar,et=new K,tt=new er,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return oe===null?ge:1}let B=n;function at(e,n){return t.getContext(e,n)}let ot,st,V,ct,H,ut,dt,ft,pt,gt,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,cn,!1),t.addEventListener(`webglcontextcreationerror`,G,!1),B===null){let t=`webgl2`;if((B=at(t,e))===null)throw at(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,G,!1),W(`WebGLRenderer: `+e.message),e}function an(){ot=new cm(B),ot.init(),tn=new h1(B,ot),st=new Cp(B,ot,e,tn),V=new p1(B,ot),st.reversedDepthBuffer&&h&&V.buffers.depth.setReversed(!0),ne=B.createFramebuffer(),z=B.createFramebuffer(),re=B.createFramebuffer(),ct=new dm(B),H=new x_,ut=new m1(B,ot,V,H,st,tn,ct),dt=new sm(L),ft=new ip(B),nn=new xp(B,ft),pt=new lm(B,ft,ct,nn),gt=new pm(B,pt,ft,nn,ct),Tt=new fm(B,st,ut),St=new wp(H),vt=new b_(L,dt,ot,st,nn,St),yt=new S1(L,H),bt=new T_,xt=new i1(ot),wt=new bp(L,dt,V,gt,S,s),Ct=new f1(L,gt,st),rn=new C1(B,ct,st,V),Et=new Sp(B,ot,ct),en=new um(B,ot,ct),ct.programs=vt.programs,L.capabilities=st,L.extensions=ot,L.properties=H,L.renderLists=bt,L.shadowMap=Ct,L.state=V,L.info=ct}C!==1009&&(I=new hm(C,t.width,t.height,o,r,i));let on=new y1(L,B);function sn(e){e.preventDefault(),_t(`WebGLRenderer: Context Lost.`),te=!0}function cn(){_t(`WebGLRenderer: Context Restored.`),te=!1;let e=ct.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;an(),ct.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function G(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),H.remove(e)}(t)}function un(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),we===!0&&St.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=on,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){on.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}I.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),V.viewport(le.copy(ye).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),V.scissor(ue.copy(be).multiplyScalar(it()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){V.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(oe!==null){let t=oe.texture.format;e=w.has(t)}if(e){let e=oe.texture.type,t=T.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferuiv(B.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,B.clearBufferiv(B.COLOR,0,D))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,G,!1),I!==null&&I.dispose(),wt.dispose(),bt.dispose(),xt.dispose(),ut.dispose(),H.dispose(),dt.dispose(),gt.dispose(),pt.dispose(),nn.dispose(),rn.dispose(),vt.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,fn),on.removeEventListener(`sessionend`,pn),mn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=nt),ut.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=oe===null?L.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:gn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=dt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(g=L.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=_===void 0?0:_.length,b=H.get(r),x=P.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;St.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==St.numPlanes||b.numIntersection!==St.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===xn(P.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):Sn(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),A=b.uniforms;if(V.useProgram(w.program)&&(D=E=T=!0),r.id!==se&&(se=r.id,E=!0),T||ce!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,et.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(B,`sunShadowMap`,x.state.sunShadowMap,ut),x.state.directionalShadowMap.length>0&&k.setValue(B,`directionalShadowMap`,x.state.directionalShadowMap,ut),x.state.spotShadowMap.length>0&&k.setValue(B,`spotShadowMap`,x.state.spotShadowMap,ut),x.state.pointShadowMap.length>0&&k.setValue(B,`pointShadowMap`,x.state.pointShadowMap,ut)),i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,ut))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,ut),k.setOptional(B,i,`batchingIdTexture`),k.setValue(B,`batchingIdTexture`,i._indirectTexture,ut),k.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(B,`batchingColorTexture`,i._colorsTexture,ut));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Tt.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(T1===null&&(T1=new pc(w1,16,16,j,v),T1.name=`DFG_LUT`,T1.minFilter=c,T1.magFilter=c,T1.wrapS=bl,T1.wrapT=bl,T1.generateMipmaps=!1,T1.needsUpdate=!0),T1)),E){if(k.setValue(B,`toneMappingExposure`,L.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&yt.refreshFogUniforms(A,a),yt.refreshMaterialUniforms(A,r,ge,he,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}Sg.upload(B,Cn(b),A,ut)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Sg.upload(B,Cn(b),A,ut),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,w),rn.bind(n,w)}}return w}(e,t,n,r,i);V.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=pt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;nn.setup(i,r,s,n,l);let g,_=Et;if(l!==null&&(g=ft.get(l),(_=en).setIndex(g)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*it()),_.setMode(B.LINES)):_.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*it()),i.isLineSegments?_.setMode(B.LINES):i.isLineLoop?_.setMode(B.LINE_LOOP):_.setMode(B.LINE_STRIP)}else i.isPoints?_.setMode(B.POINTS):i.isSprite&&_.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?ft.get(l).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),P=xt.get(n),P.init(t),ee.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),R!==null&&R.updateLights(P.state.lightsArray),Te=this.localClippingEnabled,(we=St.init(this.clippingPlanes,Te))===!0&&St.setGlobalState(this.clippingPlanes,t),R!==null&&Ct.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),P=ee.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){mn.stop()}function pn(){mn.start()}let mn=new rp;function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=gt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,tt.z,s,t)}}else a.visible&&k.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),we===!0&&St.setGlobalState(L.clippingPlanes,n),r&&V.viewport(le.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new nr(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*L.transmissionResolutionScale,o.w*L.transmissionResolutionScale);let s=L.getRenderTarget(),c=L.getActiveCubeFace(),l=L.getActiveMipmapLevel();L.setRenderTarget(a),L.getClearColor(fe),(pe=L.getClearAlpha())<1&&L.setClearColor(0xffffff,.5),L.clear(),rt&&wt.render(n);let f=L.toneMapping;L.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),we===!0&&St.setGlobalState(L.clippingPlanes,r),yn(e,n,r),ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ut.updateMultisampleRenderTarget(a),ut.updateRenderTargetMipmap(a))}L.setRenderTarget(s,c,l),L.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),L.toneMapping=f}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(L,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(L,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=2):L.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(L,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=nt);let r=H.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=vt.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,L),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=St.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Sg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}mn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){dn=e,on.setAnimationLoop(e),e===null?mn.stop():mn.start()},on.addEventListener(`sessionstart`,fn),on.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;R!==null&&R.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=I!==null&&(oe===null||n)&&I.begin(L,oe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(L,e,t,oe),P=xt.get(e,ee.length),P.init(t),P.state.textureUnits=ut.getTextureUnits(),ee.push(P),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,mt,t.reversedDepth),Te=this.localClippingEnabled,we=St.init(this.clippingPlanes,Te),k=bt.get(e,F.length),k.init(),F.push(k),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=L.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,L.sortObjects)}hn(e,t,0,L.sortObjects),k.finish(),R!==null&&R.updateLights(P.state.lightsArray),L.sortObjects===!0&&k.sort(_e,ve),(rt=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&wt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&St.beginShadows();let i=P.state.shadowsArray;if(Ct.render(i,e,t),we===!0&&St.endShadows(),(r&&I.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);rt&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(k,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),rt&&wt.render(e),_n(k,e,t)}oe!==null&&ae===0&&(ut.updateMultisampleRenderTarget(oe),ut.updateRenderTargetMipmap(oe)),r&&I.end(L),e.isScene===!0&&e.onAfterRender(L,e,t),nn.resetDefaultState(),se=-1,ce=null,ee.pop(),ee.length>0?(P=ee[ee.length-1],ut.setTextureUnits(P.state.textureUnits),we===!0&&St.setGlobalState(L.clippingPlanes,P.state.camera)):P=null,F.pop(),k=F.length>0?F[F.length-1]:null,R!==null&&R.renderEnd()},this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){oe=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,V.viewport(le),V.scissor(ue),V.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)ut.setupRenderTarget(e);else if(o.__hasExternalTextures)ut.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ut.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ut.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).round(),ue.copy(be).multiplyScalar(ge).round(),de=xe;if(n!==0&&(r=ne),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(le),V.scissor(ue),V.setScissorTest(de),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=H.get(e.textures[r]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}se=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ut.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(ut.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ut.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(ut.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,z),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&ut.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ut.setTextureCube(e,0):e.isData3DTexture?ut.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ut.setTexture2DArray(e,0):ut.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ie=0,ae=0,oe=null,V.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gn._getDrawingBufferColorSpace(e),t.unpackColorSpace=gn._getUnpackColorSpace()}},e0=e=>440*2**((e-69)/12),Y=(e,t)=>e+Math.random()*(t-e),t0=new WeakMap;function X(e,t,n,r){let i=e.createGain();i.gain.setValueAtTime(r[0][0]===0?r[0][1]:0,n);for(let[e,t]of r)i.gain.linearRampToValueAtTime(t,n+e);return i.connect(t),i}function n0(e,t,n,r,i=1){let a=e.createBiquadFilter();return a.type=n,a.frequency.value=r,a.Q.value=i,a.connect(t),a}function r0(e,t,n,r){let i=e.createBufferSource();return i.buffer=function(e){if(!t0.has(e)){let t=e.createBuffer(1,e.sampleRate*3,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;t0.set(e,t)}return t0.get(e)}(e),i.loop=!0,i.connect(t),i.start(n,Math.random()*2),i.stop(n+r),i}function i0(e,t,n,r,i,a,o=a){let s=e.createOscillator();return s.type=i,s.frequency.setValueAtTime(a,n),o!==a&&s.frequency.exponentialRampToValueAtTime(o,n+r),s.connect(t),s.start(n),s.stop(n+r),s}function a0(e,t,n,{type:r=`bandpass`,frequency:i,q:a=1,length:o,level:s}){r0(e,n0(e,X(e,t,n,[[0,0],[.003,s],[o,0]]),r,i,a),n,o)}function o0(e,t,n,r,i,a,o){i0(e,X(e,t,n,[[0,0],[.006,o],[a,0]]),n,a,`sine`,r,i)}function s0(e,t,n,r,i,a){[1,1.47,2.09,2.56,3.41,4.53].forEach((o,s)=>{let c=i/(1+s*.5);i0(e,X(e,t,n,[[0,0],[.004,a/(1+s*.6)],[c*.3,a*.3/(1+s)],[c,0]]),n,c,`sine`,r*o)}),a0(e,t,n,{frequency:r*6,length:.06,level:a*.7})}function c0(e,t,n,r,i,a=1){let o=X(e,t,n,[[0,0],[.04,i],[r*.6,i*.8],[r,0]]),s=[[1150,5],[2700,7],[3900,6]].map(([t,n])=>n0(e,o,`bandpass`,t,n)),c=function(e,t,n){let r=e.createWaveShaper();return r.curve=Float32Array.from({length:257},(e,t)=>Math.tanh((t/128-1)*n)),r.connect(t),r}(e,s[0],5);s.slice(1).forEach(e=>c.connect(e));let l=e.createOscillator(),u=e.createGain();l.frequency.value=71,u.gain.value=130,l.connect(u);for(let t of[1,1.013,.985,1.5]){let i=i0(e,c,n,r,`sawtooth`,620*a*t);i.frequency.linearRampToValueAtTime(1350*a*t,n+r*.18),i.frequency.linearRampToValueAtTime(980*a*t,n+r*.7),i.frequency.linearRampToValueAtTime(430*a*t,n+r),u.connect(i.frequency)}l.start(n),l.stop(n+r),a0(e,t,n,{frequency:3200,q:.6,length:r*.8,level:i*.35})}var l0=[[69,2],[72,1],[71,2],[69,1],[67,2],[69,1],[64,3],[65,2],[69,1],[67,2],[65,1],[64,2],[62,1],[64,3],[69,2],[72,1],[76,2],[74,1],[72,2],[71,1],[69,3],[65,2],[64,1],[62,2],[59,1],[57,3],[0,3]],u0={step(e,t,n,{weight:r=1,pitch:i=1}={}){return o0(e,t,n,Y(82,105)*i,42*i,.1,.5*r),a0(e,t,n+.004,{frequency:Y(700,1e3)*i,q:.8,length:.07,level:.2*r*i}),a0(e,t,n+Y(.03,.06),{frequency:Y(2200,3200)*i,q:1.4,length:.06,level:.05*r*i}),.15},stepMate(e,t,n,{weight:r=1,pitch:i=1}={}){let a=n+.075/i,o=Y(330,390)*i;return o0(e,t,n,o,o*.6,.05,.4*r),a0(e,t,n,{frequency:Y(1900,2400)*i,q:1.2,length:.03,level:.5*r}),o0(e,t,a,o*1.25,o*.8,.035,.2*r),a0(e,t,a,{frequency:Y(2800,3500)*i,q:1.2,length:.04,level:.3*r}),.2},stepMatron(e,t,n,{weight:r=1}={}){o0(e,t,n,Y(64,74),30,.24,.8*r),a0(e,t,n,{frequency:Y(280,360),q:2.5,length:.09,level:.7*r});let i=n0(e,X(e,t,n+.12,[[0,0],[.08,.22*r],[.24,.13*r],[.36,0]]),`bandpass`,Y(700,900),.9);i.frequency.linearRampToValueAtTime(420,n+.48),r0(e,i,n+.12,.36);for(let i=0;i<3;i++){let a=n+.03+i*Y(.03,.06);i0(e,X(e,t,a,[[0,0],[.002,.03*r],[.09,0]]),a,.09,`sine`,Y(3800,6200))}return .5},click(e,t,n){return a0(e,t,n,{type:`highpass`,frequency:3200,length:.012,level:.5}),a0(e,t,n+.035,{type:`highpass`,frequency:2200,length:.016,level:.35}),.06},swing(e,t,n){let r=n0(e,X(e,t,n,[[0,0],[.1,.4],[.28,0]]),`bandpass`,400,1.6);return r.frequency.linearRampToValueAtTime(1500,n+.12),r.frequency.linearRampToValueAtTime(300,n+.28),r0(e,r,n,.28),.28},hitWood(e,t,n){o0(e,t,n,170,70,.16,.7),a0(e,t,n,{frequency:850,q:1.2,length:.12,level:.8});for(let r=0;r<4;r++)a0(e,t,n+Y(.02,.16),{frequency:Y(1500,3500),q:3,length:.02,level:.35});return .25},breakWood(e,t,n){u0.hitWood(e,t,n),u0.hitWood(e,t,n+.09);for(let r=0;r<16;r++)a0(e,t,n+Y(.05,.7),{frequency:Y(700,4e3),q:4,length:Y(.015,.05),level:Y(.1,.4)});return o0(e,t,n+.45,120,50,.2,.5),.8},hitNurse(e,t,n){return o0(e,t,n,120,45,.2,.9),a0(e,t,n,{frequency:420,q:.8,length:.15,level:.8}),c0(e,t,n+.05,1,.5,.8),1.1},paper(e,t,n){for(let r=0;r<9;r++)a0(e,t,n+r*Y(.03,.05),{type:`highpass`,frequency:Y(1800,4200),length:Y(.03,.07),level:Y(.08,.26)});return .5},pickup(e,t,n){return a0(e,t,n,{frequency:2100,q:5,length:.04,level:.6}),o0(e,t,n+.02,240,130,.07,.35),a0(e,t,n+.11,{frequency:3100,q:5,length:.035,level:.45}),.2},bandage(e,t,n){return u0.pickup(e,t,n),a0(e,t,n+.25,{type:`highpass`,frequency:1500,length:.35,level:.22}),a0(e,t,n+.65,{type:`highpass`,frequency:1900,length:.3,level:.18}),1},locker(e,t,n){let r=X(e,t,n,[[0,0],[.05,.3],[.4,.22],[.5,0]]),i=[650,1370,2240].map(t=>n0(e,r,`bandpass`,t,14)),a=i0(e,i[0],n,.5,`sawtooth`,48);return i.slice(1).forEach(e=>a.connect(e)),a.frequency.linearRampToValueAtTime(88,n+.3),a.frequency.linearRampToValueAtTime(60,n+.5),s0(e,t,n+.5,190,.6,.3),1.1},breaker(e,t,n){return o0(e,t,n,150,48,.25,1),s0(e,t,n,140,.8,.35),i0(e,n0(e,X(e,t,n+.05,[[0,.3],[.1,.05],[.16,.28],[.45,0]]),`highpass`,900),n+.05,.45,`sawtooth`,100),.9},power(e,t,n){let r=X(e,t,n,[[0,0],[1.8,.4],[3.4,.25],[5,0]]);for(let t of[50,100.4,150,201])i0(e,n0(e,r,`lowpass`,600),n,5,`sawtooth`,t*.45,t);return s0(e,t,n+.1,70,2,.35),5},beep(e,t,n,{pitch:r=1}={}){return i0(e,n0(e,X(e,t,n,[[0,.16],[.06,.16],[.075,0]]),`lowpass`,2600),n,.08,`square`,1180*r),.08},buzzer(e,t,n){for(let r of[0,.55]){let i=n0(e,X(e,t,n+r,[[0,0],[.01,.42],[.42,.42],[.45,0]]),`lowpass`,1700);i0(e,i,n+r,.45,`square`,139),i0(e,i,n+r,.45,`sawtooth`,147)}return 1},accepted(e,t,n){return[1,1.26,1.5].forEach((r,i)=>u0.beep(e,t,n+i*.13,{pitch:r})),.5},blastDoor(e,t,n,{length:r=14}={}){let i=X(e,t,n,[[0,0],[.4,.5],[r-.4,.5],[r,0]]);r0(e,n0(e,i,`bandpass`,130,.7),n,r),i0(e,n0(e,i,`lowpass`,220),n,r,`sawtooth`,34);for(let i=.2;i<r;i+=Y(.35,.9))s0(e,t,n+i,Y(70,150),.7,Y(.1,.24));let a=i0(e,n0(e,X(e,t,n,[[0,0],[1,.1],[r-1,.1],[r,0]]),`lowpass`,1300),n,r,`sawtooth`,380);for(let e=0;e<r;e+=2)a.frequency.linearRampToValueAtTime(640,n+e+1),a.frequency.linearRampToValueAtTime(380,n+e+2);return s0(e,t,n+r-.1,55,2.5,.7),r+2.4},phone(e,t,n){for(let r of[0,.62]){let i=X(e,t,n+r,[[0,0],[.01,.22],[.4,.2],[.62,0]]),a=e.createGain();a.gain.value=.5,a.connect(i);let o=e.createGain();o.gain.value=.5,o.connect(a.gain),i0(e,o,n+r,.62,`square`,21);for(let[t,i]of[[1046,1],[1318,.8],[2790,.35],[3520,.2]]){let o=e.createGain();o.gain.value=i,o.connect(a),i0(e,o,n+r,.62,`sine`,t)}}return 1.3},musicBox(e,t,n,{note:r=69}={}){let i=e0(r+12)*Y(.994,1.004);return[[1,.28],[2.76,.09],[5.4,.04]].forEach(([r,a])=>{i0(e,X(e,t,n,[[0,0],[.003,a],[.25,a*.35],[1.5/r,0]]),n,1.5/r,`sine`,i*r)}),1.5},whisper(e,t,n){let r=5+Math.floor(Math.random()*7),i=0;for(let a=0;a<r;a++){let r=Y(.07,.19),a=X(e,t,n+i,[[0,0],[r*.3,Y(.25,.5)],[r,0]]);for(let[t,o,s]of[[350,900,5],[1200,2500,7],[3500,6e3,3]])r0(e,n0(e,a,`bandpass`,Y(t,o),s),n+i,r);i+=r*Y(.8,1.7)}return i+.2},knock(e,t,n){return[0,.42,.84].forEach(r=>{o0(e,t,n+r,210,95,.12,.8),a0(e,t,n+r,{frequency:520,q:2,length:.05,level:.5})}),1.1},giggle(e,t,n){for(let r=0;r<6;r++){let i=r*.15;i0(e,n0(e,X(e,t,n+i,[[0,0],[.02,.8-r*.08],[.1,0]]),`bandpass`,1300,2),n+i,.12,`triangle`,720-r*34,560-r*30),a0(e,t,n+i,{frequency:2600,length:.07,level:.05})}return 1},drip(e,t,n){return i0(e,X(e,t,n,[[0,0],[.002,.3],[.05,0]]),n,.05,`sine`,Y(1200,1700),800),.06},farDoor(e,t,n){return o0(e,t,n,95,32,.5,1),s0(e,t,n,Y(60,85),2.2,.35),2.3},pipe(e,t,n){return i0(e,n0(e,X(e,t,n,[[0,0],[.7,.95],[1.6,.65],[2.6,0]]),`bandpass`,260,5),n,2.6,`sawtooth`,Y(55,75)).frequency.linearRampToValueAtTime(Y(38,50),n+2.6),2.6},scrape(e,t,n){let r=n0(e,X(e,t,n,[[0,0],[.2,1.3],[.9,.85],[1.3,0]]),`bandpass`,900,9);return r.frequency.linearRampToValueAtTime(1500,n+1.3),r0(e,r,n,1.3),1.3},neckCrack(e,t,n){return[0,.07,.11,.24,.29].forEach(r=>{a0(e,t,n+r,{frequency:Y(1300,2300),q:2.5,length:.022,level:1}),o0(e,t,n+r,320,140,.03,.6)}),r0(e,n0(e,X(e,t,n+.35,[[0,0],[.5,.3],[.56,0]]),`bandpass`,1500,1.5),n+.35,.56),.95},croak(e,t,n){let r=Y(1,1.7),i=X(e,t,n,[[0,0],[.15,1.1],[r*.8,.8],[r,0]]),a=[n0(e,i,`bandpass`,620,4),n0(e,i,`bandpass`,1750,6)],o=i0(e,a[0],n,r,`sawtooth`,Y(26,34));o.connect(a[1]);for(let e=0;e<r;e+=.12)o.frequency.linearRampToValueAtTime(Y(17,38),n+e+.12);return r},shriek(e,t,n){return c0(e,t,n,1.7,.6),1.7},strike(e,t,n){c0(e,t,n,1.3,.7,1.15);let r=n0(e,X(e,t,n,[[0,0],[.008,.4],[.4,.2],[1.6,0]]),`lowpass`,1500);for(let t of[55,58.3,62,87,92.5,185,196])i0(e,r,n,1.6,`sawtooth`,t);return a0(e,t,n,{type:`lowpass`,frequency:2600,length:.5,level:.8}),1.7},apparition(e,t,n){let r=n0(e,X(e,t,n,[[0,0],[.75,.5],[.77,0]]),`bandpass`,500,1.4);r.frequency.exponentialRampToValueAtTime(2600,n+.75),r0(e,r,n,.8);let i=X(e,t,n,[[0,0],[.75,.14],[.77,0]]);for(let t of[831,880,932,988])i0(e,n0(e,i,`bandpass`,t*2,2),n,.8,`sawtooth`,t);return .8},handBell(e,t,n,{note:r=69}={}){let i=e0(r);return[[1,.34],[2.01,.22],[3.02,.12],[4.2,.07]].forEach(([r,a])=>{i0(e,X(e,t,n,[[0,0],[.004,a],[.5,a*.4],[2/r,0]]),n,2/r,`sine`,i*r)}),a0(e,t,n,{frequency:4200,length:.02,level:.2}),2},windUp(e,t,n){for(let r=0;r<9;r++)a0(e,t,n+r*.05,{frequency:2600+r*90,q:6,length:.018,level:.35});return .5},deskBell(e,t,n){return[[2093,.5],[4310,.22],[6320,.1]].forEach(([r,i])=>i0(e,X(e,t,n,[[0,0],[.003,i],[.4,i*.4],[2.6,0]]),n,2.6,`sine`,r)),a0(e,t,n,{type:`highpass`,frequency:3e3,length:.015,level:.5}),2.6},lightsOut(e,t,n){for(let r=0;r<4;r++)o0(e,t,n+r*.32,120-r*14,34,.4,.9),s0(e,t,n+r*.32,90-r*9,1,.22);return i0(e,n0(e,X(e,t,n,[[0,.3],[1.3,.2],[2.6,0]]),`lowpass`,500),n,2.6,`sawtooth`,100,22),3},release(e,t,n){return r0(e,n0(e,X(e,t,n,[[0,0],[.5,.16],[2.4,0]]),`bandpass`,620,.8),n,2.4),[57,64,69].forEach((r,i)=>i0(e,X(e,t,n+i*.22,[[0,0],[.5,.1],[2.8,0]]),n+i*.22,2.8,`sine`,e0(r))),3.3},monitor(e,t,n){return i0(e,X(e,t,n,[[0,0],[.004,.16],[.09,.16],[.11,0]]),n,.12,`sine`,980),.12},geiger(e,t,n){for(let r=0;r<7;r++)a0(e,t,n+Y(0,1.8),{type:`highpass`,frequency:2500,length:.006,level:Y(.2,.5)});return 1.9},flashBulb(e,t,n){return a0(e,t,n,{type:`highpass`,frequency:900,length:.25,level:.9}),o0(e,t,n,140,50,.2,.6),i0(e,X(e,t,n+.05,[[0,0],[.05,.12],[1.6,0]]),n+.05,1.6,`sine`,5200,7400),1.7},glass(e,t,n){for(let r=0;r<4;r++){let i=n+r*Y(.05,.12),a=Y(2300,3600);for(let[n,r]of[[1,.2],[2.7,.08]])i0(e,X(e,t,i,[[0,0],[.002,r],[.25,0]]),i,.25,`sine`,a*n)}return .8},ignite(e,t,n){let r=n0(e,X(e,t,n,[[0,0],[.05,.5],[.4,.15],[.7,0]]),`bandpass`,900,.8);return r.frequency.linearRampToValueAtTime(350,n+.6),r0(e,r,n,.7),.7},blowOut(e,t,n){return r0(e,n0(e,X(e,t,n,[[0,0],[.06,.6],[.35,0]]),`bandpass`,1100,.7),n,.35),.4},valve(e,t,n){let r=i0(e,n0(e,X(e,t,n,[[0,0],[.06,.4],[.5,.3],[.6,0]]),`bandpass`,1500,8),n,.6,`sawtooth`,210);for(let e=0;e<.6;e+=.1)r.frequency.linearRampToValueAtTime(Y(180,330),n+e+.1);return o0(e,t,n+.55,180,80,.1,.5),.7},hiss(e,t,n){let r=X(e,t,n,[[0,0],[.25,.22],[1.35,.22],[1.7,0]]);return r0(e,n0(e,r,`highpass`,3600),n,1.7),r0(e,n0(e,r,`bandpass`,5200,3),n,1.7),1.7},tick(e,t,n){return a0(e,t,n,{frequency:2400,q:8,length:.02,level:.7}),o0(e,t,n,900,500,.02,.2),.05},rustle(e,t,n){let r=n0(e,X(e,t,n,[[0,0],[.15,.4],[.35,.25],[.6,0]]),`bandpass`,2400,.8);return r.frequency.linearRampToValueAtTime(1500,n+.6),r0(e,r,n,.6),.6},crack(e,t,n){for(let r=0;r<5;r++)a0(e,t,n+r*Y(.02,.05),{frequency:Y(1200,3e3),q:3,length:.018,level:Y(.3,.7)});return .3},crumble(e,t,n){o0(e,t,n,130,55,.18,1),a0(e,t,n,{frequency:700,q:.8,length:.16,level:.9});for(let r=0;r<18;r++)a0(e,t,n+Y(.05,.8),{frequency:Y(1500,4500),q:3,length:.014,level:Y(.06,.3)});return .9},tray(e,t,n){s0(e,t,n,Y(420,480),1.3,.5);for(let r=0,i=.16;r<11;r++,i+=.13*.86**r)s0(e,t,n+i,Y(500,560),.22,.2*.88**r);return 1.5},tin(e,t,n){s0(e,t,n,Y(760,900),.4,.45),o0(e,t,n,340,180,.08,.5);for(let r=0;r<5;r++)s0(e,t,n+.12+r*.09,Y(700,1e3),.12,.12-r*.02);return .8},smash(e,t,n){a0(e,t,n,{type:`highpass`,frequency:2600,length:.14,level:1});for(let r=0;r<16;r++){let r=n+Y(0,.45);i0(e,X(e,t,r,[[0,0],[.002,Y(.05,.2)],[Y(.05,.18),0]]),r,.2,`sine`,Y(2400,6800))}return .7},wheels(e,t,n){let r=i0(e,n0(e,X(e,t,n,[[0,0],[.12,.3],[.8,.25],[1.2,0]]),`bandpass`,2300,9),n,1.2,`sawtooth`,560);for(let e=0;e<1.2;e+=.15)r.frequency.linearRampToValueAtTime(e%.3<.15?760:540,n+e+.15);return r0(e,n0(e,X(e,t,n,[[0,0],[.2,.25],[1.2,0]]),`lowpass`,300),n,1.2),1.2},creak(e,t,n){for(let r=0;r<6;r++){let i=n+r*.75;i0(e,n0(e,X(e,t,i,[[0,0],[.15,.4-r*.05],[.45,0]]),`bandpass`,900,7),i,.45,`sawtooth`,r%2?74:92).frequency.linearRampToValueAtTime(r%2?96:70,i+.45)}return 4.8},heart(e,t,n){return o0(e,t,n,62,36,.14,1),o0(e,t,n+.17,54,32,.12,.7),.3},breath(e,t,n,{effort:r=.5}={}){let i=.75-r*.3,a=1-r*.35,o=.1+r*.2;r0(e,n0(e,X(e,t,n,[[0,0],[i*.7,o],[i,0]]),`bandpass`,1500,1.3),n,i);let s=n+i+.08;return r0(e,n0(e,X(e,t,s,[[0,0],[a*.25,o*1.2],[a,0]]),`bandpass`,720,1.1),s,a),i+a+.1},gasp(e,t,n){return r0(e,n0(e,X(e,t,n,[[0,0],[.45,.5],[.55,0]]),`bandpass`,1300,1.5),n,.55),.6},death(e,t,n){let r=X(e,t,n,[[0,0],[.05,.8],[1.5,.4],[4,0]]);return i0(e,r,n,4,`sine`,98,24),i0(e,n0(e,r,`lowpass`,300),n,4,`sawtooth`,49,22),4},escape(e,t,n){r0(e,n0(e,X(e,t,n,[[0,0],[2,.12],[7,.08],[9,0]]),`bandpass`,700,.5),n,9),[57,64,69,73].forEach((r,i)=>i0(e,X(e,t,n,[[0,0],[i*.6,0],[i*.6+1.5,.08],[6,.05],[9,0]]),n,9,`triangle`,e0(r)));for(let r=0;r<9;r++){let r=Y(1.5,7.5),i=Y(2600,4200);for(let a=0;a<3;a++)i0(e,X(e,t,n+r+a*.13,[[0,0],[.02,.03],[.09,0]]),n+r+a*.13,.09,`sine`,i,i*1.25)}return 9}},d0=13,f0=.2,p0=.52,m0=7,h0=30,g0=p0,_0=e=>f0*Math.max(0,Math.min(1,(d0-e)/8)),v0=9,y0=.6,b0=20,x0=1.6,S0={cols:11,rows:11,loopChance:.7,tileSize:3,wallHeight:3},C0={radius:.35,eyeHeight:1.65,crouchEye:.95,lockerEye:.6,walkSpeed:2.6,sprintSpeed:4.6,crouchSpeed:1.3,acceleration:10,mouseSensitivity:.0021,maxPitch:1.5,reach:2},w0={fear:{dark:2.6,alone:.8,seesNurse:16,nurseNear:1.1,nurseRange:9,light:-.9,lamp:-3.5,teammate:-3.5,hiding:-1.5},sprintDrain:11,staminaRegen:16,regenDelay:.7,windedUntil:20,swingCost:24},T0={maxPlayers:4,strikeDamage:40,medkitHeal:50,reviveHealth:45,getUpAfter:45,getUpHealth:25,wakeDelay:5,wakeAnyway:100,breakerWindow:20,doorSeconds:14,barricadeHits:3,patients:6,thanks:10,restless:.6,swingReach:2.1,noise:{walk:5,run:13,sneak:.8,still:0,swing:9,barricade:24,breaker:20,wrongCode:60,door:45}},E0={speed:{rounds:1.4,investigate:2.6,search:2,hunt:3.75},speedPerAggression:{hunt:.06,other:.12},sight:{light:19,beamOnHer:16,lamp:13,moving:8,still:4.5,crouch:.65},fieldOfView:1.25,alwaysNotices:1.8,strikeRange:1.15,standsOff:1.7,standsFor:3.5,leavesWithin:12,stun:4.5,huntSeconds:11,givesUpBeyond:3,goneFor:[22,36]},ev={intensity:80,decay:1.1,range:40,angle:.7,penumbra:.6,lag:14,offset:{x:-.2,y:-.2,z:-.1},spill:5,darkSight:.9,hidingSight:7,shadowMapSize:1024},tv={chance:.14,minSpacing:11,height:2.45,intensity:5,range:7,liveLights:3},nv={fogColor:65794,fogDensity:.055,viewDistance:50},rv={maxPixels:2073600,maxScale:1,minScale:.5,minFps:50},iv={sendRate:20,delay:.12};function av(e){if(typeof e!=`string`)return``;let t=e.slice(0,200).replace(/\s+/g,` `).replace(/(?!\u200D)\p{C}/gu,``).trim();return/[\p{L}\p{N}\p{S}\p{P}]/u.test(t)?[...t].slice(0,14).join(``).trim():``}function ov(e){let t=0x811c9dc5;for(let n of String(e))t=Math.imul(t^n.codePointAt(0),16777619);return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var sv=`ABCDEFGHJKLMNPQRSTUVWXYZ`;function cv(e=4){return Array.from({length:e},()=>sv[Math.floor(Math.random()*24)]).join(``)}var lv=1,uv=0,dv=[[1,0],[-1,0],[0,1],[0,-1]];function fv({cols:e,rows:t,loopChance:n,seed:r}){let i=ov(r),a=e*2+1,o=t*2+1,s={width:a,height:o,seed:r,tiles:new Uint8Array(a*o).fill(lv)},c=(e,t)=>{s.tiles[t*a+e]=uv},l=(e,t)=>e>0&&t>0&&e<a-1&&t<o-1,u=[[1,1]];for(c(1,1);u.length;){let[e,t]=u[u.length-1],n=dv.filter(([n,r])=>{let i=e+n*2,a=t+r*2;return l(i,a)&&pv(s,i,a)});if(!n.length){u.pop();continue}let[r,a]=n[Math.floor(i()*n.length)];c(e+r,t+a),c(e+r*2,t+a*2),u.push([e+r*2,t+a*2])}for(let e=1;e<o;e+=2)for(let t=1;t<a;t+=2){let r=dv.filter(([n,r])=>pv(s,t+n,e+r));if(r.length!==3||i()>=n)continue;let a=r.filter(([n,r])=>l(t+n,e+r)),[o,u]=a[Math.floor(i()*a.length)];c(t+o,e+u)}return s.spawn={tx:1,tz:1,yaw:function(e,t,n){let r={length:-1,yaw:0};for(let[i,a]of dv){let o=0;for(;!pv(e,t+i*(o+1),n+a*(o+1));)o++;o>r.length&&(r={length:o,yaw:Math.atan2(-i,-a)})}return r.yaw}(s,1,1)},s}function pv(e,t,n){return t<0||n<0||t>=e.width||n>=e.height||e.tiles[n*e.width+t]===lv}function mv(e){let t=[];for(let n=0;n<e.height;n++)for(let r=0;r<e.width;r++)if(!pv(e,r,n))for(let[i,a]of dv)pv(e,r+i,n+a)&&t.push({tx:r,tz:n,nx:-i,nz:-a});return t}function hv(e,t,n,r,i,a,o){let s=Math.floor(t/o),c=Math.floor(n/o);if(pv(e,s,c))return 0;let l=Math.sign(r),u=Math.sign(i),d=r===0?1/0:((s+ +(r>0))*o-t)/r,f=i===0?1/0:((c+ +(i>0))*o-n)/i,p=r===0?1/0:o/Math.abs(r),m=i===0?1/0:o/Math.abs(i);for(;;){let t=Math.min(d,f);if(!(t<a))return a;if(d<f?(s+=l,d+=p):(c+=u,f+=m),pv(e,s,c))return t}}function gv(e,t,n,r,i,a){let o=Math.hypot(r-t,i-n);return o===0||hv(e,t,n,(r-t)/o,(i-n)/o,o,a)>=o-1e-9}function _v(e,t,n){let{width:r}=e,i=new Int16Array(r*e.height).fill(-1),a=[n*r+t];i[a[0]]=0;for(let t=0;t<a.length;t++){let n=a[t],o=n%r,s=(n-o)/r;for(let[t,c]of[[o+1,s],[o-1,s],[o,s+1],[o,s-1]]){let o=c*r+t;pv(e,t,c)||i[o]!==-1||(i[o]=i[n]+1,a.push(o))}}return i}var vv=3;function yv(e,{chance:t,minSpacing:n,tileSize:r,faces:i=mv(e)}){let a=ov(`${e.seed}:lamps`),o=[];for(let{tx:e,tz:s,nx:c,nz:l}of i){if(a()>=t)continue;let i=(e+.5-c*.5)*r,u=(s+.5-l*.5)*r;o.some(e=>Math.hypot(e.x-i,e.z-u)<n)||o.push({tx:e,tz:s,x:i,z:u,nx:c,nz:l,color:a()<.65?`red`:`amber`,phase:a()*100})}return o}var bv=[{name:`Hare`,color:`#b03a2a`},{name:`Moth`,color:`#c9c3b2`},{name:`Fox`,color:`#cf6d1c`},{name:`Fish`,color:`#1f8f98`},{name:`Owl`,color:`#c9a21a`},{name:`Cat`,color:`#7b4fa6`},{name:`Frog`,color:`#4c9a3a`},{name:`Stag`,color:`#17181a`},{name:`Crow`,color:`#3563b5`}],xv=[[`the lift only goes down`,`run little hare`,`I counted the doors. wrong again`],[`moths go to the light`,`so does she`,`wings under her apron`],[`Mr Fox took Anna`,`do not follow the tail`,`he smiles in the dark`],[`hold your breath`,`the water has a voice`,`something swims under bed 9`],[`she turns her head all the way`,`sleep with your eyes open`,`who who who is humming`],[`here kitty`,`she throws no shadow`,`it purrs behind the wall`],[`be still like a frog`,`he croaks when she is near`,`do not jump. do not jump`],[`the antlers moved`,`run straight. turn late`,`heads on the wall, forty-one`],[`one for sorrow`,`forty-one for her`,`they took his eyes first`]],Sv={ward:`The ward`,chapel:`The chapel`,nursery:`The nursery`,switchboard:`The switchboard`},Cv=5,wv=(e,t,n)=>Math.floor(t*3/e.width)+3*Math.floor(n*3/e.height),Tv=(e,t,n)=>e.find(e=>t>=e.tx&&t<e.tx+e.tw&&n>=e.tz&&n<e.tz+e.th),Ev=e=>[e.tx+Math.floor(e.tw/2),e.tz+Math.floor(e.th/2)];function ey({seed:e,maze:t,rooms:n,faces:r,free:i,claim:a}){let o=ov(`${e}:marks`),s=e=>Tv(n,e.tx,e.tz),c=e=>i().filter(n=>!s(n)&&wv(t,n.tx,n.tz)===e),l=(e,t)=>{let n=null;for(let r of e){let e=Math.min(20,...t.map(e=>Math.hypot(e.x-r.x,e.z-r.z)))+o();(!n||e>n.gap)&&(n={gap:e,f:r})}return n?.f},u=[],d=[],f=[];for(let e=0;e<bv.length;e++){let t=[];for(let n=1;n<=Cv;n++){let r=l(c(e),t);if(!r)break;t.push(a(r)),u.push({...r,zone:e,number:n})}}let p=new Map(n.map(e=>[e.type,_v(t,...Ev(e))])),m=(e,n,r)=>p.get(e)[r*t.width+n],h=(e,t)=>[1,-1].find(n=>m(t,e.tx+e.nz*n,e.tz-e.nx*n)===m(t,e.tx,e.tz)-1);for(let e=0;e<bv.length;e++){let t=l(c(e).map(e=>{let[t]=n.map(e=>e.type).sort((t,n)=>m(t,e.tx,e.tz)-m(n,e.tx,e.tz));return{...e,room:t,side:h(e,t)}}).filter(e=>e.side&&m(e.room,e.tx,e.tz)>3),[...u,...d]);t&&d.push(a(t))}for(let e=0;e<bv.length;e++)for(let t=0;t<xv[e].length;t++){let n=l(c(e),[...u,...d,...f]);n&&f.push({...a(n),zone:e,line:t,turn:(o()-.5)*.16})}return{signs:u,arrows:d,writings:f,bands:r.map(e=>{let n=s(e);return{...e,zone:n?wv(t,...Ev(n)):wv(t,e.tx,e.tz)}})}}var ty=S0.tileSize,ny=[{type:`ward`,cells:[3,2]},{type:`chapel`,cells:[3,2]},{type:`nursery`,cells:[2,2]},{type:`switchboard`,cells:[2,2]}],ry=Math.PI/2,iy=[3,7,6,2,4,0,1,3,7,3,7],ay={bed:[.48,1.02],crib:[.36,.62],pew:[1.2,.28],altar:[1.1,.42],desk:[.95,.4],table:[.45,.45],cabinet:[.5,.24],gurney:[.36,.98],wheelchair:[.32,.32],rocker:[.34,.4],locker:[.42,.26],lift:[1.2,.12],crate:[.38,.38],candlestand:[.16,.16],screen:[.7,.08],bench:[.9,.26],counter:[1.5,.38],shelf:[1,.24],plant:[.22,.22],optable:[.38,1],trolley:[.42,.28],sink:[.6,.28],xray:[.55,1.1],drawers:[1.2,.42],slab:[.45,1.05],washer:[.5,.42],boiler:[.65,.65],stove:[.6,.4],longtable:[1.1,.42]};function oy(e,t){let n=[...e];for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}return n}var sy=e({CALLS:()=>py,CARRYING:()=>dy,DEATH:()=>yy,DESK:()=>uy,HINTS:()=>vy,INTRO:()=>cy,PATIENTS:()=>fy,TASKS:()=>ly,escape:()=>xy,prescription:()=>hy,voice:()=>_y}),cy=[`Visiting hours ended at eight. You fell asleep in the chair.`,`There is a paper band around your wrist. It was not there before.`,`Patient 42. Admitted tonight. Not to be discharged.`,`Eleven others are still waiting to go home.`],ly={ward:`Ten people lie under the sheets. One of them still breathes. Listen, then feel for a pulse.`,nursery:`Wind up the music box. Then ring the five bells in the same order.`,switchboard:`Answer the phone. Work out where the caller is, and connect them at the right desk.`,theatre:`Close three wounds. Your hands must be steady: keep your fear low.`,xray:`A hand glows on the wall, but only in the dark. Count its fingers and take that film.`,pharmacy:`Read the prescription on the counter. Only one of the five bottles is right.`,chapel:`Carry the flame from the altar to the four candle stands. Walk. Running blows it out.`,morgue:`Three bodies have lost their names. Look closely, and tie on the right tags.`,laundry:`Someone stands under a sheet. It moves when nobody looks. Pull both levers.`,kitchen:`Gas. Close all four taps, within 15 seconds of the first.`,isolation:`Three locked cells, three voices. Only one voice tells the truth. Open the cell with the patient.`},uy={waiting:`The front desk lets you go when six patients have gone home.`,ready:`Ring the bell on the desk. Then run.`},dy={flame:`You carry the flame. Do not run.`,tag:`You hold a tag`},fy={ward:{name:`Arthur Penn`,text:`Ten beds, and I was the only one still breathing. She tucks you in so tightly.

Do not let her tuck you in.`},nursery:{name:`Elsie, aged six`,text:`We rang the bells so she would think we were still playing. The others stopped first.

Thank you for knowing the song.`},switchboard:{name:`Miss Doyle, night operator`,text:`I have been connecting calls since 1974. Nobody outside ever picked up.

You did.`},theatre:{name:`Mr Hale`,text:`The surgeons went home at five. She finished the operation by herself.

She had never been taught how. She was very patient about it.`},xray:{name:`Joan Marsh`,text:`Every night she took a picture of my hand, and every night she counted the fingers.

She was never happy with the number.`},pharmacy:{name:`Mr Lowe, chemist`,text:`Forty-one sleeping draughts, every evening, in her neat handwriting.

I filled every order. I should have asked why they never came back for more.`},chapel:{name:`Father Quinn`,text:`I said the last prayer for all of them, one after another.

She stood at the back each time, and hummed along.`},morgue:{name:`Drawer seven`,text:`I was only cold. I kept telling her that I was only cold.

Then she closed the drawer.`},laundry:{name:`Ruth`,text:`She put a sheet over me, so that she would not have to see my face.

I only wanted somebody to look.`},kitchen:{name:`Mrs Abbott, cook`,text:`I turned the taps off behind her. Every night, all four of them.

Every night she came back and hummed until I was asleep.`},isolation:{name:`Thomas Reed`,text:`She locks up whoever tells the truth. There were three of us in here.

Two of them were never people.`}},py={ward:[`There are ten beds in here, and I can only hear one other person breathing.`,`Somebody is walking past the screens. She stops at every bed.`],nursery:[`Please be quiet. The little ones have only just stopped crying.`,`I want my music box. It is dark, and my cot is too small now.`],theatre:[`They have all gone home, and I am still open.`,`There is a big round lamp right above me. Count backwards, she said.`],xray:[`She says hold still. But I can see my own bones on the wall.`,`Do not breathe, she says. Then everything goes white.`],pharmacy:[`There are hundreds of bottles on these shelves. I have forgotten which one is mine.`,`Two spoons before bed. But somebody has scratched off the label.`],chapel:[`I have been on my knees for hours. Nobody is answering me here either.`,`I can smell candle wax. Somebody is sitting in the last pew.`],morgue:[`It is so cold, and somebody has closed the drawer.`,`There is a paper tag on my toe. That is not my name.`],laundry:[`It is warm, and the drums keep turning. Somebody is standing behind the sheets.`,`I have washed these three times. The water still comes out red.`],kitchen:[`Can you smell it too? I only put the kettle on.`,`The soup for Ward Nine is ready. Nobody has come for the trays.`],isolation:[`My door has no handle on the inside.`,`Do not listen to the other two. Please do not open their doors.`],reception:[`I rang the bell on the desk, and nobody came.`,`I signed the visitors' book. My name was in it already.`]},my={not:e=>`Not the ${e} one.`,next:e=>`It stands right next to the ${e} one.`,apart:e=>`It does not stand next to the ${e} one.`,end:()=>`It stands at one end of the row.`,middle:()=>`It does not stand at either end.`},hy=e=>({title:`Prescription`,text:`One bottle, to be taken at once.

${e.map(({kind:e,color:t})=>my[e](t)).join(`
`)}`,note:`Signed: V. Vale. The other four are for the ones who talk.`,again:!1}),gy=e=>`cell ${`ABC`[e]}`;function _y({is:e,cell:t},n){return t===n?e?`The patient is in here.`:`The patient is not in here.`:`The patient is ${e?``:`not `}in ${gy(t)}.`}var vy={start:`Help six patients go home. Follow the signs, and press M for the floor plan.`,wake:`She has noticed an empty bed. She hunts light and noise.`,enough:`Six patients have gone home. Ring the bell at Reception, or stay and help the rest.`,signedOut:`The lights are out, and she knows where you are.`,doorOpen:`The way out is open. GET OUT`,flameOut:`You ran, and the flame went out. Fetch it again at the altar.`,gasBack:`Too slow. She has opened the taps again.`,poison:`That was not medicine.`,sheet:`It touched you. Do not look away.`,wrongBed:`That one was not breathing. She heard that.`,wrongBell:`Wrong bell. Start again, from the first one.`,wrongDesk:`Somebody screams on the line. That was the wrong department.`,wrongFilm:`Everything goes white. That was the wrong film.`,wrongTag:`It moved. That is not its name.`,wrongCell:`That was not the patient.`,connected:`Connected. The phone rings again.`},yy={title:`Lights out`,text:`She has straightened your sheets. Patient forty-two sleeps very well now.`},by=[`Nobody`,`One`,`Two`,`Three`,`Four`,`Five`];function xy(e){return e>=11?{title:`Everybody goes home`,text:`Eleven people walk out behind you into the morning. None of them looks back.

In the empty building, somebody makes twelve beds. She hums while she does it. It has never been so quiet.`}:{title:`Discharged`,text:`The doors open on the car park and grey light. You pull off the paper band.

${by[11-e]??`${11-e}`} of them ${11-e==1?`is`:`are`} still in there. That evening, at eight, your phone rings. A nurse would like to remind you of your appointment.`}}var Sy=[`ward`,`nursery`,`switchboard`,`theatre`,`xray`,`pharmacy`,`chapel`,`morgue`,`laundry`,`kitchen`,`isolation`],Cy=[`red`,`blue`,`green`,`yellow`,`white`],wy=15,Ty=50,Ey={speed:1.7,reach:.9,rests:3,damage:20},e2={ward:[...[2,4.6,7.2,9.8,12.4,15].map(e=>[e,1.5,.7]),...[7.2,9.8,12.4,15].map(e=>[e,9,.7])],nursery:[[12.3,.4,1.45],...[3.4,5.4,7.4,11.6,13.6].map(e=>[e,3.75,1.5])],switchboard:[[8.2,5.1,.85],...[1.6,3.8,6].map(e=>[e,.62,1.25]),...[3.4,5.6,7.8].map(e=>[e,9.88,1.25])],theatre:[[8.2,3.95,1.05],[8.2,4.4,1.05],[8.2,4.9,1.05]],xray:[3,3.6,4.2,4.8,5.4].map(e=>[e,6.2,1.1]),pharmacy:[[10.5,5.6,1.08],...[8,8.5,9,9.5,10].map(e=>[e,5.6,1.18])],chapel:[[8.25,1.3,1.15],[1.2,1.6,1.35],[15.3,1.6,1.35],[1.2,9.3,1.35],[15.3,9.3,1.35]],morgue:[[6.9,4.92,.94],[6.9,5.2,.94],[6.9,5.48,.94],[5.4,5.9,.95],[8.4,5.9,.95],[11.4,5.9,.95]],laundry:[[17.85,5.4,1.3],[14.6,.15,1.3]],kitchen:[[6.6,.12,1.2],[.12,6.8,1.2],[11.4,8.88,1.2],[17.88,3,1.2]],isolation:[[8.25,6.75,1.45],[12.75,6.75,1.45],[15.75,6.75,1.45]]},t2=[13,4.4],n2=[[14,0,0,1],[2.6,0,0,1],[16.5,4.6,-1,0],[13.6,9,0,-1]];function r2(e,t,n){let r=t=>e.indexOf(t),i={not:(e,t)=>e!==r(t),next:(e,t)=>Math.abs(e-r(t))===1,apart:(e,t)=>Math.abs(e-r(t))!==1,end:e=>e===0||e===4,middle:e=>e>0&&e<4},a=[{kind:`end`},{kind:`middle`}];for(let n of e)if(r(n)!==t)for(let e of[`not`,`next`,`apart`])a.push({kind:e,color:n});for(;;){let e=[0,1,2,3,4],r=[];for(let o of oy(a,n)){if(!i[o.kind](t,o.color))continue;let n=e.filter(e=>i[o.kind](e,o.color));if(n.length!==e.length&&(e=n,r.push(o),e.length===1))break}if(e.length===1&&r.length>=2&&r.length<=4)return r}}function i2(e,t){for(;;){let n=[0,1,2].map(()=>({is:t()<.5,cell:Math.floor(t()*3)})),r=e=>n.filter(t=>t.cell===e===t.is).length===1;if(new Set(n.map(e=>`${e.is}${e.cell}`)).size===3&&[0,1,2].every(t=>r(t)===(t===e)))return n}}var a2={ward:e=>({checked:e.spots.map(()=>!1)}),nursery:()=>({at:0}),switchboard:()=>({at:0,listening:!1}),theatre:()=>({sewn:[!1,!1,!1]}),xray:()=>({taken:[!1,!1,!1,!1,!1]}),pharmacy:()=>({taken:[!1,!1,!1,!1,!1]}),chapel:()=>({lit:[!1,!1,!1,!1]}),morgue:()=>({tagged:[-1,-1,-1]}),laundry:e=>({pulled:[!1,!1],it:{...e.start}}),kitchen:()=>({closed:[!1,!1,!1,!1],left:0}),isolation:()=>({open:[!1,!1,!1]})};function o2(e,t,n,r,i,a=[...t.players?.values()??[]]){let o=e.cases[n],s=t.cases[n];if(s.done)return null;let c=i.carry?.c===n?i.carry.what:null;switch(o.type){case`ward`:return s.checked[r]?null:{label:`Hold to feel for a pulse`,hold:1.2};case`nursery`:return{label:r?`Ring the bell`:`Wind up the music box`};case`switchboard`:return r===0?{label:s.listening?`Listen again`:`Pick up the phone`}:s.listening?{label:`Connect the caller to: ${s2[o.desks[r-1]]}`}:{label:`The line to: ${s2[o.desks[r-1]]}. Answer the phone first`,blocked:!0};case`theatre`:return s.sewn[r]?null:i.fear>Ty?{label:`Your hands shake too much. Calm down first`,blocked:!0}:{label:`Hold to close the wound`,hold:3};case`xray`:return s.taken[r]?null:{label:`Take film ${r+1}`};case`pharmacy`:return r===0?{label:`Read the prescription`}:s.taken[r-1]?null:{label:`Give the ${o.bottles[r-1]} bottle`};case`chapel`:return r===0?c===null?{label:`Take the flame`}:null:s.lit[r-1]?null:c===null?{label:`It needs the flame from the altar`,blocked:!0}:{label:`Light the candles`};case`morgue`:return r<3?s.tagged.includes(r)||a.some(e=>e.carry?.c===n&&e.carry.what===r)||c!==null?null:{label:`Take the tag: "${c2[r]}"`}:s.tagged[r-3]>=0?null:c===null?{label:`No name. The tags are on the trolley`,blocked:!0}:{label:`Tie on the tag: "${c2[c]}"`};case`laundry`:return s.pulled[r]?null:{label:`Hold to pull the lever`,hold:1.8};case`kitchen`:return s.closed[r]?null:{label:`Close the gas tap`};case`isolation`:return s.open[r]?null:{label:`A voice in cell ${`ABC`[r]}: “${_y(o.says[r],r)}”
Hold to open this cell`,hold:1.2};default:return null}}var s2={ward:`Ward 9`,nursery:`Children's ward`,switchboard:`Switchboard`,theatre:`Operating theatre`,xray:`X-ray`,pharmacy:`Pharmacy`,chapel:`Chapel`,morgue:`Morgue`,laundry:`Laundry`,kitchen:`Kitchen`,isolation:`Isolation`,reception:`Reception`},c2=[`Found in the bath`,`Found at the boiler`,`Found in the cold store`],Z=1.5,l2=45,u2=33,d2=Math.PI/2,f2=2.2,p2=Math.PI,m2=[{type:`main corridor`,name:`Main corridor`,tx:1,tz:15,tw:43,th:2},{type:`west corridor`,name:`West corridor`,tx:14,tz:1,tw:2,th:31},{type:`east corridor`,name:`East corridor`,tx:29,tz:1,tw:2,th:31}],h2=[{type:`ward`,name:`Ward 9`,wing:`west`,tx:1,tz:1,tw:12,th:7,put:[...[2,4.6,7.2,9.8,12.4,15].map(e=>[`bed`,e,1.12]),...[7.2,9.8,12.4,15].map(e=>[`bed`,e,9.38,p2]),...[3.3,5.9,8.5,11.1,13.7].map(e=>[`screen`,e,1.3,d2]),...[8.5,11.1,13.7].map(e=>[`screen`,e,9.2,d2]),[`ivstand`,5.35,.6],[`ivstand`,13.15,9.9],[`table`,1.4,5.2],[`chair`,.6,5.2,d2],[`cabinet`,.3,7.4,d2]],light:[`cold`,`tube`,.8]},{type:`nursery`,name:`Children's ward`,wing:`west`,tx:1,tz:9,tw:12,th:5,put:[...[6.3,7.6,8.9,10.2].map(e=>[`crib`,e,.75]),...[11,12.3,13.6].map(e=>[`crib`,e,6.75,p2]),[`crib`,.75,4.9,d2],[`crib`,.75,6.2,d2],[`rocker`,15.2,1.2],[`shelf`,12.7,.3],[`mobile`,9.5,3.7,0,2.95],[`blocks`,5.6,4.6]],light:[`candle`,`none`,.6,9,3.75,2.3]},{type:`reception`,name:`Reception`,wing:`west`,tx:1,tz:18,tw:12,th:6,put:[[`counter`,10.2,5.4,-d2],[`guestbook`,10.2,4.5,-d2,1.055],[`chair`,11.3,5.4,-d2],[`bench`,4.2,8.6,p2],[`bench`,6.4,8.6,p2],[`bench`,8.6,8.6,p2],[`bench`,4,.4],[`plant`,.5,.5],[`plant`,17.5,8.5],[`wheelchair`,5.6,.7]],light:[`amber`,`tube`,.8]},{type:`switchboard`,name:`Switchboard`,wing:`west`,tx:1,tz:25,tw:12,th:7,put:[...[1.6,3.8,6].map(e=>[`desk`,e,.45]),...[1.8,4,5.8].map(e=>[`chair`,e,1.3,p2]),...[3.4,5.6,7.8].map(e=>[`desk`,e,10.05,p2]),...[3.2,7.7].map(e=>[`chair`,e,9.2]),[`shelf`,11.4,10.2,p2],[`shelf`,13.6,10.2,p2],[`shelf`,15.8,10.2,p2],[`cabinet`,.3,4.4,d2],[`table`,8.2,5.2],[`phone`,8.2,5.1,.3,.76]],light:[`amber`,`tube`,.6]},{type:`theatre`,name:`Operating theatre`,wing:`centre`,tx:17,tz:1,tw:11,th:6,put:[[`optable`,8.2,4.4],[`oplamp`,8.2,4.2],[`trolley`,9.7,3.8,d2],[`trolley`,6.7,5.4,d2],[`ivstand`,7.3,3.1],[`cabinet`,4.6,.3],[`cabinet`,5.7,.3],[`sink`,10.4,.35],[`sink`,11.8,.35],[`gurney`,4.4,8.4,d2],[`screen`,12.2,7.6],[`ivstand`,13.6,8.2]],light:[`cold`,`tube`,.9,8.2,4.2,2.35]},{type:`xray`,name:`X-ray`,wing:`centre`,tx:17,tz:8,tw:11,th:6,put:[[`xray`,12.6,4.4],[`lightbox`,5,.1],[`lightbox`,7,.1],[`screen`,9.6,2.2,d2],[`screen`,9.6,3.8,d2],[`counter`,4.2,6.2],[`chair`,4.2,7.2,p2],[`shelf`,1.4,8.7,p2],[`cabinet`,11.4,8.7,p2],[`gurney`,14.8,8.3,d2]],light:[`cold`,`tube`,.6]},{type:`pharmacy`,name:`Pharmacy`,wing:`centre`,tx:17,tz:18,tw:11,th:6,put:[...[2.4,4.4,6.4].map(e=>[`shelf`,2.4,e]),...[2.4,4.4,6.4].map(e=>[`shelf`,4.5,e]),[`counter`,9.2,5.6],[`shelf`,7.4,8.7,p2],[`shelf`,9.6,8.7,p2],[`shelf`,11.8,8.7,p2],[`cabinet`,14.6,8.7,p2],[`cabinet`,13.2,.3]],light:[`cold`,`tube`,.6,9.2,4]},{type:`chapel`,name:`Chapel`,wing:`centre`,tx:17,tz:25,tw:11,th:7,put:[[`altar`,8.25,1.1],[`cross`,8.25,.08,0,1.9],[`candles`,8.25,1.1,0,1],[`candlestand`,1.2,1.6],[`candlestand`,15.3,1.6],[`candlestand`,1.2,9.3],[`candlestand`,15.3,9.3],...[3.2,7.4,8.9].flatMap(e=>[[`pew`,5.4,e,p2],[`pew`,11.1,e,p2]])],light:[`candle`,`candle`,.9,8.25,1.4,1.8]},{type:`morgue`,name:`Morgue`,wing:`east`,tx:32,tz:1,tw:12,th:6,put:[...[3.4,5.9,8.4,10.9,13.4].map(e=>[`drawers`,e,.45]),[`slab`,5.4,5.2],[`slab`,8.4,5.2],[`slab`,11.4,5.2],[`trolley`,6.9,5.2,d2],[`sink`,3.6,8.65,p2],[`cabinet`,5.2,8.7,p2],[`gurney`,16,8.4,d2],[`gurney`,17.4,4.4]],light:[`cold`,`tube`,.7]},{type:`laundry`,name:`Laundry`,wing:`east`,tx:32,tz:8,tw:12,th:6,put:[...[2.4,3.6,4.8,6,7.2,8.4].map(e=>[`washer`,e,.5]),[`boiler`,16.9,1.1],[`boiler`,16.9,2.8],[`sheets`,13,3.6,0],[`sheets`,13,5.2,0],[`longtable`,3.4,7.7],[`crate`,12.4,8.3],[`crate`,13.5,8.4],[`shelf`,16,8.7,p2]],light:[`amber`,`tube`,.6]},{type:`kitchen`,name:`Kitchen`,wing:`east`,tx:32,tz:18,tw:12,th:6,put:[...[11,12.3,13.6].map(e=>[`stove`,e,.45]),[`sink`,15.2,.35],[`sink`,16.6,.35],[`shelf`,5,.3],[`shelf`,2.6,.3],[`longtable`,12.6,3.6],[`longtable`,9.4,6.4],[`longtable`,13.4,6.4],...[8.8,10,12.8,14].map(e=>[`chair`,e,7.3,p2]),[`cabinet`,17.7,5,-d2],[`cabinet`,17.7,6.2,-d2]],light:[`amber`,`tube`,.7]},{type:`isolation`,name:`Isolation`,wing:`east`,tx:32,tz:25,tw:12,th:7,put:[[`bed`,9.2,1.12],[`screen`,10.6,1.3,d2],[`bed`,12,1.12],[`screen`,13.4,1.3,d2],[`bed`,14.8,1.12],[`ivstand`,15.7,.6],[`cabinet`,.3,2,d2],[`table`,1.2,9.3],[`chair`,1.2,8.4],[`bed`,7,9.35,p2],[`bed`,11.5,9.35,p2],[`bed`,17,9.35,p2]],light:[`red`,`tube`,.7],walls:[[3,4,9,1],[3,5,1,2],[6,5,1,2],[9,5,1,2]],gaps:[[5,4],[8,4],[10,4]]}],g2=[[13,4],[3,8],[13,11],[6,14],[6,17],[13,20],[10,24],[13,28],[16,3],[28,4],[16,10],[22,14],[22,17],[28,20],[16,28],[28,28],[31,3],[40,7],[31,11],[37,14],[37,17],[31,20],[35,24],[31,28]],_2=[{tx:14,tz:15},{tx:29,tz:15}],v2={west:`West wing`,centre:`Centre`,east:`East wing`},y2={tx:1,tz:21,nx:1,nz:0,x:Z,z:21.5*Z},b2={tx:3,tz:21,yaw:-d2},x2=[{tx:43,tz:15,nx:-1,nz:0,x:44*Z,z:16*Z},{tx:29,tz:1,nx:0,nz:1,x:30*Z,z:Z},{tx:29,tz:31,nx:0,nz:-1,x:30*Z,z:32*Z},{tx:14,tz:1,nx:0,nz:1,x:15*Z,z:Z}],S2={x:10.1,z:6.55,y:1.1},C2=[[43,11,-1,0],[41,8,0,1],[36,18,0,1],[32,22,1,0],[39,23,0,-1],[43,20,-1,0],[26,8,0,1],[18,8,0,1],[27,11,-1,0],[26,13,0,-1]],w2=[[37,29],[40,29],[42,29]],T2=[`shelf`,`cabinet`,`locker`,`screen`,`drawers`,`boiler`,`desk`],E2=[`bed`,`crib`,`pew`,`altar`,`table`,`gurney`,`counter`,`bench`,`optable`,`slab`,`longtable`,`stove`,`washer`,`sink`,`crate`,`xray`],e4=(e,t,n)=>t>=e.tx&&t<e.tx+e.tw&&n>=e.tz&&n<e.tz+e.th,t4=(e,t)=>h2.find(n=>e4(n,e,t))??m2.find(n=>e4(n,e,t))??null;function n4(e,t,n){let[r,i]=[Math.floor(t/Z),Math.floor(n/Z)];return e.rooms.find(e=>e4(e,r,i))??e.corridors.find(e=>e4(e,r,i))??null}var r4=e=>e.tx>=36&&e.tx<=43&&e.tz>=30&&e.tz<=31;function i4({tx:e,tz:t,nx:n,nz:r}){for(let i of[0,2]){let a=t4(e-n*i,t-r*i);if(a?.wing)return a.wing}let i=e-n*2;return i<14?`west`:i>30?`east`:`centre`}var a4={shelter:{name:`The Shelter`,about:`A maze of concrete corridors. Different every time.`},hospital:{name:`The Hospital`,about:`Departments, signs and a floor plan. The building never changes, so you can learn it.`}},o4=e=>Object.hasOwn(a4,e)?e:`shelter`;function s4(e,t){let n=o4(t);return{...n===`hospital`?function(e){let t=ov(`${e}:hospital`),n=e=>e[Math.floor(t()*e.length)],r=function(e){let t=new Uint8Array(1485).fill(1),n=(e,n,r,i,a)=>{for(let o=n;o<n+i;o++)t.fill(a,o*l2+e,o*l2+e+r)};for(let e of[...m2,...h2])n(e.tx,e.tz,e.tw,e.th,0);for(let e of h2){for(let[t,r,i,a]of e.walls??[])n(e.tx+t,e.tz+r,i,a,1);for(let[t,r]of e.gaps??[])n(e.tx+t,e.tz+r,1,1,0)}for(let[e,t]of g2)n(e,t,1,1,0);return{width:l2,height:u2,tileSize:Z,seed:e,tiles:t,spawn:{...b2}}}(e),i=h2.map(({type:e,name:t,wing:n,tx:r,tz:i,tw:a,th:o})=>({type:e,name:t,wing:n,tx:r,tz:i,tw:a,th:o,x:(r+a/2)*Z,z:(i+o/2)*Z})),a=m2.map(e=>({...e})),o=g2.map(([e,t])=>{let n=!pv(r,e-1,t),i=n?[t4(e-1,t),t4(e+1,t)]:[t4(e,t-1),t4(e,t+1)];return{tx:e,tz:t,alongX:n,x:(e+.5)*Z,z:(t+.5)*Z,between:i.map(e=>e.type),names:i.map(e=>e.name)}}),s=[],c=[],l=(e,t,n,r=0,i=0)=>{s.push({type:e,x:t,y:i,z:n,rot:r});let a=ay[e];if(!a)return;let o=Math.round(r/d2)%2!=0;c.push({id:`${e}:${c.length}`,x:t,z:n,hx:a[+!!o],hz:a[+!o]})},u=[];for(let{tx:e,tz:n,tw:r,th:i,put:a,light:o}of h2){for(let[t,r,i,o,s]of a)l(t,e*Z+r,n*Z+i,o,s);let[s,c,d,f=r*Z/2,p=i*Z/2,m=2.9]=o;u.push({x:e*Z+f,z:n*Z+p,y:m,nx:0,nz:0,color:s,fixture:c,power:d*f2,phase:t()*100})}for(let e of o)l(`doorway`,e.x,e.z,e.alongX?d2:0);let d=new Set,f=e=>`${e.tx},${e.tz},${e.nx},${e.nz}`,p=e=>(d.add(f(e)),e),m=e=>({...e,x:(e.tx+.5-e.nx*.5)*Z,z:(e.tz+.5-e.nz*.5)*Z}),h=mv(r),g=new Set(h.map(f)),_=e=>[-1,1].every(t=>g.has(f({...e,tx:e.tx+e.nz*t,tz:e.tz+e.nx*t}))),v=(e,t,n)=>c.every(r=>Math.abs(r.x-e)>r.hx+n||Math.abs(r.z-t)>r.hz+n),y=(e,t,n)=>o.every(r=>Math.hypot(r.x-e,r.z-t)>n),b=e=>{for(let t of[-1,0,1])p({tx:e.tx+Math.abs(e.nz)*t,tz:e.tz+Math.abs(e.nx)*t,nx:e.nx,nz:e.nz});return e},x=b({...y2});l(`lift`,x.x+x.nx*.1,x.z+x.nz*.1,Math.atan2(x.nx,x.nz));let S=b({...n(x2)});p({tx:S.tx+1*Math.abs(S.nz),tz:S.tz+1*Math.abs(S.nx),nx:S.nx,nz:S.nz});for(let[e,t,n,r]of C2)p({tx:e,tz:t,nx:n,nz:r});let C=(e,t,r)=>{let i=[],a=[...r];for(let r=0;r<t;r++){let t=e().map(e=>({f:e,gap:Math.min(...a.map(t=>Math.hypot(t.x-e.x,t.z-e.z)))})).sort((e,t)=>t.gap-e.gap);if(!t.length)break;let{f:r}=n(t.slice(0,Math.max(1,Math.ceil(t.length*.08))));p(r),i.push(r),a.push(r)}return i},w=()=>h.filter(e=>!d.has(f(e))&&!r4(e)).map(m),T=function(e,t,n){let r=e=>Math.floor(n()*e),i=e=>oy([...e],n);return Sy.map(a=>{let o=e.find(e=>e.type===a),[s,c]=[o.tx*t,o.tz*t],l=e2[a].map(([e,t,n])=>({x:s+e,z:c+t,y:n})),u={type:a,spots:l};switch(a){case`ward`:return{...u,answer:r(l.length)};case`nursery`:{let e=[r(5)];for(;e.length<5;){let t=r(5);t!==e.at(-1)&&e.push(t)}return{...u,answer:e}}case`switchboard`:{let e=i([...Sy.filter(e=>e!==`switchboard`),`reception`]).slice(0,6);return{...u,desks:e,answer:i([0,1,2,3,4,5]).slice(0,3)}}case`xray`:{let[e,t,n,i]=n2[r(n2.length)];return{...u,answer:r(5),hand:{x:s+e,z:c+t,nx:n,nz:i}}}case`pharmacy`:{let e=i(Cy),t=r(5);return{...u,bottles:e,answer:t,clues:r2(e,t,n)}}case`morgue`:{let e=i([0,1,2]);return{...u,bodies:e,answer:[0,1,2].map(t=>e.indexOf(t))}}case`laundry`:return{...u,start:{x:s+t2[0],z:c+t2[1]}};case`isolation`:{let e=r(3);return{...u,answer:e,says:i2(e,n)}}default:return u}})}(i,Z,ov(`${e}:cases`)),E=i.find(e=>e.type===`reception`),D={x:E.tx*Z+S2.x,z:E.tz*Z+S2.z,y:S2.y};w2.forEach(([e,t],n)=>c.push({id:`cell:${n}`,x:(e+.5)*Z,z:(t+.5)*Z,hx:Z/2,hz:.12}));let O=e=>{let[t,n]=[e.x+e.nx*.6,e.z+e.nz*.6];return v(t,n,.62)&&y(e.x,e.z,2.1)&&Math.hypot(e.x-S.x,e.z-S.z)>3.5},k=C(()=>w().filter(O),14,[x,S]);for(let e of k)l(`locker`,e.x+e.nx*.27,e.z+e.nz*.27,Math.atan2(e.nx,e.nz));let A=new Map(i.map(e=>[e.type,o.filter(t=>t.between.includes(e.type)).length])),j=[];for(let e of oy(o,t)){if(j.length===6)break;let t=e.between.filter(e=>A.has(e));t.some(e=>A.get(e)<2||e===`reception`)||(t.forEach(e=>A.set(e,A.get(e)-1)),j.push({tx:e.tx,tz:e.tz,x:e.x,z:e.z,alongX:e.alongX,width:Z}))}let M=e=>v(e.x+e.nx*.45,e.z+e.nz*.45,.3)&&y(e.x,e.z,1.6),N=C(()=>w().filter(M),6,[x]).map(e=>({tx:e.tx,tz:e.tz,x:e.x+e.nx*.45,z:e.z+e.nz*.45,turn:t()*Math.PI*2})),P=e=>a.some(t=>e4(t,e.tx,e.tz)),F=[`gurney`,`wheelchair`,`bench`,`ivstand`,`wheelchair`,`gurney`,`crate`,`plant`,`bench`,`wheelchair`],ee=e=>P(e)&&_(e)&&y(e.x,e.z,2.7)&&v(e.x+e.nx*.5,e.z+e.nz*.5,1.1)&&N.every(t=>Math.hypot(t.x-e.x,t.z-e.z)>1.7)&&[x,S].every(t=>Math.hypot(t.x-e.x,t.z-e.z)>3)&&_2.every(t=>Math.hypot((t.tx+1)*Z-e.x,(t.tz+1)*Z-e.z)>3.4);F.forEach(e=>{let[t]=C(()=>w().filter(ee),1,[x,...s.filter(e=>F.includes(e.type))]);if(!t)return;let n={gurney:.42,bench:.36,crate:.45,ivstand:.3,plant:.35,wheelchair:.5}[e],r=Math.atan2(t.nx,t.nz);l(e,t.x+t.nx*n,t.z+t.nz*n,e===`gurney`?r+d2:r)}),j.forEach((e,t)=>{c.push({id:`barricade:${t}`,x:e.x,z:e.z,hx:e.alongX?.12:Z/2,hz:e.alongX?Z/2:.12})});for(let e of a){let n=Math.max(e.tw,e.th);for(let r=3;r<n;r+=6){let n=e.tw>e.th?(e.tx+r)*Z:(e.tx+1)*Z,i=e.tw>e.th?(e.tz+1)*Z:(e.tz+r)*Z;t()<.42||u.push({x:n,z:i,y:2.92,nx:0,nz:0,color:`cold`,fixture:`tube`,power:.35+t()*.3,phase:t()*100})}}let I=w().filter(e=>P(e)&&y(e.x,e.z,1.5)).map(({tx:e,tz:t,nx:n,nz:r})=>({tx:e,tz:t,nx:n,nz:r}));for(let e of yv(r,{...tv,chance:.2,minSpacing:13,tileSize:Z,faces:I}))u.push({...p(e),fixture:`wall`,y:tv.height,power:.8});let L=[0,1,2,3,4,6,7],te=oy(h.map(m).filter(e=>!d.has(f(e))&&_(e)&&y(e.x,e.z,1.7)&&v(e.x+e.nx*.2,e.z+e.nz*.2,.5)),t).slice(0,34).map((e,n)=>({...p(e),kind:L[n%L.length],shift:(t()-.5)*.4,turn:(t()-.5)*.12})),R=e=>e.id.split(`:`)[0],ne=c.filter(e=>T2.includes(R(e))||E2.includes(R(e))).map(({x:e,z:t,hx:n,hz:r,...i})=>({x:e,z:t,hx:n,hz:r,tall:T2.includes(R(i))}));return{seed:e,maze:r,walk:function(e,t){let n=e.tiles.slice();for(let e of t)if(!/^(barricade|cell)/.test(e.id))for(let t=Math.floor((e.z-e.hz)/Z)-1;t<=Math.floor((e.z+e.hz)/Z)+1;t++)for(let r=Math.floor((e.x-e.hx)/Z)-1;r<=Math.floor((e.x+e.hx)/Z)+1;r++)Math.abs((r+.5)*Z-e.x)<e.hx+.25&&Math.abs((t+.5)*Z-e.z)<e.hz+.25&&r>=0&&t>=0&&r<l2&&t<u2&&(n[t*l2+r]=1);let r={width:l2,height:u2,tileSize:Z,tiles:n};return _v(r,e.spawn.tx,e.spawn.tz).forEach((e,t)=>{e<0&&(n[t]=1)}),r}(r,c),rooms:i,corridors:a,doors:o,lift:x,exit:S,lockers:k,barricades:j,lamps:u,medkits:N,props:s,solids:c,decals:te,cases:T,bell:D,cover:ne,notes:[],breakers:[],code:``,stripes:h.map(e=>({...m(e),wing:i4(e)})),boards:function(e,t){let n=[];return _2.forEach((r,i)=>{let a={x:(r.tx+1)*Z,z:(r.tz+1)*Z},o=new Map;for(let n of e){let e={steps:15};for(let r of t.filter(e=>e.between.includes(n.type))){let[t,n]=[(r.x-a.x)/Z,(r.z-a.z)/Z],i=Math.abs(t)<3?{x:0,z:Math.sign(n)}:Math.abs(n)<3?{x:Math.sign(t),z:0}:null,o=Math.max(Math.abs(t),Math.abs(n));i&&o<e.steps&&r.between.some(e=>e.endsWith(`corridor`))&&(e={...i,steps:o})}e.steps<15&&o.set(n.name,e)}o.set(i===0?v2.east:v2.west,{x:i===0?1:-1,z:0,steps:99});for(let[e,t]of[[1,0],[-1,0],[0,1],[0,-1]]){let r={left:[],ahead:[],right:[]};for(let[n,i]of[...o].sort((e,t)=>e[1].steps-t[1].steps)){let a=i.x===e&&i.z===t?`ahead`:i.x===t&&i.z===-e?`left`:i.x===-t&&i.z===e?`right`:null;a&&r[a].push(n)}n.push({x:a.x-e*2.1,z:a.z-t*2.1,nx:-e,nz:-t,at:a,lines:r})}}),n}(i,o)}}(e):function(e){let t=ov(`${e}:level`),n=e=>e[Math.floor(t()*e.length)],r=fv({...S0,seed:e}),i=function(e,t){for(let n=1;n>=0;n--)for(let r=0;r<60;r++){let r=[];for(let{type:e,cells:i}of ny){let a=t()<.5,[o,s]=a?[i[1],i[0]]:i;for(let i=0;i<80;i++){let i=Math.floor(t()*(S0.cols-o+1)),c=Math.floor(t()*(S0.rows-s+1));if(!(i+c<3)&&!r.some(e=>i<e.cx+e.cw+n&&e.cx<i+o+n&&c<e.cz+e.ch+n&&e.cz<c+s+n)){r.push({type:e,turned:a,cx:i,cz:c,cw:o,ch:s});break}}}if(!(r.length<ny.length))return r.map(({type:t,turned:n,cx:r,cz:i,cw:a,ch:o})=>{let s={type:t,turned:n,tx:r*2+1,tz:i*2+1,tw:a*2-1,th:o*2-1};for(let t=s.tz;t<s.tz+s.th;t++)for(let n=s.tx;n<s.tx+s.tw;n++)e.tiles[t*e.width+n]=0;return s.x=(s.tx+s.tw/2)*ty,s.z=(s.tz+s.th/2)*ty,s})}throw Error(`No space for the rooms`)}(r,t),a=new Set,o=e=>`${e.tx},${e.tz},${e.nx},${e.nz}`,s=e=>(a.add(o(e)),e),c=(e,t)=>i.find(n=>e>=n.tx&&e<n.tx+n.tw&&t>=n.tz&&t<n.tz+n.th),l=({tx:e,tz:t,nx:n,nz:r})=>({tx:e,tz:t,nx:n,nz:r,x:(e+.5-n*.5)*ty,z:(t+.5-r*.5)*ty}),u=mv(r),d=u.filter(e=>!c(e.tx,e.tz)),f=()=>d.filter(e=>!a.has(o(e))),{spawn:p}=r,m=Math.round(-Math.sin(p.yaw)),h=l(s({tx:p.tx,tz:p.tz,nx:+!!m,nz:+!m})),g=_v(r,p.tx,p.tz),_=e=>g[e.tz*r.width+e.tx],v=l(s(n(f().sort((e,t)=>_(t)-_(e)).slice(0,12)))),y=(e,t,r)=>{let i=[],a=[...r];for(let r=0;r<t;r++){let t=e=>Math.min(...a.map(t=>Math.hypot(t.x-e.x,t.z-e.z))),r=e().map(l).map(e=>({f:e,gap:t(e)})).sort((e,t)=>t.gap-e.gap),{f:o}=n(r.slice(0,Math.max(1,Math.ceil(r.length*.08))));s(o),i.push(o),a.push(o)}return i},b=y(f,2,[h,v]),x=y(()=>f().filter(e=>e.tx%2==1!=(e.tz%2==1)),10,[h,v,...b]),S=function(e,t,n,r){let i=[];for(let n=1;n<e.height-1;n++)for(let a=1;a<e.width-1;a++){if(pv(e,a,n)||t(a,n)||a+n<5)continue;let o=!pv(e,a-1,n)&&!pv(e,a+1,n);if(o===(!pv(e,a,n-1)&&!pv(e,a,n+1)))continue;let s={tx:a,tz:n,x:(a+.5)*ty,z:(n+.5)*ty,alongX:o};r.some(e=>Math.hypot(e.x-s.x,e.z-s.z)<ty*1.3)||i.push(s)}let a=[];for(let e of oy(i,n)){if(a.length===6)break;a.every(t=>Math.hypot(t.x-e.x,t.z-e.z)>12)&&a.push(e)}return a}(r,c,t,[h,v,...x,...b]),C=yv(r,{...tv,tileSize:ty,faces:f()}).map(e=>({...s(e),fixture:`wall`,y:tv.height,power:1})),w=new Set([...x,...S,v,h].map(e=>`${e.tx},${e.tz}`)),T=()=>f().filter(e=>!w.has(`${e.tx},${e.tz}`)),E=y(T,4,[h]).map(e=>({tx:e.tx,tz:e.tz,x:e.x+e.nx*.45,z:e.z+e.nz*.45,turn:t()*Math.PI*2})),D=[],O=[],k=(e,t,n,r=0,i=0)=>{D.push({type:e,x:t,y:i,z:n,rot:r});let a=ay[e];if(!a)return;let o=Math.round(r/ry)%2!=0;O.push({id:`${e}:${O.length}`,x:t,z:n,hx:a[+!!o],hz:a[+!o]})},A=function(e,t,n,r){let i=[];for(let a of e){let e=(e,t)=>a.turned?{x:a.x+t,z:a.z-e}:{x:a.x+e,z:a.z+t},o=(n,r,i,o=0,s=0)=>{let{x:c,z:l}=e(r,i);t(n,c,l,o+(a.turned?ry:0),s)},s=(t,n,r)=>i.push({room:a.type,...e(t,n),y:r}),c=(t,i,a,o,s,c)=>n.push({...e(t,i),y:a,nx:0,nz:0,color:o,fixture:s,power:c,phase:r()*100});if(a.type===`ward`){for(let e of[-3.8,-2.2,2.2,3.8])o(`bed`,e,-3.35,0),o(`bed`,e,3.35,Math.PI);o(`ivstand`,-3,-3.9),o(`ivstand`,3,3.9),o(`gurney`,.4,.4,ry),o(`cabinet`,-7.2,0,ry),o(`cabinet`,7.2,0,-ry),s(2.2,-3.1,.68),c(0,0,2.9,`cold`,`tube`,.8)}else if(a.type===`chapel`){for(let e of[-3.4,-1.6,.2,2])o(`pew`,e,-2.1,ry),o(`pew`,e,2.1,ry);o(`altar`,6.4,0,-ry),o(`cross`,7.42,0,-ry,1.9),o(`candles`,6.4,0,-ry,1),s(6.15,.15,1.03),c(6.2,0,1.7,`candle`,`candle`,.9)}else if(a.type===`nursery`){for(let e of[-.62,.62])o(`crib`,e,-3.75,0),o(`crib`,e,3.75,Math.PI),o(`crib`,-3.75,e,ry);o(`rocker`,3.5,0,-ry),o(`mobile`,0,0,0,2.95),o(`blocks`,.7,.5),s(3.45,0,.55),c(0,0,2.3,`candle`,`none`,.55)}else o(`desk`,0,-3.95,0),o(`desk`,0,3.95,Math.PI),o(`desk`,-3.95,0,ry),o(`chair`,.2,-3.1,Math.PI),o(`chair`,-.3,3.1,0),o(`cabinet`,4.2,0,-ry),o(`table`,0,0),o(`phone`,0,-.1,.3,.76),s(.12,.24,.79),c(0,0,2.9,`amber`,`tube`,.6)}return i}(i,k,C,t);for(let e of x)k(`locker`,e.x+e.nx*.27,e.z+e.nz*.27,Math.atan2(e.nx,e.nz));k(`lift`,h.x+h.nx*.1,h.z+h.nz*.1,Math.atan2(h.nx,h.nz)),S.forEach((e,t)=>{O.push({id:`barricade:${t}`,x:e.x,z:e.z,hx:e.alongX?.12:ty/2,hz:e.alongX?ty/2:.12})});let j=new Set([...E,...b].map(e=>`${e.tx},${e.tz}`)),M=y(()=>T().filter(e=>!j.has(`${e.tx},${e.tz}`)),14,[h,v]),N=[`wheelchair`,`gurney`,`wheelchair`,`crate`,`cabinet`,`ivstand`,`wheelchair`];M.forEach((e,t)=>{let n=N[t%N.length],r={gurney:.42,cabinet:.28,crate:.45,ivstand:.35,wheelchair:.5}[n],i=Math.atan2(e.nx,e.nz);k(n,e.x+e.nx*r,e.z+e.nz*r,n===`gurney`?i+ry:i)});let P=()=>u.filter(e=>!a.has(o(e))),F=ey({seed:e,maze:r,rooms:i,faces:u.map(l),free:()=>P().map(l),claim:s}),ee=e=>c(e.tx,e.tz)?.type===`ward`,I=(e,n)=>({...l(s(e)),kind:n,shift:(t()-.5)*.9,turn:(t()-.5)*.12}),L=[...oy(P().filter(ee),t).slice(0,2).map(e=>I(e,5)),...oy(P().filter(e=>!ee(e)),t).slice(0,iy.length).map((e,t)=>I(e,iy[t]))],te=Array.from({length:4},()=>Math.floor(t()*10)).join(``),R=oy([0,1,2,3],t);return A.forEach((e,t)=>{e.position=R[t],e.digit=te[R[t]]}),{seed:e,maze:r,rooms:i,lift:h,exit:v,breakers:b,lockers:x,barricades:S,lamps:C,medkits:E,notes:A,props:D,solids:O,decals:L,marks:F,code:te}}(e),map:n}}var c4=.45,l4=.35,u4=.7,d4=e=>Math.atan2(Math.sin(e),Math.cos(e));function f4({x:e,z:t,hx:n,hz:r},i,a){let[o,s]=[0,1];for(let[c,l,u]of[[i.x-e,a.x-e,n],[i.z-t,a.z-t,r]]){let e=l-c;if(Math.abs(e)<1e-9){if(Math.abs(c)>u)return!1;continue}let[t,n]=[(-u-c)/e,(u-c)/e];o=Math.max(o,Math.min(t,n)),s=Math.min(s,Math.max(t,n))}return o<=s}function p4(e,{tileSize:t,random:n}){let{maze:r}=e,i=e.walk??r,a=S0.tileSize/t,o={x:0,z:0,yaw:0,state:`dormant`,targetId:null},s=0,c=0,l=null,u=[],d=null,f=0,p=null,m=0,h=!1,g=null,_=[],v=0,y=1/0,b=1/0,x=0,S=!1,C=!1,w=null,T={grid:null,tile:-1,field:null},E=e=>Math.floor(e/t),D=e=>(e+.5)*t,O=([e,t])=>e+n()*(t-e),k=e=>Math.hypot(e.x-o.x,e.z-o.z),A=e=>Math.atan2(o.x-e.x,o.z-e.z),j=(e,n)=>function(e,t,n,r,i,a,o){let s=Math.hypot(r-t,i-n);if(s===0)return!0;let c=-(i-n)/s*a,l=(r-t)/s*a;return gv(e,t+c,n+l,r+c,i+l,o)&&gv(e,t-c,n-l,r-c,i-l,o)}(e,o.x,o.z,n.x,n.z,c4,t),M=(e,t,n)=>{o.yaw+=Math.max(-t*n,Math.min(t*n,d4(e-o.yaw)))};function N(e,t=0){o.state=e,s=t,g=null,h=!1}function P({x:e,z:t}){C=!1,Object.assign(o,{x:e,z:t,yaw:n()*Math.PI*2}),c=0,N(`rounds`)}function F(e,t){let n=E(t.z)*r.width+E(t.x);return(T.grid!==e||T.tile!==n)&&Object.assign(T,{grid:e,tile:n,field:_v(e,E(t.x),E(t.z))}),T.field}function ee(e,t,n){let s=function(e){let t=E(o.x),n=E(o.z),s=pv(i,t,n)?r:i;if(j(s,e))return e;let c=F(s,e);s!==r&&c[n*r.width+t]<0&&(s=r,c=F(s,e));let l=null;for(let e=0;e<6*a;e++){let e=c[n*r.width+t],i=[[1,0],[-1,0],[0,1],[0,-1]].find(([i,a])=>!pv(s,t+i,n+a)&&c[(n+a)*r.width+t+i]===e-1);if(e<=0||!i)break;t+=i[0],n+=i[1];let a={x:D(t),z:D(n)};if(!j(s,a))break;l=a}if(l)return l;let u={x:D(E(o.x)),z:D(E(o.z))};return k(u)>.05?u:e}(e),c=k(s);if(c>.01){M(A(s),7,n);let e=Math.min(1,t*n/c);o.x+=(s.x-o.x)*e,o.z+=(s.z-o.z)*e}return k(e)<.35}let I=n=>gv(r,o.x,o.z,n.x,n.z,t)&&!(n=>(e.barricades??[]).some((e,r)=>{if(!d||d[r]<=0)return!1;let[i,a,s,c,l]=e.alongX?[o.x-e.x,n.x-e.x,e.z,o.z,n.z]:[o.z-e.z,n.z-e.z,e.x,o.x,n.x];return i*a>=0?!1:Math.abs(c+(l-c)*(i/(i-a))-s)<(e.width??t)/2}))(n);function L(e){if(I(e))return k(e);let n=_v(r,E(o.x),E(o.z))[E(e.z)*r.width+E(e.x)];return n<0?1/0:Math.max(k(e),n*t)}let te=(e,t)=>k(e)<=t&&L(e)<=t;function R(e){let t=E0.sight;if(e.light)return t.light;let n=e.lit?t.lamp:e.gait===`still`?t.still:t.moving;return e.crouch?n*t.crouch:n}function ne(t){if(t.hidden>=0)return!1;let n=k(t);if(n>R(t)||!I(t)||(t=>(e.cover??[]).some(e=>(e.tall||t.crouch&&k(t)>2.4)&&f4(e,o,t)))(t))return!1;if(n<E0.alwaysNotices||o.state===`hunt`)return!0;let r=Math.atan2(t.x-o.x,t.z-o.z);return t.light&&n<E0.sight.beamOnHer&&Math.abs(d4(r-t.yaw))<.35?!0:Math.abs(d4(A(t)-o.yaw))<E0.fieldOfView}function z(e,o,s){let c=e.map(e=>_v(r,E(e.x),E(e.z))),l=null;for(let u=0;u<60;u++){let u=Math.floor(n()*r.width),d=Math.floor(n()*r.height);if(pv(i,u,d))continue;let f=c.length?Math.min(...c.map(e=>e[d*r.width+u]))/a:o,p={x:D(u),z:D(d)},m=Math.abs(f-o)+n()*2;s&&e.some(e=>gv(r,e.x,e.z,p.x,p.z,t))&&(m+=100),(!l||m<l.score)&&(l={score:m,point:p})}return l.point}function re(e){let t=[];_v(r,E(e.x),E(e.z)).forEach((e,n)=>{e<1||e>4*a||pv(i,n%r.width,Math.floor(n/r.width))||t.push({x:D(n%r.width),z:D(Math.floor(n/r.width))})}),_=[];for(let e=0;e<3&&t.length;e++)_.push(t.splice(Math.floor(n()*t.length),1)[0]);N(`search`,1.2)}function ie(e,t,n,r){k(e)>E0.standsOff?(m=0,ee(e,t,n)):(M(A(e),6,n),(m+=n)<E0.standsFor||(m=0,c=0,p=null,C=!0,_=[z([e],5,!0)],r.push({type:`lost`}),N(`search`),h=!0))}return Object.assign(o,{place(e,t,n){P({x:e,z:t}),o.yaw=n},wake(e){w=e},sleep(){N(`dormant`)},alarm({x:e,z:t}){[`rounds`,`search`,`investigate`].includes(o.state)&&(l={x:e,z:t},N(`investigate`))},hit(e){return o.state===`gone`||o.state===`dormant`?!1:(v=y<25?v+1:0,y=0,o.targetId=e,l=null,N(`stunned`,Math.max(.6,E0.stun-v*1.1)),!0)},update(e,{players:i,noises:a,aggression:m,planks:v=null}){d=v;let T=i.filter(e=>!e.down&&!e.escaped),D=[];if(s-=e,y+=e,b+=e,o.state===`dormant`)return w?(P(z(w,13,!0)),w=null,[{type:`wake`}]):D;if(o.state===`gone`)return s>0||!T.length?D:(P(z(T,Math.max(8,14-m),!0)),[{type:`appear`}]);if(o.state===`stunned`){if(s>0)return D;let e=T.find(e=>e.id===o.targetId);f=0,e&&ne(e)?N(`hunt`):re(o)}let j=e=>E0.speed[e]+E0.speedPerAggression[e===`hunt`?`hunt`:`other`]*m,F=T.filter(ne).sort((e,t)=>k(e)-k(t))[0];if(o.state===`hunt`)return function(e,n,i,a,d){let m=n.find(e=>e.id===o.targetId);if(i){(o.targetId!==i.id||f>0)&&(u=[]),o.targetId=i.id,l={x:i.x,z:i.z},u.push({...l,age:0});for(let t of u)t.age+=e;for(;u.length>1&&u[0].age>.25;)u.shift();if(f=0,p=null,k(i)<E0.strikeRange)return d.push(function(e){return c=0,p=null,o.targetId=null,N(`gone`,O(E0.goneFor)),{type:`strike`,id:e.id}}(i))}else f===0&&u.length&&(l=function(){let[e,n]=[u[0],u.at(-1)],i=Math.hypot(n.x-e.x,n.z-e.z);if(i<.2)return l;let[a,o]=[(n.x-e.x)/i,(n.z-e.z)/i],s=Math.max(0,hv(r,n.x,n.z,a,o,3.95,t)-c4);return{x:n.x+a*s,z:n.z+o*s}}()),f+=e,m?.hidden>=0&&f<.9&&(p=m.id);if(m&&m.hidden>=0&&p===m.id&&-s<E0.huntSeconds*2){ie(m,a,e,d);return}if(-s>E0.huntSeconds&&(!m||k(m)>E0.givesUpBeyond)){c=0,d.push({type:`lost`}),N(`gone`,O(E0.goneFor));return}let h=!l||ee(l,a,e);!i&&(h||f>9)&&(c=.3,d.push({type:`lost`}),re(l??o))}(e,T,F,j(`hunt`),D),D;if(F){let t=1-k(F)/R(F);c+=e*(.55+t*1.5)*(1+m*.08),l={x:F.x,z:F.z},o.targetId=F.id}else c=Math.max(0,c-e*.3);F&&c>=l4&&o.state!==`alert`&&(c=l4,N(`alert`),D.push({type:`notice`,id:F.id}));for(let e of o.state===`alert`||b<.6?[]:a){if(!te(e,e.radius))continue;b=0;let t=I(e)?k(e)*.12:Math.min(9,2+L(e)*.4),i={x:e.x+(n()-.5)*t,z:e.z+(n()-.5)*t};l=pv(r,E(i.x),E(i.z))?{x:e.x,z:e.z}:i,o.state!==`investigate`&&(D.push({type:`heard`}),N(`investigate`))}let ae=o.state!==`rounds`&&!h&&T.find(e=>e.hidden>=0&&e.fear>65&&te(e,(e.fear-65)/35*4+.5));return ae?ie(ae,j(`search`),e,D):o.state===`alert`?(M(A(l),9,e),F&&-s>=u4&&c>=1?(f=0,u=[],C=!0,N(`hunt`),D.push({type:`hunt`,id:o.targetId})):!F&&-s>1.4&&N(`investigate`)):o.state===`investigate`?ee(l,j(`investigate`),e)&&re(l):o.state===`search`?s>0?M(o.yaw+1.2,1.6,e):!_.length||h&&-s>E0.leavesWithin?C?N(`gone`,O(E0.goneFor)):N(`rounds`):ee(_[0],j(`search`),e)&&(_.shift(),s=1.3):function(e,t,n,r){let i=t.some(e=>k(e)<13);(x=Math.max(0,x+(i?e:-e*1.5)))>38&&(S=!0),x===0&&(S=!1),s>0||(g??=z(t,S?14:Math.max(2,7-n),!1),ee(g,r,e)&&(g=null,s=O([.6,2.2])))}(e,T,m,j(`rounds`)),D}})}var m4=e=>Math.max(0,Math.min(100,e));function h4(e,t){let n=Math.max(0,1-t/18),r=Math.max(e/100,n);return{bpm:55+r*95,volume:Math.max(0,(r-.25)/.75),radius:Math.max(0,(e-65)/35)*7}}var g4=4.5;function _4(e,t,n){return e.lamps.some(e=>Math.hypot(e.x-t,e.z-n)<g4)}function v4(e){let t=e.maze.tileSize??S0.tileSize,n=p4(e,{tileSize:t,random:ov(`${e.seed}:nurse`)}),r=new Map,i={time:0,players:r,notes:e.notes.map(()=>!1),medkits:e.medkits.map(()=>!1),barricades:e.barricades.map(()=>T0.barricadeHits),breakers:e.breakers.map(()=>!1),power:!1,door:0,over:null},a=e.breakers.map(()=>0),o=[],s=[],c=T0.wakeAnyway,l=0,u=(e,t)=>o.push({type:e,...t}),d=(e,t)=>s.push({x:e.x,z:e.z,radius:t}),f=(e,t,n=C0.reach+.6)=>Math.hypot(e.x-t.x,e.z-t.z)<n,p=()=>[...r.values()].filter(e=>!e.down&&!e.escaped),m=(e,t,n)=>{let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i);return a>n?!1:a<.6||(-Math.sin(e.yaw)*r-Math.cos(e.yaw)*i)/a>.5},h=()=>Math.min(5,i.notes.filter(Boolean).length+(v?.count??0)*T0.restless+(i.power?1.5:0)+l*.4),g=(e,t)=>{e.hp=Math.max(0,e.hp-t),e.carry=null,e.hp>0||(e.down=!0,e.getsUpIn=T0.getUpAfter)},_=(t,n)=>!(v&&i.power)&&_4(e,t,n),v=e.cases&&function(e,t){let n=e.cases.map(e=>({done:!1,...a2[e.type](e)})),r=0,i=e.maze.tileSize,a=(e,r)=>{n[e].done=!0,r.hp=Math.min(100,r.hp+T0.thanks),t.emit(`caseDone`,{c:e,by:r.id})},o=(n,r,i,{noise:a=12,damage:o=0}={})=>{t.emit(`caseWrong`,{c:n,i:r,by:i.id}),t.noise(e.cases[n].spots[r],a),o&&t.hurt(i,o)},s={ward(e,t,n,r,i){t.checked[r]=!0,r===e.answer?a(n,i):o(n,r,i,{noise:14})},nursery(e,n,r,i,s){i===0?(n.at=0,t.emit(`tune`,{c:r})):(t.emit(`bell`,{c:r,i:i-1}),e.answer[n.at]===i-1?(n.at++,n.at===e.answer.length&&a(r,s)):(n.at=0,o(r,i,s,{noise:11})))},switchboard(e,n,r,i,s){i===0?(n.listening=!0,t.emit(`call`,{c:r,desk:e.desks[e.answer[n.at]],by:s.id})):i-1===e.answer[n.at]?(n.at++,n.listening=!1,t.emit(`connected`,{c:r,i,by:s.id}),n.at===e.answer.length&&a(r,s)):o(r,i,s)},theatre(e,n,r,i,o){n.sewn[i]=!0,t.emit(`sewn`,{c:r,i}),t.noise(e.spots[i],6),n.sewn.every(Boolean)&&a(r,o)},xray(e,t,n,r,i){t.taken[r]=!0,r===e.answer?a(n,i):o(n,r,i)},pharmacy(e,n,r,i,s){i===0?t.emit(`prescription`,{c:r,by:s.id}):(n.taken[i-1]=!0,i-1===e.answer?a(r,s):o(r,i,s,{noise:6,damage:15}))},chapel(e,n,r,i,o){if(i===0)o.carry={c:r,what:`flame`},t.emit(`flame`,{c:r,by:o.id});else if(n.lit[i-1]=!0,t.emit(`lit`,{c:r,i}),n.lit.every(Boolean)){for(let e of t.players())e.carry?.c===r&&(e.carry=null);a(r,o)}},morgue(e,n,r,i,s){if(i<3){s.carry={c:r,what:i},t.emit(`tag`,{c:r,i,by:s.id});return}let c=s.carry.what;s.carry=null,e.answer[c]===i-3?(n.tagged[i-3]=c,t.emit(`tagged`,{c:r,i}),n.tagged.every(e=>e>=0)&&a(r,s)):o(r,i,s)},laundry(e,n,r,i,o){n.pulled[i]=!0,t.emit(`lever`,{c:r,i}),t.noise(e.spots[i],8),n.pulled.every(Boolean)&&a(r,o)},kitchen(e,n,r,i,o){n.closed.some(Boolean)||(n.left=wy),n.closed[i]=!0,t.emit(`tap`,{c:r,i}),n.closed.every(Boolean)&&a(r,o)},isolation(e,n,r,i,s){n.open[i]=!0,t.emit(`cell`,{c:r,i}),i===e.answer?a(r,s):o(r,i,s,{noise:14,damage:20})}};return{states:n,get count(){return n.filter(e=>e.done).length},get enough(){return n.filter(e=>e.done).length>=T0.patients},use(r,{c:i,i:a}){let o=e.cases[i],c=o?.spots[a];if(!c||!t.near(r,c))return;let l=o2(e,{cases:n,players:t.everyone()},i,a,r);l&&!l.blocked&&s[o.type](o,n[i],i,a,r)},step(a){e.cases.forEach((o,s)=>{let c=n[s];c.done||(o.type===`laundry`&&function(n,a,o){r-=o;let{it:s}=a;if(r>0||(n=>t.players().some(r=>{let[a,o]=[n.x-r.x,n.z-r.z],s=Math.hypot(a,o);return r.hidden>=0||s>22||!(r.light||t.isLit(n.x,n.z))?!1:(s<.2?1:(-Math.sin(r.yaw)*a-Math.cos(r.yaw)*o)/s)>.76&&gv(e.maze,r.x,r.z,n.x,n.z,i)}))(s))return;let c=e.rooms.find(e=>e.type===`laundry`),l=t.players().filter(e=>e.x>c.tx*i&&e.x<(c.tx+c.tw)*i&&e.z>c.tz*i&&e.z<(c.tz+c.th)*i&&e.hidden<0).sort((e,t)=>Math.hypot(e.x-s.x,e.z-s.z)-Math.hypot(t.x-s.x,t.z-s.z))[0],u=l??n.start,d=Math.hypot(u.x-s.x,u.z-s.z);if(l&&d<Ey.reach){t.emit(`sheetTouch`,{c:e.cases.indexOf(n),id:l.id}),t.hurt(l,Ey.damage),Object.assign(s,n.start),r=Ey.rests;return}let f=Math.min(d,Ey.speed*o);if(f<1e-4)return;let[p,m]=[(u.x-s.x)/d*f,(u.z-s.z)/d*f],h=(t,n)=>e.solids.every(e=>e.passable||Math.abs(e.x-t)>e.hx+.28||Math.abs(e.z-n)>e.hz+.28);h(s.x+p,s.z+m)?(s.x+=p,s.z+=m):Math.abs(p)>1e-4&&h(s.x+Math.sign(p)*f,s.z)?s.x+=Math.sign(p)*f:h(s.x,s.z+(Math.sign(m)||1)*f)&&(s.z+=(Math.sign(m)||1)*f)}(o,c,a),o.type===`kitchen`&&c.closed.some(Boolean)&&(c.left=Math.max(0,c.left-a),c.left===0&&(c.closed.fill(!1),t.emit(`gasBack`,{c:s}))))});for(let e of t.players()){if(e.carry?.what!==`flame`||e.gait!==`run`)continue;let{c:n}=e.carry;e.carry=null,t.emit(`flameOut`,{c:n,by:e.id})}}}}(e,{emit(e,t){u(e,t),e===`caseDone`&&(c=Math.min(c,i.time+T0.wakeDelay))},hurt(e,t){g(e,t),u(`hurt`,{id:e.id,down:e.down})},noise:d,near:f,players:p,everyone:()=>r,isLit:_});v&&(i.cases=v.states);let y={use(e,t){v?.use(e,t)},bell(t){v?.enough&&!i.power&&f(t,e.bell)&&(i.power=!0,i.door=.001,n.alarm(e.bell),d(e.bell,T0.noise.wrongCode),u(`signedOut`,{by:t.id}))},note(t,{i:n}){let r=e.notes[n];r&&!i.notes[n]&&f(t,r)&&(i.notes[n]=!0,c=Math.min(c,i.time+T0.wakeDelay),u(`note`,{i:n,by:t.id}))},medkit(t,{i:n}){!e.medkits[n]||i.medkits[n]||!f(t,e.medkits[n])||t.hp>=100||(i.medkits[n]=!0,t.hp=Math.min(100,t.hp+T0.medkitHeal),u(`medkit`,{i:n,by:t.id}))},breaker(t,{i:n}){e.breakers[n]&&!i.breakers[n]&&f(t,e.breakers[n])&&(i.breakers[n]=!0,a[n]=i.time,d(e.breakers[n],T0.noise.breaker),u(`breaker`,{i:n,by:t.id}),i.breakers.every(Boolean)&&(i.power=!0,u(`power`)))},code(t,{code:r}){v||!f(t,e.exit)||i.door>0||(i.power?r===e.code?(i.door=.001,n.alarm(e.exit),u(`doorOpening`)):(l++,d(e.exit,T0.noise.wrongCode),u(`wrongCode`,{by:t.id})):u(`noPower`,{by:t.id}))},swing(r){if(u(`swing`,{by:r.id}),d(r,T0.noise.swing),m(r,n,T0.swingReach)&&gv(e.maze,r.x,r.z,n.x,n.z,t)&&n.hit(r.id)){u(`nurseHit`,{by:r.id});return}let a=e.barricades.findIndex((e,t)=>i.barricades[t]>0&&m(r,e,T0.swingReach));a<0||(i.barricades[a]--,d(e.barricades[a],T0.noise.barricade),u(i.barricades[a]?`barricadeHit`:`barricadeBroken`,{i:a}))},hide(t,{i:n}){e.lockers[n]&&f(t,e.lockers[n])&&([...r.values()].some(e=>e.hidden===n)||(t.hidden=n,u(`hide`,{i:n,by:t.id})))},leave(e){e.hidden<0||(u(`leave`,{i:e.hidden,by:e.id}),e.hidden=-1)},revive(e,{id:t}){let n=r.get(t);n?.down&&f(e,n)&&(n.down=!1,n.hp=T0.reviveHealth,u(`revive`,{id:t,by:e.id}))}},b={state:i,nurse:n,addPlayer(n){r.set(n,{id:n,x:(e.maze.spawn.tx+.5)*t,z:(e.maze.spawn.tz+.5)*t,yaw:e.maze.spawn.yaw,pitch:0,light:!0,gait:`still`,crouch:!1,fear:0,hp:100,down:!1,getsUpIn:0,escaped:!1,hidden:-1,carry:null})},removePlayer(e){r.delete(e)},setPlayer(e,{x:t,z:n,yaw:i,pitch:a,light:o,gait:s,crouch:c=!1,fear:l}){let u=r.get(e);u&&Number.isFinite(t)&&Number.isFinite(n)&&Object.assign(u,{x:t,z:n,yaw:i,pitch:a,light:o,gait:s,crouch:c,fear:l})},act(e,t){let n=r.get(e);!n||n.down||n.escaped||i.over||n.hidden>=0&&t.type!==`leave`||Object.hasOwn(y,t.type)&&y[t.type](n,t)},strike(e){let t=r.get(e);!t||t.down||t.hidden>=0||(g(t,T0.strikeDamage),u(`strike`,{id:e,down:t.down}))},step(t){if(i.over)return[];i.time+=t,!i.power&&r.size>1&&i.breakers.forEach((e,t)=>{!e||i.time-a[t]<T0.breakerWindow||(i.breakers[t]=!1,u(`breakerOff`,{i:t}))}),i.door>0&&i.door<1&&(i.door=Math.min(1,i.door+t/T0.doorSeconds),d(e.exit,T0.noise.door),i.door===1&&u(`doorOpen`));for(let e of p().length?r.values():[])!e.down||(e.getsUpIn-=t)>0||(e.down=!1,e.hp=T0.getUpHealth,u(`gotUp`,{id:e.id}));v?.step(t);let l=p();n.state===`dormant`&&i.time>c&&(c=1/0,n.wake(l));for(let e of l)e.hidden>=0||(e.lit=_(e.x,e.z),d(e,Math.max(T0.noise[e.gait]??0,h4(e.fear,1/0).radius)));for(let{type:e,...r}of n.update(t,{players:l,noises:s,aggression:h(),planks:i.barricades}))e===`strike`?b.strike(r.id):u(e,r);if(s=[],i.door===1)for(let t of p())f(t,e.exit,1.5)&&(t.escaped=!0,u(`playerOut`,{id:t.id}));r.size&&!p().length&&(i.over=[...r.values()].some(e=>e.escaped)?`escaped`:`dead`,u(i.over));let m=o;return o=[],m},snapshot(){let{players:e,...t}=i,a=e=>Math.round(e*1e3)/1e3;return{world:structuredClone(t),nurse:{x:a(n.x),z:a(n.z),yaw:a(n.yaw),state:n.state,targetId:n.targetId},players:[...r.values()].map(e=>({id:e.id,x:a(e.x),z:a(e.z),yaw:a(e.yaw),pitch:a(e.pitch),light:e.light,gait:e.gait,crouch:e.crouch,fear:Math.round(e.fear),hp:e.hp,down:e.down,getsUpIn:a(e.getsUpIn),escaped:e.escaped,hidden:e.hidden,carry:e.carry}))}}};return b}var y4=5;function b4(e){let t=[];return{push(e,n){t.push({time:e,...n}),t.length>12&&t.shift()},at(n){let r=n-e,i=t.length-1;for(;i>0&&t[i].time>r;)i--;let a=t[i],o=t[i+1];if(!a)return null;if(!o||r<=a.time)return a;if(Math.hypot(o.x-a.x,o.z-a.z)>y4)return o;let s=(r-a.time)/(o.time-a.time),c=(e,t)=>e+(t-e)*s,l=Math.atan2(Math.sin(o.yaw-a.yaw),Math.cos(o.yaw-a.yaw));return{...o,x:c(a.x,o.x),z:c(a.z,o.z),yaw:a.yaw+l*s,pitch:c(a.pitch??0,o.pitch??0)}}}}var x4=`host`;function S4(e,t,n,r,i){let a=new Map(i);return e.map(e=>{let i=a.get(e.id)??``;return e.id===t?{...e,name:i,self:!0}:{...e,...n.get(e.id)?.at(r),name:i,self:!1}})}function C4({transport:e,seed:t,name:n,map:r}){let i=new Set,a=new Map([[x4,av(n)]]),o=new Map,s=null,c=0,l=0,u=0,d=[],f=({x:e,z:t,yaw:n,pitch:r})=>({x:e,z:t,yaw:n,pitch:r}),p=()=>e?.send(`lobby`,{count:m.count,names:[...a]}),m={role:e?`host`:`solo`,map:o4(r),level:null,view:null,connected:!0,get count(){return i.size+1},get names(){return[...a.values()]},start(){m.level=s4(c?`${t}${c}`:t,m.map),c++,s=v4(m.level),o.clear();for(let e of[x4,...i])s.addPlayer(e);e?.send(`round`,{seed:m.level.seed,map:m.map}),d.push({type:`round`}),h()},report(e){s?.setPlayer(x4,e)},act(e){s?.act(x4,e)},update(t){l+=t;let n=d;if(d=[],!s)return n;let r=s.step(t);return r.length&&e?.send(`ev`,r),u+=t,e&&u>=1/iv.sendRate&&(u%=1/iv.sendRate,e.send(`snap`,s.snapshot())),h(),n.concat(r)},leave(){e?.leave()}};function h(){let{players:e,...t}=s.state;m.view={world:t,nurse:s.nurse,players:S4([...e.values()],x4,o,l,a)}}return e?.onJoin(t=>{m.count>=T0.maxPlayers?e.send(`full`,{},t):(i.add(t),a.set(t,``),e.send(`hello`,{you:t,count:m.count,map:m.map,seed:s&&!s.state.over?m.level.seed:null},t),s?.addPlayer(t),p(),d.push({type:`joined`}))}),e?.onLeave(e=>{i.delete(e)&&(o.delete(e),a.delete(e),s?.removePlayer(e),p(),d.push({type:`left`}))}),e?.on(`name`,(e,t)=>{i.has(t)&&(a.set(t,av(e?.name)),p(),d.push({type:`joined`}))}),e?.on(`me`,(e,t)=>{s&&i.has(t)&&e&&(s.setPlayer(t,e),o.has(t)||o.set(t,b4(iv.delay)),o.get(t).push(l,f(e)))}),e?.on(`act`,(e,t)=>{s&&i.has(t)&&e&&s.act(t,e)}),m}function w4({transport:e,name:t}){let n=new Map,r=null,i=null,a=null,o=null,s=0,c=1/0,l=null,u=[],d=[];function f(e){p.level=s4(e,p.map),p.view=null,i=null,n.clear(),r=b4(iv.delay),d.push({type:`round`})}let p={role:`client`,map:o4(),level:null,view:null,connected:!1,count:1,get names(){return u.map(([,e])=>e)},start(){},report(t){l=t,c<1/iv.sendRate||(c=0,e.send(`me`,l,a))},act(t){l&&e.send(`me`,l,a),e.send(`act`,t,a)},update(e){s+=e,c+=e,i&&(p.view={world:i.world,nurse:{...i.nurse,...r.at(s)},players:S4(i.players,o,n,s,u)});let t=d;return d=[],t},leave(){e.leave()}};e.on(`hello`,({you:n,count:r,seed:i,map:s},c)=>{a||(a=c,o=n,p.count=r,p.map=o4(s),p.connected=!0,e.send(`name`,{name:av(t)},a),d.push({type:`joined`}),i&&f(i))});let m=e=>(t,n)=>{n===a&&e(t)};return e.on(`lobby`,m(({count:e,names:t})=>{p.count=e,Array.isArray(t)&&(u=t.slice(0,T0.maxPlayers).map(e=>[e?.[0],av(e?.[1])])),d.push({type:`joined`})})),e.on(`full`,()=>d.push({type:`full`})),e.on(`round`,m(({seed:e,map:t})=>{p.map=o4(t),f(e)})),e.on(`ev`,m(e=>{p.level&&d.push(...e)})),e.on(`snap`,m(e=>{if(p.level){i=e,r.push(s,{x:e.nurse.x,z:e.nurse.z,yaw:e.nurse.yaw});for(let{id:t,x:r,z:i,yaw:a,pitch:o}of e.players)n.has(t)||n.set(t,b4(iv.delay)),n.get(t).push(s,{x:r,z:i,yaw:a,pitch:o})}})),e.onJoin(()=>{}),e.onLeave(e=>{e===a&&d.push({type:`hostLeft`})}),p}var T4={sneak:1,walk:1.5,run:1.55,matron:.95,matronHunt:1.3},E4=1.5;function e3(e=0){let t=null,n=0,r=1;return(i,a,o)=>{let s=t?Math.hypot(i-t.x,a-t.z):0;return t={x:i,z:a},(n=s>E4?0:n+s)<o*(1+r*e)?!1:(n=0,r=-r,!0)}}function t3(e,{forward:t,right:n,sprint:r},i,a,o){let s=r&&t>0?o.sprintSpeed:o.walkSpeed,c=Math.hypot(t,n)||1,l=t/c*s,u=n/c*s,d=Math.sin(i),f=Math.cos(i),p=-d*l+f*u,m=-f*l-d*u,h=1-Math.exp(-o.acceleration*a);return{x:e.x+(p-e.x)*h,z:e.z+(m-e.z)*h}}var n3={KeyW:`forward`,ArrowUp:`forward`,KeyS:`back`,ArrowDown:`back`,KeyA:`left`,ArrowLeft:`left`,KeyD:`right`,ArrowRight:`right`,ShiftLeft:`sprint`,ShiftRight:`sprint`},r3=500,i3=(e,t,n)=>Math.max(t,Math.min(n,e));function a3({x:e,z:t,yaw:n},r){let i=new Set,a={x:0,z:0},o=0,s=0,c=e3(),l=C0.eyeHeight,u={x:e,z:t,yaw:n,pitch:0,crouch:!1,gait:`still`,sensitivity:1,get bob(){return o},get sprinting(){return u.gait===`run`},keyDown(e){n3[e]&&i.add(e)},keyUp(e){i.delete(e)},releaseKeys(){i.clear()},stop(){a={x:0,z:0},u.gait=`still`},look(e,t){Math.abs(e)>r3||Math.abs(t)>r3||(u.yaw-=e*C0.mouseSensitivity*u.sensitivity,u.pitch=i3(u.pitch-t*C0.mouseSensitivity*u.sensitivity,-C0.maxPitch,C0.maxPitch))},walk(e,t){let n=new Set([...i].map(e=>n3[e])),l=(e,t)=>Number(n.has(e))-Number(n.has(t)),d=n.has(`sprint`)&&t&&!u.crouch;a=t3(a,{forward:l(`forward`,`back`),right:l(`right`,`left`),sprint:d},u.yaw,e,u.crouch?{...C0,walkSpeed:C0.crouchSpeed}:C0);let f=r.resolve(u.x+a.x*e,u.z+a.z*e,C0.radius),p=Math.hypot(f.x-u.x,f.z-u.z);u.x=f.x,u.z=f.z;let m=e>0?p/e:0;s+=(Math.min(1.3,m/C0.walkSpeed)-s)*Math.min(1,e*10),m<.4?u.gait=`still`:u.crouch?u.gait=`sneak`:u.gait=m>C0.walkSpeed+.5?`run`:`walk`;let h=c(u.x,u.z,T4[u.gait]??1/0);return u.gait===`still`?null:(o+=p/T4[u.gait]*Math.PI,h?u.gait:null)},placeCamera(e,t,n=u.crouch?C0.crouchEye:C0.eyeHeight){l+=(n-l)*Math.min(1,t*9);let r=Math.sin(o*.5)*.02*s;e.position.set(u.x+Math.cos(u.yaw)*r,l+Math.sin(o)*.026*s,u.z-Math.sin(u.yaw)*r),e.rotation.set(u.pitch,u.yaw,0,`YXZ`)}};return u}function o3(e,t,n,r,i){let a=Math.floor(t/i),o=Math.floor(n/i),s=a*i,c=o*i;pv(e,a-1,o)&&(t=Math.max(t,s+r)),pv(e,a+1,o)&&(t=Math.min(t,s+i-r)),pv(e,a,o-1)&&(n=Math.max(n,c+r)),pv(e,a,o+1)&&(n=Math.min(n,c+i-r));for(let l of[-1,1])for(let u of[-1,1]){if(!pv(e,a+l,o+u))continue;let d=l<0?s:s+i,f=u<0?c:c+i,p=t-d,m=n-f,h=Math.hypot(p,m);h===0||h>=r||(t=d+p/h*r,n=f+m/h*r)}return{x:t,z:n}}function s3(e,{x:t,z:n,hx:r,hz:i},a){let o=e.x-t,s=e.z-n;if(Math.abs(o)>=r+a||Math.abs(s)>=i+a)return e;if(Math.abs(o)<r&&Math.abs(s)<i)return r-Math.abs(o)<i-Math.abs(s)?{x:t+(r+a)*(Math.sign(o)||1),z:e.z}:{x:e.x,z:n+(i+a)*(Math.sign(s)||1)};let c=Math.max(-r,Math.min(r,o)),l=Math.max(-i,Math.min(i,s)),u=Math.hypot(o-c,s-l);return u>=a?e:{x:t+c+(o-c)/u*a,z:n+l+(s-l)/u*a}}var c3=7,l3=.78,u3=1.32;function d3(e,t,{eye:n,look:r,me:i,others:a}){if(i.hidden>=0)return{type:`leave`,label:`Get out`};let o=null,s=(e,t,i,a=C0.reach)=>{let s=e.x-n.x,c=t-n.y,l=e.z-n.z;if(Math.hypot(s,l)>a)return;let u=(s*r.x+c*r.y+l*r.z)/(Math.hypot(s,c,l)||1);u>l3&&(!o||u>o.aim)&&(o={aim:u,target:i})};if(e.notes.forEach((e,n)=>{t.notes[n]||s(e,e.y,{type:`note`,i:n,label:`Take the page`})}),e.medkits.forEach((e,n)=>{if(t.medkits[n])return;let r=i.hp>=100;s(e,.1,{type:`medkit`,i:n,label:r?`You are not hurt`:`Use the medkit`,blocked:r})}),e.breakers.forEach((e,n)=>{t.breakers[n]||s(e,1.35,{type:`breaker`,i:n,label:`Throw the breaker`})}),e.lockers.forEach((e,t)=>s(e,1.3,{type:`hide`,i:t,label:`Hide`})),e.barricades.forEach((e,n)=>{t.barricades[n]>0&&s(e,1.3,{type:`barricade`,i:n,label:`Left click to break it down`,blocked:!0})}),t.door===0){let{exit:t}=e,n=e.cases?{type:`keypad`,label:`Locked. The front desk decides who leaves`,blocked:!0}:{type:`keypad`,label:`Use the keypad`};s(t,1.4,n,C0.reach+.3),s({x:t.x+t.nz*u3,z:t.z-t.nx*u3},1.4,n)}if(e.cases){let r=[i,...a];e.cases.forEach((a,o)=>a.spots.forEach((a,c)=>{if(Math.hypot(a.x-n.x,a.z-n.z)>C0.reach)return;let l=o2(e,t,o,c,i,r);l&&s(a,a.y,{type:`use`,c:o,i:c,...l})}));let o=T0.patients-t.cases.filter(e=>e.done).length,c=o>0?`The bell makes no sound. ${o} more ${o===1?`patient has`:`patients have`} to go home first`:`Ring the bell`;t.power||s(e.bell,e.bell.y,{type:`bell`,label:c,blocked:o>0})}for(let e of a)e.down&&s(e,1.3,{type:`revive`,id:e.id,label:`Hold to help them up`,hold:2.5});return o?.target??null}var f3=12,p3=e=>e.maze.tileSize??S0.tileSize,m3=(e,t,n)=>!pv(e.maze,Math.floor(t/p3(e)),Math.floor(n/p3(e)));function h3(e,t,n,r,i,[a,o,s],c){for(let l=0;l<24;l++){let l=r+(i()-.5)*s,u=a+i()*(o-a),d={x:t-Math.sin(l)*u,z:n-Math.cos(l)*u};if(m3(e,d.x,d.z)&&gv(e.maze,t,n,d.x,d.z,p3(e))&&c(d))return d}return null}var g3=(e,{x:t,z:n},r)=>e.solids.every(e=>Math.abs(e.x-t)>e.hx+r||Math.abs(e.z-n)>e.hz+r),_3=(e,t,n,r,i)=>h3(e,t,n,r+Math.PI,i,[2.5,7,3.4],t=>g3(e,t,.25)&&[[.3,0],[-.3,0],[0,.3],[0,-.3]].every(([n,r])=>m3(e,t.x+n,t.z+r))),v3=(e,t,n,r,i)=>h3(e,t,n,r,i,[7,11.5,.9],t=>!_4(e,t.x,t.z)&&g3(e,t,.2)),y3=[`drop`,`move`,`eyes`];function b3(e=Math.random){let t=14+e()*10,n=[],r=60+e()*40;return{update(i,{fear:a,hunted:o}){if(r-=i,o)return t=Math.max(t,6),null;if((t-=i*(.8+a/110))>0)return null;t=16+e()*18;let s=y3.filter(e=>(e!==`drop`||r<=0)&&!(n.length===2&&n.every(t=>t===e))),c=s[Math.floor(e()*s.length)];return n=[n.at(-1),c].filter(Boolean),c===`drop`&&(r=90+e()*80),c},missed(i){t=2+e()*2,n.pop(),i===`drop`&&(r=0)}}}var x3=[[`whisper`,25,4],[`knock`,0,2],[`steps`,30,4],[`giggle`,45,2],[`apparition`,50,4]];function S3(e=Math.random){let t=45+e()*30;return{update(n,{fear:r,hunted:i}){if(i)return t=Math.max(t,9),null;if((t-=n*(.45+r/100*2.4))>0)return null;t=24+e()*34;let a=x3.filter(([,e])=>r>=e),o=e()*a.reduce((e,[,,t])=>e+t,0);return a.find(([,,e])=>(o-=e)<=0)[0]}}}var C3=[64,67,69,72,76],w3=.85,T3={ward:`wrongBed`,nursery:`wrongBell`,switchboard:`wrongDesk`,xray:`wrongFilm`,pharmacy:`poison`,morgue:`wrongTag`,isolation:`wrongCell`},E3=8;function e6({level:e,audio:t,hud:n,views:r,player:i,round:a}){let o=Object.fromEntries(e.cases.map((e,t)=>[e.type,t])),s=t=>e.rooms.find(n=>n.type===e.cases[t].type),c=({x:e,z:t,y:n=1.2})=>({x:e,y:n,z:t}),l=({x:e,z:t},n=E3)=>Math.hypot(e-i.x,t-i.z)<n,u=()=>a.world(),d=new Set,f=new Map,p=[],m=0,h=0,g=0,_=()=>(u().cases.forEach((e,t)=>{e.done&&d.add(t)}),d.size),v=()=>{let{nx:t,nz:n,x:r,z:i}=e.exit,a=e.corridors.find(e=>e.tx<=(r+t*.7)/1.5&&(r+t*.7)/1.5<=e.tx+e.tw&&e.tz<=(i+n*.7)/1.5&&(i+n*.7)/1.5<=e.tz+e.th);return`the ${t<0?`east`:t>0?`west`:n>0?`north`:`south`} end of the ${a.name}`},y=(e,n,r,i,a)=>{m<(f.get(e)??0)||!l(r)||(f.set(e,m+n),t.play(i,{at:c(r),...a}))};return{reactions:{caseDone({c:r,by:i},o){d.add(r);let{type:c}=e.cases[r],l=_(),u=T0.patients-l>0?`Patients gone home: ${l} of ${T0.patients}`:`Patients gone home: ${l} of 11`;t.play(`release`,{volume:.8}),o&&a.calm(45),o?n.openPage({title:`${fy[c].name}, ${s(r).name}`,text:fy[c].text,note:u}):n.toast(`${a.nameOf(i)} sent ${fy[c].name} home. ${u}.`,7),l===T0.patients&&setTimeout(()=>n.toast(vy.enough,9),o?300:6e3)},caseWrong({c:i,i:o},s){let{type:l,spots:u}=e.cases[i],d=c(u[o]);l===`ward`?t.play(`shriek`,{at:d,volume:1.2}):l===`nursery`?t.play(`giggle`,{at:d,volume:1.5}):l===`switchboard`?t.play(`shriek`,{at:c(u[0]),volume:.5}):l===`xray`?(t.play(`flashBulb`,{at:d,volume:1.6}),a.isIn(`xray`)&&(h=1)):l===`pharmacy`?t.play(`glass`,{at:d,volume:1}):l===`morgue`?(t.play(`scrape`,{at:d,volume:2.4}),t.play(`hitWood`,{at:d,volume:.8}),r.twitch(o-3)):l===`isolation`&&(t.play(`shriek`,{at:d,volume:1.5}),a.appear(u[o].x,u[o].z+.9)),s&&n.toast(vy[T3[l]],5)},tune({c:n}){p.length=0,e.cases[n].answer.forEach((e,t)=>p.push({time:m+.5+t*w3,bell:e})),t.play(`windUp`,{at:c(e.cases[n].spots[0]),volume:.7})},bell({c:n,i}){p.length=0,r.ringBell(i),t.play(`handBell`,{at:c(e.cases[n].spots[i+1]),note:C3[i],volume:.28})},call({c:r,desk:i}){let a=e.cases[r].spots[0];if(!l(a))return;t.play(`click`,{at:c(a)}),t.play(`whisper`,{at:c(a),volume:1.8,delay:.3});let o=py[i];n.toast(`“${o[(u().cases[r].at+e.cases[r].answer[0])%o.length]}”`,14)},connected({c:r,i}){let a=e.cases[r].spots[i];t.play(`breaker`,{at:c(a),volume:.5}),l(a)&&u().cases[r].at<e.cases[r].answer.length&&n.toast(vy.connected,4)},sewn({c:n,i:r}){t.play(`bandage`,{at:c(e.cases[n].spots[r])})},prescription({c:r},i){i&&(t.play(`paper`),n.openPage(hy(e.cases[r].clues)))},flame({c:n}){t.play(`ignite`,{at:c(e.cases[n].spots[0])})},lit({c:n,i:r}){t.play(`ignite`,{at:c(e.cases[n].spots[r]),volume:1.4})},flameOut(e,r){r&&(t.play(`blowOut`,{volume:.7}),n.toast(vy.flameOut))},tag({c:n,i:r}){t.play(`paper`,{at:c(e.cases[n].spots[r])})},tagged({c:n,i:r}){t.play(`paper`,{at:c(e.cases[n].spots[r])})},lever({c:n,i:r}){t.play(`breaker`,{at:c(e.cases[n].spots[r]),volume:1.6,echo:.8})},sheetTouch({id:e}){t.play(`apparition`,{volume:a.isSelf(e)?.9:.3}),a.isSelf(e)&&n.toast(vy.sheet)},tap({c:n,i:r}){t.play(`valve`,{at:c(e.cases[n].spots[r]),volume:1.4})},gasBack({c:r}){let i=e.cases[r].spots[0];l(i,24)&&(t.play(`valve`,{at:c(i),volume:1.6}),t.play(`giggle`,{at:c(i),volume:.7,delay:.5}),n.toast(vy.gasBack))},cell({c:n,i:r}){t.play(`farDoor`,{at:c(e.cases[n].spots[r]),volume:1.2})},wake(){t.play(`farDoor`,{volume:.9,echo:1}),n.toast(vy.wake,7)},signedOut(){n.closePage(),t.play(`deskBell`,{at:c(e.bell),volume:2,echo:1}),t.play(`lightsOut`,{volume:.9,delay:.7}),t.play(`blastDoor`,{at:{...c(e.exit),y:1.6},volume:2.6,echo:.8,length:T0.doorSeconds}),n.toast(`${vy.signedOut} Get to ${v()}.`,10)},doorOpen(){n.toast(vy.doorOpen,6)}},task:function(e,t){let n=u().cases;if(e.carry)return e.carry.what===`flame`?dy.flame:`${dy.tag}: “${c2[e.carry.what]}”`;if(u().power)return``;if(t?.type===`reception`)return _()>=T0.patients?uy.ready:uy.waiting;let r=o[t?.type];if(r===void 0)return``;let i=n[r];if(i.done)return`${fy[t.type].name} has gone home.`;let a={nursery:()=>`${i.at} of 5 bells`,switchboard:()=>`Call ${i.at+1} of 3`,theatre:()=>`${i.sewn.filter(Boolean).length} of 3 closed`,chapel:()=>`${i.lit.filter(Boolean).length} of 4 lit`,morgue:()=>`${i.tagged.filter(e=>e>=0).length} of 3 named`,laundry:()=>`${i.pulled.filter(Boolean).length} of 2 pulled`,kitchen:()=>i.closed.some(Boolean)?`${i.closed.filter(Boolean).length} of 4 closed, ${Math.ceil(i.left)} s left`:``}[t.type]?.();return a?`${ly[t.type]}
${a}`:ly[t.type]},objective:function(){let{door:e,power:t}=u();if(e===1)return`Get out: ${v()}`;if(t)return`The way out is opening at ${v()}`;let n=_();return n>=T0.patients?`${n} of 11 patients have gone home. The bell at Reception works now`:`Patients gone home: ${n} of ${T0.patients}`},get count(){return _()},get flash(){return h},get ready(){return _()>=T0.patients&&!u().power},get playingTune(){return p.length>0},isDone:e=>!!u().cases[o[e]]?.done,card:()=>e.cases.map(({type:e},t)=>{let n=u().cases[t].done;return{title:`${s(t).name}: ${n?fy[e].name:`still here`}`,text:n?fy[e].text:``,dim:!n}}),update(n,{fear:i}){m+=n,h=Math.max(0,h-n*.9);let a=u().cases,d=e=>!a[o[e]].done,_=t=>e.cases[o[t]].spots;for(;p.length&&p[0].time<=m;){let{bell:e}=p.shift();r.ringBell(e),t.play(`musicBox`,{at:c(_(`nursery`)[0]),note:C3[e],volume:.6})}let{answer:v}=e.cases[o.ward];if(d(`ward`)&&y(`ward`,3.4,_(`ward`)[v],`breath`,{volume:2.6,effort:.35}),d(`theatre`)){let e=_(`theatre`)[1];m>=(f.get(`theatre`)??0)&&l(e)&&r.beep(),y(`theatre`,1.25-Math.min(1,i/100)*.8,e,`monitor`,{volume:i>50?.5:.25})}d(`xray`)&&y(`xray`,2.8,e.cases[o.xray].hand,`geiger`,{volume:.9}),d(`pharmacy`)&&y(`pharmacy`,6.5,_(`pharmacy`)[3],`glass`,{volume:.35}),d(`chapel`)&&y(`chapel`,7.5,{x:s(o.chapel).x,z:s(o.chapel).z+3},`whisper`,{volume:.7}),d(`morgue`)&&y(`morgue`,1.7,_(`morgue`)[3+e.cases[o.morgue].answer[0]],`drip`,{volume:1.6}),d(`laundry`)&&Math.hypot(r.figure.x-(f.get(`fx`)??r.figure.x),r.figure.z-(f.get(`fz`)??r.figure.z))>.55?(t.play(`rustle`,{at:c(r.figure),volume:1.6}),f.set(`fx`,r.figure.x),f.set(`fz`,r.figure.z)):f.has(`fx`)||(f.set(`fx`,r.figure.x),f.set(`fz`,r.figure.z));let b=a[o.kitchen];b.done||_(`kitchen`).forEach((e,t)=>{b.closed[t]||y(`gas${t}`,1.4,e,`hiss`,{volume:.9})}),!b.done&&b.closed.some(Boolean)&&Math.ceil(b.left)!==g&&(g=Math.ceil(b.left),l(_(`kitchen`)[0])&&t.play(`tick`,{volume:g<5?.7:.4})),d(`isolation`)&&_(`isolation`).forEach((e,t)=>{a[o.isolation].open[t]||y(`cell${t}`,4.6+t*1.1,{x:e.x,z:e.z+.6},`whisper`,{volume:1})})}}}var t6=e({DEATH:()=>a6,ESCAPE:()=>o6,HINTS:()=>s6,INTRO:()=>n6,ORDINALS:()=>i6,PAGES:()=>r6}),n6=[`The emergency line at Ward Nine was cut in 1974.`,`Every night at 3:07, it still rings the exchange.`,`You were sent down to find the phone and pull it out of the wall.`,`The lift only goes one way.`],r6={ward:{title:`Night book, 12 November 1974`,text:`Siren at twenty to ten. We brought all forty-one down, just as we drilled it. Matron Vale sealed the blast door herself and wrote its number across four pages, one for each of us on nights, so that no frightened person could open it alone.

Lights out. No talking. They will come for us in the morning.`},nursery:{title:`Sixth night`,text:`The little ones cry, and she says the crying will bring it. There is nothing outside. I have listened at the door.

She walks the corridors all night with her lamp out, humming. Where the humming stops, there is an empty cot in the morning.`},switchboard:{title:`To whoever picks up`,text:`I got through. One ring, and a man answered. He said there was no bombing. He said the siren was a test.

A test.

He asked where we were, and I heard the humming stop. I am writing this in the dark. If the phone rings, do not`},chapel:{title:`In a very neat hand`,text:`Forty-one beds. Forty-one, and quiet at last. It is so very hard to keep them quiet.

Someone still has a light on. I can see it under the door.

I shall do one more round.`}},i6=[`first`,`second`,`third`,`fourth`],a6={title:`Lights out`,text:`She has made up bed forty-two.`},o6={title:`Morning`,text:`The blast door opens on wet grass and grey light.

The next night, at 3:07, the exchange logs one call from Ward Nine. The caller asks for you by name. Behind her, someone has just stopped humming.`},s6={start:`Find the four pages. Every area has its own animal and color. Listen: every room has its own sound.`,noPlan:`There is no floor plan of the Shelter.`,dark:`F turns your flashlight on. In the dark, she has to hear you.`,firstPage:`Something has woken up. She hunts light and noise.`,humming:`That humming is her. When it stops, she has noticed you.`,notice:`She has noticed something. Lights off. Get out of sight.`,hunt:`RUN`,safe:`She cannot open this. Wait until she walks away.`,lost:`She has lost you. Stay quiet.`,fear:`Your heart is pounding. She can hear it. Find light or company.`,breakersSolo:`All four pages. Now throw both breakers to power the blast door.`,breakersTeam:`All four pages. Now throw both breakers within 20 seconds of each other.`,breakerOff:`The breaker tripped. Throw both at nearly the same time.`,power:`The blast door has power. Enter the code.`,noPower:`The keypad is dead. It needs power from two breakers.`,wrongCode:`Wrong code. She heard that.`,doorOpening:`The door is opening. Stay alive.`,doorOpen:`The door is open. GET OUT`};function c6(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ho;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=l6(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=l6(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function l6(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?_:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new wa(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var Q=class{parts=[];add(e,t,{at:n=[0,0,0],turn:r=[0,0,0],scale:i=[1,1,1]}={}){let a=new ar().compose(new K(...n),new ln().setFromEuler(new hr(...r)),new K(...i));e.applyMatrix4(a);let{r:o,g:s,b:c}=new q(t),l=e.attributes.position.count,u=new Float32Array(l*3);for(let e=0;e<l;e++)u.set([o,s,c],e*3);return e.setAttribute(`color`,new wa(u,3)),e.deleteAttribute(`uv`),this.parts.push(e),this}box(e,t,n,r,i){return this.add(new ml(e,t,n),r,i)}tube(e,t,n,r,i=7){return this.add(new gl(e,e,t,i),n,r)}cone(e,t,n,r,i,a=10){return this.add(new gl(e,t,n,a),r,i)}ball(e,t,n,r=10){return this.add(new pu(e,r,r),t,n)}ring(e,t,n,r){return this.add(new mu(e,t,6,20),n,r)}bend(e,t,n,r,i=10){let a=new eu(e.map(e=>new K(...e)));return this.add(new hu(a,i,t,5),n,r)}build(){let e=c6(this.parts);return this.parts.forEach(e=>e.dispose()),e}},u6=new Eu({vertexColors:!0});u6.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSpot;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSpot = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vSpot;
      float speck(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.zyx + 31.32);
        return fract((p.x + p.y) * p.z);
      }
      float blotch(vec3 p) {
        vec3 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(speck(i), speck(i + vec3(1, 0, 0)), f.x), mix(speck(i + vec3(0, 1, 0)), speck(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(speck(i + vec3(0, 0, 1)), speck(i + vec3(1, 0, 1)), f.x), mix(speck(i + vec3(0, 1, 1)), speck(i + vec3(1, 1, 1)), f.x), f.y), f.z);
      }`).replace(`#include <color_fragment>`,`#include <color_fragment>
      float wood = smoothstep(1.5, 2.2, diffuseColor.r / max(diffuseColor.b, 0.001));
      vec3 spot = vSpot + 20.0;
      float dirt = blotch(spot * 4.0) * 0.6 + blotch(spot * 17.0) * 0.4;
      float grain = blotch(spot * vec3(2.5, 46.0, 46.0)) * 0.65 + dirt * 0.35;
      diffuseColor.rgb *= mix(0.42 + dirt, 0.3 + grain * 1.1, wood);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.055, 0.026, 0.014), smoothstep(0.62, 0.8, dirt) * 0.6 * (1.0 - wood));`)};var d6=Math.PI/2,f6=S0.tileSize,p6=6,m6={};function h6(e,t){return m6[e]??=t(new Q).build(),m6[e]}var g6=null,_6=null;function v6(e,t){g6??=function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);for(let e=0;e<=1;e+=.05)n.addColorStop(e,`rgba(255,255,255,${.5*(1-e)**5})`);return t.fillStyle=n,t.fillRect(0,0,64,64),new ul(e)}();let n=new ps(new Eo({map:g6,color:e,blending:2,depthWrite:!1}));return n.scale.setScalar(t),n}function y6(e){let t=new ci,n=(e,n,r,i,a=0)=>(e.position.set(n,r,i),e.rotation.y=a,t.add(e),e),r=(e,t)=>{let n=new dc(h6(e,t),u6);return n.castShadow=n.receiveShadow=!0,n};_6??=new Eu({map:function(){let e=document.createElement(`canvas`);e.width=128,e.height=176;let t=e.getContext(`2d`);t.fillStyle=`#b9ad8c`,t.fillRect(0,0,128,176),t.strokeStyle=`#2c2620`,t.lineWidth=2;for(let e=24;e<156;e+=11){t.beginPath();for(let n=14;n<84+e*37%32;n+=4)t.lineTo(n,e+Math.sin(n*1.7+e)*2.4);t.stroke()}t.fillStyle=`rgba(80,20,10,0.35)`,t.beginPath(),t.arc(100,140,22,0,7),t.fill();let n=new ul(e);return n.colorSpace=lt,n}(),emissive:0xffe2a8,emissiveIntensity:.14,side:2}),_6.emissiveMap=_6.map;let i=e.notes.map((e,t)=>{let r=new ci,i=new dc(new fu(.2,.275),_6);return i.rotation.set(-d6,0,t*1.3),r.add(i,v6(0xffc66b,.7)),n(r,e.x,e.y+.012,e.z)}),a=e.medkits.map(e=>n(r(`medkit`,e=>e.box(.36,.2,.26,3104069,{at:[0,.1,0]}).box(.37,.02,.27,2377530,{at:[0,.14,0]}).box(.13,.012,.04,0xe8e4d6,{at:[0,.205,0]}).box(.04,.012,.13,0xe8e4d6,{at:[0,.205,0]}).box(.1,.03,.025,1710618,{at:[0,.2,-.1]})),e.x,0,e.z,e.turn));for(let e of a){let t=v6(6279306,.55);t.position.y=.15,e.add(t)}let o=e.breakers.map(e=>{let t=n(r(`breaker`,e=>e.box(.6,.85,.16,4870736,{at:[0,0,.08]}).box(.52,.77,.02,2764333,{at:[0,0,.165]}).box(.05,.34,.03,1053201,{at:[0,-.04,.18]}).box(.36,.1,.006,7693098,{at:[0,.3,.178]}).tube(.03,1.1,3817277,{at:[.16,.95,.05]}).tube(.03,1.1,3817277,{at:[-.12,.95,.05]})),e.x,1.35,e.z,Math.atan2(e.nx,e.nz)),i=new dc(h6(`lever`,e=>e.box(.045,.045,.26,6035987,{at:[0,0,.13]}).box(.2,.055,.055,6035987,{at:[0,0,.27]})),u6);i.position.set(0,-.04,.17);let a=new dc(new pu(.026,8,8),new bs);a.position.set(.2,.18,.185);let o=v6(0xff2200,.6);return o.position.copy(a.position),t.add(i,a,o),{lever:i,light:a,glow:o,angle:.7}}),{exit:s}=e,c=n(new ci,s.x,0,s.z,Math.atan2(s.nx,s.nz)),l=r(`doorFrame`,e=>{for(let t of[-1.32,1.32])e.box(.24,2.9,.34,3356730,{at:[t,1.45,.12]});e.box(2.88,.26,.34,3356730,{at:[0,2.82,.12]});for(let t=0;t<9;t++)e.box(.16,.06,.345,t%2?1118481:0xa07c1c,{at:[-1.32,.3+t*.3,.122],turn:[0,0,.7]});return e.box(.3,.42,.08,1908769,{at:[1.32,1.3,.3]})}),u=r(`doorSlab`,e=>{e.box(2.42,2.72,.16,5002069,{at:[0,1.36,.08]});for(let t of[.35,1.36,2.37])e.box(2.42,.12,.05,3817538,{at:[0,t,.18]});for(let t of[-.8,0,.8])e.box(.1,2.72,.04,3817538,{at:[t,1.36,.175]});e.ring(.3,.035,4202778,{at:[0,1.36,.27]});for(let t of[0,1.05,2.1])e.box(.58,.04,.04,4202778,{at:[0,1.36,.27],turn:[0,0,t]});return e}),d=new dc(new fu(2.4,2.72),new bs({color:new q(1.6,1.9,2.1),fog:!1}));d.position.set(0,1.36,.03);let f=new dc(new fu(.2,.09),new bs({color:2228224}));f.position.set(1.32,1.42,.345);let p=v6(0xff2200,.7);p.position.copy(f.position),f.visible=p.visible=!!e.code,c.add(l,u,d,f,p);let m=new Sc(h6(`plank`,e=>e.box(3.1,.19,.04,4207914).box(.05,.05,.05,2236444,{at:[-1.4,0,.01]}).box(.05,.05,.05,2236444,{at:[1.4,0,.01]})),u6,e.barricades.length*p6);m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,t.add(m);let h=new si;h.rotation.order=`YXZ`;let g=e.barricades.flatMap((e,t)=>Array.from({length:p6},(n,r)=>({barricade:t,holdsUntil:Math.ceil((r+1)/p6*T0.barricadeHits)-1,x:e.x+(e.alongX?r%2*.07:0),y:.3+r*.42,z:e.z+(e.alongX?0:r%2*.07),yaw:e.alongX?d6:0,roll:Math.sin(r*4.7+t)*.17,fall:0,spin:0,wide:(e.width??f6)/f6}))),_=(e,t)=>{h.position.set(e.x,e.y,e.z),h.rotation.set(e.spin,e.yaw,e.roll*(1-Math.min(1,e.spin))),h.scale.x=e.wide,h.updateMatrix(),m.setMatrixAt(t,h.matrix)};g.forEach(_),h.scale.x=1;let v=[];for(let t=0;t<e.maze.height&&e.map!==`hospital`;t++)for(let n=0;n<e.maze.width;n++){if(pv(e.maze,n,t))continue;let r=pv(e.maze,n,t-1)&&pv(e.maze,n,t+1);r!==(pv(e.maze,n-1,t)&&pv(e.maze,n+1,t))&&v.push({x:(n+.5)*f6,z:(t+.5)*f6,yaw:r?d6:0})}let y=new Sc(h6(`pipes`,e=>e.tube(.055,f6,4930094,{at:[-1.05,2.82,0],turn:[d6,0,0]},8).tube(.032,f6,4672586,{at:[-.88,2.87,0],turn:[d6,0,0]}).tube(.072,.09,3812644,{at:[-1.05,2.82,1.1],turn:[d6,0,0]},8).box(.4,.03,.05,2895662,{at:[-.98,2.92,-.6]})),u6,v.length);v.forEach((e,t)=>{h.position.set(e.x,0,e.z),h.rotation.set(0,e.yaw,0),h.updateMatrix(),y.setMatrixAt(t,h.matrix)}),y.receiveShadow=!0,t.add(y);let b=new ci,x=e.props.find(e=>e.type===`candles`);if(x){n(b,x.x,x.y,x.z,x.rot);for(let[e,t,n]of[[-.85,.225,0],[-.74,.145,.1],[.8,.265,.02],[.9,.125,.12],[.68,.175,-.1]]){let r=new dc(new pu(.012,6,8),new bs({color:new q(3,1.5,.4)}));r.scale.y=2,r.position.set(e,t,n);let i=v6(0xff9a3c,.45);i.position.copy(r.position),b.add(r,i)}}let S=[new q(1.6,.08,.03),0xff2200],C=[new q(.1,1.5,.35),2293606];return{group:t,outside:d,update(e,t,n){i.forEach((e,t)=>{e.visible=!n.notes[t]}),_6.emissiveIntensity=.13+Math.sin(t*2)*.04,a.forEach((e,t)=>{e.visible=!n.medkits[t]}),o.forEach((t,r)=>{let i=n.breakers[r];t.angle+=((i?-.7:.7)-t.angle)*Math.min(1,e*14),t.lever.rotation.x=t.angle;let[a,o]=i?C:S;t.light.material.color.copy(a),t.glow.material.color.set(o)}),u.position.y=n.door*2.6,d.visible=n.door>0;let[r,s]=n.power?C:S;f.material.color.copy(r).multiplyScalar(n.power?.6:.12),p.material.color.set(s),p.material.opacity=n.power?1:.25;let c=!1;g.forEach((t,r)=>{n.barricades[t.barricade]>t.holdsUntil||t.y<=.03||(t.fall+=e*9,t.y=Math.max(.025,t.y-t.fall*e),t.spin=Math.min(d6,t.spin+e*3.4),_(t,r),c=!0)}),c&&(m.instanceMatrix.needsUpdate=!0),b.children.forEach((e,n)=>{n%2==0&&e.scale.set(1,1.8+Math.sin(t*11+n*2)*.35,1)})},dispose(){m.dispose(),y.dispose()}}}var b6=Math.PI/2,x6=7107443,S6=9147025,C6=0xa7a798,w6=0x9c988c,T6=6124134,E6=5913392,eb=3878693,tb=1776410,nb=8419945,rb=5596255,ib=(e,t,n,r,i,a)=>{for(let o of[-t,t])for(let t of[-n,n])e.tube(i,r,a,{at:[o,r/2,t]},5)},ab=(e,t,n)=>{for(let r of[-t,t])for(let t of[-n,n])e.tube(.05,.03,tb,{at:[r,.05,t],turn:[0,0,b6]},8)},ob={doorway(){let e=new Q().box(1.5,.86,1.5,nb,{at:[0,2.57,0]});for(let t of[-.76,.76]){for(let n of[-.71,.71])e.box(.09,2.14,.05,rb,{at:[n,1.07,t]});e.box(1.51,.09,.05,rb,{at:[0,2.18,t]})}return e.box(.045,2.08,1.3,6256496,{at:[-.7,1.05,.02]}),e.box(.052,.5,.34,1120026,{at:[-.7,1.55,.02]}).box(.054,.24,1.24,S6,{at:[-.7,.2,.02]}),e.box(.07,.05,.14,x6,{at:[-.68,1.02,.55]})},screen(){let e=new Q;[[-.46,.14],[0,-.14],[.46,.14]].forEach(([t,n])=>{e.box(.44,1.28,.012,T6,{at:[t,.98,0],turn:[0,n,0]});for(let r of[.32,1.64])e.box(.47,.025,.025,S6,{at:[t,r,0],turn:[0,n,0]})});for(let[t,n]of[[-.69,.03],[-.23,-.03],[.23,-.03],[.69,.03]])e.tube(.013,1.66,S6,{at:[t,.83,n]},5);return e},bench(){let e=new Q;for(let t of[-.14,0,.14])e.box(1.8,.035,.12,eb,{at:[0,.45,t]});for(let t of[.62,.8])e.box(1.8,.12,.03,eb,{at:[0,t,-.23],turn:[-.1,0,0]});for(let t of[-.78,.78])e.box(.05,.44,.42,3356730,{at:[t,.22,0]}).box(.05,.5,.03,3356730,{at:[t,.68,-.21],turn:[-.1,0,0]});return e},counter(){let e=new Q().box(2.96,1,.66,5596510,{at:[0,.5,-.02]}).box(3.04,.05,.8,eb,{at:[0,1.03,0]});e.box(2.98,.1,.68,2106922,{at:[0,.05,0]});for(let t of[-.98,0,.98])e.box(.9,.72,.012,6649968,{at:[t,.52,.315]});return e},guestbook(){return new Q().box(.46,.025,.32,4920594,{at:[0,.013,0],turn:[0,.2,0]}).box(.21,.016,.29,0xa49b80,{at:[-.107,.032,.02],turn:[0,.2,.05]}).box(.21,.016,.29,0xa49b80,{at:[.107,.032,-.02],turn:[0,.2,-.05]}).tube(.005,.16,1315087,{at:[.1,.048,0],turn:[b6,0,.7]},5)},candlestand(){let e=new Q().cone(.05,.17,.05,2762276,{at:[0,.025,0]},12).tube(.018,1.2,2762276,{at:[0,.65,0]},8);e.ball(.035,2762276,{at:[0,.7,0]},8).cone(.17,.1,.035,2762276,{at:[0,1.25,0]},14);for(let[t,n,r]of[[0,.13,0],[-.1,.07,.04],[.09,.05,-.05]])e.tube(.022,n,0xb8ae92,{at:[t,1.265+n/2,r]},9);return e},shelf(){let e=new Q;for(let t of[-.97,.97])for(let n of[-.2,.2])e.box(.04,1.9,.04,x6,{at:[t,.95,n]});for(let t of[.14,.56,.98,1.4,1.84])e.box(1.98,.028,.46,S6,{at:[0,t-.014,0]});e.box(1.94,1.8,.012,3752255,{at:[0,.95,-.225]});let t=(t,n,r,i,a)=>e.tube(.042,i,a,{at:[t,n+i/2,r]},6).tube(.018,.045,a,{at:[t,n+i+.02,r]},5),n=(t,n,r,i,a,o)=>e.box(r,i,.28,a,{at:[t,n+i/2,-.02],turn:[0,o,0]});return n(-.66,.14,.44,.3,5916983,.06),n(-.1,.14,.36,.24,5062449,-.12),n(.6,.14,.5,.32,5916983,.02),[[-.82,.19,4860438],[-.7,.23,4860438],[-.56,.16,3363135],[-.12,.22,4860438],[.02,.18,8160640],[.5,.24,3363135],[.63,.17,4860438],[.8,.2,8160640]].forEach(([e,n,r])=>t(e,.56,e*7%.1,n,r)),[[-.8,.15,8160640],[-.3,.2,4860438],[-.18,.2,4860438],[-.05,.13,3363135]].forEach(([e,n,r])=>t(e,.98,e*5%.09,n,r)),n(.55,.98,.5,.26,5062449,-.05),[[-.88,.2,4860438],[-.76,.16,8160640],[.3,.22,3363135],[.44,.17,4860438],[.72,.21,4860438]].forEach(([e,n,r])=>t(e,1.4,-.05,n,r)),e},plant(){let e=new Q().cone(.2,.14,.34,6043174,{at:[0,.17,0]}).cone(.18,.18,.02,1906449,{at:[0,.335,0]});for(let t=0;t<7;t++){let[n,r,i]=[Math.cos(t*.9),Math.sin(t*.9),.75+t%3*.22];e.bend([[n*.04,.32,r*.04],[n*.09,i,r*.09],[n*.26,i-.06,r*.26]],.009,3813408,{},5),e.box(.2,.006,.07,4405279,{at:[n*.3,i-.14,r*.3],turn:[0,-t*.9,-.9]})}return e},optable(){let e=new Q().box(.6,.1,.9,x6,{at:[0,.05,0]}).box(.26,.72,.36,x6,{at:[0,.45,0]});e.box(.7,.05,1.98,S6,{at:[0,.84,0]}).box(.64,.08,1.92,2502701,{at:[0,.9,0]}),e.box(.76,.012,1.2,w6,{at:[.02,.95,.28],turn:[0,.04,0]}).box(.44,.006,.6,E6,{at:[.05,.96,.1],turn:[0,.4,0]});for(let t of[-.375,.4])e.box(.012,.3,1.16,w6,{at:[t,.81,.28]});for(let t of[-.6,.62])e.box(.74,.016,.06,3810585,{at:[0,.965,t]});for(let t of[-1,1])e.box(.28,.05,.13,2502701,{at:[t*.46,.88,-.5],turn:[0,t*.25,0]});return e},oplamp(){return new Q().tube(.03,.5,x6,{at:[0,2.75,0]}).cone(.2,.62,.14,C6,{at:[0,2.46,0]},16).ring(.62,.025,x6,{at:[0,2.39,0],turn:[b6,0,0]})},trolley(){let e=new Q;for(let t of[.3,.9])e.box(.84,.022,.54,S6,{at:[0,t,0]});ib(e,.39,.24,.94,.012,x6),ab(e,.39,.24),e.box(.3,.012,.34,C6,{at:[-.24,.918,0]});for(let t=0;t<5;t++)e.box(.012,.01,.2-t%2*.05,0x9aa1a0,{at:[-.34+t*.05,.928,.01*t],turn:[0,.1*(t-2),0]});return e.cone(.1,.06,.07,C6,{at:[.28,.945,-.14]},10).box(.4,.14,.3,w6,{at:[.05,.38,0]})},sink(){let e=new Q().box(1.18,.06,.52,C6,{at:[0,.86,0]}).box(1.18,.24,.03,C6,{at:[0,.75,.245]});e.box(.84,.012,.34,2105630,{at:[0,.892,.03]}).box(1.18,.5,.02,C6,{at:[0,1.12,-.25]}),ib(e,.54,.2,.84,.02,x6),e.tube(.022,.6,x6,{at:[0,.45,-.05]});for(let t of[-.18,.18])e.tube(.013,.13,S6,{at:[t,1.06,-.18],turn:[b6,0,0]}).box(.09,.014,.014,S6,{at:[t,1.085,-.15]});return e.bend([[0,1.02,-.22],[0,1.2,-.18],[0,1.2,-.06],[0,1.1,-.04]],.013,S6,{},6),e.box(.05,.3,.006,4861727,{at:[.02,.76,.263]})},xray(){let e=new Q().box(.5,.78,1.6,4937555,{at:[0,.39,0]}).box(.84,.07,2.16,2304298,{at:[0,.82,0]});return e.box(.12,2.5,.12,x6,{at:[-.47,1.25,-.3]}).box(.62,.1,.12,x6,{at:[-.2,1.85,-.3]}),e.box(.32,.3,.42,C6,{at:[.06,1.8,-.3]}).cone(.1,.17,.22,2304298,{at:[.06,1.56,-.3]},10),e.bend([[.06,1.95,-.3],[-.1,2.45,-.2],[-.4,2.5,-.3]],.022,tb,{},6)},drawers(){let e=new Q().box(2.4,2.16,.8,5858403,{at:[0,1.08,-.02]});for(let t=0;t<3;t++)for(let n=0;n<3;n++){let[r,i]=[-.79+n*.79,.4+t*.7],a=t===1&&n===2?.05:0;e.box(.73,.62,.05,S6,{at:[r,i,.4+a],turn:[0,a*3,0]}),e.box(.05,.16,.05,3356986,{at:[r+.28,i,.45+a]}).box(.2,.09,.006,0xa49b80,{at:[r-.12,i+.17,.43+a]})}return e.box(.06,.5,.008,4005910,{at:[.6,.36,.428]})},slab(){return new Q().box(.5,.74,.7,C6,{at:[0,.37,0]}).box(.88,.08,2.08,C6,{at:[0,.77,0]})},washer(){let e=new Q().box(.98,1.36,.8,8226435,{at:[0,.68,-.02]}).box(.98,.18,.02,3818053,{at:[0,1.24,.385]});e.tube(.32,.05,x6,{at:[0,.68,.39],turn:[b6,0,0]},18).tube(.25,.06,724495,{at:[0,.68,.395],turn:[b6,0,0]},18),e.box(.07,.14,.05,S6,{at:[.33,.68,.42]});for(let t of[-.32,-.2])e.tube(.035,.03,S6,{at:[t,1.24,.4],turn:[b6,0,0]},8);return e.box(.03,.42,.006,4861727,{at:[-.2,.2,.384]})},boiler(){let e=new Q().tube(.6,1.9,4862502,{at:[0,1.1,0]},16).cone(.3,.6,.25,4862502,{at:[0,2.17,0]},16);for(let t of[.4,1.1,1.8])e.ring(.605,.02,2760473,{at:[0,t,0],turn:[b6,0,0]});return e.box(.4,.34,.1,2169366,{at:[0,.62,.58]}).tube(.09,.05,C6,{at:[.12,1.45,.6],turn:[b6,0,0]},12),e.tube(.09,.8,2760473,{at:[0,2.6,0]},8).box(1,.15,1,2895662,{at:[0,.075,0]}),e.bend([[.5,1.6,.2],[.62,2.1,.2],[.6,2.98,.1]],.04,5916210,{},6)},stove(){let e=new Q().box(1.18,.86,.76,3817538,{at:[0,.43,0]}).box(1.2,.04,.8,1908769,{at:[0,.88,0]});for(let t of[-.29,.29]){e.box(.5,.46,.02,4870740,{at:[t,.4,.385]}).box(.36,.022,.03,S6,{at:[t,.6,.41]});for(let n of[-.18,.18])e.ring(.11,.014,855824,{at:[t,.905,n],turn:[b6,0,0]})}for(let t of[-.42,-.2,.2,.42])e.tube(.025,.03,C6,{at:[t,.76,.395],turn:[b6,0,0]},7);return e.cone(.17,.16,.24,7436406,{at:[-.29,1.02,-.16]},12).cone(.13,.12,.13,7436406,{at:[.29,.97,.16]},12),e.tube(.012,.24,tb,{at:[.29,1,.38],turn:[b6,0,0]})},sheets(){let e=new Q().tube(.006,4.4,7828068,{at:[0,2.06,0],turn:[0,0,b6]},4);for(let t of[-2.2,2.2])e.tube(.02,3,x6,{at:[t,1.5,0]},6);[[-1.35,1.25,1.42,.03],[.05,1.15,1.3,-.05],[1.42,1.2,1.48,.04]].forEach(([t,n,r,i])=>{e.box(n,r,.012,w6,{at:[t,2.06-r/2,0],turn:[0,i,0]}),e.box(n*.98,r*.94,.012,9144187,{at:[t+.02,2.05-r*.47,-.03],turn:[0,-i,0]})}),e.ball(.07,E6,{at:[.2,1.42,.008],scale:[1,1.2,.15]});for(let t=0;t<4;t++)e.ball(.02,E6,{at:[.14+t*.043,1.54+(t%3?.02:0),.01],scale:[.8,2.4,.4]},6);return e},longtable(){let e=new Q().box(2.2,.04,.82,S6,{at:[0,.785,0]}).box(2.05,.025,.7,x6,{at:[0,.22,0]});return ib(e,1.02,.34,.77,.024,x6),e.cone(.09,.07,.03,C6,{at:[.7,.82,.1]},12).cone(.04,.035,.09,C6,{at:[.9,.85,-.12]},9),e.box(.34,.012,.24,5061161,{at:[-.75,.811,-.1],turn:[0,.2,0]})}},sb=5001808,cb=4862502,lb=0x9c988c,ub=5913392,db=3878693,fb=2498072,pb=7107443,mb=Math.PI/2,hb={bed(){let e=new Q;for(let t of[-.42,.42])e.tube(.022,1.05,sb,{at:[t,.525,-.98]}).tube(.022,.8,sb,{at:[t,.4,.98]}),e.tube(.018,1.96,sb,{at:[t,.4,0],turn:[mb,0,0]});for(let[t,n]of[[1.04,-.98],[.62,-.98],[.79,.98]])e.tube(.018,.84,sb,{at:[0,t,n],turn:[0,0,mb]});for(let t of[-.25,-.08,.08,.25])e.tube(.01,.42,cb,{at:[t,.83,-.98]});return e.box(.84,.13,1.9,lb,{at:[0,.49,0]}),e.box(.5,.09,.3,0xb0ab9e,{at:[.03,.59,-.74],turn:[.1,.12,0]}),e.box(.87,.04,1.05,7173224,{at:[0,.57,.38],turn:[0,.03,.012]}),e.box(.3,.006,.42,ub,{at:[.1,.558,-.32],turn:[0,.5,0]}),e},lump(){return new Q().ball(.13,lb,{at:[.02,.62,-.66],scale:[1,.85,1.1]}).ball(.24,lb,{at:[0,.6,-.25],scale:[1,.62,1.4]}).ball(.2,8093556,{at:[.02,.6,.25],scale:[.95,.55,2]}).ball(.09,8093556,{at:[.02,.63,.82],scale:[1.3,1.1,.8]})},crib(){let e=new Q;e.box(.66,.08,1.16,lb,{at:[0,.48,0]});for(let t of[-.34,.34]){for(let n of[-.6,.6])e.box(.045,1,.045,9143924,{at:[t,.5,n]});for(let n of[.42,.95])e.box(.03,.035,1.2,9143924,{at:[t,n,0]});for(let n=-.48;n<.5;n+=.12)e.box(.014,.52,.014,9143924,{at:[t,.68,n]})}for(let t of[-.6,.6])e.box(.68,.5,.025,8222823,{at:[0,.7,t]});return e.ball(.06,6968904,{at:[.12,.58,-.3]}).ball(.085,6968904,{at:[.12,.56,-.15]}),e},pew(){let e=new Q().box(2.35,.05,.42,db,{at:[0,.45,0]});e.box(2.35,.5,.04,db,{at:[0,.75,-.22],turn:[-.1,0,0]});for(let t of[-1.14,1.14])e.box(.06,.95,.5,fb,{at:[t,.475,-.03]});return e},altar(){let e=new Q().box(2,.94,.7,fb,{at:[0,.47,0]});return e.box(2.16,.05,.84,9275772,{at:[0,.97,0]}).box(.7,.62,.012,9275772,{at:[0,.68,.42]}),e.box(.42,.012,.5,4920594,{at:[-.55,1,.05],turn:[0,.4,0]}),e},cross(){return new Q().box(.11,1.3,.07,fb,{turn:[0,0,.09]}).box(.72,.11,.07,fb,{at:[-.02,.28,0],turn:[0,0,.09]})},candles(){let e=new Q;for(let[t,n,r]of[[-.85,.2,0],[-.74,.12,.1],[.8,.24,.02],[.9,.1,.12],[.68,.15,-.1]])e.tube(.028,n,0xb8ae92,{at:[t,n/2,r]}).cone(.05,.065,.02,0xa89e82,{at:[t,.01,r]});return e},desk(){let e=new Q().box(1.85,.05,.75,db,{at:[0,.76,0]});for(let t of[-.86,.86])e.box(.06,.74,.7,fb,{at:[t,.37,0]});e.box(1.8,1.02,.2,2499359,{at:[0,1.3,-.26]}).box(1.88,.07,.28,db,{at:[0,1.84,-.26]});for(let t=0;t<5;t++)for(let n=0;n<16;n++)e.box(.028,.028,.012,(t*7+n*5)%11==0?8006172:9140810,{at:[-.79+n*.105,1.02+t*.15,-.155]});return e.bend([[-.5,1.17,-.15],[-.45,.85,.05],[-.1,.82,.08],[.12,1.32,-.15]],.008,6168343),e.bend([[.3,1.32,-.15],[.4,.88,.08],[.55,.8,.2]],.008,3815987),e},chair(){let e=new Q().box(.42,.04,.42,db,{at:[0,.46,0]});for(let t of[-.18,.18])for(let n of[-.18,.18])e.box(.035,.46,.035,fb,{at:[t,.23,n]});for(let t of[-.18,.18])e.box(.035,.5,.035,fb,{at:[t,.72,-.19]});return e.box(.4,.13,.02,db,{at:[0,.88,-.19]})},table(){let e=new Q().box(.9,.045,.9,db,{at:[0,.735,0]});for(let t of[-.39,.39])for(let n of[-.39,.39])e.box(.05,.72,.05,fb,{at:[t,.36,n]});return e},phone(){let e=new Q().box(.2,.06,.22,1837576,{at:[0,.03,0]}).cone(.055,.085,.05,1837576,{at:[0,.085,.01]});e.ring(.046,.01,9407100,{at:[0,.08,.075],turn:[-.9,0,0]}),e.tube(.018,.2,2493706,{at:[0,.135,-.02],turn:[0,0,mb]});for(let t of[-.1,.1])e.cone(.03,.036,.045,2493706,{at:[t,.115,-.02]});return e},cabinet(){let e=new Q().box(.98,1.7,.44,5529690,{at:[0,.87,0]});for(let t of[-.245,.245])e.box(.46,1.6,.012,6648427,{at:[t,.88,.226]});return e.box(.02,.14,.03,2237731,{at:[-.05,.95,.24]}).box(.02,.14,.03,2237731,{at:[.05,.95,.24]}),e.box(.34,.24,.006,cb,{at:[.26,.26,.234]})},gurney(){let e=new Q().box(.66,.09,1.86,8355960,{at:[0,.82,0]}).box(.6,.02,.6,ub,{at:[.02,.87,.1]});for(let t of[-.29,.29]){e.tube(.016,1.94,pb,{at:[t,.76,0],turn:[mb,0,0]});for(let n of[-.75,.75])e.tube(.016,.7,pb,{at:[t,.42,n]}).ring(.065,.018,1776410,{at:[t,.07,n],turn:[0,mb,0]})}return e.box(.68,.012,.07,3810585,{at:[0,.875,-.45]}).box(.68,.012,.07,3810585,{at:[0,.875,.5]}),e},wheelchair(){let e=new Q().box(.44,.035,.42,3089952,{at:[0,.5,.02]}).box(.44,.5,.03,3089952,{at:[0,.78,-.2],turn:[-.08,0,0]});for(let t of[-.27,.27]){e.ring(.3,.014,pb,{at:[t,.31,-.06],turn:[0,mb,0]});for(let n=0;n<6;n++)e.tube(.004,.58,pb,{at:[t,.31,-.06],turn:[n*Math.PI/6,0,0]},3);e.ring(.075,.014,1776410,{at:[t,.09,.34],turn:[0,mb,0]}),e.tube(.012,.44,pb,{at:[t*.86,.7,.02],turn:[mb,0,0]}).tube(.012,.62,pb,{at:[t*.86,.75,-.21]}),e.tube(.013,.13,1776410,{at:[t*.86,1.06,-.27],turn:[mb,0,0]})}return e.box(.36,.02,.14,pb,{at:[0,.13,.42]})},ivstand(){let e=new Q().tube(.013,1.9,pb,{at:[0,.97,0]}).tube(.01,.34,pb,{at:[0,1.9,0],turn:[0,0,mb]});for(let t=0;t<4;t++)e.tube(.013,.3,pb,{at:[Math.cos(t*mb)*.14,.03,Math.sin(t*mb)*.14],turn:[0,-t*mb,mb]});return e.ball(.075,7019284,{at:[.16,1.7,0],scale:[.85,1.5,.4]}),e.bend([[.16,1.58,0],[.13,1.1,.05],[.2,.6,.1],[.08,.35,.16]],.005,8206899)},rocker(){let e=new Q;for(let t of[-.27,.27])e.bend([[t,.16,-.52],[t,.03,-.2],[t,.03,.2],[t,.14,.5]],.022,fb),e.box(.04,.4,.04,db,{at:[t,.22,.2]}).box(.04,.4,.04,db,{at:[t,.22,-.2]}).box(.05,.03,.46,db,{at:[t,.66,0]}),e.box(.04,.85,.04,db,{at:[t,.85,-.29],turn:[-.18,0,0]});e.box(.56,.04,.5,db,{at:[0,.43,0]}).box(.56,.12,.03,db,{at:[0,1.22,-.36]});for(let t of[-.16,-.05,.05,.16])e.box(.03,.75,.02,db,{at:[t,.84,-.29],turn:[-.18,0,0]});return e},blocks(){let e=new Q;return[[0,0,8007458,.3],[.14,.05,3954016,1],[.05,.17,9073717,.1],[-.2,.12,4479034,.7]].forEach(([t,n,r,i])=>e.box(.09,.09,.09,r,{at:[t,.045,n],turn:[0,i,0]})),e.box(.09,.09,.09,3954016,{at:[.02,.135,.02],turn:[0,.6,0]})},crate(){let e=new Q().box(.7,.66,.7,db,{at:[0,.34,0]});for(let t of[.06,.62])for(let n of[0,mb])e.box(.74,.08,.74,fb,{at:[0,t,0],turn:[0,n,0]});return e.box(.42,.34,.4,5061161,{at:[.08,.84,-.04],turn:[0,.4,0]})},locker(){let e=new Q().box(.84,2.02,.5,4148556,{at:[0,1.02,0]}).box(.74,1.88,.02,5201757,{at:[0,1.03,.255]});for(let t=0;t<5;t++)e.box(.42,.018,.012,724237,{at:[0,1.58+t*.055,.268]}).box(.42,.018,.012,724237,{at:[0,.32+t*.055,.268]});return e.box(.03,.17,.035,1711132,{at:[.29,1.05,.28]}).box(.2,.3,.006,cb,{at:[-.22,.75,.267]})},lift(){let e=new Q().box(2.5,2.7,.1,1382168,{at:[0,1.35,-.06]});for(let t of[-1.25,1.25])e.box(.14,2.8,.26,sb,{at:[t,1.4,0]});e.box(2.64,.2,.26,sb,{at:[0,2.72,0]});for(let t=-7;t<=7;t++)e.box(.018,2.6,.018,pb,{at:[t*.155,1.32,.06],turn:[0,0,.055]}).box(.018,2.6,.018,pb,{at:[t*.155,1.32,.08],turn:[0,0,-.055]});return e},mobile(){let e=new Q().tube(.004,.5,7828068,{at:[0,-.25,0]}).ring(.32,.009,7828068,{at:[0,-.5,0],turn:[mb,0,0]});for(let t=0;t<5;t++){let[n,r,i]=[Math.cos(t*1.257)*.32,Math.sin(t*1.257)*.32,.16+t%3*.09];e.tube(.003,i,7828068,{at:[n,-.5-i/2,r]});let a=t===0?1.9:1;e.cone(.012,.045,.11*a,t===0?9210498:7297603,{at:[n,-.55-i-.05*a,r]}).ball(.025,0x9c9483,{at:[n,-.53-i,r]},6)}return e},...ob,lightbox:function(){let e=new Q().box(1.3,.74,.07,1053718,{at:[0,1.55,0]});for(let t of[-.31,.31])e.box(.56,.64,.01,4152424,{at:[t,1.55,.036]}).box(.44,.56,.01,330512,{at:[t,1.55,.042]});e.box(.022,.46,.008,6260628,{at:[-.31,1.55,.05]});for(let t=0;t<6;t++)for(let n of[-1,1])e.bend([[-.31,1.73-t*.055,.05],[-.31+n*.13,1.71-t*.055,.05],[-.31+n*.15,1.65-t*.055,.05]],.006,4613487,{},5);e.ring(.14,.012,6260628,{at:[.31,1.62,.05],scale:[1,1.1,.4]});for(let t of[.255,.365])e.ring(.032,.009,6260628,{at:[t,1.62,.05],scale:[1,1,.4]});for(let t=0;t<11;t++)for(let n of[1.41,1.37])e.box(.011,.032,.008,7182502,{at:[.23+t*.016,n+Math.abs(t-5)*.006,.05]});return e}},gb=new bs({vertexColors:!0}),_b=new Map;function vb(e){return _b.has(e)||_b.set(e,hb[e]().build()),_b.get(e)}var yb=class{position=[];normal=[];uv=[];color=[];index=[];add({x:e,y:t,z:n,nx:r,nz:i,width:a,height:o,turn:s=0},[c,l,u,d]=[0,0,1,1],f=[1,1,1]){let p=this.position.length/3,[m,h]=[Math.cos(s),Math.sin(s)];for(let[s,p,g,_]of[[-1,-1,c,l],[1,-1,u,l],[1,1,u,d],[-1,1,c,d]]){let[c,l]=[s*a/2,p*o/2],u=c*m-l*h;this.position.push(e+i*u,t+c*h+l*m,n-r*u),this.normal.push(r,0,i),this.uv.push(g,_),this.color.push(...f)}this.index.push(p,p+1,p+2,p,p+2,p+3)}mesh(e){let t=new ho;for(let[e,n]of[[`position`,3],[`normal`,3],[`uv`,2],[`color`,3]])t.setAttribute(e,new eo(this[e],n));t.setIndex(this.index);let n=new dc(t,e);return n.receiveShadow=!0,n}},bb=(e,t,n,r,i)=>[t/e.width,1-(n+i)/e.height,(t+r)/e.width,1-n/e.height];function xb(e){let t=new ul(e);return t.colorSpace=lt,t.anisotropy=8,t}var Sb=Math.PI/2,Cb=`"Arial Narrow", Arial, sans-serif`,wb={width:1280,height:704},Tb={width:256,height:320},Eb=[0xd8452f,0xe0a81e,4629338,4882384,0xd6d0c0],e8={red:0xb8261a,blue:2774456,green:2918974,yellow:0xc9a21a,white:0xcfcbbd},t8=new q(0xff2a12),n8=new q(3538808),r8=13,i8=null,a8={},o8=(e,t)=>a8[e]??=t(new Q).build(),s8=[[-.93,.02,.01],[-.86,.12,.13],[-.74,.14,.2],[-.62,.13,.13],[-.5,.25,.14],[-.34,.29,.19],[-.1,.27,.18],[.14,.27,.15],[.42,.24,.13],[.66,.2,.11],[.8,.18,.15],[.88,.17,.23],[.95,.13,.2],[.99,.03,.01]];function c8(e){let t=Math.max(1,s8.findIndex(([t])=>t>=e)),[n,r]=[s8[t-1],s8[t]],i=Math.max(0,Math.min(1,(e-n[0])/(r[0]-n[0]))),a=i*i*(3-2*i);return[1,2].map(e=>n[e]+(r[e]-n[e])*a)}function l8(e,t){let n=new fu(1,1,18,60),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=-.93+(.5-r.getY(e))*1.92,n=-r.getX(e)*Math.PI,[i,a]=c8(t),o=t>.15?1-.28*Math.cos(n)**6*Math.min(1,(t-.15)*4)*(t<.82?1:.4):1,s=1+Math.sin(t*31+n*3)*.025;r.setXYZ(e,-Math.sin(n)*i*1.12*s,Math.max(0,Math.cos(n))**.8*a*o*s,t)}return n.computeVertexNormals(),e.add(n,t).ball(.04,7301724,{at:[.36,.02,.08],scale:[1,.6,1.9]})}var u8=[e=>{l8(e,3493967).box(.74,.012,1.94,2835268,{at:[0,.005,0]});for(let[t,n]of[[-.43,.3],[.43,-.2],[.43,.6]])e.ball(.03,5208704,{at:[t,-.12,n],scale:[.7,2.6,.7]},8);e.cone(.62,.66,.008,1980992,{at:[.35,-.8,.35]},18).cone(.3,.33,.008,1980992,{at:[-.65,-.8,-.3]},14);for(let t=0;t<6;t++)e.bend([[.02+t*.02,.1,-.86],[.05+t*.03,.03,-.96],[t*.035-.05,-.1,-1.03]],.008,1314829,{},5);return e},e=>{l8(e,1380365).box(.74,.012,1.94,985865,{at:[0,.005,0]});for(let[t,n,r]of[[-.1,-.35,.5],[.12,0,-.7],[-.05,.3,.3],[.08,.6,1.1],[.02,-.7,.9]])e.box(.2,.006,.02,0xb8400c,{at:[t,c8(n)[1]*(1-(t/.3)**2*.4)+.004,n],turn:[0,r,0]});for(let t=0;t<12;t++)e.ball(.03,723208,{at:[Math.sin(t*2.3)*.4,.02,Math.cos(t*1.7)*.85],scale:[1.4,.4,1]},6);return e},e=>{l8(e,0xb9d4e0).box(.74,.012,1.94,0xa3c3d2,{at:[0,.005,0]});for(let t=0;t<9;t++)e.cone(.018,.002,.16+t%3*.07,0xd9f0fa,{at:[t%2?.43:-.43,-.1-t%3*.03,-.8+t*.2]},6);for(let t=0;t<14;t++)e.cone(.001,.02,.06,0xe6f7ff,{at:[Math.sin(t*1.9)*.1,c8(-.75+t*.11)[1]+.01,-.75+t*.11],turn:[Math.sin(t),0,Math.cos(t*3)*.6]},4);return e}],d8=260,f8=9,p8={red:new q(1,.07,.03),amber:new q(1,.42,.06),candle:new q(1,.5,.16),cold:new q(.62,.85,1)};function m8(e,t,n,r){return r&&e.fixture===`tube`?0:e.fixture===`candle`||e.fixture===`none`?.8+Math.sin(t*9.3+e.phase)*.08+Math.sin(t*23.7)*.06+Math.sin(t*3.1+e.phase)*.06:n&&e.fixture===`wall`?.15+.85*Math.max(0,Math.sin(t*4.4))**2:function(e,t){if(Math.sin(e*.7+t)+Math.sin(e*1.31+t*2.1)<.9)return .94+.06*Math.sin(e*45+t);let n=Math.floor(e*16+t);return Math.abs(Math.sin(n*12.9898+t)*43758.5453)%1>.45?1:.05}(t,e.phase)}var h8=1024,g8=e=>e<0?0:e>1?1:e,_8=(e,t,n)=>{let r=g8((n-e)/(t-e));return r*r*(3-2*r)},v8=(e,t,n)=>e+(t-e)*n;function y8(e,t){return 1-_8(t*.5,t,e)}function b8(e,t,n,r=h8){let i=e*r,a=new Uint8Array(i*4),o=new Uint8Array(i*4),s=new Uint8Array(i*4),c=new Float32Array(i),l={r:0,g:0,b:0,height:0,roughness:1},u=e=>e<0?0:e>255?255:e;for(let t=0,i=0;t<r;t++)for(let o=0;o<e;o++,i++)n(i,o/e,t/r,l),c[i]=l.height,a[i*4]=u(l.r),a[i*4+1]=u(l.g),a[i*4+2]=u(l.b),a[i*4+3]=255,s[i*4+1]=u(l.roughness*255),s[i*4+3]=255;for(let n=0,i=0;n<r;n++){let a=n*e,s=(n+1)%r*e,l=(n+r-1)%r*e;for(let n=0;n<e;n++,i++){let r=(c[a+(n+e-1)%e]-c[a+(n+1)%e])*t,u=(c[l+n]-c[s+n])*t,d=127.5/Math.sqrt(r*r+u*u+1);o[i*4]=r*d+127.5,o[i*4+1]=u*d+127.5,o[i*4+2]=d+127.5,o[i*4+3]=255}}let d=x8(a,e,r);return d.colorSpace=lt,{map:d,normalMap:x8(o,e,r),roughnessMap:x8(s,e,r)}}function x8(e,t,n){let r=new pc(e,t,n);return r.wrapS=r.wrapT=ys,r.magFilter=c,r.minFilter=u,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}function S8(e,t,n,r,i=h8,a=h8){let o=new Float32Array(i*a),s=1,c=0;for(let l=0;l<r;l++){let r=t*2**l,u=n*2**l,d=Float32Array.from({length:r*u},e),f=new Uint16Array(i),p=new Uint16Array(i),m=new Float32Array(i);for(let e=0;e<i;e++){let t=e*r/i;f[e]=Math.floor(t),p[e]=(f[e]+1)%r,m[e]=_8(0,1,t-f[e])}for(let e=0,t=0;e<a;e++){let n=e*u/a,c=Math.floor(n),l=c*r,h=(c+1)%u*r,g=_8(0,1,n-c);for(let e=0;e<i;e++,t++){let n=d[l+f[e]],r=d[h+f[e]],i=n+(d[l+p[e]]-n)*m[e],a=r+(d[h+p[e]]-r)*m[e];o[t]+=(i+(a-i)*g)*s}}c+=s,s*=.5}for(let e=0;e<o.length;e++)o[e]/=c;return o}var C8=8,w8=new q(0xffe2b8),T8=new q(5996456),E8=null,ex=4e3,tx=.72,nx=Math.PI/2,rx=null,ix=null,ax=new q(0xb9b09a),ox=new q(8000010),sx=8223602,cx=4147792,lx=7828330,ux=723465,dx=null;function fx(){dx??={head:function(){let e=new pu(.125,56,56),t=e.attributes.position,n=new Float32Array(t.count*3),r=new q(sx),i=(e,t,n,r,i,a)=>Math.exp(-(((e-n)/i)**2+((t-r)/a)**2)*1.6);for(let e=0;e<t.count;e++){let a=t.getX(e)*.78,o=t.getY(e)*1.22,s=t.getZ(e)*.94,c=cn.smoothstep(s,.01,.07);o<0&&(a*=1+o*2.4);let l=Math.max(i(a,o,-.041,.022,.027,.025),i(a,o,.041,.022,.027,.025))*c,u=i(a,o,.002,-.083,.022,.044)*c,d=Math.max(i(a,o,-.056,-.05,.022,.034),i(a,o,.056,-.05,.022,.034))*c,f=Math.max(i(a,o,-.04,.056,.036,.011),i(a,o,.04,.056,.036,.011))*c,p=i(a,o,0,-.008,.012,.026)*c;s+=f*.012+p*.02-l*.044-u*.05-d*.018,o<-.03&&(o+=(o+.03)*.42*c),t.setXYZ(e,a,o+.17,s);let m=Math.sin(a*160+o*60)*Math.sin(o*140-a*40)*.08,h=Math.abs(Math.sin(a*70+Math.sin(o*90)*1.6+o*25))<.06?.22:0,g=Math.max(l*1.25,u*1.35,d*.38),_=Math.max(0,1-g)*(1+m-h),v=Math.max(0,Math.min(1,l*1.4*(1-l)*2+u*(1-u)*2.6));n.set([r.r*_*(1+v*.35)+.002,r.g*_*(1-v*.42)+.001,r.b*_*(1-v*.4)+.001],e*3)}return e.setAttribute(`color`,new wa(n,3)),e.computeVertexNormals(),e}(),hair:function(){let e=new Q;e.ball(.116,ux,{at:[0,.215,-.042],scale:[.86,1.02,.86]},18);let t=7,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let t=0;t<84;t++){let r=Math.PI*(.12+t/83*1.76)+Math.PI/2,[i,a]=[Math.cos(r),Math.sin(r)],o=.34+n()*.32,s=1.05+n()*.35;e.bend([[i*.07,.31,a*.075-.02],[i*.103,.22,a*.108-.02],[i*.108*s,.12-o*.3,a*.105*s-.02],[i*.1*s+(n()-.5)*.06,.12-o,a*.1*s+(n()-.5)*.05]],.0028+n()*.0034,ux,{},6)}for(let[t,n]of[[-.066,.02],[-.05,.03],[.022,-.035],[.065,-.012],[.058,-.03],[-.02,.012],[.035,.012]])e.bend([[t*.6,.315,.06],[t,.24,.108],[t+n,.12,.122],[t+n*1.8,-.1,.1]],.0017,ux,{},8);return e.build()}(),cap:function(){let e=new Q;return e.add(new gl(.1,.084,.05,18,1,!0,-1.5,3),9078394,{at:[0,.318,-.03],turn:[-.35,0,.05]}),e.add(new gl(.0945,.0915,.012,18,1,!0,-1.5,3),1903626,{at:[0,.306,-.029],turn:[-.35,0,.05],scale:[1.02,1,1.02]}),e.build()}(),body:function(){let e=new Q,t=[[.43,.02],[.4,.2],[.34,.55],[.26,.9],[.165,1.2],[.15,1.28],[.175,1.42],[.2,1.58],[.19,1.68],[.11,1.77],[.052,1.81],[.04,1.84]];e.add(((e,n)=>new du(t.slice(n).map(([t,n])=>new G(t+e,n)),22))(0,0),cx,{scale:[1,1,.78]});let n=new du(t.slice(1,8).map(([e,t])=>new G(e+.012,t)),14,-.85,1.7);e.add(n,lx,{scale:[1,1,.8]}),e.add(new gl(.168,.176,.07,18,1,!0),2829614,{at:[0,1.25,0],scale:[1,1,.82]}),e.cone(.036,.058,.1,sx,{at:[0,1.82,-.012]}),e.cone(.09,.115,.05,lx,{at:[0,1.79,0]},16);let r=e.build();return mx(r,(e,t,n)=>{let r=Math.sin(e*23+t*9)*Math.sin(t*17-e*11)*Math.sin(e*41+n*13),i=Math.exp(-(((e-.05)/.09)**2+((t-1.35)/.3)**2))*.8,a=n>0?Math.min(1,Math.max(0,r)*1.1+i):0;return{darken:1-cn.smoothstep(.8-t,0,.8)*.65,red:a}}),r}(),upperArm:new Q().cone(.05,.036,.54,cx,{at:[0,-.26,0]}).ball(.056,cx,{at:[0,0,0]}).build(),forearm:function(){let e=new Q().cone(.027,.019,.56,sx,{at:[0,-.28,0]}).ball(.03,sx);e.ball(.034,sx,{at:[0,-.59,0],scale:[.95,1.5,.5]});for(let t=0;t<4;t++){let n=-.027+t*.018;e.bend([[n,-.62,0],[n*1.4,-.71,.012],[n*1.5,-.8,.004],[n*1.45,-.88,.035]],.0062,sx,{},6),e.cone(.0055,8e-4,.035,1840915,{at:[n*1.45,-.89,.045],turn:[-.7,0,0]},5)}e.bend([[.03,-.57,0],[.056,-.64,.014],[.06,-.72,.03]],.0068,sx,{},5);let t=e.build();return mx(t,(e,t)=>({darken:1-cn.smoothstep(-t,.52,.86)*.7,red:0})),t}()};let e={time:{value:0},vanish:{value:0},sway:{value:.4}},t=px(e,!0),n=px(e,!1),r=new bs({color:0xffffff}),i=new ci,a=new ci;i.add(a);let o=(e,t,n)=>{let r=new dc(t,n);return r.castShadow=!0,e.add(r),r};o(a,dx.body,t);let s=new ci;s.position.set(0,1.84,.02),a.add(s),o(s,dx.head,n),o(s,dx.hair,n),o(s,dx.cap,n);let c=[-1,1].map(e=>{let t=new dc(new pu(.0055,6,6),r);return t.position.set(e*.043,.196,.083),s.add(t),t}),l=[-1,1].map(e=>{let t=new ci;t.position.set(e*.2,1.68,0),a.add(t),o(t,dx.upperArm,n);let r=new ci;return r.position.y=-.52,t.add(r),o(r,dx.forearm,n),{shoulder:t,elbow:r,side:e}}),u=0,d=0,f=0;return{group:i,neck:s,uniforms:e,update(t,n,r){if(e.time.value=n,u+=((r===`hunt`?1:r===`stunned`?.35:0)-u)*Math.min(1,t*5),e.sway.value=.35+u*.8,(d-=t)<0){d=.07+Math.random()*.07;let e=r===`hunt`?.16:r===`stunned`?.4:r===`alert`?.07:.025;f=(Math.random()-.5)*2*e,s.rotation.set((r===`hunt`?-.12:.16)+f*.6,f,(r===`alert`?.62:.2)+f*.8)}a.position.y=Math.sin(n*1.3)*.035,a.rotation.x=u*.2+(r===`stunned`?-.35:0);for(let{shoulder:e,elbow:t,side:r}of l){let i=Math.sin(n*.9+r)*.04;e.rotation.set(-.06-u*1.35+i+f*.2,0,r*(.09-u*.2)),t.rotation.set(-.12-u*.35-i,0,0)}},setGlow(e){r.color.setScalar(e)},dispose(){t.dispose(),n.dispose(),r.dispose(),c.forEach(e=>e.geometry.dispose())}}}function px(e,t){let n=new Eu({vertexColors:!0,side:2,emissive:725011,emissiveIntensity:.5});return n.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
uniform float time; uniform float sway; varying vec3 vLocal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vLocal = position;
        ${t?`float low = smoothstep(1.3, 0.1, position.y);
        transformed.x += sin(position.y * 5.0 + time * 2.6 + position.z * 4.0) * 0.06 * low * sway;
        transformed.z += (cos(position.y * 4.0 + time * 2.1) * 0.05 - 0.22 * sway) * low * sway;`:``}`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float vanish; varying vec3 vLocal;
        float cell(vec3 p) { return fract(sin(dot(floor(p), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
        if (cell(vLocal * 90.0) < vanish) discard;
        ${t?`if (vLocal.y < 0.42 && cell(vec3(vLocal.xz * 26.0, 1.0)) * 0.36 + cell(vLocal * 60.0) * 0.06 > vLocal.y) discard;`:``}`)},n.customProgramCacheKey=()=>`ghost:${t}`,n}function mx(e,t){let{position:n,color:r}=e.attributes;for(let e=0;e<n.count;e++){let{darken:i,red:a}=t(n.getX(e),n.getY(e),n.getZ(e));r.setXYZ(e,r.getX(e)*i*(1-a*.55),r.getY(e)*i*(1-a*.85),r.getZ(e)*i*(1-a*.88))}}var hx=Math.PI/2,gx=Math.PI/2,_x={width:.68,height:.85,y:1.78},vx={width:320,height:400},yx={apart:.062,up:.062,size:.034},bx=12,xx=9.8;function Sx(e,t,n){let{width:r,height:i}=vx,[a,o]=[t+r/2,i*.43],s=ov(`portrait${n}`),c=(t,n,r,i,a,o=0)=>{e.save(),e.translate(t,n),e.rotate(o),e.scale(r,i);let s=e.createRadialGradient(-.25,-.2,0,0,0,1);a.forEach(([e,t])=>s.addColorStop(e,t)),e.fillStyle=s,e.beginPath(),e.arc(0,0,1,0,7),e.fill(),e.restore()};e.save(),e.beginPath(),e.rect(t,0,r,i),e.clip(),e.fillStyle=`#0c0806`,e.fillRect(t,0,r,i),c(a-30,o-10,r*.75,i*.6,[[0,[`#4a3a22`,`#33392f`,`#402a1e`][n]],[1,`rgba(12,8,6,0)`]]);let l=[[`#a39c86`,`#4d4838`],[`#3a4044`,`#121416`],[`#41231d`,`#170c0a`]][n];if(c(a,i+62,158,158,[[0,l[0]],[.7,l[1]],[.97,l[1]],[1,`rgba(10,7,5,0)`]]),c(a,o+92,32,66,[[0,`#7c6a4d`],[.6,`#43341f`],[1,`rgba(30,20,12,0)`]]),n!==1){c(a,o+(n?4:26),88,n?104:132,[[0,`#1c130d`],[.85,`#120c08`],[1,`rgba(12,8,6,0)`]]);for(let t=0;t<46;t++){let r=t%2?1:-1;e.strokeStyle=`rgba(${38+t%5*7},${26+t%4*5},17,0.5)`,e.lineWidth=1.5,e.beginPath(),e.moveTo(a+r*s()*46,o-90),e.quadraticCurveTo(a+r*(74+s()*16),o-30,a+r*(56+s()*30),o+70+s()*(n?20:66)),e.stroke()}}c(a,o,60,88,[[0,[`#c9b48c`,`#a8946e`,`#bda784`][n]],[.55,[`#8d7750`,`#735f40`,`#84704f`][n]],[.9,`#3a2a19`],[1,`rgba(22,14,9,0)`]]),c(a+34,o+6,34,84,[[0,`rgba(18,11,7,0.75)`],[1,`rgba(18,11,7,0)`]]);for(let e of[-1,1])c(a+e*34,o+34,17,36,[[0,`rgba(32,19,11,0.62)`],[1,`rgba(32,19,11,0)`]],e*-.35),c(a+e*44,o-34,14,26,[[0,`rgba(32,19,11,0.4)`],[1,`rgba(32,19,11,0)`]]);c(a-7,o+8,8,34,[[0,`rgba(226,206,166,0.5)`],[1,`rgba(226,206,166,0)`]]),c(a+8,o+22,9,22,[[0,`rgba(24,14,8,0.6)`],[1,`rgba(24,14,8,0)`]]);for(let e of[-7,7])c(a+e,o+38,5,4,[[0,`rgba(10,5,3,0.85)`],[1,`rgba(10,5,3,0)`]]);n===0?(e.fillStyle=`#a69f88`,e.beginPath(),e.moveTo(a-56,o-70),e.quadraticCurveTo(a,o-92,a+56,o-70),e.lineTo(a+50,o-112),e.quadraticCurveTo(a,o-128,a-50,o-112),e.fill(),c(a+34,o-92,34,28,[[0,`rgba(18,12,8,0.7)`],[1,`rgba(18,12,8,0)`]]),e.fillStyle=`#5c130d`,e.fillRect(a-6,o-114,11,27),e.fillRect(a-14,o-106,27,10),e.fillStyle=`#3d120d`,e.fillRect(a-21,o+57,42,4)):n===1?(c(a,o+46,60,44,[[0,`#86887a`],[.6,`#565a4e`],[.95,`#23261f`],[1,`rgba(20,20,16,0)`]]),c(a+6,o+54,20,15,[[0,`rgba(66,14,9,0.85)`],[1,`rgba(66,14,9,0)`]])):(e.strokeStyle=`#2b0d09`,e.lineWidth=7,e.beginPath(),e.moveTo(a-43,o+40),e.quadraticCurveTo(a,o+82,a+43,o+40),e.stroke(),e.strokeStyle=`rgba(168,150,112,0.8)`,e.lineWidth=2.5,e.setLineDash([4,2]),e.beginPath(),e.moveTo(a-38,o+44),e.quadraticCurveTo(a,o+80,a+38,o+44),e.stroke(),e.setLineDash([]));let{data:u}=e.getImageData(t,0,r,i);for(let n=0;n<5200;n++){let[n,a]=[s()*r,s()*i],o=(Math.floor(a)*r+Math.floor(n))*4,c=.82+s()*.36;e.strokeStyle=`rgba(${u[o]*c},${u[o+1]*c},${u[o+2]*c},0.7)`,e.lineWidth=2+s()*4;let l=Math.atan2(a-i*.43,n-r/2)+Math.PI/2+(s()-.5)*.7,d=4+s()*9;e.beginPath(),e.moveTo(t+n-Math.cos(l)*d,a-Math.sin(l)*d),e.lineTo(t+n+Math.cos(l)*d,a+Math.sin(l)*d),e.stroke()}let[d,f]=[yx.apart/_x.width*r,i/2-yx.up/_x.height*i];for(let e of[-1,1])c(a+e*d,f,31,25,[[0,`rgba(14,8,5,0.95)`],[.55,`rgba(20,11,7,0.8)`],[1,`rgba(24,14,9,0)`]]),c(a+e*d,f,17,12,[[0,`#020101`],[.9,`#020101`],[1,`rgba(2,1,1,0)`]]);e.globalCompositeOperation=`multiply`,e.fillStyle=`#a08a5e`,e.fillRect(t,0,r,i),e.globalCompositeOperation=`source-over`;for(let n=0;n<150;n++){let[n,a]=[t+s()*r,s()*i];e.strokeStyle=`rgba(8,5,3,${.18+s()*.3})`,e.lineWidth=.8,e.beginPath(),e.moveTo(n,a);for(let t=0;t<5;t++)e.lineTo(n+=(s()-.5)*22,a+=(s()-.4)*22);e.stroke()}let p=e.createRadialGradient(a,i/2,r*.3,a,i/2,i*.62);p.addColorStop(0,`rgba(6,4,3,0)`),p.addColorStop(1,`rgba(6,4,3,0.92)`),e.fillStyle=p,e.fillRect(t,0,r,i),e.restore()}var Cx=null,wx={plaster:[`crumble`,0],tray:[`tray`,.32],tin:[`tin`,.4],bottle:[`smash`,0]},Tx={chair:`scrape`,wheelchair:`wheels`,gurney:`wheels`,ivstand:`wheels`,rocker:`creak`};function Ex(e,{props:t,audio:n,random:r=Math.random}){let i=function(){if(Cx)return Cx;let e={width:vx.width*3,height:vx.height},t=Object.assign(document.createElement(`canvas`),e),n=t.getContext(`2d`,{willReadFrequently:!0});for(let e=0;e<3;e++)Sx(n,e*vx.width,e);let r=new pu(1,20,24).rotateX(gx),i=r.attributes.position,a=new Float32Array(i.count*3);for(let e=0;e<i.count;e++){let t=Math.acos(Math.min(1,i.getZ(e)));a.set(t<.34?[.003,.002,.002]:t<.74?[.1,.15,.12]:[.6,.53,.42],e*3)}r.setAttribute(`color`,new wa(a,3));let o=xb(t);return Cx={faces:[0,1,2].map(t=>bb(e,t*vx.width,0,vx.width,vx.height)),paint:new Eu({map:o,emissive:0xffffff,emissiveMap:o,emissiveIntensity:.035}),ball:r,wet:new Eu({vertexColors:!0,emissive:854792}),glow:new bs({vertexColors:!0,color:new q(2.4,2.1,1.3)}),things:{plaster:new Q().box(.26,.05,.2,7104346,{at:[0,.03,0],turn:[0,.3,.05]}).box(.14,.05,.12,7170139,{at:[.12,.03,.1],turn:[.1,.9,0]}).box(.06,.03,.05,7104346,{at:[-.18,.015,.09],turn:[0,.4,0]}).build(),tray:new Q().box(.42,.012,.3,0x9aa1a0,{at:[0,.006,0]}).box(.42,.03,.012,9147025,{at:[0,.018,.15]}).box(.42,.03,.012,9147025,{at:[0,.018,-.15]}).box(.012,.03,.3,9147025,{at:[.21,.018,0]}).box(.012,.03,.3,9147025,{at:[-.21,.018,0]}).build(),tin:new Q().tube(.05,.13,8141602,{at:[0,.05,0],turn:[0,0,gx]},12).tube(.051,.01,0x9aa1a0,{at:[.065,.05,0],turn:[0,0,gx]},12).build(),bottle:new Q().tube(.045,.18,4860438,{at:[0,.09,0]},10).tube(.02,.07,4860438,{at:[0,.21,0]},8).build(),shards:(()=>{let e=new Q().cone(.14,.15,.004,2167563,{at:[0,.003,0],scale:[1.2,1,.8]},14);for(let t=0;t<12;t++)e.box(.03+t%3*.02,.006,.025,5911321,{at:[Math.sin(t*2.4)*(.05+t*.016),.012,Math.cos(t*2.4)*(.05+t*.016)],turn:[t%2*.3,t,.25]});return e.build()})()},frame:(()=>{let e=new Q,[t,n]=[_x.width/2,_x.height/2];for(let n of[-1,1])e.box(.07,_x.height+.14,.05,4140055,{at:[n*(t+.03),0,.02]}).box(.02,_x.height+.02,.02,9071660,{at:[n*(t-.002),0,.045]});for(let t of[-1,1])e.box(_x.width+.12,.07,.05,4140055,{at:[0,t*(n+.03),.02]}).box(_x.width,.02,.02,9071660,{at:[0,t*(n-.002),.045]});return e.build()})()}}(),a=e.maze.tileSize??S0.tileSize,o=new ci,s=new si,c=new K,l=function(e){let t=p3(e),n=ov(`${e.seed}:portraits`),{signs:r=[],arrows:i=[],writings:a=[]}=e.marks??{},o=[...e.decals,...e.lockers,...e.breakers,e.exit,e.lift,...e.lamps.filter(e=>e.fixture===`wall`),...r,...i,...a,...e.doors??[],...(e.cases??[]).flatMap(e=>[...e.spots,...e.hand?[e.hand]:[]])],s=[],c=mv(e.maze).map(e=>({...e,x:(e.tx+.5-e.nx*.5)*t,z:(e.tz+.5-e.nz*.5)*t})),l=({x:t,z:n})=>(e.boards??[]).every(e=>Math.hypot(e.x-t,e.z-n)>2.6)&&o.every(e=>Math.hypot(e.x-t,e.z-n)>1.25)&&e.solids.every(e=>/^(barricade|cell)/.test(e.id)||Math.abs(e.x-t)>e.hx+.45||Math.abs(e.z-n)>e.hz+.45);for(let e of oy(c,n)){if(s.length===f3)break;l(e)&&!s.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<7)&&s.push({x:e.x,z:e.z,nx:e.nx,nz:e.nz,face:s.length%3,tilt:(n()-.5)*.1})}return s}(e),u=new yb,d=new Sc(i.frame,u6,l.length),f=new Sc(i.ball,i.wet,l.length*2);d.castShadow=d.receiveShadow=!0,l.forEach(({x:e,z:t,nx:n,nz:r,face:a,tilt:o},c)=>{u.add({x:e+n*.022,y:_x.y,z:t+r*.022,nx:n,nz:r,width:_x.width,height:_x.height,turn:o},i.faces[a]),s.position.set(e,_x.y,t),s.rotation.set(0,Math.atan2(n,r),o,`YXZ`),s.updateMatrix(),d.setMatrixAt(c,s.matrix)}),d.computeBoundingSphere();let p=l.map(()=>({next:2+r()*5,shut:0}));o.add(u.mesh(i.paint),d,f),f.frustumCulled=!1;let m=(e,t,n,r)=>{if(c.copy(e).sub(s.position).normalize(),t){let e=c.dot(t);e<.55&&c.addScaledVector(t,.55-e+.25).normalize()}s.up.set(0,1,0),s.lookAt(c.add(s.position)),s.scale.set(n,n*Math.max(.04,r),n),s.updateMatrix()},h=new K;s.scale.setScalar(0),s.updateMatrix();for(let e=0;e<l.length*2;e++)f.setMatrixAt(e,s.matrix);let g=new Sc(i.ball,i.glow,2);g.frustumCulled=!1,g.visible=!1,o.add(g);let _=null,v=new K,y=[],b=v6(7300694,.1),x=0;b.visible=!1,o.add(b);function S({x:e,z:t}){let a=Object.keys(wx),s=a[Math.floor(r()*a.length)],c=new dc(i.things[s],u6);c.castShadow=c.receiveShadow=!0,c.position.set(e,S0.wallHeight-.08,t),c.rotation.y=r()*6,o.add(c),y.push({mesh:c,kind:s,speed:0,spin:(r()-.5)*9,bounces:0,done:!1}),y.length>bx&&o.remove(y.shift().mesh),n.play(`crack`,{at:{x:e,y:2.9,z:t},volume:.9})}let C=null;return{group:o,portraits:l,get stare(){return _},get fallen(){return y},start(i,o,s){let{x:c,z:l}=o.position;if(i===`move`)return!!function(i){let{x:o,z:s}=i.position;i.getWorldDirection(v);let c=t.loose.filter(({now:t})=>{let[n,r]=[t.x-o,t.z-s],i=Math.hypot(n,r);return i>2.2&&i<9&&(n*v.x+r*v.z)/i>.55&&gv(e.maze,o,s,t.x,t.z,a)});if(!c.length||C)return!1;let l=c[Math.floor(r()*c.length)],{home:u,now:d,type:f}=l,p=Math.hypot(d.x-u.x,d.z-u.z)>.05,m=Math.hypot(o-u.x,s-u.z),h=f===`rocker`?{...d}:p?{...u}:{...d,x:u.x+(o-u.x)/m*.28,z:u.z+(s-u.z)/m*.28,rot:u.rot+(r()-.5)*.7};return C={thing:l,from:{...d},to:h,time:0,length:f===`rocker`?5:.7+r()*.7},n.play(Tx[f],{at:{x:d.x,y:.4,z:d.z},volume:1.8,echo:.6}),!0}(o);let u=i===`eyes`?!_&&v3(e,c,l,s,r):_3(e,c,l,s,r);return u?(i===`eyes`?_={...u,y:r()<.25?.45:1.45+r()*.4,open:0,left:4+r()*5,blink:1.5,lit:0,lean:(r()-.5)*.03,leaving:!1}:S(u),!0):!1},update(e,a,{light:o}){(function(e,t){l.forEach(({x:n,z:i,nx:a,nz:o,tilt:c},l)=>{if(Math.hypot(n-t.position.x,i-t.position.z)>16)return;let u=p[l];u.next-=e,u.next<0&&Object.assign(u,{next:2.5+r()*6,shut:.14}),u.shut-=e,h.set(a,0,o);for(let e of[-1,1]){let r=e*yx.apart*Math.cos(c)-yx.up*Math.sin(c);s.position.set(n+o*r-a*.001,_x.y+yx.up*Math.cos(c)+e*yx.apart*Math.sin(c),i-a*r-o*.001),m(t.position,h,yx.size,u.shut>0?.04:.72),f.setMatrixAt(l*2+(e+1)/2,s.matrix)}}),f.instanceMatrix.needsUpdate=!0})(e,a),function(e,t,i){if(g.visible=!!_,!_)return;let[a,o,c]=[_.x-t.position.x,_.y-t.position.y,_.z-t.position.z],l=Math.hypot(a,o,c);t.getWorldDirection(v);let u=(a*v.x+o*v.y+c*v.z)/l;if(_.left-=e,_.lit=i&&u>.955?_.lit+e:0,(_.left<0||l<5||_.lit>.45)&&!_.leaving&&(_.leaving=!0,_.lit>.45||l<5)&&n.play(r()<.5?`giggle`:`breath`,{at:_,volume:.9,effort:.6}),_.open+=(+!_.leaving-_.open)*Math.min(1,e*(_.leaving?16:3)),_.blink-=e,_.blink<-.12&&(_.blink=.7+r()*2.4),_.leaving&&_.open<.05){_=null;return}let[d,f]=[-c/Math.hypot(a,c),a/Math.hypot(a,c)];[-1,1].forEach((e,n)=>{s.position.set(_.x+d*e*.075,_.y+e*_.lean,_.z+f*e*.075),m(t.position,null,.046,_.blink<0?.04:_.open*.8),g.setMatrixAt(n,s.matrix)}),g.instanceMatrix.needsUpdate=!0}(e,a,o),function(e){for(let t of y){if(t.done||(t.speed-=xx*e,t.mesh.position.y+=t.speed*e,t.mesh.rotation.x+=t.spin*e,t.mesh.position.y>.01))continue;let[r,a]=wx[t.kind],{x:o,z:s}=t.mesh.position;n.play(r,{at:{x:o,y:.1,z:s},volume:1.7/(1+t.bounces),echo:.7}),t.mesh.position.y=.01,t.bounces===0&&(x=1,b.position.set(o,.12,s),t.kind===`bottle`&&(t.mesh.geometry=i.things.shards)),t.bounces++,a&&t.bounces<4?(t.speed=-t.speed*a,t.spin*=-.6):(t.done=!0,t.mesh.rotation.x=0)}x=Math.max(0,x-e*1.4),b.visible=x>0,b.material.opacity=x*.5,b.scale.setScalar(.4+(1-x)*1.3)}(e),function(e){if(!C)return;let{thing:n,from:r,to:i,length:a}=C;C.time=Math.min(a,C.time+e);let o=C.time/a,s=o*o*(3-2*o);if(n.type===`rocker`)n.now.tip=Math.sin(C.time*4.2)*.2*(1-o);else for(let e of[`x`,`z`,`rot`])n.now[e]=r[e]+(i[e]-r[e])*s;t.redraw(n),o===1&&(C=null)}(e)},dispose(){for(let e of[d,f,g])e.dispose()}}}var e5={west:`#2f6f9f`,centre:`#b98a1e`,east:`#3f8a4c`},t5={from:1.12,to:1.27},n5={width:1.36,height:.34,y:2.52},r5={width:2.3,height:.92,y:2.44},i5={width:1536,height:1612},a5={width:384,height:96},o5={width:768,height:307},s5=`"Arial Narrow", Arial, sans-serif`;function c5(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(i),e.beginPath(),e.moveTo(-r,-r*.2),e.lineTo(r*.1,-r*.2),e.lineTo(r*.1,-r*.62),e.lineTo(r,0),e.lineTo(r*.1,r*.62),e.lineTo(r*.1,r*.2),e.lineTo(-r,r*.2),e.fill(),e.restore()}var l5=null,u5=.88,d5=.78,f5=new K,p5=6,m5=25,h5=.13,g5=new K;function _5(e,{x:t,z:n,height:r}){f5.set(t,r*.75,n).applyMatrix4(e.matrixWorldInverse);let i=f5.length();return f5.z>-.3||i>m5||i>p5&&f5.angleTo(g5.set(0,0,-1))>h5||(f5.set(t,r+.22,n).applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix),Math.abs(f5.x)>.96)?null:{x:(f5.x+1)/2,y:(1-cn.clamp(f5.y,-.9,.86))/2}}var v5=18;function y5(e,{tileSize:t,wallHeight:n,metres:r,tint:i}){let a=Math.round(v5/t),o=new w5(a),s=new w5(a),c=new w5(a);for(let a of mv(e)){let{tx:e,tz:s,nx:c,nz:l}=a,u=(e+.5-c*.5)*t,d=(s+.5-l*.5)*t,f=l*t*.5,p=-c*t*.5,m=T5(e,s,c+l*2)%2,h=u*l-d*c,g=r?(h-t/2)/r:m/2,_=r?(h+t/2)/r:(m+1)/2;o.add(e,s,[c,0,l],[[u-f,0,d-p],[u+f,0,d+p],[u+f,n,d+p],[u-f,n,d-p]],[[g,0],[_,0],[_,1],[g,1]],i?.(a))}for(let i=0;i<e.height;i++)for(let a=0;a<e.width;a++){if(pv(e,a,i))continue;let o=a*t,l=i*t,u=o+t,d=l+t,f=[[o,0,d],[u,0,d],[u,0,l],[o,0,l]],p=[[o,n,l],[u,n,l],[u,n,d],[o,n,d]],m=(e,t)=>r?e.map(([e,,t])=>[e/r,t/r]):E5(a,i,t);s.add(a,i,[0,1,0],f,m(f,7)),c.add(a,i,[0,-1,0],p,m(p,13))}return{walls:o.build(),floors:s.build(),ceilings:c.build()}}var b5={west:[.84,.95,1.1],centre:[1.08,1,.84],east:[.88,1.06,.9]},x5=bv.map(({color:e})=>{let{r:t,g:n,b:r}=new q(e),i=Math.max(t,n,r);return[t,n,r].map(e=>.8+e/i*.24)}),S5={shelter:{materials:function(){let e=function(){let e=ov(`wall`),t=h8*2,n=(n,r,i)=>S8(e,n*2,r,i,t),r=n(3,3,6),i=n(90,90,3),a=n(14,1,5),o=n(2,2,7),s=n(2,2,3);return b8(t,3.2,(e,t,n,c)=>{let l=t*2%1,u=n*3,d=Math.min(l,1-l)*3,f=Math.max(y8(d,.012),y8(Math.abs(u-1.5),.01)),p=(Math.abs(l-.5)-.28)*3,m=Math.abs(u-1.5)-.75,h=1-_8(.018,.026,Math.hypot(p,m)),g=o[e]+(i[e]-.5)*.02,_=y8(Math.abs(g-.5),.004)*_8(.54,.62,s[e]),v=_8(.8,.85,i[e]),y=.8*_8(.42,.8,a[e])*_8(.35,.7,r[e])*_8(.1,2.6,u),b=_8(1.1,0,u+(r[e]-.5)*1.6),x=.45+.55*_8(0,.35,u)*_8(3,2.72,u),S=(.72+(r[e]-.5)*.9+(i[e]-.5)*.3)*x;S*=1-.75*Math.max(f,_,h)-.25*v,S*=1-.45*b,c.height=r[e]*.5+i[e]*.22-f*.5-_*.35-h*.8-v*.25,c.r=S*v8(128,104,y),c.g=S*v8(124,66,y),c.b=S*v8(114,42,y),c.roughness=v8(.95,.55,b*.8)})}(),t=function(){let e=ov(`floor`),t=S8(e,3,3,5),n=S8(e,80,80,3),r=S8(e,2,2,7),i=S8(e,2,2,4);return b8(h8,3,(e,a,o,s)=>{let c=Math.min(a,1-a,o,1-o)*3,l=y8(c,.014),u=r[e]+(n[e]-.5)*.02,d=y8(Math.abs(u-.5),.004),f=_8(.55,.62,i[e])*_8(.08,.3,c),p=_8(.72,.8,n[e]),m=.62+(t[e]-.5)*.9+(n[e]-.5)*.4;m*=1-.7*Math.max(l,d)*(1-f),m*=1-.55*f,m+=p*.12*(1-f),s.height=v8(t[e]*.5+n[e]*.3-l*.5-d*.35+p*.2,.3,f),s.r=m*108,s.g=m*106,s.b=m*98,s.roughness=v8(.92,.12,f)})}();return{wall:new Eu({map:e.map,normalMap:e.normalMap,vertexColors:!0}),floor:new Tu(t),ceiling:new Eu({map:t.map,normalMap:t.normalMap,color:9079434})}},shape(e){let t=new Map(e.marks.bands.map(e=>[`${e.tx},${e.tz},${e.nx},${e.nz}`,e.zone]));return{tint:({tx:e,tz:n,nx:r,nz:i})=>x5[t.get(`${e},${n},${r},${i}`)]}}},hospital:{materials:function(){let e=function(){let e=ov(`painted`),[t,n]=[1536,768],r=(r,i,a)=>S8(e,r,i,a,t,n),i=r(6,3,5),a=r(150,75,2),o=r(28,1,4),s=r(8,4,6);return b8(t,2.6,(e,t,n,r)=>{let c=t*6,l=n*3,u=.75*_8(.45,.8,o[e])*_8(.4,.7,i[e]),d=_8(.7,0,l+(i[e]-.5)*1.2),f=.5+.5*_8(3,2.7,l),p=(i[e]-.5)*.7+(a[e]-.5)*.22;if(l<1.05){let[t,n]=[c/.15%1*.15,l/.15%1*.15],o=y8(Math.min(t,.15-t,n,.15-n),.005),s=(Math.floor(c/.15)*31+Math.floor(l/.15)*17)*7919%13/13,f=+(s>.9&&i[e]>.5),m=(.8+s*.12+p)*(1-.62*o)*(1-.5*d)*(l<.1?.35:1);f&&(m*=.55),r.height=f?.1+a[e]*.3:.7-o*.5,r.r=m*v8(f?118:112,98,u),r.g=m*v8(f?110:128,66,u),r.b=m*v8(f?96:118,42,u);return}let m=_8(.56,.575,s[e]+(a[e]-.5)*.04),h=y8(Math.abs(s[e]-.56),.012),g=(.76+p)*f*(1-.35*h)*(l<1.08?.4:1);r.height=.6-m*.35+a[e]*(.1+m*.25),r.r=g*v8(v8(150,112,m),104,u),r.g=g*v8(v8(146,100,m),70,u),r.b=g*v8(v8(128,84,m),44,u)},n)}(),t=function(){let e=ov(`vinyl`),t=S8(e,6,6,5),n=S8(e,160,160,2),r=S8(e,4,4,4);return b8(1024,1.6,(e,i,a,o)=>{let[s,c]=[i*6,a*6],[l,u]=[Math.floor(s/.5),Math.floor(c/.5)],[d,f]=[s-l*.5,c-u*.5],p=y8(Math.min(d,.5-d,f,.5-f),.009),m=(l*73+u*151)*7919%17/17,h=+(m>.93),g=_8(.62,.68,r[e]),_=_8(.4,.75,t[e]),v=(.86+m*.1+(n[e]-.5)*.3)*(1-.6*_)*(1-.6*p)*(1-.45*g);h&&(v*=.6);let y=(l+u)%2&&!h;o.height=v8(.6-p*.4-h*.35+n[e]*(.08+h*.3),.35,g),o.r=v*(y?46:124),o.g=v*(y?58:120),o.b=v*(y?56:104),o.roughness=v8(v8(.5,.95,Math.max(_,h)),.12,g)},1024)}();return{wall:new Eu({map:e.map,normalMap:e.normalMap,vertexColors:!0}),floor:new Tu(t),ceiling:new Eu({map:function(){let e=ov(`ceiling`),t=S8(e,6,6,5,768,768),n=S8(e,190,190,1,768,768);return b8(768,1,(e,r,i,a)=>{let[o,s]=[r*6,i*6],[c,l]=[Math.floor(o/.6),Math.floor(s/.6)],[u,d]=[o-c*.6,s-l*.6],f=Math.min(u,.6-u,d,.6-d),p=(c*7+l*3)%23==5,m=_8(.52,.72,t[e]),h=f<.014?.8:p?.07:(.72-(n[e]>.68?.3:0))*(1-.45*m)*(.75+_8(0,.05,f)*.25);a.r=h*128,a.g=h*v8(126,104,m),a.b=h*v8(116,74,m),a.height=0},768).map}()})}},shape(e){let t=new Map(e.stripes.map(e=>[`${e.tx},${e.tz},${e.nx},${e.nz}`,e.wing]));return{metres:6,tint:({tx:e,tz:n,nx:r,nz:i})=>b5[t.get(`${e},${n},${r},${i}`)]}}}},C5={},w5=class{chunks=new Map;constructor(e){this.chunkTiles=e}add(e,t,n,r,i,a){let o=`${Math.floor(e/this.chunkTiles)},${Math.floor(t/this.chunkTiles)}`;this.chunks.has(o)||this.chunks.set(o,{position:[],normal:[],uv:[],color:[],index:[]});let s=this.chunks.get(o),c=s.position.length/3;r.forEach((e,t)=>{s.position.push(...e),s.normal.push(...n),s.uv.push(...i[t]),a&&s.color.push(...a)}),s.index.push(c,c+1,c+2,c,c+2,c+3)}build(){return[...this.chunks.values()].map(({position:e,normal:t,uv:n,color:r,index:i})=>{let a=new ho;return a.setAttribute(`position`,new eo(e,3)),a.setAttribute(`normal`,new eo(t,3)),a.setAttribute(`uv`,new eo(n,2)),r.length&&a.setAttribute(`color`,new eo(r,3)),a.setIndex(i),a.computeBoundingSphere(),a})}};function T5(e,t,n){return Math.abs(e*73856093^t*19349663^n*83492791)>>>3}function E5(e,t,n){let r=[[0,0],[1,0],[1,1],[0,1]],i=T5(e,t,n)%4;return[...r.slice(i),...r.slice(0,i)]}var e7=256,t7=4,n7=null,r7=[0xa8661f,2909296,9077808,7028067],i7=Math.PI/2,a7=new Map;function o7(e,t){return a7.has(e)||a7.set(e,t(new Q).build()),a7.get(e)}var s7={y:1.24,height:.16},c7={width:1.05,height:.7,y:1.82},l7={width:1.5,height:.47,y:1.75},u7={width:2.1,height:.7},d7={width:288,height:192},f7={width:512,height:160},p7={width:512,height:170},m7={width:d7.width*5,height:d7.height*9},h7={width:1536,height:p7.height*9+f7.height*3},g7={ward:`WARD`,chapel:`CHAPEL`,nursery:`NURSERY`,switchboard:`TELEPHONE`},_7=(e,t,n,r,i,a=0)=>{e.beginPath(),e.ellipse(t,n,r,i,a,0,7),e.fill()},v7=(e,...t)=>{e.beginPath(),t.forEach(([t,n],r)=>e[r?`lineTo`:`moveTo`](t,n)),e.closePath(),e.fill()},y7=(e,t,...n)=>{e.lineWidth=t,e.lineCap=e.lineJoin=`round`,e.beginPath(),n.forEach(([t,n],r)=>e[r?`lineTo`:`moveTo`](t,n)),e.stroke()},b7=e=>{e(1),e(-1)},x7={Hare(e,t){b7(t=>_7(e,t*13,-28,9,33,t*.18)),_7(e,0,20,27,30),t(()=>{b7(t=>_7(e,t*11,13,5,6)),v7(e,[-5,27],[5,27],[0,33])})},Moth(e,t){b7(t=>{v7(e,[0,-18],[t*58,-44],[t*52,4],[0,12]),v7(e,[0,4],[t*40,12],[t*30,46],[0,26]),y7(e,4,[t*3,-22],[t*16,-48])}),_7(e,0,4,8,30),t(()=>b7(t=>{_7(e,t*38,-20,9,9)})),b7(t=>_7(e,t*38,-20,4,4))},Fox(e,t){b7(t=>v7(e,[t*8,-18],[t*40,-50],[t*44,2])),v7(e,[-46,-10],[46,-10],[0,50]),t(()=>b7(t=>{v7(e,[t*44,0],[t*14,14],[t*7,38]),_7(e,t*17,1,6,4,t*.5)})),_7(e,0,45,7,6)},Fish(e,t){_7(e,-8,0,46,25),v7(e,[28,0],[58,-28],[58,28]),v7(e,[-14,-20],[16,-42],[18,-16]),t(()=>{_7(e,-34,-6,5,5),y7(e,4,[-18,-17],[-12,0],[-18,17]),y7(e,4,[0,-17],[6,0],[0,17])})},Owl(e,t){_7(e,0,8,36,44),b7(t=>v7(e,[t*8,-26],[t*36,-52],[t*34,-8])),t(()=>b7(t=>_7(e,t*15,-10,15,15))),b7(t=>_7(e,t*15,-10,7,7)),t(()=>{v7(e,[-6,4],[6,4],[0,16]),b7(t=>y7(e,4,[t*4,28],[t*12,34],[t*20,28]))})},Cat(e,t){b7(t=>v7(e,[t*6,-20],[t*34,-50],[t*38,4])),_7(e,0,10,38,34),t(()=>{b7(t=>{_7(e,t*15,3,8,5),y7(e,3,[t*14,20],[t*48,14]),y7(e,3,[t*14,25],[t*48,28])}),v7(e,[-5,14],[5,14],[0,20])}),b7(t=>_7(e,t*15,3,2.5,5)),b7(t=>{y7(e,3,[t*38,16],[t*54,13]),y7(e,3,[t*38,27],[t*54,30])})},Frog(e,t){_7(e,0,12,46,30),b7(t=>_7(e,t*24,-20,15,16)),t(()=>{b7(t=>_7(e,t*24,-22,9,9)),y7(e,5,[-32,16],[-16,25],[0,28],[16,25],[32,16])}),b7(t=>_7(e,t*24,-22,4,6))},Stag(e,t){v7(e,[-15,-6],[15,-6],[9,44],[-9,44]),b7(t=>{_7(e,t*24,-3,12,6,t*-.35),y7(e,6,[t*8,-8],[t*22,-26],[t*40,-34],[t*44,-54]),y7(e,5,[t*22,-26],[t*18,-48]),y7(e,5,[t*34,-32],[t*31,-52])}),t(()=>b7(t=>_7(e,t*8,8,3,4)))},Crow(e,t){_7(e,2,6,40,20,-.35),_7(e,34,-20,16,15),v7(e,[44,-28],[66,-14],[44,-10]),v7(e,[-26,12],[-62,36],[-50,44],[-16,24]),y7(e,4,[2,22],[0,46],[10,46]),y7(e,4,[14,20],[16,46],[26,46]),t(()=>{_7(e,38,-23,4,4),y7(e,3,[-20,14],[14,4])})}},S7=`#a8a08a`;function C7(e,t,n,r,i,a,o){for(let s=0;s<o;s++)e.fillStyle=`rgba(${38+t()*30},${25+t()*16},14,${t()*.65})`,e.beginPath(),e.arc(n+t()*i,r+t()*a,t()*t()*13,0,7),e.fill()}var w7=null,T7={sneak:{weight:.14,pitch:.75},walk:{weight:.4,pitch:.85},run:{weight:.9,pitch:1.4}},E7={sneak:{weight:.16,pitch:.85},walk:{weight:.5,pitch:.9},run:{weight:.9,pitch:1.3}},e9=22,t9=15,n9=[`dormant`,`gone`];function r9({session:e,renderer:t,post:n,audio:r,hud:i,onOver:a}){let{level:o}=e,s=new _i;s.background=new q(nv.fogColor),s.fog=new gi(nv.fogColor,nv.fogDensity);let l=new cf(74,1,.05,nv.viewDistance),u=o.maze.tileSize??S0.tileSize,d=function(e,t){let{maze:n,map:r=`shelter`}=e,i=S5[r],{walls:a,floors:o,ceilings:s}=y5(n,{tileSize:n.tileSize??S0.tileSize,wallHeight:t,...i.shape?.(e)}),c=C5[r]??=i.materials(),l=new ci,u=(e,t,n)=>{for(let r of e){let e=new dc(r,t);e.castShadow=n,e.receiveShadow=!0,e.matrixAutoUpdate=!1,l.add(e)}};return u(a,c.wall,!0),u(o,c.floor,!1),u(s,c.ceiling,!1),{group:l,dispose:()=>l.children.forEach(e=>e.geometry.dispose())}}(o,S0.wallHeight),f=function(e){let t=new ci,n=Map.groupBy(e.props,e=>e.type),r=n.get(`bed`)??[];n.set(`lump`,e.cases?[]:r.filter((e,t)=>t%3==1));let i=new si,a=(e,t,{x:n,y:r=0,z:a,rot:o,tip:s=0})=>{i.position.set(n,r,a),i.rotation.set(s,o,0,`YXZ`),i.updateMatrix(),e.setMatrixAt(t,i.matrix)},o=new Map;for(let[e,r]of n){if(!r.length)continue;let n=new Sc(vb(e),e===`lightbox`?gb:u6,r.length);r.forEach((e,t)=>a(n,t,e)),n.castShadow=n.receiveShadow=!0,n.computeBoundingSphere(),o.set(e,{mesh:n,items:r}),t.add(n)}let s=(n.get(`wheelchair`)??[]).map(e=>({...e})),c=[`chair`,`wheelchair`,`ivstand`,`gurney`,`rocker`].flatMap(e=>(n.get(e)??[]).map((t,n)=>({type:e,i:n,home:t,now:e===`wheelchair`?s[n]:{...t}}))),l=new K;return{group:t,meshes:o,loose:c,redraw({type:e,i:t,now:n}){let{mesh:r}=o.get(e);a(r,t,n),r.instanceMatrix.needsUpdate=!0},clearBeds(){o.get(`lump`).mesh.visible=!1},update(e,t){let n=o.get(`mobile`);n&&(a(n.mesh,0,{...n.items[0],rot:e*.35}),n.mesh.instanceMatrix.needsUpdate=!0),t.getWorldDirection(l),s.forEach((e,n)=>{let r=e.x-t.position.x,i=e.z-t.position.z,s=Math.hypot(r,i);if(s<3||s>16||(r*l.x+i*l.z)/s>.1)return;e.rot=Math.atan2(-r,-i);let{mesh:c}=o.get(`wheelchair`);a(c,n,e),c.instanceMatrix.needsUpdate=!0})},dispose(){for(let{mesh:e}of o.values())e.dispose()}}}(o),p=y6(o),m=function(e){n7??=new Eu({map:function(){let e=document.createElement(`canvas`);e.width=e7*t7,e.height=e7*2;let t=e.getContext(`2d`),n=41,r=()=>(n=n*48271%0x7fffffff)/0x7fffffff,i=(e,n,i)=>{t.fillStyle=i,t.fillRect(24,62,208,132),t.strokeStyle=n,t.lineWidth=4,t.strokeRect(33,71,190,114),t.fillStyle=n,t.textAlign=`center`,e.forEach(([n,r],i)=>{t.font=`bold ${r}px "Arial Narrow", Arial, sans-serif`,t.fillText(n,128,118+i*44+(e.length===1?24:0),176)});for(let e=0;e<90;e++)t.fillStyle=`rgba(${40+r()*30},${26+r()*16},14,${r()*.7})`,t.beginPath(),t.arc(24+r()*208,62+r()*132,r()*r()*11,0,7),t.fill()},a=(e,n=3,i=`rgba(12,10,9,0.9)`)=>{t.strokeStyle=i,t.lineWidth=n,t.lineCap=`round`,t.beginPath(),e.forEach(([e,n],i)=>t[i?`lineTo`:`moveTo`](e+(r()-.5)*5,n+(r()-.5)*5)),t.stroke()},o=(e,n,i,a,o)=>{t.save(),t.translate(n,i),t.rotate((r()-.5)*.14),t.font=`${a}px "Segoe Print", "Comic Sans MS", cursive`,t.textAlign=`center`,t.fillStyle=o,t.fillText(e,0,0,236),t.restore()},s=(e,n,i,o)=>{let s=`rgba(64,10,6,0.85)`;t.fillStyle=s,t.beginPath(),t.ellipse(e,n,i,i*1.15,0,0,7),t.fill();for(let t=0;t<5;t++){let c=-2.55+t*.5,[l,u]=[e+Math.cos(c)*i*1.9,n+Math.sin(c)*i*(t?2.1:1.3)];a([[e+Math.cos(c)*i,n+Math.sin(c)*i],[l,u]],i*.42,s),o&&a([[l,u],[l+6,u+o*(.6+r()*.5)]],i*.3,`rgba(64,10,6,0.4)`)}};[()=>i([[`QUIET`,46],[`PLEASE`,46]],`#1d2f3a`,`#a39d89`),()=>i([[`LIGHTS OUT`,40],[`21:00`,46]],`#5c1510`,`#a39d89`),()=>{for(let e=0;e<41;e++){let[t,n]=[30+Math.floor(e/5)%5*44,56+Math.floor(e/25)*78],r=e%5;a(r===4?[[t-6,n+40],[t+32,n+8]]:[[t+r*8,n],[t+r*8,n+48]])}},()=>{s(80,96,21,120),s(172,82,20,90)},()=>{o(`she hears`,128,104,44,`rgba(14,11,10,0.92)`),o(`your light`,128,168,44,`rgba(14,11,10,0.92)`)},()=>i([[`WARD 9`,48]],`#1d2f3a`,`#a39d89`),()=>{for(let[e,n,r]of[[52,34,`rgba(116,60,32,0.9)`],[92,30,`rgba(48,78,92,0.9)`],[128,33,`rgba(116,60,32,0.9)`],[194,128,`rgba(10,9,9,0.95)`]]){let i=212-n;t.strokeStyle=r,t.lineWidth=4,t.beginPath(),t.arc(e,i,n>100?15:9,0,7),t.stroke(),a([[e,i+12],[e,200]],4,r),a([[e-(n>100?34:14),i+(n>100?90:26)],[e,i+22],[e+(n>100?34:14),i+(n>100?90:26)]],4,r),a([[e-9,220],[e,198],[e+9,220]],4,r)}o(`shhh`,176,50,30,`rgba(10,9,9,0.9)`)},()=>{for(let e=0;e<5;e++)a([[56+e*28,28+r()*24],[70+e*27,130],[62+e*30,214+r()*24]],5-e*.4)}].forEach((e,n)=>{t.save(),t.translate(n%t7*e7,Math.floor(n/t7)*e7),t.beginPath(),t.rect(0,0,e7,e7),t.clip(),e(),t.restore()});let c=new ul(e);return c.colorSpace=lt,c.anisotropy=4,c}(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});let t=[],n=[],r=[],i=[];e.forEach(({x:e,z:a,nx:o,nz:s,kind:c,shift:l,turn:u},d)=>{let[f,p]=[s,-o],m=[.55,.55,.75,.6,.8,.55,.65,.8][c],h=[1.75,1.75,1.35,1.3,1.5,2.1,.95,1.4][c],[g,_]=[c%t7/t7,1-Math.floor(c/t7)/2];for(let[i,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let d=l+(i*Math.cos(u)-c*Math.sin(u))*m,v=(i*Math.sin(u)+c*Math.cos(u))*m;t.push(e+o*.012+f*d,h+v,a+s*.012+p*d),n.push(o,0,s),r.push(g+ +(i>0)/t7,_-(c>0?0:.5))}i.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)});let a=new ho;a.setAttribute(`position`,new eo(t,3)),a.setAttribute(`normal`,new eo(n,3)),a.setAttribute(`uv`,new eo(r,2)),a.setIndex(i);let o=new dc(a,n7);return o.receiveShadow=!0,o}(o.decals),h=o.map===`hospital`?function(e){if(!l5){let t=function(e,t){let n=Object.assign(document.createElement(`canvas`),i5),r=n.getContext(`2d`),i=new Map(e.rooms.map(e=>[e.name,e.wing])),a=(...e)=>bb(i5,...e);r.textBaseline=`middle`;let o=new Map(t.map((e,t)=>{let{width:n,height:o}=a5,[s,c]=[t%4*n,Math.floor(t/4)*o];return r.fillStyle=e5[i.get(e)]??`#3a3f42`,r.fillRect(s,c,n,o),r.strokeStyle=`rgba(255,255,255,0.75)`,r.lineWidth=4,r.strokeRect(s+7,c+7,n-14,o-14),r.fillStyle=`#fff`,r.textAlign=`center`,r.font=`bold 52px ${s5}`,r.fillText(e,s+n/2,c+o/2+3,n-40),[e,a(s,c,n,o)]})),s=Math.ceil(t.length/4)*a5.height,c=e.boards.map(({lines:e},t)=>{let{width:n,height:o}=o5,[c,l]=[t%2*n,s+Math.floor(t/2)*o];r.fillStyle=`#12171a`,r.fillRect(c,l,n,o),r.strokeStyle=`rgba(255,255,255,0.5)`,r.lineWidth=3,r.strokeRect(c+6,l+6,n-12,o-12);let u=[[`left`,Math.PI],[`ahead`,-Math.PI/2],[`right`,0]].filter(([t])=>e[t].length),d=Math.min(300,(n-24)/u.length),f=c+(n-d*u.length)/2;return u.forEach(([t,n],a)=>{let o=f+a*d;r.fillStyle=`#fff`,c5(r,o+d/2,l+40,27,n),e[t].forEach((e,t)=>{let n=l+76+t*56;r.fillStyle=e5[i.get(e)]??`#3a3f42`,r.fillRect(o+5,n,d-10,50),r.fillStyle=`#fff`,r.textAlign=`center`,r.font=`bold 37px ${s5}`,r.fillText(e,o+d/2,n+27,d-24)})}),a(c,l,n,o)});return{texture:xb(n),plates:o,boards:c}}(e,[...new Set(e.doors.flatMap(e=>e.names))]);l5={...t,print:new Eu({map:t.texture,emissive:0xffffff,emissiveMap:t.texture,emissiveIntensity:.16}),line:new Eu({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1}),back:new Eu({color:1382683})}}let t=e.maze.tileSize,n=new yb,r=new yb;for(let{x:n,z:i,nx:a,nz:o,wing:s}of e.stripes){let{r:e,g:c,b:l}=new q(e5[s]);r.add({x:n+a*.006,y:(t5.from+t5.to)/2,z:i+o*.006,nx:a,nz:o,width:t,height:t5.to-t5.from},void 0,[e,c,l])}for(let{x:r,z:i,alongX:a,names:o}of e.doors)for(let e of[-1,1]){let[s,c]=a?[e,0]:[0,e],l=o[+(e<0)],u=t/2+.03;n.add({x:r+s*u,y:n5.y,z:i+c*u,nx:s,nz:c,width:n5.width,height:n5.height},l5.plates.get(l))}let i=new ci,a=new Sc(new ml(r5.width+.06,r5.height+.06,.05),l5.back,e.boards.length),o=new si;return e.boards.forEach(({x:e,z:t,nx:r,nz:i},s)=>{n.add({x:e+r*.03,y:r5.y,z:t+i*.03,nx:r,nz:i,width:r5.width,height:r5.height},l5.boards[s]),o.position.set(e,r5.y,t),o.rotation.y=Math.atan2(r,i),o.updateMatrix(),a.setMatrixAt(s,o.matrix)}),i.add(n.mesh(l5.print),r.mesh(l5.line),a),{group:i,dispose:()=>a.dispose()}}(o):function(e){if(!w7){let{signs:e,words:t}=function(){let e=77,t=()=>(e=e*48271%0x7fffffff)/0x7fffffff,n=(e,t,n,r,i,a)=>{e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.translate(t,n),a(r,i),e.restore()},r=Object.assign(document.createElement(`canvas`),m7),i=r.getContext(`2d`);bv.forEach(({name:e,color:r},a)=>{for(let o=1;o<=5;o++){let{width:s,height:c}=d7;n(i,(o-1)*s,a*c,s,c,()=>{i.fillStyle=S7,i.fillRect(0,0,s,c),i.fillStyle=r,i.fillRect(0,c-58,s,58),i.strokeStyle=`#211c17`,i.lineWidth=5,i.strokeRect(5,5,s-10,c-10),i.save(),i.translate(82,70),i.fillStyle=i.strokeStyle=`#1b1714`,x7[e](i,e=>{i.fillStyle=i.strokeStyle=S7,e(),i.fillStyle=i.strokeStyle=`#1b1714`}),i.restore(),i.fillStyle=`#1b1714`,i.textAlign=`center`,i.textBaseline=`middle`,i.font=`bold 128px "Arial Narrow", Arial, sans-serif`,i.fillText(o,212,74),i.font=`bold 48px "Arial Narrow", Arial, sans-serif`,i.fillStyle=[`Moth`,`Fox`,`Owl`,`Frog`,`Fish`].includes(e)?`#1b1714`:`#f3ecd8`,i.fillText(e.toUpperCase(),s/2,c-28,s-40),C7(i,t,0,0,s,c,70)})}});let a=Object.assign(document.createElement(`canvas`),h7);i=a.getContext(`2d`),i.textAlign=`center`,i.textBaseline=`middle`,xv.forEach((e,r)=>e.forEach((e,a)=>{let{width:o,height:s}=p7;n(i,a*o,r*s,o,s,()=>{i.fillStyle=[bv[r].name===`Stag`?`rgba(200,192,170,0.9)`:bv[r].color,`rgba(14,11,10,0.92)`,`rgba(92,14,8,0.9)`][(r+a)%3];let n=e.split(` `),c=e.length>17?Math.ceil(n.length/2):n.length,l=[n.slice(0,c).join(` `),n.slice(c).join(` `)].filter(Boolean);l.forEach((e,n)=>{i.save(),i.translate(o/2+(t()-.5)*20,s/2+(n-(l.length-1)/2)*70),i.rotate((t()-.5)*.06),i.font=`${l.length>1?54:62}px "Segoe Print", "Comic Sans MS", cursive`,i.fillText(e,0,0,o-40),i.restore()})})}));let o=p7.height*9;return Object.values(g7).forEach((e,r)=>[1,-1].forEach((a,s)=>{let{width:c,height:l}=f7,u=r*2+s;n(i,u%3*c,o+Math.floor(u/3)*l,c,l,()=>{i.fillStyle=`rgba(190,182,160,0.9)`,c5(i,a>0?c-74:74,l/2,56,a>0?0:Math.PI),i.font=`bold 84px "Arial Narrow", Arial, sans-serif`,i.fillText(e,c/2-a*66,l/2+4,c-170),i.globalCompositeOperation=`destination-out`,C7(i,t,0,0,c,l,110),i.globalCompositeOperation=`source-over`})})),{signs:xb(r),words:xb(a)}}();w7={band:new Eu({vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),signs:new Eu({map:e,emissive:0xffffff,emissiveMap:e,emissiveIntensity:.07}),words:new Eu({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})}}let t=new yb,n=new yb,r=new yb,i=(e,t)=>({x:e.x+e.nx*t,z:e.z+e.nz*t,nx:e.nx,nz:e.nz});for(let n of e.bands){let{r:e,g:r,b:a}=new q(bv[n.zone].color);t.add({...i(n,.006),y:s7.y,width:3,height:s7.height},void 0,[e,r,a])}for(let t of e.signs){let{width:e,height:r}=d7;n.add({...i(t,.03),...c7},bb(m7,(t.number-1)*e,t.zone*r,e,r))}for(let t of e.writings){let{width:e,height:n}=p7;r.add({...i(t,.012),...u7,y:1.66,turn:t.turn},bb(h7,t.line*e,t.zone*n,e,n))}for(let t of e.arrows){let{width:e,height:n}=f7,a=Object.keys(g7).indexOf(t.room)*2+(t.side>0?0:1);r.add({...i(t,.012),...l7},bb(h7,a%3*e,p7.height*9+Math.floor(a/3)*n,e,n))}let a=new ci;return a.add(t.mesh(w7.band),n.mesh(w7.signs),r.mesh(w7.words)),{group:a,dispose(){}}}(o.marks),g=function(){rx??=new Eu({map:function(){let e=Object.assign(document.createElement(`canvas`),{width:32,height:80}),t=e.getContext(`2d`);t.fillStyle=`#fff`,t.beginPath(),t.ellipse(16,25,12,22,.08,0,7),t.fill(),t.beginPath(),t.ellipse(16,64,9,12,0,0,7),t.fill(),t.globalCompositeOperation=`destination-out`;for(let e=8;e<76;e+=7)t.fillRect(0,e,32,2.4);return new ul(e)}(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),ix??=new fu(.14,.34).rotateX(-nx);let e=new Sc(ix,rx,ex);e.count=0,e.frustumCulled=!1,e.receiveShadow=!0,e.setColorAt(0,ax);let t=new si,n=new Map,r=0;return{mesh:e,walk(i,a,o,s=!1){let c=n.get(i);if(c&&Math.hypot(a-c.x,o-c.z)<tx)return;let l=c?-c.foot:1;if(n.set(i,{x:a,z:o,foot:l}),!c||Math.hypot(a-c.x,o-c.z)>4)return;let u=Math.atan2(c.x-a,c.z-o);t.position.set(a+Math.cos(u)*.11*l,.012,o-Math.sin(u)*.11*l),t.rotation.y=u,t.updateMatrix(),e.setMatrixAt(r,t.matrix),e.setColorAt(r,s?ox:ax),e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0,r=(r+1)%ex,e.count=Math.max(e.count,r)},dispose:()=>e.dispose()}}(),_=[...o.lamps],v=function(e,t){let n=t.filter(e=>e.fixture===`wall`),r=t.filter(e=>e.fixture===`tube`),i=new si,a=(t,n,r,a)=>{let o=new Sc(t,n,Math.max(1,r.length));return o.count=r.length,r.forEach((e,t)=>{a(e),i.updateMatrix(),o.setMatrixAt(t,i.matrix),o.setColorAt(t,p8[e.color])}),o.frustumCulled=!1,e.add(o),o},o=e=>t=>{i.position.set(t.x+t.nx*e,t.y,t.z+t.nz*e),i.rotation.y=Math.atan2(t.nx,t.nz)},s=e=>{i.position.set(e.x,e.y,e.z),i.rotation.y=0},c=a(new ml(.42,.2,.08),new Eu({color:1513498}),n,o(.04));c.instanceColor=null;let l=a(new ml(.34,.12,.05),new bs,n,o(.07)),u=a(new ml(1.3,.05,.09),new bs,r,s),d=Array.from({length:tv.liveLights},()=>{let t=new ff(0xffffff,0,tv.range,2),n=v6(0xffffff,1.5);return e.add(t,n),{light:t,halo:n}}),f=new q;return{update(e,i,a,o=!1){for(let[t,i]of[[l,n],[u,r]])i.forEach((n,r)=>{t.setColorAt(r,f.copy(p8[n.color]).multiplyScalar((o?0:.04)+m8(n,e,a,o)*1.5))}),t.instanceColor.needsUpdate=!0;let s=function(e,t,n,r){let i=e.map(e=>({lamp:e,distance:Math.hypot(e.x-t,e.z-n)})).sort((e,t)=>e.distance-t.distance),a=i[r]?.distance??1/0;return i.slice(0,r).map(({lamp:e,distance:t})=>({lamp:e,weight:Math.min(1,(a-t)/vv)}))}(t,i.x,i.z,d.length);d.forEach(({light:t,halo:n},r)=>{if(!s[r]){t.intensity=0,n.visible=!1;return}let{lamp:i,weight:c}=s[r],l=m8(i,e,a,o)*i.power*c,u=i.fixture===`wall`?0:.25;t.position.set(i.x+i.nx*.5,i.y-u,i.z+i.nz*.5),t.color.copy(p8[i.color]),t.distance=i.fixture===`wall`?tv.range:tv.range*1.25,t.intensity=tv.intensity*l,n.visible=i.fixture!==`none`&&i.fixture!==`candle`,n.position.set(i.x+i.nx*.14,i.y,i.z+i.nz*.14),n.material.color.copy(p8[i.color]).multiplyScalar(l)});let c=s.find(({lamp:e})=>e.fixture!==`candle`&&e.fixture!==`none`);return c?{x:c.lamp.x,z:c.lamp.z,brightness:m8(c.lamp,e,a,o)}:null},dispose(){for(let e of[c,l,u])e.geometry.dispose(),e.material.dispose(),e.dispose()}}}(s,_),y=function(e){E8??=function(){let e=S8(ov(`torch`),4,4,4,256,256),t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=n*256+r,a=Math.hypot(r-128+.5,n-128+.5)/128,o=Math.exp(-((a/.24)**2))*.6,s=.36*_8(.98,.4,a),c=.012*Math.sin(a*38)*_8(.1,.3,a)*_8(.85,.5,a),l=g8((o+s+c)*(.8+e[i]*.4));t[i*4]=l*255,t[i*4+1]=l*v8(250,236,a),t[i*4+2]=l*v8(238,196,g8(a)),t[i*4+3]=255}let n=new pc(t,256,256);return n.minFilter=n.magFilter=c,n.needsUpdate=!0,n}();let t=new uf(0xfff1d6,ev.intensity,ev.range,ev.angle,ev.penumbra,ev.decay);t.map=E8,t.castShadow=!0,t.shadow.mapSize.setScalar(ev.shadowMapSize),t.shadow.camera.near=.05,t.shadow.bias=-5e-4;let n=new ff(w8,ev.spill,6,2),r=new mf(T8,0);e.add(t,t.target,n,r);let i=new ln,a=new K,o=new K,s=0,l=ev.darkSight,u=1,d=0,f=1;return{beam:t,forward:o,get level(){return u},snapTo(e){i.copy(e.quaternion)},blackout(e){d=e},update(e,c,{on:p,disturbed:m,reach:h,hiding:g=!1}){d-=e,u=1,Math.random()<m*.5&&(u*=.15+Math.random()*.4),(!p||d>0)&&(u=0),f+=(Math.min(1,.32+h*.09)-f)*Math.min(1,e*5),t.intensity=ev.intensity*u*f,t.shadow.autoUpdate=u>0,s=p?0:Math.min(1,s+e/(g?1:3.5)),l+=((g?ev.hidingSight:ev.darkSight)-l)*Math.min(1,e*3),n.color.copy(p?w8:T8),n.intensity=p?ev.spill*u:l*s,r.intensity=l*s*.55,n.distance=9,n.decay=p?1.6:1,i.slerp(c.quaternion,1-Math.exp(-ev.lag*e)),a.copy(ev.offset).applyQuaternion(c.quaternion),o.set(0,0,-1).applyQuaternion(i),t.position.copy(c.position).add(a),t.target.position.copy(c.position).addScaledVector(o,C8),n.position.copy(c.position)},dispose(){t.dispose()}}}(s),b=function(){let e=new Float32Array(d8*3).map(()=>Math.random()*f8),t=new ho;t.setAttribute(`position`,new wa(e,3));let n={time:{value:0},beamAt:{value:new K},beamTo:{value:new K(0,0,-1)},level:{value:1},pixels:{value:1e3}},r=new sl(t,new Cu({uniforms:n,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform float time, level, pixels;
      uniform vec3 beamAt, beamTo;
      varying float vLight;
      void main() {
        vec3 drift = position + vec3(sin(time * 0.21 + position.y * 3.0), -time * 0.045, cos(time * 0.17 + position.x * 3.0)) * vec3(0.3, 1.0, 0.3);
        vec3 p = mod(drift - cameraPosition, ${f8}.0) - ${(f8/2).toFixed(1)} + cameraPosition;
        vec3 away = p - beamAt;
        float far = length(away);
        float inBeam = smoothstep(0.86, 0.985, dot(away / far, beamTo));
        vLight = level * inBeam * smoothstep(0.25, 0.8, far) * (1.0 - smoothstep(2.5, 4.5, far)) * 0.5;
        vec4 view = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * view;
        gl_PointSize = vLight > 0.004 ? clamp(pixels * 0.0042 / -view.z, 1.0, 5.0) : 0.0;
      }`,fragmentShader:`
      varying float vLight;
      void main() {
        float round = 1.0 - smoothstep(0.1, 0.5, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(vec3(1.0, 0.92, 0.78) * vLight * round, 1.0);
      }`}));return r.frustumCulled=!1,{points:r,uniforms:n}}(),x=fx(),S=fx(),C=function(){let e=new _i,t=new cf(58,1,.01,10),n=new ff(0xffe2b8,0,4,1.4);n.position.set(.25,.35,.3);let r=new mf(6978192,.05),i=new ff(0xdfe8e4,0,3,1.5);i.position.set(.12,-.32,-.12),e.add(n,r,i);let a=7296066,o=4008470,s=new ci;s.add(new dc(new Q().tube(.0125,.62,5904916,{at:[0,.14,0]},8).bend([[0,.45,0],[0,.5,-.005],[0,.535,-.04],[0,.525,-.09]],.0125,4869454,{},8).box(.03,.008,.05,4869454,{at:[0,.512,-.115],turn:[-.5,0,0]}).box(.034,.05,.01,4869454,{at:[0,-.19,0]}).ball(.038,a,{at:[.004,0,.006],scale:[1,1.15,1.1]}).bend([[-.026,.02,-.02],[-.012,.024,-.034],[.016,.02,-.024]],.011,a).bend([[-.026,-.002,-.02],[-.012,0,-.035],[.016,-.002,-.025]],.011,a).bend([[-.025,-.023,-.018],[-.012,-.022,-.033],[.015,-.024,-.023]],.0105,a).cone(.034,.05,.36,o,{at:[.045,-.12,.16],turn:[-1.05,0,.25]}).build(),u6));let c=new ci;c.add(new dc(new Q().tube(.019,.19,1842463,{turn:[hx,0,0]},12).cone(.021,.034,.06,2829358,{at:[0,0,-.12],turn:[hx,0,0]},14).ball(.036,a,{at:[.002,-.012,.02],scale:[1,1,1.25]}).bend([[.02,.012,0],[0,.026,-.004],[-.022,.012,0]],.0105,a).bend([[.02,.01,.024],[0,.025,.022],[-.022,.01,.024]],.0105,a).cone(.033,.05,.36,o,{at:[-.03,-.09,.19],turn:[-1.15,0,-.2]}).build(),u6));let l=new ci;l.add(new dc(new Q().tube(.014,.12,0xb8ae92,{at:[0,.07,0]},10).cone(.045,.03,.012,7035434,{at:[0,.006,0]},14).ball(.036,a,{at:[.004,-.03,.01],scale:[1,1.1,1.1]}).bend([[-.024,-.01,-.018],[-.01,-.006,-.03],[.014,-.01,-.02]],.0105,a).cone(.034,.05,.36,o,{at:[.045,-.15,.17],turn:[-1.05,0,.25]}).build(),u6));let u=new dc(new pu(.009,8,8),new bs({color:new q(3,1.5,.4)}));u.position.y=.147;let d=v6(0xff9a3c,.3);d.position.y=.15,l.add(u,d);let f=new ci;f.add(new dc(new Q().box(.15,.07,.002,0xb9ad8c,{at:[0,.05,-.01],turn:[-.4,0,.06]}).box(.1,.006,.001,2761499,{at:[0,.055,-.006],turn:[-.4,0,.06]}).ball(.034,a,{at:[.02,-.01,.01],scale:[1.1,.9,1.1]}).cone(.034,.05,.36,o,{at:[.06,-.13,.17],turn:[-1.05,0,.25]}).build(),u6)),e.add(s,c,l,f);let p=fx();p.group.visible=!1,p.setGlow(1.5),e.add(p.group);let m=new K,h=1,g=1,_=0;return{scene:e,camera:t,swing(){h=0},get swinging(){return h<1},scare(e){_=e},update(e,t,{light:a,bob:o,visible:d,lamp:v,beamJitter:y,carry:b=null}){g+=(+!!d-g)*Math.min(1,e*8),c.visible=g>.02&&_<=0;let x=b===null||h<1;s.visible=c.visible&&x,l.visible=c.visible&&!x&&b===`flame`,f.visible=c.visible&&!x&&b!==`flame`,h=Math.min(1,h+e/.42);let S=h<.22?-h/.22:h<.45?-1+(h-.22)/.23*2.6:1.6*(1-(h-.45)/.55),C=(1-g)*-.4,[w,T]=[Math.sin(o*.5)*.006,Math.abs(Math.cos(o*.5))*.007];s.position.set(.36-Math.max(0,S)*.24+w,-.31+T+C+Math.min(0,S)*-.05,-.46-Math.max(0,S)*.13),s.rotation.set(-.8-S*.45,.2,.18+S*.5);for(let e of[l,f])e.position.set(.2+w,-.2+T+C,-.44);u.scale.set(1,2+Math.sin(t*13)*.4,1),c.position.set(-.24+w,-.21+T+C,-.42),c.rotation.set(.05+y*.3,-.12,0),n.intensity=Math.max(a*.8,l.visible?.7:0),r.intensity=.25+v*.8,_-=e;let E=_>0;if(p.group.visible=E,i.intensity=E?.75+Math.random()*.45:0,E){p.update(e,t,`hunt`);let n=Math.min(1,(.9-_)*6);p.group.position.set(0,0,0),p.group.updateMatrixWorld(!0),p.neck.getWorldPosition(m),p.group.position.set((Math.random()-.5)*.016-m.x,-.17+(Math.random()-.5)*.016-m.y,-.8+n*.34-m.z),p.neck.rotation.set(-.02+(Math.random()-.5)*.12,(Math.random()-.5)*.16,.1+(Math.random()-.5)*.22)}}}}(),w=e.role===`solo`?[]:function(e){return Array.from({length:T0.maxPlayers-1},()=>{let t=new uf(0xfff1d6,0,20,ev.angle*.85,.8,ev.decay);return e.add(t,t.target),t})}(s),T=new Map;s.add(d.group,f.group,p.group,m,b.points,x.group,S.group),s.add(h.group,g.mesh);let E=o.cases?function(e){let t=function(){if(i8)return i8;let e=function(){let e=Object.assign(document.createElement(`canvas`),wb),t=e.getContext(`2d`);t.fillStyle=`#04080a`,t.fillRect(0,0,wb.width,wb.height),t.textAlign=`center`,t.textBaseline=`middle`;let n=(...e)=>bb(wb,...e),r=[1,2,3,4,5].map((e,r)=>(function(e,t,n,r){let{width:i,height:a}=Tb;e.save(),e.beginPath(),e.rect(t,n,i,a),e.clip(),e.fillStyle=`#04080a`,e.fillRect(t,n,i,a);let[o,s]=[t+i/2,n+a*.95];e.lineCap=`round`;let c=(t,n,r,i,a)=>{for(let[o,s]of[[a*2,`rgba(110,190,200,0.22)`],[a,`#a9dbe0`],[a*.4,`#e9ffff`]])e.strokeStyle=s,e.lineWidth=o,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke();for(let[o,s]of[[t,n],[r,i]])e.fillStyle=`#c4eef0`,e.beginPath(),e.arc(o,s,a*.72,0,7),e.fill()};for(let e of[-18,18])c(o+e,s+40,o+e*.9,s-16,15);for(let t=0;t<6;t++)e.fillStyle=`#8fc4ca`,e.beginPath(),e.ellipse(o-34+t%3*34,s-36-Math.floor(t/3)*22,15,10,t,0,7),e.fill();let l=Math.min(.27,.95/Math.max(1,r-1));for(let e=0;e<r;e++){let t=(e-(r-1)/2)*l,[n,i]=[o+Math.sin(t)*66,s-Math.cos(t)*66];[66,46,34,24].forEach((e,r)=>{let[a,o]=[n+Math.sin(t)*e,i-Math.cos(t)*e];c(n+Math.sin(t)*6,i-Math.cos(t)*6,a-Math.sin(t)*6,o+Math.cos(t)*6,13-r*2),[n,i]=[a,o]})}e.restore()}(t,r*Tb.width,0,e),n(r*Tb.width+2,2,Tb.width-4,Tb.height-4))),i=(e,r,i,a,o,s,c,l)=>(t.fillStyle=s,t.fillRect(r,i,a,o),t.fillStyle=c,t.font=`bold ${l}px ${Cb}`,t.fillText(e,r+a/2,i+o/2+l*.05,a-24),n(r+1,i+1,a-2,o-2)),a=[`A`,`B`,`C`].map((e,t)=>i(e,t*128,320,128,128,`#b9b39f`,`#1c1814`,110)),o=c2.map((e,t)=>i(e,384+t*298,320,298,128,`#b9ad8c`,`#2a231b`,38)),s={};return Object.entries(s2).forEach(([e,t],n)=>{s[e]=i(t,n%4*320,448+Math.floor(n/4)*80,320,80,`#d2ccb8`,`#201c17`,50)}),{texture:xb(e),hands:r,letters:a,tags:o,names:s}}();return i8={...e,print:new Eu({map:e.texture,emissive:0xffffff,emissiveMap:e.texture,emissiveIntensity:.14,side:2}),film:new Eu({map:e.texture,emissive:0xffffff,emissiveMap:e.texture,emissiveIntensity:.5,side:2}),paper:new Eu({color:0xb9ad8c,emissive:6971205,emissiveIntensity:.5,side:2}),screen:new bs({color:801308}),flame:new bs({color:new q(3,1.5,.4)}),eye:new bs({color:new q(.9,.85,.6)})}}(),n=new ci,r=e.maze.tileSize,i={},a={},o=[];for(let{type:t,tx:o,tz:s,tw:c,th:l}of e.rooms)n.add(i[t]=new ci),a[t]={x0:o*r,z0:s*r,x1:(o+c)*r,z1:(s+l)*r};let s=t=>e.cases.find(e=>e.type===t),c=(e,t,n,r,a,o=0)=>(t.position.set(n,r,a),t.rotation.y=o,i[e].add(t),t),l=(e,t)=>{let n=new dc(o8(e,t),u6);return n.castShadow=n.receiveShadow=!0,n},u=(e,t,n=.12)=>{let r=new Eu({color:t,emissive:t,emissiveIntensity:n});o.push(r);let i=new dc(e,r);return i.castShadow=!0,i},d=(e,n,r,i=t.print)=>{let a=new fu(n,r),[o,s,c,l]=e;return a.setAttribute(`uv`,new eo([o,l,c,l,o,s,c,s],2)),new dc(a,i)},f=(e,t,n,r,i,a)=>c(e,v6(t,n),r,i,a),p=(e,n,r,i)=>{let a=new dc(o8(`flame`,e=>e.ball(.012,0xffffff,{scale:[1,2.2,1]},8)),t.flame),o=v6(0xff9a3c,.5);return a.position.set(n,r,i),o.position.set(n,r,i),e.add(a,o),a},m=(e,{x:t,z:n})=>{let{x0:r,z0:i,x1:o,z1:s}=a[e];return[[t-r,1,0],[o-t,-1,0],[n-i,0,1],[s-n,0,-1]].sort((e,t)=>e[0]-t[0])[0].slice(1)},h=s(`ward`),g=e.props.filter(e=>e.type===`bed`&&e.x>a.ward.x0&&e.x<a.ward.x1&&e.z>a.ward.z0&&e.z<a.ward.z1).map(e=>{let t=new dc(vb(`lump`),u6);return t.castShadow=t.receiveShadow=!0,c(`ward`,t,e.x,0,e.z,e.rot)}),_=s(`nursery`),v=_.spots.slice(1).map((e,t)=>{let n=c(`nursery`,new ci,e.x,3,e.z),r=l(`cord`,e=>e.tube(.008,1.34,7036745,{at:[0,-.67,0]},5)),i=u(o8(`bell`,e=>e.cone(.035,.07,.08,0xffffff,{at:[0,-1.38,0]},14).cone(.07,.125,.12,0xffffff,{at:[0,-1.48,0]},16).ball(.028,0xffffff,{at:[0,-1.555,0]},8)),Eb[t]),a=v6(Eb[t],1.1);return a.position.y=-1.48,n.add(r,i,a),{hang:n,bell:i,glow:a,lit:0,swing:0}}),y=_.spots[0];c(`nursery`,l(`musicBox`,e=>e.box(.24,.1,.17,5909024,{at:[0,.05,0]}).box(.24,.015,.17,7025704,{at:[0,.16,-.12],turn:[-1.2,0,0]}).box(.2,.004,.13,0xa08a4a,{at:[0,.102,0]}).tube(.012,.06,9140810,{at:[.145,.05,0],turn:[0,0,Sb]})),y.x,1.405,.12+a.nursery.z0+.14);let b=c(`nursery`,l(`dancer`,e=>e.cone(.006,.034,.04,0xb8b0a0,{at:[0,.05,0]},8).tube(.008,.05,0xb8b0a0,{at:[0,.085,0]},6).ball(.012,9071188,{at:[0,.12,0]},7).bend([[-.03,.12,0],[0,.1,0],[.03,.125,0]],.004,9071188,{},5)),y.x,1.505,.26+a.nursery.z0),x=f(`nursery`,0xffc66b,.7,y.x,1.56,.3+a.nursery.z0),S=s(`switchboard`),C=new yb;S.desks.forEach((e,n)=>{let r=S.spots[n+1],i=n>2;C.add({x:r.x,y:2.08,z:i?a.switchboard.z1-.32:a.switchboard.z0+.32,nx:0,nz:i?-1:1,width:1.3,height:.32},t.names[e])}),i.switchboard.add(C.mesh(t.print));let w=S.spots.slice(1).map(({x:e,z:t})=>f(`switchboard`,3538808,.9,e,1.6,t)),T=f(`switchboard`,0xff3b1f,.8,S.spots[0].x,.98,S.spots[0].z),E=s(`theatre`),D=e.props.find(e=>e.type===`optable`),O=c(`theatre`,new ci,D.x,.94,D.z);O.add(l(`body`,e=>l8(e,6710106)));let k=E.spots.map(({z:e},t)=>{let n=c8(e-D.z)[1]+.002,r=u(o8(`wound`,e=>e.ball(1,0xffffff,{scale:[.115,.016,.034]},12)),9178888,.5),i=l(`stitches`,e=>{e.box(.2,.01,.008,3805709);for(let t=0;t<6;t++)e.box(.006,.012,.045,920587,{at:[-.085+t*.034,.002,0],turn:[0,.2,0]});return e});for(let a of[r,i])a.position.set(t===1?.03:-.02,n,e-D.z);return O.add(r,i),{open:r,closed:i}}),A=e.props.find(e=>e.type===`trolley`&&e.x>D.x&&Math.abs(e.z-D.z)<2);c(`theatre`,l(`monitor`,e=>e.box(.3,.26,.24,4870736,{at:[0,.13,0]}).box(.26,.18,.012,1053714,{at:[0,.15,.121]})),A.x,.93,A.z,-Sb);let j=new dc(new fu(.22,.014),t.screen);c(`theatre`,j,A.x-.13,1.08,A.z,-Sb);let M=f(`theatre`,3538808,.7,A.x-.16,1.08,A.z),N=s(`xray`),P=new bs({map:t.texture,color:0x9dffd0,transparent:!0,opacity:0,blending:2,depthWrite:!1});o.push(P);let F=c(`xray`,d(t.hands[N.answer],.96,1.2,P),N.hand.x+N.hand.nx*.03,1.72,N.hand.z+N.hand.nz*.03,Math.atan2(N.hand.nx,N.hand.nz)),ee=N.spots.map(({x:e,z:n},r)=>{let i=c(`xray`,new ci,e,1.06,n),a=d(t.hands[r],.26,.325,t.film);return a.position.y=.17,a.rotation.set(.22,Math.PI,0,`YXZ`),i.add(a),i}),I=s(`pharmacy`),L=I.bottles.map((e,t)=>{let{x:n,z:r}=I.spots[t+1],i=u(o8(`bottle`,e=>e.tube(.066,.2,0xffffff,{at:[0,.1,0]},14).cone(.026,.066,.05,0xffffff,{at:[0,.225,0]},14).tube(.026,.05,0xffffff,{at:[0,.27,0]},12)),e8[e],.28);return i.add(l(`bottleLabel`,e=>e.box(.09,.08,.01,0xb9ad8c,{at:[0,.1,-.064]}).tube(.03,.03,1775379,{at:[0,.305,0]},10))),c(`pharmacy`,i,n,1.055,r)});c(`pharmacy`,new dc(new fu(.21,.28),t.paper),I.spots[0].x,1.062,I.spots[0].z).rotation.set(-Sb,0,.2);let te=f(`pharmacy`,0xffc66b,.7,I.spots[0].x,1.09,I.spots[0].z),R=s(`chapel`).spots.slice(1).map(({x:e,z:t})=>{let n=c(`chapel`,new ci,e,0,t);for(let[e,t,r]of[[0,1.41,0],[-.1,1.35,.04],[.09,1.33,-.05]])p(n,e,t,r);return n}),ne=s(`morgue`),z=e.props.filter(e=>e.type===`slab`),re=ne.bodies.map((e,n)=>{let r=c(`morgue`,new ci,z[n].x,.815,z[n].z);r.add(l(`body${e}`,u8[e]));let i=d(t.tags[e],.24,.1);return i.position.set(.05,.06,.99),i.rotation.z=.12,r.add(i),{dead:r,toe:i,twitch:0}}),ie=ne.spots.slice(0,3).map(({x:e,z:n},r)=>{let i=c(`morgue`,d(t.tags[r],.32,.14),e,.945+r*.002,n);return i.rotation.set(-Sb,0,(r-1)*-.12),i}),ae=s(`laundry`),oe=c(`laundry`,l(`sheetFigure`,()=>function(){let e=new du([[.001,1.74],[.08,1.73],[.125,1.67],[.135,1.58],[.12,1.5],[.2,1.42],[.26,1.33],[.27,1.1],[.29,.8],[.33,.4],[.37,.03]].map(([e,t])=>new G(e,t)).reverse(),40),t=e.attributes.position;for(let e=0;e<t.count;e++){let[n,r,i]=[t.getX(e),t.getY(e),t.getZ(e)],a=Math.atan2(n,i),o=1+Math.sin(a*9+r*1.5)*.11*Math.max(0,1.4-r)+Math.sin(a*4)*.05*Math.max(0,1.4-r);t.setXYZ(e,n*o,r,i*o*(r>1.4?1:.8))}e.computeVertexNormals();let n=new Q().add(e,0xa9a598);for(let e of[-.045,.045])n.ball(.026,1707788,{at:[e,1.615,.118],scale:[.9,1.3,.5]},8).box(.012,.12,.006,3808276,{at:[e,1.53,.128]});return n.ball(.03,2363918,{at:[0,1.545,.126],scale:[.9,1.4,.4]},8)}()),ae.start.x,0,ae.start.z),se=ae.spots.map(e=>{let[t,n]=m(`laundry`,e),r=c(`laundry`,l(`leverPlate`,e=>e.box(.34,.6,.1,4870736,{at:[0,0,.05]}).box(.06,.4,.02,1053201,{at:[0,0,.105]}).tube(.03,1.4,3817277,{at:[0,1,.04]})),e.x-t*.14,1.3,e.z-n*.14,Math.atan2(t,n)),i=l(`leverHandle`,e=>e.box(.045,.045,.26,8002835,{at:[0,0,.13]}).box(.2,.055,.055,8002835,{at:[0,0,.27]}));i.position.z=.1,i.rotation.x=.7;let a=v6(0xff2200,.8);return a.position.set(0,.36,.14),r.add(i,a),{handle:i,glow:a}}),ce=s(`kitchen`).spots.map(e=>{let[t,n]=m(`kitchen`,e),r=c(`kitchen`,l(`gasPipe`,e=>e.tube(.035,2.6,9073190,{at:[0,.3,.05]},10).tube(.05,.16,6246173,{at:[0,0,.05]},10).tube(.02,.12,3817277,{at:[0,0,.13],turn:[Sb,0,0]})),e.x-t*.1,e.y,e.z-n*.1,Math.atan2(t,n)),i=l(`gasWheel`,e=>{e.ring(.12,.016,0x9c2417);for(let t of[0,1.05,2.1])e.box(.23,.018,.012,0x9c2417,{turn:[0,0,t]});return e});return i.position.z=.19,r.add(i),{wheel:i,mist:Array.from({length:3},()=>{let e=v6(0xb7c46a,.6);return r.add(e),e})}}),le=s(`isolation`),ue=le.spots.map(({x:e,z:n},i)=>{let a=c(`isolation`,new ci,e-r/2,0,n),o=l(`cellDoor`,e=>{e.box(1.48,2.98,.12,4673613,{at:[.75,1.49,0]});for(let t of[-1,1]){e.box(1.3,.05,.03,3554619,{at:[.75,.55,t*.065]}).box(1.3,.05,.03,3554619,{at:[.75,1.15,t*.065]}),e.box(.46,.2,.012,197636,{at:[.75,1.56,t*.062]});for(let n=0;n<4;n++)e.tube(.011,.22,2304042,{at:[.6+n*.1,1.56,t*.075]},6);e.box(.05,.2,.06,2304042,{at:[1.32,1.1,t*.09]})}return e}),s=d(t.letters[i],.34,.34);s.position.set(.75,2.12,-.075),s.rotation.y=Math.PI;let u=[-.035,.035].map(e=>{let n=new dc(o8(`eyeball`,e=>e.ball(.013,0xffffff,{},8)),t.eye);return n.position.set(.75+e,1.57,-.069),a.add(n),n});return a.add(o,s),{hinge:a,eyes:u,blink:i*1.3}}),{bell:de}=e;c(`reception`,l(`deskBell`,e=>e.cone(.09,.1,.02,2761504,{at:[0,.01,0]},16).add(new pu(.08,16,8,0,Math.PI*2,0,Sb),0xa88a3a,{at:[0,.025,0]}).ball(.014,0xa88a3a,{at:[0,.112,0]},8)),de.x,1.055,de.z);let fe=f(`reception`,0xffc66b,1,de.x,1.14,de.z),pe=Array.from({length:3},()=>{let e=v6(0xff9a3c,.8);return n.add(e),e}),me=Object.fromEntries(e.cases.map((e,t)=>[e.type,t])),he=0,ge=0,_e=new K,ve={x:ae.start.x,z:ae.start.z};return{group:n,figure:ve,ringBell(e){Object.assign(v[e],{lit:1,swing:1})},twitch(e){re[e]&&(re[e].twitch=.7)},beep(){ge=1},update(e,t,{world:n,camera:r,inDark:o,ready:s,team:c}){let l=e=>n.cases[me[e]],u=r.position;for(let e in i){let{x0:t,z0:n,x1:r,z1:o}=a[e];i[e].visible=u.x>t-r8&&u.x<r+r8&&u.z>n-r8&&u.z<o+r8}let{checked:d,done:f}=l(`ward`);g.forEach((e,n)=>{e.visible=!d[n],n===h.answer&&!f&&(e.scale.y=1.02+Math.sin(t*1.85)*.075)}),b.rotation.y=t*1.3,x.visible=!l(`nursery`).done;for(let n of v)n.lit=Math.max(0,n.lit-e*1.5),n.swing=Math.max(0,n.swing-e*.35),n.hang.rotation.x=Math.sin(t*5)*.13*n.swing,n.bell.material.emissiveIntensity=.12+n.lit*2.2,n.glow.material.opacity=.12+n.lit;let p=l(`switchboard`);T.visible=!p.done&&!p.listening&&Math.sin(t*9)>0,w.forEach((e,t)=>{e.visible=S.answer.slice(0,p.at).includes(t)});let m=l(`theatre`);O.visible=!m.done,k.forEach(({open:e,closed:t},n)=>{e.visible=!(t.visible=m.sewn[n])}),ge=Math.max(0,ge-e*3.5),M.material.opacity=ge,j.scale.y=1+ge*9,he=Math.max(0,Math.min(1,he+(o?e/1.2:-e*6))),P.opacity=l(`xray`).done?0:he*(.75+Math.sin(t*2.1)*.15),F.visible=P.opacity>.01,ee.forEach((e,t)=>{e.visible=!l(`xray`).taken[t]}),L.forEach((e,t)=>{e.visible=!l(`pharmacy`).taken[t]}),te.visible=!l(`pharmacy`).done,R.forEach((e,n)=>{e.visible=l(`chapel`).lit[n],e.children.forEach((e,r)=>{r%2==0&&(e.scale.y=1+Math.sin(t*11+r*2+n)*.2)})});let _=l(`morgue`);re.forEach((n,r)=>{n.dead.visible=!_.done,n.toe.visible=_.tagged[r]>=0,n.twitch=Math.max(0,n.twitch-e),n.dead.rotation.z=n.twitch>0?Math.sin(t*60)*.09*n.twitch:0,n.dead.position.y=.815+(n.twitch>0?Math.abs(Math.sin(t*34))*.07*n.twitch:0)});let y=[...c,n.me].map(e=>e?.carry?.c===me.morgue?e.carry.what:-1);ie.forEach((e,t)=>{e.visible=!_.done&&!_.tagged.includes(t)&&!y.includes(t)});let C=l(`laundry`);oe.visible=!C.done;let E=Math.hypot(C.it.x-ve.x,C.it.z-ve.z),D=E>2.5?1:Math.min(1,e*12);ve.x+=(C.it.x-ve.x)*D,ve.z+=(C.it.z-ve.z)*D,r.getWorldDirection(_e);let[A,N]=[ve.x-u.x,ve.z-u.z];(E>.004||(A*_e.x+N*_e.z)/(Math.hypot(A,N)||1)<.3)&&(oe.rotation.y=Math.atan2(u.x-ve.x,u.z-ve.z)),oe.position.set(ve.x,0,ve.z),se.forEach(({handle:t,glow:n},r)=>{t.rotation.x+=((C.pulled[r]?-.7:.7)-t.rotation.x)*Math.min(1,e*14),n.material.color.copy(C.pulled[r]?n8:t8)});let I=l(`kitchen`);ce.forEach(({wheel:n,mist:r},i)=>{let a=I.closed[i]||I.done;n.rotation.z+=((a?4:0)-n.rotation.z)*Math.min(1,e*5),r.forEach((e,n)=>{let r=(t*.9+n/3+i*.21)%1;e.visible=!a,e.position.set(Math.sin(i+n*2+t)*.1*r,.05+r*.35,.2+r*.5),e.scale.setScalar(.25+r*1.1),e.material.opacity=(1-r)*.55})});let ne=l(`isolation`);ue.forEach((n,r)=>{let i=ne.open[r]?-1.52:0;n.hinge.rotation.y+=(i-n.hinge.rotation.y)*Math.min(1,e*3),n.blink-=e,n.blink<-.13&&(n.blink=1.2+(t*7.3+r*2.9)%3);let{x:a,z:o}=le.spots[r],s=Math.hypot(a-u.x,o-u.z)<6&&u.z<o;n.eyes.forEach((e,t)=>{e.visible=s&&!ne.open[r]&&!ne.done&&n.blink>0,e.position.x=.75+(t?.035:-.035)+Math.max(-.1,Math.min(.1,(u.x-a)*.09))})}),fe.visible=s,fe.material.opacity=.65+Math.sin(t*4)*.35;let z=c.filter(e=>e.carry?.what===`flame`&&!e.escaped);pe.forEach((e,t)=>{e.visible=!!z[t],z[t]&&e.position.set(z[t].x-Math.sin(z[t].yaw)*.4,1.25,z[t].z-Math.cos(z[t].yaw)*.4)})},dispose(){for(let e of o)e.dispose()}}}(o):null;E&&s.add(E.group);let D=Ex(o,{props:f,audio:r});s.add(D.group),S.group.visible=x.group.visible=!1;let{exit:O}=o,k=function(e){let t=e.maze.tileSize??S0.tileSize,n=new Map,r=new Set;for(let r of e.solids)for(let i=Math.floor((r.x-r.hx-1)/t);i<=Math.floor((r.x+r.hx+1)/t);i++)for(let a=Math.floor((r.z-r.hz-1)/t);a<=Math.floor((r.z+r.hz+1)/t);a++){let t=a*e.maze.width+i;n.has(t)||n.set(t,[]),n.get(t).push(r)}return{remove(e){r.add(e)},resolve(i,a,o){let s=o3(e.maze,i,a,o,t),c=n.get(Math.floor(s.z/t)*e.maze.width+Math.floor(s.x/t));if(!c)return s;for(let e of c)r.has(e.id)||(s=s3(s,e,o));return o3(e.maze,s.x,s.z,o,t)}}}(o),A=o.maze.spawn,j=a3({x:(A.tx+.5)*u,z:(A.tz+.5)*u,yaw:A.yaw},k),M=function(){let e=1/0,t=!1,n={fear:0,stamina:100,get canSprint(){return!t&&n.stamina>0},step({lightOn:r,lampNear:i,teammateNear:a,nurseDistance:o,seesNurse:s,hidden:c,sprinting:l},u){let d=w0.fear,f=0;f+=i?d.lamp:r?d.light:d.dark,a===!0&&(f+=d.teammate),a===!1&&(f+=d.alone-(r?d.light:0)),f+=Math.max(0,d.nurseRange-o)*d.nurseNear,s&&(f+=d.seesNurse),c&&(f=o<d.nurseRange?0:d.hiding),n.fear=m4(n.fear+f*u),l?(n.stamina=m4(n.stamina-w0.sprintDrain*u),e=0,n.stamina===0&&(t=!0)):((e+=u)>w0.regenDelay&&(n.stamina=m4(n.stamina+w0.staminaRegen*u)),n.stamina>=w0.windedUntil&&(t=!1))},trySwing(){return n.stamina<w0.swingCost?!1:(n.stamina-=w0.swingCost,e=0,!0)}};return n}(),N=S3(),P=b3(),F=new K,ee=0,I=!0,L=null,te=0,R=0,ne=!1,z=0,re=1,ie=0,ae=0,oe=0,se=null,ce=0,le=!1,ue=!1,de=!1,fe=[],pe=null,me=new Set,he=new Map,ge=e3(.25),_e={x:O.x,z:O.z,nx:O.nx,nz:O.nz,y:1.7,color:`cold`,fixture:`none`,power:0,phase:0},ve=e=>({...r6[e.room],note:`In the margin, underlined: the ${i6[e.position]} number is ${e.digit}`}),ye=o.props.find(e=>e.type===`phone`),be=o.rooms.find(e=>e.type===`nursery`),xe=(e,t)=>Ce?!Ce.isDone(e):o.notes.some((n,r)=>n.room===e&&!t.notes[r]),Se=function(e){if(!e.corridors)return null;let t=e.maze.tileSize,n={here:null,visited:new Set,exitSeen:!1,update(r){r.forEach(({x:r,z:i},a)=>{let o=n4(e,r,i);a===0&&o&&(n.here=o),o?.wing&&n.visited.add(o.type),n.exitSeen||=(n=>Math.hypot(n.x-r,n.z-i)<c3&&gv(e.maze,r,i,n.x+n.nx*.2,n.z+n.nz*.2,t))(e.exit)})}};return n}(o);r.setBlocker((e,t)=>!gv(o.maze,l.position.x,l.position.z,e,t,u));let Ce=E&&e6({level:o,audio:r,hud:i,views:E,player:j,round:{world:()=>e.view.world,nameOf:e=>V(e),isSelf:e=>st(e)?.self===!0,isIn:e=>Se.here?.type===e,calm(e){M.fear=Math.max(0,M.fear-e)},appear(e,t){S.group.position.set(e,0,t),S.group.rotation.y=Math.atan2(j.x-e,j.z-t),ce=.6}}}),we=(t,n)=>!(Ce&&e.view?.world.power)&&_4(o,t,n),Te=()=>e.view?.players.find(e=>e.self),Ee=()=>e.view?.players.filter(e=>!e.self)??[],et=()=>e.view?.nurse,tt=()=>et()&&!n9.includes(et().state),nt=()=>tt()?Math.hypot(et().x-j.x,et().z-j.z):1/0,rt=(e,t=5)=>{me.has(e)||(me.add(e),i.toast(s6[e],t))};function it(){if(!tt())return!1;let e=et(),[t,n]=[e.x-l.position.x,e.z-l.position.z],r=Math.hypot(t,n),i=(t*F.x+n*F.z)/(r*Math.hypot(F.x,F.z)||1);return r>24||i<.72?!1:(r<4||I&&i>.84||we(e.x,e.z))&&gv(o.maze,l.position.x,l.position.z,e.x,e.z,u)}function B(){let t=[`_`,`_`,`_`,`_`];return o.notes.forEach((n,r)=>{e.view.world.notes[r]&&(t[n.position]=n.digit)}),t}let at=(e,t=1.2)=>({x:e.x,y:t,z:e.z}),ot=()=>at(et(),1.9),st=t=>e.view.players.find(e=>e.id===t),V=e=>st(e)?.name||`A teammate`,ct={note({i:t,by:n},a){r.play(`paper`,a?{}:{at:at(o.notes[t])}),a?i.openPage(ve(o.notes[t])):i.toast(`${V(n)} found a page. Press Tab to read it.`),o.notes[t].room===`ward`&&f.clearBeds();let s=e.view.world.notes.filter(Boolean).length;s===1&&rt(`firstPage`,6),s===o.notes.length&&!e.view.world.power&&rt(e.count>1?`breakersTeam`:`breakersSolo`,7)},medkit(e,t){t&&r.play(`bandage`)},breaker({i:e}){r.play(`breaker`,{at:at(o.breakers[e],1.4),volume:2,echo:1})},breakerOff({i:e}){r.play(`breaker`,{at:at(o.breakers[e],1.4),volume:1.2}),i.toast(s6.breakerOff)},power(){r.play(`power`,{volume:.7,echo:.6}),i.toast(s6.power,6)},noPower(e,t){t&&i.keypadMessage(s6.noPower)},wrongCode(e,t){r.play(`buzzer`,{at:at(O,1.4),volume:2.4,echo:1}),t&&i.keypadMessage(s6.wrongCode)},doorOpening(){i.closeKeypad(),r.play(`accepted`),r.play(`blastDoor`,{at:at(O,1.6),volume:2.6,echo:.8,length:T0.doorSeconds}),i.toast(s6.doorOpening,6)},doorOpen(){i.toast(s6.doorOpen,6)},swing({by:e},t){t||r.play(`swing`,{at:at(st(e)??j)})},barricadeHit({i:e}){r.play(`hitWood`,{at:at(o.barricades[e]),volume:1.6})},barricadeBroken({i:e}){r.play(`breakWood`,{at:at(o.barricades[e]),volume:2,echo:.8})},nurseHit(){r.play(`hitNurse`,{at:ot(),volume:1.8})},hide({i:e},t){let n=o.lockers[e];r.play(`locker`,{at:at(n),volume:.9}),t&&(j.x=n.x+n.nx,j.z=n.z+n.nz,j.yaw=Math.atan2(-n.nx,-n.nz),j.pitch=0,j.crouch=!1,I=!1,de&&i.toast(s6.safe,6))},leave({i:e}){r.play(`locker`,{at:at(o.lockers[e]),volume:.9})},revive({id:e,by:t}){r.play(`gasp`,{at:at(st(e)??j,.6),volume:1.5}),st(e)?.self&&i.toast(`${V(t)} got you back on your feet.`)},gotUp({id:e}){r.play(`gasp`,{at:at(st(e)??j,.6),volume:1.5}),i.toast(st(e)?.self?`You are back up, but badly hurt. Find a medkit.`:`${V(e)} got back up.`)},wake(){r.play(`farDoor`,{volume:.9,echo:1})},notice({id:e}){r.play(`neckCrack`,{at:ot(),volume:2.2}),st(e)?.self&&rt(`notice`)},hunt({id:e}){r.play(`shriek`,{at:ot(),volume:1.8,echo:.9}),(de=!!st(e)?.self)&&i.toast(s6.hunt,2,!0)},lost(){de&&i.toast(s6.lost),de=!1},strike({id:e,down:t}){st(e)?.self?(de=!1,C.scare(.95),r.play(`strike`),z=1,M.fear=Math.min(100,M.fear+30),i.closePage(),i.closeKeypad(),fe.push(.95)):(r.play(`shriek`,{at:ot(),volume:1.4,echo:.8}),t&&i.toast(`${V(e)} is down. Follow the red marker and hold E next to them.`,8))},hurt({id:e,down:t}){st(e)?.self?(r.play(`gasp`,{volume:.9}),z=1,M.fear=Math.min(100,M.fear+15)):t&&i.toast(`${V(e)} is down. Follow the red marker and hold E next to them.`,8)},playerOut({id:t}){st(t)?.self?(ie=1,e.role!==`solo`&&Ee().some(e=>!e.escaped&&!e.down)&&i.toast(`You are out. The others are still inside.`,60)):i.toast(`${V(t)} got out.`)},dead(){H(`dead`)},escaped(){H(`escaped`)},...Ce?.reactions};function H(t){le=!0,ie=1,i.closePage(),i.closeKeypad(),t===`dead`&&r.play(`death`,{delay:.9}),setTimeout(()=>{ue||a(t,e.view.world)},t===`dead`?2300:1200)}function ut(e){let t=j.yaw+Math.PI+(Math.random()-.5)*1.6,n=2.5+Math.random()*3,i={x:j.x-Math.sin(t)*n,y:1.5,z:j.z-Math.cos(t)*n};if(e===`steps`)for(let e=0;e<5;e++){let t=1-e*.13;r.play(`stepMatron`,{at:{x:j.x+(i.x-j.x)*t,y:.1,z:j.z+(i.z-j.z)*t},weight:.9,volume:1.5,delay:e*.6})}else if(e===`apparition`){let e=Math.hypot(F.x,F.z)||1,[t,n]=[F.x/e,F.z/e],i=hv(o.maze,j.x,j.z,t,n,14,u)-.9;if(i<6||!I||Te()?.hidden>=0)return;S.group.position.set(j.x+t*i,0,j.z+n*i),S.group.rotation.y=Math.atan2(-t,-n),ce=.75,r.play(`apparition`,{volume:.9})}else r.play(e,{at:i,volume:e===`whisper`?2:1.3})}function dt(t,{distance:n,heart:i}){let a=et(),o=e.view?.world;r.listen(l);let s=a?.state===`rounds`;t&&s&&n<11&&rt(`humming`,7);let c=t&&o&&!le,u=Math.min(1,(t9-Math.hypot(be.x-l.position.x,be.z-l.position.z))/10);r.update({inside:!!t,nurse:t&&tt()?{x:a.x,z:a.z,humming:s&&!le,croaking:[`alert`,`investigate`,`search`,`stunned`].includes(a.state)&&!le}:null,heart:t&&!le?i:null,breath:le||!t?0:Math.max((M.fear-60)/40,M.canSprint?(35-M.stamina)/50:.85,0),lamp:t?pe:null,phone:c&&ye&&xe(`switchboard`,o)&&!(e=>e.cases?.some(e=>!e.done&&e.listening))(o)?{x:ye.x,z:ye.z}:null,musicBox:c&&!Ce&&u>0&&xe(`nursery`,o)?{x:be.x,z:be.z,volume:u}:null})}return function(){let e=[];for(let t of[s,C.scene])t.traverse(t=>{e.push([t,t.visible,t.frustumCulled]),t.visible=!0,t.frustumCulled=!1});l.position.set(j.x,1.6,j.z),l.updateMatrixWorld(),n.render([s,l],[C.scene,C.camera]);for(let[t,n,r]of e)Object.assign(t,{visible:n,frustumCulled:r})}(),{scene:s,camera:l,player:j,vitals:M,session:e,level:o,flashlight:y,explorer:Se,haunting:D,get over(){return le},control:function(t,n){let i=Te();if(!i||le)return;if(n&&!i.down&&!i.escaped&&i.hidden<0){let e=j.walk(t,M.canSprint);g.walk(`me`,j.x,j.z,i.hp<45),e&&r.play(`step`,{...T7[e],echo:e===`run`?.35:.12})}else j.stop();let a=Ee().filter(e=>!e.escaped),o=i.hidden<0&&we(j.x,j.z);M.step({lightOn:I,lampNear:o,teammateNear:a.length?a.some(e=>!e.down&&Math.hypot(e.x-j.x,e.z-j.z)<7):null,nurseDistance:nt(),seesNurse:i.hidden<0&&it(),hidden:i.hidden>=0,sprinting:j.sprinting},t),M.fear>68&&rt(`fear`),(R=I||i.hidden>=0?0:R+t)>6&&rt(`dark`),ne&&L?.hold&&n?(te+=t)>L.hold&&(e.act({type:L.type,id:L.id,c:L.c,i:L.i}),te=0,ne=!1):te=0,e.report({x:j.x,z:j.z,yaw:j.yaw,pitch:j.pitch,light:I,gait:j.gait,crouch:j.crouch,fear:M.fear})},handle:function(e){for(let t of e){let e=t.by!==void 0&&st(t.by)?.self===!0;ct[t.type]?.(t,e)}},draw:function(t,{size:a,free:c}){ee+=t;let d=e.view,m=Te();if(m?.hidden>=0){let e=o.lockers[m.hidden],t=Math.atan2(-e.nx,-e.nz),n=Math.atan2(Math.sin(j.yaw-t),Math.cos(j.yaw-t));j.yaw=t+cn.clamp(n,-1,1),j.pitch=cn.clamp(j.pitch,-.45,.4),l.position.set(e.x+e.nx*C0.lockerEye,1.58,e.z+e.nz*C0.lockerEye),l.rotation.set(j.pitch,j.yaw,0,`YXZ`)}else j.placeCamera(l,t,m?.down?.32:void 0),m?.down&&(l.rotation.z=.5);let h=nt(),O=et()?.state===`hunt`,A=h4(M.fear,O?h:h*1.6),R=m&&it(),ne=Math.max(0,1-h/8),ue=m?.hidden>=0,de=m&&!le?ne*(ue?.15:R?.75:.3):0,me=de*.012+Math.max(0,M.fear-60)*6e-5;if(l.rotation.x+=(Math.random()-.5)*me,l.rotation.z+=(Math.random()-.5)*me,l.aspect=a.width/a.height,l.updateProjectionMatrix(),l.updateMatrixWorld(),l.getWorldDirection(F),d){if(Ce&&m){o.cases.find(e=>e.type===`isolation`).spots.forEach((e,t)=>{d.world.cases[o.cases.findIndex(e=>e.type===`isolation`)].open[t]&&k.remove(`cell:${t}`)});let e=[{x:j.x,z:j.z,light:I&&m.hidden<0},...Ee()].some(e=>e.light&&n4(o,e.x,e.z)?.type===`xray`);d.world.me=m,E.update(t,ee,{world:d.world,camera:l,inDark:!e,ready:Ce.ready,team:Ee()}),!le&&t>0&&Ce.update(t,{fear:M.fear})}d.world.barricades.forEach((e,t)=>{e<=0&&k.remove(`barricade:${t}`)}),p.update(t,ee,d.world),d.world.door>0&&(_.includes(_e)||_.push(_e),_e.power=d.world.door*3),function(e){let t=et(),n=tt();if(n&&(se={x:t.x,z:t.z,yaw:t.yaw},ge(t.x,t.z,t.state===`hunt`?T4.matronHunt:T4.matron)&&Te()&&!le&&nt()<e9&&r.play(`stepMatron`,{at:{x:t.x,y:.1,z:t.z},volume:1.5})),oe=cn.clamp(oe+(n?e*1.4:-e*3),0,1),x.group.visible=oe>0&&se!==null,!x.group.visible)return;x.uniforms.vanish.value=1-oe,x.group.position.set(se.x,0,se.z),x.group.rotation.y=se.yaw+Math.PI;let i={hunt:`hunt`,stunned:`stunned`,alert:`alert`,investigate:`alert`,search:`alert`}[t.state]??`calm`;x.update(e,ee,i),x.setGlow(i===`hunt`?1.6:.7)}(t),function(t){let n=Ee();for(let[e,t]of T)n.some(t=>t.id===e)||(s.remove(t.group),t.dispose(),T.delete(e));n.forEach(n=>{if(!T.has(n.id)){let t=function(e){let t=r7[e%r7.length],n=new ci,r=new ci;n.add(r);let i=(e,t=r,n=[0,0,0])=>{let i=new dc(e,u6);return i.castShadow=!0,i.position.set(...n),t.add(i),i};i(o7(`torso${e}`,e=>e.cone(.2,.17,.6,t,{at:[0,1.15,0],scale:[1,1,.66]}).cone(.09,.2,.09,t,{at:[0,1.49,0],scale:[1,1,.66]}).cone(.174,.18,.1,2499101,{at:[0,.86,0],scale:[1,1,.68]}).box(.36,.035,.27,0xb8b49c,{at:[0,1.12,0]}).box(.27,.36,.12,2894370,{at:[0,1.2,.17]})));let a=i(o7(`head`,e=>e.ball(.105,9071188,{at:[0,.1,0],scale:[.9,1.15,1]},12).add(new pu(.135,14,8,0,Math.PI*2,0,i7),0xb39a34,{at:[0,.135,0]}).cone(.165,.168,.014,0xb39a34,{at:[0,.137,-.012]},14)),r,[0,1.56,0]),o=(e,t,n,r,i)=>o7(e,e=>e.cone(i,i*.8,r,t,{at:[0,-r/2,0]}).ball(i*1.1,n,{at:[0,-r-.02,0],scale:[1,.9,1.4]})),s=[-.09,.09].map(e=>i(o(`leg`,2369323,1380879,.8,.078),r,[e,.86,0]));i(o(`arm${e}`,t,9071188,.58,.055),r,[-.24,1.42,0]).rotation.z=-.12;let c=i(o(`arm${e}`,t,9071188,.58,.055),r,[.22,1.42,0]),l=new ci;l.position.set(.2,1.24,-.52),r.add(l),i(o7(`torch`,e=>e.tube(.022,.2,1907999,{turn:[i7,0,0]}).cone(.024,.036,.06,2763308,{at:[0,0,-.12],turn:[i7,0,0]})),l);let u=new dc(new _l(1.35,4,20,1,!0).translate(0,-2,0).rotateX(i7),new Cu({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{level:{value:1}},vertexShader:`varying float vFar; void main() { vFar = -position.z / 4.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float level; varying float vFar; void main() { float f = 1.0 - vFar; gl_FragColor = vec4(vec3(1.0, 0.9, 0.72) * f * f * 0.055 * level, 1.0); }`}));u.position.z=-.14;let d=new dc(new hl(.03,12).rotateY(Math.PI),new bs({color:new q(3,2.7,2.1)}));d.position.z=-.152,l.add(u,d);let f=0,p=null,m=0,h=0,g=new K;return{group:n,light(e,t,n){let r=t.light&&!t.down&&t.hidden<0&&!t.escaped;if(e.intensity=r?ev.intensity*.75:0,!r)return;l.getWorldPosition(e.position),g.set(0,0,-1).applyQuaternion(l.getWorldQuaternion(new ln)),e.target.position.copy(e.position).add(g);let i=Math.hypot(g.x,g.z)||1;e.distance=hv(n,e.position.x,e.position.z,g.x/i,g.z/i,ev.range,n.tileSize??S0.tileSize)/i+2},update(e,t){n.visible=!t.escaped&&t.hidden<0,n.position.set(t.x,0,t.z),n.rotation.y=t.yaw;let i=p?Math.min(.5,Math.hypot(t.x-p.x,t.z-p.z)):0;p={x:t.x,z:t.z},f+=i*3.4;let o=Math.sin(f)*Math.min(1,i/Math.max(e,.001)/2)*.6;s[0].rotation.x=o,s[1].rotation.x=-o,m+=(+!!t.crouch-m)*Math.min(1,e*10),h+=(+!!t.down-h)*Math.min(1,e*5),r.position.y=-m*.42+h*.18,r.rotation.x=-m*.12+h*i7,s.forEach(e=>{e.scale.y=1-m*.42});let g=(t.pitch??0)*(1-h);a.rotation.x=g*.7,c.rotation.x=i7*.82+g,l.rotation.x=g;let _=t.light&&!t.down;u.visible=d.visible=_},dispose(){u.geometry.dispose(),u.material.dispose(),d.geometry.dispose(),d.material.dispose()}}}(e.view.players.indexOf(n));T.set(n.id,t),s.add(t.group)}T.get(n.id).update(t,n),he.has(n.id)||he.set(n.id,e3());let i=he.get(n.id)(n.x,n.z,T4[n.gait]??1/0);n.hidden<0&&!n.escaped&&g.walk(n.id,n.x,n.z,n.hp<45),i&&r.play(`stepMate`,{at:{x:n.x,y:.1,z:n.z},...E7[n.gait],volume:1.6})}),w.forEach((e,t)=>{n[t]?T.get(n[t].id).light(e,n[t],o.maze):e.intensity=0})}(t)}f.update(ee,l),D.update(t,l,{light:I}),pe=v.update(ee,l.position,d?.world.power&&!le,!!(Ce&&d?.world.power));let ve=Math.hypot(F.x,F.z)||1;y.update(t,l,{on:I&&!m?.down,hiding:ue,disturbed:Math.max(0,1-h/9),reach:hv(o.maze,l.position.x,l.position.z,F.x/ve,F.z/ve,12,u)}),ce-=t,S.group.visible=ce>0,ce>0&&(S.update(t,ee,`alert`),S.uniforms.vanish.value=0,ce<.12&&y.blackout(.35)),b.uniforms.time.value=ee,b.uniforms.beamAt.value.copy(y.beam.position),b.uniforms.beamTo.value.copy(y.forward),b.uniforms.level.value=y.level,b.uniforms.pixels.value=a.height;let ye=m&&!m.down&&!m.escaped&&m.hidden<0;C.camera.aspect=l.aspect,C.camera.updateProjectionMatrix(),C.update(t,ee,{light:y.level,bob:j.bob,visible:!!ye,lamp:+!!we(j.x,j.z),beamJitter:j.pitch*.2,carry:m?.carry?.what??null}),fe=fe.map(e=>e-t).filter(e=>e>-.5);let be=+!!fe.some(e=>e<0);re+=Math.sign(ie-re)*Math.min(Math.abs(ie-re),t*.9),z=Math.max(0,z-t*.35),ae+=t*A.bpm/60;let xe=n.uniforms;if(xe.time.value=ee%1e3,xe.fear.value+=(((le?0:M.fear)/100)**1.3-xe.fear.value)*Math.min(1,t*3),xe.beat.value=Math.exp(-(ae%1)*6),xe.hurt.value=m?Math.max(z,m.hp<40?.45:0):0,xe.tear.value=de,xe.dark.value=Math.max(re,be),xe.flash.value=(Ce?.flash??0)**2,n.render([s,l],[C.scene,C.camera],{dt:t,light:{position:y.beam.position,forward:y.forward,level:y.level}}),dt(m,{distance:h,heart:A}),m&&function(t,n){let{world:r}=e.view;Se?.update([j,...Ee().filter(e=>!e.escaped)]),i.place(Se?Se.here?.name??``:function(e,t,n){let[r,i]=[Math.floor(t/S0.tileSize),Math.floor(n/S0.tileSize)],a=Tv(e.rooms,r,i);return a?Sv[a.type]:`${bv[wv(e.maze,r,i)].name} corridors`}(o,j.x,j.z)),i.plan(Se&&o,Se,{me:{x:j.x,z:j.z,yaw:j.yaw},team:Ee().filter(e=>!e.escaped),isDone:e=>Ce.isDone(e),exitOpen:r.power}),i.task(Ce&&!t.down&&!t.escaped&&!le?Ce.task(t,Se.here):``),L=t.down||t.escaped||le||!n?null:d3(o,r,{eye:l.position,look:F,me:t,others:Ee()}),i.prompt(L&&{key:L.blocked?``:`E`,text:L.label,progress:L.hold?te/L.hold:0}),i.vitals({health:t.hp,fear:M.fear,stamina:M.stamina}),i.locker(t.hidden>=0);let a=r.notes.filter(Boolean).length;i.objective(Ce?Ce.objective():r.door===1?`Get out through the blast door`:r.door>0?`Survive until the door opens`:a<o.notes.length?`Pages ${a} of ${o.notes.length}${r.power?``:`, breakers ${r.breakers.filter(Boolean).length} of 2`}`:r.power?`Enter the code at the blast door`:`Breakers ${r.breakers.filter(Boolean).length} of 2`);let s=Ee().filter(e=>e.down&&!e.escaped);i.markers(t.down||t.escaped||le?[]:s.map(e=>({...function(e,t){f5.set(t.x,t.y,t.z).applyMatrix4(e.matrixWorldInverse);let n=f5.z>-.1,r,i;return n?(r=f5.x<0?-.88:u5,i=0):(f5.applyMatrix4(e.projectionMatrix),r=cn.clamp(f5.x,-.88,u5),i=cn.clamp(f5.y,-.78,d5)),{x:(r+1)/2,y:(1-i)/2}}(l,{x:e.x,y:.9,z:e.z}),text:`${e.name||`Teammate`} is down, ${Math.round(Math.hypot(e.x-j.x,e.z-j.z))} m`}))),i.names(t.escaped||le?[]:Ee().map(e=>{if(!e.name||e.down||e.escaped||e.hidden>=0)return null;let t=_5(l,{x:e.x,z:e.z,height:e.crouch?1.42:1.84});return t&&gv(o.maze,l.position.x,l.position.z,e.x,e.z,u)?{...t,text:e.name}:null})),i.down(t.down&&!le&&e.role!==`solo`?Math.ceil(t.getsUpIn):null),i.team(Ee().map((e,t)=>({name:e.name||`Teammate ${t+1}`,state:e.escaped?`out`:e.down?`DOWN`:e.hidden>=0?`hiding`:`${e.hp}`})))}(m,c),m&&c&&!le&&!m.down){let e=N.update(t,{fear:M.fear,hunted:O||h<7});e&&ut(e);let n=P.update(t,{fear:M.fear,hunted:O||h<7});n&&!D.start(n,l,j.yaw)&&P.missed(n)}},knownDigits:B,card(){if(Ce)return Ce.card();let t=o.notes.filter((t,n)=>e.view?.world.notes[n]).map(e=>({...ve(e),note:`The ${i6[e.position]} number is ${e.digit}`}));return t.length?t:[{title:`No pages yet`,text:`Four pages are down here somewhere, each with one number of the door code.`}]},keyDown(t){j.keyDown(t),t===`KeyF`&&(Te()?.hidden>=0||(I=!I,r.play(`click`,{volume:.5}))),t===`KeyM`&&(Se?i.togglePlan():i.toast(s6.noPlan)),t===`KeyC`&&Te()?.hidden<0&&(j.crouch=!j.crouch),t===`KeyE`&&(ne=!0,!L||L.blocked||L.hold||(L.type===`keypad`?i.openKeypad(B()):e.act({type:L.type,c:L.c,i:L.i})))},keyUp(e){j.keyUp(e),e===`KeyE`&&(ne=!1)},swing:function(){let t=Te();!t||t.down||t.escaped||t.hidden>=0||C.swinging||(M.trySwing()?(C.swing(),r.play(`swing`,{volume:.8}),setTimeout(()=>e.act({type:`swing`}),140)):r.play(`gasp`,{volume:.4}))},scare:ut,dispose(){ue=!0;for(let e of[d,f,p,v,y,x,S,h,g,D])e.dispose();E?.dispose();for(let e of T.values())e.dispose();for(let e of[s,C.scene])e.traverse(e=>e.geometry?.dispose());b.points.material.dispose()}}}function i9(e,{lessMotion:t=!1}={}){let n={volume:.8,mouse:1,motionBlur:!t,effects:!0,best:null,knowsHow:!1,name:``,map:`shelter`};try{return{...n,...Object(JSON.parse(e))}}catch{return n}}var a9=`"Segoe UI", system-ui, sans-serif`;function o9(e,t,n,{me:r,team:i,isDone:a,exitOpen:o}){let{maze:s}=t,c=s.tileSize,l=e.getContext(`2d`),u=e.width/s.width,d=e=>e/c*u;l.setTransform(1,0,0,1,0,0),l.fillStyle=`#0b0e10`,l.fillRect(0,0,e.width,e.height);let f=(e,t,n)=>{l.fillStyle=n,l.fillRect(Math.floor(e*u),Math.floor(t*u),Math.ceil(u)+1,Math.ceil(u)+1)};for(let e=0;e<s.height;e++)for(let t=0;t<s.width;t++)s.tiles[e*s.width+t]||f(t,e,`#5d646a`);for(let e of t.rooms){let t=a(e.type)?e5[e.wing]:n.visited.has(e.type)?`#4a4038`:`#262c30`;for(let n=e.tz;n<e.tz+e.th;n++)for(let r=e.tx;r<e.tx+e.tw;r++)s.tiles[n*s.width+r]||f(r,n,t)}l.textAlign=`center`,l.textBaseline=`middle`;for(let e of t.rooms){let t=n.visited.has(e.type),[r,i]=[(e.tx+e.tw/2)*u,(e.tz+Math.min(e.th,5)/2)*u];l.fillStyle=t?`#fff`:`#aeb6ba`,l.font=`600 ${u*1.25}px ${a9}`;let o=e.type===`reception`?`the bell`:a(e.type)?`gone home`:t?`still waiting`:``;l.fillText(e.name,r,i-(o?u*.6:0),e.tw*u-8),l.font=`${u*.95}px ${a9}`,o&&l.fillText(o,r,i+u*.75)}(n.exitSeen||o)&&((t,n,r)=>{let[i,a]=[d(t.x+t.nx*.9),d(t.z+t.nz*.9)];l.font=`700 ${u}px ${a9}`;let o=l.measureText(n).width+u*.7,s=Math.min(e.width-o-2,Math.max(2,i-o/2));l.fillStyle=r,l.fillRect(s,a-u*.75,o,u*1.5),l.fillStyle=`#fff`,l.fillText(n,s+o/2,a+1)})(t.exit,`EXIT`,o?`#1f7a3d`:`#b02a1a`);for(let e of i)l.fillStyle=`#ffd98a`,l.beginPath(),l.arc(d(e.x),d(e.z),u*.5,0,7),l.fill(),l.font=`600 ${u}px ${a9}`,l.fillText(e.name||`Teammate`,d(e.x),d(e.z)-u*1.2);l.save(),l.translate(d(r.x),d(r.z)),l.rotate(-r.yaw),l.beginPath(),l.moveTo(0,-u*1.05),l.lineTo(u*.75,u*.8),l.lineTo(0,u*.4),l.lineTo(-u*.75,u*.8),l.closePath(),l.fillStyle=`#ff4a33`,l.strokeStyle=`#fff`,l.lineWidth=2,l.fill(),l.stroke(),l.restore()}var s9=e=>document.querySelector(e);function c9({onCode:e,onBeep:t}){let n={root:s9(`#hud`),prompt:s9(`#prompt`),toast:s9(`#toast`),objective:s9(`#objective`),place:s9(`#place`),task:s9(`#task`),plan:s9(`#plan`),planCanvas:s9(`#plan-canvas`),team:s9(`#team`),stamina:s9(`#stamina`),health:s9(`#health`),fear:s9(`#fear`),locker:s9(`#locker`),page:s9(`#page`),pageTitle:s9(`#page-title`),pageText:s9(`#page-text`),pageDigit:s9(`#page-digit`),pageAgain:s9(`#page-again`),keypad:s9(`#keypad`),digits:s9(`#digits`),known:s9(`#known`),keypadMessage:s9(`#keypad-message`),journal:s9(`#journal`),down:s9(`#down`),downTime:s9(`#down-time`),markers:[...document.querySelectorAll(`.marker`)],names:[...document.querySelectorAll(`.name-tag`)]},r=new Map,i=(e,t)=>{r.get(e)!==t&&(r.set(e,t),e.textContent=t)},a=0,o=0,s=``,c=()=>i(n.digits,s.padEnd(4,`–`).split(``).join(` `)),l={show(e){n.root.hidden=!e,e||(l.closePage(),l.closeKeypad(),l.journal(null),l.locker(!1),l.place(``),l.task(``),l.closePlan(),l.down(null),l.markers([]),l.names([]),n.toast.classList.remove(`on`))},get reading(){return!n.page.hidden},get typing(){return!n.keypad.hidden},toast(e,t=5,r=!1){e&&(i(n.toast,e),n.toast.classList.toggle(`urgent`,r),n.toast.classList.add(`on`),a=performance.now()+t*1e3)},prompt(e){n.prompt.classList.toggle(`on`,!!e),e&&(i(n.prompt,e.key?`[${e.key}] ${e.text}`:e.text),n.prompt.style.setProperty(`--progress`,e.progress))},objective(e){i(n.objective,e)},place(e){i(n.place,e)},task(e){i(n.task,e)},get planOpen(){return!n.plan.hidden},togglePlan(){n.plan.hidden=!n.plan.hidden,o=0},closePlan(){n.plan.hidden=!0},plan(e,t,r){!e||n.plan.hidden||performance.now()-o<100||(o=performance.now(),o9(n.planCanvas,e,t,r))},vitals({health:e,fear:t,stamina:i}){for(let[a,o]of[[n.health,e],[n.fear,t],[n.stamina,i]]){let e=Math.round(o);r.get(a)!==e&&(r.set(a,e),a.style.setProperty(`--level`,e/100))}n.health.classList.toggle(`bad`,e<45),n.fear.classList.toggle(`bad`,t>65),n.stamina.classList.toggle(`on`,i<99),performance.now()>a&&n.toast.classList.remove(`on`)},team(e){i(n.team,e.map(e=>`${e.name}: ${e.state}`).join(`
`))},down(e){n.down.hidden=e===null,e!==null&&i(n.downTime,`If nobody comes, you get up alone in ${Math.max(0,e)} s.`)},markers(e){n.markers.forEach((t,n)=>{t.classList.toggle(`on`,!!e[n]),e[n]&&(i(t,e[n].text),t.style.left=`${e[n].x*100}%`,t.style.top=`${e[n].y*100}%`,t.style.translate=`${-e[n].x*100}% -50%`)})},names(e){n.names.forEach((t,n)=>{t.classList.toggle(`on`,!!e[n]),e[n]&&(i(t,e[n].text),t.style.left=`${e[n].x*100}%`,t.style.top=`${e[n].y*100}%`)})},locker(e){n.locker.classList.toggle(`on`,e)},openPage({title:e,text:t,note:r,again:a=!0}){n.pageAgain.hidden=!a,i(n.pageTitle,e),i(n.pageText,t),i(n.pageDigit,r),n.page.hidden=!1},closePage(){n.page.hidden=!0},openKeypad(e){s=``,c(),i(n.known,`From the pages: ${e.join(` `)}`),i(n.keypadMessage,`Type the number. Backspace to correct, E to step away.`),n.keypad.hidden=!1},closeKeypad(){n.keypad.hidden=!0},keypadMessage(e){s=``,c(),i(n.keypadMessage,e)},keypadKey(n){let r=/^(?:Digit|Numpad)(\d)$/.exec(n.code)?.[1];r&&s.length<4?(s+=r,t(),c(),s.length===4&&e(s)):n.code===`Backspace`&&(s=s.slice(0,-1),c())},journal(e){n.journal.hidden=!e,e&&(n.journal.classList.toggle(`many`,e.length>6),n.journal.replaceChildren(...e.map(({title:e,text:t,note:n,dim:r})=>{let i=document.createElement(`article`);i.classList.toggle(`dim`,!!r);for(let[r,a]of[[`h2`,e],[`p`,t],[`strong`,n]])a&&i.append(Object.assign(document.createElement(r),{textContent:a}));return i})))}};return l}var l9=e=>e.match(/assets\/(index-[\w-]+\.js)/)?.[1]??null;function u9({running:e,readPage:t,goTo:n,memory:r}){return{async check(){if(!e)return;let i=l9(await t().catch(()=>``));i&&i!==e&&r.getItem(`moved-to`)!==i&&(r.setItem(`moved-to`,i),n(i))}}}var d9=.014,f9=.8,p9=.6,m9=.01,h9={level:0};gp.basic.fragmentShader=gp.basic.fragmentShader.replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
  #ifdef OPAQUE
    gl_FragColor.a = 2.0;
  #endif`);var g9=`
  varying vec2 vUv;
  uniform vec2 range; // nearest and furthest the camera sees
  uniform vec2 lens; // half the view at one metre: width, height
  // Metres in front of the camera.
  float metres(float depth) { return range.x * range.y / (range.y - depth * (range.y - range.x)); }
  vec3 place(vec2 uv, float far) { return vec3((uv * 2.0 - 1.0) * lens * far, -far); }
  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }`,_9=`
  uniform sampler2D depth;
  uniform vec2 texel;
  const float REACH = 0.6;
  void main() {
    float d = texture2D(depth, vUv).r;
    float far = metres(d);
    if (d < ${m9} || far > 22.0) { gl_FragColor = vec4(1.0, far, 0.0, 1.0); return; }
    vec3 p = place(vUv, far);
    vec2 a = vec2(texel.x, 0.0), b = vec2(0.0, texel.y);
    float l = metres(textureLod(depth, vUv - a, 0.0).r), r = metres(textureLod(depth, vUv + a, 0.0).r);
    float u = metres(textureLod(depth, vUv + b, 0.0).r), n = metres(textureLod(depth, vUv - b, 0.0).r);
    vec3 dx = abs(r - far) < abs(far - l) ? place(vUv + a, r) - p : p - place(vUv - a, l);
    vec3 dy = abs(u - far) < abs(far - n) ? place(vUv + b, u) - p : p - place(vUv - b, n);
    vec3 normal = normalize(cross(dx, dy));

    float size = min(REACH / (far * lens.y * 2.0), 0.3);
    float spin = 6.2832 * fract(52.9829 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
    float filled = 0.0;
    for (int i = 0; i < 8; i++) {
      float turn = spin + float(i) * 2.39996;
      vec2 at = vUv + vec2(cos(turn) * lens.y / lens.x, sin(turn)) * size * sqrt((float(i) + 0.5) / 8.0);
      vec3 to = place(at, metres(textureLod(depth, at, 0.0).r)) - p;
      float away = length(to);
      filled += max(0.0, dot(normal, to) / (away + 0.02) - 0.1) * (1.0 - smoothstep(REACH * 0.5, REACH * 1.4, away));
    }
    gl_FragColor = vec4(clamp(1.0 - filled * 0.45, 0.0, 1.0), far, 0.0, 1.0);
  }`,v9=`
  uniform sampler2D picture;
  uniform vec2 texel;
  void main() {
    float far = texture2D(picture, vUv).g;
    float sum = 0.0, weight = 0.0001;
    for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) {
      vec2 one = texture2D(picture, vUv + vec2(float(x), float(y)) * 1.4 * texel).rg;
      float same = max(0.0, 1.0 - abs(one.g - far) / (0.08 + far * 0.06));
      sum += one.r * same;
      weight += same;
    }
    gl_FragColor = vec4(weight > 0.01 ? sum / weight : 1.0, far, 0.0, 1.0);
  }`,y9=`
  uniform sampler2D picture, depth;
  uniform vec2 texel;
  uniform vec3 beamAt, beamTo; // seen from the camera
  uniform float level, time;
  uniform mat4 cameraWorld;

  // Slow swirls of dust, 0 to 1. Waves bent by other waves: much cheaper than real noise.
  float swirl(vec3 p) {
    p += 1.3 * sin(p.yzx * 1.7 + vec3(time * 0.31, time * 0.23, -time * 0.27));
    return 0.5 + 0.5 * sin(p.x * 2.1 + time * 0.2) * sin(p.y * 2.6 - time * 0.17) * sin(p.z * 2.3 + 1.0) + 0.18 * sin(p.x * 5.3 + p.z * 4.7);
  }

  void main() {
    vec3 bright = vec3(0.0);
    float weight = 0.0001;
    for (int i = 0; i < 4; i++) {
      vec4 one = texture2D(picture, vUv + (vec2(float(i & 1), float(i >> 1)) * 2.0 - 1.0) * texel);
      vec3 own = min(one.rgb, vec3(6.0)) * clamp(one.a - 1.0, 0.0, 1.0);
      float calm = 1.0 / (1.0 + max(own.r, max(own.g, own.b))); // single hot pixels would flicker
      bright += own * calm;
      weight += calm;
    }

    float dust = 0.0;
    if (level > 0.0) {
      vec3 ray = place(vUv, 1.0);
      float far = min(metres(texture2D(depth, vUv).r), 9.0);
      float stride = far / 10.0;
      float t = stride * hash(gl_FragCoord.xy + fract(time) * 61.0);
      for (int i = 0; i < 10; i++, t += stride) {
        vec3 p = ray * t;
        vec3 away = p - beamAt;
        float d = length(away);
        float inside = smoothstep(0.955, 0.9995, dot(away / d, beamTo));
        if (inside <= 0.0) continue;
        vec3 w = (cameraWorld * vec4(p, 1.0)).xyz;
        float air = 0.1 + 1.8 * clamp(swirl(w), 0.0, 1.0);
        dust += inside * air * stride * smoothstep(0.1, 0.6, d) / (0.5 + d * 0.8) * exp(-d * 0.16);
      }
    }
    gl_FragColor = vec4(bright / weight, dust * level);
  }`,b9=`
  uniform sampler2D picture;
  uniform vec2 direction;
  void main() {
    gl_FragColor = texture2D(picture, vUv) * 0.227
      + (texture2D(picture, vUv + direction * 1.385) + texture2D(picture, vUv - direction * 1.385)) * 0.3162
      + (texture2D(picture, vUv + direction * 3.231) + texture2D(picture, vUv - direction * 3.231)) * 0.0703;
  }`,x9=`
  uniform sampler2D picture, depth;
  uniform mat4 reproject;
  uniform vec2 texel;
  uniform float smear, time;
  void main() {
    float d = textureLod(depth, vUv, 0.0).r;
    gl_FragColor = vec4(0.0);
    vec4 was = reproject * vec4(vUv * 2.0 - 1.0, max(d, ${m9}) * 2.0 - 1.0, 1.0);
    vec2 way = (vUv - (was.xy / was.w * 0.5 + 0.5)) * smear;
    way *= min(1.0, 0.06 / max(length(way), 0.0001));
    float use = smoothstep(1.0, 4.0, length(way / texel));
    if (use <= 0.0) return;
    float shift = hash(gl_FragCoord.xy + fract(time * 3.7) * 97.0) - 0.5;
    vec3 sum = vec3(0.0);
    float weight = 0.0001;
    for (int i = 0; i < 8; i++) {
      vec2 at = vUv + way * ((float(i) + 0.5 + shift) / 8.0 - 0.5);
      float world = step(${m9}, textureLod(depth, at, 0.0).r);
      sum += min(textureLod(picture, at, 0.0).rgb, vec3(20.0)) * world;
      weight += world;
    }
    gl_FragColor = vec4(sum / weight, weight > 0.5 ? use : 0.0);
  }`,S9=`
  uniform sampler2D picture, depth, corners, glow, haze, smeared;
  uniform float time, aspect, fear, beat, hurt, tear, dark, flash, smear, effects;

  void main() {
    vec2 centred = vUv - 0.5;
    float edge = dot(centred, centred);
    vec2 uv = vUv;

    // Fear makes the walls breathe.
    uv += vec2(sin(uv.y * 11.0 + time * 1.7), cos(uv.x * 9.0 + time * 1.3)) * 0.0045 * fear * fear;
    uv -= centred * beat * fear * 0.012;
    // Close to her, the picture tears.
    float band = hash(vec2(floor(uv.y * 44.0), floor(time * 22.0)));
    uv.x += step(1.0 - tear * 0.4, band) * (hash(vec2(band, floor(time * 22.0))) - 0.5) * 0.09 * tear;

    vec2 split = centred * (0.0022 + edge * 0.006 + fear * 0.005 + tear * 0.012);
    vec4 here = texture2D(picture, uv);
    vec3 middle = here.rgb;
    vec3 color = vec3(texture2D(picture, uv + split).r, middle.g, texture2D(picture, uv - split).b);

    if (smear > 0.0 && texture2D(depth, uv).r >= ${m9}) {
      vec4 trail = texture2D(smeared, uv);
      color += (trail.rgb - middle) * trail.a;
    }

    if (effects > 0.0) {
      color *= mix(texture2D(corners, uv).r, 1.0, clamp(here.a - 1.0, 0.0, 1.0)); // what glows has no dark corners
      vec4 near = texture2D(glow, uv);
      color += near.rgb * 0.45 + texture2D(haze, uv).rgb * 0.9;
      color += vec3(1.0, 0.92, 0.76) * near.a * 0.06;
    }

    gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    color = gl_FragColor.rgb;

    float grey = dot(color, vec3(0.3, 0.59, 0.11));
    color = mix(color, vec3(grey), fear * 0.4);

    float round = length(centred * vec2(mix(1.0, aspect, 0.35), 1.0));
    color *= 1.0 - smoothstep(0.32 - fear * 0.16, 0.86 - fear * 0.24, round) * (0.62 + 0.36 * fear);

    float grain = hash(gl_FragCoord.xy + fract(time * 7.13) * 911.0) - 0.5;
    color += grain * (0.028 + 0.05 * grey + 0.045 * fear + 0.22 * tear);
    color = mix(color, vec3(0.32, 0.0, 0.0) * (0.35 + grey), hurt * smoothstep(0.1, 0.62, round));
    gl_FragColor = vec4(mix(color * (1.0 - dark), vec3(0.93, 0.97, 1.0), flash), 1.0);
  }`,C9=1,w9=2,T9=.125,E9=.5;function eS({maxScale:e,minScale:t,minFps:n}){let r=0,i=0,a=0,o={scale:e,sample(e){return e>E9?(r=i=a=0,!1):(r+=e,i++,r<C9||(a=i/r<n?a+1:0,r=i=0,a<w9||o.scale<=t)?!1:(a=0,o.scale=Math.max(t,o.scale-T9),!0))}};return o}var tS=`modulepreload`,nS={},rS={},iS=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},aS=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return iS(nS,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?rS[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:tS,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete rS[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(rS[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},oS=.05,sS=25e3,cS=10,lS=300,uS=/^(Escape|Tab|F\d+|(Shift|Control|Alt|Meta)(Left|Right)|ContextMenu|PrintScreen|CapsLock|(Audio|Media|Volume|Browser).*)$/,$=e=>document.querySelector(e),dS=$(`#game`);setTimeout(()=>{try{fS()}catch(e){console.error(e),$(`#loading`).textContent=`This game needs WebGL 2. Update your browser, or turn on "Use graphics acceleration" in its settings.`}},30);function fS(){let e=new E1({canvas:dS,antialias:!1,powerPreference:`high-performance`});e.toneMapping=4,e.shadowMap.enabled=!0,e.autoClear=!1;let t=function(e){let t=(e={})=>new nr(1,1,{type:v,magFilter:c,minFilter:c,depthBuffer:!1,...e}),n=t({depthBuffer:!0,depthTexture:new dl(1,1)}),r=t(),[i,a]=[t({format:j}),t({format:j})],[o,s]=[t(),t()],[l,u]=[t(),t()],d={value:new G},f={value:new G},p={value:new G},m={value:0},h={value:n.texture},g={value:n.depthTexture},_=function(){let e=new ar,t=new ar,n=new ar,r=new K,i=new K,a=new ln,o=new ln,s=!1,c={reproject:e,amount:0,step(l,u){t.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r.setFromMatrixPosition(l.matrixWorld),a.setFromRotationMatrix(l.matrixWorld);let d=!s||r.distanceTo(i)>f9||a.angleTo(o)>p9;c.amount=d||u<=0?0:d9/u,e.copy(t).invert().premultiply(n),n.copy(t),i.copy(r),o.copy(a),s=!0}};return c}(),y={value:0},b={picture:h,depth:g,time:m,range:d,lens:f,smeared:{value:r.texture},corners:{value:a.texture},glow:{value:s.texture},haze:{value:u.texture},smear:y,effects:{value:1},aspect:{value:1},fear:{value:0},beat:{value:0},hurt:{value:0},tear:{value:0},dark:{value:0},flash:{value:0}},x=(e,t)=>new Cu({uniforms:{range:d,lens:f,...t},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:g9+e}),S=x(S9,b),C=x(_9,{depth:g,texel:p}),w=x(v9,{picture:{value:i.texture},texel:{value:new G}}),T={at:new K,to:new K,level:{value:0},world:{value:null}},E=x(x9,{picture:h,depth:g,texel:p,time:m,smear:y,reproject:{value:_.reproject}}),D=x(y9,{picture:h,depth:g,texel:p,time:m,level:T.level,beamAt:{value:T.at},beamTo:{value:T.to},cameraWorld:T.world}),O=x(b9,{picture:{value:null},direction:{value:new G}}),k=new ho;k.setAttribute(`position`,new eo([-1,-1,0,3,-1,0,-1,3,0],3)),k.setAttribute(`uv`,new eo([0,0,2,0,0,2],2));let A=new dc(k,S);A.frustumCulled=!1;let M=new rf,N={motionBlur:!0,effects:!0};function P(t,n){A.material=t,e.setRenderTarget(n),e.render(A,M)}function F(e,t,n){let{direction:r,picture:i}=O.uniforms;i.value=e.texture,r.value.set(1/n.width,0),P(O,t),i.value=t.texture,r.value.set(0,1/n.height),P(O,n)}return{uniforms:b,choose(e){Object.assign(N,e)},setSize(e,t,c){let[d,f]=[Math.max(1,Math.round(e*c)),Math.max(1,Math.round(t*c))],m=(e,...t)=>t.forEach(t=>t.setSize(Math.max(1,Math.round(d/e)),Math.max(1,Math.round(f/e))));n.setSize(d,f),m(2,r),m(3,i,a),m(4,o,s),m(8,l,u),p.value.set(1/d,1/f),w.uniforms.texel.value.set(1/a.width,1/a.height),b.aspect.value=e/t},render([t,c],[p,m],{dt:h=0,light:g=h9}={}){let v=e.getContext();e.setRenderTarget(n),e.clear(),e.render(t,c),v.depthRange(0,m9),e.render(p,m),v.depthRange(0,1),_.step(c,h),y.value=N.motionBlur?_.amount:0,y.value>0&&P(E,r),b.effects.value=+!!N.effects,N.effects&&function(e,t){d.value.set(e.near,e.far);let n=Math.tan(cn.degToRad(e.fov/2));f.value.set(n*e.aspect,n),P(C,i),P(w,a),T.level.value=t.level,t.level>0&&(T.at.copy(t.position).applyMatrix4(e.matrixWorldInverse),T.to.copy(t.forward).transformDirection(e.matrixWorldInverse)),T.world.value=e.matrixWorld,P(D,s),F(s,o,s),F(s,l,u)}(c,g),P(S,null)}}}(e),n=function(){let e=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=12,t.attack.value=.002;let n=e.createGain(),r=e.createWaveShaper();r.curve=Float32Array.from({length:1025},(e,t)=>Math.tanh((t/512-1)*3)*.9);let i=e.createGain();i.gain.value=1/3,t.connect(i).connect(r).connect(n).connect(e.destination);let a=e.createConvolver();a.buffer=function(e){let t=e.createBuffer(2,e.sampleRate*2.8,e.sampleRate);for(let e=0;e<2;e++){let n=t.getChannelData(e),r=0;for(let e=0;e<n.length;e++){let t=e/n.length;r+=(Math.random()*2-1-r)*(.75-t*.65),n[e]=r*(1-t)**3.2}}return t}(e),a.connect(t);let o=()=>!1,s={x:0,z:0},c=(t,n)=>{let r=e.createGain();return r.gain.value=t,n&&r.connect(n),r},l=(t,n,r=.1)=>t.setTargetAtTime(n,e.currentTime,r);function u({hrtf:n=!1,reach:r=1.6,echo:i=.5}={}){let s=e.createPanner();s.panningModel=n?`HRTF`:`equalpower`,s.distanceModel=`inverse`,s.refDistance=r,s.rolloffFactor=1.3;let u=e.createBiquadFilter();u.type=`lowpass`,u.frequency.value=18e3;let d=c(i,a);return u.connect(s).connect(t),s.connect(d),{input:u,moveTo(e,t,n=x0){s.positionX.value=e,s.positionY.value=n,s.positionZ.value=t,l(u.frequency,o(e,t)?850:18e3,.08)},dispose(){s.disconnect(),d.disconnect()}}}function d(n,{at:r,volume:i=1,delay:o=0,echo:s,...l}={}){if(e.state!==`running`)return;let d=e.currentTime+o,f=c(i),p=null;r?((p=u({hrtf:!0,echo:s})).moveTo(r.x,r.z,r.y),f.connect(p.input)):(f.connect(t),s&&f.connect(c(s,a)));let m=u0[n](e,f,d,l);setTimeout(()=>{f.disconnect(),p?.dispose()},(o+m+.5)*1e3)}let f=u({reach:.7,echo:.15}),p=c(0,f.input),m=e.createBiquadFilter();m.type=`bandpass`,m.frequency.value=900,m.Q.value=.8,m.connect(p);for(let t of[100,200.6])i0(e,m,0,1e9,`sawtooth`,t);let h=u({hrtf:!0,reach:3.4,echo:.9}),g=c(0,h.input),_=c(0);for(let[t,n,r]of[[290,5,1],[620,5,.35],[2300,7,.05]]){let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=t,i.Q.value=n,_.connect(i).connect(c(r*2.2,g))}let v=[1,1.004].map(t=>({ratio:t,osc:i0(e,_,0,1e9,`sawtooth`,220)})),y=c(3);i0(e,y,0,1e9,`sine`,4.6);for(let{osc:e}of v)y.connect(e.frequency);r0(e,c(.12,_),0,1e9);let b=0,x=0,S=function(){let e=0,t=0;return{next(n){if(n<t)return null;let[r,i]=l0[e];return e=(e+1)%l0.length,t=n+i*p0*(1.05+Math.sin(n*.4)*.22)+(e%m0===0?h0:0),r||null}}}(),C=function(){let e=0;return{ring(t,n){let r=y0*Math.max(0,Math.min(1,(v0-n)/5));return!r||t<e?0:(e=t+b0,r)}}}(),w=0,T=0,E=0,D=8;return{ctx:e,master:n,play:d,resume:()=>e.resume(),setVolume(e){l(n.gain,e,.05)},setBlocker(e){o=e},listen(t){s.x=t.position.x,s.z=t.position.z;let n=t.matrixWorld.elements,r=e.listener;r.positionX?(r.positionX.value=t.position.x,r.positionY.value=t.position.y,r.positionZ.value=t.position.z,r.forwardX.value=-n[8],r.forwardY.value=-n[9],r.forwardZ.value=-n[10],r.upX.value=n[4],r.upY.value=n[5],r.upZ.value=n[6]):(r.setPosition(t.position.x,t.position.y,t.position.z),r.setOrientation(-n[8],-n[9],-n[10],n[4],n[5],n[6]))},update({inside:t,nurse:n,heart:r,breath:i=0,lamp:a,phone:o,musicBox:c}){if(e.state!==`running`)return;let u=e.currentTime,m=n?.humming?_0(Math.hypot(n.x-s.x,n.z-s.z)):0;n?.humming&&function(){if(e.currentTime<x-.1)return;let t=Math.max(e.currentTime,x),[n,r]=l0[b],i=r*g0;if(n){let e=440*2**((n-12-69)/12);for(let{ratio:n,osc:r}of v)r.frequency.setTargetAtTime(e*n,t,.045);_.gain.setTargetAtTime(.5,t,.09),_.gain.setTargetAtTime(.12,t+i*.78,.1)}else _.gain.setTargetAtTime(0,t,.1);x=t+i,b=(b+1)%l0.length}(),l(g.gain,m,n?.humming?.6:.03),n&&h.moveTo(n.x,n.z,1.9),n?.croaking&&u>E&&(d(`croak`,{at:{x:n.x,z:n.z,y:1.9},volume:1.3}),E=u+1.6+Math.random()*1.6),l(p.gain,a?a.brightness*.005:0,.12),a&&f.moveTo(a.x,a.z,2.4),r&&r.volume>0&&u>w&&(d(`heart`,{volume:r.volume*.9}),w=u+60/r.bpm),i>.05&&u>T&&(d(`breath`,{volume:.4+i*.6,effort:i}),T=u+2-i*.7);let y=o?C.ring(u,Math.hypot(o.x-s.x,o.z-s.z)):0;if(y&&d(`phone`,{at:{...o,y:.9},volume:y}),c){let e=S.next(u);e&&d(`musicBox`,{at:{x:c.x,z:c.z,y:2},note:e,volume:.6*(c.volume??1)})}if(t&&u>D){let[e,t]=[[`drip`,.7],[`drip`,.7],[`pipe`,.6],[`farDoor`,.35],[`scrape`,.25]][Math.floor(Math.random()*5)],n=Math.random()*Math.PI*2,r=7+Math.random()*12;d(e,{at:{x:s.x+Math.cos(n)*r,z:s.z+Math.sin(n)*r},volume:t*3,echo:1}),D=u+5+Math.random()*13}}}}(),r=i9(localStorage.getItem(`night-rounds`),{lessMotion:matchMedia(`(prefers-reduced-motion: reduce)`).matches}),i=eS(rv),a=function(e,t){let n=$(`#stats`),r=e.getContext(),i=r.getExtension(`WEBGL_debug_renderer_info`),a=i?r.getParameter(i.UNMASKED_RENDERER_WEBGL):`unknown graphics card`,o=0,s=0;return{toggle(){n.hidden=!n.hidden},frame(e){o++,(s+=e)<.5||(n.textContent=`${Math.round(o/s)} FPS, ${Math.round(t.scale*100)}% resolution
${a}`,o=s=0)}}}(e,i),o=new URLSearchParams(location.search).get(`seed`)?.toUpperCase(),s=null,l=null,u=null,d=`menu`,f=0,p=[],m=null,h=!1,g=0,_=null,y={width:1,height:1},b=c9({onCode:e=>s.act({type:`code`,code:e}),onBeep:()=>n.play(`beep`)});function x(e){d=e;for(let t of[`menu`,`lobby`,`intro`,`end`])$(`#${t}`).hidden=t!==e;$(`#pause`).hidden=!0,b.show(e===`play`)}function S(e){$(`#menu-message`).textContent=e}function C(r=``){clearTimeout(f),p.forEach(clearTimeout),m=null,s?.leave(),s=null,l?.dispose(),l=null,document.pointerLockElement&&document.exitPointerLock(),u??=function(){let r=s4(cv(),`shelter`),i={world:v4(r).state,nurse:{x:0,z:0,yaw:0,state:`dormant`},players:[]},a=r9({session:{role:`solo`,level:r,view:i,act(){},report(){}},renderer:e,post:t,audio:n,hud:b,onOver(){}}),o=0;return{draw(e){o+=e;let t=o%40/40,{player:n}=a,s=r.maze.spawn.yaw;n.yaw=s+Math.sin(o*.17)*.12,n.pitch=Math.sin(o*.23)*.03;let c=t>.42&&t<.55;i.nurse={x:n.x-Math.sin(s)*9,z:n.z-Math.cos(s)*9,yaw:s+Math.PI,state:c?`watching`:`gone`},a.draw(e,{size:y,free:!1})},dispose:()=>a.dispose()}}(),x(`menu`),S(r),T()}let w=u9({running:l9([...document.scripts].map(e=>e.src).join(` `)),readPage:async()=>(await fetch(`${location.pathname}?now=${Date.now()}`,{cache:`no-store`})).text(),goTo(e){if(d!==`menu`||document.activeElement?.matches(`input:not([type=radio])`)||!$(`#join-form`).hidden)return S(`A new version of the game is ready. Refresh the page to get it.`);let t=new URL(location.href);t.searchParams.set(`v`,e.slice(6,-3)),location.replace(t)},memory:sessionStorage});function T(){d===`menu`&&w.check()}document.addEventListener(`visibilitychange`,()=>{document.hidden||T()}),$(`#version`).textContent=`Version 1.6.0`;function E(e=cS){clearTimeout(g),dS.requestPointerLock()?.catch?.(()=>{D()&&($(`#pause-message`).textContent=e>1?`Going back in…`:`Your browser has not handed over the mouse. Click here again.`,e>1&&(g=setTimeout(()=>{D()&&E(e-1)},lS)))})}let D=()=>d===`play`&&!h&&$(`#help`).hidden&&$(`#settings`).hidden;function O(){s=C4({transport:null,seed:o||cv(),name:r.name,map:r.map}),s.start(),E()}async function k(e,t){S(`Connecting…`);let n;try{let{createTransport:t}=await aS(async()=>{let{createTransport:e}=await import(`./transport-qnNR0_5J.js`);return{createTransport:e}},[],import.meta.url);if(!navigator.onLine)throw Error(`offline`);n=t(e)}catch(e){console.warn(e),S(`Could not connect. Playing with friends needs the internet; playing alone does not.`);return}s=t?w4({transport:n,name:r.name}):C4({transport:n,seed:e,name:r.name,map:r.map}),S(``),$(`#room-code`).textContent=e,$(`#start`).hidden=t,A(),x(`lobby`),t&&(f=setTimeout(()=>{s?.connected||C(`Nobody answered in room ${e}. Check the code, and that the host is still in the lobby.`)},sS))}function A(){let e=s.role===`client`;$(`#lobby-title`).textContent=e?`Joining`:`Your room code`,$(`#lobby-count`).textContent=s.connected?`${s.count} of ${T0.maxPlayers} here`:`Looking for the host…`,$(`#lobby-names`).textContent=s.connected?s.names.filter(Boolean).join(`, `):``,$(`#lobby-map`).textContent=s.connected?`Map: ${a4[s.map].name}`:``,$(`#lobby-note`).textContent=e?s.connected?`Waiting for the host to start.`:`This can take up to 20 seconds.`:`Give this code to your friends. They choose Join a game and type it in.`}function M(){clearTimeout(f),l?.dispose(),u?.dispose(),u=null,l=r9({session:s,renderer:e,post:t,audio:n,hud:b,onOver:N}),l.player.sensitivity=r.mouse,x(`intro`),function(e){m=e,p.forEach(clearTimeout);let t=(s.map===`hospital`?sy:t6).INTRO.map(e=>Object.assign(document.createElement(`p`),{textContent:e}));$(`#intro-lines`).replaceChildren(...t),p=t.map((e,t)=>setTimeout(()=>e.classList.add(`on`),400+t*2300)),p.push(setTimeout(P,400+t.length*2300+1500))}(()=>{x(`play`),$(`#pause`).hidden=h,h||$(`#resume`).focus(),$(`#resume`).textContent=h?`Keep going`:`Go in`,b.toast((s.map===`hospital`?sy:t6).HINTS.start,7)})}function N(e,t){if(!s)return;let i=s.map===`hospital`,a=t.cases?.filter(e=>e.done).length,{title:o,text:c}=i?e===`dead`?yy:xy(a):e===`dead`?a6:o6,l=i?`bestHospital`:`best`,u=Math.floor(t.time/60),d=String(Math.floor(t.time%60)).padStart(2,`0`),f=`${i?`${a} of 11 patients went home`:`${t.notes.filter(Boolean).length} of 4 pages`}, ${u}:${d} inside`;e===`escaped`&&(n.play(`escape`,{volume:.9}),!r[l]||t.time<r[l])&&(L({[l]:t.time}),f+=`. Your fastest escape yet`),$(`#end-title`).textContent=o,$(`#end-text`).textContent=c,$(`#end-line`).textContent=f,$(`#again`).hidden=s.role===`client`,$(`#end-note`).textContent=s.role===`client`?`Waiting for the host to go again.`:``,$(`#end`).classList.toggle(`dead`,e===`dead`),document.pointerLockElement&&document.exitPointerLock(),x(`end`)}function P(){p.forEach(clearTimeout),p=[];let e=m;m=null,e?.()}let F=(e,t)=>$(e).addEventListener(`click`,()=>{n.resume(),n.play(`click`,{volume:.4}),t()});function ee(e){let t=av($(`#name`).value);$(`#name`).classList.toggle(`missing`,!t),t?(S(``),$(`#name`).value=t,L({name:t}),e()):(S(`Type your name first. Your friends will see it above your head.`),$(`#name`).focus())}r.map=o4(r.map);for(let e of document.querySelectorAll(`#maps input`))e.checked=e.value===r.map,e.addEventListener(`change`,()=>{e.checked&&L({map:e.value})});$(`#name`).value=r.name,$(`#name`).addEventListener(`input`,()=>{$(`#name`).classList.contains(`missing`)&&($(`#name`).classList.remove(`missing`),S(``))}),F(`#alone`,()=>ee(O)),F(`#host`,()=>ee(()=>k(cv(),!1))),F(`#join`,()=>ee(()=>{$(`#join-form`).hidden=!1,$(`#code`).focus()})),$(`#join-form`).addEventListener(`submit`,e=>{e.preventDefault();let t=$(`#code`).value.trim().toUpperCase();/^[A-Z]{4}$/.test(t)?ee(()=>k(t,!0)):S(`A room code is four letters.`)}),F(`#start`,()=>{s.start(),E()}),F(`#leave-lobby`,()=>C()),F(`#resume`,()=>E()),$(`#pause`).addEventListener(`click`,e=>{e.target.closest(`button`)||E()});let I=e=>{let t=d===`play`?s.map:null;for(let e of document.querySelectorAll(`#help [data-map]`))e.hidden=!!t&&e.dataset.map!==t;$(`#help`).hidden=!e};F(`#menu-help`,()=>I(!0)),F(`#pause-help`,()=>I(!0)),F(`#help-close`,()=>{I(!1),L({knowsHow:!0}),d===`menu`&&!$(`#name`).value&&$(`#name`).focus()});for(let e of[`#menu-settings`,`#pause-settings`])F(e,()=>{$(`#settings`).hidden=!1,$(`#settings-close`).focus()});F(`#settings-close`,()=>{$(`#settings`).hidden=!0,d===`play`&&$(`#resume`).focus()}),F(`#leave`,()=>C()),F(`#again`,()=>{s.start(),E()}),F(`#end-menu`,()=>C()),$(`#intro`).addEventListener(`click`,()=>{E(),P()});for(let[e,t,i]of[[`#volume`,`volume`,e=>n.setVolume(e)],[`#mouse`,`mouse`,e=>{l&&(l.player.sensitivity=e)}]])$(e).value=r[t],$(e).addEventListener(`input`,()=>{L({[t]:Number($(e).value)}),i(r[t])}),i(r[t]);for(let[e,n]of[[`#motion-blur`,`motionBlur`],[`#effects`,`effects`]])$(e).checked=r[n],$(e).addEventListener(`change`,()=>{L({[n]:$(e).checked}),t.choose({[n]:r[n]})}),t.choose({[n]:r[n]});function L(e){Object.assign(r,e),localStorage.setItem(`night-rounds`,JSON.stringify(r))}function te(){let{innerWidth:n,innerHeight:r}=window,a=Math.min(window.devicePixelRatio,Math.sqrt(rv.maxPixels/(n*r)));e.setPixelRatio(a),e.setSize(n,r,!1),y={width:Math.round(n*a),height:Math.round(r*a)},t.setSize(y.width,y.height,i.scale)}document.addEventListener(`pointerlockchange`,()=>{h=document.pointerLockElement===dS,$(`#pause-message`).textContent=``,d===`play`&&($(`#pause`).hidden=h,h||$(`#resume`).focus(),$(`#resume`).textContent=`Keep going`,h?_&&l.player.keyDown(_):l?.player.releaseKeys(),_=null)}),document.addEventListener(`mousemove`,e=>{h&&d===`play`&&!b.reading&&!b.typing&&l.player.look(e.movementX,e.movementY)}),document.addEventListener(`mousedown`,e=>{h&&d===`play`&&e.button===0&&(b.reading?b.closePage():b.typing||l.swing())}),document.addEventListener(`keydown`,e=>{d===`intro`&&[`Space`,`Enter`,`KeyE`].includes(e.code)&&P(),e.code===`Escape`&&!$(`#help`).hidden?$(`#help-close`).click():e.code===`Escape`&&!$(`#settings`).hidden?$(`#settings-close`).click():D()&&function(e){e.repeat||e.ctrlKey||e.altKey||e.metaKey||uS.test(e.code)||[`Enter`,`Space`].includes(e.code)&&document.activeElement?.closest(`#pause button`)||(_=e.code,E())}(e),h&&d===`play`&&(e.code!==`Escape`&&!/^F\d+$/.test(e.code)&&e.preventDefault(),e.repeat||(e.code===`KeyP`&&a.toggle(),e.code===`Tab`?b.journal(l.card()):b.reading?[`KeyE`,`Space`,`Enter`].includes(e.code)&&b.closePage():b.typing?e.code===`KeyE`?b.closeKeypad():b.keypadKey(e):l.keyDown(e.code)))}),document.addEventListener(`keyup`,e=>{e.code===_&&(_=null),e.code===`Tab`&&b.journal(null),l?.keyUp(e.code)}),window.addEventListener(`blur`,()=>l?.player.releaseKeys()),window.addEventListener(`resize`,te),te();let R=()=>d===`play`&&h&&!b.reading&&!b.typing,ne=()=>s?.role===`solo`&&l&&!l.over&&(d===`intro`||!h||b.reading);function z(e){if(!s||ne())return;d!==`intro`&&l?.control(e,R());let t=function(e){let t=[];for(let n of e)if(n.type===`round`)M();else if(n.type===`full`)return C(`That room already has four players.`),[];else if(n.type===`hostLeft`)return C(`The host left, so the round is over.`),[];else n.type===`joined`||n.type===`left`?d===`lobby`&&A():t.push(n);return t}(s.update(e));l?.handle(t)}let re=performance.now(),ie=new Worker(URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), 40)`],{type:`text/javascript`})));ie.onmessage=()=>{let e=performance.now();if(!document.hidden||!s||s.role===`solo`||e-re<35)return;let t=Math.min((e-re)/1e3,.25);re=e;for(let e=t;e>0;e-=oS)z(Math.min(e,oS))},C(),I(!r.knowsHow),$(`#loading`).hidden=!0,e.setAnimationLoop(function(e){let t=Math.max(0,(e-re)/1e3);re=e;let n=Math.min(t,oS),r=ne();z(n),l?l.draw(r?0:n,{size:y,free:R()}):u?.draw(n),i.sample(t)&&te(),a.frame(t)})}