(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const ya="187",pc=0,ja=1,mc=2,Gi=1,_c=2,ki=3,jn=0,Bt=1,Sn=2,Mi=0,Hi=1,eo=2,to=3,no=4,gc=5,xi=100,xc=101,vc=102,Mc=103,Sc=104,yc=200,bc=201,Ec=202,Tc=203,cl=204,hl=205,Ac=206,wc=207,Rc=208,Cc=209,Pc=210,Lc=211,Ic=212,Dc=213,Nc=214,Cr=0,Pr=1,Lr=2,Xi=3,Ir=4,Dr=5,Nr=6,Ur=7,ba=0,Uc=1,Fc=2,bn=0,ul=1,dl=2,fl=3,pl=4,ml=5,_l=6,gl=7,xl=300,bi=301,qi=302,Js=303,Qs=304,Yi=1e3,yn=1001,Fr=1002,ut=1003,Oc=1004,ss=1005,Ot=1006,js=1007,Bn=1008,Gt=1009,vl=1010,Ml=1011,Zi=1012,Ea=1013,fn=1014,tn=1015,pn=1016,Ta=1017,Aa=1018,Ei=1020,Sl=35902,yl=35899,bl=1021,El=1022,cn=1023,Gn=1026,kn=1027,wa=1028,Ra=1029,ei=1030,Ca=1031,Pa=1033,Rs=33776,Cs=33777,Ps=33778,Ls=33779,Or=35840,Br=35841,kr=35842,zr=35843,Gr=36196,Hr=37492,Vr=37496,Wr=37488,Xr=37489,Us=37490,qr=37491,Yr=37808,Zr=37809,Kr=37810,$r=37811,Jr=37812,Qr=37813,jr=37814,ea=37815,ta=37816,na=37817,ia=37818,sa=37819,ra=37820,aa=37821,oa=36492,la=36494,ca=36495,ha=36283,ua=36284,Fs=36285,da=36286,Bc=3200,fa=0,kc=1,On="",Yt="srgb",Os="srgb-linear",Bs="linear",et="srgb",er=7680,zc=519,Gc=512,Hc=513,Vc=514,Tl=515,Wc=516,Xc=517,Al=518,wl=519,qc=35044,io="300 es",nn=2e3,Ki=2001;function Yc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zc(){const i=ks("canvas");return i.style.display="block",i}const so={};function ro(...i){const e="THREE."+i.shift();console.log(e,...i)}function Rl(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=Rl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Rl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Is(...i){const e=i.join(" ");e in so||(so[e]=!0,Ie(...i))}function Kc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const $c={[Cr]:Cr,[Lr]:Nr,[Ir]:Ir,[Xi]:Dr,[Pr]:Pr,[Nr]:Lr,[Ur]:Ur,[Dr]:Xi};class ni{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tr=Math.PI/180,pa=180/Math.PI;function Qi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function Jc(i,e){return(i%e+e)%e}function nr(i,e,t){return(1-t)*i+t*e}function Qc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function La(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jc(i,e){if(e.constructor===Float32Array)return i;const t=La(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function eh(i,e){if(e.constructor===Float32Array)return i;const t=La(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Ba=class Ba{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ba.prototype.isVector2=!0;let Ze=Ba;class Ci{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let h=n[s+0],o=n[s+1],d=n[s+2],u=n[s+3],l=r[a+0],p=r[a+1],_=r[a+2],M=r[a+3];if(u!==M||h!==l||o!==p||d!==_){let m=h*l+o*p+d*_+u*M;m<0&&(l=-l,p=-p,_=-_,M=-M,m=-m);let f=1-c;if(m<.9995){const S=Math.acos(m),A=Math.sin(S);f=Math.sin(f*S)/A,c=Math.sin(c*S)/A,h=h*f+l*c,o=o*f+p*c,d=d*f+_*c,u=u*f+M*c}else{h=h*f+l*c,o=o*f+p*c,d=d*f+_*c,u=u*f+M*c;const S=1/Math.sqrt(h*h+o*o+d*d+u*u);h*=S,o*=S,d*=S,u*=S}}e[t]=h,e[t+1]=o,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const c=n[s],h=n[s+1],o=n[s+2],d=n[s+3],u=r[a],l=r[a+1],p=r[a+2],_=r[a+3];return e[t]=c*_+d*u+h*p-o*l,e[t+1]=h*_+d*l+o*u-c*p,e[t+2]=o*_+d*p+c*l-h*u,e[t+3]=d*_-c*u-h*l-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,h=Math.sin,o=c(n/2),d=c(s/2),u=c(r/2),l=h(n/2),p=h(s/2),_=h(r/2);switch(a){case"XYZ":this._x=l*d*u+o*p*_,this._y=o*p*u-l*d*_,this._z=o*d*_+l*p*u,this._w=o*d*u-l*p*_;break;case"YXZ":this._x=l*d*u+o*p*_,this._y=o*p*u-l*d*_,this._z=o*d*_-l*p*u,this._w=o*d*u+l*p*_;break;case"ZXY":this._x=l*d*u-o*p*_,this._y=o*p*u+l*d*_,this._z=o*d*_+l*p*u,this._w=o*d*u-l*p*_;break;case"ZYX":this._x=l*d*u-o*p*_,this._y=o*p*u+l*d*_,this._z=o*d*_-l*p*u,this._w=o*d*u+l*p*_;break;case"YZX":this._x=l*d*u+o*p*_,this._y=o*p*u+l*d*_,this._z=o*d*_-l*p*u,this._w=o*d*u-l*p*_;break;case"XZY":this._x=l*d*u-o*p*_,this._y=o*p*u-l*d*_,this._z=o*d*_+l*p*u,this._w=o*d*u+l*p*_;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],h=t[9],o=t[2],d=t[6],u=t[10],l=n+c+u;if(l>0){const p=.5/Math.sqrt(l+1);this._w=.25/p,this._x=(d-h)*p,this._y=(r-o)*p,this._z=(a-s)*p}else if(n>c&&n>u){const p=2*Math.sqrt(1+n-c-u);this._w=(d-h)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+o)/p}else if(c>u){const p=2*Math.sqrt(1+c-n-u);this._w=(r-o)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(h+d)/p}else{const p=2*Math.sqrt(1+u-n-c);this._w=(a-s)/p,this._x=(r+o)/p,this._y=(h+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,h=t._y,o=t._z,d=t._w;return this._x=n*d+a*c+s*o-r*h,this._y=s*d+a*h+r*c-n*o,this._z=r*d+a*o+n*h-s*c,this._w=a*d-n*c-s*h-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let h=1-t;if(c<.9995){const o=Math.acos(c),d=Math.sin(o);h=Math.sin(h*o)/d,t=Math.sin(t*o)/d,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ka=class ka{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ao.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ao.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,h=e.w,o=2*(a*s-c*n),d=2*(c*t-r*s),u=2*(r*n-a*t);return this.x=t+h*o+a*u-c*d,this.y=n+h*d+c*o-r*u,this.z=s+h*u+r*d-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,h=t.z;return this.x=s*h-r*c,this.y=r*a-n*h,this.z=n*c-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ir.copy(this).projectOnVector(e),this.sub(ir)}reflect(e){return this.sub(ir.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ka.prototype.isVector3=!0;let Y=ka;const ir=new Y,ao=new Ci,za=class za{constructor(e,t,n,s,r,a,c,h,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,h,o)}set(e,t,n,s,r,a,c,h,o){const d=this.elements;return d[0]=e,d[1]=s,d[2]=c,d[3]=t,d[4]=r,d[5]=h,d[6]=n,d[7]=a,d[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],h=n[6],o=n[1],d=n[4],u=n[7],l=n[2],p=n[5],_=n[8],M=s[0],m=s[3],f=s[6],S=s[1],A=s[4],y=s[7],C=s[2],w=s[5],g=s[8];return r[0]=a*M+c*S+h*C,r[3]=a*m+c*A+h*w,r[6]=a*f+c*y+h*g,r[1]=o*M+d*S+u*C,r[4]=o*m+d*A+u*w,r[7]=o*f+d*y+u*g,r[2]=l*M+p*S+_*C,r[5]=l*m+p*A+_*w,r[8]=l*f+p*y+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],h=e[6],o=e[7],d=e[8];return t*a*d-t*c*o-n*r*d+n*c*h+s*r*o-s*a*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],h=e[6],o=e[7],d=e[8],u=d*a-c*o,l=c*h-d*r,p=o*r-a*h,_=t*u+n*l+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=u*M,e[1]=(s*o-d*n)*M,e[2]=(c*n-s*a)*M,e[3]=l*M,e[4]=(d*t-s*h)*M,e[5]=(s*r-c*t)*M,e[6]=p*M,e[7]=(n*h-o*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){const h=Math.cos(r),o=Math.sin(r);return this.set(n*h,n*o,-n*(h*a+o*c)+a+e,-s*o,s*h,-s*(-o*a+h*c)+c+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sr.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sr.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};za.prototype.isMatrix3=!0;let Ne=za;const sr=new Ne,oo=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lo=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function th(){const i={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===et&&(s.r=En(s.r),s.g=En(s.g),s.b=En(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===et&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?Bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Os]:{primaries:e,whitePoint:n,transfer:Bs,toXYZ:oo,fromXYZ:lo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:et,toXYZ:oo,fromXYZ:lo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}const qe=th();function En(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Si(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ri;class nh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ri===void 0&&(ri=ks("canvas")),ri.width=e.width,ri.height=e.height;const s=ri.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ks("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=En(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(En(t[n]/255)*255):t[n]=En(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ih=0;class Ia{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(rr(s[a].image)):r.push(rr(s[a]))}else r=rr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function rr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let sh=0;const ar=new Y;class It extends ni{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,n=yn,s=yn,r=Ot,a=Bn,c=cn,h=Gt,o=It.DEFAULT_ANISOTROPY,d=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=Qi(),this.name="",this.source=new Ia(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=c,this.internalFormat=null,this.type=h,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=xl;It.DEFAULT_ANISOTROPY=1;const Ga=class Ga{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,o=h[0],d=h[4],u=h[8],l=h[1],p=h[5],_=h[9],M=h[2],m=h[6],f=h[10];if(Math.abs(d-l)<.01&&Math.abs(u-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+l)<.1&&Math.abs(u+M)<.1&&Math.abs(_+m)<.1&&Math.abs(o+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(o+1)/2,y=(p+1)/2,C=(f+1)/2,w=(d+l)/4,g=(u+M)/4,E=(_+m)/4;return A>y&&A>C?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=g/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=E/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=E/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-_)*(m-_)+(u-M)*(u-M)+(l-d)*(l-d));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(u-M)/S,this.z=(l-d)/S,this.w=Math.acos((o+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ga.prototype.isVector4=!0;let ht=Ga;class rh extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new It({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ia(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends rh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Cl extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ah extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vs=class Vs{constructor(e,t,n,s,r,a,c,h,o,d,u,l,p,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,h,o,d,u,l,p,_,M,m)}set(e,t,n,s,r,a,c,h,o,d,u,l,p,_,M,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=c,f[13]=h,f[2]=o,f[6]=d,f[10]=u,f[14]=l,f[3]=p,f[7]=_,f[11]=M,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vs().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ai.setFromMatrixColumn(e,0).length(),r=1/ai.setFromMatrixColumn(e,1).length(),a=1/ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),h=Math.cos(s),o=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const l=a*d,p=a*u,_=c*d,M=c*u;t[0]=h*d,t[4]=-h*u,t[8]=o,t[1]=p+_*o,t[5]=l-M*o,t[9]=-c*h,t[2]=M-l*o,t[6]=_+p*o,t[10]=a*h}else if(e.order==="YXZ"){const l=h*d,p=h*u,_=o*d,M=o*u;t[0]=l+M*c,t[4]=_*c-p,t[8]=a*o,t[1]=a*u,t[5]=a*d,t[9]=-c,t[2]=p*c-_,t[6]=M+l*c,t[10]=a*h}else if(e.order==="ZXY"){const l=h*d,p=h*u,_=o*d,M=o*u;t[0]=l-M*c,t[4]=-a*u,t[8]=_+p*c,t[1]=p+_*c,t[5]=a*d,t[9]=M-l*c,t[2]=-a*o,t[6]=c,t[10]=a*h}else if(e.order==="ZYX"){const l=a*d,p=a*u,_=c*d,M=c*u;t[0]=h*d,t[4]=_*o-p,t[8]=l*o+M,t[1]=h*u,t[5]=M*o+l,t[9]=p*o-_,t[2]=-o,t[6]=c*h,t[10]=a*h}else if(e.order==="YZX"){const l=a*h,p=a*o,_=c*h,M=c*o;t[0]=h*d,t[4]=M-l*u,t[8]=_*u+p,t[1]=u,t[5]=a*d,t[9]=-c*d,t[2]=-o*d,t[6]=p*u+_,t[10]=l-M*u}else if(e.order==="XZY"){const l=a*h,p=a*o,_=c*h,M=c*o;t[0]=h*d,t[4]=-u,t[8]=o*d,t[1]=l*u+M,t[5]=a*d,t[9]=p*u-_,t[2]=_*u-p,t[6]=c*d,t[10]=M*u+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oh,e,lh)}lookAt(e,t,n){const s=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Rn.crossVectors(n,kt),Rn.lengthSq()===0&&(Math.abs(n.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Rn.crossVectors(n,kt)),Rn.normalize(),rs.crossVectors(kt,Rn),s[0]=Rn.x,s[4]=rs.x,s[8]=kt.x,s[1]=Rn.y,s[5]=rs.y,s[9]=kt.y,s[2]=Rn.z,s[6]=rs.z,s[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],h=n[8],o=n[12],d=n[1],u=n[5],l=n[9],p=n[13],_=n[2],M=n[6],m=n[10],f=n[14],S=n[3],A=n[7],y=n[11],C=n[15],w=s[0],g=s[4],E=s[8],z=s[12],N=s[1],O=s[5],W=s[9],K=s[13],I=s[2],Z=s[6],X=s[10],R=s[14],F=s[3],L=s[7],k=s[11],B=s[15];return r[0]=a*w+c*N+h*I+o*F,r[4]=a*g+c*O+h*Z+o*L,r[8]=a*E+c*W+h*X+o*k,r[12]=a*z+c*K+h*R+o*B,r[1]=d*w+u*N+l*I+p*F,r[5]=d*g+u*O+l*Z+p*L,r[9]=d*E+u*W+l*X+p*k,r[13]=d*z+u*K+l*R+p*B,r[2]=_*w+M*N+m*I+f*F,r[6]=_*g+M*O+m*Z+f*L,r[10]=_*E+M*W+m*X+f*k,r[14]=_*z+M*K+m*R+f*B,r[3]=S*w+A*N+y*I+C*F,r[7]=S*g+A*O+y*Z+C*L,r[11]=S*E+A*W+y*X+C*k,r[15]=S*z+A*K+y*R+C*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],h=e[9],o=e[13],d=e[2],u=e[6],l=e[10],p=e[14],_=e[3],M=e[7],m=e[11],f=e[15],S=h*p-o*l,A=c*p-o*u,y=c*l-h*u,C=a*p-o*d,w=a*l-h*d,g=a*u-c*d;return t*(M*S-m*A+f*y)-n*(_*S-m*C+f*w)+s*(_*A-M*C+f*g)-r*(_*y-M*w+m*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],h=e[2],o=e[6],d=e[10];return t*(a*d-c*o)-n*(r*d-c*h)+s*(r*o-a*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],h=e[6],o=e[7],d=e[8],u=e[9],l=e[10],p=e[11],_=e[12],M=e[13],m=e[14],f=e[15],S=t*c-n*a,A=t*h-s*a,y=t*o-r*a,C=n*h-s*c,w=n*o-r*c,g=s*o-r*h,E=d*M-u*_,z=d*m-l*_,N=d*f-p*_,O=u*m-l*M,W=u*f-p*M,K=l*f-p*m,I=S*K-A*W+y*O+C*N-w*z+g*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Z=1/I;return e[0]=(c*K-h*W+o*O)*Z,e[1]=(s*W-n*K-r*O)*Z,e[2]=(M*g-m*w+f*C)*Z,e[3]=(l*w-u*g-p*C)*Z,e[4]=(h*N-a*K-o*z)*Z,e[5]=(t*K-s*N+r*z)*Z,e[6]=(m*y-_*g-f*A)*Z,e[7]=(d*g-l*y+p*A)*Z,e[8]=(a*W-c*N+o*E)*Z,e[9]=(n*N-t*W-r*E)*Z,e[10]=(_*w-M*y+f*S)*Z,e[11]=(u*y-d*w-p*S)*Z,e[12]=(c*z-a*O-h*E)*Z,e[13]=(t*O-n*z+s*E)*Z,e[14]=(M*A-_*C-m*S)*Z,e[15]=(d*C-u*A+l*S)*Z,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,h=e.z,o=r*a,d=r*c;return this.set(o*a+n,o*c-s*h,o*h+s*c,0,o*c+s*h,d*c+n,d*h-s*a,0,o*h-s*c,d*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,c=t._z,h=t._w,o=r+r,d=a+a,u=c+c,l=r*o,p=r*d,_=r*u,M=a*d,m=a*u,f=c*u,S=h*o,A=h*d,y=h*u,C=n.x,w=n.y,g=n.z;return s[0]=(1-(M+f))*C,s[1]=(p+y)*C,s[2]=(_-A)*C,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(l+f))*w,s[6]=(m+S)*w,s[7]=0,s[8]=(_+A)*g,s[9]=(m-S)*g,s[10]=(1-(l+M))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ai.set(s[0],s[1],s[2]).length();const c=ai.set(s[4],s[5],s[6]).length(),h=ai.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$t.copy(this);const o=1/a,d=1/c,u=1/h;return $t.elements[0]*=o,$t.elements[1]*=o,$t.elements[2]*=o,$t.elements[4]*=d,$t.elements[5]*=d,$t.elements[6]*=d,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),n.x=a,n.y=c,n.z=h,this}makePerspective(e,t,n,s,r,a,c=nn,h=!1){const o=this.elements,d=2*r/(t-e),u=2*r/(n-s),l=(t+e)/(t-e),p=(n+s)/(n-s);let _,M;if(h)_=r/(a-r),M=a*r/(a-r);else if(c===nn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(c===Ki)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return o[0]=d,o[4]=0,o[8]=l,o[12]=0,o[1]=0,o[5]=u,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=_,o[14]=M,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=nn,h=!1){const o=this.elements,d=2/(t-e),u=2/(n-s),l=-(t+e)/(t-e),p=-(n+s)/(n-s);let _,M;if(h)_=1/(a-r),M=a/(a-r);else if(c===nn)_=-2/(a-r),M=-(a+r)/(a-r);else if(c===Ki)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return o[0]=d,o[4]=0,o[8]=0,o[12]=l,o[1]=0,o[5]=u,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=_,o[14]=M,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Vs.prototype.isMatrix4=!0;let it=Vs;const ai=new Y,$t=new it,oh=new Y(0,0,0),lh=new Y(1,1,1),Rn=new Y,rs=new Y,kt=new Y,co=new it,ho=new Ci;class Hn{constructor(e=0,t=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],c=s[8],h=s[1],o=s[5],d=s[9],u=s[2],l=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(h,o)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,o),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,o),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return co.makeRotationFromQuaternion(e),this.setFromRotationMatrix(co,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ho.setFromEuler(this),this.setFromQuaternion(ho,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Da{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ch=0;const uo=new Y,oi=new Ci,_n=new it,as=new Y,Ii=new Y,hh=new Y,uh=new Ci,fo=new Y(1,0,0),po=new Y(0,1,0),mo=new Y(0,0,1),_o={type:"added"},dh={type:"removed"},li={type:"childadded",child:null},or={type:"childremoved",child:null};class Tt extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new Y,t=new Hn,n=new Ci,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Ne}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.multiply(oi),this}rotateOnWorldAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.premultiply(oi),this}rotateX(e){return this.rotateOnAxis(fo,e)}rotateY(e){return this.rotateOnAxis(po,e)}rotateZ(e){return this.rotateOnAxis(mo,e)}translateOnAxis(e,t){return uo.copy(e).applyQuaternion(this.quaternion),this.position.add(uo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fo,e)}translateY(e){return this.translateOnAxis(po,e)}translateZ(e){return this.translateOnAxis(mo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?as.copy(e):as.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Ii,as,this.up):_n.lookAt(as,Ii,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),oi.setFromRotationMatrix(_n),this.quaternion.premultiply(oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_o),li.child=e,this.dispatchEvent(li),li.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dh),or.child=e,this.dispatchEvent(or),or.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_o),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,e,hh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,uh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const h=c.shapes;if(Array.isArray(h))for(let o=0,d=h.length;o<d;o++){const u=h[o];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let h=0,o=this.material.length;h<o;h++)c.push(r(e.materials,this.material[h]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const h=this.animations[c];s.animations.push(r(e.animations,h))}}if(t){const c=a(e.geometries),h=a(e.materials),o=a(e.textures),d=a(e.images),u=a(e.shapes),l=a(e.skeletons),p=a(e.animations),_=a(e.nodes);c.length>0&&(n.geometries=c),h.length>0&&(n.materials=h),o.length>0&&(n.textures=o),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),l.length>0&&(n.skeletons=l),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(c){const h=[];for(const o in c){const d=c[o];delete d.metadata,h.push(d)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new Y(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class we extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fh={type:"move"};class lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const c=this._targetRay,h=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),f=this._getHandJoint(o,M);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],l=d.position.distanceTo(u.position),p=.02,_=.005;o.inputState.pinching&&l>p+_?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&l<=p-_&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(fh)))}return c!==null&&(c.visible=s!==null),h!==null&&(h.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new we;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Pl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},os={h:0,s:0,l:0};function cr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=Jc(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=cr(a,r,e+1/3),this.g=cr(a,r,e),this.b=cr(a,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const n=Pl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return qe.workingToColorSpace(Lt.copy(this),e),Math.round(Ye(Lt.r*255,0,255))*65536+Math.round(Ye(Lt.g*255,0,255))*256+Math.round(Ye(Lt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Lt.copy(this),t);const n=Lt.r,s=Lt.g,r=Lt.b,a=Math.max(n,s,r),c=Math.min(n,s,r);let h,o;const d=(c+a)/2;if(c===a)h=0,o=0;else{const u=a-c;switch(o=d<=.5?u/(a+c):u/(2-a-c),a){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return e.h=h,e.s=o,e.l=d,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Yt){qe.workingToColorSpace(Lt.copy(this),e);const t=Lt.r,n=Lt.g,s=Lt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(os);const n=nr(Cn.h,os.h,t),s=nr(Cn.s,os.s,t),r=nr(Cn.l,os.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new ze;ze.NAMES=Pl;class Ws{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new Ws(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ll extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Jt=new Y,gn=new Y,hr=new Y,xn=new Y,ci=new Y,hi=new Y,go=new Y,ur=new Y,dr=new Y,fr=new Y,pr=new ht,mr=new ht,_r=new ht;class en{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jt.subVectors(e,t),s.cross(Jt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jt.subVectors(s,t),gn.subVectors(n,t),hr.subVectors(e,t);const a=Jt.dot(Jt),c=Jt.dot(gn),h=Jt.dot(hr),o=gn.dot(gn),d=gn.dot(hr),u=a*o-c*c;if(u===0)return r.set(0,0,0),null;const l=1/u,p=(o*h-c*d)*l,_=(a*d-c*h)*l;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(e,t,n,s,r,a,c,h){return this.getBarycoord(e,t,n,s,xn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,xn.x),h.addScaledVector(a,xn.y),h.addScaledVector(c,xn.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return pr.setScalar(0),mr.setScalar(0),_r.setScalar(0),pr.fromBufferAttribute(e,t),mr.fromBufferAttribute(e,n),_r.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pr,r.x),a.addScaledVector(mr,r.y),a.addScaledVector(_r,r.z),a}static isFrontFacing(e,t,n,s){return Jt.subVectors(n,t),gn.subVectors(e,t),Jt.cross(gn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Jt.cross(gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return en.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,c;ci.subVectors(s,n),hi.subVectors(r,n),ur.subVectors(e,n);const h=ci.dot(ur),o=hi.dot(ur);if(h<=0&&o<=0)return t.copy(n);dr.subVectors(e,s);const d=ci.dot(dr),u=hi.dot(dr);if(d>=0&&u<=d)return t.copy(s);const l=h*u-d*o;if(l<=0&&h>=0&&d<=0&&h-d>0)return a=h/(h-d),t.copy(n).addScaledVector(ci,a);fr.subVectors(e,r);const p=ci.dot(fr),_=hi.dot(fr);if(_>=0&&p<=_)return t.copy(r);const M=p*o-h*_;if(M<=0&&o>=0&&_<=0)return c=o/(o-_),t.copy(n).addScaledVector(hi,c);const m=d*_-p*u;if(m<=0&&u-d>=0&&p-_>=0)return go.subVectors(r,s),c=(u-d)/(u-d+(p-_)),t.copy(s).addScaledVector(go,c);const f=1/(m+M+l);return a=M*f,c=l*f,t.copy(n).addScaledVector(ci,a).addScaledVector(hi,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ii{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Qt):Qt.fromBufferAttribute(r,a),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ls.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ls.copy(n.boundingBox)),ls.applyMatrix4(e.matrixWorld),this.union(ls)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Di),cs.subVectors(this.max,Di),ui.subVectors(e.a,Di),di.subVectors(e.b,Di),fi.subVectors(e.c,Di),Pn.subVectors(di,ui),Ln.subVectors(fi,di),Zn.subVectors(ui,fi);let t=[0,-Pn.z,Pn.y,0,-Ln.z,Ln.y,0,-Zn.z,Zn.y,Pn.z,0,-Pn.x,Ln.z,0,-Ln.x,Zn.z,0,-Zn.x,-Pn.y,Pn.x,0,-Ln.y,Ln.x,0,-Zn.y,Zn.x,0];return!gr(t,ui,di,fi,cs)||(t=[1,0,0,0,1,0,0,0,1],!gr(t,ui,di,fi,cs))?!1:(hs.crossVectors(Pn,Ln),t=[hs.x,hs.y,hs.z],gr(t,ui,di,fi,cs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Qt=new Y,ls=new ii,ui=new Y,di=new Y,fi=new Y,Pn=new Y,Ln=new Y,Zn=new Y,Di=new Y,cs=new Y,hs=new Y,Kn=new Y;function gr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Kn.fromArray(i,r);const c=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),h=e.dot(Kn),o=t.dot(Kn),d=n.dot(Kn);if(Math.max(-Math.max(h,o,d),Math.min(h,o,d))>c)return!1}return!0}const pt=new Y,us=new Ze;let ph=0;class zn extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ph++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=e!==void 0?La(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix3(e),this.setXY(t,us.x,us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):eh(e,this.array)}}class Il extends zn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Dl extends zn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Tn extends zn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const mh=new ii,Ni=new Y,xr=new Y;class ji{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):mh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ni.subVectors(e,this.center);const t=Ni.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ni,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ni.copy(e.center).add(xr)),this.expandByPoint(Ni.copy(e.center).sub(xr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _h=0;const qt=new it,vr=new Tt,pi=new Y,zt=new ii,Ui=new ii,Et=new Y;class si extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yc(e)?Dl:Il)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,n){return qt.makeTranslation(e,t,n),this.applyMatrix4(qt),this}scale(e,t,n){return qt.makeScale(e,t,n),this.applyMatrix4(qt),this}lookAt(e){return vr.lookAt(e),vr.updateMatrix(),this.applyMatrix4(vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pi).negate(),this.translate(pi.x,pi.y,pi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tn(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];zt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,zt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,zt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(zt.min),this.boundingBox.expandByPoint(zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const n=this.boundingSphere.center;if(zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const c=t[r];Ui.setFromBufferAttribute(c),this.morphTargetsRelative?(Et.addVectors(zt.min,Ui.min),zt.expandByPoint(Et),Et.addVectors(zt.max,Ui.max),zt.expandByPoint(Et)):(zt.expandByPoint(Ui.min),zt.expandByPoint(Ui.max))}zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Et.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Et));if(t)for(let r=0,a=t.length;r<a;r++){const c=t[r],h=this.morphTargetsRelative;for(let o=0,d=c.count;o<d;o++)Et.fromBufferAttribute(c,o),h&&(pi.fromBufferAttribute(e,o),Et.add(pi)),s=Math.max(s,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const c=[],h=[],o=new Uint8Array(n.count);for(let z=0;z<n.count;z++)c[z]=new Y,h[z]=new Y;const d=new Y,u=new Y,l=new Y,p=new Ze,_=new Ze,M=new Ze,m=new Y,f=new Y;function S(z,N,O){o[z]=o[N]=o[O]=1,d.fromBufferAttribute(n,z),u.fromBufferAttribute(n,N),l.fromBufferAttribute(n,O),p.fromBufferAttribute(r,z),_.fromBufferAttribute(r,N),M.fromBufferAttribute(r,O),u.sub(d),l.sub(d),_.sub(p),M.sub(p);const W=1/(_.x*M.y-M.x*_.y);isFinite(W)&&(m.copy(u).multiplyScalar(M.y).addScaledVector(l,-_.y).multiplyScalar(W),f.copy(l).multiplyScalar(_.x).addScaledVector(u,-M.x).multiplyScalar(W),c[z].add(m),c[N].add(m),c[O].add(m),h[z].add(f),h[N].add(f),h[O].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let z=0,N=A.length;z<N;++z){const O=A[z],W=O.start,K=O.count;for(let I=W,Z=W+K;I<Z;I+=3)S(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new Y,C=new Y,w=new Y,g=new Y;function E(z){w.fromBufferAttribute(s,z),g.copy(w);const N=c[z];y.copy(N),y.sub(w.multiplyScalar(w.dot(N))).normalize(),C.crossVectors(g,N);const W=C.dot(h[z])<0?-1:1;a.setXYZW(z,y.x,y.y,y.z,W)}for(let z=0,N=n.count;z<N;++z)o[z]&&E(z);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let l=0,p=n.count;l<p;l++)n.setXYZ(l,0,0,0);const s=new Y,r=new Y,a=new Y,c=new Y,h=new Y,o=new Y,d=new Y,u=new Y;if(e)for(let l=0,p=e.count;l<p;l+=3){const _=e.getX(l+0),M=e.getX(l+1),m=e.getX(l+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,M),o.fromBufferAttribute(n,m),c.add(d),h.add(d),o.add(d),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(M,h.x,h.y,h.z),n.setXYZ(m,o.x,o.y,o.z)}else for(let l=0,p=t.count;l<p;l+=3)s.fromBufferAttribute(t,l+0),r.fromBufferAttribute(t,l+1),a.fromBufferAttribute(t,l+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(l+0,d.x,d.y,d.z),n.setXYZ(l+1,d.x,d.y,d.z),n.setXYZ(l+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(c,h){const o=c.array,d=c.itemSize,u=c.normalized,l=new o.constructor(h.length*d);let p=0,_=0;for(let M=0,m=h.length;M<m;M++){c.isInterleavedBufferAttribute?p=h[M]*c.data.stride+c.offset:p=h[M]*d;for(let f=0;f<d;f++)l[_++]=o[p++]}return new zn(l,d,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new si,n=this.index.array,s=this.attributes;for(const c in s){const h=s[c],o=e(h,n);t.setAttribute(c,o)}const r=this.morphAttributes;for(const c in r){const h=[],o=r[c];for(let d=0,u=o.length;d<u;d++){const l=o[d],p=e(l,n);h.push(p)}t.morphAttributes[c]=h}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let c=0,h=a.length;c<h;c++){const o=a[c];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const o in h)h[o]!==void 0&&(e[o]=h[o]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const o=n[h];e.data.attributes[h]=o.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const o=this.morphAttributes[h],d=[];for(let u=0,l=o.length;u<l;u++){const p=o[u];d.push(p.toJSON(e.data))}d.length>0&&(s[h]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const o in s){const d=s[o];this.setAttribute(o,d.clone(t))}const r=e.morphAttributes;for(const o in r){const d=[],u=r[o];for(let l=0,p=u.length;l<p;l++)d.push(u[l].clone(t));this.morphAttributes[o]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let o=0,d=a.length;o<d;o++){const u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mr=new Y,gh=new Y,xh=new Ne;class Nn{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Mr.subVectors(n,t).cross(gh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Mr),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||xh.getNormalMatrix(e),s=this.coplanarPoint(Mr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vh=0;class es extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Hi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=hl,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const c in r){const h=r[c];delete h.metadata,a.push(h)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Mn=new Y,Sr=new Y,ds=new Y,fs=new Y;class Nl{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sr.copy(e).add(t).multiplyScalar(.5),ds.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(Sr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ds),c=fs.dot(this.direction),h=-fs.dot(ds),o=fs.lengthSq(),d=Math.abs(1-a*a);let u,l,p,_;if(d>0)if(u=a*h-c,l=a*c-h,_=r*d,u>=0)if(l>=-_)if(l<=_){const M=1/d;u*=M,l*=M,p=u*(u+a*l+2*c)+l*(a*u+l+2*h)+o}else l=r,u=Math.max(0,-(a*l+c)),p=-u*u+l*(l+2*h)+o;else l=-r,u=Math.max(0,-(a*l+c)),p=-u*u+l*(l+2*h)+o;else l<=-_?(u=Math.max(0,-(-a*r+c)),l=u>0?-r:Math.min(Math.max(-r,-h),r),p=-u*u+l*(l+2*h)+o):l<=_?(u=0,l=Math.min(Math.max(-r,-h),r),p=l*(l+2*h)+o):(u=Math.max(0,-(a*r+c)),l=u>0?r:Math.min(Math.max(-r,-h),r),p=-u*u+l*(l+2*h)+o);else l=a>0?-r:r,u=Math.max(0,-(a*l+c)),p=-u*u+l*(l+2*h)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sr).addScaledVector(ds,l),p}intersectSphere(e,t){if(e.radius<0)return null;Mn.subVectors(e.center,this.origin);const n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),c=n-a,h=n+a;return h<0?null:c<0?this.at(h,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,h;const o=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,l=this.origin;return o>=0?(n=(e.min.x-l.x)*o,s=(e.max.x-l.x)*o):(n=(e.max.x-l.x)*o,s=(e.min.x-l.x)*o),d>=0?(r=(e.min.y-l.y)*d,a=(e.max.y-l.y)*d):(r=(e.max.y-l.y)*d,a=(e.min.y-l.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(c=(e.min.z-l.z)*u,h=(e.max.z-l.z)*u):(c=(e.max.z-l.z)*u,h=(e.min.z-l.z)*u),n>h||c>s)||((c>n||n!==n)&&(n=c),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,c=this.direction,h=c.x,o=c.y,d=c.z,u=e.x-a.x,l=e.y-a.y,p=e.z-a.z,_=t.x-a.x,M=t.y-a.y,m=t.z-a.z,f=n.x-a.x,S=n.y-a.y,A=n.z-a.z,y=Math.abs(h),C=Math.abs(o),w=Math.abs(d);let g,E,z,N,O,W,K,I,Z,X,R,F;if(y>=C&&y>=w?(z=h,W=u,Z=_,F=f,h>=0?(g=o,E=d,N=l,O=p,K=M,I=m,X=S,R=A):(g=d,E=o,N=p,O=l,K=m,I=M,X=A,R=S)):C>=w?(z=o,W=l,Z=M,F=S,o>=0?(g=d,E=h,N=p,O=u,K=m,I=_,X=A,R=f):(g=h,E=d,N=u,O=p,K=_,I=m,X=f,R=A)):(z=d,W=p,Z=m,F=A,d>=0?(g=h,E=o,N=u,O=l,K=_,I=M,X=f,R=S):(g=o,E=h,N=l,O=u,K=M,I=_,X=S,R=f)),z===0)return null;const L=g/z,k=E/z,B=1/z,J=N-L*W,Me=O-k*W,Q=K-L*Z,de=I-k*Z,Se=X-L*F,Ce=R-k*F,xe=Se*de-Ce*Q,Fe=J*Ce-Me*Se,dt=Q*Me-de*J;if(s){if(xe<0||Fe<0||dt<0)return null}else if((xe<0||Fe<0||dt<0)&&(xe>0||Fe>0||dt>0))return null;const Le=xe+Fe+dt;if(Le===0)return null;const Qe=B*(xe*W+Fe*Z+dt*F);return(Le>0?Qe<0:Qe>0)?null:this.at(Qe/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mh extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xo=new it,$n=new Nl,ps=new ji,vo=new Y,ms=new Y,_s=new Y,gs=new Y,yr=new Y,xs=new Y,Mo=new Y,vs=new Y;class sn extends Tt{constructor(e=new si,t=new Mh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const c=this.morphTargetInfluences;if(r&&c){xs.set(0,0,0);for(let h=0,o=r.length;h<o;h++){const d=c[h],u=r[h];d!==0&&(yr.fromBufferAttribute(u,e),a?xs.addScaledVector(yr,d):xs.addScaledVector(yr.sub(t),d))}t.add(xs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ps.copy(n.boundingSphere),ps.applyMatrix4(r),$n.copy(e.ray).recast(e.near),!(ps.containsPoint($n.origin)===!1&&($n.intersectSphere(ps,vo)===null||$n.origin.distanceToSquared(vo)>(e.far-e.near)**2))&&(xo.copy(r).invert(),$n.copy(e.ray).applyMatrix4(xo),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,c=r.index,h=r.attributes.position,o=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,l=r.groups,p=r.drawRange;if(c!==null)if(Array.isArray(a))for(let _=0,M=l.length;_<M;_++){const m=l[_],f=a[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,C=A;y<C;y+=3){const w=c.getX(y),g=c.getX(y+1),E=c.getX(y+2);s=Ms(this,f,e,n,o,d,u,w,g,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let m=_,f=M;m<f;m+=3){const S=c.getX(m),A=c.getX(m+1),y=c.getX(m+2);s=Ms(this,a,e,n,o,d,u,S,A,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let _=0,M=l.length;_<M;_++){const m=l[_],f=a[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(h.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,C=A;y<C;y+=3){const w=y,g=y+1,E=y+2;s=Ms(this,f,e,n,o,d,u,w,g,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),M=Math.min(h.count,p.start+p.count);for(let m=_,f=M;m<f;m+=3){const S=m,A=m+1,y=m+2;s=Ms(this,a,e,n,o,d,u,S,A,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Sh(i,e,t,n,s,r,a,c){let h;if(e.side===Bt?h=n.intersectTriangle(a,r,s,!0,c):h=n.intersectTriangle(s,r,a,e.side===jn,c),h===null)return null;vs.copy(c),vs.applyMatrix4(i.matrixWorld);const o=t.ray.origin.distanceTo(vs);return o<t.near||o>t.far?null:{distance:o,point:vs.clone(),object:i}}function Ms(i,e,t,n,s,r,a,c,h,o){i.getVertexPosition(c,ms),i.getVertexPosition(h,_s),i.getVertexPosition(o,gs);const d=Sh(i,e,t,n,ms,_s,gs,Mo);if(d){const u=new Y;en.getBarycoord(Mo,ms,_s,gs,u),s&&(d.uv=en.getInterpolatedAttribute(s,c,h,o,u,new Ze)),r&&(d.uv1=en.getInterpolatedAttribute(r,c,h,o,u,new Ze)),a&&(d.normal=en.getInterpolatedAttribute(a,c,h,o,u,new Y),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const l={a:c,b:h,c:o,normal:new Y,materialIndex:0};en.getNormal(ms,_s,gs,l.normal),d.face=l,d.barycoord=u}return d}class Ul extends It{constructor(e=null,t=1,n=1,s,r,a,c,h,o=ut,d=ut,u,l){super(null,a,c,h,o,d,s,r,u,l),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class So extends zn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mi=new it,yo=new it,Ss=[],bo=new ii,yh=new it,Fi=new sn,Oi=new ji;class We extends sn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new So(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mi),bo.copy(e.boundingBox).applyMatrix4(mi),this.boundingBox.union(bo)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mi),Oi.copy(e.boundingSphere).applyMatrix4(mi),this.boundingSphere.union(Oi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Fi.geometry=this.geometry,Fi.material=this.material,Fi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oi.copy(this.boundingSphere),Oi.applyMatrix4(n),e.ray.intersectsSphere(Oi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mi),yo.multiplyMatrices(n,mi),Fi.matrixWorld=yo,Fi.raycast(e,Ss);for(let a=0,c=Ss.length;a<c;a++){const h=Ss[a];h.instanceId=r,h.object=this,t.push(h)}Ss.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new So(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ul(new Float32Array(s*this.count),s,this.count,wa,tn));const r=this.morphTexture.source.data.data;let a=0;for(let o=0;o<n.length;o++)a+=n[o];const c=this.geometry.morphTargetsRelative?1:1-a,h=s*e;return r[h]=c,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Jn=new ji,bh=new Ze(.5,.5),ys=new Y;class $i{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){const s=this.planes,r=e.elements,a=r[0],c=r[1],h=r[2],o=r[3],d=r[4],u=r[5],l=r[6],p=r[7],_=r[8],M=r[9],m=r[10],f=r[11],S=r[12],A=r[13],y=r[14],C=r[15];if(s[0].setComponents(o-a,p-d,f-_,C-S).normalize(),s[1].setComponents(o+a,p+d,f+_,C+S).normalize(),s[2].setComponents(o+c,p+u,f+M,C+A).normalize(),s[3].setComponents(o-c,p-u,f-M,C-A).normalize(),n)s[4].setComponents(h,l,m,y).normalize(),s[5].setComponents(o-h,p-l,f-m,C-y).normalize();else if(s[4].setComponents(o-h,p-l,f-m,C-y).normalize(),t===nn)s[5].setComponents(o+h,p+l,f+m,C+y).normalize();else if(t===Ki)s[5].setComponents(h,l,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){Jn.center.set(0,0,0);const t=bh.distanceTo(e.center);return Jn.radius=.7071067811865476+t,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ys.x=s.normal.x>0?e.max.x:e.min.x,ys.y=s.normal.y>0?e.max.y:e.min.y,ys.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ys)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Eo=new it;class Na{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Eo.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $i),n[s].setFromProjectionMatrix(Eo,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Na().copy(this)}}class Fl extends It{constructor(e=[],t=bi,n,s,r,a,c,h,o,d){super(e,t,n,s,r,a,c,h,o,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ol extends It{constructor(e,t,n,s,r,a,c,h,o){super(e,t,n,s,r,a,c,h,o),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ti extends It{constructor(e,t,n=fn,s,r,a,c=ut,h=ut,o,d=Gn,u=1){if(d!==Gn&&d!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const l={width:e,height:t,depth:u};super(l,s,r,a,c,h,d,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ia(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Bl extends Ti{constructor(e,t=fn,n=bi,s,r,a=ut,c=ut,h,o=Gn){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,c,h,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class kl extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wn extends si{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const h=[],o=[],d=[],u=[];let l=0,p=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Tn(o,3)),this.setAttribute("normal",new Tn(d,3)),this.setAttribute("uv",new Tn(u,2));function _(M,m,f,S,A,y,C,w,g,E,z){const N=y/g,O=C/E,W=y/2,K=C/2,I=w/2,Z=g+1,X=E+1;let R=0,F=0;const L=new Y;for(let k=0;k<X;k++){const B=k*O-K;for(let J=0;J<Z;J++){const Me=J*N-W;L[M]=Me*S,L[m]=B*A,L[f]=I,o.push(L.x,L.y,L.z),L[M]=0,L[m]=0,L[f]=w>0?1:-1,d.push(L.x,L.y,L.z),u.push(J/g),u.push(1-k/E),R+=1}}for(let k=0;k<E;k++)for(let B=0;B<g;B++){const J=l+B+Z*k,Me=l+B+Z*(k+1),Q=l+(B+1)+Z*(k+1),de=l+(B+1)+Z*k;h.push(J,Me,de),h.push(Me,Q,de),F+=6}c.addGroup(p,F,z),p+=F,l+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Xs extends si{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,c=Math.floor(n),h=Math.floor(s),o=c+1,d=h+1,u=e/c,l=t/h,p=[],_=[],M=[],m=[];for(let f=0;f<d;f++){const S=f*l-a;for(let A=0;A<o;A++){const y=A*u-r;_.push(y,-S,0),M.push(0,0,1),m.push(A/c),m.push(1-f/h)}}for(let f=0;f<h;f++)for(let S=0;S<c;S++){const A=S+o*f,y=S+o*(f+1),C=S+1+o*(f+1),w=S+1+o*f;p.push(A,y,w),p.push(y,C,w)}this.setIndex(p),this.setAttribute("position",new Tn(_,3)),this.setAttribute("normal",new Tn(M,3)),this.setAttribute("uv",new Tn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ai(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(To(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(To(s[0])){const r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ut(i){const e={};for(let t=0;t<i.length;t++){const n=Ai(i[t]);for(const s in n)e[s]=n[s]}return e}function To(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Eh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const Th={clone:Ai,merge:Ut};var Ah=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ah,this.fragmentShader=wh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=Eh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Rh extends ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qs extends es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ba,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ch extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ph extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Gl extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Hl extends Gl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const br=new it,Ao=new Y,wo=new Y;class Lh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Gt,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ao.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ao),wo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){br.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(br,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,h=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===Ki||e.reversedDepth?t.set(.5*a,0,0,.5*a+h,0,.5*c,0,.5*c+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+h,0,.5*c,0,.5*c+o,0,0,.5,.5,0,0,0,1),t.multiply(br)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const bs=new Y,Es=new Ci,an=new Y;class Vl extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bs,Es,an),an.x===1&&an.y===1&&an.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bs,Es,an.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bs,Es,an),an.x===1&&an.y===1&&an.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bs,Es,an.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const In=new Y,Ro=new Ze,Co=new Ze;class Zt extends Vl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(In.x,In.y).multiplyScalar(-e/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-e/In.z)}getViewSize(e,t){return this.getViewBounds(e,Ro,Co),t.subVectors(Co,Ro)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(tr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const h=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/o,s*=a.width/h,n*=a.height/o}const c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Wl extends Vl{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,c=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const o=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,c-=d*this.view.offsetY,h=c-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ih extends Lh{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xl extends Gl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const _i=-90,gi=1;class ma extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zt(_i,gi,e,t);s.layers=this.layers,this.add(s);const r=new Zt(_i,gi,e,t);r.layers=this.layers,this.add(r);const a=new Zt(_i,gi,e,t);a.layers=this.layers,this.add(a);const c=new Zt(_i,gi,e,t);c.layers=this.layers,this.add(c);const h=new Zt(_i,gi,e,t);h.layers=this.layers,this.add(h);const o=new Zt(_i,gi,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,h]=t;for(const o of t)this.remove(o);if(e===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Ki)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,c,h,o,d]=this.children,u=e.getRenderTarget(),l=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,l,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Dh extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Po=new it;class Nh{constructor(e,t,n=0,s=1/0){this.ray=new Nl(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Po.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Po),this}intersectObject(e,t=!0,n=[]){return _a(e,this,n,t),n.sort(Lo),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_a(e[s],this,n,t);return n.sort(Lo),n}}function Lo(i,e){return i.distance-e.distance}function _a(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,c=r.length;a<c;a++)_a(r[a],e,t,!0)}}function Io(i,e,t,n){const s=Uh(n);switch(t){case bl:return i*e;case wa:return i*e/s.components*s.byteLength;case Ra:return i*e/s.components*s.byteLength;case ei:return i*e*2/s.components*s.byteLength;case Ca:return i*e*2/s.components*s.byteLength;case El:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case Pa:return i*e*4/s.components*s.byteLength;case Rs:case Cs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ps:case Ls:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Br:case zr:return Math.max(i,16)*Math.max(e,8)/4;case Or:case kr:return Math.max(i,8)*Math.max(e,8)/2;case Gr:case Hr:case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vr:case Us:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $r:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ta:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case na:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ia:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oa:case la:case ca:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ha:case ua:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fs:case da:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uh(i){switch(i){case Gt:case vl:return{byteLength:1,components:1};case Zi:case Ml:case pn:return{byteLength:2,components:1};case Ta:case Aa:return{byteLength:2,components:4};case fn:case Ea:case tn:return{byteLength:4,components:1};case Sl:case yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ya}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ya);function ql(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fh(i){const e=new WeakMap;function t(c,h){const o=c.array,d=c.usage,u=o.byteLength,l=i.createBuffer();i.bindBuffer(h,l),i.bufferData(h,o,d),c.onUploadCallback();let p;if(o instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)p=i.HALF_FLOAT;else if(o instanceof Uint16Array)c.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=i.SHORT;else if(o instanceof Uint32Array)p=i.UNSIGNED_INT;else if(o instanceof Int32Array)p=i.INT;else if(o instanceof Int8Array)p=i.BYTE;else if(o instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:l,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,h,o){const d=h.array,u=h.updateRanges;if(i.bindBuffer(o,c),u.length===0)i.bufferSubData(o,0,d);else{u.sort((p,_)=>p.start-_.start);let l=0;for(let p=1;p<u.length;p++){const _=u[l],M=u[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++l,u[l]=M)}u.length=l+1;for(let p=0,_=u.length;p<_;p++){const M=u[p];i.bufferSubData(o,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=e.get(c);h&&(i.deleteBuffer(h.buffer),e.delete(c))}function a(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const o=e.get(c);if(o===void 0)e.set(c,t(c,h));else if(o.version<c.version){if(o.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,c,h),o.version=c.version}}return{get:s,remove:r,update:a}}var Oh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bh=`#ifdef USE_ALPHAHASH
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
#endif`,kh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vh=`#ifdef USE_AOMAP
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
#endif`,Wh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xh=`#ifdef USE_BATCHING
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
#endif`,qh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$h=`#ifdef USE_IRIDESCENCE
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
#endif`,Jh=`#ifdef USE_BUMPMAP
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
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,su=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,au=`#define PI 3.141592653589793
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
} // validated`,ou=`vec3 transformedNormal = objectNormal;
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
#endif`,lu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,du="gl_FragColor = linearToOutputTexel( gl_FragColor );",fu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pu=`#ifdef USE_ENVMAP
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
#endif`,mu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_u=`#ifdef USE_ENVMAP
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
#endif`,gu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xu=`#ifdef USE_ENVMAP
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
#endif`,vu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Su=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bu=`#ifdef USE_GRADIENTMAP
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
}`,Eu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ru=`#ifdef USE_ENVMAP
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
#endif`,Cu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Du=`PhysicalMaterial material;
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
#endif`,Nu=`uniform sampler2D dfgLUT;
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
}`,Uu=`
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
#endif`,Fu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ou=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ku=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qu=`#if defined( USE_POINTS_UV )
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
#endif`,Yu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ku=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$u=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ju=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qu=`#ifdef USE_MORPHTARGETS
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
#endif`,ju=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ed=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,td=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rd=`#ifdef USE_NORMALMAP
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
#endif`,ad=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ld=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ud=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,md=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_d=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Md=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sd=`float getShadowMask() {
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
}`,yd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bd=`#ifdef USE_SKINNING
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
#endif`,Ed=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Td=`#ifdef USE_SKINNING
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
#endif`,Ad=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pd=`#ifdef USE_TRANSMISSION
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
#endif`,Ld=`#ifdef USE_TRANSMISSION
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
#endif`,Id=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ud=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Od=`uniform sampler2D t2D;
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
}`,Bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kd=`uniform float backgroundBlurriness;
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
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hd=`#include <common>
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
}`,Vd=`#if DEPTH_PACKING == 3200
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
}`,Wd=`#define DISTANCE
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
}`,Xd=`#define DISTANCE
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
}`,qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zd=`uniform float scale;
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
}`,Kd=`uniform vec3 diffuse;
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
}`,$d=`#include <common>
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
}`,Jd=`uniform vec3 diffuse;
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
}`,Qd=`#define LAMBERT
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
}`,jd=`#define LAMBERT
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
}`,ef=`#define MATCAP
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
}`,tf=`#define MATCAP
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
}`,nf=`#define NORMAL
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
}`,sf=`#define NORMAL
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
}`,rf=`#define PHONG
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
}`,af=`#define PHONG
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
}`,of=`#define STANDARD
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
}`,lf=`#define STANDARD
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
}`,cf=`#define TOON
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
}`,hf=`#define TOON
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
}`,uf=`uniform float size;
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
}`,df=`uniform vec3 diffuse;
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
}`,ff=`#include <common>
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
}`,pf=`uniform vec3 color;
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
}`,mf=`uniform float rotation;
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
}`,_f=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Oh,alphahash_pars_fragment:Bh,alphamap_fragment:kh,alphamap_pars_fragment:zh,alphatest_fragment:Gh,alphatest_pars_fragment:Hh,aomap_fragment:Vh,aomap_pars_fragment:Wh,batching_pars_vertex:Xh,batching_vertex:qh,begin_vertex:Yh,beginnormal_vertex:Zh,bsdfs:Kh,iridescence_fragment:$h,bumpmap_pars_fragment:Jh,clipping_planes_fragment:Qh,clipping_planes_pars_fragment:jh,clipping_planes_pars_vertex:eu,clipping_planes_vertex:tu,color_fragment:nu,color_pars_fragment:iu,color_pars_vertex:su,color_vertex:ru,common:au,defaultnormal_vertex:ou,displacementmap_pars_vertex:lu,displacementmap_vertex:cu,emissivemap_fragment:hu,emissivemap_pars_fragment:uu,colorspace_fragment:du,colorspace_pars_fragment:fu,envmap_fragment:pu,envmap_common_pars_fragment:mu,envmap_pars_fragment:_u,envmap_pars_vertex:gu,envmap_physical_pars_fragment:Ru,envmap_vertex:xu,fog_vertex:vu,fog_pars_vertex:Mu,fog_fragment:Su,fog_pars_fragment:yu,gradientmap_pars_fragment:bu,lightmap_pars_fragment:Eu,lights_lambert_fragment:Tu,lights_lambert_pars_fragment:Au,lights_pars_begin:wu,lights_toon_fragment:Cu,lights_toon_pars_fragment:Pu,lights_phong_fragment:Lu,lights_phong_pars_fragment:Iu,lights_physical_fragment:Du,lights_physical_pars_fragment:Nu,lights_fragment_begin:Uu,lights_fragment_maps:Fu,lights_fragment_end:Ou,lightprobes_pars_fragment:Bu,logdepthbuf_fragment:ku,logdepthbuf_pars_fragment:zu,logdepthbuf_pars_vertex:Gu,logdepthbuf_vertex:Hu,map_fragment:Vu,map_pars_fragment:Wu,map_particle_fragment:Xu,map_particle_pars_fragment:qu,metalnessmap_fragment:Yu,metalnessmap_pars_fragment:Zu,morphinstance_vertex:Ku,morphcolor_vertex:$u,morphnormal_vertex:Ju,morphtarget_pars_vertex:Qu,morphtarget_vertex:ju,normal_fragment_begin:ed,normal_fragment_maps:td,normal_pars_fragment:nd,normal_pars_vertex:id,normal_vertex:sd,normalmap_pars_fragment:rd,clearcoat_normal_fragment_begin:ad,clearcoat_normal_fragment_maps:od,clearcoat_pars_fragment:ld,iridescence_pars_fragment:cd,opaque_fragment:hd,packing:ud,premultiplied_alpha_fragment:dd,project_vertex:fd,dithering_fragment:pd,dithering_pars_fragment:md,roughnessmap_fragment:_d,roughnessmap_pars_fragment:gd,shadowmap_pars_fragment:xd,shadowmap_pars_vertex:vd,shadowmap_vertex:Md,shadowmask_pars_fragment:Sd,skinbase_vertex:yd,skinning_pars_vertex:bd,skinning_vertex:Ed,skinnormal_vertex:Td,specularmap_fragment:Ad,specularmap_pars_fragment:wd,tonemapping_fragment:Rd,tonemapping_pars_fragment:Cd,transmission_fragment:Pd,transmission_pars_fragment:Ld,uv_pars_fragment:Id,uv_pars_vertex:Dd,uv_vertex:Nd,worldpos_vertex:Ud,background_vert:Fd,background_frag:Od,backgroundCube_vert:Bd,backgroundCube_frag:kd,cube_vert:zd,cube_frag:Gd,depth_vert:Hd,depth_frag:Vd,distance_vert:Wd,distance_frag:Xd,equirect_vert:qd,equirect_frag:Yd,linedashed_vert:Zd,linedashed_frag:Kd,meshbasic_vert:$d,meshbasic_frag:Jd,meshlambert_vert:Qd,meshlambert_frag:jd,meshmatcap_vert:ef,meshmatcap_frag:tf,meshnormal_vert:nf,meshnormal_frag:sf,meshphong_vert:rf,meshphong_frag:af,meshphysical_vert:of,meshphysical_frag:lf,meshtoon_vert:cf,meshtoon_frag:hf,points_vert:uf,points_frag:df,shadow_vert:ff,shadow_frag:pf,sprite_vert:mf,sprite_frag:_f},ge={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},ln={basic:{uniforms:Ut([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Ut([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Ut([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Ut([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Ut([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ze(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Ut([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Ut([ge.points,ge.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Ut([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Ut([ge.common,ge.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Ut([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Ut([ge.sprite,ge.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Ut([ge.common,ge.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Ut([ge.lights,ge.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};ln.physical={uniforms:Ut([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Ts={r:0,b:0,g:0},gf=new it,Yl=new Ne;Yl.set(-1,0,0,0,1,0,0,0,1);function xf(i,e,t,n,s,r){const a=new ze(0);let c=s===!0?0:1,h,o,d=null,u=0,l=null;function p(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){const y=S.backgroundBlurriness>0;A=e.get(A,y)}return A}function _(S){let A=!1;const y=p(S);y===null?m(a,c):y&&y.isColor&&(m(y,1),A=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,A){const y=p(A);y&&y.isCubeTexture?(o===void 0&&(o=new sn(new Wn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Ai(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(C,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=y,o.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(gf.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Yl),o.material.toneMapped=qe.getTransfer(y.colorSpace)!==et,(d!==y||u!==y.version||l!==i.toneMapping)&&(o.material.needsUpdate=!0,d=y,u=y.version,l=i.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new sn(new Xs(2,2),new ti({name:"BackgroundMaterial",uniforms:Ai(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=qe.getTransfer(y.colorSpace)!==et,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,l=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function m(S,A){S.getRGB(Ts,zl(i)),t.buffers.color.setClear(Ts.r,Ts.g,Ts.b,A,r)}function f(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,A=1){a.set(S),c=A,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(a,c)},render:_,addToRenderList:M,dispose:f}}function vf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null);let r=s,a=!1;function c(O,W,K,I,Z){let X=!1;const R=u(O,I,K,W);r!==R&&(r=R,o(r.object)),X=p(O,I,K,Z),X&&_(O,I,K,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(O,W,K,I),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function h(){return i.createVertexArray()}function o(O){return i.bindVertexArray(O)}function d(O){return i.deleteVertexArray(O)}function u(O,W,K,I){const Z=I.wireframe===!0;let X=n[W.id];X===void 0&&(X={},n[W.id]=X);const R=O.isInstancedMesh===!0?O.id:0;let F=X[R];F===void 0&&(F={},X[R]=F);let L=F[K.id];L===void 0&&(L={},F[K.id]=L);let k=L[Z];return k===void 0&&(k=l(h()),L[Z]=k),k}function l(O){const W=[],K=[],I=[];for(let Z=0;Z<t;Z++)W[Z]=0,K[Z]=0,I[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:K,attributeDivisors:I,object:O,attributes:{},index:null}}function p(O,W,K,I){const Z=r.attributes,X=W.attributes;let R=0;const F=K.getAttributes();for(const L in F)if(F[L].location>=0){const B=Z[L];let J=X[L];if(J===void 0&&(L==="instanceMatrix"&&O.instanceMatrix&&(J=O.instanceMatrix),L==="instanceColor"&&O.instanceColor&&(J=O.instanceColor)),B===void 0||B.attribute!==J||J&&B.data!==J.data)return!0;R++}return r.attributesNum!==R||r.index!==I}function _(O,W,K,I){const Z={},X=W.attributes;let R=0;const F=K.getAttributes();for(const L in F)if(F[L].location>=0){let B=X[L];B===void 0&&(L==="instanceMatrix"&&O.instanceMatrix&&(B=O.instanceMatrix),L==="instanceColor"&&O.instanceColor&&(B=O.instanceColor));const J={};J.attribute=B,B&&B.data&&(J.data=B.data),Z[L]=J,R++}r.attributes=Z,r.attributesNum=R,r.index=I}function M(){const O=r.newAttributes;for(let W=0,K=O.length;W<K;W++)O[W]=0}function m(O){f(O,0)}function f(O,W){const K=r.newAttributes,I=r.enabledAttributes,Z=r.attributeDivisors;K[O]=1,I[O]===0&&(i.enableVertexAttribArray(O),I[O]=1),Z[O]!==W&&(i.vertexAttribDivisor(O,W),Z[O]=W)}function S(){const O=r.newAttributes,W=r.enabledAttributes;for(let K=0,I=W.length;K<I;K++)W[K]!==O[K]&&(i.disableVertexAttribArray(K),W[K]=0)}function A(O,W,K,I,Z,X,R){R===!0?i.vertexAttribIPointer(O,W,K,Z,X):i.vertexAttribPointer(O,W,K,I,Z,X)}function y(O,W,K,I){M();const Z=I.attributes,X=K.getAttributes(),R=W.defaultAttributeValues;for(const F in X){const L=X[F];if(L.location>=0){let k=Z[F];if(k===void 0&&(F==="instanceMatrix"&&O.instanceMatrix&&(k=O.instanceMatrix),F==="instanceColor"&&O.instanceColor&&(k=O.instanceColor)),k!==void 0){const B=k.normalized,J=k.itemSize,Me=e.get(k);if(Me===void 0)continue;const Q=Me.buffer,de=Me.type,Se=Me.bytesPerElement,Ce=de===i.INT||de===i.UNSIGNED_INT||k.gpuType===Ea;if(k.isInterleavedBufferAttribute){const xe=k.data,Fe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,dt=k.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Le=0;Le<L.locationSize;Le++)f(L.location+Le,xe.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Le=0;Le<L.locationSize;Le++)m(L.location+Le);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Le=0;Le<L.locationSize;Le++)A(L.location+Le,J/L.locationSize,de,B,Fe*Se,(dt+J/L.locationSize*Le)*Se,Ce)}else{if(k.isInstancedBufferAttribute){for(let xe=0;xe<L.locationSize;xe++)f(L.location+xe,k.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let xe=0;xe<L.locationSize;xe++)m(L.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let xe=0;xe<L.locationSize;xe++)A(L.location+xe,J/L.locationSize,de,B,J*Se,J/L.locationSize*xe*Se,Ce)}}else if(R!==void 0){const B=R[F];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(L.location,B);break;case 3:i.vertexAttrib3fv(L.location,B);break;case 4:i.vertexAttrib4fv(L.location,B);break;default:i.vertexAttrib1fv(L.location,B)}}}}S()}function C(){z();for(const O in n){const W=n[O];for(const K in W){const I=W[K];for(const Z in I){const X=I[Z];for(const R in X)d(X[R].object),delete X[R];delete I[Z]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;const W=n[O.id];for(const K in W){const I=W[K];for(const Z in I){const X=I[Z];for(const R in X)d(X[R].object),delete X[R];delete I[Z]}}delete n[O.id]}function g(O){for(const W in n){const K=n[W];for(const I in K){const Z=K[I];if(Z[O.id]===void 0)continue;const X=Z[O.id];for(const R in X)d(X[R].object),delete X[R];delete Z[O.id]}}}function E(O){for(const W in n){const K=n[W],I=O.isInstancedMesh===!0?O.id:0,Z=K[I];if(Z!==void 0){for(const X in Z){const R=Z[X];for(const F in R)d(R[F].object),delete R[F];delete Z[X]}delete K[I],Object.keys(K).length===0&&delete n[W]}}}function z(){N(),a=!0,r!==s&&(r=s,o(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:z,resetDefaultState:N,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function Mf(i,e,t){let n;function s(h){n=h}function r(h,o){i.drawArrays(n,h,o),t.update(o,n,1)}function a(h,o,d){d!==0&&(i.drawArraysInstanced(n,h,o,d),t.update(o,n,d))}function c(h,o,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,o,0,d);let l=0;for(let p=0;p<d;p++)l+=o[p];t.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function Sf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==cn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(g){const E=g===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Gt&&g!==tn&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp";const d=h(o);d!==o&&(Ie("WebGLRenderer:",o,"not supported, using",d,"instead."),o=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:c,precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:y,maxSamples:C,samples:w}}function yf(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Nn,c=new Ne,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){const p=u.length!==0||l||n!==0||s;return s=l,n=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){t=d(u,l,0)},this.setState=function(u,l,p){const _=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?d(null):o();else{const S=r?0:n,A=S*4;let y=f.clippingState||null;h.value=y,y=d(_,l,A,p);for(let C=0;C!==A;++C)y[C]=t[C];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function o(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,l,p,_){const M=u!==null?u.length:0;let m=null;if(M!==0){if(m=h.value,_!==!0||m===null){const f=p+M*4,S=l.matrixWorldInverse;c.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,y=p;A!==M;++A,y+=4)a.copy(u[A]).applyMatrix4(S,c),a.normal.toArray(m,y),m[y+3]=a.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}class Ua extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Mi});r.uniforms.tEquirect.value=t;const a=new sn(s,r),c=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Ot),new ma(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Do=256,bf=3,Ef=20,Zl=256,Kl=16,Tf=3,Af=new Y,wf=new ze;class zs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ma(1,10,null),this._boxMesh=new sn(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:c=Af}=r,h=this._renderer;this._setSize(a);const o=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=h.autoClear,l=h.autoClearColor,p=h.autoClearDepth,_=h.autoClearStencil,M=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,M===null&&(e.background=h.getClearColor(wf));const m=new ma(n,s,d);return m.position.copy(c),m.update(h,e),h.autoClear=u,h.autoClearColor=l,h.autoClearDepth=p,h.autoClearStencil=_,e.background=M,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Do,Qc(e))}_fromTexture(e,t){e.mapping===bi||e.mapping===qi?this._setSize(e.image.length===0?Do:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=No(e,!1,!1),n=Math.log2(e)-bf;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=No(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bi||e.mapping===qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rf(),this._integrationMaterial=Cf());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kl);for(let a=0;a<=n;a++){const c=zs.lodToRoughness(a,n);if(a>n-Tf)r.roughness.value=c,this._renderCube(e,a,this._integrationMaterial);else{const h=c>0?Math.log2(t)+.5*Math.log2(6/(Zl*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=h,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pf());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function No(i,e,t){return new Ua(i,{minFilter:Bn,generateMipmaps:e,type:pn,colorSpace:Os,depthBuffer:t})}function ts(i,e,t){return new ti({name:i,uniforms:e,vertexShader:ke.cube_vert,fragmentShader:t,side:Bt,blending:Mi,depthTest:!1,depthWrite:!1})}function Rf(){return ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zl}u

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
	`)}function Cf(){return ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kl}},`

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
	`)}function Pf(){return ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ef}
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
	`)}function Uo(){return ts("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fo(){return ts("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lf(i){let e=new WeakMap,t=new WeakMap,n=null;function s(l,p=!1){return l==null?null:p?a(l):r(l)}function r(l){if(l&&l.isTexture){const p=l.mapping;if(p===Js||p===Qs)if(e.has(l)){const _=e.get(l).texture;return c(_,l.mapping)}else{const _=l.image;if(_&&_.height>0){const M=new Ua(_.height);return M.fromEquirectangularTexture(i,l),e.set(l,M),l.addEventListener("dispose",o),c(M.texture,l.mapping)}else return null}}return l}function a(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){const p=l.mapping,_=p===Js||p===Qs,M=p===bi||p===qi;if(_||M){let m=t.get(l);const f=m!==void 0?m.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return n===null&&(n=new zs(i)),m=_?n.fromEquirectangular(l,m):n.fromCubemap(l,m),m.texture.pmremVersion=l.pmremVersion,t.set(l,m),m.texture;if(m!==void 0)return m.texture;{const S=l.image;return _&&S&&S.height>0||M&&S&&h(S)?(n===null&&(n=new zs(i)),m=_?n.fromEquirectangular(l):n.fromCubemap(l),m.texture.pmremVersion=l.pmremVersion,t.set(l,m),l.addEventListener("dispose",d),m.texture):null}}}return l}function c(l,p){return p===Js?l.mapping=bi:p===Qs&&(l.mapping=qi),l}function h(l){let p=0;const _=6;for(let M=0;M<_;M++)l[M]!==void 0&&p++;return p===_}function o(l){const p=l.target;p.removeEventListener("dispose",o);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function d(l){const p=l.target;p.removeEventListener("dispose",d);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function If(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Is("WebGLRenderer: "+n+" extension not supported."),s}}}function Df(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function c(_){h(_.target)}function h(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",c),delete s[_.id],a.unregister(_);const M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function o(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",c),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function d(_){const M=_.attributes;for(const m in M)e.update(M[m],i.ARRAY_BUFFER)}function u(_){const M=_.index,m=_.attributes.position;let f=0;if(m===void 0)return;const S=M!==null?M.array.length:m.array.length/3-1,A=m.count>=65535?Dl:Il,y=new A(Math.ceil(S/3)*6,1),C=y.array;if(M!==null){const g=M.array;f=M.version;for(let E=0,z=0;E<S;E+=3){const N=g[E+0],O=g[E+1],W=g[E+2];C[z++]=N,C[z++]=O,C[z++]=O,C[z++]=W,C[z++]=W,C[z++]=N}}else{f=m.version;for(let g=0,E=0;g<S;g+=3){const z=g+0,N=g+1,O=g+2;C[E++]=z,C[E++]=N,C[E++]=N,C[E++]=O,C[E++]=O,C[E++]=z}}y.version=f;const w=r.get(_);w&&e.remove(w),r.set(_,y)}function l(_){const M=r.get(_);if(M){const m=_.index;m!==null&&M.version<m.version&&u(_)}else u(_);return r.get(_)}function p(){for(const _ in s){const M=s[_].deref();M!==void 0&&h(M)}}return{get:o,update:d,getWireframeAttribute:l,dispose:p}}function Nf(i,e,t){let n;function s(u){n=u}let r,a;function c(u){r=u.type,a=u.bytesPerElement}function h(u,l){i.drawElements(n,l,r,u*a),t.update(l,n,1)}function o(u,l,p){p!==0&&(i.drawElementsInstanced(n,l,r,u*a,p),t.update(l,n,p))}function d(u,l,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,u,0,p);let M=0;for(let m=0;m<p;m++)M+=l[m];t.update(M,n,1)}this.setMode=s,this.setIndex=c,this.render=h,this.renderInstances=o,this.renderMultiDraw=d}function Uf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ff(i,e,t){const n=new WeakMap,s=new ht;function r(a,c,h){const o=a.morphTargetInfluences,d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=d!==void 0?d.length:0;let l=n.get(c);if(l===void 0||l.count!==u){let z=function(){g.dispose(),n.delete(c),c.removeEventListener("dispose",z)};l!==void 0&&l.texture.dispose();const p=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],f=c.morphAttributes.normal||[],S=c.morphAttributes.color||[];let A=0;p===!0&&(A=1),_===!0&&(A=2),M===!0&&(A=3);let y=c.attributes.position.count*A,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const w=new Float32Array(y*C*4*u),g=new Cl(w,y,C,u);g.type=tn,g.needsUpdate=!0;const E=A*4;for(let N=0;N<u;N++){const O=m[N],W=f[N],K=S[N],I=y*C*4*N;for(let Z=0;Z<O.count;Z++){const X=Z*E;p===!0&&(s.fromBufferAttribute(O,Z),w[I+X+0]=s.x,w[I+X+1]=s.y,w[I+X+2]=s.z,w[I+X+3]=0),_===!0&&(s.fromBufferAttribute(W,Z),w[I+X+4]=s.x,w[I+X+5]=s.y,w[I+X+6]=s.z,w[I+X+7]=0),M===!0&&(s.fromBufferAttribute(K,Z),w[I+X+8]=s.x,w[I+X+9]=s.y,w[I+X+10]=s.z,w[I+X+11]=K.itemSize===4?s.w:1)}}l={count:u,texture:g,size:new Ze(y,C)},n.set(c,l),c.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let M=0;M<o.length;M++)p+=o[M];const _=c.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",o)}h.getUniforms().setValue(i,"morphTargetsTexture",l.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function Of(i,e,t,n,s){let r=new WeakMap;function a(o){const d=s.render.frame,u=o.geometry,l=e.get(o,u);if(r.get(l)!==d&&(e.update(l),r.set(l,d)),o.isInstancedMesh&&(o.hasEventListener("dispose",h)===!1&&o.addEventListener("dispose",h),r.get(o)!==d&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,d))),o.isSkinnedMesh){const p=o.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return l}function c(){r=new WeakMap}function h(o){const d=o.target;d.removeEventListener("dispose",h),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:c}}const Bf={[ul]:"LINEAR_TONE_MAPPING",[dl]:"REINHARD_TONE_MAPPING",[fl]:"CINEON_TONE_MAPPING",[pl]:"ACES_FILMIC_TONE_MAPPING",[_l]:"AGX_TONE_MAPPING",[gl]:"NEUTRAL_TONE_MAPPING",[ml]:"CUSTOM_TONE_MAPPING"};function kf(i,e,t,n,s,r){const a=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let c=null,h=null,o=null;const d=new si;d.setAttribute("position",new Tn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Tn([0,2,0,0,2,0],2));const u=new Rh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new sn(d,u),p=new Wl(-1,1,1,-1,0,1);let _=null,M=null,m=!1,f,S=null,A=[],y=!1;this.setSize=function(C,w){a.setSize(C,w),c!==null&&c.setSize(C,w),h!==null&&h.setSize(C,w);for(let g=0;g<A.length;g++){const E=A[g];E.setSize&&E.setSize(C,w)}},this.setEffects=function(C){A=C,y=A.length>0&&A[0].isRenderPass===!0;const w=a.width,g=a.height;A.length>0&&c===null&&(c=new dn(w,g,{type:pn,depthBuffer:!1,stencilBuffer:!1}),h=new dn(w,g,{type:pn,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&A.some(z=>z.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&o===null&&(o=new Ti(w,g),r===!0&&(o.format=kn,o.type=Ei)),a.dispose(),a.depthTexture=E?o:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let z=0;z<A.length;z++){const N=A[z];N.setSize&&N.setSize(w,g),E&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(o)}},this.begin=function(C,w){if(m||C.toneMapping===bn&&A.length===0)return!1;if(S=w,w!==null){const g=w.width,E=w.height;(a.width!==g||a.height!==E)&&this.setSize(g,E)}return y===!1&&C.setRenderTarget(a),f=C.toneMapping,C.toneMapping=bn,!0},this.hasRenderPass=function(){return y},this.end=function(C,w){C.toneMapping=f,m=!0;let g=a,E=c;for(let z=0;z<A.length;z++){const N=A[z];N.enabled!==!1&&(N.render(C,E,g,w),N.needsSwap!==!1&&(g=E,E=E===c?h:c))}if(_!==C.outputColorSpace||M!==C.toneMapping){_=C.outputColorSpace,M=C.toneMapping,u.defines={},qe.getTransfer(_)===et&&(u.defines.SRGB_TRANSFER="");const z=Bf[M];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,C.setRenderTarget(S),C.render(l,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),d.dispose(),u.dispose()}}const $l=new It,Jl=new Ti(1,1),Ql=new Bl(1),jl=new Cl,ec=new ah,tc=new Fl,Oo=[],Bo=[],ko=new Float32Array(16),zo=new Float32Array(9),Go=new Float32Array(4);function Pi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Oo[s];if(r===void 0&&(r=new Float32Array(s),Oo[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ys(i,e){let t=Bo[e];t===void 0&&(t=new Int32Array(e),Bo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function Hf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function Vf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function Wf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(vt(t,n))return;Go.set(n),i.uniformMatrix2fv(this.addr,!1,Go),Mt(t,n)}}function Xf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(vt(t,n))return;zo.set(n),i.uniformMatrix3fv(this.addr,!1,zo),Mt(t,n)}}function qf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(vt(t,n))return;ko.set(n),i.uniformMatrix4fv(this.addr,!1,ko),Mt(t,n)}}function Yf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function Kf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function $f(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function Jf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function jf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function Zs(i){return i.version===0&&(i.compareFunction=wl,i.needsUpdate=!0),i}function tp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zs(Jl):r=$l,t.setTexture2D(e||r,s)}function np(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ec,s)}function ip(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zs(Ql):r=tc,t.setTextureCube(e||r,s)}function sp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jl,s)}function rp(i){switch(i){case 5126:return zf;case 35664:return Gf;case 35665:return Hf;case 35666:return Vf;case 35674:return Wf;case 35675:return Xf;case 35676:return qf;case 5124:case 35670:return Yf;case 35667:case 35671:return Zf;case 35668:case 35672:return Kf;case 35669:case 35673:return $f;case 5125:return Jf;case 36294:return Qf;case 36295:return jf;case 36296:return ep;case 35678:case 36198:case 36298:case 36306:case 35682:return tp;case 35679:case 36299:case 36307:return np;case 35680:case 36300:case 36308:case 36293:return ip;case 36289:case 36303:case 36311:case 36292:return sp}}function ap(i,e){i.uniform1fv(this.addr,e)}function op(i,e){const t=Pi(e,this.size,2);i.uniform2fv(this.addr,t)}function lp(i,e){const t=Pi(e,this.size,3);i.uniform3fv(this.addr,t)}function cp(i,e){const t=Pi(e,this.size,4);i.uniform4fv(this.addr,t)}function hp(i,e){const t=Pi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function up(i,e){const t=Pi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dp(i,e){const t=Pi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fp(i,e){i.uniform1iv(this.addr,e)}function pp(i,e){i.uniform2iv(this.addr,e)}function mp(i,e){i.uniform3iv(this.addr,e)}function _p(i,e){i.uniform4iv(this.addr,e)}function gp(i,e){i.uniform1uiv(this.addr,e)}function xp(i,e){i.uniform2uiv(this.addr,e)}function vp(i,e){i.uniform3uiv(this.addr,e)}function Mp(i,e){i.uniform4uiv(this.addr,e)}function Sp(i,e,t){const n=this.cache,s=e.length,r=Ys(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zs(Jl):a=$l;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function yp(i,e,t){const n=this.cache,s=e.length,r=Ys(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ec,r[a])}function bp(i,e,t){const n=this.cache,s=e.length,r=Ys(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zs(Ql):a=tc;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function Ep(i,e,t){const n=this.cache,s=e.length,r=Ys(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jl,r[a])}function Tp(i){switch(i){case 5126:return ap;case 35664:return op;case 35665:return lp;case 35666:return cp;case 35674:return hp;case 35675:return up;case 35676:return dp;case 5124:case 35670:return fp;case 35667:case 35671:return pp;case 35668:case 35672:return mp;case 35669:case 35673:return _p;case 5125:return gp;case 36294:return xp;case 36295:return vp;case 36296:return Mp;case 35678:case 36198:case 36298:case 36306:case 35682:return Sp;case 35679:case 36299:case 36307:return yp;case 35680:case 36300:case 36308:case 36293:return bp;case 36289:case 36303:case 36311:case 36292:return Ep}}class Ap{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rp(t.type)}}class wp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tp(t.type)}}class Rp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const c=s[r];c.setValue(e,t[c.id],n)}}}const Er=/(\w+)(\])?(\[|\.)?/g;function Ho(i,e){i.seq.push(e),i.map[e.id]=e}function Cp(i,e,t){const n=i.name,s=n.length;for(Er.lastIndex=0;;){const r=Er.exec(n),a=Er.lastIndex;let c=r[1];const h=r[2]==="]",o=r[3];if(h&&(c=c|0),o===void 0||o==="["&&a+2===s){Ho(t,o===void 0?new Ap(c,i,e):new wp(c,i,e));break}else{let u=t.map[c];u===void 0&&(u=new Rp(c),Ho(t,u)),t=u}}}class Ds{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const c=e.getActiveUniform(t,a),h=e.getUniformLocation(t,c.name);Cp(c,h,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const c=t[r],h=n[c.id];h.needsUpdate!==!1&&c.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Vo(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Pp=37297;let Lp=0;function Ip(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}const Wo=new Ne;function Dp(i){qe._getMatrix(Wo,qe.workingColorSpace,i);const e=`mat3( ${Wo.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case Bs:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xo(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ip(i.getShaderSource(e),c)}else return r}function Np(i,e){const t=Dp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Up={[ul]:"Linear",[dl]:"Reinhard",[fl]:"Cineon",[pl]:"ACESFilmic",[_l]:"AgX",[gl]:"Neutral",[ml]:"Custom"};function Fp(i,e){const t=Up[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const As=new Y;function Op(){qe.getLuminanceCoefficients(As);const i=As.x.toFixed(4),e=As.y.toFixed(4),t=As.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zi).join(`
`)}function kp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function zi(i){return i!==""}function qo(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yo(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ga(i){return i.replace(Gp,Hp)}function Hp(i,e){const t=ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ga(t)}const Vp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zo(i){return i.replace(Vp,Wp)}function Wp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ko(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Xp={[Gi]:"SHADOWMAP_TYPE_PCF",[ki]:"SHADOWMAP_TYPE_VSM"};function qp(i){return Xp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Yp={[qi]:"ENVMAP_MODE_REFRACTION"};function Zp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Kp={[ba]:"ENVMAP_BLENDING_MULTIPLY",[Uc]:"ENVMAP_BLENDING_MIX",[Fc]:"ENVMAP_BLENDING_ADD"};function $p(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kp[i.combine]||"ENVMAP_BLENDING_NONE"}function Jp(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,c=t.fragmentShader;const h=qp(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Zp(t),u=$p(t),l=Bp(t),p=kp(r),_=s.createProgram();let M,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zi).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zi).join(`
`),m.length>0&&(m+=`
`)):(M=[Ko(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zi).join(`
`),m=[Ko(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bn?"#define TONE_MAPPING":"",t.toneMapping!==bn?ke.tonemapping_pars_fragment:"",t.toneMapping!==bn?Fp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Np("linearToOutputTexel",t.outputColorSpace),Op(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zi).join(`
`)),a=ga(a),a=qo(a,t),a=Yo(a,t),c=ga(c),c=qo(c,t),c=Yo(c,t),a=Zo(a),c=Zo(c),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===io?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=f+M+a,A=f+m+c,y=Vo(s,s.VERTEX_SHADER,S),C=Vo(s,s.FRAGMENT_SHADER,A);s.attachShader(_,y),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(N){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(y)||"",K=s.getShaderInfoLog(C)||"",I=O.trim(),Z=W.trim(),X=K.trim();let R=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,y,C);else{const L=Xo(s,y,"vertex"),k=Xo(s,C,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+I+`
`+L+`
`+k)}else I!==""?Ie("WebGLProgram: Program Info Log:",I):(Z===""||X==="")&&(F=!1);F&&(N.diagnostics={runnable:R,programLog:I,vertexShader:{log:Z,prefix:M},fragmentShader:{log:X,prefix:m}})}s.deleteShader(y),s.deleteShader(C),g=new Ds(s,_),E=zp(s,_)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(_,Pp)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lp++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=C,this}let Qp=0;class jp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new em(e),t.set(e,n)),n}}class em{constructor(e){this.id=Qp++,this.code=e,this.usedTimes=0}}function tm(i){return i===ei||i===Us||i===Fs}function nm(i,e,t,n,s,r){const a=new Da,c=new jp,h=new Set,o=[],d=new Map,u=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return h.add(g),g===0?"uv":`uv${g}`}function _(g,E,z,N,O,W){const K=N.fog,I=O.geometry,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?N.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,R=e.get(g.envMap||Z,X),F=l[g.type];let L=n.precision;g.precision!==null&&(L=n.getMaxPrecision(g.precision),L!==g.precision&&Ie("WebGLProgram.getParameters:",g.precision,"not supported, using",L,"instead."));const k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,B=k!==void 0?k.length:0;let J=0;I.morphAttributes.position!==void 0&&(J=1),I.morphAttributes.normal!==void 0&&(J=2),I.morphAttributes.color!==void 0&&(J=3);let Me,Q,de,Se;if(F){const _e=ln[F];Me=_e.vertexShader,Q=_e.fragmentShader}else{Me=g.vertexShader,Q=g.fragmentShader;const _e=c.getVertexShaderStage(g),je=c.getFragmentShaderStage(g);c.update(g,_e,je),de=_e.id,Se=je.id}const Ce=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Fe=O.isInstancedMesh===!0,dt=O.isBatchedMesh===!0,Le=!!g.map,Qe=!!g.matcap,tt=!!R,Ge=tt&&R.isPMREMTexture===!0,At=!!g.aoMap,mt=!!g.lightMap,Ft=!!g.bumpMap&&g.wireframe===!1,ot=!!g.normalMap,rn=!!g.displacementMap,St=!!g.emissiveMap,Ht=!!g.metalnessMap,Vt=!!g.roughnessMap,Wt=g.anisotropy>0,U=g.clearcoat>0,Xt=g.diffuseRoughness>0,rt=g.dispersion>0,at=g.retroreflectivity>0,me=g.iridescence>0,_t=g.sheen>0,Pe=g.transmission>0,De=Wt&&!!g.anisotropyMap,T=U&&!!g.clearcoatMap,x=U&&!!g.clearcoatNormalMap,H=U&&!!g.clearcoatRoughnessMap,se=Xt&&!!g.diffuseRoughnessMap,ie=me&&!!g.iridescenceMap,oe=me&&!!g.iridescenceThicknessMap,fe=_t&&!!g.sheenColorMap,ee=_t&&!!g.sheenRoughnessMap,te=!!g.specularMap,ce=!!g.specularColorMap,P=!!g.specularIntensityMap,ne=Pe&&!!g.transmissionMap,$=Pe&&!!g.thicknessMap,he=!!g.gradientMap,ae=!!g.alphaMap,le=g.alphaTest>0,Ae=!!g.alphaHash,Be=!!g.extensions;let re=bn;g.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(re=i.toneMapping);const Re=Ge?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,Oe={shaderID:F,shaderType:g.type,shaderName:g.name,vertexShader:Me,fragmentShader:Q,defines:g.defines,customVertexShaderID:de,customFragmentShaderID:Se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:L,batching:dt,batchingColor:dt&&O._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&O.instanceColor!==null,instancingMorph:Fe&&O.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Le,matcap:Qe,envMap:tt,envMapMode:tt&&R.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Re.length-1:null,envMapSize:Ge?Re[0].width:null,aoMap:At,lightMap:mt,bumpMap:Ft,normalMap:ot,displacementMap:rn,emissiveMap:St,normalMapObjectSpace:ot&&g.normalMapType===kc,normalMapTangentSpace:ot&&g.normalMapType===fa,packedNormalMap:ot&&g.normalMapType===fa&&tm(g.normalMap.format),metalnessMap:Ht,roughnessMap:Vt,anisotropy:Wt,anisotropyMap:De,clearcoat:U,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:H,diffuseRoughness:Xt,diffuseRoughnessMap:se,dispersion:rt,retroreflection:at,iridescence:me,iridescenceMap:ie,iridescenceThicknessMap:oe,sheen:_t,sheenColorMap:fe,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ce,specularIntensityMap:P,transmission:Pe,transmissionMap:ne,thicknessMap:$,gradientMap:he,opaque:g.transparent===!1&&g.blending===Hi&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:le,alphaHash:Ae,combine:g.combine,mapUv:Le&&p(g.map.channel),aoMapUv:At&&p(g.aoMap.channel),lightMapUv:mt&&p(g.lightMap.channel),bumpMapUv:Ft&&p(g.bumpMap.channel),normalMapUv:ot&&p(g.normalMap.channel),displacementMapUv:rn&&p(g.displacementMap.channel),emissiveMapUv:St&&p(g.emissiveMap.channel),metalnessMapUv:Ht&&p(g.metalnessMap.channel),roughnessMapUv:Vt&&p(g.roughnessMap.channel),anisotropyMapUv:De&&p(g.anisotropyMap.channel),clearcoatMapUv:T&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(g.sheenRoughnessMap.channel),specularMapUv:te&&p(g.specularMap.channel),specularColorMapUv:ce&&p(g.specularColorMap.channel),specularIntensityMapUv:P&&p(g.specularIntensityMap.channel),transmissionMapUv:ne&&p(g.transmissionMap.channel),thicknessMapUv:$&&p(g.thicknessMap.channel),alphaMapUv:ae&&p(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ot||Wt),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(Le||ae),fog:!!K,useFog:g.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&ot===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:J,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:W.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Le&&g.map.isVideoTexture===!0&&qe.getTransfer(g.map.colorSpace)===et,decodeVideoTextureEmissive:St&&g.emissiveMap.isVideoTexture===!0&&qe.getTransfer(g.emissiveMap.colorSpace)===et,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Sn,flipSided:g.side===Bt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Be&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&g.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Oe.vertexUv1s=h.has(1),Oe.vertexUv2s=h.has(2),Oe.vertexUv3s=h.has(3),h.clear(),Oe}function M(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const z in g.defines)E.push(z),E.push(g.defines[z]);return g.isRawShaderMaterial===!1&&(m(E,g),f(E,g),E.push(i.outputColorSpace)),E.push(g.customProgramCacheKey),E.join()}function m(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function f(g,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){const E=l[g.type];let z;if(E){const N=ln[E];z=Th.clone(N.uniforms)}else z=g.uniforms;return z}function A(g,E){let z=d.get(E);return z!==void 0?++z.usedTimes:(z=new Jp(i,E,g,s),o.push(z),d.set(E,z)),z}function y(g){if(--g.usedTimes===0){const E=o.indexOf(g);o[E]=o[o.length-1],o.pop(),d.delete(g.cacheKey),g.destroy()}}function C(g){c.remove(g)}function w(){c.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:A,releaseProgram:y,releaseShaderCache:C,programs:o,dispose:w}}function im(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,h){i.get(a)[c]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $o(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jo(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(l){let p=0;return l.isInstancedMesh&&(p+=2),l.isSkinnedMesh&&(p+=1),p}function c(l,p,_,M,m,f){let S=i[e];return S===void 0?(S={id:l.id,object:l,geometry:p,material:_,materialVariant:a(l),groupOrder:M,renderOrder:l.renderOrder,z:m,group:f},i[e]=S):(S.id=l.id,S.object=l,S.geometry=p,S.material=_,S.materialVariant=a(l),S.groupOrder=M,S.renderOrder=l.renderOrder,S.z=m,S.group=f),e++,S}function h(l,p,_,M,m,f,S){S.reversedDepth===!0&&(m=-m);const A=c(l,p,_,M,m,f);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):t.push(A)}function o(l,p,_,M,m,f){const S=c(l,p,_,M,m,f);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function d(l,p){t.length>1&&t.sort(l||sm),n.length>1&&n.sort(p||$o),s.length>1&&s.sort(p||$o)}function u(){for(let l=e,p=i.length;l<p;l++){const _=i[l];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:o,finish:u,sort:d}}function rm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Jo,i.set(n,[a])):s>=r.length?(a=new Jo,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function am(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new ze};break;case"SpotLight":t={position:new Y,direction:new Y,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function om(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let lm=0;function cm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hm(i){const e=new am,t=om(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new Y);const s=new Y,r=new it,a=new it;function c(o){let d=0,u=0,l=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let p=0,_=0,M=0,m=0,f=0,S=0,A=0,y=0,C=0,w=0,g=0,E=0,z=0,N=0;o.sort(cm);for(let W=0,K=o.length;W<K;W++){const I=o[W],Z=I.color,X=I.intensity,R=I.distance;let F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ei?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=Z.r*X,u+=Z.g*X,l+=Z.b*X;else if(I.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(I.sh.coefficients[L],X);N++}else if(I.isSunLight){const L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const k=I.shadow,B=t.get(I);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[_]=B,n.sunShadowMap[_]=F;const J=k.getViewportCount();for(let Me=0;Me<J;Me++)n.sunShadowMatrix[M+Me]=k.getMatrix(Me),n.sunShadowCascade[M+Me]=k._cascadeData[Me];M+=J,_++}n.sun[p]=L,p++}else if(I.isDirectionalLight){const L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const k=I.shadow,B=t.get(I);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=I.shadow.matrix,C++}n.directional[m]=L,m++}else if(I.isSpotLight){const L=e.get(I);L.position.setFromMatrixPosition(I.matrixWorld),L.color.copy(Z).multiplyScalar(X),L.distance=R,L.coneCos=Math.cos(I.angle),L.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),L.decay=I.decay,n.spot[S]=L;const k=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,k.updateMatrices(I),I.castShadow&&z++),n.spotLightMatrix[S]=k.matrix,I.castShadow){const B=t.get(I);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[S]=B,n.spotShadowMap[S]=F,g++}S++}else if(I.isRectAreaLight){const L=e.get(I);L.color.copy(Z).multiplyScalar(X),L.halfWidth.set(I.width*.5,0,0),L.halfHeight.set(0,I.height*.5,0),n.rectArea[A]=L,A++}else if(I.isPointLight){const L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),L.distance=I.distance,L.decay=I.decay,I.castShadow){const k=I.shadow,B=t.get(I);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[f]=B,n.pointShadowMap[f]=F,n.pointShadowMatrix[f]=I.shadow.matrix,w++}n.point[f]=L,f++}else if(I.isHemisphereLight){const L=e.get(I);L.skyColor.copy(I.color).multiplyScalar(X),L.groundColor.copy(I.groundColor).multiplyScalar(X),n.hemi[y]=L,y++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=l;const O=n.hash;(O.sunLength!==p||O.directionalLength!==m||O.pointLength!==f||O.spotLength!==S||O.rectAreaLength!==A||O.hemiLength!==y||O.numSunShadows!==_||O.numDirectionalShadows!==C||O.numPointShadows!==w||O.numSpotShadows!==g||O.numSpotMaps!==E||O.numLightProbes!==N)&&(n.sun.length=p,n.directional.length=m,n.spot.length=S,n.rectArea.length=A,n.point.length=f,n.hemi.length=y,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-z,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=N,O.sunLength=p,O.directionalLength=m,O.pointLength=f,O.spotLength=S,O.rectAreaLength=A,O.hemiLength=y,O.numSunShadows=_,O.numDirectionalShadows=C,O.numPointShadows=w,O.numSpotShadows=g,O.numSpotMaps=E,O.numLightProbes=N,n.version=lm++)}function h(o,d){let u=0,l=0,p=0,_=0,M=0,m=0;const f=d.matrixWorldInverse;for(let S=0,A=o.length;S<A;S++){const y=o[S];if(y.isSunLight){const C=n.sun[u];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(f),u++}else if(y.isDirectionalLight){const C=n.directional[l];C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),l++}else if(y.isSpotLight){const C=n.spot[_];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),_++}else if(y.isRectAreaLight){const C=n.rectArea[M];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){const C=n.point[p];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){const C=n.hemi[m];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(f),m++}}}return{setup:c,setupView:h,state:n}}function Qo(i){const e=new hm(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function c(u){n.push(u)}function h(){e.setup(t),s.sort((u,l)=>u.priority-l.priority||u.id-l.id)}function o(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:o,pushLight:a,pushShadow:c}}function um(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let c;return a===void 0?(c=new Qo(i),e.set(s,[c])):r>=a.length?(c=new Qo(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}const dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fm=`uniform sampler2D shadow_pass;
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
}`,pm=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],mm=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],jo=new it,Bi=new Y,Tr=new Y;function _m(i,e,t){let n=new $i;const s=new Ze,r=new Ze,a=new ht,c=new Ch,h=new Ph,o={},d=t.maxTextureSize,u={[jn]:Bt,[Bt]:jn,[Sn]:Sn},l=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:dm,fragmentShader:fm}),p=l.clone();p.defines.HORIZONTAL_PASS=1;const _=new si;_.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new sn(_,l),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gi;let f=this.type;this.render=function(w,g,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===_c&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gi);const z=i.getRenderTarget(),N=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Mi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const K=f!==this.type;K&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Z=>Z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Z=w.length;I<Z;I++){const X=w[I],R=X.shadow;if(R===void 0){Ie("WebGLShadowMap:",X,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);const F=R.getFrameExtents();s.multiply(F),r.copy(R.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/F.x),s.x=r.x*F.x,R.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/F.y),s.y=r.y*F.y,R.mapSize.y=r.y));const L=i.state.buffers.depth.getReversed();if(R.camera._reversedDepth=L,R.map===null||K===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===ki){if(X.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new dn(s.x,s.y,{format:ei,type:pn,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),R.map.texture.name=X.name+".shadowMap",R.map.depthTexture=new Ti(s.x,s.y,tn),R.map.depthTexture.name=X.name+".shadowMapDepth",R.map.depthTexture.format=Gn,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=ut,R.map.depthTexture.magFilter=ut}else X.isPointLight?(R.map=new Ua(s.x),R.map.depthTexture=new Bl(s.x,fn)):(R.map=new dn(s.x,s.y),R.map.depthTexture=new Ti(s.x,s.y,fn)),R.map.depthTexture.name=X.name+".shadowMap",R.map.depthTexture.format=Gn,this.type===Gi?(R.map.depthTexture.compareFunction=L?Al:Tl,R.map.depthTexture.minFilter=Ot,R.map.depthTexture.magFilter=Ot):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=ut,R.map.depthTexture.magFilter=ut);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);const k=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();X.isPointLight!==!0&&R.updateMatrices(X,E);const B=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:E.layers;for(let J=0;J<k;J++){const Me=R.getCamera(J);if(X.isPointLight){const Q=R.camera,de=R.matrix,Se=X.distance||Q.far;Se!==Q.far&&(Q.far=Se,Q.updateProjectionMatrix()),Bi.setFromMatrixPosition(X.matrixWorld),Q.position.copy(Bi),Tr.copy(Q.position),Tr.add(pm[J]),Q.up.copy(mm[J]),Q.lookAt(Tr),Q.updateMatrixWorld(),de.makeTranslation(-Bi.x,-Bi.y,-Bi.z),jo.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),R._frustum.setFromProjectionMatrix(jo,Q.coordinateSystem,Q.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)i.setRenderTarget(R.map,J),i.clear();else{J===0&&(i.setRenderTarget(R.map),i.clear());const Q=R.getViewport(J);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),W.viewport(a)}n=R.getFrustum(J),y(g,E,Me,X,B,this.type)}R.isPointLightShadow!==!0&&this.type===ki&&S(R,E),R.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(z,N,O)};function S(w,g){const E=e.update(M);l.defines.VSM_SAMPLES!==w.blurSamples&&(l.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,l.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new dn(s.x,s.y,{format:ei,type:pn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),l.uniforms.shadow_pass.value=w.map.depthTexture,l.uniforms.resolution.value.set(w.map.width,w.map.height),l.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,E,l,M,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,E,p,M,null)}function A(w,g,E,z){let N=null;const O=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)N=O;else if(N=E.isPointLight===!0?h:c,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const W=N.uuid,K=g.uuid;let I=o[W];I===void 0&&(I={},o[W]=I);let Z=I[K];Z===void 0&&(Z=N.clone(),I[K]=Z,g.addEventListener("dispose",C)),N=Z}if(N.visible=g.visible,N.wireframe=g.wireframe,z===ki?N.side=g.shadowSide!==null?g.shadowSide:g.side:N.side=g.shadowSide!==null?g.shadowSide:u[g.side],N.alphaMap=g.alphaMap,N.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,N.map=g.map,N.clipShadows=g.clipShadows,N.clippingPlanes=g.clippingPlanes,N.clipIntersection=g.clipIntersection,N.displacementMap=g.displacementMap,N.displacementScale=g.displacementScale,N.displacementBias=g.displacementBias,N.wireframeLinewidth=g.wireframeLinewidth,N.linewidth=g.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const W=i.properties.get(N);W.light=E}return N}function y(w,g,E,z,N,O){if(w.visible===!1)return;if(w.layers.test(N)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===ki)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const I=e.update(w),Z=w.material;if(Array.isArray(Z)){const X=I.groups;for(let R=0,F=X.length;R<F;R++){const L=X[R],k=Z[L.materialIndex];if(k&&k.visible){const B=A(w,k,z,O);w.onBeforeShadow(i,w,g,E,I,B,L),i.renderBufferDirect(E,null,I,B,w,L),w.onAfterShadow(i,w,g,E,I,B,L)}}}else if(Z.visible){const X=A(w,Z,z,O);w.onBeforeShadow(i,w,g,E,I,X,null),i.renderBufferDirect(E,null,I,X,w,null),w.onAfterShadow(i,w,g,E,I,X,null)}}const K=w.children;for(let I=0,Z=K.length;I<Z;I++)y(K[I],g,E,z,N,O)}function C(w){w.target.removeEventListener("dispose",C);for(const E in o){const z=o[E],N=w.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function gm(i,e){function t(){let P=!1;const ne=new ht;let $=null;const he=new ht(0,0,0,0);return{setMask:function(ae){$!==ae&&!P&&(i.colorMask(ae,ae,ae,ae),$=ae)},setLocked:function(ae){P=ae},setClear:function(ae,le,Ae,Be,re){re===!0&&(ae*=Be,le*=Be,Ae*=Be),ne.set(ae,le,Ae,Be),he.equals(ne)===!1&&(i.clearColor(ae,le,Ae,Be),he.copy(ne))},reset:function(){P=!1,$=null,he.set(-1,0,0,0)}}}function n(){let P=!1,ne=!1,$=null,he=null,ae=null;return{setReversed:function(le){if(ne!==le){const Ae=e.get("EXT_clip_control");le?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ne=le;const Be=ae;ae=null,this.setClear(Be)}},getReversed:function(){return ne},setTest:function(le){le?xe(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(le){$!==le&&!P&&(i.depthMask(le),$=le)},setFunc:function(le){if(ne&&(le=$c[le]),he!==le){switch(le){case Cr:i.depthFunc(i.NEVER);break;case Pr:i.depthFunc(i.ALWAYS);break;case Lr:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case Ir:i.depthFunc(i.EQUAL);break;case Dr:i.depthFunc(i.GEQUAL);break;case Nr:i.depthFunc(i.GREATER);break;case Ur:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=le}},setLocked:function(le){P=le},setClear:function(le){ae!==le&&(ae=le,ne&&(le=1-le),i.clearDepth(le))},reset:function(){P=!1,$=null,he=null,ae=null,ne=!1}}}function s(){let P=!1,ne=null,$=null,he=null,ae=null,le=null,Ae=null,Be=null,re=null;return{setTest:function(Re){P||(Re?xe(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Re){ne!==Re&&!P&&(i.stencilMask(Re),ne=Re)},setFunc:function(Re,Oe,_e){($!==Re||he!==Oe||ae!==_e)&&(i.stencilFunc(Re,Oe,_e),$=Re,he=Oe,ae=_e)},setOp:function(Re,Oe,_e){(le!==Re||Ae!==Oe||Be!==_e)&&(i.stencilOp(Re,Oe,_e),le=Re,Ae=Oe,Be=_e)},setLocked:function(Re){P=Re},setClear:function(Re){re!==Re&&(i.clearStencil(Re),re=Re)},reset:function(){P=!1,ne=null,$=null,he=null,ae=null,le=null,Ae=null,Be=null,re=null}}}const r=new t,a=new n,c=new s;let h={};const o=new WeakMap;let d={},u={},l={},p=new WeakMap,_=[],M=null,m=!1,f=null,S=null,A=null,y=null,C=null,w=null,g=null,E=new ze(0,0,0),z=0,N=!1,O=null,W=null,K=null,I=null,Z=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let R=!1,F=0;const L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(L)[1]),R=F>=1):L.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),R=F>=2);let k=null,B={};const J=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),Q=new ht().fromArray(J),de=new ht().fromArray(Me);function Se(P,ne,$,he){const ae=new Uint8Array(4),le=i.createTexture();i.bindTexture(P,le),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<$;Ae++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(ne+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return le}const Ce={};Ce[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),xe(i.DEPTH_TEST),a.setFunc(Xi),Ft(!1),ot(ja),xe(i.CULL_FACE),At(Mi);function xe(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function Fe(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function dt(P,ne){return l[P]!==ne?(i.bindFramebuffer(P,ne),l[P]=ne,P===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=ne),P===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Le(P,ne){let $=_,he=!1;if(P){$=p.get(ne),$===void 0&&($=[],p.set(ne,$));const ae=P.textures;if($.length!==ae.length||$[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Ae=ae.length;le<Ae;le++)$[le]=i.COLOR_ATTACHMENT0+le;$.length=ae.length,he=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,he=!0);he&&i.drawBuffers($)}function Qe(P){return M!==P?(i.useProgram(P),M=P,!0):!1}const tt={[xi]:i.FUNC_ADD,[xc]:i.FUNC_SUBTRACT,[vc]:i.FUNC_REVERSE_SUBTRACT};tt[Mc]=i.MIN,tt[Sc]=i.MAX;const Ge={[yc]:i.ZERO,[bc]:i.ONE,[Ec]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[Pc]:i.SRC_ALPHA_SATURATE,[Rc]:i.DST_COLOR,[Ac]:i.DST_ALPHA,[Tc]:i.ONE_MINUS_SRC_COLOR,[hl]:i.ONE_MINUS_SRC_ALPHA,[Cc]:i.ONE_MINUS_DST_COLOR,[wc]:i.ONE_MINUS_DST_ALPHA,[Lc]:i.CONSTANT_COLOR,[Ic]:i.ONE_MINUS_CONSTANT_COLOR,[Dc]:i.CONSTANT_ALPHA,[Nc]:i.ONE_MINUS_CONSTANT_ALPHA};function At(P,ne,$,he,ae,le,Ae,Be,re,Re){if(P===Mi){m===!0&&(Fe(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),P!==gc){if(P!==f||Re!==N){if((S!==xi||C!==xi)&&(i.blendEquation(i.FUNC_ADD),S=xi,C=xi),Re)switch(P){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eo:i.blendFunc(i.ONE,i.ONE);break;case to:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case no:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",P);break}else switch(P){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case to:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case no:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",P);break}A=null,y=null,w=null,g=null,E.set(0,0,0),z=0,f=P,N=Re}return}ae=ae||ne,le=le||$,Ae=Ae||he,(ne!==S||ae!==C)&&(i.blendEquationSeparate(tt[ne],tt[ae]),S=ne,C=ae),($!==A||he!==y||le!==w||Ae!==g)&&(i.blendFuncSeparate(Ge[$],Ge[he],Ge[le],Ge[Ae]),A=$,y=he,w=le,g=Ae),(Be.equals(E)===!1||re!==z)&&(i.blendColor(Be.r,Be.g,Be.b,re),E.copy(Be),z=re),f=P,N=!1}function mt(P,ne){P.side===Sn?Fe(i.CULL_FACE):xe(i.CULL_FACE);let $=P.side===Bt;ne&&($=!$),Ft($),P.blending===Hi&&P.transparent===!1?At(Mi):At(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const he=P.stencilWrite;c.setTest(he),he&&(c.setMask(P.stencilWriteMask),c.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),c.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),St(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(P){O!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),O=P)}function ot(P){P!==pc?(xe(i.CULL_FACE),P!==W&&(P===ja?i.cullFace(i.BACK):P===mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),W=P}function rn(P){P!==K&&(R&&i.lineWidth(P),K=P)}function St(P,ne,$){P?(xe(i.POLYGON_OFFSET_FILL),(I!==ne||Z!==$)&&(I=ne,Z=$,a.getReversed()&&(ne=-ne,$=-$),i.polygonOffset(ne,$))):Fe(i.POLYGON_OFFSET_FILL)}function Ht(P){P?xe(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function Vt(P){P===void 0&&(P=i.TEXTURE0+X-1),k!==P&&(i.activeTexture(P),k=P)}function Wt(P,ne,$){$===void 0&&(k===null?$=i.TEXTURE0+X-1:$=k);let he=B[$];he===void 0&&(he={type:void 0,texture:void 0},B[$]=he),(he.type!==P||he.texture!==ne)&&(k!==$&&(i.activeTexture($),k=$),i.bindTexture(P,ne||Ce[P]),he.type=P,he.texture=ne)}function U(){const P=B[k];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function at(){try{i.texSubImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function me(){try{i.texSubImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function De(){try{i.texStorage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function T(){try{i.texStorage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function x(){try{i.texImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function H(){try{i.texImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function se(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function ie(P,ne){u[P]!==ne&&(i.pixelStorei(P,ne),u[P]=ne)}function oe(P){Q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function fe(P){de.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),de.copy(P))}function ee(P,ne){let $=o.get(ne);$===void 0&&($=new WeakMap,o.set(ne,$));let he=$.get(P);he===void 0&&(he=i.getUniformBlockIndex(ne,P.name),i.uniformBlockBinding(ne,he,he),$.set(P,he))}function te(P,ne,$){const ae=o.get(ne).get(P);h[ae]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,$),h[ae]=$)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},k=null,B={},l={},h={},p=new WeakMap,_=[],M=null,m=!1,f=null,S=null,A=null,y=null,C=null,w=null,g=null,E=new ze(0,0,0),z=0,N=!1,O=null,W=null,K=null,I=null,Z=null,Q.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:xe,disable:Fe,bindFramebuffer:dt,drawBuffers:Le,useProgram:Qe,setBlending:At,setMaterial:mt,setFlipSided:Ft,setCullFace:ot,setLineWidth:rn,setPolygonOffset:St,setScissorTest:Ht,activeTexture:Vt,bindTexture:Wt,unbindTexture:U,compressedTexImage2D:Xt,compressedTexImage3D:rt,texImage2D:x,texImage3D:H,pixelStorei:ie,getParameter:se,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:De,texStorage3D:T,texSubImage2D:at,texSubImage3D:me,compressedTexSubImage2D:_t,compressedTexSubImage3D:Pe,scissor:oe,viewport:fe,reset:ce}}function xm(i,e,t,n,s,r,a){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Ze,d=new WeakMap,u=new Set;let l;const p=new WeakMap,_=new Set,M=new FinalizationRegistry(T=>_.delete(T));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,x){return m?new OffscreenCanvas(T,x):ks("canvas")}function S(T,x,H){let se=1;const ie=De(T);if((ie.width>H||ie.height>H)&&(se=H/Math.max(ie.width,ie.height)),se<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const oe=Math.floor(se*ie.width),fe=Math.floor(se*ie.height);l===void 0&&(l=f(oe,fe));const ee=x?f(oe,fe):l;return ee.width=oe,ee.height=fe,ee.getContext("2d").drawImage(T,0,0,oe,fe),Ie("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+oe+"x"+fe+")."),ee}else return"data"in T&&Ie("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),T;return T}function A(T){return T.generateMipmaps}function y(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,x,H,se,ie,oe=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let fe;se&&(fe=e.get("EXT_texture_norm16"),fe||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=x;if(x===i.RED&&(H===i.FLOAT&&(ee=i.R32F),H===i.HALF_FLOAT&&(ee=i.R16F),H===i.UNSIGNED_BYTE&&(ee=i.R8),H===i.UNSIGNED_SHORT&&fe&&(ee=fe.R16_EXT),H===i.SHORT&&fe&&(ee=fe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.R8UI),H===i.UNSIGNED_SHORT&&(ee=i.R16UI),H===i.UNSIGNED_INT&&(ee=i.R32UI),H===i.BYTE&&(ee=i.R8I),H===i.SHORT&&(ee=i.R16I),H===i.INT&&(ee=i.R32I)),x===i.RG&&(H===i.FLOAT&&(ee=i.RG32F),H===i.HALF_FLOAT&&(ee=i.RG16F),H===i.UNSIGNED_BYTE&&(ee=i.RG8),H===i.UNSIGNED_SHORT&&fe&&(ee=fe.RG16_EXT),H===i.SHORT&&fe&&(ee=fe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RG8UI),H===i.UNSIGNED_SHORT&&(ee=i.RG16UI),H===i.UNSIGNED_INT&&(ee=i.RG32UI),H===i.BYTE&&(ee=i.RG8I),H===i.SHORT&&(ee=i.RG16I),H===i.INT&&(ee=i.RG32I)),x===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),H===i.UNSIGNED_INT&&(ee=i.RGB32UI),H===i.BYTE&&(ee=i.RGB8I),H===i.SHORT&&(ee=i.RGB16I),H===i.INT&&(ee=i.RGB32I)),x===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),H===i.UNSIGNED_INT&&(ee=i.RGBA32UI),H===i.BYTE&&(ee=i.RGBA8I),H===i.SHORT&&(ee=i.RGBA16I),H===i.INT&&(ee=i.RGBA32I)),x===i.RGB&&(H===i.UNSIGNED_SHORT&&fe&&(ee=fe.RGB16_EXT),H===i.SHORT&&fe&&(ee=fe.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),x===i.RGBA){const te=oe?Bs:qe.getTransfer(ie);H===i.FLOAT&&(ee=i.RGBA32F),H===i.HALF_FLOAT&&(ee=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ee=te===et?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&fe&&(ee=fe.RGBA16_EXT),H===i.SHORT&&fe&&(ee=fe.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function g(T,x){let H;return T?x===null||x===fn||x===Ei?H=i.DEPTH24_STENCIL8:x===tn?H=i.DEPTH32F_STENCIL8:x===Zi&&(H=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===fn||x===Ei?H=i.DEPTH_COMPONENT24:x===tn?H=i.DEPTH_COMPONENT32F:x===Zi&&(H=i.DEPTH_COMPONENT16),H}function E(T,x){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==ut&&T.minFilter!==Ot?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function z(T){const x=new WeakRef(T);n.get(T).__ref=x,_.add(x),M.register(T,x,x)}function N(T){const x=n.get(T).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function O(T){K(T.target)}function W(T){I(T.target)}function K(T){T.removeEventListener("dispose",O),N(T),X(T),T.isVideoTexture&&d.delete(T),T.isHTMLTexture&&u.delete(T)}function I(T){T.removeEventListener("dispose",W),N(T),F(T)}function Z(){for(const T of _){const x=T.deref();x!==void 0&&(x.isRenderTarget===!0?I(x):K(x))}_.clear(),u.clear()}function X(T){const x=n.get(T);if(x.__webglInit===void 0)return;const H=T.source,se=p.get(H);if(se){const ie=se[x.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&R(T),Object.keys(se).length===0&&p.delete(H)}n.remove(T)}function R(T){const x=n.get(T);i.deleteTexture(x.__webglTexture);const H=T.source,se=p.get(H);delete se[x.__cacheKey],a.memory.textures--}function F(T){const x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();const H=T.depthTexture;if(H&&H.renderTarget===T&&K(H),T.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(x.__webglFramebuffer[ie]))for(let oe=0;oe<x.__webglFramebuffer[ie].length;oe++)i.deleteFramebuffer(x.__webglFramebuffer[ie][oe]);else i.deleteFramebuffer(x.__webglFramebuffer[ie]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ie])}else{if(Array.isArray(x.__webglFramebuffer))for(let ie=0;ie<x.__webglFramebuffer.length;ie++)i.deleteFramebuffer(x.__webglFramebuffer[ie]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ie=0;ie<x.__webglColorRenderbuffer.length;ie++)x.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ie]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const se=T.textures;for(let ie=0,oe=se.length;ie<oe;ie++){const fe=n.get(se[ie]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(se[ie])}n.remove(T)}let L=0;function k(){L=0}function B(){return L}function J(T){L=T}function Me(){const T=L;return T>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function Q(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function de(T,x){const H=n.get(T);if(T.isVideoTexture&&_t(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){const se=T.image;if(se===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(H,T,x);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+x)}function Se(T,x){const H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){mt(H,T,x);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+x)}function Ce(T,x){const H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){mt(H,T,x);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+x)}function xe(T,x){const H=n.get(T);if(T.version>0&&H.__version!==T.version){Ft(H,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+x)}const Fe={[Yi]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},dt={[ut]:i.NEAREST,[Oc]:i.NEAREST_MIPMAP_NEAREST,[ss]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[js]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},Le={[Gc]:i.NEVER,[wl]:i.ALWAYS,[Hc]:i.LESS,[Tl]:i.LEQUAL,[Vc]:i.EQUAL,[Al]:i.GEQUAL,[Wc]:i.GREATER,[Xc]:i.NOTEQUAL};function Qe(T,x){if(x.type===tn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Ot||x.magFilter===js||x.magFilter===ss||x.magFilter===Bn||x.minFilter===Ot||x.minFilter===js||x.minFilter===ss||x.minFilter===Bn)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Fe[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Fe[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Fe[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,dt[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,dt[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Le[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ut||x.minFilter!==ss&&x.minFilter!==Bn||x.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function tt(T,x){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",O),z(x));const se=x.source;let ie=p.get(se);ie===void 0&&(ie={},p.set(se,ie));const oe=Q(x);if(oe!==T.__cacheKey){ie[oe]===void 0&&(ie[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ie[oe].usedTimes++;const fe=ie[T.__cacheKey];fe!==void 0&&(ie[T.__cacheKey].usedTimes--,fe.usedTimes===0&&R(x)),T.__cacheKey=oe,T.__webglTexture=ie[oe].texture}return H}function Ge(T,x,H){return Math.floor(Math.floor(T/H)/x)}function At(T,x,H,se){const oe=T.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,H,se,x.data);else{oe.sort((P,ne)=>P.start-ne.start);let fe=0;for(let P=1;P<oe.length;P++){const ne=oe[fe],$=oe[P],he=ne.start+ne.count,ae=Ge($.start,x.width,4),le=Ge(ne.start,x.width,4);$.start<=he+1&&ae===le&&Ge($.start+$.count-1,x.width,4)===ae?ne.count=Math.max(ne.count,$.start+$.count-ne.start):(++fe,oe[fe]=$)}oe.length=fe+1;const ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let P=0,ne=oe.length;P<ne;P++){const $=oe[P],he=Math.floor($.start/4),ae=Math.ceil($.count/4),le=he%x.width,Ae=Math.floor(he/x.width),Be=ae,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,le,Ae,Be,re,H,se,x.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function mt(T,x,H){let se=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(se=i.TEXTURE_3D);const ie=tt(T,x),oe=x.source;t.bindTexture(se,T.__webglTexture,i.TEXTURE0+H);const fe=n.get(oe);if(oe.version!==fe.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const re=qe.getPrimaries(qe.workingColorSpace),Re=x.colorSpace===On?null:qe.getPrimaries(x.colorSpace),Oe=x.colorSpace===On||re===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let te=S(x.image,!1,s.maxTextureSize);te=Pe(x,te);const ce=r.convert(x.format,x.colorSpace),P=r.convert(x.type);let ne=w(x.internalFormat,ce,P,x.normalized,x.colorSpace,x.isVideoTexture);Qe(se,x);let $;const he=x.mipmaps,ae=x.isVideoTexture!==!0,le=fe.__version===void 0||ie===!0,Ae=oe.dataReady,Be=E(x,te);if(x.isDepthTexture)ne=g(x.format===kn,x.type),le&&(ae?t.texStorage2D(i.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,ce,P,null));else if(x.isDataTexture)if(he.length>0){ae&&le&&t.texStorage2D(i.TEXTURE_2D,Be,ne,he[0].width,he[0].height);for(let re=0,Re=he.length;re<Re;re++)$=he[re],ae?Ae&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,ce,P,$.data):t.texImage2D(i.TEXTURE_2D,re,ne,$.width,$.height,0,ce,P,$.data);x.generateMipmaps=!1}else ae?(le&&t.texStorage2D(i.TEXTURE_2D,Be,ne,te.width,te.height),Ae&&At(x,te,ce,P)):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,ce,P,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,ne,he[0].width,he[0].height,te.depth);for(let re=0,Re=he.length;re<Re;re++)if($=he[re],x.format!==cn)if(ce!==null)if(ae){if(Ae)if(x.layerUpdates.size>0){const Oe=Io($.width,$.height,x.format,x.type);for(const _e of x.layerUpdates){const je=$.data.subarray(_e*Oe/$.data.BYTES_PER_ELEMENT,(_e+1)*Oe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,_e,$.width,$.height,1,ce,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,te.depth,ce,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,ne,$.width,$.height,te.depth,0,$.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,te.depth,ce,P,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,ne,$.width,$.height,te.depth,0,ce,P,$.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&le&&t.texStorage2D(i.TEXTURE_2D,Be,ne,he[0].width,he[0].height);for(let re=0,Re=he.length;re<Re;re++)$=he[re],x.format!==cn?ce!==null?ae?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,ce,$.data):t.compressedTexImage2D(i.TEXTURE_2D,re,ne,$.width,$.height,0,$.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ae&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,ce,P,$.data):t.texImage2D(i.TEXTURE_2D,re,ne,$.width,$.height,0,ce,P,$.data)}else if(x.isDataArrayTexture)if(ae){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,ne,te.width,te.height,te.depth),Ae)if(x.layerUpdates.size>0){const re=Io(te.width,te.height,x.format,x.type);for(const Re of x.layerUpdates){const Oe=te.data.subarray(Re*re/te.data.BYTES_PER_ELEMENT,(Re+1)*re/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Re,te.width,te.height,1,ce,P,Oe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ce,P,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,ce,P,te.data);else if(x.isData3DTexture)ae?(le&&t.texStorage3D(i.TEXTURE_3D,Be,ne,te.width,te.height,te.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ce,P,te.data)):t.texImage3D(i.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,ce,P,te.data);else if(x.isFramebufferTexture){if(le)if(ae)t.texStorage2D(i.TEXTURE_2D,Be,ne,te.width,te.height);else{let re=te.width,Re=te.height;for(let Oe=0;Oe<Be;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,ne,re,Re,0,ce,P,null),re>>=1,Re>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),te.parentNode!==re){re.appendChild(te),u.add(x),re.onpaint=Re=>{const Oe=Re.changedElements;for(const _e of u)Oe.includes(_e.image)&&(_e.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{const Oe=i.RGBA,_e=i.RGBA,je=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Oe,_e,je,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(ae&&le){const re=De(he[0]);t.texStorage2D(i.TEXTURE_2D,Be,ne,re.width,re.height)}for(let re=0,Re=he.length;re<Re;re++)$=he[re],ae?Ae&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ce,P,$):t.texImage2D(i.TEXTURE_2D,re,ne,ce,P,$);x.generateMipmaps=!1}else if(ae){if(le){const re=De(te);t.texStorage2D(i.TEXTURE_2D,Be,ne,re.width,re.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,P,te)}else t.texImage2D(i.TEXTURE_2D,0,ne,ce,P,te);A(x)&&x.mipmapsAutoUpdate===!0&&y(se),fe.__version=oe.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Ft(T,x,H){if(x.image.length!==6)return;const se=tt(T,x),ie=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);const oe=n.get(ie);if(ie.version!==oe.__version||se===!0){t.activeTexture(i.TEXTURE0+H);const fe=qe.getPrimaries(qe.workingColorSpace),ee=x.colorSpace===On?null:qe.getPrimaries(x.colorSpace),te=x.colorSpace===On||fe===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ce=x.isCompressedTexture||x.image[0].isCompressedTexture,P=x.image[0]&&x.image[0].isDataTexture,ne=[];for(let _e=0;_e<6;_e++)!ce&&!P?ne[_e]=S(x.image[_e],!0,s.maxCubemapSize):ne[_e]=P?x.image[_e].image:x.image[_e],ne[_e]=Pe(x,ne[_e]);const $=ne[0],he=r.convert(x.format,x.colorSpace),ae=r.convert(x.type);let le=w(x.internalFormat,he,ae,x.normalized,x.colorSpace);const Ae=x.isVideoTexture!==!0,Be=oe.__version===void 0||se===!0,re=ie.dataReady;let Re=E(x,$);Qe(i.TEXTURE_CUBE_MAP,x);let Oe;if(x.isDepthTexture){if(le=g(x.format===kn,x.type),Be)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,$.width,$.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,$.width,$.height,0,he,ae,null)}else if(ce){Ae&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,le,$.width,$.height);for(let _e=0;_e<6;_e++){Oe=ne[_e].mipmaps;for(let je=0;je<Oe.length;je++){const yt=Oe[je];x.format!==cn?he!==null?Ae?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,0,0,yt.width,yt.height,he,yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,le,yt.width,yt.height,0,yt.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,0,0,yt.width,yt.height,he,ae,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je,le,yt.width,yt.height,0,he,ae,yt.data)}}}else{if(Oe=x.mipmaps,Ae&&Be){Oe.length>0&&Re++;const _e=De(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,le,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(P){Ae?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ne[_e].width,ne[_e].height,he,ae,ne[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,ne[_e].width,ne[_e].height,0,he,ae,ne[_e].data);for(let je=0;je<Oe.length;je++){const An=Oe[je].image[_e].image;Ae?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,0,0,An.width,An.height,he,ae,An.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,le,An.width,An.height,0,he,ae,An.data)}}else{Ae?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,he,ae,ne[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,le,he,ae,ne[_e]);for(let je=0;je<Oe.length;je++){const yt=Oe[je];Ae?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,0,0,he,ae,yt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,je+1,le,he,ae,yt.image[_e])}}}A(x)&&x.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),oe.__version=ie.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ot(T,x,H,se,ie,oe){const fe=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),te=w(H.internalFormat,fe,ee,H.normalized,H.colorSpace),ce=n.get(x),P=n.get(H);if(P.__renderTarget=x,!ce.__hasExternalTextures){const ne=Math.max(1,x.width>>oe),$=Math.max(1,x.height>>oe);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,oe,te,ne,$,x.depth,0,fe,ee,null):t.texImage2D(ie,oe,te,ne,$,0,fe,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),me(x)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ie,P.__webglTexture,0,at(x)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ie,P.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(T,x,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){const se=x.depthTexture,ie=se&&se.isDepthTexture?se.type:null,oe=g(x.stencilBuffer,ie),fe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(x)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(x),oe,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(x),oe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,oe,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,T)}else{const se=x.textures;for(let ie=0;ie<se.length;ie++){const oe=se[ie],fe=r.convert(oe.format,oe.colorSpace),ee=r.convert(oe.type),te=w(oe.internalFormat,fe,ee,oe.normalized,oe.colorSpace);me(x)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(x),te,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(x),te,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,te,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(T,x,H){const se=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=n.get(x.depthTexture);ie.__renderTarget=x;const oe=se?x.depthTexture.image[0]:x.depthTexture.image;(!ie.__webglTexture||oe.width!==x.width||oe.height!==x.height)&&(oe.width=x.width,oe.height=x.height,x.depthTexture.needsUpdate=!0),se?xe(x.depthTexture,0):de(x.depthTexture,0);const fe=ie.__webglTexture,ee=at(x),te=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ce=x.depthTexture.format===kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Gn)me(x)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,te,fe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ce,te,fe,0);else if(x.depthTexture.format===kn)me(x)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,te,fe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ce,te,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(T){const x=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const se=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),se){const ie=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,se.removeEventListener("dispose",ie)};se.addEventListener("dispose",ie),x.__depthDisposeCallback=ie}x.__boundDepthTexture=se}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)St(x.__webglFramebuffer[se],T,se);else T.texture.mipmaps.length>0?St(x.__webglFramebuffer[0],T,0):St(x.__webglFramebuffer,T,0);else if(H){x.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[se]),x.__webglDepthbuffer[se]===void 0)x.__webglDepthbuffer[se]=i.createRenderbuffer(),rn(x.__webglDepthbuffer[se],T,!1);else{const ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,oe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),rn(x.__webglDepthbuffer,T,!1);else{const ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(T,x,H){const se=n.get(T);x!==void 0&&ot(se.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ht(T)}function Wt(T){const x=T.texture,H=n.get(T),se=n.get(x);T.addEventListener("dispose",W),z(T);const ie=T.textures,oe=T.isWebGLCubeRenderTarget===!0,fe=ie.length>1;if(fe||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=x.version,a.memory.textures++),oe){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(x.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let te=0;te<x.mipmaps.length;te++)H.__webglFramebuffer[ee][te]=i.createFramebuffer()}else H.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(x.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<x.mipmaps.length;ee++)H.__webglFramebuffer[ee]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(fe)for(let ee=0,te=ie.length;ee<te;ee++){const ce=n.get(ie[ee]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&me(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){const te=ie[ee];H.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);const ce=r.convert(te.format,te.colorSpace),P=r.convert(te.type),ne=w(te.internalFormat,ce,P,te.normalized,te.colorSpace,T.isXRRenderTarget===!0),$=at(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,ne,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),rn(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,x);for(let ee=0;ee<6;ee++)if(x.mipmaps.length>0)for(let te=0;te<x.mipmaps.length;te++)ot(H.__webglFramebuffer[ee][te],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else ot(H.__webglFramebuffer[ee],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);A(x)?y(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let ee=0,te=ie.length;ee<te;ee++){const ce=ie[ee],P=n.get(ce);let ne=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ne=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,P.__webglTexture),Qe(ne,ce),ot(H.__webglFramebuffer,T,ce,i.COLOR_ATTACHMENT0+ee,ne,0),A(ce)&&y(ne)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ee=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,se.__webglTexture),Qe(ee,x),x.mipmaps.length>0)for(let te=0;te<x.mipmaps.length;te++)ot(H.__webglFramebuffer[te],T,x,i.COLOR_ATTACHMENT0,ee,te);else ot(H.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,ee,0);A(x)?y(ee):x.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ht(T)}function U(T){const x=T.textures;for(let H=0,se=x.length;H<se;H++){const ie=x[H];if(A(ie)&&ie.mipmapsAutoUpdate===!0){const oe=C(T),fe=n.get(ie).__webglTexture;t.bindTexture(oe,fe),y(oe),t.unbindTexture()}}}const Xt=[];function rt(T){if(T.samples>0){if(me(T)===!1){const x=T.textures,H=T.width,se=T.height;let ie=i.COLOR_BUFFER_BIT;const oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(T),ee=x.length>1;if(ee)for(let ce=0;ce<x.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ce=0;ce<x.length;ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);const P=n.get(x[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,H,se,0,0,H,se,ie,i.NEAREST),h===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Xt.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ce=0;ce<x.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ce]);const P=n.get(x[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&h){const x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function at(T){return Math.min(s.maxSamples,T.samples)}function me(T){const x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function _t(T){const x=a.render.frame;d.get(T)!==x&&(d.set(T,x),T.update())}function Pe(T,x){const H=T.colorSpace,se=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Os&&H!==On&&(qe.getTransfer(H)===et?(se!==cn||ie!==Gt)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",H)),x}function De(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(o.width=T.naturalWidth||T.width,o.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(o.width=T.displayWidth,o.height=T.displayHeight):(o.width=T.width,o.height=T.height),o}this.allocateTextureUnit=Me,this.resetTextureUnits=k,this.getTextureUnits=B,this.setTextureUnits=J,this.setTexture2D=de,this.setTexture2DArray=Se,this.setTexture3D=Ce,this.setTextureCube=xe,this.rebindTextures=Vt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=me,this.dispose=Z}function vm(i,e){function t(n,s=On){let r;const a=qe.getTransfer(s);if(n===Gt)return i.UNSIGNED_BYTE;if(n===Ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vl)return i.BYTE;if(n===Ml)return i.SHORT;if(n===Zi)return i.UNSIGNED_SHORT;if(n===Ea)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===bl)return i.ALPHA;if(n===El)return i.RGB;if(n===cn)return i.RGBA;if(n===Gn)return i.DEPTH_COMPONENT;if(n===kn)return i.DEPTH_STENCIL;if(n===wa)return i.RED;if(n===Ra)return i.RED_INTEGER;if(n===ei)return i.RG;if(n===Ca)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===Rs||n===Cs||n===Ps||n===Ls)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ls)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Or||n===Br||n===kr||n===zr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Br)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gr||n===Hr||n===Vr||n===Wr||n===Xr||n===Us||n===qr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gr||n===Hr)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wr)return r.COMPRESSED_R11_EAC;if(n===Xr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Us)return r.COMPRESSED_RG11_EAC;if(n===qr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yr||n===Zr||n===Kr||n===$r||n===Jr||n===Qr||n===jr||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===aa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$r)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ea)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ta)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===na)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ia)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ra)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===aa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oa||n===la||n===ca)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oa)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===la)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ha||n===ua||n===Fs||n===da)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ei?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Mm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sm=`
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

}`;class ym{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new kl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ti({vertexShader:Mm,fragmentShader:Sm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new Xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bm extends ni{constructor(e,t){super();const n=this;let s=null,r=1,a=null,c="local-floor",h=1,o=null,d=null,u=null,l=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",m=new ym,f={},S=t.getContextAttributes();let A=null,y=null;const C=[],w=[],g=new Ze;let E=null,z=null;const N=new Zt;N.viewport=new ht;const O=new Zt;O.viewport=new ht;const W=[N,O],K=new Dh;let I=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=C[Q];return de===void 0&&(de=new lr,C[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=C[Q];return de===void 0&&(de=new lr,C[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=C[Q];return de===void 0&&(de=new lr,C[Q]=de),de.getHandSpace()};function X(Q){const de=w.indexOf(Q.inputSource);if(de===-1)return;const Se=C[de];Se!==void 0&&(Se.update(Q.inputSource,Q.frame,o||a),Se.dispatchEvent({type:Q.type,data:Q.inputSource}))}function R(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",F);for(let Q=0;Q<C.length;Q++){const de=w[Q];de!==null&&(w[Q]=null,C[Q].disconnect(de))}I=null,Z=null,m.reset();for(const Q in f)delete f[Q];if(e.setRenderTarget(A),p=null,l=null,u=null,s=null,y=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),z!==null){const Q=z.camera;Q.fov=z.fov,Q.zoom=z.zoom,Q.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){c=Q,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(Q){o=Q},this.getBaseLayer=function(){return l!==null?l:p},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",R),s.addEventListener("inputsourceschange",F),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ce=null,xe=null;S.depth&&(xe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=S.stencil?kn:Gn,Ce=S.stencil?Ei:fn);const Fe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),l=u.createProjectionLayer(Fe),s.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),y=new dn(l.textureWidth,l.textureHeight,{format:cn,type:Gt,depthTexture:new Ti(l.textureWidth,l.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{const Se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new dn(p.framebufferWidth,p.framebufferHeight,{format:cn,type:Gt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),o=null,a=await s.requestReferenceSpace(c),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(Q){for(let de=0;de<Q.removed.length;de++){const Se=Q.removed[de],Ce=w.indexOf(Se);Ce>=0&&(w[Ce]=null,C[Ce].disconnect(Se))}for(let de=0;de<Q.added.length;de++){const Se=Q.added[de];let Ce=w.indexOf(Se);if(Ce===-1){for(let Fe=0;Fe<C.length;Fe++)if(Fe>=w.length){w.push(Se),Ce=Fe;break}else if(w[Fe]===null){w[Fe]=Se,Ce=Fe;break}if(Ce===-1)break}const xe=C[Ce];xe&&xe.connect(Se)}}function L(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let de=Q.near,Se=Q.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),K.near=O.near=N.near=de,K.far=O.far=N.far=Se,(I!==K.near||Z!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),I=K.near,Z=K.far),K.layers.mask=Q.layers.mask|6,N.layers.mask=K.layers.mask&-5,O.layers.mask=K.layers.mask&-3;const Ce=Q.parent,xe=K.cameras;L(K,Ce);for(let Fe=0;Fe<xe.length;Fe++)L(xe[Fe],Ce);K.projectionMatrix.copy(N.projectionMatrix),K.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&Q.isPerspectiveCamera&&(z={camera:Q,fov:Q.fov,zoom:Q.zoom}),k(Q,K,Ce)};function k(Q,de,Se){Se===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(Se.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=pa*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(l===null&&p===null))return h},this.setFoveation=function(Q){h=Q,l!==null&&(l.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(Q){return f[Q]};let B=null;function J(Q,de){if(d=de.getViewerPose(o||a),_=de,d!==null){const Se=d.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ce=!1;Se.length!==K.cameras.length&&(K.cameras.length=0,Ce=!0);for(let Le=0;Le<Se.length;Le++){const Qe=Se[Le];let tt=null;if(p!==null)tt=p.getViewport(Qe);else{const At=u.getViewSubImage(l,Qe);tt=At.viewport,Le===0&&(e.setRenderTargetTextures(y,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(y))}let Ge=W[Le];Ge===void 0&&(Ge=new Zt,Ge.layers.enable(Le),Ge.viewport=new ht,W[Le]=Ge),Ge.matrix.fromArray(Qe.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Qe.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(tt.x,tt.y,tt.width,tt.height),Le===0&&(K.matrix.copy(Ge.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Ce===!0&&K.cameras.push(Ge)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();const Le=u.getDepthInformation(Se[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(xe&&xe.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let Le=0;Le<Se.length;Le++){const Qe=Se[Le].camera;if(Qe){let tt=f[Qe];tt||(tt=new kl,f[Qe]=tt);const Ge=u.getCameraImage(Qe);tt.sourceTexture=Ge}}}}for(let Se=0;Se<C.length;Se++){const Ce=w[Se],xe=C[Se];Ce!==null&&xe!==void 0&&xe.update(Ce,de,o||a)}B&&B(Q,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),_=null}const Me=new ql;Me.setAnimationLoop(J),this.setAnimationLoop=function(Q){B=Q},this.dispose=function(){}}}const Em=new it,nc=new Ne;nc.set(-1,0,0,0,1,0,0,0,1);function Tm(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,zl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,S,A,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),d(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),l(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),M(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&c(m,f)):f.isPointsMaterial?h(m,f,S,A):f.isSpriteMaterial?o(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Bt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Bt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const S=e.get(f),A=S.envMap,y=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Em.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nc),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function c(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function h(m,f,S,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=A*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function l(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function M(m,f){const S=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Am(i,e,t,n){let s={},r={};function a(S,A){const y=A.program;n.uniformBlockBinding(S,y,s[S.id])}function c(S,A){let y=s[S.id];y===void 0&&(_(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",m));const C=A.program;n.updateUBOMapping(S,C);const w=e.render.frame;r[S.id]!==w&&(o(S),r[S.id]=w)}function h(S){const A=i.createBuffer(),y=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,y,C),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function o(S){const A=s[S.id],y=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,g=y.length;w<g;w++){const E=y[w];if(Array.isArray(E))for(let z=0,N=E.length;z<N;z++)d(E[z],w,z,C);else d(E,w,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,A,y,C){if(l(S,A,y,C)===!0){const w=S.__offset,g=S.value;if(Array.isArray(g)){let E=0;for(let z=0;z<g.length;z++){const N=g[z],O=M(N,!0);u(N,S.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function u(S,A,y){typeof S=="number"||typeof S=="boolean"?A[y]=S:S.isMatrix3?(A[y]=S.elements[0],A[y+1]=S.elements[1],A[y+2]=S.elements[2],A[y+3]=0,A[y+4]=S.elements[3],A[y+5]=S.elements[4],A[y+6]=S.elements[5],A[y+7]=0,A[y+8]=S.elements[6],A[y+9]=S.elements[7],A[y+10]=S.elements[8],A[y+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-y),y):S.toArray(A,y)}function l(S,A,y,C){const w=S.value,g=A+"_"+y;if(Array.isArray(w)){C[g]===void 0&&(C[g]=[]);const E=C[g];let z=!1;for(let N=0;N<w.length;N++)p(w[N],E,N)===!0&&(z=!0);return z}return p(w,C,g)}function p(S,A,y){if(A[y]===void 0)return typeof S=="number"||typeof S=="boolean"?A[y]=S:ArrayBuffer.isView(S)?A[y]=S.slice():A[y]=S.clone(),!0;{const C=A[y];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return A[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function _(S){const A=S.uniforms;let y=0;const C=16;for(let g=0,E=A.length;g<E;g++){const z=Array.isArray(A[g])?A[g]:[A[g]];for(let N=0,O=z.length;N<O;N++){const W=z[N],K=Array.isArray(W.value)?W.value:[W.value],I=Array.isArray(A[g])||Array.isArray(W.value);let Z=y;for(let R=0,F=K.length;R<F;R++){const L=K[R],k=M(L,I),B=y%C,J=B%k.boundary,Me=B+J;y+=J,Me!==0&&C-Me<k.storage&&(y+=C-Me),R===0&&(Z=y),y+=k.storage}const X=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new X((y-Z)/Float32Array.BYTES_PER_ELEMENT),W.__offset=Z}}const w=y%C;return w>0&&(y+=C-w),S.__size=y,S.__cache={},this}function M(S,A){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(S){const A=S.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:c,dispose:f}}const wm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let on=null;function Rm(){return on===null&&(on=new Ul(wm,16,16,ei,pn),on.name="DFG_LUT",on.minFilter=Ot,on.magFilter=Ot,on.wrapS=yn,on.wrapT=yn,on.generateMipmaps=!1,on.needsUpdate=!0),on}class Cm{constructor(e={}){const{canvas:t=Zc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:o=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:l=!1,outputBufferType:p=Gt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const M=p,m=new Set([Pa,Ca,Ra]),f=new Set([Gt,fn,Zi,Ei,Ta,Aa]),S=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let C=null,w=null;const g=[],E=[];let z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let O=!1,W=null,K=null,I=null,Z=null;this._outputColorSpace=Yt;let X=0,R=0,F=null,L=-1,k=null;const B=new ht,J=new ht;let Me=null;const Q=new ze(0);let de=0,Se=t.width,Ce=t.height,xe=1,Fe=null,dt=null;const Le=new ht(0,0,Se,Ce),Qe=new ht(0,0,Se,Ce);let tt=!1;const Ge=new $i,At=new Na;let mt=!1,Ft=!1;const ot=new it,rn=new Y,St=new ht,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function Wt(){return F===null?xe:1}let U=n;function Xt(v,D){return t.getContext(v,D)}let rt,at,me,_t,Pe,De,T,x,H,se,ie,oe,fe,ee,te,ce,P,ne,$,he,ae,le,Ae;try{const v={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:o,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ya}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),U===null){const D="webgl2";if(U=Xt(D,v),U===null)throw Xt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(v){throw t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),$e("WebGLRenderer: "+v.message),v}function Be(){rt=new If(U),rt.init(),ae=new vm(U,rt),at=new Sf(U,rt,e,ae),me=new gm(U,rt),at.reversedDepthBuffer&&l&&me.buffers.depth.setReversed(!0),K=U.createFramebuffer(),I=U.createFramebuffer(),Z=U.createFramebuffer(),_t=new Uf(U),Pe=new im,De=new xm(U,rt,me,Pe,at,ae,_t),T=new Lf(N),x=new Fh(U),le=new vf(U,x),H=new Df(U,x,_t,le),se=new Of(U,H,x,le,_t),ne=new Ff(U,at,De),te=new yf(Pe),ie=new nm(N,T,rt,at,le,te),oe=new Tm(N,Pe),fe=new rm,ee=new um(rt),P=new xf(N,T,me,se,_,h),ce=new _m(N,se,at),Ae=new Am(U,_t,at,me),$=new Mf(U,rt,_t),he=new Nf(U,rt,_t),_t.programs=ie.programs,N.capabilities=at,N.extensions=rt,N.properties=Pe,N.renderLists=fe,N.shadowMap=ce,N.state=me,N.info=_t}M!==Gt&&(z=new kf(M,t.width,t.height,c,s,r));const re=new bm(N,U);this.xr=re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const v=rt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=rt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(v){v!==void 0&&(xe=v,this.setSize(Se,Ce,!1))},this.getSize=function(v){return v.set(Se,Ce)},this.setSize=function(v,D,q=!0){if(re.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=v,Ce=D,t.width=Math.floor(v*xe),t.height=Math.floor(D*xe),q===!0&&(t.style.width=v+"px",t.style.height=D+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(Se*xe,Ce*xe).floor()},this.setDrawingBufferSize=function(v,D,q){Se=v,Ce=D,xe=q,t.width=Math.floor(v*q),t.height=Math.floor(D*q),this.setViewport(0,0,v,D)},this.setEffects=function(v){if(M===Gt){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let D=0;D<v.length;D++)if(v[D].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(B)},this.getViewport=function(v){return v.copy(Le)},this.setViewport=function(v,D,q,G){v.isVector4?Le.set(v.x,v.y,v.z,v.w):Le.set(v,D,q,G),me.viewport(B.copy(Le).multiplyScalar(Wt()).round())},this.getScissor=function(v){return v.copy(Qe)},this.setScissor=function(v,D,q,G){v.isVector4?Qe.set(v.x,v.y,v.z,v.w):Qe.set(v,D,q,G),me.scissor(J.copy(Qe).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(v){me.setScissorTest(tt=v)},this.setOpaqueSort=function(v){Fe=v},this.setTransparentSort=function(v){dt=v},this.getClearColor=function(v){return v.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,q=!0){let G=0;if(v){let V=!1;if(F!==null){const pe=F.texture.format;V=m.has(pe)}if(V){const pe=F.texture.type,ye=f.has(pe),ue=P.getClearColor(),ve=P.getClearAlpha(),Te=ue.r,Ue=ue.g,He=ue.b;ye?(S[0]=Te,S[1]=Ue,S[2]=He,S[3]=ve,U.clearBufferuiv(U.COLOR,0,S)):(A[0]=Te,A[1]=Ue,A[2]=He,A[3]=ve,U.clearBufferiv(U.COLOR,0,A))}else G|=U.COLOR_BUFFER_BIT}D&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),W=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),P.dispose(),fe.dispose(),ee.dispose(),De.dispose(),Pe.dispose(),T.dispose(),se.dispose(),H.dispose(),le.dispose(),Ae.dispose(),ie.dispose(),re.dispose(),re.removeEventListener("sessionstart",Va),re.removeEventListener("sessionend",Wa),Xn.stop()};function Re(v){v.preventDefault(),ro("WebGLRenderer: Context Lost."),O=!0}function Oe(){ro("WebGLRenderer: Context Restored."),O=!1;const v=_t.autoReset,D=ce.enabled,q=ce.autoUpdate,G=ce.needsUpdate,V=ce.type;Be(),_t.autoReset=v,ce.enabled=D,ce.autoUpdate=q,ce.needsUpdate=G,ce.type=V}function _e(v){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function je(v){const D=v.target;D.removeEventListener("dispose",je),yt(D)}function yt(v){An(v),Pe.remove(v)}function An(v){const D=Pe.get(v).programs;D!==void 0&&(D.forEach(function(q){ie.releaseProgram(q)}),v.isShaderMaterial&&ie.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,q,G,V,pe){D===null&&(D=Ht);const ye=V.isMesh&&V.matrixWorld.determinantAffine()<0,ue=uc(v,D,q,G,V);me.setMaterial(G,ye);let ve=q.index,Te=1;if(G.wireframe===!0){if(ve=H.getWireframeAttribute(q),ve===void 0)return;Te=2}const Ue=q.drawRange,He=q.attributes.position;let be=Ue.start*Te,Ve=(Ue.start+Ue.count)*Te;pe!==null&&(be=Math.max(be,pe.start*Te),Ve=Math.min(Ve,(pe.start+pe.count)*Te)),ve!==null?(be=Math.max(be,0),Ve=Math.min(Ve,ve.count)):He!=null&&(be=Math.max(be,0),Ve=Math.min(Ve,He.count));const ft=Ve-be;if(ft<0||ft===1/0)return;le.setup(V,G,ue,q,ve);let st,nt=$;if(ve!==null&&(st=x.get(ve),nt=he,nt.setIndex(st)),V.isMesh)G.wireframe===!0?(me.setLineWidth(G.wireframeLinewidth*Wt()),nt.setMode(U.LINES)):nt.setMode(U.TRIANGLES);else if(V.isLine){let Rt=G.linewidth;Rt===void 0&&(Rt=1),me.setLineWidth(Rt*Wt()),V.isLineSegments?nt.setMode(U.LINES):V.isLineLoop?nt.setMode(U.LINE_LOOP):nt.setMode(U.LINE_STRIP)}else V.isPoints?nt.setMode(U.POINTS):V.isSprite&&nt.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))nt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Rt=V._multiDrawStarts,Ee=V._multiDrawCounts,Dt=V._multiDrawCount,Je=ve?x.get(ve).bytesPerElement:1,qn=Pe.get(G).currentProgram.getUniforms();for(let Ct=0;Ct<Dt;Ct++)qn.setValue(U,"_gl_DrawID",Ct),nt.render(Rt[Ct]/Je,Ee[Ct])}else if(V.isInstancedMesh)nt.renderInstances(be,ft,V.count);else if(q.isInstancedBufferGeometry){const Rt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ee=Math.min(q.instanceCount,Rt);nt.renderInstances(be,ft,Ee)}else nt.render(be,ft)};function Ha(v,D,q,G){W!==null&&v.isNodeMaterial&&W.setObject(G,v),mt===!0&&te.setState(v,q,!1),v.transparent===!0&&v.side===Sn&&v.forceSinglePass===!1?(v.side=Bt,v.needsUpdate=!0,Li(v,D,G),v.side=jn,v.needsUpdate=!0,Li(v,D,G),v.side=Sn):Li(v,D,G)}this.compile=function(v,D,q=null){q===null&&(q=v),W!==null&&W.renderStart(v,D,q),w=ee.get(q),w.init(D),E.push(w),q.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),v!==q&&v.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),W!==null&&W.updateLights(w.state.lightsArray),Ft=this.localClippingEnabled,mt=te.init(this.clippingPlanes,Ft),mt===!0&&te.setGlobalState(this.clippingPlanes,D),W!==null&&ce.render(w.state.shadowsArray,q,D);const G=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const pe=V.material;if(pe)if(Array.isArray(pe))for(let ye=0;ye<pe.length;ye++){const ue=pe[ye];Ha(ue,q,D,V),G.add(ue)}else Ha(pe,q,D,V),G.add(pe)}),w=E.pop(),W!==null&&W.renderEnd(),G},this.compileAsync=function(v,D,q=null){const G=this.compile(v,D,q);return new Promise(V=>{function pe(){if(G.forEach(function(ye){const ve=Pe.get(ye).currentProgram;(ve===void 0||ve.isReady())&&G.delete(ye)}),G.size===0){V(v);return}setTimeout(pe,10)}rt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ks=null;function cc(v){Ks&&Ks(v)}function Va(){Xn.stop()}function Wa(){Xn.start()}const Xn=new ql;Xn.setAnimationLoop(cc),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(v){Ks=v,re.setAnimationLoop(v),v===null?Xn.stop():Xn.start()},re.addEventListener("sessionstart",Va),re.addEventListener("sessionend",Wa),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;W!==null&&W.renderStart(v,D);const q=re.enabled===!0&&re.isPresenting===!0,G=z!==null&&(F===null||q)&&z.begin(N,F);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(D),D=re.getCamera()),v.isScene===!0&&v.onBeforeRender(N,v,D,F),w=ee.get(v,E.length),w.init(D),w.state.textureUnits=De.getTextureUnits(),E.push(w),ot.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?At.setFromArrayCamera(D):Ge.setFromProjectionMatrix(ot,nn,D.reversedDepth),Ft=this.localClippingEnabled,mt=te.init(this.clippingPlanes,Ft),C=fe.get(v,g.length),C.init(),g.push(C),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){const ye=N.xr.getDepthSensingMesh();ye!==null&&$s(ye,D,-1/0,N.sortObjects)}$s(v,D,0,N.sortObjects),C.finish(),W!==null&&W.updateLights(w.state.lightsArray),N.sortObjects===!0&&C.sort(Fe,dt),Vt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Vt&&P.addToRenderList(C,v),this.info.autoReset===!0&&this.info.reset(),mt===!0&&te.beginShadows();const V=w.state.shadowsArray;if(ce.render(V,v,D),mt===!0&&te.endShadows(),(G&&z.hasRenderPass())===!1){const ye=C.opaque,ue=C.transmissive;if(w.setupLights(),D.isArrayCamera){const ve=D.cameras;if(ue.length>0)for(let Te=0,Ue=ve.length;Te<Ue;Te++){const He=ve[Te];qa(ye,ue,v,He)}Vt&&P.render(v);for(let Te=0,Ue=ve.length;Te<Ue;Te++){const He=ve[Te];Xa(C,v,He,He.viewport)}}else ue.length>0&&qa(ye,ue,v,D),Vt&&P.render(v),Xa(C,v,D)}F!==null&&R===0&&(De.updateMultisampleRenderTarget(F),De.updateRenderTargetMipmap(F)),G&&z.end(N),v.isScene===!0&&v.onAfterRender(N,v,D),le.resetDefaultState(),L=-1,k=null,E.pop(),E.length>0?(w=E[E.length-1],De.setTextureUnits(w.state.textureUnits),mt===!0&&te.setGlobalState(N.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,W!==null&&W.renderEnd()};function $s(v,D,q,G){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)q=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)w.pushLight(v),v.castShadow&&w.pushShadow(v);else if(v.isSprite){const ye=D.isArrayCamera?At:Ge;if(!v.frustumCulled||v.intersectsFrustum(ye)){G&&St.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ot);const ue=se.update(v),ve=v.material;ve.visible&&C.push(v,ue,ve,q,St.z,null,D)}}else if(v.isMesh||v.isLine||v.isPoints){const ye=D.isArrayCamera?At:Ge;if(!v.frustumCulled||v.intersectsFrustum(ye)){const ue=se.update(v),ve=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),St.copy(v.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),St.copy(ue.boundingSphere.center)),St.applyMatrix4(v.matrixWorld).applyMatrix4(ot)),Array.isArray(ve)){const Te=ue.groups;for(let Ue=0,He=Te.length;Ue<He;Ue++){const be=Te[Ue],Ve=ve[be.materialIndex];Ve&&Ve.visible&&C.push(v,ue,Ve,q,St.z,be,D)}}else ve.visible&&C.push(v,ue,ve,q,St.z,null,D)}}}const pe=v.children;for(let ye=0,ue=pe.length;ye<ue;ye++)$s(pe[ye],D,q,G)}function Xa(v,D,q,G){const{opaque:V,transmissive:pe,transparent:ye}=v;w.setupLightsView(q),mt===!0&&te.setGlobalState(N.clippingPlanes,q),G&&me.viewport(B.copy(G)),V.length>0&&ns(V,D,q),pe.length>0&&ns(pe,D,q),ye.length>0&&ns(ye,D,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function qa(v,D,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){const be=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new dn(1,1,{generateMipmaps:!0,type:be?pn:Gt,minFilter:Bn,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}const pe=w.state.transmissionRenderTarget[G.id],ye=G.viewport||B;pe.setSize(ye.z*N.transmissionResolutionScale,ye.w*N.transmissionResolutionScale);const ue=N.getRenderTarget(),ve=N.getActiveCubeFace(),Te=N.getActiveMipmapLevel();N.setRenderTarget(pe),N.getClearColor(Q),de=N.getClearAlpha(),de<1&&N.setClearColor(16777215,.5),N.clear(),Vt&&P.render(q);const Ue=N.toneMapping;N.toneMapping=bn;const He=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),mt===!0&&te.setGlobalState(N.clippingPlanes,G),ns(v,q,G),De.updateMultisampleRenderTarget(pe),De.updateRenderTargetMipmap(pe),rt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ve=0,ft=D.length;Ve<ft;Ve++){const st=D[Ve],{object:nt,geometry:Rt,material:Ee,group:Dt}=st;if(Ee.side===Sn&&nt.layers.test(G.layers)){const Je=Ee.side;Ee.side=Bt,Ee.needsUpdate=!0,Ya(nt,q,G,Rt,Ee,Dt),Ee.side=Je,Ee.needsUpdate=!0,be=!0}}be===!0&&(De.updateMultisampleRenderTarget(pe),De.updateRenderTargetMipmap(pe))}N.setRenderTarget(ue,ve,Te),N.setClearColor(Q,de),He!==void 0&&(G.viewport=He),N.toneMapping=Ue}function ns(v,D,q){const G=D.isScene===!0?D.overrideMaterial:null;for(let V=0,pe=v.length;V<pe;V++){const ye=v[V],{object:ue,geometry:ve,group:Te}=ye;let Ue=ye.material;Ue.allowOverride===!0&&G!==null&&(Ue=G),ue.layers.test(q.layers)&&Ya(ue,D,q,ve,Ue,Te)}}function Ya(v,D,q,G,V,pe){W!==null&&V.isNodeMaterial&&W.setObject(v,V),v.onBeforeRender(N,D,q,G,V,pe),v.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(N,D,q,G,v,pe),V.transparent===!0&&V.side===Sn&&V.forceSinglePass===!1?(V.side=Bt,V.needsUpdate=!0,N.renderBufferDirect(q,D,G,V,v,pe),V.side=jn,V.needsUpdate=!0,N.renderBufferDirect(q,D,G,V,v,pe),V.side=Sn):N.renderBufferDirect(q,D,G,V,v,pe),v.onAfterRender(N,D,q,G,V,pe)}function Za(v){let D=0;for(const q of v)q.texture!==null&&D++;return D}function Li(v,D,q){D.isScene!==!0&&(D=Ht);const G=Pe.get(v),V=w.state.lights,pe=w.state.shadowsArray,ye=V.state.version,ue=ie.getParameters(v,V.state,pe,D,q,w.state.lightProbeGridArray),ve=ie.getProgramCacheKey(ue);let Te=G.programs;G.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;const Ue=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;G.envMap=T.get(v.envMap||G.environment,Ue),G.envMapRotation=G.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Te===void 0&&(v.addEventListener("dispose",je),Te=new Map,G.programs=Te,G.programVariants=new Map);let He=Te.get(ve);if(He!==void 0){if(G.currentProgram===He&&G.lightsStateVersion===ye)return $a(v,ue),He}else ue.uniforms=ie.getUniforms(v),W!==null&&v.isNodeMaterial&&W.build(v,q,ue),v.onBeforeCompile(ue,N),He=ie.acquireProgram(ue,ve),Te.set(ve,He),G.uniforms=ue.uniforms;const be=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(be.clippingPlanes=te.uniform),$a(v,ue),G.needsLights=fc(v),G.lightsStateVersion=ye,G.needsLights&&(be.ambientLightColor.value=V.state.ambient,be.lightProbe.value=V.state.probe,be.sunLights.value=V.state.sun,be.sunLightShadows.value=V.state.sunShadow,be.directionalLights.value=V.state.directional,be.directionalLightShadows.value=V.state.directionalShadow,be.spotLights.value=V.state.spot,be.spotLightShadows.value=V.state.spotShadow,be.rectAreaLights.value=V.state.rectArea,be.ltc_1.value=V.state.rectAreaLTC1,be.ltc_2.value=V.state.rectAreaLTC2,be.pointLights.value=V.state.point,be.pointLightShadows.value=V.state.pointShadow,be.hemisphereLights.value=V.state.hemi,be.sunShadowMatrix.value=V.state.sunShadowMatrix,be.sunShadowCascade.value=V.state.sunShadowCascade,be.directionalShadowMatrix.value=V.state.directionalShadowMatrix,be.spotLightMatrix.value=V.state.spotLightMatrix,be.spotLightMap.value=V.state.spotLightMap,be.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Za(w.state.lightProbeGridArray),G.currentProgram=He,G.uniformsList=null,He}function hc(v,D,q,G,V){const pe=Pe.get(v),ye=pe.currentProgram.id+","+G+","+V;let ue=pe.programVariants.get(ye);return ue===void 0?(ue=Li(v,D,q),pe.programVariants.set(ye,ue)):(pe.currentProgram=ue,pe.uniformsList=null,pe.outputColorSpace=G,pe.toneMapping=V),ue}function Ka(v){if(v.uniformsList===null){const D=v.currentProgram.getUniforms();v.uniformsList=Ds.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function $a(v,D){const q=Pe.get(v);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function uc(v,D,q,G,V){D.isScene!==!0&&(D=Ht),De.resetTextureUnits();const pe=D.fog,ye=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,ue=F===null?N.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:qe.workingColorSpace,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Te=T.get(G.envMap||ye,ve),Ue=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,He=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),be=!!q.morphAttributes.position,Ve=!!q.morphAttributes.normal,ft=!!q.morphAttributes.color;let st=bn;G.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(st=N.toneMapping);const nt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Rt=nt!==void 0?nt.length:0,Ee=Pe.get(G),Dt=w.state.lights;if(mt===!0&&(Ft===!0||v!==k)){const lt=v===k&&G.id===L;te.setState(G,v,lt)}let Je=!1,qn=!1;G.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Dt.state.version||V.isBatchedMesh&&Ee.batching===!1||!V.isBatchedMesh&&Ee.batching===!0||V.isBatchedMesh&&Ee.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ee.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ee.instancing===!1||!V.isInstancedMesh&&Ee.instancing===!0||V.isSkinnedMesh&&Ee.skinning===!1||!V.isSkinnedMesh&&Ee.skinning===!0||V.isInstancedMesh&&Ee.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ee.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ee.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ee.instancingMorph===!1&&V.morphTexture!==null||Ee.envMap!==Te||G.fog===!0&&Ee.fog!==pe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==te.numPlanes||Ee.numIntersection!==te.numIntersection)||Ee.vertexAlphas!==Ue||Ee.vertexTangents!==He||Ee.morphTargets!==be||Ee.morphNormals!==Ve||Ee.morphColors!==ft||Ee.morphTargetsCount!==Rt||Ee.numLightProbeGrids!==Za(w.state.lightProbeGridArray)?Je=!0:(Ee.outputColorSpace!==ue||Ee.toneMapping!==st)&&(qn=!0):(Je=!0,Ee.__version=G.version);let Ct=Ee.currentProgram;(Je===!0||qn===!0)&&(Ct=qn===!0?hc(G,D,V,ue,st):Li(G,D,V),W&&G.isNodeMaterial&&W.onUpdateProgram(G,Ct,Ee));let is=!1,wn=!1,Yn=!1;const Ke=Ct.getUniforms(),wt=Ee.uniforms;if(me.useProgram(Ct.program)&&(is=!0,wn=!0,Yn=!0),G.id!==L&&(L=G.id,wn=!0),is||k!==v){me.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Ke.setValue(U,"projectionMatrix",v.projectionMatrix),Ke.setValue(U,"viewMatrix",v.matrixWorldInverse);const bt=Ke.map.cameraPosition;bt!==void 0&&bt.setValue(U,rn.setFromMatrixPosition(v.matrixWorld)),at.logarithmicDepthBuffer&&Ke.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ke.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),k!==v&&(k=v,wn=!0,Yn=!0)}if(Ee.needsLights&&(Dt.state.sunShadowMap.length>0&&Ke.setValue(U,"sunShadowMap",Dt.state.sunShadowMap,De),Dt.state.directionalShadowMap.length>0&&Ke.setValue(U,"directionalShadowMap",Dt.state.directionalShadowMap,De),Dt.state.spotShadowMap.length>0&&Ke.setValue(U,"spotShadowMap",Dt.state.spotShadowMap,De),Dt.state.pointShadowMap.length>0&&Ke.setValue(U,"pointShadowMap",Dt.state.pointShadowMap,De)),V.isSkinnedMesh){Ke.setOptional(U,V,"bindMatrix"),Ke.setOptional(U,V,"bindMatrixInverse");const lt=V.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),Ke.setValue(U,"boneTexture",lt.boneTexture,De))}V.isBatchedMesh&&(Ke.setOptional(U,V,"batchingTexture"),Ke.setValue(U,"batchingTexture",V._matricesTexture,De),Ke.setOptional(U,V,"batchingIdTexture"),Ke.setValue(U,"batchingIdTexture",V._indirectTexture,De),Ke.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Ke.setValue(U,"batchingColorTexture",V._colorsTexture,De));const Kt=q.morphAttributes;if((Kt.position!==void 0||Kt.normal!==void 0||Kt.color!==void 0)&&ne.update(V,q,Ct),(wn||Ee.receiveShadow!==V.receiveShadow)&&(Ee.receiveShadow=V.receiveShadow,Ke.setValue(U,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(wt.envMapIntensity.value=D.environmentIntensity),wt.dfgLUT!==void 0&&(wt.dfgLUT.value=Rm()),wn){if(Ke.setValue(U,"toneMappingExposure",N.toneMappingExposure),Ee.needsLights&&dc(wt,Yn),pe&&G.fog===!0&&oe.refreshFogUniforms(wt,pe),oe.refreshMaterialUniforms(wt,G,xe,Ce,w.state.transmissionRenderTarget[v.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const lt=y;let bt=0;for(const mn of w.state.lightProbeGridArray)mn.texture!==null&&(lt.textures[bt]=mn.texture,lt.min[bt]=mn.boundingBox.min,lt.max[bt]=mn.boundingBox.max,lt.resolution[bt]=mn.resolution,bt++);for(const mn in lt)lt[mn].length=bt;wt.probesSH.value=lt.textures,wt.probesMin.value=lt.min,wt.probesMax.value=lt.max,wt.probesResolution.value=lt.resolution}Ds.upload(U,Ka(Ee),wt,De)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ds.upload(U,Ka(Ee),wt,De),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ke.setValue(U,"center",V.center),Ke.setValue(U,"modelViewMatrix",V.modelViewMatrix),Ke.setValue(U,"normalMatrix",V.normalMatrix),Ke.setValue(U,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const lt=G.uniformsGroups;for(let bt=0,mn=lt.length;bt<mn;bt++){const Qa=lt[bt];Ae.update(Qa,Ct),Ae.bind(Qa,Ct)}}return Ct}function dc(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.sunLights.needsUpdate=D,v.sunLightShadows.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function fc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,D,q){const G=Pe.get(v);G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Pe.get(v.texture).__webglTexture=D,Pe.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){const q=Pe.get(v);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,q=0){F=v,X=D,R=q;let G=null,V=!1,pe=!1;if(v){const ue=Pe.get(v);if(ue.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(U.FRAMEBUFFER,ue.__webglFramebuffer),B.copy(v.viewport),J.copy(v.scissor),Me=v.scissorTest,me.viewport(B),me.scissor(J),me.setScissorTest(Me),L=-1;return}else if(ue.__webglFramebuffer===void 0)De.setupRenderTarget(v);else if(ue.__hasExternalTextures)De.rebindTextures(v,Pe.get(v.texture).__webglTexture,Pe.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Ue=v.depthTexture;if(ue.__boundDepthTexture!==Ue){if(Ue!==null&&Pe.has(Ue)&&(v.width!==Ue.image.width||v.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(v)}}const ve=v.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(pe=!0);const Te=Pe.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Te[D])?G=Te[D][q]:G=Te[D],V=!0):v.samples>0&&De.useMultisampledRTT(v)===!1?G=Pe.get(v).__webglMultisampledFramebuffer:Array.isArray(Te)?G=Te[q]:G=Te,B.copy(v.viewport),J.copy(v.scissor),Me=v.scissorTest}else B.copy(Le).multiplyScalar(xe).floor(),J.copy(Qe).multiplyScalar(xe).floor(),Me=tt;if(q!==0&&(G=K),me.bindFramebuffer(U.FRAMEBUFFER,G)&&me.drawBuffers(v,G),me.viewport(B),me.scissor(J),me.setScissorTest(Me),V){const ue=Pe.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,ue.__webglTexture,q)}else if(pe){const ue=D;for(let ve=0;ve<v.textures.length;ve++){const Te=Pe.get(v.textures[ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ve,Te.__webglTexture,q,ue)}}else if(v!==null&&q!==0){const ue=Pe.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ue.__webglTexture,q)}L=-1};function Ja(v){const D=Pe.get(v);return(D.__readFormat!==v.format||D.__readType!==v.type)&&(D.__readFormat=v.format,D.__readType=v.type,D.__formatReadable=at.textureFormatReadable(v.format),D.__typeReadable=at.textureTypeReadable(v.type)),D}this.readRenderTargetPixels=function(v,D,q,G,V,pe,ye,ue=0){if(!(v&&v.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Pe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ye!==void 0&&(ve=ve[ye],Array.isArray(ve)&&(ve=ve[0])),ve){me.bindFramebuffer(U.FRAMEBUFFER,ve);try{const Te=v.textures[ue],Ue=Te.format,He=Te.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);const be=Ja(Te);if(be.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-G&&q>=0&&q<=v.height-V&&U.readPixels(D,q,G,V,ae.convert(Ue),ae.convert(He),pe)}finally{const Te=F!==null?Pe.get(F).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(v,D,q,G,V,pe,ye,ue=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Pe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ye!==void 0&&(ve=ve[ye],Array.isArray(ve)&&(ve=ve[0])),ve)if(D>=0&&D<=v.width-G&&q>=0&&q<=v.height-V){me.bindFramebuffer(U.FRAMEBUFFER,ve);const Te=v.textures[ue],Ue=Te.format,He=Te.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);const be=Ja(Te);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),U.readPixels(D,q,G,V,ae.convert(Ue),ae.convert(He),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const ft=F!==null?Pe.get(F).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,ft);const st=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Kc(U,st,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ve),U.deleteSync(st),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,q=0){const G=Math.pow(2,-q),V=Math.floor(v.image.width*G),pe=Math.floor(v.image.height*G),ye=D!==null?D.x:0,ue=D!==null?D.y:0;De.setTexture2D(v,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,ye,ue,V,pe),me.unbindTexture()},this.copyTextureToTexture=function(v,D,q=null,G=null,V=0,pe=0){let ye,ue,ve,Te,Ue,He,be,Ve,ft;const st=v.isCompressedTexture?v.mipmaps[pe]:v.image;if(q!==null)ye=q.max.x-q.min.x,ue=q.max.y-q.min.y,ve=q.isBox3?q.max.z-q.min.z:1,Te=q.min.x,Ue=q.min.y,He=q.isBox3?q.min.z:0;else{const Ke=Math.pow(2,-V);ye=Math.floor(st.width*Ke),ue=Math.floor(st.height*Ke),v.isDataArrayTexture?ve=st.depth:v.isData3DTexture?ve=Math.floor(st.depth*Ke):ve=1,Te=0,Ue=0,He=0}G!==null?(be=G.x,Ve=G.y,ft=G.z):(be=0,Ve=0,ft=0);const nt=ae.convert(D.format),Rt=ae.convert(D.type);let Ee;D.isData3DTexture?(De.setTexture3D(D,0),Ee=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(De.setTexture2DArray(D,0),Ee=U.TEXTURE_2D_ARRAY):(De.setTexture2D(D,0),Ee=U.TEXTURE_2D),me.activeTexture(U.TEXTURE0),me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),me.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);const Dt=me.getParameter(U.UNPACK_ROW_LENGTH),Je=me.getParameter(U.UNPACK_IMAGE_HEIGHT),qn=me.getParameter(U.UNPACK_SKIP_PIXELS),Ct=me.getParameter(U.UNPACK_SKIP_ROWS),is=me.getParameter(U.UNPACK_SKIP_IMAGES);me.pixelStorei(U.UNPACK_ROW_LENGTH,st.width),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,st.height),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Te),me.pixelStorei(U.UNPACK_SKIP_ROWS,Ue),me.pixelStorei(U.UNPACK_SKIP_IMAGES,He);const wn=v.isDataArrayTexture||v.isData3DTexture,Yn=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){const Ke=Pe.get(v),wt=Pe.get(D),Kt=Pe.get(Ke.__renderTarget),lt=Pe.get(wt.__renderTarget);me.bindFramebuffer(U.READ_FRAMEBUFFER,Kt.__webglFramebuffer),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let bt=0;bt<ve;bt++)wn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(v).__webglTexture,V,He+bt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.get(D).__webglTexture,pe,ft+bt)),U.blitFramebuffer(Te,Ue,Te+ye,Ue+ue,be,Ve,be+ye,Ve+ue,U.DEPTH_BUFFER_BIT,U.NEAREST);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Pe.has(v)){const Ke=Pe.get(v),wt=Pe.get(D);me.bindFramebuffer(U.READ_FRAMEBUFFER,I),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,Z);for(let Kt=0;Kt<ve;Kt++)wn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ke.__webglTexture,V,He+Kt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ke.__webglTexture,V),Yn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.__webglTexture,pe,ft+Kt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wt.__webglTexture,pe),V!==0?U.blitFramebuffer(Te,Ue,Te+ye,Ue+ue,be,Ve,be+ye,Ve+ue,U.COLOR_BUFFER_BIT,U.NEAREST):Yn?U.copyTexSubImage3D(Ee,pe,be,Ve,ft+Kt,Te,Ue,ye,ue):U.copyTexSubImage2D(Ee,pe,be,Ve,Te,Ue,ye,ue);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Yn?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(Ee,pe,be,Ve,ft,ye,ue,ve,nt,Rt,st.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,pe,be,Ve,ft,ye,ue,ve,nt,st.data):U.texSubImage3D(Ee,pe,be,Ve,ft,ye,ue,ve,nt,Rt,st):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,be,Ve,ye,ue,nt,Rt,st.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,be,Ve,st.width,st.height,nt,st.data):U.texSubImage2D(U.TEXTURE_2D,pe,be,Ve,ye,ue,nt,Rt,st);me.pixelStorei(U.UNPACK_ROW_LENGTH,Dt),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Je),me.pixelStorei(U.UNPACK_SKIP_PIXELS,qn),me.pixelStorei(U.UNPACK_SKIP_ROWS,Ct),me.pixelStorei(U.UNPACK_SKIP_IMAGES,is),pe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ee),me.unbindTexture()},this.initRenderTarget=function(v){Pe.get(v).__webglFramebuffer===void 0&&De.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?De.setTextureCube(v,0):v.isData3DTexture?De.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?De.setTexture2DArray(v,0):De.setTexture2D(v,0),me.unbindTexture()},this.resetState=function(){X=0,R=0,F=null,me.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}const Pm="modulepreload",Lm=function(i,e){return new URL(i,e).href},el={},Im=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let o=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(l=>({status:"fulfilled",value:l}),l=>({status:"rejected",reason:l}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),h=c?.nonce||c?.getAttribute("nonce");s=o(t.map(d=>{if(d=Lm(d,n),d in el)return;el[d]=!0;const u=d.endsWith(".css"),l=u?'[rel="stylesheet"]':"";if(n)for(let _=a.length-1;_>=0;_--){const M=a[_];if(M.href===d&&(!u||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${l}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":Pm,u||(p.as="script"),p.crossOrigin="",p.href=d,h&&p.setAttribute("nonce",h),document.head.appendChild(p),u)return new Promise((_,M)=>{p.addEventListener("load",_),p.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(a){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=a,window.dispatchEvent(c),!c.defaultPrevented)throw a}return s.then(a=>{for(const c of a||[])c.status==="rejected"&&r(c.reason);return e().catch(r)})};function Dm(i={}){const{immediate:e=!1,onNeedReload:t,onNeedRefresh:n,onOfflineReady:s,onRegistered:r,onRegisteredSW:a,onRegisterError:c}=i;let h,o;const d=async(l=!0)=>{await o};async function u(){if("serviceWorker"in navigator){if(h=await Im(async()=>{const{Workbox:l}=await import("./workbox-window.prod.es5-BBnX5xw4.js");return{Workbox:l}},[],import.meta.url).then(({Workbox:l})=>new l("./sw.js",{scope:"./",type:"classic"})).catch(l=>{c?.(l)}),!h)return;h.addEventListener("activated",l=>{(l.isUpdate||l.isExternal)&&(t?t():window.location.reload())}),h.addEventListener("installed",l=>{l.isUpdate||s?.()}),h.register({immediate:e}).then(l=>{a?a("./sw.js",l):r?.(l)}).catch(l=>{c?.(l)})}}return o=u(),d}const wi={koko:{id:"koko",name:"Koko",type:"Pfadfinder",ability:"Klettern",texture:"monkey-brown",baseHp:28,baseAtk:9,catchRate:.45,moves:[{name:"Tackle",power:8,type:"Normal"},{name:"Bananenwurf",power:11,type:"Normal"},{name:"Kraulen",power:3,calmBonus:20,type:"Herz"}]},bambusbueffel:{id:"bambusbueffel",name:"Bambusbüffel",type:"Dschungel",ability:"Rasten",texture:"monkey-leaf",baseHp:32,baseAtk:9,catchRate:.42,moves:[{name:"Rankenhieb",power:8,type:"Dschungel"},{name:"Bambusstoß",power:11,type:"Dschungel"}]},nebelkapuziner:{id:"nebelkapuziner",name:"Nebelkapuziner",type:"Nebel",ability:"Nebel lösen",texture:"monkey-nebula",baseHp:28,baseAtk:9,catchRate:.38,moves:[{name:"Schattenhüpfer",power:8,type:"Nebel"},{name:"Nebelschleier",power:11,type:"Nebel"}]},glutmakak:{id:"glutmakak",name:"Glutmakak",type:"Glut",ability:"Fackel",texture:"monkey-ember",baseHp:30,baseAtk:11,catchRate:.35,moves:[{name:"Funkenflug",power:9,type:"Glut"},{name:"Glutpeitsche",power:12,type:"Glut"}]},welli:{id:"welli",name:"Welli",type:"Wasser",ability:"Floßsegeln",texture:"monkey-aqua",baseHp:27,baseAtk:8,catchRate:.44,moves:[{name:"Platscher",power:7,type:"Wasser"},{name:"Aquaknarre",power:11,type:"Wasser"}]},flatterkong:{id:"flatterkong",name:"Flatterkong",type:"Flug",ability:"Fliegen",texture:"monkey-sky",baseHp:30,baseAtk:10,catchRate:.85,moves:[{name:"Flügelschlag",power:9,type:"Normal"},{name:"Sturzflug",power:12,type:"Normal"},{name:"Rückenwind",power:4,calmBonus:25,type:"Herz"}]},moosruecken:{id:"moosruecken",name:"Moosrücken-Kong",type:"Legendär · Dschungel",ability:"Urwald-Ruf",texture:"legend-moss",legendary:!0,baseHp:56,baseAtk:12,catchRate:.28,moves:[{name:"Rankenbeben",power:12,type:"Dschungel"},{name:"Mooswand",power:10,type:"Dschungel"}]},nebelmandrill:{id:"nebelmandrill",name:"Nebelgeist-Mandrill",type:"Legendär · Nebel",ability:"Traumschleier",texture:"legend-mist",legendary:!0,baseHp:64,baseAtk:13,catchRate:.24,moves:[{name:"Geisterhauch",power:13,type:"Nebel"},{name:"Traumnebel",power:11,type:"Nebel"}]},aschegorilla:{id:"aschegorilla",name:"Aschekronen-Gorilla",type:"Legendär · Glut",ability:"Herzfeuer",texture:"legend-ember",legendary:!0,baseHp:76,baseAtk:15,catchRate:.2,moves:[{name:"Vulkanfaust",power:15,type:"Glut"},{name:"Kronenfeuer",power:13,type:"Glut"}]}},Nm=[["kokonuss","Kokonuss-Affe","Pfadfinder","Klettern","monkey-brown",29,9,.52,"Tackle","Bananenwurf"],["holzmakak","Holzmakak","Pfadfinder","Sammeln","monkey-bamboo",31,10,.48,"Tackle","Bambusstoß"],["strohkong","Strohhut-Kong","Pfadfinder","Spähen","monkey-sand",28,9,.55,"Bananenwurf","Kraulen"],["trommelaffe","Trommelaffe","Pfadfinder","Rhythmus","monkey-gold",33,11,.45,"Tackle","Rankenbeben"],["baumlaeufer","Baumläufer","Pfadfinder","Sprint","monkey-brown",27,10,.52,"Tackle","Bananenwurf"],["wiesentamarin","Wiesentamarin","Pfadfinder","Flinkheit","monkey-berry",26,9,.56,"Kraulen","Tackle"],["huegelpavian","Hügelpavian","Pfadfinder","Wache","monkey-stone",35,11,.42,"Tackle","Bambusstoß"],["spechtmakak","Spechtmakak","Pfadfinder","Klopfen","monkey-copper",30,10,.48,"Tackle","Bananenwurf"],["wanderkong","Wanderkong","Pfadfinder","Ausdauer","monkey-sand",34,10,.45,"Tackle","Kraulen"],["meistergibbon","Meister-Gibbon","Pfadfinder","Balance","monkey-royal",36,12,.38,"Bananenwurf","Tackle"],["rankenaffe","Rankenaffe","Dschungel","Schwingen","monkey-leaf",30,9,.5,"Rankenhieb","Tackle"],["moosgibbon","Moosgibbon","Dschungel","Tarnung","monkey-moss",32,10,.46,"Mooswand","Rankenhieb"],["farnkapuziner","Farnkapuziner","Dschungel","Heilblatt","monkey-leaf",29,9,.5,"Rankenhieb","Kraulen"],["lianenkong","Lianenkong","Dschungel","Greifen","monkey-jade",34,11,.44,"Rankenbeben","Bambusstoß"],["bambuspanda","Bambus-Affe","Dschungel","Rasten","monkey-bamboo",33,10,.46,"Bambusstoß","Rankenhieb"],["beerenmakak","Beerenmakak","Dschungel","Naschen","monkey-berry",28,8,.55,"Kraulen","Rankenhieb"],["kronentamarin","Kronentamarin","Dschungel","Wipfelruf","monkey-jade",31,11,.42,"Rankenhieb","Bambusstoß"],["wurzelgorilla","Wurzelgorilla","Dschungel","Bodenstoß","monkey-moss",38,12,.36,"Rankenbeben","Mooswand"],["orchideenaffe","Orchideenaffe","Dschungel","Duft","monkey-berry",27,9,.52,"Kraulen","Rankenhieb"],["dornenmakak","Dornenmakak","Dschungel","Stachelfell","monkey-leaf",32,11,.44,"Rankenhieb","Bambusstoß"],["urwaldorang","Urwald-Orang","Dschungel","Kraft","monkey-copper",39,12,.35,"Rankenbeben","Tackle"],["blattfluesterer","Blattflüsterer","Dschungel","Fotosynthese","monkey-jade",30,10,.48,"Mooswand","Kraulen"],["korallenaffe","Korallenaffe","Wasser","Tauchen","monkey-coral",29,9,.5,"Aquaknarre","Platscher"],["wellenmakak","Wellenmakak","Wasser","Surfen","monkey-aqua",31,10,.46,"Aquaknarre","Tackle"],["muschelkong","Muschelkong","Wasser","Panzer","monkey-coral",34,9,.45,"Platscher","Aquaknarre"],["lagunengibbon","Lagunengibbon","Wasser","Schwimmen","monkey-aqua",28,9,.52,"Platscher","Kraulen"],["gischtpavian","Gischtpavian","Wasser","Spritzer","monkey-ice",32,11,.44,"Aquaknarre","Tackle"],["perlenkapuziner","Perlenkapuziner","Wasser","Glanz","monkey-coral",30,10,.46,"Aquaknarre","Kraulen"],["rifftamarin","Rifftamarin","Wasser","Riffschutz","monkey-aqua",27,9,.54,"Platscher","Aquaknarre"],["flutgorilla","Flutgorilla","Wasser","Woge","monkey-aqua",37,12,.36,"Aquaknarre","Tackle"],["seetangaffe","Seetangaffe","Wasser","Wickeln","monkey-moss",31,10,.48,"Platscher","Rankenhieb"],["eiswellenaffe","Eiswellenaffe","Wasser","Frost","monkey-ice",33,11,.42,"Aquaknarre","Nebelschleier"],["schattenaffe","Schattenaffe","Nebel","Verbergen","monkey-shadow",29,10,.46,"Schattenhüpfer","Tackle"],["mondmakak","Mondmakak","Nebel","Mondlicht","monkey-nebula",31,11,.42,"Nebelschleier","Schattenhüpfer"],["traumtamarin","Traumtamarin","Nebel","Schlummer","monkey-nebula",28,9,.48,"Traumnebel","Kraulen"],["sternengibbon","Sternengibbon","Nebel","Sternenlicht","monkey-royal",33,12,.38,"Geisterhauch","Nebelschleier"],["spukpavian","Spukpavian","Nebel","Erschrecken","monkey-shadow",34,11,.4,"Schattenhüpfer","Geisterhauch"],["aurakong","Aurakong","Nebel","Hellsehen","monkey-nebula",35,12,.36,"Nebelschleier","Traumnebel"],["dunstkapuziner","Dunstkapuziner","Nebel","Nebelwand","monkey-ice",29,10,.46,"Nebelschleier","Tackle"],["nachtmandrill","Nachtmandrill","Nebel","Nachtsicht","monkey-shadow",36,13,.35,"Geisterhauch","Schattenhüpfer"],["glimmeraffe","Glimmeraffe","Nebel","Leuchten","monkey-gold",27,9,.5,"Traumnebel","Kraulen"],["kristallkong","Kristallkong","Nebel","Brechung","monkey-ice",37,12,.35,"Geisterhauch","Nebelschleier"],["aschenaffe","Aschenaffe","Glut","Hitzeschild","monkey-ember",30,11,.44,"Funkenflug","Tackle"],["magmagorilla","Magmagorilla","Glut","Lavafaust","monkey-magma",38,13,.34,"Glutpeitsche","Vulkanfaust"],["funkentamarin","Funkentamarin","Glut","Zünden","monkey-ember",27,10,.5,"Funkenflug","Kraulen"],["basaltpavian","Basaltpavian","Glut","Steinhaut","monkey-stone",36,11,.4,"Tackle","Funkenflug"],["lavakapuziner","Lavakapuziner","Glut","Glühen","monkey-magma",31,12,.42,"Glutpeitsche","Funkenflug"],["schwefelmakak","Schwefelmakak","Glut","Dampf","monkey-volt",32,11,.43,"Funkenflug","Nebelschleier"],["kohlengibbon","Kohlengibbon","Glut","Wärme","monkey-shadow",29,10,.46,"Funkenflug","Glutpeitsche"],["felsenorang","Felsenorang","Glut","Erdbeben","monkey-stone",39,12,.35,"Tackle","Glutpeitsche"],["rubinkong","Rubinkong","Glut","Funkeln","monkey-magma",34,12,.38,"Glutpeitsche","Funkenflug"],["blitzmakak","Blitzmakak","Glut","Donnerfunken","monkey-volt",31,12,.4,"Funkenflug","Tackle"],["donnergorilla","Donnergorilla","Glut","Sturmschlag","monkey-volt",37,13,.34,"Glutpeitsche","Tackle"],["wolkenaffe","Wolkenaffe","Flug","Fliegen","monkey-sky",29,10,.55,"Flügelschlag","Rückenwind"],["windgibbon","Windgibbon","Flug","Fliegen","monkey-sky",31,11,.48,"Sturzflug","Flügelschlag"],["sturmkapuziner","Sturmkapuziner","Flug","Fliegen","monkey-storm",33,12,.42,"Sturzflug","Funkenflug"],["segeltamarin","Segeltamarin","Flug","Fliegen","monkey-sky",27,9,.56,"Flügelschlag","Kraulen"],["adlerkong","Adlerkong","Flug","Fliegen","monkey-gold",35,12,.38,"Sturzflug","Flügelschlag"],["schwalbenmakak","Schwalbenmakak","Flug","Fliegen","monkey-storm",28,10,.5,"Flügelschlag","Tackle"],["zenitpavian","Zenitpavian","Flug","Fliegen","monkey-royal",34,12,.38,"Sturzflug","Nebelschleier"],["brisenaffe","Brisenaffe","Flug","Fliegen","monkey-ice",30,10,.48,"Flügelschlag","Rückenwind"]],tl={Tackle:{power:8,type:"Normal"},Bananenwurf:{power:11,type:"Normal"},Kraulen:{power:3,calmBonus:20,type:"Herz"},Rückenwind:{power:4,calmBonus:25,type:"Herz"},Flügelschlag:{power:9,type:"Normal"},Sturzflug:{power:12,type:"Normal"},Rankenhieb:{power:8,type:"Dschungel"},Bambusstoß:{power:11,type:"Dschungel"},Rankenbeben:{power:12,type:"Dschungel"},Mooswand:{power:10,type:"Dschungel"},Platscher:{power:7,type:"Wasser"},Aquaknarre:{power:11,type:"Wasser"},Schattenhüpfer:{power:8,type:"Nebel"},Nebelschleier:{power:11,type:"Nebel"},Geisterhauch:{power:13,type:"Nebel"},Traumnebel:{power:11,type:"Nebel"},Funkenflug:{power:9,type:"Glut"},Glutpeitsche:{power:12,type:"Glut"},Vulkanfaust:{power:14,type:"Glut"}};for(const[i,e,t,n,s,r,a,c,h,o]of Nm)wi[i]={id:i,name:e,type:t,ability:n,texture:s,baseHp:r,baseAtk:a,catchRate:c,moves:[{name:h,...tl[h]??{power:8,type:"Normal"}},{name:o,...tl[o]??{power:10,type:"Normal"}}]};const Gs=Object.values(wi).filter(i=>!i.legendary).map(i=>i.id);function Um(i,e){const t=Gs.filter(s=>{const r=wi[s].type;return e<775&&i>=475?r==="Glut"||r==="Flug"||r==="Nebel":i>=520&&e>=776&&e<=822?r==="Dschungel"||r==="Nebel":e>=854||i<=468?r==="Wasser"||r==="Flug"||r==="Pfadfinder":r==="Pfadfinder"||r==="Dschungel"||r==="Flug"}),n=t.length>0?t:Gs;return n[Math.floor(Math.random()*n.length)]}function ic(i,e=5){const t=wi[i]??wi.koko,n=t.baseHp+(e-1)*4;return{uid:`${i}-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,speciesId:t.id,name:t.name,type:t.type,ability:t.ability,texture:t.texture,legendary:!!t.legendary,level:e,xp:0,nextXp:e*20,maxHp:n,hp:n,atk:t.baseAtk+(e-1)*2,catchRate:t.catchRate,moves:t.moves}}function Hs(i){for(const e of i)e.hp=e.maxHp}function Fm(){return{team:[ic("koko",5)],bananas:8,kongballs:12,fibers:new Set,tablets:new Set,tamedMapMonkeys:new Set,talkedNpcs:new Set,defeatedBosses:new Set,completedQuests:new Set,visitedTowns:new Set(["start-dorf"]),clearedBlockades:new Set,introSeen:!1}}const xa=[{id:"q1-aufbruch",title:"Aufbruch in Aethel",desc:"Sprich mit Prof. Aethel im Hanami-Dorf, um Route 01 und den Weg nach Zentrum-Stadt zu öffnen.",rewardText:"+3 Gold-Bananen, +4 Kong-Bälle",check:i=>i.talkedNpcs.has("aeltester"),progress:i=>i.talkedNpcs.has("aeltester")?"1/1":"0/1",reward:i=>{i.bananas+=3,i.kongballs+=4}},{id:"q2-team",title:"Gefährten auf Route 01",desc:"Gewinne das Vertrauen von mindestens 2 Kongmon im Team, um Route 06 und Route 07: Wald freizuräumen.",rewardText:"+5 Kong-Bälle",check:i=>i.team.length>=2,progress:i=>`${Math.min(2,i.team.length)}/2`,reward:i=>{i.kongballs+=5}},{id:"q3-hoehle",title:"Geheimnis der Küsten-Höhle",desc:"Erkunde eine Küsten-Höhle (über Route 03: Kanal oder Küsten-Dorf) und stelle dich dem Moosrücken-Kong.",rewardText:"+5 Gold-Bananen, +5 Kong-Bälle",check:i=>i.defeatedBosses.has("boss-moos"),progress:i=>i.defeatedBosses.has("boss-moos")?"1/1":"0/1",reward:i=>{i.bananas+=5,i.kongballs+=5}},{id:"q4-ruinen",title:"Schatten-See & Ost-Ruinen",desc:"Lies 2 Aethel-Tafeln und bezwinge den Nebelgeist-Mandrill in den Ost-Ruinen am Ende von Route 07.",rewardText:"+6 Gold-Bananen, +6 Kong-Bälle",check:i=>i.tablets.size>=2&&i.defeatedBosses.has("boss-nebel"),progress:i=>`Tafeln ${Math.min(2,i.tablets.size)}/2 · Boss ${i.defeatedBosses.has("boss-nebel")?"1/1":"0/1"}`,reward:i=>{i.bananas+=6,i.kongballs+=6}},{id:"q5-gipfel",title:"Meister des Nord-Gipfels",desc:"Sammle 3 Kronenfasern und erklimme Route 08: Bergpass bis zum Nord-Gipfel, um den Aschekronen-Gorilla zu besiegen.",rewardText:"Region Aethel gemeistert!",check:i=>i.fibers.size>=3&&i.defeatedBosses.has("boss-asche"),progress:i=>`Fasern ${Math.min(3,i.fibers.size)}/3 · Boss ${i.defeatedBosses.has("boss-asche")?"1/1":"0/1"}`,reward:()=>{}}];function Om(i){const e=[];for(const t of xa)!i.completedQuests.has(t.id)&&t.check(i)&&(i.completedQuests.add(t.id),t.reward(i),e.push(t));return e}const Un=1e3,Fn=1e3,ct=.65,j={WATER:0,SAND:1,GRASS:2,TALL_GRASS:3,PATH:4,WOOD_BRIDGE:5,ROCK:6,LAVA:7,TREE_OAK:8,PALM:9,BAMBOO:10,FLOWER:11,LANTERN:12,SHRINE_FLOOR:13,BUSH:14,SHRUB:15,TREE_JUNGLE:16,TREE_PINE:17,COBBLE:18,TREE_FRUIT:19,FENCE:20,FARM_WHEAT:21,FARM_BERRY:22,FEST_POLE:23,SNOW:24,SAKURA:25},nl=new Set([j.WATER,j.LAVA,j.TREE_OAK,j.PALM,j.BAMBOO,j.BUSH,j.TREE_JUNGLE,j.TREE_PINE,j.TREE_FRUIT,j.SAKURA,j.FENCE,j.FEST_POLE]);function Qn(i,e){let t=i*374761393+e*668265263^1542469173;return t=(t^t>>13)*1274126177,((t^t>>16)>>>0)/4294967296}function Vi(i,e,t){const n=i/t,s=e/t,r=Math.floor(n),a=Math.floor(s),c=n-r,h=s-a,o=c*c*(3-2*c),d=h*h*(3-2*h),u=Qn(r,a),l=Qn(r+1,a),p=Qn(r,a+1),_=Qn(r+1,a+1);return u+(l-u)*o+(p-u)*d+(u-l-p+_)*o*d}function Bm(i,e){return Vi(i,e,64)*.55+Vi(i,e,24)*.3+Vi(i,e,9)*.15}const Fa=[{id:"start-dorf",name:"Hanami-Dorf",cx:500,cz:840,r:16,elev:1,floor:j.GRASS,spawnX:500,spawnZ:845},{id:"wiesen-stadt",name:"Wiesen-Stadt",cx:568,cz:840,r:16,elev:1,floor:j.GRASS,spawnX:568,spawnZ:844},{id:"insel-stadt",name:"Insel-Stadt",cx:604,cz:874,r:13,elev:1,floor:j.SAND,spawnX:602,spawnZ:874},{id:"zentrum-stadt",name:"Zentrum-Stadt",cx:500,cz:798,r:17,elev:2,floor:j.COBBLE,spawnX:500,spawnZ:803},{id:"west-hafen",name:"West-Hafen",cx:456,cz:770,r:16,elev:1,floor:j.COBBLE,spawnX:456,spawnZ:774},{id:"kuesten-dorf",name:"Küsten-Dorf",cx:428,cz:848,r:15,elev:1,floor:j.SAND,spawnX:428,spawnZ:851},{id:"nord-gipfel",name:"Nord-Gipfel",cx:500,cz:734,r:15,elev:7,floor:j.COBBLE,spawnX:500,spawnZ:738}],Ji=[{id:"lab",name:"Aethel-Labor",style:"edo",x1:489,z1:826,x2:494,z2:830,doorX:491,doorZ:830,exitSpawnX:491,exitSpawnZ:832},{id:"house",name:"Omas Haus",style:"edo",x1:505,z1:826,x2:510,z2:830,doorX:507,doorZ:830,exitSpawnX:507,exitSpawnZ:832},{id:"haus-nishi",name:"Wohnhaus Nishi",style:"edo",x1:484,z1:834,x2:488,z2:838,doorX:486,doorZ:838,exitSpawnX:486,exitSpawnZ:840},{id:"haus-hidamari",name:"Wohnhaus Hidamari",style:"edo",x1:512,z1:833,x2:516,z2:837,doorX:514,doorZ:837,exitSpawnX:514,exitSpawnZ:839},{id:"shop-ramen",name:"Ramen-Stube",style:"edo-shop",x1:488,z1:847,x2:493,z2:851,doorX:490,doorZ:851,exitSpawnX:490,exitSpawnZ:853},{id:"shop-obst",name:"Obstladen Yao",style:"edo-shop",x1:507,z1:847,x2:512,z2:851,doorX:509,doorZ:851,exitSpawnX:509,exitSpawnZ:853},{id:"wiesen-center",name:"Wiesen-Zentrum",style:"bamboo",x1:559,z1:831,x2:564,z2:835,doorX:561,doorZ:835,exitSpawnX:561,exitSpawnZ:837},{id:"wiesen-mart",name:"Wiesen-Markt",style:"harbor",x1:572,z1:831,x2:576,z2:835,doorX:574,doorZ:835,exitSpawnX:574,exitSpawnZ:837},{id:"insel-haus",name:"Insel-Zuflucht",style:"harbor",x1:600,z1:866,x2:605,z2:870,doorX:602,doorZ:870,exitSpawnX:602,exitSpawnZ:872},{id:"zentrum-halle",name:"Zentrum-Halle",style:"harbor",x1:490,z1:789,x2:496,z2:793,doorX:493,doorZ:793,exitSpawnX:493,exitSpawnZ:795},{id:"zentrum-markt",name:"Zentrum-Kontor",style:"cliff",x1:505,z1:789,x2:510,z2:793,doorX:507,doorZ:793,exitSpawnX:507,exitSpawnZ:795},{id:"west-hafenamt",name:"Hafenamt West",style:"harbor",x1:448,z1:762,x2:454,z2:766,doorX:451,doorZ:766,exitSpawnX:451,exitSpawnZ:768},{id:"west-speicher",name:"Hafen-Speicher",style:"harbor",x1:459,z1:762,x2:464,z2:766,doorX:461,doorZ:766,exitSpawnX:461,exitSpawnZ:768},{id:"kuesten-haus",name:"Küsten-Hütte",style:"stilt",x1:423,z1:839,x2:428,z2:843,doorX:425,doorZ:843,exitSpawnX:425,exitSpawnZ:845},{id:"nord-festung",name:"Gipfel-Wache",style:"forge",x1:490,z1:727,x2:495,z2:731,doorX:492,doorZ:731,exitSpawnX:492,exitSpawnZ:733}],sc=[{id:"kuestenhoehle-insel",name:"Küsten-Höhle (Kanal-Insel)",x:540,z:869,exitSpawnX:540,exitSpawnZ:871,color:5824656},{id:"kuestenhoehle-west",name:"Küsten-Höhle (Weststrand)",x:462,z:859,exitSpawnX:462,exitSpawnZ:861,color:5822640},{id:"ostruinen",name:"Ost-Ruinen (Route 07)",x:588,z:795,exitSpawnX:588,exitSpawnZ:797,color:7915775},{id:"gipfelzitadelle",name:"Gipfel-Zitadelle (Nord-Gipfel)",x:500,z:725,exitSpawnX:500,exitSpawnZ:727,color:16742448}],va=[{kind:"torii",x:500,z:836},{kind:"koi_pond",x:494,z:840},{kind:"laundry",x:514,z:829},{kind:"market",x:504,z:843,color:15222856},{kind:"market",x:496,z:836,color:15771696},{kind:"playground",x:486,z:845},{kind:"fountain",x:564,z:843},{kind:"market",x:573,z:843,color:4765784},{kind:"festival",x:576,z:838},{kind:"lighthouse",x:610,z:874},{kind:"market",x:598,z:877,color:3705056},{kind:"fountain",x:496,z:799},{kind:"festival",x:506,z:800},{kind:"market",x:492,z:803,color:15771696},{kind:"market",x:508,z:803,color:3705056},{kind:"lighthouse",x:446,z:774},{kind:"market",x:452,z:776,color:3705056},{kind:"festival",x:462,z:775},{kind:"camp",x:435,z:851},{kind:"playground",x:422,z:852},{kind:"camp",x:507,z:734},{kind:"treehouse",x:526,z:834},{kind:"monkey_hut",x:531,z:834},{kind:"treehouse",x:528,z:791},{kind:"monkey_hut",x:560,z:805},{kind:"treehouse",x:566,z:791},{kind:"monkey_hut",x:480,z:816},{kind:"treehouse",x:472,z:785},{kind:"monkey_hut",x:421,z:818},{kind:"treehouse",x:436,z:806},{kind:"monkey_hut",x:484,z:766}],Ma=[{id:"blk-start-east",questId:"q1-aufbruch",kind:"guard",x:516,z:840,altX:500,altZ:822,clearMsg:"Pfadfinder-Wache Ben tritt zur Seite! Route 01 und der Weg nach Zentrum-Stadt sind jetzt frei!",blockedMsg:["Pfadfinder-Wache Ben: „Halt! Sprich zuerst mit Prof. Aethel im Hanami-Dorf, bevor du Route 01 oder Zentrum-Stadt erkundest!“"]},{id:"blk-route06-07",questId:"q2-team",kind:"bamboo",x:517,z:798,altX:482,altZ:798,clearMsg:"Deine Kongmon räumen die verschlungenen Äste beiseite! Route 07: Wald und Route 06 nach West-Hafen sind frei!",blockedMsg:["Dichtes Geäst blockiert den Weg! Mit mindestens 2 Kongmon im Team könnt ihr die Pfade ab Zentrum-Stadt freiräumen."]},{id:"blk-bergpass",questId:"q4-ruinen",kind:"boulder",x:500,z:778,clearMsg:"Der Schneefels am Bergpass gibt den Weg frei! Route 08: Bergpass zum Nord-Gipfel ist jetzt offen!",blockedMsg:["Eisige Felsen versperren Route 08: Bergpass! Lies zuerst 2 Aethel-Tafeln und bezwinge den Nebelgeist-Mandrill in den Ost-Ruinen."]}];function il(i,e,t){for(const n of Ma)if(!t?.completedQuests?.has(n.questId)&&(Math.abs(i-n.x)<=1&&Math.abs(e-n.z)<=1||n.altX!==void 0&&Math.abs(i-n.altX)<=1&&Math.abs(e-n.altZ)<=1))return n;return null}function vi(i,e){for(const t of Ji)if(i>=t.x1&&i<=t.x2&&e>=t.z1&&e<=t.z2)return!(i===t.doorX&&e===t.doorZ);for(const t of va)if(t.kind==="fountain"||t.kind==="lighthouse"||t.kind==="festival"){if(Math.abs(i-t.x)<=1&&Math.abs(e-t.z)<=1)return!0}else if(t.kind==="playground"){if(i>=t.x-1&&i<=t.x+1&&Math.abs(e-t.z)<=1)return!0}else if(t.kind==="market"){if(Math.abs(i-t.x)<=1&&e===t.z)return!0}else if(t.kind==="laundry"){if(Math.abs(i-t.x)<=1&&e===t.z)return!0}else if(t.kind==="koi_pond"){if(Math.abs(i-t.x)<=1&&Math.abs(e-t.z)<=1)return!0}else if(t.kind==="torii"){if(Math.abs(i-t.x)===1&&e===t.z)return!0}else if((t.kind==="camp"||t.kind==="monkey_hut"||t.kind==="treehouse")&&Math.abs(i-t.x)<=1&&Math.abs(e-t.z)<=1)return!0;for(const t of sc)if(Math.abs(i-t.x)<=2&&(e===t.z||e===t.z-1))return!(i===t.x&&e===t.z);return!1}function km(){const i=[{id:"r1-kokonga",speciesId:"kokonga",level:3,wild:!0,name:"Kokonga",texture:"monkey-brown",x:528,z:842},{id:"r1-blattling",speciesId:"blattling",level:4,wild:!0,name:"Blattling",texture:"monkey-leaf",x:546,z:837},{id:"r3-welli",speciesId:"welli",level:5,wild:!0,name:"Welli",texture:"monkey-aqua",x:552,z:871},{id:"insel-sky",speciesId:"flatterkong",level:5,wild:!0,name:"Flatterkong",texture:"monkey-sky",x:608,z:879},{id:"kueste-welli",speciesId:"welli",level:6,wild:!0,name:"Welli",texture:"monkey-aqua",x:444,z:861},{id:"r4-bambus",speciesId:"bambusbueffel",level:6,wild:!0,name:"Bambusbüffel",texture:"monkey-leaf",x:425,z:822},{id:"r7-nebel",speciesId:"nebelkapuziner",level:7,wild:!0,name:"Nebelkapuziner",texture:"monkey-nebula",x:545,z:796},{id:"r7-ruin",speciesId:"nebelkapuziner",level:8,wild:!0,name:"Nebelkapuziner",texture:"monkey-nebula",x:576,z:801},{id:"r8-glut",speciesId:"glutmakak",level:10,wild:!0,name:"Glutmakak",texture:"monkey-ember",x:504,z:756}];let e=0;for(const c of va)if(!(c.kind!=="monkey_hut"&&c.kind!=="treehouse"))for(const[h,o]of[[2,2],[-2,2]]){const d=c.x+h,u=c.z+o,l=Gs[e%Gs.length],p=wi[l],_=u<765?10:u<805?7:u<850?5:4;i.push({id:`camp-m-${e}`,speciesId:p.id,level:_,wild:!0,name:p.name,texture:p.texture,x:d,z:u}),e+=1}return{width:Un,height:Fn,buildings:Ji,portals:sc,monkeys:i,npcs:[{id:"aeltester",name:"Prof. Aethel",style:"elder",x:500,z:842,wander:!1,heals:!0,dialog:["Prof. Aethel: „Willkommen im Hanami-Dorf, dem idyllischsten Winkel von Region Aethel! Von hier führen Wege nach Wiesen-Stadt im Osten und Zentrum-Stadt im Norden.“","Prof. Aethel: „Über die 🗺️ Karte kannst du jederzeit zu allen besuchten Orten schnellreisen. Ich habe dein Team geheilt!“"]},{id:"oma-yuki",name:"Oma Yuki",style:"grandma",x:514,z:830,rotationY:Math.PI,wander:!1,act:"wash",heals:!0,dialog:["Oma Yuki: „Ach, du bist es, Kleiner! Ich hänge gerade die frische Wäsche auf – der Frühlingwind riecht nach Kirschblüten.“","Oma Yuki: „Wart, ich schüttel dir mal eben den Staub aus dem Fell – dein Team ist wieder topfit!“"]},{id:"opa-hideo",name:"Opa Hideo",style:"opa",x:500,z:833,ride:"bicycle",wander:!1,route:[[500,833],[511,833],[511,844],[500,844],[489,844],[489,833]],dialog:["Opa Hideo: „Ho ho! Mit dem Drahteseln bin ich der Schnellste im ganzen Dorf – rischa, rischa!“","Opa Hideo: „Pass auf, wenn ich durchs Torii fahre, meine Klingel ist sehr laut!“"]},{id:"hanami-kind",name:"Kleiner Kenji",style:"scout",x:503,z:838,wander:!0,dialog:["Kleiner Kenji: „Opa Hideo fährt jede Wette den ganzen Tag im Kreis! Ob ihm nicht schwindlig wird?“"]},{id:"wiesen-botaniker",name:"Wiesen-Hüterin Lena",style:"gardener",x:566,z:841,wander:!0,heals:!0,dialog:["Wiesen-Hüterin Lena: „Südlich über Route 03: Kanal erreichst du Insel-Stadt und die Küsten-Höhle!“","Wiesen-Hüterin Lena: „Ich habe dein Team gestärkt.“"]},{id:"insel-kapitaen",name:"Insel-Lotse Kai",style:"fisher",x:600,z:874,wander:!0,dialog:["Insel-Lotse Kai: „Auf der kleinen Nachbarinsel westlich vom Kanal liegt der Eingang zur Küsten-Höhle!“"]},{id:"zentrum-buerger",name:"Kurierin Nora",style:"researcher",x:500,z:797,wander:!0,heals:!0,dialog:["Kurierin Nora: „Zentrum-Stadt ist das Herz von Aethel: Westlich geht es über Route 06 nach West-Hafen, östlich über Route 07: Wald zu den Ost-Ruinen!“","Kurierin Nora: „Im Norden windet sich Route 08: Bergpass bis zum Nord-Gipfel. Dein Team ist geheilt!“"]},{id:"hafenmeister",name:"Hafenmeister Bram",style:"merchant",x:456,z:771,wander:!0,heals:!0,dialog:["Hafenmeister Bram: „Willkommen in West-Hafen! Südlich über Route 05 und Route 04 gelangst du ins Küsten-Dorf.“","Hafenmeister Bram: „Ich habe dein Team geheilt!“"]},{id:"kuesten-fischer",name:"Küsten-Fischer Jan",style:"fisher",x:430,z:849,wander:!0,dialog:["Küsten-Fischer Jan: „Folge dem Südstrand nach Osten – dort öffnet sich die westliche Küsten-Höhle!“"]},{id:"gipfel-waechter",name:"Gipfel-Wächterin Sira",style:"ember",x:498,z:735,wander:!0,heals:!0,dialog:["Gipfel-Wächterin Sira: „Du hast den Nord-Gipfel erklommen! Hinter mir thront die Gipfel-Zitadelle. Ich heile dein Team!“"]}],props:va,animals:[{id:"cat-1",kind:"cat",x:502,z:837},{id:"chick-1",kind:"chicken",x:503,z:841},{id:"sheep-1",kind:"sheep",x:576,z:844},{id:"sheep-2",kind:"sheep",x:578,z:845},{id:"chick-2",kind:"chicken",x:432,z:846}],collectibles:[{id:"fiber-1",kind:"fiber",name:"Kronenfaser der Küste",x:543,z:870,dialog:["Du findest die leuchtende Kronenfaser der Küsten-Insel!"]},{id:"fiber-2",kind:"fiber",name:"Kronenfaser des Schatten-Sees",x:545,z:796,dialog:["Am Ufer des Schatten-Sees schimmert eine Kronenfaser!"]},{id:"fiber-3",kind:"fiber",name:"Kronenfaser des West-Strands",x:458,z:860,dialog:["Du findest die dritte Kronenfaser vor der westlichen Küsten-Höhle!"]},{id:"tablet-1",kind:"tablet",name:"Aethel-Tafel I",x:504,z:837,dialog:["Aethel-Tafel I: „Vom Hanami-Dorf bis zum Nord-Gipfel verbinden sieben Pfade die Region Aethel.“"]},{id:"tablet-2",kind:"tablet",name:"Aethel-Tafel II",x:542,z:798,dialog:["Aethel-Tafel II: „Im Schatten-See spiegeln sich die alten Ost-Ruinen.“"]},{id:"tablet-3",kind:"tablet",name:"Aethel-Tafel III",x:432,z:847,dialog:["Aethel-Tafel III: „Hinter den Küsten-Höhlen wacht der Geist des Gipfels.“"]}],chests:[{id:"chest-1",x:522,z:842},{id:"chest-2",x:568,z:860},{id:"chest-3",x:598,z:878},{id:"chest-4",x:486,z:794},{id:"chest-5",x:450,z:786},{id:"chest-6",x:425,z:830},{id:"chest-7",x:552,z:796},{id:"chest-8",x:584,z:798},{id:"chest-9",x:490,z:766},{id:"chest-10",x:506,z:752}]}}function zm(i,e){for(const t of Ji)if(i>=t.x1&&i<=t.x2&&e>=t.z1&&e<=t.z2)return t;return null}function Gm(i,e){if(i>=534&&i<=546&&e>=862&&e<=873){if(i===540&&(e===869||e===870))return{tile:j.SHRINE_FLOOR,elev:1};if((i===538||i===542)&&e===868)return{tile:j.LANTERN,elev:1};if(e<=868){const t=Math.hypot(i-540,e-865);if(t<=4.5)return{tile:j.ROCK,elev:Math.min(4,2+Math.floor(4.5-t))}}}if(i>=456&&i<=468&&e>=851&&e<=862){if(i===462&&(e===859||e===860))return{tile:j.SHRINE_FLOOR,elev:1};if((i===460||i===464)&&e===858)return{tile:j.LANTERN,elev:1};if(e<=858){const t=Math.hypot(i-462,e-855);if(t<=5.2)return{tile:j.ROCK,elev:Math.min(5,2+Math.floor(5.2-t))}}}if(i>=581&&i<=596&&e>=787&&e<=801){if(i>=587&&i<=589&&e>=795&&e<=797)return{tile:j.SHRINE_FLOOR,elev:2};if((i===586||i===590)&&e===796)return{tile:j.LANTERN,elev:2};if(e<=794){const t=Math.hypot(i-588,e-791);if(t<=5.5)return{tile:j.ROCK,elev:Math.min(5,3+Math.floor((5.5-t)*.7))}}}if(i>=480&&i<=520&&e>=705&&e<=728){if(i>=498&&i<=502&&e>=725&&e<=727)return(i===498||i===502)&&e===725?{tile:j.LANTERN,elev:7}:{tile:j.SHRINE_FLOOR,elev:7};if(e<=724){const t=Math.hypot(i-500,(e-714)*1.15);if(t<=15){const n=Math.min(12,7+Math.floor((15-t)*.45));return n>=10?{tile:j.SNOW,elev:n}:{tile:j.ROCK,elev:n}}}}return null}function gt(i,e){if(i<0||i>=Un||e<0||e>=Fn)return{tile:j.WATER,elev:0};const t=Gm(i,e);if(t)return t;const n=Math.abs(i-500)<=1&&e>=798&&e<=842,s=Math.abs(e-840)<=1&&i>=500&&i<=568,r=Math.abs(i-568)<=1&&e>=840&&e<=875,a=Math.abs(e-874)<=1&&i>=540&&i<=604,c=Math.abs(e-798)<=1&&i>=477&&i<=500||Math.abs(i-478)<=1&&e>=769&&e<=799||Math.abs(e-770)<=1&&i>=456&&i<=479,h=Math.abs(i-456)<=1&&e>=770&&e<=799||Math.abs(e-798)<=1&&i>=427&&i<=457,o=Math.abs(i-428)<=1&&e>=798&&e<=850,d=Math.abs(e-860)<=1&&i>=428&&i<=464,u=Math.abs(i-428)<=1&&e>=848&&e<=861,l=Math.abs(e-798)<=1&&i>=500&&i<=589,p=Math.abs(i-500)<=1&&e>=773&&e<=798,_=Math.abs(e-774)<=1&&i>=489&&i<=501,M=Math.abs(i-490)<=1&&e>=760&&e<=775,m=Math.abs(e-761)<=1&&i>=489&&i<=511,f=Math.abs(i-510)<=1&&e>=747&&e<=762,S=Math.abs(e-748)<=1&&i>=499&&i<=511,A=Math.abs(i-500)<=1&&e>=725&&e<=749,y=n||s||r||a||c||h||o||d||u||l||p||_||M||m||f||S||A,C=e>=854&&i>=518,w=i<=413||e>=866&&i<=520,g=i<=445&&e<=782,E=i>=435&&i<=444&&e>=793&&e<=826,z=Math.hypot(i-545,e-788)<=5.5;if((C||E)&&(r||a||h)){const X=Math.hypot(i-604,e-874)<=13,R=Math.hypot(i-540,e-870)<=6.5;if(!X&&!R)return{tile:j.WOOD_BRIDGE,elev:1}}const N=Math.hypot(i-604,e-874),O=Math.hypot(i-540,e-870);if(O<=6.5)return a?{tile:j.PATH,elev:1}:{tile:O>5?j.SAND:j.GRASS,elev:1};if(z)return{tile:j.WATER,elev:0};if(g&&!c&&!h)return{tile:j.WATER,elev:0};if(w)return{tile:j.WATER,elev:0};if(C&&N>13&&O>6.5)return{tile:j.WATER,elev:0};if(E)return{tile:j.WATER,elev:0};for(const X of Fa){const R=Math.hypot(i-X.cx,e-X.cz);if(R<=X.r){if(zm(i,e))return{tile:j.GRASS,elev:X.elev};if(y||R<3.5)return{tile:j.PATH,elev:X.elev};if(Ji.some(B=>i===B.doorX&&e>=B.doorZ&&e<=B.doorZ+2))return{tile:j.PATH,elev:X.elev};if(Ji.find(B=>e===B.doorZ+1&&i>=B.x1&&i<=B.x2&&i!==B.doorX)&&!vi(i,e))return{tile:i%2===0?j.FARM_BERRY:j.FLOWER,elev:X.elev};if(X.id==="start-dorf"){if([[497,837],[503,837],[497,843],[503,843]].some(([J,Me])=>i===J&&e===Me))return{tile:j.LANTERN,elev:X.elev};if(R<5.2)return{tile:j.PATH,elev:X.elev};if(R>X.r-2.4&&(i+e)%4===0&&!vi(i,e))return{tile:j.SAKURA,elev:X.elev};if(Qn(i+61,e+17)<.06&&!vi(i,e))return{tile:j.FLOWER,elev:X.elev}}return R>X.r-2.2&&(i+e)%5===0&&!vi(i,e)?X.id==="nord-gipfel"?{tile:j.LANTERN,elev:X.elev}:X.id==="kuesten-dorf"||X.id==="insel-stadt"?{tile:j.PALM,elev:X.elev}:{tile:j.TREE_FRUIT,elev:X.elev}:{tile:X.floor,elev:X.elev}}}if(n)return{tile:j.PATH,elev:e>=822?1:2};if(s)return{tile:j.PATH,elev:1};if(r||a)return{tile:j.PATH,elev:1};if(c)return e>=784?{tile:j.PATH,elev:2}:{tile:j.PATH,elev:1};if(h||o||u)return{tile:j.PATH,elev:1};if(d)return{tile:j.SAND,elev:1};if(l)return{tile:j.PATH,elev:2};if(p)return{tile:j.PATH,elev:e>=780?2:3};if(_)return{tile:j.PATH,elev:i>=496?3:4};if(M)return{tile:j.PATH,elev:e>=768?4:5};if(m)return{tile:j.PATH,elev:i<=500?5:6};if(f)return{tile:j.PATH,elev:e>=755?6:7};if(S||A)return{tile:j.PATH,elev:7};const W=Qn(i,e),K=Bm(i,e);if(e>=852&&i>=414&&i<=518)return{tile:W<.06?j.PALM:j.SAND,elev:1};if(i>=414&&i<=423&&e>=796&&e<=838||i>=448&&i<=468&&e>=802&&e<=856){const X=i>=452&&i<=464&&e>=820&&e<=845?6:4;return{tile:X>=6&&W<.45?j.SNOW:j.ROCK,elev:X}}if(e<=776&&i>=476&&i<=526){const X=Math.hypot(i-500,e-734),R=Math.max(2,Math.min(9,Math.floor(9-X*.16)));return R>=7?{tile:W<.55?j.SNOW:j.ROCK,elev:R}:W<.12?{tile:j.TREE_PINE,elev:R}:{tile:j.ROCK,elev:R}}if(i>=518&&i<=605&&e>=776&&e<=822)return Math.hypot(i-545,e-788)<=7.5?{tile:W<.15?j.FLOWER:j.GRASS,elev:1}:W<.24?{tile:j.TREE_PINE,elev:2}:W<.36?{tile:j.TALL_GRASS,elev:2}:{tile:j.GRASS,elev:2};const I=Vi(i+137,e+291,14);return Vi(i+419,e+83,18)>.58?W<.18?{tile:j.TREE_OAK,elev:1}:W<.25?{tile:j.BUSH,elev:1}:{tile:j.GRASS,elev:1}:I>.52?{tile:j.TALL_GRASS,elev:e<820?2:1}:K>.72&&W<.1?{tile:j.FLOWER,elev:1}:{tile:j.GRASS,elev:e<820?2:1}}function Hm(i,e){return Math.hypot(i-500,e-840)<=17?"Hanami-Dorf":Math.hypot(i-568,e-840)<=17?"Wiesen-Stadt":Math.hypot(i-604,e-874)<=14?"Insel-Stadt":Math.hypot(i-500,e-798)<=18?"Zentrum-Stadt":Math.hypot(i-456,e-770)<=17?"West-Hafen":Math.hypot(i-428,e-848)<=16?"Küsten-Dorf":Math.hypot(i-500,e-734)<=18?"Nord-Gipfel":Math.hypot(i-545,e-788)<=10?"Schatten-See":Math.hypot(i-588,e-796)<=12?"Ost-Ruinen":e>=855&&i>=530?"Route 03: Kanal":e>=832&&e<=848&&i>=515&&i<=555?"Route 01":i>=515&&e>=778&&e<=820?"Route 07: Wald":e<=780&&i>=478&&i<=522?"Route 08: Bergpass":i<=450&&e>=795&&e<=845?"Route 04":i>=445&&i<=468&&e>=775&&e<=802?"Route 05":i>=465&&i<=492&&e>=765&&e<=802?"Route 06":"Region Aethel"}class Vm{constructor(e,t,n){this.gameState=e,this.onSelectLeader=t,this.onFastTravel=n,this.dialogLines=[],this.dialogIdx=0,this.dialogOpen=!1,this.teamOpen=!1,this.questOpen=!1,this.mapOpen=!1,this.toastTimer=null,this.root=document.getElementById("ui-layer"),this.hudPill=document.getElementById("hud-pill"),this.questBtn=document.getElementById("quest-btn"),this.mapBtn=document.getElementById("map-btn"),this.questToast=document.getElementById("quest-toast"),this.dialogEl=document.getElementById("dialog-box"),this.dialogText=document.getElementById("dialog-text"),this.teamModal=document.getElementById("team-modal"),this.teamList=document.getElementById("team-list"),this.teamClose=document.getElementById("team-close"),this.questModal=document.getElementById("quest-modal"),this.questList=document.getElementById("quest-list"),this.questClose=document.getElementById("quest-close"),this.mapModal=document.getElementById("map-modal"),this.mapList=document.getElementById("map-list"),this.mapClose=document.getElementById("map-close"),this.battleHud=document.getElementById("battle-hud"),this.enemyNameEl=document.getElementById("enemy-name"),this.enemyHpFill=document.getElementById("enemy-hp-fill"),this.enemyChanceEl=document.getElementById("enemy-chance"),this.playerNameEl=document.getElementById("player-name"),this.playerHpFill=document.getElementById("player-hp-fill"),this.playerStatsEl=document.getElementById("player-stats"),this.battleMsgEl=document.getElementById("battle-msg"),this.battleButtonsEl=document.getElementById("battle-buttons"),this.hudPill.addEventListener("click",s=>{s.stopPropagation(),this.toggleTeam()}),this.teamClose.addEventListener("click",s=>{s.stopPropagation(),this.toggleTeam(!1)}),this.teamModal.addEventListener("click",s=>{s.target===this.teamModal&&this.toggleTeam(!1)}),this.questBtn.addEventListener("click",s=>{s.stopPropagation(),this.toggleQuests()}),this.questClose.addEventListener("click",s=>{s.stopPropagation(),this.toggleQuests(!1)}),this.questModal.addEventListener("click",s=>{s.target===this.questModal&&this.toggleQuests(!1)}),this.mapBtn.addEventListener("click",s=>{s.stopPropagation(),this.toggleMap()}),this.mapClose.addEventListener("click",s=>{s.stopPropagation(),this.toggleMap(!1)}),this.mapModal.addEventListener("click",s=>{s.target===this.mapModal&&this.toggleMap(!1)}),this.dialogEl.addEventListener("click",s=>{s.stopPropagation(),this.advanceDialog()}),this.flyBtn=document.createElement("button"),this.flyBtn.id="fly-btn",this.flyBtn.type="button",this.flyBtn.textContent="🦅 Fliegen",this.flyBtn.addEventListener("click",s=>{s.stopPropagation(),this.onToggleFly&&this.onToggleFly()}),this.mapBtn.parentElement.appendChild(this.flyBtn),this.refreshHud()}isModalOpen(){return this.dialogOpen||this.teamOpen||this.questOpen||this.mapOpen}toggleMap(e){if(this.mapOpen=e!==void 0?e:!this.mapOpen,!this.mapOpen){this.mapModal.classList.add("hidden");return}this.mapList.innerHTML="";for(const t of Fa){const n=this.gameState.visitedTowns?.has(t.id)??!0,s=document.createElement("button");s.type="button",s.className="team-row",s.disabled=!n,s.style.opacity=n?"1":"0.5",s.innerHTML=`<span class="team-badge">${n?"📍":"🔒"}</span><span><strong>${t.name}</strong> ${n?`(${t.spawnX}, ${t.spawnZ})`:"— noch gesperrt"}</span>`,n&&s.addEventListener("click",()=>{this.toggleMap(!1),this.onFastTravel&&this.onFastTravel(t)}),this.mapList.appendChild(s)}this.mapModal.classList.remove("hidden")}refreshHud(e){e&&(this.currentRegion=e);const t=this.gameState.team.length,n=this.gameState.team[0],s=this.gameState.fibers.size,r=this.gameState.tablets.size,a=this.currentRegion?` | ${this.currentRegion}`:"";this.hudPill.textContent=`Team (${t}): ${n.name} Lv.${n.level} | 🌿${s}/3 | 📜${r}/3${a}`,this.questBtn.textContent=`📜 Quests (${this.gameState.completedQuests.size}/${xa.length})`,this.flyBtn&&(this.flyBtn.style.display="",this.flyBtn.textContent=this.isFlying?"🛬 Landen":"🦅 Fliegen")}checkQuests(){const e=Om(this.gameState);if(e.length>0){this.refreshHud();const t=e[e.length-1];this.questToast.textContent=`✅ Quest abgeschlossen: ${t.title}`,this.questToast.classList.remove("hidden"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.questToast.classList.add("hidden")},3400),this.onQuestCompleted&&this.onQuestCompleted(e)}return e}toggleQuests(e){if(this.questOpen=e!==void 0?e:!this.questOpen,!this.questOpen){this.questModal.classList.add("hidden");return}this.renderQuests(),this.questModal.classList.remove("hidden")}renderQuests(){this.questList.innerHTML="";for(const e of xa){const t=this.gameState.completedQuests.has(e.id),n=document.createElement("div");n.className=`quest-item ${t?"is-done":""}`,n.innerHTML=`
        <div class="quest-title">
          <span>${t?"✅":"🔸"} ${e.title}</span>
          <span>${t?"Fertig":e.progress(this.gameState)}</span>
        </div>
        <div>${e.desc}</div>
        <div class="quest-reward">Belohnung: ${e.rewardText}</div>
      `,this.questList.appendChild(n)}}showDialog(e,t=null){this.dialogLines=Array.isArray(e)?e:[e],this.dialogIdx=0,this.dialogOnClose=t,this.dialogText.textContent=this.dialogLines[0],this.dialogOpen=!0,this.dialogEl.classList.remove("hidden")}advanceDialog(){if(this.dialogOpen)if(this.dialogIdx+1<this.dialogLines.length)this.dialogIdx+=1,this.dialogText.textContent=this.dialogLines[this.dialogIdx];else{this.dialogOpen=!1,this.dialogEl.classList.add("hidden");const e=this.dialogOnClose;this.dialogOnClose=null,e&&e()}}toggleTeam(e){if(this.teamOpen=e!==void 0?e:!this.teamOpen,!this.teamOpen){this.teamModal.classList.add("hidden");return}this.renderTeam(),this.teamModal.classList.remove("hidden")}renderTeam(){this.teamList.innerHTML="",this.gameState.team.forEach((e,t)=>{const n=document.createElement("button");n.type="button",n.className=`team-row ${t===0?"is-leader":""}`,n.innerHTML=`
        <span class="team-badge">${t===0?"★":t+1}</span>
        <span class="team-info"><strong>${e.name}</strong> (${e.type}) · Lv.${e.level} · KP ${e.hp}/${e.maxHp}</span>
      `,n.addEventListener("click",()=>{if(t>0){const[s]=this.gameState.team.splice(t,1);this.gameState.team.unshift(s),this.refreshHud(),this.renderTeam(),this.onSelectLeader&&this.onSelectLeader(s)}}),this.teamList.appendChild(n)})}showBattleHud(e){this.hudPill.classList.toggle("hidden",e),this.questBtn.classList.toggle("hidden",e),this.mapBtn.classList.toggle("hidden",e),this.battleHud.classList.toggle("hidden",!e)}updateBattleStatus(e,t,n,s){this.enemyNameEl.textContent=`${e.name}  Lv.${e.level}`;const r=Math.max(0,e.hp/e.maxHp);this.enemyHpFill.style.width=`${r*100}%`,this.enemyHpFill.style.background=r>.5?"#48c858":r>.2?"#f0c838":"#e04848",this.enemyChanceEl.textContent=`Zähm-Chance: ~${n}%`,this.playerNameEl.textContent=`${t.name}  Lv.${t.level}`;const a=Math.max(0,t.hp/t.maxHp);this.playerHpFill.style.width=`${a*100}%`,this.playerHpFill.style.background=a>.5?"#48c858":a>.2?"#f0c838":"#e04848",this.playerStatsEl.textContent=`KP ${t.hp}/${t.maxHp} · EP ${t.xp}/${t.nextXp}`,s!==void 0&&(this.battleMsgEl.textContent=s)}setBattleButtons(e){this.battleButtonsEl.innerHTML="";for(const t of e){const n=document.createElement("button");n.type="button",n.className=`battle-btn ${t.cls||""}`,n.textContent=t.label,n.disabled=!!t.disabled,n.addEventListener("click",t.onClick),this.battleButtonsEl.appendChild(n)}}}const jt={".":0,",":1,"~":2,"=":3,T:4,"*":5,W:6,R:7,D:8,_:9,E:10,"#":11,B:12},sl=new Set([jt["~"],jt.T,jt.W,jt.R,jt["#"],jt.B]),ws={lab:{id:"lab",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBBB__BBBB#","#__________#","#__BB__BB__#","#__________#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"lab"},{x:6,y:7,target:"overworld",buildingId:"lab"}],monkeys:[{id:"prof-aethel-lab",isNpc:!0,npcStyle:"researcher",heals:!0,name:"Prof. Aethel",x:5,y:2,dialog:["Prof. Aethel: „Willkommen im Aethel-Labor im Hanami-Dorf! Ich habe dein Team geheilt.“","Prof. Aethel: „Erkunde Route 01 nach Wiesen-Stadt oder ziehe nach Norden Richtung Zentrum-Stadt!“"]}]},house:{id:"house",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBB____BBB#","#__________#","#__________#","#____BB____#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"house"},{x:6,y:7,target:"overworld",buildingId:"house"}],monkeys:[{id:"haus-aoi",isNpc:!0,npcStyle:"weaver",heals:!0,name:"Omas Enkelin Aoi",x:3,y:4,dialog:["Omas Enkelin Aoi: „Oma Yuki ist draußen und wäscht – setz dich solange! Dein Team ist ausgeruht.“"]}]},"shop-ramen":{id:"shop-ramen",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#_B_B__B_B_#","#__________#","#____BB____#","#__________#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"shop-ramen"},{x:6,y:7,target:"overworld",buildingId:"shop-ramen"}],monkeys:[{id:"ramen-genzo",isNpc:!0,npcStyle:"merchant",heals:!0,name:"Ramen-Koch Genzo",x:5,y:3,dialog:["Ramen-Koch Genzo: „Eine schale meiner Bananen-Ramen und du kannst wieder stundenlang klettern! Dein Team ist wieder topfit.“","Ramen-Koch Genzo: „Komm wieder, wenn du den Nord-Gipfel bezwungen hast – dann gibt es die Extragramme!“"]}]},"shop-obst":{id:"shop-obst",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBB____BBB#","#__________#","#__BB__BB__#","#__________#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"shop-obst"},{x:6,y:7,target:"overworld",buildingId:"shop-obst"}],monkeys:[{id:"obst-yui",isNpc:!0,npcStyle:"gardener",heals:!0,name:"Obsthändlerin Yui",x:6,y:3,dialog:["Obsthändlerin Yui: „Frische Kirschen aus unserem eigenen Hain! Ich habe deinem Team eine Portion Energie spendiert.“"]}]},"haus-nishi":{id:"haus-nishi",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBB____BBB#","#__________#","#__________#","#_____BB___#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"haus-nishi"},{x:6,y:7,target:"overworld",buildingId:"haus-nishi"}],monkeys:[{id:"nishi-rei",isNpc:!0,npcStyle:"grandma",heals:!0,name:"Tanaka-Oma Rei",x:4,y:4,dialog:["Tanaka-Oma Rei: „Nimm dir ein Stück Kirschkuchen mit! Dein Team hat sich eine Pause verdient.“"]}]},"haus-hidamari":{id:"haus-hidamari",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#_BB____BB_#","#__________#","#__________#","#___BB_____#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"haus-hidamari"},{x:6,y:7,target:"overworld",buildingId:"haus-hidamari"}],monkeys:[{id:"hidamari-haru",isNpc:!0,npcStyle:"fisher",name:"Familienvater Haru",x:6,y:4,dialog:["Familienvater Haru: „Hörst du die Klingel von Opa Hideos Fahrrad? Seit 40 Jahren fährt er dieselbe Runde – pünktlich wie die Kirschblüte im Frühling.“"]}]},"zentrum-halle":{id:"zentrum-halle",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBBB__BBBB#","#__________#","#__BB__BB__#","#__________#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"zentrum-halle"},{x:6,y:7,target:"overworld",buildingId:"zentrum-halle"}],monkeys:[{id:"zentrum-healer",isNpc:!0,npcStyle:"researcher",heals:!0,name:"Zentrum-Meister",x:5,y:2,dialog:["Zentrum-Meister: „Willkommen in Zentrum-Stadt! Dein Team ist wieder topfit.“","Zentrum-Meister: „Von hier führen Route 06 nach West-Hafen, Route 07 zu den Ost-Ruinen und Route 08 zum Nord-Gipfel.“"]}]},"west-hafenamt":{id:"west-hafenamt",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBB____BBB#","#__________#","#__________#","#____BB____#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"west-hafenamt"},{x:6,y:7,target:"overworld",buildingId:"west-hafenamt"}],monkeys:[{id:"west-healer",isNpc:!0,npcStyle:"merchant",heals:!0,name:"Hafen-Inspektor",x:6,y:3,dialog:["Hafen-Inspektor: „In West-Hafen legen alle Boote von Region Aethel an. Dein Team wurde geheilt!“"]}]},"nord-festung":{id:"nord-festung",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBBB__BBBB#","#__________#","#__________#","#__BB__BB__#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"nord-festung"},{x:6,y:7,target:"overworld",buildingId:"nord-festung"}],monkeys:[{id:"nord-healer",isNpc:!0,npcStyle:"ember",heals:!0,name:"Gipfel-Kommandant",x:5,y:3,dialog:["Gipfel-Kommandant: „Vor dir liegt die Gipfel-Zitadelle. Ich habe dein Team geheilt!“"]}]}},rl={"kuestenhoehle-insel":{id:"kuestenhoehle-insel",name:"Küsten-Höhle (Kanal-Insel)",themeBg:1057824,floorColor:3889224,wallColor:4741202,width:14,height:14,spawnX:6,spawnY:11,rows:["##############","#____________#","#_~~______~~_#","#_~~______~~_#","#____________#","#___######___#","#____________#","#_,,______,,_#","#_,,______,,_#","#____________#","#____#__#____#","#____________#","#_____EE_____#","##############"],exits:[{x:6,y:12,target:"overworld",portalId:"kuestenhoehle-insel"},{x:7,y:12,target:"overworld",portalId:"kuestenhoehle-insel"}],monkeys:[{id:"insel-guard-1",speciesId:"welli",level:6,wild:!0,name:"Welli",texture:"monkey-aqua",x:4,y:7},{id:"boss-moos",bossId:"boss-moos",speciesId:"moosruecken",level:9,wild:!0,legendary:!0,name:"Moosrücken-Kong",texture:"legend-moss",x:7,y:2}]},"kuestenhoehle-west":{id:"kuestenhoehle-west",name:"Küsten-Höhle (Weststrand)",themeBg:1056812,floorColor:4610148,wallColor:3819604,width:14,height:14,spawnX:6,spawnY:11,rows:["##############","#____________#","#_~~______~~_#","#____________#","#__##____##__#","#____________#","#_,,______,,_#","#____________#","#____####____#","#____________#","#___#____#___#","#____________#","#_____EE_____#","##############"],exits:[{x:6,y:12,target:"overworld",portalId:"kuestenhoehle-west"},{x:7,y:12,target:"overworld",portalId:"kuestenhoehle-west"}],monkeys:[{id:"west-guard-1",speciesId:"bambusbueffel",level:8,wild:!0,name:"Bambusbüffel",texture:"monkey-leaf",x:9,y:6},{id:"boss-moos-west",bossId:"boss-moos",speciesId:"moosruecken",level:10,wild:!0,legendary:!0,name:"Moosrücken-Kong",texture:"legend-moss",x:7,y:2}]},ostruinen:{id:"ostruinen",name:"Ost-Ruinen",themeBg:1317936,floorColor:5135480,wallColor:3555416,width:14,height:14,spawnX:6,spawnY:11,rows:["##############","#____________#","#_~~______~~_#","#____________#","#__##____##__#","#____________#","#_____##_____#","#____________#","#_~~______~~_#","#____________#","#___#____#___#","#____________#","#_____EE_____#","##############"],exits:[{x:6,y:12,target:"overworld",portalId:"ostruinen"},{x:7,y:12,target:"overworld",portalId:"ostruinen"}],monkeys:[{id:"ruin-guard-1",speciesId:"nebelkapuziner",level:8,wild:!0,name:"Nebelkapuziner",texture:"monkey-nebula",x:9,y:7},{id:"boss-nebel",bossId:"boss-nebel",speciesId:"nebelmandrill",level:11,wild:!0,legendary:!0,name:"Nebelgeist-Mandrill",texture:"legend-mist",x:7,y:2}]},gipfelzitadelle:{id:"gipfelzitadelle",name:"Gipfel-Zitadelle (Nord-Gipfel)",themeBg:2102820,floorColor:6051940,wallColor:4078150,width:14,height:14,spawnX:6,spawnY:11,rows:["##############","#____________#","#_~~______~~_#","#_~~______~~_#","#____________#","#__~~____~~__#","#__~~____~~__#","#____________#","#___#____#___#","#____________#","#_~~______~~_#","#____________#","#_____EE_____#","##############"],exits:[{x:6,y:12,target:"overworld",portalId:"gipfelzitadelle"},{x:7,y:12,target:"overworld",portalId:"gipfelzitadelle"}],monkeys:[{id:"gipfel-guard-1",speciesId:"glutmakak",level:11,wild:!0,name:"Glutmakak",texture:"monkey-ember",x:4,y:6},{id:"boss-asche",bossId:"boss-asche",speciesId:"aschegorilla",level:14,wild:!0,legendary:!0,name:"Aschekronen-Gorilla",texture:"legend-ember",x:7,y:2}]}},rc=[{dx:0,dy:1},{dx:0,dy:-1},{dx:-1,dy:0},{dx:1,dy:0}];function ac(i,e,t,n,s,r,a){if(n===r&&s===a)return[];if(!t(r,a))return null;const c=(p,_)=>_*i+p,h=new Uint8Array(i*e),o=new Int32Array(i*e).fill(-1),d=[c(n,s)];h[c(n,s)]=1;const u=c(r,a);let l=0;for(;l<d.length;){const p=d[l++];if(p===u){const m=[];let f=p;for(;f!==c(n,s);){const S=f%i,A=Math.floor(f/i);m.push({x:S,y:A}),f=o[f]}return m.reverse(),m}const _=p%i,M=Math.floor(p/i);for(const{dx:m,dy:f}of rc){const S=_+m,A=M+f;if(S<0||S>=i||A<0||A>=e)continue;const y=c(S,A);h[y]||t(S,A)&&(h[y]=1,o[y]=p,d.push(y))}}return null}function Wm(i,e,t,n,s,r,a){let c=null;for(const{dx:h,dy:o}of rc){const d=r+h,u=a+o;if(d<0||d>=i||u<0||u>=e)continue;if(d===n&&u===s)return[];if(!t(d,u))continue;const l=ac(i,e,t,n,s,d,u);l&&(!c||l.length<c.length)&&(c=l)}return c}const Xm=new Wn(1,1,1),Ar=new Map;function qm(){const i=document.createElement("canvas");i.width=16,i.height=16;const e=i.getContext("2d");e.fillStyle="#e8e8e8",e.fillRect(0,0,16,16);for(let n=0;n<16;n++)for(let s=0;s<16;s++){const r=s===0||n===0||s===15||n===15,a=(s*73+n*139)%17/17;r?(e.fillStyle="rgba(0,0,0,0.09)",e.fillRect(s,n,1,1)):a<.25?(e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(s,n,1,1)):a>.78&&(e.fillStyle="rgba(0,0,0,0.10)",e.fillRect(s,n,1,1))}const t=new Ol(i);return t.magFilter=ut,t.minFilter=ut,new qs({color:16777215,map:t})}function Nt(i,e,t=.14){const n=new qs({color:i});return n.onBeforeCompile=s=>{s.uniforms.uTime=e,s.uniforms.uSwayAmp={value:t},s.vertexShader=`uniform float uTime;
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
      transformed.z += cos(uTime * 1.9 + wx * 0.5 + wz * 0.65) * (uSwayAmp * 0.7) * hf;`)},n}function Ym(i){const e=document.createElement("canvas");e.width=16,e.height=16;const t=e.getContext("2d");t.fillStyle="#2c84d0",t.fillRect(0,0,16,16),t.fillStyle="#58b4f4",t.fillRect(2,3,5,1),t.fillRect(9,11,5,1),t.fillStyle="#a8e4ff",t.fillRect(3,2,3,1),t.fillRect(10,10,3,1);const n=new Ol(e);n.wrapS=Yi,n.wrapT=Yi,n.magFilter=ut,n.minFilter=ut;const s=new qs({color:16777215,map:n,transparent:!0,opacity:.9});return s.userData.waterTex=n,s.onBeforeCompile=r=>{r.uniforms.uTime=i,r.vertexShader=`uniform float uTime;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float wx = position.x;
      float wz = position.z;
      #ifdef USE_INSTANCING
        wx += instanceMatrix[3][0];
        wz += instanceMatrix[3][2];
      #endif
      if (position.y > 0.0) {
        transformed.y += sin(uTime * 2.6 + wx * 0.8 + wz * 0.6) * 0.09;
      }`)},s}function xt(i,e={}){const t=`${i}-${e.transparent?"t":"o"}-${e.opacity??1}`;return Ar.has(t)||Ar.set(t,new qs({color:i,...e})),Ar.get(t)}function b(i,e,t,n,s,r,a,c,h=!0){const o=new sn(Xm,xt(s));return o.scale.set(e,t,n),o.position.set(r,a,c),o.castShadow=h,o.receiveShadow=h,i.add(o),o}function Zm(){const i=new we,e=new we;e.position.set(-.12,.34,0),b(e,.16,.2,.16,2766928,0,-.1,0),b(e,.18,.1,.22,14168626,0,-.25,.03),b(e,.19,.04,.23,16053496,0,-.32,.03),i.add(e);const t=new we;t.position.set(.12,.34,0),b(t,.16,.2,.16,2766928,0,-.1,0),b(t,.18,.1,.22,14168626,0,-.25,.03),b(t,.19,.04,.23,16053496,0,-.32,.03),i.add(t),b(i,.44,.44,.26,2385096,0,.56,0),b(i,.16,.44,.27,16185082,0,.56,.01),b(i,.05,.44,.28,14168112,0,.56,.01),b(i,.46,.06,.28,3876892,0,.37,0),b(i,.34,.07,.28,1723552,0,.78,0),b(i,.36,.36,.16,14189604,0,.56,-.19),b(i,.34,.12,.14,15771712,0,.78,-.19);const n=new we;n.position.set(-.29,.74,0),b(n,.13,.26,.14,2385096,0,-.11,0),b(n,.12,.1,.12,16306084,0,-.29,0),i.add(n);const s=new we;return s.position.set(.29,.74,0),b(s,.13,.26,.14,2385096,0,-.11,0),b(s,.12,.1,.12,16306084,0,-.29,0),i.add(s),b(i,.18,.08,.18,15449228,0,.82,0),b(i,.46,.42,.42,16306084,0,1.04,0),b(i,.05,.12,.1,15777422,-.25,1.03,.01),b(i,.05,.12,.1,15777422,.25,1.03,.01),b(i,.48,.24,.18,3548186,0,1.08,-.14),b(i,.07,.16,.14,3548186,-.22,1.06,.1),b(i,.07,.16,.14,3548186,.22,1.06,.1),b(i,.07,.11,.04,1709600,-.1,1.03,.21,!1),b(i,.07,.11,.04,1709600,.1,1.03,.21,!1),b(i,.03,.04,.05,16777215,-.09,1.06,.21,!1),b(i,.03,.04,.05,16777215,.11,1.06,.21,!1),b(i,.5,.2,.46,14168626,0,1.3,0),b(i,.34,.11,.47,16316666,0,1.32,.01),b(i,.48,.06,.22,10230812,0,1.21,.24),i.userData={leftLeg:e,rightLeg:t,leftArm:n,rightArm:s},i}function yi(i){const e={"monkey-brown":{fur:9393710,belly:16043936,accent:16305208},"monkey-leaf":{fur:3902530,belly:13693096,accent:7396434},"monkey-aqua":{fur:3046088,belly:13430527,accent:6084863},"monkey-nebula":{fur:6057656,belly:14477050,accent:8974591},"monkey-ember":{fur:12071972,belly:16300160,accent:16745504},"monkey-sky":{fur:4890344,belly:16054527,accent:16769104,wings:!0},"monkey-storm":{fur:3953800,belly:14215423,accent:16308280,wings:!0},"monkey-gold":{fur:13933092,belly:16773296,accent:16771144},"monkey-bamboo":{fur:7119940,belly:15267012,accent:4753456},"monkey-sand":{fur:13149288,belly:16312520,accent:14710840},"monkey-berry":{fur:12077176,belly:16306404,accent:16746680},"monkey-stone":{fur:7634056,belly:13685980,accent:15771712},"monkey-copper":{fur:11820076,belly:16042140,accent:4769960},"monkey-royal":{fur:6438044,belly:15786239,accent:16308288},"monkey-moss":{fur:3042872,belly:12904612,accent:8707144},"monkey-jade":{fur:2660464,belly:13170916,accent:6353080},"monkey-coral":{fur:14704720,belly:16769240,accent:4774120},"monkey-ice":{fur:8702184,belly:16055551,accent:12645631},"monkey-shadow":{fur:3157052,belly:10261684,accent:12081400},"monkey-magma":{fur:9184280,belly:16293968,accent:16736280},"monkey-volt":{fur:14202912,belly:16775368,accent:4774143},"legend-moss":{fur:2517040,belly:12380316,accent:16308296,legend:!0},"legend-mist":{fur:4478108,belly:14478079,accent:8452351,legend:!0},"legend-ember":{fur:6560792,belly:15766612,accent:16758824,legend:!0}},t=e[i]??e["monkey-brown"],n=new we,s=new we;s.position.set(-.15,.2,-.02),b(s,.14,.14,.14,t.fur,0,-.05,0),b(s,.16,.09,.22,t.belly,0,-.155,.07),n.add(s);const r=new we;r.position.set(.15,.2,-.02),b(r,.14,.14,.14,t.fur,0,-.05,0),b(r,.16,.09,.22,t.belly,0,-.155,.07),n.add(r),b(n,.44,.38,.32,t.fur,0,.36,.02),b(n,.3,.28,.08,t.belly,0,.35,.16);const a=new we;a.position.set(-.28,.46,.06),b(a,.12,.28,.12,t.fur,0,-.12,0),b(a,.13,.09,.13,t.belly,-.01,-.29,.02),t.legend&&b(a,.22,.14,.24,t.accent,-.02,.08,-.04),n.add(a);const c=new we;c.position.set(.28,.46,.06),b(c,.12,.28,.12,t.fur,0,-.12,0),b(c,.13,.09,.13,t.belly,.01,-.29,.02),t.legend&&b(c,.22,.14,.24,t.accent,.02,.08,-.04),n.add(c);const h=new we;h.position.set(0,.28,-.16),b(h,.09,.12,.14,t.fur,0,0,-.02),b(h,.09,.22,.09,t.fur,0,.14,-.1),b(h,.09,.09,.14,t.fur,0,.28,-.06),b(h,.13,.13,.13,t.accent,0,.36,-.02),n.add(h);const o=new we;o.position.set(0,.6,.04),b(o,.46,.4,.4,t.fur,0,.16,.01),b(o,.34,.26,.08,t.belly,0,.15,.19),b(o,.26,.16,.1,t.belly,0,.08,.23),b(o,.04,.04,.03,2890260,-.04,.12,.28,!1),b(o,.04,.04,.03,2890260,.04,.12,.28,!1),b(o,.14,.2,.08,t.fur,-.29,.18,0),b(o,.08,.12,.09,t.belly,-.29,.18,.01),b(o,.14,.2,.08,t.fur,.29,.18,0),b(o,.08,.12,.09,t.belly,.29,.18,.01),t.legend?(b(o,.4,.1,.38,16308288,0,.41,.01),b(o,.1,.18,.1,t.accent,-.14,.53,.12),b(o,.1,.22,.1,t.accent,0,.55,.12),b(o,.1,.18,.1,t.accent,.14,.53,.12),n.scale.setScalar(1.42)):i==="monkey-aqua"?(b(o,.15,.09,.05,1054752,-.11,.21,.24,!1),b(o,.15,.09,.05,1054752,.11,.21,.24,!1),b(o,.1,.03,.05,2635848,0,.22,.24,!1),b(n,.46,.16,.34,15218744,0,.23,.02),b(o,.1,.18,.2,t.accent,0,.44,-.02)):i==="monkey-leaf"?(b(o,.5,.18,.44,7095332,0,.36,.01),b(o,.42,.1,.36,9197618,0,.48,.01),b(o,.12,.2,.12,t.accent,0,.58,.02)):i==="monkey-nebula"?(b(o,.72,.07,.68,15255656,0,.38,.01),b(o,.44,.18,.42,15916164,0,.49,.01),b(o,.46,.06,.44,3696824,0,.43,.01)):i==="monkey-ember"?(b(o,.12,.22,.3,16746528,0,.46,.01,!1),b(o,.08,.16,.16,16769096,0,.58,.01,!1),b(n,.44,.1,.34,3287598,0,.52,.02)):(b(o,.14,.16,.14,t.accent,0,.42,.03),b(n,.44,.1,.34,14170168,0,.52,.02),b(n,.1,.16,.06,14170168,.12,.42,.19)),i!=="monkey-aqua"&&(b(o,.08,.11,.04,1971736,-.1,.21,.22,!1),b(o,.08,.11,.04,1971736,.1,.21,.22,!1),b(o,.035,.04,.05,16777215,-.11,.24,.22,!1),b(o,.035,.04,.05,16777215,.09,.24,.22,!1)),n.add(o);let d=null,u=null;return t.wings&&(b(o,.16,.14,.16,t.accent,0,.42,.02),d=new we,d.position.set(-.2,.46,-.14),b(d,.46,.14,.24,16777215,-.24,.04,-.04),b(d,.34,.12,.18,t.fur,-.52,.08,-.06),b(d,.22,.08,.14,t.accent,-.7,.11,-.06),n.add(d),u=new we,u.position.set(.2,.46,-.14),b(u,.46,.14,.24,16777215,.24,.04,-.04),b(u,.34,.12,.18,t.fur,.52,.08,-.06),b(u,.22,.08,.14,t.accent,.7,.11,-.06),n.add(u)),n.userData={isMonkey:!0,leftLeg:s,rightLeg:r,leftArm:a,rightArm:c,tail:h,head:o,leftWing:d,rightWing:u},n}function Km(){const i=new we;return b(i,.9,1.15,.75,7358504,0,.575,0),b(i,.14,.26,.78,14698568,-.25,.85,0),b(i,.14,.26,.78,4753632,-.05,.85,0),b(i,.14,.26,.78,4765784,.15,.85,0),b(i,.16,.24,.78,15779904,.32,.45,0),i}function $m(i,e=0){const t=new we;t.position.y=e;const n=i.x2-i.x1+1,s=(i.z2??i.y2)-(i.z1??i.y1)+1,r=(i.x1+i.x2)/2,a=i.z1??i.y1,c=i.z2??i.y2,h=(a+c)/2,o=i.style??"stilt",d=o==="stilt"?.55:0,u=o==="edo"||o==="edo-shop";if(o==="stilt"){for(const y of[i.x1-.3,i.x2+.3])for(const C of[a-.3,c+.3])b(t,.24,.6,.24,7095332,y,.3,C);b(t,n+.2,.16,s+.8,10250296,r,d,h+.35),b(t,1.2,.14,.5,8934444,i.doorX,.15,c+.9),b(t,1.2,.14,.4,10250296,i.doorX,.35,c+.72)}const l={stilt:14201980,harbor:15659766,bamboo:14213304,cliff:6976128,forge:4732988,edo:15919832,"edo-shop":15919832},p={stilt:[13147200,14463056,15519856],harbor:[2904208,3957932,5537996],bamboo:[3962932,5017664,6598740],cliff:[3949656,5003376,6583440],forge:[7874592,10236968,13125680],edo:[3950166,3029064,5003888],"edo-shop":[4607584,3554896,5661304]},[_,M,m]=p[o]??p.stilt,f=l[o]??16051418,S=o==="harbor"?2.4:1.75;b(t,n-.15,S,s-.15,f,r,d+S/2,h),b(t,n,.22,s,8156260,r,d+.11,h);for(const y of[i.x1-.4,i.x2+.4])for(const C of[a-.4,c+.4])b(t,.2,S,.2,o==="bamboo"?6072388:u?3943454:6307876,y,d+S/2,C);u&&b(t,n,.18,.18,3943454,r,d+S-.1,c+.05);for(let y=i.x1;y<=i.x2;y++){if(y===i.doorX)continue;const C=o==="forge"?16750640:u?16769696:8442111;b(t,.54,.56,.12,u?3943454:3160136,y,d+.98,c+.46,!1),b(t,.4,.42,.14,C,y,d+.98,c+.46,!1),o==="harbor"&&(b(t,.64,.16,.24,14174280,y,d+1.4,c+.54),b(t,.54,.56,.12,3160136,y,d+1.9,c+.46,!1),b(t,.4,.42,.14,8442111,y,d+1.9,c+.46,!1)),o==="cliff"&&b(t,.18,.24,.18,16310360,y,d+1.42,c+.56,!1)}b(t,.78,1.08,.14,4992024,i.doorX,d+.54,c+.46,!1),b(t,.58,.94,.16,u?6045736:8934444,i.doorX,d+.47,c+.46,!1),b(t,.1,.1,.18,16308288,i.doorX+.16,d+.5,c+.47,!1),u&&b(t,1,.14,.7,10254408,i.doorX,.07,c+.75),o==="edo-shop"&&(b(t,1.7,.1,.16,11546664,i.doorX,d+1.24,c+.52),b(t,.38,.72,.06,14174280,i.doorX-.42,d+.86,c+.55,!1),b(t,.38,.72,.06,14174280,i.doorX+.42,d+.86,c+.55,!1),b(t,.24,.3,.24,15222856,i.x1+.3,d+1.34,c+.6,!1),b(t,.24,.3,.24,15222856,i.x2-.3,d+1.34,c+.6,!1));const A=d+S;return b(t,n+.4,.32,s+.4,_,r,A+.16,h),b(t,n-.25,.34,s-.35,M,r,A+.48,h),b(t,n-.95,.28,s-1,m,r,A+.78,h),(o==="harbor"||o==="forge")&&(b(t,.46,.9,.46,5785672,i.x2-.5,A+.75,a+.5),o==="forge"&&b(t,.28,.24,.28,16742440,i.x2-.5,A+1.25,a+.5,!1)),t}function Jm(){const i=new we;return b(i,.46,.14,.46,4769880,0,.45,0),b(i,.14,.24,.14,16310344,-.16,.62,.16),b(i,.14,.24,.14,16310344,.16,.62,.16),b(i,.14,.28,.14,16310344,0,.66,-.16),i}function Qm(){const i=new we;return b(i,.66,.9,.24,7239816,0,.45,0),b(i,.44,.1,.26,10023167,0,.68,0,!1),b(i,.36,.08,.26,10023167,0,.5,0,!1),b(i,.42,.08,.26,10023167,0,.34,0,!1),i}function Ns(i="fisher"){const e={fisher:{coat:3176624,pants:3688536,hat:15255632,hair:4730912,belt:7095332},researcher:{coat:16053496,pants:3424340,hat:null,hair:6045744,belt:3160136},scout:{coat:3968072,pants:5783592,hat:7383104,hair:2891288,belt:9197618},elder:{coat:9457816,pants:3681348,hat:null,hair:15263984,belt:15777856,beard:!0},ember:{coat:12073e3,pants:2892840,hat:15761456,hair:2103320,belt:4735048},gardener:{coat:6072388,pants:4996136,hat:14205032,hair:3680284,belt:7884848},merchant:{coat:2906264,pants:2634824,hat:13121592,hair:4732968,belt:16308288},monk:{coat:5004424,pants:2633800,hat:11061480,hair:2367528,belt:15786112},weaver:{coat:14186552,pants:4994084,hat:6862928,hair:2628632,belt:15257728},grandma:{coat:9201840,pants:6047864,hat:null,hair:14211296,belt:15257728,hairBun:!0},opa:{coat:9208952,pants:4999236,hat:7100988,hair:14211296,belt:5786688,beard:!0}},t=e[i]??e.fisher,n=new we,s=new we;s.position.set(-.12,.34,0),b(s,.16,.22,.16,t.pants,0,-.11,0),b(s,.17,.1,.2,3680288,0,-.28,.02),n.add(s);const r=new we;r.position.set(.12,.34,0),b(r,.16,.22,.16,t.pants,0,-.11,0),b(r,.17,.1,.2,3680288,0,-.28,.02),n.add(r),b(n,.44,.44,.28,t.coat,0,.56,0),b(n,.46,.07,.3,t.belt,0,.38,0);const a=new we;a.position.set(-.29,.74,0),b(a,.13,.26,.14,t.coat,0,-.11,0),b(a,.12,.1,.12,16306084,0,-.29,0),n.add(a);const c=new we;return c.position.set(.29,.74,0),b(c,.13,.26,.14,t.coat,0,-.11,0),b(c,.12,.1,.12,16306084,0,-.29,0),n.add(c),b(n,.18,.08,.18,15449228,0,.82,0),b(n,.44,.42,.42,16306084,0,1.03,0),b(n,.46,.22,.44,t.hair,0,1.18,-.02),b(n,.07,.1,.04,1972256,-.1,1.02,.21,!1),b(n,.07,.1,.04,1972256,.1,1.02,.21,!1),t.beard&&b(n,.22,.18,.08,t.hair,0,.87,.2),t.hairBun&&b(n,.2,.2,.2,t.hair,0,1.34,-.08),t.hat&&(b(n,.64,.08,.64,t.hat,0,1.27,0),b(n,.42,.16,.42,t.hat,0,1.38,0)),n.userData={leftLeg:s,rightLeg:r,leftArm:a,rightArm:c},n}function jm(i=5824656){const e=new we;b(e,.45,2,.6,5265512,-.85,1,0),b(e,.45,2,.6,5265512,.85,1,0),b(e,2.3,.45,.65,6450300,0,2.1,0),b(e,1.4,.3,.5,i,0,2.42,0,!1);const t=new sn(new Wn(1.25,1.8,.18),xt(i,{transparent:!0,opacity:.72}));return t.position.set(0,.95,0),e.add(t),e}function e0(){const i=new we;return b(i,2.2,.34,2.2,9081502,0,.17,0),b(i,1.8,.24,1.8,4761840,0,.28,0,!1),b(i,.56,1.1,.56,7765642,0,.65,0),b(i,1,.2,1,9081502,0,1.15,0),b(i,.26,.5,.26,8443135,0,1.45,0,!1),i}function t0(){const i=new we;return b(i,.16,1.6,.16,9197618,-1,.8,0),b(i,.16,1.6,.16,9197618,.4,.8,0),b(i,1.65,.16,.18,7095332,-.3,1.58,0),b(i,.06,.9,.06,13160668,-.5,1.05,0),b(i,.06,.9,.06,13160668,-.1,1.05,0),b(i,.52,.08,.26,15222856,-.3,.58,0),b(i,.5,1.1,.5,3705056,1.2,.55,-.2),b(i,.44,.12,1.2,16308288,1.2,.55,.55),i}function n0(i=15222856){const e=new we;return b(e,1.6,.62,.72,9197618,0,.31,0),b(e,.12,1.5,.12,7095332,-.72,.75,-.28),b(e,.12,1.5,.12,7095332,.72,.75,-.28),b(e,1.75,.18,.96,i,0,1.52,.08),b(e,.44,.18,.98,16316664,0,1.53,.08),b(e,.26,.22,.26,16308280,-.4,.72,.05),b(e,.26,.22,.26,15222856,.35,.72,.05),e}function i0(){const i=new we;b(i,2.8,.36,2,10250296,0,.18,0),b(i,.14,1.8,.14,7095332,-1.2,.9,-.7),b(i,.14,1.8,.14,7095332,1.2,.9,-.7),b(i,2.6,.1,.1,4992024,0,1.75,-.7);for(const[e,t]of[[-.8,16271432],[-.25,16308288],[.25,4773992],[.8,4761848]])b(i,.24,.28,.24,t,e,1.56,-.7,!1);return i}function s0(i="chicken"){const e=new we;if(i==="chicken")b(e,.34,.3,.4,16316664,0,.25,0),b(e,.24,.24,.24,16316664,0,.48,.14),b(e,.12,.1,.1,15218744,0,.62,.14,!1),b(e,.1,.08,.12,16298016,0,.46,.3,!1),b(e,.06,.14,.06,16298016,-.08,.07,0),b(e,.06,.14,.06,16298016,.08,.07,0);else if(i==="pig"){b(e,.46,.38,.64,16032948,0,.32,0),b(e,.34,.3,.28,16032948,0,.4,.36),b(e,.18,.14,.1,14973072,0,.36,.52,!1);for(const[t,n]of[[-.14,-.2],[.14,-.2],[-.14,.2],[.14,.2]])b(e,.1,.16,.1,14973072,t,.08,n)}else if(i==="cat")b(e,.3,.24,.44,16315628,0,.2,0),b(e,.22,.2,.2,16315628,0,.38,.16),b(e,.06,.09,.05,3683384,-.06,.52,.16,!1),b(e,.06,.09,.05,3683384,.06,.52,.16,!1),b(e,.05,.05,.05,15235216,0,.42,.28,!1),b(e,.07,.26,.06,15261908,0,.32,-.26,!1),b(e,.2,.06,.2,15251568,0,.02,.02);else{b(e,.52,.44,.66,16052968,0,.36,0),b(e,.32,.28,.26,3683384,0,.46,.36);for(const[t,n]of[[-.15,-.22],[.15,-.22],[-.15,.22],[.15,.22]])b(e,.1,.18,.1,3683384,t,.09,n)}return e}function r0(){const i=new we,e=14172212,t=2889752;return b(i,.44,2.7,.44,e,-1.5,1.35,0),b(i,.44,2.7,.44,e,1.5,1.35,0),b(i,.56,.18,.56,t,-1.5,.09,0),b(i,.56,.18,.56,t,1.5,.09,0),b(i,3.7,.28,.3,e,0,2.2,0),b(i,4.2,.26,.44,t,0,2.78,0),b(i,4.5,.14,.48,t,0,2.96,0),b(i,.52,.36,.12,16050898,0,2.52,0,!1),i}function a0(){const i=new we;b(i,.14,1.5,.14,7095332,-1.6,.75,0),b(i,.14,1.5,.14,7095332,1.6,.75,0),b(i,3.3,.05,.05,15261904,0,1.44,0,!1);const e=[[-1.2,.5,4765928],[-.6,.64,16316664],[0,.46,16308296],[.6,.58,15235224],[1.2,.5,9234592]];for(const[t,n,s]of e)b(i,.44,n,.08,s,t,1.44-n/2,0,!1),b(i,.46,.07,.1,14209216,t,1.44,0,!1);return b(i,.62,.3,.5,7899296,-1.05,.15,.72),b(i,.5,.1,.4,9097456,-1.05,.3,.72,!1),b(i,.4,.42,.4,8015398,1.15,.21,.7),i}function o0(){const i=new we;return b(i,3.4,.24,2.7,9081502,0,.12,0),b(i,2.9,.18,2.2,2917584,0,.21,0,!1),b(i,.3,.1,.16,16283704,-.6,.31,-.4,!1),b(i,.26,.1,.15,16316664,.5,.31,.35,!1),b(i,.24,.1,.14,16308296,.1,.31,.7,!1),b(i,.4,.06,.4,4765784,-.8,.29,.6,!1),i}function l0(){const i=new we,e=3700920,t=2631728,n=c=>{const h=new we;return h.position.set(0,.38,c),b(h,.08,.1,.78,t,0,.3,0),b(h,.08,.1,.78,t,0,-.3,0),b(h,.08,.78,.1,t,0,0,.3),b(h,.08,.78,.1,t,0,0,-.3),b(h,.05,.6,.05,12107980,0,0,0,!1),b(h,.05,.05,.6,12107980,0,0,0,!1),h},s=n(-.52),r=n(.55);i.add(s,r),b(i,.1,.1,1.05,e,0,.5,0),b(i,.1,.5,.1,e,0,.72,-.42),b(i,.1,.42,.1,e,0,.64,.4),b(i,.34,.1,.3,4207660,0,.94,-.42),b(i,.72,.1,.1,6318192,0,1.06,.46),b(i,.1,.24,.1,6318192,0,.92,.46),b(i,.36,.24,.24,13149272,0,1,.62);const a=Ns("opa");return a.position.set(0,.62,-.36),a.rotation.y=0,i.add(a),i.userData={...a.userData,wheels:[s,r],isBicycle:!0},i}function c0(){const i=new we;return b(i,.72,.44,.54,9196072,0,.22,0),b(i,.76,.16,.58,11562036,0,.48,0),b(i,.16,.2,.6,16308288,0,.38,0,!1),i}function h0(){const i=new we;return b(i,1.3,.7,1.4,14186552,-.8,.35,-.4),b(i,.8,.4,1.4,15767624,-.8,.9,-.4),b(i,.56,.14,.16,6043680,.6,.07,.3),b(i,.16,.14,.56,6043680,.6,.07,.3),b(i,.26,.36,.26,16742432,.6,.26,.3,!1),b(i,.14,.22,.14,16769096,.6,.48,.3,!1),i}function u0(){const i=new we;return b(i,2.2,.2,2.2,9198640,0,.1,0),b(i,.24,1.2,1.8,13149272,-.88,.8,0),b(i,.24,1.2,1.8,13149272,.88,.8,0),b(i,1.8,1.2,.24,12096072,0,.8,-.88),b(i,.56,1.2,.24,13149272,-.68,.8,.88),b(i,.56,1.2,.24,13149272,.68,.8,.88),b(i,.72,1,.16,2365458,0,.7,.82,!1),b(i,1.1,.24,.32,15771696,0,1.32,.92),b(i,2.6,.36,2.6,3902526,0,1.56,0),b(i,2,.34,2,5154888,0,1.88,0),b(i,1.2,.28,1.2,7131224,0,2.16,0),b(i,.44,.28,.44,8015398,1.25,.14,.75),b(i,.3,.16,.3,16308280,1.25,.34,.75),i}function d0(){const i=new we;b(i,.82,2.6,.82,7095332,0,1.3,0),b(i,1.15,.45,1.15,5912604,0,.22,0),b(i,.1,2.6,.1,11038776,-.24,1.3,.56),b(i,.1,2.6,.1,11038776,.24,1.3,.56);for(let e=.35;e<=2.45;e+=.35)b(i,.56,.08,.12,13143112,0,e,.56);return b(i,2.8,.24,2.8,10250292,0,2.65,0),b(i,2.8,.36,.12,8146468,0,2.95,-1.34),b(i,.12,.36,2.8,8146468,-1.34,2.95,0),b(i,.12,.36,2.8,8146468,1.34,2.95,0),b(i,.9,.36,.12,8146468,-.95,2.95,1.34),b(i,.9,.36,.12,8146468,.95,2.95,1.34),b(i,1.7,1.1,1.5,13146194,0,3.3,-.25),b(i,.56,.85,.14,2628628,0,3.2,.48,!1),b(i,2.6,.45,2.5,3047476,0,4.05,-.15),b(i,1.8,.4,1.7,4761670,0,4.45,-.15),b(i,1,.3,1,7131224,0,4.78,-.15),i}const al=4.8,f0=7.8,Dn=24,Xe=new Wn(1,1,1);class p0{constructor(e,t,n){this.gameState=e,this.ui=t,this.onStartBattle=n,this.overworldData=km(),this.uTime={value:0},this.terrainMat=qm(),this.waterMat=Ym(this.uTime),this.grassBladeMat=Nt(3839030,this.uTime,.16),this.grassTipMat=Nt(9365612,this.uTime,.18),this.oakLeaf1Mat=Nt(2914348,this.uTime,.08),this.oakLeaf2Mat=Nt(4366400,this.uTime,.1),this.jungleLeafMat=Nt(2385960,this.uTime,.09),this.vineMat=Nt(6211656,this.uTime,.15),this.palmTopMat=Nt(5027912,this.uTime,.14),this.bambooMat=Nt(5417024,this.uTime,.14),this.bushMat=Nt(3045934,this.uTime,.07),this.shrubMat=Nt(5018680,this.uTime,.1),this.flowerMat=Nt(16277592,this.uTime,.12),this.fruitLeafMat=Nt(3839032,this.uTime,.08),this.wheatMat=Nt(15254600,this.uTime,.13),this.sakuraLeaf1Mat=Nt(15900862,this.uTime,.09),this.sakuraLeaf2Mat=Nt(16304344,this.uTime,.11),this.scene=new Ll,this.scene.background=new ze(8967416),this.scene.fog=new Ws(8967416,36,78),this.camera=new Zt(42,1,.1,110);const s=new Hl(16777215,3960376,.95);this.scene.add(s),this.sun=new Xl(16774880,1.15),this.sun.position.set(14,26,16),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=2,this.sun.shadow.camera.far=85;const r=26;this.sun.shadow.camera.left=-r,this.sun.shadow.camera.right=r,this.sun.shadow.camera.top=r,this.sun.shadow.camera.bottom=-r,this.scene.add(this.sun),this.scene.add(this.sun.target),this.worldGroup=new we,this.chunkGroup=new we,this.scene.add(this.worldGroup),this.scene.add(this.chunkGroup),this.targetMarker=new we,b(this.targetMarker,.92,.08,.92,16312392,0,.05,0,!1),this.targetMarker.visible=!1,this.scene.add(this.targetMarker),this.boy=Zm(),this.scene.add(this.boy),this.activeChunks=new Map,this.lastChunkKey="",this.clickableObjects=[],this.monkeyMeshes=new Map,this.collectibleMeshes=new Map,this.npcEntries=[],this.isInterior=!1,this.activeInterior=null,this.activeBuildingReturn=null,this.posX=500,this.posZ=845,this.tileX=500,this.tileZ=845,this.posY=0,this.walkPhase=0,this.lastGrassTile="",this.pathQueue=[],this.pendingAction=null,this.elapsed=0,this.joy={vx:0,vz:0,mag:0},this.keys=new Set,window.addEventListener("keydown",a=>{this.keys.add(a.code),a.code==="KeyF"&&!this.ui.isModalOpen()&&!this.cameraCutscene&&this.toggleFly()}),window.addEventListener("keyup",a=>this.keys.delete(a.code)),this.raycaster=new Nh,this.blockadeMeshes=new Map,this.cameraCutscene=null,this.lastBlockadeTip="",this.isFlying=!1,this.flyMount=null,this.ui.onToggleFly=()=>this.toggleFly(),this.ui.onQuestCompleted=a=>{for(const c of a){const h=Ma.find(o=>o.questId===c.id);h&&!this.gameState.clearedBlockades.has(h.id)&&(this.gameState.clearedBlockades.add(h.id),this.playBlockadeClearCutscene(h))}},this.loadOverworld(500,845,0),this.gameState.introSeen||(this.gameState.introSeen=!0,this.playIntroCutscene())}setJoystick(e,t,n){this.joy.vx=e,this.joy.vz=t,this.joy.mag=n}resize(e,t){this.camera.aspect=e/t,this.isPortrait=e<t,this.camera.fov=this.isPortrait?46:40,this.camera.updateProjectionMatrix()}getElev(e,t){return this.isInterior?0:gt(e,t).elev}rebuildClickables(){this.clickableObjects=[],this.worldGroup.traverse(e=>{e.isMesh&&e.userData?.type&&this.clickableObjects.push(e)});for(const e of this.activeChunks.values())e.groundMesh&&this.clickableObjects.push(e.groundMesh)}buildChunk(e,t){const n=e*Dn,s=t*Dn,r=Math.min(Un,n+Dn),a=Math.min(Fn,s+Dn),c=r-n,h=a-s;if(c<=0||h<=0)return null;const o=new we,d={[j.WATER]:2917584,[j.SAND]:15454884,[j.GRASS]:6207568,[j.TALL_GRASS]:4626492,[j.PATH]:14203012,[j.WOOD_BRIDGE]:10250296,[j.ROCK]:7634056,[j.LAVA]:15751200,[j.TREE_OAK]:6207568,[j.TREE_JUNGLE]:4890692,[j.TREE_PINE]:6057560,[j.PALM]:15454884,[j.BAMBOO]:4626492,[j.FLOWER]:6207568,[j.BUSH]:6207568,[j.SHRUB]:6207568,[j.LANTERN]:7634056,[j.SHRINE_FLOOR]:12892320,[j.COBBLE]:10133672,[j.TREE_FRUIT]:6207568,[j.FENCE]:6207568,[j.FARM_WHEAT]:6440488,[j.FARM_BERRY]:6440488,[j.FEST_POLE]:14203012,[j.SNOW]:15791354,[j.SAKURA]:6207568},u=new We(Xe,this.terrainMat,c*h);u.receiveShadow=!0,u.castShadow=!0;const l=new Tt,p=new ze,_=[],M=[],m=[],f=[],S=[],A=[],y=[],C=[],w=[],g=[],E=[],z=[],N=[],O=[],W=[],K=[],I=[],Z=[];let X=0;for(let R=s;R<a;R++)for(let F=n;F<r;F++){const{tile:L,elev:k}=gt(F,R),B=L===j.WATER,J=B?-.35:k*ct,Me=-.85,Q=B?.6:Math.max(.6,J+1.4);l.position.set(F,(B?Me:J)-Q/2,R),l.scale.set(1,Q,1),l.updateMatrix(),u.setMatrixAt(X,l.matrix),p.setHex(B?1854588:d[L]??6207568);const de=(Qn(F,R)-.5)*.11;p.offsetHSL(0,0,de),u.setColorAt(X,p),X++,B?_.push([F,J,R]):L===j.TALL_GRASS?M.push([F,J,R]):L===j.TREE_OAK?m.push([F,J,R]):L===j.TREE_JUNGLE?f.push([F,J,R]):L===j.TREE_PINE?S.push([F,J,R]):L===j.PALM?A.push([F,J,R]):L===j.BAMBOO?y.push([F,J,R]):L===j.BUSH?C.push([F,J,R]):L===j.SHRUB?w.push([F,J,R]):L===j.FLOWER?g.push([F,J,R]):L===j.WOOD_BRIDGE?E.push([F,J,R]):L===j.LANTERN?z.push([F,J,R]):L===j.TREE_FRUIT?N.push([F,J,R]):L===j.FENCE?O.push([F,J,R]):L===j.FARM_WHEAT?W.push([F,J,R]):L===j.FARM_BERRY?K.push([F,J,R]):L===j.FEST_POLE?I.push([F,J,R]):L===j.SAKURA&&Z.push([F,J,R])}if(u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.userData={type:"groundInst",startX:n,startZ:s,cw:c},o.add(u),_.length>0){const R=new We(Xe,this.waterMat,_.length);_.forEach(([F,L,k],B)=>{l.position.set(F,L-.16,k),l.scale.set(1,.32,1),l.updateMatrix(),R.setMatrixAt(B,l.matrix)}),o.add(R)}if(M.length>0){const R=new We(Xe,this.grassBladeMat,M.length*9),F=new We(Xe,this.grassTipMat,M.length*9),L=[[-.32,-.32,.85],[0,-.34,.98],[.32,-.3,.82],[-.34,0,.96],[0,.02,1.08],[.34,0,.92],[-.3,.32,.84],[.02,.34,.95],[.32,.3,.88]];let k=0;for(const[B,J,Me]of M)for(const[Q,de,Se]of L)l.position.set(B+Q,J+Se/2,Me+de),l.scale.set(.15,Se,.15),l.updateMatrix(),R.setMatrixAt(k,l.matrix),l.position.set(B+Q,J+Se+.07,Me+de),l.scale.set(.11,.16,.11),l.updateMatrix(),F.setMatrixAt(k,l.matrix),k++;o.add(R,F)}if(m.length>0){const R=new We(Xe,xt(7095332),m.length),F=new We(Xe,this.oakLeaf1Mat,m.length),L=new We(Xe,this.oakLeaf2Mat,m.length);R.castShadow=!0,F.castShadow=!0,m.forEach(([k,B,J],Me)=>{l.position.set(k,B+.5,J),l.scale.set(.36,1,.36),l.updateMatrix(),R.setMatrixAt(Me,l.matrix),l.position.set(k,B+1.25,J),l.scale.set(1.1,.6,1.1),l.updateMatrix(),F.setMatrixAt(Me,l.matrix),l.position.set(k,B+1.72,J),l.scale.set(.75,.45,.75),l.updateMatrix(),L.setMatrixAt(Me,l.matrix)}),o.add(R,F,L)}if(f.length>0){const R=new We(Xe,xt(5781536),f.length),F=new We(Xe,this.jungleLeafMat,f.length),L=new We(Xe,this.vineMat,f.length*2);R.castShadow=!0,F.castShadow=!0,f.forEach(([k,B,J],Me)=>{l.position.set(k,B+.85,J),l.scale.set(.46,1.7,.46),l.updateMatrix(),R.setMatrixAt(Me,l.matrix),l.position.set(k,B+1.9,J),l.scale.set(1.5,.65,1.5),l.updateMatrix(),F.setMatrixAt(Me,l.matrix),l.position.set(k-.55,B+1.1,J+.4),l.scale.set(.1,1.1,.1),l.updateMatrix(),L.setMatrixAt(Me*2,l.matrix),l.position.set(k+.55,B+1.2,J-.4),l.scale.set(.1,.95,.1),l.updateMatrix(),L.setMatrixAt(Me*2+1,l.matrix)}),o.add(R,F,L)}if(S.length>0){const R=new We(Xe,xt(5256224),S.length),F=new We(Xe,this.oakLeaf1Mat,S.length*2);R.castShadow=!0,F.castShadow=!0,S.forEach(([L,k,B],J)=>{l.position.set(L,k+.45,B),l.scale.set(.3,.9,.3),l.updateMatrix(),R.setMatrixAt(J,l.matrix),l.position.set(L,k+1.1,B),l.scale.set(.95,.6,.95),l.updateMatrix(),F.setMatrixAt(J*2,l.matrix),l.position.set(L,k+1.65,B),l.scale.set(.55,.6,.55),l.updateMatrix(),F.setMatrixAt(J*2+1,l.matrix)}),o.add(R,F)}if(A.length>0){const R=new We(Xe,xt(9200185),A.length),F=new We(Xe,this.palmTopMat,A.length);R.castShadow=!0,F.castShadow=!0,A.forEach(([L,k,B],J)=>{l.position.set(L,k+.85,B),l.scale.set(.28,1.7,.28),l.updateMatrix(),R.setMatrixAt(J,l.matrix),l.position.set(L,k+1.78,B),l.scale.set(1.3,.28,1.3),l.updateMatrix(),F.setMatrixAt(J,l.matrix)}),o.add(R,F)}if(y.length>0){const R=new We(Xe,this.bambooMat,y.length*2);R.castShadow=!0,y.forEach(([F,L,k],B)=>{l.position.set(F-.18,L+1.15,k-.12),l.scale.set(.18,2.3,.18),l.updateMatrix(),R.setMatrixAt(B*2,l.matrix),l.position.set(F+.18,L+.95,k+.14),l.scale.set(.16,1.9,.16),l.updateMatrix(),R.setMatrixAt(B*2+1,l.matrix)}),o.add(R)}if(C.length>0){const R=new We(Xe,this.bushMat,C.length),F=new We(Xe,xt(15222872),C.length*2);R.castShadow=!0,C.forEach(([L,k,B],J)=>{l.position.set(L,k+.34,B),l.scale.set(.76,.68,.76),l.updateMatrix(),R.setMatrixAt(J,l.matrix),l.position.set(L-.2,k+.45,B+.38),l.scale.set(.14,.14,.1),l.updateMatrix(),F.setMatrixAt(J*2,l.matrix),l.position.set(L+.22,k+.32,B+.38),l.scale.set(.14,.14,.1),l.updateMatrix(),F.setMatrixAt(J*2+1,l.matrix)}),o.add(R,F)}if(w.length>0){const R=new We(Xe,this.shrubMat,w.length*3);w.forEach(([F,L,k],B)=>{l.position.set(F,L+.26,k),l.scale.set(.5,.52,.16),l.updateMatrix(),R.setMatrixAt(B*3,l.matrix),l.position.set(F,L+.26,k),l.scale.set(.16,.52,.5),l.updateMatrix(),R.setMatrixAt(B*3+1,l.matrix),l.position.set(F,L+.35,k),l.scale.set(.32,.32,.32),l.updateMatrix(),R.setMatrixAt(B*3+2,l.matrix)}),o.add(R)}if(g.length>0){const R=new We(Xe,this.flowerMat,g.length*2);g.forEach(([F,L,k],B)=>{l.position.set(F-.2,L+.12,k-.15),l.scale.set(.2,.14,.2),l.updateMatrix(),R.setMatrixAt(B*2,l.matrix),l.position.set(F+.2,L+.12,k+.18),l.scale.set(.2,.14,.2),l.updateMatrix(),R.setMatrixAt(B*2+1,l.matrix)}),o.add(R)}if(E.length>0){const R=new We(Xe,xt(7226402),E.length*2);E.forEach(([F,L,k],B)=>{l.position.set(F-.42,L+.28,k),l.scale.set(.12,.56,.12),l.updateMatrix(),R.setMatrixAt(B*2,l.matrix),l.position.set(F+.42,L+.28,k),l.scale.set(.12,.56,.12),l.updateMatrix(),R.setMatrixAt(B*2+1,l.matrix)}),o.add(R)}if(z.length>0){const R=new We(Xe,xt(5782564),z.length),F=new We(Xe,xt(16310360),z.length);z.forEach(([L,k,B],J)=>{l.position.set(L,k+.55,B),l.scale.set(.16,1.1,.16),l.updateMatrix(),R.setMatrixAt(J,l.matrix),l.position.set(L,k+1.18,B),l.scale.set(.32,.34,.32),l.updateMatrix(),F.setMatrixAt(J,l.matrix)}),o.add(R,F)}if(N.length>0){const R=new We(Xe,xt(7095332),N.length),F=new We(Xe,this.fruitLeafMat,N.length),L=new We(Xe,xt(15218744),N.length*3);R.castShadow=!0,F.castShadow=!0,N.forEach(([k,B,J],Me)=>{l.position.set(k,B+.5,J),l.scale.set(.32,1,.32),l.updateMatrix(),R.setMatrixAt(Me,l.matrix),l.position.set(k,B+1.25,J),l.scale.set(1.15,.65,1.15),l.updateMatrix(),F.setMatrixAt(Me,l.matrix);for(const[Q,[de,Se,Ce]]of[[-.42,1.15,.55],[.44,1.28,.45],[0,1.1,-.55]].entries())l.position.set(k+de,B+Se,J+Ce),l.scale.set(.18,.18,.18),l.updateMatrix(),L.setMatrixAt(Me*3+Q,l.matrix)}),o.add(R,F,L)}if(O.length>0){const R=new We(Xe,xt(8145960),O.length),F=new We(Xe,xt(10250296),O.length*2);R.castShadow=!0,O.forEach(([L,k,B],J)=>{l.position.set(L,k+.36,B),l.scale.set(.18,.72,.18),l.updateMatrix(),R.setMatrixAt(J,l.matrix),l.position.set(L,k+.48,B),l.scale.set(1,.12,.1),l.updateMatrix(),F.setMatrixAt(J*2,l.matrix),l.position.set(L,k+.24,B),l.scale.set(.1,.12,1),l.updateMatrix(),F.setMatrixAt(J*2+1,l.matrix)}),o.add(R,F)}if(W.length>0){const R=new We(Xe,this.wheatMat,W.length*4);W.forEach(([F,L,k],B)=>{for(const[J,[Me,Q]]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]].entries())l.position.set(F+Me,L+.34,k+Q),l.scale.set(.16,.68,.16),l.updateMatrix(),R.setMatrixAt(B*4+J,l.matrix)}),o.add(R)}if(K.length>0){const R=new We(Xe,xt(3836984),K.length*2),F=new We(Xe,xt(14170200),K.length*2);K.forEach(([L,k,B],J)=>{l.position.set(L-.2,k+.24,B),l.scale.set(.36,.48,.4),l.updateMatrix(),R.setMatrixAt(J*2,l.matrix),l.position.set(L+.2,k+.24,B),l.scale.set(.36,.48,.4),l.updateMatrix(),R.setMatrixAt(J*2+1,l.matrix),l.position.set(L-.2,k+.36,B+.2),l.scale.set(.14,.14,.1),l.updateMatrix(),F.setMatrixAt(J*2,l.matrix),l.position.set(L+.2,k+.32,B+.2),l.scale.set(.14,.14,.1),l.updateMatrix(),F.setMatrixAt(J*2+1,l.matrix)}),o.add(R,F)}if(I.length>0){const R=new We(Xe,xt(7095332),I.length),F=new We(Xe,xt(16273488),I.length);I.forEach(([L,k,B],J)=>{l.position.set(L,k+.9,B),l.scale.set(.16,1.8,.16),l.updateMatrix(),R.setMatrixAt(J,l.matrix),l.position.set(L,k+1.85,B),l.scale.set(.36,.36,.36),l.updateMatrix(),F.setMatrixAt(J,l.matrix)}),o.add(R,F)}if(Z.length>0){const R=new We(Xe,xt(6045744),Z.length),F=new We(Xe,this.sakuraLeaf1Mat,Z.length),L=new We(Xe,this.sakuraLeaf2Mat,Z.length*2);R.castShadow=!0,F.castShadow=!0,Z.forEach(([k,B,J],Me)=>{l.position.set(k,B+.5,J),l.scale.set(.32,1,.32),l.updateMatrix(),R.setMatrixAt(Me,l.matrix),l.position.set(k,B+1.22,J),l.scale.set(1.2,.62,1.2),l.updateMatrix(),F.setMatrixAt(Me,l.matrix),l.position.set(k-.38,B+1.6,J+.3),l.scale.set(.7,.42,.7),l.updateMatrix(),L.setMatrixAt(Me*2,l.matrix),l.position.set(k+.4,B+1.55,J-.32),l.scale.set(.6,.4,.6),l.updateMatrix(),L.setMatrixAt(Me*2+1,l.matrix)}),o.add(R,F,L)}return this.chunkGroup.add(o),{group:o,groundMesh:u}}updateChunks(){if(this.isInterior)return;const e=Math.floor(this.tileX/Dn),t=Math.floor(this.tileZ/Dn),n=`${e},${t}`;if(n===this.lastChunkKey)return;this.lastChunkKey=n;const s=new Set;for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const c=e+a,h=t+r;c>=0&&h>=0&&c*Dn<Un&&h*Dn<Fn&&s.add(`${c},${h}`)}for(const[r,a]of this.activeChunks.entries())s.has(r)||(this.chunkGroup.remove(a.group),this.activeChunks.delete(r));for(const r of s)if(!this.activeChunks.has(r)){const[a,c]=r.split(",").map(Number),h=this.buildChunk(a,c);h&&this.activeChunks.set(r,h)}this.rebuildClickables()}loadOverworld(e,t,n=0){this.isInterior=!1,this.activeInterior=null,this.worldGroup.clear(),this.chunkGroup.clear(),this.activeChunks.clear(),this.lastChunkKey="",this.monkeyMeshes.clear(),this.collectibleMeshes.clear(),this.npcEntries=[],this.animalEntries=[],this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1,this.scene.background=new ze(8967416),this.scene.fog.color.setHex(8967416);const{buildings:s,portals:r,npcs:a,monkeys:c,collectibles:h,props:o,animals:d}=this.overworldData;for(const u of o){const l=gt(u.x,u.z).elev*ct;let p;u.kind==="fountain"?p=e0():u.kind==="playground"?p=t0():u.kind==="market"?p=n0(u.color):u.kind==="camp"?p=h0():u.kind==="monkey_hut"?p=u0():u.kind==="treehouse"?p=d0():u.kind==="torii"?p=r0():u.kind==="laundry"?p=a0():u.kind==="koi_pond"?p=o0():p=i0(),p.position.set(u.x,l,u.z),this.worldGroup.add(p)}this.gameState.openedChests??=new Set;for(const u of this.overworldData.chests??[]){if(this.gameState.openedChests.has(u.id))continue;const l=gt(u.x,u.z).elev*ct,p=c0();p.position.set(u.x,l,u.z),p.traverse(_=>{_.isMesh&&(_.userData={type:"collectible",item:{id:u.id,kind:"chest",x:u.x,z:u.z,dialog:["Du öffnest eine Schatzkiste! +2 Gold-Bananen & +3 Kong-Bälle!"]}})}),this.worldGroup.add(p),this.collectibleMeshes.set(u.id,{group:p,baseY:l,kind:"chest"})}for(const u of d){const l=gt(u.x,u.z).elev*ct,p=s0(u.kind);p.position.set(u.x,l,u.z),this.worldGroup.add(p),this.animalEntries.push({group:p,homeX:u.x,homeZ:u.z,curX:u.x,curZ:u.z,targetX:u.x,targetZ:u.z,baseY:l,timer:1+Math.random()*2.5})}for(const u of s){const l=gt(u.doorX,u.doorZ+1).elev*ct,p=$m(u,l);p.traverse(_=>{_.isMesh&&(_.userData={type:"building",building:u})}),this.worldGroup.add(p)}for(const u of r){const l=gt(u.x,u.z).elev*ct,p=jm(u.color);p.position.set(u.x,l,u.z),p.traverse(_=>{_.isMesh&&(_.userData={type:"portal",portal:u})}),this.worldGroup.add(p)}for(const u of a){const l=gt(u.x,u.z).elev*ct,p=u.ride==="bicycle"?l0():Ns(u.style);p.position.set(u.x,l,u.z),u.rotationY!==void 0&&(p.rotation.y=u.rotationY),p.traverse(_=>{_.isMesh&&(_.userData={type:"npc",npc:u})}),this.worldGroup.add(p),this.npcEntries.push({data:u,group:p,homeX:u.x,homeZ:u.z,curX:u.x,curZ:u.z,targetX:u.x,targetZ:u.z,baseY:l,timer:1+Math.random()*2.5})}for(const u of c){if(this.gameState.tamedMapMonkeys.has(u.id))continue;const l=gt(u.x,u.z).elev*ct,p=yi(u.texture);p.position.set(u.x,l,u.z),p.traverse(_=>{_.isMesh&&(_.userData={type:"monkey",monkey:u})}),this.worldGroup.add(p),this.monkeyMeshes.set(u.id,{group:p,baseY:l,data:u,wander:!0,homeX:u.x,homeZ:u.z,curX:u.x,curZ:u.z,targetX:u.x,targetZ:u.z,timer:1+Math.random()*2.5})}for(const u of h){if(u.kind==="fiber"&&this.gameState.fibers.has(u.id)||u.kind==="tablet"&&this.gameState.tablets.has(u.id))continue;const l=gt(u.x,u.z).elev*ct,p=u.kind==="fiber"?Jm():Qm();p.position.set(u.x,l,u.z),p.traverse(_=>{_.isMesh&&(_.userData={type:"collectible",item:u})}),this.worldGroup.add(p),this.collectibleMeshes.set(u.id,{group:p,baseY:l,kind:u.kind})}this.blockadeMeshes.clear();for(const u of Ma){if(this.gameState.completedQuests.has(u.questId))continue;const l=[{x:u.x,z:u.z}];u.altX!==void 0&&l.push({x:u.altX,z:u.altZ});const p=new we;for(const _ of l){const M=gt(_.x,_.z).elev*ct,m=new we;if(m.position.set(_.x,M,_.z),u.kind==="guard"||u.kind==="ember"){const f=Ns(u.kind==="ember"?"ember":"scout");m.add(f);const S=u.kind==="ember"?14170152:10250296;b(m,2.8,.16,.16,S,0,.65,.45),b(m,.18,.8,.18,7095332,-1.1,.4,.45),b(m,.18,.8,.18,7095332,1.1,.4,.45)}else u.kind==="bamboo"?(b(m,.24,.24,2.8,5022780,-.45,.35,0),b(m,.24,.24,2.8,6076488,0,.55,0),b(m,.24,.24,2.8,3968048,.45,.35,0)):(b(m,1.1,.9,1,7107712,-.7,.45,0),b(m,1.2,1.1,1.1,6055024,.15,.55,.1),b(m,1,.85,.95,8160400,.95,.42,-.05));m.traverse(f=>{f.isMesh&&(f.userData={type:"blockade",blockade:u})}),p.add(m)}this.worldGroup.add(p),this.blockadeMeshes.set(u.id,p)}this.posX=e,this.posZ=t,this.tileX=e,this.tileZ=t,this.posY=gt(e,t).elev*ct,this.boy.position.set(this.posX,this.posY,this.posZ),this.boy.rotation.y=n,this.updateChunks(),this.snapCamera(),this.updateRegionHud()}loadInterior(e,t){this.isInterior=!0,this.activeInterior=e,this.activeBuildingReturn=t,this.npcEntries=[],this.worldGroup.clear(),this.chunkGroup.clear(),this.activeChunks.clear(),this.lastChunkKey="",this.monkeyMeshes.clear(),this.collectibleMeshes.clear(),this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1;const n=e.themeBg??1580072;this.scene.background=new ze(n),this.scene.fog.color.setHex(n);const s=e.rows.map(r=>r.split("").map(a=>jt[a]??0));this.interiorGrid=s;for(let r=0;r<e.height;r++)for(let a=0;a<e.width;a++){const c=s[r][a],h=c===jt["#"],o=c===jt["~"],d=h?e.wallColor??8951984:o?e.id==="gluttempel"?15751200:2917584:c===jt.E?15224896:e.floorColor??14461028,u=h?2.2:o?.35:.6,l=h?.8:o?-.38:-.3,p=b(this.worldGroup,1,u,1,d,a,l,r);if(p.userData={type:"tile",tx:a,tz:r},c===jt.B){const _=Km();_.position.set(a,0,r),this.worldGroup.add(_)}}for(const r of e.monkeys){if(this.gameState.tamedMapMonkeys.has(r.id)||r.bossId&&this.gameState.defeatedBosses.has(r.bossId))continue;const a=r.isNpc?Ns(r.npcStyle):yi(r.texture);a.position.set(r.x,0,r.y),a.traverse(c=>{c.isMesh&&(c.userData={type:"monkey",monkey:{...r,z:r.y}})}),this.worldGroup.add(a),this.monkeyMeshes.set(r.id,{group:a,baseY:0})}this.posX=e.spawnX,this.posZ=e.spawnY,this.tileX=e.spawnX,this.tileZ=e.spawnY,this.posY=0,this.boy.position.set(this.posX,0,this.posZ),this.boy.rotation.y=Math.PI,this.rebuildClickables(),this.snapCamera(),e.name&&this.ui.refreshHud(e.name)}refreshMapMonkeys(){for(const[e,t]of this.monkeyMeshes.entries())this.gameState.tamedMapMonkeys.has(e)&&(t.group.visible=!1)}updateRegionHud(){if(!this.isInterior){for(const e of Fa)Math.hypot(this.tileX-e.cx,this.tileZ-e.cz)<=e.r&&this.gameState.visitedTowns?.add(e.id);this.ui.refreshHud(`${Hm(this.tileX,this.tileZ)} (${this.tileX},${this.tileZ})`)}}snapCamera(){const e=this.isPortrait?13.5:11.2,t=this.isPortrait?12.2:10;this.camera.position.set(this.boy.position.x,this.boy.position.y+e,this.boy.position.z+t),this.camera.lookAt(this.boy.position.x,this.boy.position.y+.6,this.boy.position.z)}canStepTo(e,t,n,s){if(this.isInterior)return!(e<0||e>=this.activeInterior.width||t<0||t>=this.activeInterior.height||sl.has(this.interiorGrid[t][e])||this.activeInterior.monkeys.some(h=>h.x===e&&h.y===t));if(e<0||e>=Un||t<0||t>=Fn)return!1;const r=gt(e,t),a=gt(n,s);if(nl.has(r.tile)||vi(e,t))return!1;const c=il(e,t,this.gameState);return c?(this.lastBlockadeTip!==c.id&&!this.ui.isModalOpen()&&(this.lastBlockadeTip=c.id,this.ui.showDialog(c.blockedMsg)),!1):!(Math.abs(r.elev-a.elev)>1||this.overworldData.monkeys.some(h=>h.x===e&&h.z===t&&!this.gameState.tamedMapMonkeys.has(h.id))||this.npcEntries.some(h=>Math.round(h.curX)===e&&Math.round(h.curZ)===t)||this.animalEntries?.some(h=>Math.round(h.curX)===e&&Math.round(h.curZ)===t))}handleTap(e,t,n,s){if(this.ui.isModalOpen()||this.cameraCutscene)return;const r=new Ze(e/n*2-1,-(t/s)*2+1);this.raycaster.setFromCamera(r,this.camera);const a=this.raycaster.intersectObjects(this.clickableObjects,!1);if(a.length===0)return;const c=a[0],h=c.object.userData,o=this.isInterior?0:Math.max(0,this.tileX-24),d=this.isInterior?0:Math.max(0,this.tileZ-24),u=this.isInterior?this.activeInterior.width:Math.min(49,Un-o),l=this.isInterior?this.activeInterior.height:Math.min(49,Fn-d),p=(f,S)=>{const A=f+o,y=S+d;return A<0||A>=Un||y<0||y>=Fn?!1:this.isInterior?!sl.has(this.interiorGrid[y][A]):!nl.has(gt(A,y).tile)&&!vi(A,y)&&!il(A,y,this.gameState)},_=(f,S,A=!1)=>{const y=this.tileX-o,C=this.tileZ-d,w=f-o,g=S-d;if(w<0||w>=u||g<0||g>=l)return null;const E=A?Wm(u,l,p,y,C,w,g):ac(u,l,p,y,C,w,g);return E?E.map(z=>({x:z.x+o,y:z.y+d})):null};if(h.type==="monkey"){const f=h.monkey,S=f.z??f.y,A=_(f.x,S,!0);A!==null&&(this.pathQueue=A,this.pendingAction={type:"monkey",monkey:{...f,z:S}},this.targetMarker.position.set(f.x,this.getElev(f.x,S)*ct,S),this.targetMarker.visible=!0,A.length===0&&this.completePendingAction());return}if(h.type==="npc"){const f=h.npc,S=_(f.x,f.z,!0);S!==null&&(this.pathQueue=S,this.pendingAction={type:"npc",npc:f},this.targetMarker.position.set(f.x,this.getElev(f.x,f.z)*ct,f.z),this.targetMarker.visible=!0,S.length===0&&this.completePendingAction());return}if(h.type==="portal"){const f=h.portal,S=_(f.x,f.z,!1);S!==null&&(this.pathQueue=S,this.pendingAction={type:"portal",portal:f},this.targetMarker.position.set(f.x,this.getElev(f.x,f.z)*ct,f.z),this.targetMarker.visible=!0,S.length===0&&this.completePendingAction());return}if(h.type==="collectible"){const f=h.item,S=_(f.x,f.z,!1);S!==null&&(this.pathQueue=S,this.pendingAction={type:"collectible",item:f},this.targetMarker.position.set(f.x,this.getElev(f.x,f.z)*ct,f.z),this.targetMarker.visible=!0,S.length===0&&this.completePendingAction());return}if(h.type==="blockade"){const f=h.blockade,S=_(f.x,f.z,!0);S!==null?(this.pathQueue=S,this.pendingAction={type:"blockade",blockade:f},this.targetMarker.position.set(f.x,this.getElev(f.x,f.z)*ct,f.z),this.targetMarker.visible=!0,S.length===0&&this.completePendingAction()):this.ui.showDialog(f.blockedMsg);return}if(h.type==="building"){const f=h.building,S=_(f.doorX,f.doorZ,!1);S!==null&&(this.pathQueue=S,this.pendingAction={type:"enter",building:f},this.targetMarker.position.set(f.doorX,this.getElev(f.doorX,f.doorZ)*ct,f.doorZ),this.targetMarker.visible=!0,S.length===0&&this.completePendingAction());return}let M=h.tx,m=h.tz;if(h.type==="groundInst"&&c.instanceId!==void 0&&(M=h.startX+c.instanceId%h.cw,m=h.startZ+Math.floor(c.instanceId/h.cw)),M!==void 0&&m!==void 0){if(this.isFlying){this.pathQueue=[{x:M,y:m}],this.pendingAction=null,this.targetMarker.position.set(M,this.getElev(M,m)*ct+.1,m),this.targetMarker.visible=!0;return}const f=_(M,m,!1);f&&f.length>0&&(this.pathQueue=f,this.pendingAction=null,this.targetMarker.position.set(M,this.getElev(M,m)*ct,m),this.targetMarker.visible=!0)}}completePendingAction(){if(this.targetMarker.visible=!1,!this.pendingAction)return;const e=this.pendingAction;if(this.pendingAction=null,e.type==="blockade"){this.ui.showDialog(e.blockade.blockedMsg);return}if(e.type==="npc"){const t=e.npc;this.boy.rotation.y=Math.atan2(t.x-this.posX,t.z-this.posZ),this.gameState.talkedNpcs.add(t.id),t.heals&&(Hs(this.gameState.team),this.gameState.bananas<6&&(this.gameState.bananas=8),this.gameState.kongballs<6&&(this.gameState.kongballs=12),this.updateRegionHud()),this.ui.checkQuests(),this.ui.showDialog(t.dialog)}else if(e.type==="portal"){const t=rl[e.portal.id];t&&this.loadInterior(t,e.portal)}else if(e.type==="monkey"){const t=e.monkey;this.boy.rotation.y=Math.atan2(t.x-this.posX,t.z-this.posZ),t.wild?this.onStartBattle(t.speciesId,t.level,t.id,t.bossId??null):(t.heals&&(Hs(this.gameState.team),this.gameState.bananas<6&&(this.gameState.bananas=8),this.gameState.kongballs<6&&(this.gameState.kongballs=12),this.updateRegionHud()),this.ui.showDialog(t.dialog))}else if(e.type==="collectible")this.collectItem(e.item);else if(e.type==="enter"){const t=ws[e.building.id]??ws.house;t&&this.loadInterior(t,e.building)}}collectItem(e){if(e.kind==="chest"){if(this.gameState.openedChests??=new Set,this.gameState.openedChests.has(e.id))return;this.gameState.openedChests.add(e.id),this.gameState.bananas+=2,this.gameState.kongballs+=3}else if(e.kind==="fiber"){if(this.gameState.fibers.has(e.id))return;this.gameState.fibers.add(e.id)}else{if(this.gameState.tablets.has(e.id))return;this.gameState.tablets.add(e.id)}const t=this.collectibleMeshes.get(e.id);t&&(t.group.visible=!1),this.updateRegionHud(),this.ui.checkQuests(),this.ui.showDialog(e.dialog)}checkStepTriggers(e,t){if(this.isInterior)return this.activeInterior.exits.find(h=>h.x===e&&h.y===t)&&this.activeBuildingReturn?(this.loadOverworld(this.activeBuildingReturn.exitSpawnX,this.activeBuildingReturn.exitSpawnZ,0),!0):!1;const n=this.overworldData.portals.find(c=>c.x===e&&c.z===t);if(n){const c=rl[n.id];if(c)return this.loadInterior(c,n),!0}const s=this.overworldData.buildings.find(c=>c.doorX===e&&c.doorZ===t);if(s){const c=ws[s.id]??ws.house;if(c)return this.loadInterior(c,s),!0}const r=this.overworldData.collectibles.find(c=>c.x===e&&c.z===t&&!(c.kind==="fiber"?this.gameState.fibers.has(c.id):this.gameState.tablets.has(c.id)));if(r)return this.collectItem(r),!0;const a=`${e},${t}`;if(gt(e,t).tile===j.TALL_GRASS&&this.lastGrassTile!==a&&(this.lastGrassTile=a,Math.random()<.18)){const c=Um(e,t),h=t<775?8:t<815?6:t<860?4:3;return this.joy.mag=0,this.onStartBattle(c,h,null,null),!0}return!1}updateBicycleNpc(e,t){const n=e.data.route??[[e.homeX,e.homeZ]],s=n[e.wp??0],r=s[0]-e.curX,a=s[1]-e.curZ,c=Math.hypot(r,a);if(c<.18){e.wp=((e.wp??0)+1)%n.length;return}const h=Math.min(c,3.1*t);e.curX+=r/c*h,e.curZ+=a/c*h,e.data.x=Math.round(e.curX),e.data.z=Math.round(e.curZ),e.baseY=gt(e.data.x,e.data.z).elev*ct,e.group.position.set(e.curX,e.baseY,e.curZ);let d=Math.atan2(r,a)-e.group.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d)),e.group.rotation.y+=d*Math.min(1,t*7);const u=e.group.userData,l=this.elapsed*8.5;u.leftLeg.rotation.x=Math.sin(l)*.65-.4,u.rightLeg.rotation.x=Math.sin(l+Math.PI)*.65-.4,u.leftArm.rotation.x=-.9,u.rightArm.rotation.x=-.9,u.leftArm.rotation.z=-.12,u.rightArm.rotation.z=.12;for(const p of u.wheels)p.rotation.x+=t*6.5}getKeyboardVector(){let e=0,t=0;(this.keys.has("ArrowLeft")||this.keys.has("KeyA"))&&(e-=1),(this.keys.has("ArrowRight")||this.keys.has("KeyD"))&&(e+=1),(this.keys.has("ArrowUp")||this.keys.has("KeyW"))&&(t-=1),(this.keys.has("ArrowDown")||this.keys.has("KeyS"))&&(t+=1);const n=Math.hypot(e,t);if(n===0)return null;const s=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");return{vx:e/n,vz:t/n,mag:s?1:.6}}update(e){this.elapsed+=e,this.uTime.value=this.elapsed;const t=this.waterMat.userData.waterTex;t&&(t.offset.x=this.elapsed*.08%1,t.offset.y=this.elapsed*.05%1);for(const[o,d]of this.monkeyMeshes.entries()){if(!d.group.visible)continue;const u=o.length*1.3,l=this.elapsed+u;let p=!1;if(d.wander){if(d.timer-=e,d.timer<=0){d.timer=1.6+Math.random()*2.4;const S=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],[A,y]=S[Math.floor(Math.random()*S.length)],C=d.homeX+A,w=d.homeZ+y;this.canStepTo(C,w,d.curX,d.curZ)&&(d.targetX=C,d.targetZ=w)}const M=d.targetX-d.curX,m=d.targetZ-d.curZ,f=Math.hypot(M,m);if(f>.02){p=!0;const S=Math.min(f,e*1.6);d.curX+=M/f*S,d.curZ+=m/f*S,d.data.x=Math.round(d.curX),d.data.z=Math.round(d.curZ),d.baseY=gt(d.data.x,d.data.z).elev*ct,d.group.position.set(d.curX,d.baseY+Math.abs(Math.sin(l*10))*.11,d.curZ),d.group.rotation.y=Math.atan2(M,m)}else d.group.position.y=d.baseY+Math.abs(Math.sin(l*3.4))*.05}else d.group.position.y=d.baseY+Math.abs(Math.sin(l*3.4))*.05;const _=d.group.userData;if(_.isMonkey){if(p){const M=Math.sin(l*12)*.65;_.leftLeg.rotation.x=M,_.rightLeg.rotation.x=-M,_.leftArm.rotation.x=-M*.85-.2,_.rightArm.rotation.x=M*.85-.2,_.leftArm.rotation.z=-.15,_.rightArm.rotation.z=.15,_.tail.rotation.y=Math.sin(l*9)*.45,_.tail.rotation.x=.2+Math.cos(l*9)*.15,_.head.rotation.x=Math.sin(l*12)*.08,_.head.rotation.y=0}else _.leftLeg.rotation.x*=.8,_.rightLeg.rotation.x*=.8,_.leftArm.rotation.x=-.25+Math.sin(l*4.2)*.26,_.rightArm.rotation.x=-.25-Math.sin(l*4.2)*.26,_.leftArm.rotation.z=-.18-Math.sin(l*3.1)*.12,_.rightArm.rotation.z=.18+Math.sin(l*3.1)*.12,_.tail.rotation.y=Math.sin(l*5.2)*.38,_.tail.rotation.x=Math.cos(l*4)*.15,_.head.rotation.y=Math.sin(l*1.9)*.24,_.head.rotation.z=Math.cos(l*1.5)*.08,_.head.rotation.x=Math.sin(l*3.4)*.06;_.leftWing&&_.rightWing&&(_.leftWing.rotation.z=Math.sin(l*11)*.52,_.rightWing.rotation.z=-Math.sin(l*11)*.52)}}for(const[o,d]of this.collectibleMeshes.entries())d.group.visible&&d.kind==="fiber"&&(d.group.rotation.y+=e*1.6,d.group.position.y=d.baseY+Math.sin(this.elapsed*2.8+o.length)*.08);for(const o of this.npcEntries){if(o.data.ride==="bicycle"){this.updateBicycleNpc(o,e);continue}if(o.data.act==="wash"){const p=o.group.userData,_=this.elapsed*4.6;p.leftArm.rotation.x=-1.45+Math.sin(_)*.34,p.rightArm.rotation.x=-1.45+Math.sin(_+1.3)*.34,p.leftArm.rotation.z=-.42,p.rightArm.rotation.z=.42,p.leftLeg.rotation.x=0,p.rightLeg.rotation.x=0,o.group.position.y=o.baseY+Math.abs(Math.sin(_))*.03;continue}if(!o.data.wander)continue;if(o.timer-=e,o.timer<=0){o.timer=2.2+Math.random()*2.4;const p=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],[_,M]=p[Math.floor(Math.random()*p.length)],m=o.homeX+_,f=o.homeZ+M;this.canStepTo(m,f,o.curX,o.curZ)&&(o.targetX=m,o.targetZ=f,o.data.x=m,o.data.z=f)}const d=o.targetX-o.curX,u=o.targetZ-o.curZ,l=Math.hypot(d,u);if(l>.02){const p=Math.min(l,e*1.5);o.curX+=d/l*p,o.curZ+=u/l*p,o.group.position.set(o.curX,o.baseY,o.curZ),o.group.rotation.y=Math.atan2(d,u);const _=Math.sin(this.elapsed*10)*.4;o.group.userData.leftLeg.rotation.x=_,o.group.userData.rightLeg.rotation.x=-_}else o.group.userData.leftLeg.rotation.x*=.7,o.group.userData.rightLeg.rotation.x*=.7}if(this.animalEntries)for(const o of this.animalEntries){if(o.timer-=e,o.timer<=0){o.timer=1.8+Math.random()*2.8;const p=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],[_,M]=p[Math.floor(Math.random()*p.length)],m=o.homeX+_,f=o.homeZ+M;this.canStepTo(m,f,o.curX,o.curZ)&&(o.targetX=m,o.targetZ=f)}const d=o.targetX-o.curX,u=o.targetZ-o.curZ,l=Math.hypot(d,u);if(l>.02){const p=Math.min(l,e*1.2);o.curX+=d/l*p,o.curZ+=u/l*p,o.group.position.set(o.curX,o.baseY+Math.abs(Math.sin(this.elapsed*9))*.05,o.curZ),o.group.rotation.y=Math.atan2(d,u)}}let n=!1;if(this.cameraCutscene){const o=this.cameraCutscene;o.t+=e;const d=o.segments[o.idx],u=Math.min(1,o.t/d.duration),l=u*u*(3-2*u);if(this.camera.position.set(d.fromPos[0]+(d.toPos[0]-d.fromPos[0])*l,d.fromPos[1]+(d.toPos[1]-d.fromPos[1])*l,d.fromPos[2]+(d.toPos[2]-d.fromPos[2])*l),this.camera.lookAt(d.fromLook[0]+(d.toLook[0]-d.fromLook[0])*l,d.fromLook[1]+(d.toLook[1]-d.fromLook[1])*l,d.fromLook[2]+(d.toLook[2]-d.fromLook[2])*l),u>=1&&(o.t=0,o.idx+=1,o.idx>=o.segments.length)){const p=o.onDone;this.cameraCutscene=null,p&&p()}return}if(!this.ui.isModalOpen()){const o=this.getKeyboardVector(),d=this.joy.mag>.08?this.joy:o;if(d){(this.pathQueue.length>0||this.pendingAction)&&(this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1);const u=this.isFlying?13.5:d.mag>.65?f0:al,l=this.posX+d.vx*u*e,p=this.posZ+d.vz*u*e,_=Math.round(this.posX),M=Math.round(this.posZ),m=Math.round(l);(this.isFlying?m>=2&&m<Un-2:m===_||this.canStepTo(m,M,_,M))&&(this.posX=l);const f=Math.round(this.posX),S=Math.round(p);(this.isFlying?S>=2&&S<Fn-2:S===M||this.canStepTo(f,S,f,M))&&(this.posZ=p),this.boy.rotation.y=Math.atan2(d.vx,d.vz),n=!0;const A=Math.round(this.posX),y=Math.round(this.posZ);(A!==this.tileX||y!==this.tileZ)&&(this.tileX=A,this.tileZ=y,this.updateChunks(),this.updateRegionHud(),this.isFlying||this.checkStepTriggers(A,y))}else if(this.pathQueue.length>0){const u=this.pathQueue[0],l=u.x-this.posX,p=u.y-this.posZ,_=Math.hypot(l,p);if(_<(this.isFlying?.35:.08))this.posX=u.x,this.posZ=u.y,this.tileX=u.x,this.tileZ=u.y,this.pathQueue.shift(),this.updateChunks(),this.updateRegionHud(),this.isFlying?this.pathQueue.length===0&&(this.targetMarker.visible=!1):this.checkStepTriggers(this.tileX,this.tileZ)||(this.pathQueue.length===0&&this.pendingAction?this.completePendingAction():this.pathQueue.length===0&&(this.targetMarker.visible=!1));else{const M=Math.min(_,(this.isFlying?13.5:al)*e);this.posX+=l/_*M,this.posZ+=p/_*M,this.boy.rotation.y=Math.atan2(l,p),n=!0;const m=Math.round(this.posX),f=Math.round(this.posZ);this.isFlying&&(m!==this.tileX||f!==this.tileZ)&&(this.tileX=m,this.tileZ=f,this.updateChunks(),this.updateRegionHud())}}}const s=this.getElev(Math.round(this.posX),Math.round(this.posZ))*ct,r=this.isFlying?Math.max(s+2.8,3.6)+Math.sin(this.elapsed*4.2)*.18:s;if(this.posY+=(r-this.posY)*Math.min(1,e*14),this.boy.position.set(this.posX,this.isFlying?this.posY+.15:this.posY,this.posZ),this.flyMount&&(this.flyMount.visible=this.isFlying&&!this.isInterior,this.flyMount.visible)){this.flyMount.position.set(this.posX,this.posY-.55,this.posZ),this.flyMount.rotation.y=this.boy.rotation.y;const o=this.flyMount.userData;if(o.leftWing&&o.rightWing){const d=Math.sin(this.elapsed*14)*.58;o.leftWing.rotation.z=d,o.rightWing.rotation.z=-d}o.tail&&(o.tail.rotation.y=Math.sin(this.elapsed*8)*.35)}if(n&&!this.isFlying){this.walkPhase+=e*15;const o=Math.sin(this.walkPhase)*.55;this.boy.userData.leftLeg.rotation.x=o,this.boy.userData.rightLeg.rotation.x=-o,this.boy.userData.leftArm.rotation.x=-o*.7,this.boy.userData.rightArm.rotation.x=o*.7}else this.boy.userData.leftLeg.rotation.x*=.75,this.boy.userData.rightLeg.rotation.x*=.75,this.boy.userData.leftArm.rotation.x*=.75,this.boy.userData.rightArm.rotation.x*=.75;const a=this.isFlying?3.8:0,c=(this.isPortrait?13.5:11.2)+a,h=(this.isPortrait?12.2:10)+a;this.camera.position.x+=(this.boy.position.x-this.camera.position.x)*.14,this.camera.position.y+=(this.boy.position.y+c-this.camera.position.y)*.14,this.camera.position.z+=(this.boy.position.z+h-this.camera.position.z)*.14,this.camera.lookAt(this.boy.position.x,this.boy.position.y+.6,this.boy.position.z),this.sun.position.set(this.boy.position.x+12,this.boy.position.y+22,this.boy.position.z+14),this.sun.target.position.copy(this.boy.position)}toggleFly(){if(!this.isInterior){if(!this.isFlying){this.isFlying=!0,this.ui.isFlying=!0,this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1,this.flyMount||(this.flyMount=yi("monkey-sky"),this.flyMount.scale.setScalar(1.25),this.scene.add(this.flyMount)),this.flyMount.visible=!0,this.ui.refreshHud();return}if(this.isFlying=!1,this.ui.isFlying=!1,this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1,this.flyMount&&(this.flyMount.visible=!1),!this.canStepTo(this.tileX,this.tileZ,this.tileX,this.tileZ)){e:for(let e=1;e<=12;e++)for(let t=-e;t<=e;t++)for(let n=-e;n<=e;n++){const s=this.tileX+n,r=this.tileZ+t;if(this.canStepTo(s,r,s,r)){this.posX=s,this.posZ=r,this.tileX=s,this.tileZ=r;break e}}this.updateChunks(),this.updateRegionHud()}this.ui.refreshHud()}}playIntroCutscene(){const e=this.isPortrait?13.5:11.2,t=this.isPortrait?12.2:10;this.cameraCutscene={idx:0,t:0,segments:[{fromPos:[500,16,735],toPos:[500,13,795],fromLook:[500,5,725],toLook:[500,2,798],duration:1.8},{fromPos:[500,13,795],toPos:[this.posX,this.posY+e,this.posZ+t],fromLook:[500,2,798],toLook:[this.posX,this.posY+.6,this.posZ],duration:2}],onDone:()=>{this.ui.showDialog(["Prof. Aethel: „Willkommen in der Region Aethel!“","Prof. Aethel: „Vom Hanami-Dorf führen die Routen nach Wiesen-Stadt, zur Insel-Stadt, in den West-Hafen, ins Küsten-Dorf und hinauf zum Nord-Gipfel.“","Prof. Aethel: „Sprich mit mir hier im Hanami-Dorf, um deine Reise durch Region Aethel zu beginnen!“"])}}}playBlockadeClearCutscene(e){if(this.isInterior){const o=this.blockadeMeshes.get(e.id);o&&(o.visible=!1);return}const t=this.isPortrait?13.5:11.2,n=this.isPortrait?12.2:10,s=gt(e.x,e.z).elev*ct,r=[this.camera.position.x,this.camera.position.y,this.camera.position.z],a=[this.boy.position.x,this.boy.position.y+.6,this.boy.position.z],c=[e.x,s+9.5,e.z+8.5],h=[e.x,s+.6,e.z];this.cameraCutscene={idx:0,t:0,segments:[{fromPos:r,toPos:c,fromLook:a,toLook:h,duration:1.1},{fromPos:c,toPos:c,fromLook:h,toLook:h,duration:.7}],onDone:()=>{const o=this.blockadeMeshes.get(e.id);o&&(o.visible=!1),this.ui.showDialog([e.clearMsg],()=>{this.cameraCutscene={idx:0,t:0,segments:[{fromPos:c,toPos:[this.boy.position.x,this.boy.position.y+t,this.boy.position.z+n],fromLook:h,toLook:[this.boy.position.x,this.boy.position.y+.6,this.boy.position.z],duration:1}]}})}}}}class m0{constructor(e,t,n){this.gameState=e,this.ui=t,this.onComplete=n,this.active=!1,this.busy=!1,this.mode="main",this.tameBonus=0,this.elapsed=0,this.scene=new Ll,this.scene.background=new ze(7915768),this.scene.fog=new Ws(10017016,14,30),this.camera=new Zt(42,1,.1,60),this.camera.position.set(-2.4,3.2,6.2),this.camera.lookAt(.2,.8,-.4);const s=new Hl(16777215,4753472,1);this.scene.add(s);const r=new Xl(16775400,1.2);r.position.set(5,10,6),r.castShadow=!0,this.scene.add(r),b(this.scene,24,.6,24,6470740,0,-.5,0,!1),b(this.scene,2.8,.28,2.8,8444008,-1.6,-.06,1.3),b(this.scene,2.8,.28,2.8,8444008,1.7,-.06,-1.6),this.stageGroup=new we,this.scene.add(this.stageGroup),this.animQueue=[]}resize(e,t){this.camera.aspect=e/t,e<t?(this.camera.fov=48,this.camera.position.set(-1.6,3.6,7.6),this.camera.lookAt(.1,.5,-.3)):(this.camera.fov=40,this.camera.position.set(-2.4,3,6.2),this.camera.lookAt(.2,.75,-.3)),this.camera.updateProjectionMatrix()}start(e,t,n=null,s=null){this.enemy=ic(e,t),this.mapMonkeyId=n,this.bossId=s,this.tameBonus=0,this.busy=!1,this.mode="main",this.animQueue=[],this.active=!0,this.activeIdx=this.gameState.team.findIndex(a=>a.hp>0),this.activeIdx===-1&&(Hs(this.gameState.team),this.activeIdx=0),this.stageGroup.clear();const r=this.getActiveMon();this.playerMesh=yi(r.texture),this.playerMesh.position.set(-1.6,.08,1.3),this.playerMesh.rotation.y=Math.PI*.78,this.playerMesh.scale.setScalar(1.15),this.stageGroup.add(this.playerMesh),this.enemyMesh=yi(this.enemy.texture),this.enemyMesh.position.set(1.7,.08,-1.6),this.enemyMesh.rotation.y=-Math.PI*.22,this.enemyMesh.scale.setScalar(1.2),this.stageGroup.add(this.enemyMesh),this.ui.showBattleHud(!0),this.syncUI(`Ein wildes ${this.enemy.name} erscheint!`),this.renderMenu()}getActiveMon(){return this.gameState.team[this.activeIdx]}computeCatchChance(){const t=1-this.enemy.hp/this.enemy.maxHp*.68,n=this.enemy.catchRate*t+this.tameBonus/100;return Math.min(.95,Math.max(.15,n))}syncUI(e){const t=Math.round(this.computeCatchChance()*100);this.ui.updateBattleStatus(this.enemy,this.getActiveMon(),t,e)}renderMenu(){if(this.mode==="main")this.ui.setBattleButtons([{label:"ANGRIFF",cls:"btn-atk",disabled:this.busy,onClick:()=>{this.mode="moves",this.renderMenu()}},{label:`FÜTTERN (${this.gameState.bananas})`,cls:"btn-feed",disabled:this.busy,onClick:()=>this.doFeed()},{label:`ZÄHMEN (${this.gameState.kongballs})`,cls:"btn-tame",disabled:this.busy,onClick:()=>this.doTame()},{label:"FLUCHT",cls:"btn-run",disabled:this.busy,onClick:()=>this.finish(!1)}]);else{const t=this.getActiveMon().moves.slice(0,3).map(n=>({label:n.name,cls:"btn-atk",disabled:this.busy,onClick:()=>this.doAttack(n)}));t.push({label:"ZURÜCK",cls:"btn-run",disabled:this.busy,onClick:()=>{this.mode="main",this.renderMenu()}}),this.ui.setBattleButtons(t)}}doAttack(e){this.busy=!0,this.mode="main",this.renderMenu();const t=this.getActiveMon(),n=Math.max(2,Math.round((e.power+t.atk*.6)*(.85+Math.random()*.3)));this.syncUI(`${t.name} setzt ${e.name} ein!`),this.playAttackAnimation(this.playerMesh,this.enemyMesh,!0,e,()=>{this.enemy.hp=Math.max(0,this.enemy.hp-n),e.calmBonus&&(this.tameBonus=Math.min(60,this.tameBonus+e.calmBonus)),this.syncUI(),this.playBlink(this.enemyMesh,()=>{this.enemy.hp<=0?(this.grantXp(25),this.mapMonkeyId&&this.gameState.tamedMapMonkeys.add(this.mapMonkeyId),this.bossId&&this.gameState.defeatedBosses.add(this.bossId),this.syncUI(`${this.enemy.name} besiegt! ${t.name} erhält 25 EP.`),setTimeout(()=>this.finish(!1),1100)):setTimeout(()=>this.enemyTurn(),300)})})}doFeed(){if(this.gameState.bananas<=0){this.syncUI("Keine Bananen mehr übrig!");return}this.busy=!0,this.gameState.bananas-=1,this.tameBonus=Math.min(60,this.tameBonus+25),this.renderMenu(),this.syncUI(`Du wirfst eine Gold-Banane! ${this.enemy.name} wird zutraulicher.`);const e=new we;b(e,.32,.16,.16,16308280,0,0,0),e.position.set(-1.3,.7,1),this.stageGroup.add(e),this.tweenObj(e.position,{x:1.7,y:.9,z:-1.6},.35,()=>{this.stageGroup.remove(e),this.syncUI(),Math.random()<.5?(this.syncUI(`${this.enemy.name} knabbert zufrieden an der Banane!`),this.busy=!1,this.renderMenu()):setTimeout(()=>this.enemyTurn(),350)})}doTame(){if(this.gameState.kongballs<=0){this.syncUI("Keine Kong-Bälle mehr übrig!");return}this.busy=!0,this.gameState.kongballs-=1,this.renderMenu(),this.syncUI(`Du wirfst einen Kong-Ball auf ${this.enemy.name}!`);const e=new we;b(e,.38,.2,.38,14696512,0,.1,0),b(e,.38,.18,.38,16316664,0,-.09,0),e.position.set(-1.3,.8,1),this.stageGroup.add(e),this.tweenObj(e.position,{x:1.7,y:.35,z:-1.6},.38,()=>{this.enemyMesh.visible=!1;const t=Math.random()<this.computeCatchChance();this.playWobble(e,t?3:2,()=>{t?(this.syncUI(`Hurra! ${this.enemy.name} wurde gezähmt und ist in deinem Team!`),this.gameState.team.push(this.enemy),this.mapMonkeyId&&this.gameState.tamedMapMonkeys.add(this.mapMonkeyId),this.bossId&&this.gameState.defeatedBosses.add(this.bossId),this.grantXp(20),setTimeout(()=>this.finish(!0),1200)):(this.stageGroup.remove(e),this.enemyMesh.visible=!0,this.syncUI(`Oh nein! ${this.enemy.name} hat sich befreit! Schwäche oder füttere es.`),setTimeout(()=>this.enemyTurn(),550))})})}enemyTurn(){const e=this.getActiveMon(),t=this.enemy.moves?.length?this.enemy.moves:[{name:"Tackle",type:"Normal"}],n=t[Math.floor(Math.random()*t.length)],s=Math.max(2,Math.round(this.enemy.atk*(.75+Math.random()*.4)));this.syncUI(`Wildes ${this.enemy.name} setzt ${n.name} ein!`),this.playAttackAnimation(this.enemyMesh,this.playerMesh,!1,n,()=>{e.hp=Math.max(0,e.hp-s),this.syncUI(),this.playBlink(this.playerMesh,()=>{if(e.hp<=0){const r=this.gameState.team.findIndex(a=>a.hp>0);if(r!==-1){this.activeIdx=r;const a=this.getActiveMon();this.stageGroup.remove(this.playerMesh),this.playerMesh=yi(a.texture),this.playerMesh.position.set(-1.6,.08,1.3),this.playerMesh.rotation.y=Math.PI*.78,this.playerMesh.scale.setScalar(1.15),this.stageGroup.add(this.playerMesh),this.syncUI(`${e.name} ist erschöpft! Los, ${a.name}!`),this.busy=!1,this.renderMenu()}else this.syncUI("Alle Kongmon sind erschöpft! Zurück ins Dorf..."),Hs(this.gameState.team),setTimeout(()=>this.finish(!1),1100)}else this.busy=!1,this.renderMenu()})})}grantXp(e){const t=this.getActiveMon();for(t.xp+=e;t.xp>=t.nextXp;)t.xp-=t.nextXp,t.level+=1,t.nextXp=t.level*20,t.maxHp+=4,t.hp=t.maxHp,t.atk+=2;this.syncUI()}finish(e){this.active=!1,this.ui.showBattleHud(!1),this.onComplete(e)}playAttackAnimation(e,t,n,s,r){const a=s?.type??"Normal",c=(s?.name??"").toLowerCase(),h=e.position.x,o=e.position.z,d=t.position.x,u=t.position.z,l=e.userData,p=n?1.15:1.2;if(c.includes("banan")){l.rightArm&&(l.rightArm.rotation.x=-2.2);const _=new we;b(_,.34,.14,.14,16308280,0,0,0),b(_,.12,.14,.14,7095332,-.18,.04,0),_.position.set(h,.9,o),this.stageGroup.add(_),this.animQueue.push({duration:.42,t:0,update:M=>{const m=Math.sin(M*Math.PI)*1.35;_.position.set(h+(d-h)*M,.9+m,o+(u-o)*M),_.rotation.x=M*14,_.rotation.z=M*10,l.rightArm&&(l.rightArm.rotation.x=-2.2+M*2.5)},done:()=>{this.stageGroup.remove(_),this.spawnParticles({x:d,y:.65,z:u},[16308280,16773256],7,"burst"),r()}})}else if(a==="Herz"||c.includes("kraul")){const _=n?.55:-.55,M=n?-.55:.55;this.animQueue.push({duration:.45,t:0,update:m=>{const f=Math.sin(m*Math.PI);e.position.set(h+_*f,.08+f*.45,o+M*f),l.leftArm&&l.rightArm&&(l.leftArm.rotation.x=-1.3+Math.sin(m*18)*.5,l.rightArm.rotation.x=-1.3-Math.sin(m*18)*.5)},done:()=>{e.position.set(h,.08,o),this.spawnParticles({x:d,y:.75,z:u},[16733593,16751052,16767048],7,"rise"),r()}})}else if(a==="Dschungel")this.animQueue.push({duration:.34,t:0,update:_=>{const M=Math.sin(_*Math.PI);if(e.position.y=.08+M*.65,l.leftArm&&l.rightArm){const m=_<.5?-2*(_*2):-2+2.6*((_-.5)*2);l.leftArm.rotation.x=m,l.rightArm.rotation.x=m}},done:()=>{e.position.y=.08;const _=new we;for(let M=0;M<4;M++){const m=M/4*Math.PI*2+.4;b(_,.16,.9,.16,M%2===0?3717192:7399506,Math.cos(m)*.42,.45,Math.sin(m)*.42)}_.position.set(d,-.4,u),this.stageGroup.add(_),this.animQueue.push({duration:.36,t:0,update:M=>{const m=M<.4?M/.4:1-(M-.4)/.6;_.position.y=-.5+m*.65,_.rotation.y=M*2.5},done:()=>this.stageGroup.remove(_)}),this.spawnParticles({x:d,y:.6,z:u},[3717192,10025064],8,"burst"),r()}});else if(a==="Nebel"){const _=e.rotation.y;this.animQueue.push({duration:.44,t:0,update:M=>{const m=p*(1-Math.sin(M*Math.PI)*.55);e.scale.setScalar(m),e.rotation.y=_+M*Math.PI*2;const f=Math.sin(M*Math.PI)*.7;e.position.set(h+(d-h)*Math.sin(M*Math.PI)*.35,.08+f*.35,o+(u-o)*Math.sin(M*Math.PI)*.35)},done:()=>{e.scale.setScalar(p),e.rotation.y=_,e.position.set(h,.08,o),this.spawnParticles({x:d,y:.7,z:u},[9984240,7923967,14203135],9,"swirl"),r()}})}else if(a==="Glut")this.animQueue.push({duration:.38,t:0,update:_=>{l.head&&(l.head.rotation.x=-.35*Math.sin(_*Math.PI)),l.leftArm&&l.rightArm&&(l.leftArm.rotation.x=-1.6*Math.sin(_*Math.PI),l.rightArm.rotation.x=-1.6*Math.sin(_*Math.PI));const M=new we;b(M,.28,.28,.28,16734232,0,0,0,!1),b(M,.16,.16,.16,16769096,0,.06,0,!1),M.position.set(h+(d-h)*_,.75+Math.sin(_*Math.PI)*.45,o+(u-o)*_),M.rotation.y=_*12,M.rotation.x=_*8,this.stageGroup.add(M),setTimeout(()=>this.stageGroup.remove(M),45)},done:()=>{this.spawnParticles({x:d,y:.65,z:u},[16734232,16752672,16771144],10,"rise"),r()}});else if(a==="Wasser"){const _=e.rotation.y;this.animQueue.push({duration:.4,t:0,update:M=>{e.rotation.y=_+M*Math.PI*2,e.position.y=.08+Math.sin(M*Math.PI)*.35;const m=new we;b(m,.22,.22,.22,3713279,0,0,0,!1),m.position.set(h+(d-h)*M,.65+Math.sin(M*Math.PI)*.35,o+(u-o)*M),this.stageGroup.add(m),setTimeout(()=>this.stageGroup.remove(m),55)},done:()=>{e.rotation.y=_,e.position.y=.08,this.spawnParticles({x:d,y:.6,z:u},[3713279,9496831,16777215],10,"burst"),r()}})}else{const _=n?.85:-.85,M=n?-.85:.85;this.animQueue.push({duration:.26,t:0,update:m=>{const f=m<.5?m*2:(1-m)*2;e.position.set(h+_*f,.08+f*.32,o+M*f),l.leftArm&&l.rightArm&&(l.leftArm.rotation.x=-1.4*f,l.rightArm.rotation.x=-1.4*f),l.head&&(l.head.rotation.x=.28*f)},done:()=>{e.position.set(h,.08,o),this.spawnParticles({x:d,y:.65,z:u},[16777215,16310368],6,"burst"),r()}})}}spawnParticles(e,t,n,s){const r=[];for(let a=0;a<n;a++){const c=t[a%t.length],h=new we;b(h,.16,.16,.16,c,0,0,0,!1),h.position.set(e.x,e.y,e.z),this.stageGroup.add(h);const o=a/n*Math.PI*2+Math.random()*.4;r.push({box:h,vx:Math.cos(o)*(s==="rise"?.55:1.35),vy:s==="rise"?1.4+Math.random()*.9:.9+Math.random()*.8,vz:Math.sin(o)*(s==="rise"?.55:1.35),angle:o})}this.animQueue.push({duration:.42,t:0,update:a=>{for(const c of r){if(s==="swirl"){const h=c.angle+a*6.5,o=.25+Math.sin(a*Math.PI)*.75;c.box.position.set(e.x+Math.cos(h)*o,e.y+a*.85,e.z+Math.sin(h)*o)}else c.box.position.set(e.x+c.vx*a,e.y+c.vy*a-(s==="burst"?1.4*a*a:0),e.z+c.vz*a);c.box.scale.setScalar(Math.max(.05,1-a*.85)),c.box.rotation.y=a*8}},done:()=>{for(const a of r)this.stageGroup.remove(a.box)}})}animateMonkeyIdle(e,t){const n=e?.userData;n?.isMonkey&&(n.leftArm.rotation.x=-.55+Math.sin(t*4.5)*.24,n.rightArm.rotation.x=-.55-Math.sin(t*4.5)*.24,n.leftArm.rotation.z=-.22-Math.sin(t*3.2)*.1,n.rightArm.rotation.z=.22+Math.sin(t*3.2)*.1,n.leftLeg.rotation.x=Math.sin(t*3.2)*.1,n.rightLeg.rotation.x=-Math.sin(t*3.2)*.1,n.tail.rotation.y=Math.sin(t*5.8)*.42,n.tail.rotation.x=Math.cos(t*4.4)*.16,n.head.rotation.y=Math.sin(t*2.2)*.16,n.head.rotation.x=Math.sin(t*3.2)*.08,n.leftWing&&n.rightWing&&(n.leftWing.rotation.z=Math.sin(t*11)*.5,n.rightWing.rotation.z=-Math.sin(t*11)*.5))}playBlink(e,t){let n=0;this.animQueue.push({duration:.36,t:0,update:s=>{const r=Math.floor(s*6);r!==n&&(n=r,e.visible=r%2===1)},done:()=>{e.visible=!0,t()}})}playWobble(e,t,n){this.animQueue.push({duration:t*.32,t:0,update:s=>{e.rotation.z=Math.sin(s*t*Math.PI*2)*.4},done:()=>{e.rotation.z=0,n()}})}tweenObj(e,t,n,s){const r={x:e.x,y:e.y,z:e.z};this.animQueue.push({duration:n,t:0,update:a=>{const c=1-(1-a)*(1-a);e.x=r.x+(t.x-r.x)*c,e.y=r.y+(t.y-r.y)*c,e.z=r.z+(t.z-r.z)*c},done:s})}update(e){if(this.active){this.elapsed+=e,this.playerMesh&&this.playerMesh.visible&&this.animQueue.length===0&&(this.playerMesh.position.y=.08+Math.abs(Math.sin(this.elapsed*3.2))*.05,this.animateMonkeyIdle(this.playerMesh,this.elapsed)),this.enemyMesh&&this.enemyMesh.visible&&this.animQueue.length===0&&(this.enemyMesh.position.y=.08+Math.abs(Math.cos(this.elapsed*3))*.05,this.animateMonkeyIdle(this.enemyMesh,this.elapsed+1.7));for(let t=this.animQueue.length-1;t>=0;t--){const n=this.animQueue[t];n.t+=e;const s=Math.min(1,n.t/n.duration);n.update(s),s>=1&&(this.animQueue.splice(t,1),n.done&&n.done())}}}}class _0{constructor(e,{onTap:t,isBlocked:n}){this.targetEl=e,this.onTap=t,this.isBlocked=n,this.baseEl=document.getElementById("joystick-base"),this.knobEl=document.getElementById("joystick-knob"),this.active=!1,this.pointerId=null,this.originX=0,this.originY=0,this.downTime=0,this.movedDist=0,this.holdTimer=null,this.vx=0,this.vz=0,this.magnitude=0,this.maxRadius=46,e.addEventListener("pointerdown",s=>this.onDown(s)),window.addEventListener("pointermove",s=>this.onMove(s)),window.addEventListener("pointerup",s=>this.onUp(s)),window.addEventListener("pointercancel",s=>this.onUp(s))}onDown(e){this.isBlocked&&this.isBlocked()||this.pointerId===null&&(this.pointerId=e.pointerId,this.originX=e.clientX,this.originY=e.clientY,this.downTime=performance.now(),this.movedDist=0,this.active=!1,this.vx=0,this.vz=0,this.magnitude=0,clearTimeout(this.holdTimer),this.holdTimer=setTimeout(()=>{this.pointerId===e.pointerId&&!this.active&&this.showAt(this.originX,this.originY)},130))}showAt(e,t){this.active=!0,this.baseEl.style.left=`${e}px`,this.baseEl.style.top=`${t}px`,this.knobEl.style.transform="translate(-50%, -50%)",this.baseEl.classList.remove("hidden")}onMove(e){if(e.pointerId!==this.pointerId)return;const t=e.clientX-this.originX,n=e.clientY-this.originY,s=Math.hypot(t,n);if(this.movedDist=Math.max(this.movedDist,s),!this.active&&s>9&&this.showAt(this.originX,this.originY),!this.active)return;const r=Math.min(s,this.maxRadius),a=Math.atan2(n,t),c=Math.cos(a)*r,h=Math.sin(a)*r;this.knobEl.style.transform=`translate(calc(-50% + ${c}px), calc(-50% + ${h}px))`,s<6?(this.vx=0,this.vz=0,this.magnitude=0):(this.vx=Math.cos(a),this.vz=Math.sin(a),this.magnitude=r/this.maxRadius)}onUp(e){if(e.pointerId!==this.pointerId)return;clearTimeout(this.holdTimer);const t=!this.active&&this.movedDist<10&&performance.now()-this.downTime<220;this.pointerId=null,this.active=!1,this.vx=0,this.vz=0,this.magnitude=0,this.baseEl.classList.add("hidden"),t&&this.onTap&&this.onTap(e.clientX,e.clientY)}}let ol=!1;"serviceWorker"in navigator&&navigator.serviceWorker.addEventListener("controllerchange",()=>{ol||(ol=!0,window.location.reload())});Dm({immediate:!0});const Sa="kongmon_aethel_v1",g0=["completedQuests","fibers","tablets","tamedMapMonkeys","defeatedBosses","openedChests","visitedTowns","clearedBlockades"];function x0(){const i=Fm();try{const e=localStorage.getItem(Sa);if(!e)return i;const t=JSON.parse(e);for(const[n,s]of Object.entries(t))g0.includes(n)&&Array.isArray(s)?i[n]=new Set(s):s!==void 0&&(i[n]=s)}catch{localStorage.removeItem(Sa)}return i}function Oa(i){try{const e={};for(const[t,n]of Object.entries(i))e[t]=n instanceof Set?[...n]:n;localStorage.setItem(Sa,JSON.stringify(e))}catch{}}const wr=document.getElementById("fullscreen-btn");wr&&document.documentElement.requestFullscreen&&(wr.classList.add("is-available"),wr.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})}));const v0=document.getElementById("game"),Vn=new Cm({antialias:!0});Vn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Vn.shadowMap.enabled=!0;Vn.shadowMap.type=Gi;v0.appendChild(Vn.domElement);const Ri=x0();let hn,un;const Wi=new Vm(Ri,null,i=>{hn&&!un.active&&hn.loadOverworld(i.spawnX,i.spawnZ,0)});un=new m0(Ri,Wi,()=>{Wi.refreshHud(),Wi.checkQuests(),hn.refreshMapMonkeys(),Oa(Ri)});hn=new p0(Ri,Wi,(i,e,t,n)=>{un.start(i,e,t,n)});setInterval(()=>Oa(Ri),3e3);window.addEventListener("pagehide",()=>Oa(Ri));const Rr=new _0(Vn.domElement,{isBlocked:()=>un.active||Wi.isModalOpen(),onTap:(i,e)=>{un.active||hn.handleTap(i,e,window.innerWidth,window.innerHeight)}}),oc=()=>{const i=window.innerWidth,e=window.innerHeight;Vn.setSize(i,e),hn.resize(i,e),un.resize(i,e)};window.addEventListener("resize",oc);oc();let ll=performance.now();function lc(i){requestAnimationFrame(lc);const e=Math.min(.05,(i-ll)/1e3);ll=i,un.active?(un.update(e),Vn.render(un.scene,un.camera)):(hn.setJoystick(Rr.vx,Rr.vz,Rr.magnitude),hn.update(e),Vn.render(hn.scene,hn.camera))}requestAnimationFrame(lc);
