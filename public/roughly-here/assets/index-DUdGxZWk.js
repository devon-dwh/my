(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,M=1031,N=1033,P=33776,F=33777,I=33778,L=33779,R=35840,z=35841,ee=35842,te=35843,B=36196,ne=37492,V=37496,re=37488,ie=37489,H=37490,ae=37491,oe=37808,se=37809,ce=37810,le=37811,ue=37812,de=37813,fe=37814,pe=37815,me=37816,he=37817,ge=37818,_e=37819,ve=37820,ye=37821,be=36492,xe=36494,Se=36495,Ce=36283,we=36284,Te=36285,Ee=36286,U=2300,et=2301,tt=2302,nt=2303,W=2400,rt=2401,it=2402,at=3200,ot=`srgb`,st=`srgb-linear`,ct=`linear`,lt=`srgb`,ut=7680,dt=35044,ft=35048,pt=2e3;function mt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ht(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function gt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function _t(){let e=gt(`canvas`);return e.style.display=`block`,e}var vt={};function yt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function bt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function G(...e){e=bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function K(...e){e=bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function xt(...e){let t=e.join(` `);t in vt||(vt[t]=!0,G(...e))}function St(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},wt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Et=1234567,en=Math.PI/180,tn=180/Math.PI;function nn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Tt[e&255]+Tt[e>>8&255]+Tt[e>>16&255]+Tt[e>>24&255]+`-`+Tt[t&255]+Tt[t>>8&255]+`-`+Tt[t>>16&15|64]+Tt[t>>24&255]+`-`+Tt[n&63|128]+Tt[n>>8&255]+`-`+Tt[n>>16&255]+Tt[n>>24&255]+Tt[r&255]+Tt[r>>8&255]+Tt[r>>16&255]+Tt[r>>24&255]).toLowerCase()}function rn(e,t,n){return Math.max(t,Math.min(n,e))}function an(e,t){return(e%t+t)%t}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var dn={DEG2RAD:en,RAD2DEG:tn,generateUUID:nn,clamp:rn,euclideanModulo:an,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:on,damp:function(e,t,n,r){return on(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(an(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Et=e);let t=Et+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*en},radToDeg:function(e){return e*tn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:sn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:G(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:un,denormalize:ln},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:G(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pn.copy(this).projectOnVector(e),this.sub(pn)}reflect(e){return this.sub(pn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pn=new J,mn=new fn,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return xt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hn.makeScale(e,t)),this}rotate(e){return xt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hn.makeRotation(-e)),this}translate(e,t){return xt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hn=new Y,gn=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vn=function(){let e={enabled:!0,workingColorSpace:st,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ct:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[st]:{primaries:t,whitePoint:r,transfer:ct,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ot},outputColorSpaceConfig:{drawingBufferColorSpace:ot}},[ot]:{primaries:t,whitePoint:r,transfer:lt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ot}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=gt(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=gt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return G(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(G(`Texture: Unable to serialize Texture.`),{})}var En=0,er=new J,tr=class e extends wt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=nn(),this.name=``,this.source=new wn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){G(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this.w=rn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this.w=rn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends wt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new tr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},or=class extends tr{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),i=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ur,e,dr)}lookAt(e,t,n){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),fr.crossVectors(n,mr),fr.lengthSq()===0&&(Math.abs(n.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),fr.crossVectors(n,mr)),fr.normalize(),pr.crossVectors(mr,fr),r[0]=fr.x,r[4]=pr.x,r[8]=mr.x,r[1]=fr.y,r[5]=pr.y,r[9]=mr.y,r[2]=fr.z,r[6]=pr.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),s=cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lr.copy(this);let c=1/a,l=1/o,u=1/s;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=l,lr.elements[5]*=l,lr.elements[6]*=l,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=pt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=pt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new J,lr=new sr,ur=new J(0,0,0),dr=new J(1,1,1),fr=new J,pr=new J,mr=new J,hr=new sr,gr=new fn,_r=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-rn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(rn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:G(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gr.setFromEuler(this),this.setFromQuaternion(gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER=`XYZ`;var vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yr=0,br=new J,xr=new fn,Sr=new sr,Cr=new J,wr=new J,Tr=new J,Er=new fn,ei=new J(1,0,0),ti=new J(0,1,0),ni=new J(0,0,1),ri={type:`added`},ii={type:`removed`},ai={type:`childadded`,child:null},oi={type:`childremoved`,child:null},si=!0,ci=!0,li=class e extends wt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=nn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new _r,r=new fn,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sr},normalMatrix:{value:new Y}}),this.matrix=new sr,this.matrixWorld=new sr,this.matrixAutoUpdate=si,this.matrixWorldAutoUpdate=ci,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ei,e)}rotateY(e){return this.rotateOnAxis(ti,e)}rotateZ(e){return this.rotateOnAxis(ni,e)}translateOnAxis(e,t){return br.copy(e).applyQuaternion(this.quaternion),this.position.add(br.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ei,e)}translateY(e){return this.translateOnAxis(ti,e)}translateZ(e){return this.translateOnAxis(ni,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(wr,Cr,this.up):Sr.lookAt(Cr,wr,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(Sr),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(K(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null):K(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Tr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci=e}};li.DEFAULT_UP=new J(0,1,0);var ui=class extends li{constructor(){super(),this.isGroup=!0,this.type=`Group`}},di={type:`move`},fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(di)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},mi={h:0,s:0,l:0},hi={h:0,s:0,l:0};function gi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,vn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vn.workingColorSpace){if(e=an(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gi(i,r,e+1/3),this.g=gi(i,r,e),this.b=gi(i,r,e-1/3)}return vn.colorSpaceToWorking(this,r),this}setStyle(e,t=ot){function n(t){t!==void 0&&parseFloat(t)<1&&G(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:G(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);G(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){let n=pi[e.toLowerCase()];return n===void 0?G(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return vn.workingToColorSpace(_i.copy(this),e),Math.round(rn(_i.r*255,0,255))*65536+Math.round(rn(_i.g*255,0,255))*256+Math.round(rn(_i.b*255,0,255))}getHexString(e=ot){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vn.workingColorSpace){vn.workingToColorSpace(_i.copy(this),t);let n=_i.r,r=_i.g,i=_i.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vn.workingColorSpace){return vn.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=ot){vn.workingToColorSpace(_i.copy(this),e);let t=_i.r,n=_i.g,r=_i.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(hi),mi.s===0&&(mi.h=hi.h),hi.s===0&&(hi.h=mi.h);let n=on(mi.h,hi.h,t),r=on(mi.s,hi.s,t),i=on(mi.l,hi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new X;X.NAMES=pi;var vi=class extends li{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new J,bi=new J,xi=new J,Si=new J,Ci=new J,wi=new J,Ti=new J,Ei=new J,ea=new J,ta=new J,na=new nr,ra=new nr,ia=new nr,aa=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),!xa(ba,ua,da,fa,_a)))return!1;pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return xa(t,ua,da,fa,_a)?(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],xa(t,ua,da,fa,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new J,new J,new J,new J,new J,new J,new J,new J],ca=new J,la=new oa,ua=new J,da=new J,fa=new J,pa=new J,ma=new J,ha=new J,ga=new J,_a=new J,va=new J,ya=new J,ba=[1,0,0,0,1,0,0,0,1];function xa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sa=new J,Ca=new q,wa=0,Ta=class extends wt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=dt,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix4(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyNormalMatrix(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.transformDirection(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.round(e*t)}},Ea=class extends Ta{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eo=class extends Ta{constructor(e,t,n){super(new Uint32Array(e),t,n)}},to=class extends Ta{constructor(e,t,n){super(new Float32Array(e),t,n)}},no=new oa,ro=new J,io=new J,ao=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?no.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ro,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(io)),this.expandByPoint(ro.copy(e.center).sub(io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oo=0,so=new sr,co=new li,lo=new J,uo=new oa,fo=new oa,po=new J,mo=new J,ho=new J,go=class e extends wt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=nn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(mt(e)?eo:Ea)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,n){return so.makeTranslation(e,t,n),this.applyMatrix4(so),this}scale(e,t,n){return so.makeScale(e,t,n),this.applyMatrix4(so),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new to(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&G(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,uo.min),ho.addVectors(this.boundingBox.max,uo.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(uo.min),this.boundingBox.expandByPoint(uo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&K(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(uo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(uo.min,fo.min),ho.addVectors(uo.max,fo.max),uo.expandByPoint(mo),uo.expandByPoint(ho)):(uo.expandByPoint(fo.min),uo.expandByPoint(fo.max))}uo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(lo.fromBufferAttribute(e,t),po.add(lo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&K(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){K(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ta(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ta(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ta(a,r,i)}if(this.index===null)return G(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=new J,vo=new J,yo=new Y,bo=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_o.subVectors(n,t).cross(vo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_o),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yo.getNormalMatrix(e),r=this.coplanarPoint(_o).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xo=0,So=class extends wt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=nn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ut,this.stencilZFail=ut,this.stencilZPass=ut,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){G(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Co=new J,wo=new J,To=new J,Eo=new J,es=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Co)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Co.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Co.copy(this.origin).addScaledVector(this.direction,t),Co.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wo.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(wo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(To),o=Eo.dot(this.direction),s=-Eo.dot(To),c=Eo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wo).addScaledVector(To,d),f}intersectSphere(e,t){if(e.radius<0)return null;Co.subVectors(e.center,this.origin);let n=Co.dot(this.direction),r=Co.dot(Co)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Co)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,z=O-P*A,ee=k-F*A,te=j-P*N,B=M-F*N,ne=te*ee-B*z,V=L*B-R*te,re=z*R-ee*L;if(r){if(ne<0||V<0||re<0)return null}else if((ne<0||V<0||re<0)&&(ne>0||V>0||re>0))return null;let ie=ne+V+re;if(ie===0)return null;let H=I*(ne*D+V*A+re*N);return(ie>0?H<0:H>0)?null:this.at(H/ie,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends So{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ns=new sr,rs=new es,is=new ao,as=new J,os=new J,ss=new J,cs=new J,ls=new J,us=new J,ds=new J,fs=new q,ps=new q,ms=new q,hs=new nr,gs=new nr,_s=new J,vs=new J,ys=class extends li{constructor(e=new go,t=new ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){gs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(hs.fromBufferAttribute(a[e],t),o?gs.addScaledVector(hs,r):gs.addScaledVector(hs.sub(n),r))}n.add(gs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(i),rs.copy(e.ray).recast(e.near),is.containsPoint(rs.origin)===!1&&(rs.intersectSphere(is,as)===null||rs.origin.distanceToSquared(as)>(e.far-e.near)**2)||(ns.copy(i).invert(),rs.copy(e.ray).applyMatrix4(ns),(n.boundingBox===null||rs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bs(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vs.copy(s),vs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vs);return c<n.near||c>n.far?null:{distance:c,point:vs.clone(),object:e}}function xs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,os),e.getVertexAttribute(`position`,c,ss),e.getVertexAttribute(`position`,l,cs);let u=bs(e,t,n,r,os,ss,cs,_s);if(u){let t=new J;aa.getBarycoord(_s,os,ss,cs,t),i&&(e.getVertexAttribute(`uv`,s,fs),e.getVertexAttribute(`uv`,c,ps),e.getVertexAttribute(`uv`,l,ms),u.uv=new q().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fs),e.getVertexAttribute(`uv1`,c,ps),e.getVertexAttribute(`uv1`,l,ms),u.uv1=new q().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z)),o&&(e.getVertexAttribute(`normal`,s,ls),e.getVertexAttribute(`normal`,c,us),e.getVertexAttribute(`normal`,l,ds),u.normal=new J().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new J,materialIndex:0};aa.getNormal(os,ss,cs,n.normal),u.face=n,u.barycoord=t}return u}var Ss=class extends tr{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cs=new ao,ws=new q(.5,.5),Ts=new J,Es=class{constructor(e=new bo,t=new bo,n=new bo,r=new bo,i=new bo,a=new bo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476+ws.distanceTo(e.center),Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ts.x=r.normal.x>0?e.max.x:e.min.x,Ts.y=r.normal.y>0?e.max.y:e.min.y,Ts.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ec=new sr,tc=class e{constructor(){this.coordinateSystem=pt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ec.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Es),n[e].setFromProjectionMatrix(ec,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Es),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nc=class extends So{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rc=new J,ic=new J,ac=new sr,oc=new es,sc=new ao,cc=new J,lc=new J,uc=class extends li{constructor(e=new go,t=new nc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)rc.fromBufferAttribute(t,e-1),ic.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=rc.distanceTo(ic);e.setAttribute(`lineDistance`,new to(n,1))}else G(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(r),sc.radius+=i,e.ray.intersectsSphere(sc)===!1)return;ac.copy(r).invert(),oc.copy(e.ray).applyMatrix4(ac);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=dc(this,e,oc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=dc(this,e,oc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=dc(this,e,oc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=dc(this,e,oc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function dc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(rc.fromBufferAttribute(s,i),ic.fromBufferAttribute(s,a),n.distanceSqToSegment(rc,ic,cc,lc)>r)return;cc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(cc);if(!(c<t.near||c>t.far))return{distance:c,point:lc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var fc=new J,pc=new J,mc=class extends uc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)fc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+fc.distanceTo(pc);e.setAttribute(`lineDistance`,new to(n,1))}else G(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},hc=class extends uc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},gc=class extends So{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_c=new sr,vc=new es,yc=new ao,bc=new J,xc=class extends li{constructor(e=new go,t=new gc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(r),yc.radius+=i,e.ray.intersectsSphere(yc)===!1)return;_c.copy(r).invert(),vc.copy(e.ray).applyMatrix4(_c);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);bc.fromBufferAttribute(l,n),Sc(bc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)bc.fromBufferAttribute(l,a),Sc(bc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sc(e,t,n,r,i,a,o){let s=vc.distanceSqToPoint(e);if(s<n){let n=new J;vc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cc=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wc=class extends tr{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tc=class extends wc{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ec=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},el=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new to(c,3)),this.setAttribute(`normal`,new to(l,3)),this.setAttribute(`uv`,new to(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tl=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new to(p,3)),this.setAttribute(`normal`,new to(m,3)),this.setAttribute(`uv`,new to(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},nl=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new to(p,3)),this.setAttribute(`normal`,new to(m,3)),this.setAttribute(`uv`,new to(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function rl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(al(i))i.isRenderTargetTexture?(G(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(al(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function il(e){let t={};for(let n=0;n<e.length;n++){let r=rl(e[n]);for(let e in r)t[e]=r[e]}return t}function al(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ol(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function sl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var cl={clone:rl,merge:il},ll=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ul=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dl=class extends So{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ll,this.fragmentShader=ul,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rl(e.uniforms),this.uniformsGroups=ol(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fl=class extends dl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},pl=class extends So{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=at,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ml=class extends So{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _l=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vl=class extends _l{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:W,endingEnd:W}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case rt:i=e,o=2*t-n;break;case it:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case rt:a=e,s=2*n-t;break;case it:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},yl=class extends _l{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bl=class extends _l{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xl=class extends _l{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wl(n,t,g,y,r);i[p]=Sl(x,o,_,b,m)}return i}};function Sl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Cl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Sl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Cl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Tl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hl(t,this.TimeBufferType),this.values=hl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hl(e.times,Array),values:hl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gl(e.settings)&&(n.settings={inTangents:hl(e.settings.inTangents,Array),outTangents:hl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case U:t=this.InterpolantFactoryMethodDiscrete;break;case et:t=this.InterpolantFactoryMethodLinear;break;case tt:t=this.InterpolantFactoryMethodSmooth;break;case nt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return G(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return U;case this.InterpolantFactoryMethodLinear:return et;case this.InterpolantFactoryMethodSmooth:return tt;case this.InterpolantFactoryMethodBezier:return nt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gl(this.settings)&&(El(this.settings.inTangents,e),El(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gl(this.settings)&&(eu(this.settings.inTangents,e),eu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(K(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(K(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){K(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){K(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ht(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){K(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===tt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function El(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function eu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Tl.prototype.ValueTypeName=``,Tl.prototype.TimeBufferType=Float32Array,Tl.prototype.ValueBufferType=Float32Array,Tl.prototype.DefaultInterpolation=et;var tu=class extends Tl{constructor(e,t,n){super(e,t,n)}};tu.prototype.ValueTypeName=`bool`,tu.prototype.ValueBufferType=Array,tu.prototype.DefaultInterpolation=U,tu.prototype.InterpolantFactoryMethodLinear=void 0,tu.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}};nu.prototype.ValueTypeName=`color`;var ru=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}};ru.prototype.ValueTypeName=`number`;var iu=class extends _l{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fn.slerpFlat(i,0,a,c-o,a,c,s);return i}},au=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};au.prototype.ValueTypeName=`quaternion`,au.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends Tl{constructor(e,t,n){super(e,t,n)}};ou.prototype.ValueTypeName=`string`,ou.prototype.ValueBufferType=Array,ou.prototype.DefaultInterpolation=U,ou.prototype.InterpolantFactoryMethodLinear=void 0,ou.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}};su.prototype.ValueTypeName=`vector`;var cu={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(lu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!lu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function lu(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var uu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},du=class{constructor(e){this.manager=e===void 0?uu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};du.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var fu=new WeakMap,pu=class extends du{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=cu.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=fu.get(a);e===void 0&&(e=[],fu.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=gt(`img`);function s(){l(),t&&t(this);let n=fu.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}fu.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),cu.remove(`image:${e}`);let n=fu.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}fu.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cu.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},mu=class extends du{constructor(e){super(e)}load(e,t,n,r){let i=new tr,a=new pu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},hu=new J,gu=new fn,_u=new J,vu=class extends li{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sr,this.projectionMatrix=new sr,this.projectionMatrixInverse=new sr,this.coordinateSystem=pt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hu,gu,_u),_u.x===1&&_u.y===1&&_u.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hu,gu,_u.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hu,gu,_u),_u.x===1&&_u.y===1&&_u.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hu,gu,_u.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yu=new J,bu=new q,xu=new q,Su=class extends vu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yu.x,yu.y).multiplyScalar(-e/yu.z),yu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yu.x,yu.y).multiplyScalar(-e/yu.z)}getViewSize(e,t){return this.getViewBounds(e,bu,xu),t.subVectors(xu,bu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cu=class extends vu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wu=-90,Tu=1,Eu=class extends li{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Su(wu,Tu,e,t);r.layers=this.layers,this.add(r);let i=new Su(wu,Tu,e,t);i.layers=this.layers,this.add(i);let a=new Su(wu,Tu,e,t);a.layers=this.layers,this.add(a);let o=new Su(wu,Tu,e,t);o.layers=this.layers,this.add(o);let s=new Su(wu,Tu,e,t);s.layers=this.layers,this.add(s);let c=new Su(wu,Tu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ed=class extends Su{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},td=RegExp(`[\\[\\]\\.:\\/]`,`g`),nd=`[^\\[\\]\\.:\\/]`,rd=`((?:WC+[\\/:])*)`.replace(`WC`,nd),id=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,nd),ad=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,nd),od=RegExp(`^`+rd+`([^\\[\\]:\\/]+)?`+id+ad+`$`),sd=[`material`,`materials`,`bones`,`map`],cd=[`__proto__`,`constructor`,`prototype`],ld=class{constructor(e,t,n){let r=n||ud.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ud=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(td,``)}static parseTrackName(e){let t=od.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){G(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(cd.includes(r)||cd.includes(n.objectIndex)||cd.includes(i)||cd.includes(a)){K(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){K(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){K(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){K(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){K(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){K(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){K(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){K(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ud.Composite=ld,ud.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ud.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ud.prototype.GetterByBindingType=[ud.prototype._getValue_direct,ud.prototype._getValue_array,ud.prototype._getValue_arrayElement,ud.prototype._getValue_toArray],ud.prototype.SetterByBindingTypeAndVersioning=[[ud.prototype._setValue_direct,ud.prototype._setValue_direct_setNeedsUpdate,ud.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ud.prototype._setValue_array,ud.prototype._setValue_array_setNeedsUpdate,ud.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ud.prototype._setValue_arrayElement,ud.prototype._setValue_arrayElement_setNeedsUpdate,ud.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ud.prototype._setValue_fromArray,ud.prototype._setValue_fromArray_setNeedsUpdate,ud.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dd=new sr,fd=class{constructor(e,t,n=0,r=1/0){this.ray=new es(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):K(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return dd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dd),this}intersectObject(e,t=!0,n=[]){return md(e,this,n,t),n.sort(pd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)md(e[r],this,n,t);return n.sort(pd),n}};function pd(e,t){return e.distance-t.distance}function md(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)md(r[e],t,n,!0)}}var hd=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=rn(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(rn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var gd=class extends wt{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function _d(e,t,n,r){let i=vd(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case N:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case z:case te:return Math.max(e,16)*Math.max(t,8)/4;case R:case ee:return Math.max(e,8)*Math.max(t,8)/2;case B:case ne:case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case V:case H:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case le:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case de:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case me:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ve:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case be:case xe:case Se:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vd(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?G(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function yd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bd(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var xd={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Sd=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new el(5,5,5),i=new dl({name:`CubemapFromEquirect`,uniforms:rl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ys(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new Eu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Eu(1,10,null),this._boxMesh=new ys(new el(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wd(e,t,n){return new Sd(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:st,depthBuffer:n})}function Td(e,t,n){return new dl({name:e,uniforms:t,vertexShader:xd.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ed(e){return Td(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ef(e){return Td(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tf=256,nf=256,rf=512,af=class{constructor(e){this._cubeMapGenerator=new Cd(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),tf),o=Math.min(2*a,nf),s=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-s*s/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wd(a,!1,!1),n.texture.minFilter=c);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=of());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),nf),rf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function of(){return Td(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Z={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},sf={basic:{uniforms:il([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:xd.meshbasic_vert,fragmentShader:xd.meshbasic_frag},lambert:{uniforms:il([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:xd.meshlambert_vert,fragmentShader:xd.meshlambert_frag},phong:{uniforms:il([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xd.meshphong_vert,fragmentShader:xd.meshphong_frag},standard:{uniforms:il([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xd.meshphysical_vert,fragmentShader:xd.meshphysical_frag},toon:{uniforms:il([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new X(0)}}]),vertexShader:xd.meshtoon_vert,fragmentShader:xd.meshtoon_frag},matcap:{uniforms:il([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:xd.meshmatcap_vert,fragmentShader:xd.meshmatcap_frag},points:{uniforms:il([Z.points,Z.fog]),vertexShader:xd.points_vert,fragmentShader:xd.points_frag},dashed:{uniforms:il([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xd.linedashed_vert,fragmentShader:xd.linedashed_frag},depth:{uniforms:il([Z.common,Z.displacementmap]),vertexShader:xd.depth_vert,fragmentShader:xd.depth_frag},normal:{uniforms:il([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:xd.meshnormal_vert,fragmentShader:xd.meshnormal_frag},sprite:{uniforms:il([Z.sprite,Z.fog]),vertexShader:xd.sprite_vert,fragmentShader:xd.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xd.background_vert,fragmentShader:xd.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:xd.backgroundCube_vert,fragmentShader:xd.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xd.cube_vert,fragmentShader:xd.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xd.equirect_vert,fragmentShader:xd.equirect_frag},distance:{uniforms:il([Z.common,Z.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xd.distance_vert,fragmentShader:xd.distance_frag},shadow:{uniforms:il([Z.lights,Z.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:xd.shadow_vert,fragmentShader:xd.shadow_frag}};sf.physical={uniforms:il([sf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:xd.meshphysical_vert,fragmentShader:xd.meshphysical_frag};var cf={r:0,b:0,g:0},lf=new sr,uf=new Y;uf.set(-1,0,0,0,1,0,0,0,1);function df(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new af(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(cf,sl(e)),n.buffers.color.setClear(cf.r,cf.g,cf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ys(new el(1,1,1),new dl({name:`BackgroundCubeMaterial`,uniforms:rl(sf.backgroundCube.uniforms),vertexShader:sf.backgroundCube.vertexShader,fragmentShader:sf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uf),l.material.toneMapped=vn.getTransfer(i.colorSpace)!==lt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ys(new tl(2,2),new dl({name:`BackgroundMaterial`,uniforms:rl(sf.background.uniforms),vertexShader:sf.background.vertexShader,fragmentShader:sf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vn.getTransfer(i.colorSpace)!==lt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ff(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function pf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function mf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(G(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&G(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function hf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bo,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gf=256,_f=3,vf=20,yf=256,bf=16,xf=3,Sf=new J,Cf=new X,wf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cd(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Sf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cf));let h=new Eu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gf,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wd(e,!1,!1),n=Math.log2(e)-_f;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wd(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tf(),this._integrationMaterial=Ef());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xf)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(yf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ep());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Tf(){return Td(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yf}u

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
	`)}function Ef(){return Td(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bf}},`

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
	`)}function ep(){return Td(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vf}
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
	`)}function tp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Sd(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new wf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new wf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function np(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&xt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?eo:Ea)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ip(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ap(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:K(`WebGLInfo: Unknown draw mode:`,r)}}}}function op(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ar(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new q(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function sp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var cp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lp(e,t,n,r,i,a){let o=new ir(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new to([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new to([0,2,0,0,2,0],2));let d=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ys(u,d),p=new Cu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new ir(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new ir(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new wc(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=cp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var up=new tr,dp=new wc(1,1),fp=new Tc(1),pp=new ar,mp=new or,hp=new Cc,gp=[],_p=[],vp=new Float32Array(16),yp=new Float32Array(9),bp=new Float32Array(4);function xp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=gp[i];if(a===void 0&&(a=new Float32Array(i),gp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Sp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Cp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function wp(e,t){let n=_p[t];n===void 0&&(n=new Int32Array(t),_p[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Tp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sp(n,t))return;e.uniform2fv(this.addr,t),Cp(n,t)}}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Sp(n,t))return;e.uniform3fv(this.addr,t),Cp(n,t)}}function tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sp(n,t))return;e.uniform4fv(this.addr,t),Cp(n,t)}}function nm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Cp(n,t)}else{if(Sp(n,r))return;bp.set(r),e.uniformMatrix2fv(this.addr,!1,bp),Cp(n,r)}}function rm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Cp(n,t)}else{if(Sp(n,r))return;yp.set(r),e.uniformMatrix3fv(this.addr,!1,yp),Cp(n,r)}}function im(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Cp(n,t)}else{if(Sp(n,r))return;vp.set(r),e.uniformMatrix4fv(this.addr,!1,vp),Cp(n,r)}}function am(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sp(n,t))return;e.uniform2iv(this.addr,t),Cp(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sp(n,t))return;e.uniform3iv(this.addr,t),Cp(n,t)}}function cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sp(n,t))return;e.uniform4iv(this.addr,t),Cp(n,t)}}function lm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sp(n,t))return;e.uniform2uiv(this.addr,t),Cp(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sp(n,t))return;e.uniform3uiv(this.addr,t),Cp(n,t)}}function fm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sp(n,t))return;e.uniform4uiv(this.addr,t),Cp(n,t)}}function pm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function mm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?pm(dp):up,n.setTexture2D(t||a,i)}function hm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||mp,i)}function gm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?pm(fp):hp,n.setTextureCube(t||a,i)}function _m(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||pp,i)}function vm(e){switch(e){case 5126:return Tp;case 35664:return Ep;case 35665:return em;case 35666:return tm;case 35674:return nm;case 35675:return rm;case 35676:return im;case 5124:case 35670:return am;case 35667:case 35671:return om;case 35668:case 35672:return sm;case 35669:case 35673:return cm;case 5125:return lm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return _m}}function ym(e,t){e.uniform1fv(this.addr,t)}function bm(e,t){let n=xp(t,this.size,2);e.uniform2fv(this.addr,n)}function xm(e,t){let n=xp(t,this.size,3);e.uniform3fv(this.addr,n)}function Sm(e,t){let n=xp(t,this.size,4);e.uniform4fv(this.addr,n)}function Cm(e,t){let n=xp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wm(e,t){let n=xp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Tm(e,t){let n=xp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Em(e,t){e.uniform1iv(this.addr,t)}function eh(e,t){e.uniform2iv(this.addr,t)}function th(e,t){e.uniform3iv(this.addr,t)}function nh(e,t){e.uniform4iv(this.addr,t)}function rh(e,t){e.uniform1uiv(this.addr,t)}function ih(e,t){e.uniform2uiv(this.addr,t)}function ah(e,t){e.uniform3uiv(this.addr,t)}function oh(e,t){e.uniform4uiv(this.addr,t)}function sh(e,t,n){let r=this.cache,i=t.length,a=wp(n,i),o;Sp(r,a)||(e.uniform1iv(this.addr,a),Cp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?pm(dp):up;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ch(e,t,n){let r=this.cache,i=t.length,a=wp(n,i);Sp(r,a)||(e.uniform1iv(this.addr,a),Cp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||mp,a[e])}function lh(e,t,n){let r=this.cache,i=t.length,a=wp(n,i),o;Sp(r,a)||(e.uniform1iv(this.addr,a),Cp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?pm(fp):hp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function uh(e,t,n){let r=this.cache,i=t.length,a=wp(n,i);Sp(r,a)||(e.uniform1iv(this.addr,a),Cp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||pp,a[e])}function dh(e){switch(e){case 5126:return ym;case 35664:return bm;case 35665:return xm;case 35666:return Sm;case 35674:return Cm;case 35675:return wm;case 35676:return Tm;case 5124:case 35670:return Em;case 35667:case 35671:return eh;case 35668:case 35672:return th;case 35669:case 35673:return nh;case 5125:return rh;case 36294:return ih;case 36295:return ah;case 36296:return oh;case 35678:case 36198:case 36298:case 36306:case 35682:return sh;case 35679:case 36299:case 36307:return ch;case 35680:case 36300:case 36308:case 36293:return lh;case 36289:case 36303:case 36311:case 36292:return uh}}var fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}},ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dh(t.type)}},mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},hh=/(\w+)(\])?(\[|\.)?/g;function gh(e,t){e.seq.push(t),e.map[t.id]=t}function _h(e,t,n){let r=e.name,i=r.length;for(hh.lastIndex=0;;){let a=hh.exec(r),o=hh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gh(n,l===void 0?new fh(s,e,t):new ph(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new mh(s),gh(n,e)),n=e}}}var vh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_h(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function yh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var bh=37297,xh=0;function Sh(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ch=new Y;function wh(e){vn._getMatrix(Ch,vn.workingColorSpace,e);let t=`mat3( ${Ch.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(e)){case ct:return[t,`LinearTransferOETF`];case lt:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Th(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Sh(e.getShaderSource(t),r)}return i}var Eh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},eg=new J;function tg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ng(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function rg(e){return e!==``}function ig(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ag(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var og=/^[ \t]*#include +<([\w\d./]+)>/gm;function sg(e){return e.replace(og,cg)}function cg(e,t){let n=xd[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return sg(n)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ug(e){return e.replace(lg,dg)}function dg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function fg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var pg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},mg={302:`ENVMAP_MODE_REFRACTION`},hg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return pg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:mg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:hg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(rg).join(`
`),p=tg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(rg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(rg).join(`
`)).length>0&&(g+=`
`)):(h=[fg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(rg).join(`
`),g=[fg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:xd.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Eh[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,xd.colorspace_pars_fragment,function(e,t){let n=wh(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vn.getLuminanceCoefficients(eg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${eg.x.toFixed(4)}, ${eg.y.toFixed(4)}, ${eg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(rg).join(`
`)),o=sg(o),o=ig(o,n),o=ag(o,n),s=sg(s),s=ig(s,n),s=ag(s,n),o=ug(o),s=ug(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=yh(i,i.VERTEX_SHADER,v),x=yh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Th(i,b,`vertex`),n=Th(i,x,`fragment`);K(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new vh(i,m),w=ng(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,bh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _g=0,vg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yg(e),t.set(e,n)),n}},yg=class{constructor(e){this.id=_g++,this.code=e,this.usedTimes=0}};function bg(e,t,n,r,i,a){let o=new vr,s=new vg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=sf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,z=!!i.aoMap,ee=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,ne=!!i.displacementMap,V=!!i.emissiveMap,re=!!i.metalnessMap,ie=!!i.roughnessMap,H=i.anisotropy>0,ae=i.clearcoat>0,oe=i.diffuseRoughness>0,se=i.dispersion>0,ce=i.retroreflectivity>0,le=i.iridescence>0,ue=i.sheen>0,de=i.transmission>0,fe=H&&!!i.anisotropyMap,pe=ae&&!!i.clearcoatMap,me=ae&&!!i.clearcoatNormalMap,he=ae&&!!i.clearcoatRoughnessMap,ge=oe&&!!i.diffuseRoughnessMap,_e=le&&!!i.iridescenceMap,ve=le&&!!i.iridescenceThicknessMap,ye=ue&&!!i.sheenColorMap,be=ue&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,we=de&&!!i.transmissionMap,Te=de&&!!i.thicknessMap,Ee=!!i.gradientMap,U=!!i.alphaMap,et=i.alphaTest>0,tt=!!i.alphaHash,nt=!!i.extensions,W=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(W=e.toneMapping);let rt=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,it={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?rt.length-1:null,envMapSize:R?rt[0].width:null,aoMap:z,lightMap:ee,bumpMap:te,normalMap:B,displacementMap:ne,emissiveMap:V,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:re,roughnessMap:ie,anisotropy:H,anisotropyMap:fe,clearcoat:ae,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:oe,diffuseRoughnessMap:ge,dispersion:se,retroreflection:ce,iridescence:le,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:ue,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:de,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:U,alphaTest:et,alphaHash:tt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:z&&p(i.aoMap.channel),lightMapUv:ee&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:B&&p(i.normalMap.channel),displacementMapUv:ne&&p(i.displacementMap.channel),emissiveMapUv:V&&p(i.emissiveMap.channel),metalnessMapUv:re&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:fe&&p(i.anisotropyMap.channel),clearcoatMapUv:pe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:Ce&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:U&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(B||H),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||U),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:W,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&vn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:V&&i.emissiveMap.isVideoTexture===!0&&vn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=sf[t];n=cl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new gg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function xg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Sg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Sg),r.length>1&&r.sort(t||Cg),i.length>1&&i.sort(t||Cg)}}}function Tg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new wg,e.set(t,[i])):n>=r.length?(i=new wg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Eg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new X};break;case`SpotLight`:n={position:new J,direction:new J,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function e_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var t_=0;function n_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function r_(e){let t=new Eg,n=e_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new sr,o=new sr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(n_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=t_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function i_(e){let t=new r_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function a_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new i_(e),t.set(n,[a])):r>=i.length?(a=new i_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
}`,c_=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],l_=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],u_=new sr,d_=new J,f_=new J;function p_(e,t,n){let r=new Es,i=new q,o=new q,s=new nr,l=new pl,u=new ml,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new dl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:o_,fragmentShader:s_}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new go;y.setAttribute(`position`,new Ta(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ys(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){G(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ir(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new wc(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new Sd(i.x),p.map.depthTexture=new Tc(i.x,g)):(p.map=new ir(i.x,i.y),p.map.depthTexture=new wc(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),d_.setFromMatrixPosition(d.matrixWorld),e.position.copy(d_),f_.copy(e.position),f_.add(c_[t]),e.up.copy(l_[t]),e.lookAt(f_),e.updateMatrixWorld(),n.makeTranslation(-d_.x,-d_.y,-d_.z),u_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(u_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new ir(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function m_(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?te(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?te(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new nr().fromArray(F),R=new nr().fromArray(I);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ee={};ee[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),ee[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ee[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),te(e.DEPTH_TEST),r.setFunc(3),ie(!1),H(1),te(e.CULL_FACE),re(0);function te(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ne={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ne[103]=e.MIN,ne[104]=e.MAX;let V={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function re(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(te(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:K(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:K(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:K(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:K(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ne[n],ne[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(V[r],V[i],V[o],V[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ie(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function H(t){t===0?B(e.CULL_FACE):(te(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ae(t,n,i){t?(te(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:te,disable:B,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:re,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):te(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ie(o),t.blending===1&&t.transparent===!1?re(0):re(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ae(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ie,setCullFace:H,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ae,setScissorTest:function(t){t?te(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ee[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function h_(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new q,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):gt(`canvas`)}function D(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ct:vn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function L(e){z(e.target)}function R(e){ee(e.target)}function z(e){e.removeEventListener(`dispose`,L),I(e),te(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ee(e){e.removeEventListener(`dispose`,R),I(e),ne(e)}function te(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&B(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function B(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ne(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&z(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let V=0;function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function H(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?pe(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ae={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},oe={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,r){let i=r.magFilter,s=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((i!==1003||s!==1003&&s!==1004)&&xt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),i=a,s=s!==1003&&s!==1006&&r.mipmaps.length>0?o:a),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[i]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,L),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=re(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&B(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ue(r.start,n.width,4),c=ue(t.start,n.width,4);r.start<=i+1&&s===c&&ue(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function fe(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=le(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=vn.getPrimaries(vn.workingColorSpace),r=n.colorSpace===``?null:vn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=D(n.image,!1,p.maxTextureSize);c=xe(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=M(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);ce(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=P(n,c);if(n.isDepthTexture)f=N(n.format===O,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&de(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=_d(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=_d(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Se(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=Se(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function pe(t,n,r){if(n.image.length!==6)return;let i=le(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=vn.getPrimaries(vn.workingColorSpace),s=n.colorSpace===``?null:vn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=xe(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=M(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=P(n,h),C;if(ce(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=N(n.format===O,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Se(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function me(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=M(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),be(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,ye(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?H(n.depthTexture,0):ie(n.depthTexture,0);let s=a.__webglTexture,c=ye(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)be(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)be(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)ge(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(n.__webglFramebuffer[0],t,0):ge(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),he(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),he(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(p.maxSamples,e.samples)}function be(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):K(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=V;return e>=p.maxTextures&&G(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),V+=1,e},this.resetTextureUnits=function(){V=0},this.getTextureUnits=function(){return V},this.setTextureUnits=function(e){V=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?fe(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?fe(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=H,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&me(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&_e(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,R),F(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&be(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=M(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),he(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),ce(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)me(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else me(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),ce(s,i),me(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),ce(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)me(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else me(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ee(t):z(t))}C.clear(),b.clear()}}function g_(e,t){return{convert:function(n,r=``){let i,a=vn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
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

}`,y_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ec(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dl({vertexShader:__,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ys(new tl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},b_=class extends wt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new y_,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new q,k=null,A=null,j=new Su;j.viewport=new nr;let M=new Su;M.viewport=new nr;let N=[j,M],P=new ed,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new fi,C[e]=t),t.getHandSpace()};function L(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,z);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,z),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ir(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new wc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ir(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ee(P,i);for(let e=0;e<a.length;e++)ee(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),te(e,P,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let B=null,ne=new yd;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new Su,o.layers.enable(n),o.viewport=new nr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ec,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}B&&B(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){B=e},this.dispose=function(){}}},x_=new sr,S_=new Y;S_.set(-1,0,0,0,1,0,0,0,1);function C_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(S_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,sl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function w_(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var T_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),E_=null;function e1(){return E_===null&&(E_=new Ss(T_,16,16,j,v),E_.name=`DFG_LUT`,E_.minFilter=c,E_.magFilter=c,E_.wrapS=r,E_.wrapT=r,E_.generateMipmaps=!1,E_.needsUpdate=!0),E_}var t1=class{constructor(e={}){let{canvas:t=_t(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([N,M,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,j=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,R=null,z=null,ee=null,te=null;this._outputColorSpace=ot;let B=0,ne=0,V=null,re=-1,ie=null,H=new nr,ae=new nr,oe=null,se=new X(0),ce=0,le=t.width,ue=t.height,de=1,fe=null,pe=null,me=new nr(0,0,le,ue),he=new nr(0,0,le,ue),ge=!1,_e=new Es,ve=new tc,ye=!1,be=!1,xe=new sr,Se=new J,Ce=new nr,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return V===null?de:1}let U=n;function et(e,n){return t.getContext(e,n)}let tt,nt,W,rt,it,at,st,ct,lt,ut,dt,ft,mt,ht,gt,vt,bt,xt,Ct,wt,Tt,Et,en;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,rn,!1),t.addEventListener(`webglcontextrestored`,an,!1),t.addEventListener(`webglcontextcreationerror`,on,!1),U===null){let t=`webgl2`;if((U=et(t,e))===null)throw et(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tn()}catch(e){throw t.removeEventListener(`webglcontextlost`,rn,!1),t.removeEventListener(`webglcontextrestored`,an,!1),t.removeEventListener(`webglcontextcreationerror`,on,!1),K(`WebGLRenderer: `+e.message),e}function tn(){tt=new np(U),tt.init(),Tt=new g_(U,tt),nt=new mf(U,tt,e,Tt),W=new m_(U,tt),nt.reversedDepthBuffer&&p&&W.buffers.depth.setReversed(!0),z=U.createFramebuffer(),ee=U.createFramebuffer(),te=U.createFramebuffer(),rt=new ap(U),it=new xg,at=new h_(U,tt,W,it,nt,Tt,rt),st=new tp(I),ct=new bd(U),Et=new ff(U,ct),lt=new rp(U,ct,rt,Et),ut=new sp(U,lt,ct,Et,rt),xt=new op(U,nt,at),gt=new hf(it),dt=new bg(I,st,tt,nt,Et,gt),ft=new C_(I,it),mt=new Tg,ht=new a_(tt),bt=new df(I,st,W,ut,_,s),vt=new p_(I,ut,nt),en=new w_(U,rt,nt,W),Ct=new pf(U,tt,rt),wt=new ip(U,tt,rt),rt.programs=dt.programs,I.capabilities=nt,I.extensions=tt,I.properties=it,I.renderLists=mt,I.shadowMap=vt,I.state=W,I.info=rt}S!==1009&&(F=new lp(S,t.width,t.height,o,r,i));let nn=new b_(I,U);this.xr=nn,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=tt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=tt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(e){e!==void 0&&e!==de&&(de=e,this.setSize(le,ue,!1))},this.getSize=function(e){return e.set(le,ue)},this.setSize=function(e,n,r=!0){nn.isPresenting?G(`WebGLRenderer: Can't change size while VR device is presenting.`):(le=e,ue=n,t.width=Math.floor(e*de),t.height=Math.floor(n*de),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(le*de,ue*de).floor()},this.setDrawingBufferSize=function(e,n,r){le=e,ue=n,de=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)K(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(H)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),W.viewport(H.copy(me).multiplyScalar(Ee()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),W.scissor(ae.copy(he).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){W.setScissorTest(ge=e)},this.setOpaqueSort=function(e){fe=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(V!==null){let t=V.texture.format;e=C.has(t)}if(e){let e=V.texture.type,t=w.has(e),n=bt.getClearColor(),r=bt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,U.clearBufferuiv(U.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,U.clearBufferiv(U.COLOR,0,E))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,rn,!1),t.removeEventListener(`webglcontextrestored`,an,!1),t.removeEventListener(`webglcontextcreationerror`,on,!1),F!==null&&F.dispose(),bt.dispose(),mt.dispose(),ht.dispose(),at.dispose(),it.dispose(),st.dispose(),ut.dispose(),lt.dispose(),Et.dispose(),en.dispose(),dt.dispose(),nn.dispose(),nn.removeEventListener(`sessionstart`,un),nn.removeEventListener(`sessionend`,dn),q.stop()};function rn(e){e.preventDefault(),yt(`WebGLRenderer: Context Lost.`),L=!0}function an(){yt(`WebGLRenderer: Context Restored.`),L=!1;let e=rt.autoReset,t=vt.enabled,n=vt.autoUpdate,r=vt.needsUpdate,i=vt.type;tn(),rt.autoReset=e,vt.enabled=t,vt.autoUpdate=n,vt.needsUpdate=r,vt.type=i}function on(e){K(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function sn(e){let t=e.target;t.removeEventListener(`dispose`,sn),function(e){(function(e){let t=it.get(e).programs;t!==void 0&&(t.forEach(function(e){dt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&dt.releaseShaderCache(e)})(e),it.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=we);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Sn(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=lt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Et.setup(i,r,s,n,c);let h,g=Ct;if(c!==null&&(h=ct.get(c),(g=wt).setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*Ee()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*Ee()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(tt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ct.get(c).bytesPerElement:1,o=it.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function cn(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),ye===!0&&gt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,_n(e,t,r),e.side=0,e.needsUpdate=!0,_n(e,t,r),e.side=2):_n(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),k=ht.get(n),k.init(t),P.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),R!==null&&R.updateLights(k.state.lightsArray),be=this.localClippingEnabled,(ye=gt.init(this.clippingPlanes,be))===!0&&gt.setGlobalState(this.clippingPlanes,t),R!==null&&vt.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];cn(o,n,t,e),r.add(o)}else cn(i,n,t,e),r.add(i)}}),k=P.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=it.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}tt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ln=null;function un(){q.stop()}function dn(){q.start()}let q=new yd;q.setAnimationLoop(function(e){ln&&ln(e)}),typeof self<`u`&&q.setContext(self),this.setAnimationLoop=function(e){ln=e,nn.setAnimationLoop(e),e===null?q.stop():q.start()},nn.addEventListener(`sessionstart`,un),nn.addEventListener(`sessionend`,dn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){K(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;R!==null&&R.renderStart(e,t);let n=nn.enabled===!0&&nn.isPresenting===!0,r=F!==null&&(V===null||n)&&F.begin(I,V);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nn.enabled===!0&&nn.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(nn.cameraAutoUpdate===!0&&nn.updateCamera(t),t=nn.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,V),k=ht.get(e,P.length),k.init(t),k.state.textureUnits=at.getTextureUnits(),P.push(k),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ve.setFromArrayCamera(t):_e.setFromProjectionMatrix(xe,pt,t.reversedDepth),be=this.localClippingEnabled,ye=gt.init(this.clippingPlanes,be),O=mt.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,nn.enabled===!0&&nn.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&fn(e,t,-1/0,I.sortObjects)}fn(e,t,0,I.sortObjects),O.finish(),R!==null&&R.updateLights(k.state.lightsArray),I.sortObjects===!0&&O.sort(fe,pe),(Te=nn.enabled===!1||nn.isPresenting===!1||nn.hasDepthSensing()===!1)&&bt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),ye===!0&&gt.beginShadows();let i=k.state.shadowsArray;if(vt.render(i,e,t),ye===!0&&gt.endShadows(),(r&&F.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);Te&&bt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(O,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),Te&&bt.render(e),pn(O,e,t)}V!==null&&ne===0&&(at.updateMultisampleRenderTarget(V),at.updateRenderTargetMipmap(V)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),Et.resetDefaultState(),re=-1,ie=null,P.pop(),P.length>0?(k=P[P.length-1],at.setTextureUnits(k.state.textureUnits),ye===!0&&gt.setGlobalState(I.clippingPlanes,k.state.camera)):k=null,j.pop(),O=j.length>0?j[j.length-1]:null,R!==null&&R.renderEnd()};function fn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=ut.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ce.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ut.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ce.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ce.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ce.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)fn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),ye===!0&&gt.setGlobalState(I.clippingPlanes,n),r&&W.viewport(H.copy(r)),i.length>0&&Y(i,t,n),a.length>0&&Y(a,t,n),o.length>0&&Y(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=tt.has(`EXT_color_buffer_half_float`)||tt.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,nt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||H;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),l=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(se),(ce=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),Te&&bt.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),ye===!0&&gt.setGlobalState(I.clippingPlanes,r),Y(e,n,r),at.updateMultisampleRenderTarget(a),at.updateRenderTargetMipmap(a),tt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,hn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(at.updateMultisampleRenderTarget(a),at.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,l),I.setClearColor(se,ce),p!==void 0&&(r.viewport=p),I.toneMapping=f}function Y(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&hn(o,t,n,s,l,c)}}function hn(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function gn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function _n(e,t,n){t.isScene!==!0&&(t=we);let r=it.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=dt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=dt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=st.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,sn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=dt.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,I),d=dt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=gt.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=gn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function yn(e,t,n,r,i){let a=it.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=_n(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=vh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=it.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e,t,n,r,i){t.isScene!==!0&&(t=we),at.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=V===null?I.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:vn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=st.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=it.get(r),y=k.state.lights;if(ye===!0&&(be===!0||e!==ie)){let t=e===ie&&r.id===re;gt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==gt.numPlanes||v.numIntersection!==gt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===gn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?yn(r,t,i,s,h):_n(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(W.useProgram(S.program)&&(T=w=C=!0),r.id!==re&&(re=r.id,w=!0),C||ie!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(U,`projectionMatrix`,e.projectionMatrix),E.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(U,Se.setFromMatrixPosition(e.matrixWorld)),nt.logarithmicDepthBuffer&&E.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(U,`sunShadowMap`,y.state.sunShadowMap,at),y.state.directionalShadowMap.length>0&&E.setValue(U,`directionalShadowMap`,y.state.directionalShadowMap,at),y.state.spotShadowMap.length>0&&E.setValue(U,`spotShadowMap`,y.state.spotShadowMap,at),y.state.pointShadowMap.length>0&&E.setValue(U,`pointShadowMap`,y.state.pointShadowMap,at)),i.isSkinnedMesh){E.setOptional(U,i,`bindMatrix`),E.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(U,`boneTexture`,e.boneTexture,at))}i.isBatchedMesh&&(E.setOptional(U,i,`batchingTexture`),E.setValue(U,`batchingTexture`,i._matricesTexture,at),E.setOptional(U,i,`batchingIdTexture`),E.setValue(U,`batchingIdTexture`,i._indirectTexture,at),E.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(U,`batchingColorTexture`,i._colorsTexture,at));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&xt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=e1()),w){if(E.setValue(U,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&Cn(O,T),a&&r.fog===!0&&ft.refreshFogUniforms(O,a),ft.refreshMaterialUniforms(O,r,de,ue,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}vh.upload(U,bn(v),O,at)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(vh.upload(U,bn(v),O,at),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(U,`center`,i.center),E.setValue(U,`modelViewMatrix`,i.modelViewMatrix),E.setValue(U,`normalMatrix`,i.normalMatrix),E.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];en.update(n,S),en.bind(n,S)}}return S}function Cn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(e,t,n){let r=it.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),it.get(e.texture).__webglTexture=t,it.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=it.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){V=e,B=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=it.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),H.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest,W.viewport(H),W.scissor(ae),W.setScissorTest(oe),re=-1;return}if(o.__webglFramebuffer===void 0)at.setupRenderTarget(e);else if(o.__hasExternalTextures)at.rebindTextures(e,it.get(e.texture).__webglTexture,it.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&it.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);at.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=it.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&at.useMultisampledRTT(e)===!1?it.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,H.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest}else H.copy(me).multiplyScalar(de).round(),ae.copy(he).multiplyScalar(de).round(),oe=ge;if(n!==0&&(r=z),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(H),W.scissor(ae),W.setScissorTest(oe),i){let r=it.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=it.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=it.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}re=-1};function wn(e){let t=it.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=nt.textureFormatReadable(e.format),t.__typeReadable=nt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=it.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,Tt.convert(c),Tt.convert(l),a)}finally{W.bindFramebuffer(U.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=it.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let f=wn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,Tt.convert(u),Tt.convert(d),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(U.READ_FRAMEBUFFER,o);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await St(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(p),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;at.setTexture2D(e,0),W.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Tt.convert(t.format),_=Tt.convert(t.type),v;t.isData3DTexture?(at.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(at.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(at.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=it.get(e),r=it.get(t),h=it.get(n.__renderTarget),g=it.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,it.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,it.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||it.has(e)){let n=it.get(e),r=it.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,ee),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){it.get(e).__webglFramebuffer===void 0&&at.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?at.setTextureCube(e,0):e.isData3DTexture?at.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?at.setTexture2DArray(e,0):at.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){B=0,ne=0,V=null,W.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return pt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=vn._getUnpackColorSpace()}},n1={type:`change`},r1={type:`start`},i1={type:`end`},a1=new es,o1=new bo,s1=Math.cos(70*dn.DEG2RAD),c1=new J,l1=2*Math.PI,u1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},d1=1e-6,f1=class extends gd{constructor(n,r=null){super(n,r),this.state=u1.NONE,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:e.ROTATE,MIDDLE:e.DOLLY,RIGHT:e.PAN},this.touches={ONE:t.ROTATE,TWO:t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new fn,this._lastTargetPosition=new J,this._quat=new fn().setFromUnitVectors(n.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hd,this._sphericalDelta=new hd,this._scale=1,this._panOffset=new J,this._rotateStart=new q,this._rotateEnd=new q,this._rotateDelta=new q,this._panStart=new q,this._panEnd=new q,this._panDelta=new q,this._dollyStart=new q,this._dollyEnd=new q,this._dollyDelta=new q,this._dollyDirection=new J,this._mouse=new q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=m1.bind(this),this._onPointerDown=p1.bind(this),this._onPointerUp=h1.bind(this),this._onContextMenu=S1.bind(this),this._onMouseWheel=v1.bind(this),this._onKeyDown=y1.bind(this),this._onTouchStart=b1.bind(this),this._onTouchMove=x1.bind(this),this._onMouseDown=g1.bind(this),this._onMouseMove=_1.bind(this),this._interceptControlDown=C1.bind(this),this._interceptControlUp=w1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=u1.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(n1),this.update(),this.state=u1.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;c1.copy(t).sub(this.target),c1.applyQuaternion(this._quat),this._spherical.setFromVector3(c1),this.autoRotate&&this.state===u1.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=l1:n>Math.PI&&(n-=l1),r<-Math.PI?r+=l1:r>Math.PI&&(r-=l1),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(c1.setFromSpherical(this._spherical),c1.applyQuaternion(this._quatInverse),t.copy(this.target).add(c1),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=c1.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new J(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new J(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=c1.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(a1.origin.copy(this.object.position),a1.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(a1.direction))<s1?this.object.lookAt(this.target):(o1.setFromNormalAndCoplanarPoint(this.object.up,this.target),a1.intersectPlane(o1,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>d1||8*(1-this._lastQuaternion.dot(this.object.quaternion))>d1||this._lastTargetPosition.distanceToSquared(this.target)>d1?(this.dispatchEvent(n1),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?l1/60/60*this.autoRotateSpeed:l1/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){c1.setFromMatrixColumn(t,0),c1.multiplyScalar(-e),this._panOffset.add(c1)}_panUp(e,t){this.screenSpacePanning===!0?c1.setFromMatrixColumn(t,1):(c1.setFromMatrixColumn(t,0),c1.crossVectors(this.object.up,c1)),c1.multiplyScalar(e),this._panOffset.add(c1)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;c1.copy(r).sub(this.target);let i=c1.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(l1*this._rotateDelta.x/t.clientHeight),this._rotateUp(l1*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(l1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-l1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(l1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-l1*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(l1*this._rotateDelta.x/t.clientHeight),this._rotateUp(l1*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new q,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function p1(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function m1(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function h1(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(i1),this.state=u1.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function g1(t){let n;switch(t.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=u1.DOLLY;break;case e.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=u1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=u1.ROTATE}break;case e.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=u1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=u1.PAN}break;default:this.state=u1.NONE}this.state!==u1.NONE&&this.dispatchEvent(r1)}function _1(e){switch(this.state){case u1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case u1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case u1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function v1(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===u1.NONE&&(e.preventDefault(),this.dispatchEvent(r1),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(i1))}function y1(e){this.enabled!==!1&&this._handleKeyDown(e)}function b1(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case t.ROTATE:if(this.enableRotate===!1){this.state=u1.NONE;break}this._handleTouchStartRotate(e),this.state=u1.TOUCH_ROTATE;break;case t.PAN:if(this.enablePan===!1){this.state=u1.NONE;break}this._handleTouchStartPan(e),this.state=u1.TOUCH_PAN;break;default:this.state=u1.NONE}break;case 2:switch(this.touches.TWO){case t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=u1.TOUCH_DOLLY_PAN;break;case t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=u1.TOUCH_DOLLY_ROTATE;break;default:this.state=u1.NONE}break;default:this.state=u1.NONE}this.state!==u1.NONE&&this.dispatchEvent(r1)}function x1(e){switch(this._trackPointer(e),this.state){case u1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case u1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case u1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case u1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=u1.NONE}}function S1(e){this.enabled!==!1&&e.preventDefault()}function C1(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function w1(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var T1=6371,E1=Math.PI*T1,e0=205.2,t0=Math.PI/180;function n0(e,t,n=1,r=new J){let i=(90-e)*t0,a=(t+180)*t0;return r.set(-n*Math.sin(i)*Math.cos(a),n*Math.cos(i),n*Math.sin(i)*Math.sin(a))}function r0(e){let t=e.length();if(t===0)return{lat:0,lon:0};let n=90-Math.acos(dn.clamp(e.y/t,-1,1))/t0,r=Math.atan2(e.z,-e.x)/t0-180;return r<-180&&(r+=360),r>180&&(r-=360),{lat:n,lon:r}}function i0(e,t){let n=(t.lat-e.lat)*t0,r=(t.lon-e.lon)*t0,i=Math.sin(n/2)**2+Math.cos(e.lat*t0)*Math.cos(t.lat*t0)*Math.sin(r/2)**2;return 2*T1*Math.asin(Math.min(1,Math.sqrt(Math.max(0,i))))}function a0(e){return e/T1}var o0=[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`];function s0(e,t){let n=e.lat*t0,r=t.lat*t0,i=(t.lon-e.lon)*t0,a=Math.sin(i)*Math.cos(r),o=Math.cos(n)*Math.sin(r)-Math.sin(n)*Math.cos(r)*Math.cos(i),s=(Math.atan2(a,o)/t0+360)%360;return o0[Math.round(s/45)%8]}function c0(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function l0(e,t,n,r,i){let a=new J(0,1,0).cross(e);a.lengthSq()<1e-8&&a.set(1,0,0),a.normalize();let o=new J().crossVectors(e,a).normalize(),s=new Float32Array(r*3),c=Math.cos(t),l=Math.sin(t);for(let t=0;t<r;t++){let i=t/r*Math.PI*2,u=l*Math.cos(i),d=l*Math.sin(i);s[t*3]=(e.x*c+a.x*u+o.x*d)*n,s[t*3+1]=(e.y*c+a.y*u+o.y*d)*n,s[t*3+2]=(e.z*c+a.z*u+o.z*d)*n}let u=new go;return u.setAttribute(`position`,new Ta(s,3)),new hc(u,i)}var u0={backgroundColor:`#08090b`,oceanColor:`#0d1118`,landColor:`#2f343c`,coastColor:`#738091`,coastOpacity:.7,oceanShade:.35,rimIntensity:.12,lightsColor:`#cfe0ff`,lightsStrength:.96,lightsByDay:.3,dayBoost:.2,atmosphereColor:`#8abbff`,atmosphereIntensity:.24,atmosphereFalloff:5,atmosphereSize:1.08,graticuleColor:`#ffffff`,graticuleOpacity:.035,autoRotate:!0,rotateSpeed:.2,rotateResumeDelay:6},d0=`
varying vec3 vNormalV;
varying vec3 vViewPos;
varying vec2 vUv;
varying vec3 vSurface;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vSurface = normalize(position);
  vViewPos = mv.xyz;
  vNormalV = normalize(normalMatrix * normal);
  vUv = uv;
  gl_Position = projectionMatrix * mv;
}`,f0=`
uniform sampler2D uLand;
uniform vec3 uColor;
uniform vec3 uLandColor;
uniform vec3 uCoastColor;
uniform float uCoastOpacity;
uniform vec3 uRimColor;
uniform float uShade;
uniform float uRim;
uniform sampler2D uLights;   // city lights, bright where people are
uniform vec3 uLightsColor;
uniform float uLightsStrength;
uniform float uLightsByDay;  // share of the lights still shown on the day side
uniform float uDayBoost;     // how much brighter the day side is
uniform vec3 uSunDir;        // towards the sun, in the globe's own frame
varying vec3 vNormalV;
varying vec3 vViewPos;
varying vec2 vUv;
varying vec3 vSurface;
void main() {
  vec3 n = normalize(vNormalV);
  vec3 v = normalize(-vViewPos);

  // red = land fill, green = coastline; both are anti-aliased by the texture filtering
  vec2 lm = texture2D(uLand, vUv).rg;
  float land = smoothstep(0.35, 0.65, lm.r);
  float coast = clamp(lm.g * 1.4, 0.0, 1.0) * uCoastOpacity;

  vec3 base = mix(uColor, uLandColor, land);
  base = mix(base, uCoastColor, coast);

  // soft key light fixed to the camera (upper left), so the shading reads the same from any angle
  float light = dot(n, normalize(vec3(-0.55, 0.6, 0.58))) * 0.5 + 0.5;
  float shade = mix(1.0, 0.25 + 1.15 * light * light, uShade);
  float fres = pow(max(clamp(1.0 - dot(n, v), 0.0, 1.0), 1e-6), 3.2) * step(1e-5, 1.0 - dot(n, v));
  // 0 in full daylight, 1 at night, with a soft twilight band between
  float night = 1.0 - smoothstep(-0.18, 0.12, dot(normalize(vSurface), uSunDir));
  vec3 col = base * shade * (1.0 + uDayBoost * (1.0 - night)) + uRimColor * fres * uRim;
  float lightTex = texture2D(uLights, vUv).r;
  float lights = lightTex > 1e-5 ? pow(lightTex, 0.75) : 0.0;
  col += uLightsColor * lights * uLightsStrength * mix(uLightsByDay, 1.0, night);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  #include <dithering_fragment>
}`,p0=`
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,m0=`
uniform vec3 uColor;
uniform float uIntensity;
uniform float uFalloff;
uniform float uSize;   // outer radius of the glow shell
uniform float uRadius; // globe radius
varying vec3 vWorld;
void main() {
  // closest approach of the view ray to the globe centre: 'uRadius' is exactly the visible limb
  vec3 rd = normalize(vWorld - cameraPosition);
  float b = length(cross(cameraPosition, rd));
  float h = clamp((b - uRadius) / max(uSize - uRadius, 0.0001), 0.0, 1.0);
  float rem = 1.0 - h;
  float a = (rem > 1e-5 ? pow(rem, uFalloff) : 0.0) * uIntensity;
  gl_FragColor = vec4(uColor, a);
  #include <colorspace_fragment>
  #include <dithering_fragment>
}`,h0=typeof matchMedia==`function`?matchMedia(`(prefers-reduced-motion: reduce)`):null;function g0(){return!!h0?.matches}var _0={pageTitle:`Roughly Here – Standort aus Laufzeiten schätzen`,subtitle:`Standortschätzung über Netzwerklaufzeiten. Ohne GPS und IP-Ortung.`,about:`Info`,soundMute:`Ton aus`,soundUnmute:`Ton an`,soundTitleOn:`Ton ausschalten`,soundTitleOff:`Ton einschalten`,langAria:`Sprache`,kmTitle:`Kilometer`,miTitle:`Meilen`,unitsAria:`Entfernungseinheit`,globeControlsAria:`Kartensteuerung`,canvasAria3d:`Interaktiver Globus mit Standortschätzung, Seekabeln und Entfernungsgrenzen`,canvasAria2d:`Interaktive Karte mit Standortschätzung, Seekabeln und Entfernungsgrenzen`,note2d:`2D-Ansicht`,note2dFallback:`2D-Ansicht (WebGL fehlt)`,noteSim:`Simulation mit künstlichen Laufzeiten`,noteSim2d:`Simulation · 2D`,noteCoarseTimer:e=>`Grobe Zeitmessung im Browser (ca. ${e} ms) verringert die Genauigkeit.`,serversLabel:`Server`,serversAria:`Messprotokoll`,serversToggleAria:`Serverliste ein- oder ausblenden`,serversListAria:`Laufzeiten`,statusReady:`Bereit`,statusMeasuring:`Messung läuft …`,statusRefining:`Feinmessung …`,statusDone:`Fertig`,statusNoReplies:`Keine Antwort`,waitingReplies:`Warte auf Antworten …`,repliedOf:(e,t)=>`${e} von ${t} Antworten`,closestLabel:`Schnellster`,colServer:`Server`,colPing:`Ping`,colMaxRange:`Max. Distanz`,noRepliesYet:`Noch keine Antworten`,wholeGlobe:`Gesamte Erde`,wholeGlobeShort:`weltweit`,flyToTitle:e=>`Zeige ${e}`,stageScanning:`Weltweite Messung`,stageNarrowing:`Region eingrenzen`,stageRefining:`8 Ziele nachmessen`,stageMeasuring:`Messung`,resultAria:`Standortschätzung`,idleTitle:`Wo bist du gerade?`,idleSub:`Dein Browser misst etwa zehn Sekunden lang die Antwortzeiten von Servern weltweit und berechnet daraus deinen ungefähren Standort.`,startBtn:`Standort schätzen`,tryAgainBtn:`Erneut versuchen`,cooldownSuffix:e=>` (${e} s)`,startMeta:`Ca. 10 Sekunden · keine Standortfreigabe`,measuringTitle:`Messung läuft`,measuringSub:`Jede Antwort hilft, die Region einzugrenzen.`,failedTitle:`Kein Server erreichbar`,failedDetail:`Prüfe deine Verbindung. Möglicherweise blockiert dein Browser die Anfragen an andere Websites.`,failedFallbackDetail:`Prüfe die Verbindung und versuche es erneut.`,heroLead:`Vermutlich im Umkreis von`,heroLeadTitle:`Modellschätzung für etwa 68 % Wahrscheinlichkeit. Der weiße Ring zeigt die Grenze im Glasfasermodell.`,heroPlaceParts:()=>({before:`um `,after:``}),pinFarParts:(e,t,n,r)=>({before:`Pin `,val:`${e} ${t} ${n}`,after:` von ${r}`}),pinNearParts:e=>({before:`Pin nahe `,val:e,after:``}),likelyRadiusLabel:` Schätzradius`,statPin:`Position`,statDelay:`Lokale Latenz`,statDelayTitle:`Geschätzte Grundverzögerung durch Gerät, Netzwerk, VPN oder Netzübergänge. Das Modell zieht sie von den Laufzeiten ab.`,statAccuracy:`Abgleich`,exitDelayNote:(e,t,n)=>`Hohe Grundlatenz (${e} ms). Bei VPN, Roaming oder Satellitenverbindungen kann der Netzausgang bis zu etwa ${t} ${n} vom Gerät entfernt sein.`,compareGps:`Mit GPS prüfen`,compareGpsTitle:`Vergleicht die Schätzung lokal mit dem Standort deines Geräts.`,gpsAsking:`Standortabfrage …`,gpsDenied:`Keine Freigabe`,gpsTimeout:`Zeit abgelaufen`,gpsUnavailable:`Standort nicht verfügbar`,gpsInsideLikely:` · im Schätzbereich`,gpsDeviceAcc:(e,t)=>` (Gerät ±${e} ${t})`,gpsPinOff:(e,t,n,r)=>`Abstand zum GPS-Punkt ${e} ${t}${n}${r}`,vpnRuledOutTag:`IP-Ort ausgeschlossen`,vpnRuledOutParts:(e,t)=>({before:`Der IP-Ort `,mid:` liegt `,val:`${e} ${t}`,after:` außerhalb der berechneten Grenze.`}),vpnPlausibleTag:`IP-Ort plausibel`,vpnPlausibleParts:()=>({before:`Der IP-Ort `,after:` passt zu den Messwerten.`}),historyTitle:e=>`Verlauf · ${e}${e===1?` Messung`:` Messungen`}`,historyClear:`Löschen`,historyMedianBest:(e,t,n)=>`Median ${e} ${n} · Bester Wert ${t} ${n}`,historyAria:e=>`GPS-Abweichungen aus ${e} Messungen`,historyBinTitle:(e,t,n)=>`${e} im Bereich ${t} ${n}`,historyHint:`Mit GPS prüfen, um Abweichungen zu sehen.`,legendLow:`Gering`,legendHigh:`Hoch`,legendLikelihood:`Wahrscheinlichkeit`,legendHardLimit:`Lichtlaufzeitgrenze`,accumulateRuns:`Messungen kombinieren`,accumulateRunsCount:e=>`Messungen kombiniert · ${e}`,accumulateTitle:`Bisherige Laufzeiten der Sitzung behalten und weitere Ziele in der Nähe messen.`,shareBtn:`Teilen`,runAgainBtn:`Neu messen`,resetBtn:`Zurücksetzen`,cancelBtn:`Abbrechen`,builtByPrefix:`Von `,followOnX:()=>({before:`Folge `,sep:` auf X oder `,after:`.`}),findMoreOn:{before:`Mehr auf `,after:`.`},hideHudHint:`Oberfläche ausgeblendet. Mit H einblenden.`,showHudBtn:`Einblenden (H)`,zoomIn:`Vergrößern`,zoomOut:`Verkleinern`,recenter:`Auf Schätzung zentrieren`,hideInterface:`Ausblenden (H)`,srComplete:(e,t,n)=>`Fertig. Vermutlich im Umkreis von ${e} ${t} um ${n}.`,shareTitle:`Ergebnis teilen`,closeBtn:`Schließen`,shareIncludeTruth:`Abstand zum Gerätestandort angeben`,shareItems:{native:{title:`Bild teilen …`,sub:`An eine App senden`},x:{title:`Auf X posten`,sub:`Entwurf öffnen und Bild einfügen`},linkedin:{title:`Auf LinkedIn posten`,sub:`Entwurf öffnen und Bild einfügen`},copy:{title:`Bild kopieren`,sub:`In anderen Apps einfügen`},"copy-text":{title:`Text kopieren`,sub:`Ergebnis mit Link`},save:{title:`Bild speichern`,sub:`PNG, 1200 × 630`},data:{title:`Messwerte kopieren`,sub:`Laufzeiten als JSON für die Auswertung`}},shareCardPill:`OHNE GPS UND IP-ORTUNG`,shareCardLead:`Mein geschätzter Umkreis`,shareCardOf:e=>`um ${e}`,shareCardGps:(e,t)=>`Abstand zum GPS-Punkt ${e} ${t}`,shareCardVpn:(e,t,n)=>`IP-Ort ${e} liegt ${t} ${n} außerhalb der Grenze`,shareCardServers:e=>`${e} Server im Browser gemessen`,shareCardOverhead:e=>`Etwa ${e} ms Grundlatenz`,shareCardBuiltBy:(e,t)=>`Von ${e}${t?` · @${t}`:``}`,shareCardAria:`Vorschaubild`,shareCaptionGps:(e,t)=>`Roughly Here hat meinen Standort allein anhand von Laufzeiten geschätzt. Die Abweichung beträgt ${e} ${t}.`,shareCaptionPlace:(e,t,n)=>`Roughly Here schätzt meinen Standort auf einen Umkreis von ${e} ${t} um ${n}. Ohne GPS und IP-Ortung.`,shareMsgCopiedCaption:`Text kopiert`,shareMsgCopyCaptionErr:`Kopieren fehlgeschlagen`,shareMsgSaved:`Bild heruntergeladen`,shareMsgImgErr:`Bild konnte nicht erstellt werden`,shareMsgShared:`Geteilt`,shareMsgCancelled:`Teilen abgebrochen`,shareMsgShareErr:`Teilen nicht möglich`,shareMsgImgCopied:`Bild kopiert`,shareMsgImgCopyErr:`Kopieren fehlgeschlagen. Speichere das Bild.`,shareMsgDraftTouch:`Bild in den Entwurf einfügen`,shareMsgDraftMac:`Bild mit ⌘V einfügen`,shareMsgDraftWin:`Bild mit Strg+V einfügen`,shareMsgDraftSaved:`Gespeichertes Bild anfügen`,shareMsgPopupCopied:`Pop-up blockiert. Bild kopiert.`,shareMsgPopupSaved:`Pop-up blockiert. Bild gespeichert.`,shareMsgMeasCopied:`Messwerte kopiert`,shareMsgMeasErr:`Kopieren fehlgeschlagen`,shareMsgGenericErr:`Fehler. Bitte erneut versuchen.`,pinYouGps:`Du (GPS)`,pinEstimate:`Schätzung`,tipHost:`Host`,tipRepliedIn:`Antwort nach`,tipMaxRange:`Max. Distanz`,tipWholeGlobeSlow:`Keine Eingrenzung möglich`,tipRouteStretch:`Umweg`,tipStraightLine:`Nahe der Luftlinie`,tipDetour:e=>`Etwa ${e} × Luftlinie`,tipMapped:`Kartiert`,tipApproxLength:`Geschätzte Strecke`,tipOperator:`Betreiber`,tipUnnamedCable:`Unbenanntes Kabel`,providerSelfHosted:`Eigener Server`,footCablesPrefix:`· Kabel © `,dirs:{N:`N`,NE:`NO`,E:`O`,SE:`SO`,S:`S`,SW:`SW`,W:`W`,NW:`NW`},aboutTitle:`Über Roughly Here`,aboutWhatTitle:`So funktioniert es`,aboutWhatP1:`Dein Browser misst die Antwortzeiten weltweit verteilter Server. Aus der Ausbreitungsgeschwindigkeit in Glasfaser ergibt sich für jedes Ziel eine maximale Entfernung. Gemeinsam grenzen diese Werte deinen möglichen Standort ein.`,aboutWhatP2:`Umwege, VPNs und Netzlast können die Schätzung stark verschieben. Sie eignet sich nur zur Orientierung.`,aboutReadingTitle:`Die Karte lesen`,aboutReadingP1:`Warme Farben zeigen wahrscheinliche Regionen. Der weiße Ring markiert die Grenze im Glasfasermodell. Blaue Linien zeigen Seekabel, helle Bögen mögliche Verbindungen.`,aboutReadingP2:`Tippe auf Server oder Kabel, um Details zu sehen. Ziehe zum Drehen, zoome für Ortsnamen und drücke H zum Ein- oder Ausblenden.`,aboutReadingP3:`Beim GPS-Abgleich zeigt ein grüner Punkt die Geräteposition. Eine Linie verbindet sie mit der Schätzung.`,aboutPrivacyTitle:`Datenschutz`,aboutPrivacyP1:`Diese Website setzt keine Cookies und hat keinen eigenen Server, der dein Ergebnis sieht. Einfache Besuchsstatistiken ohne Cookies (Seitenaufrufe und Referrer) werden über Cloudflare Web Analytics erfasst. Maßeinheit, Sprache, Ton und Verlauf werden nur lokal in deinem Browser gespeichert – die Sprache beeinflusst die Standortschätzung nicht.`,aboutPrivacyP2:`Die Laufzeitmessung startet erst auf deinen Klick.`,aboutPrivacyP3:`Dein Browser sendet kleine Anfragen an öffentliche Server verschiedener Cloudanbieter sowie in nicht abgedeckten Ländern an Datapacket, HOSTKEY, ServersCamp, Uztelecom oder Measurement Lab (M-Lab). Jeder kontaktierte Server sieht dabei deine öffentliche IP-Adresse.`,aboutPrivacyP4:`Erst beim GPS-Abgleich fragt die Seite nach dem Gerätestandort. Der Vergleich erfolgt lokal.`,aboutCreditsTitle:`Mitwirkende`,aboutCablesPrefix:`Seekabel © `,aboutCablesSuffix:` und Mitwirkende (ODbL).`,aboutCreditsData:`Küsten und Grenzen von Natural Earth. Nachtlichter von NASA Earth Observatory. 3D mit three.js.`,aboutLicenses:`Lizenzhinweise`,aboutInspiredBy:{before:`Inspiriert von `,after:`.`},aboutBuiltAt:{before:`Entwickelt von `,mid:` bei `,after:`.`},aboutSourceCode:`Quellcode`,aboutMitLicense:`, MIT-Lizenz.`},v0={pageTitle:`Roughly Here: where are you, according to physics?`,subtitle:`Finds where you are from network delay alone. No GPS and no IP lookup.`,about:`About`,soundMute:`Mute sound`,soundUnmute:`Unmute sound`,soundTitleOn:`Sound on — click to mute`,soundTitleOff:`Sound muted — click to unmute`,langAria:`Display language`,kmTitle:`Kilometers`,miTitle:`Miles`,unitsAria:`Distance units`,globeControlsAria:`Globe controls`,canvasAria3d:`Interactive 3D globe showing estimated location, undersea cables, and server distance limits`,canvasAria2d:`Interactive 2D globe showing estimated location, undersea cables, and server distance limits`,note2d:`2D mode`,note2dFallback:`2D mode (WebGL unavailable)`,noteSim:`Simulated pings, not real measurements.`,noteSim2d:`Simulated pings · 2D mode.`,noteCoarseTimer:e=>`Coarse browser timer (~${e} ms) — reduced accuracy.`,serversLabel:`Servers`,serversAria:`Server ping log`,serversToggleAria:`Show or hide the server list`,serversListAria:`Server ping results`,statusReady:`Ready`,statusMeasuring:`Measuring…`,statusRefining:`Refining…`,statusDone:`Done`,statusNoReplies:`No servers replied`,waitingReplies:`Waiting for replies…`,repliedOf:(e,t)=>`${e} of ${t} replied`,closestLabel:`Closest`,colServer:`Server`,colPing:`Ping`,colMaxRange:`Max range`,noRepliesYet:`No replies yet.`,wholeGlobe:`Whole globe`,wholeGlobeShort:`whole globe`,flyToTitle:e=>`Fly to ${e}`,stageScanning:`Scanning globally`,stageNarrowing:`Narrowing nearby`,stageRefining:`Refining closest 8`,stageMeasuring:`Measuring`,resultAria:`Location estimate`,idleTitle:`Where are you, according to physics?`,idleSub:`Your browser will time servers around the world for about ten seconds. Everything stays in your browser.`,startBtn:`Find me`,tryAgainBtn:`Try again`,cooldownSuffix:e=>` (${e}s)`,startMeta:`~10 seconds · stays in browser · no permissions`,measuringTitle:`Measuring`,measuringSub:`Each reply narrows down where you could be.`,failedTitle:`Could not reach any servers`,failedDetail:`Check your connection, or try disabling content blockers or firewalls that block cross-site timing requests.`,failedFallbackDetail:`Check your connection and try again.`,heroLead:`Likely within`,heroLeadTitle:`Estimated ~68% likelihood region. The white ring marks the hard speed-of-light limit.`,heroPlaceParts:()=>({before:`of `,after:``}),pinFarParts:(e,t,n,r)=>({before:`Pin `,val:`${e} ${t} ${n}`,after:` of ${r}`}),pinNearParts:e=>({before:`Pin near `,val:e,after:``}),likelyRadiusLabel:` likely radius`,statPin:`Estimated pin`,statDelay:`Local delay`,statDelayTitle:`Estimated fixed delay from your device, local network, VPN, or ISP peering — subtracted from server timings. The pin locates your network exit.`,statAccuracy:`Accuracy check`,exitDelayNote:(e,t,n)=>`High local delay (${e} ms) — likely VPN, roaming, satellite, or distant ISP peering. The pin locates your network exit; your device could be up to ~${t} ${n} away.`,compareGps:`Compare with GPS`,compareGpsTitle:`Compares the estimate with the location your device reports. It stays in your browser.`,gpsAsking:`Asking your device…`,gpsDenied:`Location not shared.`,gpsTimeout:`Location timed out.`,gpsUnavailable:`Location unavailable.`,gpsInsideLikely:` · inside likely area`,gpsDeviceAcc:(e,t)=>` (device ±${e} ${t})`,gpsPinOff:(e,t,n,r)=>`Pin was ${e} ${t} from your GPS${n}${r}`,vpnRuledOutTag:`IP location ruled out`,vpnRuledOutParts:(e,t)=>({before:`Your IP claims `,mid:` — physically impossible. At light speed in fiber, it’s `,val:`${e} ${t}`,after:` outside your fastest reply.`}),vpnPlausibleTag:`IP location plausible`,vpnPlausibleParts:()=>({before:`Your IP claims `,after:`, which fits within your timing limits.`}),historyTitle:e=>`Run history · ${e} run${e===1?``:`s`}`,historyClear:`Clear`,historyMedianBest:(e,t,n)=>`Median ${e} ${n} · Best ${t} ${n}`,historyAria:e=>`GPS miss distribution across ${e} checked run${e===1?``:`s`}`,historyBinTitle:(e,t,n)=>`${e} run${e===1?``:`s`} in ${t} ${n}`,historyHint:`Compare with GPS to track miss distribution.`,legendLow:`Low`,legendHigh:`High`,legendLikelihood:`likelihood`,legendHardLimit:`Light-speed limit`,accumulateRuns:`Accumulate runs`,accumulateRunsCount:e=>`Accumulate runs · ${e} runs`,accumulateTitle:`Keep pings from this session and probe nearby servers when you run again.`,shareBtn:`Share`,runAgainBtn:`Run again`,resetBtn:`Reset`,cancelBtn:`Cancel`,builtByPrefix:`Built by `,followOnX:()=>({before:`Follow `,sep:` on X or `,after:`.`}),findMoreOn:{before:`Find more on `,after:`.`},hideHudHint:`Interface hidden. Press H to show it.`,showHudBtn:`Show UI (H)`,zoomIn:`Zoom in`,zoomOut:`Zoom out`,recenter:`Re-center on estimate`,hideInterface:`Hide interface (H)`,srComplete:(e,t,n)=>`Measurement complete. Likely within ${e} ${t} of ${n}.`,shareTitle:`Share your result`,closeBtn:`Close`,shareIncludeTruth:`Include verified distance from my device`,shareItems:{native:{title:`Share image…`,sub:`Send directly to apps on this device`},x:{title:`Post on X`,sub:`Opens draft · result image copied to paste`},linkedin:{title:`Post on LinkedIn`,sub:`Opens draft · result image copied to paste`},copy:{title:`Copy image`,sub:`Paste into Discord, Slack, anywhere`},"copy-text":{title:`Copy caption`,sub:`Text and link for any app`},save:{title:`Save image`,sub:`PNG, 1200 × 630`},data:{title:`Copy measurements`,sub:`Raw timings as JSON, for testing`}},shareCardPill:`NO GPS · NO IP LOOKUP`,shareCardLead:`Network delay alone puts me within`,shareCardOf:e=>`of ${e}`,shareCardGps:(e,t)=>`Estimated pin was ${e} ${t} from my GPS`,shareCardVpn:(e,t,n)=>`IP claimed ${e} (${t} ${n} outside physics)`,shareCardServers:e=>`${e} server${e===1?``:`s`} timed from my browser`,shareCardOverhead:e=>`~${e} ms local connection overhead`,shareCardBuiltBy:(e,t)=>t?`Built by ${e} · @${t}`:`Built by ${e}`,shareCardAria:`The image that will be shared`,shareCaptionGps:(e,t)=>`Roughly Here guessed my location ${e} ${t} from where I actually am — using only ping times. No GPS, no IP lookup.`,shareCaptionPlace:(e,t,n)=>`Roughly Here placed me within ${e} ${t} of ${n} using only network delay. No GPS, no IP lookup.`,shareMsgCopiedCaption:`Caption copied`,shareMsgCopyCaptionErr:`Could not copy caption`,shareMsgSaved:`Image saved to Downloads`,shareMsgImgErr:`Could not create the image`,shareMsgShared:`Shared`,shareMsgCancelled:`Share cancelled`,shareMsgShareErr:`Could not open share sheet`,shareMsgImgCopied:`Image copied. Paste it anywhere`,shareMsgImgCopyErr:`Could not copy. Use Save image`,shareMsgDraftTouch:`Draft opened. Paste the image into your post`,shareMsgDraftMac:`Draft opened. Press ⌘V to add the image`,shareMsgDraftWin:`Draft opened. Press Ctrl+V to add the image`,shareMsgDraftSaved:`Draft opened. Attach the saved image`,shareMsgPopupCopied:`Pop-up blocked — image copied, open the site and paste`,shareMsgPopupSaved:`Pop-up blocked — image saved to Downloads`,shareMsgMeasCopied:`Measurements copied`,shareMsgMeasErr:`Could not copy`,shareMsgGenericErr:`Something went wrong. Please try again`,pinYouGps:`You (GPS)`,pinEstimate:`Estimate`,tipHost:`Host`,tipRepliedIn:`Replied in`,tipMaxRange:`Max range`,tipWholeGlobeSlow:`Whole globe (too slow to narrow down)`,tipRouteStretch:`Route stretch`,tipStraightLine:`Close to straight line`,tipDetour:e=>`~${e}× straight line`,tipMapped:`Mapped`,tipApproxLength:`Approx. corridor`,tipOperator:`Operator`,tipUnnamedCable:`Unnamed cable`,providerSelfHosted:`Self-hosted`,footCablesPrefix:`· Cables © `,dirs:{N:`N`,NE:`NE`,E:`E`,SE:`SE`,S:`S`,SW:`SW`,W:`W`,NW:`NW`},aboutTitle:`About`,aboutWhatTitle:`What this is`,aboutWhatP1:`Your browser times how long servers around the world take to answer. A reply cannot travel faster than light in a cable, so each time puts a limit on how far away you can be, and the limits together leave a small area.`,aboutWhatP2:`It is an estimate, made for curiosity. Do not rely on it for anything that matters.`,aboutReadingTitle:`Reading the globe`,aboutReadingP1:`The warm glow shows the most likely area; the crisp white ring is the hard speed-of-light limit from your fastest replies. Dim blue lines are mapped undersea cables, and brighter arcs show the plausible routes to each server.`,aboutReadingP2:`Hover or tap a server or cable to inspect it, or click a server in the list to fly to it. Drag to rotate, scroll or pinch to zoom in for borders and city names, and press H to hide or show the interface.`,aboutReadingP3:`If you choose "Compare with GPS," a green marker shows the position your device reports alongside the line back to the estimate.`,aboutPrivacyTitle:`Your privacy`,aboutPrivacyP1:`This site sets no cookies and has no server of its own that sees your result. Basic cookieless visit counts (page views and referrers) are collected by Cloudflare Web Analytics. Your choice of kilometers or miles, display language, sound setting, and optional run history are remembered in this browser only — display language is never used by the location estimator.`,aboutPrivacyP2:`Nothing is measured until you press the button to start.`,aboutPrivacyP3:`To take the timings, your browser sends small requests to public endpoints run by commercial cloud providers (AWS, Microsoft Azure, Oracle, Vultr, Akamai, DigitalOcean, OVH, Hetzner, BinaryLane, Scaleway, Exoscale, Alibaba Cloud, Tencent Cloud, Huawei Cloud, and Yandex Cloud) and, in countries they do not reach, by Datapacket, HOSTKEY, ServersCamp, Uztelecom or Measurement Lab (M-Lab). As with any website, each server you contact sees your IP address. None of those servers report your IP or location back to this page — your browser only measures how many milliseconds each takes to reply.`,aboutPrivacyP4:`"Compare with GPS" asks your device for its location only when you press it. That position stays in this page and is never sent anywhere.`,aboutCreditsTitle:`Credits`,aboutCablesPrefix:`Undersea cables: © `,aboutCablesSuffix:` contributors (ODbL).`,aboutCreditsData:`Coastlines and borders: Natural Earth. City lights: NASA Earth Observatory. 3D: three.js.`,aboutLicenses:`Full license notices`,aboutInspiredBy:{before:`Inspired by `,after:`.`},aboutBuiltAt:{before:`Built by `,mid:` at `,after:`.`},aboutSourceCode:`Source code`,aboutMitLicense:`, MIT license.`},y0={pageTitle:`Roughly Here：物理法則で現在地を推定`,subtitle:`ネットワークの遅延だけで現在地を推定します。GPSもIP照会も使いません。`,about:`概要`,soundMute:`音声をミュート`,soundUnmute:`音声をオン`,soundTitleOn:`音声オン（クリックでミュート）`,soundTitleOff:`ミュート中（クリックでオン）`,langAria:`表示言語`,kmTitle:`キロメートル`,miTitle:`マイル`,unitsAria:`距離の単位`,globeControlsAria:`地球儀の操作`,canvasAria3d:`推定位置、海底ケーブル、各サーバーからの距離上限を表示する3D地球儀`,canvasAria2d:`推定位置、海底ケーブル、各サーバーからの距離上限を表示する2D地球儀`,note2d:`2Dモード`,note2dFallback:`2Dモード（WebGL利用不可）`,noteSim:`シミュレーション値（実測ではありません）。`,noteSim2d:`シミュレーション · 2Dモード`,noteCoarseTimer:e=>`ブラウザタイマーが粗い設定（約${e} ms）のため精度が低下します。`,serversLabel:`サーバー`,serversAria:`サーバー応答ログ`,serversToggleAria:`サーバー一覧を表示/非表示`,serversListAria:`サーバー測定結果`,statusReady:`準備完了`,statusMeasuring:`測定中…`,statusRefining:`絞り込み中…`,statusDone:`完了`,statusNoReplies:`応答なし`,waitingReplies:`応答を待っています…`,repliedOf:(e,t)=>`${t}台中${e}台が応答`,closestLabel:`最寄り`,colServer:`サーバー`,colPing:`応答時間`,colMaxRange:`最大距離`,noRepliesYet:`まだ応答がありません。`,wholeGlobe:`地球全体`,wholeGlobeShort:`地球全体`,flyToTitle:e=>`${e}へ移動`,stageScanning:`世界中をスキャン中`,stageNarrowing:`周辺サーバーで絞り込み中`,stageRefining:`最寄り8台を再測定中`,stageMeasuring:`測定中`,resultAria:`推定結果`,idleTitle:`物理法則が示す、あなたの居場所は？`,idleSub:`ブラウザから世界中のサーバーへ約10秒間通信し、遅延だけで推定します。結果はブラウザ内だけにとどまります。`,startBtn:`測定する`,tryAgainBtn:`再試行`,cooldownSuffix:e=>`（${e}秒）`,startMeta:`約10秒 · ブラウザ内完結 · 権限不要`,measuringTitle:`測定中`,measuringSub:`応答が返るたびに、候補エリアが絞り込まれます。`,failedTitle:`サーバーに接続できませんでした`,failedDetail:`通信環境を確認するか、クロスサイトの計測リクエストを遮断するコンテンツブロッカーやファイアウォールを一時的に無効にしてください。`,failedFallbackDetail:`通信環境を確認してもう一度お試しください。`,heroLead:`推定範囲`,heroLeadTitle:`確率約68%の推定領域です。地球儀上の白い輪は、光速から導かれる物理的な距離上限を示します。`,heroPlaceParts:()=>({before:`以内（`,after:`）`}),pinFarParts:(e,t,n,r)=>({before:`推定ピン: `,val:`${r}の${n} ${e} ${t}`,after:``}),pinNearParts:e=>({before:`推定ピン: `,val:`${e}付近`,after:``}),likelyRadiusLabel:`（推定半径）`,statPin:`推定座標`,statDelay:`ローカル遅延`,statDelayTitle:`端末・ローカルネットワーク・VPN・ISP中継に起因する固定遅延の推定値です。ピンはネットワーク出口の位置を示します。`,statAccuracy:`精度チェック`,exitDelayNote:(e,t,n)=>`ローカル遅延が大きめ（${e} ms）です。VPN・ローミング・衛星回線・遠方ピアリングの可能性があります。ピンは回線の出口位置であり、端末は最大約${t} ${n}離れている場合があります。`,compareGps:`GPSと比較`,compareGpsTitle:`端末のGPS位置と推定結果を比較します。位置情報はブラウザ外に送信されません。`,gpsAsking:`位置情報を取得中…`,gpsDenied:`位置情報が許可されていません。`,gpsTimeout:`位置情報の取得がタイムアウトしました。`,gpsUnavailable:`位置情報を利用できません。`,gpsInsideLikely:` · 推定範囲内`,gpsDeviceAcc:(e,t)=>`（端末精度 ±${e} ${t}）`,gpsPinOff:(e,t,n,r)=>`GPSとの誤差 ${e} ${t}${n}${r}`,vpnRuledOutTag:`IP位置は物理的に矛盾`,vpnRuledOutParts:(e,t)=>({before:`IP上の位置は`,mid:`ですが、物理的に不可能です。光ファイバー内の光速を基準としても、最速応答の上限距離を`,val:`${e} ${t}`,after:`超過しています。`}),vpnPlausibleTag:`IP位置と整合`,vpnPlausibleParts:()=>({before:`IP上の位置（`,after:`）は測定された遅延の上限範囲と矛盾しません。`}),historyTitle:e=>`履歴 · ${e}回`,historyClear:`消去`,historyMedianBest:(e,t,n)=>`中央値 ${e} ${n} · 最小 ${t} ${n}`,historyAria:e=>`${e}回のGPS検証の誤差分布`,historyBinTitle:(e,t,n)=>`${t} ${n}: ${e}回`,historyHint:`GPSと比較すると誤差の分布が表示されます。`,legendLow:`低`,legendHigh:`高`,legendLikelihood:`確度`,legendHardLimit:`光速上限`,accumulateRuns:`測定を重ねる`,accumulateRunsCount:e=>`測定を重ねる · ${e}回`,accumulateTitle:`このセッションの測定値を保持し、再測定時に周辺サーバーを追加で測ります。`,shareBtn:`共有`,runAgainBtn:`再測定`,resetBtn:`リセット`,cancelBtn:`中止`,builtByPrefix:`制作: `,followOnX:()=>({before:`X（`,sep:`）または `,after:` でフォローできます。`}),findMoreOn:{before:`詳細: `,after:``},hideHudHint:`UIを非表示にしました。Hキーで再表示できます。`,showHudBtn:`UI表示 (H)`,zoomIn:`拡大`,zoomOut:`縮小`,recenter:`推定位置へ戻る`,hideInterface:`UIを隠す (H)`,srComplete:(e,t,n)=>`測定完了。${n}から${e} ${t}以内と推定されました。`,shareTitle:`結果を共有`,closeBtn:`閉じる`,shareIncludeTruth:`GPSとの誤差を含める`,shareItems:{native:{title:`画像を共有…`,sub:`端末のアプリへ直接送信`},x:{title:`Xにポスト`,sub:`下書きを開く · 貼り付け用に画像をコピー`},linkedin:{title:`LinkedInに投稿`,sub:`下書きを開く · 貼り付け用に画像をコピー`},copy:{title:`画像をコピー`,sub:`DiscordやSlackなどに貼り付け`},"copy-text":{title:`テキストをコピー`,sub:`文章とリンクのみコピー`},save:{title:`画像を保存`,sub:`PNG, 1200 × 630`},data:{title:`測定値をコピー`,sub:`テスト用JSONデータ`}},shareCardPill:`GPSなし · IP照会なし`,shareCardLead:`通信遅延だけで現在地を推定`,shareCardOf:e=>`以内 · ${e}`,shareCardGps:(e,t)=>`GPSとの誤差: ${e} ${t}`,shareCardVpn:(e,t,n)=>`IP上の位置: ${e}（物理限界を${t} ${n}超過）`,shareCardServers:e=>`ブラウザから${e}台のサーバーを測定`,shareCardOverhead:e=>`ローカル遅延の推定値: 約${e} ms`,shareCardBuiltBy:(e,t)=>t?`制作: ${e} · @${t}`:`制作: ${e}`,shareCardAria:`共有する画像プレビュー`,shareCaptionGps:(e,t)=>`Roughly HereでGPSもIP照会も使わず、Ping応答時間だけで現在地を当てたら、実際の場所との誤差は${e} ${t}だった。`,shareCaptionPlace:(e,t,n)=>`Roughly HereでGPSもIP照会も使わず、ネットワーク遅延だけで「${n}から${e} ${t}以内」と推定された。`,shareMsgCopiedCaption:`テキストをコピーしました`,shareMsgCopyCaptionErr:`テキストをコピーできませんでした`,shareMsgSaved:`画像を保存しました`,shareMsgImgErr:`画像を作成できませんでした`,shareMsgShared:`共有しました`,shareMsgCancelled:`共有をキャンセルしました`,shareMsgShareErr:`共有画面を開けませんでした`,shareMsgImgCopied:`画像をコピーしました。そのまま貼り付けできます`,shareMsgImgCopyErr:`コピーできませんでした。「画像を保存」をお試しください`,shareMsgDraftTouch:`下書きを開きました。画像を貼り付けてください`,shareMsgDraftMac:`下書きを開きました。⌘V で画像を貼り付けられます`,shareMsgDraftWin:`下書きを開きました。Ctrl+V で画像を貼り付けられます`,shareMsgDraftSaved:`下書きを開きました。保存した画像を添付してください`,shareMsgPopupCopied:`ポップアップがブロックされました。画像はコピー済みなので、サイトを開いて貼り付けてください`,shareMsgPopupSaved:`ポップアップがブロックされました。画像を保存しました`,shareMsgMeasCopied:`測定値をコピーしました`,shareMsgMeasErr:`コピーできませんでした`,shareMsgGenericErr:`問題が発生しました。もう一度お試しください`,pinYouGps:`現在地 (GPS)`,pinEstimate:`推定位置`,tipHost:`ホスト`,tipRepliedIn:`応答時間`,tipMaxRange:`最大距離`,tipWholeGlobeSlow:`地球全体（遅延が大きく絞り込み不可）`,tipRouteStretch:`経路の迂回`,tipStraightLine:`ほぼ直線距離`,tipDetour:e=>`直線距離の約${e}倍`,tipMapped:`ケーブル長`,tipApproxLength:`概算ルート長`,tipOperator:`運用事業者`,tipUnnamedCable:`名称不明のケーブル`,providerSelfHosted:`独自サーバー`,footCablesPrefix:`· ケーブル © `,dirs:{N:`北`,NE:`北東`,E:`東`,SE:`南東`,S:`南`,SW:`南西`,W:`西`,NW:`北西`},aboutTitle:`概要`,aboutWhatTitle:`仕組み`,aboutWhatP1:`お使いのブラウザから世界中のサーバーへ通信し、応答時間を計測します。信号は光ファイバー内の光速より速く進めないため、各サーバーからの最大距離が決まり、それらを重ね合わせると居場所の範囲が絞り込まれます。`,aboutWhatP2:`実験・可視化目的の推定ツールです。正確な位置が必要な用途には使用しないでください。`,aboutReadingTitle:`地球儀の見方`,aboutReadingP1:`暖色の光は最も可能性が高いエリア、白い輪は最速の応答から導かれた光速の物理的上限です。淡い青色の線は海底ケーブル、明るい弧は各サーバーへの想定経路を表します。`,aboutReadingP2:`サーバーやケーブルにカーソルを合わせるかタップすると詳細を表示できます。一覧からサーバーをクリックするとその地点へ移動します。ドラッグで回転、スクロール/ピンチで拡大（国境や都市名を表示）、HキーでUIの表示/非表示を切り替えられます。`,aboutReadingP3:`「GPSと比較」を押すと、端末が報告する現在地が緑のピンで表示され、推定位置との誤差が線で結ばれます。`,aboutPrivacyTitle:`プライバシー`,aboutPrivacyP1:`このサイトはCookieを使用せず、測定結果を受け取る独自サーバーも持ちません。アクセス数の集計（ページビューと参照元のみ・Cookie不使用）にはCloudflare Web Analyticsを利用しています。距離単位（km/mi）、表示言語、音声設定、測定履歴（任意）はこのブラウザ内だけに保存され、表示言語は位置推定には一切使われません。`,aboutPrivacyP2:`「測定する」を押すまで通信は一切行われません。`,aboutPrivacyP3:`遅延を計測するため、ブラウザから商用クラウド各社（AWS、Microsoft Azure、Oracle、Vultr、Akamai、DigitalOcean、OVH、Hetzner、BinaryLane、Scaleway、Exoscale、Alibaba Cloud、Tencent Cloud、Huawei Cloud、Yandex Cloud）、およびそれらの拠点がない国ではDatapacket、HOSTKEY、ServersCamp、Uztelecom、Measurement Lab（M-Lab）の公開エンドポイントへ小さなリクエストを送ります。通常のWebアクセスと同様に各サーバーにはIPアドレスが見えますが、それらのサーバーがこのページへIPや位置情報を返すことはなく、ブラウザは応答にかかったミリ秒だけを測ります。`,aboutPrivacyP4:`「GPSと比較」はボタンを押した時だけ端末の位置情報を要求します。取得した位置はこのページ内での比較にのみ使われ、外部には送信されません。`,aboutCreditsTitle:`クレジット`,aboutCablesPrefix:`海底ケーブル: © `,aboutCablesSuffix:`貢献者（ODbL）。`,aboutCreditsData:`海岸線・国境: Natural Earth。夜景データ: NASA Earth Observatory。3D描画: three.js。`,aboutLicenses:`ライセンス表記全文`,aboutInspiredBy:{before:`参考: `,after:``},aboutBuiltAt:{before:``,mid:`（`,after:`）が制作。`},aboutSourceCode:`ソースコード`,aboutMitLicense:`（MITライセンス）`},b0={pageTitle:`Roughly Here: 물리 법칙으로 본 당신의 위치`,subtitle:`네트워크 지연 시간만으로 위치를 추정합니다. GPS나 IP 조회는 쓰지 않습니다.`,about:`정보`,soundMute:`소리 끄기`,soundUnmute:`소리 켜기`,soundTitleOn:`소리 켜짐 (클릭하여 음소거)`,soundTitleOff:`음소거됨 (클릭하여 켜기)`,langAria:`표시 언어`,kmTitle:`킬로미터`,miTitle:`마일`,unitsAria:`거리 단위`,globeControlsAria:`지구본 제어`,canvasAria3d:`추정 위치, 해저 케이블, 서버별 거리 한계를 보여 주는 3D 지구본`,canvasAria2d:`추정 위치, 해저 케이블, 서버별 거리 한계를 보여 주는 2D 지구본`,note2d:`2D 모드`,note2dFallback:`2D 모드 (WebGL 사용 불가)`,noteSim:`시뮬레이션 데이터이며 실제 측정값이 아닙니다.`,noteSim2d:`시뮬레이션 · 2D 모드`,noteCoarseTimer:e=>`브라우저 타이머 정밀도가 낮아(약 ${e} ms) 정확도가 떨어집니다.`,serversLabel:`서버`,serversAria:`서버 응답 기록`,serversToggleAria:`서버 목록 표시 또는 숨기기`,serversListAria:`서버 측정 결과`,statusReady:`준비`,statusMeasuring:`측정 중…`,statusRefining:`정밀 측정 중…`,statusDone:`완료`,statusNoReplies:`응답 없음`,waitingReplies:`응답 대기 중…`,repliedOf:(e,t)=>`${t}개 중 ${e}개 응답`,closestLabel:`가장 가까움`,colServer:`서버`,colPing:`지연`,colMaxRange:`최대 거리`,noRepliesYet:`아직 응답이 없습니다.`,wholeGlobe:`지구 전체`,wholeGlobeShort:`지구 전체`,flyToTitle:e=>`${e} 위치로 이동`,stageScanning:`전 세계 서버 탐색 중`,stageNarrowing:`인근 서버로 좁히는 중`,stageRefining:`가장 가까운 8개 정밀 측정 중`,stageMeasuring:`측정 중`,resultAria:`위치 추정 결과`,idleTitle:`물리 법칙으로 본 당신의 위치는?`,idleSub:`브라우저가 전 세계 서버의 응답 시간을 약 10초 동안 측정합니다. 모든 결과는 브라우저 안에만 머뭅니다.`,startBtn:`위치 찾기`,tryAgainBtn:`다시 시도`,cooldownSuffix:e=>` (${e}초)`,startMeta:`약 10초 · 브라우저 내 처리 · 권한 불필요`,measuringTitle:`측정 중`,measuringSub:`응답이 올 때마다 가능한 범위가 좁혀집니다.`,failedTitle:`서버에 연결할 수 없습니다`,failedDetail:`네트워크 상태를 확인하거나, 교차 출처 요청을 막는 콘텐츠 차단기나 방화벽을 잠시 꺼 보세요.`,failedFallbackDetail:`네트워크 상태를 확인한 뒤 다시 시도하세요.`,heroLead:`추정 범위`,heroLeadTitle:`약 68% 확률의 추정 구역입니다. 지구본의 흰색 고리는 광속 기준의 물리적 거리 한계입니다.`,heroPlaceParts:()=>({before:`이내 (`,after:`)`}),pinFarParts:(e,t,n,r)=>({before:`추정 핀: `,val:`${r} ${n} ${e} ${t}`,after:``}),pinNearParts:e=>({before:`추정 핀: `,val:`${e} 인근`,after:``}),likelyRadiusLabel:` (추정 반경)`,statPin:`추정 좌표`,statDelay:`로컬 지연`,statDelayTitle:`기기·로컬 네트워크·VPN·ISP 피어링에서 생기는 고정 지연 추정치입니다. 핀은 네트워크 출구 위치를 나타냅니다.`,statAccuracy:`정확도 확인`,exitDelayNote:(e,t,n)=>`로컬 지연이 높습니다(${e} ms) — VPN, 로밍, 위성 인터넷 또는 먼 ISP 출구일 수 있습니다. 핀은 네트워크 출구이며 실제 기기는 최대 약 ${t} ${n} 떨어져 있을 수 있습니다.`,compareGps:`GPS와 비교`,compareGpsTitle:`추정 위치를 기기에서 확인된 위치와 비교합니다. 위치 정보는 브라우저 밖으로 나가지 않습니다.`,gpsAsking:`위치 요청 중…`,gpsDenied:`위치 권한이 허용되지 않았습니다.`,gpsTimeout:`위치 확인 시간이 초과되었습니다.`,gpsUnavailable:`위치 정보를 사용할 수 없습니다.`,gpsInsideLikely:` · 추정 범위 내`,gpsDeviceAcc:(e,t)=>` (기기 오차 ±${e} ${t})`,gpsPinOff:(e,t,n,r)=>`GPS 대비 오차 ${e} ${t}${n}${r}`,vpnRuledOutTag:`IP 위치 불일치`,vpnRuledOutParts:(e,t)=>({before:`IP상 위치(`,mid:`)는 물리적으로 불가능합니다. 광섬유 광속 기준 최단 응답 한계를 `,val:`${e} ${t}`,after:` 초과했습니다.`}),vpnPlausibleTag:`IP 위치 타당`,vpnPlausibleParts:()=>({before:`IP상 위치(`,after:`)는 측정된 지연 한계 안에 들어옵니다.`}),historyTitle:e=>`측정 기록 · ${e}회`,historyClear:`지우기`,historyMedianBest:(e,t,n)=>`중앙값 ${e} ${n} · 최소 ${t} ${n}`,historyAria:e=>`GPS 검증 ${e}회 오차 분포`,historyBinTitle:(e,t,n)=>`${t} ${n}: ${e}회`,historyHint:`GPS와 비교하면 오차 분포가 표시됩니다.`,legendLow:`낮음`,legendHigh:`높음`,legendLikelihood:`가능성`,legendHardLimit:`광속 한계`,accumulateRuns:`측정 누적하기`,accumulateRunsCount:e=>`측정 누적하기 · ${e}회`,accumulateTitle:`현재 세션의 측정 결과를 유지하고 다시 실행할 때 인근 서버를 추가 측정합니다.`,shareBtn:`공유`,runAgainBtn:`다시 측정`,resetBtn:`초기화`,cancelBtn:`취소`,builtByPrefix:`제작: `,followOnX:()=>({before:`X(`,sep:`) 또는 `,after:`에서 팔로우하세요.`}),findMoreOn:{before:`더 보기: `,after:``},hideHudHint:`인터페이스를 숨겼습니다. H 키를 누르면 다시 나타납니다.`,showHudBtn:`UI 표시 (H)`,zoomIn:`확대`,zoomOut:`축소`,recenter:`추정 위치로 이동`,hideInterface:`UI 숨기기 (H)`,srComplete:(e,t,n)=>`측정 완료. ${n} 반경 ${e} ${t} 이내로 추정됩니다.`,shareTitle:`결과 공유`,closeBtn:`닫기`,shareIncludeTruth:`기기 GPS와의 실제 오차 포함`,shareItems:{native:{title:`이미지 공유…`,sub:`기기의 앱으로 바로 보내기`},x:{title:`X에 게시`,sub:`초안 열기 · 붙여넣을 이미지 복사`},linkedin:{title:`LinkedIn에 게시`,sub:`초안 열기 · 붙여넣을 이미지 복사`},copy:{title:`이미지 복사`,sub:`Discord, Slack 등에 붙여넣기`},"copy-text":{title:`문구 복사`,sub:`텍스트와 링크만 복사`},save:{title:`이미지 저장`,sub:`PNG, 1200 × 630`},data:{title:`측정값 복사`,sub:`테스트용 JSON 데이터`}},shareCardPill:`GPS 없음 · IP 조회 없음`,shareCardLead:`네트워크 지연만으로 추정한 위치`,shareCardOf:e=>`이내 · ${e}`,shareCardGps:(e,t)=>`추정 핀과 GPS의 오차: ${e} ${t}`,shareCardVpn:(e,t,n)=>`IP 위치 ${e} (물리 한계 ${t} ${n} 초과)`,shareCardServers:e=>`브라우저에서 ${e}개 서버 직접 측정`,shareCardOverhead:e=>`로컬 연결 지연 약 ${e} ms`,shareCardBuiltBy:(e,t)=>t?`제작: ${e} · @${t}`:`제작: ${e}`,shareCardAria:`공유할 결과 이미지 미리보기`,shareCaptionGps:(e,t)=>`Roughly Here에서 GPS도 IP 조회도 없이 ping 지연 시간만으로 내 위치를 맞혔는데 실제 위치와 ${e} ${t} 차이 났어요.`,shareCaptionPlace:(e,t,n)=>`Roughly Here에서 GPS도 IP 조회도 없이 네트워크 지연만으로 ${n} 반경 ${e} ${t} 이내로 추정됐어요.`,shareMsgCopiedCaption:`문구를 복사했습니다`,shareMsgCopyCaptionErr:`문구를 복사하지 못했습니다`,shareMsgSaved:`이미지를 다운로드 폴더에 저장했습니다`,shareMsgImgErr:`이미지를 만들지 못했습니다`,shareMsgShared:`공유했습니다`,shareMsgCancelled:`공유를 취소했습니다`,shareMsgShareErr:`공유 창을 열지 못했습니다`,shareMsgImgCopied:`이미지를 복사했습니다. 원하는 곳에 붙여넣으세요`,shareMsgImgCopyErr:`복사에 실패했습니다. ‘이미지 저장’을 이용해 주세요`,shareMsgDraftTouch:`초안을 열었습니다. 이미지를 붙여넣으세요`,shareMsgDraftMac:`초안을 열었습니다. ⌘V로 이미지를 추가하세요`,shareMsgDraftWin:`초안을 열었습니다. Ctrl+V로 이미지를 추가하세요`,shareMsgDraftSaved:`초안을 열었습니다. 저장된 이미지를 첨부하세요`,shareMsgPopupCopied:`팝업이 차단되었습니다. 이미지가 복사되었으니 사이트를 열어 붙여넣으세요`,shareMsgPopupSaved:`팝업이 차단되었습니다. 이미지가 저장되었습니다`,shareMsgMeasCopied:`측정값을 복사했습니다`,shareMsgMeasErr:`복사하지 못했습니다`,shareMsgGenericErr:`문제가 발생했습니다. 다시 시도해 주세요`,pinYouGps:`내 위치 (GPS)`,pinEstimate:`추정 위치`,tipHost:`호스트`,tipRepliedIn:`응답 시간`,tipMaxRange:`최대 거리`,tipWholeGlobeSlow:`지구 전체 (지연이 커서 좁힐 수 없음)`,tipRouteStretch:`경로 우회`,tipStraightLine:`직선에 가까움`,tipDetour:e=>`직선 대비 약 ${e}배`,tipMapped:`케이블 길이`,tipApproxLength:`추정 경로 길이`,tipOperator:`운영사`,tipUnnamedCable:`이름 없는 케이블`,providerSelfHosted:`자체 서버`,footCablesPrefix:`· 케이블 © `,dirs:{N:`북쪽`,NE:`북동쪽`,E:`동쪽`,SE:`남동쪽`,S:`남쪽`,SW:`남서쪽`,W:`서쪽`,NW:`북서쪽`},aboutTitle:`정보`,aboutWhatTitle:`작동 원리`,aboutWhatP1:`브라우저가 전 세계 서버의 응답 시간을 측정합니다. 신호는 광섬유 속 빛의 속도보다 빨라질 수 없으므로 각 측정값은 거리 상한을 정하고, 여러 원이 겹치는 작은 구역으로 위치가 좁혀집니다.`,aboutWhatP2:`호기심으로 만든 추정 도구입니다. 정확한 위치가 필요한 용도로 사용하지 마세요.`,aboutReadingTitle:`지구본 보는 법`,aboutReadingP1:`따뜻한 빛은 가능성이 가장 높은 구역이며, 선명한 흰색 고리는 가장 빠른 응답이 정하는 광속의 물리적 한계입니다. 연한 파란 선은 해저 케이블이고, 밝은 호는 각 서버로 이어지는 예상 경로입니다.`,aboutReadingP2:`서버나 케이블에 마우스를 올리거나 탭해 상세 정보를 확인하고, 목록의 서버를 누르면 해당 지점으로 이동합니다. 드래그로 회전, 스크롤/핀치로 확대(국경과 도시명 표시), H 키로 UI를 숨기거나 표시할 수 있습니다.`,aboutReadingP3:`‘GPS와 비교’를 누르면 기기에서 확인된 위치가 녹색 점으로 표시되고 추정 위치와 선으로 연결됩니다.`,aboutPrivacyTitle:`개인정보`,aboutPrivacyP1:`이 사이트는 쿠키를 쓰지 않으며 측정 결과를 받아보는 자체 서버도 없습니다. 기본적인 쿠키 없는 방문 통계(페이지 조회와 유입 출처)는 Cloudflare Web Analytics로 집계합니다. 거리 단위(km/mi), 표시 언어, 소리 설정, 선택적 측정 기록은 이 브라우저에만 저장되며, 표시 언어는 위치 추정에 절대 사용되지 않습니다.`,aboutPrivacyP2:`시작 버튼을 누르기 전에는 어떠한 측정 요청도 보내지 않습니다.`,aboutPrivacyP3:`측정을 위해 브라우저가 상용 클라우드 업체(AWS, Microsoft Azure, Oracle, Vultr, Akamai, DigitalOcean, OVH, Hetzner, BinaryLane, Scaleway, Exoscale, Alibaba Cloud, Tencent Cloud, Huawei Cloud, Yandex Cloud)와, 이들이 없는 국가에서는 Datapacket, HOSTKEY, ServersCamp, Uztelecom 또는 Measurement Lab(M-Lab)의 공개 엔드포인트에 작은 요청을 보냅니다. 일반 웹사이트 접속과 마찬가지로 각 서버는 IP 주소를 볼 수 있지만 이 페이지로 IP나 위치를 돌려주지 않으며, 브라우저는 응답에 걸린 밀리초만 측정합니다.`,aboutPrivacyP4:`‘GPS와 비교’는 버튼을 누를 때만 기기 위치를 요청하며, 이 좌표는 페이지 안에서만 비교되고 어디로도 전송되지 않습니다.`,aboutCreditsTitle:`출처`,aboutCablesPrefix:`해저 케이블: © `,aboutCablesSuffix:` 기여자 (ODbL).`,aboutCreditsData:`해안선·국경: Natural Earth. 야간 도시 불빛: NASA Earth Observatory. 3D: three.js.`,aboutLicenses:`전체 라이선스 고지`,aboutInspiredBy:{before:`영감: `,after:``},aboutBuiltAt:{before:``,mid:`(`,after:`) 제작.`},aboutSourceCode:`소스 코드`,aboutMitLicense:`(MIT 라이선스)`},x0={pageTitle:`光速定位：按物理定律估算你的位置`,subtitle:`仅凭网络延迟估算你的大致位置。不用 GPS，也不查 IP。`,about:`关于`,soundMute:`静音`,soundUnmute:`开启音效`,soundTitleOn:`音效已开启（点击静音）`,soundTitleOff:`已静音（点击开启）`,langAria:`显示语言`,kmTitle:`公里`,miTitle:`英里`,unitsAria:`距离单位`,globeControlsAria:`地球仪控制`,canvasAria3d:`显示估算位置、海底光缆与服务器距离限制的交互式 3D 地球仪`,canvasAria2d:`显示估算位置、海底光缆与服务器距离限制的交互式 2D 地球仪`,note2d:`2D 模式`,note2dFallback:`2D 模式（WebGL 不可用）`,noteSim:`模拟延迟数据，非真实测量。`,noteSim2d:`模拟延迟 · 2D 模式`,noteCoarseTimer:e=>`检测到浏览器计时器精度较低（约 ${e} ms），定位精度会下降。`,serversLabel:`服务器`,serversAria:`服务器延迟日志`,serversToggleAria:`展开或收起服务器列表`,serversListAria:`服务器测速结果`,statusReady:`就绪`,statusMeasuring:`测量中…`,statusRefining:`精测中…`,statusDone:`完成`,statusNoReplies:`无响应`,waitingReplies:`等待响应…`,repliedOf:(e,t)=>`已响应 ${e}/${t}`,closestLabel:`最近`,colServer:`服务器`,colPing:`延迟`,colMaxRange:`最大距离`,noRepliesYet:`暂无响应。`,wholeGlobe:`整个地球`,wholeGlobeShort:`整个地球`,flyToTitle:e=>`飞至 ${e}`,stageScanning:`正在扫描全球节点`,stageNarrowing:`正在缩小附近范围`,stageRefining:`正在精测最近 8 个节点`,stageMeasuring:`测量中`,resultAria:`定位估算结果`,idleTitle:`按物理定律，你在地球哪里？`,idleSub:`浏览器会向全球服务器发送约 10 秒测速请求，仅凭延迟估算位置，所有结果均留在浏览器本地。`,startBtn:`开始定位`,tryAgainBtn:`重试`,cooldownSuffix:e=>` (${e}秒)`,startMeta:`约 10 秒 · 仅限本地 · 无需权限`,measuringTitle:`测量中`,measuringSub:`每收到一次响应，候选范围就会进一步缩小。`,failedTitle:`无法连接任何服务器`,failedDetail:`请检查网络连接，或暂时关闭会拦截跨站测速请求的内容拦截器或防火墙。`,failedFallbackDetail:`请检查网络连接后重试。`,heroLead:`估算范围`,heroLeadTitle:`约 68% 置信度的估算区域。地球上的白色圆环表示光速决定的物理距离上限。`,heroPlaceParts:()=>({before:`以内（`,after:`）`}),pinFarParts:(e,t,n,r)=>({before:`定位点位于 `,val:`${r} ${n.length===1?`以${n}`:`${n}方向`} ${e} ${t}`,after:``}),pinNearParts:e=>({before:`定位点位于 `,val:`${e} 附近`,after:``}),likelyRadiusLabel:`（估算半径）`,statPin:`估算坐标`,statDelay:`本地延迟`,statDelayTitle:`估算的设备、局域网、VPN 或运营商固定延迟，已从往返时间中扣除。定位点代表你的网络出口。`,statAccuracy:`误差验证`,exitDelayNote:(e,t,n)=>`本地延迟较高（${e} ms）——可能使用了 VPN、漫游、卫星网络或较远的运营商出口。定位点指示网络出口，你的设备可能相距最多约 ${t} ${n}。`,compareGps:`与 GPS 对比`,compareGpsTitle:`将估算位置与设备报告的位置对比，仅在浏览器本地计算，不会上传。`,gpsAsking:`正在请求定位…`,gpsDenied:`未授予位置权限。`,gpsTimeout:`获取位置超时。`,gpsUnavailable:`无法获取位置。`,gpsInsideLikely:` · 在估算范围内`,gpsDeviceAcc:(e,t)=>`（设备精度 ±${e} ${t}）`,gpsPinOff:(e,t,n,r)=>`定位点与 GPS 相差 ${e} ${t}${n}${r}`,vpnRuledOutTag:`已排除 IP 位置`,vpnRuledOutParts:(e,t)=>({before:`IP 显示在 `,mid:`，这在物理上不可能——按光纤光速计算，超出最快响应的距离上限 `,val:`${e} ${t}`,after:`。`}),vpnPlausibleTag:`IP 位置合理`,vpnPlausibleParts:()=>({before:`IP 显示的 `,after:` 落在当前延迟允许的物理范围内。`}),historyTitle:e=>`历史记录 · ${e} 次`,historyClear:`清空`,historyMedianBest:(e,t,n)=>`中位数 ${e} ${n} · 最佳 ${t} ${n}`,historyAria:e=>`${e} 次 GPS 对比误差分布`,historyBinTitle:(e,t,n)=>`${t} ${n}：${e} 次`,historyHint:`点击“与 GPS 对比”可记录误差分布。`,legendLow:`低`,legendHigh:`高`,legendLikelihood:`可能性`,legendHardLimit:`光速上限`,accumulateRuns:`叠加多次测量`,accumulateRunsCount:e=>`叠加多次测量 · ${e} 次`,accumulateTitle:`保留当前会话的测速数据，再次运行时补测附近节点以收紧范围。`,shareBtn:`分享`,runAgainBtn:`重测`,resetBtn:`重置`,cancelBtn:`取消`,builtByPrefix:`作者 `,followOnX:()=>({before:`在 X 上关注 `,sep:`，或访问 `,after:`。`}),findMoreOn:{before:`更多项目：`,after:``},hideHudHint:`界面已隐藏，按 H 键重新显示。`,showHudBtn:`显示界面 (H)`,zoomIn:`放大`,zoomOut:`缩小`,recenter:`回到估算位置`,hideInterface:`隐藏界面 (H)`,srComplete:(e,t,n)=>`测量完成，估算位于距 ${n} ${e} ${t} 以内。`,shareTitle:`分享结果`,closeBtn:`关闭`,shareIncludeTruth:`包含与设备 GPS 的实测误差`,shareItems:{native:{title:`分享图片…`,sub:`直接发送到设备上的应用`},x:{title:`发到 X`,sub:`打开草稿 · 自动复制图片到剪贴板`},linkedin:{title:`发到 LinkedIn`,sub:`打开草稿 · 自动复制图片到剪贴板`},copy:{title:`复制图片`,sub:`粘贴到 Discord、Slack 等应用`},"copy-text":{title:`复制文案`,sub:`仅复制文字与链接`},save:{title:`保存图片`,sub:`PNG, 1200 × 630`},data:{title:`复制测速数据`,sub:`用于测试的 JSON 数据`}},shareCardPill:`无 GPS · 不查 IP`,shareCardLead:`仅凭网络延迟，估算位置在`,shareCardOf:e=>`以内 · ${e}`,shareCardGps:(e,t)=>`估算点与我的 GPS 相差 ${e} ${t}`,shareCardVpn:(e,t,n)=>`IP 显示在 ${e}（超出物理极限 ${t} ${n}）`,shareCardServers:e=>`浏览器直接测量了全球 ${e} 台服务器`,shareCardOverhead:e=>`本地连接固定延迟约 ${e} ms`,shareCardBuiltBy:(e,t)=>t?`制作：${e} · @${t}`:`制作：${e}`,shareCardAria:`待分享的结果卡片预览`,shareCaptionGps:(e,t)=>`光速定位不用 GPS 也不查 IP，仅凭 ping 延迟猜我的位置，结果和实际位置相差 ${e} ${t}。`,shareCaptionPlace:(e,t,n)=>`光速定位不用 GPS 也不查 IP，仅凭网络延迟就把我定位在距 ${n} ${e} ${t} 以内。`,shareMsgCopiedCaption:`文案已复制`,shareMsgCopyCaptionErr:`无法复制文案`,shareMsgSaved:`图片已保存到下载目录`,shareMsgImgErr:`生成图片失败`,shareMsgShared:`已分享`,shareMsgCancelled:`已取消分享`,shareMsgShareErr:`无法打开系统分享面板`,shareMsgImgCopied:`图片已复制，可直接粘贴`,shareMsgImgCopyErr:`复制失败，请使用“保存图片”`,shareMsgDraftTouch:`草稿已打开，请将图片粘贴进帖子`,shareMsgDraftMac:`草稿已打开，按 ⌘V 粘贴图片`,shareMsgDraftWin:`草稿已打开，按 Ctrl+V 粘贴图片`,shareMsgDraftSaved:`草稿已打开，请上传已保存的图片`,shareMsgPopupCopied:`弹窗被拦截——图片已复制，打开网站粘贴即可`,shareMsgPopupSaved:`弹窗被拦截——图片已保存到下载目录`,shareMsgMeasCopied:`测速数据已复制`,shareMsgMeasErr:`复制失败`,shareMsgGenericErr:`出了点问题，请重试`,pinYouGps:`当前位置 (GPS)`,pinEstimate:`估算位置`,tipHost:`主机`,tipRepliedIn:`响应耗时`,tipMaxRange:`最大距离`,tipWholeGlobeSlow:`整个地球（延迟过大无法缩小范围）`,tipRouteStretch:`路径绕行`,tipStraightLine:`接近直线`,tipDetour:e=>`约为直线的 ${e} 倍`,tipMapped:`光缆长度`,tipApproxLength:`估算路径长度`,tipOperator:`运营商`,tipUnnamedCable:`未命名光缆`,providerSelfHosted:`自建节点`,footCablesPrefix:`· 光缆 © `,dirs:{N:`北`,NE:`东北`,E:`东`,SE:`东南`,S:`南`,SW:`西南`,W:`西`,NW:`西北`},aboutTitle:`关于`,aboutWhatTitle:`这是什么`,aboutWhatP1:`你的浏览器会测量世界各地服务器响应所需的时间。信号传播速度不可能超过光纤中的光速，因此每个响应时间都给出了你与该服务器之间的距离上限，多个圆的交集就能框定出你的大致区域。`,aboutWhatP2:`这是一个出于好奇心制作的估算小工具，请勿用于任何严肃用途。`,aboutReadingTitle:`如何查看地球仪`,aboutReadingP1:`暖色发光区域表示最可能的位置；白色细环是最快响应决定的光速物理边界。淡蓝色线条是海底光缆，亮色弧线表示到各服务器的可能路径。`,aboutReadingP2:`悬停或点击服务器、光缆可查看详情，点击列表中的服务器可飞至该节点。拖动旋转、滚轮或双指缩放可查看国界与城市名，按 H 键可隐藏或显示界面。`,aboutReadingP3:`点击“与 GPS 对比”后，绿点会标出设备报告的位置，并用连线连接回估算点。`,aboutPrivacyTitle:`隐私说明`,aboutPrivacyP1:`本站不使用 Cookie，也没有会收集你定位结果的自建服务器。基础无 Cookie 访问统计（浏览量与来源域名）由 Cloudflare Web Analytics 提供。单位（公里/英里）、显示语言、音效开关和可选的本地历史记录仅保存在你的浏览器中，显示语言绝不会参与位置估算。`,aboutPrivacyP2:`在你点击开始按钮之前，不会发送任何测速请求。`,aboutPrivacyP3:`测速时，浏览器会向各大商用云厂商（AWS、Microsoft Azure、Oracle、Vultr、Akamai、DigitalOcean、OVH、Hetzner、BinaryLane、Scaleway、Exoscale、阿里云、腾讯云、华为云、Yandex Cloud），以及在其未覆盖的国家向 Datapacket、HOSTKEY、ServersCamp、Uztelecom 或 Measurement Lab（M-Lab）的公开节点发起轻量请求。与访问任何网页一样，对方服务器能看到你的 IP 地址，但它们不会向本页面回传你的 IP 或位置——浏览器只记录响应毫秒数。`,aboutPrivacyP4:`仅在你点击“与 GPS 对比”时才会请求设备定位，坐标只留在本页内存中对比，绝不会发送到任何地方。`,aboutCreditsTitle:`致谢`,aboutCablesPrefix:`海底光缆：© `,aboutCablesSuffix:` 贡献者 (ODbL)。`,aboutCreditsData:`海岸线与国界：Natural Earth。城市灯光：NASA Earth Observatory。3D 渲染：three.js。`,aboutLicenses:`完整开源许可声明`,aboutInspiredBy:{before:`灵感来源：`,after:``},aboutBuiltAt:{before:`由 `,mid:` 开发（`,after:`）。`},aboutSourceCode:`源代码`,aboutMitLicense:`（MIT 许可证）`},S0={pageTitle:`Roughly Here：依物理定律估算你的位置`,subtitle:`只用網路延遲估算你的大致位置。不使用 GPS，也不查詢 IP。`,about:`關於`,soundMute:`靜音`,soundUnmute:`開啟音效`,soundTitleOn:`音效已開啟（點選靜音）`,soundTitleOff:`已靜音（點選開啟）`,langAria:`顯示語言`,kmTitle:`公里`,miTitle:`英里`,unitsAria:`距離單位`,globeControlsAria:`地球儀控制`,canvasAria3d:`顯示估算位置、海底電纜與伺服器距離限制的互動式 3D 地球儀`,canvasAria2d:`顯示估算位置、海底電纜與伺服器距離限制的互動式 2D 地球儀`,note2d:`2D 模式`,note2dFallback:`2D 模式（不支援 WebGL）`,noteSim:`模擬延遲資料，非實際測量。`,noteSim2d:`模擬延遲 · 2D 模式`,noteCoarseTimer:e=>`偵測到瀏覽器計時器精確度較低（約 ${e} ms），定位精確度會下降。`,serversLabel:`伺服器`,serversAria:`伺服器延遲紀錄`,serversToggleAria:`展開或收合伺服器清單`,serversListAria:`伺服器測速結果`,statusReady:`準備就緒`,statusMeasuring:`測量中…`,statusRefining:`精準測量中…`,statusDone:`完成`,statusNoReplies:`無回應`,waitingReplies:`等待回應…`,repliedOf:(e,t)=>`已回應 ${e}/${t}`,closestLabel:`最近`,colServer:`伺服器`,colPing:`延遲`,colMaxRange:`最大距離`,noRepliesYet:`尚無回應。`,wholeGlobe:`整個地球`,wholeGlobeShort:`整個地球`,flyToTitle:e=>`飛往 ${e}`,stageScanning:`正在掃描全球節點`,stageNarrowing:`正在縮小附近範圍`,stageRefining:`正在精準測量最近的 8 個節點`,stageMeasuring:`測量中`,resultAria:`定位估算結果`,idleTitle:`依照物理定律，你在地球哪裡？`,idleSub:`瀏覽器會向全球伺服器送出約 10 秒測速請求，只靠延遲估算位置，所有結果都留在瀏覽器本機。`,startBtn:`開始定位`,tryAgainBtn:`重試`,cooldownSuffix:e=>` (${e}秒)`,startMeta:`約 10 秒 · 僅限本機 · 無需權限`,measuringTitle:`測量中`,measuringSub:`每收到一次回應，候選範圍就會進一步縮小。`,failedTitle:`無法連線到任何伺服器`,failedDetail:`請檢查網路連線，或暫時關閉會阻擋跨站測速請求的內容封鎖程式或防火牆。`,failedFallbackDetail:`請檢查網路連線後再試一次。`,heroLead:`估算範圍`,heroLeadTitle:`約 68% 信賴區間的估算區域。地球上的白色圓環代表光速決定的物理距離上限。`,heroPlaceParts:()=>({before:`以內（`,after:`）`}),pinFarParts:(e,t,n,r)=>({before:`定位點位於 `,val:`${r} ${n.length===1?`以${n}`:`${n}方向`} ${e} ${t}`,after:``}),pinNearParts:e=>({before:`定位點位於 `,val:`${e} 附近`,after:``}),likelyRadiusLabel:`（估算半徑）`,statPin:`估算座標`,statDelay:`近端延遲`,statDelayTitle:`估算的裝置、區域網路、VPN 或 ISP 固定延遲，已從往返時間中扣除。定位點代表你的網路出口。`,statAccuracy:`誤差驗證`,exitDelayNote:(e,t,n)=>`近端延遲偏高（${e} ms）——可能使用 VPN、漫遊、衛星網路或較遠的 ISP 出口。定位點標示網路出口，你的裝置可能相距最多約 ${t} ${n}。`,compareGps:`與 GPS 比較`,compareGpsTitle:`將估算位置與裝置回報的位置比較，只在瀏覽器內計算，不會上傳。`,gpsAsking:`正在要求定位…`,gpsDenied:`未授予定位權限。`,gpsTimeout:`取得位置逾時。`,gpsUnavailable:`無法取得位置。`,gpsInsideLikely:` · 位於估算範圍內`,gpsDeviceAcc:(e,t)=>`（裝置精確度 ±${e} ${t}）`,gpsPinOff:(e,t,n,r)=>`定位點與 GPS 相差 ${e} ${t}${n}${r}`,vpnRuledOutTag:`已排除 IP 位置`,vpnRuledOutParts:(e,t)=>({before:`IP 顯示在 `,mid:`，這在物理上不可能——依光纖光速計算，超出最快回應的距離上限 `,val:`${e} ${t}`,after:`。`}),vpnPlausibleTag:`IP 位置合理`,vpnPlausibleParts:()=>({before:`IP 顯示的 `,after:` 落在目前延遲允許的物理範圍內。`}),historyTitle:e=>`歷史紀錄 · ${e} 次`,historyClear:`清除`,historyMedianBest:(e,t,n)=>`中位數 ${e} ${n} · 最佳 ${t} ${n}`,historyAria:e=>`${e} 次 GPS 比較誤差分布`,historyBinTitle:(e,t,n)=>`${t} ${n}：${e} 次`,historyHint:`按下「與 GPS 比較」即可記錄誤差分布。`,legendLow:`低`,legendHigh:`高`,legendLikelihood:`可能性`,legendHardLimit:`光速上限`,accumulateRuns:`疊加多次測量`,accumulateRunsCount:e=>`疊加多次測量 · ${e} 次`,accumulateTitle:`保留本次的測速資料，重新執行時補測附近節點以縮小範圍。`,shareBtn:`分享`,runAgainBtn:`重測`,resetBtn:`重設`,cancelBtn:`取消`,builtByPrefix:`作者 `,followOnX:()=>({before:`在 X 上追蹤 `,sep:`，或前往 `,after:`。`}),findMoreOn:{before:`更多作品：`,after:``},hideHudHint:`介面已隱藏，按 H 鍵重新顯示。`,showHudBtn:`顯示介面 (H)`,zoomIn:`放大`,zoomOut:`縮小`,recenter:`回到估算位置`,hideInterface:`隱藏介面 (H)`,srComplete:(e,t,n)=>`測量完成，估算位於距 ${n} ${e} ${t} 以內。`,shareTitle:`分享結果`,closeBtn:`關閉`,shareIncludeTruth:`包含與裝置 GPS 的實測誤差`,shareItems:{native:{title:`分享圖片…`,sub:`直接傳送到裝置上的應用程式`},x:{title:`發布到 X`,sub:`開啟草稿 · 自動複製圖片到剪貼簿`},linkedin:{title:`發布到 LinkedIn`,sub:`開啟草稿 · 自動複製圖片到剪貼簿`},copy:{title:`複製圖片`,sub:`貼到 Discord、Slack 等處`},"copy-text":{title:`複製文字`,sub:`只複製文字與連結`},save:{title:`儲存圖片`,sub:`PNG, 1200 × 630`},data:{title:`複製測速資料`,sub:`測試用的 JSON 格式`}},shareCardPill:`無 GPS · 不查 IP`,shareCardLead:`只靠網路延遲，估算位置在`,shareCardOf:e=>`以內 · ${e}`,shareCardGps:(e,t)=>`估算點與我的 GPS 相差 ${e} ${t}`,shareCardVpn:(e,t,n)=>`IP 顯示在 ${e}（超出物理極限 ${t} ${n}）`,shareCardServers:e=>`瀏覽器直接測量全球 ${e} 台伺服器`,shareCardOverhead:e=>`近端連線固定延遲約 ${e} ms`,shareCardBuiltBy:(e,t)=>t?`製作：${e} · @${t}`:`製作：${e}`,shareCardAria:`即將分享的結果圖片預覽`,shareCaptionGps:(e,t)=>`Roughly Here 不用 GPS 也不查 IP，只靠 ping 延遲猜我的位置，結果跟實際位置相差 ${e} ${t}。`,shareCaptionPlace:(e,t,n)=>`Roughly Here 不用 GPS 也不查 IP，只靠網路延遲就把我定位在距 ${n} ${e} ${t} 以內。`,shareMsgCopiedCaption:`已複製文字`,shareMsgCopyCaptionErr:`無法複製文字`,shareMsgSaved:`圖片已儲存至下載項目`,shareMsgImgErr:`無法產生圖片`,shareMsgShared:`已分享`,shareMsgCancelled:`已取消分享`,shareMsgShareErr:`無法開啟系統分享選單`,shareMsgImgCopied:`圖片已複製，可直接貼上`,shareMsgImgCopyErr:`複製失敗，請改用「儲存圖片」`,shareMsgDraftTouch:`已開啟草稿，請將圖片貼到貼文中`,shareMsgDraftMac:`已開啟草稿，按 ⌘V 貼上圖片`,shareMsgDraftWin:`已開啟草稿，按 Ctrl+V 貼上圖片`,shareMsgDraftSaved:`已開啟草稿，請附上已儲存的圖片`,shareMsgPopupCopied:`彈出視窗被阻擋——圖片已複製，開啟網站後貼上即可`,shareMsgPopupSaved:`彈出視窗被阻擋——圖片已儲存至下載項目`,shareMsgMeasCopied:`已複製測速資料`,shareMsgMeasErr:`無法複製`,shareMsgGenericErr:`發生問題，請再試一次`,pinYouGps:`目前位置 (GPS)`,pinEstimate:`估算位置`,tipHost:`主機`,tipRepliedIn:`回應時間`,tipMaxRange:`最大距離`,tipWholeGlobeSlow:`整個地球（延遲過大無法縮小範圍）`,tipRouteStretch:`路徑繞行`,tipStraightLine:`接近直線`,tipDetour:e=>`約為直線的 ${e} 倍`,tipMapped:`電纜長度`,tipApproxLength:`概估路徑長度`,tipOperator:`營運商`,tipUnnamedCable:`未命名海纜`,providerSelfHosted:`自架節點`,footCablesPrefix:`· 海纜 © `,dirs:{N:`北`,NE:`東北`,E:`東`,SE:`東南`,S:`南`,SW:`西南`,W:`西`,NW:`西北`},aboutTitle:`關於`,aboutWhatTitle:`這是什麼`,aboutWhatP1:`你的瀏覽器會測量世界各地伺服器回應所需的時間。訊號傳播速度不可能超過光纖中的光速，因此每個回應時間都決定了你與該伺服器之間的距離上限，多個範圍的交集就能框出你的大致區域。`,aboutWhatP2:`這是一個出於好奇心製作的估算小工具，請勿用於任何重要用途。`,aboutReadingTitle:`如何看懂地球儀`,aboutReadingP1:`暖色發光區域代表最可能的位置；白色細環是最快回應決定的光速物理邊界。淡藍色線條是海底電纜，亮色弧線代表連往各伺服器的可能路徑。`,aboutReadingP2:`將游標移到或點選伺服器、海纜可查看詳情，點選清單中的伺服器可飛往該節點。拖曳旋轉、滾輪或雙指縮放可查看國界與城市名稱，按 H 鍵可隱藏或顯示介面。`,aboutReadingP3:`按下「與 GPS 比較」後，綠點會標示裝置回報的位置，並以連線連回估算點。`,aboutPrivacyTitle:`隱私權說明`,aboutPrivacyP1:`本站不使用 Cookie，也沒有會接收你定位結果的自架伺服器。基本的無 Cookie 造訪統計（瀏覽次數與來源網域）由 Cloudflare Web Analytics 提供。距離單位（公里/英里）、顯示語言、音效設定與選用的本機歷史紀錄只儲存在你的瀏覽器中，顯示語言絕不會參與位置估算。`,aboutPrivacyP2:`在你按下開始按鈕之前，不會送出任何測速請求。`,aboutPrivacyP3:`測速時，瀏覽器會向各大商用雲端業者（AWS、Microsoft Azure、Oracle、Vultr、Akamai、DigitalOcean、OVH、Hetzner、BinaryLane、Scaleway、Exoscale、阿里雲、騰訊雲、華為雲、Yandex Cloud），以及在其未涵蓋的國家向 Datapacket、HOSTKEY、ServersCamp、Uztelecom 或 Measurement Lab（M-Lab）的公開節點送出輕量請求。與造訪一般網站相同，對方伺服器能看到你的 IP 位址，但不會將你的 IP 或位置回傳給本頁——瀏覽器只記錄回應的毫秒數。`,aboutPrivacyP4:`只有在你按下「與 GPS 比較」時才會要求裝置定位，座標只留在本頁中比較，絕不會傳送到任何地方。`,aboutCreditsTitle:`致謝`,aboutCablesPrefix:`海底電纜：© `,aboutCablesSuffix:` 貢獻者 (ODbL)。`,aboutCreditsData:`海岸線與國界：Natural Earth。城市夜景：NASA Earth Observatory。3D 繪圖：three.js。`,aboutLicenses:`完整授權聲明`,aboutInspiredBy:{before:`靈感來源：`,after:``},aboutBuiltAt:{before:`由 `,mid:` 製作（`,after:`）。`},aboutSourceCode:`原始碼`,aboutMitLicense:`（MIT 授權）`},C0=[{value:`en`,short:`EN`,label:`English`},{value:`de`,short:`DE`,label:`Deutsch`},{value:`ja`,short:`日本語`,label:`日本語`},{value:`zh-Hans`,short:`简体`,label:`简体中文`},{value:`zh-Hant`,short:`繁體`,label:`繁體中文`},{value:`ko`,short:`한국어`,label:`한국어`}],w0={en:v0,de:_0,ja:y0,"zh-Hans":x0,"zh-Hant":S0,ko:b0},T0=`sol-lang`,E0=new Set([`en`,`de`,`ja`,`zh-Hans`,`zh-Hant`,`ko`]);function ev(e){if(!e)return null;let t=e.trim();if(E0.has(t))return t;let n=t.toLowerCase();return n===`de`||n.startsWith(`de-`)?`de`:n.startsWith(`ja`)?`ja`:n.startsWith(`ko`)?`ko`:n===`zh-hant`||n.startsWith(`zh-hant-`)||n.startsWith(`zh-tw`)||n.startsWith(`zh-hk`)||n.startsWith(`zh-mo`)?`zh-Hant`:n===`zh`||n.startsWith(`zh-`)?`zh-Hans`:n.startsWith(`en`)?`en`:null}function tv(){try{let e=localStorage.getItem(T0);return e&&E0.has(e)?e:null}catch{return null}}function nv(e){typeof document<`u`&&(document.documentElement&&(document.documentElement.lang=e),document.title=w0[e].pageTitle)}var rv=typeof window>`u`?`zh-Hans`:function(){if(typeof location<`u`)try{let e=ev(new URLSearchParams(location.search).get(`lang`));if(e)return e}catch{}return tv()??`zh-Hans`}();nv(rv);var iv=new Set,av=()=>rv,Q=()=>w0[rv];function ov(e){if(E0.has(e)&&e!==rv){rv=e,nv(e);try{localStorage.setItem(T0,e)}catch{}for(let e of iv)e()}}function sv(e){return iv.add(e),()=>{iv.delete(e)}}function cv(e=rv){switch(e){case`ja`:return`Inter, 'Hiragino Sans', 'Noto Sans JP', 'Yu Gothic UI', 'Meiryo', system-ui, sans-serif`;case`zh-Hans`:return`Inter, 'PingFang SC', 'Noto Sans SC', 'Microsoft YaHei', system-ui, sans-serif`;case`zh-Hant`:return`Inter, 'PingFang TC', 'Noto Sans TC', 'Microsoft JhengHei', system-ui, sans-serif`;case`ko`:return`Inter, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', system-ui, sans-serif`;default:return`Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif`}}function lv(e){if(rv!==`en`||!e&&tv()!==null)return null;let t=e??(typeof navigator<`u`?navigator.languages??[navigator.language]:[]);for(let e of t){let t=ev(e);if(t&&t!==`en`)return t;if(t===`en`)return null}return null}var uv=null,dv=new Map,fv={"United States":`US`,"United States of America":`US`,"United Kingdom":`GB`,UK:`GB`,"South Korea":`KR`,Korea:`KR`,"North Korea":`KP`,Taiwan:`TW`,"Hong Kong":`HK`,Macau:`MO`,Macao:`MO`,Russia:`RU`,"Czech Republic":`CZ`,Czechia:`CZ`,"DR Congo":`CD`,"Democratic Republic of the Congo":`CD`,"Republic of the Congo":`CG`,"Ivory Coast":`CI`,"Côte d'Ivoire":`CI`,Vietnam:`VN`,Turkey:`TR`,Türkiye:`TR`,UAE:`AE`,"United Arab Emirates":`AE`,Myanmar:`MM`,"Trinidad and Tobago":`TT`,"Bosnia and Herzegovina":`BA`,"Cabo Verde":`CV`,Reunion:`RE`};function pv(e){if(!uv){uv=new Map;for(let[e,t]of Object.entries(fv))uv.set(e.toLowerCase(),t);try{let e=new Intl.DisplayNames([`en`],{type:`region`});for(let t=65;t<=90;t++)for(let n=65;n<=90;n++){let r=String.fromCharCode(t,n),i=e.of(r);i&&i!==r&&!uv.has(i.toLowerCase())&&uv.set(i.toLowerCase(),r)}}catch{}}return uv.get(e.trim().toLowerCase())??null}function mv(e){if(!e||rv===`en`)return e;let t=pv(e);if(!t)return e;let n=dv.get(rv);if(n===void 0){try{n=new Intl.DisplayNames([rv],{type:`region`,style:`short`})}catch{n=null}dv.set(rv,n)}return n?.of(t)??e}var hv={Hanover:`Hannover`,Cologne:`Köln`,Munich:`München`,Nuremberg:`Nürnberg`,Vienna:`Wien`,Zurich:`Zürich`,Geneva:`Genf`,Warsaw:`Warschau`,Milan:`Mailand`,Turin:`Turin`,Prague:`Prag`,Brussels:`Brüssel`,Copenhagen:`Kopenhagen`,Strasbourg:`Straßburg`};function gv(e,t){let n=mv(t);return!n||n.trim().toLowerCase()===e.trim().toLowerCase()?``:`${rv===`en`||rv===`de`?`, `:rv===`ja`?`・`:` · `}${n}`}function _v(e,t){let n=rv===`de`?hv[e]??e:e;return`${n}${gv(n,t)}`}var vv=Math.PI/180;function yv(e,t,n=1){let r=(90-e)*vv,i=(t+180)*vv,a=Math.sin(r);return[-n*a*Math.cos(i),n*Math.cos(r),n*a*Math.sin(i)]}function bv(e=new Date){let t=Date.UTC(e.getUTCFullYear(),0,0),n=(e.getTime()-t)/864e5,r=2*Math.PI/365.24*(n-81),i=23.44*Math.sin(r),a=9.87*Math.sin(2*r)-7.53*Math.cos(r)-1.5*Math.sin(r);return{lat:i,lon:((-15*(e.getUTCHours()+e.getUTCMinutes()/60+e.getUTCSeconds()/3600-12+a/60)+180)%360+360)%360-180}}var xv=38,Sv=1.35,Cv=6,wv=3.3,Tv=2.6,Ev=1.001,ey=82,ty=60;function ny(){let e=[],t=new J,n=new J,r=(r,i,a,o)=>{n0(r,i,Ev,t),n0(a,o,Ev,n),e.push(t.x,t.y,t.z,n.x,n.y,n.z)};for(let e=-75;e<=75;e+=15)for(let t=-180;t<180;t+=3)r(e,t,e,t+3);for(let e=-180;e<180;e+=15)for(let t=-75;t<75;t+=3)r(t,e,t+3,e);let i=new go;return i.setAttribute(`position`,new to(e,3)),i}var ry=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2;function iy(){let e=new Ss(new Uint8Array([0,0,0,255]),1,1);return e.needsUpdate=!0,e}function ay(e,t){let{lat:n,lon:r}=bv(e);return n0(n,r,1,t)}function oy(e,t){let i=()=>t?.onDirty?.(),a=new t1({antialias:!0,powerPreference:`default`}),o=2;a.setPixelRatio(Math.min(window.devicePixelRatio||1,o)),a.domElement.className=`sol-canvas`,a.domElement.setAttribute(`role`,`img`);let s=()=>a.domElement.setAttribute(`aria-label`,Q().canvasAria3d);s(),sv(s),a.domElement.style.display=`block`,a.domElement.style.width=`100%`,a.domElement.style.height=`100%`,a.domElement.style.touchAction=`none`,e.appendChild(a.domElement);let l=new vi,d=new X(u0.backgroundColor);l.background=d;let f=new Su(xv,1,.15,20);n0(28,112,wv,f.position),f.lookAt(0,0,0);let p=0,m=0;function h(){let e=F.x,t=F.y;Math.abs(m)<5e-4||e<=0||t<=0?f.clearViewOffset():f.setViewOffset(e,t,0,m*t,e,t),f.updateProjectionMatrix()}let g=typeof window.matchMedia==`function`?window.matchMedia(`(pointer: coarse)`):null,_=()=>!!g?.matches,v=new f1(f,a.domElement);v.enableDamping=!0,v.dampingFactor=_()?.12:.09,v.enablePan=!1,v.minDistance=Sv,v.maxDistance=Cv,v.minPolarAngle=dn.degToRad(8),v.maxPolarAngle=dn.degToRad(172),v.target.set(0,0,0);let y=()=>{let{rotateSpeed:e,zoomSpeed:t}=function(e,t,n){let r=Math.max(.15,e-1),i=Math.tan(t*Math.PI/180/2),a=n?1:1.15;return{rotateSpeed:Math.max(.035,Math.min(.55,r*i*a/Math.PI)),zoomSpeed:Math.max(.35,Math.min(.7,.28+.25*r))}}(f.position.length(),f.fov,_());v.rotateSpeed=e,v.zoomSpeed=t};y(),v.addEventListener(`change`,y),v.update(),f.updateMatrixWorld();let b=new ui;b.name=`globeGroup`,l.add(b);let x=iy(),S=iy(),C=Math.min(8,a.capabilities.getMaxAnisotropy()),w=new dl({vertexShader:d0,fragmentShader:f0,uniforms:{uLand:{value:x},uColor:{value:new X(u0.oceanColor)},uLandColor:{value:new X(u0.landColor)},uCoastColor:{value:new X(u0.coastColor)},uCoastOpacity:{value:u0.coastOpacity},uRimColor:{value:new X(u0.atmosphereColor)},uShade:{value:u0.oceanShade},uRim:{value:u0.rimIntensity},uLights:{value:S},uLightsColor:{value:new X(u0.lightsColor)},uLightsStrength:{value:u0.lightsStrength},uLightsByDay:{value:u0.lightsByDay},uDayBoost:{value:u0.dayBoost},uSunDir:{value:new J(1,0,0)}}});ay(new Date,w.uniforms.uSunDir.value);let T=0,E=new mu;E.load(`/roughly-here/data/land.png`,e=>{e.colorSpace=``,e.wrapS=n,e.wrapT=r,e.minFilter=u,e.magFilter=c,e.generateMipmaps=!0,e.anisotropy=C,w.uniforms.uLand.value=e,x.dispose(),i()}),E.load(`/roughly-here/data/lights.jpg`,e=>{e.colorSpace=``,e.wrapS=n,e.anisotropy=C,w.uniforms.uLights.value=e,S.dispose(),i()});let D=new ys(new nl(1,160,110),w);D.name=`ocean`,D.renderOrder=-10,b.add(D);let O=new nc({color:u0.graticuleColor,transparent:!0,depthWrite:!1,opacity:u0.graticuleOpacity}),k=new mc(ny(),O);k.name=`graticule`,k.renderOrder=-9,k.visible=u0.graticuleOpacity>.001,b.add(k);let A=+Math.max(1.01,u0.atmosphereSize),j=new dl({vertexShader:p0,fragmentShader:m0,side:1,transparent:!0,depthWrite:!1,blending:2,uniforms:{uColor:{value:new X(u0.atmosphereColor)},uIntensity:{value:u0.atmosphereIntensity},uFalloff:{value:u0.atmosphereFalloff},uSize:{value:A},uRadius:{value:1}}}),M=new ys(new nl(1,96,64),j);M.name=`atmosphere`,M.renderOrder=-20,M.scale.setScalar(A),M.visible=u0.atmosphereIntensity>0,l.add(M);let N=e=>{e===`light`?(d.set(`#f4f6fa`),w.uniforms.uColor.value.set(`#dce6f5`),w.uniforms.uLandColor.value.set(`#fafcff`),w.uniforms.uCoastColor.value.set(`#64748b`),w.uniforms.uCoastOpacity.value=.78,w.uniforms.uRimColor.value.set(`#3b82f6`),w.uniforms.uShade.value=.22,w.uniforms.uRim.value=.16,w.uniforms.uLightsColor.value.set(`#2f55ff`),w.uniforms.uLightsStrength.value=.16,w.uniforms.uDayBoost.value=.05,j.uniforms.uColor.value.set(`#60a5fa`),j.uniforms.uIntensity.value=.12,O.color.set(`#0f172a`),O.opacity=.06):(d.set(`#08090b`),w.uniforms.uColor.value.set(`#0d1118`),w.uniforms.uLandColor.value.set(`#2f343c`),w.uniforms.uCoastColor.value.set(`#738091`),w.uniforms.uCoastOpacity.value=.7,w.uniforms.uRimColor.value.set(`#8abbff`),w.uniforms.uShade.value=.35,w.uniforms.uRim.value=.14,w.uniforms.uLightsColor.value.set(`#cfe0ff`),w.uniforms.uLightsStrength.value=.96,w.uniforms.uDayBoost.value=.2,j.uniforms.uColor.value.set(`#8abbff`),j.uniforms.uIntensity.value=.24,O.color.set(`#ffffff`),O.opacity=.035),i()};N(document.documentElement.dataset.theme||`dark`),window.addEventListener(`devon-theme-change`,e=>{let t=e.detail;N(t)});let P=!1;a.domElement.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),P=!0}),a.domElement.addEventListener(`webglcontextrestored`,()=>{P=!1,i(),re()});let F=new q(1,1),I=!1,L=!0,R=1e6,z=!1,ee=new J,te=new fn,B=null,ne=()=>{B&&(B=null,v.enabled=!0,v.update(),y(),R=0)};v.addEventListener(`start`,()=>{I=!0,R=0,a.domElement.classList.add(`is-grabbing`)}),v.addEventListener(`end`,()=>{I=!1,R=0,a.domElement.classList.remove(`is-grabbing`)}),a.domElement.addEventListener(`pointerdown`,ne,{capture:!0}),a.domElement.addEventListener(`wheel`,ne,{capture:!0,passive:!0});function V(e){if(!B)return;B.elapsed+=e;let t=Math.min(1,B.elapsed/B.duration),n=ry(t);n0(B.fromLat+B.dLat*n,B.fromLon+B.dLon*n,Math.min(Cv,dn.lerp(B.fromDist,B.toDist,n)+Math.sin(Math.PI*n)*B.lift),f.position),f.up.set(0,1,0),f.lookAt(0,0,0),t>=1&&ne()}function re(){P||a.render(l,f)}function ie(){let t=Math.max(1,e.clientWidth||window.innerWidth),n=Math.max(1,e.clientHeight||window.innerHeight),r=Math.min(window.devicePixelRatio||1,o);(t!==F.x||n!==F.y||a.getPixelRatio()!==r)&&(F.set(t,n),a.setPixelRatio(r),a.setSize(t,n,!1),f.aspect=t/n,f.fov=f.aspect<1?dn.radToDeg(2*Math.atan(Math.tan(dn.degToRad(xv/2))/f.aspect)):xv,f.fov=Math.min(f.fov,75),h(),y())}typeof ResizeObserver<`u`?new ResizeObserver(()=>{ie(),i()}).observe(e):window.addEventListener(`resize`,ie),ie();let H=new J,ae=new fn,oe=new J;return{scene:l,camera:f,renderer:a,globeGroup:b,update:function(e,t){if(e-T>=ty&&(T=e,ay(new Date,w.uniforms.uSunDir.value)),Math.abs(p-m)>4e-4){if(g0())m=p;else{let e=1-Math.exp(-10*t);m+=(p-m)*e,Math.abs(p-m)<=4e-4&&(m=p)}h()}ee.copy(f.position),te.copy(f.quaternion),B?V(t):(I||(R+=t),v.autoRotate=u0.autoRotate&&L&&!I&&!g0()&&R>=u0.rotateResumeDelay,v.autoRotateSpeed=u0.rotateSpeed,v.update(t)),z=f.position.distanceToSquared(ee)>1e-10||Math.abs(f.quaternion.dot(te))<1-1e-10,f.updateMatrixWorld()},render:re,flyTo:function(e,t){let n=r0(f.position),r=f.position.length(),i=dn.clamp(t?.distance??Tv,Sv,Cv),a=dn.clamp(e.lat,-82,ey),o=(e.lon-n.lon)%360;o>180&&(o-=360),o<-180&&(o+=360);let s=a-n.lat,c=g0(),l=Math.min(1,Math.hypot(s,o*Math.cos(n.lat*Math.PI/180))/180);B={fromLat:n.lat,fromLon:n.lon,dLat:s,dLon:o,fromDist:r,toDist:i,lift:c?0:.7*l,elapsed:0,duration:c?.001:Math.max(.001,(t?.durationMs??1600)/1e3)},v.enabled=!1},zoomBy:function(e){ne();let t=dn.clamp(f.position.length()*e,Sv,Cv);f.position.setLength(t),v.update(),f.updateMatrixWorld(),y(),R=0},resize:ie,setVerticalOffset(e){p=Math.max(-.25,Math.min(.25,Number.isFinite(e)?e:0))},isBusy:()=>I||B!==null||z||Math.abs(p-m)>4e-4,setMaxPixelRatio(e){let t=Math.max(1,Math.min(2,Number.isFinite(e)?e:2));t!==o&&(o=t,ie())},isContextLost:()=>P,snapshot:function(e,n){let r=document.createElement(`canvas`);r.width=630,r.height=630;let i=r.getContext(`2d`);if(P||!i)return i&&(i.fillStyle=`#111418`,i.fillRect(0,0,630,630)),r;let o=a.getPixelRatio(),s=F.x,c=F.y,l=f.fov,u=f.aspect;H.copy(f.position),ae.copy(f.quaternion),oe.copy(f.up);try{a.setPixelRatio(1),a.setSize(1260,1260,!1),f.aspect=1,f.fov=xv,f.clearViewOffset(),f.updateProjectionMatrix(),n0(e.lat,e.lon,n,f.position),f.up.set(0,1,0),f.lookAt(0,0,0),f.updateMatrixWorld(),t?.onBeforeSnapshot?.(2),re(),i.imageSmoothingQuality=`high`,i.drawImage(a.domElement,0,0,1260,1260,0,0,630,630)}finally{a.setPixelRatio(o),a.setSize(s,c,!1),f.aspect=u,f.fov=l,f.position.copy(H),f.quaternion.copy(ae),f.up.copy(oe),h(),f.updateMatrixWorld(),t?.onAfterSnapshot?.(o),re()}return r},setSpin(e){L=e}}}var sy=20,cy=0,ly=42,uy=250;function dy(e){let t=(e.currentPixelRatio??2)<=1?e.emaRenderMs>0&&e.emaRenderMs<7?2:1:e.emaRenderMs>32?1:2;if(e.hidden||!e.busy&&(e.reducedMotion||e.idleMs>=3e4))return{pause:!0,minIntervalMs:0,maxPixelRatio:t};let n=e.busy?cy:ly;return{pause:!1,minIntervalMs:e.emaRenderMs>sy?Math.max(n,Math.min(uy,Math.round(e.emaRenderMs*2.5))):n,maxPixelRatio:t}}var fy=[[`Dallas`,`United States`,32.78,-96.8],[`New York`,`United States`,40.71,-74.01],[`Los Angeles`,`United States`,34.05,-118.24],[`Chicago`,`United States`,41.88,-87.63],[`Houston`,`United States`,29.76,-95.37],[`Phoenix`,`United States`,33.45,-112.07],[`Philadelphia`,`United States`,39.95,-75.17],[`San Antonio`,`United States`,29.42,-98.49],[`San Diego`,`United States`,32.72,-117.16],[`San Francisco`,`United States`,37.77,-122.42],[`Seattle`,`United States`,47.61,-122.33],[`Portland`,`United States`,45.52,-122.68],[`Denver`,`United States`,39.74,-104.99],[`Las Vegas`,`United States`,36.17,-115.14],[`Salt Lake City`,`United States`,40.76,-111.89],[`Minneapolis`,`United States`,44.98,-93.27],[`Kansas City`,`United States`,39.1,-94.58],[`St. Louis`,`United States`,38.63,-90.2],[`Atlanta`,`United States`,33.75,-84.39],[`Miami`,`United States`,25.76,-80.19],[`Orlando`,`United States`,28.54,-81.38],[`Washington`,`United States`,38.91,-77.04],[`Boston`,`United States`,42.36,-71.06],[`Detroit`,`United States`,42.33,-83.05],[`Nashville`,`United States`,36.16,-86.78],[`New Orleans`,`United States`,29.95,-90.07],[`Austin`,`United States`,30.27,-97.74],[`Charlotte`,`United States`,35.23,-80.84],[`Columbus`,`United States`,39.96,-83],[`Honolulu`,`United States`,21.31,-157.86],[`Anchorage`,`United States`,61.22,-149.9],[`Toronto`,`Canada`,43.65,-79.38],[`Montreal`,`Canada`,45.5,-73.57],[`Vancouver`,`Canada`,49.28,-123.12],[`Calgary`,`Canada`,51.05,-114.07],[`Edmonton`,`Canada`,53.55,-113.49],[`Winnipeg`,`Canada`,49.9,-97.14],[`Ottawa`,`Canada`,45.42,-75.7],[`Halifax`,`Canada`,44.65,-63.58],[`Mexico City`,`Mexico`,19.43,-99.13],[`Guadalajara`,`Mexico`,20.67,-103.35],[`Monterrey`,`Mexico`,25.69,-100.32],[`Havana`,`Cuba`,23.11,-82.37],[`Santo Domingo`,`Dominican Republic`,18.49,-69.93],[`San Juan`,`Puerto Rico`,18.47,-66.11],[`Guatemala City`,`Guatemala`,14.63,-90.51],[`San Jose`,`Costa Rica`,9.93,-84.08],[`Panama City`,`Panama`,8.98,-79.52],[`Kingston`,`Jamaica`,17.97,-76.79],[`Sao Paulo`,`Brazil`,-23.55,-46.63],[`Rio de Janeiro`,`Brazil`,-22.91,-43.17],[`Brasilia`,`Brazil`,-15.79,-47.88],[`Salvador`,`Brazil`,-12.97,-38.5],[`Fortaleza`,`Brazil`,-3.73,-38.53],[`Manaus`,`Brazil`,-3.12,-60.02],[`Porto Alegre`,`Brazil`,-30.03,-51.23],[`Buenos Aires`,`Argentina`,-34.6,-58.38],[`Cordoba`,`Argentina`,-31.42,-64.18],[`Santiago`,`Chile`,-33.45,-70.67],[`Lima`,`Peru`,-12.05,-77.04],[`Bogota`,`Colombia`,4.71,-74.07],[`Medellin`,`Colombia`,6.25,-75.56],[`Quito`,`Ecuador`,-.18,-78.47],[`Guayaquil`,`Ecuador`,-2.17,-79.92],[`Caracas`,`Venezuela`,10.48,-66.9],[`La Paz`,`Bolivia`,-16.5,-68.15],[`Asuncion`,`Paraguay`,-25.26,-57.58],[`Montevideo`,`Uruguay`,-34.9,-56.16],[`Amsterdam`,`Netherlands`,52.37,4.9],[`London`,`United Kingdom`,51.51,-.13],[`Manchester`,`United Kingdom`,53.48,-2.24],[`Edinburgh`,`United Kingdom`,55.95,-3.19],[`Dublin`,`Ireland`,53.35,-6.26],[`Paris`,`France`,48.86,2.35],[`Lyon`,`France`,45.76,4.84],[`Marseille`,`France`,43.3,5.37],[`Brussels`,`Belgium`,50.85,4.35],[`Frankfurt`,`Germany`,50.11,8.68],[`Berlin`,`Germany`,52.52,13.4],[`Munich`,`Germany`,48.14,11.58],[`Hamburg`,`Germany`,53.55,9.99],[`Zurich`,`Switzerland`,47.38,8.54],[`Geneva`,`Switzerland`,46.2,6.14],[`Vienna`,`Austria`,48.21,16.37],[`Prague`,`Czechia`,50.08,14.44],[`Warsaw`,`Poland`,52.23,21.01],[`Krakow`,`Poland`,50.06,19.94],[`Budapest`,`Hungary`,47.5,19.04],[`Bucharest`,`Romania`,44.43,26.1],[`Sofia`,`Bulgaria`,42.7,23.32],[`Belgrade`,`Serbia`,44.79,20.45],[`Zagreb`,`Croatia`,45.81,15.98],[`Athens`,`Greece`,37.98,23.73],[`Istanbul`,`Turkey`,41.01,28.98],[`Ankara`,`Turkey`,39.93,32.86],[`Rome`,`Italy`,41.9,12.5],[`Milan`,`Italy`,45.46,9.19],[`Naples`,`Italy`,40.85,14.27],[`Madrid`,`Spain`,40.42,-3.7],[`Barcelona`,`Spain`,41.39,2.17],[`Lisbon`,`Portugal`,38.72,-9.14],[`Copenhagen`,`Denmark`,55.68,12.57],[`Stockholm`,`Sweden`,59.33,18.07],[`Oslo`,`Norway`,59.91,10.75],[`Helsinki`,`Finland`,60.17,24.94],[`Reykjavik`,`Iceland`,64.15,-21.94],[`Tallinn`,`Estonia`,59.44,24.75],[`Riga`,`Latvia`,56.95,24.11],[`Vilnius`,`Lithuania`,54.69,25.28],[`Kyiv`,`Ukraine`,50.45,30.52],[`Minsk`,`Belarus`,53.9,27.57],[`Moscow`,`Russia`,55.76,37.62],[`Saint Petersburg`,`Russia`,59.93,30.34],[`Yekaterinburg`,`Russia`,56.84,60.6],[`Novosibirsk`,`Russia`,55.03,82.92],[`Vladivostok`,`Russia`,43.12,131.89],[`Tel Aviv`,`Israel`,32.09,34.78],[`Amman`,`Jordan`,31.95,35.93],[`Beirut`,`Lebanon`,33.89,35.5],[`Baghdad`,`Iraq`,33.31,44.37],[`Tehran`,`Iran`,35.69,51.39],[`Riyadh`,`Saudi Arabia`,24.71,46.68],[`Jeddah`,`Saudi Arabia`,21.49,39.19],[`Dubai`,`United Arab Emirates`,25.2,55.27],[`Abu Dhabi`,`United Arab Emirates`,24.45,54.38],[`Doha`,`Qatar`,25.29,51.53],[`Manama`,`Bahrain`,26.23,50.59],[`Kuwait City`,`Kuwait`,29.38,47.98],[`Muscat`,`Oman`,23.59,58.41],[`Baku`,`Azerbaijan`,40.41,49.87],[`Tbilisi`,`Georgia`,41.72,44.83],[`Yerevan`,`Armenia`,40.18,44.51],[`Tashkent`,`Uzbekistan`,41.3,69.24],[`Almaty`,`Kazakhstan`,43.24,76.89],[`Astana`,`Kazakhstan`,51.17,71.43],[`Kabul`,`Afghanistan`,34.56,69.21],[`Cairo`,`Egypt`,30.04,31.24],[`Alexandria`,`Egypt`,31.2,29.92],[`Casablanca`,`Morocco`,33.57,-7.59],[`Algiers`,`Algeria`,36.75,3.06],[`Tunis`,`Tunisia`,36.81,10.18],[`Tripoli`,`Libya`,32.89,13.19],[`Lagos`,`Nigeria`,6.52,3.38],[`Abuja`,`Nigeria`,9.06,7.49],[`Accra`,`Ghana`,5.6,-.19],[`Abidjan`,`Ivory Coast`,5.36,-4.01],[`Dakar`,`Senegal`,14.72,-17.47],[`Kinshasa`,`DR Congo`,-4.44,15.27],[`Luanda`,`Angola`,-8.84,13.23],[`Addis Ababa`,`Ethiopia`,9.03,38.74],[`Nairobi`,`Kenya`,-1.29,36.82],[`Kampala`,`Uganda`,.35,32.58],[`Dar es Salaam`,`Tanzania`,-6.79,39.21],[`Khartoum`,`Sudan`,15.5,32.56],[`Johannesburg`,`South Africa`,-26.2,28.05],[`Cape Town`,`South Africa`,-33.92,18.42],[`Durban`,`South Africa`,-29.86,31.02],[`Harare`,`Zimbabwe`,-17.83,31.05],[`Lusaka`,`Zambia`,-15.39,28.32],[`Maputo`,`Mozambique`,-25.97,32.57],[`Antananarivo`,`Madagascar`,-18.88,47.51],[`Mumbai`,`India`,19.08,72.88],[`Delhi`,`India`,28.61,77.21],[`Bangalore`,`India`,12.97,77.59],[`Hyderabad`,`India`,17.39,78.49],[`Chennai`,`India`,13.08,80.27],[`Kolkata`,`India`,22.57,88.36],[`Pune`,`India`,18.52,73.86],[`Ahmedabad`,`India`,23.02,72.57],[`Karachi`,`Pakistan`,24.86,67.01],[`Lahore`,`Pakistan`,31.55,74.34],[`Islamabad`,`Pakistan`,33.69,73.05],[`Dhaka`,`Bangladesh`,23.81,90.41],[`Colombo`,`Sri Lanka`,6.93,79.86],[`Kathmandu`,`Nepal`,27.72,85.32],[`Tokyo`,`Japan`,35.68,139.69],[`Osaka`,`Japan`,34.69,135.5],[`Nagoya`,`Japan`,35.18,136.91],[`Fukuoka`,`Japan`,33.59,130.4],[`Sapporo`,`Japan`,43.06,141.35],[`Seoul`,`South Korea`,37.57,126.98],[`Busan`,`South Korea`,35.18,129.08],[`Beijing`,`China`,39.9,116.41],[`Shanghai`,`China`,31.23,121.47],[`Guangzhou`,`China`,23.13,113.26],[`Shenzhen`,`China`,22.54,114.06],[`Chengdu`,`China`,30.57,104.07],[`Chongqing`,`China`,29.56,106.55],[`Wuhan`,`China`,30.59,114.31],[`Xi'an`,`China`,34.34,108.94],[`Urumqi`,`China`,43.83,87.62],[`Hong Kong`,`Hong Kong`,22.32,114.17],[`Taipei`,`Taiwan`,25.03,121.57],[`Ulaanbaatar`,`Mongolia`,47.89,106.91],[`Singapore`,`Singapore`,1.35,103.82],[`Kuala Lumpur`,`Malaysia`,3.14,101.69],[`Jakarta`,`Indonesia`,-6.21,106.85],[`Surabaya`,`Indonesia`,-7.26,112.75],[`Bangkok`,`Thailand`,13.76,100.5],[`Ho Chi Minh City`,`Vietnam`,10.82,106.63],[`Hanoi`,`Vietnam`,21.03,105.85],[`Manila`,`Philippines`,14.6,120.98],[`Phnom Penh`,`Cambodia`,11.56,104.92],[`Yangon`,`Myanmar`,16.87,96.2],[`Sydney`,`Australia`,-33.87,151.21],[`Melbourne`,`Australia`,-37.81,144.96],[`Brisbane`,`Australia`,-27.47,153.03],[`Perth`,`Australia`,-31.95,115.86],[`Adelaide`,`Australia`,-34.93,138.6],[`Darwin`,`Australia`,-12.46,130.84],[`Auckland`,`New Zealand`,-36.85,174.76],[`Wellington`,`New Zealand`,-41.29,174.78],[`Christchurch`,`New Zealand`,-43.53,172.64],[`Suva`,`Fiji`,-18.14,178.44],[`Port Moresby`,`Papua New Guinea`,-9.44,147.18],[`Cincinnati`,`United States`,39.1,-84.51],[`Dayton`,`United States`,39.76,-84.19],[`Cleveland`,`United States`,41.5,-81.69],[`Pittsburgh`,`United States`,40.44,-80],[`Indianapolis`,`United States`,39.77,-86.16],[`Louisville`,`United States`,38.25,-85.76],[`Milwaukee`,`United States`,43.04,-87.91],[`Memphis`,`United States`,35.15,-90.05],[`Raleigh`,`United States`,35.78,-78.64],[`Richmond`,`United States`,37.54,-77.44],[`Baltimore`,`United States`,39.29,-76.61],[`Jacksonville`,`United States`,30.33,-81.66],[`Tampa`,`United States`,27.95,-82.46],[`Sacramento`,`United States`,38.58,-121.49],[`Fresno`,`United States`,36.74,-119.79],[`Bakersfield`,`United States`,35.37,-119.02],[`Santa Barbara`,`United States`,34.42,-119.7],[`Tucson`,`United States`,32.22,-110.97],[`Albuquerque`,`United States`,35.08,-106.65],[`El Paso`,`United States`,31.76,-106.49],[`Oklahoma City`,`United States`,35.47,-97.52],[`Tulsa`,`United States`,36.15,-95.99],[`Omaha`,`United States`,41.26,-95.93],[`Des Moines`,`United States`,41.59,-93.63],[`Boise`,`United States`,43.62,-116.2],[`Spokane`,`United States`,47.66,-117.43],[`Buffalo`,`United States`,42.89,-78.88],[`Rochester`,`United States`,43.16,-77.61],[`Hartford`,`United States`,41.77,-72.67],[`Providence`,`United States`,41.82,-71.41],[`Charleston`,`United States`,32.78,-79.93],[`Savannah`,`United States`,32.08,-81.09],[`Baton Rouge`,`United States`,30.45,-91.19],[`Little Rock`,`United States`,34.75,-92.29],[`Wichita`,`United States`,37.69,-97.33],[`Reno`,`United States`,39.53,-119.81],[`Sioux Falls`,`United States`,43.55,-96.73],[`Fargo`,`United States`,46.88,-96.79],[`Billings`,`United States`,45.78,-108.5],[`Cheyenne`,`United States`,41.14,-104.82],[`Knoxville`,`United States`,35.96,-83.92],[`Lexington`,`United States`,38.04,-84.5],[`Virginia Beach`,`United States`,36.85,-75.98],[`Greensboro`,`United States`,36.07,-79.79],[`Grand Rapids`,`United States`,42.96,-85.67],[`Madison`,`United States`,43.07,-89.4],[`Peoria`,`United States`,40.69,-89.59],[`Toledo`,`United States`,41.65,-83.54],[`Fort Wayne`,`United States`,41.08,-85.14],[`Evansville`,`United States`,37.97,-87.57],[`Chattanooga`,`United States`,35.05,-85.31],[`Huntsville`,`United States`,34.73,-86.59],[`Mobile`,`United States`,30.69,-88.04],[`Montgomery`,`United States`,32.38,-86.31],[`Jackson`,`United States`,32.3,-90.18],[`Shreveport`,`United States`,32.53,-93.75],[`Lafayette`,`United States`,30.22,-92.02],[`Corpus Christi`,`United States`,27.8,-97.4],[`McAllen`,`United States`,26.2,-98.23],[`Lubbock`,`United States`,33.58,-101.86],[`Amarillo`,`United States`,35.22,-101.83],[`Colorado Springs`,`United States`,38.83,-104.82],[`Eugene`,`United States`,44.05,-123.09],[`Medford`,`United States`,42.33,-122.88],[`Redding`,`United States`,40.59,-122.39],[`Monterey`,`United States`,36.6,-121.89],[`Fairbanks`,`United States`,64.84,-147.72],[`Juneau`,`United States`,58.3,-134.42],[`Bangor`,`United States`,44.8,-68.77],[`Burlington`,`United States`,44.48,-73.21],[`Albany`,`United States`,42.65,-73.76],[`Syracuse`,`United States`,43.05,-76.15],[`Scranton`,`United States`,41.41,-75.66],[`Harrisburg`,`United States`,40.27,-76.89],[`Columbia`,`United States`,34,-81.03],[`Greenville`,`United States`,34.85,-82.39],[`Augusta`,`United States`,33.47,-81.97],[`Tallahassee`,`United States`,30.44,-84.28],[`Pensacola`,`United States`,30.42,-87.22],[`Fort Myers`,`United States`,26.64,-81.87],[`Sarasota`,`United States`,27.34,-82.53],[`Flagstaff`,`United States`,35.2,-111.65],[`Rapid City`,`United States`,44.08,-103.23],[`Bismarck`,`United States`,46.81,-100.78],[`Helena`,`United States`,46.59,-112.04],[`Missoula`,`United States`,46.87,-113.99],[`Bozeman`,`United States`,45.68,-111.04],[`Duluth`,`United States`,46.79,-92.1],[`Green Bay`,`United States`,44.51,-88.01],[`Cedar Rapids`,`United States`,41.98,-91.67],[`Quebec City`,`Canada`,46.81,-71.21],[`Victoria`,`Canada`,48.43,-123.37],[`Saskatoon`,`Canada`,52.13,-106.67],[`Regina`,`Canada`,50.45,-104.62],[`St. John's`,`Canada`,47.56,-52.71],[`Moncton`,`Canada`,46.09,-64.78],[`Kelowna`,`Canada`,49.89,-119.5],[`Kitchener`,`Canada`,43.45,-80.49],[`Whitehorse`,`Canada`,60.72,-135.06],[`Yellowknife`,`Canada`,62.45,-114.37],[`Thunder Bay`,`Canada`,48.38,-89.25],[`Sudbury`,`Canada`,46.49,-80.99],[`Sherbrooke`,`Canada`,45.4,-71.89],[`Charlottetown`,`Canada`,46.24,-63.13],[`Iqaluit`,`Canada`,63.75,-68.52],[`Puebla`,`Mexico`,19.04,-98.21],[`Leon`,`Mexico`,21.12,-101.68],[`Merida`,`Mexico`,20.97,-89.62],[`Cancun`,`Mexico`,21.16,-86.85],[`Queretaro`,`Mexico`,20.59,-100.39],[`San Luis Potosi`,`Mexico`,22.16,-100.99],[`Chihuahua`,`Mexico`,28.63,-106.07],[`Veracruz`,`Mexico`,19.17,-96.13],[`Hermosillo`,`Mexico`,29.07,-110.96],[`Oaxaca`,`Mexico`,17.07,-96.73],[`Culiacan`,`Mexico`,24.81,-107.39],[`Torreon`,`Mexico`,25.54,-103.41],[`Acapulco`,`Mexico`,16.86,-99.88],[`Mexicali`,`Mexico`,32.62,-115.45],[`Managua`,`Nicaragua`,12.11,-86.24],[`Tegucigalpa`,`Honduras`,14.07,-87.19],[`San Salvador`,`El Salvador`,13.69,-89.22],[`Belize City`,`Belize`,17.5,-88.2],[`Nassau`,`Bahamas`,25.05,-77.35],[`Port-au-Prince`,`Haiti`,18.54,-72.34],[`Port of Spain`,`Trinidad and Tobago`,10.66,-61.51],[`Bridgetown`,`Barbados`,13.1,-59.62],[`Birmingham`,`United Kingdom`,52.49,-1.89],[`Glasgow`,`United Kingdom`,55.86,-4.25],[`Leeds`,`United Kingdom`,53.8,-1.55],[`Liverpool`,`United Kingdom`,53.41,-2.99],[`Bristol`,`United Kingdom`,51.45,-2.59],[`Belfast`,`United Kingdom`,54.6,-5.93],[`Cardiff`,`United Kingdom`,51.48,-3.18],[`Newcastle`,`United Kingdom`,54.98,-1.62],[`Cork`,`Ireland`,51.9,-8.47],[`Aberdeen`,`United Kingdom`,57.15,-2.09],[`Plymouth`,`United Kingdom`,50.37,-4.14],[`Norwich`,`United Kingdom`,52.63,1.3],[`Sheffield`,`United Kingdom`,53.38,-1.47],[`Rotterdam`,`Netherlands`,51.92,4.48],[`Antwerp`,`Belgium`,51.22,4.4],[`Luxembourg`,`Luxembourg`,49.61,6.13],[`Cologne`,`Germany`,50.94,6.96],[`Stuttgart`,`Germany`,48.78,9.18],[`Leipzig`,`Germany`,51.34,12.37],[`Dresden`,`Germany`,51.05,13.74],[`Hanover`,`Germany`,52.38,9.73],[`Nuremberg`,`Germany`,49.45,11.08],[`Bremen`,`Germany`,53.08,8.8],[`Toulouse`,`France`,43.6,1.44],[`Nice`,`France`,43.71,7.26],[`Nantes`,`France`,47.22,-1.55],[`Bordeaux`,`France`,44.84,-.58],[`Lille`,`France`,50.63,3.06],[`Strasbourg`,`France`,48.57,7.75],[`Montpellier`,`France`,43.61,3.88],[`Rennes`,`France`,48.11,-1.68],[`Basel`,`Switzerland`,47.56,7.59],[`Bern`,`Switzerland`,46.95,7.45],[`Graz`,`Austria`,47.07,15.44],[`Linz`,`Austria`,48.31,14.29],[`Innsbruck`,`Austria`,47.27,11.4],[`Valencia`,`Spain`,39.47,-.38],[`Seville`,`Spain`,37.39,-5.98],[`Bilbao`,`Spain`,43.26,-2.93],[`Malaga`,`Spain`,36.72,-4.42],[`Zaragoza`,`Spain`,41.65,-.89],[`Palma`,`Spain`,39.57,2.65],[`Porto`,`Portugal`,41.16,-8.63],[`Turin`,`Italy`,45.07,7.69],[`Bologna`,`Italy`,44.49,11.34],[`Florence`,`Italy`,43.77,11.26],[`Palermo`,`Italy`,38.12,13.36],[`Venice`,`Italy`,45.44,12.32],[`Genoa`,`Italy`,44.41,8.95],[`Bari`,`Italy`,41.12,16.87],[`Cagliari`,`Italy`,39.22,9.12],[`Catania`,`Italy`,37.51,15.08],[`Thessaloniki`,`Greece`,40.64,22.94],[`Heraklion`,`Greece`,35.34,25.14],[`Nicosia`,`Cyprus`,35.19,33.38],[`Valletta`,`Malta`,35.9,14.51],[`Tirana`,`Albania`,41.33,19.82],[`Skopje`,`North Macedonia`,42,21.43],[`Sarajevo`,`Bosnia and Herzegovina`,43.86,18.41],[`Ljubljana`,`Slovenia`,46.06,14.51],[`Split`,`Croatia`,43.51,16.44],[`Podgorica`,`Montenegro`,42.43,19.26],[`Pristina`,`Kosovo`,42.66,21.17],[`Brno`,`Czechia`,49.2,16.61],[`Bratislava`,`Slovakia`,48.15,17.11],[`Gdansk`,`Poland`,54.35,18.65],[`Wroclaw`,`Poland`,51.11,17.04],[`Poznan`,`Poland`,52.41,16.93],[`Lodz`,`Poland`,51.76,19.46],[`Cluj-Napoca`,`Romania`,46.77,23.59],[`Timisoara`,`Romania`,45.75,21.23],[`Iasi`,`Romania`,47.16,27.6],[`Plovdiv`,`Bulgaria`,42.14,24.75],[`Varna`,`Bulgaria`,43.21,27.91],[`Chisinau`,`Moldova`,47.01,28.86],[`Gothenburg`,`Sweden`,57.71,11.97],[`Bergen`,`Norway`,60.39,5.32],[`Trondheim`,`Norway`,63.43,10.4],[`Tromso`,`Norway`,69.65,18.96],[`Stavanger`,`Norway`,58.97,5.73],[`Tampere`,`Finland`,61.5,23.76],[`Oulu`,`Finland`,65.01,25.47],[`Turku`,`Finland`,60.45,22.27],[`Aarhus`,`Denmark`,56.16,10.2],[`Kaunas`,`Lithuania`,54.9,23.9],[`Kharkiv`,`Ukraine`,49.99,36.23],[`Odesa`,`Ukraine`,46.48,30.72],[`Dnipro`,`Ukraine`,48.46,35.05],[`Lviv`,`Ukraine`,49.84,24.03],[`Zaporizhzhia`,`Ukraine`,47.84,35.14],[`Gomel`,`Belarus`,52.43,30.98],[`Izmir`,`Turkey`,38.42,27.14],[`Bursa`,`Turkey`,40.19,29.06],[`Antalya`,`Turkey`,36.9,30.71],[`Adana`,`Turkey`,37,35.32],[`Gaziantep`,`Turkey`,37.07,37.38],[`Konya`,`Turkey`,37.87,32.49],[`Trabzon`,`Turkey`,41,39.72],[`Diyarbakir`,`Turkey`,37.91,40.23],[`Kazan`,`Russia`,55.8,49.11],[`Nizhny Novgorod`,`Russia`,56.33,44.01],[`Chelyabinsk`,`Russia`,55.16,61.44],[`Samara`,`Russia`,53.2,50.15],[`Omsk`,`Russia`,54.99,73.37],[`Rostov-on-Don`,`Russia`,47.24,39.7],[`Ufa`,`Russia`,54.74,55.97],[`Krasnoyarsk`,`Russia`,56.01,92.87],[`Voronezh`,`Russia`,51.67,39.18],[`Perm`,`Russia`,58.01,56.25],[`Volgograd`,`Russia`,48.71,44.51],[`Krasnodar`,`Russia`,45.04,38.98],[`Irkutsk`,`Russia`,52.29,104.28],[`Khabarovsk`,`Russia`,48.48,135.07],[`Kaliningrad`,`Russia`,54.71,20.51],[`Murmansk`,`Russia`,68.96,33.08],[`Sochi`,`Russia`,43.59,39.72],[`Yakutsk`,`Russia`,62.03,129.73],[`Arkhangelsk`,`Russia`,64.54,40.52],[`Tyumen`,`Russia`,57.15,65.53],[`Saratov`,`Russia`,51.53,46.03],[`Tomsk`,`Russia`,56.5,84.97],[`Barnaul`,`Russia`,53.35,83.78],[`Belo Horizonte`,`Brazil`,-19.92,-43.94],[`Curitiba`,`Brazil`,-25.43,-49.27],[`Recife`,`Brazil`,-8.05,-34.88],[`Belem`,`Brazil`,-1.46,-48.5],[`Goiania`,`Brazil`,-16.69,-49.26],[`Campinas`,`Brazil`,-22.91,-47.06],[`Sao Luis`,`Brazil`,-2.53,-44.3],[`Maceio`,`Brazil`,-9.67,-35.74],[`Natal`,`Brazil`,-5.79,-35.21],[`Teresina`,`Brazil`,-5.09,-42.8],[`Joao Pessoa`,`Brazil`,-7.12,-34.88],[`Campo Grande`,`Brazil`,-20.47,-54.62],[`Cuiaba`,`Brazil`,-15.6,-56.1],[`Florianopolis`,`Brazil`,-27.6,-48.55],[`Vitoria`,`Brazil`,-20.32,-40.34],[`Aracaju`,`Brazil`,-10.91,-37.07],[`Porto Velho`,`Brazil`,-8.76,-63.9],[`Macapa`,`Brazil`,.04,-51.07],[`Boa Vista`,`Brazil`,2.82,-60.67],[`Rio Branco`,`Brazil`,-9.97,-67.81],[`Palmas`,`Brazil`,-10.18,-48.33],[`Uberlandia`,`Brazil`,-18.92,-48.28],[`Londrina`,`Brazil`,-23.31,-51.16],[`Ribeirao Preto`,`Brazil`,-21.18,-47.81],[`Juiz de Fora`,`Brazil`,-21.76,-43.35],[`Joinville`,`Brazil`,-26.3,-48.85],[`Santarem`,`Brazil`,-2.43,-54.72],[`Rosario`,`Argentina`,-32.95,-60.64],[`Mendoza`,`Argentina`,-32.89,-68.83],[`Tucuman`,`Argentina`,-26.82,-65.22],[`La Plata`,`Argentina`,-34.92,-57.95],[`Mar del Plata`,`Argentina`,-38,-57.56],[`Salta`,`Argentina`,-24.79,-65.41],[`Santa Fe`,`Argentina`,-31.65,-60.71],[`Neuquen`,`Argentina`,-38.95,-68.06],[`Bariloche`,`Argentina`,-41.15,-71.3],[`Ushuaia`,`Argentina`,-54.8,-68.3],[`Bahia Blanca`,`Argentina`,-38.72,-62.27],[`Comodoro Rivadavia`,`Argentina`,-45.86,-67.5],[`Valparaiso`,`Chile`,-33.05,-71.62],[`Concepcion`,`Chile`,-36.83,-73.05],[`Antofagasta`,`Chile`,-23.65,-70.4],[`Temuco`,`Chile`,-38.74,-72.6],[`Puerto Montt`,`Chile`,-41.47,-72.95],[`Punta Arenas`,`Chile`,-53.16,-70.91],[`Iquique`,`Chile`,-20.22,-70.14],[`La Serena`,`Chile`,-29.9,-71.25],[`Ciudad del Este`,`Paraguay`,-25.51,-54.61],[`Encarnacion`,`Paraguay`,-27.33,-55.87],[`Cali`,`Colombia`,3.44,-76.52],[`Barranquilla`,`Colombia`,10.97,-74.78],[`Cartagena`,`Colombia`,10.4,-75.51],[`Bucaramanga`,`Colombia`,7.13,-73.12],[`Pereira`,`Colombia`,4.81,-75.69],[`Cucuta`,`Colombia`,7.89,-72.5],[`Santa Marta`,`Colombia`,11.24,-74.21],[`Pasto`,`Colombia`,1.21,-77.28],[`Arequipa`,`Peru`,-16.4,-71.54],[`Trujillo`,`Peru`,-8.12,-79.03],[`Cusco`,`Peru`,-13.53,-71.97],[`Iquitos`,`Peru`,-3.75,-73.25],[`Piura`,`Peru`,-5.2,-80.63],[`Chiclayo`,`Peru`,-6.77,-79.84],[`Santa Cruz de la Sierra`,`Bolivia`,-17.79,-63.18],[`Cochabamba`,`Bolivia`,-17.39,-66.16],[`Sucre`,`Bolivia`,-19.03,-65.26],[`Cuenca`,`Ecuador`,-2.9,-79],[`Maracaibo`,`Venezuela`,10.64,-71.61],[`Barquisimeto`,`Venezuela`,10.06,-69.33],[`Maracay`,`Venezuela`,10.25,-67.6],[`Ciudad Guayana`,`Venezuela`,8.37,-62.65],[`Georgetown`,`Guyana`,6.8,-58.16],[`Paramaribo`,`Suriname`,5.85,-55.2],[`Cayenne`,`French Guiana`,4.93,-52.33],[`Tianjin`,`China`,39.14,117.18],[`Hangzhou`,`China`,30.29,120.16],[`Nanjing`,`China`,32.06,118.78],[`Suzhou`,`China`,31.3,120.62],[`Qingdao`,`China`,36.12,120.4],[`Dalian`,`China`,38.91,121.61],[`Zhengzhou`,`China`,34.75,113.66],[`Changsha`,`China`,28.2,112.97],[`Shenyang`,`China`,41.79,123.43],[`Harbin`,`China`,45.75,126.63],[`Kunming`,`China`,25.04,102.71],[`Fuzhou`,`China`,26.07,119.3],[`Xiamen`,`China`,24.48,118.08],[`Jinan`,`China`,36.67,117.02],[`Hefei`,`China`,31.82,117.23],[`Ningbo`,`China`,29.87,121.55],[`Shijiazhuang`,`China`,38.04,114.51],[`Taiyuan`,`China`,37.87,112.56],[`Nanchang`,`China`,28.68,115.86],[`Nanning`,`China`,22.82,108.33],[`Guiyang`,`China`,26.65,106.63],[`Lanzhou`,`China`,36.06,103.83],[`Hohhot`,`China`,40.81,111.65],[`Changchun`,`China`,43.88,125.32],[`Haikou`,`China`,20.03,110.35],[`Yinchuan`,`China`,38.47,106.27],[`Xining`,`China`,36.63,101.76],[`Lhasa`,`China`,29.65,91.12],[`Kashgar`,`China`,39.47,75.99],[`Wenzhou`,`China`,27.99,120.7],[`Guilin`,`China`,25.27,110.29],[`Sanya`,`China`,18.25,109.51],[`Yantai`,`China`,37.48,121.44],[`Shantou`,`China`,23.35,116.68],[`Macau`,`Macau`,22.2,113.54],[`Kaohsiung`,`Taiwan`,22.63,120.3],[`Taichung`,`Taiwan`,24.14,120.68],[`Tainan`,`Taiwan`,22.99,120.21],[`Hsinchu`,`Taiwan`,24.8,120.97],[`Kyoto`,`Japan`,35.02,135.75],[`Sendai`,`Japan`,38.27,140.87],[`Hiroshima`,`Japan`,34.39,132.45],[`Kitakyushu`,`Japan`,33.85,130.85],[`Niigata`,`Japan`,37.92,139.04],[`Okayama`,`Japan`,34.66,133.92],[`Kumamoto`,`Japan`,32.81,130.69],[`Kanazawa`,`Japan`,36.56,136.66],[`Naha`,`Japan`,26.21,127.68],[`Matsuyama`,`Japan`,33.84,132.77],[`Kagoshima`,`Japan`,31.6,130.56],[`Hamamatsu`,`Japan`,34.71,137.73],[`Daegu`,`South Korea`,35.87,128.6],[`Daejeon`,`South Korea`,36.35,127.38],[`Gwangju`,`South Korea`,35.15,126.92],[`Ulsan`,`South Korea`,35.54,129.32],[`Jeju`,`South Korea`,33.51,126.52],[`Jaipur`,`India`,26.91,75.79],[`Surat`,`India`,21.17,72.83],[`Lucknow`,`India`,26.85,80.95],[`Kanpur`,`India`,26.47,80.35],[`Nagpur`,`India`,21.15,79.09],[`Indore`,`India`,22.72,75.86],[`Bhopal`,`India`,23.26,77.41],[`Patna`,`India`,25.59,85.14],[`Vadodara`,`India`,22.31,73.18],[`Ludhiana`,`India`,30.91,75.85],[`Agra`,`India`,27.18,78.01],[`Varanasi`,`India`,25.32,83.01],[`Amritsar`,`India`,31.63,74.87],[`Ranchi`,`India`,23.36,85.33],[`Raipur`,`India`,21.23,81.63],[`Kochi`,`India`,9.93,76.27],[`Coimbatore`,`India`,11.02,76.96],[`Madurai`,`India`,9.93,78.12],[`Visakhapatnam`,`India`,17.69,83.29],[`Bhubaneswar`,`India`,20.27,85.84],[`Guwahati`,`India`,26.17,91.75],[`Chandigarh`,`India`,30.73,76.78],[`Thiruvananthapuram`,`India`,8.49,76.95],[`Srinagar`,`India`,34.08,74.8],[`Mangalore`,`India`,12.92,74.86],[`Mysuru`,`India`,12.31,76.65],[`Jodhpur`,`India`,26.28,73.02],[`Vijayawada`,`India`,16.51,80.65],[`Faisalabad`,`Pakistan`,31.42,73.08],[`Multan`,`Pakistan`,30.2,71.48],[`Peshawar`,`Pakistan`,34.01,71.58],[`Quetta`,`Pakistan`,30.2,67.02],[`Chittagong`,`Bangladesh`,22.34,91.83],[`Sylhet`,`Bangladesh`,24.9,91.87],[`Khulna`,`Bangladesh`,22.81,89.56],[`Rajshahi`,`Bangladesh`,24.37,88.6],[`Kandy`,`Sri Lanka`,7.29,80.64],[`Pokhara`,`Nepal`,28.21,83.99],[`Thimphu`,`Bhutan`,27.47,89.64],[`Male`,`Maldives`,4.17,73.51],[`Bandung`,`Indonesia`,-6.92,107.61],[`Medan`,`Indonesia`,3.59,98.67],[`Semarang`,`Indonesia`,-6.99,110.42],[`Makassar`,`Indonesia`,-5.13,119.41],[`Palembang`,`Indonesia`,-2.99,104.76],[`Denpasar`,`Indonesia`,-8.65,115.22],[`Yogyakarta`,`Indonesia`,-7.8,110.36],[`Balikpapan`,`Indonesia`,-1.28,116.83],[`Manado`,`Indonesia`,1.48,124.85],[`Jayapura`,`Indonesia`,-2.53,140.72],[`Pekanbaru`,`Indonesia`,.51,101.45],[`Padang`,`Indonesia`,-.95,100.35],[`Banjarmasin`,`Indonesia`,-3.32,114.59],[`Pontianak`,`Indonesia`,-.02,109.34],[`Ambon`,`Indonesia`,-3.7,128.18],[`Penang`,`Malaysia`,5.42,100.32],[`Kota Kinabalu`,`Malaysia`,5.97,116.07],[`Kuching`,`Malaysia`,1.55,110.33],[`Ipoh`,`Malaysia`,4.58,101.08],[`Cebu`,`Philippines`,10.29,123.9],[`Davao`,`Philippines`,7.07,125.61],[`Iloilo`,`Philippines`,10.72,122.56],[`Cagayan de Oro`,`Philippines`,8.48,124.65],[`Zamboanga`,`Philippines`,6.91,122.07],[`Chiang Mai`,`Thailand`,18.8,99],[`Phuket`,`Thailand`,7.89,98.4],[`Hat Yai`,`Thailand`,7.01,100.48],[`Nakhon Ratchasima`,`Thailand`,14.97,102.1],[`Da Nang`,`Vietnam`,16.07,108.21],[`Hai Phong`,`Vietnam`,20.87,106.68],[`Can Tho`,`Vietnam`,10.04,105.79],[`Nha Trang`,`Vietnam`,12.25,109.19],[`Hue`,`Vietnam`,16.46,107.59],[`Mandalay`,`Myanmar`,21.98,96.08],[`Naypyidaw`,`Myanmar`,19.75,96.12],[`Vientiane`,`Laos`,17.98,102.63],[`Siem Reap`,`Cambodia`,13.36,103.86],[`Bandar Seri Begawan`,`Brunei`,4.9,114.94],[`Dili`,`Timor-Leste`,-8.55,125.58],[`Jerusalem`,`Israel`,31.77,35.22],[`Haifa`,`Israel`,32.82,34.99],[`Medina`,`Saudi Arabia`,24.47,39.61],[`Mecca`,`Saudi Arabia`,21.42,39.82],[`Dammam`,`Saudi Arabia`,26.43,50.1],[`Mashhad`,`Iran`,36.3,59.61],[`Isfahan`,`Iran`,32.65,51.67],[`Shiraz`,`Iran`,29.61,52.54],[`Tabriz`,`Iran`,38.07,46.3],[`Ahvaz`,`Iran`,31.3,48.68],[`Basra`,`Iraq`,30.52,47.81],[`Erbil`,`Iraq`,36.19,44.01],[`Mosul`,`Iraq`,36.34,43.13],[`Damascus`,`Syria`,33.51,36.31],[`Aleppo`,`Syria`,36.2,37.16],[`Sanaa`,`Yemen`,15.35,44.21],[`Aden`,`Yemen`,12.8,45.03],[`Salalah`,`Oman`,17.02,54.09],[`Bishkek`,`Kyrgyzstan`,42.87,74.61],[`Dushanbe`,`Tajikistan`,38.54,68.78],[`Ashgabat`,`Turkmenistan`,37.94,58.38],[`Samarkand`,`Uzbekistan`,39.65,66.98],[`Shymkent`,`Kazakhstan`,42.32,69.6],[`Karaganda`,`Kazakhstan`,49.8,73.11],[`Aktobe`,`Kazakhstan`,50.28,57.23],[`Kandahar`,`Afghanistan`,31.62,65.72],[`Herat`,`Afghanistan`,34.35,62.2],[`Mazar-i-Sharif`,`Afghanistan`,36.71,67.11],[`Rabat`,`Morocco`,34.02,-6.84],[`Marrakesh`,`Morocco`,31.63,-8.01],[`Fez`,`Morocco`,34.04,-5],[`Tangier`,`Morocco`,35.78,-5.8],[`Oran`,`Algeria`,35.69,-.64],[`Constantine`,`Algeria`,36.37,6.61],[`Sfax`,`Tunisia`,34.74,10.76],[`Benghazi`,`Libya`,32.11,20.07],[`Luxor`,`Egypt`,25.7,32.64],[`Aswan`,`Egypt`,24.09,32.9],[`Port Said`,`Egypt`,31.26,32.28],[`Nouakchott`,`Mauritania`,18.09,-15.98],[`Kano`,`Nigeria`,12,8.52],[`Ibadan`,`Nigeria`,7.38,3.91],[`Port Harcourt`,`Nigeria`,4.78,7.01],[`Benin City`,`Nigeria`,6.34,5.6],[`Kaduna`,`Nigeria`,10.52,7.44],[`Enugu`,`Nigeria`,6.44,7.5],[`Kumasi`,`Ghana`,6.69,-1.62],[`Bamako`,`Mali`,12.64,-8],[`Ouagadougou`,`Burkina Faso`,12.37,-1.53],[`Niamey`,`Niger`,13.51,2.11],[`Conakry`,`Guinea`,9.54,-13.68],[`Freetown`,`Sierra Leone`,8.49,-13.24],[`Monrovia`,`Liberia`,6.31,-10.8],[`Lome`,`Togo`,6.13,1.22],[`Cotonou`,`Benin`,6.37,2.42],[`Banjul`,`Gambia`,13.45,-16.58],[`Bissau`,`Guinea-Bissau`,11.86,-15.6],[`Praia`,`Cabo Verde`,14.93,-23.51],[`Douala`,`Cameroon`,4.05,9.77],[`Yaounde`,`Cameroon`,3.87,11.52],[`Libreville`,`Gabon`,.39,9.45],[`Malabo`,`Equatorial Guinea`,3.75,8.78],[`Bangui`,`Central African Republic`,4.36,18.56],[`N'Djamena`,`Chad`,12.11,15.04],[`Lubumbashi`,`DR Congo`,-11.66,27.48],[`Mbuji-Mayi`,`DR Congo`,-6.14,23.59],[`Kisangani`,`DR Congo`,.52,25.19],[`Goma`,`DR Congo`,-1.67,29.23],[`Mombasa`,`Kenya`,-4.04,39.67],[`Kisumu`,`Kenya`,-.09,34.77],[`Mwanza`,`Tanzania`,-2.52,32.9],[`Arusha`,`Tanzania`,-3.37,36.68],[`Dodoma`,`Tanzania`,-6.17,35.74],[`Zanzibar`,`Tanzania`,-6.17,39.2],[`Kigali`,`Rwanda`,-1.95,30.06],[`Bujumbura`,`Burundi`,-3.38,29.36],[`Juba`,`South Sudan`,4.85,31.58],[`Mogadishu`,`Somalia`,2.04,45.34],[`Hargeisa`,`Somalia`,9.56,44.07],[`Djibouti`,`Djibouti`,11.59,43.15],[`Asmara`,`Eritrea`,15.34,38.93],[`Dire Dawa`,`Ethiopia`,9.59,41.87],[`Mekelle`,`Ethiopia`,13.5,39.48],[`Pretoria`,`South Africa`,-25.75,28.19],[`Gqeberha`,`South Africa`,-33.96,25.62],[`Bloemfontein`,`South Africa`,-29.12,26.21],[`Polokwane`,`South Africa`,-23.9,29.47],[`Windhoek`,`Namibia`,-22.57,17.08],[`Gaborone`,`Botswana`,-24.66,25.91],[`Maseru`,`Lesotho`,-29.32,27.48],[`Mbabane`,`Eswatini`,-26.32,31.13],[`Lilongwe`,`Malawi`,-13.97,33.79],[`Blantyre`,`Malawi`,-15.79,35.01],[`Bulawayo`,`Zimbabwe`,-20.15,28.58],[`Ndola`,`Zambia`,-12.96,28.64],[`Beira`,`Mozambique`,-19.84,34.84],[`Nampula`,`Mozambique`,-15.12,39.27],[`Port Louis`,`Mauritius`,-20.16,57.5],[`Saint-Denis`,`Reunion`,-20.88,55.45],[`Canberra`,`Australia`,-35.28,149.13],[`Gold Coast`,`Australia`,-28.02,153.4],[`Wollongong`,`Australia`,-34.42,150.89],[`Hobart`,`Australia`,-42.88,147.33],[`Geelong`,`Australia`,-38.15,144.36],[`Townsville`,`Australia`,-19.26,146.82],[`Cairns`,`Australia`,-16.92,145.77],[`Toowoomba`,`Australia`,-27.56,151.95],[`Alice Springs`,`Australia`,-23.7,133.87],[`Launceston`,`Australia`,-41.44,147.13],[`Hamilton`,`New Zealand`,-37.78,175.28],[`Tauranga`,`New Zealand`,-37.69,176.17],[`Dunedin`,`New Zealand`,-45.87,170.5],[`Queenstown`,`New Zealand`,-45.03,168.66],[`Invercargill`,`New Zealand`,-46.41,168.35],[`Noumea`,`New Caledonia`,-22.28,166.46],[`Papeete`,`French Polynesia`,-17.54,-149.57],[`Apia`,`Samoa`,-13.83,-171.77],[`Nuku'alofa`,`Tonga`,-21.14,-175.2],[`Honiara`,`Solomon Islands`,-9.43,159.96],[`Port Vila`,`Vanuatu`,-17.73,168.32],[`Hagatna`,`Guam`,13.48,144.75],[`Pago Pago`,`American Samoa`,-14.27,-170.7]].map(([e,t,n,r])=>({name:e,country:t,lat:n,lon:r})),py=[[`iad`,`Ashburn`,`United States`,39.04,-77.49],[`cmh`,`Columbus`,`United States`,39.96,-83],[`pdx`,`Boardman`,`United States`,45.84,-119.7],[`sjc`,`San Jose`,`United States`,37.34,-121.89],[`dfw`,`Dallas`,`United States`,32.78,-96.8],[`lax`,`Los Angeles`,`United States`,34.05,-118.24],[`ord`,`Chicago`,`United States`,41.88,-87.63],[`mia`,`Miami`,`United States`,25.76,-80.19],[`yul`,`Montreal`,`Canada`,45.5,-73.57],[`yyc`,`Calgary`,`Canada`,51.05,-114.07],[`qro`,`Queretaro`,`Mexico`,20.59,-100.39],[`gru`,`Sao Paulo`,`Brazil`,-23.55,-46.63],[`scl`,`Santiago`,`Chile`,-33.45,-70.67],[`dub`,`Dublin`,`Ireland`,53.35,-6.26],[`lhr`,`London`,`United Kingdom`,51.51,-.13],[`cdg`,`Paris`,`France`,48.86,2.35],[`fra`,`Frankfurt`,`Germany`,50.11,8.68],[`zrh`,`Zurich`,`Switzerland`,47.38,8.54],[`mxp`,`Milan`,`Italy`,45.46,9.19],[`arn`,`Stockholm`,`Sweden`,59.33,18.07],[`mad`,`Madrid`,`Spain`,40.42,-3.7],[`waw`,`Warsaw`,`Poland`,52.23,21.01],[`bah`,`Manama`,`Bahrain`,26.23,50.59],[`dxb`,`Dubai`,`United Arab Emirates`,25.2,55.27],[`doh`,`Doha`,`Qatar`,25.29,51.53],[`tlv`,`Tel Aviv`,`Israel`,32.09,34.78],[`cpt`,`Cape Town`,`South Africa`,-33.92,18.42],[`jnb`,`Johannesburg`,`South Africa`,-26.2,28.05],[`bom`,`Mumbai`,`India`,19.08,72.88],[`hyd`,`Hyderabad`,`India`,17.39,78.49],[`sin`,`Singapore`,`Singapore`,1.35,103.82],[`cgk`,`Jakarta`,`Indonesia`,-6.21,106.85],[`hkg`,`Hong Kong`,`Hong Kong`,22.32,114.17],[`nrt`,`Tokyo`,`Japan`,35.68,139.69],[`kix`,`Osaka`,`Japan`,34.69,135.5],[`icn`,`Seoul`,`South Korea`,37.57,126.98],[`tpe`,`Taipei`,`Taiwan`,25.03,121.57],[`syd`,`Sydney`,`Australia`,-33.87,151.21],[`mel`,`Melbourne`,`Australia`,-37.81,144.96],[`akl`,`Auckland`,`New Zealand`,-36.85,174.76]].map(([e,t,n,r,i])=>({id:e,city:t,country:n,lat:r,lon:i})),my={mode:`live`,trueCity:`Dallas`,vpnEnabled:!0,vpnClaimCity:`Amsterdam`,pingIntervalMs:220,lastMileMs:8,routeInflation:1.6,jitterMs:3,anchorCount:py.length,seed:1},hy=Math.PI/180,gy=6,_y=1.5,vy=150,yy=.25,by=null,xy=null;function Sy(e){by=e,xy=null}var Cy=null;function wy(e){Cy=e,xy=null}function Ty(e){if(!Number.isInteger(e.w)||e.w<=0||!Number.isInteger(e.h)||e.h<=0||typeof e.data!=`string`)throw Error(`people.json has invalid dimensions or data`);let t=e.w*e.h,n=c0(e.data);if(e.encoding===`rle0`){let r=new Uint8Array(t),i=0;for(let e=0;e<n.length&&i<r.length;e++){let t=n[e];if(t===0){let t=n[++e]??0;i+=t}else r[i++]=t}if(i<t)throw Error(`people.json rle0 truncated (${i} < ${t})`);return{w:e.w,h:e.h,data:r}}if(n.length<t)throw Error(`people.json raw data truncated (${n.length} < ${t})`);return{w:e.w,h:e.h,data:n}}function Ey(){if(!by&&!Cy)return null;if(xy)return xy;xy=new Float32Array(S4);for(let e=0;e<S4;e++){let t=t3(e),n=0;for(let e=-1.5;e<=1.5;e++)for(let r=-1.5;r<=1.5;r++)n=Math.max(n,n2(t.lat+e*y4/4,t.lon+r*y4/4));xy[e]=n}return xy}function e2(){Ey()}function t2(e,t){if(!Cy)return 0;let{w:n,h:r,data:i}=Cy,a=Math.min(r-1,Math.max(0,(90-e)/180*r-.5)),o=((t+180)%360+360)%360/360*n-.5,s=Math.floor(a),c=Math.min(r-1,s+1),l=Math.floor(o),u=a-s,d=o-l,f=(l+n)%n,p=(l+1+n)%n,m=i[s*n+f]*(1-d)+i[s*n+p]*d,h=i[c*n+f]*(1-d)+i[c*n+p]*d;return(m*(1-u)+h*u)/255}function n2(e,t){let n=0;return by&&r2.landBonus>0&&by.isLand(e,t)&&(n+=r2.landBonus),Cy&&r2.peopleBonus>0&&(n+=r2.peopleBonus*t2(e,t)),n}var r2={landBonus:1,peopleBonus:1.5,slowTolerance:1,nearExtra:.2,cableRouting:1},i2=3e3,a2=1,o2=1.05;function s2(e){return fy.find(t=>t.name===e)}var c2=s2(`Dallas`),l2=s2(`Amsterdam`);function u2(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function d2(e,t){let n=Number(e);return Number.isFinite(n)?n:t}function f2(e,t,n){let r=i0(t,e),i=d2(my.routeInflation,1.6),a=Math.max(o2,i*(.8+.5*n())),o=Math.max(0,d2(my.lastMileMs,8)),s=Math.max(0,d2(my.jitterMs,3))*n();return 2*r*a/200+o+a2+s}function p2(e){return(e.roundTrips??1)>1?1.6:1}function m2(e,t,n,r){let i=Number.isFinite(t)&&t>0?t:0,a=Math.min(E1,Math.max(0,i/2*e0)+(e.uncertaintyKm??0)),o=(i/Math.max(1,e.roundTrips??1)-gy)/2*200/_y,s=Math.min(a,Math.max(0,o)),c={anchor:e,rttMs:i,maxKm:a,likelyKm:s,sigmaKm:(vy+yy*s)*p2(e)};return n!==void 0&&(c.tao=n),r!==void 0&&Number.isFinite(r)&&r>0&&(c.coarseMs=r),c}var h2=2,g2=.2,_2=.55,v2=150,y2=.005,b2=30,x2=.08,S2=1.45,C2=0,w2=8,T2=400,E2=55,e4=1.2,t4=2.2,n4=4,r4=.01,i4=2/e0,a4=0,o4=0,s4=0;function c4(e,t,n,r,i,a){let o=0,s=0,c=0,l=0,u=0,d=1/0;for(let f=0;f<e.n;f++){let p=n*e.ax[f]+r*e.ay[f]+i*e.az[f];if(a&&p<e.cosMax[f])return!1;p>1?p=1:p<-1&&(p=-1);let m=T1*Math.acos(p);if(a&&m>e.maxKm[f])return!1;let h=(m+t.excessKm[f]+r2.nearExtra*(m<i2?m:i2))*r4,g=t.w[f];o+=g,s+=g*h,c+=g*t.rtt[f],l+=g*h*h,u+=g*h*t.rtt[f];let _=t.rawRtt[f]-Math.max(0,m-t.slackKm[f])*i4;_<d&&(d=_)}let f=o+C2,p=c+0,m=l+x2,h=u+x2*S2,g=Math.max(0,d),_=h-s*p/f,v=m-s*s/f,y=v>1e-9?_/v:_y;y=Math.min(t4,Math.max(t.kMin,y));let b=(p-y*s)/f,x=Math.min(g,Math.max(0,b));(b<0||b>g)&&(y=m>1e-9?Math.min(t4,Math.max(t.kMin,(h-x*s)/m)):_y,x=Math.min(g,Math.max(0,(p-y*s)/f)));let S=t.syy-2*y*u+y*y*l;return S+=-2*x*c+x*x*o+2*x*y*s,S+=x2*(y-S2)**2+C2*(x-w2)**2,a4=x,s4=S,o4=y,!0}function l4(e,t){return e>90?{lat:180-e,lon:n3(t+180)}:e<-90?{lat:-180-e,lon:n3(t+180)}:{lat:e,lon:n3(t)}}function u4(e,t){let n=t3(t),r=n.lat,i=n.lon;g4(e,r,i);let a=h4;if(a===0)return{lat:r,lon:i};let o=y4;for(let t=0;t<5;t++){let t=o/5,n=r,s=i,c=1/Math.max(.05,Math.cos(n*hy));for(let o=-6;o<=6;o++)for(let l=-6;l<=6;l++){let u=l4(n+o*t,s+l*t*c);g4(e,u.lat,u.lon),h4<a&&(a=h4,r=u.lat,i=u.lon)}o=t}return a===0?{lat:r,lon:n3(i)}:null}function d4(e,t,n,r){if(!by&&!Cy)return 0;if(!by||by.isLand(e,t)||r3({lat:e,lon:t}).km<=T2)return 1;let i=Math.max(0,r-n);return Math.max(0,Math.min(1,(E2-i)/15))}function f4(e,t,n,r,i,a,o){let s=t.n;if(s<n4)return null;let c={rawRtt:new Float64Array(s),rtt:new Float64Array(s),w:new Float64Array(s),slackKm:new Float64Array(s),excessKm:new Float64Array(s),kMin:e4,syy:0},l=e.map(e=>e.anchor),u=NaN,d=NaN,f=new Float32Array(s*s),p=1/(300*v2);for(let e=0;e<s;e++){let n=t.ax[e],r=t.ay[e],i=t.az[e];for(let a=e;a<s;a++){let o=n*t.ax[a]+r*t.ay[a]+i*t.az[a];o>1?o=1:o<-1&&(o=-1);let c=T1*Math.acos(o),l=c<v2*3.5?Math.exp(-c*c*p):0;f[e*s+a]=l,f[a*s+e]=l}}let m=new Float64Array(s),h=t=>{for(let n=0;n<s;n++){let r=0,i=n*s;for(let e=0;e<s;e++)r+=f[i+e]*(t?t[e]:1);m[n]=p2(e[n].anchor)*Math.max(1,r)**.25}};h(null);let g=(e,t)=>{if(!by||r2.cableRouting<=0||!by.isLand(e,t)){c.excessKm.fill(0),c.kMin=e4;return}let n=by.routesFrom({lat:e,lon:t},l),r=0,i=0;for(let e=0;e<s;e++){let t=n[e];if(t&&t.directKm>=400&&t.hops.some(e=>e.kind===`cable`)){let n=Math.min(.85*t.directKm,Math.max(0,t.km-t.directKm))*r2.cableRouting;c.excessKm[e]=n,r+=n/t.directKm,i++}else t?c.excessKm[e]=0:c.excessKm[e]=-1}let a=i>0?Math.min(.18,r/i):0,o=0,f=0;for(let n=0;n<s;n++){let r=Math.max(400,i0({lat:e,lon:t},l[n]));c.excessKm[n]<0&&(c.excessKm[n]=a*r);let i=c.w[n];o+=i,f+=i*(1+c.excessKm[n]/r)}let p=o>0?f/o:1;c.kMin=Math.max(1.05,e4/Math.max(1,p)),u=e,d=t},_=new Float64Array(s),v=1/0;for(let t=0;t<s;t++){let n=e[t],r=n.rttMs/Math.max(1,n.anchor.roundTrips??1);c.rawRtt[t]=n.rttMs,c.rtt[t]=r,c.slackKm[t]=n.anchor.uncertaintyKm??0;let i=n.tao===!0?1.2:n.tao===!1?2.4:h2;_[t]=n.coarseMs&&Number.isFinite(n.coarseMs)?Math.max(i,n.coarseMs):i,r<v&&(v=r)}for(let e=0;e<s;e++){let t=_2*c.slackKm[e]*r4,n=Math.hypot(_[e]+g2*c.rawRtt[e],t)*m[e];c.w[e]=1/(n*n),c.syy+=c.w[e]*c.rtt[e]*c.rtt[e]}let y=e=>Math.max(0,Math.min(1,(b2-Math.max(0,v-e))/15)),b=(t,n)=>{if(n<=0&&(e[t].anchor.roundTrips??1)<=1)return 1;let r=n/r2.slowTolerance,i=1/(1+r*r);return r<0?i*i:i},x=new Float64Array(s).fill(1),S=1/0,C=0,w=0,T=0,E=0,D=0,O=0,k=0,A=1;if(i>0){for(let e=0;e<i;e++){let i=r[e];if(c4(t,c,n.x[i],n.y[i],n.z[i],!1)&&s4<S){S=s4,E=C=a4,D=o4;let e=t3(i);w=e.lat,T=e.lon,O=e.lat,k=e.lon}}if(!Number.isFinite(S))return null;if(A=d4(w,T,C,v),o&&A>0){let e=1/0;for(let a=0;a<i;a++){let i=r[a];if(!c4(t,c,n.x[i],n.y[i],n.z[i],!1))continue;let s=s4-2*A*o[i];if(s<e){e=s,E=a4,D=o4;let t=t3(i);O=t.lat,k=t.lon}}}}else if(a){let e=Math.cos(a.lat*hy);if(!c4(t,c,e*Math.cos(a.lon*hy),e*Math.sin(a.lon*hy),Math.sin(a.lat*hy),!0))return null;E=a4,D=o4,O=a.lat,k=a.lon,A=d4(O,k,E,v)}else return null;let j=!!(by&&r2.cableRouting>0),M=r2.slowTolerance>0||j?3:1;for(let e=0;e<M;e++){let n=1/0;if(e>0){let r=Math.cos(O*hy),i=r*Math.cos(k*hy),a=r*Math.sin(k*hy),o=Math.sin(O*hy),l=y2*y(E);if(r2.slowTolerance>0){for(let e=0;e<s;e++){let n=i*t.ax[e]+a*t.ay[e]+o*t.az[e];n=n>1?1:n<-1?-1:n;let r=T1*Math.acos(n),s=(r+c.excessKm[e]+r2.nearExtra*(r<i2?r:i2))*r4,u=Math.max(0,c.rtt[e]-E),d=_2*c.slackKm[e]*r4,f=Math.hypot(_[e]+g2*u+l*u*u,d)*m[e];x[e]=b(e,(c.rtt[e]-E-D*s)/f)}h(x)}c.syy=0;for(let e=0;e<s;e++){let t=Math.max(0,c.rtt[e]-E),n=_2*c.slackKm[e]*r4,r=Math.hypot(_[e]+g2*t+l*t*t,n)*m[e];c.w[e]=1/(r*r)*x[e],c.syy+=c.w[e]*c.rtt[e]*c.rtt[e]}(e===1||!Number.isFinite(u)||i0({lat:O,lon:k},{lat:u,lon:d})>200)&&g(O,k),n=1/0}let r=e>0?[[6,1],[2,.4],[.4,.08]]:[[2,.4],[.4,.08]];for(let[e,i]of r){let r=O,a=k,o=1/Math.max(.05,Math.cos(r*hy)),s=Math.round(e/i);for(let e=-s;e<=s;e++)for(let l=-s;l<=s;l++){let s=l4(r+e*i,a+l*i*o),u=Math.cos(s.lat*hy);if(!c4(t,c,u*Math.cos(s.lon*hy),u*Math.sin(s.lon*hy),Math.sin(s.lat*hy),!0))continue;let d=s4-(A>0?2*A*n2(s.lat,s.lon):0);d<n&&(n=d,E=a4,D=o4,O=s.lat,k=s.lon)}}}let N=y2*y(E);if(r2.slowTolerance>0){let e=Math.cos(O*hy),n=Math.sin(O*hy),r=e*Math.cos(k*hy),i=e*Math.sin(k*hy);for(let e=0;e<s;e++){let a=r*t.ax[e]+i*t.ay[e]+n*t.az[e];a>1?a=1:a<-1&&(a=-1);let o=T1*Math.acos(a),s=(o+c.excessKm[e]+r2.nearExtra*(o<i2?o:i2))*r4,l=Math.max(0,c.rtt[e]-E),u=_2*c.slackKm[e]*r4,d=Math.hypot(_[e]+g2*l+N*l*l,u)*m[e];x[e]=b(e,(c.rtt[e]-E-D*s)/d)}h(x)}let P=D*r4,F=Array(s);for(let n=0;n<s;n++){let r=e[n],i=Math.max(0,c.rtt[n]-E),a=Math.max(0,i/P-c.excessKm[n]),o=1+r2.nearExtra,s=a<o*i2,l=Math.min(r.maxKm,Math.max(0,s?a/o:a-r2.nearExtra*i2)),u=_2*c.slackKm[n]*r4,d=Math.hypot(_[n]+g2*i+N*i*i,u)*m[n]/P/(s?o:1)/Math.sqrt(x[n]);F[n]={...r,likelyKm:l,sigmaKm:d},t.likely[n]=l,t.invSigma[n]=1/d}return{overheadMs:E,inflation:D,priorScale:A,excessKm:c.excessKm,calibrated:F}}function p4(e){let t=e.length,n={n:t,ax:new Float64Array(t),ay:new Float64Array(t),az:new Float64Array(t),maxKm:new Float64Array(t),cosMax:new Float64Array(t),likely:new Float64Array(t),invSigma:new Float64Array(t)};for(let r=0;r<t;r++){let t=e[r],i=Math.cos(t.anchor.lat*hy);n.ax[r]=i*Math.cos(t.anchor.lon*hy),n.ay[r]=i*Math.sin(t.anchor.lon*hy),n.az[r]=Math.sin(t.anchor.lat*hy),n.maxKm[r]=t.maxKm,n.cosMax[r]=t.maxKm>=E1-1e-6?-1/0:Math.cos(t.maxKm/T1),n.likely[r]=t.likelyKm,n.invSigma[r]=1/t.sigmaKm}return n}var m4=0,h4=0;function g4(e,t,n){let r=Math.cos(t*hy),i=r*Math.cos(n*hy),a=r*Math.sin(n*hy),o=Math.sin(t*hy),s=0,c=0;for(let t=0;t<e.n;t++){let n=i*e.ax[t]+a*e.ay[t]+o*e.az[t];n>1?n=1:n<-1&&(n=-1);let r=T1*Math.acos(n);r>e.maxKm[t]&&(c+=r-e.maxKm[t]);let l=(r-e.likely[t])*e.invSigma[t];s+=l*l}m4=-.5*s,h4=c}function _4(e,t,n){let r=Math.cos(t*hy),i=r*Math.cos(n*hy),a=r*Math.sin(n*hy),o=Math.sin(t*hy),s=0;for(let t=0;t<e.n;t++){let n=i*e.ax[t]+a*e.ay[t]+o*e.az[t];if(n<e.cosMax[t])return h4=1,!1;n>1?n=1:n<-1&&(n=-1);let r=T1*Math.acos(n);if(r>e.maxKm[t])return h4=1,!1;let c=(r-e.likely[t])*e.invSigma[t];s+=c*c}return m4=-.5*s,h4=0,!0}function v4(e,t,n){return h4>0?-1e12-h4:m4+(n>0?n*n2(e,t):0)}var y4=2,b4=180/y4,x4=360/y4,S4=16200,C4=T1*hy,w4=new Int32Array(S4),T4=new Int32Array(S4),E4=null;function e3(){if(E4)return E4;let e=new Float64Array(S4),t=new Float64Array(S4),n=new Float64Array(S4),r=new Float64Array(S4);for(let i=0;i<b4;i++){let a=-90+y4*(i+.5),o=Math.cos(a*hy),s=Math.sin(a*hy),c=(y4*C4)**2*o;for(let a=0;a<x4;a++){let l=-180+y4*(a+.5),u=i*x4+a;e[u]=o*Math.cos(l*hy),t[u]=o*Math.sin(l*hy),n[u]=s,r[u]=c}}return E4={x:e,y:t,z:n,area:r}}function t3(e){let t=Math.floor(e/x4),n=e-t*x4;return{lat:-90+y4*(t+.5),lon:-180+y4*(n+.5)}}function n3(e){return((e+180)%360+360)%360-180}function r3(e){let t=fy[0],n=1/0;for(let r of fy){let i=i0(e,r);i<n&&(n=i,t=r)}return{city:t,km:n}}function i3(e){let t=Math.min(1,Math.max(0,e/(4*Math.PI*T1*T1)));return 2*T1*Math.asin(Math.sqrt(t))}var a3=30,o3=41,s3=[24,12,6,1,.17,.03],c3=Math.log(.3173);function l3(e){return u3(e,!0)}function u3(e,t){if(e.length===0){let e={lat:0,lon:0},t=r3(e),n=4*Math.PI*T1**2;return{center:e,peakLogL:0,radiusKm:i3(n),nearestCity:t.city,nearestCityKm:t.km,feasibleAreaKm2:n,calibrated:[]}}let n=p4(e),r=e3(),i=n.n,a=t?w4:T4,o=0,s=0,c=0,l=1/0;for(let e=0;e<S4;e++){let t=r.x[e],u=r.y[e],d=r.z[e],f=!0;for(let e=0;e<i;e++)if(t*n.ax[e]+u*n.ay[e]+d*n.az[e]<n.cosMax[e]){f=!1;break}if(f)a[o++]=e,s+=r.area[e];else if(o===0){let r=0;for(let e=0;e<i;e++){let i=t*n.ax[e]+u*n.ay[e]+d*n.az[e];i<-1&&(i=-1);let a=T1*Math.acos(i>1?1:i);a>n.maxKm[e]&&(r+=a-n.maxKm[e])}r<l&&(l=r,c=e)}}let u=o===0?u4(n,c):null;if(t&&i>=6&&o===0&&!u){let t=0,a=1/0,o=0,s=0,c=0,l=(e,r,l)=>{let u=0,d=0;for(let t=0;t<i;t++){let i=e*n.ax[t]+r*n.ay[t]+l*n.az[t];if(i>=n.cosMax[t]){u++,i>1?i=1:i<-1&&(i=-1);let e=(T1*Math.acos(i)-n.likely[t])*n.invSigma[t];d+=Math.min(16,e*e)}}(u>t||u===t&&d<a)&&(t=u,a=d,o=e,s=r,c=l)};for(let e=0;e<S4;e++)l(r.x[e],r.y[e],r.z[e]);for(let e=0;e<i;e++)n.maxKm[e]<300&&l(n.ax[e],n.ay[e],n.az[e]);let u=i-t,d=Math.max(1,Math.floor(i*.15));if(t>=5&&u>=1&&u<=d){let r=e.filter((e,t)=>o*n.ax[t]+s*n.ay[t]+c*n.az[t]>=n.cosMax[t]);if(r.length===t)return u3(r,!1)}}let d=Ey(),f=f4(e,n,r,a,o,u,d),p=f?f.calibrated:e.map(e=>({...e})),m=f?f.priorScale:by||Cy?1:0,h=new Float64Array(S4).fill(NaN),g=-1,_=-1/0,v=-1,y=-1/0;for(let e=0;e<o;e++){let t=a[e],o=r.x[t],s=r.y[t],c=r.z[t],l=0;for(let e=0;e<i;e++){let t=o*n.ax[e]+s*n.ay[e]+c*n.az[e];t>1?t=1:t<-1&&(t=-1);let r=(T1*Math.acos(t)-n.likely[e])*n.invSigma[e];l+=r*r}let u=-.5*l;h[t]=u,u>y&&(y=u,v=t);let f=d&&m>0?u+m*d[t]:u;f>_&&(_=f,g=t)}let b=g>=0?t3(g):u??t3(c),x=b.lat,S=b.lon;g4(n,x,S);let C=v4(x,S,m),w=y4;for(let e=0;e<5;e++){let e=w/5,t=x,r=S,i=1/Math.max(.05,Math.cos(t*hy));for(let a=-6;a<=6;a++)for(let o=-6;o<=6;o++){let s=l4(t+a*e,r+o*e*i);g4(n,s.lat,s.lon);let c=v4(s.lat,s.lon,m);c>C&&(C=c,x=s.lat,S=s.lon)}w=e}S=n3(S),g4(n,x,S);let T=h4===0,E=m4,D={lat:x,lon:S};if(t&&i>=8&&f&&T){let t=[];for(let n=0;n<i;n++){let r=e[n],i=i0(D,r.anchor);if(i<=400)continue;let a=r.rttMs/Math.max(1,r.anchor.roundTrips??1),o=(i+f.excessKm[n]+r2.nearExtra*Math.min(i,i2))*r4,s=f.overheadMs+f.inflation*o,c=_2*(r.anchor.uncertaintyKm??0)*r4,l=Math.hypot(h2+.1*Math.max(0,s-f.overheadMs),c),u=Math.max(0,i-(r.anchor.uncertaintyKm??0))*i4+f.overheadMs;a<s-Math.max(18,2.8*l)&&r.rttMs<u+3&&t.push({idx:n,z:(s-a)/l})}if(t.length>0){t.sort((e,t)=>t.z-e.z);let n=Math.max(1,Math.floor(i*.1)),r=new Set,a=null;for(let i of t){if(r.size>=n)break;let t=new Set(r);t.add(i.idx);let o=u3(e.filter((e,n)=>!t.has(n)),!1);if(o.overheadMs===void 0||o.inflation===void 0)continue;let s=e[i.idx],c=i0(o.center,s.anchor),l=c>s.maxKm;if(!l){let e=s.rttMs/Math.max(1,s.anchor.roundTrips??1),t=(c+f.excessKm[i.idx]+r2.nearExtra*Math.min(c,i2))*r4,n=o.overheadMs+o.inflation*t,r=_2*(s.anchor.uncertaintyKm??0)*r4,a=Math.hypot(h2+.1*Math.max(0,n-o.overheadMs),r);l=e<n-Math.max(20,3*a)}l&&(r.add(i.idx),a=o)}if(a)return a}}let O=x,k=S,A=E;if(T&&d){let e=v>=0?t3(v):D,t=e.lat,r=e.lon,i=_4(n,t,r)?m4:-1/0,a=y4;for(let e=0;e<3;e++){let e=a/5,o=t,s=r,c=1/Math.max(.05,Math.cos(o*hy));for(let a=-3;a<=3;a++)for(let l=-3;l<=3;l++){let u=l4(o+a*e,s+l*e*c);_4(n,u.lat,u.lon)&&m4>i&&(i=m4,t=u.lat,r=u.lon)}a=e}i>=E&&(A=i,O=t,k=n3(r))}let j=1;if(p.length>=5){let e=0,t=0;for(let n=0;n<i;n++){let r=(i0({lat:O,lon:k},p[n].anchor)-p[n].likelyKm)/Math.max(1,p[n].sigmaKm);e+=Math.min(9,r*r),r*r<9&&t++}t>=4&&(j=Math.max(1,Math.min(3.5,e/Math.max(1,t-3))))}let M=A+c3*j,N=0,P=0,F=0;if(T)for(let e=0;e<o;e++){let t=a[e];if(h[t]>=M){N+=r.area[t],P++;let e=t3(t),n=Math.abs(e.lat-O),i=Math.abs(n3(e.lon-k))*Math.max(.05,Math.cos(O*hy));n>F&&(F=n),i>F&&(F=i)}}let I=P>=a3,L=o>=a3||!T;T||(s=0);let R=O===x&&k===S,z=F>0?Math.max(0,s3.findIndex(e=>e>=F+1)):s3.indexOf(6),ee=(e,t,r,i)=>{let a=!r,o=!i,c=Math.max(.05,Math.cos(e*hy)),l=F>0?Math.max(0,z):Math.max(0,s3.indexOf(6));for(let r=l;r<s3.length&&!(a&&o);r++){let i=s3[r];if(!a&&F>0&&i<F+.5&&r>l)continue;let u=r===s3.length-1,d=2*i/40,f=d/c,p=0,m=0,h=0,g=0,_=A;for(let r=0;r<o3;r++)for(let s=0;s<o3;s++){let l=l4(e-i+r*d,t-i/c+s*f),u=d*C4*f*C4*Math.max(.01,Math.cos(l.lat*hy)),v;T?v=_4(n,l.lat,l.lon):(g4(n,l.lat,l.lon),v=h4===0,m4>_&&(_=m4)),v&&!o&&(h+=u,g++),!a&&(v||!T)&&m4>=M&&(p+=u,m++)}!T&&_>A&&(A=_),!a&&(m>=a3||u||F>0&&i<=F+1)&&(N=m>0?p:d*C4*d*C4,a=!0),!o&&(g>=a3||u)&&(s=g>0?h:d*C4*d*C4,o=!0)}};I&&L||(R?ee(O,k,!I,!L):(I||ee(O,k,!0,!1),L||ee(x,S,!1,!0)));let te=r3(D);return{center:D,peakLogL:A,radiusKm:i3(N),nearestCity:te.city,nearestCityKm:te.km,feasibleAreaKm2:s,overheadMs:f?.overheadMs,inflation:f?.inflation,calibrated:p}}function d3(e){let t=s2(my.vpnClaimCity)??l2,n=0;for(let r of e){let e=i0(t,r.anchor)-r.maxKm;e>n&&(n=e)}return{claim:t,ruledOut:n>0,excessKm:n}}function f3(e){let t=u2(d2(my.seed,1)),n=e.anchors.slice();for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1)),i=n[e];n[e]=n[r],n[r]=i}let r=Math.max(0,Math.min(n.length,Math.round(d2(my.anchorCount,n.length)))),i=n.slice(0,r),a=[],o=!1,s=null,c=0,l=()=>{s=setTimeout(u,Math.max(0,d2(my.pingIntervalMs,220)))};function u(){if(s=null,o)return;if(c>=i.length){e.onDone(a.slice(),l3(a));return}let n=i[c++],r=m2(n,f2(n,e.trueLoc,t));a.push(r);let u=l3(a);e.onPing(r,a.slice(),u),o||(c>=i.length?e.onDone(a.slice(),u):l())}return l(),{cancel(){o=!0,s!==null&&clearTimeout(s),s=null}}}function p3(e,t){let n=null;return()=>n??=fetch(`/roughly-here/data/${e}`).then(n=>{if(!n.ok)throw Error(`${e}: HTTP ${n.status}`);return n.json().then(t)}).catch(e=>{throw n=null,e})}var m3=p3(`cables.json`,e=>{let t=e;return Array.isArray(t)?t:t.cables??[]}),h3=p3(`network.json`,e=>e),g3=p3(`borders.json`,e=>e),_3=p3(`people.json`,e=>Ty(e)),v3={visible:!0,lineColor:`#4b6482`,lineOpacity:.14,pulseColor:`#9fb8d6`,pulseSpeed:900,pulseLength:500,pulseDensity:1,pulseBrightness:.44,altitude:.003,variation:.3},y3=1.5*Math.PI/180,b3=`
  attribute float aDist;   // km along this line
  attribute float aPhase;  // per-cable random 0..1
  uniform float uRadius;
  varying float vDist;
  varying float vPhase;
  void main() {
    vDist = aDist;
    vPhase = aPhase;
    // position is a unit direction; altitude is applied here so it can be tuned live
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position * uRadius, 1.0);
  }
`,x3=`
  uniform vec3 uLineColor;
  uniform vec3 uPulseColor;
  uniform float uLineOpacity;
  uniform float uPulseBrightness;
  uniform float uPulseLength;  // km
  uniform float uSpacing;      // km between pulses, <= 0 disables pulses
  uniform float uShift;        // travelled distance / spacing, wrapped to 0..1
  uniform float uVariation;
  uniform float uLightMode;
  varying float vDist;
  varying float vPhase;

  float hash(float x) { return fract(sin(x * 91.3458) * 47453.5453); }

  void main() {
    float vary = 1.0 - uVariation * hash(vPhase + 0.37);
    vec3 col = uLineColor * uLineOpacity * vary;

    if (uSpacing > 0.0) {
      // half the cables carry light the other way
      float dir = hash(vPhase + 0.11) < 0.5 ? -1.0 : 1.0;
      float f = fract(dir * vDist / uSpacing - uShift + vPhase);
      // u: 0 at the tail end, 1 at the head
      float u = f * uSpacing / max(uPulseLength, 1.0);
      float pulse = (u > 0.0 && u < 1.0) ? (u * u * sqrt(u)) * (1.0 - smoothstep(0.93, 1.0, u)) : 0.0;
      float pv = 1.0 - 0.6 * uVariation * hash(vPhase + 0.71);
      col += uPulseColor * pulse * uPulseBrightness * pv;
      // faint white-hot core at the head (avoids pow(0.0, 4.0) NaN on mobile GPUs)
      float p2 = pulse * pulse;
      col += vec3(1.0) * (p2 * p2) * uPulseBrightness * 0.25;
    }
    float alpha = uLightMode > 0.5 ? clamp(uLineOpacity + 0.55 * length(col), 0.18, 0.9) : 1.0;
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;function S3(e){let t=[],n=[],r=[],i=new J,a=new J,o=new J,s=new J,c=new J;for(let l of e){let e=Math.random();for(let u of l.lines){let l=0;for(let d=0;d+3<u.length;d+=2){n0(u[d+1],u[d],1,i),n0(u[d+3],u[d+2],1,a);let f=i.angleTo(a);if(!(f>1e-7))continue;let p=Math.max(1,Math.ceil(f/y3)),m=Math.sin(f),h=f>Math.PI-.001;h&&(c.set(0,1,0).cross(i),c.lengthSq()<1e-8&&c.set(1,0,0).cross(i),c.normalize()),o.copy(i);for(let u=1;u<=p;u++){let d=u/p;if(u===p)s.copy(a);else if(f<.001)s.copy(i).lerp(a,d).normalize();else if(h)s.copy(i).multiplyScalar(Math.cos(d*f)).addScaledVector(c,Math.sin(d*f)).normalize();else{let e=Math.sin((1-d)*f)/m,t=Math.sin(d*f)/m;s.set(i.x*e+a.x*t,i.y*e+a.y*t,i.z*e+a.z*t).normalize()}let g=f/p*T1;t.push(o.x,o.y,o.z,s.x,s.y,s.z),n.push(l,l+g),r.push(e,e),l+=g,o.copy(s)}}}}let l=new go;return l.setAttribute(`position`,new to(t,3)),l.setAttribute(`aDist`,new to(n,1)),l.setAttribute(`aPhase`,new to(r,1)),l.boundingSphere=new ao(new J,1.1),l}async function C3(){let e=new ui;e.name=`cables`;let t=[];try{t=await m3()}catch(e){console.warn("cables: could not load data/cables.json (run `node scripts/fetch-cables.mjs`)",e)}let n=g0()||v3.pulseDensity<=0?0:1e4/v3.pulseDensity,r={uRadius:{value:1*(1+Math.max(0,v3.altitude))},uLineColor:{value:new X(v3.lineColor)},uPulseColor:{value:new X(v3.pulseColor)},uLineOpacity:{value:v3.lineOpacity},uPulseBrightness:{value:v3.pulseBrightness},uPulseLength:{value:Math.max(1,v3.pulseLength)},uSpacing:{value:n},uShift:{value:0},uVariation:{value:dn.clamp(v3.variation,0,1)},uLightMode:{value:0}},i=new dl({uniforms:r,vertexShader:b3,fragmentShader:x3,transparent:!0,blending:2,depthWrite:!1,depthTest:!0,toneMapped:!1}),a=new mc(S3(t),i);a.name=`cable-lines`,a.frustumCulled=!1,a.renderOrder=2,e.add(a),e.visible=v3.visible;let o=e=>{let t=e===`light`;r.uLightMode.value=+!!t,t?(r.uLineColor.value.set(`#2f55ff`),r.uPulseColor.value.set(`#0284c7`),r.uLineOpacity.value=.28,r.uPulseBrightness.value=.65,i.blending=1):(r.uLineColor.value.set(`#4b6482`),r.uPulseColor.value.set(`#9fb8d6`),r.uLineOpacity.value=.14,r.uPulseBrightness.value=.44,i.blending=2),i.needsUpdate=!0};o(document.documentElement.dataset.theme||`dark`),window.addEventListener(`devon-theme-change`,e=>{o(e.detail)});let s=Math.random();return r.uShift.value=s,{object:e,update:function(t,i){if(!e.visible)return;let a=g0()||v3.pulseDensity<=0?0:1e4/v3.pulseDensity;a!==n&&(n=a,r.uSpacing.value=a),a>0&&((s=(s+v3.pulseSpeed*i/a)%1)<0&&(s+=1),r.uShift.value=s)}}}var w3={visible:!0,rampCold:`#6e2a1c`,rampMid:`#c9502a`,rampHot:`#f0a23c`,rampPeak:`#fff3cf`,rampGamma:.7,heatOpacity:.8,heatWash:.14,ruledOutColor:`#000000`,ruledOutOpacity:.22,edgeColor:`#f3ecdd`,edgeWidth:1.2,edgeBrightness:1,edgeGlow:0,ringColor:`#aab4c0`,ringOpacity:.2,ringWidth:1,ringCount:5,ringAnimDuration:1.1,ringSweepFrom:2.2,ringFlash:1.2,contours:!0,contourCount:4,contourOpacity:.18,shimmer:0,anchorColor:`#cfd6de`,anchorSize:3.5,estimateColor:`#ffffff`,estimateSize:.06,vpnRejectColor:`#e5484d`,vpnNeutralColor:`#cfd6de`,vpnSize:.07},T3=64,E3=1.006,e6=1.012,t6=1.016,n6=1.019,r6=64,i6=10,a6=.6,o6=1.2,s6=`
varying vec3 vPos;
void main() {
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,c6=`
uniform vec4 uA[64]; // xyz = anchor direction, w = effective (animated) max radius, radians
uniform vec4 uB[64]; // x = likely radius, y = sigma, z = ring intensity, w = likelihood weight 0..1
uniform int uCount;
uniform float uPeakLogL;
uniform float uTime;
uniform float uFade;
uniform vec4 uEst; // xyz = estimate direction, w = 1 when present

uniform vec3 uCold;
uniform vec3 uMid;
uniform vec3 uHot;
uniform vec3 uPeak;
uniform float uGamma;
uniform float uOpacity;
uniform float uWash;
uniform vec3 uTint;
uniform float uTintOpacity;
uniform vec3 uEdgeColor;
uniform float uEdgeWidth;
uniform float uEdgeBright;
uniform float uEdgeGlow;
uniform vec3 uRingColor;
uniform float uRingOpacity;
uniform float uRingWidth;
uniform float uContours;
uniform float uContourCount;
uniform float uContourOpacity;
uniform float uShimmer;
uniform float uPixelRatio;

varying vec3 vPos;

vec3 ramp(float t) {
  t = clamp(t, 0.0, 1.0);
  vec3 c = mix(uCold, uMid, smoothstep(0.0, 0.4, t));
  c = mix(c, uHot, smoothstep(0.4, 0.75, t));
  c = mix(c, uPeak, smoothstep(0.75, 1.0, t));
  return c;
}

// 1 on a line of the given pixel width, anti-aliased. distPx = distance from the line centre in pixels.
float lineMask(float distPx, float widthPx) {
  float h = widthPx * 0.5;
  return 1.0 - smoothstep(max(h - 0.5, 0.0), h + 0.5, distPx);
}

// Non-premultiplied "over" compositing.
vec4 over(vec4 dst, vec3 c, float a) {
  a = clamp(a, 0.0, 1.0);
  float outA = a + dst.a * (1.0 - a);
  vec3 outC = (c * a + dst.rgb * dst.a * (1.0 - a)) / max(outA, 1e-5);
  return vec4(outC, outA);
}

void main() {
  if (uCount < 1 || uFade <= 0.0) discard;

  vec3 n = normalize(vPos);
  // Screen-space derivatives taken once, outside the loop; per-anchor gradients are derived analytically.
  vec3 dnx = dFdx(n);
  vec3 dny = dFdy(n);

  float sd = 1.0e5;   // signed angular distance to the feasible boundary (positive inside)
  vec3 sdDir = vec3(0.0, 1.0, 0.0);
  float sdC = 1.0;
  float sum = 0.0;
  float ring = 0.0;

  for (int i = 0; i < 64; i++) {
    if (i >= uCount) break;
    vec4 a = uA[i];
    vec4 b = uB[i];
    if (sd < -0.18 && b.z <= 0.001) continue;
    if (a.w > 3.15 && sd < 0.0 && b.z <= 0.001) continue;
    float c = clamp(dot(n, a.xyz), -1.0, 1.0);
    float d = acos(c);
    float m = a.w - d;
    if (m < sd) {
      sd = m;
      sdDir = a.xyz;
      sdC = c;
    }
    if (sd >= 0.0 && b.w > 0.0) {
      float z = (d - b.x) / max(b.y, 1.0e-5);
      sum += b.w * z * z;
    }
    if (b.z > 0.001 && abs(m) < 0.12) {
      float s = sqrt(max(1.0 - c * c, 1.0e-6));
      float fw = max(length(vec2(dot(dnx, a.xyz), dot(dny, a.xyz))) / s, 1.0e-7);
      ring = max(ring, b.z * lineMask(abs(m) / fw, uRingWidth * uPixelRatio));
    }
  }

  float feasible = step(0.0, sd);
  float rawConf = clamp(exp(clamp(-0.5 * sum - uPeakLogL, -80.0, 0.0)), 0.0, 1.0);
  float conf = feasible * rawConf;
  float confFw = max(fwidth(rawConf), 1.0e-6);

  // Slow pulses travelling outward from the estimate (or plain scan bands before there is one).
  float shim = 1.0;
  if (uShimmer > 0.0) {
    float wave = sin(n.y * 140.0 + uTime * 1.5);
    if (uEst.w > 0.5) {
      float de = acos(clamp(dot(n, uEst.xyz), -1.0, 1.0));
      wave = sin(de * 90.0 - uTime * 2.2);
    }
    shim = 1.0 + uShimmer * 0.35 * wave;
  }

  float t = pow(max(conf, 1.0e-6), uGamma);
  vec3 heatCol = ramp(t) * shim;
  float heatA = uOpacity * clamp(uWash + (1.0 - uWash) * pow(t, 0.7), 0.0, 1.0) * mix(1.0, shim, 0.5);

  vec4 acc = feasible > 0.5
    ? vec4(heatCol, clamp(heatA, 0.0, 1.0))
    : vec4(uTint, clamp(uTintOpacity, 0.0, 1.0));

  // Iso-confidence contours.
  float levels = uContourCount + 1.0;
  float f = conf * levels;
  float contour = lineMask(abs(f - floor(f + 0.5)) / (confFw * levels), uPixelRatio);
  contour *= step(0.5, f) * step(f, uContourCount + 0.5) * feasible * uContours;
  acc = over(acc, mix(heatCol, vec3(1.0), 0.55), contour * uContourOpacity);

  // Individual hard-limit circles (dim).
  float ringGain = max(ring, 0.0);
  acc = over(acc, uRingColor * (1.0 + max(ringGain - 1.0, 0.0) * 0.6), uRingOpacity * ringGain);

  // Feasible-region boundary: soft glow, then the crisp line.
  float edgePx = 1.0e5;
  if (abs(sd) < 0.18) {
    float sdS = sqrt(max(1.0 - sdC * sdC, 1.0e-6));
    float sdFw = max(length(vec2(dot(dnx, sdDir), dot(dny, sdDir))) / sdS, 1.0e-7);
    edgePx = abs(sd) / sdFw;
  }
  float edgeW = uEdgeWidth * uPixelRatio;
  float glow = exp(-edgePx / (edgeW * 3.0 + 2.0 * uPixelRatio)) * uEdgeGlow;
  acc = over(acc, uEdgeColor * uEdgeBright, glow * 0.6);
  acc = over(acc, uEdgeColor * uEdgeBright, lineMask(edgePx, edgeW));

  acc.a *= clamp(uFade, 0.0, 1.0);
  gl_FragColor = acc;
  #include <colorspace_fragment>
  #include <dithering_fragment>
}
`,l6=`
attribute float aPulse;
uniform float uSize;
uniform float uPixelRatio;
varying float vPulse;
void main() {
  vPulse = aPulse;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = max(uSize, 0.5) * uPixelRatio * 4.0;
}
`,u6=`
uniform vec3 uColor;
varying float vPulse;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float core = 1.0 - smoothstep(0.2, 0.28, r);
  float halo = exp(-r * r * 7.0) * 0.3 * (1.0 - smoothstep(0.8, 1.0, r));
  float ringR = mix(0.25, 0.92, 1.0 - vPulse);
  float pulse = (1.0 - smoothstep(0.0, 0.09, abs(r - ringR))) * vPulse;
  float a = clamp(max(core, pulse) + halo, 0.0, 1.0);
  if (a < 0.004) discard;
  gl_FragColor = vec4(uColor * (1.0 + vPulse * 1.5), a);
  #include <colorspace_fragment>
}
`,d6=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,f6=`
uniform vec3 uColor;
uniform float uTime;
uniform float uMode;
uniform float uOpacity;
uniform float uAnimate;
varying vec2 vUv;

float ringMask(float r, float r0, float halfW, float aa) {
  return 1.0 - smoothstep(halfW, halfW + aa, abs(r - r0));
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float aa = max(fwidth(r) * 1.5, 1.0e-4);
  float a = 0.0;
  float ph = fract(uTime * 0.55);

  if (uMode < 0.5) {
    a = max(a, ringMask(r, 0.32, 0.022, aa));
    a = max(a, 1.0 - smoothstep(0.055, 0.055 + aa, r));
    float axis = min(abs(p.x), abs(p.y));
    float tick = (1.0 - smoothstep(0.018, 0.018 + aa, axis)) * smoothstep(0.44, 0.44 + aa, r) * (1.0 - smoothstep(0.74, 0.74 + aa, r));
    a = max(a, tick);
    a = max(a, ringMask(r, mix(0.32, 0.95, ph), 0.016, aa) * (1.0 - ph) * 0.8 * uAnimate);
  } else if (uMode < 1.5) {
    a = max(a, ringMask(r, 0.5, 0.035, aa));
    float d1 = abs(p.x - p.y) * 0.70710678;
    float d2 = abs(p.x + p.y) * 0.70710678;
    float strike = (1.0 - smoothstep(0.04, 0.04 + aa, min(d1, d2))) * (1.0 - smoothstep(0.8, 0.8 + aa, r));
    a = max(a, strike);
    a = max(a, ringMask(r, mix(0.5, 0.97, ph), 0.016, aa) * (1.0 - ph) * 0.7 * uAnimate);
  } else {
    a = max(a, ringMask(r, 0.5, 0.03, aa));
    a = max(a, 1.0 - smoothstep(0.12, 0.12 + aa, r));
  }

  // Dark backing so the marker stays legible over the bright heat peak.
  float shadow = 0.4 * (1.0 - smoothstep(0.2, 0.9, r));
  float outA = a + shadow * (1.0 - a);
  if (outA * uOpacity < 0.004) discard;
  gl_FragColor = vec4(uColor * a / max(outA, 1.0e-5), outA * uOpacity);
  #include <colorspace_fragment>
}
`;function p6(e){return e<0?0:e>1?1:e}function m6(e){let t=1-p6(e);return 1-t*t*t}function h6(e,t){return Number.isFinite(e)?e:t}function g6(e,t){return Math.acos(dn.clamp(e.dot(t),-1,1))}var _6=new J(0,0,1);function v6(e,t,n,r){e.position.copy(t).multiplyScalar(n),e.quaternion.setFromUnitVectors(_6,t),e.scale.setScalar(r)}function y6(e,t){let n=new dl({vertexShader:d6,fragmentShader:f6,uniforms:{uColor:{value:new X(`#ffffff`)},uTime:{value:0},uMode:{value:e},uOpacity:{value:1},uAnimate:{value:1}},transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1}),r=new ys(new tl(1,1),n);return r.visible=!1,r.renderOrder=t,r}function b6(){let e=new ui;e.name=`heat`;let t=new Float32Array(256),n=new Float32Array(256);for(let e=0;e<T3;e++)t[e*4+1]=1,t[e*4+3]=i6,n[e*4+1]=1;let r={uA:{value:t},uB:{value:n},uCount:{value:0},uPeakLogL:{value:0},uTime:{value:0},uFade:{value:0},uEst:{value:new nr(0,1,0,0)},uCold:{value:new X(w3.rampCold)},uMid:{value:new X(w3.rampMid)},uHot:{value:new X(w3.rampHot)},uPeak:{value:new X(w3.rampPeak)},uGamma:{value:Math.max(.01,w3.rampGamma)},uOpacity:{value:p6(w3.heatOpacity)},uWash:{value:p6(w3.heatWash)},uTint:{value:new X(w3.ruledOutColor)},uTintOpacity:{value:p6(w3.ruledOutOpacity)},uEdgeColor:{value:new X(w3.edgeColor)},uEdgeWidth:{value:Math.max(.1,w3.edgeWidth)},uEdgeBright:{value:Math.max(0,w3.edgeBrightness)},uEdgeGlow:{value:Math.max(0,w3.edgeGlow)},uRingColor:{value:new X(w3.ringColor)},uRingOpacity:{value:p6(w3.ringOpacity)},uRingWidth:{value:Math.max(.1,w3.ringWidth)},uContours:{value:+!!w3.contours},uContourCount:{value:Math.max(1,Math.round(w3.contourCount))},uContourOpacity:{value:p6(w3.contourOpacity)},uShimmer:{value:Math.max(0,w3.shimmer)},uPixelRatio:{value:typeof window<`u`?Math.min(window.devicePixelRatio||1,2):1}},i=new dl({vertexShader:s6,fragmentShader:c6,uniforms:r,transparent:!0,depthWrite:!1,depthTest:!0,side:0,toneMapped:!1}),a=new ys(new nl(E3,96,64),i);a.name=`heat-shell`,a.renderOrder=10,a.visible=!1,e.add(a);let o=256,s=new Float32Array(o*3),c=new Float32Array(o),l=new go,u=new Ta(s,3),d=new Ta(c,1);u.setUsage(ft),d.setUsage(ft),l.setAttribute(`position`,u),l.setAttribute(`aPulse`,d),l.setDrawRange(0,0);let f=typeof window<`u`?Math.min(window.devicePixelRatio||1,2):1,p={uColor:{value:new X(w3.anchorColor)},uSize:{value:w3.anchorSize},uPixelRatio:{value:f}},m=new xc(l,new dl({vertexShader:l6,fragmentShader:u6,uniforms:p,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1}));m.name=`heat-anchors`,m.frustumCulled=!1,m.renderOrder=11,e.add(m);let h=y6(0,13);h.name=`heat-estimate`,h.material.uniforms.uColor.value.set(w3.estimateColor),e.add(h);let g=y6(1,14);g.name=`heat-vpn`,e.add(g);let _=new Float32Array(195),v=new go,y=new Ta(_,3);y.setUsage(ft),v.setAttribute(`position`,y);let b=new nc({color:w3.vpnRejectColor,transparent:!0,opacity:.75,depthWrite:!1,depthTest:!0,toneMapped:!1}),x=new uc(v,b);x.name=`heat-vpn-arc`,x.frustumCulled=!1,x.renderOrder=12,x.visible=!1,e.add(x),e.visible=w3.visible;let S=Math.max(.01,w3.ringAnimDuration),C=Math.max(1,w3.ringSweepFrom),w=Math.max(0,w3.ringFlash),T=Math.max(0,Math.round(w3.ringCount)),E=Math.max(.001,w3.estimateSize),D=Math.max(.001,w3.vpnSize),O=[],k=[],A=0,j=0,M=!1,N=!1,P=!1,F=0,I=new J(0,1,0),L=new J(0,1,0),R=new J(NaN,NaN,NaN),z=0,ee=!1,te=!1,B=!0,ne=g0();h.material.uniforms.uAnimate.value=+!ne,g.material.uniforms.uAnimate.value=+!ne;let V=null,re=new J(0,1,0),ie=0,H=!1,ae=new J,oe=new J;function se(e,t){let n=0;for(let r=0;r<O.length;r++){let i=O[r],a=(g6(e,i.dir)-i.likelyRad)/Math.max(i.sigmaRad,1e-5);n+=(t?t[r]:1)*a*a}return-.5*n}function ce(e){for(let t=0;t<O.length;t++)if(g6(e,O[t].dir)>O[t].maxRad+1e-6)return!1;return!0}function le(){let e=ce(I)?se(I,null):-1/0,t=new J(0,1,0).cross(I);t.lengthSq()<1e-8&&t.set(1,0,0),t.normalize();let n=new J().crossVectors(I,t).normalize(),r=.02;for(let i=-2;i<=2;i++)for(let a=-2;a<=2;a++){if(i===0&&a===0||(ae.copy(I).addScaledVector(t,i*r).addScaledVector(n,a*r).normalize(),!ce(ae)))continue;let o=se(ae,null);o>e&&(e=o)}return Number.isFinite(e)?e:se(I,null)}let ue=new Float32Array(T3),de=[];function fe(e){if(e<=o)return;for(;o<e;)o*=2;s=new Float32Array(o*3),c=new Float32Array(o),u=new Ta(s,3),d=new Ta(c,1),u.setUsage(ft),d.setUsage(ft);let t=new go;t.setAttribute(`position`,u),t.setAttribute(`aPulse`,d),l.dispose(),l=t,m.geometry=l}return{object:e,setResults:function(e,t){let n=new Map;for(let e of k)n.set(e.id,e);let r=[];for(let t of e){let e=n.get(t.anchor.id),i=n0(t.anchor.lat,t.anchor.lon,1,e?e.dir:new J).normalize();e?(r.push(e),n.delete(t.anchor.id)):r.push({id:t.anchor.id,dir:i,age:0})}k=r,fe(k.length);let i=e;(M=i.length>T3)&&(i=[...i].sort((e,t)=>e.maxKm-t.maxKm).slice(0,T3));let a=new Map;for(let e of O)a.set(e.id,e);let o=[];for(let e of i){let t=Math.max(0,h6(a0(e.maxKm),Math.PI)),n=Math.max(0,h6(a0(e.likelyKm),t)),r=Math.max(1e-5,h6(a0(e.sigmaKm),.1)),i=a.get(e.anchor.id),s=n0(e.anchor.lat,e.anchor.lon,1,i?i.dir:new J).normalize();i?(i.maxRad=t,i.likelyRad=n,i.sigmaRad=r,o.push(i),a.delete(e.anchor.id)):o.push({id:e.anchor.id,dir:s,maxRad:t,likelyRad:n,sigmaRad:r,age:0,shown:0})}O=o,de.length=0;for(let e=0;e<O.length;e++)de.push(e);de.sort((e,t)=>O[e].maxRad-O[t].maxRad),t&&Number.isFinite(t.center.lat)&&Number.isFinite(t.center.lon)?(n0(t.center.lat,t.center.lon,1,I).normalize(),A=h6(t.peakLogL,0),P||=(L.copy(I),!0),N=!0):(N=!1,A=0),j=M&&N?le():A,ee=!0,te=!0,B=!1},setVpn:function(e){if(V=e,ie=0,H=!0,e){n0(e.claim.lat,e.claim.lon,1,re).normalize();let t=g.material.uniforms;t.uMode.value=e.ruledOut?1:2,t.uColor.value.set(e.ruledOut?w3.vpnRejectColor:w3.vpnNeutralColor),b.color.set(w3.vpnRejectColor)}},reset:function(){O=[],k=[],de.length=0,A=0,j=0,M=!1,N=!1,P=!1,F=0,z=0,ee=!1,te=!1,B=!0,V=null,ie=0,H=!1,R.set(NaN,NaN,NaN),r.uCount.value=0,r.uFade.value=0,r.uPeakLogL.value=0,r.uEst.value.w=0,a.visible=!1,l.setDrawRange(0,0),h.visible=!1,g.visible=!1,x.visible=!1},update:function(i,o,m){if(!e.visible)return;let ce=g0(),le=Math.max(0,h6(o,0));if(r.uTime.value=i,h.material.uniforms.uTime.value=i,g.material.uniforms.uTime.value=i,ce!==ne){ne=ce;let e=+!ce;h.material.uniforms.uAnimate.value=e,g.material.uniforms.uAnimate.value=e,B=!1}let fe=m??(typeof window<`u`?Math.min(window.devicePixelRatio||1,2):1);fe!==f&&(f=fe,p.uPixelRatio.value=fe,r.uPixelRatio.value=fe);let pe=O.length,me=k.length;if(!B||ee||te){let e=1-Math.exp(-le*6),i=!1,o=!1;for(let r=0;r<pe;r++){let a=de[r],s=O[a];s.age=ce?Math.max(s.age+le,S+a6+o6):s.age+le;let c=p6(s.age/S);c<1&&(i=!0,o=!0);let l=m6(c),u=i6;if(s.maxRad<Math.PI-.001){let e=Math.min(Math.PI+.05,s.maxRad*C+.15);u=e+(s.maxRad-e)*l}let d=+(r<T);ce||Math.abs(d-s.shown)<=.001?s.shown=d:(s.shown+=(d-s.shown)*e,o=!0);let f=c<1?1:Math.max(0,1-(s.age-S)/a6);f>0&&(o=!0);let p=Math.max(s.shown,f)*(1+w*(1-c));ue[a]=l,t[r*4]=s.dir.x,t[r*4+1]=s.dir.y,t[r*4+2]=s.dir.z,t[r*4+3]=u,n[r*4]=s.likelyRad,n[r*4+1]=s.sigmaRad,n[r*4+2]=p,n[r*4+3]=l}let f=te;for(let e=0;e<me;e++){let t=k[e];if(te||t.age<o6){t.age=ce?Math.max(t.age+le,o6):t.age+le,te&&(s[e*3]=t.dir.x*e6,s[e*3+1]=t.dir.y*e6,s[e*3+2]=t.dir.z*e6);let n=ce?0:Math.max(0,1-t.age/o6);c[e]=n,n>0&&(o=!0),f=!0}}if(f&&(te&&(u.needsUpdate=!0),d.needsUpdate=!0,l.setDrawRange(0,me)),N){if(ce||L.distanceToSquared(I)<=1e-10)L.copy(I);else{let e=1-Math.exp(-le*5);ae.copy(L).lerp(I,e),ae.lengthSq()>1e-8?L.copy(ae).normalize():L.copy(I),o=!0}}let p=+!!N;ce||Math.abs(p-F)<=.001?F=p:(F+=(p-F)*(1-Math.exp(-le*8)),o=!0);let m=0;if(N&&pe>0){if(i){let e=M?0:h6(A-se(I,null),0);m=Math.max(se(I,ue),se(L,ue))+e}else m=M?j:A}r.uPeakLogL.value=h6(m,0),r.uCount.value=pe,r.uEst.value.set(L.x,L.y,L.z,+!!N);let g=pe>0?ce?1:Math.min(1,z+le/.35):0;g!==z&&(z=g),pe>0&&z<1&&(o=!0),r.uFade.value=z,a.visible=pe>0,h.visible=P&&F>.01&&pe>0,h.visible&&(v6(h,L,t6,E),h.material.uniforms.uOpacity.value=F),ee=!1,te=!1,B=!o}if(V){let e=H||ie<=1.2,t=L.distanceToSquared(R)>1e-12;if(e||t){e&&(ie=ce?Math.max(ie+le,1.3):ie+le);let n=p6(ie/.4),r=g.material.uniforms;r.uOpacity.value=n,v6(g,re,n6,D*(1+.6*(1-m6(n)))),g.visible=!0;let i=V.ruledOut&&N;if(x.visible=i,i){if(H||t){let e=g6(re,L),t=Math.sin(e),n=e>Math.PI-.001;n&&(ae.set(0,1,0).cross(re),ae.lengthSq()<1e-8&&ae.set(1,0,0).cross(re),ae.normalize());let r=Math.min(.12,.05*e);for(let i=0;i<=r6;i++){let a=i/r6;if(n)oe.copy(re).multiplyScalar(Math.cos(a*e)).addScaledVector(ae,Math.sin(a*e));else if(t>1e-4){let n=Math.sin((1-a)*e)/t,r=Math.sin(a*e)/t;oe.copy(re).multiplyScalar(n).addScaledVector(L,r)}else oe.copy(re).lerp(L,a);oe.lengthSq()<1e-10&&oe.copy(re),oe.normalize().multiplyScalar(e6+r*Math.sin(Math.PI*a)),_[i*3]=oe.x,_[i*3+1]=oe.y,_[i*3+2]=oe.z}y.needsUpdate=!0,R.copy(L)}let e=Math.max(2,Math.round(65*m6((ie-.2)/.9)));v.setDrawRange(0,Math.min(65,e)),b.opacity=.75*p6((ie-.2)/.3)}H=!1}}else H&&=(g.visible=!1,x.visible=!1,R.set(NaN,NaN,NaN),!1)},isSettled:()=>B&&!ee&&!te&&!H&&(!V||ie>1.2)}}var x6=1.609344,S6=`sol-units`,C6=new Set([`US`,`GB`,`LR`,`MM`]),w6=typeof navigator>`u`?`km`:function(){try{let e=localStorage.getItem(S6);if(e===`km`||e===`mi`)return e}catch{}try{let e=new Intl.Locale(navigator.language).maximize().region;return e&&C6.has(e)?`mi`:`km`}catch{return`km`}}(),T6=new Set,E6=()=>w6,eb=e=>w6===`mi`?e/x6:e;function tb(e){if(e!==w6){w6=e;try{localStorage.setItem(S6,e)}catch{}for(let e of T6)e()}}function nb(e){return T6.add(e),()=>T6.delete(e)}var rb=new Intl.NumberFormat(`en-US`,{maximumFractionDigits:0});function ib(e){return rb.format(Math.round(e))}function ab(e){return Number.isFinite(e)?e<1e3?Math.max(10,Math.round(e/10)*10):Math.round(e/50)*50:0}function ob(e){return ib(ab(eb(e)))}function sb(e){return ib(eb(e))}function cb(e){return`${Math.abs(e).toFixed(2)}° ${e>=0?`N`:`S`}`}function lb(e){return`${Math.abs(e).toFixed(2)}° ${e>=0?`E`:`W`}`}function ub(e,t,n=520){let r=null,i=0,a=()=>{i&&cancelAnimationFrame(i),i=0};return{set(o){if(a(),r===null||g0()||!Number.isFinite(o)){r=o,e.textContent=t(o);return}let s=r;if(s===o)return;let c=performance.now(),l=a=>{let u=Math.max(0,Math.min(1,(a-c)/n)),d=1-(1-u)**3;r=s+(o-s)*d,e.textContent=t(r),i=u<1?requestAnimationFrame(l):0,u>=1&&(r=o)};i=requestAnimationFrame(l)},clear(t){a(),r=null,e.textContent=t}}}var db=`sol-sound`,fb=.22,pb=1e-4,mb=E1-115,hb=85,gb=40,_b=[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880],vb=typeof window>`u`||function(){try{if(localStorage.getItem(db)===`off`)return!1}catch{}return!0}(),yb=new Set,bb=null,xb=null,Sb=-1/0;function Cb(){if(typeof window>`u`)return null;let e=window;return e.AudioContext??e.webkitAudioContext??null}function wb(){if(bb&&xb)return{ctx:bb,master:xb};let e=Cb();if(!e)return null;try{let t=new e,n=t.createGain(),r=t.createBiquadFilter();return r.type=`lowpass`,r.frequency.value=2600,r.Q.value=.7,n.gain.setValueAtTime(vb?fb:pb,t.currentTime),n.connect(r),r.connect(t.destination),bb=t,xb=n,{ctx:t,master:n}}catch{return null}}function Tb(e,t,n,r,i,a,o){let s=e.createOscillator(),c=e.createGain();s.type=`sine`,s.frequency.setValueAtTime(n,r),c.gain.setValueAtTime(pb,r),c.gain.linearRampToValueAtTime(Math.max(pb,o),r+i),c.gain.exponentialRampToValueAtTime(pb,r+i+a),s.connect(c),c.connect(t),s.onended=()=>{s.disconnect(),c.disconnect()},s.start(r),s.stop(r+i+a+.02)}var Eb=()=>vb;function e8(e){if(e!==vb){vb=e;try{localStorage.setItem(db,e?`on`:`off`)}catch{}if(bb&&xb)try{let t=bb.currentTime;xb.gain.cancelScheduledValues(t),xb.gain.setValueAtTime(Math.max(pb,xb.gain.value),t),xb.gain.exponentialRampToValueAtTime(e?fb:pb,t+(e?.02:.03))}catch{}for(let e of yb)e()}}function t8(){if(!vb)return;let e=wb();e&&e.ctx.state!==`running`&&e.ctx.state!==`closed`&&e.ctx.resume().catch(()=>{})}function n8(e,t){if(!vb||!Number.isFinite(e)||e>=mb)return;let n=typeof performance<`u`?performance.now():Date.now(),r=t?.tightest?gb:hb;if(n-Sb<r)return;let i=wb();if(!i||i.ctx.state!==`running`)return;Sb=n;let a=Math.max(0,Math.min(1,1-e/E1)),o=_b[Math.round(a*(_b.length-1))],s=t?.subtle?.18:t?.tightest?.36:.24,c=t?.tightest?.26:.16;try{let e=i.ctx.currentTime;Tb(i.ctx,i.master,o,e,.006,c,s),Tb(i.ctx,i.master,o*2,e,.004,.09,s*.16)}catch{}}function r8(){if(!vb)return;let e=wb();if(e&&e.ctx.state===`running`)try{let t=e.ctx.currentTime;Tb(e.ctx,e.master,293.66,t,.012,.68,.28),Tb(e.ctx,e.master,440,t+.055,.012,.68,.24),Tb(e.ctx,e.master,739.99,t+.115,.012,.68,.2)}catch{}}function i8(){if(!vb)return;let e=wb();if(e){e.ctx.state!==`running`&&e.ctx.state!==`closed`&&e.ctx.resume().catch(()=>{});try{let t=e.ctx.currentTime;Tb(e.ctx,e.master,587.33,t,.005,.11,.2)}catch{}}}var a8={author:`Gage Berghoff`,github:`GBerghoff`,githubUrl:`https://github.com/GBerghoff`,company:`Astero Engineering`,companyUrl:`https://asteroengineering.com`,x:`Berghoff_dev`,xUrl:`https://x.com/Berghoff_dev`,repoUrl:`https://github.com/GBerghoff/roughly-here`,inspiredBy:{label:``,url:``}},o8=1200,s8=630,c8=`'JetBrains Mono', 'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace`;function l8(e){return Math.min(E1,e.radiusKm+e.nearestCityKm)}function u8(e){let t=eb(e);return t<10?t.toFixed(1):(t<100?Math.round(t):Math.round(t/10)*10).toLocaleString(`en-US`)}function d8(e,t,n){if(e.measureText(t).width<=n)return t;let r=t;for(;r.length>4&&e.measureText(r+`…`).width>n;)r=r.slice(0,-1);return r.trimEnd()+`…`}function f8(e,t,n,r,i,a){let o=Math.min(a,r/2,i/2);e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+r,n,t+r,n+i,o),e.arcTo(t+r,n+i,t,n+i,o),e.arcTo(t,n+i,t,n,o),e.arcTo(t,n,t+r,n,o),e.closePath()}function p8(){return/^(localhost|127\.|\[::1\])/.test(location.hostname)}function m8(){let e=Q();if(typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches)return e.shareMsgDraftTouch;let t=navigator.userAgentData?.platform||navigator.platform||navigator.userAgent;return/(Mac|iPhone|iPad|iPod)/i.test(t)?e.shareMsgDraftMac:e.shareMsgDraftWin}function h8(e,t,n){let r=Q();if(n?.includeTruth!==!1&&t!==void 0)return r.shareCaptionGps(u8(t),E6());let i=_v(e.nearestCity.name,e.nearestCity.country);return r.shareCaptionPlace(ab(eb(l8(e))).toLocaleString(`en-US`),E6(),i)}function g8(e,t,n,r,i,a){let o=document.createElement(`canvas`);o.width=o8,o.height=s8;let s=o.getContext(`2d`);if(!s)return o;let c=cv();s.fillStyle=`#111418`,s.fillRect(0,0,o8,s8);let l=a?.includeTruth!==!1,u=t.radiusKm>1500?3.3:t.radiusKm>600?2.75:2.45,d=e.snapshot(t.center,u,{includeTruth:l});s.imageSmoothingQuality=`high`,s.drawImage(d,0,0,s8,s8);let f=`${cb(t.center.lat)}  ${lb(t.center.lon)}`;s.font=`500 13px ${c8}`,f8(s,18,584,s.measureText(f).width+20,28,2),s.fillStyle=`rgba(17, 20, 24, 0.8)`,s.fill(),s.strokeStyle=`#383e47`,s.lineWidth=1,s.stroke(),s.fillStyle=`#abb3bf`,s.textBaseline=`middle`,s.fillText(f,28,598),s.fillStyle=`#1c2127`,s.fillRect(s8,0,570,s8),s.fillStyle=`#404854`,s.fillRect(s8,0,1,s8),s.textBaseline=`alphabetic`,s.fillStyle=`#f6f7f9`,s.font=`600 15px ${c}`,s.fillText(`ROUGHLY HERE`,674,64);let p=Q(),m=p.shareCardPill;s.font=`600 12px ${c}`,f8(s,674,82,s.measureText(m).width+22,28,2),s.fillStyle=`rgba(45, 114, 210, 0.16)`,s.fill(),s.strokeStyle=`rgba(138, 187, 255, 0.35)`,s.lineWidth=1,s.stroke(),s.fillStyle=`#8abbff`,s.textBaseline=`middle`,s.fillText(m,685,96),s.textBaseline=`alphabetic`,s.fillStyle=`#abb3bf`,s.font=`400 22px ${c}`,s.fillText(d8(s,p.shareCardLead,486),674,186),s.fillStyle=`#f6f7f9`,s.font=`600 88px ${c}`;let h=ab(eb(l8(t))).toLocaleString(`en-US`);s.fillText(h,674,278);let g=s.measureText(h).width;s.fillStyle=`#abb3bf`,s.font=`500 34px ${c}`,s.fillText(E6(),674+g+12,278),s.fillStyle=`#f6f7f9`,s.font=`600 36px ${c}`,s.fillText(d8(s,p.shareCardOf(t.nearestCity.name),486),674,330);let _=mv(t.nearestCity.country);_&&_.trim().toLowerCase()!==t.nearestCity.name.trim().toLowerCase()&&(s.fillStyle=`#abb3bf`,s.font=`400 22px ${c}`,s.fillText(d8(s,_,486),674,364));let v=l&&r!==void 0,y=!v&&!!i?.ruledOut,b=v||y;if(v&&r!==void 0)f8(s,674,392,486,50,2),s.fillStyle=`rgba(114, 202, 155, 0.1)`,s.fill(),s.fillStyle=`#72ca9b`,s.fillRect(674,392,3,50),s.font=`600 18px ${c}`,s.textBaseline=`middle`,s.fillText(d8(s,p.shareCardGps(u8(r),E6()),460),688,417),s.textBaseline=`alphabetic`;else if(y&&i){f8(s,674,392,486,50,2),s.fillStyle=`rgba(250, 153, 156, 0.1)`,s.fill(),s.fillStyle=`#fa999c`,s.fillRect(674,392,3,50),s.font=`600 17px ${c}`,s.textBaseline=`middle`;let e=p.shareCardVpn(i.claim.name,ab(eb(i.excessKm)).toLocaleString(`en-US`),E6());s.fillText(d8(s,e,460),688,417),s.textBaseline=`alphabetic`}s.fillStyle=`#8f99a8`,s.font=`400 17px ${c}`;let x=[p.shareCardServers(n)];return t.overheadMs!==void 0&&x.push(p.shareCardOverhead(Math.round(t.overheadMs))),x.forEach((e,t)=>{s.fillText(d8(s,e,486),674,(b?480:432)+t*26)}),s.fillStyle=`#8abbff`,s.font=`500 18px ${c}`,s.fillText(d8(s,p8()?`https://roughlyhere.com`.replace(/^https?:\/\//i,``).replace(/\/+$/,``)||`roughlyhere.com`:location.host+location.pathname.replace(/\/+$/,``),486),674,568),s.fillStyle=`#8f99a8`,s.font=`400 15px ${c}`,s.fillText(d8(s,p.shareCardBuiltBy(a8.author,a8.x||void 0),486),674,594),o}function _8(e){let t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`roughly-here.png`,n.click(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}async function v8(e,t,n,r,i,a,o,s){let c=h8(t,i,o),l=p8()?`https://roughlyhere.com`.replace(/\/+$/,``):(location.origin+`/roughly-here/`).replace(/\/+$/,``),u=l?`${c} ${l}`:c,d=Q();if(r===`copy-text`)try{return await navigator.clipboard.writeText(u),{text:d.shareMsgCopiedCaption}}catch{return{text:d.shareMsgCopyCaptionErr,error:!0}}let f=s??g8(e,t,n,i,a,o),p=new Promise((e,t)=>f.toBlob(n=>n?e(n):t(Error(`no image`)),`image/png`));if(p.catch(()=>{}),r===`save`)try{return _8(await p),{text:d.shareMsgSaved}}catch{return{text:d.shareMsgImgErr,error:!0}}if(r===`native`)try{let e=new File([await p],`roughly-here.png`,{type:`image/png`}),t=l?{files:[e],text:c,url:l}:{files:[e],text:c},n=navigator.canShare?.(t)?t:navigator.canShare?.({files:[e],text:c})?{files:[e],text:c}:{text:c,...l?{url:l}:{}};return await navigator.share(n),{text:d.shareMsgShared}}catch(e){return e instanceof DOMException&&e.name===`AbortError`?{text:d.shareMsgCancelled}:{text:d.shareMsgShareErr,error:!0}}let m=!1;try{await navigator.clipboard.write([new ClipboardItem({"image/png":p})]),m=!0}catch{}if(r===`copy`)return m?{text:d.shareMsgImgCopied}:{text:d.shareMsgImgCopyErr,error:!0};if(!m)try{_8(await p)}catch{return{text:d.shareMsgImgErr,error:!0}}let h=r===`x`?`https://x.com/intent/post?text=${encodeURIComponent(u)}${a8.x?`&via=${encodeURIComponent(a8.x)}`:``}`:`https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(u)}`,g=window.open(h,`_blank`);return g?(g.opener=null,{text:m?m8():d.shareMsgDraftSaved}):{text:m?d.shareMsgPopupCopied:d.shareMsgPopupSaved,error:!0}}var y8=5e3;function b8(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r}function x8(e,t){let n=b8(`a`,void 0,e);return n.href=t,n.target=`_blank`,n.rel=`noopener noreferrer`,n}function S8(e,...t){let n=b8(`section`);n.append(b8(`h3`,void 0,e));for(let e of t){let t=b8(`p`);t.append(...e),n.append(t)}return n}function C8(){let e=b8(`div`,`sol-units`);e.setAttribute(`role`,`group`);let t=[[`km`,`km`],[`mi`,`mi`]].map(([t,n])=>{let r=b8(`button`,`sol-units-btn`,n);return r.type=`button`,r.addEventListener(`click`,()=>tb(t)),e.append(r),[t,r]}),n=()=>{let n=Q();e.setAttribute(`aria-label`,n.unitsAria);for(let[e,r]of t)r.title=e===`km`?n.kmTitle:n.miTitle,r.setAttribute(`aria-pressed`,String(e===E6()))};return nb(n),sv(n),n(),e}function w8(){let e=document.createElement(`select`);e.className=`sol-lang`;for(let t of C0){let n=document.createElement(`option`);n.value=t.value,n.textContent=t.short,n.title=t.label,e.append(n)}let t=()=>{let t=Q();e.setAttribute(`aria-label`,t.langAria),e.value=av();let n=lv();if(e.classList.toggle(`is-suggested`,n!==null),n){let r=C0.find(e=>e.value===n);e.title=r?`${t.langAria} · ${r.label}`:t.langAria}else e.title=t.langAria};return e.addEventListener(`change`,()=>{ov(e.value),t()}),sv(t),t(),e}function T8(e){let t=`http://www.w3.org/2000/svg`,n=document.createElementNS(t,`svg`);n.setAttribute(`viewBox`,`0 0 24 24`),n.setAttribute(`class`,`sol-sound-icon`),n.setAttribute(`aria-hidden`,`true`);let r=document.createElementNS(t,`path`);return r.setAttribute(`d`,e?`M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14`:`M11 5L6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6`),r.setAttribute(`fill`,`none`),r.setAttribute(`stroke`,`currentColor`),r.setAttribute(`stroke-width`,`1.8`),r.setAttribute(`stroke-linecap`,`round`),r.setAttribute(`stroke-linejoin`,`round`),n.append(r),n}function E8(){let e=b8(`button`,`sol-sound-btn`);e.type=`button`,e.addEventListener(`click`,()=>{let e=!Eb();e8(e),e&&(t8(),i8())});let t=()=>{let t=Q(),n=Eb();e.setAttribute(`aria-pressed`,String(n)),e.setAttribute(`aria-label`,n?t.soundMute:t.soundUnmute),e.title=n?t.soundTitleOn:t.soundTitleOff,e.replaceChildren(T8(n))};return function(e){return yb.add(e),()=>yb.delete(e)}(t),sv(t),t(),e}function ex(){let e=b8(`dialog`,`sol-about`);e.setAttribute(`aria-labelledby`,`sol-about-title`);let t=b8(`button`,`sol-btn sol-btn-minimal sol-about-close`);t.type=`button`,t.addEventListener(`click`,()=>e.close());let n=!1;e.addEventListener(`pointerdown`,t=>{n=t.target===e}),e.addEventListener(`click`,t=>{let r=n&&t.target===e;n=!1,r&&e.close()});let r=b8(`div`,`sol-about-body`),i=b8(`div`,`sol-about-head`),a=b8(`h2`);a.id=`sol-about-title`,i.append(a,t);let o=b8(`div`);r.append(i,o),e.append(r),document.body.append(e);let s=b8(`button`,`sol-btn`);s.type=`button`,s.addEventListener(`click`,()=>{e.open||e.showModal()});let c=b8(`div`,`sol-about-btn`);c.append(E8(),C8(),w8(),s);let l=b8(`p`,`sol-foot`),u=b8(`span`,`sol-foot-by`),d=b8(`span`,`sol-foot-osm`);l.append(u,d);let f=()=>{let e=Q();a.textContent=e.aboutTitle,t.textContent=e.closeBtn,s.textContent=e.about;let n=a8.x&&a8.xUrl?(()=>{let t=e.followOnX(a8.x);return[t.before,x8(`@${a8.x}`,a8.xUrl),t.sep,x8(`GitHub`,a8.githubUrl),t.after]})():[e.findMoreOn.before,x8(`GitHub`,a8.githubUrl),e.findMoreOn.after],r=b8(`div`,`sol-about-byline`),i=b8(`p`);i.append(e.aboutBuiltAt.before,x8(a8.author,a8.githubUrl),e.aboutBuiltAt.mid,x8(a8.company,a8.companyUrl),e.aboutBuiltAt.after);let c=b8(`p`,`sol-about-byline-links`);if(c.append(...n),r.append(i,c),a8.repoUrl){let t=b8(`p`);t.append(x8(e.aboutSourceCode,a8.repoUrl),e.aboutMitLicense),r.append(t)}o.replaceChildren(S8(e.aboutWhatTitle,[e.aboutWhatP1],[e.aboutWhatP2]),S8(e.aboutReadingTitle,[e.aboutReadingP1],[e.aboutReadingP2],[e.aboutReadingP3]),S8(e.aboutPrivacyTitle,[e.aboutPrivacyP1],[e.aboutPrivacyP2],[e.aboutPrivacyP3,` (`,x8(`M-Lab`,`https://www.measurementlab.net/privacy/`),`)`],[e.aboutPrivacyP4]),S8(e.aboutCreditsTitle,[e.aboutCablesPrefix,x8(`OpenStreetMap`,`https://www.openstreetmap.org/copyright`),e.aboutCablesSuffix],[e.aboutCreditsData],[x8(e.aboutLicenses,`/roughly-here/notices.txt`)],...a8.inspiredBy.label&&a8.inspiredBy.url?[[e.aboutInspiredBy.before,x8(a8.inspiredBy.label,a8.inspiredBy.url),e.aboutInspiredBy.after]]:[],[b8(`span`,`sol-about-copy`,`© ${new Date().getFullYear()} ${a8.author}.`)])),u.replaceChildren(),d.replaceChildren(),l.style.display=`none`};sv(f),f();let p=!1,m=!1,h=()=>{p||(d.matches(`:hover, :focus-within`)?m=!0:(p=!0,clearTimeout(g),d.classList.add(`is-faded`)))},g=window.setTimeout(h,y8);return d.addEventListener(`pointerleave`,()=>{m&&h()}),d.addEventListener(`focusout`,e=>{m&&!d.contains(e.relatedTarget)&&h()}),{button:c,foot:l,dismissFoot:h}}function $(e,t,n,r){let i=document.createElement(e);if(t&&(i.className=t),n!==void 0&&(i.textContent=n),r)for(let[e,t]of Object.entries(r))i.setAttribute(e,t);return i}var tx={x:{path:`M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z`},linkedin:{path:`M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z`},copy:{path:`M9 9h11v11H9zM5 15H4V4h11v1`,stroke:!0},"copy-text":{path:`M4 7h16M4 12h16M4 17h10`,stroke:!0},save:{path:`M12 4v11m0 0l-4-4m4 4l4-4M5 20h14`,stroke:!0},native:{path:`M12 15V4m0 0L8 8m4-4l4 4M5 13v7h14v-7`,stroke:!0},data:{path:`M8 5l-5 7 5 7M16 5l5 7-5 7`,stroke:!0}};function nx(e,t,n=!0){let r=`http://www.w3.org/2000/svg`,i=document.createElementNS(r,`svg`);i.setAttribute(`viewBox`,`0 0 24 24`),i.setAttribute(`class`,t),i.setAttribute(`aria-hidden`,`true`);let a=document.createElementNS(r,`path`);return a.setAttribute(`d`,e),n?(a.setAttribute(`fill`,`none`),a.setAttribute(`stroke`,`currentColor`),a.setAttribute(`stroke-width`,`1.8`),a.setAttribute(`stroke-linecap`,`round`),a.setAttribute(`stroke-linejoin`,`round`)):a.setAttribute(`fill`,`currentColor`),i.append(a),i}function rx(e){let t=tx[e];return nx(t.path,`sol-share-icon`,!!t.stroke)}var ix=`roughly-here-history`,ax=1.609344;function ox(){try{return typeof localStorage>`u`?null:localStorage}catch{return null}}function sx(e){if(!e||typeof e!=`object`)return!1;let t=e;return typeof t.at==`number`&&Number.isFinite(t.at)&&typeof t.city==`string`&&typeof t.country==`string`&&typeof t.lat==`number`&&Number.isFinite(t.lat)&&typeof t.lon==`number`&&Number.isFinite(t.lon)&&typeof t.radiusKm==`number`&&Number.isFinite(t.radiusKm)&&typeof t.reachKm==`number`&&Number.isFinite(t.reachKm)&&(t.overheadMs===void 0||typeof t.overheadMs==`number`&&Number.isFinite(t.overheadMs))&&(t.truthKm===void 0||typeof t.truthKm==`number`&&Number.isFinite(t.truthKm)&&t.truthKm>=0)}var cx=null;function lx(e){let t=e.slice(-25),n=ox();if(!n)cx=t;else try{n.setItem(ix,JSON.stringify(t)),cx=null}catch{cx=t}}function ux(){if(cx!==null)return cx.slice();let e=ox();if(!e)return[];try{let t=e.getItem(ix);if(!t)return[];let n=JSON.parse(t);return Array.isArray(n)?n.filter(sx).slice(-25):[]}catch{return[]}}function dx(e){if(!Number.isFinite(e)||e<0)return ux();let t=ux();if(t.length===0)return t;let n=t[t.length-1],r=+e.toFixed(2);return n.truthKm!==void 0&&Math.abs(n.truthKm-r)<1e-6||(t[t.length-1]={...n,truthKm:r},lx(t)),t}function fx(){cx=null;let e=ox();if(e)try{e.removeItem(ix)}catch{}}function px(e){if(e===`mi`){let e=[30,60,125,250].map(e=>e*ax);return[{label:`<30`,count:0,minKm:0,maxKm:e[0]},{label:`30–60`,count:0,minKm:e[0],maxKm:e[1]},{label:`60–125`,count:0,minKm:e[1],maxKm:e[2]},{label:`125–250`,count:0,minKm:e[2],maxKm:e[3]},{label:`250+`,count:0,minKm:e[3],maxKm:1/0}]}return[{label:`<50`,count:0,minKm:0,maxKm:50},{label:`50–100`,count:0,minKm:50,maxKm:100},{label:`100–200`,count:0,minKm:100,maxKm:200},{label:`200–400`,count:0,minKm:200,maxKm:400},{label:`400+`,count:0,minKm:400,maxKm:1/0}]}function mx(e,t){let n=px(t),r=e.map(e=>e.truthKm).filter(e=>typeof e==`number`&&Number.isFinite(e)&&e>=0).sort((e,t)=>e-t);for(let e of r){let t=n.find(t=>e>=t.minKm&&e<t.maxKm)??n[n.length-1];t.count++}let i=null;if(r.length>0){let e=Math.floor(r.length/2);i=r.length%2==1?r[e]:(r[e-1]+r[e])/2}return{totalRuns:e.length,gpsRuns:r.length,medianKm:i,bestKm:r.length>0?r[0]:null,worstKm:r.length>0?r[r.length-1]:null,bins:n}}function hx(e){let t=$(`section`,`sol-history`,void 0,{hidden:``}),n=$(`div`,`sol-history-head`),r=$(`span`,`sol-history-title`),i=$(`span`,`sol-history-meta`,``),a=$(`button`,`sol-link sol-history-clear`,void 0,{type:`button`});a.addEventListener(`click`,e),n.append(r,i,a);let o=$(`div`,`sol-history-body`);t.append(n,o);let s=!1,c=[];function l(e,n){s=e,c=n;let a=e&&n.length>=1;if(t.hidden=!a,!a)return;let l=Q(),u=E6(),d=mx(n,u);if(r.textContent=l.historyTitle(d.totalRuns),t.setAttribute(`aria-label`,d.gpsRuns>=2?l.historyAria(d.gpsRuns):l.historyTitle(d.totalRuns)),d.gpsRuns>=2&&d.medianKm!==null&&d.bestKm!==null){i.textContent=l.historyMedianBest(sb(d.medianKm),sb(d.bestKm),u);let e=Math.max(1,...d.bins.map(e=>e.count)),t=$(`div`,`sol-hist-bars`,void 0,{role:`img`,"aria-label":l.historyAria(d.gpsRuns)});for(let n of d.bins){let r=$(`div`,`sol-hist-col`,void 0,{title:l.historyBinTitle(n.count,n.label,u)}),i=$(`span`,`sol-hist-count`,n.count>0?String(n.count):``),a=$(`div`,`sol-hist-track`),o=$(`div`,`sol-hist-bar`);o.style.height=n.count>0?`${Math.max(18,Math.round(n.count/e*100))}%`:`0%`,a.append(o);let s=$(`span`,`sol-hist-label`,n.label);r.append(i,a,s),t.append(r)}o.replaceChildren(t)}else{i.textContent=``;let e=$(`div`,`sol-hist-chips`);for(let t of n.slice(-5).reverse()){let n=$(`span`,`sol-hist-chip`,`${t.city} ±${ob(t.radiusKm)} ${u}`);e.append(n)}let t=$(`p`,`sol-hist-hint`,l.historyHint);o.replaceChildren(e,t)}}return{el:t,render:l,renderStaticCopy:function(){a.textContent=Q().historyClear,l(s,c)}}}function gx(e){let t=[];e.isTouch&&`share`in navigator&&t.push([`native`,!0]),t.push([`x`],[`linkedin`],[`copy`],[`copy-text`],[`save`]),new URLSearchParams(location.search).has(`debug`)&&t.push([`data`]);let n=$(`dialog`,`sol-about sol-share-dialog`);n.setAttribute(`aria-labelledby`,`sol-share-title`);let r=$(`div`,`sol-about-body`),i=$(`div`,`sol-about-head`),a=$(`h2`);a.id=`sol-share-title`;let o=$(`button`,`sol-btn sol-btn-minimal`,void 0,{type:`button`});o.addEventListener(`click`,()=>n.close()),i.append(a,o);let s=$(`div`,`sol-share-preview`),c=$(`p`,`sol-share-caption`,``),l=$(`label`,`sol-share-opt`);l.hidden=!0;let u=document.createElement(`input`);u.type=`checkbox`,u.checked=!0;let d=$(`span`);l.append(u,d);let f=$(`div`,`sol-share-actions`),p=$(`p`,`sol-share-message`,``,{role:`status`,"aria-live":`polite`}),m=[],h=[],g=null,_=!1,v=0,y=!1,b=()=>({includeTruth:u.checked}),x=()=>{let t=b();l.hidden=!e.hasTruth();let n=e.sharePreview(t);if(g=n,n)try{let e=document.createElement(`img`);e.className=`sol-share-img`,e.src=n.toDataURL(`image/png`),e.alt=Q().shareCardAria,e.width=n.width,e.height=n.height,s.replaceChildren(e)}catch{n.setAttribute(`role`,`img`),n.setAttribute(`aria-label`,Q().shareCardAria),s.replaceChildren(n)}else s.replaceChildren();c.textContent=e.shareCaption(t)};u.addEventListener(`change`,()=>{n.open&&x()});for(let[r,i]of t){let t=$(`button`,i?`sol-menu-item is-primary`:`sol-menu-item`,void 0,{type:`button`}),a=$(`span`,`sol-share-words`),o=$(`span`,`sol-menu-title`),s=$(`span`,`sol-menu-sub`);a.append(o,s),t.append(rx(r),a),h.push({action:r,titleEl:o,subEl:s}),t.addEventListener(`click`,()=>{if(_)return;let i=++v;_=!0;for(let e of m)e.disabled=!0;p.textContent=``,p.classList.remove(`is-error`),e.onShare(r,b(),g).then(e=>{i===v&&(p.textContent=e.text,p.classList.toggle(`is-error`,!!e.error))}).catch(()=>{i===v&&(p.textContent=Q().shareMsgGenericErr,p.classList.add(`is-error`))}).finally(()=>{if(i===v){_=!1;for(let e of m)e.disabled=!1;n.open&&t.focus()}})}),m.push(t),f.append(t)}r.append(i,s,c,l,f,p),n.append(r),n.addEventListener(`pointerdown`,e=>{y=e.target===n}),n.addEventListener(`click`,e=>{let t=y&&e.target===n;y=!1,t&&n.close()}),document.body.append(n);let S=()=>{g=null,s.replaceChildren()};return n.addEventListener(`close`,()=>{v++,_=!1;for(let e of m)e.disabled=!1;S()}),{open(){v++,_=!1;for(let e of m)e.disabled=!1;p.textContent=``,p.classList.remove(`is-error`),x(),n.open||n.showModal()},close(){n.open&&n.close()},isOpen:()=>n.open,refreshPreview(){n.open&&x()},clearPreview:S,renderStaticCopy:function(){let e=Q();a.textContent=e.shareTitle,o.textContent=e.closeBtn,d.textContent=e.shareIncludeTruth;for(let t of h){let n=e.shareItems[t.action];t.titleEl.textContent=n.title,t.subEl.textContent=n.sub}n.open&&x()}}}var _x=E1-115,vx={alibaba:`Alibaba Cloud`,aws:`AWS`,azure:`Azure`,binarylane:`BinaryLane`,datapacket:`Datapacket`,digitalocean:`DigitalOcean`,exoscale:`Exoscale`,hetzner:`Hetzner`,hostkey:`HOSTKEY`,huawei:`Huawei Cloud`,linode:`Akamai`,mlab:`M-Lab`,oracle:`Oracle Cloud`,ovh:`OVH`,scaleway:`Scaleway`,serverscamp:`ServersCamp`,tencent:`Tencent Cloud`,uztelecom:`Uztelecom`,vultr:`Vultr`,yandex:`Yandex Cloud`};function yx(e){if(!e.url)return``;try{return new URL(e.url).hostname}catch{return``}}var bx={"zh-Hans":{alibaba:`阿里云`,tencent:`腾讯云`,huawei:`华为云`},"zh-Hant":{alibaba:`阿里雲`,tencent:`騰訊雲`,huawei:`華為雲`}};function xx(e,t,n=!1){let r=document.createElement(`div`);r.className=`sol-tip-row`;let i=document.createElement(`span`);i.className=`sol-tip-key`,i.textContent=e;let a=document.createElement(`span`);return n&&(a.className=`sol-tip-mono`),a.textContent=t,r.append(i,a),r}function Sx(e,t){let n=Q(),r=_v(e.anchor.city,e.anchor.country),i=function(e,t){return e?e===`own`?t:bx[av()]?.[e]??vx[e]??e:``}(e.anchor.provider,n.providerSelfHosted),a=document.createElement(`div`);a.className=`sol-tip-title`,a.textContent=i?`${r} · ${i}`:r;let o=[a],s=yx(e.anchor);return s&&o.push(xx(n.tipHost,s,!0)),o.push(xx(n.tipRepliedIn,`${e.rttMs<10?e.rttMs.toFixed(1):Math.round(e.rttMs)} ms`)),o.push(xx(n.tipMaxRange,e.maxKm<_x?`≤ ${Math.round(eb(e.maxKm)).toLocaleString(`en-US`)} ${E6()}`:n.tipWholeGlobeSlow)),t&&o.push(xx(n.tipRouteStretch,t<1.15?n.tipStraightLine:n.tipDetour(t.toFixed(1)))),o}var Cx=`(max-width: 720px)`;function wx(e,t){let n=typeof matchMedia==`function`&&matchMedia(Cx).matches,r=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches,i=$(`div`,`sol-hud`);e.appendChild(i);let a=$(`header`,`sol-header`),o=$(`div`,`sol-brand`),s=ex();o.append($(`h1`,`sol-wordmark`,`光速定位`),s.button);let c=$(`p`,`sol-sub`),l=$(`span`,`sol-badge`,``);a.append(o,c,l);let u=$(`section`,`sol-panel sol-log`);n&&u.classList.add(`is-collapsed`);let d=$(`div`,`sol-log-head`),f=$(`button`,`sol-log-toggle`,void 0,{type:`button`,"aria-expanded":String(!n)}),p=$(`span`,`sol-label`),m=$(`span`,`sol-log-summary`,``),h=$(`span`,`sol-chevron`,``,{"aria-hidden":`true`});f.append(p,m,h);let g=$(`span`,`sol-status`,``,{role:`status`,"aria-live":`polite`});d.append(f,g);let _=$(`div`,`sol-progress`),v=$(`span`,`sol-progress-count`),y=$(`div`,`sol-progress-track`),b=$(`div`,`sol-progress-fill`);y.append(b),_.append(v,y);let x=$(`div`,`sol-tightest`),S=$(`span`,`sol-label`),C=$(`span`,`sol-tightest-city`,`—`),w=$(`span`,`sol-tightest-km`,``);x.append(S,C,w);let T=$(`div`,`sol-log-cols`),E=$(`span`),D=$(`span`),O=$(`span`);T.append(E,D,O);let k=new Map,A=null,j=$(`ol`,`sol-log-list`),M=$(`li`,`sol-log-empty`);j.append(M),u.append(d,_,x,T,j),f.addEventListener(`click`,()=>{let e=u.classList.toggle(`is-collapsed`);f.setAttribute(`aria-expanded`,String(!e)),nn()});let N=$(`div`,`sol-left`);N.append(a,u);let P=$(`main`,`sol-dock`),F=$(`section`,`sol-panel sol-result is-waiting`),I=!1,L=$(`div`,`sol-result-bar`),R=$(`button`,`sol-result-toggle`,void 0,{type:`button`,"aria-expanded":`true`}),z=$(`span`,`sol-result-handle`,``,{"aria-hidden":`true`}),ee=$(`span`,`sol-result-mini`,``),te=$(`span`,`sol-result-chevron`,``,{"aria-hidden":`true`});R.append(z,ee,te);let B=$(`button`,`sol-btn sol-btn-primary sol-result-mini-share`,void 0,{type:`button`,hidden:``}),ne=$(`span`,`sol-result-lead`);L.append(ne,R,B);let V=$(`div`,`sol-result-waiting`),re=$(`h2`,`sol-result-waiting-title`),ie=$(`p`,`sol-result-waiting-sub`),H=$(`div`,`sol-start-row`),ae=$(`button`,`sol-btn sol-btn-primary sol-start`,void 0,{type:`button`}),oe=$(`span`,`sol-start-meta`);ae.addEventListener(`click`,()=>{I=!1,tr(),t8(),s.dismissFoot(),t.onRun()}),H.append(ae,oe),V.append(re,ie,H);let se=$(`div`,`sol-result-hero`),ce=$(`div`,`sol-result-num`),le=$(`span`,`sol-result-radius`,`—`),ue=$(`span`,`sol-result-unit`,E6());ce.append(le,ue);let de=$(`div`,`sol-result-text`),fe=$(`span`,`sol-result-place`),pe=document.createTextNode(``),me=$(`b`,`sol-result-city`),he=$(`span`,`sol-result-country`),ge=document.createTextNode(``);fe.append(pe,me,he,ge),de.append(fe);let _e=$(`p`,`sol-result-breakdown`,``);se.append(ce,de,_e);let ve=$(`dl`,`sol-stats`),ye=$(`span`,void 0,`—`),be=$(`span`,void 0,``),xe=$(`span`,void 0,`—`),Se=e=>{let t=$(`div`,`sol-stat`),n=$(`dt`,`sol-label`),r=$(`dd`);return r.append(...e),t.append(n,r),{wrap:t,dt:n}},Ce=$(`button`,`sol-link sol-gps-btn`,void 0,{type:`button`});Ce.addEventListener(`click`,()=>t.onCheckLocation());let we=$(`span`,`sol-truth-value`,void 0,{"aria-live":`polite`}),Te=Se([ye,` `,be]),Ee=Se([xe]),U=Se([we,Ce]);U.wrap.classList.add(`sol-stat-truth`),ve.append(Te.wrap,Ee.wrap,U.wrap);let et=$(`p`,`sol-exit-note`,``,{role:`note`,hidden:``}),tt=$(`div`,`sol-vpn`,void 0,{role:`status`,"aria-live":`polite`,hidden:``}),nt=$(`span`,`sol-vpn-tag`),W=$(`p`,`sol-vpn-text`);tt.append(nt,W);let rt=hx(()=>t.onClearHistory()),it=$(`div`,`sol-result-foot`),at=$(`div`,`sol-legend`),ot=$(`div`,`sol-legend-ramp`),st=$(`span`,`sol-legend-end`),ct=$(`span`,`sol-legend-end`),lt=$(`span`,`sol-legend-what`),ut=$(`span`,`sol-legend-ring-wrap`),dt=$(`span`,`sol-legend-ring-label`);ut.append($(`span`,`sol-legend-ring`,``,{"aria-hidden":`true`}),dt),ot.append(st,$(`span`,`sol-legend-bar`,``,{"aria-hidden":`true`}),ct,lt);let ft=$(`label`,`sol-accum`),pt=document.createElement(`input`);pt.type=`checkbox`,pt.className=`sol-accum-check`,pt.checked=!1;let mt=$(`span`,`sol-accum-text`);ft.append(pt,mt),pt.addEventListener(`change`,()=>{t.onToggleAccumulate(pt.checked)}),at.append(ot,ut,ft);let ht=$(`div`,`sol-buttons`),gt=$(`button`,`sol-btn sol-btn-primary`,void 0,{type:`button`,disabled:``});gt.setAttribute(`aria-haspopup`,`dialog`);let _t=gx({isTouch:r,hasTruth:()=>typeof xn==`object`&&!!xn,sharePreview:t.sharePreview,shareCaption:t.shareCaption,onShare:t.onShare});gt.addEventListener(`click`,()=>_t.open()),B.addEventListener(`click`,()=>{gt.click()}),R.addEventListener(`click`,()=>{I=!I,tr()});let vt=$(`button`,`sol-btn`,void 0,{type:`button`}),yt=$(`button`,`sol-btn sol-btn-minimal`,void 0,{type:`button`});vt.addEventListener(`click`,()=>{I=!1,tr(),t8(),s.dismissFoot(),t.onRun()}),yt.addEventListener(`click`,()=>t.onReset()),ht.append(gt,vt,yt),it.append(at,ht);let bt=$(`div`,`sol-result-byline`);F.append(L,V,se,ve,et,tt,rt.el,it,bt),P.append(F);let G=$(`div`,`sol-globe-controls`,void 0,{role:`group`}),K=$(`button`,`sol-globe-btn`,void 0,{type:`button`});K.append(nx(`M12 5v14M5 12h14`,`sol-ctrl-icon`)),K.addEventListener(`click`,()=>{s.dismissFoot(),t.onZoom(`in`)});let xt=$(`button`,`sol-globe-btn`,void 0,{type:`button`});xt.append(nx(`M5 12h14`,`sol-ctrl-icon`)),xt.addEventListener(`click`,()=>{s.dismissFoot(),t.onZoom(`out`)});let St=$(`button`,`sol-globe-btn`,void 0,{type:`button`,hidden:``});St.append(nx(`M12 2v4M12 18v4M2 12h4M18 12h4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z`,`sol-ctrl-icon`)),St.addEventListener(`click`,()=>t.onRecenter());let Ct=$(`button`,`sol-globe-btn`,void 0,{type:`button`});Ct.append(nx(`M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z`,`sol-ctrl-icon`)),G.append(K,xt,St,Ct);let wt=$(`div`,`sol-sr-only`,``,{role:`status`,"aria-live":`polite`});i.append(N,P,G,s.foot,wt);let Tt=$(`div`,`sol-hint`),Et=$(`button`,`sol-btn sol-restore-hud`,void 0,{type:`button`,hidden:``});e.append(Tt,Et);let en=0;function tn(){if(en=0,!t.onViewportOffset)return;if(window.innerWidth>720||window.innerHeight<=window.innerWidth||i.classList.contains(`is-hidden`)){t.onViewportOffset(0);return}let e=F.getBoundingClientRect().height,n=a.getBoundingClientRect().height+(!i.classList.contains(`is-idle`)&&u.classList.contains(`is-collapsed`)?u.getBoundingClientRect().height+10:0),r=Math.max(0,Math.min(.18,(e-n)/2/Math.max(1,window.innerHeight)));t.onViewportOffset(r)}function nn(){t.onViewportOffset&&!en&&(en=requestAnimationFrame(tn))}if(t.onViewportOffset){if(typeof ResizeObserver<`u`){let e=new ResizeObserver(nn);e.observe(F),e.observe(a),e.observe(u)}window.addEventListener(`resize`,nn)}let rn=0;function an(e){let t=i.classList.toggle(`is-hidden`,e);Et.hidden=!t,clearTimeout(rn);let n=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches;Tt.classList.toggle(`is-shown`,t&&!n),t&&!n&&(rn=window.setTimeout(()=>Tt.classList.remove(`is-shown`),1600)),nn()}Ct.addEventListener(`click`,()=>{an(!0),Et.focus()}),Et.addEventListener(`click`,()=>{an(!1),Ct.focus()}),window.addEventListener(`keydown`,e=>{if(e.key!==`h`&&e.key!==`H`||e.ctrlKey||e.metaKey||e.altKey||e.repeat||document.querySelector(`dialog[open]`))return;let t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;let n=i.contains(document.activeElement),r=document.activeElement===Et;an(),i.classList.contains(`is-hidden`)&&n?Et.focus():!i.classList.contains(`is-hidden`)&&r&&Ct.focus()});let on=ub(le,ob),sn=ub(ye,cb),cn=ub(be,lb),ln=0,un=0,dn=1/0,q=null,fn=!1,J=!1,pn=!1,mn=``,Y=null,hn=``,gn=0,_n=new Map,vn=null,yn=null,bn=null,xn=null,Sn=[],Cn=!1,wn=0,Tn=!1;j.addEventListener(`pointerenter`,()=>Tn=!0),j.addEventListener(`pointerleave`,()=>Tn=!1);function En(){let e=Q(),t=gn>0,n=t?e.cooldownSuffix(gn):``;ae.disabled=t,vt.disabled=t,ae.textContent=(Y?e.tryAgainBtn:e.startBtn)+n,vt.textContent=e.runAgainBtn+n}function er(){if(_n.size===0){m.textContent=un>0?`0/${un}`:``;return}let e=un>0?`${ln}/${un}`:`${ln}`;if(vn){let t=vn.maxKm>=_x?Q().wholeGlobeShort:`≤ ${sb(vn.maxKm)} ${E6()}`;m.textContent=`${e} · ${vn.anchor.city} ${t}`}else m.textContent=e}function tr(){(!fn||pn||Y)&&(I=!1),F.classList.toggle(`is-collapsed`,I),R.setAttribute(`aria-expanded`,String(!I)),ee.textContent=yn?`${ob(l8(yn))} ${E6()} · ${yn.nearestCity.name}`:``,I&&ee.textContent?R.removeAttribute(`aria-label`):R.setAttribute(`aria-label`,Q().resultAria),B.hidden=!I||gt.disabled,nn()}function nr(){let e=Q(),t=!!Y,n=pn&&!fn&&!t,r=!pn&&!J&&!t;i.classList.toggle(`is-idle`,n),F.classList.toggle(`is-waiting`,!fn||t),F.classList.toggle(`is-idle`,n),F.classList.toggle(`is-error`,t),F.classList.toggle(`is-final`,fn&&J&&!t),F.classList.toggle(`is-interim`,fn&&!J&&!t),t?(re.textContent=Y,ie.textContent=hn||e.failedFallbackDetail,oe.hidden=!0):n?(re.textContent=e.idleTitle,ie.textContent=e.idleSub,oe.hidden=!1):(re.textContent=mn||e.measuringTitle,ie.textContent=e.measuringSub,oe.hidden=!0),vt.hidden=r,yt.textContent=r?e.cancelBtn:e.resetBtn,rr(yn),ir(),En(),tr()}function rr(e){let t=J&&!Y&&e?.overheadMs!==void 0&&e.overheadMs>=30;if(et.hidden=!t,!t||e?.overheadMs===void 0)return;let n=Math.min(E1,Math.max(0,(e.overheadMs-12)/2*e0));et.textContent=Q().exitDelayNote(Math.round(e.overheadMs),ob(n),E6())}function ir(){rt.render(J&&!Y,Sn)}function ar(){let e=Q();if(un<=0&&ln===0)v.textContent=e.waitingReplies,b.style.transform=`scaleX(0)`,u.classList.remove(`is-complete`);else{let t=Math.max(un,ln);v.replaceChildren(e.repliedOf(ln,t)),b.style.transform=`scaleX(${t>0?Math.min(1,ln/t):0})`,u.classList.toggle(`is-complete`,J||un>0&&ln>=un)}er()}function or(e,t){var n;e.querySelector(`.sol-ping-rtt`)?.replaceChildren((n=t.rttMs)<10?n.toFixed(1):ib(n),$(`small`,void 0,` ms`));let r=e.querySelector(`.sol-ping-km`);t.maxKm>=_x?r?.replaceChildren($(`span`,`sol-ping-whole`,Q().wholeGlobe)):r?.replaceChildren(`≤ `,sb(t.maxKm),$(`small`,void 0,` ${E6()}`));let i=Math.max(.03,Math.min(1,1-t.maxKm/E1)),a=e.querySelector(`.sol-ping-fill`);a&&(a.style.clipPath=`inset(0 ${((1-i)*100).toFixed(2)}% 0 0)`)}function sr(){if(_n.size===0)return;let e=[..._n.values()].sort((e,t)=>e.rttMs-t.rttMs).map(e=>e.anchor.id),t=document.createDocumentFragment();for(let n of e){let e=k.get(n);e&&t.append(e)}j.append(t)}function cr(e){if(!e){pe.textContent=``,me.textContent=``,he.textContent=``,ge.textContent=``;return}let t=gv(e.nearestCity.name,e.nearestCity.country),n=Q().heroPlaceParts(!!t);pe.textContent=n.before,me.textContent=e.nearestCity.name,he.textContent=t,ge.textContent=n.after}function lr(e){if(!e){_e.replaceChildren();return}let t=Q(),n=$(`span`,`sol-breakdown-item`);if(e.nearestCityKm>15){let r=function(e){return w0[rv].dirs[e]??e}(s0(e.nearestCity,e.center)),i=t.pinFarParts(sb(e.nearestCityKm),E6(),r,e.nearestCity.name);n.append(i.before,$(`b`,`sol-breakdown-val`,i.val),i.after)}else{let r=t.pinNearParts(e.nearestCity.name);n.append(r.before,$(`b`,`sol-breakdown-val`,r.val),r.after)}let r=$(`span`,`sol-breakdown-item`);r.append($(`b`,`sol-breakdown-val`,`±${ob(e.radiusKm)} ${E6()}`),t.likelyRadiusLabel),_e.replaceChildren(n,$(`span`,`sol-breakdown-sep`,`·`,{"aria-hidden":`true`}),r)}function ur(e,t){e.maxKm<dn&&(dn=e.maxKm,q?.classList.remove(`is-tightest`),q=t,t.classList.add(`is-tightest`),C.textContent=e.anchor.city,vn=e,w.textContent=e.maxKm>=_x?Q().wholeGlobe:`≤ ${sb(e.maxKm)} ${E6()}`,er())}function dr(e,n){let r=$(`li`,n?`sol-ping is-new`:`sol-ping`),i=_v(e.anchor.city,e.anchor.country),a=yx(e.anchor),o=$(`button`,`sol-ping-btn`,void 0,{type:`button`,title:a?`${Q().flyToTitle(i)} · ${a}`:Q().flyToTitle(i)}),s=$(`span`,`sol-ping-name`),c=$(`span`,`sol-ping-city`,e.anchor.city);s.append(c),a&&s.append($(`span`,`sol-ping-host`,a));let l=$(`span`,`sol-ping-rtt`),d=$(`span`,`sol-ping-km`),p=$(`span`,`sol-ping-bar`,``,{"aria-hidden":`true`}),m=$(`span`,`sol-ping-fill`);if(p.append(m),o.append(s,l,d,p),r.append(o),_n.set(e.anchor.id,e),k.set(e.anchor.id,r),or(r,e),n){let e=m.style.clipPath;m.style.clipPath=`inset(0 100% 0 0)`,requestAnimationFrame(()=>{m.style.clipPath=e})}return o.addEventListener(`pointerenter`,()=>t.onHoverServer(e.anchor.id)),o.addEventListener(`pointerleave`,()=>t.onHoverServer(null)),o.addEventListener(`focus`,()=>t.onHoverServer(e.anchor.id)),o.addEventListener(`blur`,()=>t.onHoverServer(null)),o.addEventListener(`click`,()=>{t.onSelectServer(e.anchor.id),typeof matchMedia==`function`&&matchMedia(Cx).matches&&!u.classList.contains(`is-collapsed`)&&(u.classList.add(`is-collapsed`),f.setAttribute(`aria-expanded`,`false`),nn())}),r}let fr={setStatus(e){g.textContent=e},setTotal(e){un=Math.max(0,Math.round(e)),ar()},setStage(e){mn=e,nr()},setFinal(e){if(J=e,e&&(sr(),Tn||(j.scrollTop=0),yn)){let e=_v(yn.nearestCity.name,yn.nearestCity.country);wt.textContent=Q().srComplete(ob(l8(yn)),E6(),e)}ar(),nr()},setFailed(e,t){Y=e,hn=t??``,e&&(wt.textContent=e),nr()},setCooldown(e){gn=Math.max(0,Math.ceil(e)),En()},setRecenterVisible(e){St.hidden=!e},addPing(e,t,n){ln=Math.max(ln,t+1),un=n,M.remove();let r=dr(e,!0);j.prepend(r),window.setTimeout(()=>r.classList.remove(`is-new`),900),Tn||(j.scrollTop=0),ur(e,r),ar(),nr()},seedPings(e){if(e.length===0)return;M.remove();let t=[...e].sort((e,t)=>e.rttMs-t.rttMs),n=document.createDocumentFragment();for(let e of t){let t=dr(e,!1);n.append(t),ur(e,t)}j.append(n),er()},updatePing(e,t,n){typeof t==`number`&&(ln=Math.max(ln,t+1)),typeof n==`number`&&(un=n);let r=k.get(e.anchor.id);r&&(_n.set(e.anchor.id,e),or(r,e),ur(e,r)),typeof t==`number`||typeof n==`number`?ar():er()},setProgress(e,t){ln=Math.max(ln,e),un=Math.max(0,Math.round(t)),ar()},setEstimate(e){yn=e,fn=e!==null,e?(xe.textContent=e.overheadMs===void 0?`—`:`${Math.round(e.overheadMs)} ms`,on.set(l8(e)),sn.set(e.center.lat),cn.set(e.center.lon),cr(e),lr(e),nr()):(on.clear(`—`),sn.clear(`—`),cn.clear(``),xe.textContent=`—`,cr(null),lr(null),nr())},setVpn(e){if(bn=e,!e){tt.hidden=!0,tt.classList.remove(`is-ruled-out`,`is-plausible`);return}let t=Q();tt.hidden=!1,tt.classList.toggle(`is-ruled-out`,e.ruledOut),tt.classList.toggle(`is-plausible`,!e.ruledOut),W.replaceChildren();let n=$(`b`,void 0,e.claim.name);if(e.ruledOut){let r=t.vpnRuledOutParts(ob(e.excessKm),E6());nt.textContent=t.vpnRuledOutTag,W.append(r.before,n,r.mid,$(`b`,`sol-vpn-excess`,r.val),r.after)}else{let e=t.vpnPlausibleParts();nt.textContent=t.vpnPlausibleTag,W.append(e.before,n,e.after)}},highlightServer(e){A?.classList.remove(`is-focus`),A=e?k.get(e)??null:null,A?.classList.add(`is-focus`),A?.scrollIntoView({block:`nearest`})},setTruth(e){pr(e),_t.refreshPreview()},setShareable(e){gt.disabled=!e,e||_t.close(),tr()},setIdle(e){pn=e,nr()},setNote(e){l.textContent=e},dismissFooter(){s.dismissFoot()},setHistory(e){Sn=e,ir()},setAccumulate(e,t){Cn=e,wn=t,pt.checked=e,mt.textContent=e&&t>=2?Q().accumulateRunsCount(t):Q().accumulateRuns},reset(){ln=0,un=0,J=!1,mn=``,Y=null,hn=``,dn=1/0,q=null,vn=null,_n.clear(),j.replaceChildren(M),k.clear(),A=null,C.textContent=`—`,w.textContent=``,_t.clearPreview(),I=!1,wt.textContent=``,St.hidden=!0,ar(),fr.setEstimate(null),fr.setVpn(null),fr.setShareable(!1)}};function pr(e){xn=e;let t=Q(),n=e===`denied`||e===`timeout`||e===`unavailable`,r=e!==null&&!n;r&&document.activeElement===Ce&&(gt.disabled?vt.focus():gt.focus()),Ce.hidden=r,Ce.textContent=n?t.tryAgainBtn:t.compareGps;let i=typeof e==`object`&&!!e;if(we.classList.toggle(`is-known`,i),e===null)we.textContent=``;else if(e===`asking`)we.textContent=t.gpsAsking;else if(e===`denied`)we.textContent=t.gpsDenied;else if(e===`timeout`)we.textContent=t.gpsTimeout;else if(e===`unavailable`)we.textContent=t.gpsUnavailable;else{let n=eb(e.km),r=n<10?n.toFixed(1):ib(n),i=e.accuracyKm>=5?t.gpsDeviceAcc(sb(e.accuracyKm),E6()):``,a=yn&&e.km<=yn.radiusKm?t.gpsInsideLikely:``,o=$(`span`,`sol-truth-dot`,``,{"aria-hidden":`true`});we.replaceChildren(o,t.gpsPinOff(r,E6(),a,i))}}function mr(){let e=Q();c.textContent=e.subtitle,u.setAttribute(`aria-label`,e.serversAria),f.setAttribute(`aria-label`,e.serversToggleAria),p.textContent=e.serversLabel,S.textContent=e.closestLabel,E.textContent=e.colServer,D.textContent=e.colPing,O.textContent=e.colMaxRange,j.setAttribute(`aria-label`,e.serversListAria),M.textContent=e.noRepliesYet,F.setAttribute(`aria-label`,e.resultAria),B.textContent=e.shareBtn,oe.textContent=e.startMeta,ne.textContent=e.heroLead,ne.title=e.heroLeadTitle,Te.dt.textContent=e.statPin,Ee.dt.textContent=e.statDelay,Ee.wrap.title=e.statDelayTitle,U.dt.textContent=e.statAccuracy,Ce.title=e.compareGpsTitle,rt.renderStaticCopy(),rr(yn),ir(),at.setAttribute(`aria-label`,e.legendLikelihood),st.textContent=e.legendLow,ct.textContent=e.legendHigh,lt.textContent=e.legendLikelihood,dt.textContent=e.legendHardLimit,ft.title=e.accumulateTitle,mt.textContent=Cn&&wn>=2?e.accumulateRunsCount(wn):e.accumulateRuns,gt.textContent=e.shareBtn,G.setAttribute(`aria-label`,e.globeControlsAria),K.setAttribute(`aria-label`,e.zoomIn),K.title=e.zoomIn,xt.setAttribute(`aria-label`,e.zoomOut),xt.title=e.zoomOut,St.setAttribute(`aria-label`,e.recenter),St.title=e.recenter,Ct.setAttribute(`aria-label`,e.hideInterface),Ct.title=e.hideInterface,Tt.textContent=e.hideHudHint,Et.textContent=r?e.showHudBtn.replace(/\s*[(（]H[)）]$/,``):e.showHudBtn,bt.replaceChildren(),bt.style.display=`none`;for(let t of _n.values()){let n=k.get(t.anchor.id);if(n){or(n,t);let r=_v(t.anchor.city,t.anchor.country),i=yx(t.anchor);n.querySelector(`.sol-ping-btn`)?.setAttribute(`title`,i?`${e.flyToTitle(r)} · ${i}`:e.flyToTitle(r))}}vn&&(w.textContent=vn.maxKm>=_x?e.wholeGlobe:`≤ ${sb(vn.maxKm)} ${E6()}`),cr(yn),lr(yn),fr.setVpn(bn),pr(xn),ar(),nr(),_t.renderStaticCopy()}return nb(()=>{ue.textContent=E6();for(let e of _n.values()){let t=k.get(e.anchor.id);t&&or(t,e)}vn&&(w.textContent=vn.maxKm>=_x?Q().wholeGlobe:`≤ ${sb(vn.maxKm)} ${E6()}`),er(),yn&&(on.clear(`—`),on.set(l8(yn)),lr(yn)),fr.setVpn(bn),pr(xn),rr(yn),ir(),tr(),_t.refreshPreview()}),sv(mr),mr(),fr}var Tx=JSON.parse(`[{"id":"aws-us-east-1","provider":"aws","city":"Ashburn","country":"United States","lat":39.04,"lon":-77.49,"url":"https://dynamodb.us-east-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-us-east-2","provider":"aws","city":"Columbus","country":"United States","lat":39.96,"lon":-83,"url":"https://dynamodb.us-east-2.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-us-west-1","provider":"aws","city":"San Jose","country":"United States","lat":37.34,"lon":-121.89,"url":"https://dynamodb.us-west-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-us-west-2","provider":"aws","city":"Boardman","country":"United States","lat":45.84,"lon":-119.7,"url":"https://dynamodb.us-west-2.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ca-central-1","provider":"aws","city":"Montreal","country":"Canada","lat":45.5,"lon":-73.57,"url":"https://dynamodb.ca-central-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ca-west-1","provider":"aws","city":"Calgary","country":"Canada","lat":51.05,"lon":-114.07,"url":"https://dynamodb.ca-west-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-mx-central-1","provider":"aws","city":"Queretaro","country":"Mexico","lat":20.59,"lon":-100.39,"url":"https://dynamodb.mx-central-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-sa-east-1","provider":"aws","city":"Sao Paulo","country":"Brazil","lat":-23.55,"lon":-46.63,"url":"https://dynamodb.sa-east-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-eu-west-1","provider":"aws","city":"Dublin","country":"Ireland","lat":53.35,"lon":-6.26,"url":"https://dynamodb.eu-west-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-eu-west-2","provider":"aws","city":"London","country":"United Kingdom","lat":51.51,"lon":-0.13,"url":"https://dynamodb.eu-west-2.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-eu-west-3","provider":"aws","city":"Paris","country":"France","lat":48.86,"lon":2.35,"url":"https://dynamodb.eu-west-3.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-eu-central-1","provider":"aws","city":"Frankfurt","country":"Germany","lat":50.11,"lon":8.68,"url":"https://dynamodb.eu-central-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-eu-central-2","provider":"aws","city":"Zurich","country":"Switzerland","lat":47.37,"lon":8.54,"url":"https://dynamodb.eu-central-2.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-eu-north-1","provider":"aws","city":"Stockholm","country":"Sweden","lat":59.33,"lon":18.07,"url":"https://dynamodb.eu-north-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-eu-south-1","provider":"aws","city":"Milan","country":"Italy","lat":45.46,"lon":9.19,"url":"https://dynamodb.eu-south-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-eu-south-2","provider":"aws","city":"Zaragoza","country":"Spain","lat":41.65,"lon":-0.89,"url":"https://dynamodb.eu-south-2.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-il-central-1","provider":"aws","city":"Tel Aviv","country":"Israel","lat":32.08,"lon":34.78,"url":"https://dynamodb.il-central-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-me-central-1","provider":"aws","city":"Dubai","country":"United Arab Emirates","lat":25.2,"lon":55.27,"url":"https://dynamodb.me-central-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-af-south-1","provider":"aws","city":"Cape Town","country":"South Africa","lat":-33.92,"lon":18.42,"url":"https://dynamodb.af-south-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-south-1","provider":"aws","city":"Mumbai","country":"India","lat":19.08,"lon":72.88,"url":"https://dynamodb.ap-south-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-south-2","provider":"aws","city":"Hyderabad","country":"India","lat":17.39,"lon":78.49,"url":"https://dynamodb.ap-south-2.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-southeast-1","provider":"aws","city":"Singapore","country":"Singapore","lat":1.35,"lon":103.82,"url":"https://dynamodb.ap-southeast-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-southeast-2","provider":"aws","city":"Sydney","country":"Australia","lat":-33.87,"lon":151.21,"url":"https://dynamodb.ap-southeast-2.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-southeast-3","provider":"aws","city":"Jakarta","country":"Indonesia","lat":-6.21,"lon":106.85,"url":"https://dynamodb.ap-southeast-3.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-southeast-4","provider":"aws","city":"Melbourne","country":"Australia","lat":-37.81,"lon":144.96,"url":"https://dynamodb.ap-southeast-4.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-southeast-5","provider":"aws","city":"Kuala Lumpur","country":"Malaysia","lat":3.14,"lon":101.69,"url":"https://dynamodb.ap-southeast-5.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-southeast-7","provider":"aws","city":"Bangkok","country":"Thailand","lat":13.76,"lon":100.5,"url":"https://dynamodb.ap-southeast-7.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-east-1","provider":"aws","city":"Hong Kong","country":"Hong Kong","lat":22.32,"lon":114.17,"url":"https://dynamodb.ap-east-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-east-2","provider":"aws","city":"Taipei","country":"Taiwan","lat":25.03,"lon":121.57,"url":"https://dynamodb.ap-east-2.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-northeast-1","provider":"aws","city":"Tokyo","country":"Japan","lat":35.68,"lon":139.69,"url":"https://dynamodb.ap-northeast-1.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-northeast-2","provider":"aws","city":"Seoul","country":"South Korea","lat":37.57,"lon":126.98,"url":"https://dynamodb.ap-northeast-2.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-northeast-3","provider":"aws","city":"Osaka","country":"Japan","lat":34.69,"lon":135.5,"url":"https://dynamodb.ap-northeast-3.amazonaws.com/ping","uncertaintyKm":100},{"id":"aws-ap-southeast-6","provider":"aws","city":"Auckland","country":"New Zealand","lat":-36.85,"lon":174.76,"url":"https://dynamodb.ap-southeast-6.amazonaws.com/ping","uncertaintyKm":100},{"id":"oci-us-ashburn-1","provider":"oracle","city":"Ashburn","country":"United States","lat":39.04,"lon":-77.49,"url":"https://objectstorage.us-ashburn-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-us-phoenix-1","provider":"oracle","city":"Phoenix","country":"United States","lat":33.45,"lon":-112.07,"url":"https://objectstorage.us-phoenix-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-us-chicago-1","provider":"oracle","city":"Chicago","country":"United States","lat":41.88,"lon":-87.63,"url":"https://objectstorage.us-chicago-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-us-sanjose-1","provider":"oracle","city":"San Jose","country":"United States","lat":37.34,"lon":-121.89,"url":"https://objectstorage.us-sanjose-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ca-toronto-1","provider":"oracle","city":"Toronto","country":"Canada","lat":43.65,"lon":-79.38,"url":"https://objectstorage.ca-toronto-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ca-montreal-1","provider":"oracle","city":"Montreal","country":"Canada","lat":45.5,"lon":-73.57,"url":"https://objectstorage.ca-montreal-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-sa-saopaulo-1","provider":"oracle","city":"Sao Paulo","country":"Brazil","lat":-23.55,"lon":-46.63,"url":"https://objectstorage.sa-saopaulo-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-sa-santiago-1","provider":"oracle","city":"Santiago","country":"Chile","lat":-33.45,"lon":-70.67,"url":"https://objectstorage.sa-santiago-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-sa-vinhedo-1","provider":"oracle","city":"Vinhedo","country":"Brazil","lat":-23.03,"lon":-46.98,"url":"https://objectstorage.sa-vinhedo-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-sa-bogota-1","provider":"oracle","city":"Bogota","country":"Colombia","lat":4.71,"lon":-74.07,"url":"https://objectstorage.sa-bogota-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-mx-queretaro-1","provider":"oracle","city":"Queretaro","country":"Mexico","lat":20.59,"lon":-100.39,"url":"https://objectstorage.mx-queretaro-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-mx-monterrey-1","provider":"oracle","city":"Monterrey","country":"Mexico","lat":25.69,"lon":-100.32,"url":"https://objectstorage.mx-monterrey-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-uk-london-1","provider":"oracle","city":"London","country":"United Kingdom","lat":51.51,"lon":-0.13,"url":"https://objectstorage.uk-london-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-uk-cardiff-1","provider":"oracle","city":"Newport","country":"United Kingdom","lat":51.59,"lon":-3,"url":"https://objectstorage.uk-cardiff-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-eu-frankfurt-1","provider":"oracle","city":"Frankfurt","country":"Germany","lat":50.11,"lon":8.68,"url":"https://objectstorage.eu-frankfurt-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-eu-amsterdam-1","provider":"oracle","city":"Amsterdam","country":"Netherlands","lat":52.37,"lon":4.9,"url":"https://objectstorage.eu-amsterdam-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-eu-zurich-1","provider":"oracle","city":"Zurich","country":"Switzerland","lat":47.37,"lon":8.54,"url":"https://objectstorage.eu-zurich-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-eu-paris-1","provider":"oracle","city":"Paris","country":"France","lat":48.86,"lon":2.35,"url":"https://objectstorage.eu-paris-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-eu-marseille-1","provider":"oracle","city":"Marseille","country":"France","lat":43.3,"lon":5.37,"url":"https://objectstorage.eu-marseille-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-eu-milan-1","provider":"oracle","city":"Milan","country":"Italy","lat":45.46,"lon":9.19,"url":"https://objectstorage.eu-milan-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-eu-madrid-1","provider":"oracle","city":"Madrid","country":"Spain","lat":40.42,"lon":-3.7,"url":"https://objectstorage.eu-madrid-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-eu-stockholm-1","provider":"oracle","city":"Stockholm","country":"Sweden","lat":59.33,"lon":18.07,"url":"https://objectstorage.eu-stockholm-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-me-jeddah-1","provider":"oracle","city":"Jeddah","country":"Saudi Arabia","lat":21.49,"lon":39.19,"url":"https://objectstorage.me-jeddah-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-me-dubai-1","provider":"oracle","city":"Dubai","country":"United Arab Emirates","lat":25.2,"lon":55.27,"url":"https://objectstorage.me-dubai-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-me-abudhabi-1","provider":"oracle","city":"Abu Dhabi","country":"United Arab Emirates","lat":24.45,"lon":54.38,"url":"https://objectstorage.me-abudhabi-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-il-jerusalem-1","provider":"oracle","city":"Jerusalem","country":"Israel","lat":31.77,"lon":35.21,"url":"https://objectstorage.il-jerusalem-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-af-johannesburg-1","provider":"oracle","city":"Johannesburg","country":"South Africa","lat":-26.2,"lon":28.05,"url":"https://objectstorage.af-johannesburg-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ap-mumbai-1","provider":"oracle","city":"Mumbai","country":"India","lat":19.08,"lon":72.88,"url":"https://objectstorage.ap-mumbai-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ap-hyderabad-1","provider":"oracle","city":"Hyderabad","country":"India","lat":17.39,"lon":78.49,"url":"https://objectstorage.ap-hyderabad-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ap-singapore-1","provider":"oracle","city":"Singapore","country":"Singapore","lat":1.35,"lon":103.82,"url":"https://objectstorage.ap-singapore-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ap-tokyo-1","provider":"oracle","city":"Tokyo","country":"Japan","lat":35.68,"lon":139.69,"url":"https://objectstorage.ap-tokyo-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ap-osaka-1","provider":"oracle","city":"Osaka","country":"Japan","lat":34.69,"lon":135.5,"url":"https://objectstorage.ap-osaka-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ap-seoul-1","provider":"oracle","city":"Seoul","country":"South Korea","lat":37.57,"lon":126.98,"url":"https://objectstorage.ap-seoul-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ap-chuncheon-1","provider":"oracle","city":"Chuncheon","country":"South Korea","lat":37.88,"lon":127.73,"url":"https://objectstorage.ap-chuncheon-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ap-sydney-1","provider":"oracle","city":"Sydney","country":"Australia","lat":-33.87,"lon":151.21,"url":"https://objectstorage.ap-sydney-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ap-melbourne-1","provider":"oracle","city":"Melbourne","country":"Australia","lat":-37.81,"lon":144.96,"url":"https://objectstorage.ap-melbourne-1.oraclecloud.com/","uncertaintyKm":80},{"id":"vultr-fra-de","provider":"vultr","city":"Frankfurt","country":"Germany","lat":50.11,"lon":8.68,"url":"https://fra-de-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-ams-nl","provider":"vultr","city":"Amsterdam","country":"Netherlands","lat":52.37,"lon":4.9,"url":"https://ams-nl-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-par-fr","provider":"vultr","city":"Paris","country":"France","lat":48.86,"lon":2.35,"url":"https://par-fr-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-lon-gb","provider":"vultr","city":"London","country":"United Kingdom","lat":51.51,"lon":-0.13,"url":"https://lon-gb-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-sgp","provider":"vultr","city":"Singapore","country":"Singapore","lat":1.35,"lon":103.82,"url":"https://sgp-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-nj-us","provider":"vultr","city":"Newark","country":"United States","lat":40.74,"lon":-74.17,"url":"https://nj-us-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-il-us","provider":"vultr","city":"Chicago","country":"United States","lat":41.88,"lon":-87.63,"url":"https://il-us-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-ga-us","provider":"vultr","city":"Atlanta","country":"United States","lat":33.75,"lon":-84.39,"url":"https://ga-us-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-fl-us","provider":"vultr","city":"Miami","country":"United States","lat":25.76,"lon":-80.19,"url":"https://fl-us-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-tx-us","provider":"vultr","city":"Dallas","country":"United States","lat":32.78,"lon":-96.8,"url":"https://tx-us-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-wa-us","provider":"vultr","city":"Seattle","country":"United States","lat":47.61,"lon":-122.33,"url":"https://wa-us-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-sjo-ca-us","provider":"vultr","city":"San Jose","country":"United States","lat":37.34,"lon":-121.89,"url":"https://sjo-ca-us-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-lax-ca-us","provider":"vultr","city":"Los Angeles","country":"United States","lat":34.05,"lon":-118.24,"url":"https://lax-ca-us-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-syd-au","provider":"vultr","city":"Sydney","country":"Australia","lat":-33.87,"lon":151.21,"url":"https://syd-au-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-mel-au","provider":"vultr","city":"Melbourne","country":"Australia","lat":-37.81,"lon":144.96,"url":"https://mel-au-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-hnd-jp","provider":"vultr","city":"Tokyo","country":"Japan","lat":35.68,"lon":139.69,"url":"https://hnd-jp-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-osk-jp","provider":"vultr","city":"Osaka","country":"Japan","lat":34.69,"lon":135.5,"url":"https://osk-jp-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-sel-kor","provider":"vultr","city":"Seoul","country":"South Korea","lat":37.57,"lon":126.98,"url":"https://sel-kor-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-tor-ca","provider":"vultr","city":"Toronto","country":"Canada","lat":43.65,"lon":-79.38,"url":"https://tor-ca-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-mex-mx","provider":"vultr","city":"Mexico City","country":"Mexico","lat":19.43,"lon":-99.13,"url":"https://mex-mx-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-sao-br","provider":"vultr","city":"Sao Paulo","country":"Brazil","lat":-23.55,"lon":-46.63,"url":"https://sao-br-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-scl-cl","provider":"vultr","city":"Santiago","country":"Chile","lat":-33.45,"lon":-70.67,"url":"https://scl-cl-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-mad-es","provider":"vultr","city":"Madrid","country":"Spain","lat":40.42,"lon":-3.7,"url":"https://mad-es-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-waw-pl","provider":"vultr","city":"Warsaw","country":"Poland","lat":52.23,"lon":21.01,"url":"https://waw-pl-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-sto-se","provider":"vultr","city":"Stockholm","country":"Sweden","lat":59.33,"lon":18.07,"url":"https://sto-se-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-jnb-za","provider":"vultr","city":"Johannesburg","country":"South Africa","lat":-26.2,"lon":28.05,"url":"https://jnb-za-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-bom-in","provider":"vultr","city":"Mumbai","country":"India","lat":19.08,"lon":72.88,"url":"https://bom-in-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-del-in","provider":"vultr","city":"Delhi","country":"India","lat":28.61,"lon":77.21,"url":"https://del-in-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-blr-in","provider":"vultr","city":"Bangalore","country":"India","lat":12.97,"lon":77.59,"url":"https://blr-in-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-tlv-il","provider":"vultr","city":"Tel Aviv","country":"Israel","lat":32.08,"lon":34.78,"url":"https://tlv-il-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-hon-hi-us","provider":"vultr","city":"Honolulu","country":"United States","lat":21.31,"lon":-157.86,"url":"https://hon-hi-us-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"vultr-man-uk","provider":"vultr","city":"Manchester","country":"United Kingdom","lat":53.48,"lon":-2.24,"url":"https://man-uk-ping.vultr.com/favicon.ico","uncertaintyKm":50},{"id":"do-nyc3","provider":"digitalocean","city":"New York","country":"United States","lat":40.71,"lon":-74.01,"url":"https://nyc3.digitaloceanspaces.com/","uncertaintyKm":100},{"id":"do-sfo2","provider":"digitalocean","city":"San Francisco","country":"United States","lat":37.77,"lon":-122.42,"url":"https://sfo2.digitaloceanspaces.com/","uncertaintyKm":100},{"id":"do-sfo3","provider":"digitalocean","city":"San Francisco","country":"United States","lat":37.77,"lon":-122.42,"url":"https://sfo3.digitaloceanspaces.com/","uncertaintyKm":100},{"id":"do-ams3","provider":"digitalocean","city":"Amsterdam","country":"Netherlands","lat":52.37,"lon":4.9,"url":"https://ams3.digitaloceanspaces.com/","uncertaintyKm":100},{"id":"do-sgp1","provider":"digitalocean","city":"Singapore","country":"Singapore","lat":1.35,"lon":103.82,"url":"https://sgp1.digitaloceanspaces.com/","uncertaintyKm":100},{"id":"do-fra1","provider":"digitalocean","city":"Frankfurt","country":"Germany","lat":50.11,"lon":8.68,"url":"https://fra1.digitaloceanspaces.com/","uncertaintyKm":100},{"id":"do-blr1","provider":"digitalocean","city":"Bangalore","country":"India","lat":12.97,"lon":77.59,"url":"https://blr1.digitaloceanspaces.com/","uncertaintyKm":100},{"id":"do-syd1","provider":"digitalocean","city":"Sydney","country":"Australia","lat":-33.87,"lon":151.21,"url":"https://syd1.digitaloceanspaces.com/","uncertaintyKm":100},{"id":"do-lon1","provider":"digitalocean","city":"London","country":"United Kingdom","lat":51.51,"lon":-0.13,"url":"https://lon1.digitaloceanspaces.com/","uncertaintyKm":100},{"id":"do-tor1","provider":"digitalocean","city":"Toronto","country":"Canada","lat":43.65,"lon":-79.38,"url":"https://tor1.digitaloceanspaces.com/","uncertaintyKm":100},{"id":"do-atl1","provider":"digitalocean","city":"Atlanta","country":"United States","lat":33.75,"lon":-84.39,"url":"https://atl1.digitaloceanspaces.com/","uncertaintyKm":100},{"id":"linode-us-east-1","provider":"linode","city":"Newark","country":"United States","lat":40.74,"lon":-74.17,"url":"https://us-east-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-us-southeast-1","provider":"linode","city":"Atlanta","country":"United States","lat":33.75,"lon":-84.39,"url":"https://us-southeast-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-us-iad-1","provider":"linode","city":"Washington","country":"United States","lat":38.9,"lon":-77.04,"url":"https://us-iad-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-us-ord-1","provider":"linode","city":"Chicago","country":"United States","lat":41.88,"lon":-87.63,"url":"https://us-ord-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-fr-par-1","provider":"linode","city":"Paris","country":"France","lat":48.86,"lon":2.35,"url":"https://fr-par-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-us-sea-1","provider":"linode","city":"Seattle","country":"United States","lat":47.61,"lon":-122.33,"url":"https://us-sea-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-nl-ams-1","provider":"linode","city":"Amsterdam","country":"Netherlands","lat":52.37,"lon":4.9,"url":"https://nl-ams-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-se-sto-1","provider":"linode","city":"Stockholm","country":"Sweden","lat":59.33,"lon":18.07,"url":"https://se-sto-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-in-maa-1","provider":"linode","city":"Chennai","country":"India","lat":13.08,"lon":80.27,"url":"https://in-maa-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-jp-osa-1","provider":"linode","city":"Osaka","country":"Japan","lat":34.69,"lon":135.5,"url":"https://jp-osa-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-it-mil-1","provider":"linode","city":"Milan","country":"Italy","lat":45.46,"lon":9.19,"url":"https://it-mil-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-us-mia-1","provider":"linode","city":"Miami","country":"United States","lat":25.76,"lon":-80.19,"url":"https://us-mia-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-id-cgk-1","provider":"linode","city":"Jakarta","country":"Indonesia","lat":-6.21,"lon":106.85,"url":"https://id-cgk-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-us-lax-1","provider":"linode","city":"Los Angeles","country":"United States","lat":34.05,"lon":-118.24,"url":"https://us-lax-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-es-mad-1","provider":"linode","city":"Madrid","country":"Spain","lat":40.42,"lon":-3.7,"url":"https://es-mad-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-au-mel-1","provider":"linode","city":"Melbourne","country":"Australia","lat":-37.81,"lon":144.96,"url":"https://au-mel-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-gb-lon-1","provider":"linode","city":"London","country":"United Kingdom","lat":51.51,"lon":-0.13,"url":"https://gb-lon-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-eu-central-1","provider":"linode","city":"Frankfurt","country":"Germany","lat":50.11,"lon":8.68,"url":"https://eu-central-1.linodeobjects.com/","uncertaintyKm":100},{"id":"linode-ap-south-1","provider":"linode","city":"Singapore","country":"Singapore","lat":1.35,"lon":103.82,"url":"https://ap-south-1.linodeobjects.com/","uncertaintyKm":100},{"id":"azure-eastus","provider":"azure","city":"Ashburn","country":"United States","lat":39.04,"lon":-77.49,"url":"https://eastus.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-eastus2","provider":"azure","city":"Boydton","country":"United States","lat":36.67,"lon":-78.39,"url":"https://eastus2.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-centralus","provider":"azure","city":"Des Moines","country":"United States","lat":41.59,"lon":-93.62,"url":"https://centralus.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-northcentralus","provider":"azure","city":"Chicago","country":"United States","lat":41.88,"lon":-87.63,"url":"https://northcentralus.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-southcentralus","provider":"azure","city":"San Antonio","country":"United States","lat":29.42,"lon":-98.49,"url":"https://southcentralus.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-westus","provider":"azure","city":"San Francisco","country":"United States","lat":37.77,"lon":-122.42,"url":"https://westus.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-westus2","provider":"azure","city":"Quincy","country":"United States","lat":47.23,"lon":-119.85,"url":"https://westus2.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-westus3","provider":"azure","city":"Phoenix","country":"United States","lat":33.45,"lon":-112.07,"url":"https://westus3.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-westcentralus","provider":"azure","city":"Cheyenne","country":"United States","lat":41.14,"lon":-104.82,"url":"https://westcentralus.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-canadacentral","provider":"azure","city":"Toronto","country":"Canada","lat":43.65,"lon":-79.38,"url":"https://canadacentral.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-canadaeast","provider":"azure","city":"Quebec City","country":"Canada","lat":46.81,"lon":-71.21,"url":"https://canadaeast.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-brazilsouth","provider":"azure","city":"Sao Paulo","country":"Brazil","lat":-23.55,"lon":-46.63,"url":"https://brazilsouth.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-northeurope","provider":"azure","city":"Dublin","country":"Ireland","lat":53.35,"lon":-6.26,"url":"https://northeurope.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-westeurope","provider":"azure","city":"Amsterdam","country":"Netherlands","lat":52.37,"lon":4.9,"url":"https://westeurope.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-uksouth","provider":"azure","city":"London","country":"United Kingdom","lat":51.51,"lon":-0.13,"url":"https://uksouth.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-ukwest","provider":"azure","city":"Cardiff","country":"United Kingdom","lat":51.48,"lon":-3.18,"url":"https://ukwest.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-francecentral","provider":"azure","city":"Paris","country":"France","lat":48.86,"lon":2.35,"url":"https://francecentral.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-germanywestcentral","provider":"azure","city":"Frankfurt","country":"Germany","lat":50.11,"lon":8.68,"url":"https://germanywestcentral.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-switzerlandnorth","provider":"azure","city":"Zurich","country":"Switzerland","lat":47.38,"lon":8.54,"url":"https://switzerlandnorth.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-norwayeast","provider":"azure","city":"Oslo","country":"Norway","lat":59.91,"lon":10.75,"url":"https://norwayeast.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-swedencentral","provider":"azure","city":"Gavle","country":"Sweden","lat":60.67,"lon":17.14,"url":"https://swedencentral.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-italynorth","provider":"azure","city":"Milan","country":"Italy","lat":45.46,"lon":9.19,"url":"https://italynorth.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-polandcentral","provider":"azure","city":"Warsaw","country":"Poland","lat":52.23,"lon":21.01,"url":"https://polandcentral.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-spaincentral","provider":"azure","city":"Madrid","country":"Spain","lat":40.42,"lon":-3.7,"url":"https://spaincentral.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-uaenorth","provider":"azure","city":"Dubai","country":"United Arab Emirates","lat":25.2,"lon":55.27,"url":"https://uaenorth.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-qatarcentral","provider":"azure","city":"Doha","country":"Qatar","lat":25.29,"lon":51.53,"url":"https://qatarcentral.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-southafricanorth","provider":"azure","city":"Johannesburg","country":"South Africa","lat":-26.2,"lon":28.05,"url":"https://southafricanorth.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-centralindia","provider":"azure","city":"Pune","country":"India","lat":18.52,"lon":73.86,"url":"https://centralindia.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-southindia","provider":"azure","city":"Chennai","country":"India","lat":13.08,"lon":80.27,"url":"https://southindia.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-eastasia","provider":"azure","city":"Hong Kong","country":"Hong Kong","lat":22.32,"lon":114.17,"url":"https://eastasia.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-southeastasia","provider":"azure","city":"Singapore","country":"Singapore","lat":1.35,"lon":103.82,"url":"https://southeastasia.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-japaneast","provider":"azure","city":"Tokyo","country":"Japan","lat":35.68,"lon":139.69,"url":"https://japaneast.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-japanwest","provider":"azure","city":"Osaka","country":"Japan","lat":34.69,"lon":135.5,"url":"https://japanwest.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-koreacentral","provider":"azure","city":"Seoul","country":"South Korea","lat":37.57,"lon":126.98,"url":"https://koreacentral.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-australiaeast","provider":"azure","city":"Sydney","country":"Australia","lat":-33.87,"lon":151.21,"url":"https://australiaeast.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-newzealandnorth","provider":"azure","city":"Auckland","country":"New Zealand","lat":-36.85,"lon":174.76,"url":"https://newzealandnorth.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-indonesiacentral","provider":"azure","city":"Jakarta","country":"Indonesia","lat":-6.21,"lon":106.85,"url":"https://indonesiacentral.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-malaysiawest","provider":"azure","city":"Kuala Lumpur","country":"Malaysia","lat":3.14,"lon":101.69,"url":"https://malaysiawest.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"scaleway-fr-par","provider":"scaleway","city":"Paris","country":"France","lat":48.86,"lon":2.35,"url":"https://s3.fr-par.scw.cloud/","uncertaintyKm":100},{"id":"scaleway-nl-ams","provider":"scaleway","city":"Amsterdam","country":"Netherlands","lat":52.37,"lon":4.9,"url":"https://s3.nl-ams.scw.cloud/","uncertaintyKm":100},{"id":"scaleway-pl-waw","provider":"scaleway","city":"Warsaw","country":"Poland","lat":52.23,"lon":21.01,"url":"https://s3.pl-waw.scw.cloud/","uncertaintyKm":100},{"id":"ovh-gra","provider":"ovh","city":"Gravelines","country":"France","lat":50.99,"lon":2.13,"url":"https://s3.gra.io.cloud.ovh.net/","uncertaintyKm":100},{"id":"ovh-sbg","provider":"ovh","city":"Strasbourg","country":"France","lat":48.58,"lon":7.75,"url":"https://s3.sbg.io.cloud.ovh.net/","uncertaintyKm":100},{"id":"ovh-bhs","provider":"ovh","city":"Beauharnois","country":"Canada","lat":45.31,"lon":-73.87,"url":"https://s3.bhs.io.cloud.ovh.net/","uncertaintyKm":100},{"id":"ovh-rbx","provider":"ovh","city":"Roubaix","country":"France","lat":50.69,"lon":3.17,"url":"https://s3.rbx.io.cloud.ovh.net/","uncertaintyKm":100},{"id":"ovh-de","provider":"ovh","city":"Frankfurt","country":"Germany","lat":50.11,"lon":8.68,"url":"https://s3.de.io.cloud.ovh.net/","uncertaintyKm":100},{"id":"ovh-uk","provider":"ovh","city":"London","country":"United Kingdom","lat":51.51,"lon":-0.13,"url":"https://s3.uk.io.cloud.ovh.net/","uncertaintyKm":100},{"id":"ovh-waw","provider":"ovh","city":"Warsaw","country":"Poland","lat":52.23,"lon":21.01,"url":"https://s3.waw.io.cloud.ovh.net/","uncertaintyKm":100},{"id":"alibaba-cn-hongkong","provider":"alibaba","city":"Hong Kong","country":"Hong Kong","lat":22.32,"lon":114.17,"url":"https://oss-cn-hongkong.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-ap-southeast-1","provider":"alibaba","city":"Singapore","country":"Singapore","lat":1.35,"lon":103.82,"url":"https://oss-ap-southeast-1.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-ap-southeast-3","provider":"alibaba","city":"Kuala Lumpur","country":"Malaysia","lat":3.14,"lon":101.69,"url":"https://oss-ap-southeast-3.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-ap-southeast-5","provider":"alibaba","city":"Jakarta","country":"Indonesia","lat":-6.21,"lon":106.85,"url":"https://oss-ap-southeast-5.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-ap-southeast-6","provider":"alibaba","city":"Manila","country":"Philippines","lat":14.6,"lon":120.98,"url":"https://oss-ap-southeast-6.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-ap-southeast-7","provider":"alibaba","city":"Bangkok","country":"Thailand","lat":13.76,"lon":100.5,"url":"https://oss-ap-southeast-7.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-ap-northeast-1","provider":"alibaba","city":"Tokyo","country":"Japan","lat":35.68,"lon":139.69,"url":"https://oss-ap-northeast-1.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-ap-northeast-2","provider":"alibaba","city":"Seoul","country":"South Korea","lat":37.57,"lon":126.98,"url":"https://oss-ap-northeast-2.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-eu-central-1","provider":"alibaba","city":"Frankfurt","country":"Germany","lat":50.11,"lon":8.68,"url":"https://oss-eu-central-1.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-eu-west-1","provider":"alibaba","city":"London","country":"United Kingdom","lat":51.51,"lon":-0.13,"url":"https://oss-eu-west-1.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-us-west-1","provider":"alibaba","city":"San Jose","country":"United States","lat":37.34,"lon":-121.89,"url":"https://oss-us-west-1.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-us-east-1","provider":"alibaba","city":"Ashburn","country":"United States","lat":39.04,"lon":-77.49,"url":"https://oss-us-east-1.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-me-east-1","provider":"alibaba","city":"Dubai","country":"United Arab Emirates","lat":25.2,"lon":55.27,"url":"https://oss-me-east-1.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-cn-hangzhou","provider":"alibaba","city":"Hangzhou","country":"China","lat":30.27,"lon":120.16,"url":"https://oss-cn-hangzhou.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-cn-shanghai","provider":"alibaba","city":"Shanghai","country":"China","lat":31.23,"lon":121.47,"url":"https://oss-cn-shanghai.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-cn-beijing","provider":"alibaba","city":"Beijing","country":"China","lat":39.9,"lon":116.41,"url":"https://oss-cn-beijing.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-cn-shenzhen","provider":"alibaba","city":"Shenzhen","country":"China","lat":22.54,"lon":114.06,"url":"https://oss-cn-shenzhen.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-cn-chengdu","provider":"alibaba","city":"Chengdu","country":"China","lat":30.57,"lon":104.07,"url":"https://oss-cn-chengdu.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-cn-qingdao","provider":"alibaba","city":"Qingdao","country":"China","lat":36.07,"lon":120.38,"url":"https://oss-cn-qingdao.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-cn-guangzhou","provider":"alibaba","city":"Guangzhou","country":"China","lat":23.13,"lon":113.26,"url":"https://oss-cn-guangzhou.aliyuncs.com/","uncertaintyKm":150},{"id":"alibaba-cn-huhehaote","provider":"alibaba","city":"Hohhot","country":"China","lat":40.84,"lon":111.75,"url":"https://oss-cn-huhehaote.aliyuncs.com/","uncertaintyKm":150},{"id":"tencent-ap-chongqing","provider":"tencent","city":"Chongqing","country":"China","lat":29.56,"lon":106.55,"url":"https://cos.ap-chongqing.myqcloud.com/","uncertaintyKm":150},{"id":"tencent-ap-nanjing","provider":"tencent","city":"Nanjing","country":"China","lat":32.06,"lon":118.8,"url":"https://cos.ap-nanjing.myqcloud.com/","uncertaintyKm":150},{"id":"tencent-ap-guangzhou","provider":"tencent","city":"Guangzhou","country":"China","lat":23.13,"lon":113.26,"url":"https://cos.ap-guangzhou.myqcloud.com/","uncertaintyKm":150},{"id":"tencent-ap-bangkok","provider":"tencent","city":"Bangkok","country":"Thailand","lat":13.76,"lon":100.5,"url":"https://cos.ap-bangkok.myqcloud.com/","uncertaintyKm":150},{"id":"exoscale-ch-gva-2","provider":"exoscale","city":"Geneva","country":"Switzerland","lat":46.2,"lon":6.14,"url":"https://sos-ch-gva-2.exo.io/","uncertaintyKm":100},{"id":"exoscale-ch-dk-2","provider":"exoscale","city":"Zurich","country":"Switzerland","lat":47.38,"lon":8.54,"url":"https://sos-ch-dk-2.exo.io/","uncertaintyKm":100},{"id":"exoscale-de-muc-1","provider":"exoscale","city":"Munich","country":"Germany","lat":48.14,"lon":11.58,"url":"https://sos-de-muc-1.exo.io/","uncertaintyKm":100},{"id":"exoscale-at-vie-1","provider":"exoscale","city":"Vienna","country":"Austria","lat":48.21,"lon":16.37,"url":"https://sos-at-vie-1.exo.io/","uncertaintyKm":100},{"id":"exoscale-bg-sof-1","provider":"exoscale","city":"Sofia","country":"Bulgaria","lat":42.7,"lon":23.32,"url":"https://sos-bg-sof-1.exo.io/","uncertaintyKm":100},{"id":"exoscale-hr-zag-1","provider":"exoscale","city":"Zagreb","country":"Croatia","lat":45.81,"lon":15.98,"url":"https://sos-hr-zag-1.exo.io/","uncertaintyKm":100},{"id":"exoscale-de-fra-1","provider":"exoscale","city":"Frankfurt","country":"Germany","lat":50.11,"lon":8.68,"url":"https://sos-de-fra-1.exo.io/","uncertaintyKm":100},{"id":"huawei-tr-west-1","provider":"huawei","city":"Istanbul","country":"Turkey","lat":41.01,"lon":28.98,"url":"https://obs.tr-west-1.myhuaweicloud.com/","uncertaintyKm":200},{"id":"huawei-me-east-1","provider":"huawei","city":"Riyadh","country":"Saudi Arabia","lat":24.71,"lon":46.68,"url":"https://obs.me-east-1.myhuaweicloud.com/","uncertaintyKm":200},{"id":"huawei-af-north-1","provider":"huawei","city":"Cairo","country":"Egypt","lat":30.04,"lon":31.24,"url":"https://obs.af-north-1.myhuaweicloud.com/","uncertaintyKm":200},{"id":"huawei-la-north-2","provider":"huawei","city":"Mexico City","country":"Mexico","lat":19.43,"lon":-99.13,"url":"https://obs.la-north-2.myhuaweicloud.com/","uncertaintyKm":200},{"id":"huawei-la-south-2","provider":"huawei","city":"Santiago","country":"Chile","lat":-33.45,"lon":-70.67,"url":"https://obs.la-south-2.myhuaweicloud.com/","uncertaintyKm":200},{"id":"huawei-cn-southwest-2","provider":"huawei","city":"Guiyang","country":"China","lat":26.65,"lon":106.63,"url":"https://obs.cn-southwest-2.myhuaweicloud.com/","uncertaintyKm":200},{"id":"huawei-af-south-1","provider":"huawei","city":"Johannesburg","country":"South Africa","lat":-26.2,"lon":28.05,"url":"https://obs.af-south-1.myhuaweicloud.com/","uncertaintyKm":200},{"id":"huawei-ap-southeast-2","provider":"huawei","city":"Bangkok","country":"Thailand","lat":13.76,"lon":100.5,"url":"https://obs.ap-southeast-2.myhuaweicloud.com/","uncertaintyKm":200},{"id":"yandex-ru-central1","provider":"yandex","city":"Moscow","country":"Russia","lat":55.75,"lon":37.62,"url":"https://storage.yandexcloud.net/","uncertaintyKm":250},{"id":"binarylane-bne","provider":"binarylane","city":"Brisbane","country":"Australia","lat":-27.47,"lon":153.03,"url":"https://bne-lg.binarylane.cloud/favicon.ico","uncertaintyKm":30},{"id":"binarylane-per","provider":"binarylane","city":"Perth","country":"Australia","lat":-31.95,"lon":115.86,"url":"https://per-lg.binarylane.cloud/favicon.ico","uncertaintyKm":30},{"id":"binarylane-adl","provider":"binarylane","city":"Adelaide","country":"Australia","lat":-34.93,"lon":138.6,"url":"https://adl-lg.binarylane.cloud/favicon.ico","uncertaintyKm":30},{"id":"ovh-syd","provider":"ovh","city":"Sydney","country":"Australia","lat":-33.87,"lon":151.21,"url":"https://syd1-sy2.speedtest.network.ovh.net/","uncertaintyKm":30},{"id":"oci-sa-valparaiso-1","provider":"oracle","city":"Valparaiso","country":"Chile","lat":-33.05,"lon":-71.62,"url":"https://objectstorage.sa-valparaiso-1.oraclecloud.com/","uncertaintyKm":80},{"id":"hetzner-hel1","provider":"hetzner","city":"Helsinki","country":"Finland","lat":60.17,"lon":24.94,"url":"https://hel1.your-objectstorage.com/","uncertaintyKm":30},{"id":"hetzner-fsn1","provider":"hetzner","city":"Falkenstein","country":"Germany","lat":50.48,"lon":12.37,"url":"https://fsn1.your-objectstorage.com/","uncertaintyKm":30},{"id":"hetzner-nbg1","provider":"hetzner","city":"Nuremberg","country":"Germany","lat":49.45,"lon":11.08,"url":"https://nbg1.your-objectstorage.com/","uncertaintyKm":30},{"id":"oci-eu-turin-1","provider":"oracle","city":"Turin","country":"Italy","lat":45.07,"lon":7.69,"url":"https://objectstorage.eu-turin-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ap-batam-1","provider":"oracle","city":"Batam","country":"Indonesia","lat":1.05,"lon":104.03,"url":"https://objectstorage.ap-batam-1.oraclecloud.com/","uncertaintyKm":80},{"id":"oci-ap-kulai-2","provider":"oracle","city":"Johor Bahru","country":"Malaysia","lat":1.49,"lon":103.74,"url":"https://objectstorage.ap-kulai-2.oraclecloud.com/","uncertaintyKm":80},{"id":"azure-jioindiawest","provider":"azure","city":"Jamnagar","country":"India","lat":22.47,"lon":70.06,"url":"https://jioindiawest.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"oci-af-casablanca-1","provider":"oracle","city":"Casablanca","country":"Morocco","lat":33.59,"lon":-7.61,"url":"https://objectstorage.af-casablanca-1.oraclecloud.com/","uncertaintyKm":80},{"id":"alibaba-me-central-1","provider":"alibaba","city":"Riyadh","country":"Saudi Arabia","lat":24.69,"lon":46.72,"url":"https://oss-me-central-1.aliyuncs.com/","uncertaintyKm":150},{"id":"huawei-ru-northwest-2","provider":"huawei","city":"Moscow","country":"Russia","lat":55.76,"lon":37.62,"url":"https://obs.ru-northwest-2.myhuaweicloud.com/","uncertaintyKm":200},{"id":"azure-taiwannorth","provider":"azure","city":"Taipei","country":"Taiwan","lat":25.03,"lon":121.57,"url":"https://taiwannorth.api.cognitive.microsoft.com/","uncertaintyKm":150},{"id":"azure-switzerlandwest","provider":"azure","city":"Geneva","country":"Switzerland","lat":46.2,"lon":6.14,"url":"https://switzerlandwest.api.cognitive.microsoft.com/","uncertaintyKm":150}]`),Ex=[{id:`datapacket-ath`,provider:`datapacket`,city:`Athens`,country:`Greece`,lat:37.98,lon:23.73,url:`https://ath.download.datapacket.com/100mb.bin`,uncertaintyKm:50},{id:`datapacket-prg`,provider:`datapacket`,city:`Prague`,country:`Czechia`,lat:50.09,lon:14.42,url:`https://prg.download.datapacket.com/100mb.bin`,uncertaintyKm:50},{id:`datapacket-cph`,provider:`datapacket`,city:`Copenhagen`,country:`Denmark`,lat:55.68,lon:12.57,url:`https://cph.download.datapacket.com/100mb.bin`,uncertaintyKm:50},{id:`datapacket-lis`,provider:`datapacket`,city:`Lisbon`,country:`Portugal`,lat:38.72,lon:-9.14,url:`https://lis.download.datapacket.com/100mb.bin`,uncertaintyKm:50},{id:`datapacket-bru`,provider:`datapacket`,city:`Brussels`,country:`Belgium`,lat:50.85,lon:4.35,url:`https://bru.download.datapacket.com/100mb.bin`,uncertaintyKm:50},{id:`datapacket-los`,provider:`datapacket`,city:`Lagos`,country:`Nigeria`,lat:6.52,lon:3.38,url:`https://los.download.datapacket.com/100mb.bin`,uncertaintyKm:50},{id:`datapacket-eze`,provider:`datapacket`,city:`Buenos Aires`,country:`Argentina`,lat:-34.61,lon:-58.38,url:`https://eze.download.datapacket.com/100mb.bin`,uncertaintyKm:50},{id:`datapacket-lim`,provider:`datapacket`,city:`Lima`,country:`Peru`,lat:-12.05,lon:-77.04,url:`https://lim.download.datapacket.com/100mb.bin`,uncertaintyKm:50},{id:`mlab-tgd`,provider:`mlab`,city:`Podgorica`,country:`Montenegro`,lat:42.36,lon:19.25,url:`https://ndt-mlab1-tgd01.mlab-oti.measurement-lab.org/`,uncertaintyKm:50},{id:`mlab-tnr`,provider:`mlab`,city:`Antananarivo`,country:`Madagascar`,lat:-18.8,lon:47.48,url:`https://ndt-mlab1-tnr01.mlab-oti.measurement-lab.org/`,uncertaintyKm:50},{id:`mlab-mpm`,provider:`mlab`,city:`Maputo`,country:`Mozambique`,lat:-25.92,lon:32.57,url:`https://ndt-mlab1-mpm02.mlab-oti.measurement-lab.org/`,uncertaintyKm:50},{id:`mlab-nbo`,provider:`mlab`,city:`Nairobi`,country:`Kenya`,lat:-1.28,lon:36.82,url:`https://ndt-mlab1-nbo01.mlab-oti.measurement-lab.org/`,uncertaintyKm:50},{id:`mlab-beg`,provider:`mlab`,city:`Belgrade`,country:`Serbia`,lat:44.82,lon:20.46,url:`https://ndt-mlab1-beg01.mlab-oti.measurement-lab.org/`,uncertaintyKm:50},{id:`mlab-tun`,provider:`mlab`,city:`Tunis`,country:`Tunisia`,lat:36.81,lon:10.18,url:`https://ndt-mlab1-tun01.mlab-oti.measurement-lab.org/`,uncertaintyKm:50},{id:`uztelecom-tas`,provider:`uztelecom`,city:`Tashkent`,country:`Uzbekistan`,lat:41.31,lon:69.28,url:`https://speedtest.uztelecom.uz/`,uncertaintyKm:50},{id:`hostkey-rkv`,provider:`hostkey`,city:`Reykjavik`,country:`Iceland`,lat:64.15,lon:-21.94,url:`https://spd-icsrv.hostkey.com/`,uncertaintyKm:50},{id:`serverscamp-buh`,provider:`serverscamp`,city:`Bucharest`,country:`Romania`,lat:44.43,lon:26.1,url:`https://lg.serverscamp.com/`,uncertaintyKm:50}],e5=[...[].map(e=>({...e,kind:`own`})),...[...Tx,...Ex].map(e=>({...e,kind:`public`}))],t5=4500,n5=[24,14];function r5(e,t=0){return t+Math.min(e,32+n5.reduce((e,t)=>e+t,0))}function i5(e,t=0){return t+Math.min(e,n5.reduce((e,t)=>e+t,0))}var a5=new Set([`aws`,`azure`,`oracle`,`vultr`,`linode`,`digitalocean`,`ovh`,`scaleway`,`hetzner`,`exoscale`]);function o5(e,t,n=Math.random){if(t<=0)return[];let r=e.filter(e=>e.provider&&a5.has(e.provider)),i=(r.length>=t?r:e).slice();if(i.length===0)return[];for(let e=i.length-1;e>0;e--){let t=Math.floor(n()*(e+1));[i[e],i[t]]=[i[t],i[e]]}let a=e=>(e.uncertaintyKm??80)<=100?0:1;if(i.sort((e,t)=>a(e)-a(t)),i.length<=t)return i;let o=new Uint8Array(i.length);o[0]=1;let s=[i[0]],c=i.map(e=>i0(e,s[0]));for(;s.length<t;){let e=-1,t=2;for(let n=0;n<i.length;n++){if(o[n])continue;let r=a(i[n]);(e<0||c[n]>c[e]+150||Math.abs(c[n]-c[e])<=150&&r<t)&&(e=n,t=r)}if(e<0)break;o[e]=1,s.push(i[e]);for(let t=0;t<i.length;t++)o[t]||(c[t]=Math.min(c[t],i0(i[t],i[e])))}return s}function s5(e,t,n,r,i){let a=e=>(e.uncertaintyKm??80)>=120?35:0,o=e.map(e=>{let t=i0(e,n);return{a:e,dist:t,bucket:Math.round(t/15)*15+a(e),u:e.uncertaintyKm??80}});o.sort((e,t)=>e.bucket-t.bucket||e.dist-t.dist||e.u-t.u||e.a.id.localeCompare(t.a.id));let s=o.map(e=>e.a),c=t.slice(),l=[],u=[],d=(e,t)=>{let n=0,r=!1;for(let t of c)i0(e,t)<60&&(n++,e.provider&&t.provider&&e.provider===t.provider&&(r=!0));return n>=2||t&&n>0&&r?!1:(l.push(e),c.push(e),!0)};for(let e of s){if(l.length>=r)break;d(e,!0)||u.push(e)}for(let e of u){if(l.length>=r)break;d(e,!1)}return l}var c5=4,l5=80,u5=3,d5=180,f5=6,p5=8,m5=4,h5=1,g5=6e3,_5=120,v5=4,y5=8;function b5(e,t){let n=new AbortController;if(e.aborted)return n.abort(e.reason),{signal:n.signal,done(){}};let r=()=>n.abort(e.reason);e.addEventListener(`abort`,r,{once:!0});let i=setTimeout(()=>n.abort(),t);return{signal:n.signal,done(){clearTimeout(i),e.removeEventListener(`abort`,r)}}}function x5(){if(typeof Worker>`u`)return null;try{let e=new Worker(new URL(`/roughly-here/assets/worker-VRywTVn-.js`,``+import.meta.url),{type:`module`}),t=1,n=!1,r=new Map,i=()=>{if(!n){n=!0;try{e.terminate()}catch{}}},a=()=>{if(n)return;i();let e=[...r.values()];r.clear();for(let t of e)t.cleanup(),t.parentSignal.aborted?t.reject(Error(`Probe aborted`)):S5(t.url,t.parentSignal,t.timeoutMs).then(t.resolve,t.reject)};return e.addEventListener(`message`,e=>{let t=e.data,n=r.get(t.id);n&&(r.delete(t.id),n.cleanup(),t.error?n.reject(Error(`Probe failed`)):n.resolve({rttMs:t.rttMs??NaN,tao:!!t.tao}))}),e.addEventListener(`error`,a),e.addEventListener(`messageerror`,a),{timeOnce(i,a,o=g5){if(a.aborted)return Promise.reject(Error(`Probe aborted`));if(n)return S5(i,a,o);let s=t++;return new Promise((t,c)=>{let l=()=>{let t=r.get(s);t&&(r.delete(s),t.cleanup(),n||e.postMessage({type:`abort`,id:s}),c(Error(`Probe aborted`)))};a.addEventListener(`abort`,l,{once:!0}),r.set(s,{url:i,timeoutMs:o,parentSignal:a,resolve:t,reject:c,cleanup:()=>a.removeEventListener(`abort`,l)}),e.postMessage({type:`probe`,id:s,url:i,timeoutMs:o})})},terminate(){if(!n){try{e.postMessage({type:`abortAll`})}catch{}i();for(let e of r.values())e.cleanup(),e.reject(Error(`Probe worker terminated`));r.clear()}}}}catch{return null}}async function S5(e,t,n=g5){let r=e+(e.includes(`?`)?`&`:`?`)+`r=`+Math.random().toString(36).slice(2),{signal:i,done:a}=b5(t,n);try{let e=performance.now();await fetch(r,{method:`HEAD`,mode:`no-cors`,cache:`no-store`,credentials:`omit`,referrerPolicy:`no-referrer`,signal:i});let t=performance.now()-e,n=performance.getEntriesByName(r).pop();return n&&n.requestStart>0&&n.responseStart>n.requestStart?{rttMs:n.responseStart-n.requestStart,tao:!0}:{rttMs:t>0?t:NaN,tao:!1}}finally{a()}}async function C5(e,t,n,r){let i=performance.now(),a=0;for(let o=0;o<y5&&!n();o++){try{await r(e,t,g5),a++}catch{break}if(a>=v5&&performance.now()-i>0)break}let o=performance.now()-i;return{avgMs:a>0&&o>0?o/a:NaN,dt:o>0?o:0}}function w5(e,t){return Math.abs(e-Math.round(e/t)*t)<=.05}function T5(e,t,n){if(n){let n=t;for(let t of e)t>0&&(n<=0||t<n)&&(n=t);return n<=0?20:n>=80?100:n>=15?20:10}return e.length<6?0:e.every(e=>w5(e,100))?100:e.every(e=>w5(e,20))?20:e.every(e=>w5(e,10))?10:0}async function E5(e,t,n,r,i){let a=e.url;await r(a,t);let o=1/0,s=!1,c=!1,l=0,u=[],{nearMs:d,farMs:f}=i();for(let e=0;e<c5&&!n();e++){let i;try{i=await r(a,t)}catch{if(n())break;continue}if(Number.isFinite(i.rttMs)&&i.rttMs>0?(i.tao||u.push(i.rttMs),i.rttMs<o&&(o=i.rttMs,s=i.tao)):i.tao||(c=!0),e===1&&Number.isFinite(o)&&o>f)break}if(c&&!s&&!n()){let e=await C5(a,t,n,r);l=e.dt,Number.isFinite(e.avgMs)&&e.avgMs>0&&(!Number.isFinite(o)||e.avgMs<o)&&(o=e.avgMs,s=!1)}if(o<d)for(let e=0;e<u5&&!n();e++)try{let e=await r(a,t);Number.isFinite(e.rttMs)&&e.rttMs>0?(e.tao||u.push(e.rttMs),e.rttMs<o&&(o=e.rttMs,s=e.tao)):e.tao||(c=!0)}catch{if(n())break}if(!Number.isFinite(o))throw Error(`Zero/invalid RTT`);return{rttMs:o,tao:s,sawZeroWall:c,rawWallDeltas:u,burstDt:l}}function e7(e){let t=!1,n=new AbortController,r=()=>t,i=e.anchors.filter(e=>e.url),a=[],o=[],s=[],c=new Map;if(e.seed)for(let t of e.seed){let e=c.get(t.anchor.id);e===void 0?(c.set(t.anchor.id,s.length),s.push({...t})):Number.isFinite(t.rttMs)&&t.rttMs>0&&(!(s[e].rttMs>0)||t.rttMs<s[e].rttMs)&&(s[e]={...t})}let l=1/0;for(let e of s)Number.isFinite(e.rttMs)&&e.rttMs>0&&e.rttMs<l&&(l=e.rttMs);let u=()=>Number.isFinite(l)?{nearMs:Math.max(l5,l+50),farMs:Math.max(d5,l+150)}:{nearMs:l5,farMs:d5},d=s.length>0?l3(s):null,f=!!(e.seed&&s.length>=4&&d&&!e.askAll),p=0,m=0,h=!1,g=[],_=0,v=()=>_>0?Math.max(12,_*.25):void 0,y=(t,n,r)=>{for(let e of t)g.push(e);let i=T5(g,n,r);if(i>_){_=i;let t=v();for(let e=0;e<s.length;e++)s[e].tao===!1&&(s[e]=m2(s[e].anchor,s[e].rttMs,!1,t));h=!0,e.onCoarseTimer?.(i)}},b=x5();b||(performance.clearResourceTimings?.(),performance.setResourceTimingBufferSize?.(Math.max(500,i.length*8*2+64)));let x=b?(e,t,n)=>b.timeOnce(e,t,n):S5,S=()=>(d=l3(s),m=performance.now(),h=!1,d),C=async()=>{for(;o.length&&!t;){let i=o.shift(),f;try{f=await E5(i,n.signal,r,x,u)}catch{t||e.onFail(i);continue}if(t||!Number.isFinite(f.rttMs)||f.rttMs<=0)continue;(f.rawWallDeltas.length>0||f.sawZeroWall)&&y(f.rawWallDeltas,f.burstDt,f.sawZeroWall),p++,f.rttMs<l&&(l=f.rttMs),a.push(i);let g=m2(i,f.rttMs,f.tao,f.tao?void 0:v()),_=c.get(i.id);if(_===void 0){c.set(i.id,s.length),s.push(g);let t=performance.now();!d||s.length<=6||t-m>=_5?S():h=!0,e.onPing(g,s.slice(),d,p)}else if(f.rttMs<s[_].rttMs){s[_]=g;let t=performance.now();!d||s.length<=6||t-m>=_5?S():h=!0,e.onUpdate?.(g,s.slice(),d,p)}else e.onProgress?.(p)}},w=async()=>{let r=(d?.calibrated.length?d.calibrated:s).filter(e=>!!e.anchor.url),i=[...r].sort((e,t)=>e.rttMs-t.rttMs),a=[],o=new Set,l=(e,t)=>{a.length>=p5||o.has(e.anchor.id)||t&&a.some(t=>i0(t.anchor,e.anchor)<60)||(o.add(e.anchor.id),a.push(e))};for(let e of i){if(a.length>=Math.min(4,p5))break;l(e,!0)}if(d&&a.length<p5){let e=[...r].sort((e,t)=>i0(e.anchor,d.center)-i0(t.anchor,d.center));for(let t of e)l(t,!0)}for(let e of i)l(e,!1);a.length===0||t||(e.onStage?.(`refine`),e.onRefine?.(),await Promise.all(Array.from({length:h5},async()=>{for(;a.length&&!t;){let r=a.shift(),i=r.anchor.url;if(!i)continue;let o=r.rttMs,l=r.tao,u=Math.min(g5,Math.max(1500,Math.round(r.rttMs*6)));try{for(let e=0;e<m5&&!t;e++){let e=await x(i,n.signal,u);Number.isFinite(e.rttMs)&&e.rttMs>0&&e.rttMs<o&&(o=e.rttMs,l=e.tao)}}catch{}if(t||!(o<r.rttMs))continue;let f=m2(r.anchor,o,l,l?void 0:v()),p=c.get(r.anchor.id)??s.indexOf(r);p>=0&&(s[p]=f),S(),e.onUpdate?.(f,s.slice(),d)}})))},T=async e=>{i=i.filter(t=>!e.includes(t)),o=e,await Promise.all(Array.from({length:f5},C)),!t&&h&&s.length>0&&S()};return(async()=>{let n=i.filter(e=>e.kind===`own`);if(f){(n.length>0||n5.length>0&&i.length>0)&&e.onStage?.(`nearby`),n.length>0&&await T(n);for(let e of n5){if(t||!d||i.length===0)break;await T(s5(i,a,d.center,e))}}else{if(e.onStage?.(`scouts`),await T([...n,...o5(i.filter(e=>e.kind!==`own`),18)]),e.askAll)return void await T(i.slice());!t&&d&&await T(function(e,t,n){return o5(e.filter(e=>i0(e,t)<t5),14,n)}(i,d.center)),n5.length>0&&!t&&d&&i.length>0&&e.onStage?.(`nearby`);for(let e of n5){if(t||!d||i.length===0)break;await T(s5(i,a,d.center,e))}}})().then(w).then(()=>{t||(h&&s.length>0&&S(),console.info(`[roughly-here] ${s.length} of ${e.anchors.length} servers asked; fastest:`,[...s].sort((e,t)=>e.rttMs-t.rttMs).slice(0,5).map(e=>`${e.anchor.city} ${e.rttMs.toFixed(1)}ms`).join(`, `)),e.onDone(s.slice(),d))}).catch(r=>{t||(t=!0,n.abort(),console.error(`[roughly-here] live run failed`,r),e.onDone(s.slice(),d))}).finally(()=>{b?.terminate()}),{cancel(){t=!0,n.abort(),b?.terminate()}}}function t7(e,t){let n=e.slice(),r=new Map;for(let e=0;e<n.length;e++)r.set(n[e].anchor.id,e);for(let e of t){if(!Number.isFinite(e.rttMs)||e.rttMs<=0)continue;let t=r.get(e.anchor.id);if(t===void 0)r.set(e.anchor.id,n.length),n.push(e);else{let r=n[t].rttMs;(!Number.isFinite(r)||r<=0||e.rttMs<r)&&(n[t]=e)}}return n}var n7={showLabels:!0,showBorders:!0,borderColor:`#8f99a8`,countryBorderOpacity:.42,stateBorderOpacity:.3,maxLabels:60},r7=1.002,i7={bigCountry:[3.3,2.75],country:[2.75,2.3],countryBorder:[3.4,2.65],state:[2.35,2],stateBorder:[2.5,2.05],city:[2.1,1.85]};function a7(e,[t,n]){return dn.clamp((t-e)/(t-n),0,1)}function o7(e){let t=2*Math.PI/180,n=[],r=new J,i=new J,a=new J;for(let o of e)for(let e=2;e+1<o.length;e+=2){n0(o[e-1],o[e-2],1,r),n0(o[e+1],o[e],1,i);let s=Math.max(1,Math.ceil(r.angleTo(i)/t)),c=r.x*r7,l=r.y*r7,u=r.z*r7;for(let e=1;e<=s;e++){a.copy(r).lerp(i,e/s);let t=a.length();if(t>1e-6)a.multiplyScalar(r7/t);else continue;n.push(c,l,u,a.x,a.y,a.z),c=a.x,l=a.y,u=a.z}}let o=new go;return o.setAttribute(`position`,new to(n,3)),o}var s7=3.45,c7=2;function l7(e,t,n){let r=new ui;r.name=`labels`;let i=null,a=!1,o=0,s=0;return{object:r,forceUpdate(){i?.forceUpdate?.()},update(){i?i.update():a||o>c7||e.camera.position.length()>=s7||performance.now()<s||(a=!0,g3().then(a=>{i=u7(e,t,a,n?.onDirty),r.add(i.object),i.update(),n?.onDirty?.()}).catch(e=>{o++,s=performance.now()+5e3*o,a=!1,console.error(`map labels failed to load`,e)}))}}}function u7(e,t,n,r){let i=new ui,a=e=>{let t=new nc({color:n7.borderColor,transparent:!0,depthWrite:!1,opacity:0});return t.toneMapped=!1,{m:t,line:n=>{let r=new mc(n,t);return r.renderOrder=e,r.visible=!1,i.add(r),r}}},o=a(-6),s=o.line(o7(n.countryLines)),c=a(-5),l=c.line(o7(n.stateLines)),u=document.createElement(`div`);u.className=`sol-labels`,t.appendChild(u);let d=document.createElement(`canvas`).getContext(`2d`),f={bigCountry:`600 12px system-ui, sans-serif`,country:`600 11px system-ui, sans-serif`,state:`500 11px system-ui, sans-serif`,city:`400 11px system-ui, sans-serif`},p=(e,t)=>{let n=e===`bigCountry`||e===`country`?mv(t):t,r=av()===`en`,i=e===`city`?n:r?n.toUpperCase():n,a=e===`city`||!r?0:i.length*1.1,o=i.length*7;return d&&(d.font=f[e],o=d.measureText(i).width),{text:i,width:o+a+(e===`city`?12:0)}},m=[],h=(e,t,n,r,i)=>{let{text:a,width:o}=p(e,t);m.push({kind:e,rawName:t,text:a,pos:n0(n,r,1),priority:i,width:o,el:null,on:!1})};for(let e of n.countries){let t=e.area>55;h(t?`bigCountry`:`country`,e.name,e.lat,e.lon,(t?3e3:2e3)+Math.min(999,e.area))}for(let e of n.states)h(`state`,e.name,e.lat,e.lon,1e3+Math.min(999,e.area*10));let g=Math.max(1,fy.length);fy.forEach((e,t)=>h(`city`,e.name,e.lat,e.lon,999-t/g*900)),m.sort((e,t)=>t.priority-e.priority);let _={bigCountry:16,country:15,state:14,city:15},v=new J,y=[],b=new q,x=new J(NaN,NaN,NaN),S=new fn(NaN,NaN,NaN,NaN),C=-1,w=-1,T=NaN,E=!1;sv(()=>{for(let e of m)if(e.kind!==`city`){let t=p(e.kind,e.rawName);e.text=t.text,e.width=t.width,e.el&&(e.el.textContent=t.text)}E=!0,r?.()});function D(){e.renderer.getSize(b);let t=b.x,n=b.y,r=e.camera.position,i=e.camera.quaternion,a=e.camera.projectionMatrix.elements[9];if(!E&&t===C&&n===w&&r.distanceToSquared(x)<1e-12&&Math.abs(i.dot(S))>1-1e-12&&Math.abs(a-T)<1e-6)return;E=!1,C=t,w=n,T=a,x.copy(r),S.copy(i);let d=r.length(),f=n7.showBorders?a7(d,i7.countryBorder)*n7.countryBorderOpacity:0,p=n7.showBorders?a7(d,i7.stateBorder)*n7.stateBorderOpacity:0;o.m.opacity=f,s.visible=f>.003,c.m.opacity=p,l.visible=p>.003;let h={bigCountry:a7(d,i7.bigCountry),country:a7(d,i7.country),state:a7(d,i7.state),city:a7(d,i7.city)},g=n7.showLabels&&h.bigCountry>0;if(u.style.display=g?``:`none`,!g)return;let D=Math.max(0,Math.round(n7.maxLabels));y.length=0;let O=0;for(let i of m){let a=!1,o=0,s=0,c=h[i.kind],l=i.pos.dot(r);if(c>.01&&O<D&&l>1.04){v.copy(i.pos).project(e.camera),o=(v.x*.5+.5)*t,s=(-v.y*.5+.5)*n;let r=i.width/2+4,c=_[i.kind]/2+2,l=i.kind===`city`?o-4:o-r,u=i.kind===`city`?o+i.width+8:o+r;if(u>0&&l<t&&s+c>0&&s-c<n){a=!0;for(let e=0;e<y.length;e+=4)if(l<y[e+2]&&u>y[e]&&s-c<y[e+3]&&s+c>y[e+1]){a=!1;break}a&&y.push(l,s-c,u,s+c)}}a?(O++,i.el||(i.el=document.createElement(`span`),i.el.className=`sol-lab sol-lab-${i.kind}`,i.el.textContent=i.text,u.appendChild(i.el)),i.el.style.transform=`translate(${o.toFixed(1)}px, ${s.toFixed(1)}px)`,i.el.style.opacity=(c*dn.clamp((l-1.04)/.12,0,1)).toFixed(2),i.on||=(i.el.style.display=``,!0)):i.on&&i.el&&(i.el.style.display=`none`,i.on=!1)}}return{object:i,update:D,forceUpdate(){E=!0,D()}}}var d7=1.0045,f7=1.5*Math.PI/180,p7=.03,m7=2.2,h7=.025,g7=`
  attribute float aU;       // 0 at the visitor, 1 at the server
  attribute float aLen;     // km of the whole path
  attribute float aPeriod;  // seconds for the pulse to go out and come back
  attribute float aSeed;
  attribute float aOrder;   // 0..1, nearest server first
  attribute float aTrace;   // 1 where this stretch draws the steady line (once per shared stretch)
  varying float vU;
  varying float vLen;
  varying float vPeriod;
  varying float vSeed;
  varying float vOrder;
  varying float vTrace;
  void main() {
    vU = aU; vLen = aLen; vPeriod = aPeriod; vSeed = aSeed; vOrder = aOrder; vTrace = aTrace;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,_7=`
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uReveal;  // 0..1 over the first seconds
  uniform float uFade;    // overall 0..1
  uniform float uAnimate; // 1 normally, 0 under prefers-reduced-motion
  varying float vU;
  varying float vLen;
  varying float vPeriod;
  varying float vSeed;
  varying float vOrder;
  varying float vTrace;
  void main() {
    // paths appear nearest first, each one growing out from the visitor
    float grow = clamp((uReveal * 1.6 - vOrder * 0.6 - vU * 0.4) / 0.25, 0.0, 1.0);
    float phase = fract(uTime / max(vPeriod, 0.1) + vSeed);
    float head = 1.0 - abs(2.0 * phase - 1.0);
    float km = abs(vU - head) * vLen;
    float width = clamp(vLen * 0.05, 60.0, 450.0);
    float pulse = exp(-(km * km) / (width * width)) * uAnimate;
    float a = (vTrace * mix(0.35, 0.17, uAnimate) + pulse * 0.85) * grow * uFade;
    // ordinary (not additive) blending: where many paths share one cable they settle at the line
    // colour instead of piling up to white, so cable paths look like the straight ones
    gl_FragColor = vec4(uColor, min(a, 1.0));
    #include <colorspace_fragment>
  }
`;function v7(e,t,n){let r=t.angleTo(n);if(!(r>1e-7))return;let i=Math.max(1,Math.ceil(r/f7)),a=Math.sin(r),o=r>Math.PI-.001,s=null;o&&((s=new J(0,1,0).cross(t)).lengthSq()<1e-8&&s.set(1,0,0).cross(t),s.normalize());for(let c=1;c<=i;c++){let l=c/i;if(c===i)e.push(n.clone());else if(r<.001)e.push(t.clone().lerp(n,l).normalize());else if(o)e.push(t.clone().multiplyScalar(Math.cos(l*r)).addScaledVector(s,Math.sin(l*r)).normalize());else{let i=Math.sin((1-l)*r)/a,o=Math.sin(l*r)/a;e.push(new J(t.x*i+n.x*o,t.y*i+n.y*o,t.z*i+n.z*o).normalize())}}}function y7(){let e=new ui;e.name=`routes`;let t={uColor:{value:new X(`#9cc7ff`)},uTime:{value:0},uReveal:{value:0},uFade:{value:0},uAnimate:{value:1}},n=new dl({uniforms:t,vertexShader:g7,fragmentShader:_7,transparent:!0,blending:1,depthWrite:!1,depthTest:!0,toneMapped:!1}),r=null,i=-1,a=!1,o=!1;return{object:e,show:function(t,s,c){let l=[],u=[],d=[],f=[],p=[],m=[],h=[],g=new Set,_=t.map((e,t)=>t).filter(e=>t[e]).sort((e,t)=>s[e]-s[t]);_.forEach((e,n)=>{let r=t[e],i=[],a=[];for(let e of r.hops){let t=[`${e.from.lat},${e.from.lon}`,`${e.to.lat},${e.to.lon}`].sort().join(`|`),n=`${e.kind}|${e.cable??``}|${e.line??``}|${t}`,r=!g.has(n);g.add(n);let o=i.length;i.length===0&&i.push(n0(e.from.lat,e.from.lon,1));let s=e.kind===`cable`?c[e.cable]?.lines[e.line]:void 0;if(s){let t=s.length/2;for(let n=0;n<t;n++){let r=e.reverse?t-1-n:n;v7(i,i[i.length-1],n0(s[r*2+1],s[r*2],1))}}else v7(i,i[i.length-1],n0(e.to.lat,e.to.lon,1));for(let e=Math.max(1,o);e<i.length;e++)a[e]=r}if(i.length<2)return;let o=0,v=[0];for(let e=1;e<i.length;e++)o+=i[e-1].angleTo(i[e])*T1,v.push(o);if(!(o>0))return;let y=Number.isFinite(s[e])&&s[e]>0?s[e]:50,b=Math.max(.5,y*p7),x=Math.random(),S=_.length>1?n/(_.length-1):0,C=r.hops.length===1&&r.hops[0].kind===`land`?h7*Math.min(1,o/(Math.PI*T1)):0,w=e=>d7*(1+C*Math.sin(Math.PI*v[e]/o));for(let e=1;e<i.length;e++){let t=i[e-1],n=i[e],r=w(e-1),s=w(e);l.push(t.x*r,t.y*r,t.z*r,n.x*s,n.y*s,n.z*s),u.push(v[e-1]/o,v[e]/o);let c=+!!a[e];for(let e=0;e<2;e++)d.push(o),f.push(b),p.push(x),m.push(S),h.push(c)}});let v=new go;v.setAttribute(`position`,new to(l,3)),v.setAttribute(`aU`,new to(u,1)),v.setAttribute(`aLen`,new to(d,1)),v.setAttribute(`aPeriod`,new to(f,1)),v.setAttribute(`aSeed`,new to(p,1)),v.setAttribute(`aOrder`,new to(m,1)),v.setAttribute(`aTrace`,new to(h,1)),v.boundingSphere=new ao(new J,1.4),r?(r.geometry.dispose(),r.geometry=v):(r=new mc(v,n),r.frustumCulled=!1,r.renderOrder=3,e.add(r)),a=!0,i=-1,o=!0},clear:function(){o=!1},update:function(n,r){let s=g0();a&&=(i=n,!1),t.uTime.value=n,t.uAnimate.value=+!s,t.uReveal.value=s?+!!o:i<0?0:Math.min(1,(n-i)/m7);let c=+!!o;t.uFade.value=s?c:t.uFade.value+(c-t.uFade.value)*Math.min(1,r*6),e.visible=t.uFade.value>.003},isSettled:()=>o?t.uReveal.value>=1&&t.uFade.value>=.995:t.uFade.value<=.003}}var b7=Math.PI/180,x7=1.021,S7=8,C7=450,w7=36,T7=18,E7=Math.PI/180;function e9(e){let t=[],n=[],r=[],i=[],a=Array.from({length:648},()=>[]),o=new J,s=new J;e.forEach((e,c)=>{for(let l of e.lines)for(let e=0;e+3<l.length;e+=2){n0(l[e+1],l[e],1,o),n0(l[e+3],l[e+2],1,s);let u=Math.max(1,Math.ceil(o.angleTo(s)/b7));for(let l=e===0?0:1;l<=u;l++){let e=o.x+(s.x-o.x)*l/u,d=o.y+(s.y-o.y)*l/u,f=o.z+(s.z-o.z)*l/u,p=Math.hypot(e,d,f);if(p<=1e-6)continue;let m=e/p,h=d/p,g=f/p,_=t.length;t.push(m),n.push(h),r.push(g),i.push(c);let v=Math.asin(Math.max(-1,Math.min(1,h)))/E7,y=((Math.atan2(g,-m)/E7-180+180)%360+360)%360,b=Math.min(17,Math.max(0,Math.floor((v+90)/10))),x=Math.min(35,Math.max(0,Math.floor(y/10)));a[b*w7+x].push(_)}}});let c=new Int32Array(649),l=0;for(let e=0;e<a.length;e++)c[e]=l,l+=a[e].length;c[a.length]=l;let u=new Int32Array(l);for(let e=0;e<a.length;e++){let t=a[e],n=c[e];for(let e=0;e<t.length;e++)u[n++]=t[e]}return{cables:e,px:Float32Array.from(t),py:Float32Array.from(n),pz:Float32Array.from(r),owner:Uint16Array.from(i),offsets:c,items:u}}function t9(e,t,n,r,i){let a=e9(n),o=new J,s=new J,c=new ui;c.name=`hover`;let l=(e,t)=>{let n=new nc({color:e,transparent:!0,opacity:t,depthWrite:!1});return n.toneMapped=!1,n},u=l(`#ffffff`,.9),d=l(`#8abbff`,.95),f=l(`#ffffff`,1),p=null,m=null,h=document.createElement(`div`);h.className=`sol-tip`,h.hidden=!0,t.appendChild(h);let g=[],_=[],v=null,y=-1,b=null,x=null,S=null,C=-1,w=null,T=null,E=null,D=!1,O=!0,k=0,A=0,j=``,M=!1,N=new fd,P=new q,F=new J,I=new ao(new J,1),L=new sr,R=new J,z=e.renderer.domElement,ee=z.getBoundingClientRect(),te=()=>{ee=z.getBoundingClientRect()},B=typeof ResizeObserver<`u`?new ResizeObserver(te):null;B?.observe(z),window.addEventListener(`resize`,te);function ne(t,n){let r=null,i=-1;if(ee.width<=0||ee.height<=0)return{server:r,cable:i};if(P.set((t-ee.left)/ee.width*2-1,-((n-ee.top)/ee.height)*2+1),N.setFromCamera(P,e.camera),N.ray.intersectSphere(I,F)){F.applyMatrix4(L.copy(e.globeGroup.matrixWorld).invert()).normalize();let t=.004+.011*(e.camera.position.length()-1),n=Math.cos(t*1.8);for(let e=0;e<_.length;e++){let t=_[e].dot(F);t>n&&(n=t,r=g[e].anchor.id)}if(r===null&&a.owner.length>0){n=Math.cos(t);let e=Math.asin(Math.max(-1,Math.min(1,F.y)))/E7,r=((Math.atan2(F.z,-F.x)/E7-180+180)%360+360)%360,o=Math.min(17,Math.max(0,Math.floor((e+90)/10))),s=Math.min(35,Math.max(0,Math.floor(r/10)));for(let e=-1;e<=1;e++){let t=o+e;if(!(t<0||t>=T7))for(let e=-1;e<=1;e++){let r=(s+e+w7)%w7,o=t*w7+r,c=a.offsets[o+1];for(let e=a.offsets[o];e<c;e++){let t=a.items[e],r=a.px[t]*F.x+a.py[t]*F.y+a.pz[t]*F.z;r>n&&(n=r,i=a.owner[t])}}}}}return{server:r,cable:i}}function V(){S=null,C=-1,w=null}let re=e=>{e.pointerType===`mouse`?((E=e.buttons===0?{x:e.clientX,y:e.clientY}:null)&&V(),D=!0):T&&Math.hypot(e.clientX-T.x,e.clientY-T.y)>S7&&(T=null,C>=0&&(V(),D=!0,i?.onDirty?.()))},ie=()=>{E=null,D=!0,i?.onDirty?.()},H=e=>{E=null,e.pointerType===`mouse`?V():T={x:e.clientX,y:e.clientY,t:performance.now()},D=!0},ae=e=>{if(e.pointerType===`mouse`||!T)return;let t=performance.now()-T.t,n=Math.hypot(e.clientX-T.x,e.clientY-T.y);if(T=null,t>C7||n>S7)return;let i=ne(e.clientX,e.clientY);i.server?(S=i.server,C=-1,w={x:e.clientX,y:e.clientY},x!==i.server&&(x=i.server,r(i.server))):i.cable>=0?(S=null,C=i.cable,w={x:e.clientX,y:e.clientY},x!==null&&(x=null,r(null))):(V(),x!==null&&(x=null,r(null))),D=!0},oe=()=>{T=null};z.addEventListener(`pointermove`,re),z.addEventListener(`pointerleave`,ie),z.addEventListener(`pointerdown`,H),z.addEventListener(`pointerup`,ae),z.addEventListener(`pointercancel`,oe);function se(e){e&&(c.remove(e),e.traverse(e=>e.geometry?.dispose()))}function ce(e,t,n){let r=l0(e,t,x7,Math.max(48,Math.min(360,Math.round(t*220))),n);return r.renderOrder=6,r.frustumCulled=!1,r}function le(e){se(m),m=null;let t=e===null?-1:g.findIndex(t=>t.anchor.id===e);if(t<0)return;m=new ui;let n=_[t];m.add(ce(n,.006,f),ce(n,.013,f)),g[t].maxKm<_x&&m.add(ce(n,g[t].maxKm/T1,d)),c.add(m)}function ue(e){if(se(p),p=null,e<0||e>=a.cables.length)return;let t=[],n=1.005;for(let r of a.cables[e].lines)for(let e=0;e+3<r.length;e+=2){n0(r[e+1],r[e],1,o),n0(r[e+3],r[e+2],1,s);let i=Math.max(1,Math.ceil(o.angleTo(s)/b7)),a=o.clone();for(let e=1;e<=i;e++){let r=o.clone().lerp(s,e/i);r.lengthSq()<=1e-12||(r.normalize(),t.push(a.x*n,a.y*n,a.z*n,r.x*n,r.y*n,r.z*n),a=r)}}let r=new go;r.setAttribute(`position`,new to(t,3)),p=new mc(r,u),p.renderOrder=4,p.frustumCulled=!1,c.add(p)}function de(e,t){let n=document.createElement(`div`);n.className=`sol-tip-row`;let r=document.createElement(`span`);r.className=`sol-tip-key`,r.textContent=e;let i=document.createElement(`span`);return i.textContent=t,n.append(r,i),n}let fe=new Map;function pe(e){let t=g.find(t=>t.anchor.id===e);t&&(h.replaceChildren(...Sx(t,fe.get(e))),O=!0)}function me(e){let t=a.cables[e];if(!t)return;let n=Q();if(function(e){let t=document.createElement(`div`);t.className=`sol-tip-title`,t.textContent=e,h.replaceChildren(t)}(t.name||n.tipUnnamedCable),t.km){let e=`${Math.round(eb(t.km)).toLocaleString(`en-US`)} ${E6()}`;h.append(de(t.approximate?n.tipApproxLength:n.tipMapped,t.approximate?`~${e}`:e))}t.operator&&h.append(de(n.tipOperator,t.operator)),O=!0}function he(){M||(v?(pe(v),D=!0,i?.onDirty?.()):y>=0&&(me(y),D=!0,i?.onDirty?.()))}let ge=nb(he),_e=sv(he);function ve(e,t){O&&=(k=h.offsetWidth,A=h.offsetHeight,!1);let n=Math.min(window.innerWidth-k-8,e+16),r=t+18+A>window.innerHeight-8?t-A-12:t+18;h.style.transform=`translate(${Math.max(8,n)}px, ${Math.max(8,r)}px)`}return{object:c,update:function(){if(M||!D&&!(E&&e.isBusy())&&(!b&&!S||E))return;D=!1;let t=null,n=-1;if(E){let e=ne(E.x,E.y);t=e.server,n=e.cable,t!==x&&(x=t,r(t))}let i=t??b??S;i!==v&&(v=i,le(i),i&&pe(i));let a=i?-1:E?n:C;a!==y&&(y=a,ue(a),a>=0&&me(a));let o=t||n>=0?`pointer`:``;if(o!==j&&(j=o,z.style.cursor=o),v&&!t){let t=g.findIndex(e=>e.anchor.id===v),n=t>=0?_[t]:null,r=n?R.copy(n).applyMatrix4(e.globeGroup.matrixWorld):null;r&&r.dot(e.camera.position)>1.02?(r.project(e.camera),h.hidden=!1,ve(ee.left+(r.x*.5+.5)*ee.width,ee.top+(-r.y*.5+.5)*ee.height)):h.hidden=!0}else y>=0&&!E&&w?(h.hidden=!1,ve(w.x,w.y)):(v||y>=0)&&E?(h.hidden=!1,ve(E.x,E.y)):h.hidden=!0},setServers(e){g=e,_=e.map(e=>n0(e.anchor.lat,e.anchor.lon,1)),e.length===0&&(V(),b=null,x=null,h.hidden=!0),v&&!e.some(e=>e.anchor.id===v)?(b=null,S=null,v=null,le(null)):v&&(le(v),pe(v)),D=!0},setCables(e){a=e9(e),y>=e.length?(y=-1,C=-1,ue(-1)):y>=0&&(ue(y),me(y)),D=!0},setDetours(e){fe=e,v&&(pe(v),D=!0)},focus(e){b=e,e&&V(),D=!0},dispose(){M=!0,ge(),_e(),z.removeEventListener(`pointermove`,re),z.removeEventListener(`pointerleave`,ie),z.removeEventListener(`pointerdown`,H),z.removeEventListener(`pointerup`,ae),z.removeEventListener(`pointercancel`,oe),window.removeEventListener(`resize`,te),B?.disconnect(),se(p),se(m),u.dispose(),d.dispose(),f.dispose(),h.remove()}}}var n9=1.022,r9=1.024,i9=`#5ce09a`,a9=`
uniform float uSize;
uniform float uPixelRatio;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPixelRatio;
}
`,o9=`
uniform vec3 uColor;
void main() {
  float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
  if (d > 1.0) discard;
  float halo = (1.0 - smoothstep(0.42, 1.0, d)) * 0.45;
  float darkRing = (1.0 - smoothstep(0.58, 0.68, d)) * smoothstep(0.42, 0.5, d);
  float core = 1.0 - smoothstep(0.36, 0.5, d);
  vec3 dark = vec3(0.0056, 0.007, 0.009);
  vec3 col = mix(uColor, dark, darkRing);
  col = mix(col, uColor, core);
  float alpha = max(max(halo, darkRing * 0.95), core);
  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}
`;function s9(e,t){let n=new ui;n.name=`truth`;let r=new nc({color:i9,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),i=new nc({color:i9,transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1}),a=new dl({vertexShader:a9,fragmentShader:o9,uniforms:{uColor:{value:new X(i9)},uSize:{value:18},uPixelRatio:{value:e.renderer.getPixelRatio()}},transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1}),o=document.createElement(`div`);o.className=`sol-truth-pins`,o.hidden=!0;let s=document.createElement(`div`);s.className=`sol-truth-pin is-gps`;let c=document.createElement(`span`);c.className=`sol-truth-pin-dot`,c.setAttribute(`aria-hidden`,`true`);let l=document.createTextNode(Q().pinYouGps);s.append(c,l);let u=document.createElement(`div`);u.className=`sol-truth-pin is-est`;let d=document.createElement(`span`);d.className=`sol-truth-pin-ring`,d.setAttribute(`aria-hidden`,`true`);let f=document.createTextNode(Q().pinEstimate);u.append(d,f),sv(()=>{l.textContent=Q().pinYouGps,f.textContent=Q().pinEstimate}),o.append(u,s),t.append(o);let p=!1,m=new J,h=new J,g=new J,_=new J,v=new J,y=new J,b=new J,x=new J,S=new J,C=new J,w=new J,T=new J(NaN,NaN,NaN),E=new fn(NaN,NaN,NaN,NaN),D=-1,O=-1,k=NaN,A=!0;function j(){p=!1,A=!0,o.hidden=!0;for(let e of[...n.children])n.remove(e),e.geometry?.dispose()}function M(n){if(!p)return;a.uniforms.uPixelRatio.value=n??e.renderer.getPixelRatio();let r=t.clientWidth||(typeof window<`u`?window.innerWidth:0),i=t.clientHeight||(typeof window<`u`?window.innerHeight:0);if(r<=0||i<=0)return;let o=e.camera.position,c=e.camera.quaternion,l=e.camera.projectionMatrix.elements[9];if(!A&&r===D&&i===O&&o.distanceToSquared(T)<1e-12&&Math.abs(c.dot(E))>1-1e-12&&Math.abs(l-k)<1e-6)return;A=!1,D=r,O=i,k=l,T.copy(o),E.copy(c);let d=e.globeGroup.matrixWorld;v.copy(m).applyMatrix4(d),b.copy(g).transformDirection(d);let f=S.copy(o).sub(v).normalize().dot(b)>.08;y.copy(h).applyMatrix4(d),x.copy(_).transformDirection(d);let j=S.copy(o).sub(y).normalize().dot(x)>.08;C.copy(v).project(e.camera),w.copy(y).project(e.camera);let M=(C.x*.5+.5)*r,N=(-C.y*.5+.5)*i,P=(w.x*.5+.5)*r,F=(-w.y*.5+.5)*i,I=f&&M>-80&&M<r+80&&N>-40&&N<i+40,L=j&&P>-80&&P<r+80&&F>-40&&F<i+40,R=1,z=-.35;if(I&&L){let e=M-P,t=N-F,n=Math.hypot(e,t);n>=4&&(R=e/n,z=t/n)}let ee=R>=0?`0%`:`-100%`,te=R>=0?`-100%`:`0%`,B=R>=0?1:-1;I?(s.hidden=!1,s.style.transform=`translate(${(M+B*16).toFixed(1)}px, ${(N+z*10).toFixed(1)}px) translate(${ee}, -50%)`):s.hidden=!0,L?(u.hidden=!1,u.style.transform=`translate(${(P-B*16).toFixed(1)}px, ${(F-z*10).toFixed(1)}px) translate(${te}, -50%)`):u.hidden=!0}return{object:n,show:function(e,t){j(),p=!0,o.hidden=!1;let s=n0(e.lat,e.lon,1),c=n0(t.lat,t.lon,1);g.copy(s),_.copy(c),m.copy(s).multiplyScalar(r9),h.copy(c).multiplyScalar(r9);let l=l0(s,.015,n9,48,i);l.renderOrder=15,l.frustumCulled=!1,n.add(l);let u=new go;u.setAttribute(`position`,new to([m.x,m.y,m.z],3));let d=new xc(u,a);d.name=`truth-gps-dot`,d.renderOrder=16,d.frustumCulled=!1,n.add(d);let f=s.angleTo(c),v=Math.sin(f),y=f>Math.PI-.001,b=new J;y&&(b.set(0,1,0).cross(c),b.lengthSq()<1e-8&&b.set(1,0,0).cross(c),b.normalize());let x=Math.max(2,Math.ceil(f/.01)),S=new Float32Array((x+1)*3),C=new J;for(let e=0;e<=x;e++){let t=e/x;e===0?C.copy(c):e===x?C.copy(s):f<.001?C.copy(c).lerp(s,t).normalize():y?C.copy(c).multiplyScalar(Math.cos(t*f)).addScaledVector(b,Math.sin(t*f)).normalize():C.copy(c).multiplyScalar(Math.sin((1-t)*f)/v).addScaledVector(s,Math.sin(t*f)/v).normalize(),S[e*3]=C.x*n9,S[e*3+1]=C.y*n9,S[e*3+2]=C.z*n9}let w=new go;w.setAttribute(`position`,new Ta(S,3));let T=new uc(w,r);T.name=`truth-link-line`,T.renderOrder=15,T.frustumCulled=!1,n.add(T),M()},update:M,clear:j}}var c9=6371,l9=.1,u9=Math.cos(7500/c9),d9=Math.PI/180;function f9(e,t,n,r,i,a,o,s=!0){let c=e*r+t*i+n*a;if(c<u9||(c>1?c=1:c<-1&&(c=-1),s&&(!o(Math.asin(n>1?1:n<-1?-1:n)/d9,Math.atan2(t,e)/d9)||!o(Math.asin(a>1?1:a<-1?-1:a)/d9,Math.atan2(i,r)/d9))))return!1;let l=Math.acos(c),u=l*c9;if(u===0)return!0;if(u>7500)return!1;let d=Math.max(2,Math.ceil(u/25)),f=Math.sin(l),p=55/(u/d),m=l9*(d-1),h=0,g=0;for(let s=1;s<d;s++){let c=s/d,u=e,_=t,v=n;if(f>=1e-9){let o=Math.sin((1-c)*l)/f,s=Math.sin(c*l)/f;u=e*o+r*s,_=t*o+i*s,v=n*o+a*s}let y=Math.asin(v>1?1:v<-1?-1:v)/d9,b=Math.atan2(_,u)/d9;if(y>58&&y<72&&(b<-164||b>176))return!1;if(o(y,b))h=0;else if(h++,g++,h>p||g>m)return!1}return!0}var p9=Math.PI/180,m9=1.22,h9=1.95;function g9(e){let{step:t,cols:n,rows:r}=e.grid,i=c0(e.grid.bits),a=e.landGrid?e.landGrid:e.grid,o=e.landGrid?c0(e.landGrid.bits):i,s=e.nodeLat.length,c=e.hubNode.length,l=c0(e.hubAdj),u=(e,a)=>{let o=Math.min(r-1,Math.max(0,Math.floor((e+90)/t))),s=(Math.floor((a+180)/t)%n+n)%n,c=o*n+s;return(i[c>>3]>>(c&7)&1)==1},d=(e,t)=>{let n=Math.min(a.rows-1,Math.max(0,Math.floor((e+90)/a.step))),r=(Math.floor((t+180)/a.step)%a.cols+a.cols)%a.cols,i=n*a.cols+r;return(o[i>>3]>>(i&7)&1)==1},f=(e,t)=>{if(e===t)return!0;e>t&&([e,t]=[t,e]);let n=e*c-e*(e+1)/2+(t-e-1);return(l[n>>3]>>(n&7)&1)==1},p=new Float64Array(s),m=new Float64Array(s),h=new Float64Array(s);for(let t=0;t<s;t++){let n=Math.cos(e.nodeLat[t]*p9);p[t]=n*Math.cos(e.nodeLon[t]*p9),m[t]=n*Math.sin(e.nodeLon[t]*p9),h[t]=Math.sin(e.nodeLat[t]*p9)}let g=[];for(let t=0;t<s;t++)e.nodeHub[t]>=0&&g.push(t);let _=new Map,v=e.edges.length/5;for(let t=0;t<v;t++){let n=e.edges[t*5],r=e.edges[t*5+1],i=e.edges[t*5+2],a=n<r?n:r,o=`${a},${n<r?r:n}`,s=_.get(o);(!s||i<s[0])&&_.set(o,[i,t,a])}let y=Array.from({length:s},()=>[]);for(let[e,[t,n]]of _){let r=e.indexOf(`,`),i=Number(e.slice(0,r)),a=Number(e.slice(r+1));y[i].push(a,t,n),y[a].push(i,t,n)}let b=e=>{let t=Math.cos(e.lat*p9);return[t*Math.cos(e.lon*p9),t*Math.sin(e.lon*p9),Math.sin(e.lat*p9)]},x=(e,t,n,r,i,a)=>{let o=e*r+t*i+n*a;return T1*Math.acos(o>1?1:o<-1?-1:o)},S=new Map,C=(t,n,r,i)=>{let a=`${t.lat.toFixed(3)},${t.lon.toFixed(3)}`,o=S.get(a);if(o)return o;if(o=new Uint8Array(c),d(t.lat,t.lon))for(let t=0;t<c;t++){let a=e.hubNode[t];f9(n,r,i,p[a],m[a],h[a],d,!1)&&(o[t]=1)}if(S.size>=4e3){let e=S.keys().next().value;e!==void 0&&S.delete(e)}return S.set(a,o),o},w=t=>({lat:e.nodeLat[t],lon:e.nodeLon[t]});return{isLand:u,routesFrom:function(t,n){let r=b(t),i=new Float64Array(s).fill(1/0),a=new Float64Array(s).fill(1/0),o=new Int32Array(s).fill(-2),c=new Int32Array(s).fill(-1),l=new Uint8Array(s),u=C(t,r[0],r[1],r[2]);for(let t of g){if(!u[e.nodeHub[t]])continue;let n=x(r[0],r[1],r[2],p[t],m[t],h[t]);a[t]=n,i[t]=n*m9,o[t]=-1}for(;;){let t=-1,n=1/0;for(let e=0;e<s;e++)!l[e]&&i[e]<n&&(n=i[e],t=e);if(t<0)break;l[t]=1;let r=a[t],u=y[t];for(let e=0;e<u.length;e+=3){let s=u[e],l=u[e+1],d=n+l;d<i[s]&&(i[s]=d,a[s]=r+l,o[s]=t,c[s]=u[e+2])}let d=e.nodeHub[t];if(!(d<0))for(let s of g){if(l[s]||!f(d,e.nodeHub[s]))continue;let u=x(p[t],m[t],h[t],p[s],m[s],h[s]),g=n+u*m9;g<i[s]&&(i[s]=g,a[s]=r+u,o[s]=t,c[s]=-1)}}return n.map(n=>{let s=b(n),l=x(r[0],r[1],r[2],s[0],s[1],s[2]),u=f9(r[0],r[1],r[2],s[0],s[1],s[2],d),f=u?l*m9:1/0,_=u?l:1/0,v=-1,y=C(n,s[0],s[1],s[2]);for(let t of g){if(!y[e.nodeHub[t]]||i[t]===1/0)continue;let n=x(p[t],m[t],h[t],s[0],s[1],s[2]),r=i[t]+n*m9;r<f&&(f=r,_=a[t]+n,v=t)}if(_===1/0||_>l*h9)return null;if(v<0)return{km:l,directKm:l,hops:[{kind:`land`,from:t,to:n,km:l}]};let S=[{kind:`land`,from:w(v),to:n,km:_-a[v]}];for(let n=v;;){let r=o[n];if(r===-1){S.push({kind:`land`,from:t,to:w(n),km:a[n]});break}let i=c[n];i<0?S.push({kind:`land`,from:w(r),to:w(n),km:a[n]-a[r]}):S.push({kind:`cable`,from:w(r),to:w(n),km:e.edges[i*5+2],cable:e.edges[i*5+3],line:e.edges[i*5+4],reverse:e.edges[i*5]!==r}),n=r}return S.reverse(),{km:Math.max(_,l),directKm:l,hops:S.filter(e=>e.km>.001||e.kind===`cable`)}})}}}var _9=`modulepreload`,v9=function(e){return`/roughly-here/`+e},y9={},b9={},x9=function(e){return e.pathname.endsWith(`.css`)},S9=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},C9=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=v9(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=x9(i);return S9(y9,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?b9[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:_9,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete b9[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(b9[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},w9=e=>{let t=e===`light`?`light`:`dark`;document.documentElement.dataset.theme=t,document.documentElement.style.colorScheme=t,window.dispatchEvent(new CustomEvent(`devon-theme-change`,{detail:t}))};w9(new URLSearchParams(window.location.search).get(`theme`)===`light`?`light`:`dark`),window.addEventListener(`message`,e=>{e.origin===window.location.origin&&e.data&&e.data.type===`devon-theme`&&w9(e.data.theme)});var T9=new URLSearchParams(location.search),E9=T9.has(`2d`);if(T9.has(`sim`)){my.mode=`simulated`;let e=fy.find(e=>e.name.toLowerCase()===(T9.get(`sim`)??``).toLowerCase());e&&(my.trueCity=e.name);let t=fy.find(e=>e.name.toLowerCase()===(T9.get(`vpn`)??``).toLowerCase());my.vpnEnabled=!!t,t&&(my.vpnClaimCity=t.name)}var eS=5,tS=1200,nS=1300,rS=15e3;(async function(){let e=document.getElementById(`globe`),t=document.getElementById(`ui`),n=!1,r=()=>{},i=e=>{},a,o=null,s=null,c=null,l=null,u=null;if(!E9){let n=null,i=null;try{n=oy(e,{onDirty:()=>r(),onBeforeSnapshot:e=>c?.(e),onAfterSnapshot:e=>l?.(e)});let a=b6();n.globeGroup.add(a.object);let s=l7(n,e,{onDirty:()=>r()});n.globeGroup.add(s.object);let d=y7();n.globeGroup.add(d.object),i=t9(n,t,[],e=>o?.highlightServer(e),{onDirty:()=>r()}),n.globeGroup.add(i.object);let f=s9(n,e);n.globeGroup.add(f.object),n.render(),u={globe:n,heat:a,labels:s,routes:d,hover:i,truthMark:f}}catch(r){s=r;try{i?.dispose()}catch{}try{n?.renderer.dispose()}catch{}e.replaceChildren();for(let e of t.querySelectorAll(`.sol-tip`))e.remove();u=null}}if(u){let{globe:e,heat:t,labels:s,routes:d,hover:f,truthMark:p}=u,m=null,h=0,g=performance.now(),_=0,v=g,y=!0,b=0,x=!1,S=2,C=g;c=e=>{t.update((performance.now()-C)/1e3,0,e),p.update(e),s.forceUpdate?.()},l=e=>{t.update((performance.now()-C)/1e3,0,e),p.update(e),s.forceUpdate?.()},r=()=>{v=performance.now(),y=!0,document.hidden||h||(g=v,h=requestAnimationFrame(T))};let w=()=>{v=performance.now(),document.hidden||h||(g=v,h=requestAnimationFrame(T))};i=e=>{x=e,r()};function T(n){if(h=0,document.hidden)return;let r=e.isBusy()||!t.isSettled()||!d.isSettled()||x,i=dy({hidden:document.hidden,busy:r,reducedMotion:g0(),idleMs:Math.max(0,n-v),emaRenderMs:b,currentPixelRatio:S});if(i.maxPixelRatio!==S&&(S=i.maxPixelRatio,e.setMaxPixelRatio(i.maxPixelRatio)),!y&&i.pause)return;if(!y&&_>0&&n-_<i.minIntervalMs){h=requestAnimationFrame(T);return}y=!1;let a=Math.min(.1,Math.max(0,(n-g)/1e3));g=n,_=n;let o=(n-C)/1e3;e.update(o,a),m?.(o,a),t.update(o,a,e.renderer.getPixelRatio()),d.update(o,a),f.update(),p.update(),s.update();let c=performance.now();if(e.render(),!e.isContextLost()){let e=Math.min(100,performance.now()-c);b=b===0?e:b*.85+e*.15}let l=e.isBusy()||!t.isSettled()||!d.isSettled()||x;(!dy({hidden:document.hidden,busy:l,reducedMotion:g0(),idleMs:Math.max(0,n-v),emaRenderMs:b,currentPixelRatio:S}).pause||y)&&(h=requestAnimationFrame(T))}C3().then(t=>{e.globeGroup.add(t.object),m=t.update,r()}).catch(e=>console.error(`cables failed to load`,e));for(let t of[`pointerdown`,`wheel`])e.renderer.domElement.addEventListener(t,()=>{n=!0,o?.dismissFooter(),r()},{passive:!0});e.renderer.domElement.addEventListener(`pointermove`,w,{passive:!0});for(let e of[`touchstart`,`keydown`,`resize`])window.addEventListener(e,r,{passive:!0});(function(e){return h0?.addEventListener?.(`change`,e),()=>h0?.removeEventListener?.(`change`,e)})(()=>r()),document.addEventListener(`visibilitychange`,()=>{document.hidden?h&&=(cancelAnimationFrame(h),0):r()}),r(),a={isFallback:!1,setResults(e,n){f.setServers(e),t.setResults(n?n.calibrated:e,n),r()},setVpn(e){t.setVpn(e),r()},setTruth(e,t){e&&t?p.show(e,t):p.clear(),r()},setHoverServer(e){f.focus(e),r()},setCables(e){f.setCables(e),r()},setRoutes(e,t,n){d.show(e,t,n),r()},setDetours(e){f.setDetours(e),r()},flyTo(t,n){e.flyTo(t,n),r()},zoomBy(t){e.zoomBy(t),r()},cameraDistance:()=>e.camera.position.length(),setSpin(t){e.setSpin(t),r()},setVerticalOffset(t){e.setVerticalOffset(t),r()},snapshot(t,n,r){let i=p.object.visible,a=f.object.visible;r?.includeTruth===!1&&(p.object.visible=!1),f.object.visible=!1;try{return e.snapshot(t,n,r)}finally{p.object.visible=i,f.object.visible=a}},reset(){f.setServers([]),p.clear(),d.clear(),t.reset(),r()}}}else{s&&console.warn(`[roughly-here] WebGL unavailable, using 2D canvas fallback`,s);let{createFallback2D:r}=await C9(async()=>{let{createFallback2D:e}=await import(`./fallback2d-B0EI6T9-.js`);return{createFallback2D:e}},[]);a=r(e,t,{onInteract:()=>{n=!0,o?.dismissFooter()},onHoverServer:e=>o?.highlightServer(e)})}let d=()=>a.isFallback?E9?Q().note2d:Q().note2dFallback:``,f=()=>a.isFallback?Q().noteSim2d:Q().noteSim,p=null,m=[],h=null,g=0,_=null,v=null,y=null,b=`ready`,x=``,S=!1,C=!1,w=0,T=ux(),E=!1,D=[],O=0,k=[],A=null,j=0,M=-1/0,N=0,P=-1,F=_3().then(wy).catch(e=>console.warn(`[roughly-here] no population hint:`,e)),I=m3().then(e=>(m=e,e.length&&a.setCables(e),e)).catch(e=>(console.warn(`[roughly-here] cables data unavailable:`,e),[])),L=Promise.all([h3(),I]).then(([e,t])=>{if(t.length>0&&e.cableCount!==t.length)throw Error(`network.json is out of date: run npm run data`);p=g9(e),Sy(p),v&&ne(v.results,v.estimate)}).catch(e=>console.error(`cable network failed to load`,e));Promise.allSettled([F,L]).then(()=>setTimeout(e2,0));let R=e=>{b=e;let t=Q();H.setStatus(e===`ready`?t.statusReady:e===`measuring`?t.statusMeasuring:e===`refining`?t.statusRefining:e===`done`?t.statusDone:t.statusNoReplies)},z=e=>{x=e;let t=Q();H.setStage(e===`scanning`?t.stageScanning:e===`narrowing`?t.stageNarrowing:e===`refining`?t.stageRefining:e===`measuring`?t.stageMeasuring:``)},ee=e=>{C=e;let t=e?f():d(),n=w>0?Q().noteCoarseTimer(w):``;H.setNote(t&&n?`${t} · ${n}`:t||n)};function te(e){return e.radiusKm<600?2.45:e.radiusKm<1500?2.75:3.05}function B(e=!1){if(!h||!v)return;let t=i0(v.estimate.center,h);if(a.setTruth(h,v.estimate.center),H.setTruth({km:t,accuracyKm:h.accuracyKm}),my.mode!==`simulated`&&(T=dx(t),H.setHistory(T)),e){let e=function(e,t){let n=n0(e.lat,e.lon,1),r=n0(t.lat,t.lon,1),i=n.add(r);return i.lengthSq()<1e-6?t:r0(i)}(v.estimate.center,h),n=t<120?1.8:t<400?2:t<1200?2.25:2.55;a.flyTo(e,{durationMs:1100,distance:n})}}function ne(e,t){if(!p)return;let n=p.routesFrom(t.center,e.map(e=>e.anchor)).map((n,r)=>{if(n)return n;let i=i0(t.center,e[r].anchor);return{km:i,directKm:i,hops:[{kind:`land`,from:t.center,to:e[r].anchor,km:i}]}});a.setRoutes(n,e.map(e=>e.rttMs),m);let r=t.overheadMs??0,i=new Map;e.forEach((e,t)=>{let a=n[t].directKm;i.set(e.anchor.id,a<300?null:Math.max(1,(e.rttMs-r)/2*200/a))}),a.setDetours(i)}function V(e,t){if(n||e<eS)return;let r=performance.now();r-j<nS||A&&i0(A,t.center)<tS||(A={...t.center},j=r,a.flyTo(t.center,{durationMs:1200,distance:a.cameraDistance()}))}function re(){let e=Math.max(0,Math.ceil((rS-(performance.now()-M))/1e3));e!==P&&(P=e,H.setCooldown(e)),e<=0&&N&&(clearInterval(N),N=0)}function ie(){let e=my.mode!==`simulated`;if(e){if(performance.now()-M<rS){re();return}M=performance.now(),N&&clearInterval(N),P=-1,re(),N=window.setInterval(re,250)}_?.cancel(),g++,i(!0),Sb=-1/0;let t=E&&D.length>0?D.slice():null,r=!!(e&&t&&t.length>=4&&!T9.has(`all`)),o=0,s=t?Math.min(...t.map(e=>e.maxKm)):1/0;if(A=null,j=0,n=!1,v=null,y=null,h=null,a.reset(),H.reset(),t){a.setSpin(!1),k=t;let e=l3(t);a.setResults(t,e),H.seedPings(t),H.setEstimate(e)}else a.setSpin(!0),k=[];S=!1,w=0,H.setFailed(null),H.setFinal(!1),H.setIdle(!1),H.setTruth(null),H.setRecenterVisible(!1),R(`measuring`),z(e?r?`narrowing`:`scanning`:`measuring`);let c=e5.filter(e=>e.kind===`own`).length,l=e?T9.has(`all`)?e5.length:r?i5(e5.length-c,c):r5(e5.length-c,c):Math.min(py.length,Math.max(1,Math.round(Number(my.anchorCount))));H.setTotal(l);let u=(e,t,n,r)=>{let i=r??t.length;o=Math.max(o,i),k=t,a.setResults(t,n),H.addPing(e,i-1,l),H.setEstimate(n);let c=e.maxKm<s;c&&(s=e.maxKm),n8(e.maxKm,{tightest:c}),V(t.length,n)},d=(e,r,s)=>{if(i(!1),!r||t&&o===0){R(`none`),z(``),S=!0,H.setEstimate(null),H.setFailed(Q().failedTitle,Q().failedDetail),H.setRecenterVisible(!1);return}r8(),H.setTotal(t?o>0?o:l:e.length),a.setResults(e,r),H.setEstimate(r);let c=s?d3(r.calibrated):null;y=c,a.setVpn(c),H.setVpn(c),R(`done`),z(``),v={estimate:r,servers:e.length,results:e},E?(D=e.slice(),O=t?O+1:1,H.setAccumulate(!0,O)):(D=[],O=0,H.setAccumulate(!1,0)),my.mode!==`simulated`&&(T=function(e){let t=[...ux(),e].slice(-25);return lx(t),t}({at:Date.now(),city:r.nearestCity.name,country:r.nearestCity.country,lat:r.center.lat,lon:r.center.lon,radiusKm:r.radiusKm,reachKm:l8(r),overheadMs:r.overheadMs}),H.setHistory(T)),H.setFinal(!0),T9.has(`debug`)&&(window.roughlyHereDebug=e.map(e=>({id:e.anchor.id,lat:e.anchor.lat,lon:e.anchor.lon,u:e.anchor.uncertaintyKm??0,rtt:+e.rttMs.toFixed(2)}))),H.setShareable(!0),H.setRecenterVisible(!0),requestAnimationFrame(()=>{v?.estimate===r&&ne(e,r)}),B(),n||a.flyTo(r.center,{durationMs:1800,distance:te(r)}),a.setSpin(!1)};e?(ee(!1),_=e7({anchors:e5,seed:t??void 0,askAll:T9.has(`all`),onPing:u,onFail(){l=Math.max(0,l-1),H.setTotal(l)},onStage(e){e===`scouts`?z(`scanning`):e===`nearby`?z(`narrowing`):(z(`refining`),R(`refining`))},onCoarseTimer(e){w=e,ee(C)},onUpdate(e,t,n,r){typeof r==`number`&&(o=Math.max(o,r)),k=t,a.setResults(t,n),H.updatePing(e,typeof r==`number`?r-1:void 0,typeof r==`number`?l:void 0),H.setEstimate(n);let i=e.maxKm<s;i&&(s=e.maxKm),n8(e.maxKm,{tightest:i,subtle:!0})},onProgress(e){o=Math.max(o,e),H.setProgress(e,l)},onDone:(e,t)=>d(e,t,!1)})):(ee(!0),t&&(my.seed=Number(my.seed)+1),_=f3({trueLoc:function(){let e=s2(my.trueCity)??c2;return{lat:e.lat,lon:e.lon}}(),anchors:py,onPing(e,n,r){if(!t){u(e,n,r,n.length);return}let i=t.find(t=>t.anchor.id===e.anchor.id),c=t7(t,n),d=l3(c);if(!i)u(e,c,d,n.length);else if(e.rttMs<i.rttMs){o=Math.max(o,n.length),k=c,a.setResults(c,d),H.updatePing(e,n.length-1,l),H.setEstimate(d);let t=e.maxKm<s;t&&(s=e.maxKm),n8(e.maxKm,{tightest:t,subtle:!0})}else o=Math.max(o,n.length),k=c,H.setProgress(n.length,l)},onDone(e,n){if(t){let n=t7(t,e);d(n,l3(n),my.vpnEnabled===!0)}else d(e,n,my.vpnEnabled===!0)}}))}let H=wx(t,{onRun:ie,onReset:function(){_?.cancel(),_=null,g++,i(!1),v=null,y=null,h=null,D=[],O=0,H.setAccumulate(E,0),a.setSpin(!0),k=[],a.reset(),H.setTruth(null),H.reset(),S=!1,w=0,H.setFailed(null),H.setFinal(!1),z(``),H.setRecenterVisible(!1),R(`ready`),ee(my.mode===`simulated`),H.setIdle(!0)},onShare:function(e,t,n){if(!v)return Promise.resolve({text:``});if(e===`data`){let e=v.results.map(e=>({id:e.anchor.id,lat:e.anchor.lat,lon:e.anchor.lon,u:e.anchor.uncertaintyKm??0,rtt:+e.rttMs.toFixed(2)})),n=t?.includeTruth!==!1&&h?{lat:+h.lat.toFixed(1),lon:+h.lon.toFixed(1)}:null;return navigator.clipboard?.writeText?navigator.clipboard.writeText(JSON.stringify(n?{truth:n,run:e}:e)).then(()=>({text:Q().shareMsgMeasCopied}),()=>({text:Q().shareMsgMeasErr,error:!0})):Promise.resolve({text:Q().shareMsgMeasErr,error:!0})}let r=h?i0(v.estimate.center,h):void 0;return v8(a,v.estimate,v.servers,e,r,y,t,n)},sharePreview:e=>v?g8(a,v.estimate,v.servers,h?i0(v.estimate.center,h):void 0,y,e):null,shareCaption:e=>v?h8(v.estimate,h?i0(v.estimate.center,h):void 0,e):``,onHoverServer:e=>a.setHoverServer(e),onSelectServer:e=>{let t=k.find(t=>t.anchor.id===e);t&&(n=!0,a.flyTo(t.anchor,{durationMs:900,distance:Math.min(a.cameraDistance(),2.8)}),a.setHoverServer(e),H.highlightServer(e))},onCheckLocation:function(){if(!(`geolocation`in navigator))return H.setTruth(`unavailable`);let e=++g;H.setTruth(`asking`),navigator.geolocation.getCurrentPosition(t=>{e===g&&(h={lat:t.coords.latitude,lon:t.coords.longitude,accuracyKm:t.coords.accuracy/1e3},B(!0))},t=>{e===g&&(t.code===2?H.setTruth(`unavailable`):t.code===3?H.setTruth(`timeout`):H.setTruth(`denied`))},{enableHighAccuracy:!0,timeout:2e4,maximumAge:6e5})},onZoom:e=>{n=!0,a.zoomBy(e===`in`?.8:1.25)},onRecenter:()=>{v&&a.flyTo(v.estimate.center,{durationMs:1100,distance:te(v.estimate)})},onClearHistory:()=>{fx(),T=[],H.setHistory(T)},onToggleAccumulate:e=>{E=e,e?D.length===0&&v&&(D=v.results.slice(),O=1):(D=[],O=0),H.setAccumulate(E,O)},onViewportOffset:e=>a.setVerticalOffset(e)});o=H,H.setHistory(T),sv(()=>{R(b),z(x),ee(C),S&&H.setFailed(Q().failedTitle,Q().failedDetail),r()}),nb(()=>r()),my.mode===`simulated`?ie():(R(`ready`),ee(!1),H.setIdle(!0))})().catch(function(e){console.error(`[roughly-here] boot failed`,e);let t=document.getElementById(`ui`);if(!t||t.querySelector(`.sol-hud`))return;let n=document.createElement(`main`);n.style.cssText=`position:fixed;inset:0;display:grid;place-items:center;padding:24px;pointer-events:auto;background:#111418;color:#f6f7f9;font-family:Inter,system-ui,sans-serif;`;let r=document.createElement(`div`);r.style.cssText=`max-width:460px;width:100%;padding:22px 24px;background:#1c2127;border:1px solid #383e47;border-radius:2px;line-height:1.5;`;let i=document.createElement(`h1`);i.style.cssText=`margin:0 0 8px;font-size:18px;font-weight:600;`,i.textContent=`Roughly Here could not start`;let a=document.createElement(`p`);a.style.cssText=`margin:0 0 14px;color:#abb3bf;font-size:13px;`,a.textContent=`Your browser hit a rendering or startup error. Try reloading, or open the lightweight 2D mode.`;let o=document.createElement(`div`);o.style.cssText=`display:flex;gap:10px;align-items:center;flex-wrap:wrap;`;let s=document.createElement(`button`);s.type=`button`,s.textContent=`Reload`,s.style.cssText=`padding:7px 14px;border:1px solid #2d72d2;border-radius:2px;background:#2d72d2;color:#fff;font:inherit;font-size:13px;cursor:pointer;`,s.addEventListener(`click`,()=>location.reload());let c=document.createElement(`a`);c.href=`?2d`,c.textContent=`Open 2D mode`,c.style.cssText=`color:#8abbff;font-size:13px;text-decoration:underline;text-underline-offset:2px;`,o.append(s,c),r.append(i,a,o),n.append(r),t.replaceChildren(n)});export{cv as a,bv as i,nb as n,sv as o,yv as r,Q as s,Sx as t};