(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Aa="187",wc=0,ho=1,Rc=2,Ps=1,xl=2,Hi=3,ii=0,zt=1,wn=2,bi=0,Wi=1,uo=2,fo=3,po=4,Cc=5,Ei=100,Pc=101,Lc=102,Ic=103,Dc=104,Nc=200,Uc=201,Fc=202,Oc=203,vl=204,Ml=205,Bc=206,kc=207,zc=208,Gc=209,Hc=210,Vc=211,Wc=212,Xc=213,qc=214,Fr=0,Or=1,Br=2,Ki=3,kr=4,zr=5,Gr=6,Hr=7,Sl=0,Yc=1,Kc=2,Cn=0,yl=1,El=2,bl=3,wa=4,Tl=5,Al=6,wl=7,Rl=300,Ai=301,Zi=302,ir=303,sr=304,si=1e3,Rn=1001,Vr=1002,Rt=1003,Zc=1004,as=1005,Dt=1006,rr=1007,Gn=1008,Xt=1009,Cl=1010,Pl=1011,$i=1012,Ra=1013,xn=1014,on=1015,vn=1016,Ca=1017,Pa=1018,wi=1020,Ll=35902,Il=35899,Dl=1021,Nl=1022,pn=1023,Wn=1026,Hn=1027,Ys=1028,La=1029,ri=1030,Ia=1031,Da=1033,Ls=33776,Is=33777,Ds=33778,Ns=33779,Wr=35840,Xr=35841,qr=35842,Yr=35843,Kr=36196,Zr=37492,$r=37496,Jr=37488,Qr=37489,Os=37490,jr=37491,ea=37808,ta=37809,na=37810,ia=37811,sa=37812,ra=37813,aa=37814,oa=37815,la=37816,ca=37817,ha=37818,ua=37819,da=37820,fa=37821,pa=36492,ma=36494,ga=36495,_a=36283,xa=36284,Bs=36285,va=36286,$c=3200,ks=0,Jc=1,zn="",kt="srgb",zs="srgb-linear",Gs="linear",et="srgb",ar=7680,Qc=519,jc=512,eh=513,th=514,Ul=515,nh=516,ih=517,Fl=518,Ol=519,sh=35044,mo="300 es",ln=2e3,Ji=2001;function rh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ah(){const i=Hs("canvas");return i.style.display="block",i}const go={};function _o(...i){const e="THREE."+i.shift();console.log(e,...i)}function Bl(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=Bl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Bl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Us(...i){const e=i.join(" ");e in go||(go[e]=!0,De(...i))}function oh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const lh={[Fr]:Fr,[Br]:Gr,[kr]:kr,[Ki]:zr,[Or]:Or,[Gr]:Br,[Hr]:Hr,[zr]:Ki};class ai{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],or=Math.PI/180,Ma=180/Math.PI;function es(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function ch(i,e){return(i%e+e)%e}function lr(i,e,t){return(1-t)*i+t*e}function hh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Na(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uh(i,e){if(e.constructor===Float32Array)return i;const t=Na(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function dh(i,e){if(e.constructor===Float32Array)return i;const t=Na(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Za=class Za{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Za.prototype.isVector2=!0;let Ve=Za;class Pi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let h=n[s+0],c=n[s+1],d=n[s+2],p=n[s+3],o=r[a+0],f=r[a+1],_=r[a+2],S=r[a+3];if(p!==S||h!==o||c!==f||d!==_){let m=h*o+c*f+d*_+p*S;m<0&&(o=-o,f=-f,_=-_,S=-S,m=-m);let u=1-l;if(m<.9995){const x=Math.acos(m),b=Math.sin(x);u=Math.sin(u*x)/b,l=Math.sin(l*x)/b,h=h*u+o*l,c=c*u+f*l,d=d*u+_*l,p=p*u+S*l}else{h=h*u+o*l,c=c*u+f*l,d=d*u+_*l,p=p*u+S*l;const x=1/Math.sqrt(h*h+c*c+d*d+p*p);h*=x,c*=x,d*=x,p*=x}}e[t]=h,e[t+1]=c,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){const l=n[s],h=n[s+1],c=n[s+2],d=n[s+3],p=r[a],o=r[a+1],f=r[a+2],_=r[a+3];return e[t]=l*_+d*p+h*f-c*o,e[t+1]=h*_+d*o+c*p-l*f,e[t+2]=c*_+d*f+l*o-h*p,e[t+3]=d*_-l*p-h*o-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,h=Math.sin,c=l(n/2),d=l(s/2),p=l(r/2),o=h(n/2),f=h(s/2),_=h(r/2);switch(a){case"XYZ":this._x=o*d*p+c*f*_,this._y=c*f*p-o*d*_,this._z=c*d*_+o*f*p,this._w=c*d*p-o*f*_;break;case"YXZ":this._x=o*d*p+c*f*_,this._y=c*f*p-o*d*_,this._z=c*d*_-o*f*p,this._w=c*d*p+o*f*_;break;case"ZXY":this._x=o*d*p-c*f*_,this._y=c*f*p+o*d*_,this._z=c*d*_+o*f*p,this._w=c*d*p-o*f*_;break;case"ZYX":this._x=o*d*p-c*f*_,this._y=c*f*p+o*d*_,this._z=c*d*_-o*f*p,this._w=c*d*p+o*f*_;break;case"YZX":this._x=o*d*p+c*f*_,this._y=c*f*p+o*d*_,this._z=c*d*_-o*f*p,this._w=c*d*p-o*f*_;break;case"XZY":this._x=o*d*p-c*f*_,this._y=c*f*p-o*d*_,this._z=c*d*_+o*f*p,this._w=c*d*p+o*f*_;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],h=t[9],c=t[2],d=t[6],p=t[10],o=n+l+p;if(o>0){const f=.5/Math.sqrt(o+1);this._w=.25/f,this._x=(d-h)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>l&&n>p){const f=2*Math.sqrt(1+n-l-p);this._w=(d-h)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>p){const f=2*Math.sqrt(1+l-n-p);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(h+d)/f}else{const f=2*Math.sqrt(1+p-n-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(h+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,h=t._y,c=t._z,d=t._w;return this._x=n*d+a*l+s*c-r*h,this._y=s*d+a*h+r*l-n*c,this._z=r*d+a*c+n*h-s*l,this._w=a*d-n*l-s*h-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-t;if(l<.9995){const c=Math.acos(l),d=Math.sin(c);h=Math.sin(h*c)/d,t=Math.sin(t*c)/d,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $a=class $a{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,h=e.w,c=2*(a*s-l*n),d=2*(l*t-r*s),p=2*(r*n-a*t);return this.x=t+h*c+a*p-l*d,this.y=n+h*d+l*c-r*p,this.z=s+h*p+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,h=t.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cr.copy(this).projectOnVector(e),this.sub(cr)}reflect(e){return this.sub(cr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$a.prototype.isVector3=!0;let V=$a;const cr=new V,xo=new Pi,Ja=class Ja{constructor(e,t,n,s,r,a,l,h,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,h,c)}set(e,t,n,s,r,a,l,h,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=h,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],h=n[6],c=n[1],d=n[4],p=n[7],o=n[2],f=n[5],_=n[8],S=s[0],m=s[3],u=s[6],x=s[1],b=s[4],E=s[7],R=s[2],A=s[5],g=s[8];return r[0]=a*S+l*x+h*R,r[3]=a*m+l*b+h*A,r[6]=a*u+l*E+h*g,r[1]=c*S+d*x+p*R,r[4]=c*m+d*b+p*A,r[7]=c*u+d*E+p*g,r[2]=o*S+f*x+_*R,r[5]=o*m+f*b+_*A,r[8]=o*u+f*E+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8];return t*a*d-t*l*c-n*r*d+n*l*h+s*r*c-s*a*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8],p=d*a-l*c,o=l*h-d*r,f=c*r-a*h,_=t*p+n*o+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return e[0]=p*S,e[1]=(s*c-d*n)*S,e[2]=(l*n-s*a)*S,e[3]=o*S,e[4]=(d*t-s*h)*S,e[5]=(s*r-l*t)*S,e[6]=f*S,e[7]=(n*h-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){const h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*a+c*l)+a+e,-s*c,s*h,-s*(-c*a+h*l)+l+t,0,0,1),this}scale(e,t){return Us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hr.makeScale(e,t)),this}rotate(e){return Us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hr.makeRotation(-e)),this}translate(e,t){return Us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ja.prototype.isMatrix3=!0;let Ue=Ja;const hr=new Ue,vo=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mo=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fh(){const i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===et&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===et&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:e,whitePoint:n,transfer:Gs,toXYZ:vo,fromXYZ:Mo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:et,toXYZ:vo,fromXYZ:Mo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}const Ye=fh();function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ti(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ci;class ph{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ci===void 0&&(ci=Hs("canvas")),ci.width=e.width,ci.height=e.height;const s=ci.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ci}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pn(t[n]/255)*255):t[n]=Pn(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mh=0;class Ua{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ur(s[a].image)):r.push(ur(s[a]))}else r=ur(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ur(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ph.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}let gh=0;const dr=new V;class Nt extends ai{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=Rn,s=Rn,r=Dt,a=Gn,l=pn,h=Xt,c=Nt.DEFAULT_ANISOTROPY,d=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=es(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dr).x}get height(){return this.source.getSize(dr).y}get depth(){return this.source.getSize(dr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Rl;Nt.DEFAULT_ANISOTROPY=1;const Qa=class Qa{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,c=h[0],d=h[4],p=h[8],o=h[1],f=h[5],_=h[9],S=h[2],m=h[6],u=h[10];if(Math.abs(d-o)<.01&&Math.abs(p-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+o)<.1&&Math.abs(p+S)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,E=(f+1)/2,R=(u+1)/2,A=(d+o)/4,g=(p+S)/4,y=(_+m)/4;return b>E&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=g/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-_)*(m-_)+(p-S)*(p-S)+(o-d)*(o-d));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(p-S)/x,this.z=(o-d)/x,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qa.prototype.isVector4=!0;let ut=Qa;class _h extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ua(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends _h{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class kl extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xh extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const qs=class qs{constructor(e,t,n,s,r,a,l,h,c,d,p,o,f,_,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,h,c,d,p,o,f,_,S,m)}set(e,t,n,s,r,a,l,h,c,d,p,o,f,_,S,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=l,u[13]=h,u[2]=c,u[6]=d,u[10]=p,u[14]=o,u[3]=f,u[7]=_,u[11]=S,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qs().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/hi.setFromMatrixColumn(e,0).length(),r=1/hi.setFromMatrixColumn(e,1).length(),a=1/hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),c=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){const o=a*d,f=a*p,_=l*d,S=l*p;t[0]=h*d,t[4]=-h*p,t[8]=c,t[1]=f+_*c,t[5]=o-S*c,t[9]=-l*h,t[2]=S-o*c,t[6]=_+f*c,t[10]=a*h}else if(e.order==="YXZ"){const o=h*d,f=h*p,_=c*d,S=c*p;t[0]=o+S*l,t[4]=_*l-f,t[8]=a*c,t[1]=a*p,t[5]=a*d,t[9]=-l,t[2]=f*l-_,t[6]=S+o*l,t[10]=a*h}else if(e.order==="ZXY"){const o=h*d,f=h*p,_=c*d,S=c*p;t[0]=o-S*l,t[4]=-a*p,t[8]=_+f*l,t[1]=f+_*l,t[5]=a*d,t[9]=S-o*l,t[2]=-a*c,t[6]=l,t[10]=a*h}else if(e.order==="ZYX"){const o=a*d,f=a*p,_=l*d,S=l*p;t[0]=h*d,t[4]=_*c-f,t[8]=o*c+S,t[1]=h*p,t[5]=S*c+o,t[9]=f*c-_,t[2]=-c,t[6]=l*h,t[10]=a*h}else if(e.order==="YZX"){const o=a*h,f=a*c,_=l*h,S=l*c;t[0]=h*d,t[4]=S-o*p,t[8]=_*p+f,t[1]=p,t[5]=a*d,t[9]=-l*d,t[2]=-c*d,t[6]=f*p+_,t[10]=o-S*p}else if(e.order==="XZY"){const o=a*h,f=a*c,_=l*h,S=l*c;t[0]=h*d,t[4]=-p,t[8]=c*d,t[1]=o*p+S,t[5]=a*d,t[9]=f*p-_,t[2]=_*p-f,t[6]=l*d,t[10]=S*p+o}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vh,e,Mh)}lookAt(e,t,n){const s=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Dn.crossVectors(n,Vt),Dn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Dn.crossVectors(n,Vt)),Dn.normalize(),os.crossVectors(Vt,Dn),s[0]=Dn.x,s[4]=os.x,s[8]=Vt.x,s[1]=Dn.y,s[5]=os.y,s[9]=Vt.y,s[2]=Dn.z,s[6]=os.z,s[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],h=n[8],c=n[12],d=n[1],p=n[5],o=n[9],f=n[13],_=n[2],S=n[6],m=n[10],u=n[14],x=n[3],b=n[7],E=n[11],R=n[15],A=s[0],g=s[4],y=s[8],D=s[12],P=s[1],F=s[5],G=s[9],$=s[13],N=s[2],Z=s[6],te=s[10],Y=s[14],B=s[3],L=s[7],O=s[11],z=s[15];return r[0]=a*A+l*P+h*N+c*B,r[4]=a*g+l*F+h*Z+c*L,r[8]=a*y+l*G+h*te+c*O,r[12]=a*D+l*$+h*Y+c*z,r[1]=d*A+p*P+o*N+f*B,r[5]=d*g+p*F+o*Z+f*L,r[9]=d*y+p*G+o*te+f*O,r[13]=d*D+p*$+o*Y+f*z,r[2]=_*A+S*P+m*N+u*B,r[6]=_*g+S*F+m*Z+u*L,r[10]=_*y+S*G+m*te+u*O,r[14]=_*D+S*$+m*Y+u*z,r[3]=x*A+b*P+E*N+R*B,r[7]=x*g+b*F+E*Z+R*L,r[11]=x*y+b*G+E*te+R*O,r[15]=x*D+b*$+E*Y+R*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],h=e[9],c=e[13],d=e[2],p=e[6],o=e[10],f=e[14],_=e[3],S=e[7],m=e[11],u=e[15],x=h*f-c*o,b=l*f-c*p,E=l*o-h*p,R=a*f-c*d,A=a*o-h*d,g=a*p-l*d;return t*(S*x-m*b+u*E)-n*(_*x-m*R+u*A)+s*(_*b-S*R+u*g)-r*(_*E-S*A+m*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],h=e[2],c=e[6],d=e[10];return t*(a*d-l*c)-n*(r*d-l*h)+s*(r*c-a*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],c=e[7],d=e[8],p=e[9],o=e[10],f=e[11],_=e[12],S=e[13],m=e[14],u=e[15],x=t*l-n*a,b=t*h-s*a,E=t*c-r*a,R=n*h-s*l,A=n*c-r*l,g=s*c-r*h,y=d*S-p*_,D=d*m-o*_,P=d*u-f*_,F=p*m-o*S,G=p*u-f*S,$=o*u-f*m,N=x*$-b*G+E*F+R*P-A*D+g*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Z=1/N;return e[0]=(l*$-h*G+c*F)*Z,e[1]=(s*G-n*$-r*F)*Z,e[2]=(S*g-m*A+u*R)*Z,e[3]=(o*A-p*g-f*R)*Z,e[4]=(h*P-a*$-c*D)*Z,e[5]=(t*$-s*P+r*D)*Z,e[6]=(m*E-_*g-u*b)*Z,e[7]=(d*g-o*E+f*b)*Z,e[8]=(a*G-l*P+c*y)*Z,e[9]=(n*P-t*G-r*y)*Z,e[10]=(_*A-S*E+u*x)*Z,e[11]=(p*E-d*A-f*x)*Z,e[12]=(l*D-a*F-h*y)*Z,e[13]=(t*F-n*D+s*y)*Z,e[14]=(S*b-_*R-m*x)*Z,e[15]=(d*R-p*b+o*x)*Z,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,h=e.z,c=r*a,d=r*l;return this.set(c*a+n,c*l-s*h,c*h+s*l,0,c*l+s*h,d*l+n,d*h-s*a,0,c*h-s*l,d*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,l=t._z,h=t._w,c=r+r,d=a+a,p=l+l,o=r*c,f=r*d,_=r*p,S=a*d,m=a*p,u=l*p,x=h*c,b=h*d,E=h*p,R=n.x,A=n.y,g=n.z;return s[0]=(1-(S+u))*R,s[1]=(f+E)*R,s[2]=(_-b)*R,s[3]=0,s[4]=(f-E)*A,s[5]=(1-(o+u))*A,s[6]=(m+x)*A,s[7]=0,s[8]=(_+b)*g,s[9]=(m-x)*g,s[10]=(1-(o+S))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hi.set(s[0],s[1],s[2]).length();const l=hi.set(s[4],s[5],s[6]).length(),h=hi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),tn.copy(this);const c=1/a,d=1/l,p=1/h;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=d,tn.elements[5]*=d,tn.elements[6]*=d,tn.elements[8]*=p,tn.elements[9]*=p,tn.elements[10]*=p,t.setFromRotationMatrix(tn),n.x=a,n.y=l,n.z=h,this}makePerspective(e,t,n,s,r,a,l=ln,h=!1){const c=this.elements,d=2*r/(t-e),p=2*r/(n-s),o=(t+e)/(t-e),f=(n+s)/(n-s);let _,S;if(h)_=r/(a-r),S=a*r/(a-r);else if(l===ln)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(l===Ji)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=o,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=ln,h=!1){const c=this.elements,d=2/(t-e),p=2/(n-s),o=-(t+e)/(t-e),f=-(n+s)/(n-s);let _,S;if(h)_=1/(a-r),S=a/(a-r);else if(l===ln)_=-2/(a-r),S=-(a+r)/(a-r);else if(l===Ji)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=0,c[12]=o,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};qs.prototype.isMatrix4=!0;let it=qs;const hi=new V,tn=new it,vh=new V(0,0,0),Mh=new V(1,1,1),Dn=new V,os=new V,Vt=new V,So=new it,yo=new Pi;class Xn{constructor(e=0,t=0,n=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],l=s[8],h=s[1],c=s[5],d=s[9],p=s[2],o=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ke(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(o,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return So.makeRotationFromQuaternion(e),this.setFromRotationMatrix(So,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yo.setFromEuler(this),this.setFromQuaternion(yo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class Fa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sh=0;const Eo=new V,ui=new Pi,Sn=new it,ls=new V,Ni=new V,yh=new V,Eh=new Pi,bo=new V(1,0,0),To=new V(0,1,0),Ao=new V(0,0,1),wo={type:"added"},bh={type:"removed"},di={type:"childadded",child:null},fr={type:"childremoved",child:null};class bt extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new V,t=new Xn,n=new Pi,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Ue}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.multiply(ui),this}rotateOnWorldAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.premultiply(ui),this}rotateX(e){return this.rotateOnAxis(bo,e)}rotateY(e){return this.rotateOnAxis(To,e)}rotateZ(e){return this.rotateOnAxis(Ao,e)}translateOnAxis(e,t){return Eo.copy(e).applyQuaternion(this.quaternion),this.position.add(Eo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bo,e)}translateY(e){return this.translateOnAxis(To,e)}translateZ(e){return this.translateOnAxis(Ao,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ls.copy(e):ls.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Ni,ls,this.up):Sn.lookAt(ls,Ni,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),ui.setFromRotationMatrix(Sn),this.quaternion.premultiply(ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wo),di.child=e,this.dispatchEvent(di),di.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bh),fr.child=e,this.dispatchEvent(fr),fr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wo),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,e,yh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,Eh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const h=l.shapes;if(Array.isArray(h))for(let c=0,d=h.length;c<d;c++){const p=h[c];r(e.shapes,p)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let h=0,c=this.material.length;h<c;h++)l.push(r(e.materials,this.material[h]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const h=this.animations[l];s.animations.push(r(e.animations,h))}}if(t){const l=a(e.geometries),h=a(e.materials),c=a(e.textures),d=a(e.images),p=a(e.shapes),o=a(e.skeletons),f=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),o.length>0&&(n.skeletons=o),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){const h=[];for(const c in l){const d=l[c];delete d.metadata,h.push(d)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bt.DEFAULT_UP=new V(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class He extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Th={type:"move"};class pr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const l=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const m=t.getJointPose(S,n),u=this._getHandJoint(c,S);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],o=d.position.distanceTo(p.position),f=.02,_=.005;c.inputState.pinching&&o>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Th)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new He;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function mr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=ch(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=mr(a,r,e+1/3),this.g=mr(a,r,e),this.b=mr(a,r,e-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=zl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return Ye.workingToColorSpace(It.copy(this),e),Math.round(Ke(It.r*255,0,255))*65536+Math.round(Ke(It.g*255,0,255))*256+Math.round(Ke(It.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(It.copy(this),t);const n=It.r,s=It.g,r=It.b,a=Math.max(n,s,r),l=Math.min(n,s,r);let h,c;const d=(l+a)/2;if(l===a)h=0,c=0;else{const p=a-l;switch(c=d<=.5?p/(a+l):p/(2-a-l),a){case n:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-n)/p+2;break;case r:h=(n-s)/p+4;break}h/=6}return e.h=h,e.s=c,e.l=d,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=kt){Ye.workingToColorSpace(It.copy(this),e);const t=It.r,n=It.g,s=It.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(cs);const n=lr(Nn.h,cs.h,t),s=lr(Nn.s,cs.s,t),r=lr(Nn.l,cs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new Fe;Fe.NAMES=zl;class Ks{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new Ks(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gl extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const nn=new V,yn=new V,gr=new V,En=new V,fi=new V,pi=new V,Ro=new V,_r=new V,xr=new V,vr=new V,Mr=new ut,Sr=new ut,yr=new ut;class an{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),nn.subVectors(e,t),s.cross(nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){nn.subVectors(s,t),yn.subVectors(n,t),gr.subVectors(e,t);const a=nn.dot(nn),l=nn.dot(yn),h=nn.dot(gr),c=yn.dot(yn),d=yn.dot(gr),p=a*c-l*l;if(p===0)return r.set(0,0,0),null;const o=1/p,f=(c*h-l*d)*o,_=(a*d-l*h)*o;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,n,s,r,a,l,h){return this.getBarycoord(e,t,n,s,En)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,En.x),h.addScaledVector(a,En.y),h.addScaledVector(l,En.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mr.setScalar(0),Sr.setScalar(0),yr.setScalar(0),Mr.fromBufferAttribute(e,t),Sr.fromBufferAttribute(e,n),yr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mr,r.x),a.addScaledVector(Sr,r.y),a.addScaledVector(yr,r.z),a}static isFrontFacing(e,t,n,s){return nn.subVectors(n,t),yn.subVectors(e,t),nn.cross(yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),nn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return an.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return an.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return an.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return an.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return an.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,l;fi.subVectors(s,n),pi.subVectors(r,n),_r.subVectors(e,n);const h=fi.dot(_r),c=pi.dot(_r);if(h<=0&&c<=0)return t.copy(n);xr.subVectors(e,s);const d=fi.dot(xr),p=pi.dot(xr);if(d>=0&&p<=d)return t.copy(s);const o=h*p-d*c;if(o<=0&&h>=0&&d<=0&&h-d>0)return a=h/(h-d),t.copy(n).addScaledVector(fi,a);vr.subVectors(e,r);const f=fi.dot(vr),_=pi.dot(vr);if(_>=0&&f<=_)return t.copy(r);const S=f*c-h*_;if(S<=0&&c>=0&&_<=0)return l=c/(c-_),t.copy(n).addScaledVector(pi,l);const m=d*_-f*p;if(m<=0&&p-d>=0&&f-_>=0)return Ro.subVectors(r,s),l=(p-d)/(p-d+(f-_)),t.copy(s).addScaledVector(Ro,l);const u=1/(m+S+o);return a=S*u,l=o*u,t.copy(n).addScaledVector(fi,a).addScaledVector(pi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class oi{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(e.matrixWorld),this.expandByPoint(sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hs.copy(n.boundingBox)),hs.applyMatrix4(e.matrixWorld),this.union(hs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sn),sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ui),us.subVectors(this.max,Ui),mi.subVectors(e.a,Ui),gi.subVectors(e.b,Ui),_i.subVectors(e.c,Ui),Un.subVectors(gi,mi),Fn.subVectors(_i,gi),$n.subVectors(mi,_i);let t=[0,-Un.z,Un.y,0,-Fn.z,Fn.y,0,-$n.z,$n.y,Un.z,0,-Un.x,Fn.z,0,-Fn.x,$n.z,0,-$n.x,-Un.y,Un.x,0,-Fn.y,Fn.x,0,-$n.y,$n.x,0];return!Er(t,mi,gi,_i,us)||(t=[1,0,0,0,1,0,0,0,1],!Er(t,mi,gi,_i,us))?!1:(ds.crossVectors(Un,Fn),t=[ds.x,ds.y,ds.z],Er(t,mi,gi,_i,us))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const bn=[new V,new V,new V,new V,new V,new V,new V,new V],sn=new V,hs=new oi,mi=new V,gi=new V,_i=new V,Un=new V,Fn=new V,$n=new V,Ui=new V,us=new V,ds=new V,Jn=new V;function Er(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Jn.fromArray(i,r);const l=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),h=e.dot(Jn),c=t.dot(Jn),d=n.dot(Jn);if(Math.max(-Math.max(h,c,d),Math.min(h,c,d))>l)return!1}return!0}const pt=new V,fs=new Ve;let Ah=0;class Vn extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ah++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?Na(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.applyMatrix3(e),this.setXY(t,fs.x,fs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):dh(e,this.array)}}class Hl extends Vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vl extends Vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends Vn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const wh=new oi,Fi=new V,br=new V;class ts{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):wh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fi.subVectors(e,this.center);const t=Fi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fi.copy(e.center).add(br)),this.expandByPoint(Fi.copy(e.center).sub(br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Rh=0;const $t=new it,Tr=new bt,xi=new V,Wt=new oi,Oi=new oi,Et=new V;class jt extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rh(e)?Vl:Hl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return Tr.lookAt(e),Tr.updateMatrix(),this.applyMatrix4(Tr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Wt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Oi.setFromBufferAttribute(l),this.morphTargetsRelative?(Et.addVectors(Wt.min,Oi.min),Wt.expandByPoint(Et),Et.addVectors(Wt.max,Oi.max),Wt.expandByPoint(Et)):(Wt.expandByPoint(Oi.min),Wt.expandByPoint(Oi.max))}Wt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Et.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Et));if(t)for(let r=0,a=t.length;r<a;r++){const l=t[r],h=this.morphTargetsRelative;for(let c=0,d=l.count;c<d;c++)Et.fromBufferAttribute(l,c),h&&(xi.fromBufferAttribute(e,c),Et.add(xi)),s=Math.max(s,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const l=[],h=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new V,h[D]=new V;const d=new V,p=new V,o=new V,f=new Ve,_=new Ve,S=new Ve,m=new V,u=new V;function x(D,P,F){c[D]=c[P]=c[F]=1,d.fromBufferAttribute(n,D),p.fromBufferAttribute(n,P),o.fromBufferAttribute(n,F),f.fromBufferAttribute(r,D),_.fromBufferAttribute(r,P),S.fromBufferAttribute(r,F),p.sub(d),o.sub(d),_.sub(f),S.sub(f);const G=1/(_.x*S.y-S.x*_.y);isFinite(G)&&(m.copy(p).multiplyScalar(S.y).addScaledVector(o,-_.y).multiplyScalar(G),u.copy(o).multiplyScalar(_.x).addScaledVector(p,-S.x).multiplyScalar(G),l[D].add(m),l[P].add(m),l[F].add(m),h[D].add(u),h[P].add(u),h[F].add(u))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,P=b.length;D<P;++D){const F=b[D],G=F.start,$=F.count;for(let N=G,Z=G+$;N<Z;N+=3)x(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const E=new V,R=new V,A=new V,g=new V;function y(D){A.fromBufferAttribute(s,D),g.copy(A);const P=l[D];E.copy(P),E.sub(A.multiplyScalar(A.dot(P))).normalize(),R.crossVectors(g,P);const G=R.dot(h[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,G)}for(let D=0,P=n.count;D<P;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let o=0,f=n.count;o<f;o++)n.setXYZ(o,0,0,0);const s=new V,r=new V,a=new V,l=new V,h=new V,c=new V,d=new V,p=new V;if(e)for(let o=0,f=e.count;o<f;o+=3){const _=e.getX(o+0),S=e.getX(o+1),m=e.getX(o+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),l.add(d),h.add(d),c.add(d),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(S,h.x,h.y,h.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let o=0,f=t.count;o<f;o+=3)s.fromBufferAttribute(t,o+0),r.fromBufferAttribute(t,o+1),a.fromBufferAttribute(t,o+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),n.setXYZ(o+0,d.x,d.y,d.z),n.setXYZ(o+1,d.x,d.y,d.z),n.setXYZ(o+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(l,h){const c=l.array,d=l.itemSize,p=l.normalized,o=new c.constructor(h.length*d);let f=0,_=0;for(let S=0,m=h.length;S<m;S++){l.isInterleavedBufferAttribute?f=h[S]*l.data.stride+l.offset:f=h[S]*d;for(let u=0;u<d;u++)o[_++]=c[f++]}return new Vn(o,d,p)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new jt,n=this.index.array,s=this.attributes;for(const l in s){const h=s[l],c=e(h,n);t.setAttribute(l,c)}const r=this.morphAttributes;for(const l in r){const h=[],c=r[l];for(let d=0,p=c.length;d<p;d++){const o=c[d],f=e(o,n);h.push(f)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,h=a.length;l<h;l++){const c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const c=n[h];e.data.attributes[h]=c.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const c=this.morphAttributes[h],d=[];for(let p=0,o=c.length;p<o;p++){const f=c[p];d.push(f.toJSON(e.data))}d.length>0&&(s[h]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],p=r[c];for(let o=0,f=p.length;o<f;o++)d.push(p[o].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ar=new V,Ch=new V,Ph=new Ue;class kn{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ar.subVectors(n,t).cross(Ch.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ar),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ph.getNormalMatrix(e),s=this.coplanarPoint(Ar).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Lh=0;class Li extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Wi,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=Ml,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const l in r){const h=r[l];delete h.metadata,a.push(h)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Tn=new V,wr=new V,ps=new V,ms=new V;class Wl{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wr.copy(e).add(t).multiplyScalar(.5),ps.copy(t).sub(e).normalize(),ms.copy(this.origin).sub(wr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ps),l=ms.dot(this.direction),h=-ms.dot(ps),c=ms.lengthSq(),d=Math.abs(1-a*a);let p,o,f,_;if(d>0)if(p=a*h-l,o=a*l-h,_=r*d,p>=0)if(o>=-_)if(o<=_){const S=1/d;p*=S,o*=S,f=p*(p+a*o+2*l)+o*(a*p+o+2*h)+c}else o=r,p=Math.max(0,-(a*o+l)),f=-p*p+o*(o+2*h)+c;else o=-r,p=Math.max(0,-(a*o+l)),f=-p*p+o*(o+2*h)+c;else o<=-_?(p=Math.max(0,-(-a*r+l)),o=p>0?-r:Math.min(Math.max(-r,-h),r),f=-p*p+o*(o+2*h)+c):o<=_?(p=0,o=Math.min(Math.max(-r,-h),r),f=o*(o+2*h)+c):(p=Math.max(0,-(a*r+l)),o=p>0?r:Math.min(Math.max(-r,-h),r),f=-p*p+o*(o+2*h)+c);else o=a>0?-r:r,p=Math.max(0,-(a*o+l)),f=-p*p+o*(o+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(wr).addScaledVector(ps,o),f}intersectSphere(e,t){if(e.radius<0)return null;Tn.subVectors(e.center,this.origin);const n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,h;const c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,o=this.origin;return c>=0?(n=(e.min.x-o.x)*c,s=(e.max.x-o.x)*c):(n=(e.max.x-o.x)*c,s=(e.min.x-o.x)*c),d>=0?(r=(e.min.y-o.y)*d,a=(e.max.y-o.y)*d):(r=(e.max.y-o.y)*d,a=(e.min.y-o.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(e.min.z-o.z)*p,h=(e.max.z-o.z)*p):(l=(e.max.z-o.z)*p,h=(e.min.z-o.z)*p),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,l=this.direction,h=l.x,c=l.y,d=l.z,p=e.x-a.x,o=e.y-a.y,f=e.z-a.z,_=t.x-a.x,S=t.y-a.y,m=t.z-a.z,u=n.x-a.x,x=n.y-a.y,b=n.z-a.z,E=Math.abs(h),R=Math.abs(c),A=Math.abs(d);let g,y,D,P,F,G,$,N,Z,te,Y,B;if(E>=R&&E>=A?(D=h,G=p,Z=_,B=u,h>=0?(g=c,y=d,P=o,F=f,$=S,N=m,te=x,Y=b):(g=d,y=c,P=f,F=o,$=m,N=S,te=b,Y=x)):R>=A?(D=c,G=o,Z=S,B=x,c>=0?(g=d,y=h,P=f,F=p,$=m,N=_,te=b,Y=u):(g=h,y=d,P=p,F=f,$=_,N=m,te=u,Y=b)):(D=d,G=f,Z=m,B=b,d>=0?(g=h,y=c,P=p,F=o,$=_,N=S,te=u,Y=x):(g=c,y=h,P=o,F=p,$=S,N=_,te=x,Y=u)),D===0)return null;const L=g/D,O=y/D,z=1/D,K=P-L*G,Q=F-O*G,H=$-L*Z,ae=N-O*Z,oe=te-L*B,Ee=Y-O*B,xe=oe*ae-Ee*H,Ie=K*Ee-Q*oe,dt=H*Q-ae*K;if(s){if(xe<0||Ie<0||dt<0)return null}else if((xe<0||Ie<0||dt<0)&&(xe>0||Ie>0||dt>0))return null;const Le=xe+Ie+dt;if(Le===0)return null;const Qe=z*(xe*G+Ie*Z+dt*B);return(Le>0?Qe<0:Qe>0)?null:this.at(Qe/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xl extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Co=new it,Qn=new Wl,gs=new ts,Po=new V,_s=new V,xs=new V,vs=new V,Rr=new V,Ms=new V,Lo=new V,Ss=new V;class Ht extends bt{constructor(e=new jt,t=new Xl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){Ms.set(0,0,0);for(let h=0,c=r.length;h<c;h++){const d=l[h],p=r[h];d!==0&&(Rr.fromBufferAttribute(p,e),a?Ms.addScaledVector(Rr,d):Ms.addScaledVector(Rr.sub(t),d))}t.add(Ms)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gs.copy(n.boundingSphere),gs.applyMatrix4(r),Qn.copy(e.ray).recast(e.near),!(gs.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(gs,Po)===null||Qn.origin.distanceToSquared(Po)>(e.far-e.near)**2))&&(Co.copy(r).invert(),Qn.copy(e.ray).applyMatrix4(Co),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,o=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,S=o.length;_<S;_++){const m=o[_],u=a[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=x,R=b;E<R;E+=3){const A=l.getX(E),g=l.getX(E+1),y=l.getX(E+2);s=ys(this,u,e,n,c,d,p,A,g,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let m=_,u=S;m<u;m+=3){const x=l.getX(m),b=l.getX(m+1),E=l.getX(m+2);s=ys(this,a,e,n,c,d,p,x,b,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let _=0,S=o.length;_<S;_++){const m=o[_],u=a[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(h.count,Math.min(m.start+m.count,f.start+f.count));for(let E=x,R=b;E<R;E+=3){const A=E,g=E+1,y=E+2;s=ys(this,u,e,n,c,d,p,A,g,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),S=Math.min(h.count,f.start+f.count);for(let m=_,u=S;m<u;m+=3){const x=m,b=m+1,E=m+2;s=ys(this,a,e,n,c,d,p,x,b,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Ih(i,e,t,n,s,r,a,l){let h;if(e.side===zt?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,e.side===ii,l),h===null)return null;Ss.copy(l),Ss.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ss);return c<t.near||c>t.far?null:{distance:c,point:Ss.clone(),object:i}}function ys(i,e,t,n,s,r,a,l,h,c){i.getVertexPosition(l,_s),i.getVertexPosition(h,xs),i.getVertexPosition(c,vs);const d=Ih(i,e,t,n,_s,xs,vs,Lo);if(d){const p=new V;an.getBarycoord(Lo,_s,xs,vs,p),s&&(d.uv=an.getInterpolatedAttribute(s,l,h,c,p,new Ve)),r&&(d.uv1=an.getInterpolatedAttribute(r,l,h,c,p,new Ve)),a&&(d.normal=an.getInterpolatedAttribute(a,l,h,c,p,new V),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const o={a:l,b:h,c,normal:new V,materialIndex:0};an.getNormal(_s,xs,vs,o.normal),d.face=o,d.barycoord=p}return d}class Oa extends Nt{constructor(e=null,t=1,n=1,s,r,a,l,h,c=Rt,d=Rt,p,o){super(null,a,l,h,c,d,s,r,p,o),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Io extends Vn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const vi=new it,Do=new it,Es=[],No=new oi,Dh=new it,Bi=new Ht,ki=new ts;class ke extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vi),No.copy(e.boundingBox).applyMatrix4(vi),this.boundingBox.union(No)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vi),ki.copy(e.boundingSphere).applyMatrix4(vi),this.boundingSphere.union(ki)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Bi.geometry=this.geometry,Bi.material=this.material,Bi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ki.copy(this.boundingSphere),ki.applyMatrix4(n),e.ray.intersectsSphere(ki)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vi),Do.multiplyMatrices(n,vi),Bi.matrixWorld=Do,Bi.raycast(e,Es);for(let a=0,l=Es.length;a<l;a++){const h=Es[a];h.instanceId=r,h.object=this,t.push(h)}Es.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(s*this.count),s,this.count,Ys,on));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const l=this.geometry.morphTargetsRelative?1:1-a,h=s*e;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const jn=new ts,Nh=new Ve(.5,.5),bs=new V;class Qi{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){const s=this.planes,r=e.elements,a=r[0],l=r[1],h=r[2],c=r[3],d=r[4],p=r[5],o=r[6],f=r[7],_=r[8],S=r[9],m=r[10],u=r[11],x=r[12],b=r[13],E=r[14],R=r[15];if(s[0].setComponents(c-a,f-d,u-_,R-x).normalize(),s[1].setComponents(c+a,f+d,u+_,R+x).normalize(),s[2].setComponents(c+l,f+p,u+S,R+b).normalize(),s[3].setComponents(c-l,f-p,u-S,R-b).normalize(),n)s[4].setComponents(h,o,m,E).normalize(),s[5].setComponents(c-h,f-o,u-m,R-E).normalize();else if(s[4].setComponents(c-h,f-o,u-m,R-E).normalize(),t===ln)s[5].setComponents(c+h,f+o,u+m,R+E).normalize();else if(t===Ji)s[5].setComponents(h,o,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(e){jn.center.set(0,0,0);const t=Nh.distanceTo(e.center);return jn.radius=.7071067811865476+t,jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(bs.x=s.normal.x>0?e.max.x:e.min.x,bs.y=s.normal.y>0?e.max.y:e.min.y,bs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Uo=new it;class Ba{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Uo.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(Uo,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Ba().copy(this)}}class ql extends Nt{constructor(e=[],t=Ai,n,s,r,a,l,h,c,d){super(e,t,n,s,r,a,l,h,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ka extends Nt{constructor(e,t,n,s,r,a,l,h,c){super(e,t,n,s,r,a,l,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ri extends Nt{constructor(e,t,n=xn,s,r,a,l=Rt,h=Rt,c,d=Wn,p=1){if(d!==Wn&&d!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const o={width:e,height:t,depth:p};super(o,s,r,a,l,h,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Yl extends Ri{constructor(e,t=xn,n=Ai,s,r,a=Rt,l=Rt,h,c=Wn){const d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,l,h,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Kl extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class li extends jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const h=[],c=[],d=[],p=[];let o=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2));function _(S,m,u,x,b,E,R,A,g,y,D){const P=E/g,F=R/y,G=E/2,$=R/2,N=A/2,Z=g+1,te=y+1;let Y=0,B=0;const L=new V;for(let O=0;O<te;O++){const z=O*F-$;for(let K=0;K<Z;K++){const Q=K*P-G;L[S]=Q*x,L[m]=z*b,L[u]=N,c.push(L.x,L.y,L.z),L[S]=0,L[m]=0,L[u]=A>0?1:-1,d.push(L.x,L.y,L.z),p.push(K/g),p.push(1-O/y),Y+=1}}for(let O=0;O<y;O++)for(let z=0;z<g;z++){const K=o+z+Z*O,Q=o+z+Z*(O+1),H=o+(z+1)+Z*(O+1),ae=o+(z+1)+Z*O;h.push(K,Q,ae),h.push(Q,H,ae),B+=6}l.addGroup(f,B,D),f+=B,o+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class za extends jt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],l=[],h=[],c=[],d=t/2,p=Math.PI/2*e,o=t,f=2*p+o,_=n*2+r,S=s+1,m=new V,u=new V;for(let x=0;x<=_;x++){let b=0,E=0,R=0,A=0;if(x<=n){const D=x/n,P=D*Math.PI/2;E=-d-e*Math.cos(P),R=e*Math.sin(P),A=-e*Math.cos(P),b=D*p}else if(x<=n+r){const D=(x-n)/r;E=-d+D*t,R=e,A=0,b=p+D*o}else{const D=(x-n-r)/n,P=D*Math.PI/2;E=d+e*Math.sin(P),R=e*Math.cos(P),A=e*Math.sin(P),b=p+o+D*p}const g=Math.max(0,Math.min(1,b/f));let y=0;x===0?y=.5/s:x===_&&(y=-.5/s);for(let D=0;D<=s;D++){const P=D/s,F=P*Math.PI*2,G=Math.sin(F),$=Math.cos(F);u.x=-R*$,u.y=E,u.z=R*G,l.push(u.x,u.y,u.z),m.set(-R*$,A,R*G),m.normalize(),h.push(m.x,m.y,m.z),c.push(P+y,g)}if(x>0){const D=(x-1)*S;for(let P=0;P<s;P++){const F=D+P,G=D+P+1,$=x*S+P,N=x*S+P+1;a.push(F,G,$),a.push(G,N,$)}}}this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new za(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ji extends jt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],p=[],o=[],f=[];let _=0;const S=[],m=n/2;let u=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(f,2));function x(){const E=new V,R=new V;let A=0;const g=(t-e)/n;for(let y=0;y<=r;y++){const D=[],P=y/r,F=P*(t-e)+e;for(let G=0;G<=s;G++){const $=G/s,N=$*h+l,Z=Math.sin(N),te=Math.cos(N);R.x=F*Z,R.y=-P*n+m,R.z=F*te,p.push(R.x,R.y,R.z),E.set(Z,g,te).normalize(),o.push(E.x,E.y,E.z),f.push($,1-P),D.push(_++)}S.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){const P=S[D][y],F=S[D+1][y],G=S[D+1][y+1],$=S[D][y+1];(e>0||D!==0)&&(d.push(P,F,$),A+=3),(t>0||D!==r-1)&&(d.push(F,G,$),A+=3)}c.addGroup(u,A,0),u+=A}function b(E){const R=_,A=new Ve,g=new V;let y=0;const D=E===!0?e:t,P=E===!0?1:-1;for(let G=1;G<=s;G++)p.push(0,m*P,0),o.push(0,P,0),f.push(.5,.5),_++;const F=_;for(let G=0;G<=s;G++){const N=G/s*h+l,Z=Math.cos(N),te=Math.sin(N);g.x=D*te,g.y=m*P,g.z=D*Z,p.push(g.x,g.y,g.z),o.push(0,P,0),A.x=Z*.5+.5,A.y=te*.5*P+.5,f.push(A.x,A.y),_++}for(let G=0;G<s;G++){const $=R+G,N=F+G;E===!0?d.push(N,N+1,$):d.push(N+1,N,$),y+=3}c.addGroup(u,y,E===!0?1:2),u+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xi extends ji{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new Xi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zs extends jt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];l(s),c(n),d(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(x){const b=new V,E=new V,R=new V;for(let A=0;A<t.length;A+=3)f(t[A+0],b),f(t[A+1],E),f(t[A+2],R),h(b,E,R,x)}function h(x,b,E,R){const A=R+1,g=[];for(let y=0;y<=A;y++){g[y]=[];const D=x.clone().lerp(E,y/A),P=b.clone().lerp(E,y/A),F=A-y;for(let G=0;G<=F;G++)G===0&&y===A?g[y][G]=D:g[y][G]=D.clone().lerp(P,G/F)}for(let y=0;y<A;y++)for(let D=0;D<2*(A-y)-1;D++){const P=Math.floor(D/2);D%2===0?(o(g[y][P+1]),o(g[y+1][P]),o(g[y][P])):(o(g[y][P+1]),o(g[y+1][P+1]),o(g[y+1][P]))}}function c(x){const b=new V;for(let E=0;E<r.length;E+=3)b.x=r[E+0],b.y=r[E+1],b.z=r[E+2],b.normalize().multiplyScalar(x),r[E+0]=b.x,r[E+1]=b.y,r[E+2]=b.z}function d(){const x=new V;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const E=m(x)/2/Math.PI+.5,R=u(x)/Math.PI+.5;a.push(E,1-R)}_(),p()}function p(){for(let x=0;x<a.length;x+=6){const b=a[x+0],E=a[x+2],R=a[x+4],A=Math.max(b,E,R),g=Math.min(b,E,R);A>.9&&g<.1&&(b<.2&&(a[x+0]+=1),E<.2&&(a[x+2]+=1),R<.2&&(a[x+4]+=1))}}function o(x){r.push(x.x,x.y,x.z)}function f(x,b){const E=x*3;b.x=e[E+0],b.y=e[E+1],b.z=e[E+2]}function _(){const x=new V,b=new V,E=new V,R=new V,A=new Ve,g=new Ve,y=new Ve;for(let D=0,P=0;D<r.length;D+=9,P+=6){x.set(r[D+0],r[D+1],r[D+2]),b.set(r[D+3],r[D+4],r[D+5]),E.set(r[D+6],r[D+7],r[D+8]),A.set(a[P+0],a[P+1]),g.set(a[P+2],a[P+3]),y.set(a[P+4],a[P+5]),R.copy(x).add(b).add(E).divideScalar(3);const F=m(R);S(A,P+0,x,F),S(g,P+2,b,F),S(y,P+4,E,F)}}function S(x,b,E,R){R<0&&x.x===1&&(a[b]=x.x-1),E.x===0&&E.z===0&&(a[b]=R/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function u(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.vertices,e.indices,e.radius,e.detail)}}class Ga extends Zs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ga(e.radius,e.detail)}}class Ha extends Zs{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ha(e.radius,e.detail)}}class ns extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,l=Math.floor(n),h=Math.floor(s),c=l+1,d=h+1,p=e/l,o=t/h,f=[],_=[],S=[],m=[];for(let u=0;u<d;u++){const x=u*o-a;for(let b=0;b<c;b++){const E=b*p-r;_.push(E,-x,0),S.push(0,0,1),m.push(b/l),m.push(1-u/h)}}for(let u=0;u<h;u++)for(let x=0;x<l;x++){const b=x+c*u,E=x+c*(u+1),R=x+1+c*(u+1),A=x+1+c*u;f.push(b,E,A),f.push(E,R,A)}this.setIndex(f),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(S,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.width,e.height,e.widthSegments,e.heightSegments)}}class $s extends jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(a+l,Math.PI);let c=0;const d=[],p=new V,o=new V,f=[],_=[],S=[],m=[];for(let u=0;u<=n;u++){const x=[],b=u/n,E=a+b*l,R=e*Math.cos(E),A=Math.sqrt(e*e-R*R);let g=0;u===0&&a===0?g=.5/t:u===n&&h===Math.PI&&(g=-.5/t);for(let y=0;y<=t;y++){const D=y/t,P=s+D*r;p.x=-A*Math.cos(P),p.y=R,p.z=A*Math.sin(P),_.push(p.x,p.y,p.z),o.copy(p).normalize(),S.push(o.x,o.y,o.z),m.push(D+g,1-b),x.push(c++)}d.push(x)}for(let u=0;u<n;u++)for(let x=0;x<t;x++){const b=d[u][x+1],E=d[u][x],R=d[u+1][x],A=d[u+1][x+1];(u!==0||a>0)&&f.push(b,E,A),(u!==n-1||h<Math.PI)&&f.push(E,R,A)}this.setIndex(f),this.setAttribute("position",new lt(_,3)),this.setAttribute("normal",new lt(S,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Va extends jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);const h=[],c=[],d=[],p=[],o=new V,f=new V,_=new V;for(let S=0;S<=n;S++){const m=a+S/n*l;for(let u=0;u<=s;u++){const x=u/s*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),o.x=e*Math.cos(x),o.y=e*Math.sin(x),_.subVectors(f,o).normalize(),d.push(_.x,_.y,_.z),p.push(u/s),p.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=s;m++){const u=(s+1)*S+m-1,x=(s+1)*(S-1)+m-1,b=(s+1)*(S-1)+m,E=(s+1)*S+m;h.push(u,x,E),h.push(x,b,E)}this.setIndex(h),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ci(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Fo(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fo(s[0])){const r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bt(i){const e={};for(let t=0;t<i.length;t++){const n=Ci(i[t]);for(const s in n)e[s]=n[s]}return e}function Fo(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Uh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const Fh={clone:Ci,merge:Bt};var Oh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oh,this.fragmentShader=Bh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=Uh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class kh extends qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $l extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ks,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wa extends Li{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Fe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ks,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class zh extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$c,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gh extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Jl extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ql extends Jl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Cr=new it,Oo=new V,Bo=new V;class Hh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Xt,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Oo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oo),Bo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Cr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cr,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ji||e.reversedDepth?t.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Cr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ts=new V,As=new Pi,un=new V;class jl extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ts,As,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ts,As,un.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ts,As,un),un.x===1&&un.y===1&&un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ts,As,un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const On=new V,ko=new Ve,zo=new Ve;class Qt extends jl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,ko,zo),t.subVectors(zo,ko)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/c,s*=a.width/h,n*=a.height/c}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ec extends jl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,l=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=d*this.view.offsetY,h=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Vh extends Hh{constructor(){super(new ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vs extends Jl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Mi=-90,Si=1;class Sa extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qt(Mi,Si,e,t);s.layers=this.layers,this.add(s);const r=new Qt(Mi,Si,e,t);r.layers=this.layers,this.add(r);const a=new Qt(Mi,Si,e,t);a.layers=this.layers,this.add(a);const l=new Qt(Mi,Si,e,t);l.layers=this.layers,this.add(l);const h=new Qt(Mi,Si,e,t);h.layers=this.layers,this.add(h);const c=new Qt(Mi,Si,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,h]=t;for(const c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,h,c,d]=this.children,p=e.getRenderTarget(),o=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,o,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Wh extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Go=new it;class Xh{constructor(e,t,n=0,s=1/0){this.ray=new Wl(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Go.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Go),this}intersectObject(e,t=!0,n=[]){return ya(e,this,n,t),n.sort(Ho),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ya(e[s],this,n,t);return n.sort(Ho),n}}function Ho(i,e){return i.distance-e.distance}function ya(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,l=r.length;a<l;a++)ya(r[a],e,t,!0)}}function Vo(i,e,t,n){const s=qh(n);switch(t){case Dl:return i*e;case Ys:return i*e/s.components*s.byteLength;case La:return i*e/s.components*s.byteLength;case ri:return i*e*2/s.components*s.byteLength;case Ia:return i*e*2/s.components*s.byteLength;case Nl:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case Da:return i*e*4/s.components*s.byteLength;case Ls:case Is:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ds:case Ns:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xr:case Yr:return Math.max(i,16)*Math.max(e,8)/4;case Wr:case qr:return Math.max(i,8)*Math.max(e,8)/2;case Kr:case Zr:case Jr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $r:case Os:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ra:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case aa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ua:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pa:case ma:case ga:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _a:case xa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bs:case va:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qh(i){switch(i){case Xt:case Cl:return{byteLength:1,components:1};case $i:case Pl:case vn:return{byteLength:2,components:1};case Ca:case Pa:return{byteLength:2,components:4};case xn:case Ra:case on:return{byteLength:4,components:1};case Ll:case Il:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Aa}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Aa);function tc(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yh(i){const e=new WeakMap;function t(l,h){const c=l.array,d=l.usage,p=c.byteLength,o=i.createBuffer();i.bindBuffer(h,o),i.bufferData(h,c,d),l.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:o,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,c){const d=h.array,p=h.updateRanges;if(i.bindBuffer(c,l),p.length===0)i.bufferSubData(c,0,d);else{p.sort((f,_)=>f.start-_.start);let o=0;for(let f=1;f<p.length;f++){const _=p[o],S=p[f];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++o,p[o]=S)}p.length=o+1;for(let f=0,_=p.length;f<_;f++){const S=p[f];i.bufferSubData(c,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:s,remove:r,update:a}}var Kh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zh=`#ifdef USE_ALPHAHASH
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
#endif`,$h=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eu=`#ifdef USE_AOMAP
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
#endif`,tu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nu=`#ifdef USE_BATCHING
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
#endif`,iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,su=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,au=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ou=`#ifdef USE_IRIDESCENCE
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
#endif`,lu=`#ifdef USE_BUMPMAP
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
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_u=`#define PI 3.141592653589793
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
} // validated`,xu=`vec3 transformedNormal = objectNormal;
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
#endif`,vu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Su=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eu="gl_FragColor = linearToOutputTexel( gl_FragColor );",bu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wu=`#ifdef USE_ENVMAP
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
#endif`,Ru=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Pu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Du=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nu=`#ifdef USE_GRADIENTMAP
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
}`,Uu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ku=`#ifdef USE_ENVMAP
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
#endif`,zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wu=`PhysicalMaterial material;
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
#endif`,Xu=`uniform sampler2D dfgLUT;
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
}`,qu=`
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
#endif`,Yu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ku=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$u=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ju=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ju=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,td=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,id=`#if defined( USE_POINTS_UV )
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
#endif`,sd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ad=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,od=`#if defined( USE_MORPHCOLORS )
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
#endif`,ld=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cd=`#ifdef USE_MORPHTARGETS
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
#endif`,hd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ud=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,md=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gd=`#ifdef USE_NORMALMAP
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
#endif`,_d=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Md=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ed=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ad=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ld=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Id=`float getShadowMask() {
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
}`,Dd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,Ud=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fd=`#ifdef USE_SKINNING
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
#endif`,Od=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gd=`#ifdef USE_TRANSMISSION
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
#endif`,Hd=`#ifdef USE_TRANSMISSION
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kd=`uniform sampler2D t2D;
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
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$d=`uniform float backgroundBlurriness;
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
}`,Jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jd=`#include <common>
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
}`,ef=`#if DEPTH_PACKING == 3200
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
}`,tf=`#define DISTANCE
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
}`,nf=`#define DISTANCE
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
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,af=`uniform float scale;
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
}`,of=`uniform vec3 diffuse;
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
}`,lf=`#include <common>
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
}`,cf=`uniform vec3 diffuse;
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
}`,hf=`#define LAMBERT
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
}`,uf=`#define LAMBERT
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
}`,df=`#define MATCAP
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
}`,ff=`#define MATCAP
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
}`,pf=`#define NORMAL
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
}`,mf=`#define NORMAL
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
}`,gf=`#define PHONG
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
}`,_f=`#define PHONG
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
}`,xf=`#define STANDARD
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
}`,vf=`#define STANDARD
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
}`,Mf=`#define TOON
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
}`,Sf=`#define TOON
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
}`,yf=`uniform float size;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,bf=`#include <common>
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
}`,Tf=`uniform vec3 color;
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
}`,Af=`uniform float rotation;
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
}`,wf=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Kh,alphahash_pars_fragment:Zh,alphamap_fragment:$h,alphamap_pars_fragment:Jh,alphatest_fragment:Qh,alphatest_pars_fragment:jh,aomap_fragment:eu,aomap_pars_fragment:tu,batching_pars_vertex:nu,batching_vertex:iu,begin_vertex:su,beginnormal_vertex:ru,bsdfs:au,iridescence_fragment:ou,bumpmap_pars_fragment:lu,clipping_planes_fragment:cu,clipping_planes_pars_fragment:hu,clipping_planes_pars_vertex:uu,clipping_planes_vertex:du,color_fragment:fu,color_pars_fragment:pu,color_pars_vertex:mu,color_vertex:gu,common:_u,defaultnormal_vertex:xu,displacementmap_pars_vertex:vu,displacementmap_vertex:Mu,emissivemap_fragment:Su,emissivemap_pars_fragment:yu,colorspace_fragment:Eu,colorspace_pars_fragment:bu,envmap_fragment:Tu,envmap_common_pars_fragment:Au,envmap_pars_fragment:wu,envmap_pars_vertex:Ru,envmap_physical_pars_fragment:ku,envmap_vertex:Cu,fog_vertex:Pu,fog_pars_vertex:Lu,fog_fragment:Iu,fog_pars_fragment:Du,gradientmap_pars_fragment:Nu,lightmap_pars_fragment:Uu,lights_lambert_fragment:Fu,lights_lambert_pars_fragment:Ou,lights_pars_begin:Bu,lights_toon_fragment:zu,lights_toon_pars_fragment:Gu,lights_phong_fragment:Hu,lights_phong_pars_fragment:Vu,lights_physical_fragment:Wu,lights_physical_pars_fragment:Xu,lights_fragment_begin:qu,lights_fragment_maps:Yu,lights_fragment_end:Ku,lightprobes_pars_fragment:Zu,logdepthbuf_fragment:$u,logdepthbuf_pars_fragment:Ju,logdepthbuf_pars_vertex:Qu,logdepthbuf_vertex:ju,map_fragment:ed,map_pars_fragment:td,map_particle_fragment:nd,map_particle_pars_fragment:id,metalnessmap_fragment:sd,metalnessmap_pars_fragment:rd,morphinstance_vertex:ad,morphcolor_vertex:od,morphnormal_vertex:ld,morphtarget_pars_vertex:cd,morphtarget_vertex:hd,normal_fragment_begin:ud,normal_fragment_maps:dd,normal_pars_fragment:fd,normal_pars_vertex:pd,normal_vertex:md,normalmap_pars_fragment:gd,clearcoat_normal_fragment_begin:_d,clearcoat_normal_fragment_maps:xd,clearcoat_pars_fragment:vd,iridescence_pars_fragment:Md,opaque_fragment:Sd,packing:yd,premultiplied_alpha_fragment:Ed,project_vertex:bd,dithering_fragment:Td,dithering_pars_fragment:Ad,roughnessmap_fragment:wd,roughnessmap_pars_fragment:Rd,shadowmap_pars_fragment:Cd,shadowmap_pars_vertex:Pd,shadowmap_vertex:Ld,shadowmask_pars_fragment:Id,skinbase_vertex:Dd,skinning_pars_vertex:Nd,skinning_vertex:Ud,skinnormal_vertex:Fd,specularmap_fragment:Od,specularmap_pars_fragment:Bd,tonemapping_fragment:kd,tonemapping_pars_fragment:zd,transmission_fragment:Gd,transmission_pars_fragment:Hd,uv_pars_fragment:Vd,uv_pars_vertex:Wd,uv_vertex:Xd,worldpos_vertex:qd,background_vert:Yd,background_frag:Kd,backgroundCube_vert:Zd,backgroundCube_frag:$d,cube_vert:Jd,cube_frag:Qd,depth_vert:jd,depth_frag:ef,distance_vert:tf,distance_frag:nf,equirect_vert:sf,equirect_frag:rf,linedashed_vert:af,linedashed_frag:of,meshbasic_vert:lf,meshbasic_frag:cf,meshlambert_vert:hf,meshlambert_frag:uf,meshmatcap_vert:df,meshmatcap_frag:ff,meshnormal_vert:pf,meshnormal_frag:mf,meshphong_vert:gf,meshphong_frag:_f,meshphysical_vert:xf,meshphysical_frag:vf,meshtoon_vert:Mf,meshtoon_frag:Sf,points_vert:yf,points_frag:Ef,shadow_vert:bf,shadow_frag:Tf,sprite_vert:Af,sprite_frag:wf},Se={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},fn={basic:{uniforms:Bt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Bt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Bt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Bt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Bt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Bt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Bt([Se.points,Se.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Bt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Bt([Se.common,Se.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Bt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Bt([Se.sprite,Se.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Bt([Se.common,Se.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Bt([Se.lights,Se.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};fn.physical={uniforms:Bt([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const ws={r:0,b:0,g:0},Rf=new it,nc=new Ue;nc.set(-1,0,0,0,1,0,0,0,1);function Cf(i,e,t,n,s,r){const a=new Fe(0);let l=s===!0?0:1,h,c,d=null,p=0,o=null;function f(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){const E=x.backgroundBlurriness>0;b=e.get(b,E)}return b}function _(x){let b=!1;const E=f(x);E===null?m(a,l):E&&E.isColor&&(m(E,1),b=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(x,b){const E=f(b);E&&E.isCubeTexture?(c===void 0&&(c=new Ht(new li(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Ci(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rf.makeRotationFromEuler(b.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nc),c.material.toneMapped=Ye.getTransfer(E.colorSpace)!==et,(d!==E||p!==E.version||o!==i.toneMapping)&&(c.material.needsUpdate=!0,d=E,p=E.version,o=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new Ht(new ns(2,2),new qn({name:"BackgroundMaterial",uniforms:Ci(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=Ye.getTransfer(E.colorSpace)!==et,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||p!==E.version||o!==i.toneMapping)&&(h.material.needsUpdate=!0,d=E,p=E.version,o=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function m(x,b){x.getRGB(ws,Zl(i)),t.buffers.color.setClear(ws.r,ws.g,ws.b,b,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:_,addToRenderList:S,dispose:u}}function Pf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=o(null);let r=s,a=!1;function l(F,G,$,N,Z){let te=!1;const Y=p(F,N,$,G);r!==Y&&(r=Y,c(r.object)),te=f(F,N,$,Z),te&&_(F,N,$,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,E(F,G,$,N),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function h(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function d(F){return i.deleteVertexArray(F)}function p(F,G,$,N){const Z=N.wireframe===!0;let te=n[G.id];te===void 0&&(te={},n[G.id]=te);const Y=F.isInstancedMesh===!0?F.id:0;let B=te[Y];B===void 0&&(B={},te[Y]=B);let L=B[$.id];L===void 0&&(L={},B[$.id]=L);let O=L[Z];return O===void 0&&(O=o(h()),L[Z]=O),O}function o(F){const G=[],$=[],N=[];for(let Z=0;Z<t;Z++)G[Z]=0,$[Z]=0,N[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:$,attributeDivisors:N,object:F,attributes:{},index:null}}function f(F,G,$,N){const Z=r.attributes,te=G.attributes;let Y=0;const B=$.getAttributes();for(const L in B)if(B[L].location>=0){const z=Z[L];let K=te[L];if(K===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),z===void 0||z.attribute!==K||K&&z.data!==K.data)return!0;Y++}return r.attributesNum!==Y||r.index!==N}function _(F,G,$,N){const Z={},te=G.attributes;let Y=0;const B=$.getAttributes();for(const L in B)if(B[L].location>=0){let z=te[L];z===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(z=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(z=F.instanceColor));const K={};K.attribute=z,z&&z.data&&(K.data=z.data),Z[L]=K,Y++}r.attributes=Z,r.attributesNum=Y,r.index=N}function S(){const F=r.newAttributes;for(let G=0,$=F.length;G<$;G++)F[G]=0}function m(F){u(F,0)}function u(F,G){const $=r.newAttributes,N=r.enabledAttributes,Z=r.attributeDivisors;$[F]=1,N[F]===0&&(i.enableVertexAttribArray(F),N[F]=1),Z[F]!==G&&(i.vertexAttribDivisor(F,G),Z[F]=G)}function x(){const F=r.newAttributes,G=r.enabledAttributes;for(let $=0,N=G.length;$<N;$++)G[$]!==F[$]&&(i.disableVertexAttribArray($),G[$]=0)}function b(F,G,$,N,Z,te,Y){Y===!0?i.vertexAttribIPointer(F,G,$,Z,te):i.vertexAttribPointer(F,G,$,N,Z,te)}function E(F,G,$,N){S();const Z=N.attributes,te=$.getAttributes(),Y=G.defaultAttributeValues;for(const B in te){const L=te[B];if(L.location>=0){let O=Z[B];if(O===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(O=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(O=F.instanceColor)),O!==void 0){const z=O.normalized,K=O.itemSize,Q=e.get(O);if(Q===void 0)continue;const H=Q.buffer,ae=Q.type,oe=Q.bytesPerElement,Ee=ae===i.INT||ae===i.UNSIGNED_INT||O.gpuType===Ra;if(O.isInterleavedBufferAttribute){const xe=O.data,Ie=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,dt=O.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Le=0;Le<L.locationSize;Le++)u(L.location+Le,xe.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Le=0;Le<L.locationSize;Le++)m(L.location+Le);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Le=0;Le<L.locationSize;Le++)b(L.location+Le,K/L.locationSize,ae,z,Ie*oe,(dt+K/L.locationSize*Le)*oe,Ee)}else{if(O.isInstancedBufferAttribute){for(let xe=0;xe<L.locationSize;xe++)u(L.location+xe,O.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let xe=0;xe<L.locationSize;xe++)m(L.location+xe);i.bindBuffer(i.ARRAY_BUFFER,H);for(let xe=0;xe<L.locationSize;xe++)b(L.location+xe,K/L.locationSize,ae,z,K*oe,K/L.locationSize*xe*oe,Ee)}}else if(Y!==void 0){const z=Y[B];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(L.location,z);break;case 3:i.vertexAttrib3fv(L.location,z);break;case 4:i.vertexAttrib4fv(L.location,z);break;default:i.vertexAttrib1fv(L.location,z)}}}}x()}function R(){D();for(const F in n){const G=n[F];for(const $ in G){const N=G[$];for(const Z in N){const te=N[Z];for(const Y in te)d(te[Y].object),delete te[Y];delete N[Z]}}delete n[F]}}function A(F){if(n[F.id]===void 0)return;const G=n[F.id];for(const $ in G){const N=G[$];for(const Z in N){const te=N[Z];for(const Y in te)d(te[Y].object),delete te[Y];delete N[Z]}}delete n[F.id]}function g(F){for(const G in n){const $=n[G];for(const N in $){const Z=$[N];if(Z[F.id]===void 0)continue;const te=Z[F.id];for(const Y in te)d(te[Y].object),delete te[Y];delete Z[F.id]}}}function y(F){for(const G in n){const $=n[G],N=F.isInstancedMesh===!0?F.id:0,Z=$[N];if(Z!==void 0){for(const te in Z){const Y=Z[te];for(const B in Y)d(Y[B].object),delete Y[B];delete Z[te]}delete $[N],Object.keys($).length===0&&delete n[G]}}}function D(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:m,disableUnusedAttributes:x}}function Lf(i,e,t){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function a(h,c,d){d!==0&&(i.drawArraysInstanced(n,h,c,d),t.update(c,n,d))}function l(h,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let o=0;for(let f=0;f<d;f++)o+=c[f];t.update(o,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function If(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==pn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){const y=g===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Xt&&g!==on&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=h(c);d!==c&&(De("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),o=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:o,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:E,maxSamples:R,samples:A}}function Df(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new kn,l=new Ue,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,o){const f=p.length!==0||o||n!==0||s;return s=o,n=p.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,o){t=d(p,o,0)},this.setState=function(p,o,f){const _=p.clippingPlanes,S=p.clipIntersection,m=p.clipShadows,u=i.get(p);if(!s||_===null||_.length===0||r&&!m)r?d(null):c();else{const x=r?0:n,b=x*4;let E=u.clippingState||null;h.value=E,E=d(_,o,b,f);for(let R=0;R!==b;++R)E[R]=t[R];u.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(p,o,f,_){const S=p!==null?p.length:0;let m=null;if(S!==0){if(m=h.value,_!==!0||m===null){const u=f+S*4,x=o.matrixWorldInverse;l.getNormalMatrix(x),(m===null||m.length<u)&&(m=new Float32Array(u));for(let b=0,E=f;b!==S;++b,E+=4)a.copy(p[b]).applyMatrix4(x,l),a.normal.toArray(m,E),m[E+3]=a.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}class Xa extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ql(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:bi});r.uniforms.tEquirect.value=t;const a=new Ht(s,r),l=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Dt),new Sa(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Wo=256,Nf=3,Uf=20,ic=256,sc=16,Ff=3,Of=new V,Bf=new Fe;class Ws{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sa(1,10,null),this._boxMesh=new Ht(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:l=Of}=r,h=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const p=h.autoClear,o=h.autoClearColor,f=h.autoClearDepth,_=h.autoClearStencil,S=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,S===null&&(e.background=h.getClearColor(Bf));const m=new Sa(n,s,d);return m.position.copy(l),m.update(h,e),h.autoClear=p,h.autoClearColor=o,h.autoClearDepth=f,h.autoClearStencil=_,e.background=S,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wo,hh(e))}_fromTexture(e,t){e.mapping===Ai||e.mapping===Zi?this._setSize(e.image.length===0?Wo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Xo(e,!1,!1),n=Math.log2(e)-Nf;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ai||e.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=kf(),this._integrationMaterial=zf());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sc);for(let a=0;a<=n;a++){const l=Ws.lodToRoughness(a,n);if(a>n-Ff)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{const h=l>0?Math.log2(t)+.5*Math.log2(6/(ic*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gf());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Xo(i,e,t){return new Xa(i,{minFilter:Gn,generateMipmaps:e,type:vn,colorSpace:zs,depthBuffer:t})}function is(i,e,t){return new qn({name:i,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:zt,blending:bi,depthTest:!1,depthWrite:!1})}function kf(){return is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ic}u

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
	`)}function zf(){return is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sc}},`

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
	`)}function Gf(){return is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uf}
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
	`)}function qo(){return is("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yo(){return is("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hf(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,f=!1){return o==null?null:f?a(o):r(o)}function r(o){if(o&&o.isTexture){const f=o.mapping;if(f===ir||f===sr)if(e.has(o)){const _=e.get(o).texture;return l(_,o.mapping)}else{const _=o.image;if(_&&_.height>0){const S=new Xa(_.height);return S.fromEquirectangularTexture(i,o),e.set(o,S),o.addEventListener("dispose",c),l(S.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture&&o.isPMREMTexture!==!0){const f=o.mapping,_=f===ir||f===sr,S=f===Ai||f===Zi;if(_||S){let m=t.get(o);const u=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return n===null&&(n=new Ws(i)),m=_?n.fromEquirectangular(o,m):n.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),m.texture;if(m!==void 0)return m.texture;{const x=o.image;return _&&x&&x.height>0||S&&x&&h(x)?(n===null&&(n=new Ws(i)),m=_?n.fromEquirectangular(o):n.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),o.addEventListener("dispose",d),m.texture):null}}}return o}function l(o,f){return f===ir?o.mapping=Ai:f===sr&&(o.mapping=Zi),o}function h(o){let f=0;const _=6;for(let S=0;S<_;S++)o[S]!==void 0&&f++;return f===_}function c(o){const f=o.target;f.removeEventListener("dispose",c);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(o){const f=o.target;f.removeEventListener("dispose",d);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Vf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Us("WebGLRenderer: "+n+" extension not supported."),s}}}function Wf(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){h(_.target)}function h(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);const S=r.get(_);S&&(e.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function d(_){const S=_.attributes;for(const m in S)e.update(S[m],i.ARRAY_BUFFER)}function p(_){const S=_.index,m=_.attributes.position;let u=0;if(m===void 0)return;const x=S!==null?S.array.length:m.array.length/3-1,b=m.count>=65535?Vl:Hl,E=new b(Math.ceil(x/3)*6,1),R=E.array;if(S!==null){const g=S.array;u=S.version;for(let y=0,D=0;y<x;y+=3){const P=g[y+0],F=g[y+1],G=g[y+2];R[D++]=P,R[D++]=F,R[D++]=F,R[D++]=G,R[D++]=G,R[D++]=P}}else{u=m.version;for(let g=0,y=0;g<x;g+=3){const D=g+0,P=g+1,F=g+2;R[y++]=D,R[y++]=P,R[y++]=P,R[y++]=F,R[y++]=F,R[y++]=D}}E.version=u;const A=r.get(_);A&&e.remove(A),r.set(_,E)}function o(_){const S=r.get(_);if(S){const m=_.index;m!==null&&S.version<m.version&&p(_)}else p(_);return r.get(_)}function f(){for(const _ in s){const S=s[_].deref();S!==void 0&&h(S)}}return{get:c,update:d,getWireframeAttribute:o,dispose:f}}function Xf(i,e,t){let n;function s(p){n=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function h(p,o){i.drawElements(n,o,r,p*a),t.update(o,n,1)}function c(p,o,f){f!==0&&(i.drawElementsInstanced(n,o,r,p*a,f),t.update(o,n,f))}function d(p,o,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,p,0,f);let S=0;for(let m=0;m<f;m++)S+=o[m];t.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=c,this.renderMultiDraw=d}function qf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Yf(i,e,t){const n=new WeakMap,s=new ut;function r(a,l,h){const c=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=d!==void 0?d.length:0;let o=n.get(l);if(o===void 0||o.count!==p){let P=function(){y.dispose(),n.delete(l),l.removeEventListener("dispose",P)};var f=P;o!==void 0&&o.texture.dispose();const _=l.morphAttributes.position!==void 0,S=l.morphAttributes.normal!==void 0,m=l.morphAttributes.color!==void 0,u=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],b=l.morphAttributes.color||[];let E=0;_===!0&&(E=1),S===!0&&(E=2),m===!0&&(E=3);let R=l.attributes.position.count*E,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const g=new Float32Array(R*A*4*p),y=new kl(g,R,A,p);y.type=on,y.needsUpdate=!0;const D=E*4;for(let F=0;F<p;F++){const G=u[F],$=x[F],N=b[F],Z=R*A*4*F;for(let te=0;te<G.count;te++){const Y=te*D;_===!0&&(s.fromBufferAttribute(G,te),g[Z+Y+0]=s.x,g[Z+Y+1]=s.y,g[Z+Y+2]=s.z,g[Z+Y+3]=0),S===!0&&(s.fromBufferAttribute($,te),g[Z+Y+4]=s.x,g[Z+Y+5]=s.y,g[Z+Y+6]=s.z,g[Z+Y+7]=0),m===!0&&(s.fromBufferAttribute(N,te),g[Z+Y+8]=s.x,g[Z+Y+9]=s.y,g[Z+Y+10]=s.z,g[Z+Y+11]=N.itemSize===4?s.w:1)}}o={count:p,texture:y,size:new Ve(R,A)},n.set(l,o),l.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const S=l.morphTargetsRelative?1:1-_;h.getUniforms().setValue(i,"morphTargetBaseInfluence",S),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",o.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:r}}function Kf(i,e,t,n,s){let r=new WeakMap;function a(c){const d=s.render.frame,p=c.geometry,o=e.get(c,p);if(r.get(o)!==d&&(e.update(o),r.set(o,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return o}function l(){r=new WeakMap}function h(c){const d=c.target;d.removeEventListener("dispose",h),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:l}}const Zf={[yl]:"LINEAR_TONE_MAPPING",[El]:"REINHARD_TONE_MAPPING",[bl]:"CINEON_TONE_MAPPING",[wa]:"ACES_FILMIC_TONE_MAPPING",[Al]:"AGX_TONE_MAPPING",[wl]:"NEUTRAL_TONE_MAPPING",[Tl]:"CUSTOM_TONE_MAPPING"};function $f(i,e,t,n,s,r){const a=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,h=null,c=null;const d=new jt;d.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new lt([0,2,0,0,2,0],2));const p=new kh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),o=new Ht(d,p),f=new ec(-1,1,1,-1,0,1);let _=null,S=null,m=!1,u,x=null,b=[],E=!1;this.setSize=function(R,A){a.setSize(R,A),l!==null&&l.setSize(R,A),h!==null&&h.setSize(R,A);for(let g=0;g<b.length;g++){const y=b[g];y.setSize&&y.setSize(R,A)}},this.setEffects=function(R){b=R,E=b.length>0&&b[0].isRenderPass===!0;const A=a.width,g=a.height;b.length>0&&l===null&&(l=new _n(A,g,{type:vn,depthBuffer:!1,stencilBuffer:!1}),h=new _n(A,g,{type:vn,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&b.some(D=>D.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new Ri(A,g),r===!0&&(c.format=Hn,c.type=wi)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let D=0;D<b.length;D++){const P=b[D];P.setSize&&P.setSize(A,g),y&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(R,A){if(m||R.toneMapping===Cn&&b.length===0)return!1;if(x=A,A!==null){const g=A.width,y=A.height;(a.width!==g||a.height!==y)&&this.setSize(g,y)}return E===!1&&R.setRenderTarget(a),u=R.toneMapping,R.toneMapping=Cn,!0},this.hasRenderPass=function(){return E},this.end=function(R,A){R.toneMapping=u,m=!0;let g=a,y=l;for(let D=0;D<b.length;D++){const P=b[D];P.enabled!==!1&&(P.render(R,y,g,A),P.needsSwap!==!1&&(g=y,y=y===l?h:l))}if(_!==R.outputColorSpace||S!==R.toneMapping){_=R.outputColorSpace,S=R.toneMapping,p.defines={},Ye.getTransfer(_)===et&&(p.defines.SRGB_TRANSFER="");const D=Zf[S];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(x),R.render(o,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),d.dispose(),p.dispose()}}const rc=new Nt,ac=new Ri(1,1),oc=new Yl(1),lc=new kl,cc=new xh,hc=new ql,Ko=[],Zo=[],$o=new Float32Array(16),Jo=new Float32Array(9),Qo=new Float32Array(4);function Ii(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ko[s];if(r===void 0&&(r=new Float32Array(s),Ko[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Js(i,e){let t=Zo[e];t===void 0&&(t=new Int32Array(e),Zo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),vt(t,e)}}function jf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),vt(t,e)}}function ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),vt(t,e)}}function tp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(xt(t,n))return;Qo.set(n),i.uniformMatrix2fv(this.addr,!1,Qo),vt(t,n)}}function np(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(xt(t,n))return;Jo.set(n),i.uniformMatrix3fv(this.addr,!1,Jo),vt(t,n)}}function ip(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(xt(t,n))return;$o.set(n),i.uniformMatrix4fv(this.addr,!1,$o),vt(t,n)}}function sp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),vt(t,e)}}function ap(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),vt(t,e)}}function op(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),vt(t,e)}}function lp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),vt(t,e)}}function hp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),vt(t,e)}}function up(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),vt(t,e)}}function Qs(i){return i.version===0&&(i.compareFunction=Ol,i.needsUpdate=!0),i}function dp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qs(ac):r=rc,t.setTexture2D(e||r,s)}function fp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cc,s)}function pp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qs(oc):r=hc,t.setTextureCube(e||r,s)}function mp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lc,s)}function gp(i){switch(i){case 5126:return Jf;case 35664:return Qf;case 35665:return jf;case 35666:return ep;case 35674:return tp;case 35675:return np;case 35676:return ip;case 5124:case 35670:return sp;case 35667:case 35671:return rp;case 35668:case 35672:return ap;case 35669:case 35673:return op;case 5125:return lp;case 36294:return cp;case 36295:return hp;case 36296:return up;case 35678:case 36198:case 36298:case 36306:case 35682:return dp;case 35679:case 36299:case 36307:return fp;case 35680:case 36300:case 36308:case 36293:return pp;case 36289:case 36303:case 36311:case 36292:return mp}}function _p(i,e){i.uniform1fv(this.addr,e)}function xp(i,e){const t=Ii(e,this.size,2);i.uniform2fv(this.addr,t)}function vp(i,e){const t=Ii(e,this.size,3);i.uniform3fv(this.addr,t)}function Mp(i,e){const t=Ii(e,this.size,4);i.uniform4fv(this.addr,t)}function Sp(i,e){const t=Ii(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yp(i,e){const t=Ii(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ep(i,e){const t=Ii(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bp(i,e){i.uniform1iv(this.addr,e)}function Tp(i,e){i.uniform2iv(this.addr,e)}function Ap(i,e){i.uniform3iv(this.addr,e)}function wp(i,e){i.uniform4iv(this.addr,e)}function Rp(i,e){i.uniform1uiv(this.addr,e)}function Cp(i,e){i.uniform2uiv(this.addr,e)}function Pp(i,e){i.uniform3uiv(this.addr,e)}function Lp(i,e){i.uniform4uiv(this.addr,e)}function Ip(i,e,t){const n=this.cache,s=e.length,r=Js(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qs(ac):a=rc;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Dp(i,e,t){const n=this.cache,s=e.length,r=Js(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cc,r[a])}function Np(i,e,t){const n=this.cache,s=e.length,r=Js(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qs(oc):a=hc;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Up(i,e,t){const n=this.cache,s=e.length,r=Js(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lc,r[a])}function Fp(i){switch(i){case 5126:return _p;case 35664:return xp;case 35665:return vp;case 35666:return Mp;case 35674:return Sp;case 35675:return yp;case 35676:return Ep;case 5124:case 35670:return bp;case 35667:case 35671:return Tp;case 35668:case 35672:return Ap;case 35669:case 35673:return wp;case 5125:return Rp;case 36294:return Cp;case 36295:return Pp;case 36296:return Lp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ip;case 35679:case 36299:case 36307:return Dp;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return Up}}class Op{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gp(t.type)}}class Bp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fp(t.type)}}class kp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(e,t[l.id],n)}}}const Pr=/(\w+)(\])?(\[|\.)?/g;function jo(i,e){i.seq.push(e),i.map[e.id]=e}function zp(i,e,t){const n=i.name,s=n.length;for(Pr.lastIndex=0;;){const r=Pr.exec(n),a=Pr.lastIndex;let l=r[1];const h=r[2]==="]",c=r[3];if(h&&(l=l|0),c===void 0||c==="["&&a+2===s){jo(t,c===void 0?new Op(l,i,e):new Bp(l,i,e));break}else{let p=t.map[l];p===void 0&&(p=new kp(l),jo(t,p)),t=p}}}class Fs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const l=e.getActiveUniform(t,a),h=e.getUniformLocation(t,l.name);zp(l,h,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const l=t[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function el(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Gp=37297;let Hp=0;function Vp(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}const tl=new Ue;function Wp(i){Ye._getMatrix(tl,Ye.workingColorSpace,i);const e=`mat3( ${tl.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Gs:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Vp(i.getShaderSource(e),l)}else return r}function Xp(i,e){const t=Wp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qp={[yl]:"Linear",[El]:"Reinhard",[bl]:"Cineon",[wa]:"ACESFilmic",[Al]:"AgX",[wl]:"Neutral",[Tl]:"Custom"};function Yp(i,e){const t=qp[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Rs=new V;function Kp(){Ye.getLuminanceCoefficients(Rs);const i=Rs.x.toFixed(4),e=Rs.y.toFixed(4),t=Rs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vi).join(`
`)}function $p(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Vi(i){return i!==""}function il(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ea(i){return i.replace(Qp,jp)}function jp(i,e){const t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ea(t)}const e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rl(i){return i.replace(e0,t0)}function t0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function al(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const n0={[Ps]:"SHADOWMAP_TYPE_PCF",[Hi]:"SHADOWMAP_TYPE_VSM"};function i0(i){return n0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const s0={[Zi]:"ENVMAP_MODE_REFRACTION"};function r0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":s0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const a0={[Sl]:"ENVMAP_BLENDING_MULTIPLY",[Yc]:"ENVMAP_BLENDING_MIX",[Kc]:"ENVMAP_BLENDING_ADD"};function o0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a0[i.combine]||"ENVMAP_BLENDING_NONE"}function l0(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,l=t.fragmentShader;const h=i0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=r0(t),p=o0(t),o=Zp(t),f=$p(r),_=s.createProgram();let S,m,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vi).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vi).join(`
`),m.length>0&&(m+=`
`)):(S=[al(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vi).join(`
`),m=[al(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Cn?Yp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Xp("linearToOutputTexel",t.outputColorSpace),Kp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vi).join(`
`)),a=Ea(a),a=il(a,t),a=sl(a,t),l=Ea(l),l=il(l,t),l=sl(l,t),a=rl(a),l=rl(l),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,S=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===mo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=u+S+a,b=u+m+l,E=el(s,s.VERTEX_SHADER,x),R=el(s,s.FRAGMENT_SHADER,b);s.attachShader(_,E),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(P){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(E)||"",$=s.getShaderInfoLog(R)||"",N=F.trim(),Z=G.trim(),te=$.trim();let Y=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,R);else{const L=nl(s,E,"vertex"),O=nl(s,R,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+L+`
`+O)}else N!==""?De("WebGLProgram: Program Info Log:",N):(Z===""||te==="")&&(B=!1);B&&(P.diagnostics={runnable:Y,programLog:N,vertexShader:{log:Z,prefix:S},fragmentShader:{log:te,prefix:m}})}s.deleteShader(E),s.deleteShader(R),g=new Fs(s,_),y=Jp(s,_)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,Gp)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hp++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=R,this}let c0=0;class h0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new u0(e),t.set(e,n)),n}}class u0{constructor(e){this.id=c0++,this.code=e,this.usedTimes=0}}function d0(i){return i===ri||i===Os||i===Bs}function f0(i,e,t,n,s,r){const a=new Fa,l=new h0,h=new Set,c=[],d=new Map,p=n.logarithmicDepthBuffer,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return h.add(g),g===0?"uv":`uv${g}`}function _(g,y,D,P,F,G){const $=P.fog,N=F.geometry,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,te=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Y=e.get(g.envMap||Z,te),B=o[g.type];let L=n.precision;g.precision!==null&&(L=n.getMaxPrecision(g.precision),L!==g.precision&&De("WebGLProgram.getParameters:",g.precision,"not supported, using",L,"instead."));const O=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,z=O!==void 0?O.length:0;let K=0;N.morphAttributes.position!==void 0&&(K=1),N.morphAttributes.normal!==void 0&&(K=2),N.morphAttributes.color!==void 0&&(K=3);let Q,H,ae,oe;if(B){const Me=fn[B];Q=Me.vertexShader,H=Me.fragmentShader}else{Q=g.vertexShader,H=g.fragmentShader;const Me=l.getVertexShaderStage(g),je=l.getFragmentShaderStage(g);l.update(g,Me,je),ae=Me.id,oe=je.id}const Ee=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Ie=F.isInstancedMesh===!0,dt=F.isBatchedMesh===!0,Le=!!g.map,Qe=!!g.matcap,tt=!!Y,We=tt&&Y.isPMREMTexture===!0,Tt=!!g.aoMap,gt=!!g.lightMap,Gt=!!g.bumpMap&&g.wireframe===!1,ct=!!g.normalMap,hn=!!g.displacementMap,Mt=!!g.emissiveMap,qt=!!g.metalnessMap,Yt=!!g.roughnessMap,Kt=g.anisotropy>0,k=g.clearcoat>0,Zt=g.diffuseRoughness>0,rt=g.dispersion>0,at=g.retroreflectivity>0,ve=g.iridescence>0,_t=g.sheen>0,Pe=g.transmission>0,Ne=Kt&&!!g.anisotropyMap,w=k&&!!g.clearcoatMap,v=k&&!!g.clearcoatNormalMap,X=k&&!!g.clearcoatRoughnessMap,le=Zt&&!!g.diffuseRoughnessMap,re=ve&&!!g.iridescenceMap,ue=ve&&!!g.iridescenceThicknessMap,ge=_t&&!!g.sheenColorMap,ee=_t&&!!g.sheenRoughnessMap,ie=!!g.specularMap,fe=!!g.specularColorMap,I=!!g.specularIntensityMap,se=Pe&&!!g.transmissionMap,j=Pe&&!!g.thicknessMap,pe=!!g.gradientMap,he=!!g.alphaMap,de=g.alphaTest>0,Re=!!g.alphaHash,ze=!!g.extensions;let ce=Cn;g.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ce=i.toneMapping);const Ce=We?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Be={shaderID:B,shaderType:g.type,shaderName:g.name,vertexShader:Q,fragmentShader:H,defines:g.defines,customVertexShaderID:ae,customFragmentShaderID:oe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:L,batching:dt,batchingColor:dt&&F._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&F.instanceColor!==null,instancingMorph:Ie&&F.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Le,matcap:Qe,envMap:tt,envMapMode:tt&&Y.mapping,envMapPMREM:We,envMapMaxLod:We?Ce.length-1:null,envMapSize:We?Ce[0].width:null,aoMap:Tt,lightMap:gt,bumpMap:Gt,normalMap:ct,displacementMap:hn,emissiveMap:Mt,normalMapObjectSpace:ct&&g.normalMapType===Jc,normalMapTangentSpace:ct&&g.normalMapType===ks,packedNormalMap:ct&&g.normalMapType===ks&&d0(g.normalMap.format),metalnessMap:qt,roughnessMap:Yt,anisotropy:Kt,anisotropyMap:Ne,clearcoat:k,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:X,diffuseRoughness:Zt,diffuseRoughnessMap:le,dispersion:rt,retroreflection:at,iridescence:ve,iridescenceMap:re,iridescenceThicknessMap:ue,sheen:_t,sheenColorMap:ge,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:fe,specularIntensityMap:I,transmission:Pe,transmissionMap:se,thicknessMap:j,gradientMap:pe,opaque:g.transparent===!1&&g.blending===Wi&&g.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:Re,combine:g.combine,mapUv:Le&&f(g.map.channel),aoMapUv:Tt&&f(g.aoMap.channel),lightMapUv:gt&&f(g.lightMap.channel),bumpMapUv:Gt&&f(g.bumpMap.channel),normalMapUv:ct&&f(g.normalMap.channel),displacementMapUv:hn&&f(g.displacementMap.channel),emissiveMapUv:Mt&&f(g.emissiveMap.channel),metalnessMapUv:qt&&f(g.metalnessMap.channel),roughnessMapUv:Yt&&f(g.roughnessMap.channel),anisotropyMapUv:Ne&&f(g.anisotropyMap.channel),clearcoatMapUv:w&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(g.sheenRoughnessMap.channel),specularMapUv:ie&&f(g.specularMap.channel),specularColorMapUv:fe&&f(g.specularColorMap.channel),specularIntensityMapUv:I&&f(g.specularIntensityMap.channel),transmissionMapUv:se&&f(g.transmissionMap.channel),thicknessMapUv:j&&f(g.thicknessMap.channel),alphaMapUv:he&&f(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ct||Kt),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Le||he),fog:!!$,useFog:g.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&ct===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:xe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:K,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:G.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Le&&g.map.isVideoTexture===!0&&Ye.getTransfer(g.map.colorSpace)===et,decodeVideoTextureEmissive:Mt&&g.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(g.emissiveMap.colorSpace)===et,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===wn,flipSided:g.side===zt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ze&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&g.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Be.vertexUv1s=h.has(1),Be.vertexUv2s=h.has(2),Be.vertexUv3s=h.has(3),h.clear(),Be}function S(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const D in g.defines)y.push(D),y.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(m(y,g),u(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function m(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function u(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){const y=o[g.type];let D;if(y){const P=fn[y];D=Fh.clone(P.uniforms)}else D=g.uniforms;return D}function b(g,y){let D=d.get(y);return D!==void 0?++D.usedTimes:(D=new l0(i,y,g,s),c.push(D),d.set(y,D)),D}function E(g){if(--g.usedTimes===0){const y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function R(g){l.remove(g)}function A(){l.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:x,acquireProgram:b,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:A}}function p0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function m0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ol(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ll(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(o){let f=0;return o.isInstancedMesh&&(f+=2),o.isSkinnedMesh&&(f+=1),f}function l(o,f,_,S,m,u){let x=i[e];return x===void 0?(x={id:o.id,object:o,geometry:f,material:_,materialVariant:a(o),groupOrder:S,renderOrder:o.renderOrder,z:m,group:u},i[e]=x):(x.id=o.id,x.object=o,x.geometry=f,x.material=_,x.materialVariant=a(o),x.groupOrder=S,x.renderOrder=o.renderOrder,x.z=m,x.group=u),e++,x}function h(o,f,_,S,m,u,x){x.reversedDepth===!0&&(m=-m);const b=l(o,f,_,S,m,u);_.transmission>0?n.push(b):_.transparent===!0?s.push(b):t.push(b)}function c(o,f,_,S,m,u){const x=l(o,f,_,S,m,u);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):t.unshift(x)}function d(o,f){t.length>1&&t.sort(o||m0),n.length>1&&n.sort(f||ol),s.length>1&&s.sort(f||ol)}function p(){for(let o=e,f=i.length;o<f;o++){const _=i[o];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:p,sort:d}}function g0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new ll,i.set(n,[a])):s>=r.length?(a=new ll,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Fe};break;case"SpotLight":t={position:new V,direction:new V,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function x0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let v0=0;function M0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function S0(i){const e=new _0,t=x0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);const s=new V,r=new it,a=new it;function l(c){let d=0,p=0,o=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let f=0,_=0,S=0,m=0,u=0,x=0,b=0,E=0,R=0,A=0,g=0,y=0,D=0,P=0;c.sort(M0);for(let G=0,$=c.length;G<$;G++){const N=c[G],Z=N.color,te=N.intensity,Y=N.distance;let B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ri?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=Z.r*te,p+=Z.g*te,o+=Z.b*te;else if(N.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(N.sh.coefficients[L],te);P++}else if(N.isSunLight){const L=e.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const O=N.shadow,z=t.get(N);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[_]=z,n.sunShadowMap[_]=B;const K=O.getViewportCount();for(let Q=0;Q<K;Q++)n.sunShadowMatrix[S+Q]=O.getMatrix(Q),n.sunShadowCascade[S+Q]=O._cascadeData[Q];S+=K,_++}n.sun[f]=L,f++}else if(N.isDirectionalLight){const L=e.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const O=N.shadow,z=t.get(N);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=N.shadow.matrix,R++}n.directional[m]=L,m++}else if(N.isSpotLight){const L=e.get(N);L.position.setFromMatrixPosition(N.matrixWorld),L.color.copy(Z).multiplyScalar(te),L.distance=Y,L.coneCos=Math.cos(N.angle),L.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),L.decay=N.decay,n.spot[x]=L;const O=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,O.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[x]=O.matrix,N.castShadow){const z=t.get(N);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=B,g++}x++}else if(N.isRectAreaLight){const L=e.get(N);L.color.copy(Z).multiplyScalar(te),L.halfWidth.set(N.width*.5,0,0),L.halfHeight.set(0,N.height*.5,0),n.rectArea[b]=L,b++}else if(N.isPointLight){const L=e.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),L.distance=N.distance,L.decay=N.decay,N.castShadow){const O=N.shadow,z=t.get(N);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,n.pointShadow[u]=z,n.pointShadowMap[u]=B,n.pointShadowMatrix[u]=N.shadow.matrix,A++}n.point[u]=L,u++}else if(N.isHemisphereLight){const L=e.get(N);L.skyColor.copy(N.color).multiplyScalar(te),L.groundColor.copy(N.groundColor).multiplyScalar(te),n.hemi[E]=L,E++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=o;const F=n.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==u||F.spotLength!==x||F.rectAreaLength!==b||F.hemiLength!==E||F.numSunShadows!==_||F.numDirectionalShadows!==R||F.numPointShadows!==A||F.numSpotShadows!==g||F.numSpotMaps!==y||F.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=b,n.point.length=u,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,F.sunLength=f,F.directionalLength=m,F.pointLength=u,F.spotLength=x,F.rectAreaLength=b,F.hemiLength=E,F.numSunShadows=_,F.numDirectionalShadows=R,F.numPointShadows=A,F.numSpotShadows=g,F.numSpotMaps=y,F.numLightProbes=P,n.version=v0++)}function h(c,d){let p=0,o=0,f=0,_=0,S=0,m=0;const u=d.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){const E=c[x];if(E.isSunLight){const R=n.sun[p];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(u),p++}else if(E.isDirectionalLight){const R=n.directional[o];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(u),o++}else if(E.isSpotLight){const R=n.spot[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(u),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(u),_++}else if(E.isRectAreaLight){const R=n.rectArea[S];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(u),a.identity(),r.copy(E.matrixWorld),r.premultiply(u),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),S++}else if(E.isPointLight){const R=n.point[f];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(u),f++}else if(E.isHemisphereLight){const R=n.hemi[m];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(u),m++}}}return{setup:l,setupView:h,state:n}}function cl(i){const e=new S0(i),t=[],n=[],s=[];function r(p){d.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function l(p){n.push(p)}function h(){e.setup(t),s.sort((p,o)=>p.priority-o.priority||p.id-o.id)}function c(p){e.setupView(t,p)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:c,pushLight:a,pushShadow:l}}function y0(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let l;return a===void 0?(l=new cl(i),e.set(s,[l])):r>=a.length?(l=new cl(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const E0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b0=`uniform sampler2D shadow_pass;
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
}`,T0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],A0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],hl=new it,zi=new V,Lr=new V;function w0(i,e,t){let n=new Qi;const s=new Ve,r=new Ve,a=new ut,l=new zh,h=new Gh,c={},d=t.maxTextureSize,p={[ii]:zt,[zt]:ii,[wn]:wn},o=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:E0,fragmentShader:b0}),f=o.clone();f.defines.HORIZONTAL_PASS=1;const _=new jt;_.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Ht(_,o),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let u=this.type;this.render=function(A,g,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===xl&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);const D=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),G=i.state;G.setBlending(bi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const $=u!==this.type;$&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(Z=>Z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,Z=A.length;N<Z;N++){const te=A[N],Y=te.shadow;if(Y===void 0){De("WebGLShadowMap:",te,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const B=Y.getFrameExtents();s.multiply(B),r.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/B.x),s.x=r.x*B.x,Y.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/B.y),s.y=r.y*B.y,Y.mapSize.y=r.y));const L=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=L,Y.map===null||$===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Hi){if(te.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new _n(s.x,s.y,{format:ri,type:vn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),Y.map.texture.name=te.name+".shadowMap",Y.map.depthTexture=new Ri(s.x,s.y,on),Y.map.depthTexture.name=te.name+".shadowMapDepth",Y.map.depthTexture.format=Wn,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Rt,Y.map.depthTexture.magFilter=Rt}else te.isPointLight?(Y.map=new Xa(s.x),Y.map.depthTexture=new Yl(s.x,xn)):(Y.map=new _n(s.x,s.y),Y.map.depthTexture=new Ri(s.x,s.y,xn)),Y.map.depthTexture.name=te.name+".shadowMap",Y.map.depthTexture.format=Wn,this.type===Ps?(Y.map.depthTexture.compareFunction=L?Fl:Ul,Y.map.depthTexture.minFilter=Dt,Y.map.depthTexture.magFilter=Dt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Rt,Y.map.depthTexture.magFilter=Rt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);const O=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();te.isPointLight!==!0&&Y.updateMatrices(te,y);const z=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:y.layers;for(let K=0;K<O;K++){const Q=Y.getCamera(K);if(te.isPointLight){const H=Y.camera,ae=Y.matrix,oe=te.distance||H.far;oe!==H.far&&(H.far=oe,H.updateProjectionMatrix()),zi.setFromMatrixPosition(te.matrixWorld),H.position.copy(zi),Lr.copy(H.position),Lr.add(T0[K]),H.up.copy(A0[K]),H.lookAt(Lr),H.updateMatrixWorld(),ae.makeTranslation(-zi.x,-zi.y,-zi.z),hl.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(hl,H.coordinateSystem,H.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,K),i.clear();else{K===0&&(i.setRenderTarget(Y.map),i.clear());const H=Y.getViewport(K);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),G.viewport(a)}n=Y.getFrustum(K),E(g,y,Q,te,z,this.type)}Y.isPointLightShadow!==!0&&this.type===Hi&&x(Y,y),Y.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(D,P,F)};function x(A,g){const y=e.update(S);o.defines.VSM_SAMPLES!==A.blurSamples&&(o.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,o.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new _n(s.x,s.y,{format:ri,type:vn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),o.uniforms.shadow_pass.value=A.map.depthTexture,o.uniforms.resolution.value.set(A.map.width,A.map.height),o.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(g,null,y,o,S,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(g,null,y,f,S,null)}function b(A,g,y,D){let P=null;const F=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)P=F;else if(P=y.isPointLight===!0?h:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const G=P.uuid,$=g.uuid;let N=c[G];N===void 0&&(N={},c[G]=N);let Z=N[$];Z===void 0&&(Z=P.clone(),N[$]=Z,g.addEventListener("dispose",R)),P=Z}if(P.visible=g.visible,P.wireframe=g.wireframe,D===Hi?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:p[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const G=i.properties.get(P);G.light=y}return P}function E(A,g,y,D,P,F){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===Hi)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);const N=e.update(A),Z=A.material;if(Array.isArray(Z)){const te=N.groups;for(let Y=0,B=te.length;Y<B;Y++){const L=te[Y],O=Z[L.materialIndex];if(O&&O.visible){const z=b(A,O,D,F);A.onBeforeShadow(i,A,g,y,N,z,L),i.renderBufferDirect(y,null,N,z,A,L),A.onAfterShadow(i,A,g,y,N,z,L)}}}else if(Z.visible){const te=b(A,Z,D,F);A.onBeforeShadow(i,A,g,y,N,te,null),i.renderBufferDirect(y,null,N,te,A,null),A.onAfterShadow(i,A,g,y,N,te,null)}}const $=A.children;for(let N=0,Z=$.length;N<Z;N++)E($[N],g,y,D,P,F)}function R(A){A.target.removeEventListener("dispose",R);for(const y in c){const D=c[y],P=A.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function R0(i,e){function t(){let I=!1;const se=new ut;let j=null;const pe=new ut(0,0,0,0);return{setMask:function(he){j!==he&&!I&&(i.colorMask(he,he,he,he),j=he)},setLocked:function(he){I=he},setClear:function(he,de,Re,ze,ce){ce===!0&&(he*=ze,de*=ze,Re*=ze),se.set(he,de,Re,ze),pe.equals(se)===!1&&(i.clearColor(he,de,Re,ze),pe.copy(se))},reset:function(){I=!1,j=null,pe.set(-1,0,0,0)}}}function n(){let I=!1,se=!1,j=null,pe=null,he=null;return{setReversed:function(de){if(se!==de){const Re=e.get("EXT_clip_control");de?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),se=de;const ze=he;he=null,this.setClear(ze)}},getReversed:function(){return se},setTest:function(de){de?xe(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(de){j!==de&&!I&&(i.depthMask(de),j=de)},setFunc:function(de){if(se&&(de=lh[de]),pe!==de){switch(de){case Fr:i.depthFunc(i.NEVER);break;case Or:i.depthFunc(i.ALWAYS);break;case Br:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case kr:i.depthFunc(i.EQUAL);break;case zr:i.depthFunc(i.GEQUAL);break;case Gr:i.depthFunc(i.GREATER);break;case Hr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=de}},setLocked:function(de){I=de},setClear:function(de){he!==de&&(he=de,se&&(de=1-de),i.clearDepth(de))},reset:function(){I=!1,j=null,pe=null,he=null,se=!1}}}function s(){let I=!1,se=null,j=null,pe=null,he=null,de=null,Re=null,ze=null,ce=null;return{setTest:function(Ce){I||(Ce?xe(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Ce){se!==Ce&&!I&&(i.stencilMask(Ce),se=Ce)},setFunc:function(Ce,Be,Me){(j!==Ce||pe!==Be||he!==Me)&&(i.stencilFunc(Ce,Be,Me),j=Ce,pe=Be,he=Me)},setOp:function(Ce,Be,Me){(de!==Ce||Re!==Be||ze!==Me)&&(i.stencilOp(Ce,Be,Me),de=Ce,Re=Be,ze=Me)},setLocked:function(Ce){I=Ce},setClear:function(Ce){ce!==Ce&&(i.clearStencil(Ce),ce=Ce)},reset:function(){I=!1,se=null,j=null,pe=null,he=null,de=null,Re=null,ze=null,ce=null}}}const r=new t,a=new n,l=new s;let h={};const c=new WeakMap;let d={},p={},o={},f=new WeakMap,_=[],S=null,m=!1,u=null,x=null,b=null,E=null,R=null,A=null,g=null,y=new Fe(0,0,0),D=0,P=!1,F=null,G=null,$=null,N=null,Z=null;const te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,B=0;const L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(L)[1]),Y=B>=1):L.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),Y=B>=2);let O=null,z={};const K=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),H=new ut().fromArray(K),ae=new ut().fromArray(Q);function oe(I,se,j,pe){const he=new Uint8Array(4),de=i.createTexture();i.bindTexture(I,de),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<j;Re++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(se+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return de}const Ee={};Ee[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),xe(i.DEPTH_TEST),a.setFunc(Ki),Gt(!1),ct(ho),xe(i.CULL_FACE),Tt(bi);function xe(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function Ie(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function dt(I,se){return o[I]!==se?(i.bindFramebuffer(I,se),o[I]=se,I===i.DRAW_FRAMEBUFFER&&(o[i.FRAMEBUFFER]=se),I===i.FRAMEBUFFER&&(o[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Le(I,se){let j=_,pe=!1;if(I){j=f.get(se),j===void 0&&(j=[],f.set(se,j));const he=I.textures;if(j.length!==he.length||j[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Re=he.length;de<Re;de++)j[de]=i.COLOR_ATTACHMENT0+de;j.length=he.length,pe=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,pe=!0);pe&&i.drawBuffers(j)}function Qe(I){return S!==I?(i.useProgram(I),S=I,!0):!1}const tt={[Ei]:i.FUNC_ADD,[Pc]:i.FUNC_SUBTRACT,[Lc]:i.FUNC_REVERSE_SUBTRACT};tt[Ic]=i.MIN,tt[Dc]=i.MAX;const We={[Nc]:i.ZERO,[Uc]:i.ONE,[Fc]:i.SRC_COLOR,[vl]:i.SRC_ALPHA,[Hc]:i.SRC_ALPHA_SATURATE,[zc]:i.DST_COLOR,[Bc]:i.DST_ALPHA,[Oc]:i.ONE_MINUS_SRC_COLOR,[Ml]:i.ONE_MINUS_SRC_ALPHA,[Gc]:i.ONE_MINUS_DST_COLOR,[kc]:i.ONE_MINUS_DST_ALPHA,[Vc]:i.CONSTANT_COLOR,[Wc]:i.ONE_MINUS_CONSTANT_COLOR,[Xc]:i.CONSTANT_ALPHA,[qc]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(I,se,j,pe,he,de,Re,ze,ce,Ce){if(I===bi){m===!0&&(Ie(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),I!==Cc){if(I!==u||Ce!==P){if((x!==Ei||R!==Ei)&&(i.blendEquation(i.FUNC_ADD),x=Ei,R=Ei),Ce)switch(I){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uo:i.blendFunc(i.ONE,i.ONE);break;case fo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case po:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",I);break}else switch(I){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fo:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case po:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",I);break}b=null,E=null,A=null,g=null,y.set(0,0,0),D=0,u=I,P=Ce}return}he=he||se,de=de||j,Re=Re||pe,(se!==x||he!==R)&&(i.blendEquationSeparate(tt[se],tt[he]),x=se,R=he),(j!==b||pe!==E||de!==A||Re!==g)&&(i.blendFuncSeparate(We[j],We[pe],We[de],We[Re]),b=j,E=pe,A=de,g=Re),(ze.equals(y)===!1||ce!==D)&&(i.blendColor(ze.r,ze.g,ze.b,ce),y.copy(ze),D=ce),u=I,P=!1}function gt(I,se){I.side===wn?Ie(i.CULL_FACE):xe(i.CULL_FACE);let j=I.side===zt;se&&(j=!j),Gt(j),I.blending===Wi&&I.transparent===!1?Tt(bi):Tt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const pe=I.stencilWrite;l.setTest(pe),pe&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Mt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(I){F!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),F=I)}function ct(I){I!==wc?(xe(i.CULL_FACE),I!==G&&(I===ho?i.cullFace(i.BACK):I===Rc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),G=I}function hn(I){I!==$&&(Y&&i.lineWidth(I),$=I)}function Mt(I,se,j){I?(xe(i.POLYGON_OFFSET_FILL),(N!==se||Z!==j)&&(N=se,Z=j,a.getReversed()&&(se=-se,j=-j),i.polygonOffset(se,j))):Ie(i.POLYGON_OFFSET_FILL)}function qt(I){I?xe(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function Yt(I){I===void 0&&(I=i.TEXTURE0+te-1),O!==I&&(i.activeTexture(I),O=I)}function Kt(I,se,j){j===void 0&&(O===null?j=i.TEXTURE0+te-1:j=O);let pe=z[j];pe===void 0&&(pe={type:void 0,texture:void 0},z[j]=pe),(pe.type!==I||pe.texture!==se)&&(O!==j&&(i.activeTexture(j),O=j),i.bindTexture(I,se||Ee[I]),pe.type=I,pe.texture=se)}function k(){const I=z[O];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function at(){try{i.texSubImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function ve(){try{i.texSubImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function Ne(){try{i.texStorage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function w(){try{i.texStorage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function v(){try{i.texImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function X(){try{i.texImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function le(I){return p[I]!==void 0?p[I]:i.getParameter(I)}function re(I,se){p[I]!==se&&(i.pixelStorei(I,se),p[I]=se)}function ue(I){H.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),H.copy(I))}function ge(I){ae.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ae.copy(I))}function ee(I,se){let j=c.get(se);j===void 0&&(j=new WeakMap,c.set(se,j));let pe=j.get(I);pe===void 0&&(pe=i.getUniformBlockIndex(se,I.name),i.uniformBlockBinding(se,pe,pe),j.set(I,pe))}function ie(I,se,j){const he=c.get(se).get(I);h[he]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,j),h[he]=j)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},p={},O=null,z={},o={},h={},f=new WeakMap,_=[],S=null,m=!1,u=null,x=null,b=null,E=null,R=null,A=null,g=null,y=new Fe(0,0,0),D=0,P=!1,F=null,G=null,$=null,N=null,Z=null,H.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:xe,disable:Ie,bindFramebuffer:dt,drawBuffers:Le,useProgram:Qe,setBlending:Tt,setMaterial:gt,setFlipSided:Gt,setCullFace:ct,setLineWidth:hn,setPolygonOffset:Mt,setScissorTest:qt,activeTexture:Yt,bindTexture:Kt,unbindTexture:k,compressedTexImage2D:Zt,compressedTexImage3D:rt,texImage2D:v,texImage3D:X,pixelStorei:re,getParameter:le,updateUBOMapping:ee,uniformBlockBinding:ie,texStorage2D:Ne,texStorage3D:w,texSubImage2D:at,texSubImage3D:ve,compressedTexSubImage2D:_t,compressedTexSubImage3D:Pe,scissor:ue,viewport:ge,reset:fe}}function C0(i,e,t,n,s,r,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,d=new WeakMap,p=new Set;let o;const f=new WeakMap,_=new Set,S=new FinalizationRegistry(w=>_.delete(w));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(w,v){return m?new OffscreenCanvas(w,v):Hs("canvas")}function x(w,v,X){let le=1;const re=Ne(w);if((re.width>X||re.height>X)&&(le=X/Math.max(re.width,re.height)),le<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ue=Math.floor(le*re.width),ge=Math.floor(le*re.height);o===void 0&&(o=u(ue,ge));const ee=v?u(ue,ge):o;return ee.width=ue,ee.height=ge,ee.getContext("2d").drawImage(w,0,0,ue,ge),De("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ue+"x"+ge+")."),ee}else return"data"in w&&De("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),w;return w}function b(w){return w.generateMipmaps}function E(w){i.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,v,X,le,re,ue=!1){if(w!==null){if(i[w]!==void 0)return i[w];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ge;le&&(ge=e.get("EXT_texture_norm16"),ge||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=v;if(v===i.RED&&(X===i.FLOAT&&(ee=i.R32F),X===i.HALF_FLOAT&&(ee=i.R16F),X===i.UNSIGNED_BYTE&&(ee=i.R8),X===i.UNSIGNED_SHORT&&ge&&(ee=ge.R16_EXT),X===i.SHORT&&ge&&(ee=ge.R16_SNORM_EXT)),v===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.R8UI),X===i.UNSIGNED_SHORT&&(ee=i.R16UI),X===i.UNSIGNED_INT&&(ee=i.R32UI),X===i.BYTE&&(ee=i.R8I),X===i.SHORT&&(ee=i.R16I),X===i.INT&&(ee=i.R32I)),v===i.RG&&(X===i.FLOAT&&(ee=i.RG32F),X===i.HALF_FLOAT&&(ee=i.RG16F),X===i.UNSIGNED_BYTE&&(ee=i.RG8),X===i.UNSIGNED_SHORT&&ge&&(ee=ge.RG16_EXT),X===i.SHORT&&ge&&(ee=ge.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RG8UI),X===i.UNSIGNED_SHORT&&(ee=i.RG16UI),X===i.UNSIGNED_INT&&(ee=i.RG32UI),X===i.BYTE&&(ee=i.RG8I),X===i.SHORT&&(ee=i.RG16I),X===i.INT&&(ee=i.RG32I)),v===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),X===i.UNSIGNED_INT&&(ee=i.RGB32UI),X===i.BYTE&&(ee=i.RGB8I),X===i.SHORT&&(ee=i.RGB16I),X===i.INT&&(ee=i.RGB32I)),v===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),X===i.UNSIGNED_INT&&(ee=i.RGBA32UI),X===i.BYTE&&(ee=i.RGBA8I),X===i.SHORT&&(ee=i.RGBA16I),X===i.INT&&(ee=i.RGBA32I)),v===i.RGB&&(X===i.UNSIGNED_SHORT&&ge&&(ee=ge.RGB16_EXT),X===i.SHORT&&ge&&(ee=ge.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),v===i.RGBA){const ie=ue?Gs:Ye.getTransfer(re);X===i.FLOAT&&(ee=i.RGBA32F),X===i.HALF_FLOAT&&(ee=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ee=ie===et?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ge&&(ee=ge.RGBA16_EXT),X===i.SHORT&&ge&&(ee=ge.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function g(w,v){let X;return w?v===null||v===xn||v===wi?X=i.DEPTH24_STENCIL8:v===on?X=i.DEPTH32F_STENCIL8:v===$i&&(X=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===xn||v===wi?X=i.DEPTH_COMPONENT24:v===on?X=i.DEPTH_COMPONENT32F:v===$i&&(X=i.DEPTH_COMPONENT16),X}function y(w,v){return b(w)===!0||w.isFramebufferTexture&&w.minFilter!==Rt&&w.minFilter!==Dt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function D(w){const v=new WeakRef(w);n.get(w).__ref=v,_.add(v),S.register(w,v,v)}function P(w){const v=n.get(w).__ref;v!==void 0&&(_.delete(v),S.unregister(v))}function F(w){$(w.target)}function G(w){N(w.target)}function $(w){w.removeEventListener("dispose",F),P(w),te(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&p.delete(w)}function N(w){w.removeEventListener("dispose",G),P(w),B(w)}function Z(){for(const w of _){const v=w.deref();v!==void 0&&(v.isRenderTarget===!0?N(v):$(v))}_.clear(),p.clear()}function te(w){const v=n.get(w);if(v.__webglInit===void 0)return;const X=w.source,le=f.get(X);if(le){const re=le[v.__cacheKey];re.usedTimes--,re.usedTimes===0&&Y(w),Object.keys(le).length===0&&f.delete(X)}n.remove(w)}function Y(w){const v=n.get(w);i.deleteTexture(v.__webglTexture);const X=w.source,le=f.get(X);delete le[v.__cacheKey],a.memory.textures--}function B(w){const v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();const X=w.depthTexture;if(X&&X.renderTarget===w&&$(X),w.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(v.__webglFramebuffer[re]))for(let ue=0;ue<v.__webglFramebuffer[re].length;ue++)i.deleteFramebuffer(v.__webglFramebuffer[re][ue]);else i.deleteFramebuffer(v.__webglFramebuffer[re]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[re])}else{if(Array.isArray(v.__webglFramebuffer))for(let re=0;re<v.__webglFramebuffer.length;re++)i.deleteFramebuffer(v.__webglFramebuffer[re]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let re=0;re<v.__webglColorRenderbuffer.length;re++)v.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[re]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const le=w.textures;for(let re=0,ue=le.length;re<ue;re++){const ge=n.get(le[re]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(le[re])}n.remove(w)}let L=0;function O(){L=0}function z(){return L}function K(w){L=w}function Q(){const w=L;return w>=s.maxTextures&&De("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,w}function H(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ae(w,v){const X=n.get(w);if(w.isVideoTexture&&_t(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&X.__version!==w.version){const le=w.image;if(le===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(X,w,v);return}}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+v)}function oe(w,v){const X=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){gt(X,w,v);return}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+v)}function Ee(w,v){const X=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){gt(X,w,v);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+v)}function xe(w,v){const X=n.get(w);if(w.version>0&&X.__version!==w.version){Gt(X,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+v)}const Ie={[si]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Vr]:i.MIRRORED_REPEAT},dt={[Rt]:i.NEAREST,[Zc]:i.NEAREST_MIPMAP_NEAREST,[as]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[rr]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Le={[jc]:i.NEVER,[Ol]:i.ALWAYS,[eh]:i.LESS,[Ul]:i.LEQUAL,[th]:i.EQUAL,[Fl]:i.GEQUAL,[nh]:i.GREATER,[ih]:i.NOTEQUAL};function Qe(w,v){if(v.type===on&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Dt||v.magFilter===rr||v.magFilter===as||v.magFilter===Gn||v.minFilter===Dt||v.minFilter===rr||v.minFilter===as||v.minFilter===Gn)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Ie[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ie[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ie[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,dt[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,dt[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Le[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Rt||v.minFilter!==as&&v.minFilter!==Gn||v.type===on&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function tt(w,v){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",F),D(v));const le=v.source;let re=f.get(le);re===void 0&&(re={},f.set(le,re));const ue=H(v);if(ue!==w.__cacheKey){re[ue]===void 0&&(re[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),re[ue].usedTimes++;const ge=re[w.__cacheKey];ge!==void 0&&(re[w.__cacheKey].usedTimes--,ge.usedTimes===0&&Y(v)),w.__cacheKey=ue,w.__webglTexture=re[ue].texture}return X}function We(w,v,X){return Math.floor(Math.floor(w/X)/v)}function Tt(w,v,X,le){const ue=w.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,X,le,v.data);else{ue.sort((I,se)=>I.start-se.start);let ge=0;for(let I=1;I<ue.length;I++){const se=ue[ge],j=ue[I],pe=se.start+se.count,he=We(j.start,v.width,4),de=We(se.start,v.width,4);j.start<=pe+1&&he===de&&We(j.start+j.count-1,v.width,4)===he?se.count=Math.max(se.count,j.start+j.count-se.start):(++ge,ue[ge]=j)}ue.length=ge+1;const ee=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let I=0,se=ue.length;I<se;I++){const j=ue[I],pe=Math.floor(j.start/4),he=Math.ceil(j.count/4),de=pe%v.width,Re=Math.floor(pe/v.width),ze=he,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,de,Re,ze,ce,X,le,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function gt(w,v,X){let le=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(le=i.TEXTURE_3D);const re=tt(w,v),ue=v.source;t.bindTexture(le,w.__webglTexture,i.TEXTURE0+X);const ge=n.get(ue);if(ue.version!==ge.__version||re===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const ce=Ye.getPrimaries(Ye.workingColorSpace),Ce=v.colorSpace===zn?null:Ye.getPrimaries(v.colorSpace),Be=v.colorSpace===zn||ce===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ie=x(v.image,!1,s.maxTextureSize);ie=Pe(v,ie);const fe=r.convert(v.format,v.colorSpace),I=r.convert(v.type);let se=A(v.internalFormat,fe,I,v.normalized,v.colorSpace,v.isVideoTexture);Qe(le,v);let j;const pe=v.mipmaps,he=v.isVideoTexture!==!0,de=ge.__version===void 0||re===!0,Re=ue.dataReady,ze=y(v,ie);if(v.isDepthTexture)se=g(v.format===Hn,v.type),de&&(he?t.texStorage2D(i.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,fe,I,null));else if(v.isDataTexture)if(pe.length>0){he&&de&&t.texStorage2D(i.TEXTURE_2D,ze,se,pe[0].width,pe[0].height);for(let ce=0,Ce=pe.length;ce<Ce;ce++)j=pe[ce],he?Re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,j.width,j.height,fe,I,j.data):t.texImage2D(i.TEXTURE_2D,ce,se,j.width,j.height,0,fe,I,j.data);v.generateMipmaps=!1}else he?(de&&t.texStorage2D(i.TEXTURE_2D,ze,se,ie.width,ie.height),Re&&Tt(v,ie,fe,I)):t.texImage2D(i.TEXTURE_2D,0,se,ie.width,ie.height,0,fe,I,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){he&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,se,pe[0].width,pe[0].height,ie.depth);for(let ce=0,Ce=pe.length;ce<Ce;ce++)if(j=pe[ce],v.format!==pn)if(fe!==null)if(he){if(Re)if(v.layerUpdates.size>0){const Be=Vo(j.width,j.height,v.format,v.type);for(const Me of v.layerUpdates){const je=j.data.subarray(Me*Be/j.data.BYTES_PER_ELEMENT,(Me+1)*Be/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Me,j.width,j.height,1,fe,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,j.width,j.height,ie.depth,fe,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,se,j.width,j.height,ie.depth,0,j.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,j.width,j.height,ie.depth,fe,I,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,se,j.width,j.height,ie.depth,0,fe,I,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{he&&de&&t.texStorage2D(i.TEXTURE_2D,ze,se,pe[0].width,pe[0].height);for(let ce=0,Ce=pe.length;ce<Ce;ce++)j=pe[ce],v.format!==pn?fe!==null?he?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,j.width,j.height,fe,j.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,se,j.width,j.height,0,j.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,j.width,j.height,fe,I,j.data):t.texImage2D(i.TEXTURE_2D,ce,se,j.width,j.height,0,fe,I,j.data)}else if(v.isDataArrayTexture)if(he){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,se,ie.width,ie.height,ie.depth),Re)if(v.layerUpdates.size>0){const ce=Vo(ie.width,ie.height,v.format,v.type);for(const Ce of v.layerUpdates){const Be=ie.data.subarray(Ce*ce/ie.data.BYTES_PER_ELEMENT,(Ce+1)*ce/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,ie.width,ie.height,1,fe,I,Be)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,fe,I,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,fe,I,ie.data);else if(v.isData3DTexture)he?(de&&t.texStorage3D(i.TEXTURE_3D,ze,se,ie.width,ie.height,ie.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,fe,I,ie.data)):t.texImage3D(i.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,fe,I,ie.data);else if(v.isFramebufferTexture){if(de)if(he)t.texStorage2D(i.TEXTURE_2D,ze,se,ie.width,ie.height);else{let ce=ie.width,Ce=ie.height;for(let Be=0;Be<ze;Be++)t.texImage2D(i.TEXTURE_2D,Be,se,ce,Ce,0,fe,I,null),ce>>=1,Ce>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){const ce=i.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ie.parentNode!==ce){ce.appendChild(ie),p.add(v),ce.onpaint=Ce=>{const Be=Ce.changedElements;for(const Me of p)Be.includes(Me.image)&&(Me.needsUpdate=!0)},ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{const Be=i.RGBA,Me=i.RGBA,je=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Be,Me,je,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(he&&de){const ce=Ne(pe[0]);t.texStorage2D(i.TEXTURE_2D,ze,se,ce.width,ce.height)}for(let ce=0,Ce=pe.length;ce<Ce;ce++)j=pe[ce],he?Re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,fe,I,j):t.texImage2D(i.TEXTURE_2D,ce,se,fe,I,j);v.generateMipmaps=!1}else if(he){if(de){const ce=Ne(ie);t.texStorage2D(i.TEXTURE_2D,ze,se,ce.width,ce.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,I,ie)}else t.texImage2D(i.TEXTURE_2D,0,se,fe,I,ie);b(v)&&v.mipmapsAutoUpdate===!0&&E(le),ge.__version=ue.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Gt(w,v,X){if(v.image.length!==6)return;const le=tt(w,v),re=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+X);const ue=n.get(re);if(re.version!==ue.__version||le===!0){t.activeTexture(i.TEXTURE0+X);const ge=Ye.getPrimaries(Ye.workingColorSpace),ee=v.colorSpace===zn?null:Ye.getPrimaries(v.colorSpace),ie=v.colorSpace===zn||ge===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const fe=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,se=[];for(let Me=0;Me<6;Me++)!fe&&!I?se[Me]=x(v.image[Me],!0,s.maxCubemapSize):se[Me]=I?v.image[Me].image:v.image[Me],se[Me]=Pe(v,se[Me]);const j=se[0],pe=r.convert(v.format,v.colorSpace),he=r.convert(v.type);let de=A(v.internalFormat,pe,he,v.normalized,v.colorSpace);const Re=v.isVideoTexture!==!0,ze=ue.__version===void 0||le===!0,ce=re.dataReady;let Ce=y(v,j);Qe(i.TEXTURE_CUBE_MAP,v);let Be;if(v.isDepthTexture){if(de=g(v.format===Hn,v.type),ze)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,j.width,j.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,de,j.width,j.height,0,pe,he,null)}else if(fe){Re&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,de,j.width,j.height);for(let Me=0;Me<6;Me++){Be=se[Me].mipmaps;for(let je=0;je<Be.length;je++){const St=Be[je];v.format!==pn?pe!==null?Re?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je,0,0,St.width,St.height,pe,St.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je,de,St.width,St.height,0,St.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je,0,0,St.width,St.height,pe,he,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je,de,St.width,St.height,0,pe,he,St.data)}}}else{if(Be=v.mipmaps,Re&&ze){Be.length>0&&Ce++;const Me=Ne(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,de,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(I){Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,se[Me].width,se[Me].height,pe,he,se[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,de,se[Me].width,se[Me].height,0,pe,he,se[Me].data);for(let je=0;je<Be.length;je++){const Ln=Be[je].image[Me].image;Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je+1,0,0,Ln.width,Ln.height,pe,he,Ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je+1,de,Ln.width,Ln.height,0,pe,he,Ln.data)}}else{Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,pe,he,se[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,de,pe,he,se[Me]);for(let je=0;je<Be.length;je++){const St=Be[je];Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je+1,0,0,pe,he,St.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je+1,de,pe,he,St.image[Me])}}}b(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ue.__version=re.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ct(w,v,X,le,re,ue){const ge=r.convert(X.format,X.colorSpace),ee=r.convert(X.type),ie=A(X.internalFormat,ge,ee,X.normalized,X.colorSpace),fe=n.get(v),I=n.get(X);if(I.__renderTarget=v,!fe.__hasExternalTextures){const se=Math.max(1,v.width>>ue),j=Math.max(1,v.height>>ue);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ue,ie,se,j,v.depth,0,ge,ee,null):t.texImage2D(re,ue,ie,se,j,0,ge,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ve(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,re,I.__webglTexture,0,at(v)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,re,I.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(w,v,X){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){const le=v.depthTexture,re=le&&le.isDepthTexture?le.type:null,ue=g(v.stencilBuffer,re),ge=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(v),ue,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(v),ue,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ue,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,w)}else{const le=v.textures;for(let re=0;re<le.length;re++){const ue=le[re],ge=r.convert(ue.format,ue.colorSpace),ee=r.convert(ue.type),ie=A(ue.internalFormat,ge,ee,ue.normalized,ue.colorSpace);ve(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(v),ie,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(v),ie,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ie,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(w,v,X){const le=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=n.get(v.depthTexture);re.__renderTarget=v;const ue=le?v.depthTexture.image[0]:v.depthTexture.image;(!re.__webglTexture||ue.width!==v.width||ue.height!==v.height)&&(ue.width=v.width,ue.height=v.height,v.depthTexture.needsUpdate=!0),le?xe(v.depthTexture,0):ae(v.depthTexture,0);const ge=re.__webglTexture,ee=at(v),ie=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,fe=v.depthTexture.format===Hn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Wn)ve(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ie,ge,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,ie,ge,0);else if(v.depthTexture.format===Hn)ve(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ie,ge,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,ie,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(w){const v=n.get(w),X=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const le=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),le){const re=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),v.__depthDisposeCallback=re}v.__boundDepthTexture=le}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(X)for(let le=0;le<6;le++)Mt(v.__webglFramebuffer[le],w,le);else w.texture.mipmaps.length>0?Mt(v.__webglFramebuffer[0],w,0):Mt(v.__webglFramebuffer,w,0);else if(X){v.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[le]),v.__webglDepthbuffer[le]===void 0)v.__webglDepthbuffer[le]=i.createRenderbuffer(),hn(v.__webglDepthbuffer[le],w,!1);else{const re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ue)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),hn(v.__webglDepthbuffer,w,!1);else{const re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(w,v,X){const le=n.get(w);v!==void 0&&ct(le.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&qt(w)}function Kt(w){const v=w.texture,X=n.get(w),le=n.get(v);w.addEventListener("dispose",G),D(w);const re=w.textures,ue=w.isWebGLCubeRenderTarget===!0,ge=re.length>1;if(ge||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=v.version,a.memory.textures++),ue){X.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0){X.__webglFramebuffer[ee]=[];for(let ie=0;ie<v.mipmaps.length;ie++)X.__webglFramebuffer[ee][ie]=i.createFramebuffer()}else X.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(v.mipmaps.length>0){X.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)X.__webglFramebuffer[ee]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ge)for(let ee=0,ie=re.length;ee<ie;ee++){const fe=n.get(re[ee]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ve(w)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ee=0;ee<re.length;ee++){const ie=re[ee];X.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ee]);const fe=r.convert(ie.format,ie.colorSpace),I=r.convert(ie.type),se=A(ie.internalFormat,fe,I,ie.normalized,ie.colorSpace,w.isXRRenderTarget===!0),j=at(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,X.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),hn(X.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)ct(X.__webglFramebuffer[ee][ie],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else ct(X.__webglFramebuffer[ee],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);b(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ee=0,ie=re.length;ee<ie;ee++){const fe=re[ee],I=n.get(fe);let se=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(se=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,I.__webglTexture),Qe(se,fe),ct(X.__webglFramebuffer,w,fe,i.COLOR_ATTACHMENT0+ee,se,0),b(fe)&&E(se)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ee=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,le.__webglTexture),Qe(ee,v),v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)ct(X.__webglFramebuffer[ie],w,v,i.COLOR_ATTACHMENT0,ee,ie);else ct(X.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,ee,0);b(v)?E(ee):v.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&qt(w)}function k(w){const v=w.textures;for(let X=0,le=v.length;X<le;X++){const re=v[X];if(b(re)&&re.mipmapsAutoUpdate===!0){const ue=R(w),ge=n.get(re).__webglTexture;t.bindTexture(ue,ge),E(ue),t.unbindTexture()}}}const Zt=[];function rt(w){if(w.samples>0){if(ve(w)===!1){const v=w.textures,X=w.width,le=w.height;let re=i.COLOR_BUFFER_BIT;const ue=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(w),ee=v.length>1;if(ee)for(let fe=0;fe<v.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<v.length;fe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);const I=n.get(v[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,X,le,0,0,X,le,re,i.NEAREST),h===!0&&(Zt.length=0,Zt.push(i.COLOR_ATTACHMENT0+fe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Zt.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let fe=0;fe<v.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);const I=n.get(v[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&h){const v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function at(w){return Math.min(s.maxSamples,w.samples)}function ve(w){const v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function _t(w){const v=a.render.frame;d.get(w)!==v&&(d.set(w,v),w.update())}function Pe(w,v){const X=w.colorSpace,le=w.format,re=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==zs&&X!==zn&&(Ye.getTransfer(X)===et?(le!==pn||re!==Xt)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",X)),v}function Ne(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=O,this.getTextureUnits=z,this.setTextureUnits=K,this.setTexture2D=ae,this.setTexture2DArray=oe,this.setTexture3D=Ee,this.setTextureCube=xe,this.rebindTextures=Yt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=ve,this.dispose=Z}function P0(i,e){function t(n,s=zn){let r;const a=Ye.getTransfer(s);if(n===Xt)return i.UNSIGNED_BYTE;if(n===Ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cl)return i.BYTE;if(n===Pl)return i.SHORT;if(n===$i)return i.UNSIGNED_SHORT;if(n===Ra)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Dl)return i.ALPHA;if(n===Nl)return i.RGB;if(n===pn)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===Hn)return i.DEPTH_STENCIL;if(n===Ys)return i.RED;if(n===La)return i.RED_INTEGER;if(n===ri)return i.RG;if(n===Ia)return i.RG_INTEGER;if(n===Da)return i.RGBA_INTEGER;if(n===Ls||n===Is||n===Ds||n===Ns)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ls)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ls)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ds)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wr||n===Xr||n===qr||n===Yr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kr||n===Zr||n===$r||n===Jr||n===Qr||n===Os||n===jr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kr||n===Zr)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$r)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jr)return r.COMPRESSED_R11_EAC;if(n===Qr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Os)return r.COMPRESSED_RG11_EAC;if(n===jr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ea)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===na)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ia)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ra)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===aa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ha)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ua)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===ma||n===ga)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pa)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_a||n===xa||n===Bs||n===va)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const L0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I0=`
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

}`;class D0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Kl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new qn({vertexShader:L0,fragmentShader:I0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N0 extends ai{constructor(e,t){super();const n=this;let s=null,r=1,a=null,l="local-floor",h=1,c=null,d=null,p=null,o=null,f=null,_=null;const S=typeof XRWebGLBinding<"u",m=new D0,u={},x=t.getContextAttributes();let b=null,E=null;const R=[],A=[],g=new Ve;let y=null,D=null;const P=new Qt;P.viewport=new ut;const F=new Qt;F.viewport=new ut;const G=[P,F],$=new Wh;let N=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ae=R[H];return ae===void 0&&(ae=new pr,R[H]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(H){let ae=R[H];return ae===void 0&&(ae=new pr,R[H]=ae),ae.getGripSpace()},this.getHand=function(H){let ae=R[H];return ae===void 0&&(ae=new pr,R[H]=ae),ae.getHandSpace()};function te(H){const ae=A.indexOf(H.inputSource);if(ae===-1)return;const oe=R[ae];oe!==void 0&&(oe.update(H.inputSource,H.frame,c||a),oe.dispatchEvent({type:H.type,data:H.inputSource}))}function Y(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",B);for(let H=0;H<R.length;H++){const ae=A[H];ae!==null&&(A[H]=null,R[H].disconnect(ae))}N=null,Z=null,m.reset();for(const H in u)delete u[H];if(e.setRenderTarget(b),f=null,o=null,p=null,s=null,E=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),D!==null){const H=D.camera;H.fov=D.fov,H.zoom=D.zoom,H.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){l=H,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return o!==null?o:f},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Ee=null,xe=null;x.depth&&(xe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?Hn:Wn,Ee=x.stencil?wi:xn);const Ie={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};p=this.getBinding(),o=p.createProjectionLayer(Ie),s.updateRenderState({layers:[o]}),e.setPixelRatio(1),e.setSize(o.textureWidth,o.textureHeight,!1),E=new _n(o.textureWidth,o.textureHeight,{format:pn,type:Xt,depthTexture:new Ri(o.textureWidth,o.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1,storeMultisampledDepthBuffer:o.ignoreDepthValues===!1,storeMultisampledStencilBuffer:o.ignoreDepthValues===!1})}else{const oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new _n(f.framebufferWidth,f.framebufferHeight,{format:pn,type:Xt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(l),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(H){for(let ae=0;ae<H.removed.length;ae++){const oe=H.removed[ae],Ee=A.indexOf(oe);Ee>=0&&(A[Ee]=null,R[Ee].disconnect(oe))}for(let ae=0;ae<H.added.length;ae++){const oe=H.added[ae];let Ee=A.indexOf(oe);if(Ee===-1){for(let Ie=0;Ie<R.length;Ie++)if(Ie>=A.length){A.push(oe),Ee=Ie;break}else if(A[Ie]===null){A[Ie]=oe,Ee=Ie;break}if(Ee===-1)break}const xe=R[Ee];xe&&xe.connect(oe)}}function L(H,ae){ae===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ae.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ae=H.near,oe=H.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),$.near=F.near=P.near=ae,$.far=F.far=P.far=oe,(N!==$.near||Z!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),N=$.near,Z=$.far),$.layers.mask=H.layers.mask|6,P.layers.mask=$.layers.mask&-5,F.layers.mask=$.layers.mask&-3;const Ee=H.parent,xe=$.cameras;L($,Ee);for(let Ie=0;Ie<xe.length;Ie++)L(xe[Ie],Ee);$.projectionMatrix.copy(P.projectionMatrix),$.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&H.isPerspectiveCamera&&(D={camera:H,fov:H.fov,zoom:H.zoom}),O(H,$,Ee)};function O(H,ae,oe){oe===null?H.matrix.copy(ae.matrixWorld):(H.matrix.copy(oe.matrixWorld),H.matrix.invert(),H.matrix.multiply(ae.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ae.projectionMatrix),H.projectionMatrixInverse.copy(ae.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ma*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(o===null&&f===null))return h},this.setFoveation=function(H){h=H,o!==null&&(o.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh($)},this.getCameraTexture=function(H){return u[H]};let z=null;function K(H,ae){if(d=ae.getViewerPose(c||a),_=ae,d!==null){const oe=d.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Ee=!1;oe.length!==$.cameras.length&&($.cameras.length=0,Ee=!0);for(let Le=0;Le<oe.length;Le++){const Qe=oe[Le];let tt=null;if(f!==null)tt=f.getViewport(Qe);else{const Tt=p.getViewSubImage(o,Qe);tt=Tt.viewport,Le===0&&(e.setRenderTargetTextures(E,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(E))}let We=G[Le];We===void 0&&(We=new Qt,We.layers.enable(Le),We.viewport=new ut,G[Le]=We),We.matrix.fromArray(Qe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Qe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(tt.x,tt.y,tt.width,tt.height),Le===0&&($.matrix.copy(We.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Ee===!0&&$.cameras.push(We)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();const Le=p.getDepthInformation(oe[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(xe&&xe.includes("camera-access")&&S){e.state.unbindTexture(),p=n.getBinding();for(let Le=0;Le<oe.length;Le++){const Qe=oe[Le].camera;if(Qe){let tt=u[Qe];tt||(tt=new Kl,u[Qe]=tt);const We=p.getCameraImage(Qe);tt.sourceTexture=We}}}}for(let oe=0;oe<R.length;oe++){const Ee=A[oe],xe=R[oe];Ee!==null&&xe!==void 0&&xe.update(Ee,ae,c||a)}z&&z(H,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),_=null}const Q=new tc;Q.setAnimationLoop(K),this.setAnimationLoop=function(H){z=H},this.dispose=function(){}}}const U0=new it,uc=new Ue;uc.set(-1,0,0,0,1,0,0,0,1);function F0(i,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Zl(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,x,b,E){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(m,u):u.isMeshLambertMaterial?(r(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(m,u),p(m,u)):u.isMeshPhongMaterial?(r(m,u),d(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(m,u),o(m,u),u.isMeshPhysicalMaterial&&f(m,u,E)):u.isMeshMatcapMaterial?(r(m,u),_(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),S(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&l(m,u)):u.isPointsMaterial?h(m,u,x,b):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===zt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===zt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const x=e.get(u),b=x.envMap,E=x.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(U0.makeRotationFromEuler(E)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(uc),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function l(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function h(m,u,x,b){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*x,m.scale.value=b*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function p(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function o(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,x){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===zt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,u){u.matcap&&(m.matcap.value=u.matcap)}function S(m,u){const x=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function O0(i,e,t,n){let s={},r={};function a(x,b){const E=b.program;n.uniformBlockBinding(x,E,s[x.id])}function l(x,b){let E=s[x.id];E===void 0&&(_(x),E=h(x),s[x.id]=E,x.addEventListener("dispose",m));const R=b.program;n.updateUBOMapping(x,R);const A=e.render.frame;r[x.id]!==A&&(c(x),r[x.id]=A)}function h(x){const b=i.createBuffer(),E=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(x){const b=s[x.id],E=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,g=E.length;A<g;A++){const y=E[A];if(Array.isArray(y))for(let D=0,P=y.length;D<P;D++)d(y[D],A,D,R);else d(y,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,b,E,R){if(o(x,b,E,R)===!0){const A=x.__offset,g=x.value;if(Array.isArray(g)){let y=0;for(let D=0;D<g.length;D++){const P=g[D],F=S(P,!0);p(P,x.__data,y),y+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,x.__data)}}function p(x,b,E){typeof x=="number"||typeof x=="boolean"?b[E]=x:x.isMatrix3?(b[E]=x.elements[0],b[E+1]=x.elements[1],b[E+2]=x.elements[2],b[E+3]=0,b[E+4]=x.elements[3],b[E+5]=x.elements[4],b[E+6]=x.elements[5],b[E+7]=0,b[E+8]=x.elements[6],b[E+9]=x.elements[7],b[E+10]=x.elements[8],b[E+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-E),E):x.toArray(b,E)}function o(x,b,E,R){const A=x.value,g=b+"_"+E;if(Array.isArray(A)){R[g]===void 0&&(R[g]=[]);const y=R[g];let D=!1;for(let P=0;P<A.length;P++)f(A[P],y,P)===!0&&(D=!0);return D}return f(A,R,g)}function f(x,b,E){if(b[E]===void 0)return typeof x=="number"||typeof x=="boolean"?b[E]=x:ArrayBuffer.isView(x)?b[E]=x.slice():b[E]=x.clone(),!0;{const R=b[E];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return b[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function _(x){const b=x.uniforms;let E=0;const R=16;for(let g=0,y=b.length;g<y;g++){const D=Array.isArray(b[g])?b[g]:[b[g]];for(let P=0,F=D.length;P<F;P++){const G=D[P],$=Array.isArray(G.value)?G.value:[G.value],N=Array.isArray(b[g])||Array.isArray(G.value);let Z=E;for(let Y=0,B=$.length;Y<B;Y++){const L=$[Y],O=S(L,N),z=E%R,K=z%O.boundary,Q=z+K;E+=K,Q!==0&&R-Q<O.storage&&(E+=R-Q),Y===0&&(Z=E),E+=O.storage}const te=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new te((E-Z)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Z}}const A=E%R;return A>0&&(E+=R-A),x.__size=E,x.__cache={},this}function S(x,b){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=16,E.storage=48):x.isMatrix4?(E.boundary=16,E.storage=64):x.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):De("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(x){const b=x.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function u(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:l,dispose:u}}const B0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let dn=null;function k0(){return dn===null&&(dn=new Oa(B0,16,16,ri,vn),dn.name="DFG_LUT",dn.minFilter=Dt,dn.magFilter=Dt,dn.wrapS=Rn,dn.wrapT=Rn,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}class z0{constructor(e={}){const{canvas:t=ah(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:o=!1,outputBufferType:f=Xt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const S=f,m=new Set([Da,Ia,La]),u=new Set([Xt,xn,$i,wi,Ca,Pa]),x=new Uint32Array(4),b=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const g=[],y=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let F=!1,G=null,$=null,N=null,Z=null;this._outputColorSpace=kt;let te=0,Y=0,B=null,L=-1,O=null;const z=new ut,K=new ut;let Q=null;const H=new Fe(0);let ae=0,oe=t.width,Ee=t.height,xe=1,Ie=null,dt=null;const Le=new ut(0,0,oe,Ee),Qe=new ut(0,0,oe,Ee);let tt=!1;const We=new Qi,Tt=new Ba;let gt=!1,Gt=!1;const ct=new it,hn=new V,Mt=new ut,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Kt(){return B===null?xe:1}let k=n;function Zt(M,U){return t.getContext(M,U)}let rt,at,ve,_t,Pe,Ne,w,v,X,le,re,ue,ge,ee,ie,fe,I,se,j,pe,he,de,Re;try{const M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Aa}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Me,!1),k===null){const U="webgl2";if(k=Zt(U,M),k===null)throw Zt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(M){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),$e("WebGLRenderer: "+M.message),M}function ze(){rt=new Vf(k),rt.init(),he=new P0(k,rt),at=new If(k,rt,e,he),ve=new R0(k,rt),at.reversedDepthBuffer&&o&&ve.buffers.depth.setReversed(!0),$=k.createFramebuffer(),N=k.createFramebuffer(),Z=k.createFramebuffer(),_t=new qf(k),Pe=new p0,Ne=new C0(k,rt,ve,Pe,at,he,_t),w=new Hf(P),v=new Yh(k),de=new Pf(k,v),X=new Wf(k,v,_t,de),le=new Kf(k,X,v,de,_t),se=new Yf(k,at,Ne),ie=new Df(Pe),re=new f0(P,w,rt,at,de,ie),ue=new F0(P,Pe),ge=new g0,ee=new y0(rt),I=new Cf(P,w,ve,le,_,h),fe=new w0(P,le,at),Re=new O0(k,_t,at,ve),j=new Lf(k,rt,_t),pe=new Xf(k,rt,_t),_t.programs=re.programs,P.capabilities=at,P.extensions=rt,P.properties=Pe,P.renderLists=ge,P.shadowMap=fe,P.state=ve,P.info=_t}S!==Xt&&(D=new $f(S,t.width,t.height,l,s,r));const ce=new N0(P,k);this.xr=ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const M=rt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=rt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(M){M!==void 0&&(xe=M,this.setSize(oe,Ee,!1))},this.getSize=function(M){return M.set(oe,Ee)},this.setSize=function(M,U,J=!0){if(ce.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=M,Ee=U,t.width=Math.floor(M*xe),t.height=Math.floor(U*xe),J===!0&&(t.style.width=M+"px",t.style.height=U+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(oe*xe,Ee*xe).floor()},this.setDrawingBufferSize=function(M,U,J){oe=M,Ee=U,xe=J,t.width=Math.floor(M*J),t.height=Math.floor(U*J),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(S===Xt){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(z)},this.getViewport=function(M){return M.copy(Le)},this.setViewport=function(M,U,J,W){M.isVector4?Le.set(M.x,M.y,M.z,M.w):Le.set(M,U,J,W),ve.viewport(z.copy(Le).multiplyScalar(Kt()).round())},this.getScissor=function(M){return M.copy(Qe)},this.setScissor=function(M,U,J,W){M.isVector4?Qe.set(M.x,M.y,M.z,M.w):Qe.set(M,U,J,W),ve.scissor(K.copy(Qe).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(M){ve.setScissorTest(tt=M)},this.setOpaqueSort=function(M){Ie=M},this.setTransparentSort=function(M){dt=M},this.getClearColor=function(M){return M.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,J=!0){let W=0;if(M){let q=!1;if(B!==null){const _e=B.texture.format;q=m.has(_e)}if(q){const _e=B.texture.type,be=u.has(_e),me=I.getClearColor(),ye=I.getClearAlpha(),we=me.r,Oe=me.g,Xe=me.b;be?(x[0]=we,x[1]=Oe,x[2]=Xe,x[3]=ye,k.clearBufferuiv(k.COLOR,0,x)):(b[0]=we,b[1]=Oe,b[2]=Xe,b[3]=ye,k.clearBufferiv(k.COLOR,0,b))}else W|=k.COLOR_BUFFER_BIT}U&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),G=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),I.dispose(),ge.dispose(),ee.dispose(),Ne.dispose(),Pe.dispose(),w.dispose(),le.dispose(),X.dispose(),de.dispose(),Re.dispose(),re.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",eo),ce.removeEventListener("sessionend",to),Yn.stop()};function Ce(M){M.preventDefault(),_o("WebGLRenderer: Context Lost."),F=!0}function Be(){_o("WebGLRenderer: Context Restored."),F=!1;const M=_t.autoReset,U=fe.enabled,J=fe.autoUpdate,W=fe.needsUpdate,q=fe.type;ze(),_t.autoReset=M,fe.enabled=U,fe.autoUpdate=J,fe.needsUpdate=W,fe.type=q}function Me(M){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function je(M){const U=M.target;U.removeEventListener("dispose",je),St(U)}function St(M){Ln(M),Pe.remove(M)}function Ln(M){const U=Pe.get(M).programs;U!==void 0&&(U.forEach(function(J){re.releaseProgram(J)}),M.isShaderMaterial&&re.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,J,W,q,_e){U===null&&(U=qt);const be=q.isMesh&&q.matrixWorld.determinantAffine()<0,me=bc(M,U,J,W,q);ve.setMaterial(W,be);let ye=J.index,we=1;if(W.wireframe===!0){if(ye=X.getWireframeAttribute(J),ye===void 0)return;we=2}const Oe=J.drawRange,Xe=J.attributes.position;let Te=Oe.start*we,qe=(Oe.start+Oe.count)*we;_e!==null&&(Te=Math.max(Te,_e.start*we),qe=Math.min(qe,(_e.start+_e.count)*we)),ye!==null?(Te=Math.max(Te,0),qe=Math.min(qe,ye.count)):Xe!=null&&(Te=Math.max(Te,0),qe=Math.min(qe,Xe.count));const ft=qe-Te;if(ft<0||ft===1/0)return;de.setup(q,W,me,J,ye);let st,nt=j;if(ye!==null&&(st=v.get(ye),nt=pe,nt.setIndex(st)),q.isMesh)W.wireframe===!0?(ve.setLineWidth(W.wireframeLinewidth*Kt()),nt.setMode(k.LINES)):nt.setMode(k.TRIANGLES);else if(q.isLine){let Ct=W.linewidth;Ct===void 0&&(Ct=1),ve.setLineWidth(Ct*Kt()),q.isLineSegments?nt.setMode(k.LINES):q.isLineLoop?nt.setMode(k.LINE_LOOP):nt.setMode(k.LINE_STRIP)}else q.isPoints?nt.setMode(k.POINTS):q.isSprite&&nt.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))nt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ct=q._multiDrawStarts,Ae=q._multiDrawCounts,Ut=q._multiDrawCount,Je=ye?v.get(ye).bytesPerElement:1,Kn=Pe.get(W).currentProgram.getUniforms();for(let Pt=0;Pt<Ut;Pt++)Kn.setValue(k,"_gl_DrawID",Pt),nt.render(Ct[Pt]/Je,Ae[Pt])}else if(q.isInstancedMesh)nt.renderInstances(Te,ft,q.count);else if(J.isInstancedBufferGeometry){const Ct=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ae=Math.min(J.instanceCount,Ct);nt.renderInstances(Te,ft,Ae)}else nt.render(Te,ft)};function ja(M,U,J,W){G!==null&&M.isNodeMaterial&&G.setObject(W,M),gt===!0&&ie.setState(M,J,!1),M.transparent===!0&&M.side===wn&&M.forceSinglePass===!1?(M.side=zt,M.needsUpdate=!0,Di(M,U,W),M.side=ii,M.needsUpdate=!0,Di(M,U,W),M.side=wn):Di(M,U,W)}this.compile=function(M,U,J=null){J===null&&(J=M),G!==null&&G.renderStart(M,U,J),A=ee.get(J),A.init(U),y.push(A),J.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),M!==J&&M.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),Gt=this.localClippingEnabled,gt=ie.init(this.clippingPlanes,Gt),gt===!0&&ie.setGlobalState(this.clippingPlanes,U),G!==null&&fe.render(A.state.shadowsArray,J,U);const W=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const _e=q.material;if(_e)if(Array.isArray(_e))for(let be=0;be<_e.length;be++){const me=_e[be];ja(me,J,U,q),W.add(me)}else ja(_e,J,U,q),W.add(_e)}),A=y.pop(),G!==null&&G.renderEnd(),W},this.compileAsync=function(M,U,J=null){const W=this.compile(M,U,J);return new Promise(q=>{function _e(){if(W.forEach(function(be){const ye=Pe.get(be).currentProgram;(ye===void 0||ye.isReady())&&W.delete(be)}),W.size===0){q(M);return}setTimeout(_e,10)}rt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let tr=null;function yc(M){tr&&tr(M)}function eo(){Yn.stop()}function to(){Yn.start()}const Yn=new tc;Yn.setAnimationLoop(yc),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(M){tr=M,ce.setAnimationLoop(M),M===null?Yn.stop():Yn.start()},ce.addEventListener("sessionstart",eo),ce.addEventListener("sessionend",to),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;G!==null&&G.renderStart(M,U);const J=ce.enabled===!0&&ce.isPresenting===!0,W=D!==null&&(B===null||J)&&D.begin(P,B);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,U,B),A=ee.get(M,y.length),A.init(U),A.state.textureUnits=Ne.getTextureUnits(),y.push(A),ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Tt.setFromArrayCamera(U):We.setFromProjectionMatrix(ct,ln,U.reversedDepth),Gt=this.localClippingEnabled,gt=ie.init(this.clippingPlanes,Gt),R=ge.get(M,g.length),R.init(),g.push(R),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const be=P.xr.getDepthSensingMesh();be!==null&&nr(be,U,-1/0,P.sortObjects)}nr(M,U,0,P.sortObjects),R.finish(),G!==null&&G.updateLights(A.state.lightsArray),P.sortObjects===!0&&R.sort(Ie,dt),Yt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Yt&&I.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),gt===!0&&ie.beginShadows();const q=A.state.shadowsArray;if(fe.render(q,M,U),gt===!0&&ie.endShadows(),(W&&D.hasRenderPass())===!1){const be=R.opaque,me=R.transmissive;if(A.setupLights(),U.isArrayCamera){const ye=U.cameras;if(me.length>0)for(let we=0,Oe=ye.length;we<Oe;we++){const Xe=ye[we];io(be,me,M,Xe)}Yt&&I.render(M);for(let we=0,Oe=ye.length;we<Oe;we++){const Xe=ye[we];no(R,M,Xe,Xe.viewport)}}else me.length>0&&io(be,me,M,U),Yt&&I.render(M),no(R,M,U)}B!==null&&Y===0&&(Ne.updateMultisampleRenderTarget(B),Ne.updateRenderTargetMipmap(B)),W&&D.end(P),M.isScene===!0&&M.onAfterRender(P,M,U),de.resetDefaultState(),L=-1,O=null,y.pop(),y.length>0?(A=y[y.length-1],Ne.setTextureUnits(A.state.textureUnits),gt===!0&&ie.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,G!==null&&G.renderEnd()};function nr(M,U,J,W){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){const be=U.isArrayCamera?Tt:We;if(!M.frustumCulled||M.intersectsFrustum(be)){W&&Mt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ct);const me=le.update(M),ye=M.material;ye.visible&&R.push(M,me,ye,J,Mt.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){const be=U.isArrayCamera?Tt:We;if(!M.frustumCulled||M.intersectsFrustum(be)){const me=le.update(M),ye=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Mt.copy(M.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Mt.copy(me.boundingSphere.center)),Mt.applyMatrix4(M.matrixWorld).applyMatrix4(ct)),Array.isArray(ye)){const we=me.groups;for(let Oe=0,Xe=we.length;Oe<Xe;Oe++){const Te=we[Oe],qe=ye[Te.materialIndex];qe&&qe.visible&&R.push(M,me,qe,J,Mt.z,Te,U)}}else ye.visible&&R.push(M,me,ye,J,Mt.z,null,U)}}}const _e=M.children;for(let be=0,me=_e.length;be<me;be++)nr(_e[be],U,J,W)}function no(M,U,J,W){const{opaque:q,transmissive:_e,transparent:be}=M;A.setupLightsView(J),gt===!0&&ie.setGlobalState(P.clippingPlanes,J),W&&ve.viewport(z.copy(W)),q.length>0&&ss(q,U,J),_e.length>0&&ss(_e,U,J),be.length>0&&ss(be,U,J),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function io(M,U,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[W.id]===void 0){const Te=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[W.id]=new _n(1,1,{generateMipmaps:!0,type:Te?vn:Xt,minFilter:Gn,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}const _e=A.state.transmissionRenderTarget[W.id],be=W.viewport||z;_e.setSize(be.z*P.transmissionResolutionScale,be.w*P.transmissionResolutionScale);const me=P.getRenderTarget(),ye=P.getActiveCubeFace(),we=P.getActiveMipmapLevel();P.setRenderTarget(_e),P.getClearColor(H),ae=P.getClearAlpha(),ae<1&&P.setClearColor(16777215,.5),P.clear(),Yt&&I.render(J);const Oe=P.toneMapping;P.toneMapping=Cn;const Xe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),A.setupLightsView(W),gt===!0&&ie.setGlobalState(P.clippingPlanes,W),ss(M,J,W),Ne.updateMultisampleRenderTarget(_e),Ne.updateRenderTargetMipmap(_e),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let qe=0,ft=U.length;qe<ft;qe++){const st=U[qe],{object:nt,geometry:Ct,material:Ae,group:Ut}=st;if(Ae.side===wn&&nt.layers.test(W.layers)){const Je=Ae.side;Ae.side=zt,Ae.needsUpdate=!0,so(nt,J,W,Ct,Ae,Ut),Ae.side=Je,Ae.needsUpdate=!0,Te=!0}}Te===!0&&(Ne.updateMultisampleRenderTarget(_e),Ne.updateRenderTargetMipmap(_e))}P.setRenderTarget(me,ye,we),P.setClearColor(H,ae),Xe!==void 0&&(W.viewport=Xe),P.toneMapping=Oe}function ss(M,U,J){const W=U.isScene===!0?U.overrideMaterial:null;for(let q=0,_e=M.length;q<_e;q++){const be=M[q],{object:me,geometry:ye,group:we}=be;let Oe=be.material;Oe.allowOverride===!0&&W!==null&&(Oe=W),me.layers.test(J.layers)&&so(me,U,J,ye,Oe,we)}}function so(M,U,J,W,q,_e){G!==null&&q.isNodeMaterial&&G.setObject(M,q),M.onBeforeRender(P,U,J,W,q,_e),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(P,U,J,W,M,_e),q.transparent===!0&&q.side===wn&&q.forceSinglePass===!1?(q.side=zt,q.needsUpdate=!0,P.renderBufferDirect(J,U,W,q,M,_e),q.side=ii,q.needsUpdate=!0,P.renderBufferDirect(J,U,W,q,M,_e),q.side=wn):P.renderBufferDirect(J,U,W,q,M,_e),M.onAfterRender(P,U,J,W,q,_e)}function ro(M){let U=0;for(const J of M)J.texture!==null&&U++;return U}function Di(M,U,J){U.isScene!==!0&&(U=qt);const W=Pe.get(M),q=A.state.lights,_e=A.state.shadowsArray,be=q.state.version,me=re.getParameters(M,q.state,_e,U,J,A.state.lightProbeGridArray),ye=re.getProgramCacheKey(me);let we=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;const Oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=w.get(M.envMap||W.environment,Oe),W.envMapRotation=W.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,we===void 0&&(M.addEventListener("dispose",je),we=new Map,W.programs=we,W.programVariants=new Map);let Xe=we.get(ye);if(Xe!==void 0){if(W.currentProgram===Xe&&W.lightsStateVersion===be)return oo(M,me),Xe}else me.uniforms=re.getUniforms(M),G!==null&&M.isNodeMaterial&&G.build(M,J,me),M.onBeforeCompile(me,P),Xe=re.acquireProgram(me,ye),we.set(ye,Xe),W.uniforms=me.uniforms;const Te=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Te.clippingPlanes=ie.uniform),oo(M,me),W.needsLights=Ac(M),W.lightsStateVersion=be,W.needsLights&&(Te.ambientLightColor.value=q.state.ambient,Te.lightProbe.value=q.state.probe,Te.sunLights.value=q.state.sun,Te.sunLightShadows.value=q.state.sunShadow,Te.directionalLights.value=q.state.directional,Te.directionalLightShadows.value=q.state.directionalShadow,Te.spotLights.value=q.state.spot,Te.spotLightShadows.value=q.state.spotShadow,Te.rectAreaLights.value=q.state.rectArea,Te.ltc_1.value=q.state.rectAreaLTC1,Te.ltc_2.value=q.state.rectAreaLTC2,Te.pointLights.value=q.state.point,Te.pointLightShadows.value=q.state.pointShadow,Te.hemisphereLights.value=q.state.hemi,Te.sunShadowMatrix.value=q.state.sunShadowMatrix,Te.sunShadowCascade.value=q.state.sunShadowCascade,Te.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Te.spotLightMatrix.value=q.state.spotLightMatrix,Te.spotLightMap.value=q.state.spotLightMap,Te.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=ro(A.state.lightProbeGridArray),W.currentProgram=Xe,W.uniformsList=null,Xe}function Ec(M,U,J,W,q){const _e=Pe.get(M),be=_e.currentProgram.id+","+W+","+q;let me=_e.programVariants.get(be);return me===void 0?(me=Di(M,U,J),_e.programVariants.set(be,me)):(_e.currentProgram=me,_e.uniformsList=null,_e.outputColorSpace=W,_e.toneMapping=q),me}function ao(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=Fs.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function oo(M,U){const J=Pe.get(M);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function bc(M,U,J,W,q){U.isScene!==!0&&(U=qt),Ne.resetTextureUnits();const _e=U.fog,be=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,me=B===null?P.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ye.workingColorSpace,ye=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,we=w.get(W.envMap||be,ye),Oe=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Xe=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Te=!!J.morphAttributes.position,qe=!!J.morphAttributes.normal,ft=!!J.morphAttributes.color;let st=Cn;W.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(st=P.toneMapping);const nt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ct=nt!==void 0?nt.length:0,Ae=Pe.get(W),Ut=A.state.lights;if(gt===!0&&(Gt===!0||M!==O)){const ht=M===O&&W.id===L;ie.setState(W,M,ht)}let Je=!1,Kn=!1;W.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Ut.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==we||W.fog===!0&&Ae.fog!==_e||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ie.numPlanes||Ae.numIntersection!==ie.numIntersection)||Ae.vertexAlphas!==Oe||Ae.vertexTangents!==Xe||Ae.morphTargets!==Te||Ae.morphNormals!==qe||Ae.morphColors!==ft||Ae.morphTargetsCount!==Ct||Ae.numLightProbeGrids!==ro(A.state.lightProbeGridArray)?Je=!0:(Ae.outputColorSpace!==me||Ae.toneMapping!==st)&&(Kn=!0):(Je=!0,Ae.__version=W.version);let Pt=Ae.currentProgram;(Je===!0||Kn===!0)&&(Pt=Kn===!0?Ec(W,U,q,me,st):Di(W,U,q),G&&W.isNodeMaterial&&G.onUpdateProgram(W,Pt,Ae));let rs=!1,In=!1,Zn=!1;const Ze=Pt.getUniforms(),At=Ae.uniforms;if(ve.useProgram(Pt.program)&&(rs=!0,In=!0,Zn=!0),W.id!==L&&(L=W.id,In=!0),rs||O!==M){ve.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ze.setValue(k,"projectionMatrix",M.projectionMatrix),Ze.setValue(k,"viewMatrix",M.matrixWorldInverse);const yt=Ze.map.cameraPosition;yt!==void 0&&yt.setValue(k,hn.setFromMatrixPosition(M.matrixWorld)),at.logarithmicDepthBuffer&&Ze.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ze.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),O!==M&&(O=M,In=!0,Zn=!0)}if(Ae.needsLights&&(Ut.state.sunShadowMap.length>0&&Ze.setValue(k,"sunShadowMap",Ut.state.sunShadowMap,Ne),Ut.state.directionalShadowMap.length>0&&Ze.setValue(k,"directionalShadowMap",Ut.state.directionalShadowMap,Ne),Ut.state.spotShadowMap.length>0&&Ze.setValue(k,"spotShadowMap",Ut.state.spotShadowMap,Ne),Ut.state.pointShadowMap.length>0&&Ze.setValue(k,"pointShadowMap",Ut.state.pointShadowMap,Ne)),q.isSkinnedMesh){Ze.setOptional(k,q,"bindMatrix"),Ze.setOptional(k,q,"bindMatrixInverse");const ht=q.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),Ze.setValue(k,"boneTexture",ht.boneTexture,Ne))}q.isBatchedMesh&&(Ze.setOptional(k,q,"batchingTexture"),Ze.setValue(k,"batchingTexture",q._matricesTexture,Ne),Ze.setOptional(k,q,"batchingIdTexture"),Ze.setValue(k,"batchingIdTexture",q._indirectTexture,Ne),Ze.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&Ze.setValue(k,"batchingColorTexture",q._colorsTexture,Ne));const en=J.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&se.update(q,J,Pt),(In||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,Ze.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(At.envMapIntensity.value=U.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=k0()),In){if(Ze.setValue(k,"toneMappingExposure",P.toneMappingExposure),Ae.needsLights&&Tc(At,Zn),_e&&W.fog===!0&&ue.refreshFogUniforms(At,_e),ue.refreshMaterialUniforms(At,W,xe,Ee,A.state.transmissionRenderTarget[M.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){const ht=E;let yt=0;for(const Mn of A.state.lightProbeGridArray)Mn.texture!==null&&(ht.textures[yt]=Mn.texture,ht.min[yt]=Mn.boundingBox.min,ht.max[yt]=Mn.boundingBox.max,ht.resolution[yt]=Mn.resolution,yt++);for(const Mn in ht)ht[Mn].length=yt;At.probesSH.value=ht.textures,At.probesMin.value=ht.min,At.probesMax.value=ht.max,At.probesResolution.value=ht.resolution}Fs.upload(k,ao(Ae),At,Ne)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Fs.upload(k,ao(Ae),At,Ne),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ze.setValue(k,"center",q.center),Ze.setValue(k,"modelViewMatrix",q.modelViewMatrix),Ze.setValue(k,"normalMatrix",q.normalMatrix),Ze.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){const ht=W.uniformsGroups;for(let yt=0,Mn=ht.length;yt<Mn;yt++){const co=ht[yt];Re.update(co,Pt),Re.bind(co,Pt)}}return Pt}function Tc(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Ac(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(M,U,J){const W=Pe.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Pe.get(M.texture).__webglTexture=U,Pe.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){const J=Pe.get(M);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,J=0){B=M,te=U,Y=J;let W=null,q=!1,_e=!1;if(M){const me=Pe.get(M);if(me.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(k.FRAMEBUFFER,me.__webglFramebuffer),z.copy(M.viewport),K.copy(M.scissor),Q=M.scissorTest,ve.viewport(z),ve.scissor(K),ve.setScissorTest(Q),L=-1;return}else if(me.__webglFramebuffer===void 0)Ne.setupRenderTarget(M);else if(me.__hasExternalTextures)Ne.rebindTextures(M,Pe.get(M.texture).__webglTexture,Pe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Oe=M.depthTexture;if(me.__boundDepthTexture!==Oe){if(Oe!==null&&Pe.has(Oe)&&(M.width!==Oe.image.width||M.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(M)}}const ye=M.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(_e=!0);const we=Pe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(we[U])?W=we[U][J]:W=we[U],q=!0):M.samples>0&&Ne.useMultisampledRTT(M)===!1?W=Pe.get(M).__webglMultisampledFramebuffer:Array.isArray(we)?W=we[J]:W=we,z.copy(M.viewport),K.copy(M.scissor),Q=M.scissorTest}else z.copy(Le).multiplyScalar(xe).floor(),K.copy(Qe).multiplyScalar(xe).floor(),Q=tt;if(J!==0&&(W=$),ve.bindFramebuffer(k.FRAMEBUFFER,W)&&ve.drawBuffers(M,W),ve.viewport(z),ve.scissor(K),ve.setScissorTest(Q),q){const me=Pe.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,me.__webglTexture,J)}else if(_e){const me=U;for(let ye=0;ye<M.textures.length;ye++){const we=Pe.get(M.textures[ye]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ye,we.__webglTexture,J,me)}}else if(M!==null&&J!==0){const me=Pe.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,me.__webglTexture,J)}L=-1};function lo(M){const U=Pe.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=at.textureFormatReadable(M.format),U.__typeReadable=at.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,J,W,q,_e,be,me=0){if(!(M&&M.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Pe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&be!==void 0&&(ye=ye[be],Array.isArray(ye)&&(ye=ye[0])),ye){ve.bindFramebuffer(k.FRAMEBUFFER,ye);try{const we=M.textures[me],Oe=we.format,Xe=we.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);const Te=lo(we);if(Te.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-W&&J>=0&&J<=M.height-q&&k.readPixels(U,J,W,q,he.convert(Oe),he.convert(Xe),_e)}finally{const we=B!==null?Pe.get(B).__webglFramebuffer:null;ve.bindFramebuffer(k.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(M,U,J,W,q,_e,be,me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Pe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&be!==void 0&&(ye=ye[be],Array.isArray(ye)&&(ye=ye[0])),ye)if(U>=0&&U<=M.width-W&&J>=0&&J<=M.height-q){ve.bindFramebuffer(k.FRAMEBUFFER,ye);const we=M.textures[me],Oe=we.format,Xe=we.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);const Te=lo(we);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,qe),k.bufferData(k.PIXEL_PACK_BUFFER,_e.byteLength,k.STREAM_READ),k.readPixels(U,J,W,q,he.convert(Oe),he.convert(Xe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const ft=B!==null?Pe.get(B).__webglFramebuffer:null;ve.bindFramebuffer(k.FRAMEBUFFER,ft);const st=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await oh(k,st,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,qe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_e),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(qe),k.deleteSync(st),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,J=0){const W=Math.pow(2,-J),q=Math.floor(M.image.width*W),_e=Math.floor(M.image.height*W),be=U!==null?U.x:0,me=U!==null?U.y:0;Ne.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,be,me,q,_e),ve.unbindTexture()},this.copyTextureToTexture=function(M,U,J=null,W=null,q=0,_e=0){let be,me,ye,we,Oe,Xe,Te,qe,ft;const st=M.isCompressedTexture?M.mipmaps[_e]:M.image;if(J!==null)be=J.max.x-J.min.x,me=J.max.y-J.min.y,ye=J.isBox3?J.max.z-J.min.z:1,we=J.min.x,Oe=J.min.y,Xe=J.isBox3?J.min.z:0;else{const Ze=Math.pow(2,-q);be=Math.floor(st.width*Ze),me=Math.floor(st.height*Ze),M.isDataArrayTexture?ye=st.depth:M.isData3DTexture?ye=Math.floor(st.depth*Ze):ye=1,we=0,Oe=0,Xe=0}W!==null?(Te=W.x,qe=W.y,ft=W.z):(Te=0,qe=0,ft=0);const nt=he.convert(U.format),Ct=he.convert(U.type);let Ae;U.isData3DTexture?(Ne.setTexture3D(U,0),Ae=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ne.setTexture2DArray(U,0),Ae=k.TEXTURE_2D_ARRAY):(Ne.setTexture2D(U,0),Ae=k.TEXTURE_2D),ve.activeTexture(k.TEXTURE0),ve.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),ve.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ve.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);const Ut=ve.getParameter(k.UNPACK_ROW_LENGTH),Je=ve.getParameter(k.UNPACK_IMAGE_HEIGHT),Kn=ve.getParameter(k.UNPACK_SKIP_PIXELS),Pt=ve.getParameter(k.UNPACK_SKIP_ROWS),rs=ve.getParameter(k.UNPACK_SKIP_IMAGES);ve.pixelStorei(k.UNPACK_ROW_LENGTH,st.width),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,st.height),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,we),ve.pixelStorei(k.UNPACK_SKIP_ROWS,Oe),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,Xe);const In=M.isDataArrayTexture||M.isData3DTexture,Zn=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const Ze=Pe.get(M),At=Pe.get(U),en=Pe.get(Ze.__renderTarget),ht=Pe.get(At.__renderTarget);ve.bindFramebuffer(k.READ_FRAMEBUFFER,en.__webglFramebuffer),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let yt=0;yt<ye;yt++)In&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pe.get(M).__webglTexture,q,Xe+yt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pe.get(U).__webglTexture,_e,ft+yt)),k.blitFramebuffer(we,Oe,we+be,Oe+me,Te,qe,Te+be,qe+me,k.DEPTH_BUFFER_BIT,k.NEAREST);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||Pe.has(M)){const Ze=Pe.get(M),At=Pe.get(U);ve.bindFramebuffer(k.READ_FRAMEBUFFER,N),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,Z);for(let en=0;en<ye;en++)In?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ze.__webglTexture,q,Xe+en):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ze.__webglTexture,q),Zn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.__webglTexture,_e,ft+en):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,At.__webglTexture,_e),q!==0?k.blitFramebuffer(we,Oe,we+be,Oe+me,Te,qe,Te+be,qe+me,k.COLOR_BUFFER_BIT,k.NEAREST):Zn?k.copyTexSubImage3D(Ae,_e,Te,qe,ft+en,we,Oe,be,me):k.copyTexSubImage2D(Ae,_e,Te,qe,we,Oe,be,me);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Zn?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Ae,_e,Te,qe,ft,be,me,ye,nt,Ct,st.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Ae,_e,Te,qe,ft,be,me,ye,nt,st.data):k.texSubImage3D(Ae,_e,Te,qe,ft,be,me,ye,nt,Ct,st):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_e,Te,qe,be,me,nt,Ct,st.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_e,Te,qe,st.width,st.height,nt,st.data):k.texSubImage2D(k.TEXTURE_2D,_e,Te,qe,be,me,nt,Ct,st);ve.pixelStorei(k.UNPACK_ROW_LENGTH,Ut),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Je),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,Kn),ve.pixelStorei(k.UNPACK_SKIP_ROWS,Pt),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,rs),_e===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Ae),ve.unbindTexture()},this.initRenderTarget=function(M){Pe.get(M).__webglFramebuffer===void 0&&Ne.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ne.setTextureCube(M,0):M.isData3DTexture?Ne.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ne.setTexture2DArray(M,0):Ne.setTexture2D(M,0),ve.unbindTexture()},this.resetState=function(){te=0,Y=0,B=null,ve.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}const ul={koko:{id:"koko",name:"Koko",type:"Pfadfinder",ability:"Klettern",texture:"monkey-brown",baseHp:28,baseAtk:9,catchRate:.45,moves:[{name:"Tackle",power:8,type:"Normal"},{name:"Bananenwurf",power:11,type:"Normal"},{name:"Kraulen",power:3,calmBonus:20,type:"Herz"}]},bambusbueffel:{id:"bambusbueffel",name:"Bambusbüffel",type:"Dschungel",ability:"Rasten",texture:"monkey-leaf",baseHp:32,baseAtk:9,catchRate:.42,moves:[{name:"Rankenhieb",power:8,type:"Dschungel"},{name:"Bambusstoß",power:11,type:"Dschungel"}]},nebelkapuziner:{id:"nebelkapuziner",name:"Nebelkapuziner",type:"Nebel",ability:"Nebel lösen",texture:"monkey-nebula",baseHp:28,baseAtk:9,catchRate:.38,moves:[{name:"Schattenhüpfer",power:8,type:"Nebel"},{name:"Nebelschleier",power:11,type:"Nebel"}]},glutmakak:{id:"glutmakak",name:"Glutmakak",type:"Glut",ability:"Fackel",texture:"monkey-ember",baseHp:30,baseAtk:11,catchRate:.35,moves:[{name:"Funkenflug",power:9,type:"Glut"},{name:"Glutpeitsche",power:12,type:"Glut"}]},welli:{id:"welli",name:"Welli",type:"Wasser",ability:"Floßsegeln",texture:"monkey-aqua",baseHp:27,baseAtk:8,catchRate:.44,moves:[{name:"Platscher",power:7,type:"Wasser"},{name:"Aquaknarre",power:11,type:"Wasser"}]},moosruecken:{id:"moosruecken",name:"Moosrücken-Kong",type:"Legendär · Dschungel",ability:"Urwald-Ruf",texture:"legend-moss",legendary:!0,baseHp:56,baseAtk:12,catchRate:.28,moves:[{name:"Rankenbeben",power:12,type:"Dschungel"},{name:"Mooswand",power:10,type:"Dschungel"}]},nebelmandrill:{id:"nebelmandrill",name:"Nebelgeist-Mandrill",type:"Legendär · Nebel",ability:"Traumschleier",texture:"legend-mist",legendary:!0,baseHp:64,baseAtk:13,catchRate:.24,moves:[{name:"Geisterhauch",power:13,type:"Nebel"},{name:"Traumnebel",power:11,type:"Nebel"}]},aschegorilla:{id:"aschegorilla",name:"Aschekronen-Gorilla",type:"Legendär · Glut",ability:"Herzfeuer",texture:"legend-ember",legendary:!0,baseHp:76,baseAtk:15,catchRate:.2,moves:[{name:"Vulkanfaust",power:15,type:"Glut"},{name:"Kronenfeuer",power:13,type:"Glut"}]}};function dc(i,e=5){const t=ul[i]??ul.koko,n=t.baseHp+(e-1)*4;return{uid:`${i}-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,speciesId:t.id,name:t.name,type:t.type,ability:t.ability,texture:t.texture,legendary:!!t.legendary,level:e,xp:0,nextXp:e*20,maxHp:n,hp:n,atk:t.baseAtk+(e-1)*2,catchRate:t.catchRate,moves:t.moves}}function Xs(i){for(const e of i)e.hp=e.maxHp}function G0(){return{team:[dc("koko",5)],bananas:8,kongballs:12,fibers:new Set,tablets:new Set,tamedMapMonkeys:new Set,talkedNpcs:new Set,defeatedBosses:new Set,completedQuests:new Set}}const ba=[{id:"q1-ruf",title:"Der Ruf der Insel",desc:"Sprich mit dem Dorfältesten am Süd-Steg von Momo Kai.",rewardText:"+3 Gold-Bananen, +4 Kong-Bälle",check:i=>i.talkedNpcs.has("aeltester"),progress:i=>i.talkedNpcs.has("aeltester")?"1/1":"0/1",reward:i=>{i.bananas+=3,i.kongballs+=4}},{id:"q2-vertrauen",title:"Dschungel-Vertrauen",desc:"Gewinne das Vertrauen von mindestens 2 Kongmon im Team.",rewardText:"+5 Kong-Bälle",check:i=>i.team.length>=2,progress:i=>`${Math.min(2,i.team.length)}/2`,reward:i=>{i.kongballs+=5}},{id:"q3-grotte",title:"Wächter der Bauchhöhlen-Grotte",desc:"Betritt die Bauchhöhlen-Grotte im Bambushain und stelle dich dem legendären Moosrücken-Kong.",rewardText:"+5 Gold-Bananen, +5 Kong-Bälle",check:i=>i.defeatedBosses.has("boss-moos"),progress:i=>i.defeatedBosses.has("boss-moos")?"1/1":"0/1",reward:i=>{i.bananas+=5,i.kongballs+=5}},{id:"q4-wakou",title:"Geheimnis der Nebelklippen",desc:"Lies 2 Kongschrift-Tafeln und besiege oder zähme den Nebelgeist-Mandrill in der Nebel-Krypta.",rewardText:"+6 Gold-Bananen, +6 Kong-Bälle",check:i=>i.tablets.size>=2&&i.defeatedBosses.has("boss-nebel"),progress:i=>`Tafeln ${Math.min(2,i.tablets.size)}/2 · Boss ${i.defeatedBosses.has("boss-nebel")?"1/1":"0/1"}`,reward:i=>{i.bananas+=6,i.kongballs+=6}},{id:"q5-krone",title:"Die Krone der Kronen",desc:"Sammle 3 Kronenfasern und stelle dich dem Aschekronen-Gorilla im Glut-Tempel auf Afu Rangi.",rewardText:"Legende von Konga Kao vollendet!",check:i=>i.fibers.size>=3&&i.defeatedBosses.has("boss-asche"),progress:i=>`Fasern ${Math.min(3,i.fibers.size)}/3 · Boss ${i.defeatedBosses.has("boss-asche")?"1/1":"0/1"}`,reward:()=>{}}];function H0(i){const e=[];for(const t of ba)!i.completedQuests.has(t.id)&&t.check(i)&&(i.completedQuests.add(t.id),t.reward(i),e.push(t));return e}const ei=1e3,ti=1e3,wt=.65,ne={WATER:0,SAND:1,GRASS:2,TALL_GRASS:3,PATH:4,WOOD_BRIDGE:5,ROCK:6,LAVA:7,TREE_OAK:8,PALM:9,BAMBOO:10,FLOWER:11,LANTERN:12,SHRINE_FLOOR:13,BUSH:14,SHRUB:15,TREE_JUNGLE:16,TREE_PINE:17,COBBLE:18,TREE_FRUIT:19,FENCE:20,FARM_WHEAT:21,FARM_BERRY:22,FEST_POLE:23},dl=new Set([ne.WATER,ne.LAVA,ne.TREE_OAK,ne.PALM,ne.BAMBOO,ne.BUSH,ne.TREE_JUNGLE,ne.TREE_PINE,ne.TREE_FRUIT,ne.FENCE,ne.FEST_POLE]);function mt(i,e){let t=i*374761393+e*668265263^1542469173;return t=(t^t>>13)*1274126177,((t^t>>16)>>>0)/4294967296}function Ir(i,e,t){const n=i/t,s=e/t,r=Math.floor(n),a=Math.floor(s),l=n-r,h=s-a,c=l*l*(3-2*l),d=h*h*(3-2*h),p=mt(r,a),o=mt(r+1,a),f=mt(r,a+1),_=mt(r+1,a+1);return p+(o-p)*c+(f-p)*d+(p-o-f+_)*c*d}function V0(i,e){return Ir(i,e,64)*.55+Ir(i,e,24)*.3+Ir(i,e,9)*.15}const fc=[{id:"momo-kai",name:"Momo Kai (Fischerdorf)",cx:500,cz:880,r:19,elev:1,floor:ne.SAND,spawnX:500,spawnZ:885},{id:"bambus-dorf",name:"Bambushain-Dorf",cx:500,cz:836,r:17,elev:2,floor:ne.GRASS,spawnX:500,spawnZ:840},{id:"korallia",name:"Hafenstadt Korallia",cx:448,cz:836,r:20,elev:1,floor:ne.COBBLE,spawnX:448,spawnZ:842},{id:"wakou",name:"Klippenstadt Wakou",cx:500,cz:794,r:18,elev:4,floor:ne.COBBLE,spawnX:500,spawnZ:798},{id:"nguru",name:"Wurzelstadt Nguru",cx:550,cz:794,r:17,elev:5,floor:ne.WOOD_BRIDGE,spawnX:550,spawnZ:798},{id:"afu-rangi",name:"Vulkanfestung Afu Rangi",cx:500,cz:752,r:18,elev:7,floor:ne.ROCK,spawnX:500,spawnZ:756}],js=[{id:"lab",name:"Kongmon-Labor",style:"stilt",x1:488,z1:870,x2:493,z2:874,doorX:490,doorZ:874,exitSpawnX:490,exitSpawnZ:875},{id:"house",name:"Fischerhütte",style:"stilt",x1:506,z1:870,x2:511,z2:874,doorX:508,doorZ:874,exitSpawnX:508,exitSpawnZ:875},{id:"momo-mart",name:"Stelzen-Markt",style:"harbor",x1:497,z1:866,x2:502,z2:869,doorX:500,doorZ:869,exitSpawnX:500,exitSpawnZ:870},{id:"bambus-pav",name:"Bambus-Pavillon",style:"bamboo",x1:491,z1:826,x2:495,z2:830,doorX:493,doorZ:830,exitSpawnX:493,exitSpawnZ:831},{id:"bambus-barn",name:"Ernte-Scheune",style:"bamboo",x1:505,z1:826,x2:509,z2:830,doorX:507,doorZ:830,exitSpawnX:507,exitSpawnZ:831},{id:"kor-hall",name:"Rathaus Korallia",style:"harbor",x1:444,z1:824,x2:451,z2:828,doorX:448,doorZ:828,exitSpawnX:448,exitSpawnZ:829},{id:"kor-h1",name:"Kontor West",style:"harbor",x1:436,z1:832,x2:440,z2:835,doorX:438,doorZ:835,exitSpawnX:438,exitSpawnZ:836},{id:"kor-h2",name:"Kontor Ost",style:"harbor",x1:455,z1:832,x2:459,z2:835,doorX:457,doorZ:835,exitSpawnX:457,exitSpawnZ:836},{id:"wakou-hut",name:"Klippen-Zuflucht",style:"cliff",x1:490,z1:784,x2:494,z2:788,doorX:492,doorZ:788,exitSpawnX:492,exitSpawnZ:789},{id:"wakou-inn",name:"Laternen-Haus",style:"cliff",x1:505,z1:784,x2:509,z2:788,doorX:507,doorZ:788,exitSpawnX:507,exitSpawnZ:789},{id:"nguru-hut",name:"Wurzel-Handel",style:"canopy",x1:546,z1:784,x2:551,z2:788,doorX:548,doorZ:788,exitSpawnX:548,exitSpawnZ:789},{id:"afu-forge",name:"Vulkan-Schmiede",style:"forge",x1:490,z1:742,x2:495,z2:746,doorX:492,doorZ:746,exitSpawnX:492,exitSpawnZ:747}],pc=[{id:"grotte",name:"Bauchhöhlen-Grotte",x:486,z:836,exitSpawnX:486,exitSpawnZ:838,color:5824656},{id:"krypta",name:"Nebel-Krypta (Wakou)",x:486,z:794,exitSpawnX:486,exitSpawnZ:796,color:7915775},{id:"gluttempel",name:"Glut-Tempel (Afu Rangi)",x:500,z:738,exitSpawnX:500,exitSpawnZ:740,color:16742448}],mc=[{kind:"fountain",x:500,z:876},{kind:"market",x:495,z:876,color:15222856},{kind:"market",x:505,z:876,color:3705056},{kind:"festival",x:500,z:871},{kind:"playground",x:490,z:882},{kind:"camp",x:504,z:858},{kind:"fountain",x:500,z:835},{kind:"market",x:496,z:832,color:4765784},{kind:"camp",x:474,z:838},{kind:"fountain",x:448,z:834},{kind:"festival",x:448,z:830},{kind:"market",x:442,z:834,color:15771696},{kind:"market",x:454,z:834,color:3705056},{kind:"playground",x:438,z:842},{kind:"lighthouse",x:441,z:846},{kind:"fountain",x:500,z:792},{kind:"festival",x:500,z:787},{kind:"camp",x:525,z:795},{kind:"camp",x:504,z:772}];function Ta(i,e){for(const t of js)if(i>=t.x1&&i<=t.x2&&e>=t.z1&&e<=t.z2)return!(i===t.doorX&&e===t.doorZ);for(const t of mc)if(t.kind==="fountain"||t.kind==="lighthouse"){if(Math.abs(i-t.x)<=1&&Math.abs(e-t.z)<=1)return!0}else if(t.kind==="festival"){if(Math.abs(i-t.x)<=1&&Math.abs(e-t.z)<=1)return!0}else if(t.kind==="playground"){if(i>=t.x-1&&i<=t.x+1&&Math.abs(e-t.z)<=1)return!0}else if(t.kind==="market"){if(Math.abs(i-t.x)<=1&&e===t.z)return!0}else if(t.kind==="camp"&&Math.abs(i-t.x)<=1&&Math.abs(e-t.z)<=1)return!0;for(const t of pc)if(Math.abs(i-t.x)<=2&&(e===t.z||e===t.z-1))return!(i===t.x&&e===t.z);return!1}function W0(){return{width:ei,height:ti,buildings:js,portals:pc,monkeys:[{id:"welli-beach",speciesId:"welli",level:4,wild:!0,name:"Welli",texture:"monkey-aqua",x:518,z:896},{id:"welli-kor",speciesId:"welli",level:5,wild:!0,name:"Welli",texture:"monkey-aqua",x:424,z:845},{id:"bambus-1",speciesId:"bambusbueffel",level:5,wild:!0,name:"Bambusbüffel",texture:"monkey-leaf",x:478,z:850},{id:"bambus-2",speciesId:"bambusbueffel",level:6,wild:!0,name:"Bambusbüffel",texture:"monkey-leaf",x:520,z:852},{id:"nebel-1",speciesId:"nebelkapuziner",level:7,wild:!0,name:"Nebelkapuziner",texture:"monkey-nebula",x:476,z:806},{id:"nebel-2",speciesId:"nebelkapuziner",level:8,wild:!0,name:"Nebelkapuziner",texture:"monkey-nebula",x:534,z:806},{id:"glut-1",speciesId:"glutmakak",level:9,wild:!0,name:"Glutmakak",texture:"monkey-ember",x:518,z:766}],npcs:[{id:"aeltester",name:"Dorfältester",style:"elder",x:500,z:882,wander:!1,heals:!0,dialog:["Dorfältester: „Willkommen in Momo Kai! Über die 🗺️ Karte oben kannst du jederzeit zwischen allen Dörfern reisen.“","Dorfältester: „Gleich nördlich über die Holzbrücke liegt schon das Bambushain-Dorf und die erste Steinhöhle!“","Dorfältester: „Ich habe dein Team geheilt!“"]},{id:"fischerin-mara",name:"Fischerin Mara",style:"fisher",x:496,z:886,wander:!0,dialog:["Fischerin Mara: „Die Welli hier tragen Sonnenbrillen und Badehosen!“"]},{id:"gaertner-bo",name:"Bambus-Bauer Bo",style:"gardener",x:503,z:838,wander:!0,dialog:["Bambus-Bauer Bo: „Auf unseren Feldern wachsen Weizen und Beeren, und die Tiere laufen über die Weide.“"]},{id:"forscherin-lina",name:"Forscherin Lina",style:"researcher",x:491,z:836,wander:!0,dialog:["Forscherin Lina: „Gleich neben mir siehst du den Höhleneingang zur Bauchhöhlen-Grotte!“"]},{id:"buerger-kor",name:"Hafenmeister Bram",style:"merchant",x:448,z:838,wander:!0,heals:!0,dialog:["Hafenmeister Bram: „Willkommen in Korallia! Auf dem Platz läuft das Hafenfest.“","Hafenmeister Bram: „Ich habe dein Team gestärkt!“"]},{id:"wakou-moench",name:"Klippen-Mönch Ren",style:"monk",x:500,z:796,wander:!0,dialog:["Klippen-Mönch Ren: „Westlich wartet die Nebel-Krypta, östlich geht es nach Wurzelstadt Nguru!“"]},{id:"nguru-weberin",name:"Wurzel-Weberin Nia",style:"weaver",x:550,z:794,wander:!0,dialog:["Wurzel-Weberin Nia: „Wir leben in den Baumkronen von Nguru und flechten Lianen zu Brücken!“"]},{id:"schmied-taro",name:"Glut-Schmied Taro",style:"ember",x:498,z:752,wander:!0,heals:!0,dialog:["Glut-Schmied Taro: „Vor dem Glut-Tempel heile ich dein Team noch einmal!“"]}],props:mc,animals:[{id:"pig-1",kind:"pig",x:513,z:880},{id:"chick-1",kind:"chicken",x:515,z:882},{id:"chick-2",kind:"chicken",x:512,z:884},{id:"sheep-1",kind:"sheep",x:512,z:838},{id:"sheep-2",kind:"sheep",x:514,z:840},{id:"pig-2",kind:"pig",x:513,z:842},{id:"chick-3",kind:"chicken",x:460,z:840},{id:"sheep-3",kind:"sheep",x:462,z:842}],collectibles:[{id:"fiber-1",kind:"fiber",name:"Kronenfaser von Momo Kai",x:488,z:838,dialog:["Du findest die leuchtende Kronenfaser von Momo Kai!"]},{id:"fiber-2",kind:"fiber",name:"Kronenfaser von Wakou",x:488,z:796,dialog:["Du findest die Kronenfaser der Nebelklippen!"]},{id:"fiber-3",kind:"fiber",name:"Kronenfaser des Herzmeers",x:500,z:744,dialog:["Du erreichst die Kronenfaser auf dem Glutgipfel!"]},{id:"tablet-1",kind:"tablet",name:"Kongschrift-Tafel I",x:504,z:876,dialog:["Kongschrift-Tafel I: „Vor Jahrhunderten trug das Bambusfloß uns über das Meer...“"]},{id:"tablet-2",kind:"tablet",name:"Kongschrift-Tafel II",x:446,z:832,dialog:["Kongschrift-Tafel II: „Vertrauen öffnet die Pfade von Korallia bis Wakou.“"]},{id:"tablet-3",kind:"tablet",name:"Kongschrift-Tafel III",x:548,z:792,dialog:["Kongschrift-Tafel III: „Unter den acht Inseln schläft der Urwaldriese.“"]}],chests:[{id:"chest-1",x:503,z:860},{id:"chest-2",x:472,z:836},{id:"chest-3",x:524,z:794},{id:"chest-4",x:503,z:770}]}}function X0(i,e){for(const t of js)if(i>=t.x1&&i<=t.x2&&e>=t.z1&&e<=t.z2)return t;return null}function q0(i,e){return i>=511&&i<=516&&e>=878&&e<=885?(i===511||i===516||e===878||e===885)&&!(i===511&&e===882)?ne.FENCE:(i===513||i===515)&&e===879?ne.TREE_FRUIT:ne.GRASS:i>=510&&i<=516&&e>=834&&e<=843?(i===510||i===516||e===834||e===843)&&!(i===510&&e===838)?ne.FENCE:e>=835&&e<=837?i%2===0?ne.FARM_WHEAT:ne.FARM_BERRY:i===515&&e===841?ne.TREE_FRUIT:ne.GRASS:i>=458&&i<=464&&e>=838&&e<=845?(i===458||i===464||e===838||e===845)&&!(i===458&&e===841)?ne.FENCE:i>=462&&e<=840?ne.TREE_FRUIT:e>=843?ne.FARM_BERRY:ne.GRASS:null}function Y0(i,e){if(i>=480&&i<=492&&e>=825&&e<=837){if(i===486&&(e===836||e===837))return{tile:ne.SHRINE_FLOOR,elev:2};if((i===484||i===488)&&e===835)return{tile:ne.LANTERN,elev:2};if(e<=834){const t=Math.hypot(i-486,(e-829)*1.15);if(t<=6.2){const n=Math.min(6,3+Math.floor((6.2-t)*.72)),s=mt(i,e);return t>4.6&&s<.25?{tile:ne.TREE_OAK,elev:n}:t>4.2&&s<.4?{tile:ne.SHRUB,elev:n}:{tile:ne.ROCK,elev:n}}}}if(i>=479&&i<=493&&e>=782&&e<=797){if(i>=485&&i<=487&&e>=794&&e<=796)return{tile:ne.SHRINE_FLOOR,elev:4};if((i===484||i===488)&&e===795)return{tile:ne.LANTERN,elev:4};if(e<=793){const t=Math.hypot(i-486,(e-788)*1.1);if(t<=6.8){const n=Math.min(8,5+Math.floor((6.8-t)*.65)),s=mt(i,e);return t>4.8&&s<.28?{tile:ne.TREE_PINE,elev:n}:{tile:ne.ROCK,elev:n}}}}if(i>=485&&i<=515&&e>=714&&e<=740){if(i>=498&&i<=502&&e>=738&&e<=740)return(i===498||i===502)&&e===738?{tile:ne.LANTERN,elev:7}:{tile:ne.SHRINE_FLOOR,elev:7};if(e<=737){const t=Math.hypot(i-500,(e-727)*1.05);if(t<=13.5){const n=Math.min(11,7+Math.floor((13.5-t)*.42));return t<=2.8?{tile:ne.LAVA,elev:11}:(Math.abs(i-495)<=.6||Math.abs(i-505)<=.6)&&e>=728&&e<=736?{tile:ne.LAVA,elev:n}:{tile:ne.ROCK,elev:n}}}}return null}function Ft(i,e){if(i<0||i>=ei||e<0||e>=ti)return{tile:ne.WATER,elev:0};const t=Y0(i,e);if(t)return t;const n=Math.abs(i-500)<=1&&e>=738&&e<=892,s=Math.abs(e-836)<=1&&i>=448&&i<=501,r=Math.abs(e-794)<=1&&i>=499&&i<=550,a=e>=858&&e<=860||e>=814&&e<=816||i>=473&&i<=475&&e>=820&&e<=852||i>=524&&i<=526&&e>=778&&e<=810;if(a&&(n||s||r)){const p=e<805?4:e<845?2:1;return{tile:ne.WOOD_BRIDGE,elev:p}}if(a)return{tile:ne.WATER,elev:0};for(const p of fc){const o=Math.hypot(i-p.cx,e-p.cz);if(o<=p.r){if(X0(i,e))return{tile:ne.GRASS,elev:p.elev};if(n||s||r||o<5)return{tile:ne.PATH,elev:p.elev};if(js.some(u=>Math.abs(i-u.doorX)<=1&&e>=u.doorZ&&e<=u.doorZ+2))return{tile:ne.PATH,elev:p.elev};const S=q0(i,e);if(S!==null)return{tile:S,elev:p.elev};const m=mt(i,e);return p.floor===ne.COBBLE?{tile:m<.05?ne.FLOWER:ne.COBBLE,elev:p.elev}:m<.025&&!Ta(i,e)&&o>8?{tile:ne.TREE_FRUIT,elev:p.elev}:{tile:m<.09?ne.FLOWER:p.floor,elev:p.elev}}}if(n){const p=e>858?1:e>815?2:e>805?3:e>775?4:e>765?5:6;return{tile:ne.PATH,elev:p}}if(s)return{tile:ne.PATH,elev:i<474?1:2};if(r)return{tile:ne.PATH,elev:i>525?5:4};if(e>902)return{tile:ne.WATER,elev:0};if(e>892)return{tile:ne.SAND,elev:0};const l=V0(i,e),h=mt(i,e),c=Math.max(0,(900-e)/900);let d=Math.floor(l*3.5+c*4.5);return d=Math.max(0,Math.min(7,d)),l<.24&&e>350?{tile:ne.WATER,elev:0}:l<.29&&e>350?{tile:h<.12?ne.PALM:ne.SAND,elev:0}:e<180&&d>=6?l>.72?{tile:ne.LAVA,elev:d}:h<.06?{tile:ne.LANTERN,elev:d}:{tile:ne.ROCK,elev:d}:d>=4&&l>.62?h<.08?{tile:ne.TREE_PINE,elev:d}:h<.14?{tile:ne.SHRUB,elev:d}:{tile:ne.ROCK,elev:d}:h<.04?{tile:ne.TREE_OAK,elev:d}:h<.065?{tile:ne.TREE_JUNGLE,elev:d}:h<.075?{tile:ne.TREE_FRUIT,elev:d}:h<.095?{tile:ne.BAMBOO,elev:d}:h<.13?{tile:ne.BUSH,elev:d}:h<.165?{tile:ne.SHRUB,elev:d}:h<.21?{tile:ne.FLOWER,elev:d}:h<.42?{tile:ne.TALL_GRASS,elev:d}:{tile:ne.GRASS,elev:d}}function K0(i,e){return Math.hypot(i-448,e-836)<22?"Hafenstadt Korallia":Math.hypot(i-550,e-794)<20?"Wurzelstadt Nguru":e>=858?"Momo Kai (Fischerdorf)":e>=815?"Bambushain-Dorf":e>=775?"Klippenstadt Wakou":e>=735?"Vulkanfestung Afu Rangi":"Wildnis von Konga Kao"}class Z0{constructor(e,t,n){this.gameState=e,this.onSelectLeader=t,this.onFastTravel=n,this.dialogLines=[],this.dialogIdx=0,this.dialogOpen=!1,this.teamOpen=!1,this.questOpen=!1,this.mapOpen=!1,this.toastTimer=null,this.root=document.getElementById("ui-layer"),this.hudPill=document.getElementById("hud-pill"),this.questBtn=document.getElementById("quest-btn"),this.mapBtn=document.getElementById("map-btn"),this.questToast=document.getElementById("quest-toast"),this.dialogEl=document.getElementById("dialog-box"),this.dialogText=document.getElementById("dialog-text"),this.teamModal=document.getElementById("team-modal"),this.teamList=document.getElementById("team-list"),this.teamClose=document.getElementById("team-close"),this.questModal=document.getElementById("quest-modal"),this.questList=document.getElementById("quest-list"),this.questClose=document.getElementById("quest-close"),this.mapModal=document.getElementById("map-modal"),this.mapList=document.getElementById("map-list"),this.mapClose=document.getElementById("map-close"),this.battleHud=document.getElementById("battle-hud"),this.enemyNameEl=document.getElementById("enemy-name"),this.enemyHpFill=document.getElementById("enemy-hp-fill"),this.enemyChanceEl=document.getElementById("enemy-chance"),this.playerNameEl=document.getElementById("player-name"),this.playerHpFill=document.getElementById("player-hp-fill"),this.playerStatsEl=document.getElementById("player-stats"),this.battleMsgEl=document.getElementById("battle-msg"),this.battleButtonsEl=document.getElementById("battle-buttons"),this.hudPill.addEventListener("click",s=>{s.stopPropagation(),this.toggleTeam()}),this.teamClose.addEventListener("click",s=>{s.stopPropagation(),this.toggleTeam(!1)}),this.teamModal.addEventListener("click",s=>{s.target===this.teamModal&&this.toggleTeam(!1)}),this.questBtn.addEventListener("click",s=>{s.stopPropagation(),this.toggleQuests()}),this.questClose.addEventListener("click",s=>{s.stopPropagation(),this.toggleQuests(!1)}),this.questModal.addEventListener("click",s=>{s.target===this.questModal&&this.toggleQuests(!1)}),this.mapBtn.addEventListener("click",s=>{s.stopPropagation(),this.toggleMap()}),this.mapClose.addEventListener("click",s=>{s.stopPropagation(),this.toggleMap(!1)}),this.mapModal.addEventListener("click",s=>{s.target===this.mapModal&&this.toggleMap(!1)}),this.dialogEl.addEventListener("click",s=>{s.stopPropagation(),this.advanceDialog()}),this.refreshHud()}isModalOpen(){return this.dialogOpen||this.teamOpen||this.questOpen||this.mapOpen}toggleMap(e){if(this.mapOpen=e!==void 0?e:!this.mapOpen,!this.mapOpen){this.mapModal.classList.add("hidden");return}this.mapList.innerHTML="";for(const t of fc){const n=document.createElement("button");n.type="button",n.className="team-row",n.innerHTML=`<span class="team-badge">📍</span><span><strong>${t.name}</strong> (${t.spawnX}, ${t.spawnZ})</span>`,n.addEventListener("click",()=>{this.toggleMap(!1),this.onFastTravel&&this.onFastTravel(t)}),this.mapList.appendChild(n)}this.mapModal.classList.remove("hidden")}refreshHud(e){e&&(this.currentRegion=e);const t=this.gameState.team.length,n=this.gameState.team[0],s=this.gameState.fibers.size,r=this.gameState.tablets.size,a=this.currentRegion?` | ${this.currentRegion}`:"";this.hudPill.textContent=`Team (${t}): ${n.name} Lv.${n.level} | 🌿${s}/3 | 📜${r}/3${a}`,this.questBtn.textContent=`📜 Quests (${this.gameState.completedQuests.size}/${ba.length})`}checkQuests(){const e=H0(this.gameState);if(e.length>0){this.refreshHud();const t=e[e.length-1];this.questToast.textContent=`✅ Quest abgeschlossen: ${t.title}`,this.questToast.classList.remove("hidden"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.questToast.classList.add("hidden")},3400)}}toggleQuests(e){if(this.questOpen=e!==void 0?e:!this.questOpen,!this.questOpen){this.questModal.classList.add("hidden");return}this.renderQuests(),this.questModal.classList.remove("hidden")}renderQuests(){this.questList.innerHTML="";for(const e of ba){const t=this.gameState.completedQuests.has(e.id),n=document.createElement("div");n.className=`quest-item ${t?"is-done":""}`,n.innerHTML=`
        <div class="quest-title">
          <span>${t?"✅":"🔸"} ${e.title}</span>
          <span>${t?"Fertig":e.progress(this.gameState)}</span>
        </div>
        <div>${e.desc}</div>
        <div class="quest-reward">Belohnung: ${e.rewardText}</div>
      `,this.questList.appendChild(n)}}showDialog(e){this.dialogLines=Array.isArray(e)?e:[e],this.dialogIdx=0,this.dialogText.textContent=this.dialogLines[0],this.dialogOpen=!0,this.dialogEl.classList.remove("hidden")}advanceDialog(){this.dialogOpen&&(this.dialogIdx+1<this.dialogLines.length?(this.dialogIdx+=1,this.dialogText.textContent=this.dialogLines[this.dialogIdx]):(this.dialogOpen=!1,this.dialogEl.classList.add("hidden")))}toggleTeam(e){if(this.teamOpen=e!==void 0?e:!this.teamOpen,!this.teamOpen){this.teamModal.classList.add("hidden");return}this.renderTeam(),this.teamModal.classList.remove("hidden")}renderTeam(){this.teamList.innerHTML="",this.gameState.team.forEach((e,t)=>{const n=document.createElement("button");n.type="button",n.className=`team-row ${t===0?"is-leader":""}`,n.innerHTML=`
        <span class="team-badge">${t===0?"★":t+1}</span>
        <span class="team-info"><strong>${e.name}</strong> (${e.type}) · Lv.${e.level} · KP ${e.hp}/${e.maxHp}</span>
      `,n.addEventListener("click",()=>{if(t>0){const[s]=this.gameState.team.splice(t,1);this.gameState.team.unshift(s),this.refreshHud(),this.renderTeam(),this.onSelectLeader&&this.onSelectLeader(s)}}),this.teamList.appendChild(n)})}showBattleHud(e){this.hudPill.classList.toggle("hidden",e),this.questBtn.classList.toggle("hidden",e),this.mapBtn.classList.toggle("hidden",e),this.battleHud.classList.toggle("hidden",!e)}updateBattleStatus(e,t,n,s){this.enemyNameEl.textContent=`${e.name}  Lv.${e.level}`;const r=Math.max(0,e.hp/e.maxHp);this.enemyHpFill.style.width=`${r*100}%`,this.enemyHpFill.style.background=r>.5?"#48c858":r>.2?"#f0c838":"#e04848",this.enemyChanceEl.textContent=`Zähm-Chance: ~${n}%`,this.playerNameEl.textContent=`${t.name}  Lv.${t.level}`;const a=Math.max(0,t.hp/t.maxHp);this.playerHpFill.style.width=`${a*100}%`,this.playerHpFill.style.background=a>.5?"#48c858":a>.2?"#f0c838":"#e04848",this.playerStatsEl.textContent=`KP ${t.hp}/${t.maxHp} · EP ${t.xp}/${t.nextXp}`,s!==void 0&&(this.battleMsgEl.textContent=s)}setBattleButtons(e){this.battleButtonsEl.innerHTML="";for(const t of e){const n=document.createElement("button");n.type="button",n.className=`battle-btn ${t.cls||""}`,n.textContent=t.label,n.disabled=!!t.disabled,n.addEventListener("click",t.onClick),this.battleButtonsEl.appendChild(n)}}}const rn={".":0,",":1,"~":2,"=":3,T:4,"*":5,W:6,R:7,D:8,_:9,E:10,"#":11,B:12},fl=new Set([rn["~"],rn.T,rn.W,rn.R,rn["#"],rn.B]),Cs={lab:{id:"lab",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBBB__BBBB#","#__________#","#__BB__BB__#","#__________#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"lab"},{x:6,y:7,target:"overworld",buildingId:"lab"}],monkeys:[{id:"prof-kong",isNpc:!0,npcStyle:"researcher",heals:!0,name:"Prof. Koga",x:5,y:2,dialog:["Prof. Koga: „Willkommen im Kongmon-Labor! Ich habe dein Team geheilt.“","Prof. Koga: „Draußen in der Wildnis findest du wilde Kongmons – schwäche sie oder füttere sie mit Bananen!“"]}]},house:{id:"house",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBB____BBB#","#__________#","#__________#","#____BB____#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"house"},{x:6,y:7,target:"overworld",buildingId:"house"}],monkeys:[{id:"haus-kong",isNpc:!0,npcStyle:"gardener",heals:!0,name:"Beeren-Wirtin Mira",x:3,y:4,dialog:["Beeren-Wirtin Mira: „Hier drin riecht es nach warmen Beeren!“","Beeren-Wirtin Mira: „Ruh dich aus, ich habe dein Team gestärkt.“"]}]},"wakou-hut":{id:"wakou-hut",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBB____BBB#","#__________#","#__________#","#____BB____#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"wakou-hut"},{x:6,y:7,target:"overworld",buildingId:"wakou-hut"}],monkeys:[{id:"wakou-healer",isNpc:!0,npcStyle:"monk",heals:!0,name:"Laternen-Wächter",x:5,y:3,dialog:["Laternen-Wächter: „Die Nebelklippen von Wakou sind steil. Ich habe dein Team geheilt!“","Laternen-Wächter: „Nördlich wartet Wurzelstadt Nguru und der Glutgipfel!“"]}]},"nguru-hut":{id:"nguru-hut",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBBB__BBBB#","#__________#","#__________#","#__BB__BB__#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"nguru-hut"},{x:6,y:7,target:"overworld",buildingId:"nguru-hut"}],monkeys:[{id:"nguru-trader",isNpc:!0,npcStyle:"weaver",heals:!0,name:"Kurbel-Händler",x:6,y:3,dialog:["Kurbel-Händler: „Willkommen in Wurzelstadt Nguru! Tausch statt Kauf!“","Kurbel-Händler: „Ich habe deine Gold-Bananen und Kong-Bälle aufgefüllt.“"]}]}},pl={grotte:{id:"grotte",name:"Bauchhöhlen-Grotte",themeBg:1057816,floorColor:3889218,wallColor:4741192,width:14,height:14,spawnX:6,spawnY:11,rows:["##############","#____________#","#_~~______~~_#","#_~~______~~_#","#____________#","#___######___#","#____________#","#_,,______,,_#","#_,,______,,_#","#____________#","#____#__#____#","#____________#","#_____EE_____#","##############"],exits:[{x:6,y:12,target:"overworld",portalId:"grotte"},{x:7,y:12,target:"overworld",portalId:"grotte"}],monkeys:[{id:"grotte-guard-1",speciesId:"bambusbueffel",level:6,wild:!0,name:"Bambusbüffel",texture:"monkey-leaf",x:4,y:7},{id:"boss-moos",bossId:"boss-moos",speciesId:"moosruecken",level:9,wild:!0,legendary:!0,name:"Moosrücken-Kong",texture:"legend-moss",x:7,y:2}]},krypta:{id:"krypta",name:"Nebel-Krypta",themeBg:1317936,floorColor:5135480,wallColor:3555416,width:14,height:14,spawnX:6,spawnY:11,rows:["##############","#____________#","#_~~______~~_#","#____________#","#__##____##__#","#____________#","#_____##_____#","#____________#","#_~~______~~_#","#____________#","#___#____#___#","#____________#","#_____EE_____#","##############"],exits:[{x:6,y:12,target:"overworld",portalId:"krypta"},{x:7,y:12,target:"overworld",portalId:"krypta"}],monkeys:[{id:"krypta-guard-1",speciesId:"nebelkapuziner",level:8,wild:!0,name:"Nebelkapuziner",texture:"monkey-nebula",x:9,y:7},{id:"boss-nebel",bossId:"boss-nebel",speciesId:"nebelmandrill",level:11,wild:!0,legendary:!0,name:"Nebelgeist-Mandrill",texture:"legend-mist",x:7,y:2}]},gluttempel:{id:"gluttempel",name:"Glut-Tempel",themeBg:2625552,floorColor:5782584,wallColor:3942440,width:14,height:14,spawnX:6,spawnY:11,rows:["##############","#____________#","#_~~______~~_#","#_~~______~~_#","#____________#","#__~~____~~__#","#__~~____~~__#","#____________#","#___#____#___#","#____________#","#_~~______~~_#","#____________#","#_____EE_____#","##############"],exits:[{x:6,y:12,target:"overworld",portalId:"gluttempel"},{x:7,y:12,target:"overworld",portalId:"gluttempel"}],monkeys:[{id:"tempel-guard-1",speciesId:"glutmakak",level:10,wild:!0,name:"Glutmakak",texture:"monkey-ember",x:4,y:6},{id:"boss-asche",bossId:"boss-asche",speciesId:"aschegorilla",level:14,wild:!0,legendary:!0,name:"Aschekronen-Gorilla",texture:"legend-ember",x:7,y:2}]}},gc=[{dx:0,dy:1},{dx:0,dy:-1},{dx:-1,dy:0},{dx:1,dy:0}];function _c(i,e,t,n,s,r,a){if(n===r&&s===a)return[];if(!t(r,a))return null;const l=(f,_)=>_*i+f,h=new Uint8Array(i*e),c=new Int32Array(i*e).fill(-1),d=[l(n,s)];h[l(n,s)]=1;const p=l(r,a);let o=0;for(;o<d.length;){const f=d[o++];if(f===p){const m=[];let u=f;for(;u!==l(n,s);){const x=u%i,b=Math.floor(u/i);m.push({x,y:b}),u=c[u]}return m.reverse(),m}const _=f%i,S=Math.floor(f/i);for(const{dx:m,dy:u}of gc){const x=_+m,b=S+u;if(x<0||x>=i||b<0||b>=e)continue;const E=l(x,b);h[E]||t(x,b)&&(h[E]=1,c[E]=f,d.push(E))}}return null}function $0(i,e,t,n,s,r,a){let l=null;for(const{dx:h,dy:c}of gc){const d=r+h,p=a+c;if(d<0||d>=i||p<0||p>=e)continue;if(d===n&&p===s)return[];if(!t(d,p))continue;const o=_c(i,e,t,n,s,d,p);o&&(!l||o.length<l.length)&&(l=o)}return l}const Gi=new V;function Jt(i,e,t,n,s,r){const a=2*Math.PI*s/4,l=Math.max(r-2*s,0),h=Math.PI/4;Gi.copy(e),Gi[n]=0,Gi.normalize();const c=.5*a/(a+l),d=1-Gi.angleTo(i)/h;return Math.sign(Gi[t])===1?d*c:l/(a+l)+c+c*(1-d)}class qa extends li{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const h=new V,c=new V,d=new V(e,t,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,o=this.attributes.normal.array,f=this.attributes.uv.array,_=p.length/6,S=new V,m=.5/a;for(let u=0,x=0;u<p.length;u+=3,x+=2)switch(h.fromArray(p,u),c.copy(h),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),p[u+0]=d.x*Math.sign(h.x)+c.x*r,p[u+1]=d.y*Math.sign(h.y)+c.y*r,p[u+2]=d.z*Math.sign(h.z)+c.z*r,o[u+0]=c.x,o[u+1]=c.y,o[u+2]=c.z,Math.floor(u/_)){case 0:S.set(1,0,0),f[x+0]=Jt(S,c,"z","y",r,n),f[x+1]=1-Jt(S,c,"y","z",r,t);break;case 1:S.set(-1,0,0),f[x+0]=1-Jt(S,c,"z","y",r,n),f[x+1]=1-Jt(S,c,"y","z",r,t);break;case 2:S.set(0,1,0),f[x+0]=1-Jt(S,c,"x","z",r,e),f[x+1]=Jt(S,c,"z","x",r,n);break;case 3:S.set(0,-1,0),f[x+0]=1-Jt(S,c,"x","z",r,e),f[x+1]=1-Jt(S,c,"z","x",r,n);break;case 4:S.set(0,0,1),f[x+0]=1-Jt(S,c,"x","y",r,e),f[x+1]=1-Jt(S,c,"y","x",r,t);break;case 5:S.set(0,0,-1),f[x+0]=Jt(S,c,"x","y",r,e),f[x+1]=1-Jt(S,c,"y","x",r,t);break}}static fromJSON(e){return new qa(e.width,e.height,e.depth,e.segments,e.radius)}}const T={box:new qa(1,1,1,2,.09),sharpBox:new li(1,1,1),sphere:new $s(.5,14,10),ico:new Ha(.5,1),rock:new Ga(.5,0),cyl:new ji(.5,.5,1,12),taperCyl:new ji(.36,.5,1,10),cone:new Xi(.5,1,10),blade:new Xi(.5,1,4),capsule:new za(.5,.6,6,12),torus:new Va(.5,.15,8,18),roof4:new Xi(.71,1,4)},Dr=new Map;let yi=null;function Ya(){if(!yi){const i=new Uint8Array([140,185,228,255]);yi=new Oa(i,4,1,Ys),yi.minFilter=Dt,yi.magFilter=Dt,yi.needsUpdate=!0}return yi}function J0(){const i=document.createElement("canvas");i.width=64,i.height=64;const e=i.getContext("2d");e.fillStyle="#f6f6f6",e.fillRect(0,0,64,64);for(let n=0;n<42;n++){const s=n*37%64,r=n*53%64;e.fillStyle=n%2===0?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.04)",e.beginPath(),e.arc(s,r,4+n%4,0,Math.PI*2),e.fill()}const t=new ka(i);return t.wrapS=si,t.wrapT=si,t.colorSpace=kt,new Wa({color:16777215,map:t,gradientMap:Ya()})}function Ot(i,e,t=.14){const n=new Wa({color:i,gradientMap:Ya()});return n.onBeforeCompile=s=>{s.uniforms.uTime=e,s.uniforms.uSwayAmp={value:t},s.vertexShader=`uniform float uTime;
uniform float uSwayAmp;
`+s.vertexShader,s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float wx = position.x;
      float wz = position.z;
      #ifdef USE_INSTANCING
        wx += instanceMatrix[3][0];
        wz += instanceMatrix[3][2];
      #endif
      float hf = clamp(position.y + 0.5, 0.0, 1.0);
      transformed.x += sin(uTime * 2.3 + wx * 0.65 + wz * 0.5) * uSwayAmp * hf;
      transformed.z += cos(uTime * 1.9 + wx * 0.5 + wz * 0.65) * (uSwayAmp * 0.7) * hf;`)},n}function Q0(i){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,64,64);n.addColorStop(0,"#18a8c8"),n.addColorStop(.5,"#2ec6dc"),n.addColorStop(1,"#1c8ec4"),t.fillStyle=n,t.fillRect(0,0,64,64),t.fillStyle="rgba(180, 238, 255, 0.38)";for(const[a,l,h]of[[6,12,16],[34,24,20],[12,42,18],[40,54,14]])t.beginPath(),t.roundRect(a,l,h,3,1.5),t.fill();t.fillStyle="rgba(255, 255, 255, 0.45)";for(const[a,l,h]of[[10,10,8],[38,22,10],[18,40,8]])t.beginPath(),t.roundRect(a,l,h,2,1),t.fill();const s=new ka(e);s.wrapS=si,s.wrapT=si,s.colorSpace=kt;const r=new $l({color:16777215,map:s,transparent:!0,opacity:.84,roughness:.12,metalness:.2});return r.userData.waterTex=s,r.onBeforeCompile=a=>{a.uniforms.uTime=i,a.vertexShader=`uniform float uTime;
`+a.vertexShader,a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float wx = position.x;
      float wz = position.z;
      #ifdef USE_INSTANCING
        wx += instanceMatrix[3][0];
        wz += instanceMatrix[3][2];
      #endif
      if (position.y > 0.0) {
        transformed.y += sin(uTime * 2.6 + wx * 0.8 + wz * 0.6) * 0.08;
      }`)},r}function ot(i,e={}){const t=!!(e.transparent||e.emissive||e.metalness),n=`${t?"s":"t"}-${i}-${e.transparent?"t":"o"}-${e.opacity??1}-${e.emissive??0}-${e.emissiveIntensity??0}`;return Dr.has(n)||Dr.set(n,t?new $l({color:i,roughness:e.roughness??.5,metalness:e.metalness??.05,...e}):new Wa({color:i,gradientMap:Ya()})),Dr.get(n)}function ni(i,e,t,n,s,r,a,l,h=!0,c={}){const d=new Ht(T.box,ot(s,c));return d.scale.set(e,t,n),d.position.set(r,a,l),d.castShadow=h,d.receiveShadow=h,i.add(d),d}function C(i,e,t,n,s,r,a=1,l=1,h=1,c=0,d=0,p=0,o=!0,f={}){const _=new Ht(e,ot(t,f));return _.position.set(n,s,r),_.scale.set(a,l,h),(c||d||p)&&_.rotation.set(c,d,p),_.castShadow=o,_.receiveShadow=o,i.add(_),_}function er(i=.42){const e=document.createElement("canvas");e.width=32,e.height=32;const t=e.getContext("2d"),n=t.createRadialGradient(16,16,2,16,16,16);n.addColorStop(0,"rgba(10, 22, 12, 0.44)"),n.addColorStop(.6,"rgba(10, 22, 12, 0.18)"),n.addColorStop(1,"rgba(10, 22, 12, 0)"),t.fillStyle=n,t.fillRect(0,0,32,32);const s=new ka(e),r=new Xl({map:s,transparent:!0,depthWrite:!1}),a=new Ht(new ns(i*2,i*2),r);return a.rotation.x=-Math.PI/2,a.position.y=.02,a}function xc(i=3903210,e=12117759,t=7387264){const n=new $s(95,24,16),s=new qn({side:zt,depthWrite:!1,uniforms:{topColor:{value:new Fe(i)},horizonColor:{value:new Fe(e)},bottomColor:{value:new Fe(t)}},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = position;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 bottomColor;
      varying vec3 vWorldPos;
      void main() {
        float h = normalize(vWorldPos).y;
        vec3 col = mix(horizonColor, topColor, pow(max(h, 0.0), 0.58));
        col = mix(col, bottomColor, smoothstep(0.0, -0.35, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `});return new Ht(n,s)}function vc(){const i=new He,e={roughness:.95,metalness:0,emissive:16777215,emissiveIntensity:.16};return C(i,T.sphere,16777215,0,0,0,2.8,1.1,1.7,0,0,0,!1,e),C(i,T.sphere,16317695,-.9,-.08,.12,1.8,.85,1.4,0,0,0,!1,e),C(i,T.sphere,16186111,.95,-.05,-.08,1.9,.9,1.35,0,0,0,!1,e),C(i,T.sphere,16777215,.15,.38,.05,1.7,.9,1.25,0,0,0,!1,e),i}function j0(){const i=new He;i.add(er(.4));const e=new He;e.position.set(-.13,.34,0),C(e,T.capsule,2503754,0,-.1,0,.16,.16,.16),C(e,T.box,14431284,0,-.25,.03,.19,.12,.26),C(e,T.box,16185080,0,-.31,.03,.2,.05,.27),i.add(e);const t=new He;t.position.set(.13,.34,0),C(t,T.capsule,2503754,0,-.1,0,.16,.16,.16),C(t,T.box,14431284,0,-.25,.03,.19,.12,.26),C(t,T.box,16185080,0,-.31,.03,.2,.05,.27),i.add(t),C(i,T.box,2386128,0,.56,0,.48,.46,.3),C(i,T.box,16185082,0,.56,.02,.19,.44,.29),C(i,T.box,14430770,0,.56,.03,.05,.44,.29),C(i,T.cyl,1724068,0,.78,0,.32,.08,.26),C(i,T.box,14190632,0,.58,-.21,.4,.4,.2),C(i,T.box,16035396,0,.67,-.23,.32,.16,.2),C(i,T.box,12086300,-.16,.58,-.01,.06,.4,.32),C(i,T.box,12086300,.16,.58,-.01,.06,.4,.32);const n=new He;n.position.set(-.32,.72,0),C(n,T.capsule,2386128,0,-.12,0,.14,.18,.14),C(n,T.sphere,16306084,0,-.29,.01,.13,.13,.13),i.add(n);const s=new He;return s.position.set(.32,.72,0),C(s,T.capsule,2386128,0,-.12,0,.14,.18,.14),C(s,T.sphere,16306084,0,-.29,.01,.13,.13,.13),i.add(s),C(i,T.cyl,15449228,0,.83,0,.18,.1,.18),C(i,T.sphere,16306084,0,1.05,0,.52,.48,.48),C(i,T.sphere,15777422,-.26,1.03,.01,.1,.13,.09),C(i,T.sphere,15777422,.26,1.03,.01,.1,.13,.09),C(i,T.sphere,3417116,0,1.09,-.08,.51,.36,.38),C(i,T.sphere,3417116,-.22,1.07,.08,.12,.16,.14),C(i,T.sphere,3417116,.22,1.07,.08,.12,.16,.14),C(i,T.sphere,1972256,-.11,1.03,.22,.08,.11,.05,0,0,0,!1),C(i,T.sphere,1972256,.11,1.03,.22,.08,.11,.05,0,0,0,!1),C(i,T.sphere,16777215,-.1,1.06,.24,.035,.04,.03,0,0,0,!1),C(i,T.sphere,16777215,.12,1.06,.24,.035,.04,.03,0,0,0,!1),C(i,T.sphere,15896708,-.16,.96,.21,.07,.04,.03,0,0,0,!1),C(i,T.sphere,15896708,.16,.96,.21,.07,.04,.03,0,0,0,!1),C(i,T.sphere,14168626,0,1.21,-.01,.54,.32,.52),C(i,T.sphere,16316666,0,1.24,.08,.38,.22,.38),C(i,T.box,2386128,0,1.26,.26,.11,.07,.04,0,0,0,!1),C(i,T.cyl,10230812,0,1.18,.22,.48,.05,.34,.12,0,0),i.userData={leftLeg:e,rightLeg:t,leftArm:n,rightArm:s},i}function qi(i){const e={"monkey-brown":{fur:9197618,belly:15912864,crest:16306232},"monkey-leaf":{fur:3836994,belly:13496488,crest:16279640},"monkey-aqua":{fur:3045576,belly:13167868,crest:16308288},"monkey-nebula":{fur:6451896,belly:14214392,crest:10023167},"monkey-ember":{fur:12072486,belly:16300160,crest:16746528},"legend-moss":{fur:2517040,belly:12118168,crest:16308296,legend:!0,glow:7403616},"legend-mist":{fur:4478108,belly:14215423,crest:8452351,legend:!0,glow:7399679},"legend-ember":{fur:6822936,belly:15765584,crest:16758824,legend:!0,glow:16742432}},t=e[i]??e["monkey-brown"],n=new He;if(n.add(er(t.legend?.54:.42)),C(n,T.box,t.belly,-.15,.07,.05,.17,.12,.24),C(n,T.box,t.belly,.15,.07,.05,.17,.12,.24),C(n,T.sphere,t.fur,0,.34,0,.5,.46,.4),C(n,T.sphere,t.belly,0,.33,.12,.36,.34,.22),C(n,T.capsule,t.fur,-.29,.38,.03,.13,.2,.13,0,0,.22),C(n,T.sphere,t.belly,-.34,.22,.05,.13,.12,.13),C(n,T.capsule,t.fur,.29,.38,.03,.13,.2,.13,0,0,-.22),C(n,T.sphere,t.belly,.34,.22,.05,.13,.12,.13),C(n,T.capsule,t.fur,0,.32,-.22,.09,.2,.09,-.5,0,0),C(n,T.capsule,t.fur,0,.52,-.32,.09,.16,.09,.4,0,0),i==="monkey-ember"||i==="legend-ember"?C(n,T.cone,16746528,0,.72,-.32,.18,.24,.18,0,0,0,!1,{emissive:16733440,emissiveIntensity:.8}):C(n,T.sphere,t.crest,0,.66,-.31,.15,.15,.15),C(n,T.sphere,t.fur,0,.78,.02,.54,.48,.48),C(n,T.sphere,t.belly,0,.76,.18,.4,.34,.2),C(n,T.sphere,t.belly,0,.69,.24,.28,.18,.16),C(n,T.sphere,2890776,0,.73,.31,.08,.05,.05,0,0,0,!1),C(n,T.sphere,t.fur,-.29,.8,0,.16,.2,.1),C(n,T.sphere,t.belly,-.29,.8,.02,.09,.12,.08),C(n,T.sphere,t.fur,.29,.8,0,.16,.2,.1),C(n,T.sphere,t.belly,.29,.8,.02,.09,.12,.08),t.legend){const s={emissive:t.glow,emissiveIntensity:.6};C(n,T.torus,16308288,0,1.06,.02,.42,.42,.42,Math.PI/2,0,0,!0,{metalness:.45,roughness:.25}),C(n,T.cone,t.crest,-.15,1.18,.12,.12,.22,.12,0,0,.15,!1,s),C(n,T.cone,t.crest,0,1.22,.14,.13,.26,.13,0,0,0,!1,s),C(n,T.cone,t.crest,.15,1.18,.12,.12,.22,.12,0,0,-.15,!1,s),C(n,T.box,t.crest,-.36,.52,0,.24,.14,.26,0,0,.2,!1,s),C(n,T.box,t.crest,.36,.52,0,.24,.14,.26,0,0,-.2,!1,s),n.scale.setScalar(1.42)}else i==="monkey-aqua"?(C(n,T.box,1053724,-.12,.83,.25,.16,.1,.06,0,0,0,!1,{roughness:.18}),C(n,T.box,1053724,.12,.83,.25,.16,.1,.06,0,0,0,!1,{roughness:.18}),C(n,T.box,2634308,0,.85,.25,.1,.03,.05,0,0,0,!1),C(n,T.cyl,15218744,0,.22,0,.48,.18,.38),C(n,T.cone,6344959,0,1.08,-.02,.12,.24,.24,-.3,0,0,!1)):i==="monkey-leaf"?(C(n,T.sphere,7095332,0,.94,.02,.58,.34,.54),C(n,T.cone,7395408,0,1.18,.04,.18,.24,.18,.2,0,0),C(n,T.sphere,6862920,-.32,.52,.02,.2,.14,.2),C(n,T.sphere,6862920,.32,.52,.02,.2,.14,.2)):i==="monkey-nebula"?(C(n,T.cyl,15255656,0,1,.02,.82,.06,.78),C(n,T.cyl,15784064,0,1.11,.02,.5,.2,.48),C(n,T.cyl,3696824,0,1.04,.02,.52,.06,.5),C(n,T.ico,8450303,0,1.12,.25,.12,.12,.08,0,0,0,!1,{emissive:4770047,emissiveIntensity:.75})):i==="monkey-ember"?(C(n,T.cone,16746528,0,1.1,.04,.18,.28,.28,-.15,0,0,!1,{emissive:16732160,emissiveIntensity:.7}),C(n,T.cone,16769096,0,1.2,.04,.11,.2,.16,-.1,0,0,!1,{emissive:16755200,emissiveIntensity:.8}),C(n,T.cyl,3156012,0,.52,0,.44,.1,.36)):(C(n,T.cone,t.crest,0,1.08,.04,.18,.22,.18,.25,0,0),C(n,T.cyl,14170168,0,.53,0,.44,.1,.36),C(n,T.box,14170168,.15,.44,.2,.12,.2,.07,0,0,-.2));return i!=="monkey-aqua"&&(C(n,T.sphere,1971736,-.11,.82,.23,.09,.12,.05,0,0,0,!1),C(n,T.sphere,1971736,.11,.82,.23,.09,.12,.05,0,0,0,!1),C(n,T.sphere,16777215,-.12,.85,.25,.038,.045,.03,0,0,0,!1),C(n,T.sphere,16777215,.1,.85,.25,.038,.045,.03,0,0,0,!1)),n}function em(){const i=new He;return C(i,T.taperCyl,7095332,0,.45,0,.28,.9,.28),C(i,T.ico,2915374,0,1.05,0,.92,.68,.92),C(i,T.ico,4367424,-.24,1.24,.18,.66,.56,.66),C(i,T.ico,4367424,.24,1.2,-.16,.64,.54,.64),C(i,T.ico,6604370,0,1.48,0,.58,.48,.58),i}function tm(){const i=new He;for(const[e,t,n]of[[-.24,-.22,16735324],[.22,-.12,16769096],[-.12,.22,16750800],[.24,.24,9490687]])C(i,T.cyl,3047470,e,.08,t,.05,.16,.05,0,0,0,!1),C(i,T.cyl,n,e,.18,t,.2,.06,.2,0,0,0,!1),C(i,T.sphere,16773240,e,.21,t,.08,.06,.08,0,0,0,!1);return i}function nm(){const i=new He;return C(i,T.box,7358504,0,.575,0,.9,1.15,.72),C(i,T.box,14698568,-.25,.85,0,.14,.26,.76),C(i,T.box,4753632,-.05,.85,0,.14,.26,.76),C(i,T.box,4765784,.15,.85,0,.14,.26,.76),C(i,T.box,15779904,.32,.45,0,.16,.24,.76),i}function im(i,e=0){const t=new He;t.position.y=e;const n=i.x2-i.x1+1,s=(i.z2??i.y2)-(i.z1??i.y1)+1,r=(i.x1+i.x2)/2,a=i.z1??i.y1,l=i.z2??i.y2,h=(a+l)/2,c=i.style??"stilt",d=c==="stilt"?.55:c==="canopy"?.85:0;if(c==="stilt"||c==="canopy"){const R=c==="canopy"?4994080:7095332,A=c==="canopy"?.34:.22;for(const g of[i.x1-.3,i.x2+.3])for(const y of[a-.3,l+.3])C(t,T.cyl,R,g,d/2,y,A,d+.08,A);C(t,T.box,10250296,r,d,h+.35,n+.35,.16,s+.9);for(const g of[i.x1-.2,i.x2+.2])C(t,T.cyl,7095332,g,d+.32,l+.72,.1,.52,.1);C(t,T.box,8934444,i.doorX,d*.32,l+.92,1.2,.14,.5),C(t,T.box,10250296,i.doorX,d*.65,l+.74,1.2,.14,.4)}const o={stilt:14467208,harbor:{"kor-hall":15779444,"kor-h1":15438456,"kor-h2":10799324,"momo-mart":16050900}[i.id]??15920352,bamboo:15130312,cliff:15921128,canopy:13283452,forge:4077628},f={stilt:[13147200,14199880],harbor:[10894380,12733496],bamboo:[5784108,7098936],cliff:[13146664,15251504],canopy:[3700786,5150274],forge:[3024940,4734016]},[_,S]=f[c]??f.stilt,m=o[c]??16051418,u=c==="harbor"?2.55:c==="cliff"?2.1:1.8;C(t,T.box,m,r,d+u/2,h,n-.15,u,s-.15),C(t,T.box,c==="forge"?2761768:8025708,r,d+.13,h,n+.06,.26,s+.06),c==="cliff"&&C(t,T.box,10232868,r,d+u-.22,h,n-.04,.28,s-.04);for(const R of[i.x1-.4,i.x2+.4])for(const A of[a-.4,l+.4]){const g=c==="bamboo"?4862496:c==="cliff"?14210252:6044706;C(t,T.cyl,g,R,d+u/2,A,.22,u+.06,.22)}const x=c==="forge"?{emissive:16742432,emissiveIntensity:.65}:c==="bamboo"?{emissive:16767112,emissiveIntensity:.42}:{emissive:16770200,emissiveIntensity:.28};for(let R=i.x1;R<=i.x2;R++){if(R===i.doorX)continue;C(t,T.box,3160136,R,d+1,l+.46,.56,.58,.12,0,0,0,!1);const A=c==="forge"?16750640:c==="bamboo"?16575684:10019071;C(t,T.box,A,R,d+1,l+.47,.42,.42,.12,0,0,0,!1,x),C(t,T.box,6307876,R,d+.68,l+.5,.62,.09,.2),c==="harbor"&&(C(t,T.box,14174280,R,d+1.4,l+.56,.68,.14,.3,.18,0,0),C(t,T.sphere,15222872,R-.14,d+.78,l+.54,.14,.12,.14,0,0,0,!1),C(t,T.sphere,16308288,R+.14,d+.78,l+.54,.14,.12,.14,0,0,0,!1),C(t,T.box,3160136,R,d+1.98,l+.46,.56,.56,.12,0,0,0,!1),C(t,T.box,10019071,R,d+1.98,l+.47,.42,.42,.12,0,0,0,!1,x)),c==="cliff"&&C(t,T.sphere,16310360,R,d+1.44,l+.56,.18,.22,.18,0,0,0,!1,{emissive:16762928,emissiveIntensity:.7})}C(t,T.box,4992024,i.doorX,d+.56,l+.46,.82,1.12,.14,0,0,0,!1),C(t,T.box,8934444,i.doorX,d+.48,l+.47,.6,.96,.14,0,0,0,!1),C(t,T.sphere,16308288,i.doorX+.16,d+.52,l+.54,.09,.09,.09,0,0,0,!1,{metalness:.5,roughness:.28}),C(t,T.sphere,16769126,i.doorX-.56,d+1.12,l+.54,.18,.22,.18,0,0,0,!1,{emissive:16758832,emissiveIntensity:.75});const b=d+u,E=c==="bamboo"?1.72:1.05;return C(t,T.box,_,r,b+.1,h,n+.65,.22,s+.65),C(t,T.roof4,S,r,b+.2+E*.5,h,n+.35,E,s+.35,0,Math.PI/4,0),c==="cliff"&&C(t,T.cone,16308296,r,b+.2+E+.18,h,.24,.36,.24,0,0,0,!0,{metalness:.5,roughness:.25}),(c==="harbor"||c==="forge")&&(C(t,T.cyl,5785672,i.x2-.5,b+.78,a+.5,.42,.95,.42),c==="forge"&&C(t,T.cone,16742440,i.x2-.5,b+1.32,a+.5,.28,.28,.28,0,0,0,!1,{emissive:16730112,emissiveIntensity:.85})),t}function sm(){const i=new He;return C(i,T.cyl,8160400,0,.3,0,1.8,.6,1.8),C(i,T.cyl,16052972,0,1.1,0,1.3,1,1.3),C(i,T.cyl,14171188,0,2,0,1.15,.8,1.15),C(i,T.cyl,16052972,0,2.8,0,1,.8,1),C(i,T.cyl,2896960,0,3.3,0,1.25,.2,1.25),C(i,T.cyl,16771192,0,3.7,0,.75,.6,.75,0,0,0,!1,{emissive:16762928,emissiveIntensity:.95}),C(i,T.roof4,14171188,0,4.3,0,1.1,.65,1.1,0,Math.PI/4,0),i}function rm(){const i=new He,e={emissive:16306224,emissiveIntensity:.55};return C(i,T.cyl,4769880,0,.45,0,.44,.14,.44),C(i,T.cone,16310344,-.15,.62,.14,.14,.26,.14,0,0,.15,!0,e),C(i,T.cone,16310344,.15,.62,.14,.14,.26,.14,0,0,-.15,!0,e),C(i,T.cone,16310344,0,.66,-.14,.14,.3,.14,-.15,0,0,!0,e),i}function am(){const i=new He,e={emissive:4774143,emissiveIntensity:.8};return C(i,T.box,7239816,0,.45,0,.66,.9,.24),C(i,T.box,10023167,0,.68,0,.44,.08,.26,0,0,0,!1,e),C(i,T.box,10023167,0,.5,0,.36,.08,.26,0,0,0,!1,e),C(i,T.box,10023167,0,.34,0,.42,.08,.26,0,0,0,!1,e),i}function ml(i="fisher"){const e={fisher:{coat:3176624,pants:3688536,hat:15255632,hair:4730912,belt:7095332},researcher:{coat:16053496,pants:3424340,hat:null,hair:6045744,belt:3160136},scout:{coat:3968072,pants:5783592,hat:7383104,hair:2891288,belt:9197618},elder:{coat:9457816,pants:3681348,hat:null,hair:15263984,belt:15777856},ember:{coat:12073e3,pants:2892840,hat:15761456,hair:2103320,belt:4735048},gardener:{coat:6072388,pants:4996136,hat:14205032,hair:3680284,belt:7884848},merchant:{coat:2906264,pants:2634824,hat:13121592,hair:4732968,belt:16308288},monk:{coat:5004424,pants:2633800,hat:11061480,hair:2367528,belt:15786112},weaver:{coat:14186552,pants:4994084,hat:6862928,hair:2628632,belt:15257728}},t=e[i]??e.fisher,n=new He;n.add(er(.38));const s=new He;s.position.set(-.14,.34,0),C(s,T.capsule,t.pants,0,-.12,0,.16,.18,.16),C(s,T.box,3680288,0,-.28,.02,.18,.1,.22),n.add(s);const r=new He;r.position.set(.14,.34,0),C(r,T.capsule,t.pants,0,-.12,0,.16,.18,.16),C(r,T.box,3680288,0,-.28,.02,.18,.1,.22),n.add(r),C(n,T.box,t.coat,0,.58,0,.48,.48,.32),C(n,T.box,t.belt,0,.4,0,.5,.08,.34);const a=new He;a.position.set(-.32,.74,0),C(a,T.capsule,t.coat,0,-.12,0,.13,.2,.13),C(a,T.sphere,16306084,0,-.29,0,.12,.12,.12),n.add(a);const l=new He;return l.position.set(.32,.74,0),C(l,T.capsule,t.coat,0,-.12,0,.13,.2,.13),C(l,T.sphere,16306084,0,-.29,0,.12,.12,.12),n.add(l),C(n,T.sphere,16306084,0,1.04,0,.5,.46,.46),C(n,T.sphere,t.hair,0,1.14,-.05,.5,.3,.44),C(n,T.sphere,1972256,-.11,1.03,.21,.075,.1,.05,0,0,0,!1),C(n,T.sphere,1972256,.11,1.03,.21,.075,.1,.05,0,0,0,!1),t.hat&&(C(n,T.cyl,t.hat,0,1.26,0,.72,.07,.72),C(n,T.cyl,t.hat,0,1.38,0,.44,.18,.44)),n.userData={leftLeg:s,rightLeg:r,leftArm:a,rightArm:l},n}function om(i){const e=typeof i=="string"?i:i?.id??"grotte",t=new He;if(e==="grotte"){const s={roughness:.98,metalness:0};C(t,T.box,856592,0,1.05,-.7,2.2,2.1,2,0,0,0,!1,s);const r=[[-1.55,.7,.2,1.5,1.5,1.6,.2,.5,0],[1.55,.7,.2,1.5,1.5,1.6,-.2,1.1,0],[-1.35,1.75,0,1.4,1.2,1.6,.4,.2,.2],[1.35,1.75,0,1.4,1.2,1.6,-.3,.9,-.2],[-.65,2.35,-.1,1.4,1,1.8,.1,.6,.1],[.65,2.35,-.1,1.4,1,1.8,-.2,1.4,-.1],[0,2.65,-.4,1.9,1.1,2,.2,.3,0],[-2.1,.45,-.3,1.2,1,1.4,.5,.9,0],[2.1,.45,-.3,1.2,1,1.4,.1,2.1,0]];for(const[l,h,c,d,p,o,f,_,S]of r)C(t,T.rock,6450294,l,h,c,d,p,o,f,_,S);C(t,T.ico,3836992,-1.2,2.2,.35,.85,.45,.8),C(t,T.ico,4891720,.95,2.45,.2,.95,.45,.85),C(t,T.cyl,5424196,-.75,1.75,.52,.07,.75,.07),C(t,T.cyl,5424196,.8,1.85,.48,.07,.6,.07);const a={emissive:3725432,emissiveIntensity:.75};C(t,T.cone,5828760,-.9,.55,.55,.22,.55,.22,.2,0,-.2,!1,a),C(t,T.cone,5828760,.9,.5,.55,.2,.48,.2,.15,0,.25,!1,a);for(const l of[-1.25,1.25])C(t,T.cyl,7095332,l,.55,.9,.12,1.1,.12),C(t,T.cone,16750632,l,1.2,.9,.2,.28,.2,0,0,0,!1,{emissive:16736256,emissiveIntensity:.9});return t}if(e==="krypta"){C(t,T.box,6845056,0,.16,-.2,4.4,.32,3),C(t,T.box,857376,0,1.35,-.75,2,2.3,1.8,0,0,0,!1);for(const r of[-1.65,-.95,.95,1.65])C(t,T.cyl,8818846,r,1.45,.55,.38,2.4,.38),C(t,T.box,7371400,r,.36,.55,.52,.2,.52),C(t,T.box,7371400,r,2.62,.55,.52,.2,.52);C(t,T.box,6055540,-1.35,1.45,-.35,1.2,2.4,1.6),C(t,T.box,6055540,1.35,1.45,-.35,1.2,2.4,1.6),C(t,T.box,4740200,0,2.84,-.1,4.6,.34,2.9),C(t,T.roof4,2896960,0,3.45,-.1,4.2,.95,2.8,0,Math.PI/4,0),C(t,T.roof4,2370614,0,4.15,-.1,3.1,.85,2.1,0,Math.PI/4,0),C(t,T.roof4,1975598,0,4.78,-.1,2,.78,1.4,0,Math.PI/4,0),C(t,T.cone,9478324,0,5.32,-.1,.28,.45,.28);const s={emissive:4765951,emissiveIntensity:.85};C(t,T.ico,8970495,0,2.88,1.38,.36,.48,.28,0,0,0,!1,s);for(const r of[-1.3,1.3])C(t,T.cyl,5397096,r,.5,1.1,.42,.55,.42),C(t,T.cone,7918847,r,.9,1.1,.24,.34,.24,0,0,0,!1,s);return t}C(t,T.box,2892326,0,.18,-.2,4.8,.36,3.2),C(t,T.box,1705990,0,1.4,-.8,2.1,2.4,1.8,0,0,0,!1);for(const s of[-1.6,1.6])C(t,T.box,3812914,s,1.6,.25,1.15,2.8,1.6),C(t,T.cone,3023912,s,3.55,.25,.85,1.3,.85);C(t,T.box,3286570,0,2.95,-.1,4.5,.55,2.4),C(t,T.roof4,4858912,0,3.75,-.1,3.8,1.2,2.2,0,Math.PI/4,0);const n={emissive:16730112,emissiveIntensity:.9};return C(t,T.box,16742432,-1.6,1.5,1.06,.22,2.3,.08,0,0,0,!1,n),C(t,T.box,16742432,1.6,1.5,1.06,.22,2.3,.08,0,0,0,!1,n),C(t,T.ico,16748584,0,2.95,1.12,.48,.48,.28,0,0,0,!1,n),t}function lm(){const i=new He,e={roughness:.12,metalness:.2};return C(i,T.cyl,9081502,0,.17,0,2.3,.34,2.3),C(i,T.cyl,4761840,0,.28,0,1.9,.24,1.9,0,0,0,!1,e),C(i,T.cyl,7765642,0,.65,0,.52,1.1,.52),C(i,T.cyl,9081502,0,1.15,0,1.05,.2,1.05),C(i,T.cone,8443135,0,1.48,0,.28,.56,.28,0,0,0,!1,e),i}function cm(){const i=new He;return C(i,T.cyl,9197618,-1,.8,0,.16,1.6,.16),C(i,T.cyl,9197618,.4,.8,0,.16,1.6,.16),C(i,T.cyl,7095332,-.3,1.58,0,.16,1.65,.16,0,0,Math.PI/2),C(i,T.cyl,13160668,-.5,1.05,0,.05,.9,.05,0,0,0,!0,{metalness:.6,roughness:.3}),C(i,T.cyl,13160668,-.1,1.05,0,.05,.9,.05,0,0,0,!0,{metalness:.6,roughness:.3}),C(i,T.box,15222856,-.3,.58,0,.52,.08,.26),C(i,T.box,3705056,1.2,.55,-.2,.5,1.1,.5),C(i,T.box,16308288,1.2,.55,.55,.44,.12,1.2,.35,0,0),i}function hm(i=15222856){const e=new He;return C(e,T.box,9197618,0,.31,0,1.6,.62,.72),C(e,T.cyl,7095332,-.72,.75,-.28,.12,1.5,.12),C(e,T.cyl,7095332,.72,.75,-.28,.12,1.5,.12),C(e,T.box,i,0,1.52,.08,1.75,.16,.96,.16,0,0),C(e,T.box,16316664,0,1.53,.08,.44,.17,.98,.16,0,0),C(e,T.sphere,16308280,-.4,.72,.05,.26,.22,.26),C(e,T.sphere,15222856,.35,.72,.05,.24,.22,.24),e}function um(){const i=new He;C(i,T.box,10250296,0,.18,0,2.8,.36,2),C(i,T.cyl,7095332,-1.2,.9,-.7,.14,1.8,.14),C(i,T.cyl,7095332,1.2,.9,-.7,.14,1.8,.14),C(i,T.box,4992024,0,1.75,-.7,2.6,.1,.1);for(const[e,t]of[[-.8,16271432],[-.25,16308288],[.25,4773992],[.8,4761848]])C(i,T.sphere,t,e,1.56,-.7,.24,.28,.24,0,0,0,!1,{emissive:t,emissiveIntensity:.75});return i}function dm(i="chicken"){const e=new He;if(e.add(er(.28)),i==="chicken")C(e,T.sphere,16316664,0,.25,0,.34,.3,.4),C(e,T.sphere,16316664,0,.48,.14,.24,.24,.24),C(e,T.sphere,15218744,0,.62,.14,.1,.1,.1,0,0,0,!1),C(e,T.cone,16298016,0,.46,.3,.1,.14,.1,Math.PI/2,0,0,!1),C(e,T.cyl,16298016,-.08,.07,0,.05,.14,.05),C(e,T.cyl,16298016,.08,.07,0,.05,.14,.05);else if(i==="pig"){C(e,T.sphere,16032948,0,.32,0,.46,.38,.62),C(e,T.sphere,16032948,0,.4,.32,.32,.3,.28),C(e,T.cyl,14973072,0,.36,.48,.16,.1,.16,Math.PI/2,0,0,!1);for(const[t,n]of[[-.13,-.18],[.13,-.18],[-.13,.18],[.13,.18]])C(e,T.cyl,14973072,t,.08,n,.1,.16,.1)}else{C(e,T.ico,16052968,0,.36,0,.54,.46,.66),C(e,T.sphere,3683384,0,.46,.34,.3,.28,.26);for(const[t,n]of[[-.14,-.2],[.14,-.2],[-.14,.2],[.14,.2]])C(e,T.cyl,3683384,t,.09,n,.1,.18,.1)}return e}function fm(){const i=new He;return C(i,T.box,9196072,0,.22,0,.72,.44,.54),C(i,T.cyl,11562036,0,.44,0,.54,.74,.54,0,0,Math.PI/2),C(i,T.box,16308288,0,.38,0,.16,.2,.6,0,0,0,!1,{metalness:.5,roughness:.28,emissive:14198816,emissiveIntensity:.25}),i}function pm(){const i=new He;return C(i,T.roof4,14712888,-.8,.58,-.4,1.5,1.15,1.5,0,Math.PI/4,0),C(i,T.cyl,6043680,.6,.07,.3,.14,.56,.14,0,0,Math.PI/2),C(i,T.cyl,6043680,.6,.07,.3,.14,.56,.14,Math.PI/2,0,0),C(i,T.cone,16742432,.6,.28,.3,.28,.42,.28,0,0,0,!1,{emissive:16730112,emissiveIntensity:.9}),C(i,T.cone,16769096,.6,.46,.3,.14,.26,.14,0,0,0,!1,{emissive:16758784,emissiveIntensity:1}),i}function mm(i=14170168){const e=new He;return C(e,T.box,8145960,0,.12,0,.95,.28,2.2),C(e,T.cone,8145960,0,.14,1.35,.92,.6,.3,Math.PI/2,0,0),C(e,T.box,16185076,0,.3,0,1.02,.1,2.1),C(e,T.box,i,0,.22,0,1.04,.08,2),C(e,T.box,16052452,0,.56,-.25,.72,.44,.82),C(e,T.box,i,0,.82,-.25,.8,.08,.9),C(e,T.cyl,6043680,0,.95,.45,.07,1.2,.07),e}const gl=4.8,gm=7.8,Bn=24,An=T.box;class _m{constructor(e,t,n){this.gameState=e,this.ui=t,this.onStartBattle=n,this.overworldData=W0(),this.uTime={value:0},this.terrainMat=J0(),this.waterMat=Q0(this.uTime),this.grassBladeMat=Ot(3839544,this.uTime,.16),this.grassTipMat=Ot(9628782,this.uTime,.18),this.oakLeaf1Mat=Ot(2980910,this.uTime,.08),this.oakLeaf2Mat=Ot(4499010,this.uTime,.1),this.oakLeaf3Mat=Ot(6734930,this.uTime,.11),this.jungleLeafMat=Ot(2254888,this.uTime,.09),this.jungleLeaf2Mat=Ot(3442742,this.uTime,.1),this.vineMat=Ot(6211656,this.uTime,.15),this.palmTopMat=Ot(4765764,this.uTime,.14),this.bambooMat=Ot(5417024,this.uTime,.14),this.bushMat=Ot(3045934,this.uTime,.07),this.shrubMat=Ot(5018680,this.uTime,.1),this.flowerMat=Ot(16777215,this.uTime,.12),this.fruitLeafMat=Ot(3839032,this.uTime,.08),this.wheatMat=Ot(15254600,this.uTime,.13),this.scene=new Gl,this.scene.background=new Fe(12117759),this.scene.fog=new Ks(12117759,38,84),this.camera=new Qt(42,1,.1,130),this.skyDome=xc(3903210,12117759,7387264),this.scene.add(this.skyDome),this.cloudGroup=new He,this.clouds=[];for(let h=0;h<14;h++){const c=vc(),d=h*19%70-35,p=h*23%70-35,o=14+h%4*1.8,f=.8+h%3*.35;c.scale.setScalar(f),c.userData={ox:d,oy:o,oz:p,speed:.45+h%4*.15},this.cloudGroup.add(c),this.clouds.push(c)}this.scene.add(this.cloudGroup);const s=new Ql(12774399,3958834,.95);this.scene.add(s);const r=new Vs(9488639,.34);r.position.set(-14,12,-16),this.scene.add(r),this.sun=new Vs(16773846,1.45),this.sun.position.set(14,26,16),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=2,this.sun.shadow.camera.far=85,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=2.5;const a=26;this.sun.shadow.camera.left=-a,this.sun.shadow.camera.right=a,this.sun.shadow.camera.top=a,this.sun.shadow.camera.bottom=-a,this.scene.add(this.sun),this.scene.add(this.sun.target),this.worldGroup=new He,this.chunkGroup=new He,this.scene.add(this.worldGroup),this.scene.add(this.chunkGroup),this.targetMarker=new He;const l={emissive:16764968,emissiveIntensity:.6};for(const[h,c]of[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]])ni(this.targetMarker,.18,.08,.18,16574536,h,.06,c,!1,l);ni(this.targetMarker,.22,.22,.22,16774296,0,.42,0,!1,l),this.targetMarker.visible=!1,this.scene.add(this.targetMarker),this.boy=j0(),this.scene.add(this.boy),this.activeChunks=new Map,this.lastChunkKey="",this.clickableObjects=[],this.monkeyMeshes=new Map,this.collectibleMeshes=new Map,this.npcEntries=[],this.isInterior=!1,this.activeInterior=null,this.activeBuildingReturn=null,this.posX=500,this.posZ=885,this.tileX=500,this.tileZ=885,this.posY=0,this.walkPhase=0,this.lastGrassTile="",this.pathQueue=[],this.pendingAction=null,this.elapsed=0,this.joy={vx:0,vz:0,mag:0},this.keys=new Set,window.addEventListener("keydown",h=>this.keys.add(h.code)),window.addEventListener("keyup",h=>this.keys.delete(h.code)),this.raycaster=new Xh,this.loadOverworld(500,885,0)}setJoystick(e,t,n){this.joy.vx=e,this.joy.vz=t,this.joy.mag=n}resize(e,t){this.camera.aspect=e/t,this.isPortrait=e<t,this.camera.fov=this.isPortrait?46:40,this.camera.updateProjectionMatrix()}getElev(e,t){return this.isInterior?0:Ft(e,t).elev}rebuildClickables(){this.clickableObjects=[],this.worldGroup.traverse(e=>{e.isMesh&&e.userData?.type&&this.clickableObjects.push(e)});for(const e of this.activeChunks.values())e.groundMesh&&this.clickableObjects.push(e.groundMesh)}buildChunk(e,t){const n=e*Bn,s=t*Bn,r=Math.min(ei,n+Bn),a=Math.min(ti,s+Bn),l=r-n,h=a-s;if(l<=0||h<=0)return null;const c=new He,d={[ne.WATER]:2917584,[ne.SAND]:15454884,[ne.GRASS]:6207568,[ne.TALL_GRASS]:4626492,[ne.PATH]:14203012,[ne.WOOD_BRIDGE]:10250296,[ne.ROCK]:7634056,[ne.LAVA]:15751200,[ne.TREE_OAK]:6207568,[ne.TREE_JUNGLE]:4890692,[ne.TREE_PINE]:6057560,[ne.PALM]:15454884,[ne.BAMBOO]:4626492,[ne.FLOWER]:6207568,[ne.BUSH]:6207568,[ne.SHRUB]:6207568,[ne.LANTERN]:7634056,[ne.SHRINE_FLOOR]:12892320,[ne.COBBLE]:10133672,[ne.TREE_FRUIT]:6207568,[ne.FENCE]:6207568,[ne.FARM_WHEAT]:6440488,[ne.FARM_BERRY]:6440488,[ne.FEST_POLE]:14203012},p=new ke(T.sharpBox,this.terrainMat,l*h);p.receiveShadow=!0,p.castShadow=!0;const o=new bt,f=new Fe,_=[],S=[],m=[],u=[],x=[],b=[],E=[],R=[],A=[],g=[],y=[],D=[],P=[],F=[],G=[],$=[],N=[],Z=[],te=[];let Y=0;for(let B=s;B<a;B++)for(let L=n;L<r;L++){const{tile:O,elev:z}=Ft(L,B),K=O===ne.WATER,Q=K?-.35:z*wt,H=-.85,ae=K?.6:Math.max(.6,Q+1.4);o.position.set(L,(K?H:Q)-ae/2,B),o.scale.set(1.01,ae,1.01),o.updateMatrix(),p.setMatrixAt(Y,o.matrix);let oe=K?1797772:d[O]??6207568;O===ne.SAND||O===ne.PALM?oe=15785140:B<756&&O===ne.ROCK?oe=5392458:B<756&&O===ne.PATH&&(oe=7233632),f.setHex(oe);const Ee=(mt(L,B)-.5)*.025;f.offsetHSL(0,0,Ee),p.setColorAt(Y,f),Y++,K?_.push([L,Q,B]):O===ne.LAVA?te.push([L,Q,B]):O===ne.TALL_GRASS?S.push([L,Q,B]):O===ne.TREE_OAK?m.push([L,Q,B]):O===ne.TREE_JUNGLE?u.push([L,Q,B]):O===ne.TREE_PINE?x.push([L,Q,B]):O===ne.PALM?b.push([L,Q,B]):O===ne.BAMBOO?E.push([L,Q,B]):O===ne.BUSH?R.push([L,Q,B]):O===ne.SHRUB?A.push([L,Q,B]):O===ne.FLOWER?g.push([L,Q,B]):O===ne.WOOD_BRIDGE?y.push([L,Q,B]):O===ne.LANTERN?D.push([L,Q,B]):O===ne.TREE_FRUIT?P.push([L,Q,B]):O===ne.FENCE?F.push([L,Q,B]):O===ne.FARM_WHEAT?G.push([L,Q,B]):O===ne.FARM_BERRY?$.push([L,Q,B]):O===ne.FEST_POLE?N.push([L,Q,B]):O===ne.ROCK&&mt(L,B)>.72&&Z.push([L,Q,B])}if(p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),p.userData={type:"groundInst",startX:n,startZ:s,cw:l},c.add(p),_.length>0){const B=new ke(An,this.waterMat,_.length);_.forEach(([L,O,z],K)=>{o.position.set(L,O-.16,z),o.scale.set(1,.32,1),o.updateMatrix(),B.setMatrixAt(K,o.matrix)}),c.add(B)}if(te.length>0){const B=new ke(An,ot(16738328,{emissive:16726016,emissiveIntensity:.9,roughness:.35}),te.length);te.forEach(([L,O,z],K)=>{o.position.set(L,O+.04,z),o.scale.set(.98,.14,.98),o.updateMatrix(),B.setMatrixAt(K,o.matrix)}),c.add(B)}if(S.length>0){const B=new ke(T.blade,this.grassBladeMat,S.length*9),L=new ke(T.blade,this.grassTipMat,S.length*9),O=[[-.32,-.32,.82],[0,-.34,.96],[.32,-.3,.8],[-.34,0,.94],[0,.02,1.06],[.34,0,.9],[-.3,.32,.82],[.02,.34,.92],[.32,.3,.86]];let z=0;for(const[K,Q,H]of S)for(const[ae,oe,Ee]of O)o.rotation.set(0,mt(K+ae,H+oe)*Math.PI,0),o.position.set(K+ae,Q+Ee*.45,H+oe),o.scale.set(.18,Ee,.18),o.updateMatrix(),B.setMatrixAt(z,o.matrix),o.position.set(K+ae,Q+Ee*.86,H+oe),o.scale.set(.1,.24,.1),o.updateMatrix(),L.setMatrixAt(z,o.matrix),z++;o.rotation.set(0,0,0),c.add(B,L)}if(m.length>0){const B=new ke(T.taperCyl,ot(7095332),m.length),L=new ke(T.ico,this.oakLeaf1Mat,m.length*2),O=new ke(T.ico,this.oakLeaf2Mat,m.length*2),z=new ke(T.ico,this.oakLeaf3Mat,m.length);B.castShadow=!0,L.castShadow=!0,O.castShadow=!0,m.forEach(([K,Q,H],ae)=>{const oe=.92+mt(K,H)*.22;o.rotation.set(0,mt(H,K)*Math.PI*2,0),o.position.set(K,Q+.55,H),o.scale.set(.32,1.1,.32),o.updateMatrix(),B.setMatrixAt(ae,o.matrix),o.position.set(K,Q+1.28,H),o.scale.set(1.18*oe,.82*oe,1.18*oe),o.updateMatrix(),L.setMatrixAt(ae*2,o.matrix),o.position.set(K+.26,Q+1.44,H-.22),o.scale.set(.84*oe,.68*oe,.84*oe),o.updateMatrix(),L.setMatrixAt(ae*2+1,o.matrix),o.position.set(K-.24,Q+1.56,H+.22),o.scale.set(.84*oe,.68*oe,.84*oe),o.updateMatrix(),O.setMatrixAt(ae*2,o.matrix),o.position.set(K+.12,Q+1.78,H+.08),o.scale.set(.72*oe,.58*oe,.72*oe),o.updateMatrix(),O.setMatrixAt(ae*2+1,o.matrix),o.position.set(K-.06,Q+1.96,H-.06),o.scale.set(.56*oe,.44*oe,.56*oe),o.updateMatrix(),z.setMatrixAt(ae,o.matrix)}),o.rotation.set(0,0,0),c.add(B,L,O,z)}if(u.length>0){const B=new ke(T.taperCyl,ot(5781536),u.length),L=new ke(T.ico,this.jungleLeafMat,u.length*2),O=new ke(T.ico,this.jungleLeaf2Mat,u.length),z=new ke(T.cyl,this.vineMat,u.length*3);B.castShadow=!0,L.castShadow=!0,u.forEach(([K,Q,H],ae)=>{o.position.set(K,Q+.92,H),o.scale.set(.46,1.84,.46),o.updateMatrix(),B.setMatrixAt(ae,o.matrix),o.position.set(K,Q+1.94,H),o.scale.set(1.68,.88,1.68),o.updateMatrix(),L.setMatrixAt(ae*2,o.matrix),o.position.set(K+.28,Q+2.26,H-.22),o.scale.set(1.16,.72,1.16),o.updateMatrix(),L.setMatrixAt(ae*2+1,o.matrix),o.position.set(K-.2,Q+2.48,H+.18),o.scale.set(.95,.62,.95),o.updateMatrix(),O.setMatrixAt(ae,o.matrix),o.position.set(K-.6,Q+1.12,H+.44),o.scale.set(.08,1.15,.08),o.updateMatrix(),z.setMatrixAt(ae*3,o.matrix),o.position.set(K+.58,Q+1.24,H-.42),o.scale.set(.08,.95,.08),o.updateMatrix(),z.setMatrixAt(ae*3+1,o.matrix),o.position.set(K+.42,Q+1.35,H+.52),o.scale.set(.07,.78,.07),o.updateMatrix(),z.setMatrixAt(ae*3+2,o.matrix)}),c.add(B,L,O,z)}if(x.length>0){const B=new ke(T.taperCyl,ot(5256224),x.length),L=new ke(T.cone,this.oakLeaf1Mat,x.length*2),O=new ke(T.cone,this.oakLeaf2Mat,x.length);B.castShadow=!0,L.castShadow=!0,x.forEach(([z,K,Q],H)=>{o.position.set(z,K+.45,Q),o.scale.set(.26,.9,.26),o.updateMatrix(),B.setMatrixAt(H,o.matrix),o.position.set(z,K+1.05,Q),o.scale.set(1.16,.82,1.16),o.updateMatrix(),L.setMatrixAt(H*2,o.matrix),o.position.set(z,K+1.54,Q),o.scale.set(.88,.74,.88),o.updateMatrix(),L.setMatrixAt(H*2+1,o.matrix),o.position.set(z,K+1.98,Q),o.scale.set(.58,.68,.58),o.updateMatrix(),O.setMatrixAt(H,o.matrix)}),c.add(B,L,O)}if(b.length>0){const B=new ke(T.cyl,ot(9200185),b.length*3),L=new ke(T.sphere,ot(5387288),b.length*2),O=new ke(T.blade,this.palmTopMat,b.length*5);B.castShadow=!0,O.castShadow=!0,b.forEach(([z,K,Q],H)=>{const ae=(mt(z,Q)-.5)*.26;o.rotation.set(0,0,-ae*.25),o.position.set(z,K+.32,Q),o.scale.set(.24,.66,.24),o.updateMatrix(),B.setMatrixAt(H*3,o.matrix),o.position.set(z+ae*.5,K+.92,Q+ae*.3),o.scale.set(.2,.66,.2),o.updateMatrix(),B.setMatrixAt(H*3+1,o.matrix);const oe=z+ae,Ee=Q+ae*.6;o.position.set(oe,K+1.5,Ee),o.scale.set(.17,.62,.17),o.updateMatrix(),B.setMatrixAt(H*3+2,o.matrix),o.rotation.set(0,0,0),o.position.set(oe-.14,K+1.72,Ee+.12),o.scale.set(.2,.2,.2),o.updateMatrix(),L.setMatrixAt(H*2,o.matrix),o.position.set(oe+.14,K+1.72,Ee-.1),o.scale.set(.2,.2,.2),o.updateMatrix(),L.setMatrixAt(H*2+1,o.matrix);for(let xe=0;xe<5;xe++){const Ie=xe/5*Math.PI*2+mt(z,Q);o.rotation.set(0,Ie,-1.22),o.position.set(oe+Math.cos(Ie)*.48,K+1.84,Ee-Math.sin(Ie)*.48),o.scale.set(.32,.96,.12),o.updateMatrix(),O.setMatrixAt(H*5+xe,o.matrix)}}),o.rotation.set(0,0,0),c.add(B,L,O)}if(E.length>0){const B=new ke(T.cyl,this.bambooMat,E.length*3);B.castShadow=!0,E.forEach(([L,O,z],K)=>{o.position.set(L-.18,O+1.15,z-.12),o.scale.set(.16,2.3,.16),o.updateMatrix(),B.setMatrixAt(K*3,o.matrix),o.position.set(L+.18,O+.95,z+.14),o.scale.set(.14,1.9,.14),o.updateMatrix(),B.setMatrixAt(K*3+1,o.matrix),o.position.set(L+.04,O+.78,z-.2),o.scale.set(.13,1.56,.13),o.updateMatrix(),B.setMatrixAt(K*3+2,o.matrix)}),c.add(B)}if(R.length>0){const B=new ke(T.ico,this.bushMat,R.length*2),L=new ke(T.sphere,ot(15222872),R.length*3);B.castShadow=!0,R.forEach(([O,z,K],Q)=>{o.position.set(O,z+.34,K),o.scale.set(.76,.64,.76),o.updateMatrix(),B.setMatrixAt(Q*2,o.matrix),o.position.set(O+.16,z+.42,K-.1),o.scale.set(.56,.52,.56),o.updateMatrix(),B.setMatrixAt(Q*2+1,o.matrix),o.position.set(O-.18,z+.44,K+.32),o.scale.set(.13,.13,.13),o.updateMatrix(),L.setMatrixAt(Q*3,o.matrix),o.position.set(O+.2,z+.34,K+.34),o.scale.set(.13,.13,.13),o.updateMatrix(),L.setMatrixAt(Q*3+1,o.matrix),o.position.set(O,z+.56,K+.2),o.scale.set(.12,.12,.12),o.updateMatrix(),L.setMatrixAt(Q*3+2,o.matrix)}),c.add(B,L)}if(A.length>0){const B=new ke(T.ico,this.shrubMat,A.length*2);A.forEach(([L,O,z],K)=>{o.position.set(L,O+.26,z),o.scale.set(.54,.46,.54),o.updateMatrix(),B.setMatrixAt(K*2,o.matrix),o.position.set(L-.12,O+.34,z+.08),o.scale.set(.38,.38,.38),o.updateMatrix(),B.setMatrixAt(K*2+1,o.matrix)}),c.add(B)}if(g.length>0){const B=new ke(T.cyl,this.oakLeaf1Mat,g.length*2),L=new ke(T.cyl,this.flowerMat,g.length*2),O=new ke(T.sphere,ot(16773240),g.length*2),z=[16738408,16769096,16750800,9490687,16775408];g.forEach(([K,Q,H],ae)=>{o.position.set(K-.2,Q+.08,H-.15),o.scale.set(.05,.16,.05),o.updateMatrix(),B.setMatrixAt(ae*2,o.matrix),o.position.set(K+.2,Q+.08,H+.18),o.scale.set(.05,.16,.05),o.updateMatrix(),B.setMatrixAt(ae*2+1,o.matrix),o.position.set(K-.2,Q+.18,H-.15),o.scale.set(.22,.06,.22),o.updateMatrix(),L.setMatrixAt(ae*2,o.matrix),f.setHex(z[Math.floor(mt(K,H)*z.length)%z.length]),L.setColorAt(ae*2,f),o.position.set(K+.2,Q+.18,H+.18),o.scale.set(.2,.06,.2),o.updateMatrix(),L.setMatrixAt(ae*2+1,o.matrix),f.setHex(z[Math.floor(mt(H+3,K+7)*z.length)%z.length]),L.setColorAt(ae*2+1,f),o.position.set(K-.2,Q+.21,H-.15),o.scale.set(.08,.06,.08),o.updateMatrix(),O.setMatrixAt(ae*2,o.matrix),o.position.set(K+.2,Q+.21,H+.18),o.scale.set(.08,.06,.08),o.updateMatrix(),O.setMatrixAt(ae*2+1,o.matrix)}),L.instanceColor&&(L.instanceColor.needsUpdate=!0),c.add(B,L,O)}if(y.length>0){const B=new ke(T.cyl,ot(7226402),y.length*2);y.forEach(([L,O,z],K)=>{o.position.set(L-.42,O+.28,z),o.scale.set(.11,.56,.11),o.updateMatrix(),B.setMatrixAt(K*2,o.matrix),o.position.set(L+.42,O+.28,z),o.scale.set(.11,.56,.11),o.updateMatrix(),B.setMatrixAt(K*2+1,o.matrix)}),c.add(B)}if(D.length>0){const B=new ke(T.cyl,ot(5782564),D.length),L=new ke(T.sphere,ot(16769126,{emissive:16754720,emissiveIntensity:.9}),D.length),O=new ke(T.cone,ot(3811356),D.length);D.forEach(([z,K,Q],H)=>{o.position.set(z,K+.55,Q),o.scale.set(.14,1.1,.14),o.updateMatrix(),B.setMatrixAt(H,o.matrix),o.position.set(z,K+1.18,Q),o.scale.set(.28,.3,.28),o.updateMatrix(),L.setMatrixAt(H,o.matrix),o.position.set(z,K+1.38,Q),o.scale.set(.38,.16,.38),o.updateMatrix(),O.setMatrixAt(H,o.matrix)}),c.add(B,L,O)}if(P.length>0){const B=new ke(T.taperCyl,ot(7095332),P.length),L=new ke(T.ico,this.fruitLeafMat,P.length*2),O=new ke(T.sphere,ot(15218744),P.length*3);B.castShadow=!0,L.castShadow=!0,P.forEach(([z,K,Q],H)=>{o.position.set(z,K+.5,Q),o.scale.set(.3,1,.3),o.updateMatrix(),B.setMatrixAt(H,o.matrix),o.position.set(z,K+1.28,Q),o.scale.set(1.18,.84,1.18),o.updateMatrix(),L.setMatrixAt(H*2,o.matrix),o.position.set(z+.14,K+1.56,Q-.12),o.scale.set(.84,.68,.84),o.updateMatrix(),L.setMatrixAt(H*2+1,o.matrix);for(const[ae,[oe,Ee,xe]]of[[-.42,1.15,.45],[.44,1.28,.38],[0,1.12,-.46]].entries())o.position.set(z+oe,K+Ee,Q+xe),o.scale.set(.2,.2,.2),o.updateMatrix(),O.setMatrixAt(H*3+ae,o.matrix)}),c.add(B,L,O)}if(Z.length>0){const B=new ke(T.rock,ot(8160400,{roughness:.92}),Z.length*2);B.castShadow=!0,B.receiveShadow=!0,Z.forEach(([L,O,z],K)=>{const Q=.55+mt(L,z)*.45;o.rotation.set(mt(L,z)*2,mt(z,L)*3,0),o.position.set(L,O+Q*.32,z),o.scale.set(Q*.9,Q*.72,Q*.85),o.updateMatrix(),B.setMatrixAt(K*2,o.matrix),o.position.set(L+.26,O+Q*.18,z+.2),o.scale.set(Q*.52,Q*.42,Q*.48),o.updateMatrix(),B.setMatrixAt(K*2+1,o.matrix)}),o.rotation.set(0,0,0),c.add(B)}if(F.length>0){const B=new ke(An,ot(8145960),F.length),L=new ke(An,ot(10250296),F.length*2);B.castShadow=!0,F.forEach(([O,z,K],Q)=>{o.position.set(O,z+.36,K),o.scale.set(.18,.72,.18),o.updateMatrix(),B.setMatrixAt(Q,o.matrix),o.position.set(O,z+.48,K),o.scale.set(1,.12,.1),o.updateMatrix(),L.setMatrixAt(Q*2,o.matrix),o.position.set(O,z+.24,K),o.scale.set(.1,.12,1),o.updateMatrix(),L.setMatrixAt(Q*2+1,o.matrix)}),c.add(B,L)}if(G.length>0){const B=new ke(An,this.wheatMat,G.length*4);G.forEach(([L,O,z],K)=>{for(const[Q,[H,ae]]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]].entries())o.position.set(L+H,O+.34,z+ae),o.scale.set(.16,.68,.16),o.updateMatrix(),B.setMatrixAt(K*4+Q,o.matrix)}),c.add(B)}if($.length>0){const B=new ke(An,ot(3836984),$.length*2),L=new ke(An,ot(14170200),$.length*2);$.forEach(([O,z,K],Q)=>{o.position.set(O-.2,z+.24,K),o.scale.set(.36,.48,.4),o.updateMatrix(),B.setMatrixAt(Q*2,o.matrix),o.position.set(O+.2,z+.24,K),o.scale.set(.36,.48,.4),o.updateMatrix(),B.setMatrixAt(Q*2+1,o.matrix),o.position.set(O-.2,z+.36,K+.2),o.scale.set(.14,.14,.1),o.updateMatrix(),L.setMatrixAt(Q*2,o.matrix),o.position.set(O+.2,z+.32,K+.2),o.scale.set(.14,.14,.1),o.updateMatrix(),L.setMatrixAt(Q*2+1,o.matrix)}),c.add(B,L)}if(N.length>0){const B=new ke(An,ot(7095332),N.length),L=new ke(An,ot(16273488),N.length);N.forEach(([O,z,K],Q)=>{o.position.set(O,z+.9,K),o.scale.set(.16,1.8,.16),o.updateMatrix(),B.setMatrixAt(Q,o.matrix),o.position.set(O,z+1.85,K),o.scale.set(.36,.36,.36),o.updateMatrix(),L.setMatrixAt(Q,o.matrix)}),c.add(B,L)}return this.chunkGroup.add(c),{group:c,groundMesh:p}}updateChunks(){if(this.isInterior)return;const e=Math.floor(this.tileX/Bn),t=Math.floor(this.tileZ/Bn),n=`${e},${t}`;if(n===this.lastChunkKey)return;this.lastChunkKey=n;const s=new Set;for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const l=e+a,h=t+r;l>=0&&h>=0&&l*Bn<ei&&h*Bn<ti&&s.add(`${l},${h}`)}for(const[r,a]of this.activeChunks.entries())s.has(r)||(this.chunkGroup.remove(a.group),this.activeChunks.delete(r));for(const r of s)if(!this.activeChunks.has(r)){const[a,l]=r.split(",").map(Number),h=this.buildChunk(a,l);h&&this.activeChunks.set(r,h)}this.rebuildClickables()}loadOverworld(e,t,n=0){this.isInterior=!1,this.activeInterior=null,this.worldGroup.clear(),this.chunkGroup.clear(),this.activeChunks.clear(),this.lastChunkKey="",this.monkeyMeshes.clear(),this.collectibleMeshes.clear(),this.npcEntries=[],this.animalEntries=[],this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1,this.skyDome.visible=!0,this.cloudGroup.visible=!0,this.scene.background=new Fe(12117759),this.scene.fog.color.setHex(12117759);const{buildings:s,portals:r,npcs:a,monkeys:l,collectibles:h,props:c,animals:d}=this.overworldData;for(const o of c){const f=Ft(o.x,o.z).elev*wt;let _;o.kind==="fountain"?_=lm():o.kind==="playground"?_=cm():o.kind==="market"?_=hm(o.color):o.kind==="camp"?_=pm():o.kind==="lighthouse"?_=sm():_=um(),_.position.set(o.x,f,o.z),this.worldGroup.add(_)}this.boats=[];for(const[o,f,_,S]of[[506,905,.4,14170168],[492,906,-.35,2913480],[444,850,.6,14170168],[454,852,-.5,15243304]]){const m=mm(S);m.position.set(o,-.25,f),m.rotation.y=_,this.worldGroup.add(m),this.boats.push({group:m,baseY:-.25,phase:o*.7})}this.volcanoSmoke=[];const p=ot(13156548,{transparent:!0,opacity:.45,roughness:1});for(let o=0;o<6;o++){const f=new Ht(T.ico,p);f.scale.setScalar(1.3+o%3*.45),this.worldGroup.add(f),this.volcanoSmoke.push({mesh:f,offset:o/6,ox:o%2===0?-.6:.6})}this.gameState.openedChests??=new Set;for(const o of this.overworldData.chests??[]){if(this.gameState.openedChests.has(o.id))continue;const f=Ft(o.x,o.z).elev*wt,_=fm();_.position.set(o.x,f,o.z),_.traverse(S=>{S.isMesh&&(S.userData={type:"collectible",item:{id:o.id,kind:"chest",x:o.x,z:o.z,dialog:["Du öffnest eine Schatzkiste! +2 Gold-Bananen & +3 Kong-Bälle!"]}})}),this.worldGroup.add(_),this.collectibleMeshes.set(o.id,{group:_,baseY:f,kind:"chest"})}for(const o of d){const f=Ft(o.x,o.z).elev*wt,_=dm(o.kind);_.position.set(o.x,f,o.z),this.worldGroup.add(_),this.animalEntries.push({group:_,homeX:o.x,homeZ:o.z,curX:o.x,curZ:o.z,targetX:o.x,targetZ:o.z,baseY:f,timer:1+Math.random()*2.5})}for(const o of s){const f=Ft(o.doorX,o.doorZ+1).elev*wt,_=im(o,f);_.traverse(S=>{S.isMesh&&(S.userData={type:"building",building:o})}),this.worldGroup.add(_)}for(const o of r){const f=Ft(o.x,o.z).elev*wt,_=om(o);_.position.set(o.x,f,o.z),_.traverse(S=>{S.isMesh&&(S.userData={type:"portal",portal:o})}),this.worldGroup.add(_)}for(const o of a){const f=Ft(o.x,o.z).elev*wt,_=ml(o.style);_.position.set(o.x,f,o.z),_.traverse(S=>{S.isMesh&&(S.userData={type:"npc",npc:o})}),this.worldGroup.add(_),this.npcEntries.push({data:o,group:_,homeX:o.x,homeZ:o.z,curX:o.x,curZ:o.z,targetX:o.x,targetZ:o.z,baseY:f,timer:1+Math.random()*2.5})}for(const o of l){if(this.gameState.tamedMapMonkeys.has(o.id))continue;const f=Ft(o.x,o.z).elev*wt,_=qi(o.texture);_.position.set(o.x,f,o.z),_.traverse(S=>{S.isMesh&&(S.userData={type:"monkey",monkey:o})}),this.worldGroup.add(_),this.monkeyMeshes.set(o.id,{group:_,baseY:f})}for(const o of h){if(o.kind==="fiber"&&this.gameState.fibers.has(o.id)||o.kind==="tablet"&&this.gameState.tablets.has(o.id))continue;const f=Ft(o.x,o.z).elev*wt,_=o.kind==="fiber"?rm():am();_.position.set(o.x,f,o.z),_.traverse(S=>{S.isMesh&&(S.userData={type:"collectible",item:o})}),this.worldGroup.add(_),this.collectibleMeshes.set(o.id,{group:_,baseY:f,kind:o.kind})}this.posX=e,this.posZ=t,this.tileX=e,this.tileZ=t,this.posY=Ft(e,t).elev*wt,this.boy.position.set(this.posX,this.posY,this.posZ),this.boy.rotation.y=n,this.updateChunks(),this.snapCamera(),this.updateRegionHud()}loadInterior(e,t){this.isInterior=!0,this.activeInterior=e,this.activeBuildingReturn=t,this.npcEntries=[],this.worldGroup.clear(),this.chunkGroup.clear(),this.activeChunks.clear(),this.lastChunkKey="",this.monkeyMeshes.clear(),this.collectibleMeshes.clear(),this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1,this.skyDome.visible=!1,this.cloudGroup.visible=!1;const n=e.themeBg??1580072;this.scene.background=new Fe(n),this.scene.fog.color.setHex(n);const s=e.rows.map(r=>r.split("").map(a=>rn[a]??0));this.interiorGrid=s;for(let r=0;r<e.height;r++)for(let a=0;a<e.width;a++){const l=s[r][a],h=l===rn["#"],c=l===rn["~"],d=h?e.wallColor??8951984:c?e.id==="gluttempel"?15751200:2917584:l===rn.E?15224896:e.floorColor??14461028,p=h?2.2:c?.35:.6,o=h?.8:c?-.38:-.3,f=ni(this.worldGroup,1,p,1,d,a,o,r);if(f.userData={type:"tile",tx:a,tz:r},l===rn.B){const _=nm();_.position.set(a,0,r),this.worldGroup.add(_)}}for(const r of e.monkeys){if(this.gameState.tamedMapMonkeys.has(r.id)||r.bossId&&this.gameState.defeatedBosses.has(r.bossId))continue;const a=r.isNpc?ml(r.npcStyle):qi(r.texture);a.position.set(r.x,0,r.y),a.traverse(l=>{l.isMesh&&(l.userData={type:"monkey",monkey:{...r,z:r.y}})}),this.worldGroup.add(a),this.monkeyMeshes.set(r.id,{group:a,baseY:0})}this.posX=e.spawnX,this.posZ=e.spawnY,this.tileX=e.spawnX,this.tileZ=e.spawnY,this.posY=0,this.boy.position.set(this.posX,0,this.posZ),this.boy.rotation.y=Math.PI,this.rebuildClickables(),this.snapCamera(),e.name&&this.ui.refreshHud(e.name)}refreshMapMonkeys(){for(const[e,t]of this.monkeyMeshes.entries())this.gameState.tamedMapMonkeys.has(e)&&(t.group.visible=!1)}updateRegionHud(){this.isInterior||this.ui.refreshHud(`${K0(this.tileX,this.tileZ)} (${this.tileX},${this.tileZ})`)}snapCamera(){const e=this.isPortrait?8.2:6.6,t=this.isPortrait?11.8:10.6;this.camera.position.set(this.boy.position.x,this.boy.position.y+e,this.boy.position.z+t),this.camera.lookAt(this.boy.position.x,this.boy.position.y+1.15,this.boy.position.z)}canStepTo(e,t,n,s){if(this.isInterior)return!(e<0||e>=this.activeInterior.width||t<0||t>=this.activeInterior.height||fl.has(this.interiorGrid[t][e])||this.activeInterior.monkeys.some(l=>l.x===e&&l.y===t));if(e<0||e>=ei||t<0||t>=ti)return!1;const r=Ft(e,t),a=Ft(n,s);return!(dl.has(r.tile)||Ta(e,t)||Math.abs(r.elev-a.elev)>1||this.overworldData.monkeys.some(l=>l.x===e&&l.z===t&&!this.gameState.tamedMapMonkeys.has(l.id))||this.npcEntries.some(l=>Math.round(l.curX)===e&&Math.round(l.curZ)===t)||this.animalEntries?.some(l=>Math.round(l.curX)===e&&Math.round(l.curZ)===t))}handleTap(e,t,n,s){if(this.ui.isModalOpen())return;const r=new Ve(e/n*2-1,-(t/s)*2+1);this.raycaster.setFromCamera(r,this.camera);const a=this.raycaster.intersectObjects(this.clickableObjects,!1);if(a.length===0)return;const l=a[0],h=l.object.userData,c=this.isInterior?0:Math.max(0,this.tileX-24),d=this.isInterior?0:Math.max(0,this.tileZ-24),p=this.isInterior?this.activeInterior.width:Math.min(49,ei-c),o=this.isInterior?this.activeInterior.height:Math.min(49,ti-d),f=(u,x)=>{const b=u+c,E=x+d;return b<0||b>=ei||E<0||E>=ti?!1:this.isInterior?!fl.has(this.interiorGrid[E][b]):!dl.has(Ft(b,E).tile)&&!Ta(b,E)},_=(u,x,b=!1)=>{const E=this.tileX-c,R=this.tileZ-d,A=u-c,g=x-d;if(A<0||A>=p||g<0||g>=o)return null;const y=b?$0(p,o,f,E,R,A,g):_c(p,o,f,E,R,A,g);return y?y.map(D=>({x:D.x+c,y:D.y+d})):null};if(h.type==="monkey"){const u=h.monkey,x=u.z??u.y,b=_(u.x,x,!0);b!==null&&(this.pathQueue=b,this.pendingAction={type:"monkey",monkey:{...u,z:x}},this.targetMarker.position.set(u.x,this.getElev(u.x,x)*wt,x),this.targetMarker.visible=!0,b.length===0&&this.completePendingAction());return}if(h.type==="npc"){const u=h.npc,x=_(u.x,u.z,!0);x!==null&&(this.pathQueue=x,this.pendingAction={type:"npc",npc:u},this.targetMarker.position.set(u.x,this.getElev(u.x,u.z)*wt,u.z),this.targetMarker.visible=!0,x.length===0&&this.completePendingAction());return}if(h.type==="portal"){const u=h.portal,x=_(u.x,u.z,!1);x!==null&&(this.pathQueue=x,this.pendingAction={type:"portal",portal:u},this.targetMarker.position.set(u.x,this.getElev(u.x,u.z)*wt,u.z),this.targetMarker.visible=!0,x.length===0&&this.completePendingAction());return}if(h.type==="collectible"){const u=h.item,x=_(u.x,u.z,!1);x!==null&&(this.pathQueue=x,this.pendingAction={type:"collectible",item:u},this.targetMarker.position.set(u.x,this.getElev(u.x,u.z)*wt,u.z),this.targetMarker.visible=!0,x.length===0&&this.completePendingAction());return}if(h.type==="building"){const u=h.building,x=_(u.doorX,u.doorZ,!1);x!==null&&(this.pathQueue=x,this.pendingAction={type:"enter",building:u},this.targetMarker.position.set(u.doorX,this.getElev(u.doorX,u.doorZ)*wt,u.doorZ),this.targetMarker.visible=!0,x.length===0&&this.completePendingAction());return}let S=h.tx,m=h.tz;if(h.type==="groundInst"&&l.instanceId!==void 0&&(S=h.startX+l.instanceId%h.cw,m=h.startZ+Math.floor(l.instanceId/h.cw)),S!==void 0&&m!==void 0){const u=_(S,m,!1);u&&u.length>0&&(this.pathQueue=u,this.pendingAction=null,this.targetMarker.position.set(S,this.getElev(S,m)*wt,m),this.targetMarker.visible=!0)}}completePendingAction(){if(this.targetMarker.visible=!1,!this.pendingAction)return;const e=this.pendingAction;if(this.pendingAction=null,e.type==="npc"){const t=e.npc;this.boy.rotation.y=Math.atan2(t.x-this.posX,t.z-this.posZ),this.gameState.talkedNpcs.add(t.id),t.heals&&(Xs(this.gameState.team),this.gameState.bananas<6&&(this.gameState.bananas=8),this.gameState.kongballs<6&&(this.gameState.kongballs=12),this.updateRegionHud()),this.ui.checkQuests(),this.ui.showDialog(t.dialog)}else if(e.type==="portal"){const t=pl[e.portal.id];t&&this.loadInterior(t,e.portal)}else if(e.type==="monkey"){const t=e.monkey;this.boy.rotation.y=Math.atan2(t.x-this.posX,t.z-this.posZ),t.wild?this.onStartBattle(t.speciesId,t.level,t.id,t.bossId??null):(t.heals&&(Xs(this.gameState.team),this.gameState.bananas<6&&(this.gameState.bananas=8),this.gameState.kongballs<6&&(this.gameState.kongballs=12),this.updateRegionHud()),this.ui.showDialog(t.dialog))}else if(e.type==="collectible")this.collectItem(e.item);else if(e.type==="enter"){const t=Cs[e.building.id]??Cs.house;t&&this.loadInterior(t,e.building)}}collectItem(e){if(e.kind==="chest"){if(this.gameState.openedChests??=new Set,this.gameState.openedChests.has(e.id))return;this.gameState.openedChests.add(e.id),this.gameState.bananas+=2,this.gameState.kongballs+=3}else if(e.kind==="fiber"){if(this.gameState.fibers.has(e.id))return;this.gameState.fibers.add(e.id)}else{if(this.gameState.tablets.has(e.id))return;this.gameState.tablets.add(e.id)}const t=this.collectibleMeshes.get(e.id);t&&(t.group.visible=!1),this.updateRegionHud(),this.ui.checkQuests(),this.ui.showDialog(e.dialog)}checkStepTriggers(e,t){if(this.isInterior)return this.activeInterior.exits.find(h=>h.x===e&&h.y===t)&&this.activeBuildingReturn?(this.loadOverworld(this.activeBuildingReturn.exitSpawnX,this.activeBuildingReturn.exitSpawnZ,0),!0):!1;const n=this.overworldData.portals.find(l=>l.x===e&&l.z===t);if(n){const l=pl[n.id];if(l)return this.loadInterior(l,n),!0}const s=this.overworldData.buildings.find(l=>l.doorX===e&&l.doorZ===t);if(s){const l=Cs[s.id]??Cs.house;if(l)return this.loadInterior(l,s),!0}const r=this.overworldData.collectibles.find(l=>l.x===e&&l.z===t&&!(l.kind==="fiber"?this.gameState.fibers.has(l.id):this.gameState.tablets.has(l.id)));if(r)return this.collectItem(r),!0;const a=`${e},${t}`;if(Ft(e,t).tile===ne.TALL_GRASS&&this.lastGrassTile!==a&&(this.lastGrassTile=a,Math.random()<.16)){const l=t<240?"glutmakak":t<500?"nebelkapuziner":Math.random()<.65?"bambusbueffel":"welli",h=t<240?7:t<500?5:4;return this.joy.mag=0,this.onStartBattle(l,h,null,null),!0}return!1}getKeyboardVector(){let e=0,t=0;(this.keys.has("ArrowLeft")||this.keys.has("KeyA"))&&(e-=1),(this.keys.has("ArrowRight")||this.keys.has("KeyD"))&&(e+=1),(this.keys.has("ArrowUp")||this.keys.has("KeyW"))&&(t-=1),(this.keys.has("ArrowDown")||this.keys.has("KeyS"))&&(t+=1);const n=Math.hypot(e,t);if(n===0)return null;const s=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");return{vx:e/n,vz:t/n,mag:s?1:.6}}update(e){this.elapsed+=e,this.uTime.value=this.elapsed;const t=this.waterMat.userData.waterTex;t&&(t.offset.x=this.elapsed*.08%1,t.offset.y=this.elapsed*.05%1);for(const[l,h]of this.monkeyMeshes.entries())h.group.visible&&(h.group.position.y=h.baseY+Math.sin(this.elapsed*3.2+l.length)*.06);for(const[l,h]of this.collectibleMeshes.entries())h.group.visible&&h.kind==="fiber"&&(h.group.rotation.y+=e*1.6,h.group.position.y=h.baseY+Math.sin(this.elapsed*2.8+l.length)*.08);for(const l of this.npcEntries){if(!l.data.wander)continue;if(l.timer-=e,l.timer<=0){l.timer=2.2+Math.random()*2.4;const p=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],[o,f]=p[Math.floor(Math.random()*p.length)],_=l.homeX+o,S=l.homeZ+f;this.canStepTo(_,S,l.curX,l.curZ)&&(l.targetX=_,l.targetZ=S,l.data.x=_,l.data.z=S)}const h=l.targetX-l.curX,c=l.targetZ-l.curZ,d=Math.hypot(h,c);if(d>.02){const p=Math.min(d,e*1.5);l.curX+=h/d*p,l.curZ+=c/d*p,l.group.position.set(l.curX,l.baseY,l.curZ),l.group.rotation.y=Math.atan2(h,c);const o=Math.sin(this.elapsed*10)*.4;l.group.userData.leftLeg.rotation.x=o,l.group.userData.rightLeg.rotation.x=-o}else l.group.userData.leftLeg.rotation.x*=.7,l.group.userData.rightLeg.rotation.x*=.7}if(this.animalEntries)for(const l of this.animalEntries){if(l.timer-=e,l.timer<=0){l.timer=1.8+Math.random()*2.8;const p=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],[o,f]=p[Math.floor(Math.random()*p.length)],_=l.homeX+o,S=l.homeZ+f;this.canStepTo(_,S,l.curX,l.curZ)&&(l.targetX=_,l.targetZ=S)}const h=l.targetX-l.curX,c=l.targetZ-l.curZ,d=Math.hypot(h,c);if(d>.02){const p=Math.min(d,e*1.2);l.curX+=h/d*p,l.curZ+=c/d*p,l.group.position.set(l.curX,l.baseY+Math.abs(Math.sin(this.elapsed*9))*.05,l.curZ),l.group.rotation.y=Math.atan2(h,c)}}let n=!1;if(!this.ui.isModalOpen()){const l=this.getKeyboardVector(),h=this.joy.mag>.08?this.joy:l;if(h){(this.pathQueue.length>0||this.pendingAction)&&(this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1);const c=h.mag>.65?gm:gl,d=this.posX+h.vx*c*e,p=this.posZ+h.vz*c*e,o=Math.round(this.posX),f=Math.round(this.posZ),_=Math.round(d);(_===o||this.canStepTo(_,f,o,f))&&(this.posX=d);const S=Math.round(this.posX),m=Math.round(p);(m===f||this.canStepTo(S,m,S,f))&&(this.posZ=p),this.boy.rotation.y=Math.atan2(h.vx,h.vz),n=!0;const u=Math.round(this.posX),x=Math.round(this.posZ);(u!==this.tileX||x!==this.tileZ)&&(this.tileX=u,this.tileZ=x,this.updateChunks(),this.updateRegionHud(),this.checkStepTriggers(u,x))}else if(this.pathQueue.length>0){const c=this.pathQueue[0],d=c.x-this.posX,p=c.y-this.posZ,o=Math.hypot(d,p);if(o<.08)this.posX=c.x,this.posZ=c.y,this.tileX=c.x,this.tileZ=c.y,this.pathQueue.shift(),this.updateChunks(),this.updateRegionHud(),this.checkStepTriggers(this.tileX,this.tileZ)||(this.pathQueue.length===0&&this.pendingAction?this.completePendingAction():this.pathQueue.length===0&&(this.targetMarker.visible=!1));else{const f=Math.min(o,gl*e);this.posX+=d/o*f,this.posZ+=p/o*f,this.boy.rotation.y=Math.atan2(d,p),n=!0}}}const s=this.getElev(Math.round(this.posX),Math.round(this.posZ))*wt;if(this.posY+=(s-this.posY)*Math.min(1,e*14),this.boy.position.set(this.posX,this.posY,this.posZ),n){this.walkPhase+=e*15;const l=Math.sin(this.walkPhase)*.55;this.boy.userData.leftLeg.rotation.x=l,this.boy.userData.rightLeg.rotation.x=-l,this.boy.userData.leftArm.rotation.x=-l*.7,this.boy.userData.rightArm.rotation.x=l*.7}else this.boy.userData.leftLeg.rotation.x*=.75,this.boy.userData.rightLeg.rotation.x*=.75,this.boy.userData.leftArm.rotation.x*=.75,this.boy.userData.rightArm.rotation.x*=.75;const r=this.isPortrait?8.2:6.6,a=this.isPortrait?11.8:10.6;if(this.camera.position.x+=(this.boy.position.x-this.camera.position.x)*.14,this.camera.position.y+=(this.boy.position.y+r-this.camera.position.y)*.14,this.camera.position.z+=(this.boy.position.z+a-this.camera.position.z)*.14,this.camera.lookAt(this.boy.position.x,this.boy.position.y+1.15,this.boy.position.z),this.sun.position.set(this.boy.position.x+12,this.boy.position.y+22,this.boy.position.z+14),this.sun.target.position.copy(this.boy.position),this.skyDome.visible){this.skyDome.position.copy(this.boy.position),this.cloudGroup.position.set(this.boy.position.x,0,this.boy.position.z);for(const l of this.clouds){const h=l.userData,c=((h.ox+this.elapsed*h.speed)%70+70)%70-35;l.position.set(c,h.oy,h.oz)}}if(this.targetMarker.visible){this.targetMarker.rotation.y=this.elapsed*2.4;const l=.92+Math.sin(this.elapsed*6)*.08;this.targetMarker.scale.set(l,1,l)}if(!this.isInterior&&this.boats)for(const l of this.boats)l.group.position.y=l.baseY+Math.sin(this.elapsed*2.1+l.phase)*.05,l.group.rotation.z=Math.sin(this.elapsed*1.6+l.phase)*.04;if(!this.isInterior&&this.volcanoSmoke)for(const l of this.volcanoSmoke){const h=(this.elapsed*.18+l.offset)%1;l.mesh.position.set(500+l.ox+Math.sin(this.elapsed*.8+l.offset*6)*.6,6.8+h*6.5,727+Math.cos(this.elapsed*.6+l.offset*6)*.5);const c=1.1+h*1.9;l.mesh.scale.setScalar(c)}}}class xm{constructor(e,t,n){this.gameState=e,this.ui=t,this.onComplete=n,this.active=!1,this.busy=!1,this.mode="main",this.tameBonus=0,this.elapsed=0,this.scene=new Gl,this.scene.background=new Fe(12117759),this.scene.fog=new Ks(12117759,18,42),this.camera=new Qt(42,1,.1,120),this.camera.position.set(-2.4,3.2,6.2),this.camera.lookAt(.2,.8,-.4),this.skyDome=xc(3903210,12117759,7387264),this.scene.add(this.skyDome),this.clouds=[];for(let l=0;l<6;l++){const h=vc();h.scale.setScalar(.8+l%3*.25),h.position.set(-14+l*5.5,6.5+l%3*1.4,-14-l%2*4),h.userData={speed:.35+l%3*.12},this.scene.add(h),this.clouds.push(h)}const s=new Ql(12774399,3958834,.95);this.scene.add(s);const r=new Vs(9488639,.36);r.position.set(-6,5,-6),this.scene.add(r);const a=new Vs(16773846,1.45);a.position.set(6,11,7),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=1,a.shadow.camera.far=32,a.shadow.camera.left=-8,a.shadow.camera.right=8,a.shadow.camera.top=8,a.shadow.camera.bottom=-8,a.shadow.bias=-5e-4,a.shadow.normalBias=.025,a.shadow.radius=2.5,this.scene.add(a),this.buildArena(),this.stageGroup=new He,this.scene.add(this.stageGroup),this.animQueue=[]}buildArena(){ni(this.scene,28,.8,28,5812300,0,-.62,0,!1),C(this.scene,T.cyl,14203012,0,-.18,0,15,.22,15,0,0,0,!1),C(this.scene,T.cyl,6470740,0,-.14,0,12.2,.24,12.2,0,0,0,!1);for(const[n,s]of[[-1.6,1.3],[1.7,-1.6]])C(this.scene,T.cyl,8160400,n,-.08,s,3.2,.22,3.2),C(this.scene,T.cyl,7787104,n,.01,s,2.85,.2,2.85);const e=[[-5.2,-4.6,1.15],[-2.4,-5.8,1.25],[.8,-6.2,1.05],[4.8,-5,1.2],[6,-1.8,1.1],[-5.8,-.6,1.1],[5.4,2.2,1]];for(const[n,s,r]of e){const a=em();a.position.set(n,-.2,s),a.scale.setScalar(r),this.scene.add(a)}const t=[[-3.8,-3.8,.9],[3.8,-3.5,.8],[4.2,.6,.7],[-4.2,2.2,.85]];for(const[n,s,r]of t)C(this.scene,T.rock,7634056,n,.2*r,s,1*r,.75*r,.95*r,.3,.8,0),C(this.scene,T.rock,9081502,n+.3*r,.12*r,s+.22*r,.6*r,.48*r,.58*r,.5,1.4,.2);for(const[n,s]of[[-3.4,.4],[.2,-3.2],[3.1,-.4],[-.4,3.2]]){const r=tm();r.position.set(n,-.02,s),this.scene.add(r)}}resize(e,t){this.camera.aspect=e/t,e<t?(this.camera.fov=48,this.camera.position.set(-1.6,3.6,7.6),this.camera.lookAt(.1,.5,-.3)):(this.camera.fov=40,this.camera.position.set(-2.4,3,6.2),this.camera.lookAt(.2,.75,-.3)),this.camera.updateProjectionMatrix()}start(e,t,n=null,s=null){this.enemy=dc(e,t),this.mapMonkeyId=n,this.bossId=s,this.tameBonus=0,this.busy=!1,this.mode="main",this.animQueue=[],this.active=!0,this.activeIdx=this.gameState.team.findIndex(a=>a.hp>0),this.activeIdx===-1&&(Xs(this.gameState.team),this.activeIdx=0),this.stageGroup.clear();const r=this.getActiveMon();this.playerMesh=qi(r.texture),this.playerMesh.position.set(-1.6,.08,1.3),this.playerMesh.rotation.y=Math.PI*.78,this.playerMesh.scale.setScalar(1.15),this.stageGroup.add(this.playerMesh),this.enemyMesh=qi(this.enemy.texture),this.enemyMesh.position.set(1.7,.08,-1.6),this.enemyMesh.rotation.y=-Math.PI*.22,this.enemyMesh.scale.setScalar(1.2),this.stageGroup.add(this.enemyMesh),this.ui.showBattleHud(!0),this.syncUI(`Ein wildes ${this.enemy.name} erscheint!`),this.renderMenu()}getActiveMon(){return this.gameState.team[this.activeIdx]}computeCatchChance(){const t=1-this.enemy.hp/this.enemy.maxHp*.68,n=this.enemy.catchRate*t+this.tameBonus/100;return Math.min(.95,Math.max(.15,n))}syncUI(e){const t=Math.round(this.computeCatchChance()*100);this.ui.updateBattleStatus(this.enemy,this.getActiveMon(),t,e)}renderMenu(){if(this.mode==="main")this.ui.setBattleButtons([{label:"ANGRIFF",cls:"btn-atk",disabled:this.busy,onClick:()=>{this.mode="moves",this.renderMenu()}},{label:`FÜTTERN (${this.gameState.bananas})`,cls:"btn-feed",disabled:this.busy,onClick:()=>this.doFeed()},{label:`ZÄHMEN (${this.gameState.kongballs})`,cls:"btn-tame",disabled:this.busy,onClick:()=>this.doTame()},{label:"FLUCHT",cls:"btn-run",disabled:this.busy,onClick:()=>this.finish(!1)}]);else{const t=this.getActiveMon().moves.slice(0,3).map(n=>({label:n.name,cls:"btn-atk",disabled:this.busy,onClick:()=>this.doAttack(n)}));t.push({label:"ZURÜCK",cls:"btn-run",disabled:this.busy,onClick:()=>{this.mode="main",this.renderMenu()}}),this.ui.setBattleButtons(t)}}doAttack(e){this.busy=!0,this.mode="main",this.renderMenu();const t=this.getActiveMon(),n=Math.max(2,Math.round((e.power+t.atk*.6)*(.85+Math.random()*.3)));this.syncUI(`${t.name} setzt ${e.name} ein!`),this.playLunge(this.playerMesh,.7,-.7,()=>{this.enemy.hp=Math.max(0,this.enemy.hp-n),e.calmBonus&&(this.tameBonus=Math.min(60,this.tameBonus+e.calmBonus)),this.syncUI(),this.playBlink(this.enemyMesh,()=>{this.enemy.hp<=0?(this.grantXp(25),this.mapMonkeyId&&this.gameState.tamedMapMonkeys.add(this.mapMonkeyId),this.bossId&&this.gameState.defeatedBosses.add(this.bossId),this.syncUI(`${this.enemy.name} besiegt! ${t.name} erhält 25 EP.`),setTimeout(()=>this.finish(!1),1100)):setTimeout(()=>this.enemyTurn(),300)})})}doFeed(){if(this.gameState.bananas<=0){this.syncUI("Keine Bananen mehr übrig!");return}this.busy=!0,this.gameState.bananas-=1,this.tameBonus=Math.min(60,this.tameBonus+25),this.renderMenu(),this.syncUI(`Du wirfst eine Gold-Banane! ${this.enemy.name} wird zutraulicher.`);const e=new He;ni(e,.32,.16,.16,16308280,0,0,0),e.position.set(-1.3,.7,1),this.stageGroup.add(e),this.tweenObj(e.position,{x:1.7,y:.9,z:-1.6},.35,()=>{this.stageGroup.remove(e),this.syncUI(),Math.random()<.5?(this.syncUI(`${this.enemy.name} knabbert zufrieden an der Banane!`),this.busy=!1,this.renderMenu()):setTimeout(()=>this.enemyTurn(),350)})}doTame(){if(this.gameState.kongballs<=0){this.syncUI("Keine Kong-Bälle mehr übrig!");return}this.busy=!0,this.gameState.kongballs-=1,this.renderMenu(),this.syncUI(`Du wirfst einen Kong-Ball auf ${this.enemy.name}!`);const e=new He;ni(e,.38,.2,.38,14696512,0,.1,0),ni(e,.38,.18,.38,16316664,0,-.09,0),e.position.set(-1.3,.8,1),this.stageGroup.add(e),this.tweenObj(e.position,{x:1.7,y:.35,z:-1.6},.38,()=>{this.enemyMesh.visible=!1;const t=Math.random()<this.computeCatchChance();this.playWobble(e,t?3:2,()=>{t?(this.syncUI(`Hurra! ${this.enemy.name} wurde gezähmt und ist in deinem Team!`),this.gameState.team.push(this.enemy),this.mapMonkeyId&&this.gameState.tamedMapMonkeys.add(this.mapMonkeyId),this.bossId&&this.gameState.defeatedBosses.add(this.bossId),this.grantXp(20),setTimeout(()=>this.finish(!0),1200)):(this.stageGroup.remove(e),this.enemyMesh.visible=!0,this.syncUI(`Oh nein! ${this.enemy.name} hat sich befreit! Schwäche oder füttere es.`),setTimeout(()=>this.enemyTurn(),550))})})}enemyTurn(){const e=this.getActiveMon(),t=Math.max(2,Math.round(this.enemy.atk*(.75+Math.random()*.4)));this.syncUI(`Wildes ${this.enemy.name} greift an!`),this.playLunge(this.enemyMesh,-.7,.7,()=>{e.hp=Math.max(0,e.hp-t),this.syncUI(),this.playBlink(this.playerMesh,()=>{if(e.hp<=0){const n=this.gameState.team.findIndex(s=>s.hp>0);if(n!==-1){this.activeIdx=n;const s=this.getActiveMon();this.stageGroup.remove(this.playerMesh),this.playerMesh=qi(s.texture),this.playerMesh.position.set(-1.6,.08,1.3),this.playerMesh.rotation.y=Math.PI*.78,this.playerMesh.scale.setScalar(1.15),this.stageGroup.add(this.playerMesh),this.syncUI(`${e.name} ist erschöpft! Los, ${s.name}!`),this.busy=!1,this.renderMenu()}else this.syncUI("Alle Kongmon sind erschöpft! Zurück ins Dorf..."),Xs(this.gameState.team),setTimeout(()=>this.finish(!1),1100)}else this.busy=!1,this.renderMenu()})})}grantXp(e){const t=this.getActiveMon();for(t.xp+=e;t.xp>=t.nextXp;)t.xp-=t.nextXp,t.level+=1,t.nextXp=t.level*20,t.maxHp+=4,t.hp=t.maxHp,t.atk+=2;this.syncUI()}finish(e){this.active=!1,this.ui.showBattleHud(!1),this.onComplete(e)}playLunge(e,t,n,s){const r=e.position.x,a=e.position.z;this.tweenObj(e.position,{x:r+t,y:.35,z:a+n},.12,()=>{this.tweenObj(e.position,{x:r,y:.08,z:a},.12,s)})}playBlink(e,t){let n=0;this.animQueue.push({duration:.36,t:0,update:s=>{const r=Math.floor(s*6);r!==n&&(n=r,e.visible=r%2===1)},done:()=>{e.visible=!0,t()}})}playWobble(e,t,n){this.animQueue.push({duration:t*.32,t:0,update:s=>{e.rotation.z=Math.sin(s*t*Math.PI*2)*.4},done:()=>{e.rotation.z=0,n()}})}tweenObj(e,t,n,s){const r={x:e.x,y:e.y,z:e.z};this.animQueue.push({duration:n,t:0,update:a=>{const l=1-(1-a)*(1-a);e.x=r.x+(t.x-r.x)*l,e.y=r.y+(t.y-r.y)*l,e.z=r.z+(t.z-r.z)*l},done:s})}update(e){if(this.active){this.elapsed+=e,this.playerMesh&&this.playerMesh.visible&&(this.playerMesh.position.y=.08+Math.sin(this.elapsed*3.2)*.03),this.enemyMesh&&this.enemyMesh.visible&&this.animQueue.length===0&&(this.enemyMesh.position.y=.08+Math.cos(this.elapsed*3)*.03);for(const t of this.clouds)t.position.x+=t.userData.speed*e,t.position.x>18&&(t.position.x=-18);for(let t=this.animQueue.length-1;t>=0;t--){const n=this.animQueue[t];n.t+=e;const s=Math.min(1,n.t/n.duration);n.update(s),s>=1&&(this.animQueue.splice(t,1),n.done&&n.done())}}}}class vm{constructor(e,{onTap:t,isBlocked:n}){this.targetEl=e,this.onTap=t,this.isBlocked=n,this.baseEl=document.getElementById("joystick-base"),this.knobEl=document.getElementById("joystick-knob"),this.active=!1,this.pointerId=null,this.originX=0,this.originY=0,this.downTime=0,this.movedDist=0,this.holdTimer=null,this.vx=0,this.vz=0,this.magnitude=0,this.maxRadius=46,e.addEventListener("pointerdown",s=>this.onDown(s)),window.addEventListener("pointermove",s=>this.onMove(s)),window.addEventListener("pointerup",s=>this.onUp(s)),window.addEventListener("pointercancel",s=>this.onUp(s))}onDown(e){this.isBlocked&&this.isBlocked()||this.pointerId===null&&(this.pointerId=e.pointerId,this.originX=e.clientX,this.originY=e.clientY,this.downTime=performance.now(),this.movedDist=0,this.active=!1,this.vx=0,this.vz=0,this.magnitude=0,clearTimeout(this.holdTimer),this.holdTimer=setTimeout(()=>{this.pointerId===e.pointerId&&!this.active&&this.showAt(this.originX,this.originY)},130))}showAt(e,t){this.active=!0,this.baseEl.style.left=`${e}px`,this.baseEl.style.top=`${t}px`,this.knobEl.style.transform="translate(-50%, -50%)",this.baseEl.classList.remove("hidden")}onMove(e){if(e.pointerId!==this.pointerId)return;const t=e.clientX-this.originX,n=e.clientY-this.originY,s=Math.hypot(t,n);if(this.movedDist=Math.max(this.movedDist,s),!this.active&&s>9&&this.showAt(this.originX,this.originY),!this.active)return;const r=Math.min(s,this.maxRadius),a=Math.atan2(n,t),l=Math.cos(a)*r,h=Math.sin(a)*r;this.knobEl.style.transform=`translate(calc(-50% + ${l}px), calc(-50% + ${h}px))`,s<6?(this.vx=0,this.vz=0,this.magnitude=0):(this.vx=Math.cos(a),this.vz=Math.sin(a),this.magnitude=r/this.maxRadius)}onUp(e){if(e.pointerId!==this.pointerId)return;clearTimeout(this.holdTimer);const t=!this.active&&this.movedDist<10&&performance.now()-this.downTime<220;this.pointerId=null,this.active=!1,this.vx=0,this.vz=0,this.magnitude=0,this.baseEl.classList.add("hidden"),t&&this.onTap&&this.onTap(e.clientX,e.clientY)}}const Nr=document.getElementById("fullscreen-btn");Nr&&document.documentElement.requestFullscreen&&(Nr.classList.add("is-available"),Nr.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})}));const Mm=document.getElementById("game"),cn=new z0({antialias:!0,powerPreference:"high-performance"});cn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));cn.toneMapping=wa;cn.toneMappingExposure=1.06;cn.outputColorSpace=kt;cn.shadowMap.enabled=!0;cn.shadowMap.type=xl;Mm.appendChild(cn.domElement);const Ka=G0();let mn,gn;const Yi=new Z0(Ka,null,i=>{mn&&!gn.active&&mn.loadOverworld(i.spawnX,i.spawnZ,0)});gn=new xm(Ka,Yi,()=>{Yi.refreshHud(),Yi.checkQuests(),mn.refreshMapMonkeys()});mn=new _m(Ka,Yi,(i,e,t,n)=>{gn.start(i,e,t,n)});const Ur=new vm(cn.domElement,{isBlocked:()=>gn.active||Yi.isModalOpen(),onTap:(i,e)=>{gn.active||mn.handleTap(i,e,window.innerWidth,window.innerHeight)}}),Mc=()=>{const i=window.innerWidth,e=window.innerHeight;cn.setSize(i,e),mn.resize(i,e),gn.resize(i,e)};window.addEventListener("resize",Mc);Mc();let _l=performance.now();function Sc(i){requestAnimationFrame(Sc);const e=Math.min(.05,(i-_l)/1e3);_l=i,gn.active?(gn.update(e),cn.render(gn.scene,gn.camera)):(mn.setJoystick(Ur.vx,Ur.vz,Ur.magnitude),mn.update(e),cn.render(mn.scene,mn.camera))}requestAnimationFrame(Sc);
