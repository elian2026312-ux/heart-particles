(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gf="187",N1=0,pp=1,I1=2,Ll=1,D1=2,Za=3,fs=0,wn=1,Ni=2,as=0,to=1,Ui=2,mp=3,gp=4,F1=5,$s=100,U1=101,O1=102,B1=103,k1=104,z1=200,G1=201,H1=202,V1=203,Y0=204,K0=205,W1=206,X1=207,$1=208,q1=209,Y1=210,K1=211,Z1=212,J1=213,Q1=214,qu=0,Yu=1,Ku=2,co=3,Zu=4,Ju=5,Qu=6,ju=7,Z0=0,j1=1,ex=2,ar=0,_f=1,vf=2,xf=3,Sc=4,Sf=5,Mf=6,yf=7,J0=300,ra=301,uo=302,eu=303,tu=304,ho=1e3,er=1001,eh=1002,_n=1003,tx=1004,Ko=1005,bn=1006,nu=1007,tr=1008,Kn=1009,Q0=1010,j0=1011,fo=1012,Ef=1013,Oi=1014,vi=1015,Nn=1016,bf=1017,wf=1018,sa=1020,eg=35902,tg=35899,ng=1021,ig=1022,xi=1023,Or=1026,Nr=1027,Tf=1028,Af=1029,ds=1030,Rf=1031,Cf=1033,Nl=33776,Il=33777,Dl=33778,Fl=33779,th=35840,nh=35841,ih=35842,rh=35843,sh=36196,ah=37492,oh=37496,lh=37488,ch=37489,$l=37490,uh=37491,hh=37808,fh=37809,dh=37810,ph=37811,mh=37812,gh=37813,_h=37814,vh=37815,xh=37816,Sh=37817,Mh=37818,yh=37819,Eh=37820,bh=37821,wh=36492,Th=36494,Ah=36495,Rh=36283,Ch=36284,ql=36285,Ph=36286,nx=3200,Lh=0,ix=1,Pr="",Cn="srgb",Yl="srgb-linear",Kl="linear",Tt="srgb",iu=7680,rx=519,sx=512,ax=513,ox=514,rg=515,lx=516,cx=517,sg=518,ag=519,ux=35044,Ul=35048,_p="300 es",Si=2e3,po=2001;function hx(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Zl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function fx(){const t=Zl("canvas");return t.style.display="block",t}const vp={};function xp(...t){const e="THREE."+t.shift();console.log(e,...t)}function og(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function qe(...t){t=og(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function yt(...t){t=og(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Zs(...t){const e=t.join(" ");e in vp||(vp[e]=!0,qe(...t))}function dx(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const px={[qu]:qu,[Ku]:Qu,[Zu]:Zu,[co]:Ju,[Yu]:Yu,[Qu]:Ku,[ju]:ju,[Ju]:co};class xs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sp=1234567;const no=Math.PI/180,mo=180/Math.PI;function Ss(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[t&255]+Mn[t>>8&255]+Mn[t>>16&255]+Mn[t>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[n&63|128]+Mn[n>>8&255]+"-"+Mn[n>>16&255]+Mn[n>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function at(t,e,n){return Math.max(e,Math.min(n,t))}function Pf(t,e){return(t%e+e)%e}function mx(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function gx(t,e,n){return t!==e?(n-t)/(e-t):0}function io(t,e,n){return(1-n)*t+n*e}function _x(t,e,n,i){return io(t,e,1-Math.exp(-n*i))}function vx(t,e=1){return e-Math.abs(Pf(t,e*2)-e)}function xx(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function Sx(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function Mx(t,e){return t+Math.floor(Math.random()*(e-t+1))}function yx(t,e){return t+Math.random()*(e-t)}function Ex(t){return t*(.5-Math.random())}function bx(t){t!==void 0&&(Sp=t);let e=Sp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wx(t){return t*no}function Tx(t){return t*mo}function Ax(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function Rx(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function lg(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Cx(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),u=a((e+i)/2),h=s((e-i)/2),f=a((e-i)/2),d=s((i-e)/2),p=a((i-e)/2);switch(r){case"XYX":t.set(o*u,l*h,l*f,o*c);break;case"YZY":t.set(l*f,o*u,l*h,o*c);break;case"ZXZ":t.set(l*h,l*f,o*u,o*c);break;case"XZX":t.set(o*u,l*p,l*d,o*c);break;case"YXY":t.set(l*d,o*u,l*p,o*c);break;case"ZYZ":t.set(l*p,l*d,o*u,o*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Lf(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cg(t,e){if(e.constructor===Float32Array)return t;const n=Lf(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function ug(t,e){if(e.constructor===Float32Array)return t;const n=Lf(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const os={DEG2RAD:no,RAD2DEG:mo,generateUUID:Ss,clamp:at,euclideanModulo:Pf,mapLinear:mx,inverseLerp:gx,lerp:io,damp:_x,pingpong:vx,smoothstep:xx,smootherstep:Sx,randInt:Mx,randFloat:yx,randFloatSpread:Ex,seededRandom:bx,degToRad:wx,radToDeg:Tx,isPowerOfTwo:Ax,ceilPowerOfTwo:Rx,floorPowerOfTwo:lg,setQuaternionFromProperEuler:Cx,normalize:ug,denormalize:cg};class oe{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bi{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[a+0],d=s[a+1],p=s[a+2],v=s[a+3];if(h!==v||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*v;g<0&&(f=-f,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){const y=Math.acos(g),w=Math.sin(y);m=Math.sin(m*y)/w,o=Math.sin(o*y)/w,l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+v*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+v*o;const y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return e[n]=o*p+u*h+l*d-c*f,e[n+1]=l*p+u*f+c*h-o*d,e[n+2]=c*p+u*d+o*f-l*h,e[n+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),f=l(i/2),d=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],h=n[10],f=i+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>h){const d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-i-h);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Mp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Mp.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*n-s*r),h=2*(s*i-a*n);return this.x=n+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this.z=at(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this.z=at(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ru.copy(this).projectOnVector(e),this.sub(ru)}reflect(e){return this.sub(ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ru=new C,Mp=new Bi;class je{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],v=r[0],g=r[3],m=r[6],y=r[1],w=r[4],x=r[7],R=r[2],T=r[5],_=r[8];return s[0]=a*v+o*y+l*R,s[3]=a*g+o*w+l*T,s[6]=a*m+o*x+l*_,s[1]=c*v+u*y+h*R,s[4]=c*g+u*w+h*T,s[7]=c*m+u*x+h*_,s[2]=f*v+d*y+p*R,s[5]=f*g+d*w+p*T,s[8]=f*m+d*x+p*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,p=n*h+i*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=h*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=f*v,e[4]=(u*n-r*l)*v,e[5]=(r*s-o*n)*v,e[6]=d*v,e[7]=(i*l-c*n)*v,e[8]=(a*n-i*s)*v,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(su.makeScale(e,n)),this}rotate(e){return Zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(su.makeRotation(-e)),this}translate(e,n){return Zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(su.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const su=new je,yp=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ep=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Px(){const t={enabled:!0,workingColorSpace:Yl,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Tt&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(r.r=Js(r.r),r.g=Js(r.g),r.b=Js(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pr?Kl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Yl]:{primaries:e,whitePoint:i,transfer:Kl,toXYZ:yp,fromXYZ:Ep,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:yp,fromXYZ:Ep,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),t}const dt=Px();function or(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Js(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ls;class Lx{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=Zl("canvas")),Ls.width=e.width,Ls.height=e.height;const r=Ls.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Zl("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=or(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(or(n[i]/255)*255):n[i]=or(n[i]);return{data:n,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nx=0;class Nf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(au(r[a].image)):s.push(au(r[a]))}else s=au(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function au(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Lx.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}let Ix=0;const ou=new C;class Tn extends xs{constructor(e=Tn.DEFAULT_IMAGE,n=Tn.DEFAULT_MAPPING,i=er,r=er,s=bn,a=tr,o=xi,l=Kn,c=Tn.DEFAULT_ANISOTROPY,u=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Ss(),this.name="",this.source=new Nf(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){qe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){qe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==J0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ho:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case eh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ho:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case eh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=J0;Tn.DEFAULT_ANISOTROPY=1;class Yt{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const w=(c+1)/2,x=(d+1)/2,R=(m+1)/2,T=(u+f)/4,_=(h+v)/4,b=(p+g)/4;return w>x&&w>R?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=T/i,s=_/i):x>R?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=T/r,s=b/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=_/s,r=b/s),this.set(i,r,s,n),this}let y=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this.z=at(this.z,e.z,n.z),this.w=at(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this.z=at(this.z,e,n),this.w=at(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dx extends xs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Yt(0,0,e,n),this.scissorTest=!1,this.viewport=new Yt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Tn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Nf(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends Dx{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class hg extends Tn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fx extends Tn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class At{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,s,a,o,l,c,u,h,f,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,u,h,f,d,p,v,g)}set(e,n,i,r,s,a,o,l,c,u,h,f,d,p,v,g){const m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*u,d=a*h,p=o*u,v=o*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=d+p*c,n[5]=f-v*c,n[9]=-o*l,n[2]=v-f*c,n[6]=p+d*c,n[10]=a*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,p=c*u,v=c*h;n[0]=f+v*o,n[4]=p*o-d,n[8]=a*c,n[1]=a*h,n[5]=a*u,n[9]=-o,n[2]=d*o-p,n[6]=v+f*o,n[10]=a*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,p=c*u,v=c*h;n[0]=f-v*o,n[4]=-a*h,n[8]=p+d*o,n[1]=d+p*o,n[5]=a*u,n[9]=v-f*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const f=a*u,d=a*h,p=o*u,v=o*h;n[0]=l*u,n[4]=p*c-d,n[8]=f*c+v,n[1]=l*h,n[5]=v*c+f,n[9]=d*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,p=o*l,v=o*c;n[0]=l*u,n[4]=v-f*h,n[8]=p*h+d,n[1]=h,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=d*h+p,n[10]=f-v*h}else if(e.order==="XZY"){const f=a*l,d=a*c,p=o*l,v=o*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=f*h+v,n[5]=a*u,n[9]=d*h-p,n[2]=p*h-d,n[6]=o*u,n[10]=v*h+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ux,e,Ox)}lookAt(e,n,i){const r=this.elements;return Wn.subVectors(e,n),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Sr.crossVectors(i,Wn),Sr.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Sr.crossVectors(i,Wn)),Sr.normalize(),Zo.crossVectors(Wn,Sr),r[0]=Sr.x,r[4]=Zo.x,r[8]=Wn.x,r[1]=Sr.y,r[5]=Zo.y,r[9]=Wn.y,r[2]=Sr.z,r[6]=Zo.z,r[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],y=i[3],w=i[7],x=i[11],R=i[15],T=r[0],_=r[4],b=r[8],z=r[12],I=r[1],N=r[5],L=r[9],P=r[13],E=r[2],O=r[6],G=r[10],k=r[14],H=r[3],F=r[7],$=r[11],q=r[15];return s[0]=a*T+o*I+l*E+c*H,s[4]=a*_+o*N+l*O+c*F,s[8]=a*b+o*L+l*G+c*$,s[12]=a*z+o*P+l*k+c*q,s[1]=u*T+h*I+f*E+d*H,s[5]=u*_+h*N+f*O+d*F,s[9]=u*b+h*L+f*G+d*$,s[13]=u*z+h*P+f*k+d*q,s[2]=p*T+v*I+g*E+m*H,s[6]=p*_+v*N+g*O+m*F,s[10]=p*b+v*L+g*G+m*$,s[14]=p*z+v*P+g*k+m*q,s[3]=y*T+w*I+x*E+R*H,s[7]=y*_+w*N+x*O+R*F,s[11]=y*b+w*L+x*G+R*$,s[15]=y*z+w*P+x*k+R*q,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15],y=l*d-c*f,w=o*d-c*h,x=o*f-l*h,R=a*d-c*u,T=a*f-l*u,_=a*h-o*u;return n*(v*y-g*w+m*x)-i*(p*y-g*R+m*T)+r*(p*w-v*R+m*_)-s*(p*x-v*T+g*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return n*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],y=n*o-i*a,w=n*l-r*a,x=n*c-s*a,R=i*l-r*o,T=i*c-s*o,_=r*c-s*l,b=u*v-h*p,z=u*g-f*p,I=u*m-d*p,N=h*g-f*v,L=h*m-d*v,P=f*m-d*g,E=y*P-w*L+x*N+R*I-T*z+_*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/E;return e[0]=(o*P-l*L+c*N)*O,e[1]=(r*L-i*P-s*N)*O,e[2]=(v*_-g*T+m*R)*O,e[3]=(f*T-h*_-d*R)*O,e[4]=(l*I-a*P-c*z)*O,e[5]=(n*P-r*I+s*z)*O,e[6]=(g*x-p*_-m*w)*O,e[7]=(u*_-f*x+d*w)*O,e[8]=(a*L-o*I+c*b)*O,e[9]=(i*I-n*L-s*b)*O,e[10]=(p*T-v*x+m*y)*O,e[11]=(h*x-u*T-d*y)*O,e[12]=(o*z-a*N-l*b)*O,e[13]=(n*N-i*z+r*b)*O,e[14]=(v*w-p*R-g*y)*O,e[15]=(u*R-h*w+f*y)*O,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,p=s*h,v=a*u,g=a*h,m=o*h,y=l*c,w=l*u,x=l*h,R=i.x,T=i.y,_=i.z;return r[0]=(1-(v+m))*R,r[1]=(d+x)*R,r[2]=(p-w)*R,r[3]=0,r[4]=(d-x)*T,r[5]=(1-(f+m))*T,r[6]=(g+y)*T,r[7]=0,r[8]=(p+w)*_,r[9]=(g-y)*_,r[10]=(1-(f+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Ns.set(r[0],r[1],r[2]).length();const o=Ns.set(r[4],r[5],r[6]).length(),l=Ns.set(r[8],r[9],r[10]).length();s<0&&(a=-a),pi.copy(this);const c=1/a,u=1/o,h=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,n.setFromRotationMatrix(pi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=Si,l=!1){const c=this.elements,u=2*s/(n-e),h=2*s/(i-r),f=(n+e)/(n-e),d=(i+r)/(i-r);let p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===Si)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===po)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Si,l=!1){const c=this.elements,u=2/(n-e),h=2/(i-r),f=-(n+e)/(n-e),d=-(i+r)/(i-r);let p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===Si)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===po)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Ns=new C,pi=new At,Ux=new C(0,0,0),Ox=new C(1,1,1),Sr=new C,Zo=new C,Wn=new C,bp=new At,wp=new Bi;class cr{constructor(e=0,n=0,i=0,r=cr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return bp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bp,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return wp.setFromEuler(this),this.setFromQuaternion(wp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cr.DEFAULT_ORDER="XYZ";class fg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bx=0;const Tp=new C,Is=new Bi,qi=new At,Jo=new C,Oa=new C,kx=new C,zx=new Bi,Ap=new C(1,0,0),Rp=new C(0,1,0),Cp=new C(0,0,1),Pp={type:"added"},Gx={type:"removed"},Ds={type:"childadded",child:null},lu={type:"childremoved",child:null};class mn extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const e=new C,n=new cr,i=new Bi,r=new C(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new je}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Is.setFromAxisAngle(e,n),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,n){return Is.setFromAxisAngle(e,n),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Ap,e)}rotateY(e){return this.rotateOnAxis(Rp,e)}rotateZ(e){return this.rotateOnAxis(Cp,e)}translateOnAxis(e,n){return Tp.copy(e).applyQuaternion(this.quaternion),this.position.add(Tp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ap,e)}translateY(e){return this.translateOnAxis(Rp,e)}translateZ(e){return this.translateOnAxis(Cp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Jo.copy(e):Jo.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Oa,Jo,this.up):qi.lookAt(Jo,Oa,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),Is.setFromRotationMatrix(qi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pp),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Gx),lu.child=e,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pp),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,e,kx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,zx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}mn.DEFAULT_UP=new C(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class nr extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hx={type:"move"};class cu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=n.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hx)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new nr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function uu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class me{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=dt.workingColorSpace){return this.r=e,this.g=n,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=dt.workingColorSpace){if(e=Pf(e,1),n=at(n,0,1),i=at(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=uu(a,s,e+1/3),this.g=uu(a,s,e),this.b=uu(a,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,n=Cn){function i(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Cn){const i=dg[e.toLowerCase()];return i!==void 0?this.setHex(i,n):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return dt.workingToColorSpace(yn.copy(this),e),Math.round(at(yn.r*255,0,255))*65536+Math.round(at(yn.g*255,0,255))*256+Math.round(at(yn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=dt.workingColorSpace){dt.workingToColorSpace(yn.copy(this),n);const i=yn.r,r=yn.g,s=yn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=dt.workingColorSpace){return dt.workingToColorSpace(yn.copy(this),n),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Cn){dt.workingToColorSpace(yn.copy(this),e);const n=yn.r,i=yn.g,r=yn.b;return e!==Cn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+n,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Mr),e.getHSL(Qo);const i=io(Mr.h,Qo.h,n),r=io(Mr.s,Qo.s,n),s=io(Mr.l,Qo.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new me;me.NAMES=dg;class pg extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cr,this.environmentIntensity=1,this.environmentRotation=new cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const mi=new C,Yi=new C,hu=new C,Ki=new C,Fs=new C,Us=new C,Lp=new C,fu=new C,du=new C,pu=new C,mu=new Yt,gu=new Yt,_u=new Yt;class _i{constructor(e=new C,n=new C,i=new C){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),mi.subVectors(e,n),r.cross(mi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){mi.subVectors(r,n),Yi.subVectors(i,n),hu.subVectors(e,n);const a=mi.dot(mi),o=mi.dot(Yi),l=mi.dot(hu),c=Yi.dot(Yi),u=Yi.dot(hu),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return mu.setScalar(0),gu.setScalar(0),_u.setScalar(0),mu.fromBufferAttribute(e,n),gu.fromBufferAttribute(e,i),_u.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(mu,s.x),a.addScaledVector(gu,s.y),a.addScaledVector(_u,s.z),a}static isFrontFacing(e,n,i,r){return mi.subVectors(i,n),Yi.subVectors(e,n),mi.cross(Yi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),mi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return _i.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return _i.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return _i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Fs.subVectors(r,i),Us.subVectors(s,i),fu.subVectors(e,i);const l=Fs.dot(fu),c=Us.dot(fu);if(l<=0&&c<=0)return n.copy(i);du.subVectors(e,r);const u=Fs.dot(du),h=Us.dot(du);if(u>=0&&h<=u)return n.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),n.copy(i).addScaledVector(Fs,a);pu.subVectors(e,s);const d=Fs.dot(pu),p=Us.dot(pu);if(p>=0&&d<=p)return n.copy(s);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(Us,o);const g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Lp.subVectors(s,r),o=(h-u)/(h-u+(d-p)),n.copy(r).addScaledVector(Lp,o);const m=1/(g+v+f);return a=v*m,o=f*m,n.copy(i).addScaledVector(Fs,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ms{constructor(e=new C(1/0,1/0,1/0),n=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(gi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(gi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=gi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(s,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ba),el.subVectors(this.max,Ba),Os.subVectors(e.a,Ba),Bs.subVectors(e.b,Ba),ks.subVectors(e.c,Ba),yr.subVectors(Bs,Os),Er.subVectors(ks,Bs),Jr.subVectors(Os,ks);let n=[0,-yr.z,yr.y,0,-Er.z,Er.y,0,-Jr.z,Jr.y,yr.z,0,-yr.x,Er.z,0,-Er.x,Jr.z,0,-Jr.x,-yr.y,yr.x,0,-Er.y,Er.x,0,-Jr.y,Jr.x,0];return!vu(n,Os,Bs,ks,el)||(n=[1,0,0,0,1,0,0,0,1],!vu(n,Os,Bs,ks,el))?!1:(tl.crossVectors(yr,Er),n=[tl.x,tl.y,tl.z],vu(n,Os,Bs,ks,el))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new C,new C,new C,new C,new C,new C,new C,new C],gi=new C,jo=new Ms,Os=new C,Bs=new C,ks=new C,yr=new C,Er=new C,Jr=new C,Ba=new C,el=new C,tl=new C,Qr=new C;function vu(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Qr.fromArray(t,s);const o=r.x*Math.abs(Qr.x)+r.y*Math.abs(Qr.y)+r.z*Math.abs(Qr.z),l=e.dot(Qr),c=n.dot(Qr),u=i.dot(Qr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const en=new C,nl=new oe;let Vx=0;class pt extends xs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vx++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=ux,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?Lf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)nl.fromBufferAttribute(this,n),nl.applyMatrix3(e),this.setXY(n,nl.x,nl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix3(e),this.setXYZ(n,en.x,en.y,en.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix4(e),this.setXYZ(n,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyNormalMatrix(e),this.setXYZ(n,en.x,en.y,en.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.transformDirection(e),this.setXYZ(n,en.x,en.y,en.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):cg(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):ug(e,this.array)}}class mg extends pt{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class gg extends pt{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Bt extends pt{constructor(e,n,i){super(new Float32Array(e),n,i)}}const Wx=new Ms,ka=new C,xu=new C;class Ma{constructor(e=new C,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Wx.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);const n=ka.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ka,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(xu)),this.expandByPoint(ka.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Xx=0;const ti=new At,Su=new mn,zs=new C,Xn=new Ms,za=new Ms,dn=new C;class qt extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hx(e)?gg:mg)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,n,i){return ti.makeTranslation(e,n,i),this.applyMatrix4(ti),this}scale(e,n,i){return ti.makeScale(e,n,i),this.applyMatrix4(ti),this}lookAt(e){return Su.lookAt(e),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ma);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];za.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Xn.min,za.min),Xn.expandByPoint(dn),dn.addVectors(Xn.max,za.max),Xn.expandByPoint(dn)):(Xn.expandByPoint(za.min),Xn.expandByPoint(za.max))}Xn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)dn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(dn));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)dn.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(e,c),dn.add(zs)),r=Math.max(r,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new C,l[z]=new C;const u=new C,h=new C,f=new C,d=new oe,p=new oe,v=new oe,g=new C,m=new C;function y(z,I,N){c[z]=c[I]=c[N]=1,u.fromBufferAttribute(i,z),h.fromBufferAttribute(i,I),f.fromBufferAttribute(i,N),d.fromBufferAttribute(s,z),p.fromBufferAttribute(s,I),v.fromBufferAttribute(s,N),h.sub(u),f.sub(u),p.sub(d),v.sub(d);const L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(L),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(L),o[z].add(g),o[I].add(g),o[N].add(g),l[z].add(m),l[I].add(m),l[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let z=0,I=w.length;z<I;++z){const N=w[z],L=N.start,P=N.count;for(let E=L,O=L+P;E<O;E+=3)y(e.getX(E+0),e.getX(E+1),e.getX(E+2))}const x=new C,R=new C,T=new C,_=new C;function b(z){T.fromBufferAttribute(r,z),_.copy(T);const I=o[z];x.copy(I),x.sub(T.multiplyScalar(T.dot(I))).normalize(),R.crossVectors(_,I);const L=R.dot(l[z])<0?-1:1;a.setXYZW(z,x.x,x.y,x.z,L)}for(let z=0,I=i.count;z<I;++z)c[z]&&b(z);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new pt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new C,s=new C,a=new C,o=new C,l=new C,c=new C,u=new C,h=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(n,p),s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,g),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=n.count;f<d;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)dn.fromBufferAttribute(e,n),dn.normalize(),e.setXYZ(n,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new pt(f,u,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new qt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mu=new C,$x=new C,qx=new je;class Rr{constructor(e=new C(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Mu.subVectors(i,n).cross($x.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Mu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||qx.getNormalMatrix(e),r=this.coplanarPoint(Mu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Yx=0;class ya extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=to,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Y0,this.blendDst=K0,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=iu,this.stencilZFail=iu,this.stencilZPass=iu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){qe(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){qe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ji=new C,yu=new C,il=new C,rl=new C;class _g{constructor(e=new C,n=new C(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,n),Ji.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){yu.copy(e).add(n).multiplyScalar(.5),il.copy(n).sub(e).normalize(),rl.copy(this.origin).sub(yu);const s=e.distanceTo(n)*.5,a=-this.direction.dot(il),o=rl.dot(this.direction),l=-rl.dot(il),c=rl.lengthSq(),u=Math.abs(1-a*a);let h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=s*u,h>=0)if(f>=-p)if(f<=p){const v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(yu).addScaledVector(il,f),d}intersectSphere(e,n){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);const i=Ji.dot(this.direction),r=Ji.dot(Ji)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=n.x-a.x,v=n.y-a.y,g=n.z-a.z,m=i.x-a.x,y=i.y-a.y,w=i.z-a.z,x=Math.abs(l),R=Math.abs(c),T=Math.abs(u);let _,b,z,I,N,L,P,E,O,G,k,H;if(x>=R&&x>=T?(z=l,L=h,O=p,H=m,l>=0?(_=c,b=u,I=f,N=d,P=v,E=g,G=y,k=w):(_=u,b=c,I=d,N=f,P=g,E=v,G=w,k=y)):R>=T?(z=c,L=f,O=v,H=y,c>=0?(_=u,b=l,I=d,N=h,P=g,E=p,G=w,k=m):(_=l,b=u,I=h,N=d,P=p,E=g,G=m,k=w)):(z=u,L=d,O=g,H=w,u>=0?(_=l,b=c,I=h,N=f,P=p,E=v,G=m,k=y):(_=c,b=l,I=f,N=h,P=v,E=p,G=y,k=m)),z===0)return null;const F=_/z,$=b/z,q=1/z,re=I-F*L,Ee=N-$*L,K=P-F*O,ne=E-$*O,ye=G-F*H,Re=k-$*H,ae=ye*ne-Re*K,Fe=re*Re-Ee*ye,St=K*Ee-ne*re;if(r){if(ae<0||Fe<0||St<0)return null}else if((ae<0||Fe<0||St<0)&&(ae>0||Fe>0||St>0))return null;const ke=ae+Fe+St;if(ke===0)return null;const Ke=q*(ae*L+Fe*O+St*H);return(ke>0?Ke<0:Ke>0)?null:this.at(Ke/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mc extends ya{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cr,this.combine=Z0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Np=new At,jr=new _g,sl=new Ma,Ip=new C,al=new C,ol=new C,ll=new C,Eu=new C,cl=new C,Dp=new C,ul=new C;class Lt extends mn{constructor(e=new qt,n=new Mc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){cl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Eu.fromBufferAttribute(h,e),a?cl.addScaledVector(Eu,u):cl.addScaledVector(Eu.sub(n),u))}n.add(cl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(s),jr.copy(e.ray).recast(e.near),!(sl.containsPoint(jr.origin)===!1&&(jr.intersectSphere(sl,Ip)===null||jr.origin.distanceToSquared(Ip)>(e.far-e.near)**2))&&(Np.copy(s).invert(),jr.copy(e.ray).applyMatrix4(Np),!(i.boundingBox!==null&&jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,jr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),w=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,R=w;x<R;x+=3){const T=o.getX(x),_=o.getX(x+1),b=o.getX(x+2);r=hl(this,m,e,i,c,u,h,T,_,b),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=o.getX(g),w=o.getX(g+1),x=o.getX(g+2);r=hl(this,a,e,i,c,u,h,y,w,x),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=y,R=w;x<R;x+=3){const T=x,_=x+1,b=x+2;r=hl(this,m,e,i,c,u,h,T,_,b),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const y=g,w=g+1,x=g+2;r=hl(this,a,e,i,c,u,h,y,w,x),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function Kx(t,e,n,i,r,s,a,o){let l;if(e.side===wn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===fs,o),l===null)return null;ul.copy(o),ul.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(ul);return c<n.near||c>n.far?null:{distance:c,point:ul.clone(),object:t}}function hl(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,al),t.getVertexPosition(l,ol),t.getVertexPosition(c,ll);const u=Kx(t,e,n,i,al,ol,ll,Dp);if(u){const h=new C;_i.getBarycoord(Dp,al,ol,ll,h),r&&(u.uv=_i.getInterpolatedAttribute(r,o,l,c,h,new oe)),s&&(u.uv1=_i.getInterpolatedAttribute(s,o,l,c,h,new oe)),a&&(u.normal=_i.getInterpolatedAttribute(a,o,l,c,h,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new C,materialIndex:0};_i.getNormal(al,ol,ll,f.normal),u.face=f,u.barycoord=h}return u}class If extends Tn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=_n,u=_n,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fp extends pt{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gs=new At,Up=new At,fl=[],Op=new Ms,Zx=new At,Ga=new Lt,Ha=new Ma;class ns extends Lt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Fp(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Zx)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Gs),Op.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Op)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ma),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Gs),Ha.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Ha)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(i),e.ray.intersectsSphere(Ha)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Gs),Up.multiplyMatrices(i,Gs),Ga.matrixWorld=Up,Ga.raycast(e,fl);for(let a=0,o=fl.length;a<o;a++){const l=fl[a];l.instanceId=s,l.object=this,n.push(l)}fl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Fp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new If(new Float32Array(r*this.count),r,this.count,Tf,vi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const es=new Ma,Jx=new oe(.5,.5),dl=new C;class go{constructor(e=new Rr,n=new Rr,i=new Rr,r=new Rr,s=new Rr,a=new Rr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Si,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],p=s[8],v=s[9],g=s[10],m=s[11],y=s[12],w=s[13],x=s[14],R=s[15];if(r[0].setComponents(c-a,d-u,m-p,R-y).normalize(),r[1].setComponents(c+a,d+u,m+p,R+y).normalize(),r[2].setComponents(c+o,d+h,m+v,R+w).normalize(),r[3].setComponents(c-o,d-h,m-v,R-w).normalize(),i)r[4].setComponents(l,f,g,x).normalize(),r[5].setComponents(c-l,d-f,m-g,R-x).normalize();else if(r[4].setComponents(c-l,d-f,m-g,R-x).normalize(),n===Si)r[5].setComponents(c+l,d+f,m+g,R+x).normalize();else if(n===po)r[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),es.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const n=Jx.distanceTo(e.center);return es.radius=.7071067811865476+n,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(dl.x=r.normal.x>0?e.max.x:e.min.x,dl.y=r.normal.y>0?e.max.y:e.min.y,dl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bp=new At;class Df{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];Bp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new go),i[r].setFromProjectionMatrix(Bp,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new go),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Df().copy(this)}}class Qx extends ya{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const kp=new At,Nh=new _g,pl=new Ma,ml=new C;class ys extends mn{constructor(e=new qt,n=new Qx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(r),pl.radius+=s,e.ray.intersectsSphere(pl)===!1)return;kp.copy(r).invert(),Nh.copy(e.ray).applyMatrix4(kp);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){const g=c.getX(p);ml.fromBufferAttribute(h,g),zp(ml,g,l,r,e,n,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,v=d;p<v;p++)ml.fromBufferAttribute(h,p),zp(ml,p,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function zp(t,e,n,i,r,s,a){const o=Nh.distanceSqToPoint(t);if(o<n){const l=new C;Nh.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class vg extends Tn{constructor(e=[],n=ra,i,r,s,a,o,l,c,u){super(e,n,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yc extends Tn{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class aa extends Tn{constructor(e,n,i=Oi,r,s,a,o=_n,l=_n,c,u=Or,h=1){if(u!==Or&&u!==Nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:n,depth:h};super(f,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class xg extends aa{constructor(e,n=Oi,i=ra,r,s,a=_n,o=_n,l,c=Or){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,n,i,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Sg extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ur extends qt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,i,n,e,a,s,0),p("z","y","x",1,-1,i,n,-e,a,s,1),p("x","z","y",1,1,e,i,n,r,a,2),p("x","z","y",1,-1,e,i,-n,r,a,3),p("x","y","z",1,-1,e,n,i,r,s,4),p("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2));function p(v,g,m,y,w,x,R,T,_,b,z){const I=x/_,N=R/b,L=x/2,P=R/2,E=T/2,O=_+1,G=b+1;let k=0,H=0;const F=new C;for(let $=0;$<G;$++){const q=$*N-P;for(let re=0;re<O;re++){const Ee=re*I-L;F[v]=Ee*y,F[g]=q*w,F[m]=E,c.push(F.x,F.y,F.z),F[v]=0,F[g]=0,F[m]=T>0?1:-1,u.push(F.x,F.y,F.z),h.push(re/_),h.push(1-$/b),k+=1}}for(let $=0;$<b;$++)for(let q=0;q<_;q++){const re=f+q+O*$,Ee=f+q+O*($+1),K=f+(q+1)+O*($+1),ne=f+(q+1)+O*$;l.push(re,Ee,ne),l.push(Ee,K,ne),H+=6}o.addGroup(d,H,z),d+=H,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ur(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ea extends qt{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let p=0;const v=[],g=i/2;let m=0;y(),a===!1&&(e>0&&w(!0),n>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function y(){const x=new C,R=new C;let T=0;const _=(n-e)/i;for(let b=0;b<=s;b++){const z=[],I=b/s,N=I*(n-e)+e;for(let L=0;L<=r;L++){const P=L/r,E=P*l+o,O=Math.sin(E),G=Math.cos(E);R.x=N*O,R.y=-I*i+g,R.z=N*G,h.push(R.x,R.y,R.z),x.set(O,_,G).normalize(),f.push(x.x,x.y,x.z),d.push(P,1-I),z.push(p++)}v.push(z)}for(let b=0;b<r;b++)for(let z=0;z<s;z++){const I=v[z][b],N=v[z+1][b],L=v[z+1][b+1],P=v[z][b+1];(e>0||z!==0)&&(u.push(I,N,P),T+=3),(n>0||z!==s-1)&&(u.push(N,L,P),T+=3)}c.addGroup(m,T,0),m+=T}function w(x){const R=p,T=new oe,_=new C;let b=0;const z=x===!0?e:n,I=x===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,g*I,0),f.push(0,I,0),d.push(.5,.5),p++;const N=p;for(let L=0;L<=r;L++){const E=L/r*l+o,O=Math.cos(E),G=Math.sin(E);_.x=z*G,_.y=g*I,_.z=z*O,h.push(_.x,_.y,_.z),f.push(0,I,0),T.x=O*.5+.5,T.y=G*.5*I+.5,d.push(T.x,T.y),p++}for(let L=0;L<r;L++){const P=R+L,E=N+L;x===!0?u.push(E,E+1,P):u.push(E+1,E,P),b+=3}c.addGroup(m,b,x===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ea(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ff extends Ea{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ff(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],f=i[r+1]-u,d=(a-u)/f;return(r+d)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new oe:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new C,r=[],s=[],a=[],o=new C,l=new At;for(let d=0;d<=e;d++){const p=d/e;r[d]=this.getTangentAt(p,new C)}s[0]=new C,a[0]=new C;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(at(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(r[d],s[d])}if(n===!0){let d=Math.acos(at(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Uf extends Hi{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new oe){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class jx extends Uf{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Of(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,r(a,o,f,d)},calc:function(s){const a=s*s,o=a*s;return t+e*s+n*a+i*o}}}const Gp=new C,Hp=new C,bu=new Of,wu=new Of,Tu=new Of;class e2 extends Hi{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new C){const i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Hp.subVectors(r[0],r[1]).add(r[0]),c=Hp);const h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Gp.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Gp),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),bu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,g),wu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,g),Tu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),wu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Tu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(bu.calc(l),wu.calc(l),Tu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new C().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Vp(t,e,n,i,r){const s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function t2(t,e){const n=1-t;return n*n*e}function n2(t,e){return 2*(1-t)*t*e}function i2(t,e){return t*t*e}function ro(t,e,n,i){return t2(t,e)+n2(t,n)+i2(t,i)}function r2(t,e){const n=1-t;return n*n*n*e}function s2(t,e){const n=1-t;return 3*n*n*t*e}function a2(t,e){return 3*(1-t)*t*t*e}function o2(t,e){return t*t*t*e}function so(t,e,n,i,r){return r2(t,e)+s2(t,n)+a2(t,i)+o2(t,r)}class Mg extends Hi{constructor(e=new oe,n=new oe,i=new oe,r=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new oe){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(so(e,r.x,s.x,a.x,o.x),so(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class l2 extends Hi{constructor(e=new C,n=new C,i=new C,r=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new C){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(so(e,r.x,s.x,a.x,o.x),so(e,r.y,s.y,a.y,o.y),so(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yg extends Hi{constructor(e=new oe,n=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new oe){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new oe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eg extends Hi{constructor(e=new C,n=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new C){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new C){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bg extends Hi{constructor(e=new oe,n=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new oe){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(ro(e,r.x,s.x,a.x),ro(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jl extends Hi{constructor(e=new C,n=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new C){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(ro(e,r.x,s.x,a.x),ro(e,r.y,s.y,a.y),ro(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wg extends Hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new oe){const i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(Vp(o,l.x,c.x,u.x,h.x),Vp(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new oe().fromArray(r))}return this}}var Ql=Object.freeze({__proto__:null,ArcCurve:jx,CatmullRomCurve3:e2,CubicBezierCurve:Mg,CubicBezierCurve3:l2,EllipseCurve:Uf,LineCurve:yg,LineCurve3:Eg,QuadraticBezierCurve:bg,QuadraticBezierCurve3:Jl,SplineCurve:wg});class Tg extends Hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new Ql[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Wp extends Tg{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new yg(this.currentPoint.clone(),new oe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new bg(this.currentPoint.clone(),new oe(e,n),new oe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){const o=new Mg(this.currentPoint.clone(),new oe(e,n),new oe(i,r),new oe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new wg(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,n+u,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){const c=new Uf(e,n,i,r,s,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ag extends Wp{constructor(e){super(e),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new Wp().fromJSON(r))}return this}}function c2(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=Rg(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=p2(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let u=o,h=l;for(let f=n;f<r;f+=n){const d=t[f],p=t[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return _o(s,a,n,o,l,c,0),a}function Rg(t,e,n,i,r){let s;if(r===w2(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=Xp(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=Xp(a/i|0,t[a],t[a+1],s);return s&&oa(s,s.next)&&(xo(s),s=s.next),s}function ps(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(oa(n,n.next)||Ht(n.prev,n,n.next)===0)){if(xo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function _o(t,e,n,i,r,s,a){if(!t)return;!a&&s&&x2(t,i,r,s);let o=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(s?h2(t,i,r,s):u2(t)){e.push(l.i,t.i,c.i),xo(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=f2(ps(t),e),_o(t,e,n,i,r,s,2)):a===2&&d2(t,e,n,i,r,s):_o(ps(t),e,n,i,r,s,1);break}}}function u2(t){const e=t.prev,n=t,i=t.next;if(Ht(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,u=Math.min(r,s,a),h=Math.min(o,l,c),f=Math.max(r,s,a),d=Math.max(o,l,c);let p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Ja(r,o,s,l,a,c,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function h2(t,e,n,i){const r=t.prev,s=t,a=t.next;if(Ht(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),v=Math.max(o,l,c),g=Math.max(u,h,f),m=Ih(d,p,e,n,i),y=Ih(v,g,e,n,i);let w=t.prevZ,x=t.nextZ;for(;w&&w.z>=m&&x&&x.z<=y;){if(w.x>=d&&w.x<=v&&w.y>=p&&w.y<=g&&w!==r&&w!==a&&Ja(o,u,l,h,c,f,w.x,w.y)&&Ht(w.prev,w,w.next)>=0||(w=w.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==r&&x!==a&&Ja(o,u,l,h,c,f,x.x,x.y)&&Ht(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=v&&w.y>=p&&w.y<=g&&w!==r&&w!==a&&Ja(o,u,l,h,c,f,w.x,w.y)&&Ht(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==r&&x!==a&&Ja(o,u,l,h,c,f,x.x,x.y)&&Ht(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function f2(t,e){let n=t;do{const i=n.prev,r=n.next.next;!oa(i,r)&&Pg(i,n,n.next,r)&&vo(i,r)&&vo(r,i)&&(e.push(i.i,n.i,r.i),xo(n),xo(n.next),n=t=r),n=n.next}while(n!==t);return ps(n)}function d2(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&y2(a,o)){let l=Lg(a,o);a=ps(a,a.next),l=ps(l,l.next),_o(a,e,n,i,r,s,0),_o(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function p2(t,e,n,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=Rg(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(M2(c))}r.sort(m2);for(let s=0;s<r.length;s++)n=g2(r[s],n);return n}function m2(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function g2(t,e){const n=_2(t,e);if(!n)return e;const i=Lg(n,t);return ps(i,i.next),ps(n,n.next)}function _2(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,a;if(oa(t,n))return n;do{if(oa(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const h=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>s&&(s=h,a=n.x<n.next.x?n:n.next,h===i))return a}n=n.next}while(n!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Cg(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const h=Math.abs(r-n.y)/(i-n.x);vo(n,t)&&(h<u||h===u&&(n.x>a.x||n.x===a.x&&v2(a,n)))&&(a=n,u=h)}n=n.next}while(n!==o);return a}function v2(t,e){return Ht(t.prev,t,e.prev)<0&&Ht(e.next,t,t.next)<0}function x2(t,e,n,i){let r=t;do r.z===0&&(r.z=Ih(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,S2(r)}function S2(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function Ih(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function M2(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Cg(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Ja(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&Cg(t,e,n,i,r,s,a,o)}function y2(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!E2(t,e)&&(vo(t,e)&&vo(e,t)&&b2(t,e)&&(Ht(t.prev,t,e.prev)||Ht(t,e.prev,e))||oa(t,e)&&Ht(t.prev,t,t.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function oa(t,e){return t.x===e.x&&t.y===e.y}function Pg(t,e,n,i){const r=_l(Ht(t,e,n)),s=_l(Ht(t,e,i)),a=_l(Ht(n,i,t)),o=_l(Ht(n,i,e));return!!(r!==s&&a!==o||r===0&&gl(t,n,e)||s===0&&gl(t,i,e)||a===0&&gl(n,t,i)||o===0&&gl(n,e,i))}function gl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function _l(t){return t>0?1:t<0?-1:0}function E2(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Pg(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function vo(t,e){return Ht(t.prev,t,t.next)<0?Ht(t,e,t.next)>=0&&Ht(t,t.prev,e)>=0:Ht(t,e,t.prev)<0||Ht(t,t.next,e)<0}function b2(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Lg(t,e){const n=Dh(t.i,t.x,t.y),i=Dh(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Xp(t,e,n,i){const r=Dh(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function xo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Dh(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w2(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}class T2{static triangulate(e,n,i=2){return c2(e,n,i)}}class Ys{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Ys.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];$p(e),qp(i,e);let a=e.length;n.forEach($p);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,qp(i,n[l]);const o=T2.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function $p(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function qp(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Ec extends qt{constructor(e=new Ag([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Bt(r,3)),this.setAttribute("uv",new Bt(s,2)),this.computeVertexNormals();function a(o){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1;let f=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:d-.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3;const m=n.extrudePath,y=n.UVGenerator!==void 0?n.UVGenerator:A2;let w,x=!1,R,T,_,b;if(m){w=m.getSpacedPoints(u),x=!0,f=!1;const ee=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(u,ee),T=new C,_=new C,b=new C}f||(g=0,d=0,p=0,v=0);const z=o.extractPoints(c);let I=z.shape;const N=z.holes;if(!Ys.isClockWise(I)){I=I.reverse();for(let ee=0,ue=N.length;ee<ue;ee++){const ce=N[ee];Ys.isClockWise(ce)&&(N[ee]=ce.reverse())}}function P(ee){const ce=10000000000000001e-36;let Ce=ee[0];for(let fe=1;fe<=ee.length;fe++){const Je=fe%ee.length,Oe=ee[Je],rt=Oe.x-Ce.x,ot=Oe.y-Ce.y,ct=rt*rt+ot*ot,B=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Ce.x),Math.abs(Ce.y)),Qt=ce*B*B;if(ct<=Qt){ee.splice(Je,1),fe--;continue}Ce=Oe}}P(I),N.forEach(P);const E=N.length,O=I;for(let ee=0;ee<E;ee++){const ue=N[ee];I=I.concat(ue)}function G(ee,ue,ce){return ue||yt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ue,ce)}const k=I.length;function H(ee,ue,ce){let Ce,fe,Je;const Oe=ee.x-ue.x,rt=ee.y-ue.y,ot=ce.x-ee.x,ct=ce.y-ee.y,B=Oe*Oe+rt*rt,Qt=Oe*ct-rt*ot;if(Math.abs(Qt)>Number.EPSILON){const lt=Math.sqrt(B),Ct=Math.sqrt(ot*ot+ct*ct),xe=ue.x-rt/lt,Xt=ue.y+Oe/lt,Xe=ce.x-ct/Ct,Ye=ce.y+ot/Ct,A=((Xe-xe)*ct-(Ye-Xt)*ot)/(Oe*ct-rt*ot);Ce=xe+Oe*A-ee.x,fe=Xt+rt*A-ee.y;const S=Ce*Ce+fe*fe;if(S<=2)return new oe(Ce,fe);Je=Math.sqrt(S/2)}else{let lt=!1;Oe>Number.EPSILON?ot>Number.EPSILON&&(lt=!0):Oe<-Number.EPSILON?ot<-Number.EPSILON&&(lt=!0):Math.sign(rt)===Math.sign(ct)&&(lt=!0),lt?(Ce=-rt,fe=Oe,Je=Math.sqrt(B)):(Ce=Oe,fe=rt,Je=Math.sqrt(B/2))}return new oe(Ce/Je,fe/Je)}const F=[];for(let ee=0,ue=O.length,ce=ue-1,Ce=ee+1;ee<ue;ee++,ce++,Ce++)ce===ue&&(ce=0),Ce===ue&&(Ce=0),F[ee]=H(O[ee],O[ce],O[Ce]);const $=[];let q,re=F.concat();for(let ee=0,ue=E;ee<ue;ee++){const ce=N[ee];q=[];for(let Ce=0,fe=ce.length,Je=fe-1,Oe=Ce+1;Ce<fe;Ce++,Je++,Oe++)Je===fe&&(Je=0),Oe===fe&&(Oe=0),q[Ce]=H(ce[Ce],ce[Je],ce[Oe]);$.push(q),re=re.concat(q)}let Ee;if(g===0)Ee=Ys.triangulateShape(O,N);else{const ee=[],ue=[];for(let ce=0;ce<g;ce++){const Ce=ce/g,fe=d*Math.cos(Ce*Math.PI/2),Je=p*Math.sin(Ce*Math.PI/2)+v;for(let Oe=0,rt=O.length;Oe<rt;Oe++){const ot=G(O[Oe],F[Oe],Je);Fe(ot.x,ot.y,-fe),Ce===0&&ee.push(ot)}for(let Oe=0,rt=E;Oe<rt;Oe++){const ot=N[Oe];q=$[Oe];const ct=[];for(let B=0,Qt=ot.length;B<Qt;B++){const lt=G(ot[B],q[B],Je);Fe(lt.x,lt.y,-fe),Ce===0&&ct.push(lt)}Ce===0&&ue.push(ct)}}Ee=Ys.triangulateShape(ee,ue)}const K=Ee.length,ne=p+v;for(let ee=0;ee<k;ee++){const ue=f?G(I[ee],re[ee],ne):I[ee];x?(_.copy(R.normals[0]).multiplyScalar(ue.x),T.copy(R.binormals[0]).multiplyScalar(ue.y),b.copy(w[0]).add(_).add(T),Fe(b.x,b.y,b.z)):Fe(ue.x,ue.y,0)}for(let ee=1;ee<=u;ee++)for(let ue=0;ue<k;ue++){const ce=f?G(I[ue],re[ue],ne):I[ue];x?(_.copy(R.normals[ee]).multiplyScalar(ce.x),T.copy(R.binormals[ee]).multiplyScalar(ce.y),b.copy(w[ee]).add(_).add(T),Fe(b.x,b.y,b.z)):Fe(ce.x,ce.y,h/u*ee)}for(let ee=g-1;ee>=0;ee--){const ue=ee/g,ce=d*Math.cos(ue*Math.PI/2),Ce=p*Math.sin(ue*Math.PI/2)+v;for(let fe=0,Je=O.length;fe<Je;fe++){const Oe=G(O[fe],F[fe],Ce);Fe(Oe.x,Oe.y,h+ce)}for(let fe=0,Je=N.length;fe<Je;fe++){const Oe=N[fe];q=$[fe];for(let rt=0,ot=Oe.length;rt<ot;rt++){const ct=G(Oe[rt],q[rt],Ce);x?Fe(ct.x,ct.y+w[u-1].y,w[u-1].x+ce):Fe(ct.x,ct.y,h+ce)}}}ye(),Re();function ye(){const ee=r.length/3;if(f){let ue=0,ce=k*ue;for(let Ce=0;Ce<K;Ce++){const fe=Ee[Ce];St(fe[2]+ce,fe[1]+ce,fe[0]+ce)}ue=u+g*2,ce=k*ue;for(let Ce=0;Ce<K;Ce++){const fe=Ee[Ce];St(fe[0]+ce,fe[1]+ce,fe[2]+ce)}}else{for(let ue=0;ue<K;ue++){const ce=Ee[ue];St(ce[2],ce[1],ce[0])}for(let ue=0;ue<K;ue++){const ce=Ee[ue];St(ce[0]+k*u,ce[1]+k*u,ce[2]+k*u)}}i.addGroup(ee,r.length/3-ee,0)}function Re(){const ee=r.length/3;let ue=0;ae(O,ue),ue+=O.length;for(let ce=0,Ce=N.length;ce<Ce;ce++){const fe=N[ce];ae(fe,ue),ue+=fe.length}i.addGroup(ee,r.length/3-ee,1)}function ae(ee,ue){let ce=ee.length;for(;--ce>=0;){const Ce=ce;let fe=ce-1;fe<0&&(fe=ee.length-1);for(let Je=0,Oe=u+g*2;Je<Oe;Je++){const rt=k*Je,ot=k*(Je+1),ct=ue+Ce+rt,B=ue+fe+rt,Qt=ue+fe+ot,lt=ue+Ce+ot;ke(ct,B,Qt,lt)}}}function Fe(ee,ue,ce){l.push(ee),l.push(ue),l.push(ce)}function St(ee,ue,ce){Ke(ee),Ke(ue),Ke(ce);const Ce=r.length/3,fe=y.generateTopUV(i,r,Ce-3,Ce-2,Ce-1);Ze(fe[0]),Ze(fe[1]),Ze(fe[2])}function ke(ee,ue,ce,Ce){Ke(ee),Ke(ue),Ke(Ce),Ke(ue),Ke(ce),Ke(Ce);const fe=r.length/3,Je=y.generateSideWallUV(i,r,fe-6,fe-3,fe-2,fe-1);Ze(Je[0]),Ze(Je[1]),Ze(Je[3]),Ze(Je[1]),Ze(Je[2]),Ze(Je[3])}function Ke(ee){r.push(l[ee*3+0]),r.push(l[ee*3+1]),r.push(l[ee*3+2])}function Ze(ee){s.push(ee.x),s.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return R2(n,i,e)}static fromJSON(e,n){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=n[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ql[r.type]().fromJSON(r)),new Ec(i,e.options)}}const A2={generateTopUV:function(t,e,n,i,r){const s=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new oe(s,a),new oe(o,l),new oe(c,u)]},generateSideWallUV:function(t,e,n,i,r,s){const a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[r*3],d=e[r*3+1],p=e[r*3+2],v=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-h),new oe(f,1-p),new oe(v,1-m)]:[new oe(o,1-l),new oe(u,1-h),new oe(d,1-p),new oe(g,1-m)]}};function R2(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){const s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class hr extends qt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=n/l,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){const y=m*f-a;for(let w=0;w<c;w++){const x=w*h-s;p.push(x,-y,0),v.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const w=y+c*m,x=y+c*(m+1),R=y+1+c*(m+1),T=y+1+c*m;d.push(w,x,T),d.push(x,R,T)}this.setIndex(d),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.width,e.height,e.widthSegments,e.heightSegments)}}class ms extends qt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new C,f=new C,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){const y=[],w=m/i,x=a+w*o,R=e*Math.cos(x),T=Math.sqrt(e*e-R*R);let _=0;m===0&&a===0?_=.5/n:m===i&&l===Math.PI&&(_=-.5/n);for(let b=0;b<=n;b++){const z=b/n,I=r+z*s;h.x=-T*Math.cos(I),h.y=R,h.z=T*Math.sin(I),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(z+_,1-w),y.push(c++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<n;y++){const w=u[m][y+1],x=u[m][y],R=u[m+1][y],T=u[m+1][y+1];(m!==0||a>0)&&d.push(w,x,T),(m!==i-1||l<Math.PI)&&d.push(x,R,T)}this.setIndex(d),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bf extends qt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],f=new C,d=new C,p=new C;for(let v=0;v<=i;v++){const g=a+v/i*o;for(let m=0;m<=r;m++){const y=m/r*s;d.x=(e+n*Math.cos(g))*Math.cos(y),d.y=(e+n*Math.cos(g))*Math.sin(y),d.z=n*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/r),h.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=r;g++){const m=(r+1)*v+g-1,y=(r+1)*(v-1)+g-1,w=(r+1)*(v-1)+g,x=(r+1)*v+g;l.push(m,y,x),l.push(y,w,x)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bf(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class kf extends qt{constructor(e=new Jl(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(n,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new C,l=new C,c=new oe;let u=new C;const h=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function v(){for(let w=0;w<n;w++)g(w);g(s===!1?n:0),y(),m()}function g(w){u=e.getPointAt(w/n,u);const x=a.normals[w],R=a.binormals[w];for(let T=0;T<=r;T++){const _=T/r*Math.PI*2,b=Math.sin(_),z=-Math.cos(_);l.x=z*x.x+b*R.x,l.y=z*x.y+b*R.y,l.z=z*x.z+b*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=n;w++)for(let x=1;x<=r;x++){const R=(r+1)*(w-1)+(x-1),T=(r+1)*w+(x-1),_=(r+1)*w+x,b=(r+1)*(w-1)+x;p.push(R,T,b),p.push(T,_,b)}}function y(){for(let w=0;w<=n;w++)for(let x=0;x<=r;x++)c.x=w/n,c.y=x/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new kf(new Ql[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function la(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(Yp(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Yp(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Rn(t){const e={};for(let n=0;n<t.length;n++){const i=la(t[n]);for(const r in i)e[r]=i[r]}return e}function Yp(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function C2(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ng(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const So={clone:la,merge:Rn};var P2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nt extends ya{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P2,this.fragmentShader=L2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=la(e.uniforms),this.uniformsGroups=C2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new me().setHex(r.value);break;case"v2":this.uniforms[i].value=new oe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new C().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Yt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new At().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ig extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zf extends ya{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lr extends zf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class N2 extends ya{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class I2 extends ya{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Gf extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class D2 extends Gf{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Au=new At,Kp=new C,Zp=new C;class Dg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new go,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Kp.setFromMatrixPosition(e.matrixWorld),n.position.copy(Kp),Zp.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Zp),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Au.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Au,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===po||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(Au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const vl=new C,xl=new Bi,Ai=new C;class Fg extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vl,xl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,xl,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(vl,xl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,xl,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const br=new C,Jp=new oe,Qp=new oe;class li extends Fg{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=mo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,n){return this.getViewBounds(e,Jp,Qp),n.subVectors(Qp,Jp)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(no*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class F2 extends Dg{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0}}class Ug extends Gf{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new F2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Hf extends Fg{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class U2 extends Dg{constructor(){super(new Hf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Og extends Gf{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new U2}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Hs=-90,Vs=1;class Fh extends mn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new li(Hs,Vs,e,n);r.layers=this.layers,this.add(r);const s=new li(Hs,Vs,e,n);s.layers=this.layers,this.add(s);const a=new li(Hs,Vs,e,n);a.layers=this.layers,this.add(a);const o=new li(Hs,Vs,e,n);o.layers=this.layers,this.add(o);const l=new li(Hs,Vs,e,n);l.layers=this.layers,this.add(l);const c=new li(Hs,Vs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class O2 extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class B2{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=k2.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function k2(){this._document.hidden===!1&&this.reset()}class z2{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,qe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function jp(t,e,n,i){const r=G2(i);switch(n){case ng:return t*e;case Tf:return t*e/r.components*r.byteLength;case Af:return t*e/r.components*r.byteLength;case ds:return t*e*2/r.components*r.byteLength;case Rf:return t*e*2/r.components*r.byteLength;case ig:return t*e*3/r.components*r.byteLength;case xi:return t*e*4/r.components*r.byteLength;case Cf:return t*e*4/r.components*r.byteLength;case Nl:case Il:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Fl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case nh:case rh:return Math.max(t,16)*Math.max(e,8)/4;case th:case ih:return Math.max(t,8)*Math.max(e,8)/2;case sh:case ah:case lh:case ch:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case oh:case $l:case uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case _h:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case vh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case yh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case bh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case wh:case Th:case Ah:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Rh:case Ch:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ql:case Ph:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function G2(t){switch(t){case Kn:case Q0:return{byteLength:1,components:1};case fo:case j0:case Nn:return{byteLength:2,components:1};case bf:case wf:return{byteLength:2,components:4};case Oi:case Ef:case vi:return{byteLength:4,components:1};case eg:case tg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gf}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bg(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function H2(t){const e=new WeakMap;function n(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=t.HALF_FLOAT:d=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=t.SHORT;else if(c instanceof Uint32Array)d=t.UNSIGNED_INT;else if(c instanceof Int32Array)d=t.INT;else if(c instanceof Int8Array)d=t.BYTE;else if(c instanceof Uint8Array)d=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(t.bindBuffer(c,o),h.length===0)t.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){const p=h[f],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];t.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var V2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W2=`#ifdef USE_ALPHAHASH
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
#endif`,X2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K2=`#ifdef USE_AOMAP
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
#endif`,Z2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J2=`#ifdef USE_BATCHING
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
#endif`,Q2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n3=`#ifdef USE_IRIDESCENCE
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
#endif`,i3=`#ifdef USE_BUMPMAP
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
#endif`,r3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,u3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,h3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,f3=`#define PI 3.141592653589793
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
} // validated`,d3=`vec3 transformedNormal = objectNormal;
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
#endif`,p3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v3="gl_FragColor = linearToOutputTexel( gl_FragColor );",x3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S3=`#ifdef USE_ENVMAP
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
#endif`,M3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y3=`#ifdef USE_ENVMAP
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
#endif`,E3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b3=`#ifdef USE_ENVMAP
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
#endif`,w3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C3=`#ifdef USE_GRADIENTMAP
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
}`,P3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I3=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,D3=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,F3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k3=`PhysicalMaterial material;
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
#endif`,z3=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,G3=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,H3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,V3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W3=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,X3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q3=`#if defined( USE_POINTS_UV )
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
#endif`,j3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nS=`#if defined( USE_MORPHCOLORS )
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
#endif`,iS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rS=`#ifdef USE_MORPHTARGETS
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
#endif`,sS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hS=`#ifdef USE_NORMALMAP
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
#endif`,fS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_S=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,SS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,MS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ES=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,AS=`float getShadowMask() {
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
}`,RS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,CS=`#ifdef USE_SKINNING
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
#endif`,PS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LS=`#ifdef USE_SKINNING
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
#endif`,NS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,DS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,US=`#ifdef USE_TRANSMISSION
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
#endif`,OS=`#ifdef USE_TRANSMISSION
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
#endif`,BS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const HS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,VS=`uniform sampler2D t2D;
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
}`,WS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YS=`#include <common>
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
}`,KS=`#if DEPTH_PACKING == 3200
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
}`,ZS=`#define DISTANCE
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
}`,JS=`#define DISTANCE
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
}`,QS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`uniform float scale;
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
}`,tM=`uniform vec3 diffuse;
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
}`,nM=`#include <common>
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
}`,iM=`uniform vec3 diffuse;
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
}`,rM=`#define LAMBERT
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
}`,sM=`#define LAMBERT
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
}`,aM=`#define MATCAP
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
}`,oM=`#define MATCAP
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
}`,lM=`#define NORMAL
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
}`,cM=`#define NORMAL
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
}`,uM=`#define PHONG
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
}`,hM=`#define PHONG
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
}`,fM=`#define STANDARD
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
}`,dM=`#define STANDARD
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
}`,pM=`#define TOON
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
}`,mM=`#define TOON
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
}`,gM=`uniform float size;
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
}`,_M=`uniform vec3 diffuse;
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
}`,vM=`#include <common>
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
}`,xM=`uniform vec3 color;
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
}`,SM=`uniform float rotation;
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
}`,MM=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:V2,alphahash_pars_fragment:W2,alphamap_fragment:X2,alphamap_pars_fragment:$2,alphatest_fragment:q2,alphatest_pars_fragment:Y2,aomap_fragment:K2,aomap_pars_fragment:Z2,batching_pars_vertex:J2,batching_vertex:Q2,begin_vertex:j2,beginnormal_vertex:e3,bsdfs:t3,iridescence_fragment:n3,bumpmap_pars_fragment:i3,clipping_planes_fragment:r3,clipping_planes_pars_fragment:s3,clipping_planes_pars_vertex:a3,clipping_planes_vertex:o3,color_fragment:l3,color_pars_fragment:c3,color_pars_vertex:u3,color_vertex:h3,common:f3,defaultnormal_vertex:d3,displacementmap_pars_vertex:p3,displacementmap_vertex:m3,emissivemap_fragment:g3,emissivemap_pars_fragment:_3,colorspace_fragment:v3,colorspace_pars_fragment:x3,envmap_fragment:S3,envmap_common_pars_fragment:M3,envmap_pars_fragment:y3,envmap_pars_vertex:E3,envmap_physical_pars_fragment:D3,envmap_vertex:b3,fog_vertex:w3,fog_pars_vertex:T3,fog_fragment:A3,fog_pars_fragment:R3,gradientmap_pars_fragment:C3,lightmap_pars_fragment:P3,lights_lambert_fragment:L3,lights_lambert_pars_fragment:N3,lights_pars_begin:I3,lights_toon_fragment:F3,lights_toon_pars_fragment:U3,lights_phong_fragment:O3,lights_phong_pars_fragment:B3,lights_physical_fragment:k3,lights_physical_pars_fragment:z3,lights_fragment_begin:G3,lights_fragment_maps:H3,lights_fragment_end:V3,lightprobes_pars_fragment:W3,logdepthbuf_fragment:X3,logdepthbuf_pars_fragment:$3,logdepthbuf_pars_vertex:q3,logdepthbuf_vertex:Y3,map_fragment:K3,map_pars_fragment:Z3,map_particle_fragment:J3,map_particle_pars_fragment:Q3,metalnessmap_fragment:j3,metalnessmap_pars_fragment:eS,morphinstance_vertex:tS,morphcolor_vertex:nS,morphnormal_vertex:iS,morphtarget_pars_vertex:rS,morphtarget_vertex:sS,normal_fragment_begin:aS,normal_fragment_maps:oS,normal_pars_fragment:lS,normal_pars_vertex:cS,normal_vertex:uS,normalmap_pars_fragment:hS,clearcoat_normal_fragment_begin:fS,clearcoat_normal_fragment_maps:dS,clearcoat_pars_fragment:pS,iridescence_pars_fragment:mS,opaque_fragment:gS,packing:_S,premultiplied_alpha_fragment:vS,project_vertex:xS,dithering_fragment:SS,dithering_pars_fragment:MS,roughnessmap_fragment:yS,roughnessmap_pars_fragment:ES,shadowmap_pars_fragment:bS,shadowmap_pars_vertex:wS,shadowmap_vertex:TS,shadowmask_pars_fragment:AS,skinbase_vertex:RS,skinning_pars_vertex:CS,skinning_vertex:PS,skinnormal_vertex:LS,specularmap_fragment:NS,specularmap_pars_fragment:IS,tonemapping_fragment:DS,tonemapping_pars_fragment:FS,transmission_fragment:US,transmission_pars_fragment:OS,uv_pars_fragment:BS,uv_pars_vertex:kS,uv_vertex:zS,worldpos_vertex:GS,background_vert:HS,background_frag:VS,backgroundCube_vert:WS,backgroundCube_frag:XS,cube_vert:$S,cube_frag:qS,depth_vert:YS,depth_frag:KS,distance_vert:ZS,distance_frag:JS,equirect_vert:QS,equirect_frag:jS,linedashed_vert:eM,linedashed_frag:tM,meshbasic_vert:nM,meshbasic_frag:iM,meshlambert_vert:rM,meshlambert_frag:sM,meshmatcap_vert:aM,meshmatcap_frag:oM,meshnormal_vert:lM,meshnormal_frag:cM,meshphong_vert:uM,meshphong_frag:hM,meshphysical_vert:fM,meshphysical_frag:dM,meshtoon_vert:pM,meshtoon_frag:mM,points_vert:gM,points_frag:_M,shadow_vert:vM,shadow_frag:xM,sprite_vert:SM,sprite_frag:MM},we={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Li={basic:{uniforms:Rn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Rn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Rn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Rn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Rn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new me(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Rn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Rn([we.points,we.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Rn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Rn([we.common,we.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Rn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Rn([we.sprite,we.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Rn([we.common,we.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Rn([we.lights,we.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Li.physical={uniforms:Rn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Sl={r:0,b:0,g:0},yM=new At,kg=new je;kg.set(-1,0,0,0,1,0,0,0,1);function EM(t,e,n,i,r,s){const a=new me(0);let o=r===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){const x=y.backgroundBlurriness>0;w=e.get(w,x)}return w}function p(y){let w=!1;const x=d(y);x===null?g(a,o):x&&x.isColor&&(g(x,1),w=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(y,w){const x=d(w);x&&x.isCubeTexture?(c===void 0&&(c=new Lt(new ur(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:la(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yM.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kg),c.material.toneMapped=dt.getTransfer(x.colorSpace)!==Tt,(u!==x||h!==x.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=t.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Lt(new hr(2,2),new Nt({name:"BackgroundMaterial",uniforms:la(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=dt.getTransfer(x.colorSpace)!==Tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=t.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,w){y.getRGB(Sl,Ng(t)),n.buffers.color.setClear(Sl.r,Sl.g,Sl.b,w,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:v,dispose:m}}function bM(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(N,L,P,E,O){let G=!1;const k=h(N,E,P,L);s!==k&&(s=k,c(s.object)),G=d(N,E,P,O),G&&p(N,E,P,O),O!==null&&e.update(O,t.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,x(N,L,P,E),O!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return t.createVertexArray()}function c(N){return t.bindVertexArray(N)}function u(N){return t.deleteVertexArray(N)}function h(N,L,P,E){const O=E.wireframe===!0;let G=i[L.id];G===void 0&&(G={},i[L.id]=G);const k=N.isInstancedMesh===!0?N.id:0;let H=G[k];H===void 0&&(H={},G[k]=H);let F=H[P.id];F===void 0&&(F={},H[P.id]=F);let $=F[O];return $===void 0&&($=f(l()),F[O]=$),$}function f(N){const L=[],P=[],E=[];for(let O=0;O<n;O++)L[O]=0,P[O]=0,E[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:E,object:N,attributes:{},index:null}}function d(N,L,P,E){const O=s.attributes,G=L.attributes;let k=0;const H=P.getAttributes();for(const F in H)if(H[F].location>=0){const q=O[F];let re=G[F];if(re===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(re=N.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;k++}return s.attributesNum!==k||s.index!==E}function p(N,L,P,E){const O={},G=L.attributes;let k=0;const H=P.getAttributes();for(const F in H)if(H[F].location>=0){let q=G[F];q===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(q=N.instanceColor));const re={};re.attribute=q,q&&q.data&&(re.data=q.data),O[F]=re,k++}s.attributes=O,s.attributesNum=k,s.index=E}function v(){const N=s.newAttributes;for(let L=0,P=N.length;L<P;L++)N[L]=0}function g(N){m(N,0)}function m(N,L){const P=s.newAttributes,E=s.enabledAttributes,O=s.attributeDivisors;P[N]=1,E[N]===0&&(t.enableVertexAttribArray(N),E[N]=1),O[N]!==L&&(t.vertexAttribDivisor(N,L),O[N]=L)}function y(){const N=s.newAttributes,L=s.enabledAttributes;for(let P=0,E=L.length;P<E;P++)L[P]!==N[P]&&(t.disableVertexAttribArray(P),L[P]=0)}function w(N,L,P,E,O,G,k){k===!0?t.vertexAttribIPointer(N,L,P,O,G):t.vertexAttribPointer(N,L,P,E,O,G)}function x(N,L,P,E){v();const O=E.attributes,G=P.getAttributes(),k=L.defaultAttributeValues;for(const H in G){const F=G[H];if(F.location>=0){let $=O[H];if($===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){const q=$.normalized,re=$.itemSize,Ee=e.get($);if(Ee===void 0)continue;const K=Ee.buffer,ne=Ee.type,ye=Ee.bytesPerElement,Re=ne===t.INT||ne===t.UNSIGNED_INT||$.gpuType===Ef;if($.isInterleavedBufferAttribute){const ae=$.data,Fe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,St=$.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let ke=0;ke<F.locationSize;ke++)m(F.location+ke,ae.meshPerAttribute);N.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ke=0;ke<F.locationSize;ke++)g(F.location+ke);t.bindBuffer(t.ARRAY_BUFFER,K);for(let ke=0;ke<F.locationSize;ke++)w(F.location+ke,re/F.locationSize,ne,q,Fe*ye,(St+re/F.locationSize*ke)*ye,Re)}else{if($.isInstancedBufferAttribute){for(let ae=0;ae<F.locationSize;ae++)m(F.location+ae,$.meshPerAttribute);N.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ae=0;ae<F.locationSize;ae++)g(F.location+ae);t.bindBuffer(t.ARRAY_BUFFER,K);for(let ae=0;ae<F.locationSize;ae++)w(F.location+ae,re/F.locationSize,ne,q,re*ye,re/F.locationSize*ae*ye,Re)}}else if(k!==void 0){const q=k[H];if(q!==void 0)switch(q.length){case 2:t.vertexAttrib2fv(F.location,q);break;case 3:t.vertexAttrib3fv(F.location,q);break;case 4:t.vertexAttrib4fv(F.location,q);break;default:t.vertexAttrib1fv(F.location,q)}}}}y()}function R(){z();for(const N in i){const L=i[N];for(const P in L){const E=L[P];for(const O in E){const G=E[O];for(const k in G)u(G[k].object),delete G[k];delete E[O]}}delete i[N]}}function T(N){if(i[N.id]===void 0)return;const L=i[N.id];for(const P in L){const E=L[P];for(const O in E){const G=E[O];for(const k in G)u(G[k].object),delete G[k];delete E[O]}}delete i[N.id]}function _(N){for(const L in i){const P=i[L];for(const E in P){const O=P[E];if(O[N.id]===void 0)continue;const G=O[N.id];for(const k in G)u(G[k].object),delete G[k];delete O[N.id]}}}function b(N){for(const L in i){const P=i[L],E=N.isInstancedMesh===!0?N.id:0,O=P[E];if(O!==void 0){for(const G in O){const k=O[G];for(const H in k)u(k[H].object),delete k[H];delete O[G]}delete P[E],Object.keys(P).length===0&&delete i[L]}}}function z(){I(),a=!0,s!==r&&(s=r,c(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:z,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function wM(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];n.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function TM(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==xi&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Kn&&_!==vi&&!b&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),w=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:x,maxSamples:R,samples:T}}function AM(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Rr,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){n=u(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=t.get(h);if(!r||p===null||p.length===0||s&&!g)s?u(null):c();else{const y=s?0:i,w=y*4;let x=m.clippingState||null;l.value=x,x=u(p,f,w,d);for(let R=0;R!==w;++R)x[R]=n[R];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=d+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,x=d;w!==v;++w,x+=4)a.copy(h[w]).applyMatrix4(y,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}class Vf extends In{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new vg(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ur(5,5,5),s=new Nt({name:"CubemapFromEquirect",uniforms:la(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:as});s.uniforms.tEquirect.value=n;const a=new Lt(r,s),o=n.minFilter;return n.minFilter===tr&&(n.minFilter=bn),new Fh(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const em=256,RM=3,CM=20,zg=256,Gg=16,PM=3,LM=new C,NM=new me;class Mo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fh(1,10,null),this._boxMesh=new Lt(new ur(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=LM}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(NM));const g=new Fh(i,r,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(em,lg(e))}_fromTexture(e,n){e.mapping===ra||e.mapping===uo?this._setSize(e.image.length===0?em:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=tm(e,!1,!1),i=Math.log2(e)-RM;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tm(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ra||e.mapping===uo?(this._cubemapMaterial===null&&(this._cubemapMaterial=im()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nm()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=IM(),this._integrationMaterial=DM());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Gg);for(let a=0;a<=i;a++){const o=Mo.lodToRoughness(a,i);if(a>i-PM)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(zg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=FM());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function tm(t,e,n){return new Vf(t,{minFilter:tr,generateMipmaps:e,type:Nn,colorSpace:Yl,depthBuffer:n})}function Lo(t,e,n){return new Nt({name:t,uniforms:e,vertexShader:it.cube_vert,fragmentShader:n,side:wn,blending:as,depthTest:!1,depthWrite:!1})}function IM(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zg}u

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
	`)}function DM(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gg}},`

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
	`)}function FM(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${CM}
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
	`)}function nm(){return Lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function im(){return Lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function UM(t){let e=new WeakMap,n=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===eu||d===tu)if(e.has(f)){const p=e.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new Vf(p.height);return v.fromEquirectangularTexture(t,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===eu||d===tu,v=d===ra||d===uo;if(p||v){let g=n.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Mo(t)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{const y=f.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Mo(t)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===eu?f.mapping=ra:d===tu&&(f.mapping=uo),f}function l(f){let d=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const p=n.get(d);p!==void 0&&(n.delete(d),p.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function OM(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Zs("WebGLRenderer: "+i+" extension not supported."),r}}}function BM(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);const v=s.get(p);v&&(e.remove(v),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),n.memory.geometries++),v}function u(p){const v=p.attributes;for(const g in v)e.update(v[g],t.ARRAY_BUFFER)}function h(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const y=v!==null?v.array.length:g.array.length/3-1,w=g.count>=65535?gg:mg,x=new w(Math.ceil(y/3)*6,1),R=x.array;if(v!==null){const _=v.array;m=v.version;for(let b=0,z=0;b<y;b+=3){const I=_[b+0],N=_[b+1],L=_[b+2];R[z++]=I,R[z++]=N,R[z++]=N,R[z++]=L,R[z++]=L,R[z++]=I}}else{m=g.version;for(let _=0,b=0;_<y;_+=3){const z=_+0,I=_+1,N=_+2;R[b++]=z,R[b++]=I,R[b++]=I,R[b++]=N,R[b++]=N,R[b++]=z}}x.version=m;const T=s.get(p);T&&e.remove(T),s.set(p,x)}function f(p){const v=s.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&h(p)}else h(p);return s.get(p)}function d(){for(const p in r){const v=r[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function kM(t,e,n){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,f){t.drawElements(i,f,s,h*a),n.update(f,i,1)}function c(h,f,d){d!==0&&(t.drawElementsInstanced(i,f,s,h*a,d),n.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];n.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function zM(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function GM(t,e,n){const i=new WeakMap,r=new Yt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let I=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",I)};var d=I;f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let R=o.attributes.position.count*x,T=1;R>e.maxTextureSize&&(T=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const _=new Float32Array(R*T*4*h),b=new hg(_,R,T,h);b.type=vi,b.needsUpdate=!0;const z=x*4;for(let N=0;N<h;N++){const L=m[N],P=y[N],E=w[N],O=R*T*4*N;for(let G=0;G<L.count;G++){const k=G*z;p===!0&&(r.fromBufferAttribute(L,G),_[O+k+0]=r.x,_[O+k+1]=r.y,_[O+k+2]=r.z,_[O+k+3]=0),v===!0&&(r.fromBufferAttribute(P,G),_[O+k+4]=r.x,_[O+k+5]=r.y,_[O+k+6]=r.z,_[O+k+7]=0),g===!0&&(r.fromBufferAttribute(E,G),_[O+k+8]=r.x,_[O+k+9]=r.y,_[O+k+10]=r.z,_[O+k+11]=E.itemSize===4?r.w:1)}}f={count:h,texture:b,size:new oe(R,T)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",v),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function HM(t,e,n,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}const VM={[_f]:"LINEAR_TONE_MAPPING",[vf]:"REINHARD_TONE_MAPPING",[xf]:"CINEON_TONE_MAPPING",[Sc]:"ACES_FILMIC_TONE_MAPPING",[Mf]:"AGX_TONE_MAPPING",[yf]:"NEUTRAL_TONE_MAPPING",[Sf]:"CUSTOM_TONE_MAPPING"};function WM(t,e,n,i,r,s){const a=new In(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new qt;u.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Bt([0,2,0,0,2,0],2));const h=new Ig({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Lt(u,h),d=new Hf(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,y=null,w=[],x=!1;this.setSize=function(R,T){a.setSize(R,T),o!==null&&o.setSize(R,T),l!==null&&l.setSize(R,T);for(let _=0;_<w.length;_++){const b=w[_];b.setSize&&b.setSize(R,T)}},this.setEffects=function(R){w=R,x=w.length>0&&w[0].isRenderPass===!0;const T=a.width,_=a.height;w.length>0&&o===null&&(o=new In(T,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new In(T,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));const b=r===!0&&w.some(z=>z.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new aa(T,_),s===!0&&(c.format=Nr,c.type=sa)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let z=0;z<w.length;z++){const I=w[z];I.setSize&&I.setSize(T,_),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(R,T){if(g||R.toneMapping===ar&&w.length===0)return!1;if(y=T,T!==null){const _=T.width,b=T.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return x===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=ar,!0},this.hasRenderPass=function(){return x},this.end=function(R,T){R.toneMapping=m,g=!0;let _=a,b=o;for(let z=0;z<w.length;z++){const I=w[z];I.enabled!==!1&&(I.render(R,b,_,T),I.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(p!==R.outputColorSpace||v!==R.toneMapping){p=R.outputColorSpace,v=R.toneMapping,h.defines={},dt.getTransfer(p)===Tt&&(h.defines.SRGB_TRANSFER="");const z=VM[v];z&&(h.defines[z]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(y),R.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const Hg=new Tn,Vg=new aa(1,1),Wg=new xg(1),Xg=new hg,$g=new Fx,qg=new vg,rm=[],sm=[],am=new Float32Array(16),om=new Float32Array(9),lm=new Float32Array(4);function ba(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=rm[r];if(s===void 0&&(s=new Float32Array(r),rm[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function ln(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function cn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function bc(t,e){let n=sm[e];n===void 0&&(n=new Int32Array(e),sm[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function XM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function $M(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2fv(this.addr,e),cn(n,e)}}function qM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ln(n,e))return;t.uniform3fv(this.addr,e),cn(n,e)}}function YM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4fv(this.addr,e),cn(n,e)}}function KM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),cn(n,e)}else{if(ln(n,i))return;lm.set(i),t.uniformMatrix2fv(this.addr,!1,lm),cn(n,i)}}function ZM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),cn(n,e)}else{if(ln(n,i))return;om.set(i),t.uniformMatrix3fv(this.addr,!1,om),cn(n,i)}}function JM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),cn(n,e)}else{if(ln(n,i))return;am.set(i),t.uniformMatrix4fv(this.addr,!1,am),cn(n,i)}}function QM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function jM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2iv(this.addr,e),cn(n,e)}}function ey(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ln(n,e))return;t.uniform3iv(this.addr,e),cn(n,e)}}function ty(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4iv(this.addr,e),cn(n,e)}}function ny(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function iy(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2uiv(this.addr,e),cn(n,e)}}function ry(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ln(n,e))return;t.uniform3uiv(this.addr,e),cn(n,e)}}function sy(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4uiv(this.addr,e),cn(n,e)}}function wc(t){return t.version===0&&(t.compareFunction=ag,t.needsUpdate=!0),t}function ay(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=wc(Vg):s=Hg,n.setTexture2D(e||s,r)}function oy(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||$g,r)}function ly(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=wc(Wg):s=qg,n.setTextureCube(e||s,r)}function cy(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Xg,r)}function uy(t){switch(t){case 5126:return XM;case 35664:return $M;case 35665:return qM;case 35666:return YM;case 35674:return KM;case 35675:return ZM;case 35676:return JM;case 5124:case 35670:return QM;case 35667:case 35671:return jM;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return ry;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}function hy(t,e){t.uniform1fv(this.addr,e)}function fy(t,e){const n=ba(e,this.size,2);t.uniform2fv(this.addr,n)}function dy(t,e){const n=ba(e,this.size,3);t.uniform3fv(this.addr,n)}function py(t,e){const n=ba(e,this.size,4);t.uniform4fv(this.addr,n)}function my(t,e){const n=ba(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function gy(t,e){const n=ba(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function _y(t,e){const n=ba(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function vy(t,e){t.uniform1iv(this.addr,e)}function xy(t,e){t.uniform2iv(this.addr,e)}function Sy(t,e){t.uniform3iv(this.addr,e)}function My(t,e){t.uniform4iv(this.addr,e)}function yy(t,e){t.uniform1uiv(this.addr,e)}function Ey(t,e){t.uniform2uiv(this.addr,e)}function by(t,e){t.uniform3uiv(this.addr,e)}function wy(t,e){t.uniform4uiv(this.addr,e)}function Ty(t,e,n){const i=this.cache,r=e.length,s=bc(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),cn(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=wc(Vg):a=Hg;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function Ay(t,e,n){const i=this.cache,r=e.length,s=bc(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),cn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||$g,s[a])}function Ry(t,e,n){const i=this.cache,r=e.length,s=bc(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),cn(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=wc(Wg):a=qg;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function Cy(t,e,n){const i=this.cache,r=e.length,s=bc(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),cn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Xg,s[a])}function Py(t){switch(t){case 5126:return hy;case 35664:return fy;case 35665:return dy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return _y;case 5124:case 35670:return vy;case 35667:case 35671:return xy;case 35668:case 35672:return Sy;case 35669:case 35673:return My;case 5125:return yy;case 36294:return Ey;case 36295:return by;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}class Ly{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=uy(n.type)}}class Ny{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Py(n.type)}}class Iy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Ru=/(\w+)(\])?(\[|\.)?/g;function cm(t,e){t.seq.push(e),t.map[e.id]=e}function Dy(t,e,n){const i=t.name,r=i.length;for(Ru.lastIndex=0;;){const s=Ru.exec(i),a=Ru.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){cm(n,c===void 0?new Ly(o,t,e):new Ny(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new Iy(o),cm(n,h)),n=h}}}class Ol{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);Dy(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function um(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Fy=37297;let Uy=0;function Oy(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const hm=new je;function By(t){dt._getMatrix(hm,dt.workingColorSpace,t);const e=`mat3( ${hm.elements.map(n=>n.toFixed(4))} )`;switch(dt.getTransfer(t)){case Kl:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function fm(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+Oy(t.getShaderSource(e),o)}else return s}function ky(t,e){const n=By(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const zy={[_f]:"Linear",[vf]:"Reinhard",[xf]:"Cineon",[Sc]:"ACESFilmic",[Mf]:"AgX",[yf]:"Neutral",[Sf]:"Custom"};function Gy(t,e){const n=zy[e];return n===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ml=new C;function Hy(){dt.getLuminanceCoefficients(Ml);const t=Ml.x.toFixed(4),e=Ml.y.toFixed(4),n=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vy(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function Wy(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Xy(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Qa(t){return t!==""}function dm(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $y=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(t){return t.replace($y,qy)}function qy(t,e){const n=it[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uh(n)}const Yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mm(t){return t.replace(Yy,Ky)}function Ky(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gm(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Zy={[Ll]:"SHADOWMAP_TYPE_PCF",[Za]:"SHADOWMAP_TYPE_VSM"};function Jy(t){return Zy[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Qy={[uo]:"ENVMAP_MODE_REFRACTION"};function jy(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":Qy[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const eE={[Z0]:"ENVMAP_BLENDING_MULTIPLY",[j1]:"ENVMAP_BLENDING_MIX",[ex]:"ENVMAP_BLENDING_ADD"};function tE(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":eE[t.combine]||"ENVMAP_BLENDING_NONE"}function nE(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=Jy(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=jy(n),h=tE(n),f=Vy(n),d=Wy(s),p=r.createProgram();let v,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Qa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Qa).join(`
`),g.length>0&&(g+=`
`)):(v=[gm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),g=[gm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ar?"#define TONE_MAPPING":"",n.toneMapping!==ar?it.tonemapping_pars_fragment:"",n.toneMapping!==ar?Gy("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,ky("linearToOutputTexel",n.outputColorSpace),Hy(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Qa).join(`
`)),a=Uh(a),a=dm(a,n),a=pm(a,n),o=Uh(o),o=dm(o,n),o=pm(o,n),a=mm(a),o=mm(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",n.glslVersion===_p?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===_p?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=m+v+a,w=m+g+o,x=um(r,r.VERTEX_SHADER,y),R=um(r,r.FRAGMENT_SHADER,w);r.attachShader(p,x),r.attachShader(p,R),n.index0AttributeName!==void 0?r.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function T(I){if(t.debug.checkShaderErrors){const N=r.getProgramInfoLog(p)||"",L=r.getShaderInfoLog(x)||"",P=r.getShaderInfoLog(R)||"",E=N.trim(),O=L.trim(),G=P.trim();let k=!0,H=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,p,x,R);else{const F=fm(r,x,"vertex"),$=fm(r,R,"fragment");yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+E+`
`+F+`
`+$)}else E!==""?qe("WebGLProgram: Program Info Log:",E):(O===""||G==="")&&(H=!1);H&&(I.diagnostics={runnable:k,programLog:E,vertexShader:{log:O,prefix:v},fragmentShader:{log:G,prefix:g}})}r.deleteShader(x),r.deleteShader(R),_=new Ol(r,p),b=Xy(r,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let z=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(p,Fy)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Uy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=R,this}let iE=0;class rE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new sE(e),n.set(e,i)),i}}class sE{constructor(e){this.id=iE++,this.code=e,this.usedTimes=0}}function aE(t){return t===ds||t===$l||t===ql}function oE(t,e,n,i,r,s){const a=new fg,o=new rE,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,z,I,N,L){const P=I.fog,E=N.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||O,G),H=f[_.type];let F=i.precision;_.precision!==null&&(F=i.getMaxPrecision(_.precision),F!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));const $=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,q=$!==void 0?$.length:0;let re=0;E.morphAttributes.position!==void 0&&(re=1),E.morphAttributes.normal!==void 0&&(re=2),E.morphAttributes.color!==void 0&&(re=3);let Ee,K,ne,ye;if(H){const be=Li[H];Ee=be.vertexShader,K=be.fragmentShader}else{Ee=_.vertexShader,K=_.fragmentShader;const be=o.getVertexShaderStage(_),Rt=o.getFragmentShaderStage(_);o.update(_,be,Rt),ne=be.id,ye=Rt.id}const Re=t.getRenderTarget(),ae=t.state.buffers.depth.getReversed(),Fe=N.isInstancedMesh===!0,St=N.isBatchedMesh===!0,ke=!!_.map,Ke=!!_.matcap,Ze=!!k,ee=Ze&&k.isPMREMTexture===!0,ue=!!_.aoMap,ce=!!_.lightMap,Ce=!!_.bumpMap&&_.wireframe===!1,fe=!!_.normalMap,Je=!!_.displacementMap,Oe=!!_.emissiveMap,rt=!!_.metalnessMap,ot=!!_.roughnessMap,ct=_.anisotropy>0,B=_.clearcoat>0,Qt=_.diffuseRoughness>0,lt=_.dispersion>0,Ct=_.retroreflectivity>0,xe=_.iridescence>0,Xt=_.sheen>0,Xe=_.transmission>0,Ye=ct&&!!_.anisotropyMap,A=B&&!!_.clearcoatMap,S=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,ie=Qt&&!!_.diffuseRoughnessMap,te=xe&&!!_.iridescenceMap,de=xe&&!!_.iridescenceThicknessMap,Se=Xt&&!!_.sheenColorMap,J=Xt&&!!_.sheenRoughnessMap,Q=!!_.specularMap,ge=!!_.specularColorMap,D=!!_.specularIntensityMap,j=Xe&&!!_.transmissionMap,Z=Xe&&!!_.thicknessMap,_e=!!_.gradientMap,le=!!_.alphaMap,pe=_.alphaTest>0,ze=!!_.alphaHash,nt=!!_.extensions;let se=ar;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(se=t.toneMapping);const We=ee?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,tt={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:Ee,fragmentShader:K,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:ye,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:St,batchingColor:St&&N._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&N.instanceColor!==null,instancingMorph:Fe&&N.morphTexture!==null,outputColorSpace:Re===null?t.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ke,matcap:Ke,envMap:Ze,envMapMode:Ze&&k.mapping,envMapPMREM:ee,envMapMaxLod:ee?We.length-1:null,envMapSize:ee?We[0].width:null,aoMap:ue,lightMap:ce,bumpMap:Ce,normalMap:fe,displacementMap:Je,emissiveMap:Oe,normalMapObjectSpace:fe&&_.normalMapType===ix,normalMapTangentSpace:fe&&_.normalMapType===Lh,packedNormalMap:fe&&_.normalMapType===Lh&&aE(_.normalMap.format),metalnessMap:rt,roughnessMap:ot,anisotropy:ct,anisotropyMap:Ye,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Qt,diffuseRoughnessMap:ie,dispersion:lt,retroreflection:Ct,iridescence:xe,iridescenceMap:te,iridescenceThicknessMap:de,sheen:Xt,sheenColorMap:Se,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ge,specularIntensityMap:D,transmission:Xe,transmissionMap:j,thicknessMap:Z,gradientMap:_e,opaque:_.transparent===!1&&_.blending===to&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:pe,alphaHash:ze,combine:_.combine,mapUv:ke&&d(_.map.channel),aoMapUv:ue&&d(_.aoMap.channel),lightMapUv:ce&&d(_.lightMap.channel),bumpMapUv:Ce&&d(_.bumpMap.channel),normalMapUv:fe&&d(_.normalMap.channel),displacementMapUv:Je&&d(_.displacementMap.channel),emissiveMapUv:Oe&&d(_.emissiveMap.channel),metalnessMapUv:rt&&d(_.metalnessMap.channel),roughnessMapUv:ot&&d(_.roughnessMap.channel),anisotropyMapUv:Ye&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(_.sheenRoughnessMap.channel),specularMapUv:Q&&d(_.specularMap.channel),specularColorMapUv:ge&&d(_.specularColorMap.channel),specularIntensityMapUv:D&&d(_.specularIntensityMap.channel),transmissionMapUv:j&&d(_.transmissionMap.channel),thicknessMapUv:Z&&d(_.thicknessMap.channel),alphaMapUv:le&&d(_.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(fe||ct),vertexNormals:!!E.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!E.attributes.uv&&(ke||le),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||E.attributes.normal===void 0&&fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:L.filter(be=>be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&z.length>0,shadowMapType:t.shadowMap.type,toneMapping:se,decodeVideoTexture:ke&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:Oe&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ni,flipSided:_.side===wn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function v(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const z in _.defines)b.push(z),b.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(t.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){const b=f[_.type];let z;if(b){const I=Li[b];z=So.clone(I.uniforms)}else z=_.uniforms;return z}function w(_,b){let z=u.get(b);return z!==void 0?++z.usedTimes:(z=new nE(t,b,_,r),c.push(z),u.set(b,z)),z}function x(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:x,releaseShaderCache:R,programs:c,dispose:T}}function lE(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function cE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function _m(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function vm(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,g,m){let y=t[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},t[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=g,y.group=m),e++,y}function l(f,d,p,v,g,m,y){y.reversedDepth===!0&&(g=-g);const w=o(f,d,p,v,g,m);p.transmission>0?i.push(w):p.transparent===!0?r.push(w):n.push(w)}function c(f,d,p,v,g,m){const y=o(f,d,p,v,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?r.unshift(y):n.unshift(y)}function u(f,d){n.length>1&&n.sort(f||cE),i.length>1&&i.sort(d||_m),r.length>1&&r.sort(d||_m)}function h(){for(let f=e,d=t.length;f<d;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function uE(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new vm,t.set(i,[a])):r>=s.length?(a=new vm,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function hE(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new C,color:new me};break;case"SpotLight":n={position:new C,direction:new C,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new C,color:new me,distance:0,decay:0};break;case"HemisphereLight":n={direction:new C,skyColor:new me,groundColor:new me};break;case"RectAreaLight":n={color:new me,position:new C,halfWidth:new C,halfHeight:new C};break}return t[e.id]=n,n}}}function fE(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let dE=0;function pE(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function mE(t){const e=new hE,n=fE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);const r=new C,s=new At,a=new At;function o(c){let u=0,h=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,y=0,w=0,x=0,R=0,T=0,_=0,b=0,z=0,I=0;c.sort(pE);for(let L=0,P=c.length;L<P;L++){const E=c[L],O=E.color,G=E.intensity,k=E.distance;let H=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ds?H=E.shadow.map.texture:H=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=O.r*G,h+=O.g*G,f+=O.b*G;else if(E.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(E.sh.coefficients[F],G);I++}else if(E.isSunLight){const F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const $=E.shadow,q=n.get(E);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=H;const re=$.getViewportCount();for(let Ee=0;Ee<re;Ee++)i.sunShadowMatrix[v+Ee]=$.getMatrix(Ee),i.sunShadowCascade[v+Ee]=$._cascadeData[Ee];v+=re,p++}i.sun[d]=F,d++}else if(E.isDirectionalLight){const F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const $=E.shadow,q=n.get(E);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=E.shadow.matrix,R++}i.directional[g]=F,g++}else if(E.isSpotLight){const F=e.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(O).multiplyScalar(G),F.distance=k,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,i.spot[y]=F;const $=E.shadow;if(E.map&&(i.spotLightMap[b]=E.map,b++,$.updateMatrices(E),E.castShadow&&z++),i.spotLightMatrix[y]=$.matrix,E.castShadow){const q=n.get(E);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=H,_++}y++}else if(E.isRectAreaLight){const F=e.get(E);F.color.copy(O).multiplyScalar(G),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),i.rectArea[w]=F,w++}else if(E.isPointLight){const F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){const $=E.shadow,q=n.get(E);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=E.shadow.matrix,T++}i.point[m]=F,m++}else if(E.isHemisphereLight){const F=e.get(E);F.skyColor.copy(E.color).multiplyScalar(G),F.groundColor.copy(E.groundColor).multiplyScalar(G),i.hemi[x]=F,x++}}w>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const N=i.hash;(N.sunLength!==d||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==y||N.rectAreaLength!==w||N.hemiLength!==x||N.numSunShadows!==p||N.numDirectionalShadows!==R||N.numPointShadows!==T||N.numSpotShadows!==_||N.numSpotMaps!==b||N.numLightProbes!==I)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=w,i.point.length=m,i.hemi.length=x,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-z,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=I,N.sunLength=d,N.directionalLength=g,N.pointLength=m,N.spotLength=y,N.rectAreaLength=w,N.hemiLength=x,N.numSunShadows=p,N.numDirectionalShadows=R,N.numPointShadows=T,N.numSpotShadows=_,N.numSpotMaps=b,N.numLightProbes=I,i.version=dE++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,g=0;const m=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){const x=c[y];if(x.isSunLight){const R=i.sun[h];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(m),h++}else if(x.isDirectionalLight){const R=i.directional[f];R.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),f++}else if(x.isSpotLight){const R=i.spot[p];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const R=i.rectArea[v];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),R.halfWidth.set(x.width*.5,0,0),R.halfHeight.set(0,x.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){const R=i.point[d];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const R=i.hemi[g];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function xm(t){const e=new mE(t),n=[],i=[],r=[];function s(h){u.camera=h,n.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):n.push(h)}function o(h){i.push(h)}function l(){e.setup(n),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(n,h)}const u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gE(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new xm(t),e.set(r,[o])):s>=a.length?(o=new xm(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const _E=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vE=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xE=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],SE=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Sm=new At,Va=new C,Cu=new C;function ME(t,e,n){let i=new go;const r=new oe,s=new oe,a=new Yt,o=new N2,l=new I2,c={},u=n.maxTextureSize,h={[fs]:wn,[wn]:fs,[Ni]:Ni},f=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:_E,fragmentShader:vE}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new qt;p.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Lt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ll;let m=this.type;this.render=function(T,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===D1&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ll);const z=t.getRenderTarget(),I=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),L=t.state;L.setBlending(as),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const P=m!==this.type;P&&_.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(O=>O.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,O=T.length;E<O;E++){const G=T[E],k=G.shadow;if(k===void 0){qe("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const H=k.getFrameExtents();r.multiply(H),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/H.x),r.x=s.x*H.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/H.y),r.y=s.y*H.y,k.mapSize.y=s.y));const F=t.state.buffers.depth.getReversed();if(k.camera._reversedDepth=F,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Za){if(G.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new In(r.x,r.y,{format:ds,type:Nn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new aa(r.x,r.y,vi),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=Or,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=_n,k.map.depthTexture.magFilter=_n}else G.isPointLight?(k.map=new Vf(r.x),k.map.depthTexture=new xg(r.x,Oi)):(k.map=new In(r.x,r.y),k.map.depthTexture=new aa(r.x,r.y,Oi)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=Or,this.type===Ll?(k.map.depthTexture.compareFunction=F?sg:rg,k.map.depthTexture.minFilter=bn,k.map.depthTexture.magFilter=bn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=_n,k.map.depthTexture.magFilter=_n);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,b);const q=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let re=0;re<$;re++){const Ee=k.getCamera(re);if(G.isPointLight){const K=k.camera,ne=k.matrix,ye=G.distance||K.far;ye!==K.far&&(K.far=ye,K.updateProjectionMatrix()),Va.setFromMatrixPosition(G.matrixWorld),K.position.copy(Va),Cu.copy(K.position),Cu.add(xE[re]),K.up.copy(SE[re]),K.lookAt(Cu),K.updateMatrixWorld(),ne.makeTranslation(-Va.x,-Va.y,-Va.z),Sm.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Sm,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)t.setRenderTarget(k.map,re),t.clear();else{re===0&&(t.setRenderTarget(k.map),t.clear());const K=k.getViewport(re);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),L.viewport(a)}i=k.getFrustum(re),x(_,b,Ee,G,q,this.type)}k.isPointLightShadow!==!0&&this.type===Za&&y(k,b),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,t.setRenderTarget(z,I,N)};function y(T,_){const b=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new In(r.x,r.y,{format:ds,type:Nn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(_,null,b,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(_,null,b,d,v,null)}function w(T,_,b,z){let I=null;const N=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)I=N;else if(I=b.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=I.uuid,P=_.uuid;let E=c[L];E===void 0&&(E={},c[L]=E);let O=E[P];O===void 0&&(O=I.clone(),E[P]=O,_.addEventListener("dispose",R)),I=O}if(I.visible=_.visible,I.wireframe=_.wireframe,z===Za?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:h[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const L=t.properties.get(I);L.light=b}return I}function x(T,_,b,z,I,N){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Za)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const E=e.update(T),O=T.material;if(Array.isArray(O)){const G=E.groups;for(let k=0,H=G.length;k<H;k++){const F=G[k],$=O[F.materialIndex];if($&&$.visible){const q=w(T,$,z,N);T.onBeforeShadow(t,T,_,b,E,q,F),t.renderBufferDirect(b,null,E,q,T,F),T.onAfterShadow(t,T,_,b,E,q,F)}}}else if(O.visible){const G=w(T,O,z,N);T.onBeforeShadow(t,T,_,b,E,G,null),t.renderBufferDirect(b,null,E,G,T,null),T.onAfterShadow(t,T,_,b,E,G,null)}}const P=T.children;for(let E=0,O=P.length;E<O;E++)x(P[E],_,b,z,I,N)}function R(T){T.target.removeEventListener("dispose",R);for(const b in c){const z=c[b],I=T.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function yE(t,e){function n(){let D=!1;const j=new Yt;let Z=null;const _e=new Yt(0,0,0,0);return{setMask:function(le){Z!==le&&!D&&(t.colorMask(le,le,le,le),Z=le)},setLocked:function(le){D=le},setClear:function(le,pe,ze,nt,se){se===!0&&(le*=nt,pe*=nt,ze*=nt),j.set(le,pe,ze,nt),_e.equals(j)===!1&&(t.clearColor(le,pe,ze,nt),_e.copy(j))},reset:function(){D=!1,Z=null,_e.set(-1,0,0,0)}}}function i(){let D=!1,j=!1,Z=null,_e=null,le=null;return{setReversed:function(pe){if(j!==pe){const ze=e.get("EXT_clip_control");pe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),j=pe;const nt=le;le=null,this.setClear(nt)}},getReversed:function(){return j},setTest:function(pe){pe?ae(t.DEPTH_TEST):Fe(t.DEPTH_TEST)},setMask:function(pe){Z!==pe&&!D&&(t.depthMask(pe),Z=pe)},setFunc:function(pe){if(j&&(pe=px[pe]),_e!==pe){switch(pe){case qu:t.depthFunc(t.NEVER);break;case Yu:t.depthFunc(t.ALWAYS);break;case Ku:t.depthFunc(t.LESS);break;case co:t.depthFunc(t.LEQUAL);break;case Zu:t.depthFunc(t.EQUAL);break;case Ju:t.depthFunc(t.GEQUAL);break;case Qu:t.depthFunc(t.GREATER);break;case ju:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}_e=pe}},setLocked:function(pe){D=pe},setClear:function(pe){le!==pe&&(le=pe,j&&(pe=1-pe),t.clearDepth(pe))},reset:function(){D=!1,Z=null,_e=null,le=null,j=!1}}}function r(){let D=!1,j=null,Z=null,_e=null,le=null,pe=null,ze=null,nt=null,se=null;return{setTest:function(We){D||(We?ae(t.STENCIL_TEST):Fe(t.STENCIL_TEST))},setMask:function(We){j!==We&&!D&&(t.stencilMask(We),j=We)},setFunc:function(We,tt,be){(Z!==We||_e!==tt||le!==be)&&(t.stencilFunc(We,tt,be),Z=We,_e=tt,le=be)},setOp:function(We,tt,be){(pe!==We||ze!==tt||nt!==be)&&(t.stencilOp(We,tt,be),pe=We,ze=tt,nt=be)},setLocked:function(We){D=We},setClear:function(We){se!==We&&(t.clearStencil(We),se=We)},reset:function(){D=!1,j=null,Z=null,_e=null,le=null,pe=null,ze=null,nt=null,se=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,p=[],v=null,g=!1,m=null,y=null,w=null,x=null,R=null,T=null,_=null,b=new me(0,0,0),z=0,I=!1,N=null,L=null,P=null,E=null,O=null;const G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,H=0;const F=t.getParameter(t.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=H>=2);let $=null,q={};const re=t.getParameter(t.SCISSOR_BOX),Ee=t.getParameter(t.VIEWPORT),K=new Yt().fromArray(re),ne=new Yt().fromArray(Ee);function ye(D,j,Z,_e){const le=new Uint8Array(4),pe=t.createTexture();t.bindTexture(D,pe),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ze=0;ze<Z;ze++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(j,0,t.RGBA,1,1,_e,0,t.RGBA,t.UNSIGNED_BYTE,le):t.texImage2D(j+ze,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,le);return pe}const Re={};Re[t.TEXTURE_2D]=ye(t.TEXTURE_2D,t.TEXTURE_2D,1),Re[t.TEXTURE_CUBE_MAP]=ye(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[t.TEXTURE_2D_ARRAY]=ye(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Re[t.TEXTURE_3D]=ye(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(t.DEPTH_TEST),a.setFunc(co),Ce(!1),fe(pp),ae(t.CULL_FACE),ue(as);function ae(D){u[D]!==!0&&(t.enable(D),u[D]=!0)}function Fe(D){u[D]!==!1&&(t.disable(D),u[D]=!1)}function St(D,j){return f[D]!==j?(t.bindFramebuffer(D,j),f[D]=j,D===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=j),D===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=j),!0):!1}function ke(D,j){let Z=p,_e=!1;if(D){Z=d.get(j),Z===void 0&&(Z=[],d.set(j,Z));const le=D.textures;if(Z.length!==le.length||Z[0]!==t.COLOR_ATTACHMENT0){for(let pe=0,ze=le.length;pe<ze;pe++)Z[pe]=t.COLOR_ATTACHMENT0+pe;Z.length=le.length,_e=!0}}else Z[0]!==t.BACK&&(Z[0]=t.BACK,_e=!0);_e&&t.drawBuffers(Z)}function Ke(D){return v!==D?(t.useProgram(D),v=D,!0):!1}const Ze={[$s]:t.FUNC_ADD,[U1]:t.FUNC_SUBTRACT,[O1]:t.FUNC_REVERSE_SUBTRACT};Ze[B1]=t.MIN,Ze[k1]=t.MAX;const ee={[z1]:t.ZERO,[G1]:t.ONE,[H1]:t.SRC_COLOR,[Y0]:t.SRC_ALPHA,[Y1]:t.SRC_ALPHA_SATURATE,[$1]:t.DST_COLOR,[W1]:t.DST_ALPHA,[V1]:t.ONE_MINUS_SRC_COLOR,[K0]:t.ONE_MINUS_SRC_ALPHA,[q1]:t.ONE_MINUS_DST_COLOR,[X1]:t.ONE_MINUS_DST_ALPHA,[K1]:t.CONSTANT_COLOR,[Z1]:t.ONE_MINUS_CONSTANT_COLOR,[J1]:t.CONSTANT_ALPHA,[Q1]:t.ONE_MINUS_CONSTANT_ALPHA};function ue(D,j,Z,_e,le,pe,ze,nt,se,We){if(D===as){g===!0&&(Fe(t.BLEND),g=!1);return}if(g===!1&&(ae(t.BLEND),g=!0),D!==F1){if(D!==m||We!==I){if((y!==$s||R!==$s)&&(t.blendEquation(t.FUNC_ADD),y=$s,R=$s),We)switch(D){case to:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ui:t.blendFunc(t.ONE,t.ONE);break;case mp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case gp:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:yt("WebGLState: Invalid blending: ",D);break}else switch(D){case to:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ui:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case mp:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gp:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",D);break}w=null,x=null,T=null,_=null,b.set(0,0,0),z=0,m=D,I=We}return}le=le||j,pe=pe||Z,ze=ze||_e,(j!==y||le!==R)&&(t.blendEquationSeparate(Ze[j],Ze[le]),y=j,R=le),(Z!==w||_e!==x||pe!==T||ze!==_)&&(t.blendFuncSeparate(ee[Z],ee[_e],ee[pe],ee[ze]),w=Z,x=_e,T=pe,_=ze),(nt.equals(b)===!1||se!==z)&&(t.blendColor(nt.r,nt.g,nt.b,se),b.copy(nt),z=se),m=D,I=!1}function ce(D,j){D.side===Ni?Fe(t.CULL_FACE):ae(t.CULL_FACE);let Z=D.side===wn;j&&(Z=!Z),Ce(Z),D.blending===to&&D.transparent===!1?ue(as):ue(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const _e=D.stencilWrite;o.setTest(_e),_e&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(t.SAMPLE_ALPHA_TO_COVERAGE):Fe(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(D){N!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),N=D)}function fe(D){D!==N1?(ae(t.CULL_FACE),D!==L&&(D===pp?t.cullFace(t.BACK):D===I1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Fe(t.CULL_FACE),L=D}function Je(D){D!==P&&(k&&t.lineWidth(D),P=D)}function Oe(D,j,Z){D?(ae(t.POLYGON_OFFSET_FILL),(E!==j||O!==Z)&&(E=j,O=Z,a.getReversed()&&(j=-j,Z=-Z),t.polygonOffset(j,Z))):Fe(t.POLYGON_OFFSET_FILL)}function rt(D){D?ae(t.SCISSOR_TEST):Fe(t.SCISSOR_TEST)}function ot(D){D===void 0&&(D=t.TEXTURE0+G-1),$!==D&&(t.activeTexture(D),$=D)}function ct(D,j,Z){Z===void 0&&($===null?Z=t.TEXTURE0+G-1:Z=$);let _e=q[Z];_e===void 0&&(_e={type:void 0,texture:void 0},q[Z]=_e),(_e.type!==D||_e.texture!==j)&&($!==Z&&(t.activeTexture(Z),$=Z),t.bindTexture(D,j||Re[D]),_e.type=D,_e.texture=j)}function B(){const D=q[$];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Qt(){try{t.compressedTexImage2D(...arguments)}catch(D){yt("WebGLState:",D)}}function lt(){try{t.compressedTexImage3D(...arguments)}catch(D){yt("WebGLState:",D)}}function Ct(){try{t.texSubImage2D(...arguments)}catch(D){yt("WebGLState:",D)}}function xe(){try{t.texSubImage3D(...arguments)}catch(D){yt("WebGLState:",D)}}function Xt(){try{t.compressedTexSubImage2D(...arguments)}catch(D){yt("WebGLState:",D)}}function Xe(){try{t.compressedTexSubImage3D(...arguments)}catch(D){yt("WebGLState:",D)}}function Ye(){try{t.texStorage2D(...arguments)}catch(D){yt("WebGLState:",D)}}function A(){try{t.texStorage3D(...arguments)}catch(D){yt("WebGLState:",D)}}function S(){try{t.texImage2D(...arguments)}catch(D){yt("WebGLState:",D)}}function W(){try{t.texImage3D(...arguments)}catch(D){yt("WebGLState:",D)}}function ie(D){return h[D]!==void 0?h[D]:t.getParameter(D)}function te(D,j){h[D]!==j&&(t.pixelStorei(D,j),h[D]=j)}function de(D){K.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function Se(D){ne.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),ne.copy(D))}function J(D,j){let Z=c.get(j);Z===void 0&&(Z=new WeakMap,c.set(j,Z));let _e=Z.get(D);_e===void 0&&(_e=t.getUniformBlockIndex(j,D.name),t.uniformBlockBinding(j,_e,_e),Z.set(D,_e))}function Q(D,j,Z){const le=c.get(j).get(D);l[le]!==Z&&(t.bindBufferBase(t.UNIFORM_BUFFER,le,Z),l[le]=Z)}function ge(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},h={},$=null,q={},f={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,y=null,w=null,x=null,R=null,T=null,_=null,b=new me(0,0,0),z=0,I=!1,N=null,L=null,P=null,E=null,O=null,K.set(0,0,t.canvas.width,t.canvas.height),ne.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:Fe,bindFramebuffer:St,drawBuffers:ke,useProgram:Ke,setBlending:ue,setMaterial:ce,setFlipSided:Ce,setCullFace:fe,setLineWidth:Je,setPolygonOffset:Oe,setScissorTest:rt,activeTexture:ot,bindTexture:ct,unbindTexture:B,compressedTexImage2D:Qt,compressedTexImage3D:lt,texImage2D:S,texImage3D:W,pixelStorei:te,getParameter:ie,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Ye,texStorage3D:A,texSubImage2D:Ct,texSubImage3D:xe,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Xe,scissor:de,viewport:Se,reset:ge}}function EE(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,u=new WeakMap,h=new Set;let f;const d=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return g?new OffscreenCanvas(A,S):Zl("canvas")}function y(A,S,W){let ie=1;const te=Ye(A);if((te.width>W||te.height>W)&&(ie=W/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const de=Math.floor(ie*te.width),Se=Math.floor(ie*te.height);f===void 0&&(f=m(de,Se));const J=S?m(de,Se):f;return J.width=de,J.height=Se,J.getContext("2d").drawImage(A,0,0,de,Se),qe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+de+"x"+Se+")."),J}else return"data"in A&&qe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function w(A){return A.generateMipmaps}function x(A){t.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function T(A,S,W,ie,te,de=!1){if(A!==null){if(t[A]!==void 0)return t[A];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Se;ie&&(Se=e.get("EXT_texture_norm16"),Se||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===t.RED&&(W===t.FLOAT&&(J=t.R32F),W===t.HALF_FLOAT&&(J=t.R16F),W===t.UNSIGNED_BYTE&&(J=t.R8),W===t.UNSIGNED_SHORT&&Se&&(J=Se.R16_EXT),W===t.SHORT&&Se&&(J=Se.R16_SNORM_EXT)),S===t.RED_INTEGER&&(W===t.UNSIGNED_BYTE&&(J=t.R8UI),W===t.UNSIGNED_SHORT&&(J=t.R16UI),W===t.UNSIGNED_INT&&(J=t.R32UI),W===t.BYTE&&(J=t.R8I),W===t.SHORT&&(J=t.R16I),W===t.INT&&(J=t.R32I)),S===t.RG&&(W===t.FLOAT&&(J=t.RG32F),W===t.HALF_FLOAT&&(J=t.RG16F),W===t.UNSIGNED_BYTE&&(J=t.RG8),W===t.UNSIGNED_SHORT&&Se&&(J=Se.RG16_EXT),W===t.SHORT&&Se&&(J=Se.RG16_SNORM_EXT)),S===t.RG_INTEGER&&(W===t.UNSIGNED_BYTE&&(J=t.RG8UI),W===t.UNSIGNED_SHORT&&(J=t.RG16UI),W===t.UNSIGNED_INT&&(J=t.RG32UI),W===t.BYTE&&(J=t.RG8I),W===t.SHORT&&(J=t.RG16I),W===t.INT&&(J=t.RG32I)),S===t.RGB_INTEGER&&(W===t.UNSIGNED_BYTE&&(J=t.RGB8UI),W===t.UNSIGNED_SHORT&&(J=t.RGB16UI),W===t.UNSIGNED_INT&&(J=t.RGB32UI),W===t.BYTE&&(J=t.RGB8I),W===t.SHORT&&(J=t.RGB16I),W===t.INT&&(J=t.RGB32I)),S===t.RGBA_INTEGER&&(W===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),W===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),W===t.UNSIGNED_INT&&(J=t.RGBA32UI),W===t.BYTE&&(J=t.RGBA8I),W===t.SHORT&&(J=t.RGBA16I),W===t.INT&&(J=t.RGBA32I)),S===t.RGB&&(W===t.UNSIGNED_SHORT&&Se&&(J=Se.RGB16_EXT),W===t.SHORT&&Se&&(J=Se.RGB16_SNORM_EXT),W===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),W===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),S===t.RGBA){const Q=de?Kl:dt.getTransfer(te);W===t.FLOAT&&(J=t.RGBA32F),W===t.HALF_FLOAT&&(J=t.RGBA16F),W===t.UNSIGNED_BYTE&&(J=Q===Tt?t.SRGB8_ALPHA8:t.RGBA8),W===t.UNSIGNED_SHORT&&Se&&(J=Se.RGBA16_EXT),W===t.SHORT&&Se&&(J=Se.RGBA16_SNORM_EXT),W===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),W===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(A,S){let W;return A?S===null||S===Oi||S===sa?W=t.DEPTH24_STENCIL8:S===vi?W=t.DEPTH32F_STENCIL8:S===fo&&(W=t.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Oi||S===sa?W=t.DEPTH_COMPONENT24:S===vi?W=t.DEPTH_COMPONENT32F:S===fo&&(W=t.DEPTH_COMPONENT16),W}function b(A,S){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==bn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function z(A){const S=new WeakRef(A);i.get(A).__ref=S,p.add(S),v.register(A,S,S)}function I(A){const S=i.get(A).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function N(A){P(A.target)}function L(A){E(A.target)}function P(A){A.removeEventListener("dispose",N),I(A),G(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function E(A){A.removeEventListener("dispose",L),I(A),H(A)}function O(){for(const A of p){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?E(S):P(S))}p.clear(),h.clear()}function G(A){const S=i.get(A);if(S.__webglInit===void 0)return;const W=A.source,ie=d.get(W);if(ie){const te=ie[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(A),Object.keys(ie).length===0&&d.delete(W)}i.remove(A)}function k(A){const S=i.get(A);t.deleteTexture(S.__webglTexture);const W=A.source,ie=d.get(W);delete ie[S.__cacheKey],a.memory.textures--}function H(A){const S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const W=A.depthTexture;if(W&&W.renderTarget===A&&P(W),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let de=0;de<S.__webglFramebuffer[te].length;de++)t.deleteFramebuffer(S.__webglFramebuffer[te][de]);else t.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)t.deleteFramebuffer(S.__webglFramebuffer[te]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const ie=A.textures;for(let te=0,de=ie.length;te<de;te++){const Se=i.get(ie[te]);Se.__webglTexture&&(t.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(ie[te])}i.remove(A)}let F=0;function $(){F=0}function q(){return F}function re(A){F=A}function Ee(){const A=F;return A>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,A}function K(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function ne(A,S){const W=i.get(A);if(A.isVideoTexture&&Xt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){const ie=A.image;if(ie===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(W,A,S);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+S)}function ye(A,S){const W=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){ce(W,A,S);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+S)}function Re(A,S){const W=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){ce(W,A,S);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+S)}function ae(A,S){const W=i.get(A);if(A.version>0&&W.__version!==A.version){Ce(W,A,S);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+S)}const Fe={[ho]:t.REPEAT,[er]:t.CLAMP_TO_EDGE,[eh]:t.MIRRORED_REPEAT},St={[_n]:t.NEAREST,[tx]:t.NEAREST_MIPMAP_NEAREST,[Ko]:t.NEAREST_MIPMAP_LINEAR,[bn]:t.LINEAR,[nu]:t.LINEAR_MIPMAP_NEAREST,[tr]:t.LINEAR_MIPMAP_LINEAR},ke={[sx]:t.NEVER,[ag]:t.ALWAYS,[ax]:t.LESS,[rg]:t.LEQUAL,[ox]:t.EQUAL,[sg]:t.GEQUAL,[lx]:t.GREATER,[cx]:t.NOTEQUAL};function Ke(A,S){if(S.type===vi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===bn||S.magFilter===nu||S.magFilter===Ko||S.magFilter===tr||S.minFilter===bn||S.minFilter===nu||S.minFilter===Ko||S.minFilter===tr)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,Fe[S.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,Fe[S.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,Fe[S.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,St[S.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,St[S.minFilter]),S.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,ke[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===_n||S.minFilter!==Ko&&S.minFilter!==tr||S.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ze(A,S){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",N),z(S));const ie=S.source;let te=d.get(ie);te===void 0&&(te={},d.set(ie,te));const de=K(S);if(de!==A.__cacheKey){te[de]===void 0&&(te[de]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,W=!0),te[de].usedTimes++;const Se=te[A.__cacheKey];Se!==void 0&&(te[A.__cacheKey].usedTimes--,Se.usedTimes===0&&k(S)),A.__cacheKey=de,A.__webglTexture=te[de].texture}return W}function ee(A,S,W){return Math.floor(Math.floor(A/W)/S)}function ue(A,S,W,ie){const de=A.updateRanges;if(de.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,W,ie,S.data);else{de.sort((D,j)=>D.start-j.start);let Se=0;for(let D=1;D<de.length;D++){const j=de[Se],Z=de[D],_e=j.start+j.count,le=ee(Z.start,S.width,4),pe=ee(j.start,S.width,4);Z.start<=_e+1&&le===pe&&ee(Z.start+Z.count-1,S.width,4)===le?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++Se,de[Se]=Z)}de.length=Se+1;const J=n.getParameter(t.UNPACK_ROW_LENGTH),Q=n.getParameter(t.UNPACK_SKIP_PIXELS),ge=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let D=0,j=de.length;D<j;D++){const Z=de[D],_e=Math.floor(Z.start/4),le=Math.ceil(Z.count/4),pe=_e%S.width,ze=Math.floor(_e/S.width),nt=le,se=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,pe),n.pixelStorei(t.UNPACK_SKIP_ROWS,ze),n.texSubImage2D(t.TEXTURE_2D,0,pe,ze,nt,se,W,ie,S.data)}A.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,J),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,ge)}}function ce(A,S,W){let ie=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=t.TEXTURE_3D);const te=Ze(A,S),de=S.source;n.bindTexture(ie,A.__webglTexture,t.TEXTURE0+W);const Se=i.get(de);if(de.version!==Se.__version||te===!0){if(n.activeTexture(t.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const se=dt.getPrimaries(dt.workingColorSpace),We=S.colorSpace===Pr?null:dt.getPrimaries(S.colorSpace),tt=S.colorSpace===Pr||se===We?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=y(S.image,!1,r.maxTextureSize);Q=Xe(S,Q);const ge=s.convert(S.format,S.colorSpace),D=s.convert(S.type);let j=T(S.internalFormat,ge,D,S.normalized,S.colorSpace,S.isVideoTexture);Ke(ie,S);let Z;const _e=S.mipmaps,le=S.isVideoTexture!==!0,pe=Se.__version===void 0||te===!0,ze=de.dataReady,nt=b(S,Q);if(S.isDepthTexture)j=_(S.format===Nr,S.type),pe&&(le?n.texStorage2D(t.TEXTURE_2D,1,j,Q.width,Q.height):n.texImage2D(t.TEXTURE_2D,0,j,Q.width,Q.height,0,ge,D,null));else if(S.isDataTexture)if(_e.length>0){le&&pe&&n.texStorage2D(t.TEXTURE_2D,nt,j,_e[0].width,_e[0].height);for(let se=0,We=_e.length;se<We;se++)Z=_e[se],le?ze&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,Z.width,Z.height,ge,D,Z.data):n.texImage2D(t.TEXTURE_2D,se,j,Z.width,Z.height,0,ge,D,Z.data);S.generateMipmaps=!1}else le?(pe&&n.texStorage2D(t.TEXTURE_2D,nt,j,Q.width,Q.height),ze&&ue(S,Q,ge,D)):n.texImage2D(t.TEXTURE_2D,0,j,Q.width,Q.height,0,ge,D,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){le&&pe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,nt,j,_e[0].width,_e[0].height,Q.depth);for(let se=0,We=_e.length;se<We;se++)if(Z=_e[se],S.format!==xi)if(ge!==null)if(le){if(ze)if(S.layerUpdates.size>0){const tt=jp(Z.width,Z.height,S.format,S.type);for(const be of S.layerUpdates){const Rt=Z.data.subarray(be*tt/Z.data.BYTES_PER_ELEMENT,(be+1)*tt/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,be,Z.width,Z.height,1,ge,Rt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,Q.depth,ge,Z.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,j,Z.width,Z.height,Q.depth,0,Z.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ze&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,Q.depth,ge,D,Z.data):n.texImage3D(t.TEXTURE_2D_ARRAY,se,j,Z.width,Z.height,Q.depth,0,ge,D,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{le&&pe&&n.texStorage2D(t.TEXTURE_2D,nt,j,_e[0].width,_e[0].height);for(let se=0,We=_e.length;se<We;se++)Z=_e[se],S.format!==xi?ge!==null?le?ze&&n.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,Z.width,Z.height,ge,Z.data):n.compressedTexImage2D(t.TEXTURE_2D,se,j,Z.width,Z.height,0,Z.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ze&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,Z.width,Z.height,ge,D,Z.data):n.texImage2D(t.TEXTURE_2D,se,j,Z.width,Z.height,0,ge,D,Z.data)}else if(S.isDataArrayTexture)if(le){if(pe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,nt,j,Q.width,Q.height,Q.depth),ze)if(S.layerUpdates.size>0){const se=jp(Q.width,Q.height,S.format,S.type);for(const We of S.layerUpdates){const tt=Q.data.subarray(We*se/Q.data.BYTES_PER_ELEMENT,(We+1)*se/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,We,Q.width,Q.height,1,ge,D,tt)}S.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,D,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,ge,D,Q.data);else if(S.isData3DTexture)le?(pe&&n.texStorage3D(t.TEXTURE_3D,nt,j,Q.width,Q.height,Q.depth),ze&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,D,Q.data)):n.texImage3D(t.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,ge,D,Q.data);else if(S.isFramebufferTexture){if(pe)if(le)n.texStorage2D(t.TEXTURE_2D,nt,j,Q.width,Q.height);else{let se=Q.width,We=Q.height;for(let tt=0;tt<nt;tt++)n.texImage2D(t.TEXTURE_2D,tt,j,se,We,0,ge,D,null),se>>=1,We>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in t){const se=t.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),Q.parentNode!==se){se.appendChild(Q),h.add(S),se.onpaint=We=>{const tt=We.changedElements;for(const be of h)tt.includes(be.image)&&(be.needsUpdate=!0)},se.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,Q);else{const tt=t.RGBA,be=t.RGBA,Rt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,tt,be,Rt,Q)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(_e.length>0){if(le&&pe){const se=Ye(_e[0]);n.texStorage2D(t.TEXTURE_2D,nt,j,se.width,se.height)}for(let se=0,We=_e.length;se<We;se++)Z=_e[se],le?ze&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,ge,D,Z):n.texImage2D(t.TEXTURE_2D,se,j,ge,D,Z);S.generateMipmaps=!1}else if(le){if(pe){const se=Ye(Q);n.texStorage2D(t.TEXTURE_2D,nt,j,se.width,se.height)}ze&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ge,D,Q)}else n.texImage2D(t.TEXTURE_2D,0,j,ge,D,Q);w(S)&&S.mipmapsAutoUpdate===!0&&x(ie),Se.__version=de.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ce(A,S,W){if(S.image.length!==6)return;const ie=Ze(A,S),te=S.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+W);const de=i.get(te);if(te.version!==de.__version||ie===!0){n.activeTexture(t.TEXTURE0+W);const Se=dt.getPrimaries(dt.workingColorSpace),J=S.colorSpace===Pr?null:dt.getPrimaries(S.colorSpace),Q=S.colorSpace===Pr||Se===J?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ge=S.isCompressedTexture||S.image[0].isCompressedTexture,D=S.image[0]&&S.image[0].isDataTexture,j=[];for(let be=0;be<6;be++)!ge&&!D?j[be]=y(S.image[be],!0,r.maxCubemapSize):j[be]=D?S.image[be].image:S.image[be],j[be]=Xe(S,j[be]);const Z=j[0],_e=s.convert(S.format,S.colorSpace),le=s.convert(S.type);let pe=T(S.internalFormat,_e,le,S.normalized,S.colorSpace);const ze=S.isVideoTexture!==!0,nt=de.__version===void 0||ie===!0,se=te.dataReady;let We=b(S,Z);Ke(t.TEXTURE_CUBE_MAP,S);let tt;if(S.isDepthTexture){if(pe=_(S.format===Nr,S.type),nt)if(ze)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,pe,Z.width,Z.height);else for(let be=0;be<6;be++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,Z.width,Z.height,0,_e,le,null)}else if(ge){ze&&nt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,We,pe,Z.width,Z.height);for(let be=0;be<6;be++){tt=j[be].mipmaps;for(let Rt=0;Rt<tt.length;Rt++){const hn=tt[Rt];S.format!==xi?_e!==null?ze?se&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Rt,0,0,hn.width,hn.height,_e,hn.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Rt,pe,hn.width,hn.height,0,hn.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Rt,0,0,hn.width,hn.height,_e,le,hn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Rt,pe,hn.width,hn.height,0,_e,le,hn.data)}}}else{if(tt=S.mipmaps,ze&&nt){tt.length>0&&We++;const be=Ye(j[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,We,pe,be.width,be.height)}for(let be=0;be<6;be++)if(D){ze?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,j[be].width,j[be].height,_e,le,j[be].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,j[be].width,j[be].height,0,_e,le,j[be].data);for(let Rt=0;Rt<tt.length;Rt++){const vr=tt[Rt].image[be].image;ze?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Rt+1,0,0,vr.width,vr.height,_e,le,vr.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Rt+1,pe,vr.width,vr.height,0,_e,le,vr.data)}}else{ze?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,_e,le,j[be]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,_e,le,j[be]);for(let Rt=0;Rt<tt.length;Rt++){const hn=tt[Rt];ze?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Rt+1,0,0,_e,le,hn.image[be]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,Rt+1,pe,_e,le,hn.image[be])}}}w(S)&&S.mipmapsAutoUpdate===!0&&x(t.TEXTURE_CUBE_MAP),de.__version=te.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function fe(A,S,W,ie,te,de){const Se=s.convert(W.format,W.colorSpace),J=s.convert(W.type),Q=T(W.internalFormat,Se,J,W.normalized,W.colorSpace),ge=i.get(S),D=i.get(W);if(D.__renderTarget=S,!ge.__hasExternalTextures){const j=Math.max(1,S.width>>de),Z=Math.max(1,S.height>>de);te===t.TEXTURE_3D||te===t.TEXTURE_2D_ARRAY?n.texImage3D(te,de,Q,j,Z,S.depth,0,Se,J,null):n.texImage2D(te,de,Q,j,Z,0,Se,J,null)}n.bindFramebuffer(t.FRAMEBUFFER,A),xe(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ie,te,D.__webglTexture,0,Ct(S)):(te===t.TEXTURE_2D||te>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ie,te,D.__webglTexture,de),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Je(A,S,W){if(t.bindRenderbuffer(t.RENDERBUFFER,A),S.depthBuffer){const ie=S.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,de=_(S.stencilBuffer,te),Se=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;xe(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ct(S),de,S.width,S.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ct(S),de,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,de,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Se,t.RENDERBUFFER,A)}else{const ie=S.textures;for(let te=0;te<ie.length;te++){const de=ie[te],Se=s.convert(de.format,de.colorSpace),J=s.convert(de.type),Q=T(de.internalFormat,Se,J,de.normalized,de.colorSpace);xe(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ct(S),Q,S.width,S.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ct(S),Q,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,Q,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Oe(A,S,W){const ie=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(S.depthTexture);te.__renderTarget=S;const de=ie?S.depthTexture.image[0]:S.depthTexture.image;(!te.__webglTexture||de.width!==S.width||de.height!==S.height)&&(de.width=S.width,de.height=S.height,S.depthTexture.needsUpdate=!0),ie?ae(S.depthTexture,0):ne(S.depthTexture,0);const Se=te.__webglTexture,J=Ct(S),Q=ie?t.TEXTURE_CUBE_MAP_POSITIVE_X+W:t.TEXTURE_2D,ge=S.depthTexture.format===Nr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(S.depthTexture.format===Or)xe(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ge,Q,Se,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,ge,Q,Se,0);else if(S.depthTexture.format===Nr)xe(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ge,Q,Se,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,ge,Q,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(A){const S=i.get(A),W=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const ie=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){const te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=ie}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let ie=0;ie<6;ie++)Oe(S.__webglFramebuffer[ie],A,ie);else A.texture.mipmaps.length>0?Oe(S.__webglFramebuffer[0],A,0):Oe(S.__webglFramebuffer,A,0);else if(W){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=t.createRenderbuffer(),Je(S.__webglDepthbuffer[ie],A,!1);else{const te=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer[ie];t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,de)}}else if(A.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),Je(S.__webglDepthbuffer,A,!1);else{const te=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,de)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ot(A,S,W){const ie=i.get(A);S!==void 0&&fe(ie.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),W!==void 0&&rt(A)}function ct(A){const S=A.texture,W=i.get(A),ie=i.get(S);A.addEventListener("dispose",L),z(A);const te=A.textures,de=A.isWebGLCubeRenderTarget===!0,Se=te.length>1;if(Se||(ie.__webglTexture===void 0&&(ie.__webglTexture=t.createTexture()),ie.__version=S.version,a.memory.textures++),de){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Q=0;Q<S.mipmaps.length;Q++)W.__webglFramebuffer[J][Q]=t.createFramebuffer()}else W.__webglFramebuffer[J]=t.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)W.__webglFramebuffer[J]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(Se)for(let J=0,Q=te.length;J<Q;J++){const ge=i.get(te[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=t.createTexture(),a.memory.textures++)}if(A.samples>0&&xe(A)===!1){W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){const Q=te[J];W.__webglColorRenderbuffer[J]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[J]);const ge=s.convert(Q.format,Q.colorSpace),D=s.convert(Q.type),j=T(Q.internalFormat,ge,D,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),Z=Ct(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Z,j,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+J,t.RENDERBUFFER,W.__webglColorRenderbuffer[J])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=t.createRenderbuffer(),Je(W.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(de){n.bindTexture(t.TEXTURE_CUBE_MAP,ie.__webglTexture),Ke(t.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)fe(W.__webglFramebuffer[J][Q],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else fe(W.__webglFramebuffer[J],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(S)?x(t.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}else if(Se){for(let J=0,Q=te.length;J<Q;J++){const ge=te[J],D=i.get(ge);let j=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(j,D.__webglTexture),Ke(j,ge),fe(W.__webglFramebuffer,A,ge,t.COLOR_ATTACHMENT0+J,j,0),w(ge)&&x(j)}n.unbindTexture()}else{let J=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(J,ie.__webglTexture),Ke(J,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)fe(W.__webglFramebuffer[Q],A,S,t.COLOR_ATTACHMENT0,J,Q);else fe(W.__webglFramebuffer,A,S,t.COLOR_ATTACHMENT0,J,0);w(S)?x(J):S.mipmaps.length>0&&t.texParameteri(J,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}A.depthBuffer&&rt(A)}function B(A){const S=A.textures;for(let W=0,ie=S.length;W<ie;W++){const te=S[W];if(w(te)&&te.mipmapsAutoUpdate===!0){const de=R(A),Se=i.get(te).__webglTexture;n.bindTexture(de,Se),x(de),n.unbindTexture()}}}const Qt=[];function lt(A){if(A.samples>0){if(xe(A)===!1){const S=A.textures,W=A.width,ie=A.height;let te=t.COLOR_BUFFER_BIT;const de=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=i.get(A),J=S.length>1;if(J)for(let ge=0;ge<S.length;ge++)n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ge=0;ge<S.length;ge++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=t.STENCIL_BUFFER_BIT)),J){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);const D=i.get(S[ge]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}t.blitFramebuffer(0,0,W,ie,0,0,W,ie,te,t.NEAREST),l===!0&&(Qt.length=0,Qt.push(t.COLOR_ATTACHMENT0+ge),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Qt.push(de),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Qt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<S.length;ge++){n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);const D=i.get(S[ge]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const S=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function Ct(A){return Math.min(r.maxSamples,A.samples)}function xe(A){const S=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Xt(A){const S=a.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function Xe(A,S){const W=A.colorSpace,ie=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==Yl&&W!==Pr&&(dt.getTransfer(W)===Tt?(ie!==xi||te!==Kn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",W)),S}function Ye(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=$,this.getTextureUnits=q,this.setTextureUnits=re,this.setTexture2D=ne,this.setTexture2DArray=ye,this.setTexture3D=Re,this.setTextureCube=ae,this.rebindTextures=ot,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=xe,this.dispose=O}function bE(t,e){function n(i,r=Pr){let s;const a=dt.getTransfer(r);if(i===Kn)return t.UNSIGNED_BYTE;if(i===bf)return t.UNSIGNED_SHORT_4_4_4_4;if(i===wf)return t.UNSIGNED_SHORT_5_5_5_1;if(i===eg)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===tg)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Q0)return t.BYTE;if(i===j0)return t.SHORT;if(i===fo)return t.UNSIGNED_SHORT;if(i===Ef)return t.INT;if(i===Oi)return t.UNSIGNED_INT;if(i===vi)return t.FLOAT;if(i===Nn)return t.HALF_FLOAT;if(i===ng)return t.ALPHA;if(i===ig)return t.RGB;if(i===xi)return t.RGBA;if(i===Or)return t.DEPTH_COMPONENT;if(i===Nr)return t.DEPTH_STENCIL;if(i===Tf)return t.RED;if(i===Af)return t.RED_INTEGER;if(i===ds)return t.RG;if(i===Rf)return t.RG_INTEGER;if(i===Cf)return t.RGBA_INTEGER;if(i===Nl||i===Il||i===Dl||i===Fl)if(a===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Nl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Il)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Nl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Il)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===nh||i===ih||i===rh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===th)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ih)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===ah||i===oh||i===lh||i===ch||i===$l||i===uh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sh||i===ah)return a===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===oh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===lh)return s.COMPRESSED_R11_EAC;if(i===ch)return s.COMPRESSED_SIGNED_R11_EAC;if(i===$l)return s.COMPRESSED_RG11_EAC;if(i===uh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hh||i===fh||i===dh||i===ph||i===mh||i===gh||i===_h||i===vh||i===xh||i===Sh||i===Mh||i===yh||i===Eh||i===bh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_h)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bh)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Th||i===Ah)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wh)return a===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ch||i===ql||i===Ph)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ql)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const wE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TE=`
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

}`;class AE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Sg(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Nt({vertexShader:wE,fragmentShader:TE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Lt(new hr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class RE extends xs{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new AE,m={},y=n.getContextAttributes();let w=null,x=null;const R=[],T=[],_=new oe;let b=null,z=null;const I=new li;I.viewport=new Yt;const N=new li;N.viewport=new Yt;const L=[I,N],P=new O2;let E=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ne=R[K];return ne===void 0&&(ne=new cu,R[K]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(K){let ne=R[K];return ne===void 0&&(ne=new cu,R[K]=ne),ne.getGripSpace()},this.getHand=function(K){let ne=R[K];return ne===void 0&&(ne=new cu,R[K]=ne),ne.getHandSpace()};function G(K){const ne=T.indexOf(K.inputSource);if(ne===-1)return;const ye=R[ne];ye!==void 0&&(ye.update(K.inputSource,K.frame,c||a),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",H);for(let K=0;K<R.length;K++){const ne=T[K];ne!==null&&(T[K]=null,R[K].disconnect(ne))}E=null,O=null,g.reset();for(const K in m)delete m[K];if(e.setRenderTarget(w),d=null,f=null,h=null,r=null,x=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),z!==null){const K=z.camera;K.fov=z.fov,K.zoom=z.zoom,K.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",k),r.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Re=null,ae=null;y.depth&&(ae=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ye=y.stencil?Nr:Or,Re=y.stencil?sa:Oi);const Fe={colorFormat:n.RGBA8,depthFormat:ae,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Fe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new In(f.textureWidth,f.textureHeight,{format:xi,type:Kn,depthTexture:new aa(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,n,ye),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new In(d.framebufferWidth,d.framebufferHeight,{format:xi,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(K){for(let ne=0;ne<K.removed.length;ne++){const ye=K.removed[ne],Re=T.indexOf(ye);Re>=0&&(T[Re]=null,R[Re].disconnect(ye))}for(let ne=0;ne<K.added.length;ne++){const ye=K.added[ne];let Re=T.indexOf(ye);if(Re===-1){for(let Fe=0;Fe<R.length;Fe++)if(Fe>=T.length){T.push(ye),Re=Fe;break}else if(T[Fe]===null){T[Fe]=ye,Re=Fe;break}if(Re===-1)break}const ae=R[Re];ae&&ae.connect(ye)}}function F(K,ne){ne===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ne.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ne=K.near,ye=K.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),P.near=N.near=I.near=ne,P.far=N.far=I.far=ye,(E!==P.near||O!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),E=P.near,O=P.far),P.layers.mask=K.layers.mask|6,I.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;const Re=K.parent,ae=P.cameras;F(P,Re);for(let Fe=0;Fe<ae.length;Fe++)F(ae[Fe],Re);P.projectionMatrix.copy(I.projectionMatrix),P.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&K.isPerspectiveCamera&&(z={camera:K,fov:K.fov,zoom:K.zoom}),$(K,P,Re)};function $(K,ne,ye){ye===null?K.matrix.copy(ne.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(ne.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ne.projectionMatrix),K.projectionMatrixInverse.copy(ne.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=mo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(K){return m[K]};let q=null;function re(K,ne){if(u=ne.getViewerPose(c||a),p=ne,u!==null){const ye=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Re=!1;ye.length!==P.cameras.length&&(P.cameras.length=0,Re=!0);for(let ke=0;ke<ye.length;ke++){const Ke=ye[ke];let Ze=null;if(d!==null)Ze=d.getViewport(Ke);else{const ue=h.getViewSubImage(f,Ke);Ze=ue.viewport,ke===0&&(e.setRenderTargetTextures(x,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(x))}let ee=L[ke];ee===void 0&&(ee=new li,ee.layers.enable(ke),ee.viewport=new Yt,L[ke]=ee),ee.matrix.fromArray(Ke.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ke.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),ke===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Re===!0&&P.cameras.push(ee)}const ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const ke=h.getDepthInformation(ye[0]);ke&&ke.isValid&&ke.texture&&g.init(ke,r.renderState)}if(ae&&ae.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let ke=0;ke<ye.length;ke++){const Ke=ye[ke].camera;if(Ke){let Ze=m[Ke];Ze||(Ze=new Sg,m[Ke]=Ze);const ee=h.getCameraImage(Ke);Ze.sourceTexture=ee}}}}for(let ye=0;ye<R.length;ye++){const Re=T[ye],ae=R[ye];Re!==null&&ae!==void 0&&ae.update(Re,ne,c||a)}q&&q(K,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),p=null}const Ee=new Bg;Ee.setAnimationLoop(re),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}}const CE=new At,Yg=new je;Yg.set(-1,0,0,0,1,0,0,0,1);function PE(t,e){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Ng(t)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,y,w,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),h(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=e.get(m),w=y.envMap,x=y.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(CE.makeRotationFromEuler(x)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Yg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=w*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function LE(t,e,n,i){let r={},s={};function a(y,w){const x=w.program;i.uniformBlockBinding(y,x,r[y.id])}function o(y,w){let x=r[y.id];x===void 0&&(p(y),x=l(y),r[y.id]=x,y.addEventListener("dispose",g));const R=w.program;i.updateUBOMapping(y,R);const T=e.render.frame;s[y.id]!==T&&(c(y),s[y.id]=T)}function l(y){const w=t.createBuffer(),x=y.__size,R=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,x,R),t.bindBuffer(t.UNIFORM_BUFFER,null),w}function c(y){const w=r[y.id],x=y.uniforms,R=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,w);for(let T=0,_=x.length;T<_;T++){const b=x[T];if(Array.isArray(b))for(let z=0,I=b.length;z<I;z++)u(b[z],T,z,R);else u(b,T,0,R)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(y,w,x,R){if(f(y,w,x,R)===!0){const T=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let z=0;z<_.length;z++){const I=_[z],N=v(I,!0);h(I,y.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,y.__data)}}function h(y,w,x){typeof y=="number"||typeof y=="boolean"?w[x]=y:y.isMatrix3?(w[x]=y.elements[0],w[x+1]=y.elements[1],w[x+2]=y.elements[2],w[x+3]=0,w[x+4]=y.elements[3],w[x+5]=y.elements[4],w[x+6]=y.elements[5],w[x+7]=0,w[x+8]=y.elements[6],w[x+9]=y.elements[7],w[x+10]=y.elements[8],w[x+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-x),x):y.toArray(w,x)}function f(y,w,x,R){const T=y.value,_=w+"_"+x;if(Array.isArray(T)){R[_]===void 0&&(R[_]=[]);const b=R[_];let z=!1;for(let I=0;I<T.length;I++)d(T[I],b,I)===!0&&(z=!0);return z}return d(T,R,_)}function d(y,w,x){if(w[x]===void 0)return typeof y=="number"||typeof y=="boolean"?w[x]=y:ArrayBuffer.isView(y)?w[x]=y.slice():w[x]=y.clone(),!0;{const R=w[x];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return w[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){const w=y.uniforms;let x=0;const R=16;for(let _=0,b=w.length;_<b;_++){const z=Array.isArray(w[_])?w[_]:[w[_]];for(let I=0,N=z.length;I<N;I++){const L=z[I],P=Array.isArray(L.value)?L.value:[L.value],E=Array.isArray(w[_])||Array.isArray(L.value);let O=x;for(let k=0,H=P.length;k<H;k++){const F=P[k],$=v(F,E),q=x%R,re=q%$.boundary,Ee=q+re;x+=re,Ee!==0&&R-Ee<$.storage&&(x+=R-Ee),k===0&&(O=x),x+=$.storage}const G=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new G((x-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}const T=x%R;return T>0&&(x+=R-T),y.__size=x,y.__cache={},this}function v(y,w){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(y){const w=y.target;w.removeEventListener("dispose",g),t.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function m(){for(const y in r)t.deleteBuffer(r[y]);r={},s={}}return{bind:a,update:o,dispose:m}}const NE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ri=null;function IE(){return Ri===null&&(Ri=new If(NE,16,16,ds,Nn),Ri.name="DFG_LUT",Ri.minFilter=bn,Ri.magFilter=bn,Ri.wrapS=er,Ri.wrapT=er,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}class DE{constructor(e={}){const{canvas:n=fx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Kn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const v=d,g=new Set([Cf,Rf,Af]),m=new Set([Kn,Oi,fo,sa,bf,wf]),y=new Uint32Array(4),w=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let R=null,T=null;const _=[],b=[];let z=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let N=!1,L=null,P=null,E=null,O=null;this._outputColorSpace=Cn;let G=0,k=0,H=null,F=-1,$=null;const q=new Yt,re=new Yt;let Ee=null;const K=new me(0);let ne=0,ye=n.width,Re=n.height,ae=1,Fe=null,St=null;const ke=new Yt(0,0,ye,Re),Ke=new Yt(0,0,ye,Re);let Ze=!1;const ee=new go,ue=new Df;let ce=!1,Ce=!1;const fe=new At,Je=new C,Oe=new Yt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function ct(){return H===null?ae:1}let B=i;function Qt(M,U){return n.getContext(M,U)}let lt,Ct,xe,Xt,Xe,Ye,A,S,W,ie,te,de,Se,J,Q,ge,D,j,Z,_e,le,pe,ze;try{const M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${gf}`),n.addEventListener("webglcontextlost",We,!1),n.addEventListener("webglcontextrestored",tt,!1),n.addEventListener("webglcontextcreationerror",be,!1),B===null){const U="webgl2";if(B=Qt(U,M),B===null)throw Qt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(M){throw n.removeEventListener("webglcontextlost",We,!1),n.removeEventListener("webglcontextrestored",tt,!1),n.removeEventListener("webglcontextcreationerror",be,!1),yt("WebGLRenderer: "+M.message),M}function nt(){lt=new OM(B),lt.init(),le=new bE(B,lt),Ct=new TM(B,lt,e,le),xe=new yE(B,lt),Ct.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),P=B.createFramebuffer(),E=B.createFramebuffer(),O=B.createFramebuffer(),Xt=new zM(B),Xe=new lE,Ye=new EE(B,lt,xe,Xe,Ct,le,Xt),A=new UM(I),S=new H2(B),pe=new bM(B,S),W=new BM(B,S,Xt,pe),ie=new HM(B,W,S,pe,Xt),j=new GM(B,Ct,Ye),Q=new AM(Xe),te=new oE(I,A,lt,Ct,pe,Q),de=new PE(I,Xe),Se=new uE,J=new gE(lt),D=new EM(I,A,xe,ie,p,l),ge=new ME(I,ie,Ct),ze=new LE(B,Xt,Ct,xe),Z=new wM(B,lt,Xt),_e=new kM(B,lt,Xt),Xt.programs=te.programs,I.capabilities=Ct,I.extensions=lt,I.properties=Xe,I.renderLists=Se,I.shadowMap=ge,I.state=xe,I.info=Xt}v!==Kn&&(z=new WM(v,n.width,n.height,o,r,s));const se=new RE(I,B);this.xr=se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const M=lt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=lt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(M){M!==void 0&&(ae=M,this.setSize(ye,Re,!1))},this.getSize=function(M){return M.set(ye,Re)},this.setSize=function(M,U,Y=!0){if(se.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=M,Re=U,n.width=Math.floor(M*ae),n.height=Math.floor(U*ae),Y===!0&&(n.style.width=M+"px",n.style.height=U+"px"),z!==null&&z.setSize(n.width,n.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(ye*ae,Re*ae).floor()},this.setDrawingBufferSize=function(M,U,Y){ye=M,Re=U,ae=Y,n.width=Math.floor(M*Y),n.height=Math.floor(U*Y),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(v===Kn){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(q)},this.getViewport=function(M){return M.copy(ke)},this.setViewport=function(M,U,Y,V){M.isVector4?ke.set(M.x,M.y,M.z,M.w):ke.set(M,U,Y,V),xe.viewport(q.copy(ke).multiplyScalar(ct()).round())},this.getScissor=function(M){return M.copy(Ke)},this.setScissor=function(M,U,Y,V){M.isVector4?Ke.set(M.x,M.y,M.z,M.w):Ke.set(M,U,Y,V),xe.scissor(re.copy(Ke).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(M){xe.setScissorTest(Ze=M)},this.setOpaqueSort=function(M){Fe=M},this.setTransparentSort=function(M){St=M},this.getClearColor=function(M){return M.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,Y=!0){let V=0;if(M){let X=!1;if(H!==null){const Me=H.texture.format;X=g.has(Me)}if(X){const Me=H.texture.type,Pe=m.has(Me),ve=D.getClearColor(),Ae=D.getClearAlpha(),Be=ve.r,Qe=ve.g,ut=ve.b;Pe?(y[0]=Be,y[1]=Qe,y[2]=ut,y[3]=Ae,B.clearBufferuiv(B.COLOR,0,y)):(w[0]=Be,w[1]=Qe,w[2]=ut,w[3]=Ae,B.clearBufferiv(B.COLOR,0,w))}else V|=B.COLOR_BUFFER_BIT}U&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),L=M},this.dispose=function(){n.removeEventListener("webglcontextlost",We,!1),n.removeEventListener("webglcontextrestored",tt,!1),n.removeEventListener("webglcontextcreationerror",be,!1),D.dispose(),Se.dispose(),J.dispose(),Ye.dispose(),Xe.dispose(),A.dispose(),ie.dispose(),W.dispose(),pe.dispose(),ze.dispose(),te.dispose(),se.dispose(),se.removeEventListener("sessionstart",rp),se.removeEventListener("sessionend",sp),Yr.stop()};function We(M){M.preventDefault(),xp("WebGLRenderer: Context Lost."),N=!0}function tt(){xp("WebGLRenderer: Context Restored."),N=!1;const M=Xt.autoReset,U=ge.enabled,Y=ge.autoUpdate,V=ge.needsUpdate,X=ge.type;nt(),Xt.autoReset=M,ge.enabled=U,ge.autoUpdate=Y,ge.needsUpdate=V,ge.type=X}function be(M){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Rt(M){const U=M.target;U.removeEventListener("dispose",Rt),hn(U)}function hn(M){vr(M),Xe.remove(M)}function vr(M){const U=Xe.get(M).programs;U!==void 0&&(U.forEach(function(Y){te.releaseProgram(Y)}),M.isShaderMaterial&&te.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,Y,V,X,Me){U===null&&(U=rt);const Pe=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=C1(M,U,Y,V,X);xe.setMaterial(V,Pe);let Ae=Y.index,Be=1;if(V.wireframe===!0){if(Ae=W.getWireframeAttribute(Y),Ae===void 0)return;Be=2}const Qe=Y.drawRange,ut=Y.attributes.position;let Ne=Qe.start*Be,ht=(Qe.start+Qe.count)*Be;Me!==null&&(Ne=Math.max(Ne,Me.start*Be),ht=Math.min(ht,(Me.start+Me.count)*Be)),Ae!==null?(Ne=Math.max(Ne,0),ht=Math.min(ht,Ae.count)):ut!=null&&(Ne=Math.max(Ne,0),ht=Math.min(ht,ut.count));const jt=ht-Ne;if(jt<0||jt===1/0)return;pe.setup(X,V,ve,Y,Ae);let It,Pt=Z;if(Ae!==null&&(It=S.get(Ae),Pt=_e,Pt.setIndex(It)),X.isMesh)V.wireframe===!0?(xe.setLineWidth(V.wireframeLinewidth*ct()),Pt.setMode(B.LINES)):Pt.setMode(B.TRIANGLES);else if(X.isLine){let xn=V.linewidth;xn===void 0&&(xn=1),xe.setLineWidth(xn*ct()),X.isLineSegments?Pt.setMode(B.LINES):X.isLineLoop?Pt.setMode(B.LINE_LOOP):Pt.setMode(B.LINE_STRIP)}else X.isPoints?Pt.setMode(B.POINTS):X.isSprite&&Pt.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const xn=X._multiDrawStarts,Ie=X._multiDrawCounts,An=X._multiDrawCount,bt=Ae?S.get(Ae).bytesPerElement:1,Kr=Xe.get(V).currentProgram.getUniforms();for(let Sn=0;Sn<An;Sn++)Kr.setValue(B,"_gl_DrawID",Sn),Pt.render(xn[Sn]/bt,Ie[Sn])}else if(X.isInstancedMesh)Pt.renderInstances(Ne,jt,X.count);else if(Y.isInstancedBufferGeometry){const xn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ie=Math.min(Y.instanceCount,xn);Pt.renderInstances(Ne,jt,Ie)}else Pt.render(Ne,jt)};function ip(M,U,Y,V){L!==null&&M.isNodeMaterial&&L.setObject(V,M),ce===!0&&Q.setState(M,Y,!1),M.transparent===!0&&M.side===Ni&&M.forceSinglePass===!1?(M.side=wn,M.needsUpdate=!0,Ua(M,U,V),M.side=fs,M.needsUpdate=!0,Ua(M,U,V),M.side=Ni):Ua(M,U,V)}this.compile=function(M,U,Y=null){Y===null&&(Y=M),L!==null&&L.renderStart(M,U,Y),T=J.get(Y),T.init(U),b.push(T),Y.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),M!==Y&&M.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),Ce=this.localClippingEnabled,ce=Q.init(this.clippingPlanes,Ce),ce===!0&&Q.setGlobalState(this.clippingPlanes,U),L!==null&&ge.render(T.state.shadowsArray,Y,U);const V=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Me=X.material;if(Me)if(Array.isArray(Me))for(let Pe=0;Pe<Me.length;Pe++){const ve=Me[Pe];ip(ve,Y,U,X),V.add(ve)}else ip(Me,Y,U,X),V.add(Me)}),T=b.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(M,U,Y=null){const V=this.compile(M,U,Y);return new Promise(X=>{function Me(){if(V.forEach(function(Pe){const Ae=Xe.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&V.delete(Pe)}),V.size===0){X(M);return}setTimeout(Me,10)}lt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Qc=null;function A1(M){Qc&&Qc(M)}function rp(){Yr.stop()}function sp(){Yr.start()}const Yr=new Bg;Yr.setAnimationLoop(A1),typeof self<"u"&&Yr.setContext(self),this.setAnimationLoop=function(M){Qc=M,se.setAnimationLoop(M),M===null?Yr.stop():Yr.start()},se.addEventListener("sessionstart",rp),se.addEventListener("sessionend",sp),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(M,U);const Y=se.enabled===!0&&se.isPresenting===!0,V=z!==null&&(H===null||Y)&&z.begin(I,H);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,U,H),T=J.get(M,b.length),T.init(U),T.state.textureUnits=Ye.getTextureUnits(),b.push(T),fe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ue.setFromArrayCamera(U):ee.setFromProjectionMatrix(fe,Si,U.reversedDepth),Ce=this.localClippingEnabled,ce=Q.init(this.clippingPlanes,Ce),R=Se.get(M,_.length),R.init(),_.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Pe=I.xr.getDepthSensingMesh();Pe!==null&&jc(Pe,U,-1/0,I.sortObjects)}jc(M,U,0,I.sortObjects),R.finish(),L!==null&&L.updateLights(T.state.lightsArray),I.sortObjects===!0&&R.sort(Fe,St),ot=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ot&&D.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),ce===!0&&Q.beginShadows();const X=T.state.shadowsArray;if(ge.render(X,M,U),ce===!0&&Q.endShadows(),(V&&z.hasRenderPass())===!1){const Pe=R.opaque,ve=R.transmissive;if(T.setupLights(),U.isArrayCamera){const Ae=U.cameras;if(ve.length>0)for(let Be=0,Qe=Ae.length;Be<Qe;Be++){const ut=Ae[Be];op(Pe,ve,M,ut)}ot&&D.render(M);for(let Be=0,Qe=Ae.length;Be<Qe;Be++){const ut=Ae[Be];ap(R,M,ut,ut.viewport)}}else ve.length>0&&op(Pe,ve,M,U),ot&&D.render(M),ap(R,M,U)}H!==null&&k===0&&(Ye.updateMultisampleRenderTarget(H),Ye.updateRenderTargetMipmap(H)),V&&z.end(I),M.isScene===!0&&M.onAfterRender(I,M,U),pe.resetDefaultState(),F=-1,$=null,b.pop(),b.length>0?(T=b[b.length-1],Ye.setTextureUnits(T.state.textureUnits),ce===!0&&Q.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,L!==null&&L.renderEnd()};function jc(M,U,Y,V){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){const Pe=U.isArrayCamera?ue:ee;if(!M.frustumCulled||M.intersectsFrustum(Pe)){V&&Oe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(fe);const ve=ie.update(M),Ae=M.material;Ae.visible&&R.push(M,ve,Ae,Y,Oe.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){const Pe=U.isArrayCamera?ue:ee;if(!M.frustumCulled||M.intersectsFrustum(Pe)){const ve=ie.update(M),Ae=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Oe.copy(M.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Oe.copy(ve.boundingSphere.center)),Oe.applyMatrix4(M.matrixWorld).applyMatrix4(fe)),Array.isArray(Ae)){const Be=ve.groups;for(let Qe=0,ut=Be.length;Qe<ut;Qe++){const Ne=Be[Qe],ht=Ae[Ne.materialIndex];ht&&ht.visible&&R.push(M,ve,ht,Y,Oe.z,Ne,U)}}else Ae.visible&&R.push(M,ve,Ae,Y,Oe.z,null,U)}}}const Me=M.children;for(let Pe=0,ve=Me.length;Pe<ve;Pe++)jc(Me[Pe],U,Y,V)}function ap(M,U,Y,V){const{opaque:X,transmissive:Me,transparent:Pe}=M;T.setupLightsView(Y),ce===!0&&Q.setGlobalState(I.clippingPlanes,Y),V&&xe.viewport(q.copy(V)),X.length>0&&qo(X,U,Y),Me.length>0&&qo(Me,U,Y),Pe.length>0&&qo(Pe,U,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function op(M,U,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){const Ne=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new In(1,1,{generateMipmaps:!0,type:Ne?Nn:Kn,minFilter:tr,samples:Math.max(4,Ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Me=T.state.transmissionRenderTarget[V.id],Pe=V.viewport||q;Me.setSize(Pe.z*I.transmissionResolutionScale,Pe.w*I.transmissionResolutionScale);const ve=I.getRenderTarget(),Ae=I.getActiveCubeFace(),Be=I.getActiveMipmapLevel();I.setRenderTarget(Me),I.getClearColor(K),ne=I.getClearAlpha(),ne<1&&I.setClearColor(16777215,.5),I.clear(),ot&&D.render(Y);const Qe=I.toneMapping;I.toneMapping=ar;const ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),ce===!0&&Q.setGlobalState(I.clippingPlanes,V),qo(M,Y,V),Ye.updateMultisampleRenderTarget(Me),Ye.updateRenderTargetMipmap(Me),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ht=0,jt=U.length;ht<jt;ht++){const It=U[ht],{object:Pt,geometry:xn,material:Ie,group:An}=It;if(Ie.side===Ni&&Pt.layers.test(V.layers)){const bt=Ie.side;Ie.side=wn,Ie.needsUpdate=!0,lp(Pt,Y,V,xn,Ie,An),Ie.side=bt,Ie.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ye.updateMultisampleRenderTarget(Me),Ye.updateRenderTargetMipmap(Me))}I.setRenderTarget(ve,Ae,Be),I.setClearColor(K,ne),ut!==void 0&&(V.viewport=ut),I.toneMapping=Qe}function qo(M,U,Y){const V=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Me=M.length;X<Me;X++){const Pe=M[X],{object:ve,geometry:Ae,group:Be}=Pe;let Qe=Pe.material;Qe.allowOverride===!0&&V!==null&&(Qe=V),ve.layers.test(Y.layers)&&lp(ve,U,Y,Ae,Qe,Be)}}function lp(M,U,Y,V,X,Me){L!==null&&X.isNodeMaterial&&L.setObject(M,X),M.onBeforeRender(I,U,Y,V,X,Me),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(I,U,Y,V,M,Me),X.transparent===!0&&X.side===Ni&&X.forceSinglePass===!1?(X.side=wn,X.needsUpdate=!0,I.renderBufferDirect(Y,U,V,X,M,Me),X.side=fs,X.needsUpdate=!0,I.renderBufferDirect(Y,U,V,X,M,Me),X.side=Ni):I.renderBufferDirect(Y,U,V,X,M,Me),M.onAfterRender(I,U,Y,V,X,Me)}function cp(M){let U=0;for(const Y of M)Y.texture!==null&&U++;return U}function Ua(M,U,Y){U.isScene!==!0&&(U=rt);const V=Xe.get(M),X=T.state.lights,Me=T.state.shadowsArray,Pe=X.state.version,ve=te.getParameters(M,X.state,Me,U,Y,T.state.lightProbeGridArray),Ae=te.getProgramCacheKey(ve);let Be=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;const Qe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=A.get(M.envMap||V.environment,Qe),V.envMapRotation=V.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Be===void 0&&(M.addEventListener("dispose",Rt),Be=new Map,V.programs=Be,V.programVariants=new Map);let ut=Be.get(Ae);if(ut!==void 0){if(V.currentProgram===ut&&V.lightsStateVersion===Pe)return hp(M,ve),ut}else ve.uniforms=te.getUniforms(M),L!==null&&M.isNodeMaterial&&L.build(M,Y,ve),M.onBeforeCompile(ve,I),ut=te.acquireProgram(ve,Ae),Be.set(Ae,ut),V.uniforms=ve.uniforms;const Ne=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ne.clippingPlanes=Q.uniform),hp(M,ve),V.needsLights=L1(M),V.lightsStateVersion=Pe,V.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.lightProbe.value=X.state.probe,Ne.sunLights.value=X.state.sun,Ne.sunLightShadows.value=X.state.sunShadow,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.sunShadowMatrix.value=X.state.sunShadowMatrix,Ne.sunShadowCascade.value=X.state.sunShadowCascade,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=cp(T.state.lightProbeGridArray),V.currentProgram=ut,V.uniformsList=null,ut}function R1(M,U,Y,V,X){const Me=Xe.get(M),Pe=Me.currentProgram.id+","+V+","+X;let ve=Me.programVariants.get(Pe);return ve===void 0?(ve=Ua(M,U,Y),Me.programVariants.set(Pe,ve)):(Me.currentProgram=ve,Me.uniformsList=null,Me.outputColorSpace=V,Me.toneMapping=X),ve}function up(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=Ol.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function hp(M,U){const Y=Xe.get(M);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function C1(M,U,Y,V,X){U.isScene!==!0&&(U=rt),Ye.resetTextureUnits();const Me=U.fog,Pe=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,ve=H===null?I.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:dt.workingColorSpace,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Be=A.get(V.envMap||Pe,Ae),Qe=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ut=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ne=!!Y.morphAttributes.position,ht=!!Y.morphAttributes.normal,jt=!!Y.morphAttributes.color;let It=ar;V.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(It=I.toneMapping);const Pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,xn=Pt!==void 0?Pt.length:0,Ie=Xe.get(V),An=T.state.lights;if(ce===!0&&(Ce===!0||M!==$)){const Gt=M===$&&V.id===F;Q.setState(V,M,Gt)}let bt=!1,Kr=!1;V.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==An.state.version||X.isBatchedMesh&&Ie.batching===!1||!X.isBatchedMesh&&Ie.batching===!0||X.isBatchedMesh&&Ie.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ie.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ie.instancing===!1||!X.isInstancedMesh&&Ie.instancing===!0||X.isSkinnedMesh&&Ie.skinning===!1||!X.isSkinnedMesh&&Ie.skinning===!0||X.isInstancedMesh&&Ie.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ie.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ie.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ie.instancingMorph===!1&&X.morphTexture!==null||Ie.envMap!==Be||V.fog===!0&&Ie.fog!==Me||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Q.numPlanes||Ie.numIntersection!==Q.numIntersection)||Ie.vertexAlphas!==Qe||Ie.vertexTangents!==ut||Ie.morphTargets!==Ne||Ie.morphNormals!==ht||Ie.morphColors!==jt||Ie.morphTargetsCount!==xn||Ie.numLightProbeGrids!==cp(T.state.lightProbeGridArray)?bt=!0:(Ie.outputColorSpace!==ve||Ie.toneMapping!==It)&&(Kr=!0):(bt=!0,Ie.__version=V.version);let Sn=Ie.currentProgram;(bt===!0||Kr===!0)&&(Sn=Kr===!0?R1(V,U,X,ve,It):Ua(V,U,X),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Sn,Ie));let Yo=!1,xr=!1,Zr=!1;const _t=Sn.getUniforms(),gn=Ie.uniforms;if(xe.useProgram(Sn.program)&&(Yo=!0,xr=!0,Zr=!0),V.id!==F&&(F=V.id,xr=!0),Yo||$!==M){xe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),_t.setValue(B,"projectionMatrix",M.projectionMatrix),_t.setValue(B,"viewMatrix",M.matrixWorldInverse);const fn=_t.map.cameraPosition;fn!==void 0&&fn.setValue(B,Je.setFromMatrixPosition(M.matrixWorld)),Ct.logarithmicDepthBuffer&&_t.setValue(B,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&_t.setValue(B,"isOrthographic",M.isOrthographicCamera===!0),$!==M&&($=M,xr=!0,Zr=!0)}if(Ie.needsLights&&(An.state.sunShadowMap.length>0&&_t.setValue(B,"sunShadowMap",An.state.sunShadowMap,Ye),An.state.directionalShadowMap.length>0&&_t.setValue(B,"directionalShadowMap",An.state.directionalShadowMap,Ye),An.state.spotShadowMap.length>0&&_t.setValue(B,"spotShadowMap",An.state.spotShadowMap,Ye),An.state.pointShadowMap.length>0&&_t.setValue(B,"pointShadowMap",An.state.pointShadowMap,Ye)),X.isSkinnedMesh){_t.setOptional(B,X,"bindMatrix"),_t.setOptional(B,X,"bindMatrixInverse");const Gt=X.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),_t.setValue(B,"boneTexture",Gt.boneTexture,Ye))}X.isBatchedMesh&&(_t.setOptional(B,X,"batchingTexture"),_t.setValue(B,"batchingTexture",X._matricesTexture,Ye),_t.setOptional(B,X,"batchingIdTexture"),_t.setValue(B,"batchingIdTexture",X._indirectTexture,Ye),_t.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&_t.setValue(B,"batchingColorTexture",X._colorsTexture,Ye));const di=Y.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&j.update(X,Y,Sn),(xr||Ie.receiveShadow!==X.receiveShadow)&&(Ie.receiveShadow=X.receiveShadow,_t.setValue(B,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(gn.envMapIntensity.value=U.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=IE()),xr){if(_t.setValue(B,"toneMappingExposure",I.toneMappingExposure),Ie.needsLights&&P1(gn,Zr),Me&&V.fog===!0&&de.refreshFogUniforms(gn,Me),de.refreshMaterialUniforms(gn,V,ae,Re,T.state.transmissionRenderTarget[M.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const Gt=x;let fn=0;for(const $i of T.state.lightProbeGridArray)$i.texture!==null&&(Gt.textures[fn]=$i.texture,Gt.min[fn]=$i.boundingBox.min,Gt.max[fn]=$i.boundingBox.max,Gt.resolution[fn]=$i.resolution,fn++);for(const $i in Gt)Gt[$i].length=fn;gn.probesSH.value=Gt.textures,gn.probesMin.value=Gt.min,gn.probesMax.value=Gt.max,gn.probesResolution.value=Gt.resolution}Ol.upload(B,up(Ie),gn,Ye)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ol.upload(B,up(Ie),gn,Ye),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&_t.setValue(B,"center",X.center),_t.setValue(B,"modelViewMatrix",X.modelViewMatrix),_t.setValue(B,"normalMatrix",X.normalMatrix),_t.setValue(B,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){const Gt=V.uniformsGroups;for(let fn=0,$i=Gt.length;fn<$i;fn++){const dp=Gt[fn];ze.update(dp,Sn),ze.bind(dp,Sn)}}return Sn}function P1(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function L1(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(M,U,Y){const V=Xe.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Xe.get(M.texture).__webglTexture=U,Xe.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){const Y=Xe.get(M);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,Y=0){H=M,G=U,k=Y;let V=null,X=!1,Me=!1;if(M){const ve=Xe.get(M);if(ve.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(B.FRAMEBUFFER,ve.__webglFramebuffer),q.copy(M.viewport),re.copy(M.scissor),Ee=M.scissorTest,xe.viewport(q),xe.scissor(re),xe.setScissorTest(Ee),F=-1;return}else if(ve.__webglFramebuffer===void 0)Ye.setupRenderTarget(M);else if(ve.__hasExternalTextures)Ye.rebindTextures(M,Xe.get(M.texture).__webglTexture,Xe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Qe=M.depthTexture;if(ve.__boundDepthTexture!==Qe){if(Qe!==null&&Xe.has(Qe)&&(M.width!==Qe.image.width||M.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(M)}}const Ae=M.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Me=!0);const Be=Xe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Be[U])?V=Be[U][Y]:V=Be[U],X=!0):M.samples>0&&Ye.useMultisampledRTT(M)===!1?V=Xe.get(M).__webglMultisampledFramebuffer:Array.isArray(Be)?V=Be[Y]:V=Be,q.copy(M.viewport),re.copy(M.scissor),Ee=M.scissorTest}else q.copy(ke).multiplyScalar(ae).floor(),re.copy(Ke).multiplyScalar(ae).floor(),Ee=Ze;if(Y!==0&&(V=P),xe.bindFramebuffer(B.FRAMEBUFFER,V)&&xe.drawBuffers(M,V),xe.viewport(q),xe.scissor(re),xe.setScissorTest(Ee),X){const ve=Xe.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,ve.__webglTexture,Y)}else if(Me){const ve=U;for(let Ae=0;Ae<M.textures.length;Ae++){const Be=Xe.get(M.textures[Ae]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ae,Be.__webglTexture,Y,ve)}}else if(M!==null&&Y!==0){const ve=Xe.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,Y)}F=-1};function fp(M){const U=Xe.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=Ct.textureFormatReadable(M.format),U.__typeReadable=Ct.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,Y,V,X,Me,Pe,ve=0){if(!(M&&M.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){xe.bindFramebuffer(B.FRAMEBUFFER,Ae);try{const Be=M.textures[ve],Qe=Be.format,ut=Be.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ve);const Ne=fp(Be);if(Ne.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-V&&Y>=0&&Y<=M.height-X&&B.readPixels(U,Y,V,X,le.convert(Qe),le.convert(ut),Me)}finally{const Be=H!==null?Xe.get(H).__webglFramebuffer:null;xe.bindFramebuffer(B.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(M,U,Y,V,X,Me,Pe,ve=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(U>=0&&U<=M.width-V&&Y>=0&&Y<=M.height-X){xe.bindFramebuffer(B.FRAMEBUFFER,Ae);const Be=M.textures[ve],Qe=Be.format,ut=Be.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ve);const Ne=fp(Be);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ht),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(U,Y,V,X,le.convert(Qe),le.convert(ut),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const jt=H!==null?Xe.get(H).__webglFramebuffer:null;xe.bindFramebuffer(B.FRAMEBUFFER,jt);const It=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await dx(B,It,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ht),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ht),B.deleteSync(It),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,Y=0){const V=Math.pow(2,-Y),X=Math.floor(M.image.width*V),Me=Math.floor(M.image.height*V),Pe=U!==null?U.x:0,ve=U!==null?U.y:0;Ye.setTexture2D(M,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Pe,ve,X,Me),xe.unbindTexture()},this.copyTextureToTexture=function(M,U,Y=null,V=null,X=0,Me=0){let Pe,ve,Ae,Be,Qe,ut,Ne,ht,jt;const It=M.isCompressedTexture?M.mipmaps[Me]:M.image;if(Y!==null)Pe=Y.max.x-Y.min.x,ve=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,Qe=Y.min.y,ut=Y.isBox3?Y.min.z:0;else{const _t=Math.pow(2,-X);Pe=Math.floor(It.width*_t),ve=Math.floor(It.height*_t),M.isDataArrayTexture?Ae=It.depth:M.isData3DTexture?Ae=Math.floor(It.depth*_t):Ae=1,Be=0,Qe=0,ut=0}V!==null?(Ne=V.x,ht=V.y,jt=V.z):(Ne=0,ht=0,jt=0);const Pt=le.convert(U.format),xn=le.convert(U.type);let Ie;U.isData3DTexture?(Ye.setTexture3D(U,0),Ie=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ye.setTexture2DArray(U,0),Ie=B.TEXTURE_2D_ARRAY):(Ye.setTexture2D(U,0),Ie=B.TEXTURE_2D),xe.activeTexture(B.TEXTURE0),xe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),xe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xe.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);const An=xe.getParameter(B.UNPACK_ROW_LENGTH),bt=xe.getParameter(B.UNPACK_IMAGE_HEIGHT),Kr=xe.getParameter(B.UNPACK_SKIP_PIXELS),Sn=xe.getParameter(B.UNPACK_SKIP_ROWS),Yo=xe.getParameter(B.UNPACK_SKIP_IMAGES);xe.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),xe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),xe.pixelStorei(B.UNPACK_SKIP_PIXELS,Be),xe.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),xe.pixelStorei(B.UNPACK_SKIP_IMAGES,ut);const xr=M.isDataArrayTexture||M.isData3DTexture,Zr=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const _t=Xe.get(M),gn=Xe.get(U),di=Xe.get(_t.__renderTarget),Gt=Xe.get(gn.__renderTarget);xe.bindFramebuffer(B.READ_FRAMEBUFFER,di.__webglFramebuffer),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let fn=0;fn<Ae;fn++)xr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xe.get(M).__webglTexture,X,ut+fn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xe.get(U).__webglTexture,Me,jt+fn)),B.blitFramebuffer(Be,Qe,Be+Pe,Qe+ve,Ne,ht,Ne+Pe,ht+ve,B.DEPTH_BUFFER_BIT,B.NEAREST);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Xe.has(M)){const _t=Xe.get(M),gn=Xe.get(U);xe.bindFramebuffer(B.READ_FRAMEBUFFER,E),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let di=0;di<Ae;di++)xr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_t.__webglTexture,X,ut+di):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_t.__webglTexture,X),Zr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gn.__webglTexture,Me,jt+di):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gn.__webglTexture,Me),X!==0?B.blitFramebuffer(Be,Qe,Be+Pe,Qe+ve,Ne,ht,Ne+Pe,ht+ve,B.COLOR_BUFFER_BIT,B.NEAREST):Zr?B.copyTexSubImage3D(Ie,Me,Ne,ht,jt+di,Be,Qe,Pe,ve):B.copyTexSubImage2D(Ie,Me,Ne,ht,Be,Qe,Pe,ve);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Zr?M.isDataTexture||M.isData3DTexture?B.texSubImage3D(Ie,Me,Ne,ht,jt,Pe,ve,Ae,Pt,xn,It.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Ie,Me,Ne,ht,jt,Pe,ve,Ae,Pt,It.data):B.texSubImage3D(Ie,Me,Ne,ht,jt,Pe,ve,Ae,Pt,xn,It):M.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,Ne,ht,Pe,ve,Pt,xn,It.data):M.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,Ne,ht,It.width,It.height,Pt,It.data):B.texSubImage2D(B.TEXTURE_2D,Me,Ne,ht,Pe,ve,Pt,xn,It);xe.pixelStorei(B.UNPACK_ROW_LENGTH,An),xe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,bt),xe.pixelStorei(B.UNPACK_SKIP_PIXELS,Kr),xe.pixelStorei(B.UNPACK_SKIP_ROWS,Sn),xe.pixelStorei(B.UNPACK_SKIP_IMAGES,Yo),Me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Ie),xe.unbindTexture()},this.initRenderTarget=function(M){Xe.get(M).__webglFramebuffer===void 0&&Ye.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ye.setTextureCube(M,0):M.isData3DTexture?Ye.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ye.setTexture2DArray(M,0):Ye.setTexture2D(M,0),xe.unbindTexture()},this.resetState=function(){G=0,k=0,H=null,xe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),n.unpackColorSpace=dt._getUnpackColorSpace()}}const Bl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class wa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const FE=new Hf(-1,1,1,-1,0,1);class UE extends qt{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}}const OE=new UE;class Wf{constructor(e){this._mesh=new Lt(OE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,FE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class BE extends wa{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=So.clone(e.uniforms),this.material=new Nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Wf(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Mm extends wa{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class kE extends wa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class zE{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new oe);this._width=i.width,this._height=i.height,n=new In(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new BE(Bl),this.copyPass.material.blending=as,this.timer=new B2}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Mm!==void 0&&(a instanceof Mm?i=!0:a instanceof kE&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class GE extends wa{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new me}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const HE={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new me(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ca extends wa{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new me(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new In(s,a,{type:Nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new In(s,a,{type:Nn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new In(s,a,{type:Nn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=HE;this.highPassUniforms=So.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new oe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=So.clone(Bl.uniforms),this.blendMaterial=new Nt({uniforms:this.copyUniforms,vertexShader:Bl.vertexShader,fragmentShader:Bl.fragmentShader,premultipliedAlpha:!0,blending:Ui,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new me,this._oldClearAlpha=1,this._basic=new Mc,this._fsQuad=new Wf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new oe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ca.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ca.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=n[a],l=a+1<e?n[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new Nt({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}ca.BlurDirectionX=new oe(1,0);ca.BlurDirectionY=new oe(0,1);const yl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class VE extends wa{constructor(){super(),this.isOutputPass=!0,this.uniforms=So.clone(yl.uniforms),this.material=new Ig({name:yl.name,uniforms:this.uniforms,vertexShader:yl.vertexShader,fragmentShader:yl.fragmentShader}),this._fsQuad=new Wf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===Tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_f?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Sf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function Xf(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},a={},o=t[0].morphTargetsRelative,l=new qt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<t.length;++u){const h=t[u];let f=0,d=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==t[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(n)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(n){let u=0;const h=[];for(let f=0;f<t.length;++f){const d=t[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=t[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=ym(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][f]);const p=ym(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function ym(t){let e,n,i,r=-1,s=0;for(let c=0;c<t.length;++c){const u=t[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*n}const a=new e(s),o=new pt(a,n,i);let l=0;for(let c=0;c<t.length;++c){const u=t[c];if(u.isInterleavedBufferAttribute){const h=l/n;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<n;p++){const v=u.getComponent(f,p);o.setComponent(f+h,p,v)}}else a.set(u.array,l);l+=u.count*n}return r!==void 0&&(o.gpuType=r),o}const No=`
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    value += amp * vnoise(p);
    p = rot * p * 2.03 + vec2(17.1, 31.7);
    amp *= 0.5;
  }
  return value;
}
`;function Io(t=2026){let e=t>>>0;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Do(t){const e=Io(t),n=new Uint8Array(512),i=new Float32Array(256);for(let a=0;a<256;a++)n[a]=a,i[a]=e()*2-1;for(let a=255;a>0;a--){const o=Math.floor(e()*(a+1)),l=n[a];n[a]=n[o],n[o]=l}for(let a=0;a<256;a++)n[a+256]=n[a];const r=a=>a*a*a*(a*(a*6-15)+10),s=(a,o,l)=>a+(o-a)*l;return(a,o)=>{const l=Math.floor(a)&255,c=Math.floor(o)&255,u=a-Math.floor(a),h=o-Math.floor(o),f=r(u),d=r(h),p=i[n[n[l]+c]],v=i[n[n[l+1]+c]],g=i[n[n[l]+c+1]],m=i[n[n[l+1]+c+1]];return s(s(p,v,f),s(g,m,f),d)}}function Qs(t,e,n,i=4){let r=0,s=.5,a=1,o=0;for(let l=0;l<i;l++)r+=s*t(e*a,n*a),o+=s,s*=.5,a*=2.03;return r/o}function WE(t,e,n,i=6){let r=0,s=.5,a=1,o=1,l=0;for(let c=0;c<i;c++){let u=1-Math.abs(t(e*a,n*a));u*=u*o,o=Math.min(1,Math.max(0,u*1.85)),r+=u*s,l+=s,s*=.5,a*=2.11}return r/l}const ao=new C(-.48,.34,-1).normalize(),Kg=new me(.012,.02,.036),$f=`
uniform vec3 uHorizon;
uniform float uFogDensity;
vec3 applySceneFog(vec3 col, vec3 worldPos) {
  float d = length(worldPos - cameraPosition);
  float expFog = 1.0 - exp(-d * uFogDensity);
  float valleyMist = exp(-max(worldPos.y, 0.0) / 45.0) * smoothstep(80.0, 620.0, d) * 0.5;
  return mix(col, uHorizon * 1.1, clamp(expFog + valleyMist, 0.0, 1.0));
}
`,qf=`
uniform vec3 uMoonDir;
uniform float uTreeGlow;
uniform vec3 uGlowColor;
uniform vec3 uFlash;
vec3 shadeSnowSurface(vec3 albedo, vec3 normal, vec3 worldPos) {
  float diff = max(dot(normal, uMoonDir), 0.0);
  vec3 moonLight = vec3(0.50, 0.62, 0.92) * diff * 0.22;
  vec3 skyAmbient = mix(vec3(0.004, 0.007, 0.014), vec3(0.016, 0.024, 0.048), normal.y * 0.5 + 0.5);
  vec3 auroraBounce = vec3(0.006, 0.032, 0.024) * max(normal.y, 0.0);
  float distXZ = length(worldPos.xz);
  vec3 warmTree = uGlowColor * uTreeGlow * (exp(-distXZ * distXZ / 62.0) + exp(-distXZ * distXZ / 920.0) * 0.08);
  vec3 fireworkLight = uFlash * (0.35 + 0.65 * max(normal.y, 0.0));
  return albedo * (moonLight + skyAmbient + auroraBounce + warmTree + fireworkLight);
}
`,Pu=Do(101),XE=Do(203),$E=Do(307),qE=Do(409);function yo(t,e,n){const i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)}function jl(t,e){const n=Math.hypot(t,e),i=yo(16,150,n),r=(Qs(Pu,t*.005,e*.005,4)*.5+.5)*30*i,s=Qs(Pu,t*.06+48,e*.06,3)*.35*yo(6,30,n),a=.55*Math.exp(-(n*n)/9)+.18*Math.exp(-(n*n)/40)+Qs(Pu,t*.4,e*.4,2)*.06*Math.exp(-(n*n)/30);return r+s+a-.05}function YE(t,e,n,i,r,s){const a=e+Qs(t,e*i*.6+7,n*i*.6,4)*.35/i,o=n+Qs(t,e*i*.6,n*i*.6+13,4)*.35/i,l=WE(t,a*i,o*i,8),c=.45+.55*(Qs(t,e*i*.35+3,.5,3)*.5+.5);return Math.pow(l,s)*r*c}function Yf(t,e,n,i,r,s,a,o,l){const c=(-n-i)/(r-i),u=yo(0,.35,c)*yo(1,.85,c);return(YE(t,e,n,s,a,o)+l)*u-10*(1-u)}const KE=(t,e)=>Yf(XE,t,e,1e3,1550,.0012,470,1.5,20),ZE=(t,e)=>Yf($E,t,e,470,1e3,.0019,270,1.6,10),JE=(t,e)=>{const n=yo(65,260,Math.abs(t));return Yf(qE,t,e,170,430,.005,85*(.4+.6*n),1.8,4)+4};function kl(t,e,n,i,r,s,a){const o=new hr(t,e,n,i);o.rotateX(-Math.PI/2),o.translate(r,0,s);const l=o.attributes.position;for(let c=0;c<l.count;c++)l.setY(c,a(l.getX(c),l.getZ(c)));return o.computeVertexNormals(),o.deleteAttribute("uv"),o}function QE(){const t=new Nt({side:wn,depthWrite:!1,uniforms:{uHorizon:{value:Kg}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }
    `,fragmentShader:`
      ${No}
      uniform vec3 uHorizon;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 zenith = vec3(0.0007, 0.0014, 0.005);
        vec3 mid = vec3(0.0022, 0.0055, 0.016);
        vec3 col = mix(uHorizon, mid, smoothstep(0.0, 0.22, h));
        col = mix(col, zenith, smoothstep(0.18, 0.9, h));
        col += vec3(0.0, 0.012, 0.011) * exp(-abs(h - 0.08) * 9.0);
        vec3 galaxyAxis = normalize(vec3(0.55, 0.35, 0.75));
        float band = exp(-pow(dot(d, galaxyAxis) / 0.16, 2.0));
        vec2 uv = vec2(atan(d.z, d.x), d.y) * 3.0;
        float nebula = fbm(uv * 2.2) * fbm(uv * 5.0 + 3.0);
        col += vec3(0.022, 0.024, 0.048) * band * nebula * 1.65 * smoothstep(0.02, 0.3, h);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),e=new Lt(new ms(950,64,32),t);return e.renderOrder=-10,e.frustumCulled=!1,e}function jE(t){const e=Io(701),n=5500,i=new Float32Array(n*3),r=new Float32Array(n),s=new Float32Array(n),a=new Float32Array(n*3),o=new me;for(let h=0;h<n;h++){const f=Math.pow(e(),.8)*.98+.02,d=e()*Math.PI*2,p=Math.sqrt(1-f*f);i.set([Math.cos(d)*p*900,f*900,Math.sin(d)*p*900],h*3);const v=e();r[h]=v>.985?3.2+e()*2.2:.8+Math.pow(e(),3)*2,s[h]=e()*100,o.setHSL(.58+(e()-.5)*.18,.5,.76+e()*.24),a.set([o.r,o.g,o.b],h*3)}const l=new qt;l.setAttribute("position",new pt(i,3)),l.setAttribute("aSize",new pt(r,1)),l.setAttribute("aPhase",new pt(s,1)),l.setAttribute("aTint",new pt(a,3));const c=new Nt({transparent:!0,depthWrite:!1,blending:Ui,uniforms:{uTime:{value:0},uPR:{value:t}},vertexShader:`
      attribute float aSize;
      attribute float aPhase;
      attribute vec3 aTint;
      uniform float uTime;
      uniform float uPR;
      varying vec3 vColor;
      varying float vBig;
      void main() {
        float twinkle = 0.65 + 0.35 * sin(uTime * (1.3 + fract(aPhase) * 2.5) + aPhase);
        float horizonFade = smoothstep(0.0, 0.18, normalize(position).y);
        vBig = step(3.0, aSize);
        vColor = aTint * twinkle * horizonFade * (vBig > 0.5 ? 1.85 : 0.92);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
        gl_PointSize = aSize * uPR * (vBig > 0.5 ? 3.0 : 1.0);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vBig;
      void main() {
        vec2 q = gl_PointCoord - 0.5;
        float d = length(q);
        float core = smoothstep(0.5, 0.0, d);
        float spikeX = pow(max(0.0, 1.0 - abs(q.x) * 14.0) * max(0.0, 1.0 - abs(q.y) * 2.2), 2.0);
        float spikeY = pow(max(0.0, 1.0 - abs(q.y) * 14.0) * max(0.0, 1.0 - abs(q.x) * 2.2), 2.0);
        float alpha = vBig > 0.5 ? pow(core, 6.0) + 0.5 * (spikeX + spikeY) : pow(core, 2.2);
        gl_FragColor = vec4(vColor * alpha, 1.0);
      }
    `}),u=new ys(l,c);return u.renderOrder=-9,u.frustumCulled=!1,u}function eb(t){const e=new nr,n=[{z:-760,y:72,h:310,len:1750,amp:125,seed:1.3,strength:1,speed:1},{z:-845,y:112,h:280,len:1950,amp:165,seed:4.7,strength:.65,speed:.8},{z:-695,y:58,h:210,len:1250,amp:85,seed:8.1,strength:.45,speed:1.3}],i=[];for(const r of n){const s=new hr(1,1,320,1),a=new Nt({transparent:!0,depthWrite:!1,blending:Ui,side:Ni,uniforms:{uTime:t.uTime,uLen:{value:r.len},uH:{value:r.h},uAmp:{value:r.amp},uSeed:{value:r.seed},uColA:t.uAuroraPrimary,uColB:t.uAuroraSecondary,uStrength:{value:r.strength},uSpeed:{value:r.speed}},vertexShader:`
        uniform float uTime;
        uniform float uLen;
        uniform float uH;
        uniform float uAmp;
        uniform float uSeed;
        uniform float uSpeed;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          float x = (uv.x - 0.5) * uLen;
          float t = uTime * 0.05 * uSpeed;
          float z = sin(x * 0.004 + uSeed + t) * uAmp + sin(x * 0.011 - t * 1.7 + uSeed * 2.0) * uAmp * 0.35;
          vec3 p = vec3(x, uv.y * uH, z);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragmentShader:`
        ${No}
        uniform float uTime;
        uniform float uLen;
        uniform float uSeed;
        uniform float uStrength;
        uniform float uSpeed;
        uniform vec3 uColA;
        uniform vec3 uColB;
        varying vec2 vUv;
        void main() {
          float t = uTime * uSpeed;
          float x = vUv.x * uLen * 0.01;
          float rays = fbm(vec2(x * 1.6 + uSeed, t * 0.04)) * 0.7 + vnoise(vec2(x * 9.0, t * 0.15 + uSeed)) * 0.45;
          rays = pow(clamp(rays, 0.0, 1.0), 2.2) * 2.4;
          float bottom = 0.08 + 0.18 * fbm(vec2(x * 0.5 - t * 0.02, uSeed));
          float y = vUv.y;
          float edge = smoothstep(bottom - 0.02, bottom + 0.04, y);
          float fall = exp(-(y - bottom) * 3.2);
          float pulse = 0.75 + 0.25 * sin(t * 0.3 + x * 0.8 + uSeed);
          float ends = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
          vec3 col = mix(uColA, uColB, smoothstep(0.1, 0.85, y - bottom));
          col += vec3(0.28, 0.48, 0.36) * exp(-(y - bottom) * 22.0) * 0.6;
          float alpha = edge * fall * rays * pulse * ends * uStrength * 0.21;
          gl_FragColor = vec4(col * alpha, 1.0);
        }
      `}),o=new Lt(s,a);o.position.set(0,r.y,r.z),o.renderOrder=-7,o.frustumCulled=!1,e.add(o),i.push(a)}return{group:e,mats:i}}function tb(t){const e=s=>new Nt({uniforms:{...t,uSnowLine:{value:s.snowLine},uRock:{value:s.rock},uForest:{value:s.forest},uDetail:{value:s.detail},uHaze:{value:s.haze}},vertexShader:`
        varying vec3 vN;
        varying vec3 vW;
        void main() {
          vN = normal;
          vec4 w = modelMatrix * vec4(position, 1.0);
          vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,fragmentShader:`
        ${No}
        ${$f}
        ${qf}
        uniform float uSnowLine;
        uniform vec3 uRock;
        uniform float uForest;
        uniform float uDetail;
        uniform float uHaze;
        varying vec3 vN;
        varying vec3 vW;
        void main() {
          vec3 N = normalize(vN);
          vec2 p = vW.xz * uDetail;
          float e = 0.35;
          float h0 = fbm(p);
          float hx = fbm(p + vec2(e, 0.0));
          float hz = fbm(p + vec2(0.0, e));
          N = normalize(N + vec3(h0 - hx, 0.0, h0 - hz) * 1.4);
          float n = fbm(vW.xz * 0.01);
          float snow = smoothstep(uSnowLine - 0.1, uSnowLine + 0.1, N.y + (n - 0.5) * 0.3 + vW.y * 0.0006);
          float strata = 0.75 + 0.25 * sin(vW.y * 0.35 + n * 6.0);
          vec3 rock = uRock * (0.65 + 0.6 * h0) * strata;
          vec3 snowCol = vec3(0.78, 0.84, 0.96) * (0.88 + 0.12 * h0);
          vec3 albedo = mix(rock, snowCol, snow);
          float trees = uForest * smoothstep(70.0, 20.0, vW.y) * smoothstep(0.4, 0.7, vnoise(vW.xz * 0.06));
          albedo = mix(albedo, vec3(0.008, 0.016, 0.016), trees * 0.9);
          float ao = mix(0.55, 1.0, smoothstep(-10.0, 160.0, vW.y));
          vec3 col = shadeSnowSurface(albedo, N, vW) * ao;
          col = applySceneFog(col, vW);
          col = mix(col, uHorizon * 1.1, uHaze);
          gl_FragColor = vec4(col, 1.0);
        }
      `}),n=new Lt(kl(5200,600,880,110,0,-1280,KE),e({snowLine:.4,rock:new C(.08,.09,.12),forest:0,detail:.012,haze:.28})),i=new Lt(kl(3400,560,780,130,0,-735,ZE),e({snowLine:.45,rock:new C(.06,.065,.08),forest:.3,detail:.02,haze:.08})),r=new Lt(kl(2200,300,520,90,0,-300,JE),e({snowLine:.6,rock:new C(.04,.045,.05),forest:1,detail:.05,haze:0}));return[n,i,r]}function nb(t){const e=[];for(let r=0;r<8;r++){const s=r/8,a=.46*Math.pow(1-s,1.1)+.04,o=.22+.06*(1-s),l=.12+s*.86,c=new Ff(a,o,18,2,!0),u=c.attributes.position,h=t()*Math.PI;for(let f=0;f<u.count;f++){const d=u.getY(f);if(d<o/2-1e-4){const p=Math.atan2(u.getZ(f),u.getX(f))+h,v=Math.pow(Math.abs(Math.sin(p*4.5)),3),g=.7+.45*v+(t()-.5)*.12,m=d<-o/2+1e-4?1:.55;u.setX(f,u.getX(f)*(m===1?g:.5+.5*g)),u.setZ(f,u.getZ(f)*(m===1?g:.5+.5*g)),m===1&&u.setY(f,d-v*o*.35)}}c.translate(0,l+o/2,0),c.deleteAttribute("uv"),c.computeVertexNormals(),e.push(c)}const i=new Ea(.025,.035,.2,5,1,!0);return i.translate(0,.1,0),i.deleteAttribute("uv"),e.push(i),Xf(e.map(r=>r.toNonIndexed()))}function ib(t){const i=new oe(-700,-560),r=new oe(1400,580),s=new Float32Array(1024*512),a=new oe(-ao.x,-ao.z).normalize(),o=1/Math.tan(Math.asin(ao.y)),l=(f,d,p,v,g=1,m=1,y=0)=>{const w=(f-i.x)/r.x*1024,x=(d-i.y)/r.y*512,R=p/r.x*1024*Math.max(g,m)*2.2,T=Math.cos(y),_=Math.sin(y);for(let b=Math.max(0,Math.floor(x-R));b<Math.min(512,Math.ceil(x+R));b++)for(let z=Math.max(0,Math.floor(w-R));z<Math.min(1024,Math.ceil(w+R));z++){const I=(z-w)/1024*r.x,N=(b-x)/512*r.y,L=(I*T+N*_)/g,P=(-I*_+N*T)/m,E=(L*L+P*P)/(p*p);E<4&&(s[b*1024+z]+=v*Math.exp(-E*1.6))}},c=Math.atan2(a.y,a.x);for(const f of t){l(f.x,f.z,f.r*1.1,.55);const d=f.r*2.4*o*.5;l(f.x+a.x*d,f.z+a.y*d,f.r,.32,d/f.r,.9,c)}const u=new Uint8Array(1024*512*4);for(let f=0;f<1024*512;f++){const d=Math.min(1,s[f])*255;u[f*4]=d,u[f*4+3]=255}const h=new If(u,1024,512,xi);return h.magFilter=bn,h.minFilter=bn,h.needsUpdate=!0,{texture:h,min:i,size:r}}function rb(t){const e=Io(909),n=nb(e),i=1100,r=new Nt({uniforms:t,vertexShader:`
      varying vec3 vN;
      varying vec3 vW;
      varying float vH;
      varying vec2 vSeed;
      void main() {
        vH = position.y;
        vSeed = vec2(
          fract(sin(float(gl_InstanceID) * 12.9898) * 43758.5),
          fract(sin(float(gl_InstanceID) * 78.233) * 12543.1)
        );
        vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,fragmentShader:`
      ${No}
      ${$f}
      ${qf}
      varying vec3 vN;
      varying vec3 vW;
      varying float vH;
      varying vec2 vSeed;
      void main() {
        vec3 N = normalize(vN);
        float clump = vnoise(vW.xz * 2.5 + vW.y * 1.7);
        float snow = smoothstep(0.35, 0.75, N.y + (clump - 0.5) * 0.6) * (0.3 + 0.45 * vSeed.x);
        snow = max(snow, smoothstep(0.22, 0.0, vH) * 0.85);
        vec3 needles = vec3(0.006, 0.02, 0.016) * (0.6 + 0.6 * clump) * (0.75 + 0.5 * vSeed.y);
        vec3 albedo = mix(needles, vec3(0.62, 0.7, 0.84), snow);
        float inner = smoothstep(0.0, 0.6, length(N.xz));
        vec3 col = shadeSnowSurface(albedo, N, vW) * (0.6 + 0.4 * inner);
        gl_FragColor = vec4(applySceneFog(col, vW), 1.0);
      }
    `}),s=new ns(n,r,i),a=Do(55),o=new At,l=new Bi,c=new C,u=new C,h=new C(0,1,0),f=[];let d=0,p=0;for(;d<i&&p++<2e5;){const v=Math.PI*(.55+e()*.9)+Math.PI/2,g=70+Math.pow(e(),.8)*340,m=Math.cos(v)*g*1.35,y=Math.sin(v)*g-10;if(y>8||Math.abs(m)<32&&y>-90)continue;const w=a(m*.012,y*.012)*.5+.5;if(e()>Math.pow(w,2.2)*1.6)continue;const x=(3.5+e()*5.5)*(.8+g/320);u.set(m,jl(m,y)-x*.05,y),f.push({x:m,z:y,r:x*.42}),l.setFromAxisAngle(h,e()*Math.PI*2),c.set(x*(.8+e()*.4),x,x*(.8+e()*.4)),o.compose(u,l,c),s.setMatrixAt(d++,o)}return s.count=d,s.instanceMatrix.needsUpdate=!0,{mesh:s,ao:ib(f)}}function sb(t,e){const n=kl(2200,900,440,200,0,-300,jl),i=new Nt({uniforms:{...t,uForestAO:{value:e.texture},uForestMin:{value:e.min},uForestSize:{value:e.size}},vertexShader:`
      varying vec3 vN;
      varying vec3 vW;
      void main() {
        vN = normal;
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,fragmentShader:`
      ${No}
      ${$f}
      ${qf}
      uniform float uTime;
      uniform sampler2D uForestAO;
      uniform vec2 uForestMin;
      uniform vec2 uForestSize;
      uniform float uTreeShadow;
      varying vec3 vN;
      varying vec3 vW;
      void main() {
        vec3 N = normalize(vN);
        float e = 0.25;
        float h0 = fbm(vW.xz * 0.9);
        float hx = fbm((vW.xz + vec2(e, 0.0)) * 0.9);
        float hz = fbm((vW.xz + vec2(0.0, e)) * 0.9);
        N = normalize(N + vec3(h0 - hx, 0.0, h0 - hz) * 0.45);
        float ripple = sin(dot(vW.xz, vec2(0.55, 0.83)) * 1.7 + fbm(vW.xz * 0.08) * 9.0);
        N = normalize(N + vec3(0.55, 0.0, 0.83) * ripple * 0.05 * smoothstep(120.0, 15.0, length(cameraPosition - vW)));
        float broad = fbm(vW.xz * 0.015);
        vec3 albedo = vec3(0.78, 0.84, 0.95) * (0.9 + 0.08 * h0 + 0.08 * broad);
        vec3 col = shadeSnowSurface(albedo, N, vW);

        vec2 fuv = (vW.xz - uForestMin) / uForestSize;
        float fao = (fuv.x > 0.0 && fuv.x < 1.0 && fuv.y > 0.0 && fuv.y < 1.0) ? texture2D(uForestAO, fuv).r : 0.0;
        col *= 1.0 - fao * 0.75;

        vec2 sd = normalize(-uMoonDir.xz);
        float along = dot(vW.xz, sd);
        float side = abs(dot(vW.xz, vec2(-sd.y, sd.x)));
        float width = 5.0 * (1.0 - along / 22.0);
        float treeSh = step(0.0, along) * smoothstep(width, width * 0.35, side) * smoothstep(22.0, 4.0, along);
        col *= 1.0 - treeSh * uTreeShadow;

        col = mix(col, col * vec3(0.8, 0.9, 1.25), (1.0 - max(dot(N, uMoonDir), 0.0)) * 0.35);

        vec3 V = normalize(cameraPosition - vW);
        vec2 cell = floor(vW.xz * 7.0);
        float rnd = hash21(cell);
        float glint = step(0.992, rnd) * pow(max(0.0, sin(dot(V, vec3(37.0, 11.0, 23.0)) * 3.0 + rnd * 60.0 + uTime * 0.6)), 24.0);
        float dist = length(cameraPosition - vW);
        col += vec3(0.9, 0.95, 1.0) * glint * smoothstep(90.0, 10.0, dist) * 1.65;
        gl_FragColor = vec4(applySceneFog(col, vW), 1.0);
      }
    `});return new Lt(n,i)}function ab(t,e){const n={uHorizon:{value:Kg.clone()},uFogDensity:{value:8e-4},uMoonDir:{value:ao.clone()},uTreeGlow:{value:0},uGlowColor:{value:new me("#ffb35c")},uFlash:{value:new me(0,0,0)},uTime:{value:0},uTreeShadow:{value:0},uAuroraPrimary:{value:new C(.16,.96,.58)},uAuroraSecondary:{value:new C(.36,.28,.96)}},i=QE(),r=jE(e),s=eb(n),a=tb(n),o=rb(n),l=sb(n,o.ao);return t.add(i,r,s.group,...a,l,o.mesh),{uniforms:n,update(c,u){n.uTime.value=c,i.position.copy(u.position),r.position.copy(u.position),r.material.uniforms.uTime.value=c}}}const Wa=new C;function ni(t,e,n,i,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Wa.copy(e),Wa[i]=0,Wa.normalize();const c=.5*a/(a+o),u=1-Wa.angleTo(t)/l;return Math.sign(Wa[n])===1?u*c:o/(a+o)+c+c*(1-u)}class js extends ur{constructor(e=1,n=1,i=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,n/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:i,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new C,c=new C,u=new C(e,n,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new C,g=.5/a;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*s,h[m+1]=u.y*Math.sign(l.y)+c.y*s,h[m+2]=u.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[y+0]=ni(v,c,"z","y",s,i),d[y+1]=1-ni(v,c,"y","z",s,n);break;case 1:v.set(-1,0,0),d[y+0]=1-ni(v,c,"z","y",s,i),d[y+1]=1-ni(v,c,"y","z",s,n);break;case 2:v.set(0,1,0),d[y+0]=1-ni(v,c,"x","z",s,e),d[y+1]=ni(v,c,"z","x",s,i);break;case 3:v.set(0,-1,0),d[y+0]=1-ni(v,c,"x","z",s,e),d[y+1]=1-ni(v,c,"z","x",s,i);break;case 4:v.set(0,0,1),d[y+0]=1-ni(v,c,"x","y",s,e),d[y+1]=1-ni(v,c,"y","x",s,n);break;case 5:v.set(0,0,-1),d[y+0]=ni(v,c,"x","y",s,e),d[y+1]=1-ni(v,c,"y","x",s,n);break}}static fromJSON(e){return new js(e.width,e.height,e.depth,e.segments,e.radius)}}const Pn={bottom:1.15,top:13.2,radius:5.4,starY:13.95},ob=7;function Oh(t){const n=.8+.2*(1-t*ob%1);return Pn.radius*Math.pow(1-t,.92)*n+.12}const Zg=`
uniform float uForm;
uniform float uTime;
uniform float uPulse;
attribute vec3 aScatter;
attribute float aDelay;
varying float vE;
vec3 morphPosition(vec3 tp, vec3 sp, float seed) {
  float e = uForm * uForm * (3.0 - 2.0 * uForm);
  vE = e;
  float rT = length(tp.xz);
  float aT = atan(tp.z, tp.x);
  float rS = length(sp.xz);
  float aS = atan(sp.z, sp.x);
  float d = mod(aT - aS + 3.14159265, 6.2831853) - 3.14159265;
  float a = aS + d * e + (1.0 - e) * e * 2.4;
  float r = mix(rS, rT, e);
  // 星愿脉动：从树底向上扫过一圈呼吸膨胀
  float wave = exp(-pow((tp.y / 14.0 - (1.0 - uPulse)) * 5.0, 2.0)) * uPulse;
  r *= 1.0 + wave * 0.08 * e;
  float bob = sin(uTime * 0.45 + seed * 20.0) * 0.5 * (1.0 - e);
  float y = mix(sp.y, tp.y, e) + sin(e * 3.14159) * 0.6 + bob;
  vec3 p3 = vec3(cos(a) * r, y, sin(a) * r);
  float sway = e * (tp.y / 13.0) * 0.035;
  p3.x += sin(uTime * 1.1 + tp.y * 0.5 + rT) * sway;
  p3.z += cos(uTime * 0.9 + tp.y * 0.4) * sway;
  return p3;
}
`;function Em(t,e,n,i,r,s){const a=r*r*(3-2*r),o=Math.hypot(e.x,e.z),l=Math.atan2(e.z,e.x),c=Math.hypot(n.x,n.z),u=Math.atan2(n.z,n.x);let h=l-u+Math.PI;h=h-Math.floor(h/(Math.PI*2))*Math.PI*2-Math.PI;const f=u+h*a+(1-a)*a*2.4,d=c+(o-c)*a,p=Math.sin(s*.45+i*20)*.5*(1-a),v=n.y+(e.y-n.y)*a+Math.sin(a*Math.PI)*.6+p;return t.set(Math.cos(f)*d,v,Math.sin(f)*d),a}function Yn(t,e,n=28){const i=t()*2-1,r=t()*Math.PI*2,s=Math.sqrt(1-i*i);let a;t()<.22?a=1.5+9*Math.pow(t(),.8):a=6+(n-6)*Math.pow(t(),.72),a=Math.min(a,n);const o=Math.cos(r)*s*a,l=Math.sin(r)*s*a;let c=7.5+i*a*.7;return n<30&&c<.8&&(c=.8+Math.abs(c)*.3),e.set(o,c,l)}function lb(t){const e=[];for(let i=0;i<46;i++){const r=(i+t()*.6)/46,s=Pn.bottom+r*(Pn.top-Pn.bottom),a=Oh(r),o=Math.round(5+11*(1-r)),l=t()*Math.PI*2;for(let c=0;c<o;c++){const u=l+c/o*Math.PI*2+(t()-.5)*.5,h=t(),f=a*(h<.1?.55+t()*.2:h>.9?1.02+t()*.14:.74+t()*.3);e.push({t:r,y:s,ang:u,len:f,droop:.18+.25*(1-r)+t()*.08})}}return e}function Kf(t,e,n){const i=.12+e*t.len,r=t.y+e*t.len*.32-e*e*t.len*t.droop;return n.set(Math.cos(t.ang)*i,r,Math.sin(t.ang)*i)}function cb(t,e,n,i){const s=new Float32Array(162e3),a=new Float32Array(54e3*3),o=new Float32Array(54e3*3),l=new Float32Array(54e3),c=new Float32Array(54e3),u=new Float32Array(54e3),h=new Float32Array(54e3*3),f=e.reduce((N,L)=>N+L.len,0),d=new C,p=new C,v=new me(.006,.032,.017),g=new me(.018,.088,.042),m=new me(.062,.205,.088),y=new me(.64,.72,.84),w=new me;let x=0;for(const N of e){const L=Math.round(N.len/f*54e3*.84);for(let P=0;P<L&&x<54e3;P++,x++){const E=Math.pow(t(),.6);Kf(N,E,d);const O=.12+.34*E,G=t()*Math.PI*2,k=Math.sqrt(t())*O;p.set(-Math.sin(N.ang),0,Math.cos(N.ang)),d.addScaledVector(p,Math.cos(G)*k),d.y+=Math.sin(G)*k*.6,s.set([d.x,d.y,d.z],x*3),w.copy(v).lerp(g,Math.min(1,E*1.4)).lerp(m,Math.max(0,E-.55)*1.6),w.multiplyScalar(.8+t()*.45),w.offsetHSL((t()-.5)*.03,0,0),E>.55&&Math.sin(G)>.5&&t()<.07+N.t*.05&&w.copy(y).multiplyScalar(.45+t()*.25),o.set([w.r,w.g,w.b],x*3),l[x]=.055+t()*.06;const H=Math.hypot(d.x,d.z)+1e-4;h.set([d.x/H,.35,d.z/H],x*3),Yn(t,p),a.set([p.x,p.y,p.z],x*3),c[x]=N.t*.75+t()*.25,u[x]=t()<.08?1+t()*1.2:.06+t()*.2}}const R=3e3,T=2800;for(;x<54e3-R-T;x++){const N=t(),L=Pn.bottom+N*(Pn.top-Pn.bottom),P=t()*Oh(N)*.55,E=t()*Math.PI*2;s.set([Math.cos(E)*P,L,Math.sin(E)*P],x*3),w.copy(v).multiplyScalar(.6+t()*.5),o.set([w.r,w.g,w.b],x*3),l[x]=.1+t()*.08,h.set([Math.cos(E),.3,Math.sin(E)],x*3),Yn(t,p),a.set([p.x,p.y,p.z],x*3),c[x]=N*.75+t()*.25,u[x]=.15+t()*.3}for(let N=0;N<T;N++,x++){const L=Math.pow(t(),.85)*.97,P=Pn.bottom+L*(Pn.top-Pn.bottom)+(t()-.5)*.4,E=Math.pow(t(),2.2),O=Oh(L)*(.96+E*.2),G=t()*Math.PI*2;s.set([Math.cos(G)*O,P-E*.25,Math.sin(G)*O],x*3),w.copy(g).lerp(m,t()*.6).multiplyScalar(.75-E*.35+t()*.2),o.set([w.r,w.g,w.b],x*3),l[x]=(.045+t()*.04)*(1-E*.4),h.set([Math.cos(G),.35,Math.sin(G)],x*3),Yn(t,p),a.set([p.x,p.y,p.z],x*3),c[x]=t(),u[x]=t()<.08?1+t()*1.2:.06+t()*.2}const _=new me(.045,.024,.013);for(;x<54e3;x++){const N=t(),L=-.2+N*2.3,P=(.48-.18*N)*(.92+t()*.1),E=t()*Math.PI*2;s.set([Math.cos(E)*P,L,Math.sin(E)*P],x*3),w.copy(_).multiplyScalar(.7+t()*.7),o.set([w.r,w.g,w.b],x*3),l[x]=.07+t()*.05,h.set([Math.cos(E),0,Math.sin(E)],x*3),Yn(t,p),a.set([p.x,p.y,p.z],x*3),c[x]=N*.15+t()*.1,u[x]=.06+t()*.15}const b=new qt;b.setAttribute("position",new pt(s,3)),b.setAttribute("aScatter",new pt(a,3)),b.setAttribute("aColor",new pt(o,3)),b.setAttribute("aSize",new pt(l,1)),b.setAttribute("aDelay",new pt(c,1)),b.setAttribute("aGlow",new pt(u,1)),b.setAttribute("aNormal",new pt(h,3));const z=new Nt({uniforms:{uForm:{value:0},uTime:{value:0},uPulse:i,uPx:n,uDust:{value:new me("#ffd791")},uKeyDir:{value:new C(.55,.45,.7).normalize()},uMoonDir:{value:new C(-.48,.34,-1).normalize()}},vertexShader:`
      ${Zg}
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aGlow;
      attribute vec3 aNormal;
      uniform float uPx;
      uniform vec3 uDust;
      uniform vec3 uKeyDir;
      uniform vec3 uMoonDir;
      varying vec3 vColor;
      void main() {
        vec3 p = morphPosition(position, aScatter, aDelay);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        vec3 N = normalize(mat3(modelMatrix) * aNormal);
        float key = max(dot(N, uKeyDir), 0.0);
        float rim = pow(max(dot(N, uMoonDir), 0.0), 2.0);
        float y01 = clamp((position.y - 1.0) / 12.0, 0.0, 1.0);
        vec3 lit = aColor * (0.45 + key * 1.05 + y01 * 0.15) + vec3(0.06, 0.09, 0.16) * rim * 0.6;
        lit += vec3(0.09, 0.045, 0.012) * pow(1.0 - y01, 3.0) * 0.8;
        lit += uDust * uPulse * 0.28 * exp(-pow((y01 - (1.0 - uPulse)) * 4.5, 2.0));

        float pick = fract(aDelay * 91.7);
        vec3 tone = pick < 0.62 ? uDust : pick < 0.82 ? vec3(1.0, 0.92, 0.78) : aColor * 6.0;
        float bright = (0.45 + aGlow * 0.6) * (pick < 0.18 ? 1.9 : 1.0);
        vec3 dust = tone * bright * (0.65 + 0.35 * sin(uTime * (1.5 + pick * 2.0) + aDelay * 40.0));
        vColor = mix(dust, lit, vE);
        float sz = mix(aSize * (0.5 + fract(aDelay * 37.0) * 0.8), aSize, vE);
        float safeDist = max(-mv.z, 0.1);
        float near = smoothstep(2.0, 7.0, safeDist) * step(0.15 * (1.0 - vE), fract(aDelay * 53.1));
        gl_PointSize = clamp(sz * uPx / safeDist, 1.0, mix(9.0, 26.0, vE)) * mix(near, 1.0, vE);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      void main() {
        vec2 q = gl_PointCoord - 0.5;
        float d = length(q);
        if (d > 0.5) discard;
        gl_FragColor = vec4(vColor * (1.0 - d * 0.6), 1.0);
      }
    `}),I=new ys(b,z);return I.frustumCulled=!1,I}function ub(t,e,n,i){const s=new Float32Array(1680),a=new Float32Array(560*3),o=new Float32Array(560),l=new Float32Array(560),c=new Float32Array(560),u=new C;for(let p=0;p<560;p++){const v=e[Math.floor(t()*e.length)];Kf(v,.75+t()*.25,u),u.y+=.06,s.set([u.x,u.y,u.z],p*3),Yn(t,u),a.set([u.x,u.y,u.z],p*3),o[p]=v.t*.75+t()*.25,l[p]=t()*100,c[p]=Math.floor(t()*4)}const h=new qt;h.setAttribute("position",new pt(s,3)),h.setAttribute("aScatter",new pt(a,3)),h.setAttribute("aDelay",new pt(o,1)),h.setAttribute("aPhase",new pt(l,1)),h.setAttribute("aPick",new pt(c,1));const f=new Nt({transparent:!0,depthWrite:!1,blending:Ui,uniforms:{uForm:{value:0},uTime:{value:0},uPulse:i,uPx:n,uC0:{value:new me},uC1:{value:new me},uC2:{value:new me},uC3:{value:new me}},vertexShader:`
      ${Zg}
      attribute float aPhase;
      attribute float aPick;
      uniform float uPx;
      uniform vec3 uC0;
      uniform vec3 uC1;
      uniform vec3 uC2;
      uniform vec3 uC3;
      varying vec3 vColor;
      void main() {
        vec3 p = morphPosition(position, aScatter, aDelay);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        vec3 c = aPick < 0.5 ? uC0 : aPick < 1.5 ? uC1 : aPick < 2.5 ? uC2 : uC3;
        float tw = 0.55 + 0.45 * sin(uTime * (1.5 + fract(aPhase) * 2.5) + aPhase);
        vColor = c * (0.25 + tw * 1.5 + uPulse * 0.8) * mix(0.55, 1.0, vE);
        float safeDist = max(-mv.z, 0.1);
        gl_PointSize = clamp((0.36 + uPulse * 0.12) * uPx / safeDist, 2.0, 20.0) * smoothstep(1.5, 5.0, safeDist);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = exp(-d * d * 9.0) + exp(-d * d * 2.2) * 0.25;
        gl_FragColor = vec4(vColor * a, 1.0);
      }
    `}),d=new ys(h,f);return d.frustumCulled=!1,d}function hb(t,e){const s=new Float32Array(9e3),a=new Float32Array(3e3),o=new Float32Array(3e3),l=new Float32Array(3e3*3);for(let f=0;f<2;f++)for(let d=0;d<1500;d++){const p=f*1500+d;a[p]=d/1500,o[p]=f,l.set([t()-.5,t()-.5,t()],p*3)}const c=new qt;c.setAttribute("position",new pt(s,3)),c.setAttribute("aS",new pt(a,1)),c.setAttribute("aStrand",new pt(o,1)),c.setAttribute("aJit",new pt(l,3));const u=new Nt({transparent:!0,depthWrite:!1,blending:Ui,uniforms:{uTime:{value:0},uReveal:{value:0},uPx:e,uColA:{value:new me},uColB:{value:new me},uBottom:{value:Pn.bottom-.2},uTop:{value:Pn.top+.1},uR:{value:Pn.radius}},vertexShader:`
      attribute float aS;
      attribute float aStrand;
      attribute vec3 aJit;
      uniform float uTime;
      uniform float uReveal;
      uniform float uPx;
      uniform vec3 uColA;
      uniform vec3 uColB;
      uniform float uBottom;
      uniform float uTop;
      uniform float uR;
      varying vec3 vColor;
      varying float vA;
      const float TURNS = 4.6;
      void main() {
        float y = mix(uBottom, uTop, aS);
        float env = uR * pow(1.0 - aS, 0.92) * 0.98 + 0.55;
        float ang = aS * TURNS * 6.2831853 + aStrand * 3.14159265 - uTime * 0.12;
        float flow = fract(aS * 3.0 - uTime * 0.16 + aStrand * 0.5);
        float head = pow(flow, 7.0);
        float r = env + aJit.x * 0.12;
        vec3 p = vec3(cos(ang) * r, y + aJit.y * 0.12, sin(ang) * r);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float ends = smoothstep(0.0, 0.05, aS) * smoothstep(1.0, 0.94, aS);
        float reveal = smoothstep(uReveal, uReveal - 0.06, aS);
        vec3 base = aStrand < 0.5 ? uColA : uColB;
        vColor = mix(base, vec3(1.0, 0.98, 0.92), head * 0.6) * (0.05 + head * 1.45);
        vA = ends * reveal;
        gl_PointSize = -mv.z <= 0.1 ? 0.0 : clamp((0.12 + head * 0.16) * uPx / max(-mv.z, 0.1), 1.0, 14.0);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = exp(-d * d * 5.0);
        gl_FragColor = vec4(vColor * a * vA, 1.0);
      }
    `}),h=new ys(c,u);return h.frustumCulled=!1,h}function fb(t,e){const i=new Float32Array(780),r=new Float32Array(260*4);for(let l=0;l<260;l++)r.set([t(),t(),t(),t()],l*4);const s=new qt;s.setAttribute("position",new pt(i,3)),s.setAttribute("aSeed",new pt(r,4));const a=new Nt({transparent:!0,depthWrite:!1,blending:Ui,uniforms:{uTime:{value:0},uForm:{value:0},uPx:e,uColor:{value:new me("#ffd791")}},vertexShader:`
      attribute vec4 aSeed;
      uniform float uTime;
      uniform float uForm;
      uniform float uPx;
      uniform vec3 uColor;
      varying vec3 vColor;
      varying float vA;
      void main() {
        float life = fract(aSeed.x + uTime * (0.04 + aSeed.y * 0.05));
        float y = 0.6 + life * 14.5;
        float r = (1.6 + aSeed.z * 5.2) * (1.0 - life * 0.55) + (1.0 - uForm) * 4.5;
        float ang = aSeed.w * 6.283185 + uTime * (0.25 + aSeed.y * 0.35) + life * 2.5;
        vec3 p = vec3(cos(ang) * r, y, sin(ang) * r);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float fade = smoothstep(0.0, 0.15, life) * smoothstep(1.0, 0.72, life);
        vA = fade * (0.55 + 0.45 * sin(uTime * 3.0 + aSeed.z * 30.0));
        vColor = mix(uColor, vec3(1.0, 0.96, 0.88), aSeed.y * 0.5);
        gl_PointSize = -mv.z <= 0.1 ? 0.0 : clamp((0.12 + aSeed.z * 0.12) * uPx / max(-mv.z, 0.1), 1.5, 10.0);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = exp(-d * d * 5.5) * vA;
        gl_FragColor = vec4(vColor * a, 1.0);
      }
    `}),o=new ys(s,a);return o.frustumCulled=!1,o}function Jg(t,e){const n=new Ag;for(let i=0;i<10;i++){const r=i%2===0?t:e,s=i/10*Math.PI*2+Math.PI/2;i===0?n.moveTo(Math.cos(s)*r,Math.sin(s)*r):n.lineTo(Math.cos(s)*r,Math.sin(s)*r)}return n.closePath(),n}function db(){const t=new nr,e=new Ec(Jg(.95,.4),{depth:.22,bevelEnabled:!0,bevelThickness:.12,bevelSize:.08,bevelSegments:4,curveSegments:1});e.center();const n=new Lr({color:"#ffc25a",metalness:.6,roughness:.3,emissive:"#ffa63a",emissiveIntensity:1,clearcoat:.6,envMapIntensity:.8}),i=new Lt(e,n);t.add(i);const r=new Nt({transparent:!0,depthWrite:!1,blending:Ui,uniforms:{uColor:{value:new me("#ffb04a")},uAmp:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uAmp;
      varying vec2 vUv;
      void main() {
        float r = length((vUv - 0.5) * 2.0);
        float glow = exp(-r * r * 6.0) * 0.5 + exp(-r * 3.5) * 0.12;
        gl_FragColor = vec4(uColor * glow * uAmp * smoothstep(1.0, 0.6, r), 1.0);
      }
    `}),s=new Lt(new hr(4.4,4.4),r);s.renderOrder=5,t.add(s);const a=new Ug("#ffa850",6,14,1.6);return t.add(a),t.position.y=Pn.starY,{group:t,star:i,halo:s,haloMat:r,light:a,mat:n}}function pb(){const t=document.createElement("canvas");t.width=64,t.height=256;const e=t.getContext("2d");e.fillStyle="#f7f3ea",e.fillRect(0,0,64,256),e.fillStyle="#c4141f";for(let i=-64;i<320;i+=32)e.beginPath(),e.moveTo(0,i),e.lineTo(64,i+24),e.lineTo(64,i+38),e.lineTo(0,i+14),e.fill();const n=new yc(t);return n.colorSpace=Cn,n.wrapS=n.wrapT=ho,n}function mb(t,e){const n=()=>new C((t()-.5)*.6,Pn.bottom+1+t()*8,(t()-.5)*.6),i=[],r=new C,s=(F,$,q)=>{let re;do re=e[Math.floor(t()*e.length)];while(re.t<F||re.t>$);return Kf(re,q+t()*(.98-q),r),{pos:r.clone(),br:re}},a=150,o=90,l=new ms(1,32,20),c=new Lr({metalness:.85,roughness:.16,clearcoat:.6,clearcoatRoughness:.1,envMapIntensity:1.25}),u=new ns(l,c,a+o),h=new Ea(.28,.28,.32,12);h.translate(0,1.05,0);const f=new zf({color:"#d8b36a",metalness:1,roughness:.3}),d=new ns(h,f,a+o);for(let F=0;F<a;F++){const{pos:$,br:q}=s(.02,.9,.78);$.y-=.22,i.push({mesh:u,also:d,index:F,tp:$,sp:Yn(t,new C,17),delay:q.t*.75+t()*.25,scale:(.2+t()*.16)*(1.15-q.t*.45),rotY:t()*Math.PI*2,kind:"ball",colorSlot:Math.floor(t()*5)})}for(let F=a;F<a+o;F++)i.push({mesh:u,also:d,index:F,tp:n(),sp:Yn(t,new C,16),delay:t(),scale:.22+t()*.2,rotY:t()*Math.PI*2,kind:"ball",colorSlot:Math.floor(t()*5),extra:!0});const p=34,v=30,g=new Tg;g.add(new Eg(new C(0,-1,0),new C(0,.55,0))),g.add(new Jl(new C(0,.55,0),new C(0,1.05,0),new C(.38,1,0))),g.add(new Jl(new C(.38,1,0),new C(.62,.95,0),new C(.6,.62,0)));const m=new kf(g,48,.085,10,!1),y=pb();y.repeat.set(1,3);const w=new Lr({map:y,roughness:.28,clearcoat:1,clearcoatRoughness:.15,envMapIntensity:.6}),x=new ns(m,w,p+v);for(let F=0;F<p;F++){const{pos:$,br:q}=s(.05,.75,.8);i.push({mesh:x,index:F,tp:$,sp:Yn(t,new C,17),delay:q.t*.75+t()*.25,scale:.42+t()*.12,rotY:-q.ang+Math.PI/2+(t()-.5)*.6,kind:"cane"})}for(let F=p;F<p+v;F++)i.push({mesh:x,index:F,tp:n(),sp:Yn(t,new C,16),delay:t(),scale:.45+t()*.15,rotY:t()*Math.PI*2,kind:"cane",extra:!0});const R=44,T=40,_=new Ec(Jg(1,.45),{depth:.25,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:2,curveSegments:1});_.center();const b=new Lr({color:"#f1c75b",metalness:1,roughness:.25,emissive:"#7a4f10",emissiveIntensity:.5,envMapIntensity:1.3}),z=new ns(_,b,R+T);for(let F=0;F<R;F++){const{pos:$,br:q}=s(.08,.85,.85);i.push({mesh:z,index:F,tp:$,sp:Yn(t,new C,17),delay:q.t*.75+t()*.25,scale:.22+t()*.08,rotY:-q.ang+Math.PI/2,kind:"star"})}for(let F=R;F<R+T;F++)i.push({mesh:z,index:F,tp:n(),sp:Yn(t,new C,16),delay:t(),scale:.26+t()*.12,rotY:t()*Math.PI*2,kind:"star",extra:!0});const I=36,N=new js(1,.8,1,2,.04),L=new Lr({roughness:.55,clearcoat:.3,envMapIntensity:.5}),P=new ns(N,L,I),E=Xf([new ur(1.03,.83,.16),new ur(.16,.83,1.03)]),O=new Lr({color:"#e2c062",metalness:.5,roughness:.3,sheen:1,sheenColor:new me("#ffe9a8")}),G=new ns(E,O,I),k=["#9e1b24","#13492f","#1e2d5a","#d3a548","#7c1630","#ece6da","#5a1d6b","#0f3a5c"];for(let F=0;F<I;F++)P.setColorAt(F,new me(k[Math.floor(t()*k.length)])),i.push({mesh:P,also:G,index:F,tp:n(),sp:Yn(t,new C,16),delay:t(),scale:.45+t()*.35,rotY:t()*Math.PI*2,kind:"gift",extra:!0});const H=[u,d,x,z,P,G];for(const F of H)F.instanceMatrix.setUsage(Ul),F.frustumCulled=!1;return{items:i,meshes:H,balls:u}}function gb(t,e,n){const r=document.createElement("canvas");r.width=r.height=256;const s=r.getContext("2d");if(s.fillStyle=t,s.fillRect(0,0,256,256),s.fillStyle=e,s.strokeStyle=e,n==="stripe"){s.lineWidth=14;for(let l=-256;l<256*2;l+=48)s.beginPath(),s.moveTo(l,0),s.lineTo(l+256,256),s.stroke()}else if(n==="dots")for(let l=0;l<256;l+=32)for(let c=l/32%2?16:0;c<272;c+=32)s.beginPath(),s.arc(c,l,5,0,Math.PI*2),s.fill();else if(n==="stars"){const l=(c,u,h)=>{s.beginPath();for(let f=0;f<10;f++){const d=f%2?h*.45:h,p=f/10*Math.PI*2-Math.PI/2;s.lineTo(c+Math.cos(p)*d,u+Math.sin(p)*d)}s.fill()};for(let c=20;c<256;c+=56)for(let u=c/56%2?46:18;u<256;u+=56)l(u,c,9)}else{s.globalAlpha=.35,s.lineWidth=18;for(let l=0;l<256;l+=64)s.beginPath(),s.moveTo(l,0),s.lineTo(l,256),s.stroke(),s.beginPath(),s.moveTo(0,l),s.lineTo(256,l),s.stroke();s.globalAlpha=.6,s.lineWidth=3;for(let l=22;l<256;l+=64)s.beginPath(),s.moveTo(l,0),s.lineTo(l,256),s.stroke(),s.beginPath(),s.moveTo(0,l),s.lineTo(256,l),s.stroke();s.globalAlpha=1}const a=s.getImageData(0,0,256,256);for(let l=0;l<a.data.length;l+=4){const c=(Math.random()-.5)*14;a.data[l]+=c,a.data[l+1]+=c,a.data[l+2]+=c}s.putImageData(a,0,0);const o=new yc(r);return o.colorSpace=Cn,o.wrapS=o.wrapT=ho,o.anisotropy=4,o}function _b(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(0,0,0,0.75)"),n.addColorStop(.5,"rgba(0,0,0,0.35)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new yc(t)}function vb(){const t=[];for(const i of[-1,1]){const r=new Bf(.17,.045,10,28);r.scale(1,.62,.55),r.rotateZ(i*.5),r.translate(i*.16,.08,0),t.push(r);const s=new ur(.07,.24,.018,1,4,1),a=s.attributes.position;for(let o=0;o<a.count;o++)a.setZ(o,a.getZ(o)+Math.pow(a.getY(o)+.12,2)*.8);s.rotateZ(i*.55),s.translate(i*.08,-.02,.06),t.push(s)}const e=new ms(.065,12,10);e.scale(1.2,.85,1),e.translate(0,.04,0),t.push(e);const n=Xf(t.map(i=>(i.deleteAttribute("uv"),i.toNonIndexed())));return n.computeVertexNormals(),n}function xb(t){const e=new nr,n=[{box:"#8f1520",acc:"#b52a33",pat:"stripe",ribbon:"#d8b45c",w:1.5,h:1.05,d:1.3,x:2.7,z:2.2},{box:"#123f2a",acc:"#d7c07a",pat:"stars",ribbon:"#b71f2a",w:1.1,h:.82,d:1.1,x:3.9,z:.3},{box:"#e9e2d4",acc:"#b9283a",pat:"dots",ribbon:"#a51c26",w:1,h:1.35,d:1,x:-2.8,z:2},{box:"#1b2850",acc:"#d7b866",pat:"stars",ribbon:"#d8b45c",w:1.7,h:.72,d:1.2,x:-.9,z:3.4},{box:"#c99a43",acc:"#e7c878",pat:"plaid",ribbon:"#8f1520",w:.8,h:.68,d:.8,x:1,z:3.7},{box:"#6d1329",acc:"#2b5c3f",pat:"plaid",ribbon:"#efe7d6",w:1.2,h:.92,d:1.2,x:-3.9,z:.1},{box:"#234f3e",acc:"#c2343c",pat:"stripe",ribbon:"#e6c66f",w:.9,h:.6,d:1.4,x:1.6,z:-3.2},{box:"#a8202a",acc:"#f0e6d2",pat:"dots",ribbon:"#efe7d6",w:1.3,h:1,d:1,x:-2,z:-3},{box:"#efe9dc",acc:"#1f5a3a",pat:"stripe",ribbon:"#1f5a3a",w:.7,h:.55,d:.7,x:4.6,z:2},{box:"#5a1d6b",acc:"#e2c46e",pat:"stars",ribbon:"#e2c46e",w:.95,h:.75,d:.8,x:-4.5,z:2.4},{box:"#0f3a5c",acc:"#efe7d6",pat:"dots",ribbon:"#c8323a",w:.75,h:1.1,d:.75,x:3.4,z:-2},{box:"#b8862f",acc:"#8f1520",pat:"plaid",ribbon:"#8f1520",w:.65,h:.5,d:.9,x:-.2,z:4.7}],i=vb(),r=_b(),s=new Mc({map:r,transparent:!0,depthWrite:!1,color:"#000",opacity:1});s.polygonOffset=!0,s.polygonOffsetFactor=-2;const a=[];for(const l of n){const c=new nr,u=gb(l.box,l.acc,l.pat);u.repeat.set(Math.max(1,l.w),Math.max(1,l.h));const h=new Lr({map:u,roughness:.62,clearcoat:.25,clearcoatRoughness:.5,envMapIntensity:.45}),f=new Lr({color:l.ribbon,roughness:.32,metalness:.15,sheen:1,sheenColor:new me(l.ribbon),sheenRoughness:.3,clearcoat:.6,envMapIntensity:.9}),d=new Lt(new js(l.w,l.h,l.d,3,.035),h);d.position.y=l.h/2,c.add(d);const p=new Lt(new js(l.w+.025,l.h+.025,.15,2,.01),f);p.position.y=l.h/2;const v=new Lt(new js(.15,l.h+.025,l.d+.025,2,.01),f);v.position.y=l.h/2,c.add(p,v);const g=new Lt(i,f);g.position.y=l.h+.02,g.scale.setScalar(Math.min(1.25,.8+l.w*.25)),g.rotation.y=t()*.6-.3,c.add(g),e.add(c);const m=new Lt(new hr(1,1),s.clone());m.rotation.x=-Math.PI/2,m.position.set(l.x,jl(l.x,l.z)+.02,l.z),m.scale.set(l.w*1.9,l.d*1.9,1),e.add(m);const y=t()*Math.PI;a.push({g:c,shadow:m,tp:new C(l.x,jl(l.x,l.z)-.04,l.z),sp:Yn(t,new C,17),delay:t()*.25,rotY:y,spin:new C(t()-.5,t()-.5,t()-.5),ang:new C})}const o=new Lt(new hr(1,1),s.clone());return o.rotation.x=-Math.PI/2,o.position.y=.015,o.scale.set(11,11,1),e.add(o),{group:e,gifts:a,treeShadow:o}}function Sb(){const t=new Ea(.3,.48,2.4,18,4);t.translate(0,1,0);const e=new zf({color:"#3b2418",roughness:.95,metalness:0,transparent:!0,opacity:0});return new Lt(t,e)}function Mb(t){const e=Io(2026),n=new nr,i={value:0},r=lb(e),s=cb(e,r,t,i),a=ub(e,r,t,i),o=hb(e,t),l=fb(e,t),c=db(),u=mb(e,r),h=xb(e),f=Sb();n.add(f,s,...u.meshes,a,o,l,c.group,h.group);let d=0,p=0,v=0,g=0,m=0;const y={orn:Array.from({length:5},()=>new me),lights:Array.from({length:4},()=>new me),spiralA:new me,spiralB:new me,dust:new me,star:new me},w={orn:Array.from({length:5},()=>new me),lights:Array.from({length:4},()=>new me),spiralA:new me,spiralB:new me,dust:new me,star:new me},x=new me;function R(E){y.orn.forEach((G,k)=>G.lerp(w.orn[k],E)),y.lights.forEach((G,k)=>G.lerp(w.lights[k],E)),y.spiralA.lerp(w.spiralA,E),y.spiralB.lerp(w.spiralB,E),y.dust.lerp(w.dust,E),y.star.lerp(w.star,E);const O=a.material.uniforms;O.uC0.value.copy(y.lights[0]),O.uC1.value.copy(y.lights[1]),O.uC2.value.copy(y.lights[2]),O.uC3.value.copy(y.lights[3]),o.material.uniforms.uColA.value.copy(y.spiralA),o.material.uniforms.uColB.value.copy(y.spiralB),s.material.uniforms.uDust.value.copy(y.dust),l.material.uniforms.uColor.value.copy(y.dust),c.haloMat.uniforms.uColor.value.copy(y.star);for(const G of u.items)G.kind!=="ball"||G.colorSlot===void 0||(x.copy(y.orn[G.colorSlot]),u.balls.setColorAt(G.index,x));u.balls.instanceColor&&(u.balls.instanceColor.needsUpdate=!0)}function T(E,O=!1){E.ornaments.forEach((G,k)=>w.orn[k].set(G)),E.lights.forEach((G,k)=>w.lights[k].set(G)),w.spiralA.set(E.spiral[0]),w.spiralB.set(E.spiral[1]),w.dust.set(E.dust),w.star.set(E.star),O&&R(1)}const _=new At,b=new Bi,z=new Bi,I=new C,N=new C,L=new C(0,1,0),P=new cr;return{group:n,starGroup:c.group,get form(){return d},get formTarget(){return p},setFormTarget(E){p=E},setFormImmediate(E){d=p=E},triggerWishPulse(){v=1},setTheme:T,update(E,O){d+=Math.sign(p-d)*Math.min(Math.abs(p-d),E*1),v=Math.max(0,v-E*.65),i.value=v,R(1-Math.exp(-E*3)),s.material.uniforms.uForm.value=d,s.material.uniforms.uTime.value=O,a.material.uniforms.uForm.value=d,a.material.uniforms.uTime.value=O,l.material.uniforms.uForm.value=d,l.material.uniforms.uTime.value=O,o.material.uniforms.uTime.value=O,g=Math.min(1.08,g+E*.45),o.material.uniforms.uReveal.value=g;for(const H of u.items){const F=Em(N,H.tp,H.sp,H.delay,d,O);H.kind==="ball"&&!H.extra?b.setFromAxisAngle(L,H.rotY):(P.set(O*.7+H.delay*9,H.rotY+O*.5,O*.4),z.setFromEuler(P),b.setFromAxisAngle(L,H.rotY).slerp(z,1-F)),I.setScalar(H.extra?Math.max(1e-4,H.scale*Math.pow(1-F,.6)):H.scale*(.55+.45*F)),_.compose(N,b,I),H.mesh.setMatrixAt(H.index,_),H.also&&H.also.setMatrixAt(H.index,_)}for(const H of u.meshes)H.instanceMatrix.needsUpdate=!0;const G=os.smoothstep(d,.82,1);f.material.opacity=G,f.material.depthWrite=G>.95,f.visible=G>.005;for(const H of h.gifts){const F=Em(N,H.tp,H.sp,H.delay,d,O);H.g.position.copy(N);const $=1-F;H.ang.addScaledVector(H.spin,E*.9*$),H.g.rotation.set(H.ang.x*$,H.rotY+H.ang.y*$,H.ang.z*$),H.g.scale.setScalar(.7+.3*F),H.shadow.material.opacity=Math.pow(F,4)}h.treeShadow.material.opacity=.8*os.smoothstep(d,.6,1),m=Math.min(1,m+E*.8);const k=os.smoothstep(m,0,1);c.group.scale.setScalar(Math.max(.001,k*(1+v*.16))),c.star.rotation.y=Math.sin(O*.8)*.35,c.haloMat.uniforms.uAmp.value=.36+v*.45,c.light.intensity=6*k*(.6+.4*d+v*.8),c.mat.emissive.copy(y.star),c.mat.emissiveIntensity=1.45+v*.8}}}function yb(){const e=document.createElement("canvas");e.width=e.height=256*2;const n=e.getContext("2d");n.strokeStyle="#ffffff",n.fillStyle="#ffffff",n.lineCap="round",n.shadowColor="rgba(255, 255, 255, 0.9)",n.shadowBlur=6;const i=(l,c,u)=>{n.lineWidth=c,n.beginPath(),n.moveTo(0,0),n.lineTo(0,-l),n.stroke();for(const[h,f,d,p]of u){n.lineWidth=p;for(const v of[-1,1])n.beginPath(),n.moveTo(0,-l*h),n.lineTo(Math.sin(d)*f*v,-l*h-Math.cos(d)*f),n.stroke()}},r=(l,c,u)=>{for(let h=0;h<6;h++)n.save(),n.translate(l,c),n.rotate(h/6*Math.PI*2),u(),n.restore()};r(256*.5,256*.5,()=>i(256*.42,9,[[.35,256*.13,1,7],[.58,256*.11,1,6],[.8,256*.07,1,5]])),n.beginPath(),n.arc(256*.5,256*.5,14,0,Math.PI*2),n.fill(),r(256*1.5,256*.5,()=>{i(256*.4,10,[[.55,256*.16,.85,8]]),n.beginPath(),n.moveTo(0,-256*.12),n.lineTo(256*.07,-256*.24),n.lineTo(0,-256*.32),n.lineTo(-256*.07,-256*.24),n.closePath(),n.fill()}),n.lineWidth=6,n.beginPath();for(let l=0;l<=6;l++){const c=l/6*Math.PI*2;n.lineTo(256*1.5+Math.cos(c)*30,256*.5+Math.sin(c)*30)}n.stroke();const s=[];for(let l=0;l<6;l++)s.push([.22+l*.12,256*(.12-l*.014),1.05,5]);r(256*.5,256*1.5,()=>i(256*.44,7,s));const a=n.createRadialGradient(256*1.5,256*1.5,0,256*1.5,256*1.5,256*.45);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.45,"rgba(255,255,255,0.45)"),a.addColorStop(1,"rgba(255,255,255,0)"),n.shadowBlur=0,n.fillStyle=a,n.fillRect(256,256,256,256);const o=new yc(e);return o.generateMipmaps=!0,o.minFilter=tr,o}function Eb(t){const e=Io(505),n=2600,i={x:90,y:46,z:90},r=new Float32Array(n*3),s=new Float32Array(n*4);for(let h=0;h<n;h++){const f=30-Math.pow(e(),1.4)*i.z;r.set([(e()-.5)*i.x,e()*i.y,f],h*3),s.set([e(),e(),e(),e()],h*4)}const a=new qt;a.setAttribute("position",new pt(r,3)),a.setAttribute("aSeed",new pt(s,4));const o=new Nt({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uAmount:{value:0},uPx:t,uTex:{value:yb()},uBoxY:{value:i.y}},vertexShader:`
      attribute vec4 aSeed;
      uniform float uTime;
      uniform float uAmount;
      uniform float uPx;
      uniform float uBoxY;
      varying float vAlpha;
      varying float vRot;
      varying vec2 vCell;
      void main() {
        float speed = 0.9 + aSeed.x * 1.35;
        vec3 p = position;
        p.y = mod(p.y - uTime * speed, uBoxY) - 2.0;
        float t = uTime * (0.4 + aSeed.y * 0.5) + aSeed.z * 50.0;
        p.x += sin(t) * (0.6 + aSeed.w) + sin(uTime * 0.07) * 3.0;
        p.z += cos(t * 0.8) * 0.5;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(-mv.z, 0.1);
        float soft = smoothstep(9.0, 3.0, dist);
        float idx = floor(aSeed.w * 3.0);
        vCell = soft > 0.5 ? vec2(1.0, 0.0) : vec2(mod(idx, 2.0), floor(idx / 2.0) == 0.0 ? 1.0 : 0.0);
        vRot = uTime * (aSeed.y - 0.5) * 1.6 + aSeed.z * 6.283185;
        float size = (0.16 + aSeed.x * 0.2) * (1.0 + soft * 0.6);
        gl_PointSize = clamp(size * uPx / dist, 1.5, 90.0);
        float on = smoothstep(aSeed.z - 0.08, aSeed.z, uAmount * 1.08);
        float fadeY = smoothstep(-2.0, 2.0, p.y) * smoothstep(uBoxY - 2.0, uBoxY - 6.0, p.y);
        vAlpha = on * fadeY * mix(0.95, 0.18, soft) * smoothstep(2.0, 4.0, dist);
      }
    `,fragmentShader:`
      uniform sampler2D uTex;
      varying float vAlpha;
      varying float vRot;
      varying vec2 vCell;
      void main() {
        if (vAlpha < 0.01) discard;
        vec2 q = gl_PointCoord - 0.5;
        if (length(q) > 0.5) discard;
        float c = cos(vRot);
        float s = sin(vRot);
        q = mat2(c, -s, s, c) * q + 0.5;
        q.y = 1.0 - q.y;
        vec4 tex = texture2D(uTex, (q + vCell) * 0.5);
        vec3 col = vec3(0.86, 0.92, 1.0) * 1.1;
        gl_FragColor = vec4(col, tex.a * vAlpha);
      }
    `}),l=new ys(a,o);l.frustumCulled=!1,l.renderOrder=10;let c=0,u=0;return{points:l,get isSnowing(){return u>0},setSnowing(h){u=h?1:0},toggle(){return u=u>0?0:1,u>0},update(h,f){const d=u*.85,p=h/(d>c?14:4.5);c+=Math.max(-p,Math.min(p,d-c)),o.uniforms.uAmount.value=c,o.uniforms.uTime.value=f,l.visible=c>.003}}}const ii=6e4,El=[[1,.08,.06],[1,.52,.04],[1,.86,.14],[.14,1,.24],[.05,.86,1],[.18,.38,1],[.76,.14,1],[1,.16,.58]],bm=["peony","chrys","willow","double","palm","crossette","crossette"];function bb(t,e={}){const n=new Float32Array(ii*3),i=new Float32Array(ii*3),r=new Float32Array(ii*3),s=new Float32Array(ii*3),a=new Float32Array(ii),o=new Float32Array(ii),l=new Float32Array(ii),c=new Uint8Array(ii),u=new Float32Array(ii),h=new Float32Array(ii);let f=0;const d=new qt,p=new pt(n,3).setUsage(Ul),v=new pt(s,3).setUsage(Ul),g=new pt(l,1).setUsage(Ul);d.setAttribute("position",p),d.setAttribute("aColor",v),d.setAttribute("aSize",g);const m=new Nt({transparent:!0,depthWrite:!1,blending:Ui,uniforms:{uPx:t},vertexShader:`
      attribute vec3 aColor;
      attribute float aSize;
      uniform float uPx;
      varying vec3 vColor;
      void main() {
        vColor = aColor;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize <= 0.0 || -mv.z <= 0.1 ? 0.0 : clamp(aSize * uPx / max(-mv.z, 0.1), 1.0, 16.0);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(vColor * exp(-d * d * 5.0), 1.0);
      }
    `}),y=new ys(d,m);y.frustumCulled=!1;const w=[],x=new me(0,0,0),R=[],T=new me;function _(L,P,E,O,G,k,H,F,$,q,re,Ee){const K=f;f=(f+1)%ii;const ne=K*3;n[ne]=L,n[ne+1]=P,n[ne+2]=E,i[ne]=O,i[ne+1]=G,i[ne+2]=k,r[ne]=H.r,r[ne+1]=H.g,r[ne+2]=H.b,a[K]=o[K]=F,l[K]=$,c[K]=q,u[K]=re,h[K]=Ee}function b(L){const P=16*Math.pow(Math.sin(L),3),E=13*Math.cos(L)-5*Math.cos(2*L)-2*Math.cos(3*L)-Math.cos(4*L);return[P/17,E/17+.15]}function z(L){const P=L/(Math.PI*2)*10,E=Math.floor(P)%10,O=P-Math.floor(P),G=F=>{const $=F%2===0?1:.42,q=F/10*Math.PI*2+Math.PI/2;return[Math.cos(q)*$,Math.sin(q)*$]},k=G(E),H=G((E+1)%10);return[k[0]+(H[0]-k[0])*O,k[1]+(H[1]-k[1])*O]}function I(L){const P=L.type,E=El[Math.floor(Math.random()*El.length)],O=El[Math.floor(Math.random()*El.length)],G=(H,F)=>T.setRGB(H[0]*F,H[1]*F,H[2]*F);if(P==="heart"||P==="star"){const H=P==="heart"?[1,.2,.56]:[1,.82,.18],F=(Math.random()-.5)*.45,$=(Math.random()-.5)*.35,q=Math.cos($),re=Math.sin($),Ee=280,K=15+Math.random()*2.5;for(let ne=0;ne<Ee;ne++){const ye=ne/Ee*Math.PI*2;let[Re,ae]=P==="heart"?b(ye):z(ye);[Re,ae]=[Re*q-ae*re,Re*re+ae*q];const Fe=K*(.97+Math.random()*.06);G(H,2.2),_(L.x,L.y,L.z,Re*Fe,ae*Fe,Re*F*Fe,T,1.85+Math.random()*.4,.36,1,1.5,2.5)}for(let ne=0;ne<65;ne++){const ye=Math.random()*Math.PI*2,Re=Math.acos(2*Math.random()-1),ae=4+Math.random()*3.5;G(O,1.85),_(L.x,L.y,L.z,Math.sin(Re)*Math.cos(ye)*ae,Math.cos(Re)*ae,Math.sin(Re)*Math.sin(ye)*ae,T,1.25,.28,3,2,2.6)}}else if(P==="palm"){const H=12+Math.floor(Math.random()*4);for(let F=0;F<H;F++){const $=F/H*Math.PI*2+Math.random()*.2,q=.25+Math.random()*.55,re=Math.sqrt(1-q*q),Ee=15+Math.random()*3;T.setRGB(2,1.28,.46),_(L.x,L.y,L.z,Math.cos($)*re*Ee,q*Ee,Math.sin($)*re*Ee,T,2.6+Math.random()*.6,.75,5,4.2,1.6)}}else if(P==="crossette")for(let F=0;F<40;F++){const $=1-(F+.5)/40*2,q=Math.sqrt(1-$*$),re=F*2.39996323,Ee=14+Math.random()*2;G(E,2.1),_(L.x,L.y,L.z,Math.cos(re)*q*Ee,$*Ee,Math.sin(re)*q*Ee,T,.55+Math.random()*.1,.45,4,2,2.2)}else{const H=P==="willow"?260:P==="chrys"?340:300,F=P==="willow"?13:17+Math.random()*4;for(let $=0;$<H;$++){const q=1-($+.5)/H*2,re=Math.sqrt(1-q*q),Ee=$*2.39996323+Math.random()*.15,K=Math.cos(Ee)*re,ne=q,ye=Math.sin(Ee)*re,Re=F*(.88+Math.random()*.12),ae=P==="double"&&$%2===0;P==="willow"?T.setRGB(1.4,.87,.31):G(ae?O:E,2.1);const St=P==="willow"?3.2+Math.random()*.8:1.6+Math.random()*.6,ke=P==="chrys"||Math.random()<.12,Ke=ae?.55:1;_(L.x,L.y,L.z,K*Re*Ke,ne*Re*Ke,ye*Re*Ke,T,St,.32+Math.random()*.12,ke?3:1,P==="willow"?3.4:2.4,P==="willow"?2.2:2.6)}}T.setRGB(2.2,2,1.7);for(let H=0;H<24;H++)_(L.x,L.y,L.z,(Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2,T,.18,1.6,2,0,1);const k=P==="palm"?[1,.65,.25]:P==="heart"?[1,.25,.6]:P==="star"?[1,.82,.25]:E;R.push({color:new me(k[0],k[1],k[2]).lerp(new me(1,.95,.85),.4),t:0}),e.onExplode?.(P)}function N(L){const P=L*3,E=i[P],O=i[P+1],G=i[P+2],k=Math.hypot(E,O,G)||1,H=[E/k,O/k,G/k];let F=-H[1],$=H[0];const q=0,re=Math.hypot(F,$,q)||1;F/=re,$/=re;const Ee=H[1]*q-H[2]*$,K=H[2]*F-H[0]*q,ne=H[0]*$-H[1]*F,ye=n[P],Re=n[P+1],ae=n[P+2];T.setRGB(2,1.9,1.6);for(let Ze=0;Ze<8;Ze++)_(ye,Re,ae,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2,T,.12,.7,2,0,1);const Fe=Math.random()*Math.PI*.5,St=Math.cos(Fe),ke=Math.sin(Fe),Ke=[[St,ke],[-St,-ke],[-ke,St],[ke,-St]];for(const[Ze,ee]of Ke){const ue=F*Ze+Ee*ee,ce=$*Ze+K*ee,Ce=q*Ze+ne*ee;for(let fe=0;fe<6;fe++){const Oe=ue+(Math.random()-.5)*.16,rt=ce+(Math.random()-.5)*.16,ot=Ce+(Math.random()-.5)*.16,ct=6+Math.random()*3.5,B=fe===0?1.25:1;T.setRGB(r[P]*B,r[P+1]*B,r[P+2]*B),_(ye,Re,ae,Oe*ct+E*.25,rt*ct+O*.25,ot*ct+G*.25,T,.9+Math.random()*.5,fe===0?.3:.2+Math.random()*.06,Math.random()<.3?3:1,2.2,2.8)}}}return{points:y,flash:x,launch(L=3,P){for(let E=0;E<L;E++){const O=Math.random()<.5?-1:1,k=(E%2===0?-1:1)*O*(26+Math.random()*44),H=P?P[E%P.length]:bm[Math.floor(Math.random()*bm.length)];w.push({x:k,y:6,z:-65-Math.random()*52,vx:(Math.random()-.5)*3,vy:32+Math.random()*6,fuse:.9+Math.random()*.5,delay:E*.32+Math.random()*.15,launched:!1,type:H})}},launchWishSalvo(){w.push({x:-34,y:6,z:-78,vx:.5,vy:34,fuse:1.05,delay:0,launched:!1,type:"heart"},{x:34,y:6,z:-78,vx:-.5,vy:34,fuse:1.05,delay:.18,launched:!1,type:"star"})},update(L){L=Math.min(L,1/30);for(let P=w.length-1;P>=0;P--){const E=w[P];if(E.delay>0){E.delay-=L;continue}E.launched||(E.launched=!0,e.onLaunch?.()),E.x+=E.vx*L+Math.sin(E.fuse*30)*.02,E.y+=E.vy*L,E.vy-=9*L,E.fuse-=L,T.setRGB(1.6,1.1,.6),_(E.x,E.y,E.z,0,0,0,T,.12,.55,2,0,1),T.setRGB(1,.6,.3);for(let O=0;O<2;O++)_(E.x,E.y,E.z,(Math.random()-.5)*1.5,-1-Math.random()*2,(Math.random()-.5)*1.5,T,.4+Math.random()*.4,.22,2,3,1.5);E.fuse<=0&&(I(E),w.splice(P,1))}for(let P=0;P<ii;P++){if(c[P]===0)continue;a[P]-=L;const E=P*3;if(a[P]<=0){c[P]===4&&N(P),c[P]=0,l[P]=0,s[E]=s[E+1]=s[E+2]=0;continue}const O=Math.exp(-L*h[P]);i[E]*=O,i[E+1]=i[E+1]*O-u[P]*L,i[E+2]*=O,n[E]+=i[E]*L,n[E+1]+=i[E+1]*L,n[E+2]+=i[E+2]*L;const G=a[P]/o[P],k=1-G;let H=Math.pow(G,1.6);c[P]===3&&k>.45&&(H*=Math.random()<.35?2.2:.08);const F=Math.max(0,1-k/.07),$=Math.max(0,k-.6)/.4;let q=r[E],re=r[E+1],Ee=r[E+2];if(q+=(1.8-q)*F,re+=(1.7-re)*F,Ee+=(1.5-Ee)*F,re*=1-$*.25,Ee*=1-$*.35,s[E]=q*H,s[E+1]=re*H,s[E+2]=Ee*H,c[P]===5&&k<.9){T.setRGB(r[E]*.6,r[E+1]*.5,r[E+2]*.4);for(let K=0;K<2;K++)_(n[E]+(Math.random()-.5)*.3,n[E+1],n[E+2]+(Math.random()-.5)*.3,0,-.4,0,T,.6+Math.random()*.5,.42,2,1.5,3)}(c[P]===1||c[P]===3||c[P]===4)&&k<.8&&Math.random()<.55&&(T.setRGB(r[E]*.55,r[E+1]*.5,r[E+2]*.45),_(n[E],n[E+1],n[E+2],i[E]*.05,i[E+1]*.05-.3,i[E+2]*.05,T,.35+Math.random()*.35,l[P]*.7,2,1.2,3))}p.needsUpdate=v.needsUpdate=g.needsUpdate=!0,x.setRGB(0,0,0);for(let P=R.length-1;P>=0;P--){const E=R[P];E.t+=L;const O=Math.exp(-E.t*3.5)*.09;if(O<.001){R.splice(P,1);continue}x.r+=E.color.r*O,x.g+=E.color.g*O,x.b+=E.color.b*O}}}}var ua=typeof self<"u"?self:{};function Ut(t,e){t=t.split(".");for(var n,i=ua;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function ts(){throw Error("Invalid UTF8")}function wm(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}var Lu,wb,Bh,ec,bl=void 0,Tb=typeof TextDecoder<"u",Ab=typeof TextEncoder<"u";function Qg(t){if(Ab)t=(wb||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let r=0;r<t.length;r++){var e=t.charCodeAt(r);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&r<t.length){let s=t.charCodeAt(++r);if(s>=56320&&s<=57343){e=1024*(e-55296)+s-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}r--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}e:{for(var Tm=["CLOSURE_FLAGS"],Nu=ua,Iu=0;Iu<Tm.length;Iu++)if((Nu=Nu[Tm[Iu]])==null){ec=null;break e}ec=Nu}var Am=ec&&ec[748402147];function Rm(){var t=ua.navigator;return t&&(t=t.userAgent)?t:""}function Tc(t){return Tc[" "](t),t}Bh=Am==null||Am,Tc[" "]=function(){};var jg={},ja=null;function Rb(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),r=0;return(function(s,a){function o(c){for(;l<s.length;){let u=s.charAt(l++),h=ja[u];if(h!=null)return h;if(!/^[\s\xa0]*$/.test(u))throw Error("Unknown base64 encoding at char: "+u)}return c}e_();for(var l=0;;){let c=o(-1),u=o(0),h=o(64),f=o(64);if(f===64&&c===-1)break;a(c<<2|u>>4),h!=64&&(a(u<<4&240|h>>2),f!=64&&a(h<<6&192|f))}})(t,function(s){i[r++]=s}),r!==n?i.subarray(0,r):i}function e_(){if(!ja){ja={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));jg[n]=i;for(let r=0;r<i.length;r++){let s=i[r];ja[s]===void 0&&(ja[s]=r)}}}}var Cb=typeof Uint8Array<"u",t_=!(Rm().indexOf("Trident")!=-1||Rm().indexOf("MSIE")!=-1)&&typeof btoa=="function",Cm=/[-_.]/g,Pb={"-":"+",_:"/",".":"="};function Lb(t){return Pb[t]||""}function n_(t){if(!t_)return Rb(t);t=Cm.test(t)?t.replace(Cm,Lb):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function Zf(t){return Cb&&t!=null&&t instanceof Uint8Array}var ha={};function Jf(t){i_(ha);var e=t.h;return(e=e==null||Zf(e)?e:typeof e=="string"?n_(e):null)==null?e:t.h=e}var Nb,Di=class{i(){return new Uint8Array(Jf(this)||0)}constructor(t,e){if(i_(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};function gs(){return Nb||=new Di(null,ha)}function i_(t){if(t!==ha)throw Error("illegal external caller")}function r_(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}var Ib=void 0;function Eo(t){return r_(t=Error(t),"warning"),t}function fa(t,e){if(t!=null){var n=Ib??={},i=n[t]||0;i>=e||(n[t]=i+1,r_(t=Error(),"incident"),(function(r){ua.setTimeout(()=>{throw r},0)})(t))}}function Es(){return typeof BigInt=="function"}var Ta=typeof Symbol=="function"&&typeof Symbol()=="symbol";function pr(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}var Vr,Db=pr("jas",void 0,!0),Pm=pr(void 0,"0di"),Xa=pr(void 0,"1oa"),Fi=pr(void 0,Symbol()),Fb=pr(void 0,"0ub"),Ub=pr(void 0,"0ubs"),kh=pr(void 0,"0ubsb"),Ob=pr(void 0,"0actk"),s_=pr("m_m","ib",!0),a_={Ua:{value:0,configurable:!0,writable:!0,enumerable:!1}},o_=Object.defineProperties,Ue=Ta?Db:"Ua",Lm=[];function Fo(t,e){Ta||Ue in t||o_(t,a_),t[Ue]|=e}function nn(t,e){Ta||Ue in t||o_(t,a_),t[Ue]=e}function Aa(t){return Fo(t,34),t}function bo(t){return Fo(t,8192),t}function Qf(t,e){return 2&e&&(t|=2),1|t}nn(Lm,7),Vr=Object.freeze(Lm);var l_={};function da(t){return t!=null&&t[s_]===l_}function Dn(t,e){return e===void 0?t.i!==_s&&!!(2&t.B[Ue]):!!(2&e)&&t.i!==_s}var _s={};function Ac(t,e){if(t!=null){if(typeof t=="string")t=t?new Di(t,ha):gs();else if(!(t instanceof Di))if(Zf(t))t=t.length?new Di(new Uint8Array(t),ha):gs();else{if(!e)throw Error();t=void 0}}return t}class Nm{constructor(e,n,i){this.h=e,this.i=n,this.l=i}next(){var e=this.h.next();return e.done||(e.value=this.i.call(this.l,e.value)),e}[Symbol.iterator](){return this}}function c_(t,e,n){var i,r=128&e?0:-1,s=t.length;(i=!!s)&&(i=(i=t[s-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=s+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-r,t[e]);if(i){t=t[s-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}var u_={};function Ra(t){return 128&t?u_:void 0}function Rc(t){return t.gb=!0,t}var Bb=Rc(t=>typeof t=="number"),Im=Rc(t=>typeof t=="string"),kb=Rc(t=>typeof t=="boolean"),Cc=typeof ua.BigInt=="function"&&typeof ua.BigInt(0)=="bigint";function Kt(t){var e=t;if(Im(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(Bb(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Cc?BigInt(t):t=kb(t)?t?"1":"0":Im(t)?t.trim()||"0":String(t)}var zh=Rc(t=>Cc?t>=Gb&&t<=Vb:t[0]==="-"?Dm(t,zb):Dm(t,Hb)),zb=Number.MIN_SAFE_INTEGER.toString(),Gb=Cc?BigInt(Number.MIN_SAFE_INTEGER):void 0,Hb=Number.MAX_SAFE_INTEGER.toString(),Vb=Cc?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Dm(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],r=e[n];if(i>r)return!1;if(i<r)return!0}}var h_,Wb=typeof Uint8Array.prototype.slice=="function";function bs(t,e,n){var i=t<0;i&&(t=0-t);var r=t>>>0;return t=(t-r)/4294967296>>>0,i?ed(r,t,e,n):e.call(n,r,t)}function jf(t){var e=h_||=new DataView(new ArrayBuffer(8));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function f_(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:vs(t,e)}function Xb(t,e){return Kt(Es()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):vs(t,e))}function $b(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=f_(t,e))=="number"?n?-t:t:n?"-"+t:t}function d_(t,e){return Es()?Kt(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):Kt(Pc(t,e))}function vs(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else Es()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+Fm(n)+Fm(t));return n}function Fm(t){return t=String(t),"0000000".slice(t.length)+t}function Pc(t,e){return 2147483648&e?Es()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+ed(t,e,vs):vs(t,e)}function ws(t,e,n){if(t.length<16)return bs(Number(t),e,n);if(Es())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),r=0,s=0,a=t.length;for(let o=0+i,l=(a-i)%6+i;l<=a;o=l,l+=6)s*=1e6,(r=1e6*r+Number(t.slice(o,l)))>=4294967296&&(s+=Math.trunc(r/4294967296),r>>>=0),s>>>=0;return i?ed(r,s,e,n):e.call(n,r,s)}function ed(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function yi(t){return Array.prototype.slice.call(t)}var ls=typeof BigInt=="function"?BigInt.asIntN:void 0,Gh=typeof BigInt=="function"?BigInt.asUintN:void 0,Ei=Number.isSafeInteger,Uo=Number.isFinite,Br=Math.trunc,qb=Kt(0);function p_(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function Zn(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function tc(t){if(typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}var Yb=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Ca(t){switch(typeof t){case"bigint":return!0;case"number":return Uo(t);case"string":return Yb.test(t);default:return!1}}function lr(t){if(t!=null){if(!Uo(t))throw Eo("enum");t|=0}return t}function Ts(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Uo(t)?0|t:void 0}function m_(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Uo(t)?t>>>0:void 0}function g_(t,e){if(e??=1024,!Ca(t))throw Eo("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return nc(t);case"bigint":return String(ls(64,t));default:return Hh(t)}case 1024:switch(n){case"string":return x_(t);case"bigint":return Kt(ls(64,t));default:return Kt(Ei(t)?t:Hh(t))}case 0:switch(n){case"string":return nc(t);case"bigint":return Kt(ls(64,t));default:return td(t)}default:return(function(i,r=`unexpected value ${i}!`){throw Error(r)})(e,"Unknown format requested type for int64")}}function __(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function v_(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function td(t){return t=Br(t),Ei(t)?t:bs(t,$b)}function Hh(t){return t=Br(t),Ei(t)?String(t):bs(t,Pc)}function nc(t){var e=Br(Number(t));return Ei(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),v_(t)?t:ws(t,Pc))}function x_(t){var e=Br(Number(t));return Ei(e)?Kt(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),Es()?Kt(ls(64,BigInt(t))):Kt(v_(t)?t:ws(t,Pc)))}function ic(t){var e=typeof t;return t==null?t:e==="bigint"?Kt(ls(64,t)):Ca(t)?e==="string"?x_(t):Kt(Ei(t)?t:Hh(t)):void 0}function nd(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return Kt(ls(64,t));if(Ca(t)){if(e==="string")return nc(t);if(e==="number")return td(t)}}function Kb(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return Kt(Gh(64,t));if(Ca(t)){if(e==="string")return e=Br(Number(t)),Ei(e)&&e>=0?t=String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),t=__(t)?t:ws(t,vs)),t;if(e==="number")return(function(n){return(n=Br(n))>=0&&Ei(n)?n:bs(n,f_)})(t)}}function S_(t){if(t==null||typeof t=="string"||t instanceof Di)return t}function M_(t){if(typeof t!="string")throw Error();return t}function ir(t){if(t!=null&&typeof t!="string")throw Error();return t}function vn(t){return t==null||typeof t=="string"?t:void 0}function id(t,e,n,i){return da(t)?t:Array.isArray(t)?((i=(n=0|t[Ue])|32&i|2&i)!==n&&nn(t,i),new e(t)):(n?2&i?((t=e[Pm])||(Aa((t=new e).B),t=e[Pm]=t),e=t):e=new e:e=void 0,e)}function Zb(t,e,n){return e?g_(t,1024):ic(t)??(n?qb:void 0)}function Jb(t){return t}var Qb={},jb=(function(){try{return Tc(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class Du{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}}var ew=jb?(Object.setPrototypeOf(Du.prototype,Map.prototype),Object.defineProperties(Du.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Du):class extends Map{constructor(){super()}};function Um(t){return t}function Fu(t){if(2&t.N)throw Error("Cannot mutate an immutable Map")}var tw,fr=class extends ew{constructor(t,e,n=Um,i=Um){super(),this.N=0|t[Ue],this.O=e,this.ca=n,this.ma=this.O?nw:i;for(let r=0;r<t.length;r++){let s=t[r],a=n(s[0],!1,!0),o=s[1];e?o===void 0&&(o=null):o=i(s[1],!1,!0,void 0,void 0,this.N),super.set(a,o)}}fa(t){return bo(Array.from(super.entries(),t))}clear(){Fu(this),super.clear()}delete(t){return Fu(this),super.delete(this.ca(t,!0,!1))}entries(){if(this.O){var t=super.keys();t=new Nm(t,iw,this)}else t=super.entries();return t}values(){if(this.O){var t=super.keys();t=new Nm(t,fr.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.O?super.forEach((n,i,r)=>{t.call(e,r.get(i),i,r)}):super.forEach(t,e)}set(t,e){return Fu(this),(t=this.ca(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.ma(e,!0,!0,this.O,!1,this.N))}eb(t){var e=this.ca(t[0],!1,!0);t=t[1],t=this.O?t===void 0?null:t:this.ma(t,!1,!0,void 0,!1,this.N),super.set(e,t)}has(t){return super.has(this.ca(t,!1,!1))}get(t){t=this.ca(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.O;return n?((n=this.ma(e,!1,!0,n,this.Ea,this.N))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};function nw(t,e,n,i,r,s){return t=id(t,i,n,s),r&&(t=sd(t)),t}function iw(t){return[t,this.get(t)]}function Om(){return tw||=new fr(Aa([]),void 0,void 0,void 0,Qb)}function Lc(t){return Fi?t[Fi]:void 0}function rc(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}fr.prototype.toJSON=void 0;var rw,sw,Vh=class{};function aw(t,e){e<100||fa(Ub,1)}function Nc(t,e,n,i){var r=i!==void 0;i=!!i;var s,a=Fi;!r&&Ta&&a&&(s=t[a])&&rc(s,aw),a=[];var o=t.length;s=4294967295;var l=!1,c=!!(64&e),u=c?128&e?0:-1:void 0;if(!(1&e)){var h=o&&t[o-1];h!=null&&typeof h=="object"&&h.constructor===Object?s=--o:h=void 0,!c||128&e||r||(l=!0,s=Jb(s-u,u,t,h,void 0)+u)}e=void 0;for(var f=0;f<o;f++){let d=t[f];if(d!=null&&(d=n(d,i))!=null)if(c&&f>=s){let p=f-u;(e??={})[p]=d}else a[f]=d}if(h)for(let d in h){if((o=h[d])==null||(o=n(o,i))==null)continue;let p;f=+d,c&&!Number.isNaN(f)&&(p=f+u)<s?a[p]=o:(e??={})[d]=o}return e&&(l?a.push(e):a[s]=e),r&&(n=Fi)&&(t=Lc(t))&&t instanceof Vh&&(a[n]=(function(d){var p=new Vh;return rc(d,(v,g,m)=>{p[g]=yi(m)}),p.h=d.h,p})(t)),a}function ow(t){return t[0]=wo(t[0]),t[1]=wo(t[1]),t}function wo(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return zh(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Ue];return t.length===0&&1&e?void 0:Nc(t,e,wo)}if(da(t))return y_(t);if(t instanceof Di){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(t_){for(var n="",i=0,r=e.length-10240;i<r;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),e_(),n=jg[n],i=Array(Math.floor(e.length/3)),r=n[64]||"";let c=0,u=0;for(;c<e.length-2;c+=3){var s=e[c],a=e[c+1],o=e[c+2],l=n[s>>2];s=n[(3&s)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[u++]=l+s+a+o}switch(l=0,o=r,e.length-c){case 2:o=n[(15&(l=e[c+1]))<<2]||r;case 1:e=e[c],i[u]=n[e>>2]+n[(3&e)<<4|l>>4]+o+r}e=i.join("")}t=t.h=e}return t}return t instanceof fr?t=t.size!==0?t.fa(ow):void 0:void 0}return t}function y_(t){return Nc(t=t.B,0|t[Ue],wo)}function cs(t,e){return E_(t,e[0],e[1])}function E_(t,e,n,i=0){if(t==null){var r=32;n?(t=[n],r|=128):t=[],e&&(r=-16760833&r|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(r=0|t[Ue],Bh&&1&r)throw Error("rfarr");if(2048&r&&!(2&r)&&(function(){if(Bh)throw Error("carr");fa(Ob,5)})(),256&r)throw Error("farr");if(64&r)return(r|i)!==r&&nn(t,r|i),t;if(n&&(r|=128,n!==t[0]))throw Error("mid");e:{r|=64;var s=(n=t).length;if(s){var a=s-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&r?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(s=+o)<a&&(n[s+e]=l[o],delete l[o]);r=-16760833&r|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,s-(128&r?0:-1)))>1024)throw Error("spvt");r=-16760833&r|(1023&o)<<14}}}return nn(t,64|r|i),t}function lw(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Ue];return t.length===0&&1&n?void 0:Bm(t,n,e)}if(da(t))return km(t);if(t instanceof fr){if(2&(e=t.N))return t;if(!t.size)return;if(n=Aa(t.fa()),t.O)for(t=0;t<n.length;t++){let i=n[t],r=i[1];r=r==null||typeof r!="object"?void 0:da(r)?km(r):Array.isArray(r)?Bm(r,0|r[Ue],!!(32&e)):void 0,i[1]=r}return n}return t instanceof Di?t:void 0}function Bm(t,e,n){return 2&e||(!n||4096&e||16&e?t=Pa(t,e,!1,n&&!(16&e)):(Fo(t,34),4&e&&Object.freeze(t))),t}function rd(t,e,n){return t=new t.constructor(e),n&&(t.i=_s),t.o=_s,t}function km(t){var e=t.B,n=0|e[Ue];return Dn(t,n)?t:ad(t,e,n)?rd(t,e):Pa(e,n)}function Pa(t,e,n,i){return i??=!!(34&e),t=Nc(t,e,lw,i),i=32,n&&(i|=2),nn(t,e=16769217&e|i),t}function sd(t){var e=t.B,n=0|e[Ue];return Dn(t,n)?ad(t,e,n)?rd(t,e,!0):new t.constructor(Pa(e,n,!1)):t}function La(t){if(t.i!==_s)return!1;var e=t.B;return Fo(e=Pa(e,0|e[Ue]),2048),t.B=e,t.i=void 0,t.o=void 0,!0}function As(t){if(!La(t)&&Dn(t,0|t.B[Ue]))throw Error()}function Wr(t,e){e===void 0&&(e=0|t[Ue]),32&e&&!(4096&e)&&nn(t,4096|e)}function ad(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(nn(e,2|n),t.i=_s,!0)}var b_=Kt(0),wr={};function kt(t,e,n,i){if((e=ki(t.B,e,void 0,i))!==null||n&&t.o!==_s)return e}function ki(t,e,n,i){if(e===-1)return null;var r=e+(n?0:-1),s=t.length-1;if(!(s<1+(n?0:-1))){if(r>=s){var a=t[s];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var o=!0}else{if(r!==s)return;n=a}}else n=t[r];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[r]=i,i}return n}}function et(t,e,n,i){As(t);var r=t.B;return tn(r,0|r[Ue],e,n,i),t}function tn(t,e,n,i,r){var s=n+(r?0:-1),a=t.length-1;if(a>=1+(r?0:-1)&&s>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return s<=a?(t[s]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Ue])>>14&1023||536870912)?i!=null&&(t[a+(r?0:-1)]={[n]:i}):t[s]=i),e)}function w_(t,e){return da(t=ki(t.B,e))||Array.isArray(t)}function T_(t,e,n){return w_(t,e=P_(t,n)===e?e:-1)}function rs(t,e,n,i,r){var s=t.B,a=0|s[Ue];i=i&&i!==4?i!==1&&(t?Dn(t,a):2&a)?1:i:4,r=!!r||i===3,i===2&&La(t)&&(a=0|(s=t.B)[Ue]);var o=(t=od(s,e))===Vr?7:0|t[Ue],l=Qf(o,a),c=!(4&l);if(c){let u=0,h=0;for(;u<t.length;u++){let f=n(t[u]);f!=null&&(t[h++]=f)}h<u&&(t.length=h),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(nn(t,l),2&l&&Object.freeze(t)),A_(t,l,s,a,e,i,c,r)}function A_(t,e,n,i,r,s,a,o){var l=e,c=pa(e);return c&&s===2&&(t=yi(t),l=0,e=us(e,i),i=tn(n,i,r,t),c=!1),c||(s===1||s===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&nn(t,e),Object.freeze(t)):(o||(e|=16),e!==l&&nn(t,e))),2&e||!(4096&e||16&e)||Wr(n,i),t}function od(t,e,n){return t=ki(t,e,n),Array.isArray(t)?t:Vr}function pa(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function R_(t){return Ac(t,!0)}function C_(t){t=yi(t);for(let e=0;e<t.length;e++){let n=t[e]=yi(t[e]);Array.isArray(n[1])&&(n[1]=Aa(n[1]))}return bo(t)}function Oo(t,e,n,i){As(t),tn(t=t.B,0|t[Ue],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Xr(t,e,n){if(2&e)throw Error();var i=Ra(e),r=od(t,n,i),s=r===Vr?7:0|r[Ue],a=Qf(s,e);return(2&a||pa(a)||16&a)&&(a===s||pa(a)||nn(r,a),r=yi(r),s=0,a=us(a,e),tn(t,e,n,r,i)),(a&=-13)!==s&&nn(r,a),r}function P_(t,e){return cd(ld(t=t.B),t,void 0,e)}function ld(t){if(Ta)return t[Xa]??(t[Xa]=new Map);if(Xa in t)return t[Xa];var e=new Map;return Object.defineProperty(t,Xa,{value:e}),e}function L_(t,e,n,i,r){var s=ld(t),a=cd(s,t,e,n,r);return a!==i&&(a&&(e=tn(t,e,a,void 0,r)),s.set(n,i)),e}function cd(t,e,n,i,r){var s=t.get(i);if(s!=null)return s;s=0;for(let a=0;a<i.length;a++){let o=i[a];ki(e,o,r)!=null&&(s!==0&&(n=tn(e,n,s,void 0,r)),s=o)}return t.set(i,s),s}function ud(t,e,n){var i=0|t[Ue],r=Ra(i),s=ki(t,n,r);if(da(s)){if(!Dn(s))return La(s),s.B;var a=s.B}else Array.isArray(s)&&(a=s,2&i&&Aa(a));if(a){let o=0|a[Ue];2&o&&(a=Pa(a,o))}return(a=cs(a,e))!==s&&tn(t,i,n,a,r),a}function cw(t,e,n,i,r){var s=!1;if(i=(function(a,o,l,c){return ki(a,o,l,c)})(t,i,r,a=>{var o=id(a,n,!1,e);return s=o!==a&&o!=null,o}),i!=null)return s&&!Dn(i)&&Wr(t,e),i}function Et(t,e,n,i){var r=t.B,s=0|r[Ue];if((e=cw(r,s,e,n,i))==null)return e;if(!Dn(t,s=0|r[Ue])){let a=sd(e);a!==e&&(La(t)&&(s=0|(r=t.B)[Ue]),Wr(r,s=tn(r,s,n,e=a,i)))}return e}function N_(t,e,n,i,r,s,a,o){s=s&&s!==4?s!==1&&(t?Dn(t,n):2&n)?1:s:4,a=!!a||s===3;var l=!!o&&!(t?Dn(t,n):2&n);(s===2||l)&&t&&La(t)&&(n=0|(e=t.B)[Ue]);var c=(t=od(e,r))===Vr?7:0|t[Ue],u=Qf(c,n);if(o=!(4&u)){var h=t,f=n;let d=!!(2&u);d&&(f|=2);let p=!d,v=!0,g=0,m=0;for(;g<h.length;g++){let y=id(h[g],i,!1,f);if(y instanceof i){if(!d){let w=Dn(y);p&&=!w,v&&=w}h[m++]=y}}m<g&&(h.length=m),u|=4,u=v?-4097&u:4096|u,u=p?8|u:-9&u}if(u!==c&&(nn(t,u),2&u&&Object.freeze(t)),l&&!(8&u||!t.length&&(s===1||s===4&&(2&u||!(16&u)&&32&n)))){for(pa(u)&&(t=yi(t),u=us(u,n),n=tn(e,n,r,t)),i=t,l=u,c=0;c<i.length;c++)(h=i[c])!==(u=sd(h))&&(i[c]=u);l|=8,nn(t,u=l=i.length?4096|l:-4097&l)}return A_(t,u,e,n,r,s,o,a)}function Rs(t,e,n){var i=t.B;return N_(t,i,0|i[Ue],e,n,void 0,!1,!0)}function I_(t){return t==null&&(t=void 0),t}function He(t,e,n,i,r){return et(t,n,i=I_(i),r),i&&!Dn(i)&&Wr(t.B),t}function Mi(t,e,n,i){e:{var r=i=I_(i);As(t);let s=t.B,a=0|s[Ue];if(r==null){let o=ld(s);if(cd(o,s,a,n)!==e)break e;o.set(n,0)}else a=L_(s,a,n,e);tn(s,a,e,r)}return i&&!Dn(i)&&Wr(t.B),t}function Wh(t,e,n){As(t);var i=t.B,r=0|i[Ue];if(n==null)tn(i,r,e);else{var s=n===Vr?7:0|n[Ue],a=s,o=pa(s),l=o||Object.isFrozen(n),c=!0,u=!0;for(let f=0;f<n.length;f++){var h=n[f];o||(h=Dn(h),c&&=!h,u&&=h)}o||(s=c?13:5,s=u?-4097&s:4096|s),l&&s===a||(n=yi(n),a=0,s=us(s,r)),s!==a&&nn(n,s),r=tn(i,r,e,n),2&s||!(4096&s||16&s)||Wr(i,r)}return t}function us(t,e){return-273&(2&e?2|t:-3&t)}function To(t,e,n,i){As(t);var r=t.B;t=N_(t,r,0|r[Ue],n,e,2,!0),i=i??new n,t.push(i),e=n=t===Vr?7:0|t[Ue],(i=Dn(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&nn(t,n),i||Wr(r)}function ci(t,e,n){return Ts(kt(t,e,n))}function Ln(t,e){return kt(t,e,void 0,Zn)??0}function Xh(t,e,n,i){return Et(t,e,n=P_(t,i)===n?n:-1,void 0)}function $h(t,e){Oo(t,3,e==null?e:tc(e),!1)}function zi(t,e,n){if(n!=null){if(typeof n!="number"||!Uo(n))throw Eo("int32");n|=0}et(t,e,n)}function Uu(t,e,n){return et(t,e,n==null?n:g_(n))}function zl(t,e,n){return et(t,e,n==null?n:(function(i){if(!Ca(i))throw Eo("uint64");switch(typeof i){case"string":var r=Br(Number(i));return Ei(r)&&r>=0?i=Kt(r):((r=i.indexOf("."))!==-1&&(i=i.substring(0,r)),i=Es()?Kt(Gh(64,BigInt(i))):Kt(__(i)?i:ws(i,vs))),i;case"bigint":return Kt(Gh(64,i));default:return i>=0&&Ei(i)||(i=(i=Br(i))>=0&&Ei(i)?String(i):bs(i,vs)),Kt(i)}})(n))}function Ve(t,e,n){et(t,e,n==null?n:p_(n))}function Ks(t,e,n){Oo(t,e,n==null?n:p_(n),0)}function Jn(t,e,n){Oo(t,e,ir(n),"")}function sc(t,e,n){{As(t);let a=t.B,o=0|a[Ue];if(n==null)tn(a,o,e);else{var i=t=n===Vr?7:0|n[Ue],r=pa(t),s=r||Object.isFrozen(n);for(r||(t=0),s||(n=yi(n),i=0,t=us(t,o),s=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,r=0;r<n.length;r++){let l=n[r],c=M_(l);Object.is(l,c)||(s&&(n=yi(n),i=0,t=us(t,o),s=!1),n[r]=c)}t!==i&&(s&&(n=yi(n),t=us(t,o)),nn(n,t)),tn(a,o,e,n)}}}function Ic(t,e,n){As(t),rs(t,e,vn,2,!0).push(M_(n))}var Ws=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};function Dc(t,e){if(typeof t=="string")return new Ws(n_(t),e);if(Array.isArray(t))return new Ws(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new Ws(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new Ws(t,!1);if(t.constructor===Di)return e=Jf(t)||new Uint8Array(0),new Ws(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new Ws(t,!1);throw Error()}function hd(t,e){var n=0,i=0,r=0,s=t.i,a=t.h;do{var o=s[a++];n|=(127&o)<<r,r+=7}while(r<32&&128&o);if(r>32)for(i|=(127&o)>>4,r=3;r<32&&128&o;r+=7)i|=(127&(o=s[a++]))<<r;if(hs(t,a),!(128&o))return e(n>>>0,i>>>0);throw Error()}function fd(t){for(var e=0,n=t.h,i=n+10,r=t.i;n<i;){let s=r[n++];if(e|=s,!(128&s))return hs(t,n),!!(127&e)}throw Error()}function dr(t){var e=t.i,n=t.h,i=e[n++],r=127&i;if(128&i&&(r|=(127&(i=e[n++]))<<7,128&i&&(r|=(127&(i=e[n++]))<<14,128&i&&(r|=(127&(i=e[n++]))<<21,128&i&&(r|=(i=e[n++])<<28,128&i&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++]&&128&e[n++])))))throw Error();return hs(t,n),r}function Gi(t){return dr(t)>>>0}function ac(t){return hd(t,d_)}function qh(t){var e=t.i,n=t.h,i=e[n+0],r=e[n+1],s=e[n+2];return e=e[n+3],hs(t,t.h+4),(i|r<<8|s<<16|e<<24)>>>0}function oc(t){var e=qh(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function uw(t){return dr(t)}function hs(t,e){if(t.h=e,e>t.l)throw Error()}function D_(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.l)throw Error();return t.h=e,n}function F_(t,e){if(e==0)return gs();var n=D_(t,e);return t.ga&&t.u?n=t.i.subarray(n,n+e):(t=t.i,n=n===(e=n+e)?new Uint8Array(0):Wb?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?gs():new Di(n,ha)}var hw=class{constructor(t,e,n,i){this.i=null,this.u=!1,this.h=this.l=this.o=0,this.init(t,e,n,i)}init(t,e,n,{ga:i=!1,la:r=!1}={}){this.ga=i,this.la=r,t&&(t=Dc(t,this.la),this.i=t.buffer,this.u=t.h,this.o=e||0,this.l=n!==void 0?this.o+n:this.i.length,this.h=this.o)}clear(){this.i=null,this.u=!1,this.h=this.l=this.o=0,this.ga=!1}},zm=[],ma=0;function U_(t,e,n,i){if(lc.length){let r=lc.pop();return r.A(i),r.h.init(t,e,n,i),r}return new fw(t,e,n,i)}function O_(t){t.h.clear(),t.l=-1,t.i=-1,lc.length<100&&lc.push(t)}function B_(t){var e=t.h;if(e.h==e.l)return!1;t.o=t.h.h;var n=Gi(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.l=e,t.i=n,!0}function Gl(t){try{switch(t.i){case 0:t.i!=0?Gl(t):fd(t.h);break;case 1:var e=t.h;hs(e,e.h+8);break;case 2:if(t.i!=2)Gl(t);else{var n=Gi(t.h),i=t.h;hs(i,i.h+n)}break;case 5:var r=t.h;hs(r,r.h+4);break;case 3:k_();let s=t.l;try{for(;;){if(!B_(t))throw Error();if(t.i==4){if(t.l!=s)throw Error();break}Gl(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{ma>0&&ma--}break;default:throw Error()}}catch(s){throw s instanceof RangeError?new SyntaxError:s}}function k_(){if(ma>=100)throw new SyntaxError;ma++}function Bo(t,e,n){var i=t.h.l,r=Gi(t.h),s=(r=t.h.h+r)-i;if(s<=0&&(t.h.l=r,n(e,t,void 0,void 0,void 0),s=r-t.h.h),s)throw Error();return t.h.h=r,t.h.l=i,e}function dd(t){var e=Gi(t.h),n=D_(t=t.h,e);if(t=t.i,Tb){var i,r=t;(i=Lu)||(i=Lu=new TextDecoder("utf-8",{fatal:!0})),e=n+e,r=n===0&&e===r.length?r:r.subarray(n,e);try{var s=i.decode(r)}catch(o){if(bl===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),bl=!0}catch{bl=!1}}throw!bl&&(Lu=void 0),o}}else{e=(s=n)+e,n=[];let o,l=null;for(;s<e;){var a=t[s++];a<128?n.push(a):a<224?s>=e?ts():(o=t[s++],a<194||(192&o)!=128?(s--,ts()):n.push((31&a)<<6|63&o)):a<240?s>=e-1?ts():(o=t[s++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[s++]))!=128?(s--,ts()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?s>=e-2?ts():(o=t[s++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=t[s++]))!=128||(192&(r=t[s++]))!=128?(s--,ts()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&r,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):ts(),n.length>=8192&&(l=wm(l,n),n.length=0)}s=wm(l,n)}return s}function pd(t){var e=Gi(t.h);return F_(t.h,e)}function ko(t,e,n){var i=Gi(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}var fw=class{constructor(t,e,n,i){if(zm.length){let r=zm.pop();r.init(t,e,n,i),t=r}else t=new hw(t,e,n,i);this.h=t,this.o=this.h.h,this.i=this.l=-1,this.A(i)}A({qa:t=!1}={}){this.qa=t}},lc=[];function dw(t,e){return new cc(t,e)}function pw(t,e){return new uc(t,e)}function mw(t){return new cc(4294967295&t,Math.floor(t/4294967296))}var gw,cc=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function _w(t){return new uc(4294967295&t,Math.floor(t/4294967296))}var vw,Gm,Hm,Vm,Ou,Wm,$a,wl,uc=class{constructor(t,e){this.i=t>>>0,this.h=e>>>0}};function z_(t,e,n){return typeof BigInt64Array<"u"?($a||($a=new BigInt64Array(1),wl=new Uint32Array($a.buffer),$a[0]=BigInt(1),Wm=wl[0]===1),$a[0]=t,new e(wl[t=Wm?0:1],wl[1-t])):(Ou||(Gm=BigInt(Number.MIN_SAFE_INTEGER),Hm=BigInt(Number.MAX_SAFE_INTEGER),Vm=BigInt(4294967295),Ou=BigInt(32)),t>=Gm&&t<=Hm?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&Vm),Number(t>>Ou))))}function kr(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function Ao(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function Na(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function zo(t,e){if(e>=0)Na(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}var xw=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};function G_(t,e){kr(this,t,e)}function Sw(t,e){var n=e>>31;kr(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function ga(t,e){e.length!==0&&(t.l.push(e),t.i+=e.length)}function Un(t,e,n){Na(t.h,8*e+n)}function md(t,e){return Un(t,e,2),e=t.h.end(),ga(t,e),e.push(t.i),e}function gd(t,e){var n=e.pop();for(n=t.i+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.i++;e.push(n),t.i++}function H_(t,e,n){if(n!=null)switch(Un(t,e,0),typeof n){case"number":bs(n,G_,t.h);break;case"bigint":e=z_(n,uc,_w),kr(t.h,e.i,e.h);break;default:e=n?/^-?\d+$/.test(n)?ws(n,pw):null:vw||=new uc(0,0),kr(t.h,e.i,e.h)}}function Go(t,e,n){Un(t,e,2),Na(t.h,n.length),ga(t,t.h.end()),ga(t,n)}function hc(t,e,n,i){n!=null&&(e=md(t,e),i(n,t),gd(t,e))}var Mw=class{constructor(){this.l=[],this.i=0,this.h=new xw}};function hi(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}var _d=hi(),V_=hi(),vd=hi(),Fc=hi(),xd=hi(),Uc=hi(),yw=hi(),Ew=hi(),Oc=hi(),bw=hi(),Bc=hi(),Sd=hi();function Vi(t,e,n){var i=t.B;Fi&&Fi in i&&(i=i[Fi])&&delete i[e.h],e.i?e.u(t,e.i,e.h,n,e.l):e.u(t,e.h,n,e.l)}var Te=class{constructor(t,e){this.B=E_(t,e,void 0,2048)}toJSON(){return y_(this)}u(){var t=mT,e=this.B,n=t.h,i=Fi;return Ta&&i&&e[i]?.[n]!=null&&fa(Fb,3),t.i?t.o(this,t.i,t.h,t.l):t.o(this,t.h,t.defaultValue,t.l)}clone(){var t=this.B,e=0|t[Ue];return ad(this,t,e)?rd(this,t,!0):new this.constructor(Pa(t,e,!1))}};Te.prototype[s_]=l_,Te.prototype.toString=function(){return this.B.toString()};var Ia=class{constructor(t,e,n){this.h=t,this.i=e,t=_d,this.l=!!t&&n===t||!1}};function kc(t,e){return new Ia(t,e,_d)}function W_(t,e,n,i,r){hc(t,n,Y_(e,i),r)}var X_,$_,ww=kc(function(t,e,n,i,r){return t.i===2&&(Bo(t,ud(e,i,n),r),!0)},W_),Tw=kc(function(t,e,n,i,r){return t.i===2&&(Bo(t,ud(e,i,n),r),!0)},W_),zc=Symbol(),Gc=Symbol(),Yh=Symbol(),Xm=Symbol(),$m=Symbol();function Cs(t,e,n,i){var r=i[t];if(r)return r;(r={}).Da=i,r.da=(function(h){switch(typeof h){case"boolean":return rw||=[0,void 0,!0];case"number":return h>0?void 0:h===0?sw||=[0,void 0]:[-h,void 0];case"string":return[0,h];case"object":return h}})(i[0]);var s=i[1],a=1;s&&s.constructor===Object&&(r.extensions=s,typeof(s=i[++a])=="function"&&s.length>0&&(r.va=!0,X_??=s,$_??=i[a+1],s=i[a+=2]));for(var o={};s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var l=0;l<s.length;l++)o[s[l]]=s;s=i[++a]}for(l=1;s!==void 0;){let h;typeof s=="number"&&(l+=s,s=i[++a]);var c=void 0;if(s instanceof Ia?h=s:(h=ww,a--),h?.l){s=i[++a],c=i;var u=a;typeof s=="function"&&(s=s(),c[u]=s),c=s}for(u=l+1,typeof(s=i[++a])=="number"&&s<0&&(u-=s,s=i[++a]);l<u;l++){let f=o[l];c?n(r,l,h,c,f):e(r,l,h,f)}}return i[t]=r}function q_(t){return Array.isArray(t)?t[0]instanceof Ia?t:[Tw,t]:[t,void 0]}function Y_(t,e){return t instanceof Te?t.B:Array.isArray(t)?cs(t,e):void 0}function Md(t,e,n,i){var r=n.h;t[e]=i?(s,a,o)=>r(s,a,o,i):r}function yd(t,e,n,i,r){var s,a,o=n.h;t[e]=(l,c,u)=>o(l,c,u,a||=Cs(Gc,Md,yd,i).da,s||=Ed(i),r)}function Ed(t){var e=t[Yh];if(e!=null)return e;var n=Cs(Gc,Md,yd,t);return e=n.va?(i,r)=>X_(i,r,n):(i,r)=>{e:{k_();try{for(;B_(r)&&r.i!=4;){let f=r.l,d=n[f];if(d==null){let p=n.extensions;if(p){let v=p[f];if(v){let g=Rw(v);g!=null&&(d=n[f]=g)}}}if(d==null||!d(r,i,f)){var s=r;let p=s.o;if(Gl(s),s.qa)var a=void 0;else{let v=s.h.h-p;s.h.h=p,a=F_(s.h,v)}s=void 0;var o=i,l=f,c=a;c&&((s=o[Fi]??(o[Fi]=new Vh))[l]??(s[l]=[])).push(c)}}let h=Lc(i);h&&(h.h=n.Da[$m]);var u=!0;break e}catch(h){throw h instanceof RangeError?new SyntaxError:h}finally{ma>0&&ma--}u=void 0}return u},t[Yh]=e,t[$m]=Aw.bind(t),e}function Aw(t,e,n,i){var r=this[Gc],s=this[Yh],a=cs(void 0,r.da),o=Lc(t);if(o){var l=!1,c=r.extensions;if(c){if(r=(u,h,f)=>{if(f.length!==0)if(c[h])for(let d of f){u=U_(d);try{l=!0,s(a,u)}finally{O_(u)}}else i?.(t,h,f)},e==null)rc(o,r);else if(o!=null){let u=o[e];u&&r(o,e,u)}if(l){let u=0|t[Ue];if(2&u&&2048&u&&!n?.kb)throw Error();let h=Ra(u),f=(d,p)=>{if(ki(t,d,h)!=null){if(n?.jb===1)return;throw Error()}p!=null&&(u=tn(t,u,d,p,h)),delete o[d]};e==null?c_(a,0|a[Ue],(d,p)=>{f(d,p)}):f(e,ki(a,e,h))}}}}function Rw(t){var e=(t=q_(t))[0].h;if(t=t[1]){let n=Ed(t),i=Cs(Gc,Md,yd,t).da;return(r,s,a)=>e(r,s,a,i,n)}return e}function Hc(t,e,n){t[e]=n.i}function Vc(t,e,n,i){var r,s,a=n.i;t[e]=(o,l,c)=>a(o,l,c,s||=Cs(zc,Hc,Vc,i).da,r||=K_(i))}function K_(t){var e=t[Xm];if(!e){let n=Cs(zc,Hc,Vc,t);e=(i,r)=>Z_(i,r,n),t[Xm]=e}return e}function Z_(t,e,n){c_(t,0|t[Ue],(i,r)=>{if(r!=null){var s=(function(a,o){var l=a[o];if(l)return l;if((l=a.extensions)&&(l=l[o])){var c=(l=q_(l))[0].i;if(l=l[1]){let u=K_(l),h=Cs(zc,Hc,Vc,l).da;l=a.va?$_(h,u):(f,d,p)=>c(f,d,p,h,u)}else l=c;return a[o]=l}})(n,i);s?s(e,r,i):i<500||fa(kh,3)}}),(t=Lc(t))&&rc(t,(i,r,s)=>{for(ga(e,e.h.end()),i=0;i<s.length;i++)ga(e,Jf(s[i])||new Uint8Array(0))})}var Cw=Kt(0);function mr(t,e,n){if(Array.isArray(e)){var i=0|e[Ue];if(4&i)return e;for(var r=0,s=0;r<e.length;r++){let a=t(e[r]);a!=null&&(e[s++]=a)}return s<r&&(e.length=s),t=1|i,n&&(t=-1537&t|4),t!==i&&nn(e,t),n&&2&t&&Object.freeze(e),e}}var J_=(t,e)=>{var n=new Mw;Z_(t.B,n,Cs(zc,Hc,Vc,e)),ga(n,n.h.end()),t=new Uint8Array(n.i);var i=(e=n.l).length,r=0;for(let s=0;s<i;s++){let a=e[s];t.set(a,r),r+=a.length}return n.l=[t],t};function Jt(t,e,n){return new Ia(t,e,n)}function gr(t,e,n){return new Ia(t,e,n)}function un(t,e,n){tn(t,0|t[Ue],e,n,Ra(0|t[Ue]))}var Pw=kc(function(t,e,n,i,r){if(t.i!==2)return!1;if(t=yi(t=Bo(t,cs([void 0,void 0],i),r)),r=Ra(i=0|e[Ue]),2&i)throw Error();var s=ki(e,n,r);if(s instanceof fr)2&s.N?((s=s.fa()).push(t),tn(e,i,n,s,r)):s.eb(t);else if(Array.isArray(s)){var a=0|s[Ue];8192&a||nn(s,a|=8192),2&a&&tn(e,i,n,s=C_(s),r),s.push(t)}else tn(e,i,n,bo([t]),r);return!0},function(t,e,n,i,r){if(e instanceof fr)e.forEach((s,a)=>{hc(t,n,cs([a,s],i),r)});else if(Array.isArray(e)){for(let s=0;s<e.length;s++){let a=e[s];Array.isArray(a)&&hc(t,n,cs(a,i),r)}bo(e)}});function Q_(t,e,n){(e=Zn(e))!=null&&(Un(t,n,5),Ao(t.h,jf(e)))}function bd(t,e,n){(e=nd(e))!=null&&H_(t,n,e)}function j_(t,e,n){(e=Ts(e))!=null&&e!=null&&(Un(t,n,0),zo(t.h,e))}function ev(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(Un(t,n,0),t.h.h.push(e?1:0))}function tv(t,e,n){(e=vn(e))!=null&&Go(t,n,Qg(e))}function nv(t,e,n,i,r){hc(t,n,Y_(e,i),r)}function wd(t,e,n){(e=S_(e))!=null&&Go(t,n,Dc(e,!0).buffer)}function iv(t,e,n){(e=m_(e))!=null&&e!=null&&(Un(t,n,0),Na(t.h,e))}function rv(t,e,n){(e=Ts(e))!=null&&(e=parseInt(e,10),Un(t,n,0),zo(t.h,e))}function sv(t,e,n){return(t.i===5||t.i===2)&&(e=Xr(e,0|e[Ue],n),t.i==2?ko(t,oc,e):e.push(oc(t.h)),!0)}function av(t,e,n){return t.i===0&&(un(e,n,ac(t.h)),!0)}function ov(t,e,n){return(t.i===0||t.i===2)&&(e=Xr(e,0|e[Ue],n),t.i==2?ko(t,dr,e):e.push(dr(t.h)),!0)}function lv(t,e,n){return t.i===2&&(un(e,n,(t=pd(t))===gs()?void 0:t),!0)}var qm=Jt(function(t,e,n){if(t.i!==1)return!1;var i=t.h;t=qh(i);var r=qh(i);i=2*(r>>31)+1;var s=r>>>20&2047;return t=4294967296*(1048575&r)+t,un(e,n,s==2047?t?NaN:i*(1/0):s==0?5e-324*i*t:i*Math.pow(2,s-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=Zn(e))!=null&&(Un(t,n,1),t=t.h,(n=h_||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),Ao(t,e),Ao(t,n))},bw),$t=Jt(function(t,e,n){return t.i===5&&(un(e,n,oc(t.h)),!0)},Q_,Oc),Lw=gr(sv,function(t,e,n){if((e=mr(Zn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Un(i,r,5),Ao(i.h,jf(s)))}},Oc),Td=gr(sv,function(t,e,n){if((e=mr(Zn,e,!0))!=null&&e.length)for(Un(t,n,2),Na(t.h,4*e.length),n=0;n<e.length;n++)Ao(t.h,jf(e[n]))},Oc),cv=Jt(function(t,e,n){return t.i===5&&(un(e,n,(t=oc(t.h))===0?void 0:t),!0)},Q_,Oc),qa=Jt(function(t,e,n){return av(t,e,n)},bd,Uc),Ft=Jt(function(t,e,n){return av(t,e,n)},bd,Uc),Nw=gr(function(t,e,n){return t.i!==0&&t.i!==2?t=!1:(e=Xr(e,0|e[Ue],n),t.i==2?ko(t,ac,e):e.push(ac(t.h)),t=!0),t},function(t,e,n){if((e=mr(nd,e,!1))!=null)for(let i=0;i<e.length;i++)H_(t,n,e[i])},Uc),Hl=Jt(function(t,e,n){return t.i!==0?e=!1:(un(e,n,(t=ac(t.h))===Cw?void 0:t),e=!0),e},bd,Uc),fc=Jt(function(t,e,n){return t.i!==0?t=!1:(un(e,n,hd(t.h,Xb)),t=!0),t},function(t,e,n){if((e=Kb(e))!=null&&e!=null)switch(Un(t,n,0),typeof e){case"number":bs(e,G_,t.h);break;case"bigint":n=z_(e,cc,mw),kr(t.h,n.i,n.h);break;default:n=e?/^\d+$/.test(e)?ws(e,dw):null:gw||=new cc(0,0),kr(t.h,n.i,n.h)}},yw),st=Jt(function(t,e,n){return t.i===0&&(un(e,n,dr(t.h)),!0)},j_,Fc),Ym=gr(ov,function(t,e,n){if((e=mr(Ts,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Un(i,r,0),zo(i.h,s))}},Fc),Da=gr(ov,function(t,e,n){if((e=mr(Ts,e,!0))!=null&&e.length){n=md(t,n);for(let i=0;i<e.length;i++)zo(t.h,e[i]);gd(t,n)}},Fc),ss=Jt(function(t,e,n){return t.i===0&&(un(e,n,(t=dr(t.h))===0?void 0:t),!0)},j_,Fc),$e=Jt(function(t,e,n){return t.i===0&&(un(e,n,fd(t.h)),!0)},ev,V_),Fr=Jt(function(t,e,n){return t.i===0&&(un(e,n,(t=fd(t.h))===!1?void 0:t),!0)},ev,V_),sn=gr(function(t,e,n){return t.i===2&&(t=dd(t),Xr(e,0|e[Ue],n).push(t),!0)},function(t,e,n){if((e=mr(vn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&Go(i,r,Qg(s))}},vd),Qi=Jt(function(t,e,n){return t.i===2&&(un(e,n,(t=dd(t))===""?void 0:t),!0)},tv,vd),he=Jt(function(t,e,n){return t.i===2&&(un(e,n,dd(t)),!0)},tv,vd),Dt=(function(t,e,n=_d){return new Ia(t,e,n)})(function(t,e,n,i,r){return t.i===2&&(i=cs(void 0,i),Xr(e,0|e[Ue],n).push(i),Bo(t,i,r),!0)},function(t,e,n,i,r){if(Array.isArray(e)){for(let s=0;s<e.length;s++)nv(t,e[s],n,i,r);1&(t=0|e[Ue])||nn(e,1|t)}}),mt=kc(function(t,e,n,i,r,s){if(t.i!==2)return!1;var a=0|e[Ue];return L_(e,a,s,n,Ra(a)),Bo(t,e=ud(e,i,n),r),!0},nv),ea=Jt(function(t,e,n){return t.i===2&&(un(e,n,pd(t)),!0)},wd,Bc),uv=gr(function(t,e,n){return t.i===2&&(t=pd(t),Xr(e,0|e[Ue],n).push(t),!0)},function(t,e,n){if((e=mr(S_,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&Go(i,r,Dc(s,!0).buffer)}},Bc),hv=Jt(function(t,e,n){return t.i===0&&(un(e,n,Gi(t.h)),!0)},iv,xd),Iw=gr(function(t,e,n){return(t.i===0||t.i===2)&&(e=Xr(e,0|e[Ue],n),t.i==2?ko(t,Gi,e):e.push(Gi(t.h)),!0)},function(t,e,n){if((e=mr(m_,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,r=n,s=e[a];s!=null&&(Un(i,r,0),Na(i.h,s))}},xd),Dw=Jt(function(t,e,n){return t.i===0&&(un(e,n,(t=Gi(t.h))===0?void 0:t),!0)},iv,xd),De=Jt(function(t,e,n){return t.i===0&&(un(e,n,dr(t.h)),!0)},rv,Sd),Vl=Jt(function(t,e,n){return t.i===0&&(un(e,n,(t=dr(t.h))===0?void 0:t),!0)},rv,Sd),Fw=Jt(function(t,e,n){return t.i!==0?t=!1:(un(e,n,(function(i){return hd(i,(r,s)=>{var a=-(1&r);return d_(r=(r>>>1|s<<31)^a,s>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=nd(e))!=null&&e!=null)switch(Un(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),kr(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),kr(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:ws(e,Sw,t.h)}},Ew);class Uw{constructor(e,n){var i=jn;this.h=e,this.i=n,this.o=Et,this.u=He,this.defaultValue=void 0,this.l=i.hb!=null?u_:void 0}register(){Tc(this)}}function Wi(t,e){return new Uw(t,e)}function $r(t,e){return(n,i)=>{e:{let s={la:!0};i&&Object.assign(s,i),n=U_(n,void 0,void 0,s);try{let a=new t,o=a.B;Ed(e)(o,n);var r=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{O_(n)}r=void 0}return r}}function Ad(t){return e=>J_(e,t)}function Ho(t){return function(){return J_(this,t)}}var Ow=[0,ea,uv,$e,he],Bw=[0,Qi,[0,Vl,[0,Hl,ss],Vl,-1,[0,De],Vl,-1],Jt(lv,wd,Bc)],Bu,Km=class extends Te{constructor(t){super(t)}},Zm=[0,Qi,Jt(lv,function(t,e,n){if(e!=null){if(e instanceof Te){let i=e.lb;return void(i?(e=i(e),e!=null&&Go(t,n,Dc(e,!0).buffer)):fa(kh,3))}if(Array.isArray(e))return void fa(kh,3)}wd(t,e,n)},Bc)],kw=[0,1,[0,12,st,10,$e],[0,7,[0,st,-1]]],Jm=globalThis.trustedTypes,zw=class{constructor(t){this.h=t}toString(){return this.h+""}};function Qm(t){var e;return Bu===void 0&&(Bu=(function(){var n=null;if(!Jm)return n;try{let i=r=>r;n=Jm.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=Bu)?e.createScriptURL(t):t,new zw(t)}function Ya(t,...e){if(e.length===0)return Qm(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return Qm(n)}var fv=[0,st,De,$e,-1,Da,De,-1,$e,-1],dv=[0,De,-1,$e],pv=class extends Te{constructor(t){super(t)}},mv=[0,$e,he,$e,De,-1,gr(function(t,e,n){return(t.i===0||t.i===2)&&(e=Xr(e,0|e[Ue],n),t.i==2?ko(t,uw,e):e.push(dr(t.h)),!0)},function(t,e,n){if((e=mr(Ts,e,!0))!=null&&e.length){n=md(t,n);for(let i=0;i<e.length;i++)zo(t.h,e[i]);gd(t,n)}},Sd),he,-1,[0,$e,-1],De,$e,-1,dv],Gw=class extends Te{constructor(t){super(t)}},Hw=class extends Te{constructor(t){super(t)}},gv=class extends Te{constructor(t){super(t)}h(){return w_(this,9)}},_v=[0,3,$e,-1,2,[0,[2],st,mt,[0,hv]],[0,De,$e,De,$e,De,4,[0,$e,he,-1,$e,st,-1,$e],De,$e,-4,De,sn,$e,sn,$e,-1,st,$e,-3,[0,$e,st],[0,he,st,-1],[0,$e],[0,$e,-1],[0,$e,st,-1]],[0,[3,4],he,-1,mt,[0,st],mt,[0,De,-2]],[0],he,$e],vv=[0,he,-2],jm=class extends Te{constructor(t){super(t)}},xv=[0],Vw=class extends Te{constructor(t){super(t)}},Sv=[0,st,$e,1,$e,-4],jn=class extends Te{constructor(t){super(t,2)}},on={};on[336783863]=[0,he,$e,-1,st,[0,[1,2,3,4,5,6,7,8,9],mt,xv,mt,mv,mt,vv,mt,Sv,mt,fv,mt,[0,he,-2],mt,[0,he,De],mt,_v,mt,dv],[0,he],$e,[0,[1,3],[2,4],mt,[0,Da],-1,mt,[0,sn],-1,Dt,[0,he,-1]],he];var e0=[0,Hl,-1,Fr,-3,Hl,Da,Qi,ss,Hl,-1,Fr,ss,Fr,-2,Qi];function zt(t,e){Ic(t,3,e)}function gt(t,e){Ic(t,4,e)}var Vn=class extends Te{constructor(t){super(t,500)}A(t){return He(this,0,7,t)}},oo=[-1,{}],t0=[0,he,1,oo],n0=[0,he,sn,oo];function fi(t,e){To(t,1,Vn,e)}function Vt(t,e){Ic(t,10,e)}function wt(t,e){Ic(t,15,e)}var ei=class extends Te{constructor(t){super(t,500)}A(t){return He(this,0,1001,t)}},Mv=[-500,Dt,[-500,Qi,-1,sn,-3,[-2,on,$e],Dt,Zm,ss,-1,t0,n0,Dt,[0,Qi,Fr],Qi,e0,ss,sn,987,sn],4,Dt,[-500,he,-1,[-1,{}],998,he],Dt,[-500,he,sn,-1,[-2,{},$e],997,sn,-1],ss,Dt,[-500,he,sn,oo,998,sn],sn,ss,t0,n0,Dt,[0,Qi,-1,oo],sn,-2,e0,Qi,-1,Fr,[0,Fr,Dw],978,oo,Dt,Zm];ei.prototype.h=Ho(Mv);var Ww=$r(ei,Mv),Xw=class extends Te{constructor(t){super(t)}},yv=class extends Te{constructor(t){super(t)}h(){return Rs(this,Xw,1)}},Ev=[0,Dt,[0,st,$t,he,-1]],Wc=$r(yv,Ev),$w=class extends Te{constructor(t){super(t)}},qw=class extends Te{constructor(t){super(t)}},ku=class extends Te{constructor(t){super(t)}l(){return Et(this,$w,2)}h(){return Rs(this,qw,5)}},bv=$r(class extends Te{constructor(t){super(t)}},[0,sn,Da,Td,[0,De,[0,st,-3],[0,$t,-3],[0,st,-1,[0,Dt,[0,st,-2]]],Dt,[0,$t,-1,he,$t]],he,-1,Ft,Dt,[0,st,$t],sn,Ft]),Yw=class extends Te{constructor(t){super(t)}},ta=$r(class extends Te{constructor(t){super(t)}},[0,Dt,[0,$t,-4]]),Kw=class extends Te{constructor(t){super(t)}},Vo=$r(class extends Te{constructor(t){super(t)}},[0,Dt,[0,$t,-4]]),Zw=class extends Te{constructor(t){super(t)}},Jw=[0,st,-1,Td,De],wv=class extends Te{constructor(t){super(t)}};wv.prototype.h=Ho([0,$t,-4,Ft]);var Qw=class extends Te{constructor(t){super(t)}},jw=$r(class extends Te{constructor(t){super(t)}},[0,Dt,[0,1,st,he,Ev],Ft]),eT=class extends Te{constructor(t){super(t)}},tT=class extends Te{constructor(t){super(t)}h(){var t=kt(this,1,void 0,R_);return t??gs()}},nT=class extends Te{constructor(t){super(t)}},Wl=[1,2],iT=$r(class extends Te{constructor(t){super(t)}},[0,Dt,[0,Wl,mt,[0,Td],mt,[0,ea],st,he],Ft]),Rd=class extends Te{constructor(t){super(t)}},Tv=[0,he,st,$t,sn,-1],i0=class extends Te{constructor(t){super(t)}},rT=[0,$e,-1],dc=class extends Te{constructor(t){super(t)}h(){return T_(this,2,rr)}l(){return Xh(this,gv,6,rr)}},rr=[1,2,3,4,5,6],pc=class extends Te{constructor(t){super(t)}h(){return kt(this,1,void 0,R_)!=null}l(){return vn(kt(this,2))!=null}},Wt=class extends Te{constructor(t){super(t)}},Av=[0,ea,he,[0,st,Ft,-1],[0,fc,Ft]],Zt=[0,Av,$e,[0,rr,mt,Sv,mt,mv,mt,fv,mt,xv,mt,vv,mt,_v],De],sT=Ad(Zt),Xc=class extends Te{constructor(t){super(t)}},Cd=[0,Zt,$t,-1,st],aT=Wi(502141897,Xc);on[502141897]=Cd;var oT=$r(class extends Te{constructor(t){super(t)}},[0,[0,De,-1,Lw,Iw],Jw]),Rv=class extends Te{constructor(t){super(t)}},Cv=class extends Te{constructor(t){super(t)}},Kh=[0,Zt,$t,[0,Zt],$e],lT=Wi(508968150,Cv);on[508968150]=[0,Zt,Cd,Kh,$t,[0,[0,Av]]],on[508968149]=Kh;var Xs=class extends Te{constructor(t){super(t)}l(){return Et(this,Rd,2)}h(){et(this,2)}},Pv=[0,Zt,Tv];on[478825465]=Pv;var cT=class extends Te{constructor(t){super(t)}},Lv=class extends Te{constructor(t){super(t)}},Pd=class extends Te{constructor(t){super(t)}},Ld=class extends Te{constructor(t){super(t)}},Nv=class extends Te{constructor(t){super(t)}},r0=[0,Zt,[0,Zt],Pv,-1],Iv=[0,Zt,$t,st],Nd=[0,Zt,$t],Dv=[0,Zt,Iv,Nd,$t],uT=Wi(479097054,Nv);on[479097054]=[0,Zt,Dv,r0],on[463370452]=r0,on[464864288]=Iv;var hT=Wi(462713202,Ld);on[462713202]=Dv,on[474472470]=Nd;var fT=class extends Te{constructor(t){super(t)}},Fv=class extends Te{constructor(t){super(t)}},Uv=class extends Te{constructor(t){super(t)}},Ov=class extends Te{constructor(t){super(t)}},Id=[0,Zt,$t,-1,st],Zh=[0,Zt,$t,$e];Ov.prototype.h=Ho([0,Zt,Nd,[0,Zt],Cd,Kh,Id,Zh]);var Bv=class extends Te{constructor(t){super(t)}},dT=Wi(456383383,Bv);on[456383383]=[0,Zt,Tv];var kv=class extends Te{constructor(t){super(t)}},pT=Wi(476348187,kv);on[476348187]=[0,Zt,rT];var zv=class extends Te{constructor(t){super(t)}},s0=class extends Te{constructor(t){super(t)}},Gv=[0,De,-1],mT=Wi(458105876,class extends Te{constructor(t){super(t)}h(){var t=this.B,e=0|t[Ue],n=Dn(this,e);return t=(function(i,r,s,a){var o=s0;!a&&La(i)&&(s=0|(r=i.B)[Ue]);var l=ki(r,2);if(i=!1,l==null){if(a)return Om();l=[]}else if(l.constructor===fr){if(!(2&l.N)||a)return l;l=l.fa()}else Array.isArray(l)?i=!!(2&l[Ue]):l=[];if(a){if(!l.length)return Om();i||(i=!0,Aa(l))}else i&&(i=!1,bo(l),l=C_(l));return!i&&32&s&&Fo(l,32),s=tn(r,s,2,a=new fr(l,o,Zb,void 0)),i||Wr(r,s),a})(this,t,e,n),!n&&s0&&(t.Ea=!0),t}});on[458105876]=[0,Gv,Pw,[!0,Ft,[0,he,-1,sn]],[0,Da,$e,De],$e];var Dd=class extends Te{constructor(t){super(t)}},Hv=Wi(458105758,Dd);on[458105758]=[0,Zt,he,Gv];var gT=class extends Te{constructor(t){super(t)}},_T=class extends Te{constructor(t){super(t)}},vT=class extends Te{constructor(t){super(t)}},xT=Ad([0,Dt,[0,Vl,Dt,[0,cv,-1],Fr]]),zu=class extends Te{constructor(t){super(t)}},a0=[0,cv,-1,Fr],ST=class extends Te{constructor(t){super(t)}},Vv=class extends Te{constructor(t){super(t)}},Jh=[1,2];Vv.prototype.h=Ho([0,Jh,mt,a0,mt,[0,Dt,a0]]);var Wv=class extends Te{constructor(t){super(t)}},MT=Wi(443442058,Wv);on[443442058]=[0,Zt,he,st,$t,sn,-1,$e,$t],on[514774813]=Id;var Xv=class extends Te{constructor(t){super(t)}},yT=Wi(516587230,Xv);function Qh(t,e){return e=e?e.clone():new Rd,t.displayNamesLocale!==void 0?et(e,1,ir(t.displayNamesLocale)):t.displayNamesLocale===void 0&&et(e,1),t.maxResults!==void 0?zi(e,2,t.maxResults):"maxResults"in t&&et(e,2),t.scoreThreshold!==void 0?Ve(e,3,t.scoreThreshold):"scoreThreshold"in t&&et(e,3),t.categoryAllowlist!==void 0?sc(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&et(e,4),t.categoryDenylist!==void 0?sc(e,5,t.categoryDenylist):"categoryDenylist"in t&&et(e,5),e}function $v(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function Fd(t,e=-1,n=""){return{categories:t.map(i=>({index:ci(i,1)??0??-1,score:Ln(i,2)??0,categoryName:vn(kt(i,3))??""??"",displayName:vn(kt(i,4))??""??""})),headIndex:e,headName:n}}function ET(t){var e={classifications:Rs(t,Qw,1).map(n=>Fd(Et(n,yv,4)?.h()??[],ci(n,2)??0,vn(kt(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(zh(n)?n=Number(n):(n=ls(64,n),n=zh(n)?Number(n):String(n)),n):Ca(n)?typeof n=="number"?td(n):nc(n):void 0})(kt(t,2,void 0,ic))!=null&&(e.timestampMs=$v(kt(t,2,void 0,ic)??b_)),e}function qv(t){var e=rs(t,3,Zn),n=rs(t,2,Ts),i=rs(t,1,vn),r=rs(t,9,vn),s={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)s.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:r[a]??""});if((e=Et(t,ku,4)?.l())&&(s.boundingBox={originX:ci(e,1,wr)??0,originY:ci(e,2,wr)??0,width:ci(e,3,wr)??0,height:ci(e,4,wr)??0,angle:0}),Et(t,ku,4)?.h().length)for(let a of Et(t,ku,4).h())s.keypoints.push({x:kt(a,1,wr,Zn)??0,y:kt(a,2,wr,Zn)??0,score:kt(a,4,wr,Zn)??0,label:vn(kt(a,3,wr))??""});return s}function Wo(t){var e=[];for(let n of Rs(t,Kw,1))t={x:Ln(n,1)??0,y:Ln(n,2)??0,z:Ln(n,3)??0,visibility:Ln(n,4)??0},kt(n,5,void 0,Zn)!=null&&(t.presence=Ln(n,5)??0),e.push(t);return e}function na(t){var e=[];for(let n of Rs(t,Yw,1))t={x:Ln(n,1)??0,y:Ln(n,2)??0,z:Ln(n,3)??0,visibility:Ln(n,4)??0},kt(n,5,void 0,Zn)!=null&&(t.presence=Ln(n,5)??0),e.push(t);return e}function o0(t){return Array.from(t,e=>e>127?e-256:e)}function l0(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,r=0;for(let s=0;s<t.length;s++)n+=t[s]*e[s],i+=t[s]*t[s],r+=e[s]*e[s];if(i<=0||r<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*r)}function Ka(t,e,n){return n=`wasm${n?"_module":""}_internal`,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`})}on[516587230]=[0,Zt,Id,Zh,$t],on[518928384]=Zh;var qs=class{};function c0(t){return et(new jh,1,lr(t))}qs.forVisionTasks=function(t,e=!1){return Ka("vision",t??Ya``,e)},qs.forTextTasks=function(t,e=!1){return Ka("text",t??Ya``,e)},qs.forRetrievalTasks=function(t,e=!1){return Ka("retrieval",t??Ya``,e)},qs.forDecisionTasks=function(t,e=!1){return Ka("decision",t??Ya``,e)},qs.forAudioTasks=function(t,e=!1){return Ka("audio",t??Ya``,e)};var jh=class extends Te{constructor(t){super(t)}},bT=class extends Te{constructor(t){super(t)}},u0=[0,De,2,fc,-2,Ft,Dt,[0,De,Ft]],wT=class extends Te{constructor(t){super(t)}},TT=class extends Te{constructor(t){super(t)}};function ef(t,e){return et(t,1,lr(e))}function tf(t,e){return et(t,2,lr(e))}var nf=class extends Te{constructor(t){super(t)}},mc=[3,4,5,6,7],AT=class extends Te{constructor(t){super(t)}},Yv=class extends Te{constructor(t){super(t)}};Yv.prototype.h=Ho([0,[0,De,he,-3,De],[0,mc,De,-1,mt,[0,De,he,fc],mt,u0,mt,[0,1,u0],mt,[0,De],mt,[0,De,he,fc]]]);var RT=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0})(t.body)<=61440,r=this.h&&!i?new AbortController:void 0,s=r&&t.ka>0?setTimeout(()=>{r.abort()},t.ka):void 0;try{let a=await fetch(t.url,{method:t.ab,headers:{...t.Za},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.ka&&r?r.signal:null});a.ok?e?.(await a.text()):n?.(a.status)}catch(a){a?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(s)}}},CT=class extends Te{constructor(t){super(t,37)}},h0=[-4,{},kw,De,Bw],f0=[0,he,De,1,he,-1,De,1,De,1,Ft],d0=[0,De,he,-2],p0=[0,he,De],m0=[0,he,De],g0=[0,$e,-3],_0=[0,De,he,-1,Ft,st,-1,he,-5,Dt,[0,he,-4],-1,$e,[0,$e,-3],De],PT=class extends Te{constructor(t){super(t,19)}},LT=Ad([-19,{},[0,De,1,[0,he,-6,Ft,st,he,-1,Ft],1,[0,he,1,he,-5],he,-1,[0,De,he,-8],[0,he,-3],[0,he,De,he,-2],[0,he,-1,De,he,-1,De,he,-1,[0,Dt,[0,he,-1],$e,he,-5],[0,De,$e,st,-2]],Ft,[0,he,-3,Ft,st,he,-1],[0,De,he,-1],[0,he,-9],[0,he,-6,De,he,1,he,$e,De,-1,$e,he,-2,De,he,De,he,st,-1],1,[0,De],1,[0,he,-4],1,f0,[0,[1,2,3,4,5,6],mt,f0,mt,p0,mt,m0,mt,[0,De],mt,_0,mt,d0],p0,m0,_0,[0,[0,De,he,-1,Ft,st,-1,he,-4,Dt,[0,he,-4],-1,1,g0],[0,De,he,-1,Ft,st,-1,he,-4,g0]],d0,[0,he,[0,st,-3,De],De,-2,[0,st,-1],$e],4,[0,he,De,he,-1,Ft,De,he,-1,De,st,-1]],De,Dt,[-37,{},qa,he,Dt,[0,he,-1],ea,1,ea,[0,sn,-1,Ym,Nw,-1],he,[0,st,he,-1],$e,st,Ft,he,-1,Fw,Ow,qa,ea,De,Ym,Ft,-1,[0,De,-1],he,$e,he,Da,he,-1,qm,1,qm,h0,$e,[0,De,[0,$t,st,-2],[0,$t]],[0,De,Ft]],qa,uv,he,-1,qa,De,-1,[0,$e,-1,De,$e],[0,Ft,-1,he],[0,qa,$e,Ft],Ft,1,hv,1,h0]),NT=class{constructor(t){this.i=[],this.o=new RT,this.l=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.i.length===0)t?.();else{var n=this.i;this.i=[],n=(function(i){var r=new PT;return Wh(r=et(r,2,lr(1786)),3,i)})(n),n=LT(n),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",ab:"POST",ka:1e4,body:n,fb:2,Za:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.l},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.i=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}};class v0{constructor(){this.ba=this.V=this.Y=this.S=this.W=this.U=this.R=0}}function rf(t,e){var n=new Yv;n=He(n,0,1,t.C),n=He(n,0,2,e),e=et(e=new CT,6,Ac(n=n.h(),!1)),(t=t.m).error||t.i.push(e)}function x0(t,e){var n={R:e.R-t.l.R,U:e.U-t.l.U,W:e.W-t.l.W,S:e.S-t.l.S,Y:e.Y-t.l.Y,V:e.V,ba:e.ba},i=tf(ef(new nf,t.D),1);n=Kv(t,n),rf(t,i=Mi(i,4,mc,n)),t.l=e}function Kv(t,e){var n=new bT;return t=zl(t=Uu(t=et(n,1,lr(t.F)),7,e.S),5,e.V),t=zl(t,6,e.ba),e.W>0&&zl(t,4,e.Y/e.W),e.R!==0&&(n=Uu(n=c0(3),2,e.R),To(t,8,jh,n)),e.U!==0&&(e=Uu(n=c0(4),2,e.U),To(t,8,jh,e)),t}var IT=class{constructor(t,e,n){this.v=performance.now(),this.o=performance.now(),this.i=new Map,this.u=0,this.h=new v0,this.l=new v0,this.m=new NT(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":case"InteractiveSegmenterLegacy":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new AT,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=et(t,1,lr(e)),t=et(t,2,ir("")),t=et(t,3,ir("")),t=et(t,4,ir("1.3.0")),t=et(t,5,ir("")),this.C=et(t,6,lr((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}xa(){var t=new TT;t=zl(t=et(t,1,lr(this.F)),3,performance.now()-this.v),rf(this,t=Mi(tf(ef(new nf,this.D),0),3,mc,t)),this.o=performance.now()}ya(t){var e=this.i.get(t);if(e!==void 0&&(this.i.delete(t),t=performance.now()-e,++this.h.W,this.h.Y+=t,this.h.V=Math.max(this.h.V,t),this.u=Math.max(this.u,t),performance.now()>this.o+3e4)){for(let[n,i]of this.i.entries())t=n,i<e&&(this.h.S++,this.i.delete(t));e={...this.h,ba:performance.now()-this.o},this.h.V=0,this.o=performance.now(),x0(this,e)}}wa(){var t={...this.h,S:this.h.S+this.i.size,V:this.u,ba:performance.now()-this.v};x0(this,t);var e=new wT;e=He(e,0,2,t=Kv(this,t)),rf(this,e=Mi(t=tf(ef(new nf,this.D),2),5,mc,e))}close(){var t=this.m;typeof t.close=="function"?t.close():t.flush()}};function Ud(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function S0(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",r=>{i(r)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function Od(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Ge(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.j.stringToNewUTF8(e)),t.j._free(e)}function Zv(t,e,n){if(!t.j.canvas)throw Error("No OpenGL canvas configured.");if(n?t.j._bindTextureToStream(n):t.j._bindTextureToCanvas(),!(n=t.j.canvas.getContext("webgl2")||t.j.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.j.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,r]=Od(e);return!t.l||i===t.j.canvas.width&&r===t.j.canvas.height||(t.j.canvas.width=i,t.j.canvas.height=r),[i,r]}function M0(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let r=0;r<e.length;r++)i[r]=t.j.stringToNewUTF8(e[r]);e=t.j._malloc(4*i.length),t.j.HEAPU32.set(i,e>>2),n(e);for(let r of i)t.j._free(r);t.j._free(e)}function Pi(t,e,n){t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=n}function Ar(t,e,n){var i=[];t.j.simpleListeners=t.j.simpleListeners||{},t.j.simpleListeners[e]=(r,s,a)=>{s?(n(i,a),i=[]):i.push(r)}}var Jv=class{constructor(t,e){this.l=!0,this.j=t,this.h=null,this.i=0,this.o=typeof this.j._addIntToInputStream=="function",e!==void 0?this.j.canvas=e:Ud()?this.j.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.j.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.j._malloc(n);this.j.HEAPU8.set(t,i),e?this.j._changeBinaryGraph(n,i):this.j._changeTextGraph(n,i),this.j._free(i)}configureAudio(t,e,n,i,r){this.j._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ge(this,i||"input_audio",s=>{Ge(this,r=r||"audio_header",a=>{this.j._configureAudio(s,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.l=t}setAutoRenderToScreen(t){this.j._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.j.gpuOriginForWebTexturesIsBottomLeft=t}ja(t){Pi(this,"__graph_config__",e=>{t(e)}),Ge(this,"__graph_config__",e=>{this.j._getGraphConfig(e,void 0)}),delete this.j.simpleListeners.__graph_config__}attachErrorListener(t){this.j.errorListener=t}attachEmptyPacketListener(t,e){this.j.emptyPacketListeners=this.j.emptyPacketListeners||{},this.j.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,r){var s=4*t.length;this.i!==s&&(this.h&&this.j._free(this.h),this.h=this.j._malloc(s),this.i=s),this.j.HEAPF32.set(t,this.h/4),Ge(this,i,a=>{this.j._addAudioToInputStream(this.h,e,n,a,r)})}addGpuBufferToStream(t,e,n){Ge(this,e,i=>{var[r,s]=Zv(this,t,i);this.j._addBoundTextureToStream(i,r,s,n)})}addBoolToStream(t,e,n){Ge(this,e,i=>{this.j._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){Ge(this,e,i=>{this.j._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){Ge(this,e,i=>{this.j._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){Ge(this,e,i=>{this.j._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){Ge(this,e,i=>{this.j._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){Ge(this,e,i=>{Ge(this,t,r=>{this.j._addStringToInputStream(r,i,n)})})}addStringRecordToStream(t,e,n){Ge(this,e,i=>{M0(this,Object.keys(t),r=>{M0(this,Object.values(t),s=>{this.j._addFlatHashMapToInputStream(r,s,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){Ge(this,n,r=>{Ge(this,e,s=>{var a=this.j._malloc(t.length);this.j.HEAPU8.set(t,a),this.j._addProtoToInputStream(a,t.length,s,r,i),this.j._free(a)})})}addEmptyPacketToStream(t,e){Ge(this,t,n=>{this.j._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){Ge(this,e,i=>{var r=this.j._allocateBoolVector(t.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.j._addBoolVectorEntry(r,s);this.j._addBoolVectorToInputStream(r,i,n)})}addDoubleVectorToStream(t,e,n){Ge(this,e,i=>{var r=this.j._allocateDoubleVector(t.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.j._addDoubleVectorEntry(r,s);this.j._addDoubleVectorToInputStream(r,i,n)})}addFloatVectorToStream(t,e,n){Ge(this,e,i=>{var r=this.j._allocateFloatVector(t.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.j._addFloatVectorEntry(r,s);this.j._addFloatVectorToInputStream(r,i,n)})}addIntVectorToStream(t,e,n){Ge(this,e,i=>{var r=this.j._allocateIntVector(t.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.j._addIntVectorEntry(r,s);this.j._addIntVectorToInputStream(r,i,n)})}addUintVectorToStream(t,e,n){Ge(this,e,i=>{var r=this.j._allocateUintVector(t.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.j._addUintVectorEntry(r,s);this.j._addUintVectorToInputStream(r,i,n)})}addStringVectorToStream(t,e,n){Ge(this,e,i=>{var r=this.j._allocateStringVector(t.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Ge(this,s,a=>{this.j._addStringVectorEntry(r,a)});this.j._addStringVectorToInputStream(r,i,n)})}addBoolToInputSidePacket(t,e){Ge(this,e,n=>{this.j._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){Ge(this,e,n=>{this.j._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){Ge(this,e,n=>{this.j._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){Ge(this,e,n=>{this.j._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){Ge(this,e,n=>{this.j._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){Ge(this,e,n=>{Ge(this,t,i=>{this.j._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){Ge(this,n,i=>{Ge(this,e,r=>{var s=this.j._malloc(t.length);this.j.HEAPU8.set(t,s),this.j._addProtoToInputSidePacket(s,t.length,r,i),this.j._free(s)})})}addBoolVectorToInputSidePacket(t,e){Ge(this,e,n=>{var i=this.j._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.j._addBoolVectorEntry(i,r);this.j._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){Ge(this,e,n=>{var i=this.j._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.j._addDoubleVectorEntry(i,r);this.j._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){Ge(this,e,n=>{var i=this.j._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.j._addFloatVectorEntry(i,r);this.j._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){Ge(this,e,n=>{var i=this.j._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.j._addIntVectorEntry(i,r);this.j._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){Ge(this,e,n=>{var i=this.j._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.j._addUintVectorEntry(i,r);this.j._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){Ge(this,e,n=>{var i=this.j._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Ge(this,r,s=>{this.j._addStringVectorEntry(i,s)});this.j._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){Pi(this,t,e),Ge(this,t,n=>{this.j._attachBoolListener(n)})}attachBoolVectorListener(t,e){Ar(this,t,e),Ge(this,t,n=>{this.j._attachBoolVectorListener(n)})}attachIntListener(t,e){Pi(this,t,e),Ge(this,t,n=>{this.j._attachIntListener(n)})}attachIntVectorListener(t,e){Ar(this,t,e),Ge(this,t,n=>{this.j._attachIntVectorListener(n)})}attachUintListener(t,e){Pi(this,t,e),Ge(this,t,n=>{this.j._attachUintListener(n)})}attachUintVectorListener(t,e){Ar(this,t,e),Ge(this,t,n=>{this.j._attachUintVectorListener(n)})}attachDoubleListener(t,e){Pi(this,t,e),Ge(this,t,n=>{this.j._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){Ar(this,t,e),Ge(this,t,n=>{this.j._attachDoubleVectorListener(n)})}attachFloatListener(t,e){Pi(this,t,e),Ge(this,t,n=>{this.j._attachFloatListener(n)})}attachFloatVectorListener(t,e){Ar(this,t,e),Ge(this,t,n=>{this.j._attachFloatVectorListener(n)})}attachStringListener(t,e){Pi(this,t,e),Ge(this,t,n=>{this.j._attachStringListener(n)})}attachStringVectorListener(t,e){Ar(this,t,e),Ge(this,t,n=>{this.j._attachStringVectorListener(n)})}attachProtoListener(t,e,n){Pi(this,t,e),Ge(this,t,i=>{this.j._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){Ar(this,t,e),Ge(this,t,i=>{this.j._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.j._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Pi(this,t,(i,r)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,r)}),Ge(this,t,i=>{this.j._attachAudioListener(i,n||!1)})}finishProcessing(){this.j._waitUntilIdle()}closeGraph(){this.j._closeGraph(),this.j.simpleListeners=void 0,this.j.emptyPacketListeners=void 0}};function Qv(t){return class extends t{get oa(){return this.j}Ra(){if(typeof this.oa._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.oa._mediapipeLoggerGetEncodedApiKey();return this.oa._decodeBase64(e)}}}}function jv(t){return class extends t{Ya(){this.j._registerModelResourcesGraphService()}}}var DT=Qv(jv(Jv)),FT=class extends DT{};async function UT(t,e,n,i){return t=await(async(r,s,a,o,l)=>{if(s&&await S0(s),!self.ModuleFactory||a&&(await S0(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((s=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(s.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new r(l,o)})(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:r=>r.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&r.endsWith(".data")?n.assetBinaryPath.toString():r}),(function(r,s){s=s.runningMode??"";var a=r.h.Ra();r.o=new IT(r.D(),s,a)})(t,i),await t.A(i),t}async function Xl(t,e,n,i){return UT(t,e,n,i)}function Gu(t,e,n){try{t.h.j.FS_unlink(`/${n}`)}catch{}t.h.j.FS_createDataFile("/",n,e,!0,!1,!0),sf(t,`/${n}`)}function sf(t,e){var n=Et(t.baseOptions,pc,1)||new pc;typeof e=="string"?(et(n,2,ir(e)),et(n,1)):e instanceof Uint8Array&&(et(n,1,Ac(e,!1)),et(n,2)),He(t.baseOptions,0,1,n)}function y0(t){try{let e=t.L.length;if(e===1)throw Error(t.L[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.L.map(n=>n.message).join(", "))}finally{t.L=[]}}function Le(t,e){t.J=Math.max(t.J,e)}function $c(t,e){t.F=new Vn,Jn(t.F,2,"PassThroughCalculator"),zt(t.F,"free_memory"),gt(t.F,"free_memory_unused_out"),Vt(e,"free_memory"),fi(e,t.F)}function _a(t,e){zt(t.F,e),gt(t.F,e+"_unused_out")}function qc(t){t.h.addBoolToStream(!0,"free_memory",t.J)}var gc=class{constructor(t){this.h=t,this.L=[],this.J=0,this.h.setAutoRenderToScreen(!1)}l(t,e=!0,n=!1,i=!1){if(e){let r=t.baseOptions||{};if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(Et(this.baseOptions,pc,1)?.h()||Et(this.baseOptions,pc,1)?.l()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(a,o,l=!1){var c=Et(a.baseOptions,dc,3);if(!c){var u=c=new dc,h=new jm;Mi(u,4,rr,h)}"delegate"in o&&(o.delegate==="GPU"?(o=c,u=new pv,Mi(o,2,rr,u)):(o=c,u=new jm,Mi(o,4,rr,u))),l&&(l=c.l(),o=c.h()||l?.h()===!0,l=new gv,o?He(l,0,9,o=new Hw):He(l,0,8,o=new Gw),Mi(c,6,rr,l)),He(a.baseOptions,0,3,c)})(this,r,i);let s=n?"model.litertlm":"model.dat";if(r.modelAssetPath)return fetch(r.modelAssetPath.toString()).then(a=>{if(a.ok)return a.arrayBuffer();throw Error(`Failed to fetch model: ${r.modelAssetPath} (${a.status})`)}).then(a=>{Gu(this,new Uint8Array(a),s),this.u(),this.M()});if(r.modelAssetBuffer instanceof Uint8Array)n?Gu(this,r.modelAssetBuffer,s):sf(this,r.modelAssetBuffer);else if(r.modelAssetBuffer)return(async function(a){for(var o=[],l=0;;){let{done:c,value:u}=await a.read();if(c)break;o.push(u),l+=u.length}if(o.length===0)return new Uint8Array(0);if(o.length===1)return o[0];a=new Uint8Array(l),l=0;for(let c of o)a.set(c,l),l+=c.length;return a})(r.modelAssetBuffer).then(a=>{n?Gu(this,a,s):sf(this,a),this.u(),this.M()})}return this.u(),this.M(),Promise.resolve()}M(){}ja(){var t;if(this.h.ja(e=>{t=Ww(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.L.push(Error(i))}),this.h.Ya(),this.h.setGraph(t,e),this.o?.xa(),this.F=void 0,y0(this)}finishProcessing(t){this.h.finishProcessing(),y0(this),this.o&&t!==void 0&&this.o.ya(t)}close(){this.F=void 0,this.o?.wa(),this.o?.close(),this.h.closeGraph()}};function Ur(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}gc.prototype.close=gc.prototype.close;class OT{constructor(e,n,i,r){this.h=e,this.i=n,this.o=i,this.l=r}bind(){this.h.bindVertexArray(this.i)}close(){this.h.deleteVertexArray(this.i),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.l)}}function E0(t,e,n){var i=t.h;if(n=Ur(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.i,n),n}function b0(t,e){var n=t.h,i=Ur(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var r=Ur(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.G),n.vertexAttribPointer(t.G,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var s=Ur(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.L),n.vertexAttribPointer(t.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new OT(n,i,r,s)}function Bd(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function BT(t,e,n,i){return Bd(t,e),t.i||(t.o(),t.J()),n?(t.m||(t.m=b0(t,!0)),n=t.m):(t.F||(t.F=b0(t,!1)),n=t.F),e.useProgram(t.i),n.bind(),t.l(),t=i(),n.h.bindVertexArray(null),t}function e1(t,e,n){return Bd(t,e),t=Ur(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function t1(t,e,n){Bd(t,e),t.D||(t.D=Ur(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function kT(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}var kd=class{C(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var t=this.h;if(this.i=Ur(t.createProgram(),"Failed to create WebGL program"),this.ea=E0(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.aa=E0(this,this.C(),t.FRAGMENT_SHADER),t.linkProgram(this.i),!t.getProgramParameter(this.i,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.i)}`);this.G=t.getAttribLocation(this.i,"aVertex"),this.L=t.getAttribLocation(this.i,"aTex")}J(){}l(){}close(){if(this.i){let t=this.h;t.deleteProgram(this.i),t.deleteShader(this.ea),t.deleteShader(this.aa)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}};function ji(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function af(t){var e=ji(t,1);if(!e){if(e=ji(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=va(t);var n=zd(t);if(t1(n,i,n1(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let r=0,s=0;r<e.length;++r,s+=4)e[r]=n[s]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function n1(t){var e=ji(t,2);if(!e){let n=va(t);e=r1(t);let i=af(t),r=i1(t);n.texImage2D(n.TEXTURE_2D,0,r,t.width,t.height,0,n.RED,n.FLOAT,i),of(t)}return e}function va(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=Ur(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function i1(t){if(t=va(t),!Tl)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Tl=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Tl=t.R16F}return Tl}function zd(t){return t.l||(t.l=new kd),t.l}function r1(t){var e=va(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=ji(t,2);return n||(n=e1(zd(t),e,t.o?e.LINEAR:e.NEAREST),t.h.push(n),t.u=!0),e.bindTexture(e.TEXTURE_2D,n),n}function of(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}var Tl,rn=class{constructor(t,e,n,i,r,s,a){this.h=t,this.o=e,this.u=n,this.canvas=i,this.l=r,this.width=s,this.height=a,this.u&&--w0===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ta(){return!!ji(this,0)}ta(){return!!ji(this,1)}X(){return!!ji(this,2)}sa(){return(e=ji(t=this,0))||(e=af(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}ra(){return af(this)}T(){return n1(this)}clone(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=va(this),r=zd(this);i.activeTexture(i.TEXTURE1),n=e1(r,i,this.o?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let s=i1(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),t1(r,i,n),BT(r,i,!1,()=>{r1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),of(this)}),kT(r),of(this)}}t.push(n)}return new rn(t,this.o,this.X(),this.canvas,this.l,this.width,this.height)}close(){this.u&&va(this).deleteTexture(ji(this,2)),w0=-1}};rn.prototype.close=rn.prototype.close,rn.prototype.clone=rn.prototype.clone,rn.prototype.getAsWebGLTexture=rn.prototype.T,rn.prototype.getAsFloat32Array=rn.prototype.ra,rn.prototype.getAsUint8Array=rn.prototype.sa,rn.prototype.hasWebGLTexture=rn.prototype.X,rn.prototype.hasFloat32Array=rn.prototype.ta,rn.prototype.hasUint8Array=rn.prototype.Ta;var w0=250;function bi(...t){return t.map(([e,n])=>({start:e,end:n}))}var T0,zT=jv((T0=Qv(Jv),class extends T0{get na(){return this.j}Ca(t,e,n){Ge(this,e,i=>{var[r,s]=Zv(this,t,i);this.na._addBoundTextureAsImageToStream(i,r,s,n)})}ha(t,e){Pi(this,t,e),Ge(this,t,n=>{this.na._attachImageListener(n)})}ia(t,e){Ar(this,t,e),Ge(this,t,n=>{this.na._attachImageVectorListener(n)})}})),wi=class extends zT{};async function vt(t,e,n){return Xl(t,n.canvas??(Ud()?void 0:document.createElement("canvas")),e,n)}function s1(t,e,n,i){if(t.o&&i!==void 0){var r=Et(t.baseOptions,dc,3);r?.h()||r?.l()?.h()?(++(r=t.o).h.U,r.i.set(i,performance.now())):(++(r=t.o).h.R,r.i.set(i,performance.now()))}if(t.pa){if(r=new wv,n?.regionOfInterest){if(!t.Ba)throw Error("This task doesn't support region-of-interest.");let s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ve(r,1,(s.left+s.right)/2),Ve(r,2,(s.top+s.bottom)/2),Ve(r,4,s.right-s.left),Ve(r,3,s.bottom-s.top)}else Ve(r,1,.5),Ve(r,2,.5),Ve(r,4,1),Ve(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Ve(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[s,a]=Od(e);n=Ln(r,4)*s/a,Ve(r,4,Ln(r,3)*a/s),Ve(r,3,n)}}t.h.addProtoToStream(r.h(),"mediapipe.NormalizedRect",t.pa,i)}t.h.Ca(e,t.Aa,i??performance.now()),t.finishProcessing(i)}function Ti(t,e,n){if(t.K)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");s1(t,e,n,t.J+1)}function Xi(t,e,n,i){if(!t.K)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");s1(t,e,n,i)}function xa(t,e,n,i){var r=e.data,s=e.width,a=s*(e=e.height);if((r instanceof Uint8Array||r instanceof Float32Array)&&r.length!==a)throw Error("Unsupported channel count: "+r.length/a);return t=new rn([r],n,!1,t.h.j.canvas,t.ea,s,e),i?t.clone():t}var Qn=class extends gc{constructor(t,e,n,i){super(t),this.h=t,this.Aa=e,this.pa=n,this.Ba=i,this.ea=new kd,this.K=!1}l(t,e=!0,n=!1,i=!1){if("runningMode"in t){var r=this.K=!!t.runningMode&&t.runningMode!=="IMAGE";et(this.baseOptions,2,r==null?r:tc(r))}if(t.canvas!==void 0&&this.h.j.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(t,e,n,i)}close(){this.ea.close(),super.close()}};Qn.prototype.close=Qn.prototype.close;var ri=class extends Qn{constructor(t,e){super(new wi(t,e),"image_in","norm_rect_in",!1),this.m={detections:[]},He(t=this.i=new Xc,0,1,e=new Wt),Ve(this.i,2,.5),Ve(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return Et(this.i,Wt,1)}set baseOptions(t){He(this.i,0,1,t)}A(t){return"minDetectionConfidence"in t&&Ve(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Ve(this.i,3,t.minSuppressionThreshold??.3),this.l(t)}H(t,e){return this.m={detections:[]},Ti(this,t,e),this.m}I(t,e,n){return this.m={detections:[]},Xi(this,t,n,e),this.m}u(){var t=new ei;Vt(t,"image_in"),Vt(t,"norm_rect_in"),wt(t,"detections");var e=new jn;Vi(e,aT,this.i);var n=new Vn;Jn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect_in"),gt(n,"DETECTIONS:detections"),n.A(e),fi(t,n),this.h.attachProtoVectorListener("detections",(i,r)=>{for(let s of i)i=bv(s),this.m.detections.push(qv(i));Le(this,r)}),this.h.attachEmptyPacketListener("detections",i=>{Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ri.prototype.detectForVideo=ri.prototype.I,ri.prototype.detect=ri.prototype.H,ri.prototype.setOptions=ri.prototype.A,ri.createFromModelPath=async function(t,e){return vt(ri,t,{baseOptions:{modelAssetPath:e}})},ri.createFromModelBuffer=function(t,e){return vt(ri,t,{baseOptions:{modelAssetBuffer:e}})},ri.createFromOptions=function(t,e){return vt(ri,t,e)};var Gd=bi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Hd=bi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Vd=bi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),a1=bi([474,475],[475,476],[476,477],[477,474]),Wd=bi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Xd=bi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),o1=bi([469,470],[470,471],[471,472],[472,469]),$d=bi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),l1=[...Gd,...Hd,...Vd,...Wd,...Xd,...$d],c1=bi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function A0(t){t.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Mt=class extends Qn{constructor(t,e){super(new wi(t,e),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,He(t=this.i=new Cv,0,1,e=new Wt),this.C=new Rv,He(this.i,0,3,this.C),this.v=new Xc,He(this.i,0,2,this.v),zi(this.v,4,1),Ve(this.v,2,.5),Ve(this.C,2,.5),Ve(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return Et(this.i,Wt,1)}set baseOptions(t){He(this.i,0,1,t)}A(t){return"numFaces"in t&&zi(this.v,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Ve(this.v,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Ve(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Ve(this.C,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.l(t)}H(t,e){return A0(this),Ti(this,t,e),this.m}I(t,e,n){return A0(this),Xi(this,t,n,e),this.m}u(){var t=new ei;Vt(t,"image_in"),Vt(t,"norm_rect"),wt(t,"face_landmarks");var e=new jn;Vi(e,lT,this.i);var n=new Vn;Jn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),gt(n,"NORM_LANDMARKS:face_landmarks"),n.A(e),fi(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,r)=>{for(let s of i)i=Vo(s),this.m.faceLandmarks.push(Wo(i));Le(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{Le(this,i)}),this.outputFaceBlendshapes&&(wt(t,"blendshapes"),gt(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,r)=>{if(this.outputFaceBlendshapes)for(let s of i)i=Wc(s),this.m.faceBlendshapes.push(Fd(i.h()??[]));Le(this,r)}),this.h.attachEmptyPacketListener("blendshapes",i=>{Le(this,i)})),this.outputFacialTransformationMatrixes&&(wt(t,"face_geometry"),gt(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,r)=>{if(this.outputFacialTransformationMatrixes)for(let s of i)(i=Et(i=oT(s),Zw,2))&&this.m.facialTransformationMatrixes.push({rows:ci(i,1)??0??0,columns:ci(i,2)??0??0,data:rs(i,3,Zn).slice()??[]});Le(this,r)}),this.h.attachEmptyPacketListener("face_geometry",i=>{Le(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Mt.prototype.detectForVideo=Mt.prototype.I,Mt.prototype.detect=Mt.prototype.H,Mt.prototype.setOptions=Mt.prototype.A,Mt.createFromModelPath=function(t,e){return vt(Mt,t,{baseOptions:{modelAssetPath:e}})},Mt.createFromModelBuffer=function(t,e){return vt(Mt,t,{baseOptions:{modelAssetBuffer:e}})},Mt.createFromOptions=function(t,e){return vt(Mt,t,e)},Mt.FACE_LANDMARKS_LIPS=Gd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",Mt.FACE_LANDMARKS_LIPS),Mt.FACE_LANDMARKS_LEFT_EYE=Hd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",Mt.FACE_LANDMARKS_LEFT_EYE),Mt.FACE_LANDMARKS_LEFT_EYEBROW=Vd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",Mt.FACE_LANDMARKS_LEFT_EYEBROW),Mt.FACE_LANDMARKS_LEFT_IRIS=a1,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",Mt.FACE_LANDMARKS_LEFT_IRIS),Mt.FACE_LANDMARKS_RIGHT_EYE=Wd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",Mt.FACE_LANDMARKS_RIGHT_EYE),Mt.FACE_LANDMARKS_RIGHT_EYEBROW=Xd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",Mt.FACE_LANDMARKS_RIGHT_EYEBROW),Mt.FACE_LANDMARKS_RIGHT_IRIS=o1,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",Mt.FACE_LANDMARKS_RIGHT_IRIS),Mt.FACE_LANDMARKS_FACE_OVAL=$d,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",Mt.FACE_LANDMARKS_FACE_OVAL),Mt.FACE_LANDMARKS_CONTOURS=l1,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",Mt.FACE_LANDMARKS_CONTOURS),Mt.FACE_LANDMARKS_TESSELATION=c1,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",Mt.FACE_LANDMARKS_TESSELATION);var qd=bi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function R0(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function C0(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function P0(t,e=!0){var n=[];for(let r of t){var i=Wc(r);t=[];for(let s of i.h())i=e&&ci(s,1)!=null?ci(s,1)??0:-1,t.push({score:Ln(s,2)??0,index:i,categoryName:vn(kt(s,3))??""??"",displayName:vn(kt(s,4))??""??""});n.push(t)}return n}var En=class extends Qn{constructor(t,e){super(new wi(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],He(t=this.m=new Nv,0,1,e=new Wt),this.v=new Ld,He(this.m,0,2,this.v),this.G=new Pd,He(this.v,0,3,this.G),this.C=new Lv,He(this.v,0,2,this.C),this.i=new cT,He(this.m,0,3,this.i),Ve(this.C,2,.5),Ve(this.v,4,.5),Ve(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return Et(this.m,Wt,1)}set baseOptions(t){He(this.m,0,1,t)}A(t){if(zi(this.C,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ve(this.C,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ve(this.v,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ve(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Xs,n=e,i=Qh(t.cannedGesturesClassifierOptions,Et(this.i,Xs,3)?.l());He(n,0,2,i),He(this.i,0,3,e)}else t.cannedGesturesClassifierOptions===void 0&&Et(this.i,Xs,3)?.h();return t.customGesturesClassifierOptions?(He(n=e=new Xs,0,2,i=Qh(t.customGesturesClassifierOptions,Et(this.i,Xs,4)?.l())),He(this.i,0,4,e)):t.customGesturesClassifierOptions===void 0&&Et(this.i,Xs,4)?.h(),this.l(t)}Wa(t,e){return R0(this),Ti(this,t,e),C0(this)}Xa(t,e,n){return R0(this),Xi(this,t,n,e),C0(this)}u(){var t=new ei;Vt(t,"image_in"),Vt(t,"norm_rect"),wt(t,"hand_gestures"),wt(t,"hand_landmarks"),wt(t,"world_hand_landmarks"),wt(t,"handedness");var e=new jn;Vi(e,uT,this.m);var n=new Vn;Jn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),gt(n,"HAND_GESTURES:hand_gestures"),gt(n,"LANDMARKS:hand_landmarks"),gt(n,"WORLD_LANDMARKS:world_hand_landmarks"),gt(n,"HANDEDNESS:handedness"),n.A(e),fi(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,r)=>{for(let s of i)i=Vo(s),this.landmarks.push(Wo(i));Le(this,r)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Le(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,r)=>{for(let s of i)i=ta(s),this.worldLandmarks.push(na(i));Le(this,r)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Le(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,r)=>{this.gestures.push(...P0(i,!1)),Le(this,r)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{Le(this,i)}),this.h.attachProtoVectorListener("handedness",(i,r)=>{this.handedness.push(...P0(i)),Le(this,r)}),this.h.attachEmptyPacketListener("handedness",i=>{Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};function L0(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}En.prototype.recognizeForVideo=En.prototype.Xa,En.prototype.recognize=En.prototype.Wa,En.prototype.setOptions=En.prototype.A,En.createFromModelPath=function(t,e){return vt(En,t,{baseOptions:{modelAssetPath:e}})},En.createFromModelBuffer=function(t,e){return vt(En,t,{baseOptions:{modelAssetBuffer:e}})},En.createFromOptions=function(t,e){return vt(En,t,e)},En.HAND_CONNECTIONS=qd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",En.HAND_CONNECTIONS);var On=class extends Qn{constructor(t,e){super(new wi(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],He(t=this.i=new Ld,0,1,e=new Wt),this.v=new Pd,He(this.i,0,3,this.v),this.m=new Lv,He(this.i,0,2,this.m),zi(this.m,3,1),Ve(this.m,2,.5),Ve(this.v,2,.5),Ve(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return Et(this.i,Wt,1)}set baseOptions(t){He(this.i,0,1,t)}A(t){return"numHands"in t&&zi(this.m,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ve(this.m,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ve(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ve(this.v,2,t.minHandPresenceConfidence??.5),this.l(t)}H(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ti(this,t,e),L0(this)}I(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Xi(this,t,n,e),L0(this)}u(){var t=new ei;Vt(t,"image_in"),Vt(t,"norm_rect"),wt(t,"hand_landmarks"),wt(t,"world_hand_landmarks"),wt(t,"handedness");var e=new jn;Vi(e,hT,this.i);var n=new Vn;Jn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),gt(n,"LANDMARKS:hand_landmarks"),gt(n,"WORLD_LANDMARKS:world_hand_landmarks"),gt(n,"HANDEDNESS:handedness"),n.A(e),fi(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,r)=>{for(let s of i)i=Vo(s),this.landmarks.push(Wo(i));Le(this,r)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Le(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,r)=>{for(let s of i)i=ta(s),this.worldLandmarks.push(na(i));Le(this,r)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Le(this,i)}),this.h.attachProtoVectorListener("handedness",(i,r)=>{var s=this.handedness,a=s.push,o=[];for(let l of i){i=Wc(l);let c=[];for(let u of i.h())c.push({score:Ln(u,2)??0,index:ci(u,1)??0??-1,categoryName:vn(kt(u,3))??""??"",displayName:vn(kt(u,4))??""??""});o.push(c)}a.call(s,...o),Le(this,r)}),this.h.attachEmptyPacketListener("handedness",i=>{Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};On.prototype.detectForVideo=On.prototype.I,On.prototype.detect=On.prototype.H,On.prototype.setOptions=On.prototype.A,On.createFromModelPath=function(t,e){return vt(On,t,{baseOptions:{modelAssetPath:e}})},On.createFromModelBuffer=function(t,e){return vt(On,t,{baseOptions:{modelAssetBuffer:e}})},On.createFromOptions=function(t,e){return vt(On,t,e)},On.HAND_CONNECTIONS=qd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",On.HAND_CONNECTIONS);var u1=bi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function N0(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function I0(t){try{if(!t.G)return t.i;t.G(t.i)}finally{qc(t)}}function Al(t,e){t=Vo(t),e.push(Wo(t))}var ft=class extends Qn{constructor(t,e){super(new wi(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,He(t=this.m=new Ov,0,1,e=new Wt),this.Z=new Pd,He(this.m,0,2,this.Z),this.za=new fT,He(this.m,0,3,this.za),this.v=new Xc,He(this.m,0,4,this.v),this.P=new Rv,He(this.m,0,5,this.P),this.C=new Fv,He(this.m,0,6,this.C),this.aa=new Uv,He(this.m,0,7,this.aa),Ve(this.v,2,.5),Ve(this.v,3,.3),Ve(this.P,2,.5),Ve(this.C,2,.5),Ve(this.C,3,.3),Ve(this.aa,2,.5),Ve(this.Z,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return Et(this.m,Wt,1)}set baseOptions(t){He(this.m,0,1,t)}A(t){return"minFaceDetectionConfidence"in t&&Ve(this.v,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Ve(this.v,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Ve(this.P,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Ve(this.C,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Ve(this.C,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Ve(this.aa,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Ve(this.Z,2,t.minHandLandmarksConfidence??.5),this.l(t)}H(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,N0(this),Ti(this,t,i),I0(this)}I(t,e,n,i){var r=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,N0(this),Xi(this,t,r,e),I0(this)}u(){var t=new ei;Vt(t,"input_frames_image"),wt(t,"pose_landmarks"),wt(t,"pose_world_landmarks"),wt(t,"face_landmarks"),wt(t,"left_hand_landmarks"),wt(t,"left_hand_world_landmarks"),wt(t,"right_hand_landmarks"),wt(t,"right_hand_world_landmarks");var e=new jn,n=new Km;Jn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(r,s){if(s!=null)if(Array.isArray(s))et(r,2,Nc(s,0,wo));else{if(!(typeof s=="string"||s instanceof Di||Zf(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Oo(r,2,Ac(s,!1),gs())}})(n,this.m.h());var i=new Vn;Jn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),To(i,8,Km,n),zt(i,"IMAGE:input_frames_image"),gt(i,"POSE_LANDMARKS:pose_landmarks"),gt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),gt(i,"FACE_LANDMARKS:face_landmarks"),gt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),gt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),gt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),gt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.A(e),fi(t,i),$c(this,t),this.h.attachProtoListener("pose_landmarks",(r,s)=>{Al(r,this.i.poseLandmarks),Le(this,s)}),this.h.attachEmptyPacketListener("pose_landmarks",r=>{Le(this,r)}),this.h.attachProtoListener("pose_world_landmarks",(r,s)=>{var a=this.i.poseWorldLandmarks;r=ta(r),a.push(na(r)),Le(this,s)}),this.h.attachEmptyPacketListener("pose_world_landmarks",r=>{Le(this,r)}),this.outputPoseSegmentationMasks&&(gt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),_a(this,"pose_segmentation_mask"),this.h.ha("pose_segmentation_mask",(r,s)=>{this.i.poseSegmentationMasks=[xa(this,r,!0,!this.G)],Le(this,s)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",r=>{this.i.poseSegmentationMasks=[],Le(this,r)})),this.h.attachProtoListener("face_landmarks",(r,s)=>{Al(r,this.i.faceLandmarks),Le(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",r=>{Le(this,r)}),this.outputFaceBlendshapes&&(wt(t,"extra_blendshapes"),gt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(r,s)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(r=Wc(r),a.push(Fd(r.h()??[]))),Le(this,s)}),this.h.attachEmptyPacketListener("extra_blendshapes",r=>{Le(this,r)})),this.h.attachProtoListener("left_hand_landmarks",(r,s)=>{Al(r,this.i.leftHandLandmarks),Le(this,s)}),this.h.attachEmptyPacketListener("left_hand_landmarks",r=>{Le(this,r)}),this.h.attachProtoListener("left_hand_world_landmarks",(r,s)=>{var a=this.i.leftHandWorldLandmarks;r=ta(r),a.push(na(r)),Le(this,s)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",r=>{Le(this,r)}),this.h.attachProtoListener("right_hand_landmarks",(r,s)=>{Al(r,this.i.rightHandLandmarks),Le(this,s)}),this.h.attachEmptyPacketListener("right_hand_landmarks",r=>{Le(this,r)}),this.h.attachProtoListener("right_hand_world_landmarks",(r,s)=>{var a=this.i.rightHandWorldLandmarks;r=ta(r),a.push(na(r)),Le(this,s)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",r=>{Le(this,r)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ft.prototype.detectForVideo=ft.prototype.I,ft.prototype.detect=ft.prototype.H,ft.prototype.setOptions=ft.prototype.A,ft.createFromModelPath=function(t,e){return vt(ft,t,{baseOptions:{modelAssetPath:e}})},ft.createFromModelBuffer=function(t,e){return vt(ft,t,{baseOptions:{modelAssetBuffer:e}})},ft.createFromOptions=function(t,e){return vt(ft,t,e)},ft.HAND_CONNECTIONS=qd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",ft.HAND_CONNECTIONS),ft.POSE_CONNECTIONS=u1,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",ft.POSE_CONNECTIONS),ft.FACE_LANDMARKS_LIPS=Gd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",ft.FACE_LANDMARKS_LIPS),ft.FACE_LANDMARKS_LEFT_EYE=Hd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",ft.FACE_LANDMARKS_LEFT_EYE),ft.FACE_LANDMARKS_LEFT_EYEBROW=Vd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",ft.FACE_LANDMARKS_LEFT_EYEBROW),ft.FACE_LANDMARKS_LEFT_IRIS=a1,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",ft.FACE_LANDMARKS_LEFT_IRIS),ft.FACE_LANDMARKS_RIGHT_EYE=Wd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",ft.FACE_LANDMARKS_RIGHT_EYE),ft.FACE_LANDMARKS_RIGHT_EYEBROW=Xd,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",ft.FACE_LANDMARKS_RIGHT_EYEBROW),ft.FACE_LANDMARKS_RIGHT_IRIS=o1,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",ft.FACE_LANDMARKS_RIGHT_IRIS),ft.FACE_LANDMARKS_FACE_OVAL=$d,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",ft.FACE_LANDMARKS_FACE_OVAL),ft.FACE_LANDMARKS_CONTOURS=l1,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",ft.FACE_LANDMARKS_CONTOURS),ft.FACE_LANDMARKS_TESSELATION=c1,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",ft.FACE_LANDMARKS_TESSELATION);var si=class extends Qn{constructor(t,e){super(new wi(t,e),"input_image","norm_rect",!0),this.m={classifications:[]},He(t=this.i=new Bv,0,1,e=new Wt)}D(){return"ImageClassifier"}get baseOptions(){return Et(this.i,Wt,1)}set baseOptions(t){He(this.i,0,1,t)}A(t){return He(this.i,0,2,Qh(t,Et(this.i,Rd,2))),this.l(t)}Fa(t,e){return this.m={classifications:[]},Ti(this,t,e),this.m}Ga(t,e,n){return this.m={classifications:[]},Xi(this,t,n,e),this.m}u(){var t=new ei;Vt(t,"input_image"),Vt(t,"norm_rect"),wt(t,"classifications");var e=new jn;Vi(e,dT,this.i);var n=new Vn;Jn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),zt(n,"IMAGE:input_image"),zt(n,"NORM_RECT:norm_rect"),gt(n,"CLASSIFICATIONS:classifications"),n.A(e),fi(t,n),this.h.attachProtoListener("classifications",(i,r)=>{this.m=ET(jw(i)),Le(this,r)}),this.h.attachEmptyPacketListener("classifications",i=>{Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};si.prototype.classifyForVideo=si.prototype.Ga,si.prototype.classify=si.prototype.Fa,si.prototype.setOptions=si.prototype.A,si.createFromModelPath=function(t,e){return vt(si,t,{baseOptions:{modelAssetPath:e}})},si.createFromModelBuffer=function(t,e){return vt(si,t,{baseOptions:{modelAssetBuffer:e}})},si.createFromOptions=function(t,e){return vt(si,t,e)};var $n=class extends Qn{constructor(t,e){super(new wi(t,e),"image_in","norm_rect",!0),this.i=new kv,this.embeddings={embeddings:[]},He(t=this.i,0,1,e=new Wt)}D(){return"ImageEmbedder"}get baseOptions(){return Et(this.i,Wt,1)}set baseOptions(t){He(this.i,0,1,t)}A(t){var e=this.i,n=Et(this.i,i0,2);if(n=n?n.clone():new i0,t.l2Normalize!==void 0){var i=t.l2Normalize;et(n,1,i==null?i:tc(i))}else"l2Normalize"in t&&et(n,1);return t.quantize!==void 0?et(n,2,(i=t.quantize)==null?i:tc(i)):"quantize"in t&&et(n,2),He(e,0,2,n),this.l(t)}Ma(t,e){return Ti(this,t,e),this.embeddings}Na(t,e,n){return Xi(this,t,n,e),this.embeddings}u(){var t=new ei;Vt(t,"image_in"),Vt(t,"norm_rect"),wt(t,"embeddings_out");var e=new jn;Vi(e,pT,this.i);var n=new Vn;Jn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),gt(n,"EMBEDDINGS:embeddings_out"),n.A(e),fi(t,n),this.h.attachProtoListener("embeddings_out",(i,r)=>{i=iT(i),this.embeddings=(function(s){return{embeddings:Rs(s,nT,1).map(a=>{var o={headIndex:ci(a,3)??0??-1,headName:vn(kt(a,4))??""??""};if(T_(a,1,Wl))a=rs(a=Xh(a,eT,1,Wl),1,Zn),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Xh(a,tT,2,Wl)?.h()?.i()??l}return o}),timestampMs:$v(kt(s,2,void 0,ic)??b_)}})(i),Le(this,r)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};$n.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=l0(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=l0(o0(t.quantizedEmbedding),o0(e.quantizedEmbedding))}return t},$n.prototype.embedForVideo=$n.prototype.Na,$n.prototype.embed=$n.prototype.Ma,$n.prototype.setOptions=$n.prototype.A,$n.createFromModelPath=function(t,e){return vt($n,t,{baseOptions:{modelAssetPath:e}})},$n.createFromModelBuffer=function(t,e){return vt($n,t,{baseOptions:{modelAssetBuffer:e}})},$n.createFromOptions=function(t,e){return vt($n,t,e)};var lf=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};function GT(t){var e=(function(n){return Rs(n,Vn,1)})(t.ja()).filter(n=>(vn(kt(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.v=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(Et(e[0],jn,7)?.u()?.h()??new Map).forEach((n,i)=>{t.v[Number(i)]=vn(kt(n,1))??""})}function D0(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function F0(t){try{let e=new lf(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.m)return e;t.m(e)}finally{qc(t)}}lf.prototype.close=lf.prototype.close;var Bn=class extends Qn{constructor(t,e){super(new wi(t,e),"image_in","norm_rect",!1),this.v=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Dd,this.C=new zv,He(this.i,0,3,this.C),He(t=this.i,0,1,e=new Wt)}D(){return"ImageSegmenter"}get baseOptions(){return Et(this.i,Wt,1)}set baseOptions(t){He(this.i,0,1,t)}A(t){return t.displayNamesLocale!==void 0?et(this.i,2,ir(t.displayNamesLocale)):"displayNamesLocale"in t&&et(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}M(){GT(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.m=typeof e=="function"?e:n,D0(this),Ti(this,t,i),F0(this)}bb(t,e,n,i){var r=typeof n!="function"?n:{};return this.m=typeof n=="function"?n:i,D0(this),Xi(this,t,r,e),F0(this)}Qa(){return this.v}u(){var t=new ei;Vt(t,"image_in"),Vt(t,"norm_rect");var e=new jn;Vi(e,Hv,this.i);var n=new Vn;Jn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),n.A(e),fi(t,n),$c(this,t),this.outputConfidenceMasks&&(wt(t,"confidence_masks"),gt(n,"CONFIDENCE_MASKS:confidence_masks"),_a(this,"confidence_masks"),this.h.ia("confidence_masks",(i,r)=>{this.confidenceMasks=i.map(s=>xa(this,s,!0,!this.m)),Le(this,r)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],Le(this,i)})),this.outputCategoryMask&&(wt(t,"category_mask"),gt(n,"CATEGORY_MASK:category_mask"),_a(this,"category_mask"),this.h.ha("category_mask",(i,r)=>{this.categoryMask=xa(this,i,!1,!this.m),Le(this,r)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,Le(this,i)})),wt(t,"quality_scores"),gt(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,r)=>{this.qualityScores=i,Le(this,r)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Bn.prototype.getLabels=Bn.prototype.Qa,Bn.prototype.segmentForVideo=Bn.prototype.bb,Bn.prototype.segment=Bn.prototype.segment,Bn.prototype.setOptions=Bn.prototype.A,Bn.createFromModelPath=function(t,e){return vt(Bn,t,{baseOptions:{modelAssetPath:e}})},Bn.createFromModelBuffer=function(t,e){return vt(Bn,t,{baseOptions:{modelAssetBuffer:e}})},Bn.createFromOptions=function(t,e){return vt(Bn,t,e)};var HT={0:0,1:1,2:2,3:3};function Hu(){return Ud()?void 0:document.createElement("canvas")}var kn=class extends gc{constructor(t,e){super(new FT(t,e)),this.v=new kd,this.delegate="CPU",this.i=0,this.baseOptions=new Wt,this.C=this.m=0}D(){return"InteractiveSegmenter"}get j(){return this.h.j}A(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.l(t)}cb(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.m!==0&&(this.j._free(this.m),this.m=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=Od(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Va:s,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(s%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${s} is not a multiple of the number of pixels (${a*o}).`);if((s/=a*o)!==4&&s!==3&&s!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${s}. Expected 1, 3, or 4.`);return s})({Va:t.length,width:e,height:n});var r=this.j._malloc(t.length);if(this.j.HEAPU8.set(t,r),this.m=r,!this.j._interactive_segmenter_set_image(this.i,r,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(c){c=c.map(({isCompleted:h,brushMode:f,point:d})=>{f=HT[f]??0,d=d.map(({x:v,y:g})=>{var m=new gT;return Ks(m,1,v),Ks(m,2,g),m});var p=new _T;return $h(p,h),Oo(p,1,lr(f),0),Wh(p,2,d),p});var u=new vT;return Wh(u,1,c),xT(u)})(t);t=this.j._malloc(e.length),this.j.HEAPU8.set(e,t);var n=this.j._malloc(12),i=n+4,r=n+8,s=0,a=this.C++;try{if(this.o)if(this.delegate==="GPU"){var o=this.o;++o.h.U,o.i.set(a,performance.now())}else{var l=this.o;++l.h.R,l.i.set(a,performance.now())}if((s=this.j._interactive_segmenter_segment(this.i,t,e.length,n,i,r))===0)throw Error("Segmentation failed.");this.o?.ya(a);let c=this.j.HEAPU32[n/4],u=this.j.HEAPU32[i/4],h=new Float32Array(this.j.HEAPU8.buffer,s,this.j.HEAPU32[r/4]/4),f=new Float32Array(h);if(o=c*u,(f instanceof Uint8Array||f instanceof Float32Array)&&f.length!==o)throw Error("Unsupported channel count: "+f.length/o);return new rn([f],!0,!1,this.h.j.canvas??void 0,this.v,c,u)}finally{t!==0&&this.j._free(t),n!==0&&this.j._free(n),s!==0&&this.j._free(s)}}u(){this.i!==0&&(this.o?.wa(),this.j._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.j._free(this.m),this.m=0);var t=new dc;if(this.delegate==="GPU"){var e=new pv;Mi(t,2,rr,e)}else zi(e=new Vw,1,4),Mi(t,1,rr,e);if(He(this.baseOptions,0,3,t),t=sT(this.baseOptions),e=this.j._malloc(t.length),this.j.HEAPU8.set(t,e),this.i=this.j._interactive_segmenter_create(e,t.length),this.j._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.o?.xa()}close(){this.i!==0&&(this.j._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.j._free(this.m),this.m=0),this.v.close(),super.close()}};kn.prototype.close=kn.prototype.close,kn.prototype.segment=kn.prototype.segment,kn.prototype.setImage=kn.prototype.cb,kn.prototype.setOptions=kn.prototype.A,kn.createFromModelPath=function(t,e){return Xl(kn,Hu(),t,{baseOptions:{modelAssetPath:e}})},kn.createFromModelBuffer=function(t,e){return Xl(kn,Hu(),t,{baseOptions:{modelAssetBuffer:e}})},kn.createFromOptions=function(t,e){var n=e.canvas??Hu();return Xl(kn,n,t,e)};var cf=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};cf.prototype.close=cf.prototype.close;var Ci=class extends Qn{constructor(t,e){super(new wi(t,e),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Dd,this.v=new zv,He(this.i,0,3,this.v),He(t=this.i,0,1,e=new Wt)}D(){return"InteractiveSegmenterLegacy"}get baseOptions(){return Et(this.i,Wt,1)}set baseOptions(t){He(this.i,0,1,t)}A(t){return"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.l(t)}segment(t,e,n,i){var r=typeof n!="function"?n:{};if(this.m=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.J+1,i=new Vv,e.keypoint&&e.scribble)throw Error("Cannot provide both keypoint and scribble.");if(e.keypoint){var s=new zu;$h(s,!0),Ks(s,1,e.keypoint.x),Ks(s,2,e.keypoint.y),Mi(i,1,Jh,s)}else{if(!e.scribble)throw Error("Must provide either a keypoint or a scribble.");{let o=new ST;for(s of e.scribble)$h(e=new zu,!0),Ks(e,1,s.x),Ks(e,2,s.y),To(o,1,zu,e);Mi(i,2,Jh,o)}}this.h.addProtoToStream(i.h(),"mediapipe.tasks.vision.interactive_segmenter_legacy.proto.RegionOfInterest","roi_in",n),Ti(this,t,r);e:{try{let o=new cf(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.m){var a=o;break e}this.m(o)}finally{qc(this)}a=void 0}return a}u(){var t=new ei;Vt(t,"image_in"),Vt(t,"roi_in"),Vt(t,"norm_rect_in");var e=new jn;Vi(e,Hv,this.i);var n=new Vn;Jn(n,2,"mediapipe.tasks.vision.interactive_segmenter_legacy.InteractiveSegmenterLegacyGraph"),zt(n,"IMAGE:image_in"),zt(n,"ROI:roi_in"),zt(n,"NORM_RECT:norm_rect_in"),n.A(e),fi(t,n),$c(this,t),this.outputConfidenceMasks&&(wt(t,"confidence_masks"),gt(n,"CONFIDENCE_MASKS:confidence_masks"),_a(this,"confidence_masks"),this.h.ia("confidence_masks",(i,r)=>{this.confidenceMasks=i.map(s=>xa(this,s,!0,!this.m)),Le(this,r)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],Le(this,i)})),this.outputCategoryMask&&(wt(t,"category_mask"),gt(n,"CATEGORY_MASK:category_mask"),_a(this,"category_mask"),this.h.ha("category_mask",(i,r)=>{this.categoryMask=xa(this,i,!1,!this.m),Le(this,r)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,Le(this,i)})),wt(t,"quality_scores"),gt(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,r)=>{this.qualityScores=i,Le(this,r)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Ci.prototype.segment=Ci.prototype.segment,Ci.prototype.setOptions=Ci.prototype.A,Ci.createFromModelPath=function(t,e){return vt(Ci,t,{baseOptions:{modelAssetPath:e}})},Ci.createFromModelBuffer=function(t,e){return vt(Ci,t,{baseOptions:{modelAssetBuffer:e}})},Ci.createFromOptions=function(t,e){return vt(Ci,t,e)};var ai=class extends Qn{constructor(t,e){super(new wi(t,e),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},He(t=this.i=new Wv,0,1,e=new Wt)}D(){return"ObjectDetector"}get baseOptions(){return Et(this.i,Wt,1)}set baseOptions(t){He(this.i,0,1,t)}A(t){return t.displayNamesLocale!==void 0?et(this.i,2,ir(t.displayNamesLocale)):"displayNamesLocale"in t&&et(this.i,2),t.maxResults!==void 0?zi(this.i,3,t.maxResults):"maxResults"in t&&et(this.i,3),t.scoreThreshold!==void 0?Ve(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&et(this.i,4),t.categoryAllowlist!==void 0?sc(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&et(this.i,5),t.categoryDenylist!==void 0?sc(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&et(this.i,6),this.l(t)}H(t,e){return this.m={detections:[]},Ti(this,t,e),this.m}I(t,e,n){return this.m={detections:[]},Xi(this,t,n,e),this.m}u(){var t=new ei;Vt(t,"input_frame_gpu"),Vt(t,"norm_rect"),wt(t,"detections");var e=new jn;Vi(e,MT,this.i);var n=new Vn;Jn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),zt(n,"IMAGE:input_frame_gpu"),zt(n,"NORM_RECT:norm_rect"),gt(n,"DETECTIONS:detections"),n.A(e),fi(t,n),this.h.attachProtoVectorListener("detections",(i,r)=>{for(let s of i)i=bv(s),this.m.detections.push(qv(i));Le(this,r)}),this.h.attachEmptyPacketListener("detections",i=>{Le(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ai.prototype.detectForVideo=ai.prototype.I,ai.prototype.detect=ai.prototype.H,ai.prototype.setOptions=ai.prototype.A,ai.createFromModelPath=async function(t,e){return vt(ai,t,{baseOptions:{modelAssetPath:e}})},ai.createFromModelBuffer=function(t,e){return vt(ai,t,{baseOptions:{modelAssetBuffer:e}})},ai.createFromOptions=function(t,e){return vt(ai,t,e)};var uf=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};function U0(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function O0(t){try{let e=new uf(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.v)return e;t.v(e)}finally{qc(t)}}uf.prototype.close=uf.prototype.close;var zn=class extends Qn{constructor(t,e){super(new wi(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,He(t=this.i=new Xv,0,1,e=new Wt),this.C=new Uv,He(this.i,0,3,this.C),this.m=new Fv,He(this.i,0,2,this.m),zi(this.m,4,1),Ve(this.m,2,.5),Ve(this.C,2,.5),Ve(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return Et(this.i,Wt,1)}set baseOptions(t){He(this.i,0,1,t)}A(t){return"numPoses"in t&&zi(this.m,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Ve(this.m,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Ve(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Ve(this.C,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.l(t)}H(t,e,n){var i=typeof e!="function"?e:{};return this.v=typeof e=="function"?e:n,U0(this),Ti(this,t,i),O0(this)}I(t,e,n,i){var r=typeof n!="function"?n:{};return this.v=typeof n=="function"?n:i,U0(this),Xi(this,t,r,e),O0(this)}u(){var t=new ei;Vt(t,"image_in"),Vt(t,"norm_rect"),wt(t,"normalized_landmarks"),wt(t,"world_landmarks"),wt(t,"segmentation_masks");var e=new jn;Vi(e,yT,this.i);var n=new Vn;Jn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),zt(n,"IMAGE:image_in"),zt(n,"NORM_RECT:norm_rect"),gt(n,"NORM_LANDMARKS:normalized_landmarks"),gt(n,"WORLD_LANDMARKS:world_landmarks"),n.A(e),fi(t,n),$c(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,r)=>{this.landmarks=[];for(let s of i)i=Vo(s),this.landmarks.push(Wo(i));Le(this,r)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],Le(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,r)=>{this.worldLandmarks=[];for(let s of i)i=ta(s),this.worldLandmarks.push(na(i));Le(this,r)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],Le(this,i)}),this.outputSegmentationMasks&&(gt(n,"SEGMENTATION_MASK:segmentation_masks"),_a(this,"segmentation_masks"),this.h.ia("segmentation_masks",(i,r)=>{this.segmentationMasks=i.map(s=>xa(this,s,!0,!this.v)),Le(this,r)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],Le(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};zn.prototype.detectForVideo=zn.prototype.I,zn.prototype.detect=zn.prototype.H,zn.prototype.setOptions=zn.prototype.A,zn.createFromModelPath=function(t,e){return vt(zn,t,{baseOptions:{modelAssetPath:e}})},zn.createFromModelBuffer=function(t,e){return vt(zn,t,{baseOptions:{modelAssetBuffer:e}})},zn.createFromOptions=function(t,e){return vt(zn,t,e)},zn.POSE_CONNECTIONS=u1,Ut("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",zn.POSE_CONNECTIONS);const VT={FIST:{icon:"✊",name:"握拳 · 聚树"},OPEN:{icon:"🖐️",name:"张手 · 散开"},ONE:{icon:"☝️",name:"一指 · 换配色"},TWO:{icon:"✌️",name:"两指 · 飘雪"},THREE:{icon:"3️⃣",name:"三指 · 烟花"},ROCK:{icon:"🤘",name:"食指+小指 · 星愿彩蛋"},PINCH:{icon:"👌",name:"捏合上下移 · 缩放镜头"},UNKNOWN:{icon:"✋",name:"识别中…"},NONE:{icon:"",name:""}},WT={FIST:110,OPEN:110,ONE:260,TWO:260,THREE:260,ROCK:220,PINCH:140,UNKNOWN:160,NONE:220},eo=(t,e)=>[t.x-e.x,t.y-e.y,t.z-e.z],hf=t=>Math.hypot(t[0],t[1],t[2]),_c=(t,e)=>hf(eo(t,e)),B0=(t,e)=>(t[0]*e[0]+t[1]*e[1]+t[2]*e[2])/(hf(t)*hf(e)+1e-9);function Rl(t,e,n,i,r){const s=t[0],a=B0(eo(t[n],t[e]),eo(t[i],t[n]))+B0(eo(t[r],t[i]),eo(t[i],t[n])),o=_c(t[r],s)/(_c(t[n],s)+1e-9);return a>1.25&&o>1.18?"ext":a<.6||o<1.02?"curl":"?"}function XT(t){if(!t.landmarks||t.landmarks.length===0)return"NONE";const e=t.worldLandmarks?.[0]||t.landmarks[0],n=[Rl(e,5,6,7,8),Rl(e,9,10,11,12),Rl(e,13,14,15,16),Rl(e,17,18,19,20)],i=t.gestures?.[0]?.[0],r=i?.categoryName,s=i?.score??0,a=c=>c.every((u,h)=>u===n[h]),o=Math.max(_c(e[0],e[9]),1e-4);return _c(e[4],e[8])/o<.42&&n[1]==="ext"&&n[2]==="ext"&&n[3]==="ext"?"PINCH":a(["ext","curl","curl","ext"])||r==="ILoveYou"&&s>.52&&n[1]!=="ext"&&n[2]!=="ext"?"ROCK":r==="Closed_Fist"&&s>.55||a(["curl","curl","curl","curl"])?"FIST":a(["ext","curl","curl","curl"])?"ONE":a(["ext","ext","curl","curl"])?"TWO":a(["ext","ext","ext","curl"])?"THREE":r==="Open_Palm"&&s>.55||a(["ext","ext","ext","ext"])?"OPEN":r==="Pointing_Up"&&s>.6?"ONE":r==="Victory"&&s>.6?"TWO":"UNKNOWN"}function Vu(t){const e=atob(t),n=new Uint8Array(new ArrayBuffer(e.length));for(let i=0;i<e.length;i++)n[i]=e.charCodeAt(i);return n}class $T{video;onStatus;onGesture;onCandidate;onHand;recognizer=null;stable="NONE";candidate="NONE";candidateSince=0;lastTs=0;destroyed=!1;constructor(e){this.video=e.video,this.onStatus=e.onStatus,this.onGesture=e.onGesture,this.onCandidate=e.onCandidate,this.onHand=e.onHand}async start(){try{this.onStatus("loading","正在加载本地手势模型…");const e=window.__INLINE_ASSETS__;let n,i,r=null;if(e){const o=new TextDecoder().decode(Vu(e.wasmLoaderBase64)),l=Vu(e.wasmBinaryBase64),c=new Function(`${o}
return ModuleFactory;`)();r=()=>{const u=globalThis;u.ModuleFactory=c,u.Module={instantiateWasm(h,f){return WebAssembly.instantiate(l,h).then(d=>f(d.instance)).catch(d=>console.error("[GestureController] 内联 WASM 初始化失败:",d)),{}}}},n={wasmLoaderPath:"",wasmBinaryPath:""},i={modelAssetBuffer:Vu(e.modelBase64)}}else{const o=new URL("./",document.baseURI).href;n=await qs.forVisionTasks(o+"mediapipe"),i={modelAssetPath:o+"models/gesture_recognizer.task"}}const s=o=>({baseOptions:{...i,delegate:o},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.6,minHandPresenceConfidence:.55,minTrackingConfidence:.5});try{r?.(),this.recognizer=await En.createFromOptions(n,s("GPU"))}catch(o){if(this.destroyed)return;console.warn("GPU 手势推理不可用，自动切换为 CPU：",o),r?.(),this.recognizer=await En.createFromOptions(n,s("CPU"))}if(this.destroyed){this.recognizer?.close(),this.recognizer=null;return}if(this.onStatus("loading","正在请求摄像头权限…"),!navigator.mediaDevices?.getUserMedia)throw new Error("CAMERA_UNAVAILABLE");const a=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:"user"},audio:!1});if(this.destroyed){a.getTracks().forEach(o=>o.stop());return}if(this.video.srcObject=a,await this.video.play(),this.destroyed){this.dispose();return}this.onStatus("ok","手势识别已开启"),this.loop()}catch(e){if(this.destroyed)return;console.error("[GestureController]",e);const n=e&&typeof e=="object"&&"name"in e?String(e.name):"",i=n==="NotAllowedError"||n==="SecurityError";this.onStatus("error",i?"摄像头未授权（可用键鼠操作）":"摄像头不可用（可用键鼠操作）")}}dispose(){this.destroyed=!0,this.video.srcObject?.getTracks().forEach(n=>n.stop()),this.video.srcObject=null,this.recognizer?.close(),this.recognizer=null}loop(){const e=()=>{this.destroyed||(this.processFrame(),this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(e):requestAnimationFrame(e))};this.video.requestVideoFrameCallback?this.video.requestVideoFrameCallback(e):requestAnimationFrame(e)}processFrame(){if(!this.recognizer||this.video.readyState<2||document.hidden)return;let e=performance.now();e<=this.lastTs&&(e=this.lastTs+1),this.lastTs=e;const n=this.recognizer.recognizeForVideo(this.video,e),i=XT(n);i!==this.candidate&&(this.candidate=i,this.candidateSince=e),i!==this.stable&&e-this.candidateSince>=WT[i]&&(this.stable=i,this.onGesture(i)),this.onCandidate(i,this.stable);const r=n.landmarks?.[0];if(r){const s=[0,5,9,13,17];let a=0,o=0;for(const l of s)a+=r[l].x,o+=r[l].y;this.onHand({present:!0,x:1-a/s.length,y:o/s.length,pinchActive:this.stable==="PINCH",stable:this.stable,landmarks:r})}else this.onHand({present:!1,x:.5,y:.5,pinchActive:!1,stable:this.stable})}}const Gn=[{id:"classic-gold",name:"炽金红韵",swatch:"#e04f44",ornaments:["#b81622","#dfaa44","#890e19","#eed078","#f5efe6"],lights:["#ffd480","#ffae45","#ffebbc","#ff7654"],spiral:["#ffd985","#ff9649"],dust:"#ffd791",star:"#ffb544",auroraPrimary:[.16,.96,.58],auroraSecondary:[.36,.28,.96],titlePalette:{grad1:"#fff9e6",grad2:"#ffd985",grad3:"#ffab66",glow:"rgba(255, 198, 108, 0.64)",accent:"rgba(255, 224, 152, 0.88)"}},{id:"nordic-ice",name:"极光冰蓝",swatch:"#6eb4ff",ornaments:["#dce6f4","#63a4ff","#f3f7ff","#3567cc","#9ec5ff"],lights:["#e3f3ff","#99ceff","#ffffff","#75b2ff"],spiral:["#c5e7ff","#78afff"],dust:"#c2e1ff",star:"#ffd089",auroraPrimary:[.14,.88,.95],auroraSecondary:[.28,.45,1],titlePalette:{grad1:"#f4fbff",grad2:"#b3e3ff",grad3:"#80bfff",glow:"rgba(116, 192, 255, 0.65)",accent:"rgba(186, 232, 255, 0.88)"}},{id:"rose-nebula",name:"星愿蔷薇",swatch:"#f27eb8",ornaments:["#ff7cb8","#b88aff","#ffd4ea","#8959f4","#f7c5ff"],lights:["#ffb5db","#d6acff","#fff0fb","#ff8bd2"],spiral:["#ffaedb","#bd9dff"],dust:"#f4bcff",star:"#ffc07a",auroraPrimary:[.88,.34,.78],auroraSecondary:[.38,.44,.98],titlePalette:{grad1:"#fff3fa",grad2:"#ffb8de",grad3:"#c8a8ff",glow:"rgba(244, 140, 212, 0.66)",accent:"rgba(255, 198, 232, 0.88)"}},{id:"emerald-champagne",name:"翡翠香槟",swatch:"#3ec782",ornaments:["#e8bc58","#1c7c4e","#f7d882","#c83a32","#fff6dc"],lights:["#fff2c8","#ffd56d","#b8ffd2","#ffeba8"],spiral:["#fff0b4","#86ffc0"],dust:"#fff1bc",star:"#ffbd52",auroraPrimary:[.22,1,.62],auroraSecondary:[.95,.72,.3],titlePalette:{grad1:"#fffbe8",grad2:"#ffe49e",grad3:"#9affcf",glow:"rgba(130, 240, 185, 0.56)",accent:"rgba(220, 252, 214, 0.88)"}}],qT={C4:261.63,D4:293.66,E4:329.63,F4:349.23,Fs4:369.99,G4:392,A4:440,Bb4:466.16,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,Fs5:739.99,G5:783.99,A5:880,B5:987.77,C6:1046.5},k0=[{note:"E5",beats:1},{note:"E5",beats:1},{note:"E5",beats:2},{note:"E5",beats:1},{note:"E5",beats:1},{note:"E5",beats:2},{note:"E5",beats:1},{note:"G5",beats:1},{note:"C5",beats:1.5},{note:"D5",beats:.5},{note:"E5",beats:3},{note:null,beats:1},{note:"F5",beats:1},{note:"F5",beats:1},{note:"F5",beats:1.5},{note:"F5",beats:.5},{note:"F5",beats:1},{note:"E5",beats:1},{note:"E5",beats:1},{note:"E5",beats:.5},{note:"E5",beats:.5},{note:"E5",beats:1},{note:"D5",beats:1},{note:"D5",beats:1},{note:"E5",beats:1},{note:"D5",beats:2},{note:"G5",beats:2},{note:"D5",beats:1},{note:"G5",beats:1},{note:"G5",beats:.5},{note:"A5",beats:.5},{note:"G5",beats:.5},{note:"Fs5",beats:.5},{note:"E5",beats:1},{note:"E5",beats:1},{note:"E5",beats:1},{note:"A5",beats:1},{note:"A5",beats:.5},{note:"B5",beats:.5},{note:"A5",beats:.5},{note:"G5",beats:.5},{note:"Fs5",beats:1},{note:"D5",beats:1},{note:"D5",beats:1},{note:"B5",beats:1},{note:"B5",beats:.5},{note:"C6",beats:.5},{note:"B5",beats:.5},{note:"A5",beats:.5},{note:"G5",beats:1},{note:"E5",beats:1},{note:"D5",beats:.5},{note:"D5",beats:.5},{note:"E5",beats:1},{note:"A5",beats:1},{note:"Fs5",beats:1},{note:"G5",beats:2},{note:null,beats:2}];class YT{ctx=null;masterGain=null;reverbDelay=null;noiseBuffer=null;enabled=!1;stepIdx=0;timerId=null;get isEnabled(){return this.enabled}ensureContext(){if(typeof window>"u")return null;const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;if(!this.ctx){this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.55,this.masterGain.connect(this.ctx.destination),this.reverbDelay=this.ctx.createDelay(1),this.reverbDelay.delayTime.value=.28;const n=this.ctx.createGain();n.gain.value=.28;const i=this.ctx.createGain();i.gain.value=.35;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=2800,this.reverbDelay.connect(r),r.connect(n),n.connect(this.reverbDelay),r.connect(i),i.connect(this.masterGain);const s=this.ctx.sampleRate*1.5;this.noiseBuffer=this.ctx.createBuffer(1,s,this.ctx.sampleRate);const a=this.noiseBuffer.getChannelData(0);for(let o=0;o<s;o++)a[o]=Math.random()*2-1}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}toggle(){return this.enabled?(this.stopMusic(),this.enabled=!1,!1):this.ensureContext()?(this.enabled=!0,this.startMusic(),this.playChime([523.25,659.25,783.99],.14),!0):!1}playMusicBoxNote(e,n=.12,i=1.4,r=0){if(!this.enabled)return;const s=this.ensureContext();if(!s||!this.masterGain||!this.reverbDelay)return;const a=s.currentTime+r,o=s.createOscillator(),l=s.createOscillator(),c=s.createGain();o.type="sine",o.frequency.setValueAtTime(e,a),l.type="triangle",l.frequency.setValueAtTime(e*2,a);const u=s.createGain();u.gain.setValueAtTime(.18,a),u.gain.exponentialRampToValueAtTime(.001,a+.35),c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(n,a+.012),c.gain.exponentialRampToValueAtTime(1e-4,a+i),o.connect(c),l.connect(u),u.connect(c),c.connect(this.masterGain),c.connect(this.reverbDelay),o.start(a),l.start(a),o.stop(a+i+.05),l.stop(a+i+.05)}startMusic(){this.stopMusic();const e=460,n=()=>{if(!this.enabled)return;const i=k0[this.stepIdx];if(!document.hidden&&(this.stepIdx=(this.stepIdx+1)%k0.length,i.note)){const r=qT[i.note];this.playMusicBoxNote(r,.095,Math.max(.8,i.beats*.7)),this.stepIdx%4===1&&this.playMusicBoxNote(r*.5,.045,1.8)}this.timerId=window.setTimeout(n,i.beats*e)};n()}stopMusic(){this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null)}playChime(e,n=.1){this.enabled&&e.forEach((i,r)=>this.playMusicBoxNote(i,n,1.1,r*.055))}playMorphShimmer(e){if(!this.enabled)return;(e?[392,493.88,587.33,783.99,987.77]:[987.77,783.99,587.33,493.88,392]).forEach((i,r)=>this.playMusicBoxNote(i,.08,.9,r*.06))}playWishFanfare(){if(!this.enabled)return;[523.25,659.25,783.99,1046.5,1318.51].forEach((n,i)=>this.playMusicBoxNote(n,.13,1.6,i*.075))}playFireworkLaunch(){if(!this.enabled)return;const e=this.ensureContext();if(!e||!this.masterGain||!this.noiseBuffer)return;const n=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuffer;const r=e.createBiquadFilter();r.type="bandpass",r.Q.value=6,r.frequency.setValueAtTime(650,n),r.frequency.exponentialRampToValueAtTime(2200,n+.65);const s=e.createGain();s.gain.setValueAtTime(.001,n),s.gain.linearRampToValueAtTime(.05,n+.12),s.gain.exponentialRampToValueAtTime(1e-4,n+.72),i.connect(r),r.connect(s),s.connect(this.masterGain),i.start(n),i.stop(n+.75)}playFireworkBurst(e=!1){if(!this.enabled)return;const n=this.ensureContext();if(!n||!this.masterGain||!this.noiseBuffer)return;const i=n.currentTime,r=n.createBufferSource();r.buffer=this.noiseBuffer;const s=n.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(e?980:620,i),s.frequency.exponentialRampToValueAtTime(90,i+.85);const a=n.createGain();a.gain.setValueAtTime(.24,i),a.gain.exponentialRampToValueAtTime(1e-4,i+.9),r.connect(s),s.connect(a),a.connect(this.masterGain),r.start(i),r.stop(i+.95),e&&this.playMusicBoxNote(880+Math.random()*240,.06,.7,.08)}dispose(){this.stopMusic(),this.ctx?.close(),this.ctx=null}}const z0={script:{titleWeight:"600",titleSize:56,titleFamily:'"Snell Roundhand", "Brush Script MT", "Apple Chancery", "Xingkai SC", "STXingkai", "Kaiti SC", cursive',subSize:19,subFamily:'"Xingkai SC", "STXingkai", "Hannotate SC", "Kaiti SC", "STKaiti", cursive'},vintage:{titleWeight:"italic 500",titleSize:46,titleFamily:'"Apple Chancery", Copperplate, Didot, Luminari, "Libian SC", "Songti SC", serif',subSize:17,subFamily:'"Kaiti SC", "STKaiti", Baskerville, "Songti SC", serif'},playful:{titleWeight:"500",titleSize:46,titleFamily:'"Marker Felt", Chalkduster, "Wawati SC", "Hannotate SC", "Yuanti SC", cursive',subSize:17,subFamily:'"Hannotate SC", "Wawati SC", "Yuanti SC", "Kaiti SC", cursive'}};function KT(t,e,n,i,r,s="script"){const a=document.createElement("canvas");a.width=t.width,a.height=t.height;const o=a.getContext("2d");if(o){if(o.drawImage(t,0,0),i&&e.trim()){const l=Math.max(.75,a.width/1280),c=a.width/2,u=r??{grad1:"#fff9e6",grad2:"#ffd985",grad3:"#ffab66",glow:"rgba(255, 198, 108, 0.64)",accent:"rgba(255, 224, 152, 0.88)"},h=z0[s]??z0.script;o.save(),o.textAlign="center",o.textBaseline="top",o.shadowColor=u.glow,o.shadowBlur=10*l,o.fillStyle=u.accent,o.font=`500 ${Math.round(10.5*l)}px -apple-system, "PingFang SC", sans-serif`,o.fillText("✦  S T A R L I G H T   N O E L  ✦",c,14*l);const f=Math.round(h.titleSize*l);o.font=`${h.titleWeight} ${f}px ${h.titleFamily}`;const d=Math.max(o.measureText(e).width,260*l),p=o.createLinearGradient(c-d*.55,0,c+d*.55,0);p.addColorStop(0,u.grad1),p.addColorStop(.32,u.grad2),p.addColorStop(.5,"#ffffff"),p.addColorStop(.72,u.grad3),p.addColorStop(1,u.grad1),o.shadowColor=u.glow,o.shadowBlur=24*l,o.fillStyle=p,o.fillText(e,c,30*l);const v=(30+h.titleSize*1.12)*l,g=115*l,m=14*l;o.shadowBlur=8*l;const y=o.createLinearGradient(c-g,v,c-m,v);y.addColorStop(0,"rgba(255,255,255,0)"),y.addColorStop(1,u.accent),o.strokeStyle=y,o.lineWidth=Math.max(1,1.1*l),o.beginPath(),o.moveTo(c-g,v),o.lineTo(c-m,v),o.stroke();const w=o.createLinearGradient(c+m,v,c+g,v);w.addColorStop(0,u.accent),w.addColorStop(1,"rgba(255,255,255,0)"),o.strokeStyle=w,o.beginPath(),o.moveTo(c+m,v),o.lineTo(c+g,v),o.stroke(),o.fillStyle=u.accent,o.font=`400 ${Math.round(12*l)}px sans-serif`,o.textBaseline="middle",o.fillText("✦",c,v),n.trim()&&(o.textBaseline="top",o.shadowColor="rgba(0, 0, 0, 0.9)",o.shadowBlur=10*l,o.fillStyle="rgba(246, 248, 255, 0.92)",o.font=`400 ${Math.round(h.subSize*l)}px ${h.subFamily}`,o.fillText(n,c,v+12*l)),o.restore()}a.toBlob(l=>{if(!l)return;const c=URL.createObjectURL(l),u=document.createElement("a"),h=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");u.href=c,u.download=`starlight-noel-${h}.png`,document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>URL.revokeObjectURL(c),1500)},"image/png")}}const ZT=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]];function Yd(t,e,n,i="等待手部进入画面…"){const r=t.getContext("2d");if(!r)return;const s=t.width,a=t.height;if(r.clearRect(0,0,s,a),!e||e.length===0){r.fillStyle="rgba(210, 222, 245, 0.48)",r.font='12px -apple-system, "PingFang SC", sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,s/2,a/2);return}r.strokeStyle=n,r.lineWidth=2,r.lineCap="round";for(const[o,l]of ZT){const c=e[o],u=e[l];r.beginPath(),r.moveTo((1-c.x)*s,c.y*a),r.lineTo((1-u.x)*s,u.y*a),r.stroke()}for(let o=0;o<e.length;o++){const l=e[o],c=o===4||o===8||o===12||o===16||o===20;r.fillStyle=c?"#fff2cf":n,r.beginPath(),r.arc((1-l.x)*s,l.y*a,c?3.5:2.3,0,Math.PI*2),r.fill()}}const Xo="Merry Christmas",Kd="致 syn是扎啤：圣诞快乐，今晚先走一个",Zd="script",h1="starlight_noel_wish_v1",JT=[{id:"script",label:"手写花体"},{id:"vintage",label:"复古童话"},{id:"playful",label:"灵动手账"}],f1=[{label:"经典圣诞",title:"Merry Christmas",subtitle:"愿今夜极光与星尘，为你点亮冬日浪漫"},{label:"星河手势",title:"星河落掌心",subtitle:"把漫天碎星握成一棵树，愿你岁岁常欢愉，冬夜有归光"},{label:"浪漫告白",title:"冬夜偏爱有你",subtitle:"极光替我写信，雪花替我落款，今年圣诞也在你身旁"},{label:"温柔治愈",title:"岁末清欢 · 平安喜乐",subtitle:"愿炉火可亲、长夜有星，所有奔赴终有回响"},{label:"极夜英文",title:"May Your Night Glow",subtitle:"Wrapped in aurora & stardust — wishing you a luminous Christmas"}],Fn=new URLSearchParams(location.search),xt=t=>document.getElementById(t),zr=xt("scene"),_r=new DE({canvas:zr,antialias:!1,powerPreference:"high-performance"}),Yc=Math.min(window.devicePixelRatio||1,2);_r.setPixelRatio(Yc);_r.setSize(window.innerWidth,window.innerHeight);_r.toneMapping=Sc;_r.toneMappingExposure=.86;_r.outputColorSpace=Cn;const qr=new pg,Ir=new li(42,window.innerWidth/window.innerHeight,.1,3e3),QT=new In(1,1,{type:Nn,samples:4}),Fa=new zE(_r,QT);Fa.setPixelRatio(Yc);Fa.addPass(new GE(qr,Ir));const d1=new ca(new oe(window.innerWidth,window.innerHeight),.55,.5,.92);Fa.addPass(d1);Fa.addPass(new VE);const Kc={value:1};function jT(){const t=new pg,e=new Lt(new ms(10,32,16),new Nt({side:wn,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`varying vec3 vP; void main(){ float h = normalize(vP).y;
        vec3 c = mix(vec3(0.10,0.12,0.16), vec3(0.03,0.05,0.12), smoothstep(-0.2, 0.8, h));
        c = mix(vec3(0.30,0.32,0.38), c, smoothstep(-0.6, -0.05, h));
        gl_FragColor = vec4(c, 1.0); }`}));t.add(e);const n=(s,a,o,l,c,u)=>{const h=new Lt(new ms(u,16,8),new Mc({color:new me(s).multiplyScalar(a)}));h.position.set(o,l,c),t.add(h)};n("#ffd9a0",9,5,4,5,1.1),n("#ffb060",5,-6,1,3,.8),n("#a8c4ff",4,-4,5,-6,1.3),n("#ffffff",6,2,8,-2,.6);const i=new Mo(_r),r=i.fromScene(t,.02).texture;return i.dispose(),r}qr.environment=jT();qr.environmentIntensity=.72;const p1=new Og("#9fb6ff",.35);p1.position.copy(ao).multiplyScalar(60);const m1=new Og("#ffd8a8",1.5);m1.position.set(18,16,24);const eA=new D2("#3b5585","#c8d4ec",.22),vc=new Ug("#ffb35c",0,16,1.4);vc.position.set(0,4.5,0);qr.add(p1,m1,eA);const Cr=new YT,Tr=ab(qr,Yc),an=Mb(Kc);an.group.add(vc);qr.add(an.group);const Zc=Eb(Kc);qr.add(Zc.points);const ia=bb(Kc,{onLaunch:()=>Cr.playFireworkLaunch(),onExplode:t=>Cr.playFireworkBurst(t==="heart"||t==="star"||t==="chrys")});qr.add(ia.points);let ui=0;const sr={active:!1,nextTimer:0},g1=new C(...Gn[0].auroraPrimary),_1=new C(...Gn[0].auroraSecondary);an.setTheme(Gn[0],!0);let Wu=1,Ro=1,v1=27;const G0=new C,tA=new C(0,6.9,0);function x1(){const t=window.innerWidth,e=window.innerHeight,n=t/e;Ir.aspect=n,v1=n>=1?27:27+(1/n-1)*20,Ir.updateProjectionMatrix(),_r.setSize(t,e),Fa.setSize(t,e),d1.resolution.set(t,e),Kc.value=e*Yc*.5/Math.tan(os.degToRad(Ir.fov/2))}x1();window.addEventListener("resize",x1);const nA=xt("hud"),Ii=document.querySelector(".title"),iA=xt("blessing-title"),rA=xt("blessing-subtitle"),Xu=xt("toast"),ff=xt("cam-status"),sA=xt("theme-chip"),H0=xt("theme-swatch"),aA=xt("theme-name"),$u=xt("gesture-indicator"),oA=[...document.querySelectorAll(".guide-row")],df=xt("btn-gesture"),pf=xt("btn-audio"),V0=xt("btn-preview"),lA=xt("btn-wish"),cA=xt("btn-capture"),uA=xt("btn-hide-hud"),S1=xt("restore-hud-btn"),hA=xt("hand-preview-box"),Jd=xt("hand-canvas"),Co=xt("wish-modal"),M1=xt("font-presets"),y1=xt("wish-presets"),Gr=xt("input-title"),Ps=xt("input-subtitle"),fA=xt("btn-copy-share"),dA=xt("btn-wish-reset"),pA=xt("btn-wish-cancel"),mA=xt("btn-wish-save");let W0=0;function oi(t){Xu.textContent=t,Xu.classList.add("show"),clearTimeout(W0),W0=window.setTimeout(()=>Xu.classList.remove("show"),2e3)}function Qd(t,e){ff.className=`chip action-chip ${t}`,ff.querySelector("b").textContent=e}function xc(t){for(const e of oA)e.classList.toggle("active",e.dataset.g===t)}const X0=new Set(["script","vintage","playful"]);let Hn={title:Xo,subtitle:Kd,font:Zd};function Jc(t){Ii.classList.remove("font-script","font-vintage","font-playful"),Ii.classList.add(`font-${t}`)}function gA(){let t=Xo,e=Kd,n=Zd;try{const a=localStorage.getItem(h1);if(a){const o=JSON.parse(a);o.title&&(t=o.title),o.subtitle!==void 0&&(e=o.subtitle),o.font&&X0.has(o.font)&&(n=o.font)}}catch{}const i=Fn.get("title"),r=Fn.get("subtitle"),s=Fn.get("font");Hn={title:i&&i.trim()?i.trim():t,subtitle:r!==null?r:e,font:s&&X0.has(s)?s:n},E1()}function E1(){iA.textContent=Hn.title,rA.textContent=Hn.subtitle,Jc(Hn.font)}function _A(t,e,n){Hn={title:t.trim()||Xo,subtitle:e.trim(),font:n},E1();try{localStorage.setItem(h1,JSON.stringify(Hn))}catch{}}gA();function jd(t,e=!1){const n=Gn[t];an.setTheme(n,e),aA.textContent=n.name,H0.style.background=n.swatch,H0.style.color=n.swatch,g1.set(...n.auroraPrimary),_1.set(...n.auroraSecondary),Ii.style.setProperty("--title-grad-1",n.titlePalette.grad1),Ii.style.setProperty("--title-grad-2",n.titlePalette.grad2),Ii.style.setProperty("--title-grad-3",n.titlePalette.grad3),Ii.style.setProperty("--title-glow",n.titlePalette.glow),Ii.style.setProperty("--title-accent",n.titlePalette.accent)}let mf=!1,Cl=!1;function ep(){Cl=!Cl,nA.classList.toggle("hidden",Cl),S1.classList.toggle("hidden",!Cl)}const Ot={form(){an.formTarget<.5&&Cr.playMorphShimmer(!0),an.setFormTarget(1)},scatter(){an.formTarget>.5&&Cr.playMorphShimmer(!1),an.setFormTarget(0)},toggleForm(){an.form>.5?Ot.scatter():Ot.form()},nextTheme(){ui=(ui+1)%Gn.length,jd(ui),Cr.playChime([587.33,739.99,880],.08),oi(`主题配色：${Gn[ui].name}`)},toggleSnow(){const t=Zc.toggle();Cr.playChime(t?[783.99,987.77]:[523.25,392],.07),oi(t?"❄️ 开始飘雪":"🌤️ 飘雪渐停")},toggleFireworks(){sr.active=!sr.active,sr.active?(ia.launch(3),sr.nextTimer=2.4+Math.random()*1.4,oi("🎆 烟花表演开始")):oi("🎆 烟花表演结束")},triggerWishEasterEgg(){an.triggerWishPulse(),ia.launchWishSalvo(),Cr.playWishFanfare(),Ii.classList.add("wish-flash"),window.setTimeout(()=>Ii.classList.remove("wish-flash"),1200),oi("✨ 星愿齐放：心想事成")},toggleAudio(){const t=Cr.toggle();pf.classList.toggle("active",t),pf.querySelector("span").textContent=t?"🔊":"🔇",oi(t?"🎵 圣诞八音盒与烟花音效已开启":"🔇 已静音")},toggleGesture(){Sa?(yA(),oi("🚫 已关闭摄像头手势识别")):(T1(),oi("📷 正在开启手势识别…"))},captureWallpaper(){mf=!0,oi("📸 已导出高清壁纸 PNG")}};jd(0,!0);const Po=.2,vA=.05,pn={angle:0,vel:Po,dir:1,target:Po},qn={present:!1,x:.5,y:.5,pinchAnchorY:.5,pinchBaseZoom:1,wasPinching:!1};let is=!1;function xA(t){switch(xc(t),t){case"FIST":Ot.form();break;case"OPEN":Ot.scatter();break;case"ONE":Ot.nextTheme();break;case"TWO":Ot.toggleSnow();break;case"THREE":Ot.toggleFireworks();break;case"ROCK":Ot.triggerWishEasterEgg();break}}function b1(t){const e=VT[t];$u.classList.toggle("show",t!=="NONE"),$u.querySelector(".g-ico").textContent=e.icon,$u.querySelector(".g-name").textContent=e.name}function SA(t){if(qn.present=t.present,t.present&&(qn.x=t.x,qn.y=t.y),t.present&&t.pinchActive){if(!qn.wasPinching)qn.wasPinching=!0,qn.pinchAnchorY=t.y,qn.pinchBaseZoom=Ro;else{const e=t.y-qn.pinchAnchorY;Ro=os.clamp(qn.pinchBaseZoom+e*1.4,.68,1.38)}xc("PINCH")}else{qn.wasPinching=!1;const e=t.present?t.x-.5:0,n=Math.abs(e)>vA;n&&(pn.dir=Math.sign(e)),pn.target=pn.dir*Po,xc(n?"GRAB":t.stable)}is&&Yd(Jd,t.landmarks,Gn[ui].dust)}ff.addEventListener("click",Ot.toggleGesture);df.addEventListener("click",Ot.toggleGesture);sA.addEventListener("click",Ot.nextTheme);pf.addEventListener("click",Ot.toggleAudio);cA.addEventListener("click",Ot.captureWallpaper);uA.addEventListener("click",ep);S1.addEventListener("click",ep);xt("act-form").addEventListener("click",Ot.toggleForm);xt("act-snow").addEventListener("click",Ot.toggleSnow);xt("act-fw").addEventListener("click",Ot.toggleFireworks);xt("act-wish-burst").addEventListener("click",Ot.triggerWishEasterEgg);V0.addEventListener("click",()=>{is=!is,V0.classList.toggle("active",is),hA.classList.toggle("hidden",!is),is&&Yd(Jd,void 0,Gn[ui].dust,Sa?"等待手部进入画面…":"手势识别已关闭")});let Hr=Hn.font;function tp(){for(const t of M1.querySelectorAll(".preset-pill"))t.classList.toggle("active",t.dataset.font===Hr)}JT.forEach(t=>{const e=document.createElement("button");e.type="button",e.className="preset-pill",e.dataset.font=t.id,e.textContent=t.label,e.addEventListener("click",()=>{Hr=t.id,Jc(Hr),tp()}),M1.appendChild(e)});function $o(){const t=Gr.value.trim(),e=Ps.value.trim();for(const n of y1.querySelectorAll(".preset-pill")){const i=Number(n.dataset.idx),r=f1[i];n.classList.toggle("active",!!(r&&r.title===t&&r.subtitle===e))}}f1.forEach((t,e)=>{const n=document.createElement("button");n.type="button",n.className="preset-pill",n.dataset.idx=String(e),n.textContent=t.label,n.addEventListener("click",()=>{Gr.value=t.title,Ps.value=t.subtitle,$o()}),y1.appendChild(n)});Gr.addEventListener("input",$o);Ps.addEventListener("input",$o);function MA(){Gr.value=Hn.title,Ps.value=Hn.subtitle,Hr=Hn.font,tp(),$o(),Co.classList.remove("hidden"),Gr.focus()}lA.addEventListener("click",MA);pA.addEventListener("click",()=>{Jc(Hn.font),Co.classList.add("hidden")});dA.addEventListener("click",()=>{Gr.value=Xo,Ps.value=Kd,Hr=Zd,Jc(Hr),tp(),$o()});mA.addEventListener("click",()=>{_A(Gr.value,Ps.value,Hr),Co.classList.add("hidden"),oi("✨ 祝福语与创意字体已更新")});fA.addEventListener("click",async()=>{const t=new URL(location.href);t.searchParams.delete("nocam"),t.searchParams.set("title",Gr.value.trim()||Xo),t.searchParams.set("subtitle",Ps.value.trim()),t.searchParams.set("font",Hr),t.searchParams.set("theme",String(ui));try{await navigator.clipboard.writeText(t.toString()),oi("🔗 专属分享链接已复制到剪贴板")}catch{oi("无法自动复制，请检查浏览器权限")}});window.addEventListener("keydown",t=>{if(!Co.classList.contains("hidden")){t.key==="Escape"&&Co.classList.add("hidden");return}t.repeat||(t.code==="Space"?(t.preventDefault(),Ot.toggleForm()):t.key==="1"?Ot.nextTheme():t.key==="2"?Ot.toggleSnow():t.key==="3"?Ot.toggleFireworks():t.key==="4"?Ot.triggerWishEasterEgg():t.key==="g"||t.key==="G"?Ot.toggleGesture():t.key==="m"||t.key==="M"?Ot.toggleAudio():t.key==="p"||t.key==="P"?Ot.captureWallpaper():(t.key==="h"||t.key==="H")&&ep())});let Dr=null;zr.addEventListener("pointerdown",t=>{Dr={x:t.clientX,t:performance.now()},zr.setPointerCapture(t.pointerId)});zr.addEventListener("pointermove",t=>{if(!Dr)return;const e=performance.now(),n=(t.clientX-Dr.x)/window.innerWidth;pn.angle+=n*4,pn.vel=n*4/Math.max(.001,(e-Dr.t)/1e3),Dr={x:t.clientX,t:e}});const w1=()=>{Dr&&(Dr=null,Math.abs(pn.vel)>.01&&(pn.dir=Math.sign(pn.vel)),pn.target=pn.dir*Po)};zr.addEventListener("pointerup",w1);zr.addEventListener("pointercancel",w1);zr.addEventListener("wheel",t=>{t.preventDefault(),Ro=os.clamp(Ro+t.deltaY*8e-4,.68,1.38)},{passive:!1});Fn.has("formed")?an.setFormImmediate(1):Fn.has("scatter")||setTimeout(()=>an.setFormTarget(1),1400);(Fn.has("snow")||!Fn.has("nosnow"))&&Zc.setSnowing(!0);Fn.has("theme")||Fn.set("theme","2");if(Fn.has("theme")){const t=Number(Fn.get("theme"));Number.isNaN(t)||(ui=(t%Gn.length+Gn.length)%Gn.length,jd(ui,!0))}Fn.has("nofw")||setTimeout(()=>{sr.active=!0,sr.nextTimer=.5},5200);Fn.has("ui")||document.body.classList.add("clean");let Sa=!1,lo=null;function np(){df.classList.toggle("active",Sa),df.querySelector("span").textContent=Sa?"📷":"🚫"}function T1(){lo?.dispose(),Sa=!0,np(),lo=new $T({video:xt("video"),onStatus:Qd,onGesture:xA,onCandidate:b1,onHand:SA}),lo.start()}function yA(){Sa=!1,np(),lo?.dispose(),lo=null,qn.present=!1,qn.wasPinching=!1,b1("NONE"),xc("NONE"),Qd("off","手势识别已关闭（点击开启）"),is&&Yd(Jd,void 0,Gn[ui].dust,"手势识别已关闭")}Fn.has("cam")?T1():(np(),Qd("off","键鼠模式（点击开启手势）"));const EA=new z2;let Pl=Number(Fn.get("t")||0);const $0=new Bi,q0=new me,bA=new me;function wA(){const t=Math.min(EA.getDelta(),.05);Pl+=t,qn.present||(pn.target=pn.dir*Po),Dr||(pn.vel+=(pn.target-pn.vel)*(1-Math.exp(-t*2.5)),pn.angle+=pn.vel*t),Wu+=(Ro-Wu)*(1-Math.exp(-t*6)),G0.set(0,6.3,v1*Wu),Ir.position.copy(G0),Ir.lookAt(tA),an.group.rotation.y=pn.angle,an.update(t,Pl),Zc.update(t,Pl),sr.active&&(sr.nextTimer-=t)<=0&&(ia.launch(Math.random()<.35?2:1),sr.nextTimer=1.6+Math.random()*3),ia.update(t),Tr.update(Pl,Ir),Tr.uniforms.uAuroraPrimary.value.lerp(g1,1-Math.exp(-t*2.5)),Tr.uniforms.uAuroraSecondary.value.lerp(_1,1-Math.exp(-t*2.5)),an.group.getWorldQuaternion($0).invert(),an.starGroup.quaternion.copy($0).multiply(Ir.quaternion);const e=os.smoothstep(an.form,.5,1);Tr.uniforms.uTreeGlow.value=e,Tr.uniforms.uTreeShadow.value=e*.4,Tr.uniforms.uFlash.value.copy(ia.flash),q0.set("#ff9440").lerp(bA.set(Gn[ui].lights[1]),.5),Tr.uniforms.uGlowColor.value.lerp(q0,1-Math.exp(-t*3)),vc.intensity=e*20,vc.color.copy(Tr.uniforms.uGlowColor.value),Ii.classList.toggle("show",an.form>.92),Fa.render(t),mf&&(mf=!1,KT(zr,Hn.title,Hn.subtitle,an.form>.5,Gn[ui].titlePalette,Hn.font))}_r.setAnimationLoop(wA);
