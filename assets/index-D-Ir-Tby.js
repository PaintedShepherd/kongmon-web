(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const _a="187",cc=0,Ka=1,hc=2,bs=1,nl=2,Oi=3,jn=0,Ot=1,Sn=2,vi=0,ki=1,Za=2,$a=3,Ja=4,uc=5,xi=100,dc=101,fc=102,pc=103,mc=104,gc=200,_c=201,xc=202,vc=203,il=204,sl=205,Mc=206,Sc=207,yc=208,Ec=209,bc=210,Tc=211,Ac=212,wc=213,Rc=214,Ar=0,wr=1,Rr=2,Gi=3,Cr=4,Pr=5,Lr=6,Ir=7,xa=0,Cc=1,Pc=2,En=0,rl=1,al=2,ol=3,ll=4,cl=5,hl=6,ul=7,dl=300,Ei=301,Hi=302,Ys=303,Ks=304,Vi=1e3,yn=1001,Dr=1002,ut=1003,Lc=1004,es=1005,Ft=1006,Zs=1007,Bn=1008,Gt=1009,fl=1010,pl=1011,Wi=1012,va=1013,fn=1014,tn=1015,pn=1016,Ma=1017,Sa=1018,bi=1020,ml=35902,gl=35899,_l=1021,xl=1022,cn=1023,Hn=1026,kn=1027,ya=1028,Ea=1029,ei=1030,ba=1031,Ta=1033,Ts=33776,As=33777,ws=33778,Rs=33779,Nr=35840,Ur=35841,Fr=35842,Or=35843,Br=36196,kr=37492,zr=37496,Gr=37488,Hr=37489,Ls=37490,Vr=37491,Wr=37808,Xr=37809,qr=37810,Yr=37811,Kr=37812,Zr=37813,$r=37814,Jr=37815,Qr=37816,jr=37817,ea=37818,ta=37819,na=37820,ia=37821,sa=36492,ra=36494,aa=36495,oa=36283,la=36284,Is=36285,ca=36286,Ic=3200,ha=0,Dc=1,On="",Yt="srgb",Ds="srgb-linear",Ns="linear",et="srgb",$s=7680,Nc=519,Uc=512,Fc=513,Oc=514,vl=515,Bc=516,kc=517,Ml=518,Sl=519,zc=35044,Qa="300 es",nn=2e3,Xi=2001;function Gc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hc(){const i=Us("canvas");return i.style.display="block",i}const ja={};function eo(...i){const e="THREE."+i.shift();console.log(e,...i)}function yl(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=yl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=yl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Cs(...i){const e=i.join(" ");e in ja||(ja[e]=!0,Ie(...i))}function Vc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Wc={[Ar]:Ar,[Rr]:Lr,[Cr]:Cr,[Gi]:Pr,[wr]:wr,[Lr]:Rr,[Ir]:Ir,[Pr]:Gi};class ni{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Js=Math.PI/180,ua=180/Math.PI;function Ki(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function Xc(i,e){return(i%e+e)%e}function Qs(i,e,t){return(1-t)*i+t*e}function qc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Aa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yc(i,e){if(e.constructor===Float32Array)return i;const t=Aa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kc(i,e){if(e.constructor===Float32Array)return i;const t=Aa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Da=class Da{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Da.prototype.isVector2=!0;let qe=Da;class wi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let h=n[s+0],o=n[s+1],d=n[s+2],u=n[s+3],c=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||h!==c||o!==m||d!==g){let p=h*c+o*m+d*g+u*v;p<0&&(c=-c,m=-m,g=-g,v=-v,p=-p);let f=1-l;if(p<.9995){const S=Math.acos(p),T=Math.sin(S);f=Math.sin(f*S)/T,l=Math.sin(l*S)/T,h=h*f+c*l,o=o*f+m*l,d=d*f+g*l,u=u*f+v*l}else{h=h*f+c*l,o=o*f+m*l,d=d*f+g*l,u=u*f+v*l;const S=1/Math.sqrt(h*h+o*o+d*d+u*u);h*=S,o*=S,d*=S,u*=S}}e[t]=h,e[t+1]=o,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const l=n[s],h=n[s+1],o=n[s+2],d=n[s+3],u=r[a],c=r[a+1],m=r[a+2],g=r[a+3];return e[t]=l*g+d*u+h*m-o*c,e[t+1]=h*g+d*c+o*u-l*m,e[t+2]=o*g+d*m+l*c-h*u,e[t+3]=d*g-l*u-h*c-o*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,h=Math.sin,o=l(n/2),d=l(s/2),u=l(r/2),c=h(n/2),m=h(s/2),g=h(r/2);switch(a){case"XYZ":this._x=c*d*u+o*m*g,this._y=o*m*u-c*d*g,this._z=o*d*g+c*m*u,this._w=o*d*u-c*m*g;break;case"YXZ":this._x=c*d*u+o*m*g,this._y=o*m*u-c*d*g,this._z=o*d*g-c*m*u,this._w=o*d*u+c*m*g;break;case"ZXY":this._x=c*d*u-o*m*g,this._y=o*m*u+c*d*g,this._z=o*d*g+c*m*u,this._w=o*d*u-c*m*g;break;case"ZYX":this._x=c*d*u-o*m*g,this._y=o*m*u+c*d*g,this._z=o*d*g-c*m*u,this._w=o*d*u+c*m*g;break;case"YZX":this._x=c*d*u+o*m*g,this._y=o*m*u+c*d*g,this._z=o*d*g-c*m*u,this._w=o*d*u-c*m*g;break;case"XZY":this._x=c*d*u-o*m*g,this._y=o*m*u-c*d*g,this._z=o*d*g+c*m*u,this._w=o*d*u+c*m*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],h=t[9],o=t[2],d=t[6],u=t[10],c=n+l+u;if(c>0){const m=.5/Math.sqrt(c+1);this._w=.25/m,this._x=(d-h)*m,this._y=(r-o)*m,this._z=(a-s)*m}else if(n>l&&n>u){const m=2*Math.sqrt(1+n-l-u);this._w=(d-h)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+o)/m}else if(l>u){const m=2*Math.sqrt(1+l-n-u);this._w=(r-o)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(h+d)/m}else{const m=2*Math.sqrt(1+u-n-l);this._w=(a-s)/m,this._x=(r+o)/m,this._y=(h+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,h=t._y,o=t._z,d=t._w;return this._x=n*d+a*l+s*o-r*h,this._y=s*d+a*h+r*l-n*o,this._z=r*d+a*o+n*h-s*l,this._w=a*d-n*l-s*h-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-t;if(l<.9995){const o=Math.acos(l),d=Math.sin(o);h=Math.sin(h*o)/d,t=Math.sin(t*o)/d,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Na=class Na{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(to.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(to.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,h=e.w,o=2*(a*s-l*n),d=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+h*o+a*u-l*d,this.y=n+h*d+l*o-r*u,this.z=s+h*u+r*d-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,h=t.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return js.copy(this).projectOnVector(e),this.sub(js)}reflect(e){return this.sub(js.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Na.prototype.isVector3=!0;let Y=Na;const js=new Y,to=new wi,Ua=class Ua{constructor(e,t,n,s,r,a,l,h,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,h,o)}set(e,t,n,s,r,a,l,h,o){const d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=h,d[6]=n,d[7]=a,d[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],h=n[6],o=n[1],d=n[4],u=n[7],c=n[2],m=n[5],g=n[8],v=s[0],p=s[3],f=s[6],S=s[1],T=s[4],E=s[7],C=s[2],A=s[5],_=s[8];return r[0]=a*v+l*S+h*C,r[3]=a*p+l*T+h*A,r[6]=a*f+l*E+h*_,r[1]=o*v+d*S+u*C,r[4]=o*p+d*T+u*A,r[7]=o*f+d*E+u*_,r[2]=c*v+m*S+g*C,r[5]=c*p+m*T+g*A,r[8]=c*f+m*E+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],o=e[7],d=e[8];return t*a*d-t*l*o-n*r*d+n*l*h+s*r*o-s*a*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],o=e[7],d=e[8],u=d*a-l*o,c=l*h-d*r,m=o*r-a*h,g=t*u+n*c+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*o-d*n)*v,e[2]=(l*n-s*a)*v,e[3]=c*v,e[4]=(d*t-s*h)*v,e[5]=(s*r-l*t)*v,e[6]=m*v,e[7]=(n*h-o*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){const h=Math.cos(r),o=Math.sin(r);return this.set(n*h,n*o,-n*(h*a+o*l)+a+e,-s*o,s*h,-s*(-o*a+h*l)+l+t,0,0,1),this}scale(e,t){return Cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(er.makeScale(e,t)),this}rotate(e){return Cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(er.makeRotation(-e)),this}translate(e,t){return Cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ua.prototype.isMatrix3=!0;let Ne=Ua;const er=new Ne,no=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),io=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zc(){const i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===et&&(s.r=bn(s.r),s.g=bn(s.g),s.b=bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===et&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?Ns:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:e,whitePoint:n,transfer:Ns,toXYZ:no,fromXYZ:io,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:et,toXYZ:no,fromXYZ:io,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}const We=Zc();function bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ri;class $c{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ri===void 0&&(ri=Us("canvas")),ri.width=e.width,ri.height=e.height;const s=ri.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Us("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bn(t[n]/255)*255):t[n]=bn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jc=0;class wa{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(tr(s[a].image)):r.push(tr(s[a]))}else r=tr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function tr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$c.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let Qc=0;const nr=new Y;class It extends ni{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,n=yn,s=yn,r=Ft,a=Bn,l=cn,h=Gt,o=It.DEFAULT_ANISOTROPY,d=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=Ki(),this.name="",this.source=new wa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=h,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=dl;It.DEFAULT_ANISOTROPY=1;const Fa=class Fa{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,o=h[0],d=h[4],u=h[8],c=h[1],m=h[5],g=h[9],v=h[2],p=h[6],f=h[10];if(Math.abs(d-c)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+c)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(o+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(o+1)/2,E=(m+1)/2,C=(f+1)/2,A=(d+c)/4,_=(u+v)/4,y=(g+p)/4;return T>E&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=_/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=y/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=_/r,s=y/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(c-d)*(c-d));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-v)/S,this.z=(c-d)/S,this.w=Math.acos((o+m+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fa.prototype.isVector4=!0;let ct=Fa;class jc extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new It({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new wa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends jc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class El extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class eh extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ks=class ks{constructor(e,t,n,s,r,a,l,h,o,d,u,c,m,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,h,o,d,u,c,m,g,v,p)}set(e,t,n,s,r,a,l,h,o,d,u,c,m,g,v,p){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=l,f[13]=h,f[2]=o,f[6]=d,f[10]=u,f[14]=c,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ks().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ai.setFromMatrixColumn(e,0).length(),r=1/ai.setFromMatrixColumn(e,1).length(),a=1/ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),o=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const c=a*d,m=a*u,g=l*d,v=l*u;t[0]=h*d,t[4]=-h*u,t[8]=o,t[1]=m+g*o,t[5]=c-v*o,t[9]=-l*h,t[2]=v-c*o,t[6]=g+m*o,t[10]=a*h}else if(e.order==="YXZ"){const c=h*d,m=h*u,g=o*d,v=o*u;t[0]=c+v*l,t[4]=g*l-m,t[8]=a*o,t[1]=a*u,t[5]=a*d,t[9]=-l,t[2]=m*l-g,t[6]=v+c*l,t[10]=a*h}else if(e.order==="ZXY"){const c=h*d,m=h*u,g=o*d,v=o*u;t[0]=c-v*l,t[4]=-a*u,t[8]=g+m*l,t[1]=m+g*l,t[5]=a*d,t[9]=v-c*l,t[2]=-a*o,t[6]=l,t[10]=a*h}else if(e.order==="ZYX"){const c=a*d,m=a*u,g=l*d,v=l*u;t[0]=h*d,t[4]=g*o-m,t[8]=c*o+v,t[1]=h*u,t[5]=v*o+c,t[9]=m*o-g,t[2]=-o,t[6]=l*h,t[10]=a*h}else if(e.order==="YZX"){const c=a*h,m=a*o,g=l*h,v=l*o;t[0]=h*d,t[4]=v-c*u,t[8]=g*u+m,t[1]=u,t[5]=a*d,t[9]=-l*d,t[2]=-o*d,t[6]=m*u+g,t[10]=c-v*u}else if(e.order==="XZY"){const c=a*h,m=a*o,g=l*h,v=l*o;t[0]=h*d,t[4]=-u,t[8]=o*d,t[1]=c*u+v,t[5]=a*d,t[9]=m*u-g,t[2]=g*u-m,t[6]=l*d,t[10]=v*u+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(th,e,nh)}lookAt(e,t,n){const s=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),Rn.crossVectors(n,Bt),Rn.lengthSq()===0&&(Math.abs(n.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),Rn.crossVectors(n,Bt)),Rn.normalize(),ts.crossVectors(Bt,Rn),s[0]=Rn.x,s[4]=ts.x,s[8]=Bt.x,s[1]=Rn.y,s[5]=ts.y,s[9]=Bt.y,s[2]=Rn.z,s[6]=ts.z,s[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],h=n[8],o=n[12],d=n[1],u=n[5],c=n[9],m=n[13],g=n[2],v=n[6],p=n[10],f=n[14],S=n[3],T=n[7],E=n[11],C=n[15],A=s[0],_=s[4],y=s[8],k=s[12],U=s[1],O=s[5],X=s[9],$=s[13],D=s[2],K=s[6],I=s[10],w=s[14],z=s[3],N=s[7],B=s[11],G=s[15];return r[0]=a*A+l*U+h*D+o*z,r[4]=a*_+l*O+h*K+o*N,r[8]=a*y+l*X+h*I+o*B,r[12]=a*k+l*$+h*w+o*G,r[1]=d*A+u*U+c*D+m*z,r[5]=d*_+u*O+c*K+m*N,r[9]=d*y+u*X+c*I+m*B,r[13]=d*k+u*$+c*w+m*G,r[2]=g*A+v*U+p*D+f*z,r[6]=g*_+v*O+p*K+f*N,r[10]=g*y+v*X+p*I+f*B,r[14]=g*k+v*$+p*w+f*G,r[3]=S*A+T*U+E*D+C*z,r[7]=S*_+T*O+E*K+C*N,r[11]=S*y+T*X+E*I+C*B,r[15]=S*k+T*$+E*w+C*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],h=e[9],o=e[13],d=e[2],u=e[6],c=e[10],m=e[14],g=e[3],v=e[7],p=e[11],f=e[15],S=h*m-o*c,T=l*m-o*u,E=l*c-h*u,C=a*m-o*d,A=a*c-h*d,_=a*u-l*d;return t*(v*S-p*T+f*E)-n*(g*S-p*C+f*A)+s*(g*T-v*C+f*_)-r*(g*E-v*A+p*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],h=e[2],o=e[6],d=e[10];return t*(a*d-l*o)-n*(r*d-l*h)+s*(r*o-a*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],o=e[7],d=e[8],u=e[9],c=e[10],m=e[11],g=e[12],v=e[13],p=e[14],f=e[15],S=t*l-n*a,T=t*h-s*a,E=t*o-r*a,C=n*h-s*l,A=n*o-r*l,_=s*o-r*h,y=d*v-u*g,k=d*p-c*g,U=d*f-m*g,O=u*p-c*v,X=u*f-m*v,$=c*f-m*p,D=S*$-T*X+E*O+C*U-A*k+_*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/D;return e[0]=(l*$-h*X+o*O)*K,e[1]=(s*X-n*$-r*O)*K,e[2]=(v*_-p*A+f*C)*K,e[3]=(c*A-u*_-m*C)*K,e[4]=(h*U-a*$-o*k)*K,e[5]=(t*$-s*U+r*k)*K,e[6]=(p*E-g*_-f*T)*K,e[7]=(d*_-c*E+m*T)*K,e[8]=(a*X-l*U+o*y)*K,e[9]=(n*U-t*X-r*y)*K,e[10]=(g*A-v*E+f*S)*K,e[11]=(u*E-d*A-m*S)*K,e[12]=(l*k-a*O-h*y)*K,e[13]=(t*O-n*k+s*y)*K,e[14]=(v*T-g*C-p*S)*K,e[15]=(d*C-u*T+c*S)*K,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,h=e.z,o=r*a,d=r*l;return this.set(o*a+n,o*l-s*h,o*h+s*l,0,o*l+s*h,d*l+n,d*h-s*a,0,o*h-s*l,d*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,l=t._z,h=t._w,o=r+r,d=a+a,u=l+l,c=r*o,m=r*d,g=r*u,v=a*d,p=a*u,f=l*u,S=h*o,T=h*d,E=h*u,C=n.x,A=n.y,_=n.z;return s[0]=(1-(v+f))*C,s[1]=(m+E)*C,s[2]=(g-T)*C,s[3]=0,s[4]=(m-E)*A,s[5]=(1-(c+f))*A,s[6]=(p+S)*A,s[7]=0,s[8]=(g+T)*_,s[9]=(p-S)*_,s[10]=(1-(c+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ai.set(s[0],s[1],s[2]).length();const l=ai.set(s[4],s[5],s[6]).length(),h=ai.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$t.copy(this);const o=1/a,d=1/l,u=1/h;return $t.elements[0]*=o,$t.elements[1]*=o,$t.elements[2]*=o,$t.elements[4]*=d,$t.elements[5]*=d,$t.elements[6]*=d,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),n.x=a,n.y=l,n.z=h,this}makePerspective(e,t,n,s,r,a,l=nn,h=!1){const o=this.elements,d=2*r/(t-e),u=2*r/(n-s),c=(t+e)/(t-e),m=(n+s)/(n-s);let g,v;if(h)g=r/(a-r),v=a*r/(a-r);else if(l===nn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===Xi)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=c,o[12]=0,o[1]=0,o[5]=u,o[9]=m,o[13]=0,o[2]=0,o[6]=0,o[10]=g,o[14]=v,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=nn,h=!1){const o=this.elements,d=2/(t-e),u=2/(n-s),c=-(t+e)/(t-e),m=-(n+s)/(n-s);let g,v;if(h)g=1/(a-r),v=a/(a-r);else if(l===nn)g=-2/(a-r),v=-(a+r)/(a-r);else if(l===Xi)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=0,o[12]=c,o[1]=0,o[5]=u,o[9]=0,o[13]=m,o[2]=0,o[6]=0,o[10]=g,o[14]=v,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ks.prototype.isMatrix4=!0;let it=ks;const ai=new Y,$t=new it,th=new Y(0,0,0),nh=new Y(1,1,1),Rn=new Y,ts=new Y,Bt=new Y,so=new it,ro=new wi;class Vn{constructor(e=0,t=0,n=0,s=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],l=s[8],h=s[1],o=s[5],d=s[9],u=s[2],c=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(h,o)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(c,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,o),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return so.makeRotationFromQuaternion(e),this.setFromRotationMatrix(so,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ro.setFromEuler(this),this.setFromQuaternion(ro,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class Ra{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ih=0;const ao=new Y,oi=new wi,gn=new it,ns=new Y,Pi=new Y,sh=new Y,rh=new wi,oo=new Y(1,0,0),lo=new Y(0,1,0),co=new Y(0,0,1),ho={type:"added"},ah={type:"removed"},li={type:"childadded",child:null},ir={type:"childremoved",child:null};class Tt extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new Y,t=new Vn,n=new wi,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Ne}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.multiply(oi),this}rotateOnWorldAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.premultiply(oi),this}rotateX(e){return this.rotateOnAxis(oo,e)}rotateY(e){return this.rotateOnAxis(lo,e)}rotateZ(e){return this.rotateOnAxis(co,e)}translateOnAxis(e,t){return ao.copy(e).applyQuaternion(this.quaternion),this.position.add(ao.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oo,e)}translateY(e){return this.translateOnAxis(lo,e)}translateZ(e){return this.translateOnAxis(co,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ns.copy(e):ns.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Pi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Pi,ns,this.up):gn.lookAt(ns,Pi,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),oi.setFromRotationMatrix(gn),this.quaternion.premultiply(oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ho),li.child=e,this.dispatchEvent(li),li.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ah),ir.child=e,this.dispatchEvent(ir),ir.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ho),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,e,sh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,rh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const h=l.shapes;if(Array.isArray(h))for(let o=0,d=h.length;o<d;o++){const u=h[o];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let h=0,o=this.material.length;h<o;h++)l.push(r(e.materials,this.material[h]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const h=this.animations[l];s.animations.push(r(e.animations,h))}}if(t){const l=a(e.geometries),h=a(e.materials),o=a(e.textures),d=a(e.images),u=a(e.shapes),c=a(e.skeletons),m=a(e.animations),g=a(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),o.length>0&&(n.textures=o),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),c.length>0&&(n.skeletons=c),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){const h=[];for(const o in l){const d=l[o];delete d.metadata,h.push(d)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new Y(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Le extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oh={type:"move"};class sr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const l=this._targetRay,h=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),f=this._getHandJoint(o,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const d=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],c=d.position.distanceTo(u.position),m=.02,g=.005;o.inputState.pinching&&c>m+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&c<=m-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(oh)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const bl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},is={h:0,s:0,l:0};function rr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=We.workingColorSpace){if(e=Xc(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rr(a,r,e+1/3),this.g=rr(a,r,e),this.b=rr(a,r,e-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const n=bl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return We.workingToColorSpace(Lt.copy(this),e),Math.round(Xe(Lt.r*255,0,255))*65536+Math.round(Xe(Lt.g*255,0,255))*256+Math.round(Xe(Lt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(Lt.copy(this),t);const n=Lt.r,s=Lt.g,r=Lt.b,a=Math.max(n,s,r),l=Math.min(n,s,r);let h,o;const d=(l+a)/2;if(l===a)h=0,o=0;else{const u=a-l;switch(o=d<=.5?u/(a+l):u/(2-a-l),a){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return e.h=h,e.s=o,e.l=d,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Yt){We.workingToColorSpace(Lt.copy(this),e);const t=Lt.r,n=Lt.g,s=Lt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(is);const n=Qs(Cn.h,is.h,t),s=Qs(Cn.s,is.s,t),r=Qs(Cn.l,is.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new ze;ze.NAMES=bl;class zs{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new zs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Tl extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Jt=new Y,_n=new Y,ar=new Y,xn=new Y,ci=new Y,hi=new Y,uo=new Y,or=new Y,lr=new Y,cr=new Y,hr=new ct,ur=new ct,dr=new ct;class en{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jt.subVectors(e,t),s.cross(Jt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jt.subVectors(s,t),_n.subVectors(n,t),ar.subVectors(e,t);const a=Jt.dot(Jt),l=Jt.dot(_n),h=Jt.dot(ar),o=_n.dot(_n),d=_n.dot(ar),u=a*o-l*l;if(u===0)return r.set(0,0,0),null;const c=1/u,m=(o*h-l*d)*c,g=(a*d-l*h)*c;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(e,t,n,s,r,a,l,h){return this.getBarycoord(e,t,n,s,xn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,xn.x),h.addScaledVector(a,xn.y),h.addScaledVector(l,xn.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return hr.setScalar(0),ur.setScalar(0),dr.setScalar(0),hr.fromBufferAttribute(e,t),ur.fromBufferAttribute(e,n),dr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hr,r.x),a.addScaledVector(ur,r.y),a.addScaledVector(dr,r.z),a}static isFrontFacing(e,t,n,s){return Jt.subVectors(n,t),_n.subVectors(e,t),Jt.cross(_n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Jt.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return en.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,l;ci.subVectors(s,n),hi.subVectors(r,n),or.subVectors(e,n);const h=ci.dot(or),o=hi.dot(or);if(h<=0&&o<=0)return t.copy(n);lr.subVectors(e,s);const d=ci.dot(lr),u=hi.dot(lr);if(d>=0&&u<=d)return t.copy(s);const c=h*u-d*o;if(c<=0&&h>=0&&d<=0&&h-d>0)return a=h/(h-d),t.copy(n).addScaledVector(ci,a);cr.subVectors(e,r);const m=ci.dot(cr),g=hi.dot(cr);if(g>=0&&m<=g)return t.copy(r);const v=m*o-h*g;if(v<=0&&o>=0&&g<=0)return l=o/(o-g),t.copy(n).addScaledVector(hi,l);const p=d*g-m*u;if(p<=0&&u-d>=0&&m-g>=0)return uo.subVectors(r,s),l=(u-d)/(u-d+(m-g)),t.copy(s).addScaledVector(uo,l);const f=1/(p+v+c);return a=v*f,l=c*f,t.copy(n).addScaledVector(ci,a).addScaledVector(hi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ii{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Qt):Qt.fromBufferAttribute(r,a),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ss.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ss.copy(n.boundingBox)),ss.applyMatrix4(e.matrixWorld),this.union(ss)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Li),rs.subVectors(this.max,Li),ui.subVectors(e.a,Li),di.subVectors(e.b,Li),fi.subVectors(e.c,Li),Pn.subVectors(di,ui),Ln.subVectors(fi,di),Zn.subVectors(ui,fi);let t=[0,-Pn.z,Pn.y,0,-Ln.z,Ln.y,0,-Zn.z,Zn.y,Pn.z,0,-Pn.x,Ln.z,0,-Ln.x,Zn.z,0,-Zn.x,-Pn.y,Pn.x,0,-Ln.y,Ln.x,0,-Zn.y,Zn.x,0];return!fr(t,ui,di,fi,rs)||(t=[1,0,0,0,1,0,0,0,1],!fr(t,ui,di,fi,rs))?!1:(as.crossVectors(Pn,Ln),t=[as.x,as.y,as.z],fr(t,ui,di,fi,rs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Qt=new Y,ss=new ii,ui=new Y,di=new Y,fi=new Y,Pn=new Y,Ln=new Y,Zn=new Y,Li=new Y,rs=new Y,as=new Y,$n=new Y;function fr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$n.fromArray(i,r);const l=s.x*Math.abs($n.x)+s.y*Math.abs($n.y)+s.z*Math.abs($n.z),h=e.dot($n),o=t.dot($n),d=n.dot($n);if(Math.max(-Math.max(h,o,d),Math.min(h,o,d))>l)return!1}return!0}const pt=new Y,os=new qe;let lh=0;class Gn extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=e!==void 0?Aa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)os.fromBufferAttribute(this,t),os.applyMatrix3(e),this.setXY(t,os.x,os.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kc(e,this.array)}}class Al extends Gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class wl extends Gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Tn extends Gn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const ch=new ii,Ii=new Y,pr=new Y;class Zi{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ch.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ii.subVectors(e,this.center);const t=Ii.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ii,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ii.copy(e.center).add(pr)),this.expandByPoint(Ii.copy(e.center).sub(pr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let hh=0;const qt=new it,mr=new Tt,pi=new Y,kt=new ii,Di=new ii,yt=new Y;class si extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gc(e)?wl:Al)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,n){return qt.makeTranslation(e,t,n),this.applyMatrix4(qt),this}scale(e,t,n){return qt.makeScale(e,t,n),this.applyMatrix4(qt),this}lookAt(e){return mr.lookAt(e),mr.updateMatrix(),this.applyMatrix4(mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pi).negate(),this.translate(pi.x,pi.y,pi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tn(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];kt.setFromBufferAttribute(r),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const n=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Di.setFromBufferAttribute(l),this.morphTargetsRelative?(yt.addVectors(kt.min,Di.min),kt.expandByPoint(yt),yt.addVectors(kt.max,Di.max),kt.expandByPoint(yt)):(kt.expandByPoint(Di.min),kt.expandByPoint(Di.max))}kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yt));if(t)for(let r=0,a=t.length;r<a;r++){const l=t[r],h=this.morphTargetsRelative;for(let o=0,d=l.count;o<d;o++)yt.fromBufferAttribute(l,o),h&&(pi.fromBufferAttribute(e,o),yt.add(pi)),s=Math.max(s,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const l=[],h=[],o=new Uint8Array(n.count);for(let k=0;k<n.count;k++)l[k]=new Y,h[k]=new Y;const d=new Y,u=new Y,c=new Y,m=new qe,g=new qe,v=new qe,p=new Y,f=new Y;function S(k,U,O){o[k]=o[U]=o[O]=1,d.fromBufferAttribute(n,k),u.fromBufferAttribute(n,U),c.fromBufferAttribute(n,O),m.fromBufferAttribute(r,k),g.fromBufferAttribute(r,U),v.fromBufferAttribute(r,O),u.sub(d),c.sub(d),g.sub(m),v.sub(m);const X=1/(g.x*v.y-v.x*g.y);isFinite(X)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(c,-g.y).multiplyScalar(X),f.copy(c).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(X),l[k].add(p),l[U].add(p),l[O].add(p),h[k].add(f),h[U].add(f),h[O].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let k=0,U=T.length;k<U;++k){const O=T[k],X=O.start,$=O.count;for(let D=X,K=X+$;D<K;D+=3)S(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const E=new Y,C=new Y,A=new Y,_=new Y;function y(k){A.fromBufferAttribute(s,k),_.copy(A);const U=l[k];E.copy(U),E.sub(A.multiplyScalar(A.dot(U))).normalize(),C.crossVectors(_,U);const X=C.dot(h[k])<0?-1:1;a.setXYZW(k,E.x,E.y,E.z,X)}for(let k=0,U=n.count;k<U;++k)o[k]&&y(k);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,m=n.count;c<m;c++)n.setXYZ(c,0,0,0);const s=new Y,r=new Y,a=new Y,l=new Y,h=new Y,o=new Y,d=new Y,u=new Y;if(e)for(let c=0,m=e.count;c<m;c+=3){const g=e.getX(c+0),v=e.getX(c+1),p=e.getX(c+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),l.fromBufferAttribute(n,g),h.fromBufferAttribute(n,v),o.fromBufferAttribute(n,p),l.add(d),h.add(d),o.add(d),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(p,o.x,o.y,o.z)}else for(let c=0,m=t.count;c<m;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),a.fromBufferAttribute(t,c+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(l,h){const o=l.array,d=l.itemSize,u=l.normalized,c=new o.constructor(h.length*d);let m=0,g=0;for(let v=0,p=h.length;v<p;v++){l.isInterleavedBufferAttribute?m=h[v]*l.data.stride+l.offset:m=h[v]*d;for(let f=0;f<d;f++)c[g++]=o[m++]}return new Gn(c,d,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new si,n=this.index.array,s=this.attributes;for(const l in s){const h=s[l],o=e(h,n);t.setAttribute(l,o)}const r=this.morphAttributes;for(const l in r){const h=[],o=r[l];for(let d=0,u=o.length;d<u;d++){const c=o[d],m=e(c,n);h.push(m)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,h=a.length;l<h;l++){const o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const o in h)h[o]!==void 0&&(e[o]=h[o]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const o=n[h];e.data.attributes[h]=o.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const o=this.morphAttributes[h],d=[];for(let u=0,c=o.length;u<c;u++){const m=o[u];d.push(m.toJSON(e.data))}d.length>0&&(s[h]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const o in s){const d=s[o];this.setAttribute(o,d.clone(t))}const r=e.morphAttributes;for(const o in r){const d=[],u=r[o];for(let c=0,m=u.length;c<m;c++)d.push(u[c].clone(t));this.morphAttributes[o]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let o=0,d=a.length;o<d;o++){const u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gr=new Y,uh=new Y,dh=new Ne;class Nn{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=gr.subVectors(n,t).cross(uh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(gr),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||dh.getNormalMatrix(e),s=this.coplanarPoint(gr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let fh=0;class $i extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=ki,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const l in r){const h=r[l];delete h.metadata,a.push(h)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Mn=new Y,_r=new Y,ls=new Y,cs=new Y;class Rl{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_r.copy(e).add(t).multiplyScalar(.5),ls.copy(t).sub(e).normalize(),cs.copy(this.origin).sub(_r);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ls),l=cs.dot(this.direction),h=-cs.dot(ls),o=cs.lengthSq(),d=Math.abs(1-a*a);let u,c,m,g;if(d>0)if(u=a*h-l,c=a*l-h,g=r*d,u>=0)if(c>=-g)if(c<=g){const v=1/d;u*=v,c*=v,m=u*(u+a*c+2*l)+c*(a*u+c+2*h)+o}else c=r,u=Math.max(0,-(a*c+l)),m=-u*u+c*(c+2*h)+o;else c=-r,u=Math.max(0,-(a*c+l)),m=-u*u+c*(c+2*h)+o;else c<=-g?(u=Math.max(0,-(-a*r+l)),c=u>0?-r:Math.min(Math.max(-r,-h),r),m=-u*u+c*(c+2*h)+o):c<=g?(u=0,c=Math.min(Math.max(-r,-h),r),m=c*(c+2*h)+o):(u=Math.max(0,-(a*r+l)),c=u>0?r:Math.min(Math.max(-r,-h),r),m=-u*u+c*(c+2*h)+o);else c=a>0?-r:r,u=Math.max(0,-(a*c+l)),m=-u*u+c*(c+2*h)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_r).addScaledVector(ls,c),m}intersectSphere(e,t){if(e.radius<0)return null;Mn.subVectors(e.center,this.origin);const n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,h;const o=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,c=this.origin;return o>=0?(n=(e.min.x-c.x)*o,s=(e.max.x-c.x)*o):(n=(e.max.x-c.x)*o,s=(e.min.x-c.x)*o),d>=0?(r=(e.min.y-c.y)*d,a=(e.max.y-c.y)*d):(r=(e.max.y-c.y)*d,a=(e.min.y-c.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-c.z)*u,h=(e.max.z-c.z)*u):(l=(e.max.z-c.z)*u,h=(e.min.z-c.z)*u),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,l=this.direction,h=l.x,o=l.y,d=l.z,u=e.x-a.x,c=e.y-a.y,m=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,f=n.x-a.x,S=n.y-a.y,T=n.z-a.z,E=Math.abs(h),C=Math.abs(o),A=Math.abs(d);let _,y,k,U,O,X,$,D,K,I,w,z;if(E>=C&&E>=A?(k=h,X=u,K=g,z=f,h>=0?(_=o,y=d,U=c,O=m,$=v,D=p,I=S,w=T):(_=d,y=o,U=m,O=c,$=p,D=v,I=T,w=S)):C>=A?(k=o,X=c,K=v,z=S,o>=0?(_=d,y=h,U=m,O=u,$=p,D=g,I=T,w=f):(_=h,y=d,U=u,O=m,$=g,D=p,I=f,w=T)):(k=d,X=m,K=p,z=T,d>=0?(_=h,y=o,U=u,O=c,$=g,D=v,I=f,w=S):(_=o,y=h,U=c,O=u,$=v,D=g,I=S,w=f)),k===0)return null;const N=_/k,B=y/k,G=1/k,fe=U-N*X,Ae=O-B*X,J=$-N*K,pe=D-B*K,Me=I-N*z,Re=w-B*z,xe=Me*pe-Re*J,Fe=fe*Re-Ae*Me,dt=J*Ae-pe*fe;if(s){if(xe<0||Fe<0||dt<0)return null}else if((xe<0||Fe<0||dt<0)&&(xe>0||Fe>0||dt>0))return null;const Pe=xe+Fe+dt;if(Pe===0)return null;const Qe=G*(xe*X+Fe*K+dt*z);return(Pe>0?Qe<0:Qe>0)?null:this.at(Qe/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ph extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fo=new it,Jn=new Rl,hs=new Zi,po=new Y,us=new Y,ds=new Y,fs=new Y,xr=new Y,ps=new Y,mo=new Y,ms=new Y;class sn extends Tt{constructor(e=new si,t=new ph){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){ps.set(0,0,0);for(let h=0,o=r.length;h<o;h++){const d=l[h],u=r[h];d!==0&&(xr.fromBufferAttribute(u,e),a?ps.addScaledVector(xr,d):ps.addScaledVector(xr.sub(t),d))}t.add(ps)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(r),Jn.copy(e.ray).recast(e.near),!(hs.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(hs,po)===null||Jn.origin.distanceToSquared(po)>(e.far-e.near)**2))&&(fo.copy(r).invert(),Jn.copy(e.ray).applyMatrix4(fo),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,o=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,c=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,v=c.length;g<v;g++){const p=c[g],f=a[p.materialIndex],S=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=S,C=T;E<C;E+=3){const A=l.getX(E),_=l.getX(E+1),y=l.getX(E+2);s=gs(this,f,e,n,o,d,u,A,_,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const S=l.getX(p),T=l.getX(p+1),E=l.getX(p+2);s=gs(this,a,e,n,o,d,u,S,T,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,v=c.length;g<v;g++){const p=c[g],f=a[p.materialIndex],S=Math.max(p.start,m.start),T=Math.min(h.count,Math.min(p.start+p.count,m.start+m.count));for(let E=S,C=T;E<C;E+=3){const A=E,_=E+1,y=E+2;s=gs(this,f,e,n,o,d,u,A,_,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(h.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const S=p,T=p+1,E=p+2;s=gs(this,a,e,n,o,d,u,S,T,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function mh(i,e,t,n,s,r,a,l){let h;if(e.side===Ot?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,e.side===jn,l),h===null)return null;ms.copy(l),ms.applyMatrix4(i.matrixWorld);const o=t.ray.origin.distanceTo(ms);return o<t.near||o>t.far?null:{distance:o,point:ms.clone(),object:i}}function gs(i,e,t,n,s,r,a,l,h,o){i.getVertexPosition(l,us),i.getVertexPosition(h,ds),i.getVertexPosition(o,fs);const d=mh(i,e,t,n,us,ds,fs,mo);if(d){const u=new Y;en.getBarycoord(mo,us,ds,fs,u),s&&(d.uv=en.getInterpolatedAttribute(s,l,h,o,u,new qe)),r&&(d.uv1=en.getInterpolatedAttribute(r,l,h,o,u,new qe)),a&&(d.normal=en.getInterpolatedAttribute(a,l,h,o,u,new Y),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const c={a:l,b:h,c:o,normal:new Y,materialIndex:0};en.getNormal(us,ds,fs,c.normal),d.face=c,d.barycoord=u}return d}class Cl extends It{constructor(e=null,t=1,n=1,s,r,a,l,h,o=ut,d=ut,u,c){super(null,a,l,h,o,d,s,r,u,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class go extends Gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mi=new it,_o=new it,_s=[],xo=new ii,gh=new it,Ni=new sn,Ui=new Zi;class Ke extends sn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new go(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mi),xo.copy(e.boundingBox).applyMatrix4(mi),this.boundingBox.union(xo)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mi),Ui.copy(e.boundingSphere).applyMatrix4(mi),this.boundingSphere.union(Ui)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ni.geometry=this.geometry,Ni.material=this.material,Ni.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ui.copy(this.boundingSphere),Ui.applyMatrix4(n),e.ray.intersectsSphere(Ui)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mi),_o.multiplyMatrices(n,mi),Ni.matrixWorld=_o,Ni.raycast(e,_s);for(let a=0,l=_s.length;a<l;a++){const h=_s[a];h.instanceId=r,h.object=this,t.push(h)}_s.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cl(new Float32Array(s*this.count),s,this.count,ya,tn));const r=this.morphTexture.source.data.data;let a=0;for(let o=0;o<n.length;o++)a+=n[o];const l=this.geometry.morphTargetsRelative?1:1-a,h=s*e;return r[h]=l,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qn=new Zi,_h=new qe(.5,.5),xs=new Y;class qi{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){const s=this.planes,r=e.elements,a=r[0],l=r[1],h=r[2],o=r[3],d=r[4],u=r[5],c=r[6],m=r[7],g=r[8],v=r[9],p=r[10],f=r[11],S=r[12],T=r[13],E=r[14],C=r[15];if(s[0].setComponents(o-a,m-d,f-g,C-S).normalize(),s[1].setComponents(o+a,m+d,f+g,C+S).normalize(),s[2].setComponents(o+l,m+u,f+v,C+T).normalize(),s[3].setComponents(o-l,m-u,f-v,C-T).normalize(),n)s[4].setComponents(h,c,p,E).normalize(),s[5].setComponents(o-h,m-c,f-p,C-E).normalize();else if(s[4].setComponents(o-h,m-c,f-p,C-E).normalize(),t===nn)s[5].setComponents(o+h,m+c,f+p,C+E).normalize();else if(t===Xi)s[5].setComponents(h,c,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);const t=_h.distanceTo(e.center);return Qn.radius=.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(xs.x=s.normal.x>0?e.max.x:e.min.x,xs.y=s.normal.y>0?e.max.y:e.min.y,xs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vo=new it;class Ca{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];vo.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(vo,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Ca().copy(this)}}class Pl extends It{constructor(e=[],t=Ei,n,s,r,a,l,h,o,d){super(e,t,n,s,r,a,l,h,o,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ll extends It{constructor(e,t,n,s,r,a,l,h,o){super(e,t,n,s,r,a,l,h,o),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ti extends It{constructor(e,t,n=fn,s,r,a,l=ut,h=ut,o,d=Hn,u=1){if(d!==Hn&&d!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:t,depth:u};super(c,s,r,a,l,h,d,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Il extends Ti{constructor(e,t=fn,n=Ei,s,r,a=ut,l=ut,h,o=Hn){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,l,h,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Dl extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xn extends si{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const h=[],o=[],d=[],u=[];let c=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Tn(o,3)),this.setAttribute("normal",new Tn(d,3)),this.setAttribute("uv",new Tn(u,2));function g(v,p,f,S,T,E,C,A,_,y,k){const U=E/_,O=C/y,X=E/2,$=C/2,D=A/2,K=_+1,I=y+1;let w=0,z=0;const N=new Y;for(let B=0;B<I;B++){const G=B*O-$;for(let fe=0;fe<K;fe++){const Ae=fe*U-X;N[v]=Ae*S,N[p]=G*T,N[f]=D,o.push(N.x,N.y,N.z),N[v]=0,N[p]=0,N[f]=A>0?1:-1,d.push(N.x,N.y,N.z),u.push(fe/_),u.push(1-B/y),w+=1}}for(let B=0;B<y;B++)for(let G=0;G<_;G++){const fe=c+G+K*B,Ae=c+G+K*(B+1),J=c+(G+1)+K*(B+1),pe=c+(G+1)+K*B;h.push(fe,Ae,pe),h.push(Ae,J,pe),z+=6}l.addGroup(m,z,k),m+=z,c+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Gs extends si{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,l=Math.floor(n),h=Math.floor(s),o=l+1,d=h+1,u=e/l,c=t/h,m=[],g=[],v=[],p=[];for(let f=0;f<d;f++){const S=f*c-a;for(let T=0;T<o;T++){const E=T*u-r;g.push(E,-S,0),v.push(0,0,1),p.push(T/l),p.push(1-f/h)}}for(let f=0;f<h;f++)for(let S=0;S<l;S++){const T=S+o*f,E=S+o*(f+1),C=S+1+o*(f+1),A=S+1+o*f;m.push(T,E,A),m.push(E,C,A)}this.setIndex(m),this.setAttribute("position",new Tn(g,3)),this.setAttribute("normal",new Tn(v,3)),this.setAttribute("uv",new Tn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ai(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Mo(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Mo(s[0])){const r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Nt(i){const e={};for(let t=0;t<i.length;t++){const n=Ai(i[t]);for(const s in n)e[s]=n[s]}return e}function Mo(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}const vh={clone:Ai,merge:Nt};var Mh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mh,this.fragmentShader=Sh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=xh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class yh extends ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Hs extends $i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Eh extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ic,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bh extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ul extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Fl extends Ul{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const vr=new it,So=new Y,yo=new Y;class Th{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Gt,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;So.setFromMatrixPosition(e.matrixWorld),t.position.copy(So),yo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vr,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===Xi||e.reversedDepth?t.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(vr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const vs=new Y,Ms=new wi,an=new Y;class Ol extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vs,Ms,an),an.x===1&&an.y===1&&an.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vs,Ms,an.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vs,Ms,an),an.x===1&&an.y===1&&an.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vs,Ms,an.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const In=new Y,Eo=new qe,bo=new qe;class Kt extends Ol{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(In.x,In.y).multiplyScalar(-e/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-e/In.z)}getViewSize(e,t){return this.getViewBounds(e,Eo,bo),t.subVectors(bo,Eo)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const h=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/o,s*=a.width/h,n*=a.height/o}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Bl extends Ol{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,l=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const o=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=d*this.view.offsetY,h=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ah extends Th{constructor(){super(new Bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kl extends Ul{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const gi=-90,_i=1;class da extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Kt(gi,_i,e,t);s.layers=this.layers,this.add(s);const r=new Kt(gi,_i,e,t);r.layers=this.layers,this.add(r);const a=new Kt(gi,_i,e,t);a.layers=this.layers,this.add(a);const l=new Kt(gi,_i,e,t);l.layers=this.layers,this.add(l);const h=new Kt(gi,_i,e,t);h.layers=this.layers,this.add(h);const o=new Kt(gi,_i,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,h]=t;for(const o of t)this.remove(o);if(e===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Xi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,h,o,d]=this.children,u=e.getRenderTarget(),c=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,c,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class wh extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const To=new it;class Rh{constructor(e,t,n=0,s=1/0){this.ray=new Rl(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return To.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(To),this}intersectObject(e,t=!0,n=[]){return fa(e,this,n,t),n.sort(Ao),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fa(e[s],this,n,t);return n.sort(Ao),n}}function Ao(i,e){return i.distance-e.distance}function fa(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,l=r.length;a<l;a++)fa(r[a],e,t,!0)}}function wo(i,e,t,n){const s=Ch(n);switch(t){case _l:return i*e;case ya:return i*e/s.components*s.byteLength;case Ea:return i*e/s.components*s.byteLength;case ei:return i*e*2/s.components*s.byteLength;case ba:return i*e*2/s.components*s.byteLength;case xl:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case Ts:case As:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ws:case Rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ur:case Or:return Math.max(i,16)*Math.max(e,8)/4;case Nr:case Fr:return Math.max(i,8)*Math.max(e,8)/2;case Br:case kr:case Gr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zr:case Ls:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $r:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ea:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ta:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case na:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ia:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sa:case ra:case aa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oa:case la:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Is:case ca:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ch(i){switch(i){case Gt:case fl:return{byteLength:1,components:1};case Wi:case pl:case pn:return{byteLength:2,components:1};case Ma:case Sa:return{byteLength:2,components:4};case fn:case va:case tn:return{byteLength:4,components:1};case ml:case gl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_a}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_a);function zl(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ph(i){const e=new WeakMap;function t(l,h){const o=l.array,d=l.usage,u=o.byteLength,c=i.createBuffer();i.bindBuffer(h,c),i.bufferData(h,o,d),l.onUploadCallback();let m;if(o instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)m=i.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)m=i.SHORT;else if(o instanceof Uint32Array)m=i.UNSIGNED_INT;else if(o instanceof Int32Array)m=i.INT;else if(o instanceof Int8Array)m=i.BYTE;else if(o instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:c,type:m,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,o){const d=h.array,u=h.updateRanges;if(i.bindBuffer(o,l),u.length===0)i.bufferSubData(o,0,d);else{u.sort((m,g)=>m.start-g.start);let c=0;for(let m=1;m<u.length;m++){const g=u[c],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++c,u[c]=v)}u.length=c+1;for(let m=0,g=u.length;m<g;m++){const v=u[m];i.bufferSubData(o,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const o=e.get(l);if(o===void 0)e.set(l,t(l,h));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,l,h),o.version=l.version}}return{get:s,remove:r,update:a}}var Lh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ih=`#ifdef USE_ALPHAHASH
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
#endif`,Dh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Oh=`#ifdef USE_AOMAP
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
#endif`,Bh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kh=`#ifdef USE_BATCHING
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
#endif`,zh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wh=`#ifdef USE_IRIDESCENCE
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
#endif`,Xh=`#ifdef USE_BUMPMAP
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
#endif`,qh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$h=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eu=`#define PI 3.141592653589793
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
} // validated`,tu=`vec3 transformedNormal = objectNormal;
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
#endif`,nu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,su=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ru=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,au="gl_FragColor = linearToOutputTexel( gl_FragColor );",ou=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lu=`#ifdef USE_ENVMAP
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
#endif`,cu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hu=`#ifdef USE_ENVMAP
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
#endif`,uu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,du=`#ifdef USE_ENVMAP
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
#endif`,fu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_u=`#ifdef USE_GRADIENTMAP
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
}`,xu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Su=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yu=`#ifdef USE_ENVMAP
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
#endif`,Eu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wu=`PhysicalMaterial material;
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
#endif`,Ru=`uniform sampler2D dfgLUT;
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
}`,Cu=`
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
#endif`,Pu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Du=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ou=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ku=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zu=`#if defined( USE_POINTS_UV )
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
#endif`,Gu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wu=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qu=`#ifdef USE_MORPHTARGETS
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
#endif`,Yu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ku=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$u=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ju=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ju=`#ifdef USE_NORMALMAP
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
#endif`,ed=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,td=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,id=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ad=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,od=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ld=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ud=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,md=`float getShadowMask() {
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
}`,gd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_d=`#ifdef USE_SKINNING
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
#endif`,xd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vd=`#ifdef USE_SKINNING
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
#endif`,Md=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ed=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bd=`#ifdef USE_TRANSMISSION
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
#endif`,Td=`#ifdef USE_TRANSMISSION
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
#endif`,Ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ld=`uniform sampler2D t2D;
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
}`,Id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dd=`uniform float backgroundBlurriness;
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
}`,Nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ud=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fd=`#include <common>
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
}`,Od=`#if DEPTH_PACKING == 3200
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
}`,Bd=`#define DISTANCE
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
}`,kd=`#define DISTANCE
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
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hd=`uniform float scale;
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
}`,Vd=`uniform vec3 diffuse;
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
}`,Wd=`#include <common>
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
}`,Xd=`uniform vec3 diffuse;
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
}`,qd=`#define LAMBERT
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
}`,Yd=`#define LAMBERT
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
}`,Kd=`#define MATCAP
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
}`,Zd=`#define MATCAP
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
}`,$d=`#define NORMAL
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
}`,Jd=`#define NORMAL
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
}`,Qd=`#define PHONG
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
}`,jd=`#define PHONG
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
}`,ef=`#define STANDARD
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
}`,tf=`#define STANDARD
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
}`,nf=`#define TOON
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
}`,sf=`#define TOON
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
}`,rf=`uniform float size;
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
}`,af=`uniform vec3 diffuse;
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
}`,of=`#include <common>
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
}`,lf=`uniform vec3 color;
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
}`,cf=`uniform float rotation;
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
}`,hf=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Lh,alphahash_pars_fragment:Ih,alphamap_fragment:Dh,alphamap_pars_fragment:Nh,alphatest_fragment:Uh,alphatest_pars_fragment:Fh,aomap_fragment:Oh,aomap_pars_fragment:Bh,batching_pars_vertex:kh,batching_vertex:zh,begin_vertex:Gh,beginnormal_vertex:Hh,bsdfs:Vh,iridescence_fragment:Wh,bumpmap_pars_fragment:Xh,clipping_planes_fragment:qh,clipping_planes_pars_fragment:Yh,clipping_planes_pars_vertex:Kh,clipping_planes_vertex:Zh,color_fragment:$h,color_pars_fragment:Jh,color_pars_vertex:Qh,color_vertex:jh,common:eu,defaultnormal_vertex:tu,displacementmap_pars_vertex:nu,displacementmap_vertex:iu,emissivemap_fragment:su,emissivemap_pars_fragment:ru,colorspace_fragment:au,colorspace_pars_fragment:ou,envmap_fragment:lu,envmap_common_pars_fragment:cu,envmap_pars_fragment:hu,envmap_pars_vertex:uu,envmap_physical_pars_fragment:yu,envmap_vertex:du,fog_vertex:fu,fog_pars_vertex:pu,fog_fragment:mu,fog_pars_fragment:gu,gradientmap_pars_fragment:_u,lightmap_pars_fragment:xu,lights_lambert_fragment:vu,lights_lambert_pars_fragment:Mu,lights_pars_begin:Su,lights_toon_fragment:Eu,lights_toon_pars_fragment:bu,lights_phong_fragment:Tu,lights_phong_pars_fragment:Au,lights_physical_fragment:wu,lights_physical_pars_fragment:Ru,lights_fragment_begin:Cu,lights_fragment_maps:Pu,lights_fragment_end:Lu,lightprobes_pars_fragment:Iu,logdepthbuf_fragment:Du,logdepthbuf_pars_fragment:Nu,logdepthbuf_pars_vertex:Uu,logdepthbuf_vertex:Fu,map_fragment:Ou,map_pars_fragment:Bu,map_particle_fragment:ku,map_particle_pars_fragment:zu,metalnessmap_fragment:Gu,metalnessmap_pars_fragment:Hu,morphinstance_vertex:Vu,morphcolor_vertex:Wu,morphnormal_vertex:Xu,morphtarget_pars_vertex:qu,morphtarget_vertex:Yu,normal_fragment_begin:Ku,normal_fragment_maps:Zu,normal_pars_fragment:$u,normal_pars_vertex:Ju,normal_vertex:Qu,normalmap_pars_fragment:ju,clearcoat_normal_fragment_begin:ed,clearcoat_normal_fragment_maps:td,clearcoat_pars_fragment:nd,iridescence_pars_fragment:id,opaque_fragment:sd,packing:rd,premultiplied_alpha_fragment:ad,project_vertex:od,dithering_fragment:ld,dithering_pars_fragment:cd,roughnessmap_fragment:hd,roughnessmap_pars_fragment:ud,shadowmap_pars_fragment:dd,shadowmap_pars_vertex:fd,shadowmap_vertex:pd,shadowmask_pars_fragment:md,skinbase_vertex:gd,skinning_pars_vertex:_d,skinning_vertex:xd,skinnormal_vertex:vd,specularmap_fragment:Md,specularmap_pars_fragment:Sd,tonemapping_fragment:yd,tonemapping_pars_fragment:Ed,transmission_fragment:bd,transmission_pars_fragment:Td,uv_pars_fragment:Ad,uv_pars_vertex:wd,uv_vertex:Rd,worldpos_vertex:Cd,background_vert:Pd,background_frag:Ld,backgroundCube_vert:Id,backgroundCube_frag:Dd,cube_vert:Nd,cube_frag:Ud,depth_vert:Fd,depth_frag:Od,distance_vert:Bd,distance_frag:kd,equirect_vert:zd,equirect_frag:Gd,linedashed_vert:Hd,linedashed_frag:Vd,meshbasic_vert:Wd,meshbasic_frag:Xd,meshlambert_vert:qd,meshlambert_frag:Yd,meshmatcap_vert:Kd,meshmatcap_frag:Zd,meshnormal_vert:$d,meshnormal_frag:Jd,meshphong_vert:Qd,meshphong_frag:jd,meshphysical_vert:ef,meshphysical_frag:tf,meshtoon_vert:nf,meshtoon_frag:sf,points_vert:rf,points_frag:af,shadow_vert:of,shadow_frag:lf,sprite_vert:cf,sprite_frag:hf},_e={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},ln={basic:{uniforms:Nt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Nt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Nt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Nt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Nt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ze(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Nt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Nt([_e.points,_e.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Nt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Nt([_e.common,_e.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Nt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Nt([_e.sprite,_e.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Nt([_e.common,_e.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Nt([_e.lights,_e.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};ln.physical={uniforms:Nt([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Ss={r:0,b:0,g:0},uf=new it,Gl=new Ne;Gl.set(-1,0,0,0,1,0,0,0,1);function df(i,e,t,n,s,r){const a=new ze(0);let l=s===!0?0:1,h,o,d=null,u=0,c=null;function m(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){const E=S.backgroundBlurriness>0;T=e.get(T,E)}return T}function g(S){let T=!1;const E=m(S);E===null?p(a,l):E&&E.isColor&&(p(E,1),T=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,T){const E=m(T);E&&E.isCubeTexture?(o===void 0&&(o=new sn(new Xn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Ai(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(C,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=E,o.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(uf.makeRotationFromEuler(T.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Gl),o.material.toneMapped=We.getTransfer(E.colorSpace)!==et,(d!==E||u!==E.version||c!==i.toneMapping)&&(o.material.needsUpdate=!0,d=E,u=E.version,c=i.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new sn(new Gs(2,2),new ti({name:"BackgroundMaterial",uniforms:Ai(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=We.getTransfer(E.colorSpace)!==et,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,c=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function p(S,T){S.getRGB(Ss,Nl(i)),t.buffers.color.setClear(Ss.r,Ss.g,Ss.b,T,r)}function f(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),l=T,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:g,addToRenderList:v,dispose:f}}function ff(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null);let r=s,a=!1;function l(O,X,$,D,K){let I=!1;const w=u(O,D,$,X);r!==w&&(r=w,o(r.object)),I=m(O,D,$,K),I&&g(O,D,$,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,E(O,X,$,D),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function h(){return i.createVertexArray()}function o(O){return i.bindVertexArray(O)}function d(O){return i.deleteVertexArray(O)}function u(O,X,$,D){const K=D.wireframe===!0;let I=n[X.id];I===void 0&&(I={},n[X.id]=I);const w=O.isInstancedMesh===!0?O.id:0;let z=I[w];z===void 0&&(z={},I[w]=z);let N=z[$.id];N===void 0&&(N={},z[$.id]=N);let B=N[K];return B===void 0&&(B=c(h()),N[K]=B),B}function c(O){const X=[],$=[],D=[];for(let K=0;K<t;K++)X[K]=0,$[K]=0,D[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:$,attributeDivisors:D,object:O,attributes:{},index:null}}function m(O,X,$,D){const K=r.attributes,I=X.attributes;let w=0;const z=$.getAttributes();for(const N in z)if(z[N].location>=0){const G=K[N];let fe=I[N];if(fe===void 0&&(N==="instanceMatrix"&&O.instanceMatrix&&(fe=O.instanceMatrix),N==="instanceColor"&&O.instanceColor&&(fe=O.instanceColor)),G===void 0||G.attribute!==fe||fe&&G.data!==fe.data)return!0;w++}return r.attributesNum!==w||r.index!==D}function g(O,X,$,D){const K={},I=X.attributes;let w=0;const z=$.getAttributes();for(const N in z)if(z[N].location>=0){let G=I[N];G===void 0&&(N==="instanceMatrix"&&O.instanceMatrix&&(G=O.instanceMatrix),N==="instanceColor"&&O.instanceColor&&(G=O.instanceColor));const fe={};fe.attribute=G,G&&G.data&&(fe.data=G.data),K[N]=fe,w++}r.attributes=K,r.attributesNum=w,r.index=D}function v(){const O=r.newAttributes;for(let X=0,$=O.length;X<$;X++)O[X]=0}function p(O){f(O,0)}function f(O,X){const $=r.newAttributes,D=r.enabledAttributes,K=r.attributeDivisors;$[O]=1,D[O]===0&&(i.enableVertexAttribArray(O),D[O]=1),K[O]!==X&&(i.vertexAttribDivisor(O,X),K[O]=X)}function S(){const O=r.newAttributes,X=r.enabledAttributes;for(let $=0,D=X.length;$<D;$++)X[$]!==O[$]&&(i.disableVertexAttribArray($),X[$]=0)}function T(O,X,$,D,K,I,w){w===!0?i.vertexAttribIPointer(O,X,$,K,I):i.vertexAttribPointer(O,X,$,D,K,I)}function E(O,X,$,D){v();const K=D.attributes,I=$.getAttributes(),w=X.defaultAttributeValues;for(const z in I){const N=I[z];if(N.location>=0){let B=K[z];if(B===void 0&&(z==="instanceMatrix"&&O.instanceMatrix&&(B=O.instanceMatrix),z==="instanceColor"&&O.instanceColor&&(B=O.instanceColor)),B!==void 0){const G=B.normalized,fe=B.itemSize,Ae=e.get(B);if(Ae===void 0)continue;const J=Ae.buffer,pe=Ae.type,Me=Ae.bytesPerElement,Re=pe===i.INT||pe===i.UNSIGNED_INT||B.gpuType===va;if(B.isInterleavedBufferAttribute){const xe=B.data,Fe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,dt=B.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Pe=0;Pe<N.locationSize;Pe++)f(N.location+Pe,xe.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Pe=0;Pe<N.locationSize;Pe++)p(N.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Pe=0;Pe<N.locationSize;Pe++)T(N.location+Pe,fe/N.locationSize,pe,G,Fe*Me,(dt+fe/N.locationSize*Pe)*Me,Re)}else{if(B.isInstancedBufferAttribute){for(let xe=0;xe<N.locationSize;xe++)f(N.location+xe,B.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let xe=0;xe<N.locationSize;xe++)p(N.location+xe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let xe=0;xe<N.locationSize;xe++)T(N.location+xe,fe/N.locationSize,pe,G,fe*Me,fe/N.locationSize*xe*Me,Re)}}else if(w!==void 0){const G=w[z];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(N.location,G);break;case 3:i.vertexAttrib3fv(N.location,G);break;case 4:i.vertexAttrib4fv(N.location,G);break;default:i.vertexAttrib1fv(N.location,G)}}}}S()}function C(){k();for(const O in n){const X=n[O];for(const $ in X){const D=X[$];for(const K in D){const I=D[K];for(const w in I)d(I[w].object),delete I[w];delete D[K]}}delete n[O]}}function A(O){if(n[O.id]===void 0)return;const X=n[O.id];for(const $ in X){const D=X[$];for(const K in D){const I=D[K];for(const w in I)d(I[w].object),delete I[w];delete D[K]}}delete n[O.id]}function _(O){for(const X in n){const $=n[X];for(const D in $){const K=$[D];if(K[O.id]===void 0)continue;const I=K[O.id];for(const w in I)d(I[w].object),delete I[w];delete K[O.id]}}}function y(O){for(const X in n){const $=n[X],D=O.isInstancedMesh===!0?O.id:0,K=$[D];if(K!==void 0){for(const I in K){const w=K[I];for(const z in w)d(w[z].object),delete w[z];delete K[I]}delete $[D],Object.keys($).length===0&&delete n[X]}}}function k(){U(),a=!0,r!==s&&(r=s,o(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:k,resetDefaultState:U,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:S}}function pf(i,e,t){let n;function s(h){n=h}function r(h,o){i.drawArrays(n,h,o),t.update(o,n,1)}function a(h,o,d){d!==0&&(i.drawArraysInstanced(n,h,o,d),t.update(o,n,d))}function l(h,o,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,o,0,d);let c=0;for(let m=0;m<d;m++)c+=o[m];t.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function mf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==cn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){const y=_===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Gt&&_!==tn&&!y&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp";const d=h(o);d!==o&&(Ie("WebGLRenderer:",o,"not supported, using",d,"instead."),o=d);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:E,maxSamples:C,samples:A}}function gf(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Nn,l=new Ne,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,c){const m=u.length!==0||c||n!==0||s;return s=c,n=u.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,c){t=d(u,c,0)},this.setState=function(u,c,m){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?d(null):o();else{const S=r?0:n,T=S*4;let E=f.clippingState||null;h.value=E,E=d(g,c,T,m);for(let C=0;C!==T;++C)E[C]=t[C];f.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function o(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,c,m,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=h.value,g!==!0||p===null){const f=m+v*4,S=c.matrixWorldInverse;l.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let T=0,E=m;T!==v;++T,E+=4)a.copy(u[T]).applyMatrix4(S,l),a.normal.toArray(p,E),p[E+3]=a.constant}h.value=p,h.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}class Pa extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:vi});r.uniforms.tEquirect.value=t;const a=new sn(s,r),l=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Ft),new da(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Ro=256,_f=3,xf=20,Hl=256,Vl=16,vf=3,Mf=new Y,Sf=new ze;class Fs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new da(1,10,null),this._boxMesh=new sn(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:l=Mf}=r,h=this._renderer;this._setSize(a);const o=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const u=h.autoClear,c=h.autoClearColor,m=h.autoClearDepth,g=h.autoClearStencil,v=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,v===null&&(e.background=h.getClearColor(Sf));const p=new da(n,s,d);return p.position.copy(l),p.update(h,e),h.autoClear=u,h.autoClearColor=c,h.autoClearDepth=m,h.autoClearStencil=g,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Po(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ro,qc(e))}_fromTexture(e,t){e.mapping===Ei||e.mapping===Hi?this._setSize(e.image.length===0?Ro:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Co(e,!1,!1),n=Math.log2(e)-_f;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Co(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ei||e.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Po()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yf(),this._integrationMaterial=Ef());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Vl);for(let a=0;a<=n;a++){const l=Fs.lodToRoughness(a,n);if(a>n-vf)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{const h=l>0?Math.log2(t)+.5*Math.log2(6/(Hl*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bf());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Co(i,e,t){return new Pa(i,{minFilter:Bn,generateMipmaps:e,type:pn,colorSpace:Ds,depthBuffer:t})}function Ji(i,e,t){return new ti({name:i,uniforms:e,vertexShader:ke.cube_vert,fragmentShader:t,side:Ot,blending:vi,depthTest:!1,depthWrite:!1})}function yf(){return Ji("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hl}u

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
	`)}function Ef(){return Ji("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vl}},`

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
	`)}function bf(){return Ji("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xf}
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
	`)}function Po(){return Ji("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lo(){return Ji("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tf(i){let e=new WeakMap,t=new WeakMap,n=null;function s(c,m=!1){return c==null?null:m?a(c):r(c)}function r(c){if(c&&c.isTexture){const m=c.mapping;if(m===Ys||m===Ks)if(e.has(c)){const g=e.get(c).texture;return l(g,c.mapping)}else{const g=c.image;if(g&&g.height>0){const v=new Pa(g.height);return v.fromEquirectangularTexture(i,c),e.set(c,v),c.addEventListener("dispose",o),l(v.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){const m=c.mapping,g=m===Ys||m===Ks,v=m===Ei||m===Hi;if(g||v){let p=t.get(c);const f=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return n===null&&(n=new Fs(i)),p=g?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{const S=c.image;return g&&S&&S.height>0||v&&S&&h(S)?(n===null&&(n=new Fs(i)),p=g?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",d),p.texture):null}}}return c}function l(c,m){return m===Ys?c.mapping=Ei:m===Ks&&(c.mapping=Hi),c}function h(c){let m=0;const g=6;for(let v=0;v<g;v++)c[v]!==void 0&&m++;return m===g}function o(c){const m=c.target;m.removeEventListener("dispose",o);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(c){const m=c.target;m.removeEventListener("dispose",d);const g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Af(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Cs("WebGLRenderer: "+n+" extension not supported."),s}}}function wf(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){h(g.target)}function h(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);const v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function d(g){const v=g.attributes;for(const p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(g){const v=g.index,p=g.attributes.position;let f=0;if(p===void 0)return;const S=v!==null?v.array.length:p.array.length/3-1,T=p.count>=65535?wl:Al,E=new T(Math.ceil(S/3)*6,1),C=E.array;if(v!==null){const _=v.array;f=v.version;for(let y=0,k=0;y<S;y+=3){const U=_[y+0],O=_[y+1],X=_[y+2];C[k++]=U,C[k++]=O,C[k++]=O,C[k++]=X,C[k++]=X,C[k++]=U}}else{f=p.version;for(let _=0,y=0;_<S;_+=3){const k=_+0,U=_+1,O=_+2;C[y++]=k,C[y++]=U,C[y++]=U,C[y++]=O,C[y++]=O,C[y++]=k}}E.version=f;const A=r.get(g);A&&e.remove(A),r.set(g,E)}function c(g){const v=r.get(g);if(v){const p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function m(){for(const g in s){const v=s[g].deref();v!==void 0&&h(v)}}return{get:o,update:d,getWireframeAttribute:c,dispose:m}}function Rf(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function h(u,c){i.drawElements(n,c,r,u*a),t.update(c,n,1)}function o(u,c,m){m!==0&&(i.drawElementsInstanced(n,c,r,u*a,m),t.update(c,n,m))}function d(u,c,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,u,0,m);let v=0;for(let p=0;p<m;p++)v+=c[p];t.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=o,this.renderMultiDraw=d}function Cf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Pf(i,e,t){const n=new WeakMap,s=new ct;function r(a,l,h){const o=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=d!==void 0?d.length:0;let c=n.get(l);if(c===void 0||c.count!==u){let U=function(){y.dispose(),n.delete(l),l.removeEventListener("dispose",U)};var m=U;c!==void 0&&c.texture.dispose();const g=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,p=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],S=l.morphAttributes.normal||[],T=l.morphAttributes.color||[];let E=0;g===!0&&(E=1),v===!0&&(E=2),p===!0&&(E=3);let C=l.attributes.position.count*E,A=1;C>e.maxTextureSize&&(A=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const _=new Float32Array(C*A*4*u),y=new El(_,C,A,u);y.type=tn,y.needsUpdate=!0;const k=E*4;for(let O=0;O<u;O++){const X=f[O],$=S[O],D=T[O],K=C*A*4*O;for(let I=0;I<X.count;I++){const w=I*k;g===!0&&(s.fromBufferAttribute(X,I),_[K+w+0]=s.x,_[K+w+1]=s.y,_[K+w+2]=s.z,_[K+w+3]=0),v===!0&&(s.fromBufferAttribute($,I),_[K+w+4]=s.x,_[K+w+5]=s.y,_[K+w+6]=s.z,_[K+w+7]=0),p===!0&&(s.fromBufferAttribute(D,I),_[K+w+8]=s.x,_[K+w+9]=s.y,_[K+w+10]=s.z,_[K+w+11]=D.itemSize===4?s.w:1)}}c={count:u,texture:y,size:new qe(C,A)},n.set(l,c),l.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<o.length;p++)g+=o[p];const v=l.morphTargetsRelative?1:1-g;h.getUniforms().setValue(i,"morphTargetBaseInfluence",v),h.getUniforms().setValue(i,"morphTargetInfluences",o)}h.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function Lf(i,e,t,n,s){let r=new WeakMap;function a(o){const d=s.render.frame,u=o.geometry,c=e.get(o,u);if(r.get(c)!==d&&(e.update(c),r.set(c,d)),o.isInstancedMesh&&(o.hasEventListener("dispose",h)===!1&&o.addEventListener("dispose",h),r.get(o)!==d&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,d))),o.isSkinnedMesh){const m=o.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return c}function l(){r=new WeakMap}function h(o){const d=o.target;d.removeEventListener("dispose",h),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:l}}const If={[rl]:"LINEAR_TONE_MAPPING",[al]:"REINHARD_TONE_MAPPING",[ol]:"CINEON_TONE_MAPPING",[ll]:"ACES_FILMIC_TONE_MAPPING",[hl]:"AGX_TONE_MAPPING",[ul]:"NEUTRAL_TONE_MAPPING",[cl]:"CUSTOM_TONE_MAPPING"};function Df(i,e,t,n,s,r){const a=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,h=null,o=null;const d=new si;d.setAttribute("position",new Tn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Tn([0,2,0,0,2,0],2));const u=new yh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new sn(d,u),m=new Bl(-1,1,1,-1,0,1);let g=null,v=null,p=!1,f,S=null,T=[],E=!1;this.setSize=function(C,A){a.setSize(C,A),l!==null&&l.setSize(C,A),h!==null&&h.setSize(C,A);for(let _=0;_<T.length;_++){const y=T[_];y.setSize&&y.setSize(C,A)}},this.setEffects=function(C){T=C,E=T.length>0&&T[0].isRenderPass===!0;const A=a.width,_=a.height;T.length>0&&l===null&&(l=new dn(A,_,{type:pn,depthBuffer:!1,stencilBuffer:!1}),h=new dn(A,_,{type:pn,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&T.some(k=>k.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&o===null&&(o=new Ti(A,_),r===!0&&(o.format=kn,o.type=bi)),a.dispose(),a.depthTexture=y?o:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let k=0;k<T.length;k++){const U=T[k];U.setSize&&U.setSize(A,_),y&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(o)}},this.begin=function(C,A){if(p||C.toneMapping===En&&T.length===0)return!1;if(S=A,A!==null){const _=A.width,y=A.height;(a.width!==_||a.height!==y)&&this.setSize(_,y)}return E===!1&&C.setRenderTarget(a),f=C.toneMapping,C.toneMapping=En,!0},this.hasRenderPass=function(){return E},this.end=function(C,A){C.toneMapping=f,p=!0;let _=a,y=l;for(let k=0;k<T.length;k++){const U=T[k];U.enabled!==!1&&(U.render(C,y,_,A),U.needsSwap!==!1&&(_=y,y=y===l?h:l))}if(g!==C.outputColorSpace||v!==C.toneMapping){g=C.outputColorSpace,v=C.toneMapping,u.defines={},We.getTransfer(g)===et&&(u.defines.SRGB_TRANSFER="");const k=If[v];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,C.setRenderTarget(S),C.render(c,m),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),d.dispose(),u.dispose()}}const Wl=new It,Xl=new Ti(1,1),ql=new Il(1),Yl=new El,Kl=new eh,Zl=new Pl,Io=[],Do=[],No=new Float32Array(16),Uo=new Float32Array(9),Fo=new Float32Array(4);function Ri(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Io[s];if(r===void 0&&(r=new Float32Array(s),Io[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Vs(i,e){let t=Do[e];t===void 0&&(t=new Int32Array(e),Do[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Uf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function Ff(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function Of(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function Bf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;Fo.set(n),i.uniformMatrix2fv(this.addr,!1,Fo),xt(t,n)}}function kf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;Uo.set(n),i.uniformMatrix3fv(this.addr,!1,Uo),xt(t,n)}}function zf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;No.set(n),i.uniformMatrix4fv(this.addr,!1,No),xt(t,n)}}function Gf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function Vf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function Wf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function Xf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function Yf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function Kf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function Ws(i){return i.version===0&&(i.compareFunction=Sl,i.needsUpdate=!0),i}function Zf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ws(Xl):r=Wl,t.setTexture2D(e||r,s)}function $f(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kl,s)}function Jf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ws(ql):r=Zl,t.setTextureCube(e||r,s)}function Qf(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yl,s)}function jf(i){switch(i){case 5126:return Nf;case 35664:return Uf;case 35665:return Ff;case 35666:return Of;case 35674:return Bf;case 35675:return kf;case 35676:return zf;case 5124:case 35670:return Gf;case 35667:case 35671:return Hf;case 35668:case 35672:return Vf;case 35669:case 35673:return Wf;case 5125:return Xf;case 36294:return qf;case 36295:return Yf;case 36296:return Kf;case 35678:case 36198:case 36298:case 36306:case 35682:return Zf;case 35679:case 36299:case 36307:return $f;case 35680:case 36300:case 36308:case 36293:return Jf;case 36289:case 36303:case 36311:case 36292:return Qf}}function ep(i,e){i.uniform1fv(this.addr,e)}function tp(i,e){const t=Ri(e,this.size,2);i.uniform2fv(this.addr,t)}function np(i,e){const t=Ri(e,this.size,3);i.uniform3fv(this.addr,t)}function ip(i,e){const t=Ri(e,this.size,4);i.uniform4fv(this.addr,t)}function sp(i,e){const t=Ri(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rp(i,e){const t=Ri(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ap(i,e){const t=Ri(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function op(i,e){i.uniform1iv(this.addr,e)}function lp(i,e){i.uniform2iv(this.addr,e)}function cp(i,e){i.uniform3iv(this.addr,e)}function hp(i,e){i.uniform4iv(this.addr,e)}function up(i,e){i.uniform1uiv(this.addr,e)}function dp(i,e){i.uniform2uiv(this.addr,e)}function fp(i,e){i.uniform3uiv(this.addr,e)}function pp(i,e){i.uniform4uiv(this.addr,e)}function mp(i,e,t){const n=this.cache,s=e.length,r=Vs(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ws(Xl):a=Wl;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function gp(i,e,t){const n=this.cache,s=e.length,r=Vs(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Kl,r[a])}function _p(i,e,t){const n=this.cache,s=e.length,r=Vs(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ws(ql):a=Zl;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function xp(i,e,t){const n=this.cache,s=e.length,r=Vs(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Yl,r[a])}function vp(i){switch(i){case 5126:return ep;case 35664:return tp;case 35665:return np;case 35666:return ip;case 35674:return sp;case 35675:return rp;case 35676:return ap;case 5124:case 35670:return op;case 35667:case 35671:return lp;case 35668:case 35672:return cp;case 35669:case 35673:return hp;case 5125:return up;case 36294:return dp;case 36295:return fp;case 36296:return pp;case 35678:case 36198:case 36298:case 36306:case 35682:return mp;case 35679:case 36299:case 36307:return gp;case 35680:case 36300:case 36308:case 36293:return _p;case 36289:case 36303:case 36311:case 36292:return xp}}class Mp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jf(t.type)}}class Sp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vp(t.type)}}class yp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(e,t[l.id],n)}}}const Mr=/(\w+)(\])?(\[|\.)?/g;function Oo(i,e){i.seq.push(e),i.map[e.id]=e}function Ep(i,e,t){const n=i.name,s=n.length;for(Mr.lastIndex=0;;){const r=Mr.exec(n),a=Mr.lastIndex;let l=r[1];const h=r[2]==="]",o=r[3];if(h&&(l=l|0),o===void 0||o==="["&&a+2===s){Oo(t,o===void 0?new Mp(l,i,e):new Sp(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new yp(l),Oo(t,u)),t=u}}}class Ps{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const l=e.getActiveUniform(t,a),h=e.getUniformLocation(t,l.name);Ep(l,h,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const l=t[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Bo(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const bp=37297;let Tp=0;function Ap(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}const ko=new Ne;function wp(i){We._getMatrix(ko,We.workingColorSpace,i);const e=`mat3( ${ko.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case Ns:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zo(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ap(i.getShaderSource(e),l)}else return r}function Rp(i,e){const t=wp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Cp={[rl]:"Linear",[al]:"Reinhard",[ol]:"Cineon",[ll]:"ACESFilmic",[hl]:"AgX",[ul]:"Neutral",[cl]:"Custom"};function Pp(i,e){const t=Cp[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ys=new Y;function Lp(){We.getLuminanceCoefficients(ys);const i=ys.x.toFixed(4),e=ys.y.toFixed(4),t=ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ip(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bi).join(`
`)}function Dp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Np(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Bi(i){return i!==""}function Go(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ho(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Up=/^[ \t]*#include +<([\w\d./]+)>/gm;function pa(i){return i.replace(Up,Fp)}function Fp(i,e){const t=ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pa(t)}const Op=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vo(i){return i.replace(Op,Bp)}function Bp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wo(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const kp={[bs]:"SHADOWMAP_TYPE_PCF",[Oi]:"SHADOWMAP_TYPE_VSM"};function zp(i){return kp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Gp={[Hi]:"ENVMAP_MODE_REFRACTION"};function Hp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Vp={[xa]:"ENVMAP_BLENDING_MULTIPLY",[Cc]:"ENVMAP_BLENDING_MIX",[Pc]:"ENVMAP_BLENDING_ADD"};function Wp(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vp[i.combine]||"ENVMAP_BLENDING_NONE"}function Xp(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,l=t.fragmentShader;const h=zp(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Hp(t),u=Wp(t),c=Ip(t),m=Dp(r),g=s.createProgram();let v,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Bi).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Bi).join(`
`),p.length>0&&(p+=`
`)):(v=[Wo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bi).join(`
`),p=[Wo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==En?"#define TONE_MAPPING":"",t.toneMapping!==En?ke.tonemapping_pars_fragment:"",t.toneMapping!==En?Pp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Rp("linearToOutputTexel",t.outputColorSpace),Lp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bi).join(`
`)),a=pa(a),a=Go(a,t),a=Ho(a,t),l=pa(l),l=Go(l,t),l=Ho(l,t),a=Vo(a),l=Vo(l),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Qa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=f+v+a,T=f+p+l,E=Bo(s,s.VERTEX_SHADER,S),C=Bo(s,s.FRAGMENT_SHADER,T);s.attachShader(g,E),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(U){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(E)||"",$=s.getShaderInfoLog(C)||"",D=O.trim(),K=X.trim(),I=$.trim();let w=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(w=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,C);else{const N=zo(s,E,"vertex"),B=zo(s,C,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+D+`
`+N+`
`+B)}else D!==""?Ie("WebGLProgram: Program Info Log:",D):(K===""||I==="")&&(z=!1);z&&(U.diagnostics={runnable:w,programLog:D,vertexShader:{log:K,prefix:v},fragmentShader:{log:I,prefix:p}})}s.deleteShader(E),s.deleteShader(C),_=new Ps(s,g),y=Np(s,g)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(g,bp)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tp++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=C,this}let qp=0;class Yp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Kp(e),t.set(e,n)),n}}class Kp{constructor(e){this.id=qp++,this.code=e,this.usedTimes=0}}function Zp(i){return i===ei||i===Ls||i===Is}function $p(i,e,t,n,s,r){const a=new Ra,l=new Yp,h=new Set,o=[],d=new Map,u=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return h.add(_),_===0?"uv":`uv${_}`}function g(_,y,k,U,O,X){const $=U.fog,D=O.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,w=e.get(_.envMap||K,I),z=c[_.type];let N=n.precision;_.precision!==null&&(N=n.getMaxPrecision(_.precision),N!==_.precision&&Ie("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));const B=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,G=B!==void 0?B.length:0;let fe=0;D.morphAttributes.position!==void 0&&(fe=1),D.morphAttributes.normal!==void 0&&(fe=2),D.morphAttributes.color!==void 0&&(fe=3);let Ae,J,pe,Me;if(z){const ge=ln[z];Ae=ge.vertexShader,J=ge.fragmentShader}else{Ae=_.vertexShader,J=_.fragmentShader;const ge=l.getVertexShaderStage(_),je=l.getFragmentShaderStage(_);l.update(_,ge,je),pe=ge.id,Me=je.id}const Re=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Fe=O.isInstancedMesh===!0,dt=O.isBatchedMesh===!0,Pe=!!_.map,Qe=!!_.matcap,tt=!!w,Ge=tt&&w.isPMREMTexture===!0,At=!!_.aoMap,mt=!!_.lightMap,Ut=!!_.bumpMap&&_.wireframe===!1,ot=!!_.normalMap,rn=!!_.displacementMap,vt=!!_.emissiveMap,Ht=!!_.metalnessMap,Vt=!!_.roughnessMap,Wt=_.anisotropy>0,F=_.clearcoat>0,Xt=_.diffuseRoughness>0,rt=_.dispersion>0,at=_.retroreflectivity>0,me=_.iridescence>0,gt=_.sheen>0,Ce=_.transmission>0,De=Wt&&!!_.anisotropyMap,b=F&&!!_.clearcoatMap,x=F&&!!_.clearcoatNormalMap,V=F&&!!_.clearcoatRoughnessMap,ie=Xt&&!!_.diffuseRoughnessMap,ne=me&&!!_.iridescenceMap,ae=me&&!!_.iridescenceThicknessMap,ue=gt&&!!_.sheenColorMap,Q=gt&&!!_.sheenRoughnessMap,j=!!_.specularMap,le=!!_.specularColorMap,R=!!_.specularIntensityMap,ee=Ce&&!!_.transmissionMap,Z=Ce&&!!_.thicknessMap,ce=!!_.gradientMap,re=!!_.alphaMap,oe=_.alphaTest>0,Te=!!_.alphaHash,Be=!!_.extensions;let se=En;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(se=i.toneMapping);const we=Ge?w.isCompressedCubeTexture?w.image[0].mipmaps:w.mipmaps:null,Oe={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:Ae,fragmentShader:J,defines:_.defines,customVertexShaderID:pe,customFragmentShaderID:Me,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:dt,batchingColor:dt&&O._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&O.instanceColor!==null,instancingMorph:Fe&&O.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pe,matcap:Qe,envMap:tt,envMapMode:tt&&w.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?we.length-1:null,envMapSize:Ge?we[0].width:null,aoMap:At,lightMap:mt,bumpMap:Ut,normalMap:ot,displacementMap:rn,emissiveMap:vt,normalMapObjectSpace:ot&&_.normalMapType===Dc,normalMapTangentSpace:ot&&_.normalMapType===ha,packedNormalMap:ot&&_.normalMapType===ha&&Zp(_.normalMap.format),metalnessMap:Ht,roughnessMap:Vt,anisotropy:Wt,anisotropyMap:De,clearcoat:F,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:V,diffuseRoughness:Xt,diffuseRoughnessMap:ie,dispersion:rt,retroreflection:at,iridescence:me,iridescenceMap:ne,iridescenceThicknessMap:ae,sheen:gt,sheenColorMap:ue,sheenRoughnessMap:Q,specularMap:j,specularColorMap:le,specularIntensityMap:R,transmission:Ce,transmissionMap:ee,thicknessMap:Z,gradientMap:ce,opaque:_.transparent===!1&&_.blending===ki&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:oe,alphaHash:Te,combine:_.combine,mapUv:Pe&&m(_.map.channel),aoMapUv:At&&m(_.aoMap.channel),lightMapUv:mt&&m(_.lightMap.channel),bumpMapUv:Ut&&m(_.bumpMap.channel),normalMapUv:ot&&m(_.normalMap.channel),displacementMapUv:rn&&m(_.displacementMap.channel),emissiveMapUv:vt&&m(_.emissiveMap.channel),metalnessMapUv:Ht&&m(_.metalnessMap.channel),roughnessMapUv:Vt&&m(_.roughnessMap.channel),anisotropyMapUv:De&&m(_.anisotropyMap.channel),clearcoatMapUv:b&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(_.sheenRoughnessMap.channel),specularMapUv:j&&m(_.specularMap.channel),specularColorMapUv:le&&m(_.specularColorMap.channel),specularIntensityMapUv:R&&m(_.specularIntensityMap.channel),transmissionMapUv:ee&&m(_.transmissionMap.channel),thicknessMapUv:Z&&m(_.thicknessMap.channel),alphaMapUv:re&&m(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ot||Wt),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(Pe||re),fog:!!$,useFog:_.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&ot===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:fe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:X.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Pe&&_.map.isVideoTexture===!0&&We.getTransfer(_.map.colorSpace)===et,decodeVideoTextureEmissive:vt&&_.emissiveMap.isVideoTexture===!0&&We.getTransfer(_.emissiveMap.colorSpace)===et,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Sn,flipSided:_.side===Ot,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Be&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&_.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=h.has(1),Oe.vertexUv2s=h.has(2),Oe.vertexUv3s=h.has(3),h.clear(),Oe}function v(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const k in _.defines)y.push(k),y.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(p(y,_),f(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function p(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function f(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){const y=c[_.type];let k;if(y){const U=ln[y];k=vh.clone(U.uniforms)}else k=_.uniforms;return k}function T(_,y){let k=d.get(y);return k!==void 0?++k.usedTimes:(k=new Xp(i,y,_,s),o.push(k),d.set(y,k)),k}function E(_){if(--_.usedTimes===0){const y=o.indexOf(_);o[y]=o[o.length-1],o.pop(),d.delete(_.cacheKey),_.destroy()}}function C(_){l.remove(_)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:S,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:o,dispose:A}}function Jp(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xo(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qo(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(c){let m=0;return c.isInstancedMesh&&(m+=2),c.isSkinnedMesh&&(m+=1),m}function l(c,m,g,v,p,f){let S=i[e];return S===void 0?(S={id:c.id,object:c,geometry:m,material:g,materialVariant:a(c),groupOrder:v,renderOrder:c.renderOrder,z:p,group:f},i[e]=S):(S.id=c.id,S.object=c,S.geometry=m,S.material=g,S.materialVariant=a(c),S.groupOrder=v,S.renderOrder=c.renderOrder,S.z=p,S.group=f),e++,S}function h(c,m,g,v,p,f,S){S.reversedDepth===!0&&(p=-p);const T=l(c,m,g,v,p,f);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function o(c,m,g,v,p,f){const S=l(c,m,g,v,p,f);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function d(c,m){t.length>1&&t.sort(c||Qp),n.length>1&&n.sort(m||Xo),s.length>1&&s.sort(m||Xo)}function u(){for(let c=e,m=i.length;c<m;c++){const g=i[c];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:o,finish:u,sort:d}}function jp(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new qo,i.set(n,[a])):s>=r.length?(a=new qo,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function em(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new ze};break;case"SpotLight":t={position:new Y,direction:new Y,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function tm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let nm=0;function im(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sm(i){const e=new em,t=tm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new Y);const s=new Y,r=new it,a=new it;function l(o){let d=0,u=0,c=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let m=0,g=0,v=0,p=0,f=0,S=0,T=0,E=0,C=0,A=0,_=0,y=0,k=0,U=0;o.sort(im);for(let X=0,$=o.length;X<$;X++){const D=o[X],K=D.color,I=D.intensity,w=D.distance;let z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ei?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=K.r*I,u+=K.g*I,c+=K.b*I;else if(D.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(D.sh.coefficients[N],I);U++}else if(D.isSunLight){const N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const B=D.shadow,G=t.get(D);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=G,n.sunShadowMap[g]=z;const fe=B.getViewportCount();for(let Ae=0;Ae<fe;Ae++)n.sunShadowMatrix[v+Ae]=B.getMatrix(Ae),n.sunShadowCascade[v+Ae]=B._cascadeData[Ae];v+=fe,g++}n.sun[m]=N,m++}else if(D.isDirectionalLight){const N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const B=D.shadow,G=t.get(D);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=D.shadow.matrix,C++}n.directional[p]=N,p++}else if(D.isSpotLight){const N=e.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(K).multiplyScalar(I),N.distance=w,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,n.spot[S]=N;const B=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,B.updateMatrices(D),D.castShadow&&k++),n.spotLightMatrix[S]=B.matrix,D.castShadow){const G=t.get(D);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.spotShadow[S]=G,n.spotShadowMap[S]=z,_++}S++}else if(D.isRectAreaLight){const N=e.get(D);N.color.copy(K).multiplyScalar(I),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=N,T++}else if(D.isPointLight){const N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){const B=D.shadow,G=t.get(D);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,G.shadowCameraNear=B.camera.near,G.shadowCameraFar=B.camera.far,n.pointShadow[f]=G,n.pointShadowMap[f]=z,n.pointShadowMatrix[f]=D.shadow.matrix,A++}n.point[f]=N,f++}else if(D.isHemisphereLight){const N=e.get(D);N.skyColor.copy(D.color).multiplyScalar(I),N.groundColor.copy(D.groundColor).multiplyScalar(I),n.hemi[E]=N,E++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=c;const O=n.hash;(O.sunLength!==m||O.directionalLength!==p||O.pointLength!==f||O.spotLength!==S||O.rectAreaLength!==T||O.hemiLength!==E||O.numSunShadows!==g||O.numDirectionalShadows!==C||O.numPointShadows!==A||O.numSpotShadows!==_||O.numSpotMaps!==y||O.numLightProbes!==U)&&(n.sun.length=m,n.directional.length=p,n.spot.length=S,n.rectArea.length=T,n.point.length=f,n.hemi.length=E,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-k,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=U,O.sunLength=m,O.directionalLength=p,O.pointLength=f,O.spotLength=S,O.rectAreaLength=T,O.hemiLength=E,O.numSunShadows=g,O.numDirectionalShadows=C,O.numPointShadows=A,O.numSpotShadows=_,O.numSpotMaps=y,O.numLightProbes=U,n.version=nm++)}function h(o,d){let u=0,c=0,m=0,g=0,v=0,p=0;const f=d.matrixWorldInverse;for(let S=0,T=o.length;S<T;S++){const E=o[S];if(E.isSunLight){const C=n.sun[u];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(f),u++}else if(E.isDirectionalLight){const C=n.directional[c];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),c++}else if(E.isSpotLight){const C=n.spot[g];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),g++}else if(E.isRectAreaLight){const C=n.rectArea[v];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(f),a.identity(),r.copy(E.matrixWorld),r.premultiply(f),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){const C=n.point[m];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(f),m++}else if(E.isHemisphereLight){const C=n.hemi[p];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(f),p++}}}return{setup:l,setupView:h,state:n}}function Yo(i){const e=new sm(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function h(){e.setup(t),s.sort((u,c)=>u.priority-c.priority||u.id-c.id)}function o(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:o,pushLight:a,pushShadow:l}}function rm(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let l;return a===void 0?(l=new Yo(i),e.set(s,[l])):r>=a.length?(l=new Yo(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const am=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,om=`uniform sampler2D shadow_pass;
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
}`,lm=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],cm=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Ko=new it,Fi=new Y,Sr=new Y;function hm(i,e,t){let n=new qi;const s=new qe,r=new qe,a=new ct,l=new Eh,h=new bh,o={},d=t.maxTextureSize,u={[jn]:Ot,[Ot]:jn,[Sn]:Sn},c=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:am,fragmentShader:om}),m=c.clone();m.defines.HORIZONTAL_PASS=1;const g=new si;g.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new sn(g,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let f=this.type;this.render=function(A,_,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===nl&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);const k=i.getRenderTarget(),U=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),X=i.state;X.setBlending(vi),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const $=f!==this.type;$&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(K=>K.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,K=A.length;D<K;D++){const I=A[D],w=I.shadow;if(w===void 0){Ie("WebGLShadowMap:",I,"has no shadow.");continue}if(w.autoUpdate===!1&&w.needsUpdate===!1)continue;s.copy(w.mapSize);const z=w.getFrameExtents();s.multiply(z),r.copy(w.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/z.x),s.x=r.x*z.x,w.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/z.y),s.y=r.y*z.y,w.mapSize.y=r.y));const N=i.state.buffers.depth.getReversed();if(w.camera._reversedDepth=N,w.map===null||$===!0){if(w.map!==null&&(w.map.depthTexture!==null&&(w.map.depthTexture.dispose(),w.map.depthTexture=null),w.map.dispose()),this.type===Oi){if(I.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}w.map=new dn(s.x,s.y,{format:ei,type:pn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),w.map.texture.name=I.name+".shadowMap",w.map.depthTexture=new Ti(s.x,s.y,tn),w.map.depthTexture.name=I.name+".shadowMapDepth",w.map.depthTexture.format=Hn,w.map.depthTexture.compareFunction=null,w.map.depthTexture.minFilter=ut,w.map.depthTexture.magFilter=ut}else I.isPointLight?(w.map=new Pa(s.x),w.map.depthTexture=new Il(s.x,fn)):(w.map=new dn(s.x,s.y),w.map.depthTexture=new Ti(s.x,s.y,fn)),w.map.depthTexture.name=I.name+".shadowMap",w.map.depthTexture.format=Hn,this.type===bs?(w.map.depthTexture.compareFunction=N?Ml:vl,w.map.depthTexture.minFilter=Ft,w.map.depthTexture.magFilter=Ft):(w.map.depthTexture.compareFunction=null,w.map.depthTexture.minFilter=ut,w.map.depthTexture.magFilter=ut);w.camera.updateProjectionMatrix()}w.map.isWebGLCubeRenderTarget!==!0&&(w.map.width!==s.x||w.map.height!==s.y)&&w.map.setSize(s.x,s.y);const B=w.map.isWebGLCubeRenderTarget?6:w.getViewportCount();I.isPointLight!==!0&&w.updateMatrices(I,y);const G=(w.camera.layers.mask&4294967294)!==0?w.camera.layers:y.layers;for(let fe=0;fe<B;fe++){const Ae=w.getCamera(fe);if(I.isPointLight){const J=w.camera,pe=w.matrix,Me=I.distance||J.far;Me!==J.far&&(J.far=Me,J.updateProjectionMatrix()),Fi.setFromMatrixPosition(I.matrixWorld),J.position.copy(Fi),Sr.copy(J.position),Sr.add(lm[fe]),J.up.copy(cm[fe]),J.lookAt(Sr),J.updateMatrixWorld(),pe.makeTranslation(-Fi.x,-Fi.y,-Fi.z),Ko.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),w._frustum.setFromProjectionMatrix(Ko,J.coordinateSystem,J.reversedDepth)}if(w.map.isWebGLCubeRenderTarget)i.setRenderTarget(w.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(w.map),i.clear());const J=w.getViewport(fe);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),X.viewport(a)}n=w.getFrustum(fe),E(_,y,Ae,I,G,this.type)}w.isPointLightShadow!==!0&&this.type===Oi&&S(w,y),w.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(k,U,O)};function S(A,_){const y=e.update(v);c.defines.VSM_SAMPLES!==A.blurSamples&&(c.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,c.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new dn(s.x,s.y,{format:ei,type:pn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),c.uniforms.shadow_pass.value=A.map.depthTexture,c.uniforms.resolution.value.set(A.map.width,A.map.height),c.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,y,c,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,y,m,v,null)}function T(A,_,y,k){let U=null;const O=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)U=O;else if(U=y.isPointLight===!0?h:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const X=U.uuid,$=_.uuid;let D=o[X];D===void 0&&(D={},o[X]=D);let K=D[$];K===void 0&&(K=U.clone(),D[$]=K,_.addEventListener("dispose",C)),U=K}if(U.visible=_.visible,U.wireframe=_.wireframe,k===Oi?U.side=_.shadowSide!==null?_.shadowSide:_.side:U.side=_.shadowSide!==null?_.shadowSide:u[_.side],U.alphaMap=_.alphaMap,U.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,U.map=_.map,U.clipShadows=_.clipShadows,U.clippingPlanes=_.clippingPlanes,U.clipIntersection=_.clipIntersection,U.displacementMap=_.displacementMap,U.displacementScale=_.displacementScale,U.displacementBias=_.displacementBias,U.wireframeLinewidth=_.wireframeLinewidth,U.linewidth=_.linewidth,y.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const X=i.properties.get(U);X.light=y}return U}function E(A,_,y,k,U,O){if(A.visible===!1)return;if(A.layers.test(U)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&O===Oi)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);const D=e.update(A),K=A.material;if(Array.isArray(K)){const I=D.groups;for(let w=0,z=I.length;w<z;w++){const N=I[w],B=K[N.materialIndex];if(B&&B.visible){const G=T(A,B,k,O);A.onBeforeShadow(i,A,_,y,D,G,N),i.renderBufferDirect(y,null,D,G,A,N),A.onAfterShadow(i,A,_,y,D,G,N)}}}else if(K.visible){const I=T(A,K,k,O);A.onBeforeShadow(i,A,_,y,D,I,null),i.renderBufferDirect(y,null,D,I,A,null),A.onAfterShadow(i,A,_,y,D,I,null)}}const $=A.children;for(let D=0,K=$.length;D<K;D++)E($[D],_,y,k,U,O)}function C(A){A.target.removeEventListener("dispose",C);for(const y in o){const k=o[y],U=A.target.uuid;U in k&&(k[U].dispose(),delete k[U])}}}function um(i,e){function t(){let R=!1;const ee=new ct;let Z=null;const ce=new ct(0,0,0,0);return{setMask:function(re){Z!==re&&!R&&(i.colorMask(re,re,re,re),Z=re)},setLocked:function(re){R=re},setClear:function(re,oe,Te,Be,se){se===!0&&(re*=Be,oe*=Be,Te*=Be),ee.set(re,oe,Te,Be),ce.equals(ee)===!1&&(i.clearColor(re,oe,Te,Be),ce.copy(ee))},reset:function(){R=!1,Z=null,ce.set(-1,0,0,0)}}}function n(){let R=!1,ee=!1,Z=null,ce=null,re=null;return{setReversed:function(oe){if(ee!==oe){const Te=e.get("EXT_clip_control");oe?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),ee=oe;const Be=re;re=null,this.setClear(Be)}},getReversed:function(){return ee},setTest:function(oe){oe?xe(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(oe){Z!==oe&&!R&&(i.depthMask(oe),Z=oe)},setFunc:function(oe){if(ee&&(oe=Wc[oe]),ce!==oe){switch(oe){case Ar:i.depthFunc(i.NEVER);break;case wr:i.depthFunc(i.ALWAYS);break;case Rr:i.depthFunc(i.LESS);break;case Gi:i.depthFunc(i.LEQUAL);break;case Cr:i.depthFunc(i.EQUAL);break;case Pr:i.depthFunc(i.GEQUAL);break;case Lr:i.depthFunc(i.GREATER);break;case Ir:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=oe}},setLocked:function(oe){R=oe},setClear:function(oe){re!==oe&&(re=oe,ee&&(oe=1-oe),i.clearDepth(oe))},reset:function(){R=!1,Z=null,ce=null,re=null,ee=!1}}}function s(){let R=!1,ee=null,Z=null,ce=null,re=null,oe=null,Te=null,Be=null,se=null;return{setTest:function(we){R||(we?xe(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(we){ee!==we&&!R&&(i.stencilMask(we),ee=we)},setFunc:function(we,Oe,ge){(Z!==we||ce!==Oe||re!==ge)&&(i.stencilFunc(we,Oe,ge),Z=we,ce=Oe,re=ge)},setOp:function(we,Oe,ge){(oe!==we||Te!==Oe||Be!==ge)&&(i.stencilOp(we,Oe,ge),oe=we,Te=Oe,Be=ge)},setLocked:function(we){R=we},setClear:function(we){se!==we&&(i.clearStencil(we),se=we)},reset:function(){R=!1,ee=null,Z=null,ce=null,re=null,oe=null,Te=null,Be=null,se=null}}}const r=new t,a=new n,l=new s;let h={};const o=new WeakMap;let d={},u={},c={},m=new WeakMap,g=[],v=null,p=!1,f=null,S=null,T=null,E=null,C=null,A=null,_=null,y=new ze(0,0,0),k=0,U=!1,O=null,X=null,$=null,D=null,K=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let w=!1,z=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),w=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),w=z>=2);let B=null,G={};const fe=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),J=new ct().fromArray(fe),pe=new ct().fromArray(Ae);function Me(R,ee,Z,ce){const re=new Uint8Array(4),oe=i.createTexture();i.bindTexture(R,oe),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<Z;Te++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(ee+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return oe}const Re={};Re[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),xe(i.DEPTH_TEST),a.setFunc(Gi),Ut(!1),ot(Ka),xe(i.CULL_FACE),At(vi);function xe(R){d[R]!==!0&&(i.enable(R),d[R]=!0)}function Fe(R){d[R]!==!1&&(i.disable(R),d[R]=!1)}function dt(R,ee){return c[R]!==ee?(i.bindFramebuffer(R,ee),c[R]=ee,R===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=ee),R===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Pe(R,ee){let Z=g,ce=!1;if(R){Z=m.get(ee),Z===void 0&&(Z=[],m.set(ee,Z));const re=R.textures;if(Z.length!==re.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Te=re.length;oe<Te;oe++)Z[oe]=i.COLOR_ATTACHMENT0+oe;Z.length=re.length,ce=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ce=!0);ce&&i.drawBuffers(Z)}function Qe(R){return v!==R?(i.useProgram(R),v=R,!0):!1}const tt={[xi]:i.FUNC_ADD,[dc]:i.FUNC_SUBTRACT,[fc]:i.FUNC_REVERSE_SUBTRACT};tt[pc]=i.MIN,tt[mc]=i.MAX;const Ge={[gc]:i.ZERO,[_c]:i.ONE,[xc]:i.SRC_COLOR,[il]:i.SRC_ALPHA,[bc]:i.SRC_ALPHA_SATURATE,[yc]:i.DST_COLOR,[Mc]:i.DST_ALPHA,[vc]:i.ONE_MINUS_SRC_COLOR,[sl]:i.ONE_MINUS_SRC_ALPHA,[Ec]:i.ONE_MINUS_DST_COLOR,[Sc]:i.ONE_MINUS_DST_ALPHA,[Tc]:i.CONSTANT_COLOR,[Ac]:i.ONE_MINUS_CONSTANT_COLOR,[wc]:i.CONSTANT_ALPHA,[Rc]:i.ONE_MINUS_CONSTANT_ALPHA};function At(R,ee,Z,ce,re,oe,Te,Be,se,we){if(R===vi){p===!0&&(Fe(i.BLEND),p=!1);return}if(p===!1&&(xe(i.BLEND),p=!0),R!==uc){if(R!==f||we!==U){if((S!==xi||C!==xi)&&(i.blendEquation(i.FUNC_ADD),S=xi,C=xi),we)switch(R){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Za:i.blendFunc(i.ONE,i.ONE);break;case $a:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ja:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",R);break}else switch(R){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $a:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ja:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",R);break}T=null,E=null,A=null,_=null,y.set(0,0,0),k=0,f=R,U=we}return}re=re||ee,oe=oe||Z,Te=Te||ce,(ee!==S||re!==C)&&(i.blendEquationSeparate(tt[ee],tt[re]),S=ee,C=re),(Z!==T||ce!==E||oe!==A||Te!==_)&&(i.blendFuncSeparate(Ge[Z],Ge[ce],Ge[oe],Ge[Te]),T=Z,E=ce,A=oe,_=Te),(Be.equals(y)===!1||se!==k)&&(i.blendColor(Be.r,Be.g,Be.b,se),y.copy(Be),k=se),f=R,U=!1}function mt(R,ee){R.side===Sn?Fe(i.CULL_FACE):xe(i.CULL_FACE);let Z=R.side===Ot;ee&&(Z=!Z),Ut(Z),R.blending===ki&&R.transparent===!1?At(vi):At(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);const ce=R.stencilWrite;l.setTest(ce),ce&&(l.setMask(R.stencilWriteMask),l.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),l.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),vt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(R){O!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),O=R)}function ot(R){R!==cc?(xe(i.CULL_FACE),R!==X&&(R===Ka?i.cullFace(i.BACK):R===hc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),X=R}function rn(R){R!==$&&(w&&i.lineWidth(R),$=R)}function vt(R,ee,Z){R?(xe(i.POLYGON_OFFSET_FILL),(D!==ee||K!==Z)&&(D=ee,K=Z,a.getReversed()&&(ee=-ee,Z=-Z),i.polygonOffset(ee,Z))):Fe(i.POLYGON_OFFSET_FILL)}function Ht(R){R?xe(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function Vt(R){R===void 0&&(R=i.TEXTURE0+I-1),B!==R&&(i.activeTexture(R),B=R)}function Wt(R,ee,Z){Z===void 0&&(B===null?Z=i.TEXTURE0+I-1:Z=B);let ce=G[Z];ce===void 0&&(ce={type:void 0,texture:void 0},G[Z]=ce),(ce.type!==R||ce.texture!==ee)&&(B!==Z&&(i.activeTexture(Z),B=Z),i.bindTexture(R,ee||Re[R]),ce.type=R,ce.texture=ee)}function F(){const R=G[B];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(R){$e("WebGLState:",R)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(R){$e("WebGLState:",R)}}function at(){try{i.texSubImage2D(...arguments)}catch(R){$e("WebGLState:",R)}}function me(){try{i.texSubImage3D(...arguments)}catch(R){$e("WebGLState:",R)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(R){$e("WebGLState:",R)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(R){$e("WebGLState:",R)}}function De(){try{i.texStorage2D(...arguments)}catch(R){$e("WebGLState:",R)}}function b(){try{i.texStorage3D(...arguments)}catch(R){$e("WebGLState:",R)}}function x(){try{i.texImage2D(...arguments)}catch(R){$e("WebGLState:",R)}}function V(){try{i.texImage3D(...arguments)}catch(R){$e("WebGLState:",R)}}function ie(R){return u[R]!==void 0?u[R]:i.getParameter(R)}function ne(R,ee){u[R]!==ee&&(i.pixelStorei(R,ee),u[R]=ee)}function ae(R){J.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function ue(R){pe.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),pe.copy(R))}function Q(R,ee){let Z=o.get(ee);Z===void 0&&(Z=new WeakMap,o.set(ee,Z));let ce=Z.get(R);ce===void 0&&(ce=i.getUniformBlockIndex(ee,R.name),i.uniformBlockBinding(ee,ce,ce),Z.set(R,ce))}function j(R,ee,Z){const re=o.get(ee).get(R);h[re]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,re,Z),h[re]=Z)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},B=null,G={},c={},h={},m=new WeakMap,g=[],v=null,p=!1,f=null,S=null,T=null,E=null,C=null,A=null,_=null,y=new ze(0,0,0),k=0,U=!1,O=null,X=null,$=null,D=null,K=null,J.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:xe,disable:Fe,bindFramebuffer:dt,drawBuffers:Pe,useProgram:Qe,setBlending:At,setMaterial:mt,setFlipSided:Ut,setCullFace:ot,setLineWidth:rn,setPolygonOffset:vt,setScissorTest:Ht,activeTexture:Vt,bindTexture:Wt,unbindTexture:F,compressedTexImage2D:Xt,compressedTexImage3D:rt,texImage2D:x,texImage3D:V,pixelStorei:ne,getParameter:ie,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:De,texStorage3D:b,texSubImage2D:at,texSubImage3D:me,compressedTexSubImage2D:gt,compressedTexSubImage3D:Ce,scissor:ae,viewport:ue,reset:le}}function dm(i,e,t,n,s,r,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new qe,d=new WeakMap,u=new Set;let c;const m=new WeakMap,g=new Set,v=new FinalizationRegistry(b=>g.delete(b));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,x){return p?new OffscreenCanvas(b,x):Us("canvas")}function S(b,x,V){let ie=1;const ne=De(b);if((ne.width>V||ne.height>V)&&(ie=V/Math.max(ne.width,ne.height)),ie<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const ae=Math.floor(ie*ne.width),ue=Math.floor(ie*ne.height);c===void 0&&(c=f(ae,ue));const Q=x?f(ae,ue):c;return Q.width=ae,Q.height=ue,Q.getContext("2d").drawImage(b,0,0,ae,ue),Ie("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ae+"x"+ue+")."),Q}else return"data"in b&&Ie("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),b;return b}function T(b){return b.generateMipmaps}function E(b){i.generateMipmap(b)}function C(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(b,x,V,ie,ne,ae=!1){if(b!==null){if(i[b]!==void 0)return i[b];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ue;ie&&(ue=e.get("EXT_texture_norm16"),ue||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8),V===i.UNSIGNED_SHORT&&ue&&(Q=ue.R16_EXT),V===i.SHORT&&ue&&(Q=ue.R16_SNORM_EXT)),x===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),x===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8),V===i.UNSIGNED_SHORT&&ue&&(Q=ue.RG16_EXT),V===i.SHORT&&ue&&(Q=ue.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),x===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),x===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),x===i.RGB&&(V===i.UNSIGNED_SHORT&&ue&&(Q=ue.RGB16_EXT),V===i.SHORT&&ue&&(Q=ue.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),x===i.RGBA){const j=ae?Ns:We.getTransfer(ne);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=j===et?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ue&&(Q=ue.RGBA16_EXT),V===i.SHORT&&ue&&(Q=ue.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(b,x){let V;return b?x===null||x===fn||x===bi?V=i.DEPTH24_STENCIL8:x===tn?V=i.DEPTH32F_STENCIL8:x===Wi&&(V=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===fn||x===bi?V=i.DEPTH_COMPONENT24:x===tn?V=i.DEPTH_COMPONENT32F:x===Wi&&(V=i.DEPTH_COMPONENT16),V}function y(b,x){return T(b)===!0||b.isFramebufferTexture&&b.minFilter!==ut&&b.minFilter!==Ft?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function k(b){const x=new WeakRef(b);n.get(b).__ref=x,g.add(x),v.register(b,x,x)}function U(b){const x=n.get(b).__ref;x!==void 0&&(g.delete(x),v.unregister(x))}function O(b){$(b.target)}function X(b){D(b.target)}function $(b){b.removeEventListener("dispose",O),U(b),I(b),b.isVideoTexture&&d.delete(b),b.isHTMLTexture&&u.delete(b)}function D(b){b.removeEventListener("dispose",X),U(b),z(b)}function K(){for(const b of g){const x=b.deref();x!==void 0&&(x.isRenderTarget===!0?D(x):$(x))}g.clear(),u.clear()}function I(b){const x=n.get(b);if(x.__webglInit===void 0)return;const V=b.source,ie=m.get(V);if(ie){const ne=ie[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&w(b),Object.keys(ie).length===0&&m.delete(V)}n.remove(b)}function w(b){const x=n.get(b);i.deleteTexture(x.__webglTexture);const V=b.source,ie=m.get(V);delete ie[x.__cacheKey],a.memory.textures--}function z(b){const x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();const V=b.depthTexture;if(V&&V.renderTarget===b&&$(V),b.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(x.__webglFramebuffer[ne]))for(let ae=0;ae<x.__webglFramebuffer[ne].length;ae++)i.deleteFramebuffer(x.__webglFramebuffer[ne][ae]);else i.deleteFramebuffer(x.__webglFramebuffer[ne]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ne])}else{if(Array.isArray(x.__webglFramebuffer))for(let ne=0;ne<x.__webglFramebuffer.length;ne++)i.deleteFramebuffer(x.__webglFramebuffer[ne]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ne=0;ne<x.__webglColorRenderbuffer.length;ne++)x.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ne]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const ie=b.textures;for(let ne=0,ae=ie.length;ne<ae;ne++){const ue=n.get(ie[ne]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(ie[ne])}n.remove(b)}let N=0;function B(){N=0}function G(){return N}function fe(b){N=b}function Ae(){const b=N;return b>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,b}function J(b){const x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function pe(b,x){const V=n.get(b);if(b.isVideoTexture&&gt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&V.__version!==b.version){const ie=b.image;if(ie===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(V,b,x);return}}else b.isExternalTexture&&(V.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+x)}function Me(b,x){const V=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&V.__version!==b.version){mt(V,b,x);return}else b.isExternalTexture&&(V.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+x)}function Re(b,x){const V=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&V.__version!==b.version){mt(V,b,x);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+x)}function xe(b,x){const V=n.get(b);if(b.version>0&&V.__version!==b.version){Ut(V,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+x)}const Fe={[Vi]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[Dr]:i.MIRRORED_REPEAT},dt={[ut]:i.NEAREST,[Lc]:i.NEAREST_MIPMAP_NEAREST,[es]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[Zs]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},Pe={[Uc]:i.NEVER,[Sl]:i.ALWAYS,[Fc]:i.LESS,[vl]:i.LEQUAL,[Oc]:i.EQUAL,[Ml]:i.GEQUAL,[Bc]:i.GREATER,[kc]:i.NOTEQUAL};function Qe(b,x){if(x.type===tn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Ft||x.magFilter===Zs||x.magFilter===es||x.magFilter===Bn||x.minFilter===Ft||x.minFilter===Zs||x.minFilter===es||x.minFilter===Bn)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,Fe[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Fe[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Fe[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,dt[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,dt[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ut||x.minFilter!==es&&x.minFilter!==Bn||x.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function tt(b,x){let V=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",O),k(x));const ie=x.source;let ne=m.get(ie);ne===void 0&&(ne={},m.set(ie,ne));const ae=J(x);if(ae!==b.__cacheKey){ne[ae]===void 0&&(ne[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ne[ae].usedTimes++;const ue=ne[b.__cacheKey];ue!==void 0&&(ne[b.__cacheKey].usedTimes--,ue.usedTimes===0&&w(x)),b.__cacheKey=ae,b.__webglTexture=ne[ae].texture}return V}function Ge(b,x,V){return Math.floor(Math.floor(b/V)/x)}function At(b,x,V,ie){const ae=b.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,V,ie,x.data);else{ae.sort((R,ee)=>R.start-ee.start);let ue=0;for(let R=1;R<ae.length;R++){const ee=ae[ue],Z=ae[R],ce=ee.start+ee.count,re=Ge(Z.start,x.width,4),oe=Ge(ee.start,x.width,4);Z.start<=ce+1&&re===oe&&Ge(Z.start+Z.count-1,x.width,4)===re?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++ue,ae[ue]=Z)}ae.length=ue+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let R=0,ee=ae.length;R<ee;R++){const Z=ae[R],ce=Math.floor(Z.start/4),re=Math.ceil(Z.count/4),oe=ce%x.width,Te=Math.floor(ce/x.width),Be=re,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,oe,Te,Be,se,V,ie,x.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function mt(b,x,V){let ie=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ie=i.TEXTURE_3D);const ne=tt(b,x),ae=x.source;t.bindTexture(ie,b.__webglTexture,i.TEXTURE0+V);const ue=n.get(ae);if(ae.version!==ue.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const se=We.getPrimaries(We.workingColorSpace),we=x.colorSpace===On?null:We.getPrimaries(x.colorSpace),Oe=x.colorSpace===On||se===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let j=S(x.image,!1,s.maxTextureSize);j=Ce(x,j);const le=r.convert(x.format,x.colorSpace),R=r.convert(x.type);let ee=A(x.internalFormat,le,R,x.normalized,x.colorSpace,x.isVideoTexture);Qe(ie,x);let Z;const ce=x.mipmaps,re=x.isVideoTexture!==!0,oe=ue.__version===void 0||ne===!0,Te=ae.dataReady,Be=y(x,j);if(x.isDepthTexture)ee=_(x.format===kn,x.type),oe&&(re?t.texStorage2D(i.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,ee,j.width,j.height,0,le,R,null));else if(x.isDataTexture)if(ce.length>0){re&&oe&&t.texStorage2D(i.TEXTURE_2D,Be,ee,ce[0].width,ce[0].height);for(let se=0,we=ce.length;se<we;se++)Z=ce[se],re?Te&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,le,R,Z.data):t.texImage2D(i.TEXTURE_2D,se,ee,Z.width,Z.height,0,le,R,Z.data);x.generateMipmaps=!1}else re?(oe&&t.texStorage2D(i.TEXTURE_2D,Be,ee,j.width,j.height),Te&&At(x,j,le,R)):t.texImage2D(i.TEXTURE_2D,0,ee,j.width,j.height,0,le,R,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){re&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,ee,ce[0].width,ce[0].height,j.depth);for(let se=0,we=ce.length;se<we;se++)if(Z=ce[se],x.format!==cn)if(le!==null)if(re){if(Te)if(x.layerUpdates.size>0){const Oe=wo(Z.width,Z.height,x.format,x.type);for(const ge of x.layerUpdates){const je=Z.data.subarray(ge*Oe/Z.data.BYTES_PER_ELEMENT,(ge+1)*Oe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ge,Z.width,Z.height,1,le,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,le,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,ee,Z.width,Z.height,j.depth,0,Z.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,le,R,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,ee,Z.width,Z.height,j.depth,0,le,R,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{re&&oe&&t.texStorage2D(i.TEXTURE_2D,Be,ee,ce[0].width,ce[0].height);for(let se=0,we=ce.length;se<we;se++)Z=ce[se],x.format!==cn?le!==null?re?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,le,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,se,ee,Z.width,Z.height,0,Z.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Te&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,le,R,Z.data):t.texImage2D(i.TEXTURE_2D,se,ee,Z.width,Z.height,0,le,R,Z.data)}else if(x.isDataArrayTexture)if(re){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,ee,j.width,j.height,j.depth),Te)if(x.layerUpdates.size>0){const se=wo(j.width,j.height,x.format,x.type);for(const we of x.layerUpdates){const Oe=j.data.subarray(we*se/j.data.BYTES_PER_ELEMENT,(we+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,j.width,j.height,1,le,R,Oe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,le,R,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,le,R,j.data);else if(x.isData3DTexture)re?(oe&&t.texStorage3D(i.TEXTURE_3D,Be,ee,j.width,j.height,j.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,le,R,j.data)):t.texImage3D(i.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,le,R,j.data);else if(x.isFramebufferTexture){if(oe)if(re)t.texStorage2D(i.TEXTURE_2D,Be,ee,j.width,j.height);else{let se=j.width,we=j.height;for(let Oe=0;Oe<Be;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,ee,se,we,0,le,R,null),se>>=1,we>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),j.parentNode!==se){se.appendChild(j),u.add(x),se.onpaint=we=>{const Oe=we.changedElements;for(const ge of u)Oe.includes(ge.image)&&(ge.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const Oe=i.RGBA,ge=i.RGBA,je=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Oe,ge,je,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(re&&oe){const se=De(ce[0]);t.texStorage2D(i.TEXTURE_2D,Be,ee,se.width,se.height)}for(let se=0,we=ce.length;se<we;se++)Z=ce[se],re?Te&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,le,R,Z):t.texImage2D(i.TEXTURE_2D,se,ee,le,R,Z);x.generateMipmaps=!1}else if(re){if(oe){const se=De(j);t.texStorage2D(i.TEXTURE_2D,Be,ee,se.width,se.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,R,j)}else t.texImage2D(i.TEXTURE_2D,0,ee,le,R,j);T(x)&&x.mipmapsAutoUpdate===!0&&E(ie),ue.__version=ae.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Ut(b,x,V){if(x.image.length!==6)return;const ie=tt(b,x),ne=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+V);const ae=n.get(ne);if(ne.version!==ae.__version||ie===!0){t.activeTexture(i.TEXTURE0+V);const ue=We.getPrimaries(We.workingColorSpace),Q=x.colorSpace===On?null:We.getPrimaries(x.colorSpace),j=x.colorSpace===On||ue===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const le=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,ee=[];for(let ge=0;ge<6;ge++)!le&&!R?ee[ge]=S(x.image[ge],!0,s.maxCubemapSize):ee[ge]=R?x.image[ge].image:x.image[ge],ee[ge]=Ce(x,ee[ge]);const Z=ee[0],ce=r.convert(x.format,x.colorSpace),re=r.convert(x.type);let oe=A(x.internalFormat,ce,re,x.normalized,x.colorSpace);const Te=x.isVideoTexture!==!0,Be=ae.__version===void 0||ie===!0,se=ne.dataReady;let we=y(x,Z);Qe(i.TEXTURE_CUBE_MAP,x);let Oe;if(x.isDepthTexture){if(oe=_(x.format===kn,x.type),Be)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,oe,Z.width,Z.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,Z.width,Z.height,0,ce,re,null)}else if(le){Te&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,oe,Z.width,Z.height);for(let ge=0;ge<6;ge++){Oe=ee[ge].mipmaps;for(let je=0;je<Oe.length;je++){const Mt=Oe[je];x.format!==cn?ce!==null?Te?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je,0,0,Mt.width,Mt.height,ce,Mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je,oe,Mt.width,Mt.height,0,Mt.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je,0,0,Mt.width,Mt.height,ce,re,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je,oe,Mt.width,Mt.height,0,ce,re,Mt.data)}}}else{if(Oe=x.mipmaps,Te&&Be){Oe.length>0&&we++;const ge=De(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,oe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(R){Te?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ee[ge].width,ee[ge].height,ce,re,ee[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,ee[ge].width,ee[ge].height,0,ce,re,ee[ge].data);for(let je=0;je<Oe.length;je++){const An=Oe[je].image[ge].image;Te?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je+1,0,0,An.width,An.height,ce,re,An.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je+1,oe,An.width,An.height,0,ce,re,An.data)}}else{Te?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ce,re,ee[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,ce,re,ee[ge]);for(let je=0;je<Oe.length;je++){const Mt=Oe[je];Te?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je+1,0,0,ce,re,Mt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je+1,oe,ce,re,Mt.image[ge])}}}T(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ae.__version=ne.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ot(b,x,V,ie,ne,ae){const ue=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),j=A(V.internalFormat,ue,Q,V.normalized,V.colorSpace),le=n.get(x),R=n.get(V);if(R.__renderTarget=x,!le.__hasExternalTextures){const ee=Math.max(1,x.width>>ae),Z=Math.max(1,x.height>>ae);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ae,j,ee,Z,x.depth,0,ue,Q,null):t.texImage2D(ne,ae,j,ee,Z,0,ue,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),me(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ne,R.__webglTexture,0,at(x)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ne,R.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(b,x,V){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){const ie=x.depthTexture,ne=ie&&ie.isDepthTexture?ie.type:null,ae=_(x.stencilBuffer,ne),ue=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(x),ae,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(x),ae,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ae,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,b)}else{const ie=x.textures;for(let ne=0;ne<ie.length;ne++){const ae=ie[ne],ue=r.convert(ae.format,ae.colorSpace),Q=r.convert(ae.type),j=A(ae.internalFormat,ue,Q,ae.normalized,ae.colorSpace);me(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(x),j,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(x),j,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,j,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(b,x,V){const ie=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(x.depthTexture);ne.__renderTarget=x;const ae=ie?x.depthTexture.image[0]:x.depthTexture.image;(!ne.__webglTexture||ae.width!==x.width||ae.height!==x.height)&&(ae.width=x.width,ae.height=x.height,x.depthTexture.needsUpdate=!0),ie?xe(x.depthTexture,0):pe(x.depthTexture,0);const ue=ne.__webglTexture,Q=at(x),j=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,le=x.depthTexture.format===kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Hn)me(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,j,ue,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,le,j,ue,0);else if(x.depthTexture.format===kn)me(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,j,ue,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,le,j,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(b){const x=n.get(b),V=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){const ie=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ie){const ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ie.removeEventListener("dispose",ne)};ie.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=ie}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(V)for(let ie=0;ie<6;ie++)vt(x.__webglFramebuffer[ie],b,ie);else b.texture.mipmaps.length>0?vt(x.__webglFramebuffer[0],b,0):vt(x.__webglFramebuffer,b,0);else if(V){x.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ie]),x.__webglDepthbuffer[ie]===void 0)x.__webglDepthbuffer[ie]=i.createRenderbuffer(),rn(x.__webglDepthbuffer[ie],b,!1);else{const ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ae)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),rn(x.__webglDepthbuffer,b,!1);else{const ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(b,x,V){const ie=n.get(b);x!==void 0&&ot(ie.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ht(b)}function Wt(b){const x=b.texture,V=n.get(b),ie=n.get(x);b.addEventListener("dispose",X),k(b);const ne=b.textures,ae=b.isWebGLCubeRenderTarget===!0,ue=ne.length>1;if(ue||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=x.version,a.memory.textures++),ae){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let j=0;j<x.mipmaps.length;j++)V.__webglFramebuffer[Q][j]=i.createFramebuffer()}else V.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)V.__webglFramebuffer[Q]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ue)for(let Q=0,j=ne.length;Q<j;Q++){const le=n.get(ne[Q]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&me(b)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){const j=ne[Q];V.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);const le=r.convert(j.format,j.colorSpace),R=r.convert(j.type),ee=A(j.internalFormat,le,R,j.normalized,j.colorSpace,b.isXRRenderTarget===!0),Z=at(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,ee,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),rn(V.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)ot(V.__webglFramebuffer[Q][j],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else ot(V.__webglFramebuffer[Q],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Q=0,j=ne.length;Q<j;Q++){const le=ne[Q],R=n.get(le);let ee=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ee=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,R.__webglTexture),Qe(ee,le),ot(V.__webglFramebuffer,b,le,i.COLOR_ATTACHMENT0+Q,ee,0),T(le)&&E(ee)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ie.__webglTexture),Qe(Q,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)ot(V.__webglFramebuffer[j],b,x,i.COLOR_ATTACHMENT0,Q,j);else ot(V.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,Q,0);T(x)?E(Q):x.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Ht(b)}function F(b){const x=b.textures;for(let V=0,ie=x.length;V<ie;V++){const ne=x[V];if(T(ne)&&ne.mipmapsAutoUpdate===!0){const ae=C(b),ue=n.get(ne).__webglTexture;t.bindTexture(ae,ue),E(ae),t.unbindTexture()}}}const Xt=[];function rt(b){if(b.samples>0){if(me(b)===!1){const x=b.textures,V=b.width,ie=b.height;let ne=i.COLOR_BUFFER_BIT;const ae=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(b),Q=x.length>1;if(Q)for(let le=0;le<x.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<x.length;le++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);const R=n.get(x[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,V,ie,0,0,V,ie,ne,i.NEAREST),h===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+le),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Xt.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let le=0;le<x.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);const R=n.get(x[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&h){const x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function at(b){return Math.min(s.maxSamples,b.samples)}function me(b){const x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function gt(b){const x=a.render.frame;d.get(b)!==x&&(d.set(b,x),b.update())}function Ce(b,x){const V=b.colorSpace,ie=b.format,ne=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||V!==Ds&&V!==On&&(We.getTransfer(V)===et?(ie!==cn||ne!==Gt)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",V)),x}function De(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(o.width=b.naturalWidth||b.width,o.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(o.width=b.displayWidth,o.height=b.displayHeight):(o.width=b.width,o.height=b.height),o}this.allocateTextureUnit=Ae,this.resetTextureUnits=B,this.getTextureUnits=G,this.setTextureUnits=fe,this.setTexture2D=pe,this.setTexture2DArray=Me,this.setTexture3D=Re,this.setTextureCube=xe,this.rebindTextures=Vt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=me,this.dispose=K}function fm(i,e){function t(n,s=On){let r;const a=We.getTransfer(s);if(n===Gt)return i.UNSIGNED_BYTE;if(n===Ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fl)return i.BYTE;if(n===pl)return i.SHORT;if(n===Wi)return i.UNSIGNED_SHORT;if(n===va)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===_l)return i.ALPHA;if(n===xl)return i.RGB;if(n===cn)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===kn)return i.DEPTH_STENCIL;if(n===ya)return i.RED;if(n===Ea)return i.RED_INTEGER;if(n===ei)return i.RG;if(n===ba)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===Ts||n===As||n===ws||n===Rs)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ts)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===As)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ts)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===As)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nr||n===Ur||n===Fr||n===Or)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ur)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Or)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Br||n===kr||n===zr||n===Gr||n===Hr||n===Ls||n===Vr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Br||n===kr)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gr)return r.COMPRESSED_R11_EAC;if(n===Hr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ls)return r.COMPRESSED_RG11_EAC;if(n===Vr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wr||n===Xr||n===qr||n===Yr||n===Kr||n===Zr||n===$r||n===Jr||n===Qr||n===jr||n===ea||n===ta||n===na||n===ia)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$r)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ea)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ta)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===na)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ia)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sa||n===ra||n===aa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sa)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ra)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oa||n===la||n===Is||n===ca)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Is)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const pm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mm=`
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

}`;class gm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Dl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ti({vertexShader:pm,fragmentShader:mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new Gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _m extends ni{constructor(e,t){super();const n=this;let s=null,r=1,a=null,l="local-floor",h=1,o=null,d=null,u=null,c=null,m=null,g=null;const v=typeof XRWebGLBinding<"u",p=new gm,f={},S=t.getContextAttributes();let T=null,E=null;const C=[],A=[],_=new qe;let y=null,k=null;const U=new Kt;U.viewport=new ct;const O=new Kt;O.viewport=new ct;const X=[U,O],$=new wh;let D=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pe=C[J];return pe===void 0&&(pe=new sr,C[J]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(J){let pe=C[J];return pe===void 0&&(pe=new sr,C[J]=pe),pe.getGripSpace()},this.getHand=function(J){let pe=C[J];return pe===void 0&&(pe=new sr,C[J]=pe),pe.getHandSpace()};function I(J){const pe=A.indexOf(J.inputSource);if(pe===-1)return;const Me=C[pe];Me!==void 0&&(Me.update(J.inputSource,J.frame,o||a),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function w(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",w),s.removeEventListener("inputsourceschange",z);for(let J=0;J<C.length;J++){const pe=A[J];pe!==null&&(A[J]=null,C[J].disconnect(pe))}D=null,K=null,p.reset();for(const J in f)delete f[J];if(e.setRenderTarget(T),m=null,c=null,u=null,s=null,E=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),k!==null){const J=k.camera;J.fov=k.fov,J.zoom=k.zoom,J.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(J){o=J},this.getBaseLayer=function(){return c!==null?c:m},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",w),s.addEventListener("inputsourceschange",z),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Re=null,xe=null;S.depth&&(xe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=S.stencil?kn:Hn,Re=S.stencil?bi:fn);const Fe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),c=u.createProjectionLayer(Fe),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),E=new dn(c.textureWidth,c.textureHeight,{format:cn,type:Gt,depthTexture:new Ti(c.textureWidth,c.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{const Me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new dn(m.framebufferWidth,m.framebufferHeight,{format:cn,type:Gt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(h),o=null,a=await s.requestReferenceSpace(l),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(J){for(let pe=0;pe<J.removed.length;pe++){const Me=J.removed[pe],Re=A.indexOf(Me);Re>=0&&(A[Re]=null,C[Re].disconnect(Me))}for(let pe=0;pe<J.added.length;pe++){const Me=J.added[pe];let Re=A.indexOf(Me);if(Re===-1){for(let Fe=0;Fe<C.length;Fe++)if(Fe>=A.length){A.push(Me),Re=Fe;break}else if(A[Fe]===null){A[Fe]=Me,Re=Fe;break}if(Re===-1)break}const xe=C[Re];xe&&xe.connect(Me)}}function N(J,pe){pe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pe=J.near,Me=J.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(Me=p.depthFar)),$.near=O.near=U.near=pe,$.far=O.far=U.far=Me,(D!==$.near||K!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),D=$.near,K=$.far),$.layers.mask=J.layers.mask|6,U.layers.mask=$.layers.mask&-5,O.layers.mask=$.layers.mask&-3;const Re=J.parent,xe=$.cameras;N($,Re);for(let Fe=0;Fe<xe.length;Fe++)N(xe[Fe],Re);$.projectionMatrix.copy(U.projectionMatrix),$.projectionMatrixInverse.copy(U.projectionMatrixInverse),k===null&&J.isPerspectiveCamera&&(k={camera:J,fov:J.fov,zoom:J.zoom}),B(J,$,Re)};function B(J,pe,Me){Me===null?J.matrix.copy(pe.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(pe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ua*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(c===null&&m===null))return h},this.setFoveation=function(J){h=J,c!==null&&(c.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh($)},this.getCameraTexture=function(J){return f[J]};let G=null;function fe(J,pe){if(d=pe.getViewerPose(o||a),g=pe,d!==null){const Me=d.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let Re=!1;Me.length!==$.cameras.length&&($.cameras.length=0,Re=!0);for(let Pe=0;Pe<Me.length;Pe++){const Qe=Me[Pe];let tt=null;if(m!==null)tt=m.getViewport(Qe);else{const At=u.getViewSubImage(c,Qe);tt=At.viewport,Pe===0&&(e.setRenderTargetTextures(E,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(E))}let Ge=X[Pe];Ge===void 0&&(Ge=new Kt,Ge.layers.enable(Pe),Ge.viewport=new ct,X[Pe]=Ge),Ge.matrix.fromArray(Qe.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Qe.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(tt.x,tt.y,tt.width,tt.height),Pe===0&&($.matrix.copy(Ge.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Re===!0&&$.cameras.push(Ge)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const Pe=u.getDepthInformation(Me[0]);Pe&&Pe.isValid&&Pe.texture&&p.init(Pe,s.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Pe=0;Pe<Me.length;Pe++){const Qe=Me[Pe].camera;if(Qe){let tt=f[Qe];tt||(tt=new Dl,f[Qe]=tt);const Ge=u.getCameraImage(Qe);tt.sourceTexture=Ge}}}}for(let Me=0;Me<C.length;Me++){const Re=A[Me],xe=C[Me];Re!==null&&xe!==void 0&&xe.update(Re,pe,o||a)}G&&G(J,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),g=null}const Ae=new zl;Ae.setAnimationLoop(fe),this.setAnimationLoop=function(J){G=J},this.dispose=function(){}}}const xm=new it,$l=new Ne;$l.set(-1,0,0,0,1,0,0,0,1);function vm(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Nl(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,S,T,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),d(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),c(p,f),f.isMeshPhysicalMaterial&&m(p,f,E)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&l(p,f)):f.isPointsMaterial?h(p,f,S,T):f.isSpriteMaterial?o(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ot&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ot&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const S=e.get(f),T=S.envMap,E=S.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(xm.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply($l),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function l(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function h(p,f,S,T){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=T*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function d(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function c(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,S){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ot&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){const S=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mm(i,e,t,n){let s={},r={};function a(S,T){const E=T.program;n.uniformBlockBinding(S,E,s[S.id])}function l(S,T){let E=s[S.id];E===void 0&&(g(S),E=h(S),s[S.id]=E,S.addEventListener("dispose",p));const C=T.program;n.updateUBOMapping(S,C);const A=e.render.frame;r[S.id]!==A&&(o(S),r[S.id]=A)}function h(S){const T=i.createBuffer(),E=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function o(S){const T=s[S.id],E=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,_=E.length;A<_;A++){const y=E[A];if(Array.isArray(y))for(let k=0,U=y.length;k<U;k++)d(y[k],A,k,C);else d(y,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,T,E,C){if(c(S,T,E,C)===!0){const A=S.__offset,_=S.value;if(Array.isArray(_)){let y=0;for(let k=0;k<_.length;k++){const U=_[k],O=v(U,!0);u(U,S.__data,y),y+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,S.__data)}}function u(S,T,E){typeof S=="number"||typeof S=="boolean"?T[E]=S:S.isMatrix3?(T[E]=S.elements[0],T[E+1]=S.elements[1],T[E+2]=S.elements[2],T[E+3]=0,T[E+4]=S.elements[3],T[E+5]=S.elements[4],T[E+6]=S.elements[5],T[E+7]=0,T[E+8]=S.elements[6],T[E+9]=S.elements[7],T[E+10]=S.elements[8],T[E+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-E),E):S.toArray(T,E)}function c(S,T,E,C){const A=S.value,_=T+"_"+E;if(Array.isArray(A)){C[_]===void 0&&(C[_]=[]);const y=C[_];let k=!1;for(let U=0;U<A.length;U++)m(A[U],y,U)===!0&&(k=!0);return k}return m(A,C,_)}function m(S,T,E){if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:ArrayBuffer.isView(S)?T[E]=S.slice():T[E]=S.clone(),!0;{const C=T[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function g(S){const T=S.uniforms;let E=0;const C=16;for(let _=0,y=T.length;_<y;_++){const k=Array.isArray(T[_])?T[_]:[T[_]];for(let U=0,O=k.length;U<O;U++){const X=k[U],$=Array.isArray(X.value)?X.value:[X.value],D=Array.isArray(T[_])||Array.isArray(X.value);let K=E;for(let w=0,z=$.length;w<z;w++){const N=$[w],B=v(N,D),G=E%C,fe=G%B.boundary,Ae=G+fe;E+=fe,Ae!==0&&C-Ae<B.storage&&(E+=C-Ae),w===0&&(K=E),E+=B.storage}const I=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new I((E-K)/Float32Array.BYTES_PER_ELEMENT),X.__offset=K}}const A=E%C;return A>0&&(E+=C-A),S.__size=E,S.__cache={},this}function v(S,T){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(S){const T=S.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:l,dispose:f}}const Sm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let on=null;function ym(){return on===null&&(on=new Cl(Sm,16,16,ei,pn),on.name="DFG_LUT",on.minFilter=Ft,on.magFilter=Ft,on.wrapS=yn,on.wrapT=yn,on.generateMipmaps=!1,on.needsUpdate=!0),on}class Em{constructor(e={}){const{canvas:t=Hc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:o=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:c=!1,outputBufferType:m=Gt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=m,p=new Set([Ta,ba,Ea]),f=new Set([Gt,fn,Wi,bi,Ma,Sa]),S=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let C=null,A=null;const _=[],y=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let O=!1,X=null,$=null,D=null,K=null;this._outputColorSpace=Yt;let I=0,w=0,z=null,N=-1,B=null;const G=new ct,fe=new ct;let Ae=null;const J=new ze(0);let pe=0,Me=t.width,Re=t.height,xe=1,Fe=null,dt=null;const Pe=new ct(0,0,Me,Re),Qe=new ct(0,0,Me,Re);let tt=!1;const Ge=new qi,At=new Ca;let mt=!1,Ut=!1;const ot=new it,rn=new Y,vt=new ct,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function Wt(){return z===null?xe:1}let F=n;function Xt(M,L){return t.getContext(M,L)}let rt,at,me,gt,Ce,De,b,x,V,ie,ne,ae,ue,Q,j,le,R,ee,Z,ce,re,oe,Te;try{const M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:o,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_a}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),F===null){const L="webgl2";if(F=Xt(L,M),F===null)throw Xt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(M){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),$e("WebGLRenderer: "+M.message),M}function Be(){rt=new Af(F),rt.init(),re=new fm(F,rt),at=new mf(F,rt,e,re),me=new um(F,rt),at.reversedDepthBuffer&&c&&me.buffers.depth.setReversed(!0),$=F.createFramebuffer(),D=F.createFramebuffer(),K=F.createFramebuffer(),gt=new Cf(F),Ce=new Jp,De=new dm(F,rt,me,Ce,at,re,gt),b=new Tf(U),x=new Ph(F),oe=new ff(F,x),V=new wf(F,x,gt,oe),ie=new Lf(F,V,x,oe,gt),ee=new Pf(F,at,De),j=new gf(Ce),ne=new $p(U,b,rt,at,oe,j),ae=new vm(U,Ce),ue=new jp,Q=new rm(rt),R=new df(U,b,me,ie,g,h),le=new hm(U,ie,at),Te=new Mm(F,gt,at,me),Z=new pf(F,rt,gt),ce=new Rf(F,rt,gt),gt.programs=ne.programs,U.capabilities=at,U.extensions=rt,U.properties=Ce,U.renderLists=ue,U.shadowMap=le,U.state=me,U.info=gt}v!==Gt&&(k=new Df(v,t.width,t.height,l,s,r));const se=new _m(U,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const M=rt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=rt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(M){M!==void 0&&(xe=M,this.setSize(Me,Re,!1))},this.getSize=function(M){return M.set(Me,Re)},this.setSize=function(M,L,q=!0){if(se.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=M,Re=L,t.width=Math.floor(M*xe),t.height=Math.floor(L*xe),q===!0&&(t.style.width=M+"px",t.style.height=L+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(Me*xe,Re*xe).floor()},this.setDrawingBufferSize=function(M,L,q){Me=M,Re=L,xe=q,t.width=Math.floor(M*q),t.height=Math.floor(L*q),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(v===Gt){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(G)},this.getViewport=function(M){return M.copy(Pe)},this.setViewport=function(M,L,q,H){M.isVector4?Pe.set(M.x,M.y,M.z,M.w):Pe.set(M,L,q,H),me.viewport(G.copy(Pe).multiplyScalar(Wt()).round())},this.getScissor=function(M){return M.copy(Qe)},this.setScissor=function(M,L,q,H){M.isVector4?Qe.set(M.x,M.y,M.z,M.w):Qe.set(M,L,q,H),me.scissor(fe.copy(Qe).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(M){me.setScissorTest(tt=M)},this.setOpaqueSort=function(M){Fe=M},this.setTransparentSort=function(M){dt=M},this.getClearColor=function(M){return M.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,q=!0){let H=0;if(M){let W=!1;if(z!==null){const de=z.texture.format;W=p.has(de)}if(W){const de=z.texture.type,Se=f.has(de),he=R.getClearColor(),ve=R.getClearAlpha(),be=he.r,Ue=he.g,He=he.b;Se?(S[0]=be,S[1]=Ue,S[2]=He,S[3]=ve,F.clearBufferuiv(F.COLOR,0,S)):(T[0]=be,T[1]=Ue,T[2]=He,T[3]=ve,F.clearBufferiv(F.COLOR,0,T))}else H|=F.COLOR_BUFFER_BIT}L&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),X=M},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),R.dispose(),ue.dispose(),Q.dispose(),De.dispose(),Ce.dispose(),b.dispose(),ie.dispose(),V.dispose(),oe.dispose(),Te.dispose(),ne.dispose(),se.dispose(),se.removeEventListener("sessionstart",Ba),se.removeEventListener("sessionend",ka),qn.stop()};function we(M){M.preventDefault(),eo("WebGLRenderer: Context Lost."),O=!0}function Oe(){eo("WebGLRenderer: Context Restored."),O=!1;const M=gt.autoReset,L=le.enabled,q=le.autoUpdate,H=le.needsUpdate,W=le.type;Be(),gt.autoReset=M,le.enabled=L,le.autoUpdate=q,le.needsUpdate=H,le.type=W}function ge(M){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function je(M){const L=M.target;L.removeEventListener("dispose",je),Mt(L)}function Mt(M){An(M),Ce.remove(M)}function An(M){const L=Ce.get(M).programs;L!==void 0&&(L.forEach(function(q){ne.releaseProgram(q)}),M.isShaderMaterial&&ne.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,q,H,W,de){L===null&&(L=Ht);const Se=W.isMesh&&W.matrixWorld.determinantAffine()<0,he=ac(M,L,q,H,W);me.setMaterial(H,Se);let ve=q.index,be=1;if(H.wireframe===!0){if(ve=V.getWireframeAttribute(q),ve===void 0)return;be=2}const Ue=q.drawRange,He=q.attributes.position;let ye=Ue.start*be,Ve=(Ue.start+Ue.count)*be;de!==null&&(ye=Math.max(ye,de.start*be),Ve=Math.min(Ve,(de.start+de.count)*be)),ve!==null?(ye=Math.max(ye,0),Ve=Math.min(Ve,ve.count)):He!=null&&(ye=Math.max(ye,0),Ve=Math.min(Ve,He.count));const ft=Ve-ye;if(ft<0||ft===1/0)return;oe.setup(W,H,he,q,ve);let st,nt=Z;if(ve!==null&&(st=x.get(ve),nt=ce,nt.setIndex(st)),W.isMesh)H.wireframe===!0?(me.setLineWidth(H.wireframeLinewidth*Wt()),nt.setMode(F.LINES)):nt.setMode(F.TRIANGLES);else if(W.isLine){let Rt=H.linewidth;Rt===void 0&&(Rt=1),me.setLineWidth(Rt*Wt()),W.isLineSegments?nt.setMode(F.LINES):W.isLineLoop?nt.setMode(F.LINE_LOOP):nt.setMode(F.LINE_STRIP)}else W.isPoints?nt.setMode(F.POINTS):W.isSprite&&nt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))nt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Rt=W._multiDrawStarts,Ee=W._multiDrawCounts,Dt=W._multiDrawCount,Je=ve?x.get(ve).bytesPerElement:1,Yn=Ce.get(H).currentProgram.getUniforms();for(let Ct=0;Ct<Dt;Ct++)Yn.setValue(F,"_gl_DrawID",Ct),nt.render(Rt[Ct]/Je,Ee[Ct])}else if(W.isInstancedMesh)nt.renderInstances(ye,ft,W.count);else if(q.isInstancedBufferGeometry){const Rt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ee=Math.min(q.instanceCount,Rt);nt.renderInstances(ye,ft,Ee)}else nt.render(ye,ft)};function Oa(M,L,q,H){X!==null&&M.isNodeMaterial&&X.setObject(H,M),mt===!0&&j.setState(M,q,!1),M.transparent===!0&&M.side===Sn&&M.forceSinglePass===!1?(M.side=Ot,M.needsUpdate=!0,Ci(M,L,H),M.side=jn,M.needsUpdate=!0,Ci(M,L,H),M.side=Sn):Ci(M,L,H)}this.compile=function(M,L,q=null){q===null&&(q=M),X!==null&&X.renderStart(M,L,q),A=Q.get(q),A.init(L),y.push(A),q.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),M!==q&&M.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),X!==null&&X.updateLights(A.state.lightsArray),Ut=this.localClippingEnabled,mt=j.init(this.clippingPlanes,Ut),mt===!0&&j.setGlobalState(this.clippingPlanes,L),X!==null&&le.render(A.state.shadowsArray,q,L);const H=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const de=W.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){const he=de[Se];Oa(he,q,L,W),H.add(he)}else Oa(de,q,L,W),H.add(de)}),A=y.pop(),X!==null&&X.renderEnd(),H},this.compileAsync=function(M,L,q=null){const H=this.compile(M,L,q);return new Promise(W=>{function de(){if(H.forEach(function(Se){const ve=Ce.get(Se).currentProgram;(ve===void 0||ve.isReady())&&H.delete(Se)}),H.size===0){W(M);return}setTimeout(de,10)}rt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Xs=null;function sc(M){Xs&&Xs(M)}function Ba(){qn.stop()}function ka(){qn.start()}const qn=new zl;qn.setAnimationLoop(sc),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(M){Xs=M,se.setAnimationLoop(M),M===null?qn.stop():qn.start()},se.addEventListener("sessionstart",Ba),se.addEventListener("sessionend",ka),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(M,L);const q=se.enabled===!0&&se.isPresenting===!0,H=k!==null&&(z===null||q)&&k.begin(U,z);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(L),L=se.getCamera()),M.isScene===!0&&M.onBeforeRender(U,M,L,z),A=Q.get(M,y.length),A.init(L),A.state.textureUnits=De.getTextureUnits(),y.push(A),ot.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?At.setFromArrayCamera(L):Ge.setFromProjectionMatrix(ot,nn,L.reversedDepth),Ut=this.localClippingEnabled,mt=j.init(this.clippingPlanes,Ut),C=ue.get(M,_.length),C.init(),_.push(C),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Se=U.xr.getDepthSensingMesh();Se!==null&&qs(Se,L,-1/0,U.sortObjects)}qs(M,L,0,U.sortObjects),C.finish(),X!==null&&X.updateLights(A.state.lightsArray),U.sortObjects===!0&&C.sort(Fe,dt),Vt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Vt&&R.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),mt===!0&&j.beginShadows();const W=A.state.shadowsArray;if(le.render(W,M,L),mt===!0&&j.endShadows(),(H&&k.hasRenderPass())===!1){const Se=C.opaque,he=C.transmissive;if(A.setupLights(),L.isArrayCamera){const ve=L.cameras;if(he.length>0)for(let be=0,Ue=ve.length;be<Ue;be++){const He=ve[be];Ga(Se,he,M,He)}Vt&&R.render(M);for(let be=0,Ue=ve.length;be<Ue;be++){const He=ve[be];za(C,M,He,He.viewport)}}else he.length>0&&Ga(Se,he,M,L),Vt&&R.render(M),za(C,M,L)}z!==null&&w===0&&(De.updateMultisampleRenderTarget(z),De.updateRenderTargetMipmap(z)),H&&k.end(U),M.isScene===!0&&M.onAfterRender(U,M,L),oe.resetDefaultState(),N=-1,B=null,y.pop(),y.length>0?(A=y[y.length-1],De.setTextureUnits(A.state.textureUnits),mt===!0&&j.setGlobalState(U.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,X!==null&&X.renderEnd()};function qs(M,L,q,H){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){const Se=L.isArrayCamera?At:Ge;if(!M.frustumCulled||M.intersectsFrustum(Se)){H&&vt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ot);const he=ie.update(M),ve=M.material;ve.visible&&C.push(M,he,ve,q,vt.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){const Se=L.isArrayCamera?At:Ge;if(!M.frustumCulled||M.intersectsFrustum(Se)){const he=ie.update(M),ve=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),vt.copy(M.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),vt.copy(he.boundingSphere.center)),vt.applyMatrix4(M.matrixWorld).applyMatrix4(ot)),Array.isArray(ve)){const be=he.groups;for(let Ue=0,He=be.length;Ue<He;Ue++){const ye=be[Ue],Ve=ve[ye.materialIndex];Ve&&Ve.visible&&C.push(M,he,Ve,q,vt.z,ye,L)}}else ve.visible&&C.push(M,he,ve,q,vt.z,null,L)}}}const de=M.children;for(let Se=0,he=de.length;Se<he;Se++)qs(de[Se],L,q,H)}function za(M,L,q,H){const{opaque:W,transmissive:de,transparent:Se}=M;A.setupLightsView(q),mt===!0&&j.setGlobalState(U.clippingPlanes,q),H&&me.viewport(G.copy(H)),W.length>0&&Qi(W,L,q),de.length>0&&Qi(de,L,q),Se.length>0&&Qi(Se,L,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ga(M,L,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){const ye=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new dn(1,1,{generateMipmaps:!0,type:ye?pn:Gt,minFilter:Bn,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}const de=A.state.transmissionRenderTarget[H.id],Se=H.viewport||G;de.setSize(Se.z*U.transmissionResolutionScale,Se.w*U.transmissionResolutionScale);const he=U.getRenderTarget(),ve=U.getActiveCubeFace(),be=U.getActiveMipmapLevel();U.setRenderTarget(de),U.getClearColor(J),pe=U.getClearAlpha(),pe<1&&U.setClearColor(16777215,.5),U.clear(),Vt&&R.render(q);const Ue=U.toneMapping;U.toneMapping=En;const He=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),mt===!0&&j.setGlobalState(U.clippingPlanes,H),Qi(M,q,H),De.updateMultisampleRenderTarget(de),De.updateRenderTargetMipmap(de),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ve=0,ft=L.length;Ve<ft;Ve++){const st=L[Ve],{object:nt,geometry:Rt,material:Ee,group:Dt}=st;if(Ee.side===Sn&&nt.layers.test(H.layers)){const Je=Ee.side;Ee.side=Ot,Ee.needsUpdate=!0,Ha(nt,q,H,Rt,Ee,Dt),Ee.side=Je,Ee.needsUpdate=!0,ye=!0}}ye===!0&&(De.updateMultisampleRenderTarget(de),De.updateRenderTargetMipmap(de))}U.setRenderTarget(he,ve,be),U.setClearColor(J,pe),He!==void 0&&(H.viewport=He),U.toneMapping=Ue}function Qi(M,L,q){const H=L.isScene===!0?L.overrideMaterial:null;for(let W=0,de=M.length;W<de;W++){const Se=M[W],{object:he,geometry:ve,group:be}=Se;let Ue=Se.material;Ue.allowOverride===!0&&H!==null&&(Ue=H),he.layers.test(q.layers)&&Ha(he,L,q,ve,Ue,be)}}function Ha(M,L,q,H,W,de){X!==null&&W.isNodeMaterial&&X.setObject(M,W),M.onBeforeRender(U,L,q,H,W,de),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(U,L,q,H,M,de),W.transparent===!0&&W.side===Sn&&W.forceSinglePass===!1?(W.side=Ot,W.needsUpdate=!0,U.renderBufferDirect(q,L,H,W,M,de),W.side=jn,W.needsUpdate=!0,U.renderBufferDirect(q,L,H,W,M,de),W.side=Sn):U.renderBufferDirect(q,L,H,W,M,de),M.onAfterRender(U,L,q,H,W,de)}function Va(M){let L=0;for(const q of M)q.texture!==null&&L++;return L}function Ci(M,L,q){L.isScene!==!0&&(L=Ht);const H=Ce.get(M),W=A.state.lights,de=A.state.shadowsArray,Se=W.state.version,he=ne.getParameters(M,W.state,de,L,q,A.state.lightProbeGridArray),ve=ne.getProgramCacheKey(he);let be=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;const Ue=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=b.get(M.envMap||H.environment,Ue),H.envMapRotation=H.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,be===void 0&&(M.addEventListener("dispose",je),be=new Map,H.programs=be,H.programVariants=new Map);let He=be.get(ve);if(He!==void 0){if(H.currentProgram===He&&H.lightsStateVersion===Se)return Xa(M,he),He}else he.uniforms=ne.getUniforms(M),X!==null&&M.isNodeMaterial&&X.build(M,q,he),M.onBeforeCompile(he,U),He=ne.acquireProgram(he,ve),be.set(ve,He),H.uniforms=he.uniforms;const ye=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ye.clippingPlanes=j.uniform),Xa(M,he),H.needsLights=lc(M),H.lightsStateVersion=Se,H.needsLights&&(ye.ambientLightColor.value=W.state.ambient,ye.lightProbe.value=W.state.probe,ye.sunLights.value=W.state.sun,ye.sunLightShadows.value=W.state.sunShadow,ye.directionalLights.value=W.state.directional,ye.directionalLightShadows.value=W.state.directionalShadow,ye.spotLights.value=W.state.spot,ye.spotLightShadows.value=W.state.spotShadow,ye.rectAreaLights.value=W.state.rectArea,ye.ltc_1.value=W.state.rectAreaLTC1,ye.ltc_2.value=W.state.rectAreaLTC2,ye.pointLights.value=W.state.point,ye.pointLightShadows.value=W.state.pointShadow,ye.hemisphereLights.value=W.state.hemi,ye.sunShadowMatrix.value=W.state.sunShadowMatrix,ye.sunShadowCascade.value=W.state.sunShadowCascade,ye.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ye.spotLightMatrix.value=W.state.spotLightMatrix,ye.spotLightMap.value=W.state.spotLightMap,ye.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Va(A.state.lightProbeGridArray),H.currentProgram=He,H.uniformsList=null,He}function rc(M,L,q,H,W){const de=Ce.get(M),Se=de.currentProgram.id+","+H+","+W;let he=de.programVariants.get(Se);return he===void 0?(he=Ci(M,L,q),de.programVariants.set(Se,he)):(de.currentProgram=he,de.uniformsList=null,de.outputColorSpace=H,de.toneMapping=W),he}function Wa(M){if(M.uniformsList===null){const L=M.currentProgram.getUniforms();M.uniformsList=Ps.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Xa(M,L){const q=Ce.get(M);q.outputColorSpace=L.outputColorSpace,q.batching=L.batching,q.batchingColor=L.batchingColor,q.instancing=L.instancing,q.instancingColor=L.instancingColor,q.instancingMorph=L.instancingMorph,q.skinning=L.skinning,q.morphTargets=L.morphTargets,q.morphNormals=L.morphNormals,q.morphColors=L.morphColors,q.morphTargetsCount=L.morphTargetsCount,q.numClippingPlanes=L.numClippingPlanes,q.numIntersection=L.numClipIntersection,q.vertexAlphas=L.vertexAlphas,q.vertexTangents=L.vertexTangents,q.toneMapping=L.toneMapping}function ac(M,L,q,H,W){L.isScene!==!0&&(L=Ht),De.resetTextureUnits();const de=L.fog,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,he=z===null?U.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:We.workingColorSpace,ve=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,be=b.get(H.envMap||Se,ve),Ue=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,He=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ye=!!q.morphAttributes.position,Ve=!!q.morphAttributes.normal,ft=!!q.morphAttributes.color;let st=En;H.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(st=U.toneMapping);const nt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Rt=nt!==void 0?nt.length:0,Ee=Ce.get(H),Dt=A.state.lights;if(mt===!0&&(Ut===!0||M!==B)){const lt=M===B&&H.id===N;j.setState(H,M,lt)}let Je=!1,Yn=!1;H.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Dt.state.version||W.isBatchedMesh&&Ee.batching===!1||!W.isBatchedMesh&&Ee.batching===!0||W.isBatchedMesh&&Ee.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ee.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ee.instancing===!1||!W.isInstancedMesh&&Ee.instancing===!0||W.isSkinnedMesh&&Ee.skinning===!1||!W.isSkinnedMesh&&Ee.skinning===!0||W.isInstancedMesh&&Ee.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ee.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ee.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ee.instancingMorph===!1&&W.morphTexture!==null||Ee.envMap!==be||H.fog===!0&&Ee.fog!==de||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==j.numPlanes||Ee.numIntersection!==j.numIntersection)||Ee.vertexAlphas!==Ue||Ee.vertexTangents!==He||Ee.morphTargets!==ye||Ee.morphNormals!==Ve||Ee.morphColors!==ft||Ee.morphTargetsCount!==Rt||Ee.numLightProbeGrids!==Va(A.state.lightProbeGridArray)?Je=!0:(Ee.outputColorSpace!==he||Ee.toneMapping!==st)&&(Yn=!0):(Je=!0,Ee.__version=H.version);let Ct=Ee.currentProgram;(Je===!0||Yn===!0)&&(Ct=Yn===!0?rc(H,L,W,he,st):Ci(H,L,W),X&&H.isNodeMaterial&&X.onUpdateProgram(H,Ct,Ee));let ji=!1,wn=!1,Kn=!1;const Ye=Ct.getUniforms(),wt=Ee.uniforms;if(me.useProgram(Ct.program)&&(ji=!0,wn=!0,Kn=!0),H.id!==N&&(N=H.id,wn=!0),ji||B!==M){me.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ye.setValue(F,"projectionMatrix",M.projectionMatrix),Ye.setValue(F,"viewMatrix",M.matrixWorldInverse);const St=Ye.map.cameraPosition;St!==void 0&&St.setValue(F,rn.setFromMatrixPosition(M.matrixWorld)),at.logarithmicDepthBuffer&&Ye.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ye.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),B!==M&&(B=M,wn=!0,Kn=!0)}if(Ee.needsLights&&(Dt.state.sunShadowMap.length>0&&Ye.setValue(F,"sunShadowMap",Dt.state.sunShadowMap,De),Dt.state.directionalShadowMap.length>0&&Ye.setValue(F,"directionalShadowMap",Dt.state.directionalShadowMap,De),Dt.state.spotShadowMap.length>0&&Ye.setValue(F,"spotShadowMap",Dt.state.spotShadowMap,De),Dt.state.pointShadowMap.length>0&&Ye.setValue(F,"pointShadowMap",Dt.state.pointShadowMap,De)),W.isSkinnedMesh){Ye.setOptional(F,W,"bindMatrix"),Ye.setOptional(F,W,"bindMatrixInverse");const lt=W.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),Ye.setValue(F,"boneTexture",lt.boneTexture,De))}W.isBatchedMesh&&(Ye.setOptional(F,W,"batchingTexture"),Ye.setValue(F,"batchingTexture",W._matricesTexture,De),Ye.setOptional(F,W,"batchingIdTexture"),Ye.setValue(F,"batchingIdTexture",W._indirectTexture,De),Ye.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Ye.setValue(F,"batchingColorTexture",W._colorsTexture,De));const Zt=q.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&ee.update(W,q,Ct),(wn||Ee.receiveShadow!==W.receiveShadow)&&(Ee.receiveShadow=W.receiveShadow,Ye.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null&&(wt.envMapIntensity.value=L.environmentIntensity),wt.dfgLUT!==void 0&&(wt.dfgLUT.value=ym()),wn){if(Ye.setValue(F,"toneMappingExposure",U.toneMappingExposure),Ee.needsLights&&oc(wt,Kn),de&&H.fog===!0&&ae.refreshFogUniforms(wt,de),ae.refreshMaterialUniforms(wt,H,xe,Re,A.state.transmissionRenderTarget[M.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const lt=E;let St=0;for(const mn of A.state.lightProbeGridArray)mn.texture!==null&&(lt.textures[St]=mn.texture,lt.min[St]=mn.boundingBox.min,lt.max[St]=mn.boundingBox.max,lt.resolution[St]=mn.resolution,St++);for(const mn in lt)lt[mn].length=St;wt.probesSH.value=lt.textures,wt.probesMin.value=lt.min,wt.probesMax.value=lt.max,wt.probesResolution.value=lt.resolution}Ps.upload(F,Wa(Ee),wt,De)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ps.upload(F,Wa(Ee),wt,De),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ye.setValue(F,"center",W.center),Ye.setValue(F,"modelViewMatrix",W.modelViewMatrix),Ye.setValue(F,"normalMatrix",W.normalMatrix),Ye.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const lt=H.uniformsGroups;for(let St=0,mn=lt.length;St<mn;St++){const Ya=lt[St];Te.update(Ya,Ct),Te.bind(Ya,Ct)}}return Ct}function oc(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function lc(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(M,L,q){const H=Ce.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ce.get(M.texture).__webglTexture=L,Ce.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){const q=Ce.get(M);q.__webglFramebuffer=L,q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,q=0){z=M,I=L,w=q;let H=null,W=!1,de=!1;if(M){const he=Ce.get(M);if(he.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(F.FRAMEBUFFER,he.__webglFramebuffer),G.copy(M.viewport),fe.copy(M.scissor),Ae=M.scissorTest,me.viewport(G),me.scissor(fe),me.setScissorTest(Ae),N=-1;return}else if(he.__webglFramebuffer===void 0)De.setupRenderTarget(M);else if(he.__hasExternalTextures)De.rebindTextures(M,Ce.get(M.texture).__webglTexture,Ce.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ue=M.depthTexture;if(he.__boundDepthTexture!==Ue){if(Ue!==null&&Ce.has(Ue)&&(M.width!==Ue.image.width||M.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(M)}}const ve=M.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(de=!0);const be=Ce.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(be[L])?H=be[L][q]:H=be[L],W=!0):M.samples>0&&De.useMultisampledRTT(M)===!1?H=Ce.get(M).__webglMultisampledFramebuffer:Array.isArray(be)?H=be[q]:H=be,G.copy(M.viewport),fe.copy(M.scissor),Ae=M.scissorTest}else G.copy(Pe).multiplyScalar(xe).floor(),fe.copy(Qe).multiplyScalar(xe).floor(),Ae=tt;if(q!==0&&(H=$),me.bindFramebuffer(F.FRAMEBUFFER,H)&&me.drawBuffers(M,H),me.viewport(G),me.scissor(fe),me.setScissorTest(Ae),W){const he=Ce.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,he.__webglTexture,q)}else if(de){const he=L;for(let ve=0;ve<M.textures.length;ve++){const be=Ce.get(M.textures[ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ve,be.__webglTexture,q,he)}}else if(M!==null&&q!==0){const he=Ce.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,he.__webglTexture,q)}N=-1};function qa(M){const L=Ce.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=at.textureFormatReadable(M.format),L.__typeReadable=at.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,q,H,W,de,Se,he=0){if(!(M&&M.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ce.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve){me.bindFramebuffer(F.FRAMEBUFFER,ve);try{const be=M.textures[he],Ue=be.format,He=be.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);const ye=qa(be);if(ye.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-H&&q>=0&&q<=M.height-W&&F.readPixels(L,q,H,W,re.convert(Ue),re.convert(He),de)}finally{const be=z!==null?Ce.get(z).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(M,L,q,H,W,de,Se,he=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ce.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve)if(L>=0&&L<=M.width-H&&q>=0&&q<=M.height-W){me.bindFramebuffer(F.FRAMEBUFFER,ve);const be=M.textures[he],Ue=be.format,He=be.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);const ye=qa(be);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ve=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.bufferData(F.PIXEL_PACK_BUFFER,de.byteLength,F.STREAM_READ),F.readPixels(L,q,H,W,re.convert(Ue),re.convert(He),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const ft=z!==null?Ce.get(z).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,ft);const st=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Vc(F,st,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,de),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ve),F.deleteSync(st),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,q=0){const H=Math.pow(2,-q),W=Math.floor(M.image.width*H),de=Math.floor(M.image.height*H),Se=L!==null?L.x:0,he=L!==null?L.y:0;De.setTexture2D(M,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Se,he,W,de),me.unbindTexture()},this.copyTextureToTexture=function(M,L,q=null,H=null,W=0,de=0){let Se,he,ve,be,Ue,He,ye,Ve,ft;const st=M.isCompressedTexture?M.mipmaps[de]:M.image;if(q!==null)Se=q.max.x-q.min.x,he=q.max.y-q.min.y,ve=q.isBox3?q.max.z-q.min.z:1,be=q.min.x,Ue=q.min.y,He=q.isBox3?q.min.z:0;else{const Ye=Math.pow(2,-W);Se=Math.floor(st.width*Ye),he=Math.floor(st.height*Ye),M.isDataArrayTexture?ve=st.depth:M.isData3DTexture?ve=Math.floor(st.depth*Ye):ve=1,be=0,Ue=0,He=0}H!==null?(ye=H.x,Ve=H.y,ft=H.z):(ye=0,Ve=0,ft=0);const nt=re.convert(L.format),Rt=re.convert(L.type);let Ee;L.isData3DTexture?(De.setTexture3D(L,0),Ee=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(De.setTexture2DArray(L,0),Ee=F.TEXTURE_2D_ARRAY):(De.setTexture2D(L,0),Ee=F.TEXTURE_2D),me.activeTexture(F.TEXTURE0),me.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),me.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),me.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);const Dt=me.getParameter(F.UNPACK_ROW_LENGTH),Je=me.getParameter(F.UNPACK_IMAGE_HEIGHT),Yn=me.getParameter(F.UNPACK_SKIP_PIXELS),Ct=me.getParameter(F.UNPACK_SKIP_ROWS),ji=me.getParameter(F.UNPACK_SKIP_IMAGES);me.pixelStorei(F.UNPACK_ROW_LENGTH,st.width),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,st.height),me.pixelStorei(F.UNPACK_SKIP_PIXELS,be),me.pixelStorei(F.UNPACK_SKIP_ROWS,Ue),me.pixelStorei(F.UNPACK_SKIP_IMAGES,He);const wn=M.isDataArrayTexture||M.isData3DTexture,Kn=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){const Ye=Ce.get(M),wt=Ce.get(L),Zt=Ce.get(Ye.__renderTarget),lt=Ce.get(wt.__renderTarget);me.bindFramebuffer(F.READ_FRAMEBUFFER,Zt.__webglFramebuffer),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let St=0;St<ve;St++)wn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(M).__webglTexture,W,He+St),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(L).__webglTexture,de,ft+St)),F.blitFramebuffer(be,Ue,be+Se,Ue+he,ye,Ve,ye+Se,Ve+he,F.DEPTH_BUFFER_BIT,F.NEAREST);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Ce.has(M)){const Ye=Ce.get(M),wt=Ce.get(L);me.bindFramebuffer(F.READ_FRAMEBUFFER,D),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,K);for(let Zt=0;Zt<ve;Zt++)wn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ye.__webglTexture,W,He+Zt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ye.__webglTexture,W),Kn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wt.__webglTexture,de,ft+Zt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wt.__webglTexture,de),W!==0?F.blitFramebuffer(be,Ue,be+Se,Ue+he,ye,Ve,ye+Se,Ve+he,F.COLOR_BUFFER_BIT,F.NEAREST):Kn?F.copyTexSubImage3D(Ee,de,ye,Ve,ft+Zt,be,Ue,Se,he):F.copyTexSubImage2D(Ee,de,ye,Ve,be,Ue,Se,he);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Kn?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(Ee,de,ye,Ve,ft,Se,he,ve,nt,Rt,st.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(Ee,de,ye,Ve,ft,Se,he,ve,nt,st.data):F.texSubImage3D(Ee,de,ye,Ve,ft,Se,he,ve,nt,Rt,st):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,de,ye,Ve,Se,he,nt,Rt,st.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,de,ye,Ve,st.width,st.height,nt,st.data):F.texSubImage2D(F.TEXTURE_2D,de,ye,Ve,Se,he,nt,Rt,st);me.pixelStorei(F.UNPACK_ROW_LENGTH,Dt),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Je),me.pixelStorei(F.UNPACK_SKIP_PIXELS,Yn),me.pixelStorei(F.UNPACK_SKIP_ROWS,Ct),me.pixelStorei(F.UNPACK_SKIP_IMAGES,ji),de===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(Ee),me.unbindTexture()},this.initRenderTarget=function(M){Ce.get(M).__webglFramebuffer===void 0&&De.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?De.setTextureCube(M,0):M.isData3DTexture?De.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?De.setTexture2DArray(M,0):De.setTexture2D(M,0),me.unbindTexture()},this.resetState=function(){I=0,w=0,z=null,me.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}}const Zo={koko:{id:"koko",name:"Koko",type:"Pfadfinder",ability:"Klettern",texture:"monkey-brown",baseHp:28,baseAtk:9,catchRate:.45,moves:[{name:"Tackle",power:8,type:"Normal"},{name:"Bananenwurf",power:11,type:"Normal"},{name:"Kraulen",power:3,calmBonus:20,type:"Herz"}]},bambusbueffel:{id:"bambusbueffel",name:"Bambusbüffel",type:"Dschungel",ability:"Rasten",texture:"monkey-leaf",baseHp:32,baseAtk:9,catchRate:.42,moves:[{name:"Rankenhieb",power:8,type:"Dschungel"},{name:"Bambusstoß",power:11,type:"Dschungel"}]},nebelkapuziner:{id:"nebelkapuziner",name:"Nebelkapuziner",type:"Nebel",ability:"Nebel lösen",texture:"monkey-nebula",baseHp:28,baseAtk:9,catchRate:.38,moves:[{name:"Schattenhüpfer",power:8,type:"Nebel"},{name:"Nebelschleier",power:11,type:"Nebel"}]},glutmakak:{id:"glutmakak",name:"Glutmakak",type:"Glut",ability:"Fackel",texture:"monkey-ember",baseHp:30,baseAtk:11,catchRate:.35,moves:[{name:"Funkenflug",power:9,type:"Glut"},{name:"Glutpeitsche",power:12,type:"Glut"}]},welli:{id:"welli",name:"Welli",type:"Wasser",ability:"Floßsegeln",texture:"monkey-aqua",baseHp:27,baseAtk:8,catchRate:.44,moves:[{name:"Platscher",power:7,type:"Wasser"},{name:"Aquaknarre",power:11,type:"Wasser"}]},flatterkong:{id:"flatterkong",name:"Flatterkong",type:"Flug",ability:"Fliegen",texture:"monkey-sky",baseHp:30,baseAtk:10,catchRate:.85,moves:[{name:"Flügelschlag",power:9,type:"Normal"},{name:"Sturzflug",power:12,type:"Normal"},{name:"Rückenwind",power:4,calmBonus:25,type:"Herz"}]},moosruecken:{id:"moosruecken",name:"Moosrücken-Kong",type:"Legendär · Dschungel",ability:"Urwald-Ruf",texture:"legend-moss",legendary:!0,baseHp:56,baseAtk:12,catchRate:.28,moves:[{name:"Rankenbeben",power:12,type:"Dschungel"},{name:"Mooswand",power:10,type:"Dschungel"}]},nebelmandrill:{id:"nebelmandrill",name:"Nebelgeist-Mandrill",type:"Legendär · Nebel",ability:"Traumschleier",texture:"legend-mist",legendary:!0,baseHp:64,baseAtk:13,catchRate:.24,moves:[{name:"Geisterhauch",power:13,type:"Nebel"},{name:"Traumnebel",power:11,type:"Nebel"}]},aschegorilla:{id:"aschegorilla",name:"Aschekronen-Gorilla",type:"Legendär · Glut",ability:"Herzfeuer",texture:"legend-ember",legendary:!0,baseHp:76,baseAtk:15,catchRate:.2,moves:[{name:"Vulkanfaust",power:15,type:"Glut"},{name:"Kronenfeuer",power:13,type:"Glut"}]}};function Jl(i,e=5){const t=Zo[i]??Zo.koko,n=t.baseHp+(e-1)*4;return{uid:`${i}-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,speciesId:t.id,name:t.name,type:t.type,ability:t.ability,texture:t.texture,legendary:!!t.legendary,level:e,xp:0,nextXp:e*20,maxHp:n,hp:n,atk:t.baseAtk+(e-1)*2,catchRate:t.catchRate,moves:t.moves}}function Os(i){for(const e of i)e.hp=e.maxHp}function bm(){return{team:[Jl("koko",5)],bananas:8,kongballs:12,fibers:new Set,tablets:new Set,tamedMapMonkeys:new Set,talkedNpcs:new Set,defeatedBosses:new Set,completedQuests:new Set,visitedTowns:new Set(["momo-kai"]),clearedBlockades:new Set,introSeen:!1}}const ma=[{id:"q1-ruf",title:"Der Ruf der Insel",desc:"Sprich mit dem Dorfältesten am Süd-Steg von Momo Kai.",rewardText:"+3 Gold-Bananen, +4 Kong-Bälle",check:i=>i.talkedNpcs.has("aeltester"),progress:i=>i.talkedNpcs.has("aeltester")?"1/1":"0/1",reward:i=>{i.bananas+=3,i.kongballs+=4}},{id:"q2-vertrauen",title:"Dschungel-Vertrauen",desc:"Gewinne das Vertrauen von mindestens 2 Kongmon im Team.",rewardText:"+5 Kong-Bälle",check:i=>i.team.length>=2,progress:i=>`${Math.min(2,i.team.length)}/2`,reward:i=>{i.kongballs+=5}},{id:"q3-grotte",title:"Wächter der Bauchhöhlen-Grotte",desc:"Betritt die Bauchhöhlen-Grotte im Bambushain und stelle dich dem legendären Moosrücken-Kong.",rewardText:"+5 Gold-Bananen, +5 Kong-Bälle",check:i=>i.defeatedBosses.has("boss-moos"),progress:i=>i.defeatedBosses.has("boss-moos")?"1/1":"0/1",reward:i=>{i.bananas+=5,i.kongballs+=5}},{id:"q4-wakou",title:"Geheimnis der Nebelklippen",desc:"Lies 2 Kongschrift-Tafeln und besiege oder zähme den Nebelgeist-Mandrill in der Nebel-Krypta.",rewardText:"+6 Gold-Bananen, +6 Kong-Bälle",check:i=>i.tablets.size>=2&&i.defeatedBosses.has("boss-nebel"),progress:i=>`Tafeln ${Math.min(2,i.tablets.size)}/2 · Boss ${i.defeatedBosses.has("boss-nebel")?"1/1":"0/1"}`,reward:i=>{i.bananas+=6,i.kongballs+=6}},{id:"q5-krone",title:"Die Krone der Kronen",desc:"Sammle 3 Kronenfasern und stelle dich dem Aschekronen-Gorilla im Glut-Tempel auf Afu Rangi.",rewardText:"Legende von Konga Kao vollendet!",check:i=>i.fibers.size>=3&&i.defeatedBosses.has("boss-asche"),progress:i=>`Fasern ${Math.min(3,i.fibers.size)}/3 · Boss ${i.defeatedBosses.has("boss-asche")?"1/1":"0/1"}`,reward:()=>{}}];function Tm(i){const e=[];for(const t of ma)!i.completedQuests.has(t.id)&&t.check(i)&&(i.completedQuests.add(t.id),t.reward(i),e.push(t));return e}const Un=1e3,Fn=1e3,ht=.65,te={WATER:0,SAND:1,GRASS:2,TALL_GRASS:3,PATH:4,WOOD_BRIDGE:5,ROCK:6,LAVA:7,TREE_OAK:8,PALM:9,BAMBOO:10,FLOWER:11,LANTERN:12,SHRINE_FLOOR:13,BUSH:14,SHRUB:15,TREE_JUNGLE:16,TREE_PINE:17,COBBLE:18,TREE_FRUIT:19,FENCE:20,FARM_WHEAT:21,FARM_BERRY:22,FEST_POLE:23},$o=new Set([te.WATER,te.LAVA,te.TREE_OAK,te.PALM,te.BAMBOO,te.BUSH,te.TREE_JUNGLE,te.TREE_PINE,te.TREE_FRUIT,te.FENCE,te.FEST_POLE]);function zn(i,e){let t=i*374761393+e*668265263^1542469173;return t=(t^t>>13)*1274126177,((t^t>>16)>>>0)/4294967296}function Si(i,e,t){const n=i/t,s=e/t,r=Math.floor(n),a=Math.floor(s),l=n-r,h=s-a,o=l*l*(3-2*l),d=h*h*(3-2*h),u=zn(r,a),c=zn(r+1,a),m=zn(r,a+1),g=zn(r+1,a+1);return u+(c-u)*o+(m-u)*d+(u-c-m+g)*o*d}function Am(i,e){return Si(i,e,64)*.55+Si(i,e,24)*.3+Si(i,e,9)*.15}const La=[{id:"momo-kai",name:"Momo Kai (Fischerdorf)",cx:500,cz:880,r:19,elev:1,floor:te.SAND,spawnX:500,spawnZ:885},{id:"bambus-dorf",name:"Bambushain-Dorf",cx:500,cz:836,r:17,elev:2,floor:te.GRASS,spawnX:500,spawnZ:840},{id:"korallia",name:"Hafenstadt Korallia",cx:448,cz:836,r:20,elev:1,floor:te.COBBLE,spawnX:448,spawnZ:842},{id:"wakou",name:"Klippenstadt Wakou",cx:500,cz:794,r:18,elev:4,floor:te.COBBLE,spawnX:500,spawnZ:798},{id:"nguru",name:"Wurzelstadt Nguru",cx:550,cz:794,r:17,elev:5,floor:te.WOOD_BRIDGE,spawnX:550,spawnZ:798},{id:"afu-rangi",name:"Vulkanfestung Afu Rangi",cx:500,cz:752,r:18,elev:7,floor:te.ROCK,spawnX:500,spawnZ:756}],Yi=[{id:"lab",name:"Kongmon-Labor",style:"stilt",x1:489,z1:869,x2:494,z2:873,doorX:491,doorZ:873,exitSpawnX:491,exitSpawnZ:875},{id:"momo-mart",name:"Stelzen-Markt",style:"harbor",x1:505,z1:869,x2:509,z2:873,doorX:507,doorZ:873,exitSpawnX:507,exitSpawnZ:875},{id:"house",name:"Fischerhütte",style:"stilt",x1:489,z1:882,x2:494,z2:886,doorX:491,doorZ:886,exitSpawnX:491,exitSpawnZ:888},{id:"bambus-pav",name:"Bambus-Pavillon",style:"bamboo",x1:491,z1:828,x2:495,z2:832,doorX:493,doorZ:832,exitSpawnX:493,exitSpawnZ:834},{id:"bambus-barn",name:"Ernte-Scheune",style:"bamboo",x1:505,z1:828,x2:509,z2:832,doorX:507,doorZ:832,exitSpawnX:507,exitSpawnZ:834},{id:"kor-hall",name:"Rathaus Korallia",style:"harbor",x1:438,z1:827,x2:445,z2:831,doorX:442,doorZ:831,exitSpawnX:442,exitSpawnZ:833},{id:"kor-h1",name:"Kontor West",style:"harbor",x1:437,z1:839,x2:441,z2:842,doorX:439,doorZ:842,exitSpawnX:439,exitSpawnZ:844},{id:"kor-h2",name:"Kontor Ost",style:"harbor",x1:453,z1:828,x2:457,z2:831,doorX:455,doorZ:831,exitSpawnX:455,exitSpawnZ:833},{id:"wakou-hut",name:"Klippen-Zuflucht",style:"cliff",x1:491,z1:786,x2:495,z2:790,doorX:493,doorZ:790,exitSpawnX:493,exitSpawnZ:792},{id:"wakou-inn",name:"Laternen-Haus",style:"cliff",x1:505,z1:786,x2:509,z2:790,doorX:507,doorZ:790,exitSpawnX:507,exitSpawnZ:792},{id:"nguru-hut",name:"Wurzel-Handel",style:"canopy",x1:541,z1:786,x2:546,z2:790,doorX:543,doorZ:790,exitSpawnX:543,exitSpawnZ:792},{id:"afu-forge",name:"Vulkan-Schmiede",style:"forge",x1:490,z1:744,x2:495,z2:748,doorX:492,doorZ:748,exitSpawnX:492,exitSpawnZ:750}],Ql=[{id:"grotte",name:"Bauchhöhlen-Grotte",x:486,z:836,exitSpawnX:486,exitSpawnZ:838,color:5824656},{id:"krypta",name:"Nebel-Krypta (Wakou)",x:486,z:794,exitSpawnX:486,exitSpawnZ:796,color:7915775},{id:"gluttempel",name:"Glut-Tempel (Afu Rangi)",x:500,z:738,exitSpawnX:500,exitSpawnZ:740,color:16742448}],jl=[{kind:"fountain",x:496,z:878},{kind:"market",x:504,z:877,color:15222856},{kind:"market",x:507,z:877,color:3705056},{kind:"festival",x:505,z:884},{kind:"playground",x:486,z:880},{kind:"camp",x:505,z:856},{kind:"fountain",x:496,z:839},{kind:"market",x:504,z:839,color:4765784},{kind:"camp",x:476,z:839},{kind:"fountain",x:444,z:840},{kind:"festival",x:452,z:840},{kind:"market",x:442,z:833,color:15771696},{kind:"market",x:453,z:833,color:3705056},{kind:"playground",x:434,z:840},{kind:"lighthouse",x:441,z:848},{kind:"fountain",x:496,z:798},{kind:"festival",x:505,z:798},{kind:"camp",x:527,z:798},{kind:"camp",x:505,z:768}],ga=[{id:"blk-momo-north",questId:"q1-ruf",kind:"guard",x:500,z:859,altX:522,altZ:859,clearMsg:"Brücken-Wächter Tobi tritt zur Seite! Der Weg ins Bambushain-Dorf ist jetzt frei!",blockedMsg:["Brücken-Wächter Tobi: „Halt! Hol dir zuerst beim Dorfältesten in Momo Kai deinen ersten Auftrag, bevor du die Nordbrücke überquerst!“"]},{id:"blk-korallia-west",questId:"q2-vertrauen",kind:"bamboo",x:474,z:836,clearMsg:"Deine Kongmon räumen die dicken Bambusstämme beiseite! Der Weg nach Hafenstadt Korallia ist jetzt frei!",blockedMsg:["Dicke Bambusstämme versperren die Westbrücke nach Korallia! Mit mindestens 2 Kongmon im Team könnt ihr sie gemeinsam wegräumen."]},{id:"blk-wakou-north",questId:"q3-grotte",kind:"boulder",x:500,z:815,altX:448,altZ:815,clearMsg:"Der Felssturz am Nordpass hat sich gelöst! Der Aufstieg nach Klippenstadt Wakou ist jetzt frei!",blockedMsg:["Ein gewaltiger Felssturz blockiert den Pass nach Wakou! Besiege oder zähme zuerst den Moosrücken-Kong in der Bauchhöhlen-Grotte."]},{id:"blk-afu-north",questId:"q4-wakou",kind:"ember",x:500,z:770,altX:550,altZ:770,clearMsg:"Vulkan-Wache Kaito öffnet das Tor! Der Weg zur Vulkanfestung Afu Rangi ist jetzt frei!",blockedMsg:["Vulkan-Wache Kaito: „Nur wer 2 Kongschrift-Tafeln gelesen und die Nebel-Krypta bezwungen hat, darf zum Glut-Tempel aufsteigen!“"]}];function Jo(i,e,t){for(const n of ga)if(!t?.completedQuests?.has(n.questId)&&(Math.abs(i-n.x)<=1&&e===n.z||n.altX!==void 0&&Math.abs(i-n.altX)<=1&&e===n.altZ))return n;return null}function Bs(i,e){for(const t of Yi)if(i>=t.x1&&i<=t.x2&&e>=t.z1&&e<=t.z2)return!(i===t.doorX&&e===t.doorZ);for(const t of jl)if(t.kind==="fountain"||t.kind==="lighthouse"){if(Math.abs(i-t.x)<=1&&Math.abs(e-t.z)<=1)return!0}else if(t.kind==="festival"){if(Math.abs(i-t.x)<=1&&Math.abs(e-t.z)<=1)return!0}else if(t.kind==="playground"){if(i>=t.x-1&&i<=t.x+1&&Math.abs(e-t.z)<=1)return!0}else if(t.kind==="market"){if(Math.abs(i-t.x)<=1&&e===t.z)return!0}else if(t.kind==="camp"&&Math.abs(i-t.x)<=1&&Math.abs(e-t.z)<=1)return!0;for(const t of Ql)if(Math.abs(i-t.x)<=2&&(e===t.z||e===t.z-1))return!(i===t.x&&e===t.z);return!1}function wm(){return{width:Un,height:Fn,buildings:Yi,portals:Ql,monkeys:[{id:"welli-beach",speciesId:"welli",level:4,wild:!0,name:"Welli",texture:"monkey-aqua",x:518,z:896},{id:"welli-kor",speciesId:"welli",level:5,wild:!0,name:"Welli",texture:"monkey-aqua",x:424,z:845},{id:"bambus-1",speciesId:"bambusbueffel",level:5,wild:!0,name:"Bambusbüffel",texture:"monkey-leaf",x:478,z:850},{id:"bambus-2",speciesId:"bambusbueffel",level:6,wild:!0,name:"Bambusbüffel",texture:"monkey-leaf",x:520,z:852},{id:"nebel-1",speciesId:"nebelkapuziner",level:7,wild:!0,name:"Nebelkapuziner",texture:"monkey-nebula",x:476,z:806},{id:"nebel-2",speciesId:"nebelkapuziner",level:8,wild:!0,name:"Nebelkapuziner",texture:"monkey-nebula",x:534,z:806},{id:"glut-1",speciesId:"glutmakak",level:9,wild:!0,name:"Glutmakak",texture:"monkey-ember",x:518,z:766},{id:"sky-1",speciesId:"flatterkong",level:3,wild:!0,name:"Flatterkong",texture:"monkey-sky",x:505,z:888}],npcs:[{id:"aeltester",name:"Dorfältester",style:"elder",x:500,z:882,wander:!1,heals:!0,dialog:["Dorfältester: „Willkommen in Momo Kai! Über die 🗺️ Karte oben kannst du jederzeit zwischen allen Dörfern reisen.“","Dorfältester: „Gleich nördlich über die Holzbrücke liegt schon das Bambushain-Dorf und die erste Steinhöhle!“","Dorfältester: „Ich habe dein Team geheilt!“"]},{id:"fischerin-mara",name:"Fischerin Mara",style:"fisher",x:496,z:886,wander:!0,dialog:["Fischerin Mara: „Die Welli hier tragen Sonnenbrillen und Badehosen!“"]},{id:"gaertner-bo",name:"Bambus-Bauer Bo",style:"gardener",x:503,z:838,wander:!0,dialog:["Bambus-Bauer Bo: „Auf unseren Feldern wachsen Weizen und Beeren, und die Tiere laufen über die Weide.“"]},{id:"forscherin-lina",name:"Forscherin Lina",style:"researcher",x:491,z:836,wander:!0,dialog:["Forscherin Lina: „Gleich neben mir siehst du den Höhleneingang zur Bauchhöhlen-Grotte!“"]},{id:"buerger-kor",name:"Hafenmeister Bram",style:"merchant",x:448,z:838,wander:!0,heals:!0,dialog:["Hafenmeister Bram: „Willkommen in Korallia! Auf dem Platz läuft das Hafenfest.“","Hafenmeister Bram: „Ich habe dein Team gestärkt!“"]},{id:"wakou-moench",name:"Klippen-Mönch Ren",style:"monk",x:500,z:796,wander:!0,dialog:["Klippen-Mönch Ren: „Westlich wartet die Nebel-Krypta, östlich geht es nach Wurzelstadt Nguru!“"]},{id:"nguru-weberin",name:"Wurzel-Weberin Nia",style:"weaver",x:550,z:794,wander:!0,dialog:["Wurzel-Weberin Nia: „Wir leben in den Baumkronen von Nguru und flechten Lianen zu Brücken!“"]},{id:"schmied-taro",name:"Glut-Schmied Taro",style:"ember",x:498,z:752,wander:!0,heals:!0,dialog:["Glut-Schmied Taro: „Vor dem Glut-Tempel heile ich dein Team noch einmal!“"]}],props:jl,animals:[{id:"pig-1",kind:"pig",x:513,z:880},{id:"chick-1",kind:"chicken",x:515,z:882},{id:"chick-2",kind:"chicken",x:512,z:884},{id:"sheep-1",kind:"sheep",x:512,z:838},{id:"sheep-2",kind:"sheep",x:514,z:840},{id:"pig-2",kind:"pig",x:513,z:842},{id:"chick-3",kind:"chicken",x:460,z:840},{id:"sheep-3",kind:"sheep",x:462,z:842}],collectibles:[{id:"fiber-1",kind:"fiber",name:"Kronenfaser von Momo Kai",x:488,z:838,dialog:["Du findest die leuchtende Kronenfaser von Momo Kai!"]},{id:"fiber-2",kind:"fiber",name:"Kronenfaser von Wakou",x:488,z:796,dialog:["Du findest die Kronenfaser der Nebelklippen!"]},{id:"fiber-3",kind:"fiber",name:"Kronenfaser des Herzmeers",x:500,z:744,dialog:["Du erreichst die Kronenfaser auf dem Glutgipfel!"]},{id:"tablet-1",kind:"tablet",name:"Kongschrift-Tafel I",x:504,z:876,dialog:["Kongschrift-Tafel I: „Vor Jahrhunderten trug das Bambusfloß uns über das Meer...“"]},{id:"tablet-2",kind:"tablet",name:"Kongschrift-Tafel II",x:446,z:832,dialog:["Kongschrift-Tafel II: „Vertrauen öffnet die Pfade von Korallia bis Wakou.“"]},{id:"tablet-3",kind:"tablet",name:"Kongschrift-Tafel III",x:548,z:792,dialog:["Kongschrift-Tafel III: „Unter den acht Inseln schläft der Urwaldriese.“"]}],chests:[{id:"chest-1",x:503,z:860},{id:"chest-2",x:472,z:836},{id:"chest-3",x:524,z:794},{id:"chest-4",x:503,z:770}]}}function Rm(i,e){for(const t of Yi)if(i>=t.x1&&i<=t.x2&&e>=t.z1&&e<=t.z2)return t;return null}function Cm(i,e){return i>=511&&i<=516&&e>=878&&e<=885?(i===511||i===516||e===878||e===885)&&!(i===511&&e===882)?te.FENCE:(i===513||i===515)&&e===879?te.TREE_FRUIT:te.GRASS:i>=510&&i<=516&&e>=834&&e<=843?(i===510||i===516||e===834||e===843)&&!(i===510&&e===838)?te.FENCE:e>=835&&e<=837?i%2===0?te.FARM_WHEAT:te.FARM_BERRY:i===515&&e===841?te.TREE_FRUIT:te.GRASS:i>=458&&i<=464&&e>=838&&e<=845?(i===458||i===464||e===838||e===845)&&!(i===458&&e===841)?te.FENCE:i>=462&&e<=840?te.TREE_FRUIT:e>=843?te.FARM_BERRY:te.GRASS:null}function Pm(i,e){if(i>=480&&i<=492&&e>=825&&e<=837){if(i===486&&(e===836||e===837))return{tile:te.SHRINE_FLOOR,elev:2};if((i===484||i===488)&&e===835)return{tile:te.LANTERN,elev:2};if(e<=834){const t=Math.hypot(i-486,(e-829)*1.15);if(t<=6.2){const n=Math.min(6,3+Math.floor((6.2-t)*.72)),s=zn(i,e);return t>4.6&&s<.25?{tile:te.TREE_OAK,elev:n}:t>4.2&&s<.4?{tile:te.SHRUB,elev:n}:{tile:te.ROCK,elev:n}}}}if(i>=479&&i<=493&&e>=782&&e<=797){if(i>=485&&i<=487&&e>=794&&e<=796)return{tile:te.SHRINE_FLOOR,elev:4};if((i===484||i===488)&&e===795)return{tile:te.LANTERN,elev:4};if(e<=793){const t=Math.hypot(i-486,(e-788)*1.1);if(t<=6.8){const n=Math.min(8,5+Math.floor((6.8-t)*.65)),s=zn(i,e);return t>4.8&&s<.28?{tile:te.TREE_PINE,elev:n}:{tile:te.ROCK,elev:n}}}}if(i>=485&&i<=515&&e>=714&&e<=740){if(i>=498&&i<=502&&e>=738&&e<=740)return(i===498||i===502)&&e===738?{tile:te.LANTERN,elev:7}:{tile:te.SHRINE_FLOOR,elev:7};if(e<=737){const t=Math.hypot(i-500,(e-727)*1.05);if(t<=13.5){const n=Math.min(11,7+Math.floor((13.5-t)*.42));return t<=2.8?{tile:te.LAVA,elev:11}:(Math.abs(i-495)<=.6||Math.abs(i-505)<=.6)&&e>=728&&e<=736?{tile:te.LAVA,elev:n}:{tile:te.ROCK,elev:n}}}}return null}function Et(i,e){if(i<0||i>=Un||e<0||e>=Fn)return{tile:te.WATER,elev:0};const t=Pm(i,e);if(t)return t;const n=Math.abs(i-500)<=1&&e>=738&&e<=892,s=Math.abs(e-836)<=1&&i>=448&&i<=501,r=Math.abs(e-794)<=1&&i>=499&&i<=550,a=Math.abs(i-522)<=1&&e>=835&&e<=881||Math.abs(e-880)<=1&&i>=500&&i<=523||Math.abs(e-836)<=1&&i>=500&&i<=523,l=Math.abs(i-448)<=1&&e>=793&&e<=837||Math.abs(e-794)<=1&&i>=447&&i<=501,h=Math.abs(i-550)<=1&&e>=751&&e<=795||Math.abs(e-752)<=1&&i>=500&&i<=551,o=Math.abs(e-875)<=1&&i>=489&&i<=510||Math.abs(e-836)<=1&&i>=437&&i<=458,d=n||s||r||a||l||h,u=e>=858&&e<=860||e>=814&&e<=816||i>=473&&i<=475&&e>=820&&e<=852||i>=524&&i<=526&&e>=778&&e<=810;if(u&&d){const T=e<805?4:e<845?2:1;return{tile:te.WOOD_BRIDGE,elev:T}}if(u)return{tile:te.WATER,elev:0};for(const T of La){const E=Math.hypot(i-T.cx,e-T.cz);if(E<=T.r){if(Rm(i,e))return{tile:te.GRASS,elev:T.elev};if(d||o||E<3.5)return{tile:te.PATH,elev:T.elev};if(Yi.some(k=>i===k.doorX&&e>=k.doorZ&&e<=k.doorZ+2))return{tile:te.PATH,elev:T.elev};const _=Yi.find(k=>e===k.doorZ+1&&i>=k.x1&&i<=k.x2&&i!==k.doorX);if(_&&!Bs(i,e))return{tile:(_.id==="house"||_.id==="bambus-barn"||_.id==="kor-h1"||_.id==="nguru-hut")&&i%2===0?te.FARM_BERRY:te.FLOWER,elev:T.elev};const y=Cm(i,e);return y!==null?{tile:y,elev:T.elev}:E>T.r-2.2&&(i+e)%5===0&&!Bs(i,e)?{tile:T.id==="afu-rangi"?te.LANTERN:te.TREE_FRUIT,elev:T.elev}:{tile:T.floor,elev:T.elev}}}if(n){const T=e>858?1:e>815?2:e>805?3:e>775?4:e>765?5:6;return{tile:te.PATH,elev:T}}if(s)return{tile:te.PATH,elev:i<474?1:2};if(r)return{tile:te.PATH,elev:i>525?5:4};if(a){const T=e>858?1:2;return{tile:te.PATH,elev:T}}if(l){const T=e>815?1:e>805?2:e>798?3:4;return{tile:te.PATH,elev:T}}if(h){const T=e>775?5:e>760?6:7;return{tile:te.PATH,elev:T}}if(e>902)return{tile:te.WATER,elev:0};if(e>892)return{tile:te.SAND,elev:0};const c=Am(i,e),m=zn(i,e),g=Math.max(0,(900-e)/900);let v=Math.floor(c*3.5+g*4.5);if(v=Math.max(0,Math.min(7,v)),c<.24&&e>350)return{tile:te.WATER,elev:0};if(c<.29&&e>350)return{tile:m<.08?te.PALM:te.SAND,elev:0};if(e<180&&v>=6)return c>.72?{tile:te.LAVA,elev:v}:m<.06?{tile:te.LANTERN,elev:v}:{tile:te.ROCK,elev:v};if(v>=4&&c>.62)return m<.08?{tile:te.TREE_PINE,elev:v}:m<.14?{tile:te.SHRUB,elev:v}:{tile:te.ROCK,elev:v};const p=Si(i+137,e+291,16),f=Si(i+419,e+83,20),S=Si(i+73,e+517,11);return f>.6?m<.18?e>815&&e<860?{tile:te.BAMBOO,elev:v}:{tile:c>.5?te.TREE_JUNGLE:te.TREE_OAK,elev:v}:m<.26?{tile:te.BUSH,elev:v}:{tile:te.GRASS,elev:v}:p>.56?{tile:te.TALL_GRASS,elev:v}:S>.68?{tile:te.FLOWER,elev:v}:{tile:te.GRASS,elev:v}}function Lm(i,e){return Math.hypot(i-448,e-836)<22?"Hafenstadt Korallia":Math.hypot(i-550,e-794)<20?"Wurzelstadt Nguru":e>=858?"Momo Kai (Fischerdorf)":e>=815?"Bambushain-Dorf":e>=775?"Klippenstadt Wakou":e>=735?"Vulkanfestung Afu Rangi":"Wildnis von Konga Kao"}class Im{constructor(e,t,n){this.gameState=e,this.onSelectLeader=t,this.onFastTravel=n,this.dialogLines=[],this.dialogIdx=0,this.dialogOpen=!1,this.teamOpen=!1,this.questOpen=!1,this.mapOpen=!1,this.toastTimer=null,this.root=document.getElementById("ui-layer"),this.hudPill=document.getElementById("hud-pill"),this.questBtn=document.getElementById("quest-btn"),this.mapBtn=document.getElementById("map-btn"),this.questToast=document.getElementById("quest-toast"),this.dialogEl=document.getElementById("dialog-box"),this.dialogText=document.getElementById("dialog-text"),this.teamModal=document.getElementById("team-modal"),this.teamList=document.getElementById("team-list"),this.teamClose=document.getElementById("team-close"),this.questModal=document.getElementById("quest-modal"),this.questList=document.getElementById("quest-list"),this.questClose=document.getElementById("quest-close"),this.mapModal=document.getElementById("map-modal"),this.mapList=document.getElementById("map-list"),this.mapClose=document.getElementById("map-close"),this.battleHud=document.getElementById("battle-hud"),this.enemyNameEl=document.getElementById("enemy-name"),this.enemyHpFill=document.getElementById("enemy-hp-fill"),this.enemyChanceEl=document.getElementById("enemy-chance"),this.playerNameEl=document.getElementById("player-name"),this.playerHpFill=document.getElementById("player-hp-fill"),this.playerStatsEl=document.getElementById("player-stats"),this.battleMsgEl=document.getElementById("battle-msg"),this.battleButtonsEl=document.getElementById("battle-buttons"),this.hudPill.addEventListener("click",s=>{s.stopPropagation(),this.toggleTeam()}),this.teamClose.addEventListener("click",s=>{s.stopPropagation(),this.toggleTeam(!1)}),this.teamModal.addEventListener("click",s=>{s.target===this.teamModal&&this.toggleTeam(!1)}),this.questBtn.addEventListener("click",s=>{s.stopPropagation(),this.toggleQuests()}),this.questClose.addEventListener("click",s=>{s.stopPropagation(),this.toggleQuests(!1)}),this.questModal.addEventListener("click",s=>{s.target===this.questModal&&this.toggleQuests(!1)}),this.mapBtn.addEventListener("click",s=>{s.stopPropagation(),this.toggleMap()}),this.mapClose.addEventListener("click",s=>{s.stopPropagation(),this.toggleMap(!1)}),this.mapModal.addEventListener("click",s=>{s.target===this.mapModal&&this.toggleMap(!1)}),this.dialogEl.addEventListener("click",s=>{s.stopPropagation(),this.advanceDialog()}),this.flyBtn=document.createElement("button"),this.flyBtn.className=this.mapBtn.className,this.flyBtn.textContent="🦅 Fliegen",this.flyBtn.style.display="none",this.flyBtn.addEventListener("click",s=>{s.stopPropagation(),this.onToggleFly&&this.onToggleFly()}),this.mapBtn.parentElement.appendChild(this.flyBtn),this.refreshHud()}isModalOpen(){return this.dialogOpen||this.teamOpen||this.questOpen||this.mapOpen}toggleMap(e){if(this.mapOpen=e!==void 0?e:!this.mapOpen,!this.mapOpen){this.mapModal.classList.add("hidden");return}this.mapList.innerHTML="";for(const t of La){const n=this.gameState.visitedTowns?.has(t.id)??!0,s=document.createElement("button");s.type="button",s.className="team-row",s.disabled=!n,s.style.opacity=n?"1":"0.5",s.innerHTML=`<span class="team-badge">${n?"📍":"🔒"}</span><span><strong>${t.name}</strong> ${n?`(${t.spawnX}, ${t.spawnZ})`:"— noch gesperrt"}</span>`,n&&s.addEventListener("click",()=>{this.toggleMap(!1),this.onFastTravel&&this.onFastTravel(t)}),this.mapList.appendChild(s)}this.mapModal.classList.remove("hidden")}refreshHud(e){e&&(this.currentRegion=e);const t=this.gameState.team.length,n=this.gameState.team[0],s=this.gameState.fibers.size,r=this.gameState.tablets.size,a=this.currentRegion?` | ${this.currentRegion}`:"";if(this.hudPill.textContent=`Team (${t}): ${n.name} Lv.${n.level} | 🌿${s}/3 | 📜${r}/3${a}`,this.questBtn.textContent=`📜 Quests (${this.gameState.completedQuests.size}/${ma.length})`,this.flyBtn){const l=this.gameState.team.some(h=>h.ability==="Fliegen");this.flyBtn.style.display=l?"":"none",this.flyBtn.textContent=this.isFlying?"🛬 Landen":"🦅 Fliegen"}}checkQuests(){const e=Tm(this.gameState);if(e.length>0){this.refreshHud();const t=e[e.length-1];this.questToast.textContent=`✅ Quest abgeschlossen: ${t.title}`,this.questToast.classList.remove("hidden"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.questToast.classList.add("hidden")},3400),this.onQuestCompleted&&this.onQuestCompleted(e)}return e}toggleQuests(e){if(this.questOpen=e!==void 0?e:!this.questOpen,!this.questOpen){this.questModal.classList.add("hidden");return}this.renderQuests(),this.questModal.classList.remove("hidden")}renderQuests(){this.questList.innerHTML="";for(const e of ma){const t=this.gameState.completedQuests.has(e.id),n=document.createElement("div");n.className=`quest-item ${t?"is-done":""}`,n.innerHTML=`
        <div class="quest-title">
          <span>${t?"✅":"🔸"} ${e.title}</span>
          <span>${t?"Fertig":e.progress(this.gameState)}</span>
        </div>
        <div>${e.desc}</div>
        <div class="quest-reward">Belohnung: ${e.rewardText}</div>
      `,this.questList.appendChild(n)}}showDialog(e,t=null){this.dialogLines=Array.isArray(e)?e:[e],this.dialogIdx=0,this.dialogOnClose=t,this.dialogText.textContent=this.dialogLines[0],this.dialogOpen=!0,this.dialogEl.classList.remove("hidden")}advanceDialog(){if(this.dialogOpen)if(this.dialogIdx+1<this.dialogLines.length)this.dialogIdx+=1,this.dialogText.textContent=this.dialogLines[this.dialogIdx];else{this.dialogOpen=!1,this.dialogEl.classList.add("hidden");const e=this.dialogOnClose;this.dialogOnClose=null,e&&e()}}toggleTeam(e){if(this.teamOpen=e!==void 0?e:!this.teamOpen,!this.teamOpen){this.teamModal.classList.add("hidden");return}this.renderTeam(),this.teamModal.classList.remove("hidden")}renderTeam(){this.teamList.innerHTML="",this.gameState.team.forEach((e,t)=>{const n=document.createElement("button");n.type="button",n.className=`team-row ${t===0?"is-leader":""}`,n.innerHTML=`
        <span class="team-badge">${t===0?"★":t+1}</span>
        <span class="team-info"><strong>${e.name}</strong> (${e.type}) · Lv.${e.level} · KP ${e.hp}/${e.maxHp}</span>
      `,n.addEventListener("click",()=>{if(t>0){const[s]=this.gameState.team.splice(t,1);this.gameState.team.unshift(s),this.refreshHud(),this.renderTeam(),this.onSelectLeader&&this.onSelectLeader(s)}}),this.teamList.appendChild(n)})}showBattleHud(e){this.hudPill.classList.toggle("hidden",e),this.questBtn.classList.toggle("hidden",e),this.mapBtn.classList.toggle("hidden",e),this.battleHud.classList.toggle("hidden",!e)}updateBattleStatus(e,t,n,s){this.enemyNameEl.textContent=`${e.name}  Lv.${e.level}`;const r=Math.max(0,e.hp/e.maxHp);this.enemyHpFill.style.width=`${r*100}%`,this.enemyHpFill.style.background=r>.5?"#48c858":r>.2?"#f0c838":"#e04848",this.enemyChanceEl.textContent=`Zähm-Chance: ~${n}%`,this.playerNameEl.textContent=`${t.name}  Lv.${t.level}`;const a=Math.max(0,t.hp/t.maxHp);this.playerHpFill.style.width=`${a*100}%`,this.playerHpFill.style.background=a>.5?"#48c858":a>.2?"#f0c838":"#e04848",this.playerStatsEl.textContent=`KP ${t.hp}/${t.maxHp} · EP ${t.xp}/${t.nextXp}`,s!==void 0&&(this.battleMsgEl.textContent=s)}setBattleButtons(e){this.battleButtonsEl.innerHTML="";for(const t of e){const n=document.createElement("button");n.type="button",n.className=`battle-btn ${t.cls||""}`,n.textContent=t.label,n.disabled=!!t.disabled,n.addEventListener("click",t.onClick),this.battleButtonsEl.appendChild(n)}}}const jt={".":0,",":1,"~":2,"=":3,T:4,"*":5,W:6,R:7,D:8,_:9,E:10,"#":11,B:12},Qo=new Set([jt["~"],jt.T,jt.W,jt.R,jt["#"],jt.B]),Es={lab:{id:"lab",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBBB__BBBB#","#__________#","#__BB__BB__#","#__________#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"lab"},{x:6,y:7,target:"overworld",buildingId:"lab"}],monkeys:[{id:"prof-kong",isNpc:!0,npcStyle:"researcher",heals:!0,name:"Prof. Koga",x:5,y:2,dialog:["Prof. Koga: „Willkommen im Kongmon-Labor! Ich habe dein Team geheilt.“","Prof. Koga: „Draußen in der Wildnis findest du wilde Kongmons – schwäche sie oder füttere sie mit Bananen!“"]}]},house:{id:"house",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBB____BBB#","#__________#","#__________#","#____BB____#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"house"},{x:6,y:7,target:"overworld",buildingId:"house"}],monkeys:[{id:"haus-kong",isNpc:!0,npcStyle:"gardener",heals:!0,name:"Beeren-Wirtin Mira",x:3,y:4,dialog:["Beeren-Wirtin Mira: „Hier drin riecht es nach warmen Beeren!“","Beeren-Wirtin Mira: „Ruh dich aus, ich habe dein Team gestärkt.“"]}]},"wakou-hut":{id:"wakou-hut",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBB____BBB#","#__________#","#__________#","#____BB____#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"wakou-hut"},{x:6,y:7,target:"overworld",buildingId:"wakou-hut"}],monkeys:[{id:"wakou-healer",isNpc:!0,npcStyle:"monk",heals:!0,name:"Laternen-Wächter",x:5,y:3,dialog:["Laternen-Wächter: „Die Nebelklippen von Wakou sind steil. Ich habe dein Team geheilt!“","Laternen-Wächter: „Nördlich wartet Wurzelstadt Nguru und der Glutgipfel!“"]}]},"nguru-hut":{id:"nguru-hut",width:12,height:10,spawnX:5,spawnY:7,rows:["############","#BBBB__BBBB#","#__________#","#__________#","#__BB__BB__#","#__________#","#__________#","#____EE____#","#__________#","############"],exits:[{x:5,y:7,target:"overworld",buildingId:"nguru-hut"},{x:6,y:7,target:"overworld",buildingId:"nguru-hut"}],monkeys:[{id:"nguru-trader",isNpc:!0,npcStyle:"weaver",heals:!0,name:"Kurbel-Händler",x:6,y:3,dialog:["Kurbel-Händler: „Willkommen in Wurzelstadt Nguru! Tausch statt Kauf!“","Kurbel-Händler: „Ich habe deine Gold-Bananen und Kong-Bälle aufgefüllt.“"]}]}},jo={grotte:{id:"grotte",name:"Bauchhöhlen-Grotte",themeBg:1057816,floorColor:3889218,wallColor:4741192,width:14,height:14,spawnX:6,spawnY:11,rows:["##############","#____________#","#_~~______~~_#","#_~~______~~_#","#____________#","#___######___#","#____________#","#_,,______,,_#","#_,,______,,_#","#____________#","#____#__#____#","#____________#","#_____EE_____#","##############"],exits:[{x:6,y:12,target:"overworld",portalId:"grotte"},{x:7,y:12,target:"overworld",portalId:"grotte"}],monkeys:[{id:"grotte-guard-1",speciesId:"bambusbueffel",level:6,wild:!0,name:"Bambusbüffel",texture:"monkey-leaf",x:4,y:7},{id:"boss-moos",bossId:"boss-moos",speciesId:"moosruecken",level:9,wild:!0,legendary:!0,name:"Moosrücken-Kong",texture:"legend-moss",x:7,y:2}]},krypta:{id:"krypta",name:"Nebel-Krypta",themeBg:1317936,floorColor:5135480,wallColor:3555416,width:14,height:14,spawnX:6,spawnY:11,rows:["##############","#____________#","#_~~______~~_#","#____________#","#__##____##__#","#____________#","#_____##_____#","#____________#","#_~~______~~_#","#____________#","#___#____#___#","#____________#","#_____EE_____#","##############"],exits:[{x:6,y:12,target:"overworld",portalId:"krypta"},{x:7,y:12,target:"overworld",portalId:"krypta"}],monkeys:[{id:"krypta-guard-1",speciesId:"nebelkapuziner",level:8,wild:!0,name:"Nebelkapuziner",texture:"monkey-nebula",x:9,y:7},{id:"boss-nebel",bossId:"boss-nebel",speciesId:"nebelmandrill",level:11,wild:!0,legendary:!0,name:"Nebelgeist-Mandrill",texture:"legend-mist",x:7,y:2}]},gluttempel:{id:"gluttempel",name:"Glut-Tempel",themeBg:2625552,floorColor:5782584,wallColor:3942440,width:14,height:14,spawnX:6,spawnY:11,rows:["##############","#____________#","#_~~______~~_#","#_~~______~~_#","#____________#","#__~~____~~__#","#__~~____~~__#","#____________#","#___#____#___#","#____________#","#_~~______~~_#","#____________#","#_____EE_____#","##############"],exits:[{x:6,y:12,target:"overworld",portalId:"gluttempel"},{x:7,y:12,target:"overworld",portalId:"gluttempel"}],monkeys:[{id:"tempel-guard-1",speciesId:"glutmakak",level:10,wild:!0,name:"Glutmakak",texture:"monkey-ember",x:4,y:6},{id:"boss-asche",bossId:"boss-asche",speciesId:"aschegorilla",level:14,wild:!0,legendary:!0,name:"Aschekronen-Gorilla",texture:"legend-ember",x:7,y:2}]}},ec=[{dx:0,dy:1},{dx:0,dy:-1},{dx:-1,dy:0},{dx:1,dy:0}];function tc(i,e,t,n,s,r,a){if(n===r&&s===a)return[];if(!t(r,a))return null;const l=(m,g)=>g*i+m,h=new Uint8Array(i*e),o=new Int32Array(i*e).fill(-1),d=[l(n,s)];h[l(n,s)]=1;const u=l(r,a);let c=0;for(;c<d.length;){const m=d[c++];if(m===u){const p=[];let f=m;for(;f!==l(n,s);){const S=f%i,T=Math.floor(f/i);p.push({x:S,y:T}),f=o[f]}return p.reverse(),p}const g=m%i,v=Math.floor(m/i);for(const{dx:p,dy:f}of ec){const S=g+p,T=v+f;if(S<0||S>=i||T<0||T>=e)continue;const E=l(S,T);h[E]||t(S,T)&&(h[E]=1,o[E]=m,d.push(E))}}return null}function Dm(i,e,t,n,s,r,a){let l=null;for(const{dx:h,dy:o}of ec){const d=r+h,u=a+o;if(d<0||d>=i||u<0||u>=e)continue;if(d===n&&u===s)return[];if(!t(d,u))continue;const c=tc(i,e,t,n,s,d,u);c&&(!l||c.length<l.length)&&(l=c)}return l}const Nm=new Xn(1,1,1),yr=new Map;function Um(){const i=document.createElement("canvas");i.width=16,i.height=16;const e=i.getContext("2d");e.fillStyle="#e8e8e8",e.fillRect(0,0,16,16);for(let n=0;n<16;n++)for(let s=0;s<16;s++){const r=s===0||n===0||s===15||n===15,a=(s*73+n*139)%17/17;r?(e.fillStyle="rgba(0,0,0,0.09)",e.fillRect(s,n,1,1)):a<.25?(e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(s,n,1,1)):a>.78&&(e.fillStyle="rgba(0,0,0,0.10)",e.fillRect(s,n,1,1))}const t=new Ll(i);return t.magFilter=ut,t.minFilter=ut,new Hs({color:16777215,map:t})}function zt(i,e,t=.14){const n=new Hs({color:i});return n.onBeforeCompile=s=>{s.uniforms.uTime=e,s.uniforms.uSwayAmp={value:t},s.vertexShader=`uniform float uTime;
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
      transformed.z += cos(uTime * 1.9 + wx * 0.5 + wz * 0.65) * (uSwayAmp * 0.7) * hf;`)},n}function Fm(i){const e=document.createElement("canvas");e.width=16,e.height=16;const t=e.getContext("2d");t.fillStyle="#2c84d0",t.fillRect(0,0,16,16),t.fillStyle="#58b4f4",t.fillRect(2,3,5,1),t.fillRect(9,11,5,1),t.fillStyle="#a8e4ff",t.fillRect(3,2,3,1),t.fillRect(10,10,3,1);const n=new Ll(e);n.wrapS=Vi,n.wrapT=Vi,n.magFilter=ut,n.minFilter=ut;const s=new Hs({color:16777215,map:n,transparent:!0,opacity:.9});return s.userData.waterTex=n,s.onBeforeCompile=r=>{r.uniforms.uTime=i,r.vertexShader=`uniform float uTime;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float wx = position.x;
      float wz = position.z;
      #ifdef USE_INSTANCING
        wx += instanceMatrix[3][0];
        wz += instanceMatrix[3][2];
      #endif
      if (position.y > 0.0) {
        transformed.y += sin(uTime * 2.6 + wx * 0.8 + wz * 0.6) * 0.09;
      }`)},s}function bt(i,e={}){const t=`${i}-${e.transparent?"t":"o"}-${e.opacity??1}`;return yr.has(t)||yr.set(t,new Hs({color:i,...e})),yr.get(t)}function P(i,e,t,n,s,r,a,l,h=!0){const o=new sn(Nm,bt(s));return o.scale.set(e,t,n),o.position.set(r,a,l),o.castShadow=h,o.receiveShadow=h,i.add(o),o}function Om(){const i=new Le,e=new Le;e.position.set(-.12,.34,0),P(e,.16,.2,.16,2766928,0,-.1,0),P(e,.18,.1,.22,14168626,0,-.25,.03),P(e,.19,.04,.23,16053496,0,-.32,.03),i.add(e);const t=new Le;t.position.set(.12,.34,0),P(t,.16,.2,.16,2766928,0,-.1,0),P(t,.18,.1,.22,14168626,0,-.25,.03),P(t,.19,.04,.23,16053496,0,-.32,.03),i.add(t),P(i,.44,.44,.26,2385096,0,.56,0),P(i,.16,.44,.27,16185082,0,.56,.01),P(i,.05,.44,.28,14168112,0,.56,.01),P(i,.46,.06,.28,3876892,0,.37,0),P(i,.34,.07,.28,1723552,0,.78,0),P(i,.36,.36,.16,14189604,0,.56,-.19),P(i,.34,.12,.14,15771712,0,.78,-.19);const n=new Le;n.position.set(-.29,.74,0),P(n,.13,.26,.14,2385096,0,-.11,0),P(n,.12,.1,.12,16306084,0,-.29,0),i.add(n);const s=new Le;return s.position.set(.29,.74,0),P(s,.13,.26,.14,2385096,0,-.11,0),P(s,.12,.1,.12,16306084,0,-.29,0),i.add(s),P(i,.18,.08,.18,15449228,0,.82,0),P(i,.46,.42,.42,16306084,0,1.04,0),P(i,.05,.12,.1,15777422,-.25,1.03,.01),P(i,.05,.12,.1,15777422,.25,1.03,.01),P(i,.48,.24,.18,3548186,0,1.08,-.14),P(i,.07,.16,.14,3548186,-.22,1.06,.1),P(i,.07,.16,.14,3548186,.22,1.06,.1),P(i,.07,.11,.04,1709600,-.1,1.03,.21,!1),P(i,.07,.11,.04,1709600,.1,1.03,.21,!1),P(i,.03,.04,.05,16777215,-.09,1.06,.21,!1),P(i,.03,.04,.05,16777215,.11,1.06,.21,!1),P(i,.5,.2,.46,14168626,0,1.3,0),P(i,.34,.11,.47,16316666,0,1.32,.01),P(i,.48,.06,.22,10230812,0,1.21,.24),i.userData={leftLeg:e,rightLeg:t,leftArm:n,rightArm:s},i}function yi(i){const e={"monkey-brown":{fur:9393710,belly:16043936,accent:16305208},"monkey-leaf":{fur:3902530,belly:13693096,accent:7396434},"monkey-aqua":{fur:3046088,belly:13430527,accent:6084863},"monkey-nebula":{fur:6057656,belly:14477050,accent:8974591},"monkey-ember":{fur:12071972,belly:16300160,accent:16745504},"monkey-sky":{fur:4890344,belly:16054527,accent:16769104,wings:!0},"legend-moss":{fur:2517040,belly:12380316,accent:16308296,legend:!0},"legend-mist":{fur:4478108,belly:14478079,accent:8452351,legend:!0},"legend-ember":{fur:6560792,belly:15766612,accent:16758824,legend:!0}},t=e[i]??e["monkey-brown"],n=new Le,s=new Le;s.position.set(-.15,.2,-.02),P(s,.14,.14,.14,t.fur,0,-.05,0),P(s,.16,.09,.22,t.belly,0,-.155,.07),n.add(s);const r=new Le;r.position.set(.15,.2,-.02),P(r,.14,.14,.14,t.fur,0,-.05,0),P(r,.16,.09,.22,t.belly,0,-.155,.07),n.add(r),P(n,.44,.38,.32,t.fur,0,.36,.02),P(n,.3,.28,.08,t.belly,0,.35,.16);const a=new Le;a.position.set(-.28,.46,.06),P(a,.12,.28,.12,t.fur,0,-.12,0),P(a,.13,.09,.13,t.belly,-.01,-.29,.02),t.legend&&P(a,.22,.14,.24,t.accent,-.02,.08,-.04),n.add(a);const l=new Le;l.position.set(.28,.46,.06),P(l,.12,.28,.12,t.fur,0,-.12,0),P(l,.13,.09,.13,t.belly,.01,-.29,.02),t.legend&&P(l,.22,.14,.24,t.accent,.02,.08,-.04),n.add(l);const h=new Le;h.position.set(0,.28,-.16),P(h,.09,.12,.14,t.fur,0,0,-.02),P(h,.09,.22,.09,t.fur,0,.14,-.1),P(h,.09,.09,.14,t.fur,0,.28,-.06),P(h,.13,.13,.13,t.accent,0,.36,-.02),n.add(h);const o=new Le;o.position.set(0,.6,.04),P(o,.46,.4,.4,t.fur,0,.16,.01),P(o,.34,.26,.08,t.belly,0,.15,.19),P(o,.26,.16,.1,t.belly,0,.08,.23),P(o,.04,.04,.03,2890260,-.04,.12,.28,!1),P(o,.04,.04,.03,2890260,.04,.12,.28,!1),P(o,.14,.2,.08,t.fur,-.29,.18,0),P(o,.08,.12,.09,t.belly,-.29,.18,.01),P(o,.14,.2,.08,t.fur,.29,.18,0),P(o,.08,.12,.09,t.belly,.29,.18,.01),t.legend?(P(o,.4,.1,.38,16308288,0,.41,.01),P(o,.1,.18,.1,t.accent,-.14,.53,.12),P(o,.1,.22,.1,t.accent,0,.55,.12),P(o,.1,.18,.1,t.accent,.14,.53,.12),n.scale.setScalar(1.42)):i==="monkey-aqua"?(P(o,.15,.09,.05,1054752,-.11,.21,.24,!1),P(o,.15,.09,.05,1054752,.11,.21,.24,!1),P(o,.1,.03,.05,2635848,0,.22,.24,!1),P(n,.46,.16,.34,15218744,0,.23,.02),P(o,.1,.18,.2,t.accent,0,.44,-.02)):i==="monkey-leaf"?(P(o,.5,.18,.44,7095332,0,.36,.01),P(o,.42,.1,.36,9197618,0,.48,.01),P(o,.12,.2,.12,t.accent,0,.58,.02)):i==="monkey-nebula"?(P(o,.72,.07,.68,15255656,0,.38,.01),P(o,.44,.18,.42,15916164,0,.49,.01),P(o,.46,.06,.44,3696824,0,.43,.01)):i==="monkey-ember"?(P(o,.12,.22,.3,16746528,0,.46,.01,!1),P(o,.08,.16,.16,16769096,0,.58,.01,!1),P(n,.44,.1,.34,3287598,0,.52,.02)):(P(o,.14,.16,.14,t.accent,0,.42,.03),P(n,.44,.1,.34,14170168,0,.52,.02),P(n,.1,.16,.06,14170168,.12,.42,.19)),i!=="monkey-aqua"&&(P(o,.08,.11,.04,1971736,-.1,.21,.22,!1),P(o,.08,.11,.04,1971736,.1,.21,.22,!1),P(o,.035,.04,.05,16777215,-.11,.24,.22,!1),P(o,.035,.04,.05,16777215,.09,.24,.22,!1)),n.add(o);let d=null,u=null;return t.wings&&(P(o,.16,.14,.16,t.accent,0,.42,.02),d=new Le,d.position.set(-.2,.46,-.14),P(d,.46,.14,.24,16777215,-.24,.04,-.04),P(d,.34,.12,.18,t.fur,-.52,.08,-.06),P(d,.22,.08,.14,t.accent,-.7,.11,-.06),n.add(d),u=new Le,u.position.set(.2,.46,-.14),P(u,.46,.14,.24,16777215,.24,.04,-.04),P(u,.34,.12,.18,t.fur,.52,.08,-.06),P(u,.22,.08,.14,t.accent,.7,.11,-.06),n.add(u)),n.userData={isMonkey:!0,leftLeg:s,rightLeg:r,leftArm:a,rightArm:l,tail:h,head:o,leftWing:d,rightWing:u},n}function Bm(){const i=new Le;return P(i,.9,1.15,.75,7358504,0,.575,0),P(i,.14,.26,.78,14698568,-.25,.85,0),P(i,.14,.26,.78,4753632,-.05,.85,0),P(i,.14,.26,.78,4765784,.15,.85,0),P(i,.16,.24,.78,15779904,.32,.45,0),i}function km(i,e=0){const t=new Le;t.position.y=e;const n=i.x2-i.x1+1,s=(i.z2??i.y2)-(i.z1??i.y1)+1,r=(i.x1+i.x2)/2,a=i.z1??i.y1,l=i.z2??i.y2,h=(a+l)/2,o=i.style??"stilt",d=o==="stilt"?.55:0;if(o==="stilt"){for(const T of[i.x1-.3,i.x2+.3])for(const E of[a-.3,l+.3])P(t,.24,.6,.24,7095332,T,.3,E);P(t,n+.2,.16,s+.8,10250296,r,d,h+.35),P(t,1.2,.14,.5,8934444,i.doorX,.15,l+.9),P(t,1.2,.14,.4,10250296,i.doorX,.35,l+.72)}const u={stilt:14201980,harbor:15659766,bamboo:14213304,cliff:6976128,forge:4732988},c={stilt:[13147200,14463056,15519856],harbor:[2904208,3957932,5537996],bamboo:[3962932,5017664,6598740],cliff:[3949656,5003376,6583440],forge:[7874592,10236968,13125680]},[m,g,v]=c[o]??c.stilt,p=u[o]??16051418,f=o==="harbor"?2.4:1.75;P(t,n-.15,f,s-.15,p,r,d+f/2,h),P(t,n,.22,s,8156260,r,d+.11,h);for(const T of[i.x1-.4,i.x2+.4])for(const E of[a-.4,l+.4])P(t,.2,f,.2,o==="bamboo"?6072388:6307876,T,d+f/2,E);for(let T=i.x1;T<=i.x2;T++)T!==i.doorX&&(P(t,.54,.56,.12,3160136,T,d+.98,l+.46,!1),P(t,.4,.42,.14,o==="forge"?16750640:8442111,T,d+.98,l+.46,!1),o==="harbor"&&(P(t,.64,.16,.24,14174280,T,d+1.4,l+.54),P(t,.54,.56,.12,3160136,T,d+1.9,l+.46,!1),P(t,.4,.42,.14,8442111,T,d+1.9,l+.46,!1)),o==="cliff"&&P(t,.18,.24,.18,16310360,T,d+1.42,l+.56,!1));P(t,.78,1.08,.14,4992024,i.doorX,d+.54,l+.46,!1),P(t,.58,.94,.16,8934444,i.doorX,d+.47,l+.46,!1),P(t,.1,.1,.18,16308288,i.doorX+.16,d+.5,l+.47,!1);const S=d+f;return P(t,n+.4,.32,s+.4,m,r,S+.16,h),P(t,n-.25,.34,s-.35,g,r,S+.48,h),P(t,n-.95,.28,s-1,v,r,S+.78,h),(o==="harbor"||o==="forge")&&(P(t,.46,.9,.46,5785672,i.x2-.5,S+.75,a+.5),o==="forge"&&P(t,.28,.24,.28,16742440,i.x2-.5,S+1.25,a+.5,!1)),t}function zm(){const i=new Le;return P(i,.46,.14,.46,4769880,0,.45,0),P(i,.14,.24,.14,16310344,-.16,.62,.16),P(i,.14,.24,.14,16310344,.16,.62,.16),P(i,.14,.28,.14,16310344,0,.66,-.16),i}function Gm(){const i=new Le;return P(i,.66,.9,.24,7239816,0,.45,0),P(i,.44,.1,.26,10023167,0,.68,0,!1),P(i,.36,.08,.26,10023167,0,.5,0,!1),P(i,.42,.08,.26,10023167,0,.34,0,!1),i}function Er(i="fisher"){const e={fisher:{coat:3176624,pants:3688536,hat:15255632,hair:4730912,belt:7095332},researcher:{coat:16053496,pants:3424340,hat:null,hair:6045744,belt:3160136},scout:{coat:3968072,pants:5783592,hat:7383104,hair:2891288,belt:9197618},elder:{coat:9457816,pants:3681348,hat:null,hair:15263984,belt:15777856,beard:!0},ember:{coat:12073e3,pants:2892840,hat:15761456,hair:2103320,belt:4735048},gardener:{coat:6072388,pants:4996136,hat:14205032,hair:3680284,belt:7884848},merchant:{coat:2906264,pants:2634824,hat:13121592,hair:4732968,belt:16308288},monk:{coat:5004424,pants:2633800,hat:11061480,hair:2367528,belt:15786112},weaver:{coat:14186552,pants:4994084,hat:6862928,hair:2628632,belt:15257728}},t=e[i]??e.fisher,n=new Le,s=new Le;s.position.set(-.12,.34,0),P(s,.16,.22,.16,t.pants,0,-.11,0),P(s,.17,.1,.2,3680288,0,-.28,.02),n.add(s);const r=new Le;r.position.set(.12,.34,0),P(r,.16,.22,.16,t.pants,0,-.11,0),P(r,.17,.1,.2,3680288,0,-.28,.02),n.add(r),P(n,.44,.44,.28,t.coat,0,.56,0),P(n,.46,.07,.3,t.belt,0,.38,0);const a=new Le;a.position.set(-.29,.74,0),P(a,.13,.26,.14,t.coat,0,-.11,0),P(a,.12,.1,.12,16306084,0,-.29,0),n.add(a);const l=new Le;return l.position.set(.29,.74,0),P(l,.13,.26,.14,t.coat,0,-.11,0),P(l,.12,.1,.12,16306084,0,-.29,0),n.add(l),P(n,.18,.08,.18,15449228,0,.82,0),P(n,.44,.42,.42,16306084,0,1.03,0),P(n,.46,.22,.44,t.hair,0,1.18,-.02),P(n,.07,.1,.04,1972256,-.1,1.02,.21,!1),P(n,.07,.1,.04,1972256,.1,1.02,.21,!1),t.beard&&P(n,.22,.18,.08,t.hair,0,.87,.2),t.hat&&(P(n,.64,.08,.64,t.hat,0,1.27,0),P(n,.42,.16,.42,t.hat,0,1.38,0)),n.userData={leftLeg:s,rightLeg:r,leftArm:a,rightArm:l},n}function Hm(i=5824656){const e=new Le;P(e,.45,2,.6,5265512,-.85,1,0),P(e,.45,2,.6,5265512,.85,1,0),P(e,2.3,.45,.65,6450300,0,2.1,0),P(e,1.4,.3,.5,i,0,2.42,0,!1);const t=new sn(new Xn(1.25,1.8,.18),bt(i,{transparent:!0,opacity:.72}));return t.position.set(0,.95,0),e.add(t),e}function Vm(){const i=new Le;return P(i,2.2,.34,2.2,9081502,0,.17,0),P(i,1.8,.24,1.8,4761840,0,.28,0,!1),P(i,.56,1.1,.56,7765642,0,.65,0),P(i,1,.2,1,9081502,0,1.15,0),P(i,.26,.5,.26,8443135,0,1.45,0,!1),i}function Wm(){const i=new Le;return P(i,.16,1.6,.16,9197618,-1,.8,0),P(i,.16,1.6,.16,9197618,.4,.8,0),P(i,1.65,.16,.18,7095332,-.3,1.58,0),P(i,.06,.9,.06,13160668,-.5,1.05,0),P(i,.06,.9,.06,13160668,-.1,1.05,0),P(i,.52,.08,.26,15222856,-.3,.58,0),P(i,.5,1.1,.5,3705056,1.2,.55,-.2),P(i,.44,.12,1.2,16308288,1.2,.55,.55),i}function Xm(i=15222856){const e=new Le;return P(e,1.6,.62,.72,9197618,0,.31,0),P(e,.12,1.5,.12,7095332,-.72,.75,-.28),P(e,.12,1.5,.12,7095332,.72,.75,-.28),P(e,1.75,.18,.96,i,0,1.52,.08),P(e,.44,.18,.98,16316664,0,1.53,.08),P(e,.26,.22,.26,16308280,-.4,.72,.05),P(e,.26,.22,.26,15222856,.35,.72,.05),e}function qm(){const i=new Le;P(i,2.8,.36,2,10250296,0,.18,0),P(i,.14,1.8,.14,7095332,-1.2,.9,-.7),P(i,.14,1.8,.14,7095332,1.2,.9,-.7),P(i,2.6,.1,.1,4992024,0,1.75,-.7);for(const[e,t]of[[-.8,16271432],[-.25,16308288],[.25,4773992],[.8,4761848]])P(i,.24,.28,.24,t,e,1.56,-.7,!1);return i}function Ym(i="chicken"){const e=new Le;if(i==="chicken")P(e,.34,.3,.4,16316664,0,.25,0),P(e,.24,.24,.24,16316664,0,.48,.14),P(e,.12,.1,.1,15218744,0,.62,.14,!1),P(e,.1,.08,.12,16298016,0,.46,.3,!1),P(e,.06,.14,.06,16298016,-.08,.07,0),P(e,.06,.14,.06,16298016,.08,.07,0);else if(i==="pig"){P(e,.46,.38,.64,16032948,0,.32,0),P(e,.34,.3,.28,16032948,0,.4,.36),P(e,.18,.14,.1,14973072,0,.36,.52,!1);for(const[t,n]of[[-.14,-.2],[.14,-.2],[-.14,.2],[.14,.2]])P(e,.1,.16,.1,14973072,t,.08,n)}else{P(e,.52,.44,.66,16052968,0,.36,0),P(e,.32,.28,.26,3683384,0,.46,.36);for(const[t,n]of[[-.15,-.22],[.15,-.22],[-.15,.22],[.15,.22]])P(e,.1,.18,.1,3683384,t,.09,n)}return e}function Km(){const i=new Le;return P(i,.72,.44,.54,9196072,0,.22,0),P(i,.76,.16,.58,11562036,0,.48,0),P(i,.16,.2,.6,16308288,0,.38,0,!1),i}function Zm(){const i=new Le;return P(i,1.3,.7,1.4,14186552,-.8,.35,-.4),P(i,.8,.4,1.4,15767624,-.8,.9,-.4),P(i,.56,.14,.16,6043680,.6,.07,.3),P(i,.16,.14,.56,6043680,.6,.07,.3),P(i,.26,.36,.26,16742432,.6,.26,.3,!1),P(i,.14,.22,.14,16769096,.6,.48,.3,!1),i}const el=4.8,$m=7.8,Dn=24,Ze=new Xn(1,1,1);class Jm{constructor(e,t,n){this.gameState=e,this.ui=t,this.onStartBattle=n,this.overworldData=wm(),this.uTime={value:0},this.terrainMat=Um(),this.waterMat=Fm(this.uTime),this.grassBladeMat=zt(3839030,this.uTime,.16),this.grassTipMat=zt(9365612,this.uTime,.18),this.oakLeaf1Mat=zt(2914348,this.uTime,.08),this.oakLeaf2Mat=zt(4366400,this.uTime,.1),this.jungleLeafMat=zt(2385960,this.uTime,.09),this.vineMat=zt(6211656,this.uTime,.15),this.palmTopMat=zt(5027912,this.uTime,.14),this.bambooMat=zt(5417024,this.uTime,.14),this.bushMat=zt(3045934,this.uTime,.07),this.shrubMat=zt(5018680,this.uTime,.1),this.flowerMat=zt(16277592,this.uTime,.12),this.fruitLeafMat=zt(3839032,this.uTime,.08),this.wheatMat=zt(15254600,this.uTime,.13),this.scene=new Tl,this.scene.background=new ze(8967416),this.scene.fog=new zs(8967416,36,78),this.camera=new Kt(42,1,.1,110);const s=new Fl(16777215,3960376,.95);this.scene.add(s),this.sun=new kl(16774880,1.15),this.sun.position.set(14,26,16),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=2,this.sun.shadow.camera.far=85;const r=26;this.sun.shadow.camera.left=-r,this.sun.shadow.camera.right=r,this.sun.shadow.camera.top=r,this.sun.shadow.camera.bottom=-r,this.scene.add(this.sun),this.scene.add(this.sun.target),this.worldGroup=new Le,this.chunkGroup=new Le,this.scene.add(this.worldGroup),this.scene.add(this.chunkGroup),this.targetMarker=new Le,P(this.targetMarker,.92,.08,.92,16312392,0,.05,0,!1),this.targetMarker.visible=!1,this.scene.add(this.targetMarker),this.boy=Om(),this.scene.add(this.boy),this.activeChunks=new Map,this.lastChunkKey="",this.clickableObjects=[],this.monkeyMeshes=new Map,this.collectibleMeshes=new Map,this.npcEntries=[],this.isInterior=!1,this.activeInterior=null,this.activeBuildingReturn=null,this.posX=500,this.posZ=885,this.tileX=500,this.tileZ=885,this.posY=0,this.walkPhase=0,this.lastGrassTile="",this.pathQueue=[],this.pendingAction=null,this.elapsed=0,this.joy={vx:0,vz:0,mag:0},this.keys=new Set,window.addEventListener("keydown",a=>{this.keys.add(a.code),a.code==="KeyF"&&!this.ui.isModalOpen()&&!this.cameraCutscene&&this.toggleFly()}),window.addEventListener("keyup",a=>this.keys.delete(a.code)),this.raycaster=new Rh,this.blockadeMeshes=new Map,this.cameraCutscene=null,this.lastBlockadeTip="",this.isFlying=!1,this.flyMount=null,this.ui.onToggleFly=()=>this.toggleFly(),this.ui.onQuestCompleted=a=>{for(const l of a){const h=ga.find(o=>o.questId===l.id);h&&!this.gameState.clearedBlockades.has(h.id)&&(this.gameState.clearedBlockades.add(h.id),this.playBlockadeClearCutscene(h))}},this.loadOverworld(500,885,0),this.gameState.introSeen||(this.gameState.introSeen=!0,this.playIntroCutscene())}setJoystick(e,t,n){this.joy.vx=e,this.joy.vz=t,this.joy.mag=n}resize(e,t){this.camera.aspect=e/t,this.isPortrait=e<t,this.camera.fov=this.isPortrait?46:40,this.camera.updateProjectionMatrix()}getElev(e,t){return this.isInterior?0:Et(e,t).elev}rebuildClickables(){this.clickableObjects=[],this.worldGroup.traverse(e=>{e.isMesh&&e.userData?.type&&this.clickableObjects.push(e)});for(const e of this.activeChunks.values())e.groundMesh&&this.clickableObjects.push(e.groundMesh)}buildChunk(e,t){const n=e*Dn,s=t*Dn,r=Math.min(Un,n+Dn),a=Math.min(Fn,s+Dn),l=r-n,h=a-s;if(l<=0||h<=0)return null;const o=new Le,d={[te.WATER]:2917584,[te.SAND]:15454884,[te.GRASS]:6207568,[te.TALL_GRASS]:4626492,[te.PATH]:14203012,[te.WOOD_BRIDGE]:10250296,[te.ROCK]:7634056,[te.LAVA]:15751200,[te.TREE_OAK]:6207568,[te.TREE_JUNGLE]:4890692,[te.TREE_PINE]:6057560,[te.PALM]:15454884,[te.BAMBOO]:4626492,[te.FLOWER]:6207568,[te.BUSH]:6207568,[te.SHRUB]:6207568,[te.LANTERN]:7634056,[te.SHRINE_FLOOR]:12892320,[te.COBBLE]:10133672,[te.TREE_FRUIT]:6207568,[te.FENCE]:6207568,[te.FARM_WHEAT]:6440488,[te.FARM_BERRY]:6440488,[te.FEST_POLE]:14203012},u=new Ke(Ze,this.terrainMat,l*h);u.receiveShadow=!0,u.castShadow=!0;const c=new Tt,m=new ze,g=[],v=[],p=[],f=[],S=[],T=[],E=[],C=[],A=[],_=[],y=[],k=[],U=[],O=[],X=[],$=[],D=[];let K=0;for(let I=s;I<a;I++)for(let w=n;w<r;w++){const{tile:z,elev:N}=Et(w,I),B=z===te.WATER,G=B?-.35:N*ht,fe=-.85,Ae=B?.6:Math.max(.6,G+1.4);c.position.set(w,(B?fe:G)-Ae/2,I),c.scale.set(1,Ae,1),c.updateMatrix(),u.setMatrixAt(K,c.matrix),m.setHex(B?1854588:d[z]??6207568);const J=(zn(w,I)-.5)*.11;m.offsetHSL(0,0,J),u.setColorAt(K,m),K++,B?g.push([w,G,I]):z===te.TALL_GRASS?v.push([w,G,I]):z===te.TREE_OAK?p.push([w,G,I]):z===te.TREE_JUNGLE?f.push([w,G,I]):z===te.TREE_PINE?S.push([w,G,I]):z===te.PALM?T.push([w,G,I]):z===te.BAMBOO?E.push([w,G,I]):z===te.BUSH?C.push([w,G,I]):z===te.SHRUB?A.push([w,G,I]):z===te.FLOWER?_.push([w,G,I]):z===te.WOOD_BRIDGE?y.push([w,G,I]):z===te.LANTERN?k.push([w,G,I]):z===te.TREE_FRUIT?U.push([w,G,I]):z===te.FENCE?O.push([w,G,I]):z===te.FARM_WHEAT?X.push([w,G,I]):z===te.FARM_BERRY?$.push([w,G,I]):z===te.FEST_POLE&&D.push([w,G,I])}if(u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.userData={type:"groundInst",startX:n,startZ:s,cw:l},o.add(u),g.length>0){const I=new Ke(Ze,this.waterMat,g.length);g.forEach(([w,z,N],B)=>{c.position.set(w,z-.16,N),c.scale.set(1,.32,1),c.updateMatrix(),I.setMatrixAt(B,c.matrix)}),o.add(I)}if(v.length>0){const I=new Ke(Ze,this.grassBladeMat,v.length*9),w=new Ke(Ze,this.grassTipMat,v.length*9),z=[[-.32,-.32,.85],[0,-.34,.98],[.32,-.3,.82],[-.34,0,.96],[0,.02,1.08],[.34,0,.92],[-.3,.32,.84],[.02,.34,.95],[.32,.3,.88]];let N=0;for(const[B,G,fe]of v)for(const[Ae,J,pe]of z)c.position.set(B+Ae,G+pe/2,fe+J),c.scale.set(.15,pe,.15),c.updateMatrix(),I.setMatrixAt(N,c.matrix),c.position.set(B+Ae,G+pe+.07,fe+J),c.scale.set(.11,.16,.11),c.updateMatrix(),w.setMatrixAt(N,c.matrix),N++;o.add(I,w)}if(p.length>0){const I=new Ke(Ze,bt(7095332),p.length),w=new Ke(Ze,this.oakLeaf1Mat,p.length),z=new Ke(Ze,this.oakLeaf2Mat,p.length);I.castShadow=!0,w.castShadow=!0,p.forEach(([N,B,G],fe)=>{c.position.set(N,B+.5,G),c.scale.set(.36,1,.36),c.updateMatrix(),I.setMatrixAt(fe,c.matrix),c.position.set(N,B+1.25,G),c.scale.set(1.1,.6,1.1),c.updateMatrix(),w.setMatrixAt(fe,c.matrix),c.position.set(N,B+1.72,G),c.scale.set(.75,.45,.75),c.updateMatrix(),z.setMatrixAt(fe,c.matrix)}),o.add(I,w,z)}if(f.length>0){const I=new Ke(Ze,bt(5781536),f.length),w=new Ke(Ze,this.jungleLeafMat,f.length),z=new Ke(Ze,this.vineMat,f.length*2);I.castShadow=!0,w.castShadow=!0,f.forEach(([N,B,G],fe)=>{c.position.set(N,B+.85,G),c.scale.set(.46,1.7,.46),c.updateMatrix(),I.setMatrixAt(fe,c.matrix),c.position.set(N,B+1.9,G),c.scale.set(1.5,.65,1.5),c.updateMatrix(),w.setMatrixAt(fe,c.matrix),c.position.set(N-.55,B+1.1,G+.4),c.scale.set(.1,1.1,.1),c.updateMatrix(),z.setMatrixAt(fe*2,c.matrix),c.position.set(N+.55,B+1.2,G-.4),c.scale.set(.1,.95,.1),c.updateMatrix(),z.setMatrixAt(fe*2+1,c.matrix)}),o.add(I,w,z)}if(S.length>0){const I=new Ke(Ze,bt(5256224),S.length),w=new Ke(Ze,this.oakLeaf1Mat,S.length*2);I.castShadow=!0,w.castShadow=!0,S.forEach(([z,N,B],G)=>{c.position.set(z,N+.45,B),c.scale.set(.3,.9,.3),c.updateMatrix(),I.setMatrixAt(G,c.matrix),c.position.set(z,N+1.1,B),c.scale.set(.95,.6,.95),c.updateMatrix(),w.setMatrixAt(G*2,c.matrix),c.position.set(z,N+1.65,B),c.scale.set(.55,.6,.55),c.updateMatrix(),w.setMatrixAt(G*2+1,c.matrix)}),o.add(I,w)}if(T.length>0){const I=new Ke(Ze,bt(9200185),T.length),w=new Ke(Ze,this.palmTopMat,T.length);I.castShadow=!0,w.castShadow=!0,T.forEach(([z,N,B],G)=>{c.position.set(z,N+.85,B),c.scale.set(.28,1.7,.28),c.updateMatrix(),I.setMatrixAt(G,c.matrix),c.position.set(z,N+1.78,B),c.scale.set(1.3,.28,1.3),c.updateMatrix(),w.setMatrixAt(G,c.matrix)}),o.add(I,w)}if(E.length>0){const I=new Ke(Ze,this.bambooMat,E.length*2);I.castShadow=!0,E.forEach(([w,z,N],B)=>{c.position.set(w-.18,z+1.15,N-.12),c.scale.set(.18,2.3,.18),c.updateMatrix(),I.setMatrixAt(B*2,c.matrix),c.position.set(w+.18,z+.95,N+.14),c.scale.set(.16,1.9,.16),c.updateMatrix(),I.setMatrixAt(B*2+1,c.matrix)}),o.add(I)}if(C.length>0){const I=new Ke(Ze,this.bushMat,C.length),w=new Ke(Ze,bt(15222872),C.length*2);I.castShadow=!0,C.forEach(([z,N,B],G)=>{c.position.set(z,N+.34,B),c.scale.set(.76,.68,.76),c.updateMatrix(),I.setMatrixAt(G,c.matrix),c.position.set(z-.2,N+.45,B+.38),c.scale.set(.14,.14,.1),c.updateMatrix(),w.setMatrixAt(G*2,c.matrix),c.position.set(z+.22,N+.32,B+.38),c.scale.set(.14,.14,.1),c.updateMatrix(),w.setMatrixAt(G*2+1,c.matrix)}),o.add(I,w)}if(A.length>0){const I=new Ke(Ze,this.shrubMat,A.length*3);A.forEach(([w,z,N],B)=>{c.position.set(w,z+.26,N),c.scale.set(.5,.52,.16),c.updateMatrix(),I.setMatrixAt(B*3,c.matrix),c.position.set(w,z+.26,N),c.scale.set(.16,.52,.5),c.updateMatrix(),I.setMatrixAt(B*3+1,c.matrix),c.position.set(w,z+.35,N),c.scale.set(.32,.32,.32),c.updateMatrix(),I.setMatrixAt(B*3+2,c.matrix)}),o.add(I)}if(_.length>0){const I=new Ke(Ze,this.flowerMat,_.length*2);_.forEach(([w,z,N],B)=>{c.position.set(w-.2,z+.12,N-.15),c.scale.set(.2,.14,.2),c.updateMatrix(),I.setMatrixAt(B*2,c.matrix),c.position.set(w+.2,z+.12,N+.18),c.scale.set(.2,.14,.2),c.updateMatrix(),I.setMatrixAt(B*2+1,c.matrix)}),o.add(I)}if(y.length>0){const I=new Ke(Ze,bt(7226402),y.length*2);y.forEach(([w,z,N],B)=>{c.position.set(w-.42,z+.28,N),c.scale.set(.12,.56,.12),c.updateMatrix(),I.setMatrixAt(B*2,c.matrix),c.position.set(w+.42,z+.28,N),c.scale.set(.12,.56,.12),c.updateMatrix(),I.setMatrixAt(B*2+1,c.matrix)}),o.add(I)}if(k.length>0){const I=new Ke(Ze,bt(5782564),k.length),w=new Ke(Ze,bt(16310360),k.length);k.forEach(([z,N,B],G)=>{c.position.set(z,N+.55,B),c.scale.set(.16,1.1,.16),c.updateMatrix(),I.setMatrixAt(G,c.matrix),c.position.set(z,N+1.18,B),c.scale.set(.32,.34,.32),c.updateMatrix(),w.setMatrixAt(G,c.matrix)}),o.add(I,w)}if(U.length>0){const I=new Ke(Ze,bt(7095332),U.length),w=new Ke(Ze,this.fruitLeafMat,U.length),z=new Ke(Ze,bt(15218744),U.length*3);I.castShadow=!0,w.castShadow=!0,U.forEach(([N,B,G],fe)=>{c.position.set(N,B+.5,G),c.scale.set(.32,1,.32),c.updateMatrix(),I.setMatrixAt(fe,c.matrix),c.position.set(N,B+1.25,G),c.scale.set(1.15,.65,1.15),c.updateMatrix(),w.setMatrixAt(fe,c.matrix);for(const[Ae,[J,pe,Me]]of[[-.42,1.15,.55],[.44,1.28,.45],[0,1.1,-.55]].entries())c.position.set(N+J,B+pe,G+Me),c.scale.set(.18,.18,.18),c.updateMatrix(),z.setMatrixAt(fe*3+Ae,c.matrix)}),o.add(I,w,z)}if(O.length>0){const I=new Ke(Ze,bt(8145960),O.length),w=new Ke(Ze,bt(10250296),O.length*2);I.castShadow=!0,O.forEach(([z,N,B],G)=>{c.position.set(z,N+.36,B),c.scale.set(.18,.72,.18),c.updateMatrix(),I.setMatrixAt(G,c.matrix),c.position.set(z,N+.48,B),c.scale.set(1,.12,.1),c.updateMatrix(),w.setMatrixAt(G*2,c.matrix),c.position.set(z,N+.24,B),c.scale.set(.1,.12,1),c.updateMatrix(),w.setMatrixAt(G*2+1,c.matrix)}),o.add(I,w)}if(X.length>0){const I=new Ke(Ze,this.wheatMat,X.length*4);X.forEach(([w,z,N],B)=>{for(const[G,[fe,Ae]]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]].entries())c.position.set(w+fe,z+.34,N+Ae),c.scale.set(.16,.68,.16),c.updateMatrix(),I.setMatrixAt(B*4+G,c.matrix)}),o.add(I)}if($.length>0){const I=new Ke(Ze,bt(3836984),$.length*2),w=new Ke(Ze,bt(14170200),$.length*2);$.forEach(([z,N,B],G)=>{c.position.set(z-.2,N+.24,B),c.scale.set(.36,.48,.4),c.updateMatrix(),I.setMatrixAt(G*2,c.matrix),c.position.set(z+.2,N+.24,B),c.scale.set(.36,.48,.4),c.updateMatrix(),I.setMatrixAt(G*2+1,c.matrix),c.position.set(z-.2,N+.36,B+.2),c.scale.set(.14,.14,.1),c.updateMatrix(),w.setMatrixAt(G*2,c.matrix),c.position.set(z+.2,N+.32,B+.2),c.scale.set(.14,.14,.1),c.updateMatrix(),w.setMatrixAt(G*2+1,c.matrix)}),o.add(I,w)}if(D.length>0){const I=new Ke(Ze,bt(7095332),D.length),w=new Ke(Ze,bt(16273488),D.length);D.forEach(([z,N,B],G)=>{c.position.set(z,N+.9,B),c.scale.set(.16,1.8,.16),c.updateMatrix(),I.setMatrixAt(G,c.matrix),c.position.set(z,N+1.85,B),c.scale.set(.36,.36,.36),c.updateMatrix(),w.setMatrixAt(G,c.matrix)}),o.add(I,w)}return this.chunkGroup.add(o),{group:o,groundMesh:u}}updateChunks(){if(this.isInterior)return;const e=Math.floor(this.tileX/Dn),t=Math.floor(this.tileZ/Dn),n=`${e},${t}`;if(n===this.lastChunkKey)return;this.lastChunkKey=n;const s=new Set;for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const l=e+a,h=t+r;l>=0&&h>=0&&l*Dn<Un&&h*Dn<Fn&&s.add(`${l},${h}`)}for(const[r,a]of this.activeChunks.entries())s.has(r)||(this.chunkGroup.remove(a.group),this.activeChunks.delete(r));for(const r of s)if(!this.activeChunks.has(r)){const[a,l]=r.split(",").map(Number),h=this.buildChunk(a,l);h&&this.activeChunks.set(r,h)}this.rebuildClickables()}loadOverworld(e,t,n=0){this.isInterior=!1,this.activeInterior=null,this.worldGroup.clear(),this.chunkGroup.clear(),this.activeChunks.clear(),this.lastChunkKey="",this.monkeyMeshes.clear(),this.collectibleMeshes.clear(),this.npcEntries=[],this.animalEntries=[],this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1,this.scene.background=new ze(8967416),this.scene.fog.color.setHex(8967416);const{buildings:s,portals:r,npcs:a,monkeys:l,collectibles:h,props:o,animals:d}=this.overworldData;for(const u of o){const c=Et(u.x,u.z).elev*ht;let m;u.kind==="fountain"?m=Vm():u.kind==="playground"?m=Wm():u.kind==="market"?m=Xm(u.color):u.kind==="camp"?m=Zm():m=qm(),m.position.set(u.x,c,u.z),this.worldGroup.add(m)}this.gameState.openedChests??=new Set;for(const u of this.overworldData.chests??[]){if(this.gameState.openedChests.has(u.id))continue;const c=Et(u.x,u.z).elev*ht,m=Km();m.position.set(u.x,c,u.z),m.traverse(g=>{g.isMesh&&(g.userData={type:"collectible",item:{id:u.id,kind:"chest",x:u.x,z:u.z,dialog:["Du öffnest eine Schatzkiste! +2 Gold-Bananen & +3 Kong-Bälle!"]}})}),this.worldGroup.add(m),this.collectibleMeshes.set(u.id,{group:m,baseY:c,kind:"chest"})}for(const u of d){const c=Et(u.x,u.z).elev*ht,m=Ym(u.kind);m.position.set(u.x,c,u.z),this.worldGroup.add(m),this.animalEntries.push({group:m,homeX:u.x,homeZ:u.z,curX:u.x,curZ:u.z,targetX:u.x,targetZ:u.z,baseY:c,timer:1+Math.random()*2.5})}for(const u of s){const c=Et(u.doorX,u.doorZ+1).elev*ht,m=km(u,c);m.traverse(g=>{g.isMesh&&(g.userData={type:"building",building:u})}),this.worldGroup.add(m)}for(const u of r){const c=Et(u.x,u.z).elev*ht,m=Hm(u.color);m.position.set(u.x,c,u.z),m.traverse(g=>{g.isMesh&&(g.userData={type:"portal",portal:u})}),this.worldGroup.add(m)}for(const u of a){const c=Et(u.x,u.z).elev*ht,m=Er(u.style);m.position.set(u.x,c,u.z),m.traverse(g=>{g.isMesh&&(g.userData={type:"npc",npc:u})}),this.worldGroup.add(m),this.npcEntries.push({data:u,group:m,homeX:u.x,homeZ:u.z,curX:u.x,curZ:u.z,targetX:u.x,targetZ:u.z,baseY:c,timer:1+Math.random()*2.5})}for(const u of l){if(this.gameState.tamedMapMonkeys.has(u.id))continue;const c=Et(u.x,u.z).elev*ht,m=yi(u.texture);m.position.set(u.x,c,u.z),m.traverse(g=>{g.isMesh&&(g.userData={type:"monkey",monkey:u})}),this.worldGroup.add(m),this.monkeyMeshes.set(u.id,{group:m,baseY:c,data:u,wander:!0,homeX:u.x,homeZ:u.z,curX:u.x,curZ:u.z,targetX:u.x,targetZ:u.z,timer:1+Math.random()*2.5})}for(const u of h){if(u.kind==="fiber"&&this.gameState.fibers.has(u.id)||u.kind==="tablet"&&this.gameState.tablets.has(u.id))continue;const c=Et(u.x,u.z).elev*ht,m=u.kind==="fiber"?zm():Gm();m.position.set(u.x,c,u.z),m.traverse(g=>{g.isMesh&&(g.userData={type:"collectible",item:u})}),this.worldGroup.add(m),this.collectibleMeshes.set(u.id,{group:m,baseY:c,kind:u.kind})}this.blockadeMeshes.clear();for(const u of ga){if(this.gameState.completedQuests.has(u.questId))continue;const c=[{x:u.x,z:u.z}];u.altX!==void 0&&c.push({x:u.altX,z:u.altZ});const m=new Le;for(const g of c){const v=Et(g.x,g.z).elev*ht,p=new Le;if(p.position.set(g.x,v,g.z),u.kind==="guard"||u.kind==="ember"){const f=Er(u.kind==="ember"?"ember":"scout");p.add(f);const S=u.kind==="ember"?14170152:10250296;P(p,2.8,.16,.16,S,0,.65,.45),P(p,.18,.8,.18,7095332,-1.1,.4,.45),P(p,.18,.8,.18,7095332,1.1,.4,.45)}else u.kind==="bamboo"?(P(p,.24,.24,2.8,5022780,-.45,.35,0),P(p,.24,.24,2.8,6076488,0,.55,0),P(p,.24,.24,2.8,3968048,.45,.35,0)):(P(p,1.1,.9,1,7107712,-.7,.45,0),P(p,1.2,1.1,1.1,6055024,.15,.55,.1),P(p,1,.85,.95,8160400,.95,.42,-.05));p.traverse(f=>{f.isMesh&&(f.userData={type:"blockade",blockade:u})}),m.add(p)}this.worldGroup.add(m),this.blockadeMeshes.set(u.id,m)}this.posX=e,this.posZ=t,this.tileX=e,this.tileZ=t,this.posY=Et(e,t).elev*ht,this.boy.position.set(this.posX,this.posY,this.posZ),this.boy.rotation.y=n,this.updateChunks(),this.snapCamera(),this.updateRegionHud()}loadInterior(e,t){this.isInterior=!0,this.activeInterior=e,this.activeBuildingReturn=t,this.npcEntries=[],this.worldGroup.clear(),this.chunkGroup.clear(),this.activeChunks.clear(),this.lastChunkKey="",this.monkeyMeshes.clear(),this.collectibleMeshes.clear(),this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1;const n=e.themeBg??1580072;this.scene.background=new ze(n),this.scene.fog.color.setHex(n);const s=e.rows.map(r=>r.split("").map(a=>jt[a]??0));this.interiorGrid=s;for(let r=0;r<e.height;r++)for(let a=0;a<e.width;a++){const l=s[r][a],h=l===jt["#"],o=l===jt["~"],d=h?e.wallColor??8951984:o?e.id==="gluttempel"?15751200:2917584:l===jt.E?15224896:e.floorColor??14461028,u=h?2.2:o?.35:.6,c=h?.8:o?-.38:-.3,m=P(this.worldGroup,1,u,1,d,a,c,r);if(m.userData={type:"tile",tx:a,tz:r},l===jt.B){const g=Bm();g.position.set(a,0,r),this.worldGroup.add(g)}}for(const r of e.monkeys){if(this.gameState.tamedMapMonkeys.has(r.id)||r.bossId&&this.gameState.defeatedBosses.has(r.bossId))continue;const a=r.isNpc?Er(r.npcStyle):yi(r.texture);a.position.set(r.x,0,r.y),a.traverse(l=>{l.isMesh&&(l.userData={type:"monkey",monkey:{...r,z:r.y}})}),this.worldGroup.add(a),this.monkeyMeshes.set(r.id,{group:a,baseY:0})}this.posX=e.spawnX,this.posZ=e.spawnY,this.tileX=e.spawnX,this.tileZ=e.spawnY,this.posY=0,this.boy.position.set(this.posX,0,this.posZ),this.boy.rotation.y=Math.PI,this.rebuildClickables(),this.snapCamera(),e.name&&this.ui.refreshHud(e.name)}refreshMapMonkeys(){for(const[e,t]of this.monkeyMeshes.entries())this.gameState.tamedMapMonkeys.has(e)&&(t.group.visible=!1)}updateRegionHud(){if(!this.isInterior){for(const e of La)Math.hypot(this.tileX-e.cx,this.tileZ-e.cz)<=e.r&&this.gameState.visitedTowns?.add(e.id);this.ui.refreshHud(`${Lm(this.tileX,this.tileZ)} (${this.tileX},${this.tileZ})`)}}snapCamera(){const e=this.isPortrait?13.5:11.2,t=this.isPortrait?12.2:10;this.camera.position.set(this.boy.position.x,this.boy.position.y+e,this.boy.position.z+t),this.camera.lookAt(this.boy.position.x,this.boy.position.y+.6,this.boy.position.z)}canStepTo(e,t,n,s){if(this.isInterior)return!(e<0||e>=this.activeInterior.width||t<0||t>=this.activeInterior.height||Qo.has(this.interiorGrid[t][e])||this.activeInterior.monkeys.some(h=>h.x===e&&h.y===t));if(e<0||e>=Un||t<0||t>=Fn)return!1;const r=Et(e,t),a=Et(n,s);if($o.has(r.tile)||Bs(e,t))return!1;const l=Jo(e,t,this.gameState);return l?(this.lastBlockadeTip!==l.id&&!this.ui.isModalOpen()&&(this.lastBlockadeTip=l.id,this.ui.showDialog(l.blockedMsg)),!1):!(Math.abs(r.elev-a.elev)>1||this.overworldData.monkeys.some(h=>h.x===e&&h.z===t&&!this.gameState.tamedMapMonkeys.has(h.id))||this.npcEntries.some(h=>Math.round(h.curX)===e&&Math.round(h.curZ)===t)||this.animalEntries?.some(h=>Math.round(h.curX)===e&&Math.round(h.curZ)===t))}handleTap(e,t,n,s){if(this.ui.isModalOpen()||this.cameraCutscene)return;const r=new qe(e/n*2-1,-(t/s)*2+1);this.raycaster.setFromCamera(r,this.camera);const a=this.raycaster.intersectObjects(this.clickableObjects,!1);if(a.length===0)return;const l=a[0],h=l.object.userData,o=this.isInterior?0:Math.max(0,this.tileX-24),d=this.isInterior?0:Math.max(0,this.tileZ-24),u=this.isInterior?this.activeInterior.width:Math.min(49,Un-o),c=this.isInterior?this.activeInterior.height:Math.min(49,Fn-d),m=(f,S)=>{const T=f+o,E=S+d;return T<0||T>=Un||E<0||E>=Fn?!1:this.isInterior?!Qo.has(this.interiorGrid[E][T]):!$o.has(Et(T,E).tile)&&!Bs(T,E)&&!Jo(T,E,this.gameState)},g=(f,S,T=!1)=>{const E=this.tileX-o,C=this.tileZ-d,A=f-o,_=S-d;if(A<0||A>=u||_<0||_>=c)return null;const y=T?Dm(u,c,m,E,C,A,_):tc(u,c,m,E,C,A,_);return y?y.map(k=>({x:k.x+o,y:k.y+d})):null};if(h.type==="monkey"){const f=h.monkey,S=f.z??f.y,T=g(f.x,S,!0);T!==null&&(this.pathQueue=T,this.pendingAction={type:"monkey",monkey:{...f,z:S}},this.targetMarker.position.set(f.x,this.getElev(f.x,S)*ht,S),this.targetMarker.visible=!0,T.length===0&&this.completePendingAction());return}if(h.type==="npc"){const f=h.npc,S=g(f.x,f.z,!0);S!==null&&(this.pathQueue=S,this.pendingAction={type:"npc",npc:f},this.targetMarker.position.set(f.x,this.getElev(f.x,f.z)*ht,f.z),this.targetMarker.visible=!0,S.length===0&&this.completePendingAction());return}if(h.type==="portal"){const f=h.portal,S=g(f.x,f.z,!1);S!==null&&(this.pathQueue=S,this.pendingAction={type:"portal",portal:f},this.targetMarker.position.set(f.x,this.getElev(f.x,f.z)*ht,f.z),this.targetMarker.visible=!0,S.length===0&&this.completePendingAction());return}if(h.type==="collectible"){const f=h.item,S=g(f.x,f.z,!1);S!==null&&(this.pathQueue=S,this.pendingAction={type:"collectible",item:f},this.targetMarker.position.set(f.x,this.getElev(f.x,f.z)*ht,f.z),this.targetMarker.visible=!0,S.length===0&&this.completePendingAction());return}if(h.type==="blockade"){const f=h.blockade,S=g(f.x,f.z,!0);S!==null?(this.pathQueue=S,this.pendingAction={type:"blockade",blockade:f},this.targetMarker.position.set(f.x,this.getElev(f.x,f.z)*ht,f.z),this.targetMarker.visible=!0,S.length===0&&this.completePendingAction()):this.ui.showDialog(f.blockedMsg);return}if(h.type==="building"){const f=h.building,S=g(f.doorX,f.doorZ,!1);S!==null&&(this.pathQueue=S,this.pendingAction={type:"enter",building:f},this.targetMarker.position.set(f.doorX,this.getElev(f.doorX,f.doorZ)*ht,f.doorZ),this.targetMarker.visible=!0,S.length===0&&this.completePendingAction());return}let v=h.tx,p=h.tz;if(h.type==="groundInst"&&l.instanceId!==void 0&&(v=h.startX+l.instanceId%h.cw,p=h.startZ+Math.floor(l.instanceId/h.cw)),v!==void 0&&p!==void 0){if(this.isFlying){this.pathQueue=[{x:v,y:p}],this.pendingAction=null,this.targetMarker.position.set(v,this.getElev(v,p)*ht+.1,p),this.targetMarker.visible=!0;return}const f=g(v,p,!1);f&&f.length>0&&(this.pathQueue=f,this.pendingAction=null,this.targetMarker.position.set(v,this.getElev(v,p)*ht,p),this.targetMarker.visible=!0)}}completePendingAction(){if(this.targetMarker.visible=!1,!this.pendingAction)return;const e=this.pendingAction;if(this.pendingAction=null,e.type==="blockade"){this.ui.showDialog(e.blockade.blockedMsg);return}if(e.type==="npc"){const t=e.npc;this.boy.rotation.y=Math.atan2(t.x-this.posX,t.z-this.posZ),this.gameState.talkedNpcs.add(t.id),t.heals&&(Os(this.gameState.team),this.gameState.bananas<6&&(this.gameState.bananas=8),this.gameState.kongballs<6&&(this.gameState.kongballs=12),this.updateRegionHud()),this.ui.checkQuests(),this.ui.showDialog(t.dialog)}else if(e.type==="portal"){const t=jo[e.portal.id];t&&this.loadInterior(t,e.portal)}else if(e.type==="monkey"){const t=e.monkey;this.boy.rotation.y=Math.atan2(t.x-this.posX,t.z-this.posZ),t.wild?this.onStartBattle(t.speciesId,t.level,t.id,t.bossId??null):(t.heals&&(Os(this.gameState.team),this.gameState.bananas<6&&(this.gameState.bananas=8),this.gameState.kongballs<6&&(this.gameState.kongballs=12),this.updateRegionHud()),this.ui.showDialog(t.dialog))}else if(e.type==="collectible")this.collectItem(e.item);else if(e.type==="enter"){const t=Es[e.building.id]??Es.house;t&&this.loadInterior(t,e.building)}}collectItem(e){if(e.kind==="chest"){if(this.gameState.openedChests??=new Set,this.gameState.openedChests.has(e.id))return;this.gameState.openedChests.add(e.id),this.gameState.bananas+=2,this.gameState.kongballs+=3}else if(e.kind==="fiber"){if(this.gameState.fibers.has(e.id))return;this.gameState.fibers.add(e.id)}else{if(this.gameState.tablets.has(e.id))return;this.gameState.tablets.add(e.id)}const t=this.collectibleMeshes.get(e.id);t&&(t.group.visible=!1),this.updateRegionHud(),this.ui.checkQuests(),this.ui.showDialog(e.dialog)}checkStepTriggers(e,t){if(this.isInterior)return this.activeInterior.exits.find(h=>h.x===e&&h.y===t)&&this.activeBuildingReturn?(this.loadOverworld(this.activeBuildingReturn.exitSpawnX,this.activeBuildingReturn.exitSpawnZ,0),!0):!1;const n=this.overworldData.portals.find(l=>l.x===e&&l.z===t);if(n){const l=jo[n.id];if(l)return this.loadInterior(l,n),!0}const s=this.overworldData.buildings.find(l=>l.doorX===e&&l.doorZ===t);if(s){const l=Es[s.id]??Es.house;if(l)return this.loadInterior(l,s),!0}const r=this.overworldData.collectibles.find(l=>l.x===e&&l.z===t&&!(l.kind==="fiber"?this.gameState.fibers.has(l.id):this.gameState.tablets.has(l.id)));if(r)return this.collectItem(r),!0;const a=`${e},${t}`;if(Et(e,t).tile===te.TALL_GRASS&&this.lastGrassTile!==a&&(this.lastGrassTile=a,Math.random()<.16)){const l=t<240?"glutmakak":t<500?"nebelkapuziner":Math.random()<.65?"bambusbueffel":"welli",h=t<240?7:t<500?5:4;return this.joy.mag=0,this.onStartBattle(l,h,null,null),!0}return!1}getKeyboardVector(){let e=0,t=0;(this.keys.has("ArrowLeft")||this.keys.has("KeyA"))&&(e-=1),(this.keys.has("ArrowRight")||this.keys.has("KeyD"))&&(e+=1),(this.keys.has("ArrowUp")||this.keys.has("KeyW"))&&(t-=1),(this.keys.has("ArrowDown")||this.keys.has("KeyS"))&&(t+=1);const n=Math.hypot(e,t);if(n===0)return null;const s=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");return{vx:e/n,vz:t/n,mag:s?1:.6}}update(e){this.elapsed+=e,this.uTime.value=this.elapsed;const t=this.waterMat.userData.waterTex;t&&(t.offset.x=this.elapsed*.08%1,t.offset.y=this.elapsed*.05%1);for(const[o,d]of this.monkeyMeshes.entries()){if(!d.group.visible)continue;const u=o.length*1.3,c=this.elapsed+u;let m=!1;if(d.wander){if(d.timer-=e,d.timer<=0){d.timer=1.6+Math.random()*2.4;const S=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],[T,E]=S[Math.floor(Math.random()*S.length)],C=d.homeX+T,A=d.homeZ+E;this.canStepTo(C,A,d.curX,d.curZ)&&(d.targetX=C,d.targetZ=A)}const v=d.targetX-d.curX,p=d.targetZ-d.curZ,f=Math.hypot(v,p);if(f>.02){m=!0;const S=Math.min(f,e*1.6);d.curX+=v/f*S,d.curZ+=p/f*S,d.data.x=Math.round(d.curX),d.data.z=Math.round(d.curZ),d.baseY=Et(d.data.x,d.data.z).elev*ht,d.group.position.set(d.curX,d.baseY+Math.abs(Math.sin(c*10))*.11,d.curZ),d.group.rotation.y=Math.atan2(v,p)}else d.group.position.y=d.baseY+Math.abs(Math.sin(c*3.4))*.05}else d.group.position.y=d.baseY+Math.abs(Math.sin(c*3.4))*.05;const g=d.group.userData;if(g.isMonkey){if(m){const v=Math.sin(c*12)*.65;g.leftLeg.rotation.x=v,g.rightLeg.rotation.x=-v,g.leftArm.rotation.x=-v*.85-.2,g.rightArm.rotation.x=v*.85-.2,g.leftArm.rotation.z=-.15,g.rightArm.rotation.z=.15,g.tail.rotation.y=Math.sin(c*9)*.45,g.tail.rotation.x=.2+Math.cos(c*9)*.15,g.head.rotation.x=Math.sin(c*12)*.08,g.head.rotation.y=0}else g.leftLeg.rotation.x*=.8,g.rightLeg.rotation.x*=.8,g.leftArm.rotation.x=-.25+Math.sin(c*4.2)*.26,g.rightArm.rotation.x=-.25-Math.sin(c*4.2)*.26,g.leftArm.rotation.z=-.18-Math.sin(c*3.1)*.12,g.rightArm.rotation.z=.18+Math.sin(c*3.1)*.12,g.tail.rotation.y=Math.sin(c*5.2)*.38,g.tail.rotation.x=Math.cos(c*4)*.15,g.head.rotation.y=Math.sin(c*1.9)*.24,g.head.rotation.z=Math.cos(c*1.5)*.08,g.head.rotation.x=Math.sin(c*3.4)*.06;g.leftWing&&g.rightWing&&(g.leftWing.rotation.z=Math.sin(c*11)*.52,g.rightWing.rotation.z=-Math.sin(c*11)*.52)}}for(const[o,d]of this.collectibleMeshes.entries())d.group.visible&&d.kind==="fiber"&&(d.group.rotation.y+=e*1.6,d.group.position.y=d.baseY+Math.sin(this.elapsed*2.8+o.length)*.08);for(const o of this.npcEntries){if(!o.data.wander)continue;if(o.timer-=e,o.timer<=0){o.timer=2.2+Math.random()*2.4;const m=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],[g,v]=m[Math.floor(Math.random()*m.length)],p=o.homeX+g,f=o.homeZ+v;this.canStepTo(p,f,o.curX,o.curZ)&&(o.targetX=p,o.targetZ=f,o.data.x=p,o.data.z=f)}const d=o.targetX-o.curX,u=o.targetZ-o.curZ,c=Math.hypot(d,u);if(c>.02){const m=Math.min(c,e*1.5);o.curX+=d/c*m,o.curZ+=u/c*m,o.group.position.set(o.curX,o.baseY,o.curZ),o.group.rotation.y=Math.atan2(d,u);const g=Math.sin(this.elapsed*10)*.4;o.group.userData.leftLeg.rotation.x=g,o.group.userData.rightLeg.rotation.x=-g}else o.group.userData.leftLeg.rotation.x*=.7,o.group.userData.rightLeg.rotation.x*=.7}if(this.animalEntries)for(const o of this.animalEntries){if(o.timer-=e,o.timer<=0){o.timer=1.8+Math.random()*2.8;const m=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],[g,v]=m[Math.floor(Math.random()*m.length)],p=o.homeX+g,f=o.homeZ+v;this.canStepTo(p,f,o.curX,o.curZ)&&(o.targetX=p,o.targetZ=f)}const d=o.targetX-o.curX,u=o.targetZ-o.curZ,c=Math.hypot(d,u);if(c>.02){const m=Math.min(c,e*1.2);o.curX+=d/c*m,o.curZ+=u/c*m,o.group.position.set(o.curX,o.baseY+Math.abs(Math.sin(this.elapsed*9))*.05,o.curZ),o.group.rotation.y=Math.atan2(d,u)}}let n=!1;if(this.cameraCutscene){const o=this.cameraCutscene;o.t+=e;const d=o.segments[o.idx],u=Math.min(1,o.t/d.duration),c=u*u*(3-2*u);if(this.camera.position.set(d.fromPos[0]+(d.toPos[0]-d.fromPos[0])*c,d.fromPos[1]+(d.toPos[1]-d.fromPos[1])*c,d.fromPos[2]+(d.toPos[2]-d.fromPos[2])*c),this.camera.lookAt(d.fromLook[0]+(d.toLook[0]-d.fromLook[0])*c,d.fromLook[1]+(d.toLook[1]-d.fromLook[1])*c,d.fromLook[2]+(d.toLook[2]-d.fromLook[2])*c),u>=1&&(o.t=0,o.idx+=1,o.idx>=o.segments.length)){const m=o.onDone;this.cameraCutscene=null,m&&m()}return}if(!this.ui.isModalOpen()){const o=this.getKeyboardVector(),d=this.joy.mag>.08?this.joy:o;if(d){(this.pathQueue.length>0||this.pendingAction)&&(this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1);const u=this.isFlying?13.5:d.mag>.65?$m:el,c=this.posX+d.vx*u*e,m=this.posZ+d.vz*u*e,g=Math.round(this.posX),v=Math.round(this.posZ),p=Math.round(c);(this.isFlying?p>=2&&p<Un-2:p===g||this.canStepTo(p,v,g,v))&&(this.posX=c);const f=Math.round(this.posX),S=Math.round(m);(this.isFlying?S>=2&&S<Fn-2:S===v||this.canStepTo(f,S,f,v))&&(this.posZ=m),this.boy.rotation.y=Math.atan2(d.vx,d.vz),n=!0;const T=Math.round(this.posX),E=Math.round(this.posZ);(T!==this.tileX||E!==this.tileZ)&&(this.tileX=T,this.tileZ=E,this.updateChunks(),this.updateRegionHud(),this.isFlying||this.checkStepTriggers(T,E))}else if(this.pathQueue.length>0){const u=this.pathQueue[0],c=u.x-this.posX,m=u.y-this.posZ,g=Math.hypot(c,m);if(g<(this.isFlying?.35:.08))this.posX=u.x,this.posZ=u.y,this.tileX=u.x,this.tileZ=u.y,this.pathQueue.shift(),this.updateChunks(),this.updateRegionHud(),this.isFlying?this.pathQueue.length===0&&(this.targetMarker.visible=!1):this.checkStepTriggers(this.tileX,this.tileZ)||(this.pathQueue.length===0&&this.pendingAction?this.completePendingAction():this.pathQueue.length===0&&(this.targetMarker.visible=!1));else{const v=Math.min(g,(this.isFlying?13.5:el)*e);this.posX+=c/g*v,this.posZ+=m/g*v,this.boy.rotation.y=Math.atan2(c,m),n=!0;const p=Math.round(this.posX),f=Math.round(this.posZ);this.isFlying&&(p!==this.tileX||f!==this.tileZ)&&(this.tileX=p,this.tileZ=f,this.updateChunks(),this.updateRegionHud())}}}const s=this.getElev(Math.round(this.posX),Math.round(this.posZ))*ht,r=this.isFlying?Math.max(s+2.8,3.6)+Math.sin(this.elapsed*4.2)*.18:s;if(this.posY+=(r-this.posY)*Math.min(1,e*14),this.boy.position.set(this.posX,this.isFlying?this.posY+.15:this.posY,this.posZ),this.flyMount&&(this.flyMount.visible=this.isFlying&&!this.isInterior,this.flyMount.visible)){this.flyMount.position.set(this.posX,this.posY-.55,this.posZ),this.flyMount.rotation.y=this.boy.rotation.y;const o=this.flyMount.userData;if(o.leftWing&&o.rightWing){const d=Math.sin(this.elapsed*14)*.58;o.leftWing.rotation.z=d,o.rightWing.rotation.z=-d}o.tail&&(o.tail.rotation.y=Math.sin(this.elapsed*8)*.35)}if(n&&!this.isFlying){this.walkPhase+=e*15;const o=Math.sin(this.walkPhase)*.55;this.boy.userData.leftLeg.rotation.x=o,this.boy.userData.rightLeg.rotation.x=-o,this.boy.userData.leftArm.rotation.x=-o*.7,this.boy.userData.rightArm.rotation.x=o*.7}else this.boy.userData.leftLeg.rotation.x*=.75,this.boy.userData.rightLeg.rotation.x*=.75,this.boy.userData.leftArm.rotation.x*=.75,this.boy.userData.rightArm.rotation.x*=.75;const a=this.isFlying?3.8:0,l=(this.isPortrait?13.5:11.2)+a,h=(this.isPortrait?12.2:10)+a;this.camera.position.x+=(this.boy.position.x-this.camera.position.x)*.14,this.camera.position.y+=(this.boy.position.y+l-this.camera.position.y)*.14,this.camera.position.z+=(this.boy.position.z+h-this.camera.position.z)*.14,this.camera.lookAt(this.boy.position.x,this.boy.position.y+.6,this.boy.position.z),this.sun.position.set(this.boy.position.x+12,this.boy.position.y+22,this.boy.position.z+14),this.sun.target.position.copy(this.boy.position)}toggleFly(){if(!(this.isInterior||!this.gameState.team.some(t=>t.ability==="Fliegen"))){if(!this.isFlying){this.isFlying=!0,this.ui.isFlying=!0,this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1,this.flyMount||(this.flyMount=yi("monkey-sky"),this.flyMount.scale.setScalar(1.25),this.scene.add(this.flyMount)),this.flyMount.visible=!0,this.ui.refreshHud();return}if(this.isFlying=!1,this.ui.isFlying=!1,this.pathQueue=[],this.pendingAction=null,this.targetMarker.visible=!1,this.flyMount&&(this.flyMount.visible=!1),!this.canStepTo(this.tileX,this.tileZ,this.tileX,this.tileZ)){e:for(let t=1;t<=12;t++)for(let n=-t;n<=t;n++)for(let s=-t;s<=t;s++){const r=this.tileX+s,a=this.tileZ+n;if(this.canStepTo(r,a,r,a)){this.posX=r,this.posZ=a,this.tileX=r,this.tileZ=a;break e}}this.updateChunks(),this.updateRegionHud()}this.ui.refreshHud()}}playIntroCutscene(){const e=this.isPortrait?13.5:11.2,t=this.isPortrait?12.2:10;this.cameraCutscene={idx:0,t:0,segments:[{fromPos:[500,15,745],toPos:[500,13,815],fromLook:[500,3,738],toLook:[500,2,800],duration:1.8},{fromPos:[500,13,815],toPos:[this.posX,this.posY+e,this.posZ+t],fromLook:[500,2,800],toLook:[this.posX,this.posY+.6,this.posZ],duration:2}],onDone:()=>{this.ui.showDialog(["Dorfältester: „Willkommen in der Welt von Konga Kao!“","Dorfältester: „Vom Glut-Tempel im Norden bis zu unseren Pfahlbauten in Momo Kai leben hier wilde Kongmon.“","Dorfältester: „Dein Partner Kokonga wartet schon! Sprich mit mir am Steg, damit der Wächter die Nordbrücke öffnet!“"])}}}playBlockadeClearCutscene(e){if(this.isInterior){const o=this.blockadeMeshes.get(e.id);o&&(o.visible=!1);return}const t=this.isPortrait?13.5:11.2,n=this.isPortrait?12.2:10,s=Et(e.x,e.z).elev*ht,r=[this.camera.position.x,this.camera.position.y,this.camera.position.z],a=[this.boy.position.x,this.boy.position.y+.6,this.boy.position.z],l=[e.x,s+9.5,e.z+8.5],h=[e.x,s+.6,e.z];this.cameraCutscene={idx:0,t:0,segments:[{fromPos:r,toPos:l,fromLook:a,toLook:h,duration:1.1},{fromPos:l,toPos:l,fromLook:h,toLook:h,duration:.7}],onDone:()=>{const o=this.blockadeMeshes.get(e.id);o&&(o.visible=!1),this.ui.showDialog([e.clearMsg],()=>{this.cameraCutscene={idx:0,t:0,segments:[{fromPos:l,toPos:[this.boy.position.x,this.boy.position.y+t,this.boy.position.z+n],fromLook:h,toLook:[this.boy.position.x,this.boy.position.y+.6,this.boy.position.z],duration:1}]}})}}}}class Qm{constructor(e,t,n){this.gameState=e,this.ui=t,this.onComplete=n,this.active=!1,this.busy=!1,this.mode="main",this.tameBonus=0,this.elapsed=0,this.scene=new Tl,this.scene.background=new ze(7915768),this.scene.fog=new zs(10017016,14,30),this.camera=new Kt(42,1,.1,60),this.camera.position.set(-2.4,3.2,6.2),this.camera.lookAt(.2,.8,-.4);const s=new Fl(16777215,4753472,1);this.scene.add(s);const r=new kl(16775400,1.2);r.position.set(5,10,6),r.castShadow=!0,this.scene.add(r),P(this.scene,24,.6,24,6470740,0,-.5,0,!1),P(this.scene,2.8,.28,2.8,8444008,-1.6,-.06,1.3),P(this.scene,2.8,.28,2.8,8444008,1.7,-.06,-1.6),this.stageGroup=new Le,this.scene.add(this.stageGroup),this.animQueue=[]}resize(e,t){this.camera.aspect=e/t,e<t?(this.camera.fov=48,this.camera.position.set(-1.6,3.6,7.6),this.camera.lookAt(.1,.5,-.3)):(this.camera.fov=40,this.camera.position.set(-2.4,3,6.2),this.camera.lookAt(.2,.75,-.3)),this.camera.updateProjectionMatrix()}start(e,t,n=null,s=null){this.enemy=Jl(e,t),this.mapMonkeyId=n,this.bossId=s,this.tameBonus=0,this.busy=!1,this.mode="main",this.animQueue=[],this.active=!0,this.activeIdx=this.gameState.team.findIndex(a=>a.hp>0),this.activeIdx===-1&&(Os(this.gameState.team),this.activeIdx=0),this.stageGroup.clear();const r=this.getActiveMon();this.playerMesh=yi(r.texture),this.playerMesh.position.set(-1.6,.08,1.3),this.playerMesh.rotation.y=Math.PI*.78,this.playerMesh.scale.setScalar(1.15),this.stageGroup.add(this.playerMesh),this.enemyMesh=yi(this.enemy.texture),this.enemyMesh.position.set(1.7,.08,-1.6),this.enemyMesh.rotation.y=-Math.PI*.22,this.enemyMesh.scale.setScalar(1.2),this.stageGroup.add(this.enemyMesh),this.ui.showBattleHud(!0),this.syncUI(`Ein wildes ${this.enemy.name} erscheint!`),this.renderMenu()}getActiveMon(){return this.gameState.team[this.activeIdx]}computeCatchChance(){const t=1-this.enemy.hp/this.enemy.maxHp*.68,n=this.enemy.catchRate*t+this.tameBonus/100;return Math.min(.95,Math.max(.15,n))}syncUI(e){const t=Math.round(this.computeCatchChance()*100);this.ui.updateBattleStatus(this.enemy,this.getActiveMon(),t,e)}renderMenu(){if(this.mode==="main")this.ui.setBattleButtons([{label:"ANGRIFF",cls:"btn-atk",disabled:this.busy,onClick:()=>{this.mode="moves",this.renderMenu()}},{label:`FÜTTERN (${this.gameState.bananas})`,cls:"btn-feed",disabled:this.busy,onClick:()=>this.doFeed()},{label:`ZÄHMEN (${this.gameState.kongballs})`,cls:"btn-tame",disabled:this.busy,onClick:()=>this.doTame()},{label:"FLUCHT",cls:"btn-run",disabled:this.busy,onClick:()=>this.finish(!1)}]);else{const t=this.getActiveMon().moves.slice(0,3).map(n=>({label:n.name,cls:"btn-atk",disabled:this.busy,onClick:()=>this.doAttack(n)}));t.push({label:"ZURÜCK",cls:"btn-run",disabled:this.busy,onClick:()=>{this.mode="main",this.renderMenu()}}),this.ui.setBattleButtons(t)}}doAttack(e){this.busy=!0,this.mode="main",this.renderMenu();const t=this.getActiveMon(),n=Math.max(2,Math.round((e.power+t.atk*.6)*(.85+Math.random()*.3)));this.syncUI(`${t.name} setzt ${e.name} ein!`),this.playAttackAnimation(this.playerMesh,this.enemyMesh,!0,e,()=>{this.enemy.hp=Math.max(0,this.enemy.hp-n),e.calmBonus&&(this.tameBonus=Math.min(60,this.tameBonus+e.calmBonus)),this.syncUI(),this.playBlink(this.enemyMesh,()=>{this.enemy.hp<=0?(this.grantXp(25),this.mapMonkeyId&&this.gameState.tamedMapMonkeys.add(this.mapMonkeyId),this.bossId&&this.gameState.defeatedBosses.add(this.bossId),this.syncUI(`${this.enemy.name} besiegt! ${t.name} erhält 25 EP.`),setTimeout(()=>this.finish(!1),1100)):setTimeout(()=>this.enemyTurn(),300)})})}doFeed(){if(this.gameState.bananas<=0){this.syncUI("Keine Bananen mehr übrig!");return}this.busy=!0,this.gameState.bananas-=1,this.tameBonus=Math.min(60,this.tameBonus+25),this.renderMenu(),this.syncUI(`Du wirfst eine Gold-Banane! ${this.enemy.name} wird zutraulicher.`);const e=new Le;P(e,.32,.16,.16,16308280,0,0,0),e.position.set(-1.3,.7,1),this.stageGroup.add(e),this.tweenObj(e.position,{x:1.7,y:.9,z:-1.6},.35,()=>{this.stageGroup.remove(e),this.syncUI(),Math.random()<.5?(this.syncUI(`${this.enemy.name} knabbert zufrieden an der Banane!`),this.busy=!1,this.renderMenu()):setTimeout(()=>this.enemyTurn(),350)})}doTame(){if(this.gameState.kongballs<=0){this.syncUI("Keine Kong-Bälle mehr übrig!");return}this.busy=!0,this.gameState.kongballs-=1,this.renderMenu(),this.syncUI(`Du wirfst einen Kong-Ball auf ${this.enemy.name}!`);const e=new Le;P(e,.38,.2,.38,14696512,0,.1,0),P(e,.38,.18,.38,16316664,0,-.09,0),e.position.set(-1.3,.8,1),this.stageGroup.add(e),this.tweenObj(e.position,{x:1.7,y:.35,z:-1.6},.38,()=>{this.enemyMesh.visible=!1;const t=Math.random()<this.computeCatchChance();this.playWobble(e,t?3:2,()=>{t?(this.syncUI(`Hurra! ${this.enemy.name} wurde gezähmt und ist in deinem Team!`),this.gameState.team.push(this.enemy),this.mapMonkeyId&&this.gameState.tamedMapMonkeys.add(this.mapMonkeyId),this.bossId&&this.gameState.defeatedBosses.add(this.bossId),this.grantXp(20),setTimeout(()=>this.finish(!0),1200)):(this.stageGroup.remove(e),this.enemyMesh.visible=!0,this.syncUI(`Oh nein! ${this.enemy.name} hat sich befreit! Schwäche oder füttere es.`),setTimeout(()=>this.enemyTurn(),550))})})}enemyTurn(){const e=this.getActiveMon(),t=this.enemy.moves?.length?this.enemy.moves:[{name:"Tackle",type:"Normal"}],n=t[Math.floor(Math.random()*t.length)],s=Math.max(2,Math.round(this.enemy.atk*(.75+Math.random()*.4)));this.syncUI(`Wildes ${this.enemy.name} setzt ${n.name} ein!`),this.playAttackAnimation(this.enemyMesh,this.playerMesh,!1,n,()=>{e.hp=Math.max(0,e.hp-s),this.syncUI(),this.playBlink(this.playerMesh,()=>{if(e.hp<=0){const r=this.gameState.team.findIndex(a=>a.hp>0);if(r!==-1){this.activeIdx=r;const a=this.getActiveMon();this.stageGroup.remove(this.playerMesh),this.playerMesh=yi(a.texture),this.playerMesh.position.set(-1.6,.08,1.3),this.playerMesh.rotation.y=Math.PI*.78,this.playerMesh.scale.setScalar(1.15),this.stageGroup.add(this.playerMesh),this.syncUI(`${e.name} ist erschöpft! Los, ${a.name}!`),this.busy=!1,this.renderMenu()}else this.syncUI("Alle Kongmon sind erschöpft! Zurück ins Dorf..."),Os(this.gameState.team),setTimeout(()=>this.finish(!1),1100)}else this.busy=!1,this.renderMenu()})})}grantXp(e){const t=this.getActiveMon();for(t.xp+=e;t.xp>=t.nextXp;)t.xp-=t.nextXp,t.level+=1,t.nextXp=t.level*20,t.maxHp+=4,t.hp=t.maxHp,t.atk+=2;this.syncUI()}finish(e){this.active=!1,this.ui.showBattleHud(!1),this.onComplete(e)}playAttackAnimation(e,t,n,s,r){const a=s?.type??"Normal",l=(s?.name??"").toLowerCase(),h=e.position.x,o=e.position.z,d=t.position.x,u=t.position.z,c=e.userData,m=n?1.15:1.2;if(l.includes("banan")){c.rightArm&&(c.rightArm.rotation.x=-2.2);const g=new Le;P(g,.34,.14,.14,16308280,0,0,0),P(g,.12,.14,.14,7095332,-.18,.04,0),g.position.set(h,.9,o),this.stageGroup.add(g),this.animQueue.push({duration:.42,t:0,update:v=>{const p=Math.sin(v*Math.PI)*1.35;g.position.set(h+(d-h)*v,.9+p,o+(u-o)*v),g.rotation.x=v*14,g.rotation.z=v*10,c.rightArm&&(c.rightArm.rotation.x=-2.2+v*2.5)},done:()=>{this.stageGroup.remove(g),this.spawnParticles({x:d,y:.65,z:u},[16308280,16773256],7,"burst"),r()}})}else if(a==="Herz"||l.includes("kraul")){const g=n?.55:-.55,v=n?-.55:.55;this.animQueue.push({duration:.45,t:0,update:p=>{const f=Math.sin(p*Math.PI);e.position.set(h+g*f,.08+f*.45,o+v*f),c.leftArm&&c.rightArm&&(c.leftArm.rotation.x=-1.3+Math.sin(p*18)*.5,c.rightArm.rotation.x=-1.3-Math.sin(p*18)*.5)},done:()=>{e.position.set(h,.08,o),this.spawnParticles({x:d,y:.75,z:u},[16733593,16751052,16767048],7,"rise"),r()}})}else if(a==="Dschungel")this.animQueue.push({duration:.34,t:0,update:g=>{const v=Math.sin(g*Math.PI);if(e.position.y=.08+v*.65,c.leftArm&&c.rightArm){const p=g<.5?-2*(g*2):-2+2.6*((g-.5)*2);c.leftArm.rotation.x=p,c.rightArm.rotation.x=p}},done:()=>{e.position.y=.08;const g=new Le;for(let v=0;v<4;v++){const p=v/4*Math.PI*2+.4;P(g,.16,.9,.16,v%2===0?3717192:7399506,Math.cos(p)*.42,.45,Math.sin(p)*.42)}g.position.set(d,-.4,u),this.stageGroup.add(g),this.animQueue.push({duration:.36,t:0,update:v=>{const p=v<.4?v/.4:1-(v-.4)/.6;g.position.y=-.5+p*.65,g.rotation.y=v*2.5},done:()=>this.stageGroup.remove(g)}),this.spawnParticles({x:d,y:.6,z:u},[3717192,10025064],8,"burst"),r()}});else if(a==="Nebel"){const g=e.rotation.y;this.animQueue.push({duration:.44,t:0,update:v=>{const p=m*(1-Math.sin(v*Math.PI)*.55);e.scale.setScalar(p),e.rotation.y=g+v*Math.PI*2;const f=Math.sin(v*Math.PI)*.7;e.position.set(h+(d-h)*Math.sin(v*Math.PI)*.35,.08+f*.35,o+(u-o)*Math.sin(v*Math.PI)*.35)},done:()=>{e.scale.setScalar(m),e.rotation.y=g,e.position.set(h,.08,o),this.spawnParticles({x:d,y:.7,z:u},[9984240,7923967,14203135],9,"swirl"),r()}})}else if(a==="Glut")this.animQueue.push({duration:.38,t:0,update:g=>{c.head&&(c.head.rotation.x=-.35*Math.sin(g*Math.PI)),c.leftArm&&c.rightArm&&(c.leftArm.rotation.x=-1.6*Math.sin(g*Math.PI),c.rightArm.rotation.x=-1.6*Math.sin(g*Math.PI));const v=new Le;P(v,.28,.28,.28,16734232,0,0,0,!1),P(v,.16,.16,.16,16769096,0,.06,0,!1),v.position.set(h+(d-h)*g,.75+Math.sin(g*Math.PI)*.45,o+(u-o)*g),v.rotation.y=g*12,v.rotation.x=g*8,this.stageGroup.add(v),setTimeout(()=>this.stageGroup.remove(v),45)},done:()=>{this.spawnParticles({x:d,y:.65,z:u},[16734232,16752672,16771144],10,"rise"),r()}});else if(a==="Wasser"){const g=e.rotation.y;this.animQueue.push({duration:.4,t:0,update:v=>{e.rotation.y=g+v*Math.PI*2,e.position.y=.08+Math.sin(v*Math.PI)*.35;const p=new Le;P(p,.22,.22,.22,3713279,0,0,0,!1),p.position.set(h+(d-h)*v,.65+Math.sin(v*Math.PI)*.35,o+(u-o)*v),this.stageGroup.add(p),setTimeout(()=>this.stageGroup.remove(p),55)},done:()=>{e.rotation.y=g,e.position.y=.08,this.spawnParticles({x:d,y:.6,z:u},[3713279,9496831,16777215],10,"burst"),r()}})}else{const g=n?.85:-.85,v=n?-.85:.85;this.animQueue.push({duration:.26,t:0,update:p=>{const f=p<.5?p*2:(1-p)*2;e.position.set(h+g*f,.08+f*.32,o+v*f),c.leftArm&&c.rightArm&&(c.leftArm.rotation.x=-1.4*f,c.rightArm.rotation.x=-1.4*f),c.head&&(c.head.rotation.x=.28*f)},done:()=>{e.position.set(h,.08,o),this.spawnParticles({x:d,y:.65,z:u},[16777215,16310368],6,"burst"),r()}})}}spawnParticles(e,t,n,s){const r=[];for(let a=0;a<n;a++){const l=t[a%t.length],h=new Le;P(h,.16,.16,.16,l,0,0,0,!1),h.position.set(e.x,e.y,e.z),this.stageGroup.add(h);const o=a/n*Math.PI*2+Math.random()*.4;r.push({box:h,vx:Math.cos(o)*(s==="rise"?.55:1.35),vy:s==="rise"?1.4+Math.random()*.9:.9+Math.random()*.8,vz:Math.sin(o)*(s==="rise"?.55:1.35),angle:o})}this.animQueue.push({duration:.42,t:0,update:a=>{for(const l of r){if(s==="swirl"){const h=l.angle+a*6.5,o=.25+Math.sin(a*Math.PI)*.75;l.box.position.set(e.x+Math.cos(h)*o,e.y+a*.85,e.z+Math.sin(h)*o)}else l.box.position.set(e.x+l.vx*a,e.y+l.vy*a-(s==="burst"?1.4*a*a:0),e.z+l.vz*a);l.box.scale.setScalar(Math.max(.05,1-a*.85)),l.box.rotation.y=a*8}},done:()=>{for(const a of r)this.stageGroup.remove(a.box)}})}animateMonkeyIdle(e,t){const n=e?.userData;n?.isMonkey&&(n.leftArm.rotation.x=-.55+Math.sin(t*4.5)*.24,n.rightArm.rotation.x=-.55-Math.sin(t*4.5)*.24,n.leftArm.rotation.z=-.22-Math.sin(t*3.2)*.1,n.rightArm.rotation.z=.22+Math.sin(t*3.2)*.1,n.leftLeg.rotation.x=Math.sin(t*3.2)*.1,n.rightLeg.rotation.x=-Math.sin(t*3.2)*.1,n.tail.rotation.y=Math.sin(t*5.8)*.42,n.tail.rotation.x=Math.cos(t*4.4)*.16,n.head.rotation.y=Math.sin(t*2.2)*.16,n.head.rotation.x=Math.sin(t*3.2)*.08,n.leftWing&&n.rightWing&&(n.leftWing.rotation.z=Math.sin(t*11)*.5,n.rightWing.rotation.z=-Math.sin(t*11)*.5))}playBlink(e,t){let n=0;this.animQueue.push({duration:.36,t:0,update:s=>{const r=Math.floor(s*6);r!==n&&(n=r,e.visible=r%2===1)},done:()=>{e.visible=!0,t()}})}playWobble(e,t,n){this.animQueue.push({duration:t*.32,t:0,update:s=>{e.rotation.z=Math.sin(s*t*Math.PI*2)*.4},done:()=>{e.rotation.z=0,n()}})}tweenObj(e,t,n,s){const r={x:e.x,y:e.y,z:e.z};this.animQueue.push({duration:n,t:0,update:a=>{const l=1-(1-a)*(1-a);e.x=r.x+(t.x-r.x)*l,e.y=r.y+(t.y-r.y)*l,e.z=r.z+(t.z-r.z)*l},done:s})}update(e){if(this.active){this.elapsed+=e,this.playerMesh&&this.playerMesh.visible&&this.animQueue.length===0&&(this.playerMesh.position.y=.08+Math.abs(Math.sin(this.elapsed*3.2))*.05,this.animateMonkeyIdle(this.playerMesh,this.elapsed)),this.enemyMesh&&this.enemyMesh.visible&&this.animQueue.length===0&&(this.enemyMesh.position.y=.08+Math.abs(Math.cos(this.elapsed*3))*.05,this.animateMonkeyIdle(this.enemyMesh,this.elapsed+1.7));for(let t=this.animQueue.length-1;t>=0;t--){const n=this.animQueue[t];n.t+=e;const s=Math.min(1,n.t/n.duration);n.update(s),s>=1&&(this.animQueue.splice(t,1),n.done&&n.done())}}}}class jm{constructor(e,{onTap:t,isBlocked:n}){this.targetEl=e,this.onTap=t,this.isBlocked=n,this.baseEl=document.getElementById("joystick-base"),this.knobEl=document.getElementById("joystick-knob"),this.active=!1,this.pointerId=null,this.originX=0,this.originY=0,this.downTime=0,this.movedDist=0,this.holdTimer=null,this.vx=0,this.vz=0,this.magnitude=0,this.maxRadius=46,e.addEventListener("pointerdown",s=>this.onDown(s)),window.addEventListener("pointermove",s=>this.onMove(s)),window.addEventListener("pointerup",s=>this.onUp(s)),window.addEventListener("pointercancel",s=>this.onUp(s))}onDown(e){this.isBlocked&&this.isBlocked()||this.pointerId===null&&(this.pointerId=e.pointerId,this.originX=e.clientX,this.originY=e.clientY,this.downTime=performance.now(),this.movedDist=0,this.active=!1,this.vx=0,this.vz=0,this.magnitude=0,clearTimeout(this.holdTimer),this.holdTimer=setTimeout(()=>{this.pointerId===e.pointerId&&!this.active&&this.showAt(this.originX,this.originY)},130))}showAt(e,t){this.active=!0,this.baseEl.style.left=`${e}px`,this.baseEl.style.top=`${t}px`,this.knobEl.style.transform="translate(-50%, -50%)",this.baseEl.classList.remove("hidden")}onMove(e){if(e.pointerId!==this.pointerId)return;const t=e.clientX-this.originX,n=e.clientY-this.originY,s=Math.hypot(t,n);if(this.movedDist=Math.max(this.movedDist,s),!this.active&&s>9&&this.showAt(this.originX,this.originY),!this.active)return;const r=Math.min(s,this.maxRadius),a=Math.atan2(n,t),l=Math.cos(a)*r,h=Math.sin(a)*r;this.knobEl.style.transform=`translate(calc(-50% + ${l}px), calc(-50% + ${h}px))`,s<6?(this.vx=0,this.vz=0,this.magnitude=0):(this.vx=Math.cos(a),this.vz=Math.sin(a),this.magnitude=r/this.maxRadius)}onUp(e){if(e.pointerId!==this.pointerId)return;clearTimeout(this.holdTimer);const t=!this.active&&this.movedDist<10&&performance.now()-this.downTime<220;this.pointerId=null,this.active=!1,this.vx=0,this.vz=0,this.magnitude=0,this.baseEl.classList.add("hidden"),t&&this.onTap&&this.onTap(e.clientX,e.clientY)}}const br=document.getElementById("fullscreen-btn");br&&document.documentElement.requestFullscreen&&(br.classList.add("is-available"),br.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})}));const e0=document.getElementById("game"),Wn=new Em({antialias:!0});Wn.setPixelRatio(4);Wn.shadowMap.enabled=!0;Wn.shadowMap.type=nl;e0.appendChild(Wn.domElement);const Ia=bm();let hn,un;const zi=new Im(Ia,null,i=>{hn&&!un.active&&hn.loadOverworld(i.spawnX,i.spawnZ,0)});un=new Qm(Ia,zi,()=>{zi.refreshHud(),zi.checkQuests(),hn.refreshMapMonkeys()});hn=new Jm(Ia,zi,(i,e,t,n)=>{un.start(i,e,t,n)});const Tr=new jm(Wn.domElement,{isBlocked:()=>un.active||zi.isModalOpen(),onTap:(i,e)=>{un.active||hn.handleTap(i,e,window.innerWidth,window.innerHeight)}}),nc=()=>{const i=window.innerWidth,e=window.innerHeight;Wn.setSize(i,e),hn.resize(i,e),un.resize(i,e)};window.addEventListener("resize",nc);nc();let tl=performance.now();function ic(i){requestAnimationFrame(ic);const e=Math.min(.05,(i-tl)/1e3);tl=i,un.active?(un.update(e),Wn.render(un.scene,un.camera)):(hn.setJoystick(Tr.vx,Tr.vz,Tr.magnitude),hn.update(e),Wn.render(hn.scene,hn.camera))}requestAnimationFrame(ic);
