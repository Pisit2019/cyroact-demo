(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const mo="180",es={ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vp=0,Sc=1,Mp=2,vh=1,Mh=2,Nn=3,kn=0,$t=1,ln=2,Qn=0,ts=1,wc=2,Tc=3,Ac=4,Ep=5,fi=100,Sp=101,wp=102,Tp=103,Ap=104,Rp=200,Cp=201,Pp=202,Lp=203,Da=204,Na=205,Ip=206,Dp=207,Np=208,Fp=209,Up=210,Op=211,Bp=212,kp=213,zp=214,Fa=0,Ua=1,Oa=2,rs=3,Ba=4,ka=5,za=6,Ha=7,Eh=0,Hp=1,Gp=2,ei=0,Vp=1,Wp=2,Xp=3,Sh=4,$p=5,Yp=6,jp=7,wh=300,os=301,as=302,qr=303,Ga=304,go=306,Zr=1e3,qn=1001,Jr=1002,hn=1003,Th=1004,Is=1005,_n=1006,Gr=1007,Zn=1008,wn=1009,Ah=1010,Rh=1011,Hs=1012,Fl=1013,bi=1014,On=1015,tr=1016,Ul=1017,Ol=1018,Gs=1020,Ch=35902,Ph=35899,Lh=1021,Ih=1022,un=1023,Vs=1026,Ws=1027,Dh=1028,Bl=1029,Nh=1030,kl=1031,zl=1033,Vr=33776,Wr=33777,Xr=33778,$r=33779,Va=35840,Wa=35841,Xa=35842,$a=35843,Ya=36196,ja=37492,Ka=37496,qa=37808,Za=37809,Ja=37810,Qa=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,ll=37820,cl=37821,ul=36492,hl=36494,dl=36495,pl=36283,fl=36284,ml=36285,gl=36286,Kp=2300,qp=2301,Zp=3200,Jp=3201,Fh=0,Qp=1,Un="",Wt="srgb",ls="srgb-linear",Qr="linear",lt="srgb",Li=7680,No=7681,Fo=34055,Uo=34056,ef=517,eo=519,tf=512,nf=513,sf=514,Uh=515,rf=516,of=517,af=518,lf=519,Rc=35044,Cc="300 es",En=2e3,to=2001;class Ti{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pc=1234567;const ns=Math.PI/180,cs=180/Math.PI;function ms(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function Hl(n,e){return(n%e+e)%e}function cf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function uf(n,e,t){return n!==e?(t-n)/(e-n):0}function Us(n,e,t){return(1-t)*n+t*e}function hf(n,e,t,i){return Us(n,e,1-Math.exp(-t*i))}function df(n,e=1){return e-Math.abs(Hl(n,e*2)-e)}function pf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ff(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function mf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function gf(n,e){return n+Math.random()*(e-n)}function _f(n){return n*(.5-Math.random())}function xf(n){n!==void 0&&(Pc=n);let e=Pc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yf(n){return n*ns}function bf(n){return n*cs}function vf(n){return(n&n-1)===0&&n!==0}function Mf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ef(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sf(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Jn={DEG2RAD:ns,RAD2DEG:cs,generateUUID:ms,clamp:qe,euclideanModulo:Hl,mapLinear:cf,inverseLerp:uf,lerp:Us,damp:hf,pingpong:df,smoothstep:pf,smootherstep:ff,randInt:mf,randFloat:gf,randFloatSpread:_f,seededRandom:xf,degToRad:yf,radToDeg:bf,isPowerOfTwo:vf,ceilPowerOfTwo:Mf,floorPowerOfTwo:Ef,setQuaternionFromProperEuler:Sf,normalize:Gt,denormalize:qi};class ke{constructor(e=0,t=0){ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3];const d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==d||l!==p||u!==g){let m=1-a;const f=c*d+l*p+u*g+h*_,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){const T=Math.sqrt(v),M=Math.atan2(T,f*y);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T}const x=a*y;if(c=c*m+d*x,l=l*m+p*x,u=u*m+g*x,h=h*m+_*x,m===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-a*p,e[t+2]=l*g+u*p+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oo.copy(this).projectOnVector(e),this.sub(Oo)}reflect(e){return this.sub(Oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oo=new N,Lc=new zn;class je{constructor(e,t,i,s,r,o,a,c,l){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],y=s[1],v=s[4],x=s[7],T=s[2],M=s[5],R=s[8];return r[0]=o*_+a*y+c*T,r[3]=o*m+a*v+c*M,r[6]=o*f+a*x+c*R,r[1]=l*_+u*y+h*T,r[4]=l*m+u*v+h*M,r[7]=l*f+u*x+h*R,r[2]=d*_+p*y+g*T,r[5]=d*m+p*v+g*M,r[8]=d*f+p*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,p=l*r-o*c,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*l-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bo.makeScale(e,t)),this}rotate(e){return this.premultiply(Bo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Bo=new je;function Oh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wf(){const n=no("canvas");return n.style.display="block",n}const Ic={};function Xs(n){n in Ic||(Ic[n]=!0,console.warn(n))}function Tf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Dc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){const n={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===lt&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ls]:{primaries:e,whitePoint:i,transfer:Qr,toXYZ:Dc,fromXYZ:Nc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:Dc,fromXYZ:Nc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}const st=Af();function Bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ii;class Bh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ii===void 0&&(Ii=no("canvas")),Ii.width=e.width,Ii.height=e.height;const s=Ii.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ii}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=no("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bn(t[i]/255)*255):t[i]=Bn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rf=0;class _o{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ko(s[o].image)):r.push(ko(s[o]))}else r=ko(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ko(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cf=0;const zo=new N;class zt extends Ti{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,i=qn,s=qn,r=_n,o=Zn,a=un,c=wn,l=zt.DEFAULT_ANISOTROPY,u=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ms(),this.name="",this.source=new _o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zo).x}get height(){return this.source.getSize(zo).y}get depth(){return this.source.getSize(zo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zr:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zr:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=wh;zt.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,i=0,s=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,x=(p+1)/2,T=(f+1)/2,M=(u+d)/4,R=(h+_)/4,P=(g+m)/4;return v>x&&v>T?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=R/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=M/s,r=P/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=R/r,s=P/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pf extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new zt(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new _o(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends Pf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class kh extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lf extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tn{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cr.copy(i.boundingBox)),cr.applyMatrix4(e.matrixWorld),this.union(cr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),ur.subVectors(this.max,Ss),Di.subVectors(e.a,Ss),Ni.subVectors(e.b,Ss),Fi.subVectors(e.c,Ss),Vn.subVectors(Ni,Di),Wn.subVectors(Fi,Ni),ai.subVectors(Di,Fi);let t=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ai.z,ai.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ai.z,0,-ai.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ai.y,ai.x,0];return!Ho(t,Di,Ni,Fi,ur)||(t=[1,0,0,0,1,0,0,0,1],!Ho(t,Di,Ni,Fi,ur))?!1:(hr.crossVectors(Vn,Wn),t=[hr.x,hr.y,hr.z],Ho(t,Di,Ni,Fi,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Rn=[new N,new N,new N,new N,new N,new N,new N,new N],fn=new N,cr=new Tn,Di=new N,Ni=new N,Fi=new N,Vn=new N,Wn=new N,ai=new N,Ss=new N,ur=new N,hr=new N,li=new N;function Ho(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){li.fromArray(n,r);const a=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),c=e.dot(li),l=t.dot(li),u=i.dot(li);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const If=new Tn,ws=new N,Go=new N;class Mi{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):If.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);const t=ws.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ws,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(Go)),this.expandByPoint(ws.copy(e.center).sub(Go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Cn=new N,Vo=new N,dr=new N,Xn=new N,Wo=new N,pr=new N,Xo=new N;class xo{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Vo.copy(e).add(t).multiplyScalar(.5),dr.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(Vo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(dr),a=Xn.dot(this.direction),c=-Xn.dot(dr),l=Xn.lengthSq(),u=Math.abs(1-o*o);let h,d,p,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Vo).addScaledVector(dr,d),p}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);const i=Cn.dot(this.direction),s=Cn.dot(Cn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,i,s,r){Wo.subVectors(t,e),pr.subVectors(i,e),Xo.crossVectors(Wo,pr);let o=this.direction.dot(Xo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,e);const c=a*this.direction.dot(pr.crossVectors(Xn,pr));if(c<0)return null;const l=a*this.direction.dot(Wo.cross(Xn));if(l<0||c+l>o)return null;const u=-a*Xn.dot(Xo);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,i,s,r,o,a,c,l,u,h,d,p,g,_,m){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,d,p,g,_,m)}set(e,t,i,s,r,o,a,c,l,u,h,d,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),o=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,p=c*h,g=l*u,_=l*h;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,p=c*h,g=l*u,_=l*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Df,e,Nf)}lookAt(e,t,i){const s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),$n.crossVectors(i,Qt),$n.lengthSq()===0&&(Math.abs(i.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),$n.crossVectors(i,Qt)),$n.normalize(),fr.crossVectors(Qt,$n),s[0]=$n.x,s[4]=fr.x,s[8]=Qt.x,s[1]=$n.y,s[5]=fr.y,s[9]=Qt.y,s[2]=$n.z,s[6]=fr.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],y=i[3],v=i[7],x=i[11],T=i[15],M=s[0],R=s[4],P=s[8],S=s[12],E=s[1],C=s[5],U=s[9],H=s[13],O=s[2],z=s[6],Y=s[10],q=s[14],G=s[3],se=s[7],re=s[11],fe=s[15];return r[0]=o*M+a*E+c*O+l*G,r[4]=o*R+a*C+c*z+l*se,r[8]=o*P+a*U+c*Y+l*re,r[12]=o*S+a*H+c*q+l*fe,r[1]=u*M+h*E+d*O+p*G,r[5]=u*R+h*C+d*z+p*se,r[9]=u*P+h*U+d*Y+p*re,r[13]=u*S+h*H+d*q+p*fe,r[2]=g*M+_*E+m*O+f*G,r[6]=g*R+_*C+m*z+f*se,r[10]=g*P+_*U+m*Y+f*re,r[14]=g*S+_*H+m*q+f*fe,r[3]=y*M+v*E+x*O+T*G,r[7]=y*R+v*C+x*z+T*se,r[11]=y*P+v*U+x*Y+T*re,r[15]=y*S+v*H+x*q+T*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*p-i*c*p)+_*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*u-r*c*u)+m*(+t*l*h-t*a*p-r*o*h+i*o*p+r*a*u-i*l*u)+f*(-s*a*u-t*c*h+t*a*d+s*o*h-i*o*d+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],y=h*m*l-_*d*l+_*c*p-a*m*p-h*c*f+a*d*f,v=g*d*l-u*m*l-g*c*p+o*m*p+u*c*f-o*d*f,x=u*_*l-g*h*l+g*a*p-o*_*p-u*a*f+o*h*f,T=g*h*c-u*_*c-g*a*d+o*_*d+u*a*m-o*h*m,M=t*y+i*v+s*x+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/M;return e[0]=y*R,e[1]=(_*d*r-h*m*r-_*s*p+i*m*p+h*s*f-i*d*f)*R,e[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*f+i*c*f)*R,e[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*p-i*c*p)*R,e[4]=v*R,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*f-t*c*f)*R,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*p+t*c*p)*R,e[8]=x*R,e[9]=(g*h*r-u*_*r-g*i*p+t*_*p+u*i*f-t*h*f)*R,e[10]=(o*_*r-g*a*r+g*i*l-t*_*l-o*i*f+t*a*f)*R,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*p-t*a*p)*R,e[12]=T*R,e[13]=(u*_*s-g*h*s+g*i*d-t*_*d-u*i*m+t*h*m)*R,e[14]=(g*a*s-o*_*s-g*i*c+t*_*c+o*i*m-t*a*m)*R,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*d+t*a*d)*R,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,p=r*u,g=r*h,_=o*u,m=o*h,f=a*h,y=c*l,v=c*u,x=c*h,T=i.x,M=i.y,R=i.z;return s[0]=(1-(_+f))*T,s[1]=(p+x)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(p-x)*M,s[5]=(1-(d+f))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(g+v)*R,s[9]=(m-y)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ui.set(s[0],s[1],s[2]).length();const o=Ui.set(s[4],s[5],s[6]).length(),a=Ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mn.copy(this);const l=1/r,u=1/o,h=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,t.setFromRotationMatrix(mn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=En,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===En)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===to)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=En,c=!1){const l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===En)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===to)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ui=new N,mn=new pt,Df=new N(0,0,0),Nf=new N(1,1,1),$n=new N,fr=new N,Qt=new N,Fc=new pt,Uc=new zn;class An{constructor(e=0,t=0,i=0,s=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Gl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ff=0;const Oc=new N,Oi=new zn,Pn=new pt,mr=new N,Ts=new N,Uf=new N,Of=new zn,Bc=new N(1,0,0),kc=new N(0,1,0),zc=new N(0,0,1),Hc={type:"added"},Bf={type:"removed"},Bi={type:"childadded",child:null},$o={type:"childremoved",child:null};class Tt extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new N,t=new An,i=new zn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new je}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(kc,e)}rotateZ(e){return this.rotateOnAxis(zc,e)}translateOnAxis(e,t){return Oc.copy(e).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(kc,e)}translateZ(e){return this.translateOnAxis(zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mr.copy(e):mr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Ts,mr,this.up):Pn.lookAt(mr,Ts,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bf),$o.child=e,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Of,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Tt.DEFAULT_UP=new N(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new N,Ln=new N,Yo=new N,In=new N,ki=new N,zi=new N,Gc=new N,jo=new N,Ko=new N,qo=new N,Zo=new xt,Jo=new xt,Qo=new xt;class cn{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gn.subVectors(e,t),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gn.subVectors(s,t),Ln.subVectors(i,t),Yo.subVectors(e,t);const o=gn.dot(gn),a=gn.dot(Ln),c=gn.dot(Yo),l=Ln.dot(Ln),u=Ln.dot(Yo),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,In)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,In.x),c.addScaledVector(o,In.y),c.addScaledVector(a,In.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Zo.setScalar(0),Jo.setScalar(0),Qo.setScalar(0),Zo.fromBufferAttribute(e,t),Jo.fromBufferAttribute(e,i),Qo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zo,r.x),o.addScaledVector(Jo,r.y),o.addScaledVector(Qo,r.z),o}static isFrontFacing(e,t,i,s){return gn.subVectors(i,t),Ln.subVectors(e,t),gn.cross(Ln).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),gn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return cn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;ki.subVectors(s,i),zi.subVectors(r,i),jo.subVectors(e,i);const c=ki.dot(jo),l=zi.dot(jo);if(c<=0&&l<=0)return t.copy(i);Ko.subVectors(e,s);const u=ki.dot(Ko),h=zi.dot(Ko);if(u>=0&&h<=u)return t.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(ki,o);qo.subVectors(e,r);const p=ki.dot(qo),g=zi.dot(qo);if(g>=0&&p<=g)return t.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(zi,a);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Gc.subVectors(r,s),a=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Gc,a);const f=1/(m+_+d);return o=_*f,a=d*f,t.copy(i).addScaledVector(ki,o).addScaledVector(zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},gr={h:0,s:0,l:0};function ea(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=Hl(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ea(o,r,e+1/3),this.g=ea(o,r,e),this.b=ea(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const i=zh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return st.workingToColorSpace(Ut.copy(this),e),Math.round(qe(Ut.r*255,0,255))*65536+Math.round(qe(Ut.g*255,0,255))*256+Math.round(qe(Ut.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Ut.copy(this),t);const i=Ut.r,s=Ut.g,r=Ut.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Wt){st.workingToColorSpace(Ut.copy(this),e);const t=Ut.r,i=Ut.g,s=Ut.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(gr);const i=Us(Yn.h,gr.h,t),s=Us(Yn.s,gr.s,t),r=Us(Yn.l,gr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new Ze;Ze.NAMES=zh;let kf=0;class gs extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=ts,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Na,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(i.blending=this.blending),this.side!==kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Da&&(i.blendSrc=this.blendSrc),this.blendDst!==Na&&(i.blendDst=this.blendDst),this.blendEquation!==fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class us extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new N,_r=new ke;let zf=0;class Pt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}}class Hh extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Vl extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Lt extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Hf=0;const an=new pt,ta=new Tt,Hi=new N,en=new Tn,As=new Tn,Ct=new N;class Kt extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oh(e)?Vl:Hh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,i){return an.makeTranslation(e,t,i),this.applyMatrix4(an),this}scale(e,t,i){return an.makeScale(e,t,i),this.applyMatrix4(an),this}lookAt(e){return ta.lookAt(e),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(en.min,As.min),en.expandByPoint(Ct),Ct.addVectors(en.max,As.max),en.expandByPoint(Ct)):(en.expandByPoint(As.min),en.expandByPoint(As.max))}en.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ct.fromBufferAttribute(a,l),c&&(Hi.fromBufferAttribute(e,l),Ct.add(Hi)),s=Math.max(s,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new N,c[P]=new N;const l=new N,u=new N,h=new N,d=new ke,p=new ke,g=new ke,_=new N,m=new N;function f(P,S,E){l.fromBufferAttribute(i,P),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,E),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,E),u.sub(l),h.sub(l),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),a[P].add(_),a[S].add(_),a[E].add(_),c[P].add(m),c[S].add(m),c[E].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,S=y.length;P<S;++P){const E=y[P],C=E.start,U=E.count;for(let H=C,O=C+U;H<O;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const v=new N,x=new N,T=new N,M=new N;function R(P){T.fromBufferAttribute(s,P),M.copy(T);const S=a[P];v.copy(S),v.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(M,S);const C=x.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,C)}for(let P=0,S=y.length;P<S;++P){const E=y[P],C=E.start,U=E.count;for(let H=C,O=C+U;H<O;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new Pt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kt,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vc=new pt,ci=new xo,xr=new Mi,Wc=new N,yr=new N,br=new N,vr=new N,na=new N,Mr=new N,Xc=new N,Er=new N;class kt extends Tt{constructor(e=new Kt,t=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Mr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(na.fromBufferAttribute(h,e),o?Mr.addScaledVector(na,u):Mr.addScaledVector(na.sub(t),u))}t.add(Mr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xr.copy(i.boundingSphere),xr.applyMatrix4(r),ci.copy(e.ray).recast(e.near),!(xr.containsPoint(ci.origin)===!1&&(ci.intersectSphere(xr,Wc)===null||ci.origin.distanceToSquared(Wc)>(e.far-e.near)**2))&&(Vc.copy(r).invert(),ci.copy(e.ray).applyMatrix4(Vc),!(i.boundingBox!==null&&ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,T=v;x<T;x+=3){const M=a.getX(x),R=a.getX(x+1),P=a.getX(x+2);s=Sr(this,f,e,i,l,u,h,M,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const y=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=Sr(this,o,e,i,l,u,h,y,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,T=v;x<T;x+=3){const M=x,R=x+1,P=x+2;s=Sr(this,f,e,i,l,u,h,M,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const y=m,v=m+1,x=m+2;s=Sr(this,o,e,i,l,u,h,y,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Gf(n,e,t,i,s,r,o,a){let c;if(e.side===$t?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===kn,a),c===null)return null;Er.copy(a),Er.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Er);return l<t.near||l>t.far?null:{distance:l,point:Er.clone(),object:n}}function Sr(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,yr),n.getVertexPosition(c,br),n.getVertexPosition(l,vr);const u=Gf(n,e,t,i,yr,br,vr,Xc);if(u){const h=new N;cn.getBarycoord(Xc,yr,br,vr,h),s&&(u.uv=cn.getInterpolatedAttribute(s,a,c,l,h,new ke)),r&&(u.uv1=cn.getInterpolatedAttribute(r,a,c,l,h,new ke)),o&&(u.normal=cn.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new N,materialIndex:0};cn.getNormal(yr,br,vr,d.normal),u.face=d,u.barycoord=h}return u}class nr extends Kt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(h,2));function g(_,m,f,y,v,x,T,M,R,P,S){const E=x/R,C=T/P,U=x/2,H=T/2,O=M/2,z=R+1,Y=P+1;let q=0,G=0;const se=new N;for(let re=0;re<Y;re++){const fe=re*C-H;for(let Pe=0;Pe<z;Pe++){const He=Pe*E-U;se[_]=He*y,se[m]=fe*v,se[f]=O,l.push(se.x,se.y,se.z),se[_]=0,se[m]=0,se[f]=M>0?1:-1,u.push(se.x,se.y,se.z),h.push(Pe/R),h.push(1-re/P),q+=1}}for(let re=0;re<P;re++)for(let fe=0;fe<R;fe++){const Pe=d+fe+z*re,He=d+fe+z*(re+1),Ve=d+(fe+1)+z*(re+1),Be=d+(fe+1)+z*re;c.push(Pe,He,Be),c.push(He,Ve,Be),G+=6}a.addGroup(p,G,S),p+=G,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function hs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Vt(n){const e={};for(let t=0;t<n.length;t++){const i=hs(n[t]);for(const s in i)e[s]=i[s]}return e}function Vf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Wf={clone:hs,merge:Vt};var Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ii extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=Vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Vh extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new N,$c=new ke,Yc=new ke;class tn extends Vh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,$c,Yc),t.subVectors(Yc,$c)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ns*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gi=-90,Vi=1;class Yf extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(Gi,Vi,e,t);s.layers=this.layers,this.add(s);const r=new tn(Gi,Vi,e,t);r.layers=this.layers,this.add(r);const o=new tn(Gi,Vi,e,t);o.layers=this.layers,this.add(o);const a=new tn(Gi,Vi,e,t);a.layers=this.layers,this.add(a);const c=new tn(Gi,Vi,e,t);c.layers=this.layers,this.add(c);const l=new tn(Gi,Vi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===En)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Wh extends zt{constructor(e=[],t=os,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jf extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nr(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:Qn});r.uniforms.tEquirect.value=t;const o=new kt(s,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=_n),new Yf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class _i extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kf={type:"move"};class ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new _i;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class _l extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const sa=new N,qf=new N,Zf=new je;class Fn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=sa.subVectors(i,t).cross(qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(sa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Zf.getNormalMatrix(e),s=this.coplanarPoint(sa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new Mi,Jf=new ke(.5,.5),wr=new N;class Wl{constructor(e=new Fn,t=new Fn,i=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=En,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],y=r[12],v=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,p-u,f-g,T-y).normalize(),s[1].setComponents(l+o,p+u,f+g,T+y).normalize(),s[2].setComponents(l+a,p+h,f+_,T+v).normalize(),s[3].setComponents(l-a,p-h,f-_,T-v).normalize(),i)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,p-d,f-m,T-x).normalize();else if(s[4].setComponents(l-c,p-d,f-m,T-x).normalize(),t===En)s[5].setComponents(l+c,p+d,f+m,T+x).normalize();else if(t===to)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){ui.center.set(0,0,0);const t=Jf.distanceTo(e.center);return ui.radius=.7071067811865476+t,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(wr.x=s.normal.x>0?e.max.x:e.min.x,wr.y=s.normal.y>0?e.max.y:e.min.y,wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _s extends gs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const io=new N,so=new N,jc=new pt,Rs=new xo,Tr=new Mi,ra=new N,Kc=new N;class Xh extends Tt{constructor(e=new Kt,t=new _s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)io.fromBufferAttribute(t,s-1),so.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=io.distanceTo(so);e.setAttribute("lineDistance",new Lt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere),Tr.applyMatrix4(s),Tr.radius+=r,e.ray.intersectsSphere(Tr)===!1)return;jc.copy(s).invert(),Rs.copy(e.ray).applyMatrix4(jc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=u.getX(_),y=u.getX(_+1),v=Ar(this,e,Rs,c,f,y,_);v&&t.push(v)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),f=Ar(this,e,Rs,c,_,m,g-1);f&&t.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=Ar(this,e,Rs,c,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){const _=Ar(this,e,Rs,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ar(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(io.fromBufferAttribute(a,s),so.fromBufferAttribute(a,r),t.distanceSqToSegment(io,so,ra,Kc)>i)return;ra.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ra);if(!(l<e.near||l>e.far))return{distance:l,point:Kc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const qc=new N,Zc=new N;class yo extends Xh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)qc.fromBufferAttribute(t,s),Zc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+qc.distanceTo(Zc);e.setAttribute("lineDistance",new Lt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class oa extends zt{constructor(e,t,i,s,r,o,a,c,l,u,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class Qf extends zt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $h extends zt{constructor(e,t,i=bi,s,r,o,a=hn,c=hn,l,u=Vs,h=1){if(u!==Vs&&u!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Yh extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}const Rr=new N,Cr=new N,aa=new N,Pr=new cn;class jh extends Kt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(ns*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:_,b:m,c:f}=Pr;if(_.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),Pr.getNormal(aa),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){const v=(y+1)%3,x=h[y],T=h[v],M=Pr[u[y]],R=Pr[u[v]],P=`${x}_${T}`,S=`${T}_${x}`;S in d&&d[S]?(aa.dot(d[S].normal)<=r&&(p.push(M.x,M.y,M.z),p.push(R.x,R.y,R.z)),d[S]=null):P in d||(d[P]={index0:l[y],index1:l[v],normal:aa.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:m}=d[g];Rr.fromBufferAttribute(a,_),Cr.fromBufferAttribute(a,m),p.push(Rr.x,Rr.y,Rr.z),p.push(Cr.x,Cr.y,Cr.z)}this.setAttribute("position",new Lt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function em(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Kh(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=rm(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){const p=n[d],g=n[d+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return $s(r,o,t,a,c,l,0),o}function Kh(n,e,t,i,s){let r;if(s===gm(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Jc(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Jc(o/i|0,n[o],n[o+1],r);return r&&ds(r,r.next)&&(js(r),r=r.next),r}function Ei(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ds(t,t.next)||gt(t.prev,t,t.next)===0)){if(js(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function $s(n,e,t,i,s,r,o){if(!n)return;!o&&r&&um(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?nm(n,i,s,r):tm(n)){e.push(c.i,n.i,l.i),js(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=im(Ei(n),e),$s(n,e,t,i,s,r,2)):o===2&&sm(n,e,t,i,s,r):$s(Ei(n),e,t,i,s,r,1);break}}}function tm(n){const e=n.prev,t=n,i=n.next;if(gt(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&Ds(s,a,r,c,o,l,g.x,g.y)&&gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function nm(n,e,t,i){const s=n.prev,r=n,o=n.next;if(gt(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,c,l),g=Math.min(u,h,d),_=Math.max(a,c,l),m=Math.max(u,h,d),f=xl(p,g,e,t,i),y=xl(_,m,e,t,i);let v=n.prevZ,x=n.nextZ;for(;v&&v.z>=f&&x&&x.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ds(a,u,c,h,l,d,v.x,v.y)&&gt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ds(a,u,c,h,l,d,x.x,x.y)&&gt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ds(a,u,c,h,l,d,v.x,v.y)&&gt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ds(a,u,c,h,l,d,x.x,x.y)&&gt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function im(n,e){let t=n;do{const i=t.prev,s=t.next.next;!ds(i,s)&&Zh(i,t,t.next,s)&&Ys(i,s)&&Ys(s,i)&&(e.push(i.i,t.i,s.i),js(t),js(t.next),t=n=s),t=t.next}while(t!==n);return Ei(t)}function sm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pm(o,a)){let c=Jh(o,a);o=Ei(o,o.next),c=Ei(c,c.next),$s(o,e,t,i,s,r,0),$s(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function rm(n,e,t,i){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Kh(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(dm(l))}s.sort(om);for(let r=0;r<s.length;r++)t=am(s[r],t);return t}function om(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function am(n,e){const t=lm(n,e);if(!t)return e;const i=Jh(t,n);return Ei(i,i.next),Ei(t,t.next)}function lm(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,o;if(ds(n,t))return t;do{if(ds(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&qh(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const h=Math.abs(s-t.y)/(i-t.x);Ys(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&cm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function cm(n,e){return gt(n.prev,n,e.prev)<0&&gt(e.next,n,n.next)<0}function um(n,e,t,i){let s=n;do s.z===0&&(s.z=xl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,hm(s)}function hm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function xl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function dm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function qh(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ds(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&qh(n,e,t,i,s,r,o,a)}function pm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!fm(n,e)&&(Ys(n,e)&&Ys(e,n)&&mm(n,e)&&(gt(n.prev,n,e.prev)||gt(n,e.prev,e))||ds(n,e)&&gt(n.prev,n,n.next)>0&&gt(e.prev,e,e.next)>0)}function gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ds(n,e){return n.x===e.x&&n.y===e.y}function Zh(n,e,t,i){const s=Ir(gt(n,e,t)),r=Ir(gt(n,e,i)),o=Ir(gt(t,i,n)),a=Ir(gt(t,i,e));return!!(s!==r&&o!==a||s===0&&Lr(n,t,e)||r===0&&Lr(n,i,e)||o===0&&Lr(t,n,i)||a===0&&Lr(t,e,i))}function Lr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ir(n){return n>0?1:n<0?-1:0}function fm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Zh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ys(n,e){return gt(n.prev,n,n.next)<0?gt(n,e,n.next)>=0&&gt(n,n.prev,e)>=0:gt(n,e,n.prev)<0||gt(n,n.next,e)<0}function mm(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Jh(n,e){const t=yl(n.i,n.x,n.y),i=yl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Jc(n,e,t,i){const s=yl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function js(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gm(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class _m{static triangulate(e,t,i=2){return em(e,t,i)}}class Xl{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Xl.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Qc(e),eu(i,e);let o=e.length;t.forEach(Qc);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,eu(i,t[c]);const a=_m.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Qc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function eu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ps extends Kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const y=f*d-o;for(let v=0;v<l;v++){const x=v*h-r;g.push(x,-y,0),_.push(0,0,1),m.push(v/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){const v=y+l*f,x=y+l*(f+1),T=y+1+l*(f+1),M=y+1+l*f;p.push(v,x,M),p.push(x,T,M)}this.setIndex(p),this.setAttribute("position",new Lt(g,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.width,e.height,e.widthSegments,e.heightSegments)}}class ro extends gs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xm extends ro{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ym extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bm extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $l extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const la=new pt,tu=new N,nu=new N;class Qh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wl,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(tu),nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nu),t.updateMatrixWorld(),la.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(la,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(la)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class vm extends Qh{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=cs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Mm extends $l{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Yl extends Vh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Em extends Qh{constructor(){super(new Yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ca extends $l{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Em}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ua extends $l{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Sm extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const jl="\\[\\]\\.:\\/",wm=new RegExp("["+jl+"]","g"),Kl="[^"+jl+"]",Tm="[^"+jl.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Rm=/(WCOD+)?/.source.replace("WCOD",Tm),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),Lm=new RegExp("^"+Am+Rm+Cm+Pm+"$"),Im=["material","materials","bones","map"];class Dm{constructor(e,t,i){const s=i||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class it{constructor(e,t,i){this.path=t,this.parsedPath=i||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new it.Composite(e,t,i):new it(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){const t=Lm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=it.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=Dm;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const iu=new pt;class Nm{constructor(e,t,i=0,s=1/0){this.ray=new xo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Gl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return iu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iu),this}intersectObject(e,t=!0,i=[]){return bl(e,this,i,t),i.sort(su),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)bl(e[s],this,i,t);return i.sort(su),i}}function su(n,e){return n.distance-e.distance}function bl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)bl(r[o],e,t,!0)}}class ru{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Fm extends yo{constructor(e=10,t=10,i=4473924,s=8947848){i=new Ze(i),s=new Ze(s);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let d=0,p=0,g=-a;d<=t;d++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const _=d===r?i:s;_.toArray(l,p),p+=3,_.toArray(l,p),p+=3,_.toArray(l,p),p+=3,_.toArray(l,p),p+=3}const u=new Kt;u.setAttribute("position",new Lt(c,3)),u.setAttribute("color",new Lt(l,3));const h=new _s({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Um extends Xh{constructor(e,t=1,i=16776960){const s=i,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Kt;o.setAttribute("position",new Lt(r,3)),o.computeBoundingSphere(),super(o,new _s({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;const a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new Kt;c.setAttribute("position",new Lt(a,3)),c.computeBoundingSphere(),this.add(new kt(c,new us({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}class Om extends yo{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new Kt;s.setAttribute("position",new Lt(t,3)),s.setAttribute("color",new Lt(i,3));const r=new _s({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){const s=new Ze,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Bm extends Ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function ou(n,e,t,i){const s=km(i);switch(t){case Lh:return n*e;case Dh:return n*e/s.components*s.byteLength;case Bl:return n*e/s.components*s.byteLength;case Nh:return n*e*2/s.components*s.byteLength;case kl:return n*e*2/s.components*s.byteLength;case Ih:return n*e*3/s.components*s.byteLength;case un:return n*e*4/s.components*s.byteLength;case zl:return n*e*4/s.components*s.byteLength;case Vr:case Wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xr:case $r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wa:case $a:return Math.max(n,16)*Math.max(e,8)/4;case Va:case Xa:return Math.max(n,8)*Math.max(e,8)/2;case Ya:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ul:case hl:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pl:case fl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function km(n){switch(n){case wn:case Ah:return{byteLength:1,components:1};case Hs:case Rh:case tr:return{byteLength:2,components:1};case Ul:case Ol:return{byteLength:2,components:4};case bi:case Fl:case On:return{byteLength:4,components:1};case Ch:case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mo);function ed(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function zm(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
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
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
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
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ug=`#define PI 3.141592653589793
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
} // validated`,hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dg=`vec3 transformedNormal = objectNormal;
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
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,kg=`struct PhysicalMaterial {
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
}`,zg=`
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c_=`#ifdef USE_NORMALMAP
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
#endif`,u_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,T_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,R_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,P_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`#include <common>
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
}`,Y_=`#if DEPTH_PACKING == 3200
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
}`,j_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`uniform float scale;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,o0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,u0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,d0=`#define TOON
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
}`,p0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,_0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Hm,alphahash_pars_fragment:Gm,alphamap_fragment:Vm,alphamap_pars_fragment:Wm,alphatest_fragment:Xm,alphatest_pars_fragment:$m,aomap_fragment:Ym,aomap_pars_fragment:jm,batching_pars_vertex:Km,batching_vertex:qm,begin_vertex:Zm,beginnormal_vertex:Jm,bsdfs:Qm,iridescence_fragment:eg,bumpmap_pars_fragment:tg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:og,color_pars_fragment:ag,color_pars_vertex:lg,color_vertex:cg,common:ug,cube_uv_reflection_fragment:hg,defaultnormal_vertex:dg,displacementmap_pars_vertex:pg,displacementmap_vertex:fg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:_g,colorspace_pars_fragment:xg,envmap_fragment:yg,envmap_common_pars_fragment:bg,envmap_pars_fragment:vg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Dg,envmap_vertex:Eg,fog_vertex:Sg,fog_pars_vertex:wg,fog_fragment:Tg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Lg,lights_pars_begin:Ig,lights_toon_fragment:Ng,lights_toon_pars_fragment:Fg,lights_phong_fragment:Ug,lights_phong_pars_fragment:Og,lights_physical_fragment:Bg,lights_physical_pars_fragment:kg,lights_fragment_begin:zg,lights_fragment_maps:Hg,lights_fragment_end:Gg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:Xg,logdepthbuf_vertex:$g,map_fragment:Yg,map_pars_fragment:jg,map_particle_fragment:Kg,map_particle_pars_fragment:qg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:Qg,morphcolor_vertex:e_,morphnormal_vertex:t_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:o_,normal_pars_vertex:a_,normal_vertex:l_,normalmap_pars_fragment:c_,clearcoat_normal_fragment_begin:u_,clearcoat_normal_fragment_maps:h_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:p_,opaque_fragment:f_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:__,dithering_fragment:x_,dithering_pars_fragment:y_,roughnessmap_fragment:b_,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:M_,shadowmap_pars_vertex:E_,shadowmap_vertex:S_,shadowmask_pars_fragment:w_,skinbase_vertex:T_,skinning_pars_vertex:A_,skinning_vertex:R_,skinnormal_vertex:C_,specularmap_fragment:P_,specularmap_pars_fragment:L_,tonemapping_fragment:I_,tonemapping_pars_fragment:D_,transmission_fragment:N_,transmission_pars_fragment:F_,uv_pars_fragment:U_,uv_pars_vertex:O_,uv_vertex:B_,worldpos_vertex:k_,background_vert:z_,background_frag:H_,backgroundCube_vert:G_,backgroundCube_frag:V_,cube_vert:W_,cube_frag:X_,depth_vert:$_,depth_frag:Y_,distanceRGBA_vert:j_,distanceRGBA_frag:K_,equirect_vert:q_,equirect_frag:Z_,linedashed_vert:J_,linedashed_frag:Q_,meshbasic_vert:e0,meshbasic_frag:t0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:o0,meshnormal_frag:a0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:u0,meshphysical_frag:h0,meshtoon_vert:d0,meshtoon_frag:p0,points_vert:f0,points_frag:m0,shadow_vert:g0,shadow_frag:_0,sprite_vert:x0,sprite_frag:y0},me={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Mn={basic:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Vt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Vt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Vt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Vt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Vt([me.points,me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Vt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Vt([me.common,me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Vt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Vt([me.sprite,me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Vt([me.common,me.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Vt([me.lights,me.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Mn.physical={uniforms:Vt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Dr={r:0,b:0,g:0},hi=new An,b0=new pt;function v0(n,e,t,i,s,r,o){const a=new Ze(0);let c=r===!0?0:1,l,u,h=null,d=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1;const T=g(v);T===null?f(a,c):T&&T.isColor&&(f(T,1),x=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===go)?(u===void 0&&(u=new kt(new nr(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:hs(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),hi.copy(x.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(hi)),u.material.toneMapped=st.getTransfer(T.colorSpace)!==lt,(h!==T||d!==T.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,p=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new kt(new ps(2,2),new ii({name:"BackgroundMaterial",uniforms:hs(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=st.getTransfer(T.colorSpace)!==lt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=T,d=T.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,x){v.getRGB(Dr,Gh(n)),i.buffers.color.setClear(Dr.r,Dr.g,Dr.b,x,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:_,addToRenderList:m,dispose:y}}function M0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(E,C,U,H,O){let z=!1;const Y=h(H,U,C);r!==Y&&(r=Y,l(r.object)),z=p(E,H,U,O),z&&g(E,H,U,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(E,C,U,H),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function h(E,C,U){const H=U.wireframe===!0;let O=i[E.id];O===void 0&&(O={},i[E.id]=O);let z=O[C.id];z===void 0&&(z={},O[C.id]=z);let Y=z[H];return Y===void 0&&(Y=d(c()),z[H]=Y),Y}function d(E){const C=[],U=[],H=[];for(let O=0;O<t;O++)C[O]=0,U[O]=0,H[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:H,object:E,attributes:{},index:null}}function p(E,C,U,H){const O=r.attributes,z=C.attributes;let Y=0;const q=U.getAttributes();for(const G in q)if(q[G].location>=0){const re=O[G];let fe=z[G];if(fe===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(fe=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(fe=E.instanceColor)),re===void 0||re.attribute!==fe||fe&&re.data!==fe.data)return!0;Y++}return r.attributesNum!==Y||r.index!==H}function g(E,C,U,H){const O={},z=C.attributes;let Y=0;const q=U.getAttributes();for(const G in q)if(q[G].location>=0){let re=z[G];re===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(re=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(re=E.instanceColor));const fe={};fe.attribute=re,re&&re.data&&(fe.data=re.data),O[G]=fe,Y++}r.attributes=O,r.attributesNum=Y,r.index=H}function _(){const E=r.newAttributes;for(let C=0,U=E.length;C<U;C++)E[C]=0}function m(E){f(E,0)}function f(E,C){const U=r.newAttributes,H=r.enabledAttributes,O=r.attributeDivisors;U[E]=1,H[E]===0&&(n.enableVertexAttribArray(E),H[E]=1),O[E]!==C&&(n.vertexAttribDivisor(E,C),O[E]=C)}function y(){const E=r.newAttributes,C=r.enabledAttributes;for(let U=0,H=C.length;U<H;U++)C[U]!==E[U]&&(n.disableVertexAttribArray(U),C[U]=0)}function v(E,C,U,H,O,z,Y){Y===!0?n.vertexAttribIPointer(E,C,U,O,z):n.vertexAttribPointer(E,C,U,H,O,z)}function x(E,C,U,H){_();const O=H.attributes,z=U.getAttributes(),Y=C.defaultAttributeValues;for(const q in z){const G=z[q];if(G.location>=0){let se=O[q];if(se===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),se!==void 0){const re=se.normalized,fe=se.itemSize,Pe=e.get(se);if(Pe===void 0)continue;const He=Pe.buffer,Ve=Pe.type,Be=Pe.bytesPerElement,$=Ve===n.INT||Ve===n.UNSIGNED_INT||se.gpuType===Fl;if(se.isInterleavedBufferAttribute){const J=se.data,Me=J.stride,De=se.offset;if(J.isInstancedInterleavedBuffer){for(let Te=0;Te<G.locationSize;Te++)f(G.location+Te,J.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Te=0;Te<G.locationSize;Te++)m(G.location+Te);n.bindBuffer(n.ARRAY_BUFFER,He);for(let Te=0;Te<G.locationSize;Te++)v(G.location+Te,fe/G.locationSize,Ve,re,Me*Be,(De+fe/G.locationSize*Te)*Be,$)}else{if(se.isInstancedBufferAttribute){for(let J=0;J<G.locationSize;J++)f(G.location+J,se.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let J=0;J<G.locationSize;J++)m(G.location+J);n.bindBuffer(n.ARRAY_BUFFER,He);for(let J=0;J<G.locationSize;J++)v(G.location+J,fe/G.locationSize,Ve,re,fe*Be,fe/G.locationSize*J*Be,$)}}else if(Y!==void 0){const re=Y[q];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(G.location,re);break;case 3:n.vertexAttrib3fv(G.location,re);break;case 4:n.vertexAttrib4fv(G.location,re);break;default:n.vertexAttrib1fv(G.location,re)}}}}y()}function T(){P();for(const E in i){const C=i[E];for(const U in C){const H=C[U];for(const O in H)u(H[O].object),delete H[O];delete C[U]}delete i[E]}}function M(E){if(i[E.id]===void 0)return;const C=i[E.id];for(const U in C){const H=C[U];for(const O in H)u(H[O].object),delete H[O];delete C[U]}delete i[E.id]}function R(E){for(const C in i){const U=i[C];if(U[E.id]===void 0)continue;const H=U[E.id];for(const O in H)u(H[O].object),delete H[O];delete U[E.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function E0(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function c(l,u,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function S0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==un&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const P=R===tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==wn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==On&&!P)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:T,maxSamples:M}}function w0(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Fn,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const y=r?0:i,v=y*4;let x=f.clippingState||null;c.value=x,x=u(g,d,v,p);for(let T=0;T!==v;++T)x[T]=t[T];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,x=p;v!==_;++v,x+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function T0(n){let e=new WeakMap;function t(o,a){return a===qr?o.mapping=os:a===Ga&&(o.mapping=as),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===qr||a===Ga)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new jf(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Qi=4,au=[.125,.215,.35,.446,.526,.582],mi=20,ha=new Yl,lu=new Ze;let da=null,pa=0,fa=0,ma=!1;const pi=(1+Math.sqrt(5))/2,Wi=1/pi,cu=[new N(-pi,Wi,0),new N(pi,Wi,0),new N(-Wi,0,pi),new N(Wi,0,pi),new N(0,pi,-Wi),new N(0,pi,Wi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],A0=new N;class vl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=A0}=r;da=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(da,pa,fa),this._renderer.xr.enabled=ma,e.scissorTest=!1,Nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),da=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:tr,format:un,colorSpace:ls,depthBuffer:!1},s=uu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R0(r)),this._blurMaterial=C0(r,e,t)}return s}_compileMaterial(e){const t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,ha)}_sceneToCubeUV(e,t,i,s,r){const c=new tn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(lu),h.toneMapping=ei,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new us({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),m=new kt(new nr,_);let f=!1;const y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,f=!0):(_.color.copy(lu),f=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));const T=this._cubeSize;Nr(s,x*T,v>2?T:0,T,T),h.setRenderTarget(s),f&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===os||e.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=du()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Nr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,ha)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cu[(s-r-1)%cu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new kt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*mi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):mi;m>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mi}`);const f=[];let y=0;for(let R=0;R<mi;++R){const P=R/_,S=Math.exp(-P*P/2);f.push(S),R===0?y+=S:R<m&&(y+=2*S)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;const x=this._sizeLods[s],T=3*x*(s>v-Qi?s-v+Qi:0),M=4*(this._cubeSize-x);Nr(t,T,M,3*x,2*x),c.setRenderTarget(t),c.render(h,ha)}}function R0(n){const e=[],t=[],i=[];let s=n;const r=n-Qi+1+au.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Qi?c=au[o-n+Qi-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,f=1,y=new Float32Array(_*g*p),v=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let M=0;M<p;M++){const R=M%3*2/3-1,P=M>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];y.set(S,_*g*M),v.set(d,m*g*M);const E=[M,M,M,M,M,M];x.set(E,f*g*M)}const T=new Kt;T.setAttribute("position",new Pt(y,_)),T.setAttribute("uv",new Pt(v,m)),T.setAttribute("faceIndex",new Pt(x,f)),e.push(T),s>Qi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function uu(n,e,t){const i=new vi(n,e,t);return i.texture.mapping=go,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Nr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function C0(n,e,t){const i=new Float32Array(mi),s=new N(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function hu(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function du(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function P0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===qr||c===Ga,u=c===os||c===as;if(l||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new vl(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new vl(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function L0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Xs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function I0(n,e,t,i){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(h){const d=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let v=0,x=y.length;v<x;v+=3){const T=y[v+0],M=y[v+1],R=y[v+2];d.push(T,M,M,R,R,T)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){const T=v+0,M=v+1,R=v+2;d.push(T,M,M,R,R,T)}}else return;const m=new(Oh(d)?Vl:Hh)(d,1);m.version=_;const f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){const d=r.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function D0(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*_[y];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function N0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function F0(n,e,t){const i=new WeakMap,s=new xt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let E=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var p=E;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,M=1;T>e.maxTextureSize&&(M=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const R=new Float32Array(T*M*4*h),P=new kh(R,T,M,h);P.type=On,P.needsUpdate=!0;const S=x*4;for(let C=0;C<h;C++){const U=f[C],H=y[C],O=v[C],z=T*M*4*C;for(let Y=0;Y<U.count;Y++){const q=Y*S;g===!0&&(s.fromBufferAttribute(U,Y),R[z+q+0]=s.x,R[z+q+1]=s.y,R[z+q+2]=s.z,R[z+q+3]=0),_===!0&&(s.fromBufferAttribute(H,Y),R[z+q+4]=s.x,R[z+q+5]=s.y,R[z+q+6]=s.z,R[z+q+7]=0),m===!0&&(s.fromBufferAttribute(O,Y),R[z+q+8]=s.x,R[z+q+9]=s.y,R[z+q+10]=s.z,R[z+q+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:P,size:new ke(T,M)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function U0(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const td=new zt,pu=new $h(1,1),nd=new kh,id=new Lf,sd=new Wh,fu=[],mu=[],gu=new Float32Array(16),_u=new Float32Array(9),xu=new Float32Array(4);function xs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=fu[s];if(r===void 0&&(r=new Float32Array(s),fu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function At(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bo(n,e){let t=mu[e];t===void 0&&(t=new Int32Array(e),mu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function O0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function B0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function k0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function H0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;xu.set(i),n.uniformMatrix2fv(this.addr,!1,xu),Rt(t,i)}}function G0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;_u.set(i),n.uniformMatrix3fv(this.addr,!1,_u),Rt(t,i)}}function V0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;gu.set(i),n.uniformMatrix4fv(this.addr,!1,gu),Rt(t,i)}}function W0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function X0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function $0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function Y0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function j0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function K0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function q0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function Z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function J0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(pu.compareFunction=Uh,r=pu):r=td,t.setTexture2D(e||r,s)}function Q0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||id,s)}function ex(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||sd,s)}function tx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||nd,s)}function nx(n){switch(n){case 5126:return O0;case 35664:return B0;case 35665:return k0;case 35666:return z0;case 35674:return H0;case 35675:return G0;case 35676:return V0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return $0;case 35669:case 35673:return Y0;case 5125:return j0;case 36294:return K0;case 36295:return q0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}function ix(n,e){n.uniform1fv(this.addr,e)}function sx(n,e){const t=xs(e,this.size,2);n.uniform2fv(this.addr,t)}function rx(n,e){const t=xs(e,this.size,3);n.uniform3fv(this.addr,t)}function ox(n,e){const t=xs(e,this.size,4);n.uniform4fv(this.addr,t)}function ax(n,e){const t=xs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function lx(n,e){const t=xs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cx(n,e){const t=xs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ux(n,e){n.uniform1iv(this.addr,e)}function hx(n,e){n.uniform2iv(this.addr,e)}function dx(n,e){n.uniform3iv(this.addr,e)}function px(n,e){n.uniform4iv(this.addr,e)}function fx(n,e){n.uniform1uiv(this.addr,e)}function mx(n,e){n.uniform2uiv(this.addr,e)}function gx(n,e){n.uniform3uiv(this.addr,e)}function _x(n,e){n.uniform4uiv(this.addr,e)}function xx(n,e,t){const i=this.cache,s=e.length,r=bo(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||td,r[o])}function yx(n,e,t){const i=this.cache,s=e.length,r=bo(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||id,r[o])}function bx(n,e,t){const i=this.cache,s=e.length,r=bo(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||sd,r[o])}function vx(n,e,t){const i=this.cache,s=e.length,r=bo(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||nd,r[o])}function Mx(n){switch(n){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ox;case 35674:return ax;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return ux;case 35667:case 35671:return hx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return fx;case 36294:return mx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return vx}}class Ex{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=nx(t.type)}}class Sx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mx(t.type)}}class wx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function yu(n,e){n.seq.push(e),n.map[e.id]=e}function Tx(n,e,t){const i=n.name,s=i.length;for(ga.lastIndex=0;;){const r=ga.exec(i),o=ga.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yu(t,l===void 0?new Ex(a,n,e):new Sx(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new wx(a),yu(t,h)),t=h}}}class Yr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Tx(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function bu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ax=37297;let Rx=0;function Cx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const vu=new je;function Px(n){st._getMatrix(vu,st.workingColorSpace,n);const e=`mat3( ${vu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Qr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Cx(n.getShaderSource(e),a)}else return r}function Lx(n,e){const t=Px(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ix(n,e){let t;switch(e){case Vp:t="Linear";break;case Wp:t="Reinhard";break;case Xp:t="Cineon";break;case Sh:t="ACESFilmic";break;case Yp:t="AgX";break;case jp:t="Neutral";break;case $p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fr=new N;function Dx(){st.getLuminanceCoefficients(Fr);const n=Fr.x.toFixed(4),e=Fr.y.toFixed(4),t=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function Fx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ux(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ns(n){return n!==""}function Eu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Su(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(n){return n.replace(Ox,kx)}const Bx=new Map;function kx(n,e){let t=Ke[e];if(t===void 0){const i=Bx.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ml(t)}const zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(n){return n.replace(zx,Hx)}function Hx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function Vx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case os:case as:e="ENVMAP_TYPE_CUBE";break;case go:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===as&&(e="ENVMAP_MODE_REFRACTION"),e}function Xx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eh:e="ENVMAP_BLENDING_MULTIPLY";break;case Hp:e="ENVMAP_BLENDING_MIX";break;case Gp:e="ENVMAP_BLENDING_ADD";break}return e}function $x(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Yx(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Gx(t),l=Vx(t),u=Wx(t),h=Xx(t),d=$x(t),p=Nx(t),g=Fx(r),_=s.createProgram();let m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ns).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ns).join(`
`),f.length>0&&(f+=`
`)):(m=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),f=[Tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ei?Ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),Dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),o=Ml(o),o=Eu(o,t),o=Su(o,t),a=Ml(a),a=Eu(a,t),a=Su(a,t),o=wu(o),a=wu(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=y+m+o,x=y+f+a,T=bu(s,s.VERTEX_SHADER,v),M=bu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(C){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(T)||"",O=s.getShaderInfoLog(M)||"",z=U.trim(),Y=H.trim(),q=O.trim();let G=!0,se=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,M);else{const re=Mu(s,T,"vertex"),fe=Mu(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+re+`
`+fe)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(Y===""||q==="")&&(se=!1);se&&(C.diagnostics={runnable:G,programLog:z,vertexShader:{log:Y,prefix:m},fragmentShader:{log:q,prefix:f}})}s.deleteShader(T),s.deleteShader(M),P=new Yr(s,_),S=Ux(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,Ax)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=M,this}let jx=0;class Kx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new qx(e),t.set(e,i)),i}}class qx{constructor(e){this.id=jx++,this.code=e,this.usedTimes=0}}function Zx(n,e,t,i,s,r,o){const a=new Gl,c=new Kx,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,E,C,U,H){const O=U.fog,z=H.geometry,Y=S.isMeshStandardMaterial?U.environment:null,q=(S.isMeshStandardMaterial?t:e).get(S.envMap||Y),G=q&&q.mapping===go?q.image.height:null,se=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,fe=re!==void 0?re.length:0;let Pe=0;z.morphAttributes.position!==void 0&&(Pe=1),z.morphAttributes.normal!==void 0&&(Pe=2),z.morphAttributes.color!==void 0&&(Pe=3);let He,Ve,Be,$;if(se){const tt=Mn[se];He=tt.vertexShader,Ve=tt.fragmentShader}else He=S.vertexShader,Ve=S.fragmentShader,c.update(S),Be=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);const J=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),De=H.isInstancedMesh===!0,Te=H.isBatchedMesh===!0,Xe=!!S.map,yt=!!S.matcap,L=!!q,rt=!!S.aoMap,te=!!S.lightMap,pe=!!S.bumpMap,ne=!!S.normalMap,xe=!!S.displacementMap,ie=!!S.emissiveMap,ge=!!S.metalnessMap,Ne=!!S.roughnessMap,Le=S.anisotropy>0,A=S.clearcoat>0,b=S.dispersion>0,k=S.iridescence>0,K=S.sheen>0,Z=S.transmission>0,X=Le&&!!S.anisotropyMap,be=A&&!!S.clearcoatMap,ae=A&&!!S.clearcoatNormalMap,Ae=A&&!!S.clearcoatRoughnessMap,Ee=k&&!!S.iridescenceMap,le=k&&!!S.iridescenceThicknessMap,_e=K&&!!S.sheenColorMap,Ue=K&&!!S.sheenRoughnessMap,Ce=!!S.specularMap,oe=!!S.specularColorMap,We=!!S.specularIntensityMap,D=Z&&!!S.transmissionMap,I=Z&&!!S.thicknessMap,j=!!S.gradientMap,he=!!S.alphaMap,ee=S.alphaTest>0,Q=!!S.alphaHash,Se=!!S.extensions;let Ge=ei;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ge=n.toneMapping);const Ye={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:He,fragmentShader:Ve,defines:S.defines,customVertexShaderID:Be,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Te,batchingColor:Te&&H._colorsTexture!==null,instancing:De,instancingColor:De&&H.instanceColor!==null,instancingMorph:De&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ls,alphaToCoverage:!!S.alphaToCoverage,map:Xe,matcap:yt,envMap:L,envMapMode:L&&q.mapping,envMapCubeUVHeight:G,aoMap:rt,lightMap:te,bumpMap:pe,normalMap:ne,displacementMap:d&&xe,emissiveMap:ie,normalMapObjectSpace:ne&&S.normalMapType===Qp,normalMapTangentSpace:ne&&S.normalMapType===Fh,metalnessMap:ge,roughnessMap:Ne,anisotropy:Le,anisotropyMap:X,clearcoat:A,clearcoatMap:be,clearcoatNormalMap:ae,clearcoatRoughnessMap:Ae,dispersion:b,iridescence:k,iridescenceMap:Ee,iridescenceThicknessMap:le,sheen:K,sheenColorMap:_e,sheenRoughnessMap:Ue,specularMap:Ce,specularColorMap:oe,specularIntensityMap:We,transmission:Z,transmissionMap:D,thicknessMap:I,gradientMap:j,opaque:S.transparent===!1&&S.blending===ts&&S.alphaToCoverage===!1,alphaMap:he,alphaTest:ee,alphaHash:Q,combine:S.combine,mapUv:Xe&&_(S.map.channel),aoMapUv:rt&&_(S.aoMap.channel),lightMapUv:te&&_(S.lightMap.channel),bumpMapUv:pe&&_(S.bumpMap.channel),normalMapUv:ne&&_(S.normalMap.channel),displacementMapUv:xe&&_(S.displacementMap.channel),emissiveMapUv:ie&&_(S.emissiveMap.channel),metalnessMapUv:ge&&_(S.metalnessMap.channel),roughnessMapUv:Ne&&_(S.roughnessMap.channel),anisotropyMapUv:X&&_(S.anisotropyMap.channel),clearcoatMapUv:be&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ae&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:le&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&_(S.sheenRoughnessMap.channel),specularMapUv:Ce&&_(S.specularMap.channel),specularColorMapUv:oe&&_(S.specularColorMap.channel),specularIntensityMapUv:We&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:I&&_(S.thicknessMap.channel),alphaMapUv:he&&_(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ne||Le),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!z.attributes.uv&&(Xe||he),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:H.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Pe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Xe&&S.map.isVideoTexture===!0&&st.getTransfer(S.map.colorSpace)===lt,decodeVideoTextureEmissive:ie&&S.emissiveMap.isVideoTexture===!0&&st.getTransfer(S.emissiveMap.colorSpace)===lt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ln,flipSided:S.side===$t,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Se&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&S.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function f(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)E.push(C),E.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(E,S),v(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function y(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function v(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const E=g[S.type];let C;if(E){const U=Mn[E];C=Wf.clone(U.uniforms)}else C=S.uniforms;return C}function T(S,E){let C;for(let U=0,H=u.length;U<H;U++){const O=u[U];if(O.cacheKey===E){C=O,++C.usedTimes;break}}return C===void 0&&(C=new Yx(n,E,S,r),u.push(C)),C}function M(S){if(--S.usedTimes===0){const E=u.indexOf(S);u[E]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:M,releaseShaderCache:R,programs:u,dispose:P}}function Jx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Qx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Au(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ru(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,p,g,_,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function a(h,d,p,g,_,m){const f=o(h,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(h,d,p,g,_,m){const f=o(h,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||Qx),i.length>1&&i.sort(d||Au),s.length>1&&s.sort(d||Au)}function u(){for(let h=e,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function ey(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Ru,n.set(i,[o])):s>=r.length?(o=new Ru,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ty(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ze};break;case"SpotLight":t={position:new N,direction:new N,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function ny(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let iy=0;function sy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ry(n){const e=new ty,t=ny(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);const s=new N,r=new pt,o=new pt;function a(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,y=0,v=0,x=0,T=0,M=0,R=0;l.sort(sy);for(let S=0,E=l.length;S<E;S++){const C=l[S],U=C.color,H=C.intensity,O=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=U.r*H,h+=U.g*H,d+=U.b*H;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(C.sh.coefficients[Y],H);R++}else if(C.isDirectionalLight){const Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,G=t.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=C.shadow.matrix,y++}i.directional[p]=Y,p++}else if(C.isSpotLight){const Y=e.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(U).multiplyScalar(H),Y.distance=O,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,i.spot[_]=Y;const q=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,q.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[_]=q.matrix,C.castShadow){const G=t.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=z,x++}_++}else if(C.isRectAreaLight){const Y=e.get(C);Y.color.copy(U).multiplyScalar(H),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=Y,m++}else if(C.isPointLight){const Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){const q=C.shadow,G=t.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=Y,g++}else if(C.isHemisphereLight){const Y=e.get(C);Y.skyColor.copy(C.color).multiplyScalar(H),Y.groundColor.copy(C.groundColor).multiplyScalar(H),i.hemi[f]=Y,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==y||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==T||P.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+T-M,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=y,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=T,P.numLightProbes=R,i.version=iy++)}function c(l,u){let h=0,d=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){const v=l[f];if(v.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(v.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function Cu(n){const e=new ry(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function oy(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Cu(n),e.set(s,[a])):r>=o.length?(a=new Cu(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`;function cy(n,e,t){let i=new Wl;const s=new ke,r=new ke,o=new xt,a=new ym({depthPacking:Jp}),c=new bm,l={},u=t.maxTextureSize,h={[kn]:$t,[$t]:kn,[ln]:ln},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:ay,fragmentShader:ly}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Kt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new kt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vh;let f=this.type;this.render=function(M,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const S=n.getRenderTarget(),E=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Qn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const H=f!==Nn&&this.type===Nn,O=f===Nn&&this.type!==Nn;for(let z=0,Y=M.length;z<Y;z++){const q=M[z],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const se=G.getFrameExtents();if(s.multiply(se),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,G.mapSize.y=r.y)),G.map===null||H===!0||O===!0){const fe=this.type!==Nn?{minFilter:hn,magFilter:hn}:{};G.map!==null&&G.map.dispose(),G.map=new vi(s.x,s.y,fe),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const re=G.getViewportCount();for(let fe=0;fe<re;fe++){const Pe=G.getViewport(fe);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),U.viewport(o),G.updateMatrices(q,fe),i=G.getFrustum(),x(R,P,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===Nn&&y(G,P),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,E,C)};function y(M,R){const P=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new vi(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,P,p,_,null)}function v(M,R,P,S){let E=null;const C=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)E=C;else if(E=P.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const U=E.uuid,H=R.uuid;let O=l[U];O===void 0&&(O={},l[U]=O);let z=O[H];z===void 0&&(z=E.clone(),O[H]=z,R.addEventListener("dispose",T)),E=z}if(E.visible=R.visible,E.wireframe=R.wireframe,S===Nn?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:h[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=n.properties.get(E);U.light=P}return E}function x(M,R,P,S,E){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===Nn)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);const H=e.update(M),O=M.material;if(Array.isArray(O)){const z=H.groups;for(let Y=0,q=z.length;Y<q;Y++){const G=z[Y],se=O[G.materialIndex];if(se&&se.visible){const re=v(M,se,S,E);M.onBeforeShadow(n,M,R,P,H,re,G),n.renderBufferDirect(P,null,H,re,M,G),M.onAfterShadow(n,M,R,P,H,re,G)}}}else if(O.visible){const z=v(M,O,S,E);M.onBeforeShadow(n,M,R,P,H,z,null),n.renderBufferDirect(P,null,H,z,M,null),M.onAfterShadow(n,M,R,P,H,z,null)}}const U=M.children;for(let H=0,O=U.length;H<O;H++)x(U[H],R,P,S,E)}function T(M){M.target.removeEventListener("dispose",T);for(const P in l){const S=l[P],E=M.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const uy={[Fa]:Ua,[Oa]:za,[Ba]:Ha,[rs]:ka,[Ua]:Fa,[za]:Oa,[Ha]:Ba,[ka]:rs};function hy(n,e){function t(){let D=!1;const I=new xt;let j=null;const he=new xt(0,0,0,0);return{setMask:function(ee){j!==ee&&!D&&(n.colorMask(ee,ee,ee,ee),j=ee)},setLocked:function(ee){D=ee},setClear:function(ee,Q,Se,Ge,Ye){Ye===!0&&(ee*=Ge,Q*=Ge,Se*=Ge),I.set(ee,Q,Se,Ge),he.equals(I)===!1&&(n.clearColor(ee,Q,Se,Ge),he.copy(I))},reset:function(){D=!1,j=null,he.set(-1,0,0,0)}}}function i(){let D=!1,I=!1,j=null,he=null,ee=null;return{setReversed:function(Q){if(I!==Q){const Se=e.get("EXT_clip_control");Q?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),I=Q;const Ge=ee;ee=null,this.setClear(Ge)}},getReversed:function(){return I},setTest:function(Q){Q?J(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(Q){j!==Q&&!D&&(n.depthMask(Q),j=Q)},setFunc:function(Q){if(I&&(Q=uy[Q]),he!==Q){switch(Q){case Fa:n.depthFunc(n.NEVER);break;case Ua:n.depthFunc(n.ALWAYS);break;case Oa:n.depthFunc(n.LESS);break;case rs:n.depthFunc(n.LEQUAL);break;case Ba:n.depthFunc(n.EQUAL);break;case ka:n.depthFunc(n.GEQUAL);break;case za:n.depthFunc(n.GREATER);break;case Ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Q}},setLocked:function(Q){D=Q},setClear:function(Q){ee!==Q&&(I&&(Q=1-Q),n.clearDepth(Q),ee=Q)},reset:function(){D=!1,j=null,he=null,ee=null,I=!1}}}function s(){let D=!1,I=null,j=null,he=null,ee=null,Q=null,Se=null,Ge=null,Ye=null;return{setTest:function(tt){D||(tt?J(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(tt){I!==tt&&!D&&(n.stencilMask(tt),I=tt)},setFunc:function(tt,qt,sn){(j!==tt||he!==qt||ee!==sn)&&(n.stencilFunc(tt,qt,sn),j=tt,he=qt,ee=sn)},setOp:function(tt,qt,sn){(Q!==tt||Se!==qt||Ge!==sn)&&(n.stencilOp(tt,qt,sn),Q=tt,Se=qt,Ge=sn)},setLocked:function(tt){D=tt},setClear:function(tt){Ye!==tt&&(n.clearStencil(tt),Ye=tt)},reset:function(){D=!1,I=null,j=null,he=null,ee=null,Q=null,Se=null,Ge=null,Ye=null}}}const r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,y=null,v=null,x=null,T=null,M=null,R=new Ze(0,0,0),P=0,S=!1,E=null,C=null,U=null,H=null,O=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,q=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=q>=2);let se=null,re={};const fe=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),He=new xt().fromArray(fe),Ve=new xt().fromArray(Pe);function Be(D,I,j,he){const ee=new Uint8Array(4),Q=n.createTexture();n.bindTexture(D,Q),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<j;Se++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(I,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(I+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return Q}const $={};$[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(rs),pe(!1),ne(Sc),J(n.CULL_FACE),rt(Qn);function J(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Me(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function De(D,I){return h[D]!==I?(n.bindFramebuffer(D,I),h[D]=I,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=I),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=I),!0):!1}function Te(D,I){let j=p,he=!1;if(D){j=d.get(I),j===void 0&&(j=[],d.set(I,j));const ee=D.textures;if(j.length!==ee.length||j[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Se=ee.length;Q<Se;Q++)j[Q]=n.COLOR_ATTACHMENT0+Q;j.length=ee.length,he=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,he=!0);he&&n.drawBuffers(j)}function Xe(D){return g!==D?(n.useProgram(D),g=D,!0):!1}const yt={[fi]:n.FUNC_ADD,[Sp]:n.FUNC_SUBTRACT,[wp]:n.FUNC_REVERSE_SUBTRACT};yt[Tp]=n.MIN,yt[Ap]=n.MAX;const L={[Rp]:n.ZERO,[Cp]:n.ONE,[Pp]:n.SRC_COLOR,[Da]:n.SRC_ALPHA,[Up]:n.SRC_ALPHA_SATURATE,[Np]:n.DST_COLOR,[Ip]:n.DST_ALPHA,[Lp]:n.ONE_MINUS_SRC_COLOR,[Na]:n.ONE_MINUS_SRC_ALPHA,[Fp]:n.ONE_MINUS_DST_COLOR,[Dp]:n.ONE_MINUS_DST_ALPHA,[Op]:n.CONSTANT_COLOR,[Bp]:n.ONE_MINUS_CONSTANT_COLOR,[kp]:n.CONSTANT_ALPHA,[zp]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(D,I,j,he,ee,Q,Se,Ge,Ye,tt){if(D===Qn){_===!0&&(Me(n.BLEND),_=!1);return}if(_===!1&&(J(n.BLEND),_=!0),D!==Ep){if(D!==m||tt!==S){if((f!==fi||x!==fi)&&(n.blendEquation(n.FUNC_ADD),f=fi,x=fi),tt)switch(D){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wc:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,v=null,T=null,M=null,R.set(0,0,0),P=0,m=D,S=tt}return}ee=ee||I,Q=Q||j,Se=Se||he,(I!==f||ee!==x)&&(n.blendEquationSeparate(yt[I],yt[ee]),f=I,x=ee),(j!==y||he!==v||Q!==T||Se!==M)&&(n.blendFuncSeparate(L[j],L[he],L[Q],L[Se]),y=j,v=he,T=Q,M=Se),(Ge.equals(R)===!1||Ye!==P)&&(n.blendColor(Ge.r,Ge.g,Ge.b,Ye),R.copy(Ge),P=Ye),m=D,S=!1}function te(D,I){D.side===ln?Me(n.CULL_FACE):J(n.CULL_FACE);let j=D.side===$t;I&&(j=!j),pe(j),D.blending===ts&&D.transparent===!1?rt(Qn):rt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const he=D.stencilWrite;a.setTest(he),he&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ie(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(D){E!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),E=D)}function ne(D){D!==vp?(J(n.CULL_FACE),D!==C&&(D===Sc?n.cullFace(n.BACK):D===Mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),C=D}function xe(D){D!==U&&(Y&&n.lineWidth(D),U=D)}function ie(D,I,j){D?(J(n.POLYGON_OFFSET_FILL),(H!==I||O!==j)&&(n.polygonOffset(I,j),H=I,O=j)):Me(n.POLYGON_OFFSET_FILL)}function ge(D){D?J(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function Ne(D){D===void 0&&(D=n.TEXTURE0+z-1),se!==D&&(n.activeTexture(D),se=D)}function Le(D,I,j){j===void 0&&(se===null?j=n.TEXTURE0+z-1:j=se);let he=re[j];he===void 0&&(he={type:void 0,texture:void 0},re[j]=he),(he.type!==D||he.texture!==I)&&(se!==j&&(n.activeTexture(j),se=j),n.bindTexture(D,I||$[D]),he.type=D,he.texture=I)}function A(){const D=re[se];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(D){He.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),He.copy(D))}function Ue(D){Ve.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ve.copy(D))}function Ce(D,I){let j=l.get(I);j===void 0&&(j=new WeakMap,l.set(I,j));let he=j.get(D);he===void 0&&(he=n.getUniformBlockIndex(I,D.name),j.set(D,he))}function oe(D,I){const he=l.get(I).get(D);c.get(I)!==he&&(n.uniformBlockBinding(I,he,D.__bindingPointIndex),c.set(I,he))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},se=null,re={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,y=null,v=null,x=null,T=null,M=null,R=new Ze(0,0,0),P=0,S=!1,E=null,C=null,U=null,H=null,O=null,He.set(0,0,n.canvas.width,n.canvas.height),Ve.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:Me,bindFramebuffer:De,drawBuffers:Te,useProgram:Xe,setBlending:rt,setMaterial:te,setFlipSided:pe,setCullFace:ne,setLineWidth:xe,setPolygonOffset:ie,setScissorTest:ge,activeTexture:Ne,bindTexture:Le,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:k,texImage2D:Ee,texImage3D:le,updateUBOMapping:Ce,uniformBlockBinding:oe,texStorage2D:ae,texStorage3D:Ae,texSubImage2D:K,texSubImage3D:Z,compressedTexSubImage2D:X,compressedTexSubImage3D:be,scissor:_e,viewport:Ue,reset:We}}function dy(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return p?new OffscreenCanvas(A,b):no("canvas")}function _(A,b,k){let K=1;const Z=Le(A);if((Z.width>k||Z.height>k)&&(K=k/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const X=Math.floor(K*Z.width),be=Math.floor(K*Z.height);h===void 0&&(h=g(X,be));const ae=b?g(X,be):h;return ae.width=X,ae.height=be,ae.getContext("2d").drawImage(A,0,0,X,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+be+")."),ae}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(A,b,k,K,Z=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=b;if(b===n.RED&&(k===n.FLOAT&&(X=n.R32F),k===n.HALF_FLOAT&&(X=n.R16F),k===n.UNSIGNED_BYTE&&(X=n.R8)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(X=n.R8UI),k===n.UNSIGNED_SHORT&&(X=n.R16UI),k===n.UNSIGNED_INT&&(X=n.R32UI),k===n.BYTE&&(X=n.R8I),k===n.SHORT&&(X=n.R16I),k===n.INT&&(X=n.R32I)),b===n.RG&&(k===n.FLOAT&&(X=n.RG32F),k===n.HALF_FLOAT&&(X=n.RG16F),k===n.UNSIGNED_BYTE&&(X=n.RG8)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(X=n.RG8UI),k===n.UNSIGNED_SHORT&&(X=n.RG16UI),k===n.UNSIGNED_INT&&(X=n.RG32UI),k===n.BYTE&&(X=n.RG8I),k===n.SHORT&&(X=n.RG16I),k===n.INT&&(X=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(X=n.RGB8UI),k===n.UNSIGNED_SHORT&&(X=n.RGB16UI),k===n.UNSIGNED_INT&&(X=n.RGB32UI),k===n.BYTE&&(X=n.RGB8I),k===n.SHORT&&(X=n.RGB16I),k===n.INT&&(X=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),k===n.UNSIGNED_INT&&(X=n.RGBA32UI),k===n.BYTE&&(X=n.RGBA8I),k===n.SHORT&&(X=n.RGBA16I),k===n.INT&&(X=n.RGBA32I)),b===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),b===n.RGBA){const be=Z?Qr:st.getTransfer(K);k===n.FLOAT&&(X=n.RGBA32F),k===n.HALF_FLOAT&&(X=n.RGBA16F),k===n.UNSIGNED_BYTE&&(X=be===lt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(A,b){let k;return A?b===null||b===bi||b===Gs?k=n.DEPTH24_STENCIL8:b===On?k=n.DEPTH32F_STENCIL8:b===Hs&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===bi||b===Gs?k=n.DEPTH_COMPONENT24:b===On?k=n.DEPTH_COMPONENT32F:b===Hs&&(k=n.DEPTH_COMPONENT16),k}function T(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==hn&&A.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function M(A){const b=A.target;b.removeEventListener("dispose",M),P(b),b.isVideoTexture&&u.delete(b)}function R(A){const b=A.target;b.removeEventListener("dispose",R),E(b)}function P(A){const b=i.get(A);if(b.__webglInit===void 0)return;const k=A.source,K=d.get(k);if(K){const Z=K[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(A),Object.keys(K).length===0&&d.delete(k)}i.remove(A)}function S(A){const b=i.get(A);n.deleteTexture(b.__webglTexture);const k=A.source,K=d.get(k);delete K[b.__cacheKey],o.memory.textures--}function E(A){const b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let Z=0;Z<b.__webglFramebuffer[K].length;Z++)n.deleteFramebuffer(b.__webglFramebuffer[K][Z]);else n.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)n.deleteFramebuffer(b.__webglFramebuffer[K]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=A.textures;for(let K=0,Z=k.length;K<Z;K++){const X=i.get(k[K]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(k[K])}i.remove(A)}let C=0;function U(){C=0}function H(){const A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function O(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function z(A,b){const k=i.get(A);if(A.isVideoTexture&&ge(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,A,b);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function Y(A,b){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){$(k,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function q(A,b){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){$(k,A,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function G(A,b){const k=i.get(A);if(A.version>0&&k.__version!==A.version){J(k,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}const se={[Zr]:n.REPEAT,[qn]:n.CLAMP_TO_EDGE,[Jr]:n.MIRRORED_REPEAT},re={[hn]:n.NEAREST,[Th]:n.NEAREST_MIPMAP_NEAREST,[Is]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[Gr]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},fe={[tf]:n.NEVER,[lf]:n.ALWAYS,[nf]:n.LESS,[Uh]:n.LEQUAL,[sf]:n.EQUAL,[af]:n.GEQUAL,[rf]:n.GREATER,[of]:n.NOTEQUAL};function Pe(A,b){if(b.type===On&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===Gr||b.magFilter===Is||b.magFilter===Zn||b.minFilter===_n||b.minFilter===Gr||b.minFilter===Is||b.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,se[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,se[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,se[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,re[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hn||b.minFilter!==Is&&b.minFilter!==Zn||b.type===On&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function He(A,b){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",M));const K=b.source;let Z=d.get(K);Z===void 0&&(Z={},d.set(K,Z));const X=O(b);if(X!==A.__cacheKey){Z[X]===void 0&&(Z[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Z[X].usedTimes++;const be=Z[A.__cacheKey];be!==void 0&&(Z[A.__cacheKey].usedTimes--,be.usedTimes===0&&S(b)),A.__cacheKey=X,A.__webglTexture=Z[X].texture}return k}function Ve(A,b,k){return Math.floor(Math.floor(A/k)/b)}function Be(A,b,k,K){const X=A.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,k,K,b.data);else{X.sort((le,_e)=>le.start-_e.start);let be=0;for(let le=1;le<X.length;le++){const _e=X[be],Ue=X[le],Ce=_e.start+_e.count,oe=Ve(Ue.start,b.width,4),We=Ve(_e.start,b.width,4);Ue.start<=Ce+1&&oe===We&&Ve(Ue.start+Ue.count-1,b.width,4)===oe?_e.count=Math.max(_e.count,Ue.start+Ue.count-_e.start):(++be,X[be]=Ue)}X.length=be+1;const ae=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),Ee=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let le=0,_e=X.length;le<_e;le++){const Ue=X[le],Ce=Math.floor(Ue.start/4),oe=Math.ceil(Ue.count/4),We=Ce%b.width,D=Math.floor(Ce/b.width),I=oe,j=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,We,D,I,j,k,K,b.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function $(A,b,k){let K=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=n.TEXTURE_3D);const Z=He(A,b),X=b.source;t.bindTexture(K,A.__webglTexture,n.TEXTURE0+k);const be=i.get(X);if(X.version!==be.__version||Z===!0){t.activeTexture(n.TEXTURE0+k);const ae=st.getPrimaries(st.workingColorSpace),Ae=b.colorSpace===Un?null:st.getPrimaries(b.colorSpace),Ee=b.colorSpace===Un||ae===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let le=_(b.image,!1,s.maxTextureSize);le=Ne(b,le);const _e=r.convert(b.format,b.colorSpace),Ue=r.convert(b.type);let Ce=v(b.internalFormat,_e,Ue,b.colorSpace,b.isVideoTexture);Pe(K,b);let oe;const We=b.mipmaps,D=b.isVideoTexture!==!0,I=be.__version===void 0||Z===!0,j=X.dataReady,he=T(b,le);if(b.isDepthTexture)Ce=x(b.format===Ws,b.type),I&&(D?t.texStorage2D(n.TEXTURE_2D,1,Ce,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Ce,le.width,le.height,0,_e,Ue,null));else if(b.isDataTexture)if(We.length>0){D&&I&&t.texStorage2D(n.TEXTURE_2D,he,Ce,We[0].width,We[0].height);for(let ee=0,Q=We.length;ee<Q;ee++)oe=We[ee],D?j&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,oe.width,oe.height,_e,Ue,oe.data):t.texImage2D(n.TEXTURE_2D,ee,Ce,oe.width,oe.height,0,_e,Ue,oe.data);b.generateMipmaps=!1}else D?(I&&t.texStorage2D(n.TEXTURE_2D,he,Ce,le.width,le.height),j&&Be(b,le,_e,Ue)):t.texImage2D(n.TEXTURE_2D,0,Ce,le.width,le.height,0,_e,Ue,le.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){D&&I&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Ce,We[0].width,We[0].height,le.depth);for(let ee=0,Q=We.length;ee<Q;ee++)if(oe=We[ee],b.format!==un)if(_e!==null)if(D){if(j)if(b.layerUpdates.size>0){const Se=ou(oe.width,oe.height,b.format,b.type);for(const Ge of b.layerUpdates){const Ye=oe.data.subarray(Ge*Se/oe.data.BYTES_PER_ELEMENT,(Ge+1)*Se/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Ge,oe.width,oe.height,1,_e,Ye)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,oe.width,oe.height,le.depth,_e,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Ce,oe.width,oe.height,le.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,oe.width,oe.height,le.depth,_e,Ue,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Ce,oe.width,oe.height,le.depth,0,_e,Ue,oe.data)}else{D&&I&&t.texStorage2D(n.TEXTURE_2D,he,Ce,We[0].width,We[0].height);for(let ee=0,Q=We.length;ee<Q;ee++)oe=We[ee],b.format!==un?_e!==null?D?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,oe.width,oe.height,_e,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Ce,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?j&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,oe.width,oe.height,_e,Ue,oe.data):t.texImage2D(n.TEXTURE_2D,ee,Ce,oe.width,oe.height,0,_e,Ue,oe.data)}else if(b.isDataArrayTexture)if(D){if(I&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Ce,le.width,le.height,le.depth),j)if(b.layerUpdates.size>0){const ee=ou(le.width,le.height,b.format,b.type);for(const Q of b.layerUpdates){const Se=le.data.subarray(Q*ee/le.data.BYTES_PER_ELEMENT,(Q+1)*ee/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,le.width,le.height,1,_e,Ue,Se)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,_e,Ue,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,le.width,le.height,le.depth,0,_e,Ue,le.data);else if(b.isData3DTexture)D?(I&&t.texStorage3D(n.TEXTURE_3D,he,Ce,le.width,le.height,le.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,_e,Ue,le.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,le.width,le.height,le.depth,0,_e,Ue,le.data);else if(b.isFramebufferTexture){if(I)if(D)t.texStorage2D(n.TEXTURE_2D,he,Ce,le.width,le.height);else{let ee=le.width,Q=le.height;for(let Se=0;Se<he;Se++)t.texImage2D(n.TEXTURE_2D,Se,Ce,ee,Q,0,_e,Ue,null),ee>>=1,Q>>=1}}else if(We.length>0){if(D&&I){const ee=Le(We[0]);t.texStorage2D(n.TEXTURE_2D,he,Ce,ee.width,ee.height)}for(let ee=0,Q=We.length;ee<Q;ee++)oe=We[ee],D?j&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,_e,Ue,oe):t.texImage2D(n.TEXTURE_2D,ee,Ce,_e,Ue,oe);b.generateMipmaps=!1}else if(D){if(I){const ee=Le(le);t.texStorage2D(n.TEXTURE_2D,he,Ce,ee.width,ee.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Ue,le)}else t.texImage2D(n.TEXTURE_2D,0,Ce,_e,Ue,le);m(b)&&f(K),be.__version=X.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function J(A,b,k){if(b.image.length!==6)return;const K=He(A,b),Z=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const X=i.get(Z);if(Z.version!==X.__version||K===!0){t.activeTexture(n.TEXTURE0+k);const be=st.getPrimaries(st.workingColorSpace),ae=b.colorSpace===Un?null:st.getPrimaries(b.colorSpace),Ae=b.colorSpace===Un||be===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Ee=b.isCompressedTexture||b.image[0].isCompressedTexture,le=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let Q=0;Q<6;Q++)!Ee&&!le?_e[Q]=_(b.image[Q],!0,s.maxCubemapSize):_e[Q]=le?b.image[Q].image:b.image[Q],_e[Q]=Ne(b,_e[Q]);const Ue=_e[0],Ce=r.convert(b.format,b.colorSpace),oe=r.convert(b.type),We=v(b.internalFormat,Ce,oe,b.colorSpace),D=b.isVideoTexture!==!0,I=X.__version===void 0||K===!0,j=Z.dataReady;let he=T(b,Ue);Pe(n.TEXTURE_CUBE_MAP,b);let ee;if(Ee){D&&I&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,We,Ue.width,Ue.height);for(let Q=0;Q<6;Q++){ee=_e[Q].mipmaps;for(let Se=0;Se<ee.length;Se++){const Ge=ee[Se];b.format!==un?Ce!==null?D?j&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,0,0,Ge.width,Ge.height,Ce,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,We,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,0,0,Ge.width,Ge.height,Ce,oe,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,We,Ge.width,Ge.height,0,Ce,oe,Ge.data)}}}else{if(ee=b.mipmaps,D&&I){ee.length>0&&he++;const Q=Le(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,We,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(le){D?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_e[Q].width,_e[Q].height,Ce,oe,_e[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,We,_e[Q].width,_e[Q].height,0,Ce,oe,_e[Q].data);for(let Se=0;Se<ee.length;Se++){const Ye=ee[Se].image[Q].image;D?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,0,0,Ye.width,Ye.height,Ce,oe,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,We,Ye.width,Ye.height,0,Ce,oe,Ye.data)}}else{D?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ce,oe,_e[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,We,Ce,oe,_e[Q]);for(let Se=0;Se<ee.length;Se++){const Ge=ee[Se];D?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,0,0,Ce,oe,Ge.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,We,Ce,oe,Ge.image[Q])}}}m(b)&&f(n.TEXTURE_CUBE_MAP),X.__version=Z.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Me(A,b,k,K,Z,X){const be=r.convert(k.format,k.colorSpace),ae=r.convert(k.type),Ae=v(k.internalFormat,be,ae,k.colorSpace),Ee=i.get(b),le=i.get(k);if(le.__renderTarget=b,!Ee.__hasExternalTextures){const _e=Math.max(1,b.width>>X),Ue=Math.max(1,b.height>>X);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,X,Ae,_e,Ue,b.depth,0,be,ae,null):t.texImage2D(Z,X,Ae,_e,Ue,0,be,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ie(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Z,le.__webglTexture,0,xe(b)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Z,le.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(A,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){const K=b.depthTexture,Z=K&&K.isDepthTexture?K.type:null,X=x(b.stencilBuffer,Z),be=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=xe(b);ie(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,X,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,X,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,X,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,A)}else{const K=b.textures;for(let Z=0;Z<K.length;Z++){const X=K[Z],be=r.convert(X.format,X.colorSpace),ae=r.convert(X.type),Ae=v(X.internalFormat,be,ae,X.colorSpace),Ee=xe(b);k&&ie(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,Ae,b.width,b.height):ie(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,Ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);const Z=K.__webglTexture,X=xe(b);if(b.depthTexture.format===Vs)ie(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(b.depthTexture.format===Ws)ie(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Xe(A){const b=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=K}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const K=A.texture.mipmaps;K&&K.length>0?Te(b.__webglFramebuffer[0],A):Te(b.__webglFramebuffer,A)}else if(k){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=n.createRenderbuffer(),De(b.__webglDepthbuffer[K],A,!1);else{const Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,X)}}else{const K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),De(b.__webglDepthbuffer,A,!1);else{const Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(A,b,k){const K=i.get(A);b!==void 0&&Me(K.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Xe(A)}function L(A){const b=A.texture,k=i.get(A),K=i.get(b);A.addEventListener("dispose",R);const Z=A.textures,X=A.isWebGLCubeRenderTarget===!0,be=Z.length>1;if(be||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=b.version,o.memory.textures++),X){k.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[ae]=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)k.__webglFramebuffer[ae][Ae]=n.createFramebuffer()}else k.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let ae=0;ae<b.mipmaps.length;ae++)k.__webglFramebuffer[ae]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(be)for(let ae=0,Ae=Z.length;ae<Ae;ae++){const Ee=i.get(Z[ae]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&ie(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ae=0;ae<Z.length;ae++){const Ae=Z[ae];k.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ae]);const Ee=r.convert(Ae.format,Ae.colorSpace),le=r.convert(Ae.type),_e=v(Ae.internalFormat,Ee,le,Ae.colorSpace,A.isXRRenderTarget===!0),Ue=xe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,_e,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,k.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),De(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,b);for(let ae=0;ae<6;ae++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)Me(k.__webglFramebuffer[ae][Ae],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ae);else Me(k.__webglFramebuffer[ae],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(b)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ae=0,Ae=Z.length;ae<Ae;ae++){const Ee=Z[ae],le=i.get(Ee);let _e=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_e=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,le.__webglTexture),Pe(_e,Ee),Me(k.__webglFramebuffer,A,Ee,n.COLOR_ATTACHMENT0+ae,_e,0),m(Ee)&&f(_e)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ae=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,K.__webglTexture),Pe(ae,b),b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)Me(k.__webglFramebuffer[Ae],A,b,n.COLOR_ATTACHMENT0,ae,Ae);else Me(k.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,ae,0);m(b)&&f(ae),t.unbindTexture()}A.depthBuffer&&Xe(A)}function rt(A){const b=A.textures;for(let k=0,K=b.length;k<K;k++){const Z=b[k];if(m(Z)){const X=y(A),be=i.get(Z).__webglTexture;t.bindTexture(X,be),f(X),t.unbindTexture()}}}const te=[],pe=[];function ne(A){if(A.samples>0){if(ie(A)===!1){const b=A.textures,k=A.width,K=A.height;let Z=n.COLOR_BUFFER_BIT;const X=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(A),ae=b.length>1;if(ae)for(let Ee=0;Ee<b.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);const Ae=A.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ee=0;Ee<b.length;Ee++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[Ee]);const le=i.get(b[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,k,K,0,0,k,K,Z,n.NEAREST),c===!0&&(te.length=0,pe.length=0,te.push(n.COLOR_ATTACHMENT0+Ee),A.depthBuffer&&A.resolveDepthBuffer===!1&&(te.push(X),pe.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Ee=0;Ee<b.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,be.__webglColorRenderbuffer[Ee]);const le=i.get(b[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function xe(A){return Math.min(s.maxSamples,A.samples)}function ie(A){const b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ge(A){const b=o.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function Ne(A,b){const k=A.colorSpace,K=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==ls&&k!==Un&&(st.getTransfer(k)===lt?(K!==un||Z!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Le(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=Y,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=yt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ie}function py(n,e){function t(i,s=Un){let r;const o=st.getTransfer(s);if(i===wn)return n.UNSIGNED_BYTE;if(i===Ul)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ph)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ah)return n.BYTE;if(i===Rh)return n.SHORT;if(i===Hs)return n.UNSIGNED_SHORT;if(i===Fl)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===tr)return n.HALF_FLOAT;if(i===Lh)return n.ALPHA;if(i===Ih)return n.RGB;if(i===un)return n.RGBA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Ws)return n.DEPTH_STENCIL;if(i===Dh)return n.RED;if(i===Bl)return n.RED_INTEGER;if(i===Nh)return n.RG;if(i===kl)return n.RG_INTEGER;if(i===zl)return n.RGBA_INTEGER;if(i===Vr||i===Wr||i===Xr||i===$r)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Va||i===Wa||i===Xa||i===$a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ya||i===ja||i===Ka)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ya||i===ja)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ka)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qa||i===Za||i===Ja||i===Qa||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll||i===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Za)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ja)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ol)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===al)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ll)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===hl||i===dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ul)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pl||i===fl||i===ml||i===gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`;class gy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Yh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ii({vertexShader:fy,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new ps(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _y extends Ti{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new gy,f={},y=t.getContextAttributes();let v=null,x=null;const T=[],M=[],R=new ke;let P=null;const S=new tn;S.viewport=new xt;const E=new tn;E.viewport=new xt;const C=[S,E],U=new Sm;let H=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let J=T[$];return J===void 0&&(J=new ia,T[$]=J),J.getTargetRaySpace()},this.getControllerGrip=function($){let J=T[$];return J===void 0&&(J=new ia,T[$]=J),J.getGripSpace()},this.getHand=function($){let J=T[$];return J===void 0&&(J=new ia,T[$]=J),J.getHandSpace()};function z($){const J=M.indexOf($.inputSource);if(J===-1)return;const Me=T[J];Me!==void 0&&(Me.update($.inputSource,$.frame,l||o),Me.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",q);for(let $=0;$<T.length;$++){const J=M[$];J!==null&&(M[$]=null,T[$].disconnect(J))}H=null,O=null,m.reset();for(const $ in f)delete f[$];e.setRenderTarget(v),p=null,d=null,h=null,s=null,x=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,De=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=y.stencil?Ws:Vs,De=y.stencil?Gs:bi);const Xe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new vi(d.textureWidth,d.textureHeight,{format:un,type:wn,depthTexture:new $h(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new vi(p.framebufferWidth,p.framebufferHeight,{format:un,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q($){for(let J=0;J<$.removed.length;J++){const Me=$.removed[J],De=M.indexOf(Me);De>=0&&(M[De]=null,T[De].disconnect(Me))}for(let J=0;J<$.added.length;J++){const Me=$.added[J];let De=M.indexOf(Me);if(De===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=M.length){M.push(Me),De=Xe;break}else if(M[Xe]===null){M[Xe]=Me,De=Xe;break}if(De===-1)break}const Te=T[De];Te&&Te.connect(Me)}}const G=new N,se=new N;function re($,J,Me){G.setFromMatrixPosition(J.matrixWorld),se.setFromMatrixPosition(Me.matrixWorld);const De=G.distanceTo(se),Te=J.projectionMatrix.elements,Xe=Me.projectionMatrix.elements,yt=Te[14]/(Te[10]-1),L=Te[14]/(Te[10]+1),rt=(Te[9]+1)/Te[5],te=(Te[9]-1)/Te[5],pe=(Te[8]-1)/Te[0],ne=(Xe[8]+1)/Xe[0],xe=yt*pe,ie=yt*ne,ge=De/(-pe+ne),Ne=ge*-pe;if(J.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ne),$.translateZ(ge),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Te[10]===-1)$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Le=yt+ge,A=L+ge,b=xe-Ne,k=ie+(De-Ne),K=rt*L/A*Le,Z=te*L/A*Le;$.projectionMatrix.makePerspective(b,k,K,Z,Le,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function fe($,J){J===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(J.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let J=$.near,Me=$.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),U.near=E.near=S.near=J,U.far=E.far=S.far=Me,(H!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,O=U.far),U.layers.mask=$.layers.mask|6,S.layers.mask=U.layers.mask&3,E.layers.mask=U.layers.mask&5;const De=$.parent,Te=U.cameras;fe(U,De);for(let Xe=0;Xe<Te.length;Xe++)fe(Te[Xe],De);Te.length===2?re(U,S,E):U.projectionMatrix.copy(S.projectionMatrix),Pe($,U,De)};function Pe($,J,Me){Me===null?$.matrix.copy(J.matrixWorld):($.matrix.copy(Me.matrixWorld),$.matrix.invert(),$.matrix.multiply(J.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=cs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function($){return f[$]};let He=null;function Ve($,J){if(u=J.getViewerPose(l||o),g=J,u!==null){const Me=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let De=!1;Me.length!==U.cameras.length&&(U.cameras.length=0,De=!0);for(let L=0;L<Me.length;L++){const rt=Me[L];let te=null;if(p!==null)te=p.getViewport(rt);else{const ne=h.getViewSubImage(d,rt);te=ne.viewport,L===0&&(e.setRenderTargetTextures(x,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(x))}let pe=C[L];pe===void 0&&(pe=new tn,pe.layers.enable(L),pe.viewport=new xt,C[L]=pe),pe.matrix.fromArray(rt.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(rt.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(te.x,te.y,te.width,te.height),L===0&&(U.matrix.copy(pe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),De===!0&&U.cameras.push(pe)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const L=h.getDepthInformation(Me[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Te&&Te.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<Me.length;L++){const rt=Me[L].camera;if(rt){let te=f[rt];te||(te=new Yh,f[rt]=te);const pe=h.getCameraImage(rt);te.sourceTexture=pe}}}}for(let Me=0;Me<T.length;Me++){const De=M[Me],Te=T[Me];De!==null&&Te!==void 0&&Te.update(De,J,l||o)}He&&He($,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const Be=new ed;Be.setAnimationLoop(Ve),this.setAnimationLoop=function($){He=$},this.dispose=function(){}}}const di=new An,xy=new pt;function yy(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Gh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,y,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===$t&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===$t&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),v=y.envMap,x=y.envMapRotation;v&&(m.envMap.value=v,di.copy(x),di.x*=-1,di.y*=-1,di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),m.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(di)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$t&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function by(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const x=v.program;i.uniformBlockBinding(y,x)}function l(y,v){let x=s[y.id];x===void 0&&(g(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));const T=v.program;i.updateUBOMapping(y,T);const M=e.render.frame;r[y.id]!==M&&(d(y),r[y.id]=M)}function u(y){const v=h();y.__bindingPointIndex=v;const x=n.createBuffer(),T=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const v=s[y.id],x=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,R=x.length;M<R;M++){const P=Array.isArray(x[M])?x[M]:[x[M]];for(let S=0,E=P.length;S<E;S++){const C=P[S];if(p(C,M,S,T)===!0){const U=C.__offset,H=Array.isArray(C.value)?C.value:[C.value];let O=0;for(let z=0;z<H.length;z++){const Y=H[z],q=_(Y);typeof Y=="number"||typeof Y=="boolean"?(C.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,U+O,C.__data)):Y.isMatrix3?(C.__data[0]=Y.elements[0],C.__data[1]=Y.elements[1],C.__data[2]=Y.elements[2],C.__data[3]=0,C.__data[4]=Y.elements[3],C.__data[5]=Y.elements[4],C.__data[6]=Y.elements[5],C.__data[7]=0,C.__data[8]=Y.elements[6],C.__data[9]=Y.elements[7],C.__data[10]=Y.elements[8],C.__data[11]=0):(Y.toArray(C.__data,O),O+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,v,x,T){const M=y.value,R=v+"_"+x;if(T[R]===void 0)return typeof M=="number"||typeof M=="boolean"?T[R]=M:T[R]=M.clone(),!0;{const P=T[R];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return T[R]=M,!0}else if(P.equals(M)===!1)return P.copy(M),!0}return!1}function g(y){const v=y.uniforms;let x=0;const T=16;for(let R=0,P=v.length;R<P;R++){const S=Array.isArray(v[R])?v[R]:[v[R]];for(let E=0,C=S.length;E<C;E++){const U=S[E],H=Array.isArray(U.value)?U.value:[U.value];for(let O=0,z=H.length;O<z;O++){const Y=H[O],q=_(Y),G=x%T,se=G%q.boundary,re=G+se;x+=se,re!==0&&T-re<q.storage&&(x+=T-re),U.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=q.storage}}}const M=x%T;return M>0&&(x+=T-M),y.__size=x,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(const y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}class vy{constructor(e={}){const{canvas:t=wf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Wt;let M=0,R=0,P=null,S=-1,E=null;const C=new xt,U=new xt;let H=null;const O=new Ze(0);let z=0,Y=t.width,q=t.height,G=1,se=null,re=null;const fe=new xt(0,0,Y,q),Pe=new xt(0,0,Y,q);let He=!1;const Ve=new Wl;let Be=!1,$=!1;const J=new pt,Me=new N,De=new xt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function yt(){return P===null?G:1}let L=i;function rt(w,F){return t.getContext(w,F)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mo}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ee,!1),L===null){const F="webgl2";if(L=rt(F,w),L===null)throw rt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let te,pe,ne,xe,ie,ge,Ne,Le,A,b,k,K,Z,X,be,ae,Ae,Ee,le,_e,Ue,Ce,oe,We;function D(){te=new L0(L),te.init(),Ce=new py(L,te),pe=new S0(L,te,e,Ce),ne=new hy(L,te),pe.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),xe=new N0(L),ie=new Jx,ge=new dy(L,te,ne,ie,pe,Ce,xe),Ne=new T0(x),Le=new P0(x),A=new zm(L),oe=new M0(L,A),b=new I0(L,A,xe,oe),k=new U0(L,b,A,xe),le=new F0(L,pe,ge),ae=new w0(ie),K=new Zx(x,Ne,Le,te,pe,oe,ae),Z=new yy(x,ie),X=new ey,be=new oy(te),Ee=new v0(x,Ne,Le,ne,k,p,c),Ae=new cy(x,k,pe),We=new by(L,xe,pe,ne),_e=new E0(L,te,xe),Ue=new D0(L,te,xe),xe.programs=K.programs,x.capabilities=pe,x.extensions=te,x.properties=ie,x.renderLists=X,x.shadowMap=Ae,x.state=ne,x.info=xe}D();const I=new _y(x,L);this.xr=I,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(Y,q,!1))},this.getSize=function(w){return w.set(Y,q)},this.setSize=function(w,F,V=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,q=F,t.width=Math.floor(w*G),t.height=Math.floor(F*G),V===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Y*G,q*G).floor()},this.setDrawingBufferSize=function(w,F,V){Y=w,q=F,G=V,t.width=Math.floor(w*V),t.height=Math.floor(F*V),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(fe)},this.setViewport=function(w,F,V,W){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,F,V,W),ne.viewport(C.copy(fe).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Pe)},this.setScissor=function(w,F,V,W){w.isVector4?Pe.set(w.x,w.y,w.z,w.w):Pe.set(w,F,V,W),ne.scissor(U.copy(Pe).multiplyScalar(G).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(w){ne.setScissorTest(He=w)},this.setOpaqueSort=function(w){se=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,V=!0){let W=0;if(w){let B=!1;if(P!==null){const ce=P.texture.format;B=ce===zl||ce===kl||ce===Bl}if(B){const ce=P.texture.type,ye=ce===wn||ce===bi||ce===Hs||ce===Gs||ce===Ul||ce===Ol,Re=Ee.getClearColor(),we=Ee.getClearAlpha(),Oe=Re.r,ze=Re.g,Ie=Re.b;ye?(g[0]=Oe,g[1]=ze,g[2]=Ie,g[3]=we,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Oe,_[1]=ze,_[2]=Ie,_[3]=we,L.clearBufferiv(L.COLOR,0,_))}else W|=L.COLOR_BUFFER_BIT}F&&(W|=L.DEPTH_BUFFER_BIT),V&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Ee.dispose(),X.dispose(),be.dispose(),ie.dispose(),Ne.dispose(),Le.dispose(),k.dispose(),oe.dispose(),We.dispose(),K.dispose(),I.dispose(),I.removeEventListener("sessionstart",sn),I.removeEventListener("sessionend",xc),ri.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=xe.autoReset,F=Ae.enabled,V=Ae.autoUpdate,W=Ae.needsUpdate,B=Ae.type;D(),xe.autoReset=w,Ae.enabled=F,Ae.autoUpdate=V,Ae.needsUpdate=W,Ae.type=B}function ee(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Q(w){const F=w.target;F.removeEventListener("dispose",Q),Se(F)}function Se(w){Ge(w),ie.remove(w)}function Ge(w){const F=ie.get(w).programs;F!==void 0&&(F.forEach(function(V){K.releaseProgram(V)}),w.isShaderMaterial&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,V,W,B,ce){F===null&&(F=Te);const ye=B.isMesh&&B.matrixWorld.determinant()<0,Re=mp(w,F,V,W,B);ne.setMaterial(W,ye);let we=V.index,Oe=1;if(W.wireframe===!0){if(we=b.getWireframeAttribute(V),we===void 0)return;Oe=2}const ze=V.drawRange,Ie=V.attributes.position;let et=ze.start*Oe,at=(ze.start+ze.count)*Oe;ce!==null&&(et=Math.max(et,ce.start*Oe),at=Math.min(at,(ce.start+ce.count)*Oe)),we!==null?(et=Math.max(et,0),at=Math.min(at,we.count)):Ie!=null&&(et=Math.max(et,0),at=Math.min(at,Ie.count));const _t=at-et;if(_t<0||_t===1/0)return;oe.setup(B,W,Re,V,we);let dt,ht=_e;if(we!==null&&(dt=A.get(we),ht=Ue,ht.setIndex(dt)),B.isMesh)W.wireframe===!0?(ne.setLineWidth(W.wireframeLinewidth*yt()),ht.setMode(L.LINES)):ht.setMode(L.TRIANGLES);else if(B.isLine){let Fe=W.linewidth;Fe===void 0&&(Fe=1),ne.setLineWidth(Fe*yt()),B.isLineSegments?ht.setMode(L.LINES):B.isLineLoop?ht.setMode(L.LINE_LOOP):ht.setMode(L.LINE_STRIP)}else B.isPoints?ht.setMode(L.POINTS):B.isSprite&&ht.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))ht.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Fe=B._multiDrawStarts,ft=B._multiDrawCounts,nt=B._multiDrawCount,Zt=we?A.get(we).bytesPerElement:1,Pi=ie.get(W).currentProgram.getUniforms();for(let Jt=0;Jt<nt;Jt++)Pi.setValue(L,"_gl_DrawID",Jt),ht.render(Fe[Jt]/Zt,ft[Jt])}else if(B.isInstancedMesh)ht.renderInstances(et,_t,B.count);else if(V.isInstancedBufferGeometry){const Fe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ft=Math.min(V.instanceCount,Fe);ht.renderInstances(et,_t,ft)}else ht.render(et,_t)};function Ye(w,F,V){w.transparent===!0&&w.side===ln&&w.forceSinglePass===!1?(w.side=$t,w.needsUpdate=!0,lr(w,F,V),w.side=kn,w.needsUpdate=!0,lr(w,F,V),w.side=ln):lr(w,F,V)}this.compile=function(w,F,V=null){V===null&&(V=w),f=be.get(V),f.init(F),v.push(f),V.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),w!==V&&w.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const W=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ce=B.material;if(ce)if(Array.isArray(ce))for(let ye=0;ye<ce.length;ye++){const Re=ce[ye];Ye(Re,V,B),W.add(Re)}else Ye(ce,V,B),W.add(ce)}),f=v.pop(),W},this.compileAsync=function(w,F,V=null){const W=this.compile(w,F,V);return new Promise(B=>{function ce(){if(W.forEach(function(ye){ie.get(ye).currentProgram.isReady()&&W.delete(ye)}),W.size===0){B(w);return}setTimeout(ce,10)}te.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let tt=null;function qt(w){tt&&tt(w)}function sn(){ri.stop()}function xc(){ri.start()}const ri=new ed;ri.setAnimationLoop(qt),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(w){tt=w,I.setAnimationLoop(w),w===null?ri.stop():ri.start()},I.addEventListener("sessionstart",sn),I.addEventListener("sessionend",xc),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(I.cameraAutoUpdate===!0&&I.updateCamera(F),F=I.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,P),f=be.get(w,v.length),f.init(F),v.push(f),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ve.setFromProjectionMatrix(J,En,F.reversedDepth),$=this.localClippingEnabled,Be=ae.init(this.clippingPlanes,$),m=X.get(w,y.length),m.init(),y.push(m),I.enabled===!0&&I.isPresenting===!0){const ce=x.xr.getDepthSensingMesh();ce!==null&&Io(ce,F,-1/0,x.sortObjects)}Io(w,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(se,re),Xe=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,Xe&&Ee.addToRenderList(m,w),this.info.render.frame++,Be===!0&&ae.beginShadows();const V=f.state.shadowsArray;Ae.render(V,w,F),Be===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,B=m.transmissive;if(f.setupLights(),F.isArrayCamera){const ce=F.cameras;if(B.length>0)for(let ye=0,Re=ce.length;ye<Re;ye++){const we=ce[ye];bc(W,B,w,we)}Xe&&Ee.render(w);for(let ye=0,Re=ce.length;ye<Re;ye++){const we=ce[ye];yc(m,w,we,we.viewport)}}else B.length>0&&bc(W,B,w,F),Xe&&Ee.render(w),yc(m,w,F);P!==null&&R===0&&(ge.updateMultisampleRenderTarget(P),ge.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(x,w,F),oe.resetDefaultState(),S=-1,E=null,v.pop(),v.length>0?(f=v[v.length-1],Be===!0&&ae.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Io(w,F,V,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ve.intersectsSprite(w)){W&&De.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);const ye=k.update(w),Re=w.material;Re.visible&&m.push(w,ye,Re,V,De.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ve.intersectsObject(w))){const ye=k.update(w),Re=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),De.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),De.copy(ye.boundingSphere.center)),De.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(Re)){const we=ye.groups;for(let Oe=0,ze=we.length;Oe<ze;Oe++){const Ie=we[Oe],et=Re[Ie.materialIndex];et&&et.visible&&m.push(w,ye,et,V,De.z,Ie)}}else Re.visible&&m.push(w,ye,Re,V,De.z,null)}}const ce=w.children;for(let ye=0,Re=ce.length;ye<Re;ye++)Io(ce[ye],F,V,W)}function yc(w,F,V,W){const B=w.opaque,ce=w.transmissive,ye=w.transparent;f.setupLightsView(V),Be===!0&&ae.setGlobalState(x.clippingPlanes,V),W&&ne.viewport(C.copy(W)),B.length>0&&ar(B,F,V),ce.length>0&&ar(ce,F,V),ye.length>0&&ar(ye,F,V),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function bc(w,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new vi(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?tr:wn,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const ce=f.state.transmissionRenderTarget[W.id],ye=W.viewport||C;ce.setSize(ye.z*x.transmissionResolutionScale,ye.w*x.transmissionResolutionScale);const Re=x.getRenderTarget(),we=x.getActiveCubeFace(),Oe=x.getActiveMipmapLevel();x.setRenderTarget(ce),x.getClearColor(O),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&Ee.render(V);const ze=x.toneMapping;x.toneMapping=ei;const Ie=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),Be===!0&&ae.setGlobalState(x.clippingPlanes,W),ar(w,V,W),ge.updateMultisampleRenderTarget(ce),ge.updateRenderTargetMipmap(ce),te.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let at=0,_t=F.length;at<_t;at++){const dt=F[at],ht=dt.object,Fe=dt.geometry,ft=dt.material,nt=dt.group;if(ft.side===ln&&ht.layers.test(W.layers)){const Zt=ft.side;ft.side=$t,ft.needsUpdate=!0,vc(ht,V,W,Fe,ft,nt),ft.side=Zt,ft.needsUpdate=!0,et=!0}}et===!0&&(ge.updateMultisampleRenderTarget(ce),ge.updateRenderTargetMipmap(ce))}x.setRenderTarget(Re,we,Oe),x.setClearColor(O,z),Ie!==void 0&&(W.viewport=Ie),x.toneMapping=ze}function ar(w,F,V){const W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ce=w.length;B<ce;B++){const ye=w[B],Re=ye.object,we=ye.geometry,Oe=ye.group;let ze=ye.material;ze.allowOverride===!0&&W!==null&&(ze=W),Re.layers.test(V.layers)&&vc(Re,F,V,we,ze,Oe)}}function vc(w,F,V,W,B,ce){w.onBeforeRender(x,F,V,W,B,ce),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(x,F,V,W,w,ce),B.transparent===!0&&B.side===ln&&B.forceSinglePass===!1?(B.side=$t,B.needsUpdate=!0,x.renderBufferDirect(V,F,W,B,w,ce),B.side=kn,B.needsUpdate=!0,x.renderBufferDirect(V,F,W,B,w,ce),B.side=ln):x.renderBufferDirect(V,F,W,B,w,ce),w.onAfterRender(x,F,V,W,B,ce)}function lr(w,F,V){F.isScene!==!0&&(F=Te);const W=ie.get(w),B=f.state.lights,ce=f.state.shadowsArray,ye=B.state.version,Re=K.getParameters(w,B.state,ce,F,V),we=K.getProgramCacheKey(Re);let Oe=W.programs;W.environment=w.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(w.isMeshStandardMaterial?Le:Ne).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",Q),Oe=new Map,W.programs=Oe);let ze=Oe.get(we);if(ze!==void 0){if(W.currentProgram===ze&&W.lightsStateVersion===ye)return Ec(w,Re),ze}else Re.uniforms=K.getUniforms(w),w.onBeforeCompile(Re,x),ze=K.acquireProgram(Re,we),Oe.set(we,ze),W.uniforms=Re.uniforms;const Ie=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=ae.uniform),Ec(w,Re),W.needsLights=_p(w),W.lightsStateVersion=ye,W.needsLights&&(Ie.ambientLightColor.value=B.state.ambient,Ie.lightProbe.value=B.state.probe,Ie.directionalLights.value=B.state.directional,Ie.directionalLightShadows.value=B.state.directionalShadow,Ie.spotLights.value=B.state.spot,Ie.spotLightShadows.value=B.state.spotShadow,Ie.rectAreaLights.value=B.state.rectArea,Ie.ltc_1.value=B.state.rectAreaLTC1,Ie.ltc_2.value=B.state.rectAreaLTC2,Ie.pointLights.value=B.state.point,Ie.pointLightShadows.value=B.state.pointShadow,Ie.hemisphereLights.value=B.state.hemi,Ie.directionalShadowMap.value=B.state.directionalShadowMap,Ie.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ie.spotShadowMap.value=B.state.spotShadowMap,Ie.spotLightMatrix.value=B.state.spotLightMatrix,Ie.spotLightMap.value=B.state.spotLightMap,Ie.pointShadowMap.value=B.state.pointShadowMap,Ie.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=ze,W.uniformsList=null,ze}function Mc(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=Yr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Ec(w,F){const V=ie.get(w);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function mp(w,F,V,W,B){F.isScene!==!0&&(F=Te),ge.resetTextureUnits();const ce=F.fog,ye=W.isMeshStandardMaterial?F.environment:null,Re=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ls,we=(W.isMeshStandardMaterial?Le:Ne).get(W.envMap||ye),Oe=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ze=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ie=!!V.morphAttributes.position,et=!!V.morphAttributes.normal,at=!!V.morphAttributes.color;let _t=ei;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(_t=x.toneMapping);const dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=dt!==void 0?dt.length:0,Fe=ie.get(W),ft=f.state.lights;if(Be===!0&&($===!0||w!==E)){const Ht=w===E&&W.id===S;ae.setState(W,w,Ht)}let nt=!1;W.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==ft.state.version||Fe.outputColorSpace!==Re||B.isBatchedMesh&&Fe.batching===!1||!B.isBatchedMesh&&Fe.batching===!0||B.isBatchedMesh&&Fe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Fe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Fe.instancing===!1||!B.isInstancedMesh&&Fe.instancing===!0||B.isSkinnedMesh&&Fe.skinning===!1||!B.isSkinnedMesh&&Fe.skinning===!0||B.isInstancedMesh&&Fe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Fe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Fe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Fe.instancingMorph===!1&&B.morphTexture!==null||Fe.envMap!==we||W.fog===!0&&Fe.fog!==ce||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ae.numPlanes||Fe.numIntersection!==ae.numIntersection)||Fe.vertexAlphas!==Oe||Fe.vertexTangents!==ze||Fe.morphTargets!==Ie||Fe.morphNormals!==et||Fe.morphColors!==at||Fe.toneMapping!==_t||Fe.morphTargetsCount!==ht)&&(nt=!0):(nt=!0,Fe.__version=W.version);let Zt=Fe.currentProgram;nt===!0&&(Zt=lr(W,F,B));let Pi=!1,Jt=!1,Es=!1;const mt=Zt.getUniforms(),rn=Fe.uniforms;if(ne.useProgram(Zt.program)&&(Pi=!0,Jt=!0,Es=!0),W.id!==S&&(S=W.id,Jt=!0),Pi||E!==w){ne.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(L,"projectionMatrix",w.projectionMatrix),mt.setValue(L,"viewMatrix",w.matrixWorldInverse);const Yt=mt.map.cameraPosition;Yt!==void 0&&Yt.setValue(L,Me.setFromMatrixPosition(w.matrixWorld)),pe.logarithmicDepthBuffer&&mt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&mt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),E!==w&&(E=w,Jt=!0,Es=!0)}if(B.isSkinnedMesh){mt.setOptional(L,B,"bindMatrix"),mt.setOptional(L,B,"bindMatrixInverse");const Ht=B.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),mt.setValue(L,"boneTexture",Ht.boneTexture,ge))}B.isBatchedMesh&&(mt.setOptional(L,B,"batchingTexture"),mt.setValue(L,"batchingTexture",B._matricesTexture,ge),mt.setOptional(L,B,"batchingIdTexture"),mt.setValue(L,"batchingIdTexture",B._indirectTexture,ge),mt.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&mt.setValue(L,"batchingColorTexture",B._colorsTexture,ge));const on=V.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&le.update(B,V,Zt),(Jt||Fe.receiveShadow!==B.receiveShadow)&&(Fe.receiveShadow=B.receiveShadow,mt.setValue(L,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(rn.envMap.value=we,rn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(rn.envMapIntensity.value=F.environmentIntensity),Jt&&(mt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Fe.needsLights&&gp(rn,Es),ce&&W.fog===!0&&Z.refreshFogUniforms(rn,ce),Z.refreshMaterialUniforms(rn,W,G,q,f.state.transmissionRenderTarget[w.id]),Yr.upload(L,Mc(Fe),rn,ge)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Yr.upload(L,Mc(Fe),rn,ge),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&mt.setValue(L,"center",B.center),mt.setValue(L,"modelViewMatrix",B.modelViewMatrix),mt.setValue(L,"normalMatrix",B.normalMatrix),mt.setValue(L,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ht=W.uniformsGroups;for(let Yt=0,Do=Ht.length;Yt<Do;Yt++){const oi=Ht[Yt];We.update(oi,Zt),We.bind(oi,Zt)}}return Zt}function gp(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function _p(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,F,V){const W=ie.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ie.get(w.texture).__webglTexture=F,ie.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){const V=ie.get(w);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const xp=L.createFramebuffer();this.setRenderTarget=function(w,F=0,V=0){P=w,M=F,R=V;let W=!0,B=null,ce=!1,ye=!1;if(w){const we=ie.get(w);if(we.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(we.__webglFramebuffer===void 0)ge.setupRenderTarget(w);else if(we.__hasExternalTextures)ge.rebindTextures(w,ie.get(w.texture).__webglTexture,ie.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ie=w.depthTexture;if(we.__boundDepthTexture!==Ie){if(Ie!==null&&ie.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(w)}}const Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ye=!0);const ze=ie.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[F])?B=ze[F][V]:B=ze[F],ce=!0):w.samples>0&&ge.useMultisampledRTT(w)===!1?B=ie.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?B=ze[V]:B=ze,C.copy(w.viewport),U.copy(w.scissor),H=w.scissorTest}else C.copy(fe).multiplyScalar(G).floor(),U.copy(Pe).multiplyScalar(G).floor(),H=He;if(V!==0&&(B=xp),ne.bindFramebuffer(L.FRAMEBUFFER,B)&&W&&ne.drawBuffers(w,B),ne.viewport(C),ne.scissor(U),ne.setScissorTest(H),ce){const we=ie.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,we.__webglTexture,V)}else if(ye){const we=F;for(let Oe=0;Oe<w.textures.length;Oe++){const ze=ie.get(w.textures[Oe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Oe,ze.__webglTexture,V,we)}}else if(w!==null&&V!==0){const we=ie.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,we.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(w,F,V,W,B,ce,ye,Re=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we){ne.bindFramebuffer(L.FRAMEBUFFER,we);try{const Oe=w.textures[Re],ze=Oe.format,Ie=Oe.type;if(!pe.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&V>=0&&V<=w.height-B&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Re),L.readPixels(F,V,W,B,Ce.convert(ze),Ce.convert(Ie),ce))}finally{const Oe=P!==null?ie.get(P).__webglFramebuffer:null;ne.bindFramebuffer(L.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,F,V,W,B,ce,ye,Re=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we)if(F>=0&&F<=w.width-W&&V>=0&&V<=w.height-B){ne.bindFramebuffer(L.FRAMEBUFFER,we);const Oe=w.textures[Re],ze=Oe.format,Ie=Oe.type;if(!pe.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.bufferData(L.PIXEL_PACK_BUFFER,ce.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Re),L.readPixels(F,V,W,B,Ce.convert(ze),Ce.convert(Ie),0);const at=P!==null?ie.get(P).__webglFramebuffer:null;ne.bindFramebuffer(L.FRAMEBUFFER,at);const _t=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Tf(L,_t,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ce),L.deleteBuffer(et),L.deleteSync(_t),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,V=0){const W=Math.pow(2,-V),B=Math.floor(w.image.width*W),ce=Math.floor(w.image.height*W),ye=F!==null?F.x:0,Re=F!==null?F.y:0;ge.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,ye,Re,B,ce),ne.unbindTexture()};const yp=L.createFramebuffer(),bp=L.createFramebuffer();this.copyTextureToTexture=function(w,F,V=null,W=null,B=0,ce=null){ce===null&&(B!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=B,B=0):ce=0);let ye,Re,we,Oe,ze,Ie,et,at,_t;const dt=w.isCompressedTexture?w.mipmaps[ce]:w.image;if(V!==null)ye=V.max.x-V.min.x,Re=V.max.y-V.min.y,we=V.isBox3?V.max.z-V.min.z:1,Oe=V.min.x,ze=V.min.y,Ie=V.isBox3?V.min.z:0;else{const on=Math.pow(2,-B);ye=Math.floor(dt.width*on),Re=Math.floor(dt.height*on),w.isDataArrayTexture?we=dt.depth:w.isData3DTexture?we=Math.floor(dt.depth*on):we=1,Oe=0,ze=0,Ie=0}W!==null?(et=W.x,at=W.y,_t=W.z):(et=0,at=0,_t=0);const ht=Ce.convert(F.format),Fe=Ce.convert(F.type);let ft;F.isData3DTexture?(ge.setTexture3D(F,0),ft=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ge.setTexture2DArray(F,0),ft=L.TEXTURE_2D_ARRAY):(ge.setTexture2D(F,0),ft=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const nt=L.getParameter(L.UNPACK_ROW_LENGTH),Zt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Pi=L.getParameter(L.UNPACK_SKIP_PIXELS),Jt=L.getParameter(L.UNPACK_SKIP_ROWS),Es=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,dt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Oe),L.pixelStorei(L.UNPACK_SKIP_ROWS,ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ie);const mt=w.isDataArrayTexture||w.isData3DTexture,rn=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const on=ie.get(w),Ht=ie.get(F),Yt=ie.get(on.__renderTarget),Do=ie.get(Ht.__renderTarget);ne.bindFramebuffer(L.READ_FRAMEBUFFER,Yt.__webglFramebuffer),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,Do.__webglFramebuffer);for(let oi=0;oi<we;oi++)mt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ie.get(w).__webglTexture,B,Ie+oi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ie.get(F).__webglTexture,ce,_t+oi)),L.blitFramebuffer(Oe,ze,ye,Re,et,at,ye,Re,L.DEPTH_BUFFER_BIT,L.NEAREST);ne.bindFramebuffer(L.READ_FRAMEBUFFER,null),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||ie.has(w)){const on=ie.get(w),Ht=ie.get(F);ne.bindFramebuffer(L.READ_FRAMEBUFFER,yp),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,bp);for(let Yt=0;Yt<we;Yt++)mt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,on.__webglTexture,B,Ie+Yt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,on.__webglTexture,B),rn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.__webglTexture,ce,_t+Yt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ht.__webglTexture,ce),B!==0?L.blitFramebuffer(Oe,ze,ye,Re,et,at,ye,Re,L.COLOR_BUFFER_BIT,L.NEAREST):rn?L.copyTexSubImage3D(ft,ce,et,at,_t+Yt,Oe,ze,ye,Re):L.copyTexSubImage2D(ft,ce,et,at,Oe,ze,ye,Re);ne.bindFramebuffer(L.READ_FRAMEBUFFER,null),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else rn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(ft,ce,et,at,_t,ye,Re,we,ht,Fe,dt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(ft,ce,et,at,_t,ye,Re,we,ht,dt.data):L.texSubImage3D(ft,ce,et,at,_t,ye,Re,we,ht,Fe,dt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ce,et,at,ye,Re,ht,Fe,dt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ce,et,at,dt.width,dt.height,ht,dt.data):L.texSubImage2D(L.TEXTURE_2D,ce,et,at,ye,Re,ht,Fe,dt);L.pixelStorei(L.UNPACK_ROW_LENGTH,nt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Zt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Jt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Es),ce===0&&F.generateMipmaps&&L.generateMipmap(ft),ne.unbindTexture()},this.initRenderTarget=function(w){ie.get(w).__webglFramebuffer===void 0&&ge.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ge.setTextureCube(w,0):w.isData3DTexture?ge.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ge.setTexture2DArray(w,0):ge.setTexture2D(w,0),ne.unbindTexture()},this.resetState=function(){M=0,R=0,P=null,ne.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const Pu={type:"change"},Zl={type:"start"},rd={type:"end"},Ur=new xo,Lu=new Fn,My=Math.cos(70*Jn.DEG2RAD),St=new N,jt=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_a=1e-6;class Ey extends Bm{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:es.ROTATE,MIDDLE:es.DOLLY,RIGHT:es.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new zn,this._lastTargetPosition=new N,this._quat=new zn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ru,this._sphericalDelta=new ru,this._scale=1,this._panOffset=new N,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new N,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wy.bind(this),this._onPointerDown=Sy.bind(this),this._onPointerUp=Ty.bind(this),this._onContextMenu=Dy.bind(this),this._onMouseWheel=Cy.bind(this),this._onKeyDown=Py.bind(this),this._onTouchStart=Ly.bind(this),this._onTouchMove=Iy.bind(this),this._onMouseDown=Ay.bind(this),this._onMouseMove=Ry.bind(this),this._interceptControlDown=Ny.bind(this),this._interceptControlUp=Fy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pu),this.update(),this.state=ct.NONE}update(e=null){const t=this.object.position;St.copy(t).sub(this.target),St.applyQuaternion(this._quat),this._spherical.setFromVector3(St),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=jt:i>Math.PI&&(i-=jt),s<-Math.PI?s+=jt:s>Math.PI&&(s-=jt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(St.setFromSpherical(this._spherical),St.applyQuaternion(this._quatInverse),t.copy(this.target).add(St),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=St.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=St.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ur.origin.copy(this.object.position),Ur.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ur.direction))<My?this.object.lookAt(this.target):(Lu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ur.intersectPlane(Lu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_a||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_a||this._lastTargetPosition.distanceToSquared(this.target)>_a?(this.dispatchEvent(Pu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?jt/60*this.autoRotateSpeed*e:jt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){St.setFromMatrixColumn(t,0),St.multiplyScalar(-e),this._panOffset.add(St)}_panUp(e,t){this.screenSpacePanning===!0?St.setFromMatrixColumn(t,1):(St.setFromMatrixColumn(t,0),St.crossVectors(this.object.up,St)),St.multiplyScalar(e),this._panOffset.add(St)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;St.copy(s).sub(this.target);let r=St.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ke,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Sy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function wy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Ty(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rd),this.state=ct.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ay(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case es.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ct.DOLLY;break;case es.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ct.ROTATE}break;case es.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Zl)}function Ry(n){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Cy(n){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(n.preventDefault(),this.dispatchEvent(Zl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(rd))}function Py(n){this.enabled!==!1&&this._handleKeyDown(n)}function Ly(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ct.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ct.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Zl)}function Iy(n){switch(this._trackPointer(n),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ct.NONE}}function Dy(n){this.enabled!==!1&&n.preventDefault()}function Ny(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Fy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Uy=14739182,Xi=420,Iu=new N(0,0,0),Or=new N(0,0,1),Du=89.9,Oy=.45,By=120,ky=80,Nu=60,zy=1.25,$i=4096,xa=.55,Hy=new N(.1,.8,.6).normalize(),Fu=new N(.6,.8,1).normalize(),Uu=new N(-.8,-.4,.5).normalize(),El=1024,Sl=512,Gy=[{cx:.26,cy:.26,radius:.11,strength:1.9},{cx:.74,cy:.2,radius:.15,strength:1.1}],Vy=[.7,.76,.86],Ou=[.97,.98,1],Wy=[.14,.15,.17];function Xy(n=El,e=Sl,t=1){const i=new Uint8ClampedArray(n*e*4);for(let s=0;s<e;s+=1){const r=1-s/Math.max(1,e-1),o=r<.5,a=o?r/.5:(r-.5)/.5,c=o?Vy:Ou,l=o?Ou:Wy;for(let u=0;u<n;u+=1){const h=n>1?u/(n-1):0;let d=0;for(const g of Gy){const _=((h-g.cx)**2+(r-g.cy)**2)/g.radius**2;d+=Math.exp(-2*_)*g.strength}const p=(s*n+u)*4;for(let g=0;g<3;g+=1){const _=c[g]*(1-a)+l[g]*a;i[p+g]=Math.round(Math.min(1,Math.max(0,_*t+d*t))*255)}i[p+3]=255}}return i}const $y=1.02,Yy=1.04;function jy(){const n=Xy(),e=document.createElement("canvas");e.width=El,e.height=Sl;const t=e.getContext("2d");if(!t)throw new Error("Failed to create 2d canvas context");const i=new Uint8ClampedArray(n.length);i.set(n),t.putImageData(new ImageData(i,El,Sl),0,0);const s=new Qf(e);return s.mapping=qr,s.colorSpace=Wt,s.flipY=!1,s.needsUpdate=!0,s}function ir(n){if(n.isEmpty())return{halfSide:0,zSpan:0};const e=Math.max(Math.abs(n.min.x),Math.abs(n.max.x)),t=Math.max(Math.abs(n.min.y),Math.abs(n.max.y)),i=Math.max(Math.abs(n.min.z),Math.abs(n.max.z));return{halfSide:Math.hypot(e,t)*$y,zSpan:i*Yy}}class Ky{renderer;scene;controls;perspectiveCamera;orthographicCamera;activeCamera;gridHelper=null;persistent=new Set;lights=[];baseLightIntensity=new WeakMap;gridSize=0;axesHelper=null;projection="perspective";environmentTexture=null;environmentReady=null;studioQuality=!0;shadowLight;keyLight;fillLight;shadowBoundsSignature=null;shadowBoundsSource=null;gridBounds;resizeObserver=null;frameHandle=0;constructor(e){this.gridBounds=e.gridBounds??{halfSide:By,zSpan:ky},this.renderer=new vy({canvas:e.canvas,antialias:!0,stencil:!0,preserveDrawingBuffer:!0}),this.renderer.outputColorSpace=Wt,this.renderer.toneMapping=Sh,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Mh,this.renderer.toneMappingExposure=1,this.scene=new _l,this.scene.background=null,this.renderer.setClearColor(Uy,1),this.scene.add(new ua(16777215,1.6));const t=new ca(16777215,2.2);t.position.copy(Fu),t.castShadow=!1,t.shadow.mapSize.set($i,$i),t.shadow.bias=-5e-4,t.shadow.normalBias=.6,this.keyLight=t,this.scene.add(t),this.scene.add(t.target);const i=new ca(14673650,.8);i.position.copy(Uu),i.castShadow=!1,i.shadow.mapSize.set($i,$i),i.shadow.bias=-5e-4,i.shadow.normalBias=.6,this.fillLight=i,this.scene.add(i),this.scene.add(i.target),this.lights.push(...this.scene.children.filter(o=>o instanceof ua||o instanceof ca));for(const o of this.lights){const a=o;this.baseLightIntensity.set(o,a.intensity??1),this.persistent.add(o)}this.brightness=1;const s=Nu/2*(Math.PI/180);this.shadowLight=new Mm(16777215,0,0,s,0,0),this.shadowLight.name="shadowLight",this.shadowLight.castShadow=!1,this.shadowLight.shadow.mapSize.set($i,$i),this.shadowLight.shadow.bias=-5e-4,this.shadowLight.shadow.normalBias=.6,this.scene.add(this.shadowLight),this.scene.add(this.shadowLight.target),this.persistent.add(this.shadowLight),this.persistent.add(this.shadowLight.target),this.perspectiveCamera=new tn(45,1,.1,1e4),this.perspectiveCamera.up.copy(Or),this.perspectiveCamera.position.set(Xi*.6,Xi*.6,Xi*.45),this.orthographicCamera=new Yl(-1,1,1,-1,.1,1e4),this.orthographicCamera.up.copy(Or),this.orthographicCamera.position.copy(this.perspectiveCamera.position),this.activeCamera=this.perspectiveCamera,this.controls=new Ey(this.activeCamera,this.renderer.domElement),this.controls.target.copy(Iu),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=10,this.controls.maxDistance=5e3;const r=Jn.degToRad(90-Du);this.controls.minPolarAngle=r,this.controls.maxPolarAngle=Math.PI-r,this.controls.update(),this.installResizeObserver(),this.applyProjection("perspective"),this.setGridVisible(e.showGrid??!0),this.setAxesVisible(e.showAxes??!1),this.setRenderQuality(!0)}installResizeObserver(){const e=()=>{const t=this.renderer.domElement.clientWidth,i=this.renderer.domElement.clientHeight;t===0||i===0||(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(t,i,!1),this.updateCameraFrustum(t,i),this.controls.update())};e(),this.resizeObserver=new ResizeObserver(e),this.resizeObserver.observe(this.renderer.domElement.parentElement??this.renderer.domElement)}updateCameraFrustum(e,t){const i=e/t;this.perspectiveCamera.aspect=i,this.perspectiveCamera.updateProjectionMatrix();const s=this.activeCamera.position.distanceTo(this.controls.target),r=Math.tan(this.perspectiveCamera.fov*Math.PI/360)*s,o=r*i;this.orthographicCamera.left=-o,this.orthographicCamera.right=o,this.orthographicCamera.top=r,this.orthographicCamera.bottom=-r,this.orthographicCamera.updateProjectionMatrix()}get camera(){return this.activeCamera}get currentProjection(){return this.projection}applyProjection(e){this.cancelAxisSnap(),this.projection=e,this.activeCamera=e==="orthographic"?this.orthographicCamera:this.perspectiveCamera,this.controls.object=this.activeCamera,this.activeCamera.position.copy(this.perspectiveCamera.position),this.activeCamera.quaternion.copy(this.perspectiveCamera.quaternion);const t=this.renderer.domElement.clientWidth||1,i=this.renderer.domElement.clientHeight||1;this.updateCameraFrustum(t,i),this.controls.update()}toggleProjection(){return this.applyProjection(this.projection==="perspective"?"orthographic":"perspective"),this.projection}resetCamera(){this.cancelAxisSnap(),this.flushOrbitInertia();const e=this.homeView;if(e){this.controls.target.copy(e.target);for(const t of[this.perspectiveCamera,this.orthographicCamera])t.position.copy(e.target).addScaledVector(e.direction,e.distance),t.zoom=1,t.up.copy(Or)}else this.perspectiveCamera.position.set(Xi*.6,Xi*.6,Xi*.45),this.perspectiveCamera.zoom=1,this.orthographicCamera.zoom=1,this.orthographicCamera.position.copy(this.perspectiveCamera.position),this.controls.target.copy(Iu);this.updateCameraFrustum(this.renderer.domElement.clientWidth||1,this.renderer.domElement.clientHeight||1),this.controls.update()}homeView=null;axisSnap=null;get isAxisSnapAnimating(){return this.axisSnap!==null}snapCameraToAxis(e,t){const i=Jn.degToRad(Du);let s=-Math.PI/2,r=0;e===0?s=t?0:Math.PI:e===1?s=t?Math.PI/2:-Math.PI/2:(s=-Math.PI/2,r=t?i:-i),this.flushOrbitInertia();const o=this.controls.target.clone(),a=this.activeCamera.position.clone().sub(o),c=Math.max(a.length(),1e-4),l=Math.atan2(a.y,a.x),u=Math.asin(Jn.clamp(a.z/c,-1,1));let h=s-l;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;this.axisSnap={fromYaw:l,fromPitch:u,toYaw:l+h,toPitch:r,distance:c,target:o,startTime:performance.now()},this.controls.enabled=!1}cancelAxisSnap(){this.axisSnap&&(this.axisSnap=null,this.controls.enabled=!0,this.controls.update())}flushOrbitInertia(){const e=this.activeCamera,t=e.position.clone(),i=this.controls.target.clone(),s=this.controls.enableDamping;this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=s,e.position.copy(t),this.controls.target.copy(i),this.controls.update()}stepAxisSnap(e){const t=this.axisSnap;if(!t)return;const i=Jn.clamp((e-t.startTime)/(Oy*1e3),0,1),s=i*i*(3-2*i),r=t.fromYaw+(t.toYaw-t.fromYaw)*s,o=t.fromPitch+(t.toPitch-t.fromPitch)*s,a=Math.cos(o),c=new N(a*Math.cos(r),a*Math.sin(r),Math.sin(o)).multiplyScalar(t.distance);for(const l of[this.perspectiveCamera,this.orthographicCamera])l.position.copy(t.target).add(c),l.up.copy(Or),l.lookAt(t.target),l.updateMatrixWorld();i>=1&&(this.axisSnap=null,this.controls.target.copy(t.target),this.controls.enabled=!0,this.controls.update())}computeGridBounds(e){return ir(e)}setGridBounds(e){this.gridBounds=e,this.gridHelper&&this.setGridVisible(!0)}buildGrid(){const{halfSide:e}=this.gridBounds,t=e*2,i=new Fm(t,24,9082022,12174032);return i.name="grid",i.rotation.x=Math.PI/2,this.gridSize=t,i}setGridVisible(e){if(e){this.gridHelper&&Math.abs(this.gridSize-this.gridBounds.halfSide*2)>1e-6&&this.discardGrid(),this.gridHelper||(this.gridHelper=this.buildGrid(),this.scene.add(this.gridHelper),this.persistent.add(this.gridHelper)),this.gridHelper.visible=!0;return}this.gridHelper&&(this.gridHelper.visible=!1)}discardGrid(){this.gridHelper&&(this.scene.remove(this.gridHelper),this.persistent.delete(this.gridHelper),this.gridHelper.geometry.dispose(),this.gridHelper.material.dispose(),this.gridHelper=null)}get gridVisible(){return this.gridHelper?.visible??!1}setAxesVisible(e){if(e){if(!this.axesHelper){const t=this.gridBounds.halfSide*.16;this.axesHelper=new Om(t),this.axesHelper.name="axes",this.axesHelper.position.set(this.gridBounds.halfSide*.86,-this.gridBounds.halfSide*.86,-this.gridBounds.zSpan*.86),this.scene.add(this.axesHelper),this.persistent.add(this.axesHelper)}this.axesHelper.visible=!0;return}this.axesHelper&&(this.axesHelper.visible=!1)}get axesVisible(){return this.axesHelper?.visible??!1}brightness=1;setBrightness(e){this.brightness=e;const t=this.studioQuality?this.shadowBalanceFactor():1;for(const i of this.lights){const s=i,r=this.baseLightIntensity.get(i)??1;s.intensity=r*t*e}this.shadowLight.intensity=this.studioQuality?xa*e:0,this.scene.environmentIntensity=e,this.renderer.toneMappingExposure=1}get currentBrightness(){return this.brightness}clipBoostLight=null;setBrightnessBoost(e){this.clipBoostLight||(this.clipBoostLight=new ua(16777215,e),this.clipBoostLight.name="clip-ambient-boost",this.keepAcrossReload(this.clipBoostLight)),this.clipBoostLight.intensity=e*this.brightness,this.clipBoostLight.visible=!0}clearBrightnessBoost(){this.clipBoostLight&&(this.clipBoostLight.visible=!1)}ensureEnvironment(){if(this.environmentReady!==null)return this.environmentReady;try{const e=jy(),t=new vl(this.renderer),i=t.fromEquirectangular(e);this.environmentTexture=i.texture,this.scene.environment=this.environmentTexture,t.dispose(),e.dispose(),this.environmentReady=!0,this.refreshMaterials(),this.report("Environment texture (IBL) ready")}catch(e){this.environmentReady=!1,this.report(`⚠️ Failed to set environment texture -> using scene lights only (${e.message})`)}return this.environmentReady}refreshMaterials(){this.scene.traverse(e=>{const i=e.material;if(i)if(Array.isArray(i))for(const s of i)s.needsUpdate=!0;else i.needsUpdate=!0})}setShadowBoundsSource(e){this.shadowBoundsSource=e}shadowBalanceFactor(){let e=0;for(const t of this.lights)e+=this.baseLightIntensity.get(t)??1;return e<=0?1:Math.max(0,e-xa)/e}configureShadowLight(e=!1){if(!this.studioQuality&&!e)return;const t=this.shadowBoundsSource?.()??null;if(!t||t.isEmpty())return;const i=`${t.min.x.toFixed(3)},${t.min.y.toFixed(3)},${t.min.z.toFixed(3)},${t.max.x.toFixed(3)},${t.max.y.toFixed(3)},${t.max.z.toFixed(3)}`;if(!e&&i===this.shadowBoundsSignature)return;this.shadowBoundsSignature=i;const s=t.getCenter(new N),r=t.getBoundingSphere(new Mi),o=Math.max(r.radius,1),a=Nu/2*(Math.PI/180),c=o/Math.tan(a)*zy,l=s.clone().addScaledVector(Hy,c);this.shadowLight.position.copy(l),this.shadowLight.target.position.copy(s),this.shadowLight.target.updateMatrixWorld(!0),this.shadowLight.shadow.camera.near=Math.max(1,c*.05),this.shadowLight.shadow.camera.far=c+o*2,this.shadowLight.shadow.camera.updateProjectionMatrix(),this.shadowLight.intensity=xa*this.brightness,this.configureDirectionalShadow(this.keyLight,s,o,Fu),this.configureDirectionalShadow(this.fillLight,s,o,Uu)}configureDirectionalShadow(e,t,i,s){const r=i*2;e.position.copy(t).addScaledVector(s,r),e.target.position.copy(t),e.target.updateMatrixWorld(!0);const o=e.shadow.camera;o.left=-i,o.right=i,o.top=i,o.bottom=-i,o.near=.1,o.far=r+i,o.updateProjectionMatrix()}setRenderQuality(e){this.studioQuality=e,this.ensureEnvironment(),e?(this.configureShadowLight(!0),this.shadowLight.castShadow=!0,this.keyLight.castShadow=!0,this.fillLight.castShadow=!0,this.renderer.shadowMap.enabled=!0):(this.shadowLight.castShadow=!1,this.keyLight.castShadow=!1,this.fillLight.castShadow=!1,this.renderer.shadowMap.enabled=!1,this.shadowBoundsSignature=null),this.refreshMaterials(),this.setBrightness(this.brightness),e&&(this.shadowBoundsSignature=null,this.configureShadowLight(!0))}get renderQuality(){return this.studioQuality?"Studio":"Fast"}get shadowsEnabled(){return this.renderer.shadowMap.enabled}async screenshot(){return new Promise((e,t)=>{this.renderer.render(this.scene,this.activeCamera),this.renderer.domElement.toBlob(i=>{i?e(i):t(new Error("Failed to capture the image"))},"image/png")})}add(e){this.scene.add(e)}frameObject(e,t=!0){if(e.isEmpty())return;this.cancelAxisSnap();const i=e.getCenter(new N),s=e.getBoundingSphere(new Mi).radius;if(!Number.isFinite(s)||s<=0)return;const r=this.perspectiveCamera.fov*Math.PI/180,o=s/Math.sin(r/2)*1.15,a=new N(.6,.6,.45).normalize();t&&(this.homeView={target:i.clone(),direction:a,distance:o}),this.controls.target.copy(i),this.activeCamera.position.copy(i).addScaledVector(a,o),this.perspectiveCamera.position.copy(this.activeCamera.position),this.orthographicCamera.position.copy(this.activeCamera.position),this.controls.update(),this.updateCameraFrustum(this.renderer.domElement.clientWidth||1,this.renderer.domElement.clientHeight||1)}frameVisibleMeshes(e,t){const i=this.computeVisibleBox(e,t);return i?(this.frameObject(i,!1),i):null}computeVisibleBox(e,t){const i=new Tn;let s=!1;for(const r of e){if(!t(r))continue;const o=r.geometry;if(!o)continue;o.computeBoundingBox();const a=o.boundingBox;a&&(r.updateMatrixWorld(!0),i.union(a.clone().applyMatrix4(r.matrixWorld)),s=!0)}return s?i:null}keepAcrossReload(e){this.persistent.add(e),this.scene.add(e)}clearAssembly(){for(const e of[...this.scene.children])this.persistent.has(e)||(this.scene.remove(e),e.traverse(t=>{const i=t;i.geometry?.dispose();const s=i.material;Array.isArray(s)?s.forEach(r=>r.dispose()):s?.dispose()}))}frameCallbacks=[];addFrameCallback(e){return this.frameCallbacks.push(e),()=>{const t=this.frameCallbacks.indexOf(e);t>=0&&this.frameCallbacks.splice(t,1)}}start(){const e=t=>{this.frameHandle=requestAnimationFrame(e),this.stepAxisSnap(t),this.axisSnap||this.controls.update();for(const i of this.frameCallbacks)i();this.renderer.render(this.scene,this.activeCamera)};e(performance.now())}stop(){this.frameHandle!==0&&(cancelAnimationFrame(this.frameHandle),this.frameHandle=0)}reporter=null;report(e){this.reporter&&this.reporter(e)}setReporter(e){this.reporter=e}dispose(){this.stop(),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.controls.dispose(),this.discardGrid(),this.renderer.dispose()}describe(){return{projection:this.projection,render:this.renderQuality,shadow:this.shadowsEnabled?"On":"Off",ibl:this.environmentReady?"On":"Off",grid:this.gridVisible?"On":"Off",axes:this.axesVisible?"On":"Off",gridHalfSide:Math.round(this.gridBounds.halfSide*100)/100,gridZSpan:Math.round(this.gridBounds.zSpan*100)/100,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles}}}const Br=120,ya=40,Bu=14,qy="13px 'Leelawadee UI', 'Noto Sans Thai', system-ui, sans-serif",Zy=[{axis:0,positive:!0,label:"X",key:"+X",tooltip:"+X  (Right view)",color:[214,76,76,255],direction:new N(1,0,0)},{axis:0,positive:!1,label:"",key:"-X",tooltip:"-X  (Left view)",color:[150,66,66,210],direction:new N(-1,0,0)},{axis:1,positive:!0,label:"Y",key:"+Y",tooltip:"+Y  (Back view)",color:[96,183,106,255],direction:new N(0,1,0)},{axis:1,positive:!1,label:"",key:"-Y",tooltip:"-Y  (Front view)",color:[70,130,78,210],direction:new N(0,-1,0)},{axis:2,positive:!0,label:"Z",key:"+Z",tooltip:"+Z  (Top view)",color:[84,138,232,255],direction:new N(0,0,1)},{axis:2,positive:!1,label:"",key:"-Z",tooltip:"-Z  (Bottom view)",color:[62,100,168,210],direction:new N(0,0,-1)}];function Yi(n,e){const t=e??n[3];return`rgba(${n[0]}, ${n[1]}, ${n[2]}, ${t/255})`}class Jy{canvas;ctx;scene;right=new N;up=new N;back=new N;projected=[];hovered=null;pointerInside=!1;pointerX=0;pointerY=0;dpr=0;constructor(e,t){this.canvas=e,this.scene=t;const i=e.getContext("2d");if(!i)throw new Error("Failed to create 2D context for the axis gizmo");this.ctx=i,e.addEventListener("pointermove",this.onPointerMove),e.addEventListener("pointerleave",this.onPointerLeave),e.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointerdown",this.onWindowPointerDown,!0),window.addEventListener("wheel",this.onWindowWheel,!0),t.addFrameCallback(()=>this.update()),this.update()}pointFor(e){this.update();const t=this.projected.find(s=>s.node.key===e);if(!t)return null;const i=this.canvas.getBoundingClientRect();return{x:i.left+t.x,y:i.top+t.y}}localPoint(e){const t=this.canvas.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}nodeAt(e,t){let i=Bu,s=null;for(const r of this.projected){const o=Math.hypot(e-r.x,t-r.y);o<i&&(i=o,s=r.node)}return s}onPointerMove=e=>{const t=this.localPoint(e);this.pointerInside=!0,this.pointerX=t.x,this.pointerY=t.y};onPointerLeave=()=>{this.pointerInside=!1};onPointerDown=e=>{if(e.button!==0)return;const t=this.localPoint(e);this.pointerInside=!0,this.pointerX=t.x,this.pointerY=t.y;const i=this.nodeAt(t.x,t.y);i&&(e.preventDefault(),e.stopPropagation(),this.scene.snapCameraToAxis(i.axis,i.positive))};onWindowPointerDown=e=>{!this.scene.isAxisSnapAnimating||e.target!==this.scene.renderer.domElement||this.scene.cancelAxisSnap()};onWindowWheel=e=>{!this.scene.isAxisSnapAnimating||e.target!==this.scene.renderer.domElement||this.scene.cancelAxisSnap()};update(){const e=Math.min(window.devicePixelRatio||1,2),t=Math.round(Br*e);(this.dpr!==e||this.canvas.width!==t||this.canvas.height!==t)&&(this.dpr=e,this.canvas.width=t,this.canvas.height=t);const i=this.scene.camera;this.right.set(1,0,0).applyQuaternion(i.quaternion),this.up.set(0,1,0).applyQuaternion(i.quaternion),this.back.set(0,0,1).applyQuaternion(i.quaternion);const s=Br/2,r=Zy.map(h=>({node:h,x:s+h.direction.dot(this.right)*ya,y:s-h.direction.dot(this.up)*ya,depth:h.direction.dot(this.back)}));this.projected=r;let o=null;if(this.pointerInside){let h=Bu;for(const d of r){const p=Math.hypot(this.pointerX-d.x,this.pointerY-d.y);p<h&&(h=p,o=d)}}this.hovered=o?.node??null;const a=this.hovered?"pointer":"default";this.canvas.style.cursor!==a&&(this.canvas.style.cursor=a);const c=this.hovered?.tooltip??"";this.canvas.title!==c&&(this.canvas.title=c);const l=this.ctx;l.setTransform(this.dpr,0,0,this.dpr,0,0),l.clearRect(0,0,Br,Br),l.beginPath(),l.arc(s,s,ya+14,0,Math.PI*2),l.fillStyle=Yi([14,17,22,110]),l.fill(),l.lineWidth=2;for(const h of r)h.node.positive&&(l.beginPath(),l.moveTo(s,s),l.lineTo(h.x,h.y),l.strokeStyle=Yi(h.node.color,90),l.stroke());const u=r.slice().sort((h,d)=>h.depth!==d.depth?h.depth-d.depth:Number(d.node.positive)-Number(h.node.positive));l.font=qy,l.textAlign="center",l.textBaseline="middle";for(const h of u){const d=h.node,p=this.hovered===d,g=(d.positive?10:5.5)+(p?2:0);l.beginPath(),l.arc(h.x,h.y,g,0,Math.PI*2),l.fillStyle=Yi(d.color),l.fill(),d.positive?(l.fillStyle="rgb(16, 18, 22)",l.fillText(d.label,h.x,h.y+.5)):(l.beginPath(),l.arc(h.x,h.y,g,0,Math.PI*2),l.strokeStyle=Yi([210,220,235,120]),l.lineWidth=1,l.stroke()),p&&(l.beginPath(),l.arc(h.x,h.y,g+1.5,0,Math.PI*2),l.strokeStyle=Yi([255,255,255,200]),l.lineWidth=1.5,l.stroke())}l.beginPath(),l.arc(s,s,2.5,0,Math.PI*2),l.fillStyle=Yi([205,212,224,200]),l.fill()}}const It=Object.freeze({fm:100,Rm:2.5,n:6,Rd:20,p:5,output_pins:3,clearance:.1,powerout_bearing_height:5,outerring_bearing_height:5,sleeve_outer:10.5,sleeve_inner:6,sleeve_hight:5,offset_outer_pins:7,e:2,N:10,d:10,housing_pins:3,D:80,outer_housing_radius:54,inner_housing_radius:0,plate_thickness:5,spacer_ring:1,input_shaft_length:60,radius_one:14,radius_two:25,flange_high01:5,flange_high02:7,input_inner_bearing:7.5,input_hight_bearing:7,offset_drive_outer:12,offset_drive_high01:7,offset_drive_high02:4,wide_or:32.5,wide_hight:7,end_plate_hight:12,hole_count:6,hole_radius:2.6,bolt_circle:49.38,fp_out_hole_count:6,fp_out_hole_pitch:18,fp_out_hole_radius:2.5,fp_out_thickness:5,fp_out_r14_depth:2,fpmi_r24:24,fpmi_r2:2,fpmi_bcd:8.5,fpmi_hole_count:6,fpmi_thickness:5,fpmi_high01:3,fpmi_high02:2,num_plates:1,mode_fig:0,pin_fig:0,show_output_pins:!0,print_clearance:0,machine_mode:"CNC Milling Endmill Profile (G01/G00 Z-Axis)",feed_rate:500,cut_depth:-1.5,step_down:.5,tool_type:"4mm Carbide Endmill (General Profile)",spindle_speed:4500}),od=Object.freeze({brightness:1,explode:0}),Qy=new Set(["N","fp_out_hole_count","fpmi_hole_count","hole_count","mode_fig","n","num_plates","pin_fig","spindle_speed"]),eb=new Set(["show_output_pins"]);function vo(n){const e={...It};for(const[i,s]of Object.entries(n)){if(!(i in It)){e[i]=s;continue}e[i]=tb(i,s)}e.n=Math.max(1,Math.trunc(Number(e.n))),e.N=Math.max(2,Math.trunc(Number(e.N))),e.num_plates=Math.min(10,Math.max(1,Math.trunc(Number(e.num_plates)))),e.mode_fig=Math.trunc(Number(e.mode_fig))%2,e.pin_fig=Math.min(2,Math.max(0,Math.trunc(Number(e.pin_fig))));const t=Number(e.print_clearance);return e.print_clearance=Number.isFinite(t)&&t>=0&&t<=2?t:0,e}function tb(n,e){if(Qy.has(n))return Math.trunc(Number(e));if(eb.has(n))return typeof e=="boolean"?e:!["0","false","no"].includes(String(e).toLowerCase());const t=It[n];return typeof t=="number"?Number(e):typeof t=="string"?String(e):e}const nb=Object.freeze({fm:100,Rm:2.5,n:6,Rd:20,p:5,output_pins:3,clearance:.1,powerout_bearing_height:5,outerring_bearing_height:5,sleeve_outer:10.5,sleeve_inner:6,sleeve_hight:5,offset_outer_pins:7,e:2,N:10,d:10,housing_pins:3,D:80,outer_housing_radius:54,inner_housing_radius:0,plate_thickness:5,spacer_ring:1,input_shaft_length:60,radius_one:14,radius_two:25,flange_high01:5,flange_high02:7,input_inner_bearing:7.5,input_hight_bearing:7,offset_drive_outer:12,offset_drive_high01:7,offset_drive_high02:4,wide_or:32.5,wide_hight:7,end_plate_hight:12,hole_count:6,hole_radius:2.6,bolt_circle:49.38,fp_out_hole_count:6,fp_out_hole_pitch:18,fp_out_hole_radius:2.5,fp_out_thickness:5,fp_out_r14_depth:2,fpmi_r24:24,fpmi_r2:2,fpmi_bcd:8.5,fpmi_hole_count:6,fpmi_thickness:5,fpmi_high01:3,fpmi_high02:2,num_plates:1,mode_fig:0,pin_fig:0,show_output_pins:!0,machine_mode:"CNC Milling Endmill Profile (G01/G00 Z-Axis)",feed_rate:500,cut_depth:-1.5,step_down:.5,tool_type:"4mm Carbide Endmill (General Profile)",spindle_speed:4500,print_clearance:0}),wl=[{key:"AL_6061",label:"Aluminium 6061-T6",densityGcm3:2.7,color:"#C9CED3",metallic:.85,roughness:.35},{key:"STEEL_4140",label:"Alloy Steel 4140",densityGcm3:7.85,color:"#8C9298",metallic:1,roughness:.45},{key:"STEEL_52100",label:"Bearing Steel 52100 (hardened)",densityGcm3:7.81,color:"#AEB4BA",metallic:1,roughness:.2},{key:"BRONZE_C932",label:"Bronze C932 (bearing)",densityGcm3:8.8,color:"#B08D57",metallic:.9,roughness:.4},{key:"POM_C",label:"POM-C (Delrin)",densityGcm3:1.41,color:"#EAE6DA",metallic:0,roughness:.55},{key:"NBR_70",label:"NBR rubber 70 Shore A",densityGcm3:1.2,color:"#38383A",metallic:0,roughness:.9},{key:"STEEL_12_9",label:"Alloy Steel 12.9 (black oxide)",densityGcm3:7.85,color:"#5A5F66",metallic:1,roughness:.55}],ad=Object.fromEntries(wl.map(n=>[n.key,n])),fs=[{key:"input",label:"โมดูลอินพุต (Input)",labelEn:"Module: Input",order:10},{key:"reduction",label:"โมดูลลดความเร็ว (Reduction)",labelEn:"Module: Reduction",order:20},{key:"output",label:"โมดูลเอาต์พุต (Output)",labelEn:"Module: Output",order:30},{key:"aux",label:"ส่วนประกอบเสริม (Auxiliary)",labelEn:"Module: Auxiliary",order:40}],ld=Object.fromEntries(fs.map(n=>[n.key,n])),Si=[{key:"housing",label:"Outer Housing (Housing - Pins)",geomAttr:"outer_housing",color:"#33D6D6",resolvedColor:"#33D6D6",material:"AL_6061",module:"reduction",link:"base",explodeLayer:1,matesWith:[],opacity:1,smoothShading:!0,exportName:"outer_housing",activeInPinFig:[0],clipGroup:"housing",optional:!1},{key:"housing_with_pins",label:"Outer Housing (Housing + Pins)",geomAttr:"outer_housing_with_pins",color:"#33D6D6",resolvedColor:"#33D6D6",material:"AL_6061",module:"reduction",link:"base",explodeLayer:1,matesWith:["plates"],opacity:1,smoothShading:!0,exportName:"outer_housing_with_pins",activeInPinFig:[2],clipGroup:"housing_with_pins",optional:!1},{key:"housing_lobed",label:"Outer Housing Lobe (NonePin)",geomAttr:"outer_housing_lobed",color:"#D3588B",resolvedColor:"#D3588B",material:"STEEL_52100",module:"reduction",link:"base",explodeLayer:1,matesWith:[],opacity:1,smoothShading:!0,exportName:"outer_housing_lobed",activeInPinFig:[1],clipGroup:"nonepin",optional:!1},{key:"housing_pins",label:"Housing Ring Pins",geomAttr:"housing_pins_array",color:"#B10DDA",resolvedColor:"#B10DDA",material:"STEEL_52100",module:"reduction",link:"base",explodeLayer:-2.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"housing_pins",activeInPinFig:[0],clipGroup:"pins_only",optional:!1},{key:"out_pins",label:"Output Pins",geomAttr:"output_pins",color:"#4B48E0",resolvedColor:"#4B48E0",material:"STEEL_52100",module:"output",link:"output",explodeLayer:3,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_pins",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"shaft",label:"Input Shaft",geomAttr:"input_shaft",color:"#5F5FEC",resolvedColor:"#5F5FEC",material:"STEEL_4140",module:"input",link:"input",explodeLayer:-2.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"input_shaft",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"bearing_outer_ring",label:"Bearing Outer Ring",geomAttr:"bearing_outer_ring",color:"#C9EB92",resolvedColor:"#C9EB92",material:"STEEL_52100",module:"input",link:"input",explodeLayer:-1.6,matesWith:[],opacity:1,smoothShading:!0,exportName:"bearing_outer_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"bearing_balls",label:"Bearing Balls",geomAttr:"bearing_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"input",link:"input",explodeLayer:-2,matesWith:[],opacity:1,smoothShading:!0,exportName:"bearing_balls",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"bearing_inner_ring",label:"Bearing Inner Ring",geomAttr:"bearing_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"input",link:"input",explodeLayer:-2.4,matesWith:[],opacity:1,smoothShading:!0,exportName:"bearing_inner_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"eccentric_sleeves",label:"Eccentric Sleeves (Drive)",geomAttr:"eccentric_sleeves",color:"#FF00D4",resolvedColor:"#FF00D4",material:"STEEL_52100",module:"input",link:"input",explodeLayer:-3,matesWith:[],opacity:1,smoothShading:!0,exportName:"eccentric_sleeves",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"output_flange",label:"Output Flange",geomAttr:"output_flange",color:null,resolvedColor:"#C9CED3",material:"AL_6061",module:"output",link:"output",explodeLayer:4.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_flange",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"input_bearing_outer_ring",label:"Input Shaft Bearing Outer Ring",geomAttr:"input_bearing_outer_ring",color:"#C9EB92",resolvedColor:"#C9EB92",material:"STEEL_52100",module:"input",link:"base",explodeLayer:-3.3,matesWith:[],opacity:1,smoothShading:!0,exportName:"input_bearing_outer_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"input_bearing_balls",label:"Input Shaft Bearing Balls",geomAttr:"input_bearing_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"input",link:"base",explodeLayer:-3.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"input_bearing_balls",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"input_bearing_inner_ring",label:"Input Shaft Bearing Inner Ring",geomAttr:"input_bearing_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"input",link:"base",explodeLayer:-3.7,matesWith:[],opacity:1,smoothShading:!0,exportName:"input_bearing_inner_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"output_bearing_outer_ring",label:"Output Bearing Outer Ring",geomAttr:"output_bearing_outer_ring",color:"#C9EB92",resolvedColor:"#C9EB92",material:"STEEL_52100",module:"output",link:"base",explodeLayer:3.3,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_bearing_outer_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"output_bearing_balls",label:"Output Bearing Balls",geomAttr:"output_bearing_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"output",link:"base",explodeLayer:3.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_bearing_balls",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"output_bearing_inner_ring",label:"Output Bearing Inner Ring",geomAttr:"output_bearing_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"output",link:"base",explodeLayer:3.7,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_bearing_inner_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"offset_drive1",label:"Offset Drive 1",geomAttr:"offset_drive1",color:"#90EE90",resolvedColor:"#90EE90",material:"STEEL_52100",module:"input",link:"input",explodeLayer:4,matesWith:[],opacity:1,smoothShading:!0,exportName:"offset_drive1",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"offset_drive2",label:"Offset Drive 2",geomAttr:"offset_drive2",color:"#90EE90",resolvedColor:"#90EE90",material:"STEEL_52100",module:"input",link:"input",explodeLayer:-4,matesWith:[],opacity:1,smoothShading:!0,exportName:"offset_drive2",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"wide_bearing_top_outer_ring",label:"Wide Bearing Top Outer Ring",geomAttr:"wide_bearing_top_outer_ring",color:"#FFFFE0",resolvedColor:"#FFFFE0",material:"STEEL_52100",module:"output",link:"base",explodeLayer:4.8,matesWith:[],opacity:1,smoothShading:!0,exportName:"wide_bearing_top_outer_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"wide_bearing_top_balls",label:"Wide Bearing Top Balls",geomAttr:"wide_bearing_top_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"output",link:"base",explodeLayer:5,matesWith:[],opacity:1,smoothShading:!0,exportName:"wide_bearing_top_balls",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"wide_bearing_top_inner_ring",label:"Wide Bearing Top Inner Ring",geomAttr:"wide_bearing_top_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"output",link:"base",explodeLayer:5.2,matesWith:[],opacity:1,smoothShading:!0,exportName:"wide_bearing_top_inner_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"wide_bearing_bottom_outer_ring",label:"Wide Bearing Bottom Outer Ring",geomAttr:"wide_bearing_bottom_outer_ring",color:"#FFFFE0",resolvedColor:"#FFFFE0",material:"STEEL_52100",module:"input",link:"base",explodeLayer:-4.8,matesWith:[],opacity:1,smoothShading:!0,exportName:"wide_bearing_bottom_outer_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"wide_bearing_bottom_balls",label:"Wide Bearing Bottom Balls",geomAttr:"wide_bearing_bottom_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"input",link:"base",explodeLayer:-5,matesWith:[],opacity:1,smoothShading:!0,exportName:"wide_bearing_bottom_balls",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"wide_bearing_bottom_inner_ring",label:"Wide Bearing Bottom Inner Ring",geomAttr:"wide_bearing_bottom_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"input",link:"base",explodeLayer:-5.2,matesWith:[],opacity:1,smoothShading:!0,exportName:"wide_bearing_bottom_inner_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"housing_bolts",label:"Housing Bolts (6x)",geomAttr:"housing_bolts",color:null,resolvedColor:"#5A5F66",material:"STEEL_12_9",module:"aux",link:"base",explodeLayer:2.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"housing_bolts",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"ring_pin_spacers",label:"Ring Pin Spacers",geomAttr:"ring_pin_spacers",color:"#DD31B2",resolvedColor:"#DD31B2",material:"STEEL_4140",module:"reduction",link:"base",explodeLayer:3.15,matesWith:[],opacity:1,smoothShading:!0,exportName:"ring_pin_spacers",activeInPinFig:[0],clipGroup:"common",optional:!0},{key:"ring_pin_bearing_outer_ring",label:"Ring Pin Bearing Outer Cup",geomAttr:"ring_pin_bearing_outer_ring",color:"#FFFFE0",resolvedColor:"#FFFFE0",material:"STEEL_52100",module:"reduction",link:"base",explodeLayer:1.5,matesWith:["plates"],opacity:1,smoothShading:!0,exportName:"ring_pin_bearing_outer_ring",activeInPinFig:[0],clipGroup:"common",optional:!0},{key:"ring_pin_bearing_balls",label:"Ring Pin Bearing Needles",geomAttr:"ring_pin_bearing_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"reduction",link:"base",explodeLayer:1.7,matesWith:[],opacity:1,smoothShading:!0,exportName:"ring_pin_bearing_balls",activeInPinFig:[0],clipGroup:"common",optional:!0},{key:"ring_pin_bearing_inner_ring",label:"Ring Pin Bearing Inner Race",geomAttr:"ring_pin_bearing_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"reduction",link:"base",explodeLayer:1.9,matesWith:[],opacity:1,smoothShading:!0,exportName:"ring_pin_bearing_inner_ring",activeInPinFig:[0],clipGroup:"common",optional:!0},{key:"out_pin_spacers",label:"Output Pin Spacers",geomAttr:"out_pin_spacers",color:null,resolvedColor:"#8C9298",material:"STEEL_4140",module:"output",link:"base",explodeLayer:1.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"out_pin_spacers",activeInPinFig:null,clipGroup:"common",optional:!0},{key:"output_pin_bearing_outer_ring",label:"Output Pin Bearing Outer Cup",geomAttr:"output_pin_bearing_outer_ring",color:"#FFFFE0",resolvedColor:"#FFFFE0",material:"STEEL_52100",module:"output",link:"base",explodeLayer:2,matesWith:["plates"],opacity:1,smoothShading:!0,exportName:"output_pin_bearing_outer_ring",activeInPinFig:null,clipGroup:"common",optional:!0},{key:"output_pin_bearing_balls",label:"Output Pin Bearing Needles",geomAttr:"output_pin_bearing_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"output",link:"base",explodeLayer:2.2,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_pin_bearing_balls",activeInPinFig:null,clipGroup:"common",optional:!0},{key:"output_pin_bearing_inner_ring",label:"Output Pin Bearing Inner Race",geomAttr:"output_pin_bearing_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"output",link:"base",explodeLayer:2.4,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_pin_bearing_inner_ring",activeInPinFig:null,clipGroup:"common",optional:!0},{key:"flange_plate_input",label:"Flange Plate — Input",geomAttr:"flange_plate_input",color:null,resolvedColor:"#C9CED3",material:"AL_6061",module:"input",link:"base",explodeLayer:-4.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"flange_plate_input",activeInPinFig:null,clipGroup:"common",optional:!0},{key:"flange_plate_output",label:"Flange Plate — Output",geomAttr:"flange_plate_output",color:"#90EE90",resolvedColor:"#90EE90",material:"AL_6061",module:"output",link:"output",explodeLayer:6.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"flange_plate_output",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"flange_plate_motor_input",label:"Flange Plate — Motor Input",geomAttr:"flange_plate_motor_input",color:"#F7F706",resolvedColor:"#F7F706",material:"AL_6061",module:"input",link:"input",explodeLayer:-6.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"flange_plate_motor_input",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"end_plate_output",label:"End Plate — Output",geomAttr:"end_plate_output",color:null,resolvedColor:"#C9CED3",material:"AL_6061",module:"output",link:"base",explodeLayer:5.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"end_plate_output",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"end_plate_input",label:"End Plate — Input",geomAttr:"end_plate_input",color:null,resolvedColor:"#C9CED3",material:"AL_6061",module:"input",link:"base",explodeLayer:-5.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"end_plate_input",activeInPinFig:null,clipGroup:"common",optional:!1}],cd=Object.fromEntries(Si.map(n=>[n.key,n])),xi={key:"plates",label:"Cycloid Disc Plate",geomAttr:"cycloid_solids",color:null,resolvedColor:"#AEB4BA",material:"STEEL_52100",module:"reduction",link:"disc",explodeLayer:-1,matesWith:[],opacity:1,smoothShading:!0,exportName:null,activeInPinFig:null,clipGroup:"common",optional:!1},wi="plates",ku=["#FF0000","#0000FF","#00FF00","#FFFF00","#FF00FF","#00FFFF","#FFA500","#800080","#A52A2A","#7FFF00"];function Mo(n){return ku[n%ku.length]}function xn(n){return n===wi?xi:cd[n]}function zu(n){return xn(n)?.explodeLayer??0}function Ks(n,e){return n.activeInPinFig===null||n.activeInPinFig.includes(e)}function Jl(n){const e=Si.filter(t=>t.module===n);return n===xi.module&&e.push(xi),e}const ib=["housing","housing_with_pins","housing_lobed","housing_pins"],sb=new Set(["flange_plate_output","out_pin_spacers","output_bearing_outer_ring","output_flange","output_pin_bearing_balls","output_pin_bearing_inner_ring","output_pin_bearing_outer_ring"]),rb=new Set(["housing_bolts","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","ring_pin_bearing_outer_ring","ring_pin_spacers"]),ob=new Set(["end_plate_input","end_plate_output","wide_bearing_bottom_outer_ring","wide_bearing_top_outer_ring"]),ab=new Set(["flange_plate_input","input_bearing_outer_ring","wide_bearing_bottom_inner_ring","wide_bearing_top_inner_ring"]),lb=new Set(["bearing_balls","bearing_inner_ring","bearing_outer_ring","eccentric_sleeves","flange_plate_motor_input","input_bearing_inner_ring","offset_drive1","offset_drive2","output_bearing_inner_ring"]),cb=new Set(["input_bearing_balls","output_bearing_balls","wide_bearing_bottom_balls","wide_bearing_top_balls"]),ub=.05,hb=ub/2,Eo=Math.max(8,Math.ceil(2*Math.PI/hb));function ot(n,e=Eo){const t=[],i=2*Math.PI/e;for(let s=0;s<e;s+=1){const r=s*i;t.push({x:n*Math.cos(r),y:n*Math.sin(r)})}return t}function ud(n){let e=0;for(let t=0;t<n.length;t+=1){const i=n[t],s=n[(t+1)%n.length];e+=i.x*s.y-s.x*i.y}return e/2}function db(n){return ud(n)>0}function pb(n,e){return db(n)===e?[...n]:[...n].reverse()}function Xt(n,e,t){return n.map(i=>({x:i.x+e,y:i.y+t}))}const ba=1e-9,va=1e-6,ji=1e-6,Cs=1e-6,Ma=1e-9,kr=1e-12;function Hu(n,e,t){const i=2*Math.PI/Eo,s=Math.max(1,Math.ceil(Math.abs(t)/i)),r=[];for(let o=0;o<=s;o+=1){const a=(e+t*o/s)%(2*Math.PI);r.push({x:n.x+n.radius*Math.cos(a),y:n.y+n.radius*Math.sin(a)})}return r}function fb(n,e){let t=(n-e)%(2*Math.PI);return t<0&&(t+=2*Math.PI),t}function mb(n){const e=[];for(const t of n){const i=e[e.length-1];if(i!==void 0){const s=t.x-i.x,r=t.y-i.y;if(s*s+r*r<=kr*kr)continue}e.push(t)}for(;e.length>1;){const t=e[0],i=e[e.length-1],s=t.x-i.x,r=t.y-i.y;if(s*s+r*r<=kr*kr)e.pop();else break}return e}function Ea(n,e){const t=[];for(const h of n){if(!(h.radius>0))return null;t.some(p=>Math.abs(p.x-h.x)<=Cs&&Math.abs(p.y-h.y)<=Cs&&Math.abs(p.radius-h.radius)<=Cs)||t.push(h)}const i=new Map,s=(h,d)=>{const p=`${Math.round(h/Cs)}:${Math.round(d/Cs)}`,g=i.get(p);if(g!==void 0)return g;const _=i.size;return i.set(p,_),_},r=t.map(()=>[]);for(let h=0;h<t.length;h+=1)for(let d=h+1;d<t.length;d+=1){const p=t[h],g=t[d],_=g.x-p.x,m=g.y-p.y,f=Math.hypot(_,m);if(f<ba)continue;const y=p.radius+g.radius,v=Math.abs(p.radius-g.radius);if(f>y+ba||f<v-ba)continue;if(y-f<=va||f-v<=va){const E=g.radius<=p.radius||y-f<=va?1:-1,C=p.x+E*(p.radius/f)*_,U=p.y+E*(p.radius/f)*m,H=s(C,U);r[h].push({angle:Math.atan2(U-p.y,C-p.x),node:H}),r[d].push({angle:Math.atan2(U-g.y,C-g.x),node:H});continue}const x=(f*f+p.radius*p.radius-g.radius*g.radius)/(2*f),T=Math.sqrt(Math.max(0,p.radius*p.radius-x*x)),M=p.x+x/f*_,R=p.y+x/f*m,P=-m/f*T,S=_/f*T;for(const E of[1,-1]){const C=M+E*P,U=R+E*S,H=s(C,U);r[h].push({angle:Math.atan2(U-p.y,C-p.x),node:H}),r[d].push({angle:Math.atan2(U-g.y,C-g.x),node:H})}}const o=[],a=[];for(let h=0;h<t.length;h+=1){const d=t[h],p=[...r[h]].sort((m,f)=>m.angle-f.angle),g=[];for(const m of p){const f=g[g.length-1];f!==void 0&&(f.node===m.node||Math.abs(f.angle-m.angle)<=Ma)||g.push(m)}if(g.length===0){const m=d.x+d.radius,f=d.y,y=e(m-ji,f),v=e(m+ji,f);if(y===v)continue;const x=Hu(d,0,2*Math.PI);a.push({points:y?x:[...x].reverse(),ccw:y});continue}const _=(m,f,y,v)=>{const x=Hu(d,y,v),T=x[0],M=x[1],R=x.length-1,P=x[R],S=x[R-1];let E=Math.atan2(M.y-T.y,M.x-T.x);M.x===T.x&&M.y===T.y&&(E=y+(v>0?Math.PI/2:-Math.PI/2));let C=Math.atan2(P.y-S.y,P.x-S.x);P.x===S.x&&P.y===S.y&&(C=y+v+(v>0?Math.PI/2:-Math.PI/2)),o.push({circle:h,startNode:m,endNode:f,points:x,leaveAngle:E,arriveAngle:C})};for(let m=0;m<g.length;m+=1){const f=g[m],y=g[(m+1)%g.length];let v=y.angle-f.angle;m===g.length-1&&(v+=2*Math.PI);const x=f.angle+v/2,T=Math.cos(x),M=Math.sin(x),R=d.x+d.radius*T,P=d.y+d.radius*M,S=e(R-ji*T,P-ji*M),E=e(R+ji*T,P+ji*M);S!==E&&(S?_(f.node,y.node,f.angle,v):_(y.node,f.node,f.angle+v,-v))}}const c=o.map(h=>({arc:h,used:!1})),l=new Map;for(const h of c){const d=l.get(h.arc.startNode);d!==void 0?d.push(h):l.set(h.arc.startNode,[h])}const u=[];for(const h of c){if(h.used)continue;const d=[],p=h.arc.startNode;let g=h,_=0;for(;;){g.used=!0;for(const T of g.arc.points)d.push(T);if(g.arc.endNode===p)break;const f=(l.get(g.arc.endNode)??[]).filter(T=>!T.used);if(f.length===0)return null;const y=g.arc.arriveAngle+Math.PI;let v=null,x=1/0;for(const T of f){const M=fb(y,T.arc.leaveAngle),R=v!==null&&T.arc.circle===g.arc.circle&&Math.abs(M-x)<=Ma;(v===null||M<x-Ma||R)&&(v=T,x=M)}if(g=v,_+=1,_>c.length)return null}const m=mb(d);u.push({points:m,ccw:ud(m)>0})}for(const h of a)u.push(h);return u}function dn(n,e){const t=[],i=[],s=[];let r=n;for(const o of e){const a=Bt(o.contour,!0),c=(o.holes??[]).map(h=>Bt(h,!1)),l=r,u=r+o.thickness;r=u;for(const h of[a,...c])qs(t,i,s,h,l,u);yi(t,i,s,a,c,u,1),yi(t,i,s,a,c,l,-1)}return{positions:Float32Array.from(t),normals:Float32Array.from(i),indices:Uint32Array.from(s),vertexCount:t.length/3,triangleCount:s.length/3}}function hd(n,e){const t=[],i=[],s=[],r=[n];for(const u of e)r.push(r[r.length-1]+u.thickness);const o=[];for(const u of["outer","inner"]){const h=u==="inner";let d=null,p=n,g=n;for(let _=0;_<e.length;_+=1){const m=e[_][u];if(h&&m<=0){d=null;continue}d!==null&&m===d||(d!==null&&o.push({radius:d,zBottom:p,zTop:g,hole:h}),d=m,p=r[_]),g=r[_+1]}d!==null&&o.push({radius:d,zBottom:p,zTop:g,hole:h})}for(const u of o)qs(t,i,s,Bt(ot(u.radius),!u.hole),u.zBottom,u.zTop);const a=(u,h,d,p)=>{if(u<=0||u<=h)return;const g=Bt(ot(u),!0),_=h>0?[Bt(ot(h),!1)]:[];yi(t,i,s,g,_,d,p)},c=e[0];a(c.outer,c.inner,r[0],-1);const l=e[e.length-1];a(l.outer,l.inner,r[r.length-1],1);for(let u=0;u+1<e.length;u+=1){const h=e[u],d=e[u+1],p=r[u+1],g=Array.from(new Set([h.inner,h.outer,d.inner,d.outer])).sort((_,m)=>_-m);for(let _=0;_+1<g.length;_+=1){const m=g[_],f=g[_+1];if(f<=m)continue;const y=(m+f)/2,v=y>=h.inner&&y<=h.outer,x=y>=d.inner&&y<=d.outer;v!==x&&a(f,m,p,x?-1:1)}}return{positions:Float32Array.from(t),normals:Float32Array.from(i),indices:Uint32Array.from(s),vertexCount:t.length/3,triangleCount:s.length/3}}function Ai(n,e,t,i=0){const s=[];for(let r=0;r<n;r+=1){const o=2*r*Math.PI/n+i;s.push({x:e*Math.cos(o),y:e*Math.sin(o),radius:t})}return s}const wt=1e-9;function dd(n,e){return Math.abs(n.x-e.x)<=wt&&Math.abs(n.y-e.y)<=wt&&Math.abs(n.radius-e.radius)<=wt}function gb(n,e){if(dd(n,e))return"same";const t=Math.hypot(n.x-e.x,n.y-e.y);return t>n.radius+e.radius+wt?"none":t+n.radius<=e.radius-wt?"bContainsA":t+e.radius<=n.radius-wt?"aContainsB":"partial"}function pd(n){if(n.outer<=0)return!1;for(const e of n.holes)if(e.radius<=0||Math.hypot(e.x,e.y)+e.radius>n.outer-wt)return!1;for(let e=0;e<n.holes.length;e+=1)for(let t=e+1;t<n.holes.length;t+=1){const i=n.holes[e],s=n.holes[t];if(Math.hypot(i.x-s.x,i.y-s.y)<=i.radius+s.radius+wt)return!1}return!0}function oo(n,e,t){if(Math.hypot(n.x,n.y)+n.radius>e-wt)return null;const i=[];for(const s of t){const r=gb(n,s);if(r==="partial")return null;if(r==="same"||r==="bContainsA")return{contained:[],empty:!0};r==="aContainsB"&&i.push(s)}return{contained:i,empty:!1}}function _b(n){for(const e of n)if(!pd(e))return!1;for(let e=0;e+1<n.length;e+=1){const t=n[e],i=n[e+1];if(Math.abs(t.outer-i.outer)>wt){const s=Math.min(t.outer,i.outer),r=Math.max(t.outer,i.outer);for(const o of[...t.holes,...i.holes]){const a=Math.hypot(o.x,o.y);if(a+o.radius>s+wt&&a-o.radius<r-wt)return!1}}for(const s of i.holes)if(oo(s,t.outer,t.holes)===null)return!1;for(const s of t.holes)if(oo(s,i.outer,i.holes)===null)return!1}return!0}function ao(n,e){let t=!1;for(let i=0,s=e.length-1;i<e.length;s=i,i+=1){const r=e[i],o=e[s];r.y>n.y!=o.y>n.y&&n.x<(o.x-r.x)*(n.y-r.y)/(o.y-r.y)+r.x&&(t=!t)}return t}function sr(n,e){const t=e.filter(l=>l.thickness>1e-12);if(t.length===0)return null;if(!_b(t))return xb(n,t);for(const l of t)if(!pd(l))return null;const i=[],s=[],r=[],o=[n];for(const l of t)o.push(o[o.length-1]+l.thickness);{let l=null,u=n,h=n;const d=()=>{l!==null&&qs(i,s,r,Bt(ot(l),!0),u,h)};for(let p=0;p<t.length;p+=1){const g=t[p].outer;l!==null&&Math.abs(g-l)<=wt||(d(),l=g,u=o[p]),h=o[p+1]}d()}{const l=h=>{qs(i,s,r,Bt(Xt(ot(h.hole.radius),h.hole.x,h.hole.y),!1),h.zStart,h.zEnd)};let u=[];for(let h=0;h<t.length;h+=1){const d=t[h],p=[];for(const g of d.holes){const _=u.find(m=>dd(m.hole,g));_?(_.zEnd=o[h+1],p.push(_)):p.push({hole:g,zStart:o[h],zEnd:o[h+1]})}for(const g of u)p.includes(g)||l(g);u=p}for(const h of u)l(h)}const a=(l,u,h)=>{const d=Bt(ot(l.outer),!0),p=l.holes.map(g=>Bt(Xt(ot(g.radius),g.x,g.y),!1));yi(i,s,r,d,p,u,h)};a(t[0],o[0],-1),a(t[t.length-1],o[o.length-1],1);const c=(l,u,h,d)=>{const p=Bt(Xt(ot(l.radius),l.x,l.y),!0),g=u.map(_=>Bt(Xt(ot(_.radius),_.x,_.y),!1));yi(i,s,r,p,g,h,d)};for(let l=0;l+1<t.length;l+=1){const u=t[l],h=t[l+1],d=o[l+1];if(Math.abs(u.outer-h.outer)>wt){const p=Math.min(u.outer,h.outer),g=Math.max(u.outer,h.outer);for(const m of[...u.holes,...h.holes]){const f=Math.hypot(m.x,m.y);if(f+m.radius>p+wt&&f-m.radius<g-wt)return null}const _=u.outer>h.outer?1:-1;yi(i,s,r,Bt(ot(g),!0),[Bt(ot(p),!1)],d,_)}for(const p of h.holes){const g=oo(p,u.outer,u.holes);if(g===null)return null;g.empty||c(p,g.contained,d,1)}for(const p of u.holes){const g=oo(p,h.outer,h.holes);if(g===null)return null;g.empty||c(p,g.contained,d,-1)}}return{positions:Float32Array.from(i),normals:Float32Array.from(s),indices:Uint32Array.from(r),vertexCount:i.length/3,triangleCount:r.length/3}}function xb(n,e){for(const d of e){if(d.outer<=0)return null;for(const p of d.holes)if(p.radius<=0)return null}const t=[],i=(d,p,g)=>{t.some(m=>Math.abs(m.x-d)<=wt&&Math.abs(m.y-p)<=wt&&Math.abs(m.radius-g)<=wt)||t.push({x:d,y:p,radius:g})};for(const d of e){i(0,0,d.outer);for(const p of d.holes)i(p.x,p.y,p.radius)}const s=e.map(d=>(p,g)=>{if(Math.hypot(p,g)>d.outer)return!1;for(const _ of d.holes)if(Math.hypot(p-_.x,g-_.y)<=_.radius)return!1;return!0}),r=[];for(const d of s){const p=Ea(t,d);if(p===null)return null;r.push(p)}const o=[n];for(const d of e)o.push(o[o.length-1]+d.thickness);const a=[],c=[],l=[];let u=!1;const h=(d,p,g)=>{const _=d.filter(f=>f.ccw),m=d.filter(f=>!f.ccw);for(const f of _){const y=Bt(f.points,!0),v=m.filter(x=>yb(x.points,f.points)).map(x=>Bt(x.points,!1));yi(a,c,l,y,v,p,g),u=!0}};for(let d=0;d<e.length;d+=1)for(const p of r[d])qs(a,c,l,Bt(p.points,p.ccw),o[d],o[d+1]),u=!0;h(r[0],o[0],-1),h(r[r.length-1],o[o.length-1],1);for(let d=1;d<e.length;d+=1){const p=s[d-1],g=s[d],_=o[d],m=Ea(t,(y,v)=>p(y,v)&&!g(y,v));if(m===null)return null;h(m,_,1);const f=Ea(t,(y,v)=>g(y,v)&&!p(y,v));if(f===null)return null;h(f,_,-1)}return u?{positions:Float32Array.from(a),normals:Float32Array.from(c),indices:Uint32Array.from(l),vertexCount:a.length/3,triangleCount:l.length/3}:null}function yb(n,e){const t=[0,Math.floor(n.length/3),Math.floor(2*n.length/3)];let i=0;for(const s of t)ao(n[s],e)&&(i+=1);return i*2>t.length}function Dt(n){let e=0,t=0;for(const c of n)e+=c.vertexCount,t+=c.indices.length;const i=new Float32Array(e*3),s=new Float32Array(e*3),r=new Uint32Array(t);let o=0,a=0;for(const c of n){i.set(c.positions,o*3),s.set(c.normals,o*3);for(let l=0;l<c.indices.length;l+=1)r[a+l]=c.indices[l]+o;o+=c.vertexCount,a+=c.indices.length}return{positions:i,normals:s,indices:r,vertexCount:e,triangleCount:t/3}}function bb(n){const{positions:e}=n;let t=1/0,i=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0;for(let c=0;c<e.length;c+=3){const l=e[c],u=e[c+1],h=e[c+2];l<t&&(t=l),u<i&&(i=u),h<s&&(s=h),l>r&&(r=l),u>o&&(o=u),h>a&&(a=h)}return{min:[t,i,s],max:[r,o,a]}}function Bt(n,e){const t=[];for(const i of n){const s=t[t.length-1];s!==void 0&&s.x===i.x&&s.y===i.y||t.push({x:i.x,y:i.y})}for(;t.length>1;){const i=t[0],s=t[t.length-1];if(i.x===s.x&&i.y===s.y)t.pop();else break}return pb(t,e)}function qs(n,e,t,i,s,r){const o=i.length;if(o<3)return;const a=n.length/3,c=[],l=[],u=[];for(let h=0;h<o;h+=1){const d=i[h],p=i[(h+1)%o],g=p.x-d.x,_=p.y-d.y,m=Math.hypot(g,_);u.push(m),m>0?(c.push(_/m),l.push(-g/m)):(c.push(0),l.push(0))}for(let h=0;h<o;h+=1){const d=(h-1+o)%o,p=u[d],g=u[h];let _=c[d]*p+c[h]*g,m=l[d]*p+l[h]*g;const f=Math.hypot(_,m);f>0?(_/=f,m/=f):(_=c[h],m=l[h]);const y=i[h];n.push(y.x,y.y,s,y.x,y.y,r),e.push(_,m,0,_,m,0)}for(let h=0;h<o;h+=1){const d=(h+1)%o,p=a+h*2,g=a+h*2+1,_=a+d*2,m=a+d*2+1;t.push(p,_,m,p,m,g)}}function yi(n,e,t,i,s,r,o){if(i.length<3)return;const a=i.map(d=>new ke(d.x,d.y)),c=s.map(d=>d.map(p=>new ke(p.x,p.y))),l=Xl.triangulateShape(a,c),u=n.length/3,h=[];for(const d of a)h.push(d);for(const d of c)for(const p of d)h.push(p);for(const d of h)n.push(d.x,d.y,r),e.push(0,0,o);for(const d of l){let p=d[0],g=d[1],_=d[2];const m=h[p],f=h[g],y=h[_];if(((f.x-m.x)*(y.y-m.y)-(f.y-m.y)*(y.x-m.x))*o<0){const x=g;g=_,_=x}t.push(u+p,u+g,u+_)}}function ue(n,e,t){const i=n[e];if(i==null)return t;const s=typeof i=="number"?i:Number(i);return Number.isFinite(s)?s:t}function ve(n,e){const t=n[e];if(t==null)return null;const i=typeof t=="number"?t:Number(t);return!Number.isFinite(i)||i===0?null:i}function pn(n){return Math.max(0,ue(n,"print_clearance",0))}function ys(n){return n==null?!1:typeof n=="boolean"?n:typeof n=="number"?n!==0:n.length>0}function Nt(n){const e=Math.max(1,Math.trunc(ue(n,"num_plates",1))),t=ue(n,"plate_thickness",5),i=ue(n,"spacer_ring",1),s=e*t+(e-1)*i,r=i;return{numPlates:e,plateThickness:t,spacerRing:i,totalStackHeight:s,endGap:r,inputZ0:-s/2-r,outputZ0:s/2+r}}function fd(n,e){return e*(n.plateThickness+n.spacerRing)-n.totalStackHeight/2}function md(n,e){return n*(2*Math.PI/e)}function vb(n){const e=ve(n,"offset_drive_high01")??5,t=ve(n,"offset_drive_high02")??4,i=ve(n,"fpmi_thickness")??5,{inputZ0:s,outputZ0:r}=Nt(n);return{zEnd:r+e+t,zStart:s-e-t-i}}function gd(n){const e=ue(n,"plate_thickness",5),t=ve(n,"input_hight_bearing")??Math.max(6,e),i=Math.max(5,e),s=2,r=Nt(n).inputZ0-t,o=r-i;return{zBearing:r,tBearing:t,zAdapter:o,tAdapter:i,tSeal:s}}function rr(n){const e=ue(n,"Rd",20),t=ue(n,"p",5),i=ue(n,"plate_thickness",5),s=ue(n,"Rm",2.5)+ue(n,"e",2)+3,r=e+t+2,o=ve(n,"radius_two")??e+t-1,a=ve(n,"flange_high01")??Math.max(5,i),c=ve(n,"flange_high02")??Math.max(5,i),l=ve(n,"radius_one")??(ve(n,"sleeve_outer")??s)+1;return{bottomOuterRadius:r,topOuterRadius:o,bottomHeight:a,topHeight:c,boreRadius:l,thickness:a+c}}function Ql(n){const e=ve(n,"wide_hight")??5;return Nt(n).outputZ0+rr(n).bottomHeight+e}function Mb(n){const e=ue(n,"Rd",20),t=ue(n,"p",5),i=ue(n,"Rm",2.5),s=ue(n,"plate_thickness",5),r=ve(n,"flange_high01")??Math.max(5,s),o=ve(n,"flange_high02")??Math.max(5,s),a=i+ue(n,"e",2)+3,c=ve(n,"radius_one")??Math.max((ve(n,"sleeve_outer")??a)+2,i+10+1);return{innerOuterRadius:e+t+2,outerOuterRadius:ve(n,"radius_two")??e+t-1,innerHeight:r,outerHeight:o,boreRadius:c,pinCount:Math.max(0,Math.trunc(ue(n,"n",6))),pinBc:e,pinRadius:ve(n,"output_pins")??t,zStart:Nt(n).inputZ0-r-o,thickness:r+o}}function ec(n){const e=ue(n,"Rd",20),t=ue(n,"p",5),i=ue(n,"outer_housing_radius",54),s=Math.max(i*.62,e+t+3),r=Math.max(6,i-s),o=Math.max(1,r*.1),a=(r-o)/2,c=s+a+o,l=(c+i)/2,u=Math.min(2.5,Math.max(1.5,(i-c)*.28)),h=Math.trunc(ve(n,"hole_count")??6),d=ve(n,"bolt_circle")??l,p=ve(n,"hole_radius")??u+.1;return{count:h,boltBc:d,holeRadius:p,screwRadius:p-.1}}function So(n,e,t){if(n<=e||t<=1e-6)return null;const i=n-e,s=(n+e)/2,r=Math.min(.53*i,.55*t);if(r<=1e-6)return null;const o=r/2,a=.52*r,c=.55*o,l=Math.floor(2*Math.PI*s/(1.8*r)),u=Math.max(3,Math.min(64,l));return u*1.8*r>2*Math.PI*s+1e-9?null:{outerRadius:n,innerRadius:e,width:t,pitchRadius:s,ballRadius:o,grooveRadius:a,outerShoulder:s+c,innerShoulder:s-c,ballCount:u}}function tc(n){const e=ue(n,"Rm",2.5),t=ue(n,"e",2),i=ve(n,"sleeve_outer")??e+t+3,s=ve(n,"sleeve_inner")??e+3,r=ve(n,"sleeve_hight")??5;return So(i,s,r)}function nc(n,e){const t=Nt(n),i=ue(n,"e",2),s=[];for(let r=0;r<t.numPlates;r+=1){const o=md(r,t.numPlates),a=fd(t,r)+(t.plateThickness-e)/2;s.push({cx:i*Math.cos(o),cy:i*Math.sin(o),zStart:a,zMid:a+e/2,phase:o})}return s}function Eb(n,e,t){const i=Eo,s=2*Math.PI/i,r=[],o=[],a=[];for(const c of n){if(c.length<2)continue;const l=r.length/3;for(const u of c)for(let h=0;h<i;h+=1){const d=h*s,p=Math.cos(d),g=Math.sin(d);r.push(e+u.r*p,t+u.r*g,u.z),o.push(u.nr*p,u.nr*g,u.nz)}for(let u=0;u+1<c.length;u+=1)for(let h=0;h<i;h+=1){const d=(h+1)%i,p=l+u*i+h,g=l+u*i+d,_=l+(u+1)*i+h,m=l+(u+1)*i+d;a.push(p,_,m,p,m,g)}}return{positions:Float32Array.from(r),normals:Float32Array.from(o),indices:Uint32Array.from(a),vertexCount:r.length/3,triangleCount:a.length/3}}const Gu=24;function Sb(n){const e=Math.min(1,(n.outerShoulder-n.pitchRadius)/n.grooveRadius),t=Math.acos(e);return{phiMax:t,axialHalf:n.grooveRadius*Math.sin(t)}}function wb(n,e,t){const{pitchRadius:i,grooveRadius:s,outerShoulder:r,innerShoulder:o}=n,a=e+n.width/2,{phiMax:c,axialHalf:l}=Sb(n),u=[];for(let p=0;p<=Gu;p+=1){const g=-c+2*c*p/Gu,_=Math.cos(g),m=Math.sin(g);t?u.push({r:i+s*_,z:a+s*m,nr:-_,nz:-m}):u.push({r:i-s*_,z:a+s*m,nr:_,nz:-m})}if(t){const p=r,g=n.outerRadius;return[[{r:p,z:e+n.width,nr:0,nz:1},{r:g,z:e+n.width,nr:0,nz:1}],[{r:g,z:e+n.width,nr:1,nz:0},{r:g,z:e,nr:1,nz:0}],[{r:g,z:e,nr:0,nz:-1},{r:p,z:e,nr:0,nz:-1}],[{r:p,z:e,nr:-1,nz:0},{r:p,z:a-l,nr:-1,nz:0}],u,[{r:p,z:a+l,nr:-1,nz:0},{r:p,z:e+n.width,nr:-1,nz:0}]]}const h=o,d=n.innerRadius;return[[{r:d,z:e,nr:-1,nz:0},{r:d,z:e+n.width,nr:-1,nz:0}],[{r:d,z:e+n.width,nr:0,nz:1},{r:h,z:e+n.width,nr:0,nz:1}],[{r:h,z:e+n.width,nr:1,nz:0},{r:h,z:a+l,nr:1,nz:0}],u.slice().reverse(),[{r:h,z:a-l,nr:1,nz:0},{r:h,z:e,nr:1,nz:0}],[{r:h,z:e,nr:0,nz:-1},{r:d,z:e,nr:0,nz:-1}]]}function Ri(n,e,t,i=0,s=0){return Eb(wb(n,e,t),i,s)}function Tb(n){const e=tc(n);if(e===null)return null;const t=nc(n,e.width).map(i=>Ri(e,i.zStart,!0,i.cx,i.cy));return Dt(t)}function Ab(n){const e=tc(n);if(e===null)return null;const t=nc(n,e.width).map(i=>Ri(e,i.zStart,!1,i.cx,i.cy));return Dt(t)}const bn=96,Os=48;function Rb(){const n=bn/(2*Math.PI)*Math.sin(2*Math.PI/bn);let e=0,t=0,i=1;for(let s=1;s<=Os;s+=1){const r=s*Math.PI/Os,o=Math.sin(r),a=Math.cos(r);e+=(i-a)*(t*t+t*o+o*o),t=o,i=a}return n*(e*Math.PI)/3}const Cb=Math.cbrt(4*Math.PI/(3*Rb()));function Pb(n,e,t,i){const s=n*Cb,r=[],o=[],a=[],c=2*Math.PI/bn,l=p=>{const g=Math.sin(p),_=Math.cos(p),m=r.length/3;for(let f=0;f<bn;f+=1){const y=f*c,v=Math.cos(y),x=Math.sin(y);r.push(e+s*g*v,t+s*g*x,i+s*_),o.push(g*v,g*x,_)}return m},u=r.length/3;r.push(e,t,i+s),o.push(0,0,1);let h=l(Math.PI/Os);for(let p=0;p<bn;p+=1){const g=(p+1)%bn;a.push(u,h+p,h+g)}for(let p=1;p+1<Os;p+=1){const g=l((p+1)*Math.PI/Os);for(let _=0;_<bn;_+=1){const m=(_+1)%bn,f=h+_,y=h+m,v=g+_,x=g+m;a.push(f,v,x,f,x,y)}h=g}const d=r.length/3;r.push(e,t,i-s),o.push(0,0,-1);for(let p=0;p<bn;p+=1){const g=(p+1)%bn;a.push(h+p,d,h+g)}return{positions:Float32Array.from(r),normals:Float32Array.from(o),indices:Uint32Array.from(a),vertexCount:r.length/3,triangleCount:a.length/3}}function wo(n,e,t=0,i=0,s=0){const r=e+n.width/2,o=[];for(let a=0;a<n.ballCount;a+=1){const c=t+2*Math.PI*a/n.ballCount;o.push(Pb(n.ballRadius,i+n.pitchRadius*Math.cos(c),s+n.pitchRadius*Math.sin(c),r))}return Dt(o)}function Lb(n){const e=tc(n);if(e===null)return null;const t=nc(n,e.width).map(i=>wo(e,i.zStart,i.phase,i.cx,i.cy));return Dt(t)}function To(n){const e=ue(n,"Rm",2.5),t=ve(n,"radius_one")??e+10,i=ve(n,"input_inner_bearing")??e,{zBearing:s,tBearing:r}=gd(n),o=So(t,i,r);return o===null?null:{dims:o,zStart:s}}function Ao(n){const e=ue(n,"Rm",2.5),t=rr(n).boreRadius,i=ve(n,"input_inner_bearing")??e,{tBearing:s}=gd(n),r=So(t,i,s);return r===null?null:{dims:r,zStart:Nt(n).outputZ0}}function Ib(n){const e=To(n);return e===null?null:Ri(e.dims,e.zStart,!0)}function Db(n){const e=To(n);return e===null?null:wo(e.dims,e.zStart)}function Nb(n){const e=To(n);return e===null?null:Ri(e.dims,e.zStart,!1)}function Fb(n){const e=Ao(n);return e===null?null:Ri(e.dims,e.zStart,!0)}function Ub(n){const e=Ao(n);return e===null?null:wo(e.dims,e.zStart)}function Ob(n){const e=Ao(n);return e===null?null:Ri(e.dims,e.zStart,!1)}function lo(n,e){const t=ue(n,"Rd",20),i=ue(n,"p",5),s=ve(n,"wide_or")??30,r=ve(n,"wide_hight")??5,o=Math.min(ve(n,"radius_two")??t+i-1,s-1),a=So(s,o,r);if(a===null)return null;const c=Nt(n).outputZ0+rr(n).bottomHeight;return{dims:a,zStart:e?c:-(c+a.width)}}function Ro(n,e,t){const i=lo(n,e);return i===null?null:Ri(i.dims,i.zStart,t)}function _d(n,e){const t=lo(n,e);return t===null?null:wo(t.dims,t.zStart)}function Bb(n){return Ro(n,!0,!0)}function kb(n){return _d(n,!0)}function zb(n){return Ro(n,!0,!1)}function Hb(n){return Ro(n,!1,!0)}function Gb(n){return _d(n,!1)}function Vb(n){return Ro(n,!1,!1)}function xd(n,e,t){if(n<=e||t<=1e-6)return null;const i=Math.min(Math.max(.08*n,.4),.8),s=Math.min(Math.max(.1*e,.3),.8),r=n-i,o=e+s;if(r<=o)return null;const a=(r-o)/2*.98;if(a<=1e-6)return null;const c=(r+o)/2,l=Math.min(Math.max(.08*t,.25),.6),u=t-2*l;if(u<=1e-6)return null;const h=Math.floor(2*Math.PI*c/(1.4*2*a)),d=Math.max(6,Math.min(64,h));return d*1.4*2*a>2*Math.PI*c+1e-9?null:{outerRadius:n,innerRadius:e,width:t,pitchRadius:c,needleRadius:a,needleLength:u,needleCount:d,cupInnerRadius:r,innerRaceOuterRadius:o}}function yd(n){const e=n.cupInnerRadius+n.innerRaceOuterRadius;return e>1e-9?n.cupInnerRadius/e:0}function bs(n,e,t,i=0,s=0){const r=t?n.outerRadius:n.innerRaceOuterRadius,o=t?n.cupInnerRadius:n.innerRadius;return dn(e,[{contour:Xt(ot(r),i,s),holes:[Xt(ot(o),i,s)],thickness:n.width}])}function Co(n,e,t=0,i=0,s=0){const o=e+n.width/2-n.needleLength/2,a=[];for(let c=0;c<n.needleCount;c+=1){const l=t+2*Math.PI*c/n.needleCount,u=i+n.pitchRadius*Math.cos(l),h=s+n.pitchRadius*Math.sin(l);a.push(dn(o,[{contour:Xt(ot(n.needleRadius),u,h),thickness:n.needleLength}]))}return Dt(a)}const Wb=0,Vu=2;function ic(n){const e=n.totalStackHeight/2,t=n.plateThickness,i=n.spacerRing,s=Math.max(.1,i-.2),r=[{kind:"spacer",zStart:-e-s,zEnd:-e}];for(let o=0;o<n.numPlates;o+=1){const a=o*(t+i)-e;r.push({kind:"bearing",zStart:a,zEnd:a+t}),o<n.numPlates-1&&r.push({kind:"spacer",zStart:a+t,zEnd:a+t+i})}return r.push({kind:"spacer",zStart:e,zEnd:e+s}),r}function bd(n,e){const t={spacers:null,bearings:null},i=Math.trunc(e.count);if(i<=0||e.pinRadius<=0)return t;const s=e.pinRadius+Wb+pn(n);let r=s+Vu;e.spacerOuterRadius&&(r=e.spacerOuterRadius),r<=s&&(r=s+Vu);const o=Math.max(e.bearingRadius,s),a=e.includeBearings!==!1;if(a&&o<=s)return t;const c=ic(Nt(n)),l=[],u=[];for(let h=0;h<i;h+=1){const d=2*h*Math.PI/i,p=e.pitchRadius*Math.cos(d),g=e.pitchRadius*Math.sin(d);for(const _ of c){if(_.kind==="bearing"&&!a)continue;let m=_.zEnd-_.zStart;if(_.kind==="bearing"&&e.bearingHeight!==null&&(m=Math.min(e.bearingHeight,m)),m<=1e-6)continue;const f=_.kind==="bearing"?o:r,y=dn(_.zStart,[{contour:Xt(ot(f),p,g),holes:[Xt(ot(s),p,g)],thickness:m}]);(_.kind==="bearing"?u:l).push(y)}}return{spacers:l.length>0?Dt(l):null,bearings:u.length>0?Dt(u):null}}function Xb(n){const e=ue(n,"d",10)/2;return bd(n,{count:ue(n,"N",10),pitchRadius:ue(n,"D",80)/2,bearingRadius:e,pinRadius:ve(n,"housing_pins")??e,bearingHeight:ve(n,"outerring_bearing_height"),spacerOuterRadius:e-.5,includeBearings:!1})}function $b(n){if(!ys(n.show_output_pins))return{spacers:null,bearings:null};const e=ue(n,"p",5);return bd(n,{count:ue(n,"n",6),pitchRadius:ue(n,"Rd",20),bearingRadius:e,pinRadius:ve(n,"output_pins")??e,bearingHeight:ve(n,"powerout_bearing_height"),spacerOuterRadius:null,includeBearings:!1})}function Yb(n){return Xb(n).spacers}function vs(n){const e=Nt(n),t=ue(n,"d",10)/2,i=ve(n,"housing_pins")??t,s=Math.max(t,i),r=ve(n,"outerring_bearing_height");let o=e.plateThickness;r&&(o=Math.min(r,o));const a=xd(s,i,o);if(a===null)return null;const c=Math.trunc(ue(n,"N",10)),l=ue(n,"D",80)/2;if(c<=0||l<=0)return null;const u=[];for(let h=0;h<c;h+=1){const d=2*h*Math.PI/c,p=l*Math.cos(d),g=l*Math.sin(d);for(const _ of ic(e))_.kind==="bearing"&&(Math.min(a.width,_.zEnd-_.zStart)<=1e-6||u.push({pinIndex:h,cx:p,cy:g,zStart:_.zStart}))}return u.length>0?{dims:a,placements:u,pinCount:c,pitchRadius:l,rollerRadius:t}:null}function jb(n){const e=vs(n);return e===null?null:Dt(e.placements.map(t=>bs(e.dims,t.zStart,!0,t.cx,t.cy)))}function Kb(n){const e=vs(n);return e===null?null:Dt(e.placements.map(t=>Co(e.dims,t.zStart,0,t.cx,t.cy)))}function qb(n){const e=vs(n);return e===null?null:e.placements.map(t=>bs(e.dims,t.zStart,!0))}function Zb(n){const e=vs(n);return e===null?null:e.placements.map(t=>Co(e.dims,t.zStart,0))}function Jb(n){const e=vs(n);return e===null?null:Dt(e.placements.map(t=>bs(e.dims,t.zStart,!1,t.cx,t.cy)))}function Qb(n){return $b(n).spacers}function Ms(n){if(!ys(n.show_output_pins))return null;const e=ue(n,"p",5),t=ve(n,"output_pins")??e,i=Math.max(e,t),s=Nt(n),r=ve(n,"powerout_bearing_height");let o=s.plateThickness;r&&(o=Math.min(r,o));const a=xd(i,t,o);if(a===null)return null;const c=Math.trunc(ue(n,"n",6)),l=ue(n,"Rd",20);if(c<=0||l<=0)return null;const u=[];for(let h=0;h<c;h+=1){const d=2*h*Math.PI/c,p=l*Math.cos(d),g=l*Math.sin(d);for(const _ of ic(s))_.kind==="bearing"&&(Math.min(a.width,_.zEnd-_.zStart)<=1e-6||u.push({pinIndex:h,cx:p,cy:g,zStart:_.zStart}))}return u.length>0?{dims:a,placements:u,pinCount:c,pitchRadius:l,outerRadius:i}:null}function ev(n){const e=Ms(n);return e===null?null:Dt(e.placements.map(t=>bs(e.dims,t.zStart,!0,t.cx,t.cy)))}function tv(n){const e=Ms(n);return e===null?null:Dt(e.placements.map(t=>Co(e.dims,t.zStart,0,t.cx,t.cy)))}function nv(n){const e=Ms(n);return e===null?null:Dt(e.placements.map(t=>bs(e.dims,t.zStart,!1,t.cx,t.cy)))}function iv(n){const e=Ms(n);return e===null?null:e.placements.map(t=>bs(e.dims,t.zStart,!0))}function sv(n){const e=Ms(n);return e===null?null:e.placements.map(t=>Co(e.dims,t.zStart,0))}const rv=33,ov=100,av="bearing_rollers",vd="ring_pin_bearing_outer_ring",sc="ring_pin_bearing_balls",Md="output_pin_bearing_outer_ring",rc="output_pin_bearing_balls",Ed=new Set([vd,sc]),Sd=new Set([Md,rc]),lv=new Set([...Ed,...Sd]),Ki={x:0,y:0,z:0,rotZ:0};function Tl(n){const e=/^plates\[(\d+)\]$/.exec(n);return e?Number(e[1]):null}function Al(n){const e=/^([^[]+)\[(\d+)\]$/.exec(n);return!e||!lv.has(e[1])?null:Number(e[2])}function wd(n){const e=n.indexOf("[");return e>0?n.slice(0,e):n}function Kn(n,e){const t=n[e];return typeof t=="number"?t:Number(It[e]??0)}function cv(n,e,t){return n*e+(n-1)*t}const vn=4096;function uv(n){const e=vs(n);if(e===null||e.pinCount<2)return null;const{pinCount:t,pitchRadius:i,dims:s,placements:r}=e,o=Kn(n,"e"),a=s.outerRadius,c=a*(t-1);if(!(c>1e-9)||!Number.isFinite(o))return null;const l=t*o,u=y=>(Math.hypot(i-l*Math.cos(y),l*Math.sin(y))-a)/c,h=2*Math.PI/vn,d=new Float64Array(vn+1);let p=u(0);for(let y=1;y<=vn;y+=1){const v=u(y*h);d[y]=d[y-1]+.5*(p+v)*h,p=v}const g=d[vn]/(2*Math.PI),_=new Float64Array(vn+1),m=new Float64Array(vn+1);for(let y=0;y<=vn;y+=1)_[y]=d[y]-y*h*g,m[y]=u(y*h)-g;m[vn]=m[0];const f=[];for(let y=0;y<t;y+=1){const v=2*Math.PI*y/t;f.push((t-1)*v%(2*Math.PI))}return{pinCount:t,pitchRadius:i,rollerRadius:a,cageRatio:yd(s),placements:r,u0:f,meanSlope:g,table:_,derivative:m}}function Wu(n,e){const t=2*Math.PI/vn;let i=e%(2*Math.PI);i<0&&(i+=2*Math.PI);const s=i/t,r=Math.min(vn-1,Math.floor(s)),o=s-r,a=o*o,c=a*o,l=2*c-3*a+1,u=c-2*a+o,h=-2*c+3*a,d=c-a,p=r+1;return l*n.table[r]+u*t*n.derivative[r]+h*n.table[p]+d*t*n.derivative[p]}function hv(n,e,t){const i=n.u0[e]??0;return t*n.meanSlope+Wu(n,i+t)-Wu(n,i)}function co(n){const e=n??It,t=Kn(e,"num_plates"),i=Kn(e,"plate_thickness"),s=Kn(e,"spacer_ring"),r=Math.max(2,Kn(e,"N")),o=-1/(r-1),a=1/r,c=new Map,l=(g,_,m,f,y,v)=>{if(_===null)return;const{pitchRadius:x,ballRadius:T}=_.dims;c.set(g,{innerContact:x-T,outerContact:x+T,pitchRadius:x,innerSpeedMode1:m,outerSpeedMode1:f,innerSpeedMode2:y,outerSpeedMode2:v})};l("input_bearing_balls",To(e),1,0,1,o),l("output_bearing_balls",Ao(e),1,0,1,o),l("wide_bearing_top_balls",lo(e,!0),0,a,o,0),l("wide_bearing_bottom_balls",lo(e,!1),0,a,o,0);const u=new Map,h=uv(e);h!==null&&(u.set(vd,h),u.set(sc,h));const d=new Map,p=Ms(e);if(p!==null&&p.outerRadius>1e-9){const{dims:g}=p,_={outputPinCount:p.pinCount,pitchRadius:p.pitchRadius,outerRadius:p.outerRadius,eccentricity:Kn(e,"e"),cageRatio:yd(g),placements:p.placements};d.set(Md,_),d.set(rc,_)}return{framesPerRevolution:Kn(e,"fm"),eccentricity:Kn(e,"e"),pinCount:r,plateCount:t,plateThickness:i,spacerRing:s,totalStackHeight:cv(t,i,s),explodeSpacing:ov,bearingCages:c,ringPinBearings:u,outputPinBearings:d}}function dv(n){const e=wd(n);return zu(e==="housing_pins"?"housing":e)}function jr(n,e,t){return e?e*n.explodeSpacing*dv(t):0}function uo(n,e,t){const i=wd(n);if(i===av)return Ki;const{framesPerRevolution:s,eccentricity:r,pinCount:o}=e,a=t.modeFig===0,c=s===0?0:2*Math.PI*t.frame/s,l=Tl(n);if(i===wi&&l!==null){const p=l*(2*Math.PI/Math.max(1,e.plateCount)),g=c+p,_=l*(e.plateThickness+e.spacerRing)-e.totalStackHeight/2+jr(e,t.explode,wi);return{x:r*Math.cos(g),y:r*Math.sin(g),z:_,rotZ:a?-p/(o-1):-g/(o-1)}}const u=jr(e,t.explode,i),h=a?3*Math.PI/(o-1)-Math.PI/3:-c/(o-1)+3*Math.PI/(o-1)-Math.PI/3;if(Ed.has(i)){const p=a?c/o:0,g=Al(n),_=e.ringPinBearings.get(i);if(g===null)return _?{x:0,y:0,z:u,rotZ:p}:Ki;const m=_?.placements[g];if(!_||!m)return Ki;const f=a?(_.pinCount-1)/_.pinCount:1,y=hv(_,m.pinIndex,f*c),v=i===sc?_.cageRatio*y:y,x=Math.cos(p),T=Math.sin(p);return{x:m.cx*x-m.cy*T,y:m.cx*T+m.cy*x,z:u,rotZ:p+v}}if(Sd.has(i)){const p=e.outputPinBearings.get(i);if(!p)return Ki;const g=Al(n);if(g===null)return{x:0,y:0,z:u,rotZ:h};const _=p.placements[g];if(!_)return Ki;const m=a?1:o/(o-1),f=-(p.eccentricity/p.outerRadius)*m*c,y=i===rc?p.cageRatio*f:f,v=Math.cos(h),x=Math.sin(h);return{x:_.cx*v-_.cy*x,y:_.cx*x+_.cy*v,z:u,rotZ:h+y}}if(cb.has(i)){const p=e.bearingCages.get(i);if(!p)return Ki;const g=a?p.innerSpeedMode1:p.innerSpeedMode2,_=a?p.outerSpeedMode1:p.outerSpeedMode2,m=c*(g*p.innerContact+_*p.outerContact)/(2*p.pitchRadius);return{x:0,y:0,z:u,rotZ:m}}if(i==="shaft")return{x:0,y:0,z:u,rotZ:c};if(lb.has(i))return{x:0,y:0,z:u,rotZ:c};const d=a?c/o:0;return ib.includes(i)?{x:0,y:0,z:jr(e,t.explode,"housing"),rotZ:d}:rb.has(i)||ob.has(i)?{x:0,y:0,z:u,rotZ:d}:i==="out_pins"?{x:0,y:0,z:u,rotZ:h}:sb.has(i)?{x:0,y:0,z:u,rotZ:h}:ab.has(i)?{x:0,y:0,z:u,rotZ:a?0:h}:{x:0,y:0,z:u,rotZ:0}}class pv{geometry;onFrameApplied;intervalMs;timer=null;state={modeFig:0,frame:0,explode:0,running:!1};constructor(e=co(),t={}){this.geometry=e,this.onFrameApplied=t.onFrameApplied,this.intervalMs=t.intervalMs??rv}get currentGeometry(){return this.geometry}setGeometry(e){this.geometry=e}setModeFig(e){this.state.modeFig=Math.trunc(e)%2,this.applyTo(null)}setFrame(e){this.state.frame=e,this.applyTo(null)}setExplode(e){this.state.explode=e,this.applyTo(null)}play(){this.state.running=!0,this.timer===null&&(this.timer=setInterval(()=>{this.state.frame+=1,this.applyTo(this.targets)},this.intervalMs))}pause(){this.state.running=!1,this.stopTimer()}stop(){this.state.running=!1,this.stopTimer(),this.state.frame=0,this.applyTo(this.targets)}step(e){this.state.frame+=e,this.applyTo(this.targets)}stopTimer(){this.timer!==null&&(clearInterval(this.timer),this.timer=null)}targets=null;bind(e){this.targets=e,this.applyTo(e)}applyTo(e){const t=e??this.targets;if(t){const{modeFig:i,frame:s,explode:r}=this.state;for(const[o,a]of t){const c=uo(o,this.geometry,{modeFig:i,frame:s,explode:r});a.position.set(c.x,c.y,c.z),a.rotation.z=c.rotZ}}this.onFrameApplied?.()}dispose(){this.stopTimer(),this.targets=null}}const Td=.2,Ad=2.5,fv=od.brightness??1,Rl=0,Rd=1,mv=.3,gv=new Set(["housing","housing_with_pins","housing_lobed","housing_pins"]),_v=.45,xv=30;function Cd(n,e=_v){if(!n.startsWith("#"))return n;const t=n.slice(1);return`#${[0,2,4].map(r=>parseInt(t.slice(r,r+2),16)).map(r=>Math.max(0,Math.min(255,Math.round(r*e)))).map(r=>r.toString(16).padStart(2,"0").toUpperCase()).join("")}`}function Dn(n){const e=n.indexOf("[");return e>0?n.slice(0,e):n}class yv{scene;assembly=null;edgeGroup=new _i;edgeGroupBuilt=!1;edgeObjects=new Map;mainActorsVisible=!0;state={brightness:fv,explode:od.explode??0,showEdges:!1,xray:!1,pinFig:0,partVisible:{},moduleVisible:Object.fromEntries(fs.map(e=>[e.key,!0]))};kinematics;constructor(e){this.scene=e,this.scene.setShadowBoundsSource(()=>this.visibleBox()),this.kinematics=new pv(co(),{onFrameApplied:()=>{this.syncEdgeTransforms(),this.scene.configureShadowLight()}}),this.kinematics.setExplode(this.state.explode),this.edgeGroup.name="edges",this.scene.keepAcrossReload(this.edgeGroup),this.scene.setBrightness(this.state.brightness)}attach(e){this.assembly=e,this.clearEdges(),this.state.partVisible={};for(const t of e.meshes.keys())this.state.partVisible[Dn(t)]=!0;this.applyAll(),this.kinematics.bind(e.meshes),this.scene.configureShadowLight(!0)}get assemblyGroup(){return this.assembly?.group??null}frameVisible(){return this.assembly?this.scene.frameVisibleMeshes(this.assembly.meshes.values(),e=>e.visible):null}visibleBox(){return this.assembly?this.scene.computeVisibleBox(this.assembly.meshes.values(),e=>e.visible):null}plateIndexOf(e){const t=/\[(\d+)\]$/.exec(e);return t?Number(t[1]):0}get loadedKeys(){return this.assembly?[...new Set([...this.assembly.meshes.keys()].map(Dn))]:[]}setBrightness(e){this.state.brightness=Math.min(Ad,Math.max(Td,e)),this.scene.setBrightness(this.state.brightness)}setExplode(e){this.state.explode=Math.min(Rd,Math.max(Rl,e)),this.kinematics.setExplode(this.state.explode)}explodeOffsetOf(e){return jr(this.kinematics.currentGeometry,this.state.explode,e)}get modeFig(){return this.kinematics.state.modeFig}get frame(){return this.kinematics.state.frame}get playing(){return this.kinematics.state.running}setModeFig(e){this.kinematics.setModeFig(e)}setFrame(e){this.kinematics.setFrame(e)}setParameters(e){this.kinematics.setGeometry(co(e)),this.kinematics.setExplode(this.state.explode)}setFramesPerRevolution(e){const t=this.kinematics.currentGeometry;this.kinematics.setGeometry({...t,framesPerRevolution:e})}get framesPerRevolution(){return this.kinematics.currentGeometry.framesPerRevolution}setPartVisible(e,t){this.state.partVisible[Dn(e)]=t,this.applyVisibility()}setModuleVisible(e,t){this.state.moduleVisible[e]=t,this.applyVisibility()}setAllPartsVisible(e){if(this.state.partVisible={},!e)for(const t of this.loadedKeys)this.state.partVisible[t]=!1;this.applyVisibility()}isVisible(e){const t=Dn(e),i=xn(t);return i&&!Ks(i,this.state.pinFig)||i&&this.state.moduleVisible[i.module]===!1?!1:this.state.partVisible[t]!==!1}applyVisibility(){if(this.assembly){for(const[e,t]of this.assembly.meshes)t.visible=this.isVisible(e);for(const[e,t]of this.edgeObjects)t.visible=this.state.showEdges&&this.isVisible(e);this.scene.configureShadowLight(),this.visibilityListener?.()}}visibilityListener=null;setVisibilityListener(e){this.visibilityListener=e}setMainActorsVisible(e){this.mainActorsVisible=e,this.assembly&&(this.assembly.group.visible=e),this.edgeGroup.visible=e&&this.state.showEdges}setEdgesVisible(e){this.state.showEdges=e,e&&!this.edgeGroupBuilt&&this.buildEdges(),this.edgeGroup.visible=e&&this.mainActorsVisible,this.applyVisibility()}clearEdges(){for(const e of this.edgeObjects.values())e.geometry.dispose(),e.material.dispose(),this.edgeGroup.remove(e);this.edgeObjects.clear(),this.edgeGroupBuilt=!1}buildEdges(){if(!this.assembly)return;const e=performance.now();let t=0;for(const[i,s]of this.assembly.meshes){const r=s;if(!r.geometry)continue;const o=Dn(i)===wi?Mo(this.plateIndexOf(i)):xn(Dn(i))?.resolvedColor??"#B4B2A9",a=new jh(r.geometry,xv),c=new yo(a,new _s({color:Cd(o),linewidth:2}));c.name=`edges:${i}`,c.visible=this.state.showEdges&&this.isVisible(i),this.edgeGroup.add(c),this.edgeObjects.set(i,c),t+=a.getAttribute("position").count/2}this.edgeGroupBuilt=!0,this.syncEdgeTransforms(),this.scene.report(`Built outline edges: ${this.edgeObjects.size} parts · ${Math.round(t).toLocaleString("en-US")} segments · ${Math.round(performance.now()-e)} ms`)}syncEdgeTransforms(){if(!(!this.assembly||this.edgeObjects.size===0))for(const[e,t]of this.edgeObjects){const i=this.assembly.meshes.get(e);i&&(t.position.copy(i.position),t.rotation.copy(i.rotation))}}setXray(e){this.state.xray=e,this.applyXray()}applyXray(){if(this.assembly)for(const[e,t]of this.assembly.meshes){const s=t.material;if(!(!s||Array.isArray(s))){if(this.state.xray&&gv.has(Dn(e)))s.transparent=!0,s.opacity=mv,s.depthWrite=!1;else{const r=xn(Dn(e))?.opacity??1;s.opacity=r,s.transparent=r<1,s.depthWrite=!0}s.needsUpdate=!0}}}setPinFig(e){this.state.pinFig=e,this.assembly&&(this.state.partVisible={},this.applyVisibility())}applyAll(){this.kinematics.setExplode(this.state.explode),this.applyVisibility(),this.applyXray(),this.state.showEdges&&!this.edgeGroupBuilt&&this.buildEdges(),this.edgeGroup.visible=this.state.showEdges&&this.mainActorsVisible}unavailableKeys(){const e=new Set(this.loadedKeys);return Si.filter(t=>!e.has(t.key)).map(t=>t.key)}isAvailableInPinFig(e){const t=xn(Dn(e));return t===void 0||Ks(t,this.state.pinFig)}tree(){const e=new Set(this.loadedKeys);return fs.map(t=>({module:t,parts:Jl(t.key).map(i=>({key:i.key,label:i.label,available:e.has(i.key)&&this.isAvailableInPinFig(i.key)}))}))}}class Sn{constructor(e,t,i,s,r="div"){this.parent=e,this.object=t,this.property=i,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(r),this.domElement.classList.add("controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("name"),Sn.nextNameID=Sn.nextNameID||0,this.$name.id=`lil-gui-name-${++Sn.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",o=>o.stopPropagation()),this.domElement.addEventListener("keyup",o=>o.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(i)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class bv extends Sn{constructor(e,t,i){super(e,t,i,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function Cl(n){let e,t;return(e=n.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=n.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=n.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}const vv={isPrimitive:!0,match:n=>typeof n=="string",fromHexString:Cl,toHexString:Cl},Zs={isPrimitive:!0,match:n=>typeof n=="number",fromHexString:n=>parseInt(n.substring(1),16),toHexString:n=>"#"+n.toString(16).padStart(6,0)},Mv={isPrimitive:!1,match:n=>Array.isArray(n),fromHexString(n,e,t=1){const i=Zs.fromHexString(n);e[0]=(i>>16&255)/255*t,e[1]=(i>>8&255)/255*t,e[2]=(i&255)/255*t},toHexString([n,e,t],i=1){i=255/i;const s=n*i<<16^e*i<<8^t*i<<0;return Zs.toHexString(s)}},Ev={isPrimitive:!1,match:n=>Object(n)===n,fromHexString(n,e,t=1){const i=Zs.fromHexString(n);e.r=(i>>16&255)/255*t,e.g=(i>>8&255)/255*t,e.b=(i&255)/255*t},toHexString({r:n,g:e,b:t},i=1){i=255/i;const s=n*i<<16^e*i<<8^t*i<<0;return Zs.toHexString(s)}},Sv=[vv,Zs,Mv,Ev];function wv(n){return Sv.find(e=>e.match(n))}class Tv extends Sn{constructor(e,t,i,s){super(e,t,i,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=wv(this.initialValue),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const r=Cl(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class Sa extends Sn{constructor(e,t,i){super(e,t,i,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class Av extends Sn{constructor(e,t,i,s,r,o){super(e,t,i,"number"),this._initInput(),this.min(s),this.max(r);const a=o!==void 0;this.step(a?o:this._getImplicitStep(),a),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const t=()=>{let y=parseFloat(this.$input.value);isNaN(y)||(this._stepExplicit&&(y=this._snap(y)),this.setValue(this._clamp(y)))},i=y=>{const v=parseFloat(this.$input.value);isNaN(v)||(this._snapClampSetValue(v+y),this.$input.value=this.getValue())},s=y=>{y.key==="Enter"&&this.$input.blur(),y.code==="ArrowUp"&&(y.preventDefault(),i(this._step*this._arrowKeyMultiplier(y))),y.code==="ArrowDown"&&(y.preventDefault(),i(this._step*this._arrowKeyMultiplier(y)*-1))},r=y=>{this._inputFocused&&(y.preventDefault(),i(this._step*this._normalizeMouseWheel(y)))};let o=!1,a,c,l,u,h;const d=5,p=y=>{a=y.clientX,c=l=y.clientY,o=!0,u=this.getValue(),h=0,window.addEventListener("mousemove",g),window.addEventListener("mouseup",_)},g=y=>{if(o){const v=y.clientX-a,x=y.clientY-c;Math.abs(x)>d?(y.preventDefault(),this.$input.blur(),o=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(v)>d&&_()}if(!o){const v=y.clientY-l;h-=v*this._step*this._arrowKeyMultiplier(y),u+h>this._max?h=this._max-u:u+h<this._min&&(h=this._min-u),this._snapClampSetValue(u+h)}l=y.clientY},_=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",g),window.removeEventListener("mouseup",_)},m=()=>{this._inputFocused=!0},f=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",s),this.$input.addEventListener("wheel",r,{passive:!1}),this.$input.addEventListener("mousedown",p),this.$input.addEventListener("focus",m),this.$input.addEventListener("blur",f)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=(f,y,v,x,T)=>(f-y)/(v-y)*(T-x)+x,t=f=>{const y=this.$slider.getBoundingClientRect();let v=e(f,y.left,y.right,this._min,this._max);this._snapClampSetValue(v)},i=f=>{this._setDraggingStyle(!0),t(f.clientX),window.addEventListener("mousemove",s),window.addEventListener("mouseup",r)},s=f=>{t(f.clientX)},r=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",r)};let o=!1,a,c;const l=f=>{f.preventDefault(),this._setDraggingStyle(!0),t(f.touches[0].clientX),o=!1},u=f=>{f.touches.length>1||(this._hasScrollBar?(a=f.touches[0].clientX,c=f.touches[0].clientY,o=!0):l(f),window.addEventListener("touchmove",h,{passive:!1}),window.addEventListener("touchend",d))},h=f=>{if(o){const y=f.touches[0].clientX-a,v=f.touches[0].clientY-c;Math.abs(y)>Math.abs(v)?l(f):(window.removeEventListener("touchmove",h),window.removeEventListener("touchend",d))}else f.preventDefault(),t(f.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",h),window.removeEventListener("touchend",d)},p=this._callOnFinishChange.bind(this),g=400;let _;const m=f=>{if(Math.abs(f.deltaX)<Math.abs(f.deltaY)&&this._hasScrollBar)return;f.preventDefault();const v=this._normalizeMouseWheel(f)*this._step;this._snapClampSetValue(this.getValue()+v),this.$input.value=this.getValue(),clearTimeout(_),_=setTimeout(p,g)};this.$slider.addEventListener("mousedown",i),this.$slider.addEventListener("touchstart",u,{passive:!1}),this.$slider.addEventListener("wheel",m,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle(`lil-gui-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:i}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,i=-e.wheelDelta/120,i*=this._stepExplicit?1:10),t+-i}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class Rv extends Sn{constructor(e,t,i,s){super(e,t,i,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(s)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{const i=document.createElement("option");i.textContent=t,this.$select.appendChild(i)}),this.updateDisplay(),this}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}}class Cv extends Sn{constructor(e,t,i){super(e,t,i,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var Pv=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.root > .title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.root > .children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.root > .children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.root > .children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.allow-touch-styles, .lil-gui.allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.force-touch-styles, .lil-gui.force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-gui .controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-gui .controller.disabled {
  opacity: 0.5;
}
.lil-gui .controller.disabled, .lil-gui .controller.disabled * {
  pointer-events: none !important;
}
.lil-gui .controller > .name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-gui .controller .widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-gui .controller.string input {
  color: var(--string-color);
}
.lil-gui .controller.boolean {
  cursor: pointer;
}
.lil-gui .controller.color .display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-gui .controller.color .display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-gui .controller.color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-gui .controller.color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-gui .controller.option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-gui .controller.option .display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-gui .controller.option .display.focus {
    background: var(--focus-color);
  }
}
.lil-gui .controller.option .display.active {
  background: var(--focus-color);
}
.lil-gui .controller.option .display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-gui .controller.option .widget,
.lil-gui .controller.option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-gui .controller.option .widget:hover .display {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number input {
  color: var(--number-color);
}
.lil-gui .controller.number.hasSlider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-gui .controller.number .slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-gui .controller.number .slider:hover {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number .slider.active {
  background: var(--focus-color);
}
.lil-gui .controller.number .slider.active .fill {
  opacity: 0.95;
}
.lil-gui .controller.number .fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-gui-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-gui-dragging * {
  cursor: ew-resize !important;
}

.lil-gui-dragging.lil-gui-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-gui-dragging) .lil-gui .title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.root > .title:focus {
  text-decoration: none !important;
}
.lil-gui.closed > .title:before {
  content: "▸";
}
.lil-gui.closed > .children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.closed:not(.transition) > .children {
  display: none;
}
.lil-gui.transition > .children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.root > .children > .lil-gui > .title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.root > .children > .lil-gui.closed > .title {
  border-bottom-color: transparent;
}
.lil-gui + .controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff");
}`;function Lv(n){const e=document.createElement("style");e.innerHTML=n;const t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}let Xu=!1;class oc{constructor({parent:e,autoPlace:t=e===void 0,container:i,width:s,title:r="Controls",closeFolders:o=!1,injectStyles:a=!0,touchStyles:c=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(r),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),c&&this.domElement.classList.add("allow-touch-styles"),!Xu&&a&&(Lv(Pv),Xu=!0),i?i.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this._closeFolders=o}add(e,t,i,s,r){if(Object(i)===i)return new Rv(this,e,t,i);const o=e[t];switch(typeof o){case"number":return new Av(this,e,t,i,s,r);case"boolean":return new bv(this,e,t);case"string":return new Cv(this,e,t);case"function":return new Sa(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,o)}addColor(e,t,i=1){return new Tv(this,e,t,i)}addFolder(e){const t=new oc({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(i=>{i instanceof Sa||i._name in e.controllers&&i.load(e.controllers[i._name])}),t&&e.folders&&this.folders.forEach(i=>{i._title in e.folders&&i.load(e.folders[i._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(i=>{if(!(i instanceof Sa)){if(i._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${i._name}"`);t.controllers[i._name]=i.save()}}),e&&this.folders.forEach(i=>{if(i._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${i._title}"`);t.folders[i._title]=i.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");const i=r=>{r.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",i))};this.$children.addEventListener("transitionend",i);const s=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(i=>i.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}const $u={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]};class ho{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Gv(e)}),this.register(function(e){return new Vv(e)}),this.register(function(e){return new Yv(e)}),this.register(function(e){return new jv(e)}),this.register(function(e){return new Kv(e)}),this.register(function(e){return new qv(e)}),this.register(function(e){return new Wv(e)}),this.register(function(e){return new Xv(e)}),this.register(function(e){return new $v(e)}),this.register(function(e){return new Zv(e)}),this.register(function(e){return new Jv(e)}),this.register(function(e){return new Qv(e)}),this.register(function(e){return new eM(e)}),this.register(function(e){return new tM(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,s){const r=new Hv,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(i)}parseAsync(e,t){const i=this;return new Promise(function(s,r){i.parse(e,s,r,t)})}}const Qe={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},wa="KHR_mesh_quantization",nn={};nn[hn]=Qe.NEAREST;nn[Th]=Qe.NEAREST_MIPMAP_NEAREST;nn[Is]=Qe.NEAREST_MIPMAP_LINEAR;nn[_n]=Qe.LINEAR;nn[Gr]=Qe.LINEAR_MIPMAP_NEAREST;nn[Zn]=Qe.LINEAR_MIPMAP_LINEAR;nn[qn]=Qe.CLAMP_TO_EDGE;nn[Zr]=Qe.REPEAT;nn[Jr]=Qe.MIRRORED_REPEAT;const Yu={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Iv=new Ze,ju=12,Dv=1179937895,Nv=2,Ku=8,Fv=1313821514,Uv=5130562;function Fs(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function Ov(n){return new TextEncoder().encode(n).buffer}function Bv(n){return Fs(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function kv(n,e,t){const i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<n.itemSize;r++){let o;n.itemSize>4?o=n.array[s*n.itemSize+r]:(r===0?o=n.getX(s):r===1?o=n.getY(s):r===2?o=n.getZ(s):r===3&&(o=n.getW(s)),n.normalized===!0&&(o=Jn.normalize(o,n.array))),i.min[r]=Math.min(i.min[r],o),i.max[r]=Math.max(i.max[r],o)}return i}function Pd(n){return Math.ceil(n/4)*4}function Ta(n,e=0){const t=Pd(n.byteLength);if(t!==n.byteLength){const i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let s=n.byteLength;s<t;s++)i[s]=e;return i.buffer}return n}function qu(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function zv(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}class Hv{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+mo}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);const s=this,r=s.buffers,o=s.json;i=s.options;const a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(a),h=Object.keys(c);if(u.length>0&&(o.extensionsUsed=u),h.length>0&&(o.extensionsRequired=h),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),i.binary===!0){const d=new FileReader;d.readAsArrayBuffer(l),d.onloadend=function(){const p=Ta(d.result),g=new DataView(new ArrayBuffer(Ku));g.setUint32(0,p.byteLength,!0),g.setUint32(4,Uv,!0);const _=Ta(Ov(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(Ku));m.setUint32(0,_.byteLength,!0),m.setUint32(4,Fv,!0);const f=new ArrayBuffer(ju),y=new DataView(f);y.setUint32(0,Dv,!0),y.setUint32(4,Nv,!0);const v=ju+m.byteLength+_.byteLength+g.byteLength+p.byteLength;y.setUint32(8,v,!0);const x=new Blob([f,m,_,g,p],{type:"application/octet-stream"}),T=new FileReader;T.readAsArrayBuffer(x),T.onloadend=function(){t(T.result)}}}else if(o.buffers&&o.buffers.length>0){const d=new FileReader;d.readAsDataURL(l),d.onloadend=function(){const p=d.result;o.buffers[0].uri=p,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;const i=this.options,s=this.extensionsUsed;try{const r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(const o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){const s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;const i=new N;for(let s=0,r=e.count;s<r;s++)if(Math.abs(i.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){const t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);const i=e.clone(),s=new N;for(let r=0,o=i.count;r<o;r++)s.fromBufferAttribute(i,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1;const s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(s.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(p){return p.colorSpace===Wt?function(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}:function(_){return _}}e instanceof oa&&(e=await this.decompressTextureAsync(e)),t instanceof oa&&(t=await this.decompressTextureAsync(t));const s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=qu();c.width=o,c.height=a;const l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);const u=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);const p=i(e),g=l.getImageData(0,0,o,a).data;for(let _=2;_<g.length;_+=4)u.data[_]=p(g[_]/256)*256}if(r){l.drawImage(r,0,0,o,a);const p=i(t),g=l.getImageData(0,0,o,a).data;for(let _=1;_<g.length;_+=4)u.data[_]=p(g[_]/256)*256}l.putImageData(u,0,0);const d=(e||t).clone();return d.source=new _o(c),d.colorSpace=Un,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){const t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,s,r){const o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case Qe.BYTE:case Qe.UNSIGNED_BYTE:a=1;break;case Qe.SHORT:case Qe.UNSIGNED_SHORT:a=2;break;default:a=4}let c=e.itemSize*a;r===Qe.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);const l=Pd(s*c),u=new DataView(new ArrayBuffer(l));let h=0;for(let g=i;g<i+s;g++){for(let _=0;_<e.itemSize;_++){let m;e.itemSize>4?m=e.array[g*e.itemSize+_]:(_===0?m=e.getX(g):_===1?m=e.getY(g):_===2?m=e.getZ(g):_===3&&(m=e.getW(g)),e.normalized===!0&&(m=Jn.normalize(m,e.array))),t===Qe.FLOAT?u.setFloat32(h,m,!0):t===Qe.INT?u.setInt32(h,m,!0):t===Qe.UNSIGNED_INT?u.setUint32(h,m,!0):t===Qe.SHORT?u.setInt16(h,m,!0):t===Qe.UNSIGNED_SHORT?u.setUint16(h,m,!0):t===Qe.BYTE?u.setInt8(h,m):t===Qe.UNSIGNED_BYTE&&u.setUint8(h,m),h+=a}h%c!==0&&(h+=c-h%c)}const d={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(d.target=r),r===Qe.ARRAY_BUFFER&&(d.byteStride=c),this.byteOffset+=l,o.bufferViews.push(d),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){const t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){const r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){const o=Ta(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(i.bufferViews.push(a)-1)}})}processAccessor(e,t,i,s){const r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"};let a;if(e.array.constructor===Float32Array)a=Qe.FLOAT;else if(e.array.constructor===Int32Array)a=Qe.INT;else if(e.array.constructor===Uint32Array)a=Qe.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=Qe.SHORT;else if(e.array.constructor===Uint16Array)a=Qe.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=Qe.BYTE;else if(e.array.constructor===Uint8Array)a=Qe.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;const c=kv(e,i,s);let l;t!==void 0&&(l=e===t.index?Qe.ELEMENT_ARRAY_BUFFER:Qe.ARRAY_BUFFER);const u=this.processBufferView(e,a,i,s,l),h={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[e.itemSize]};return e.normalized===!0&&(h.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(h)-1}processImage(e,t,i,s="image/png"){if(e!==null){const r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(e)||o.images.set(e,{});const u=o.images.get(e),h=s+":flipY/"+i.toString();if(u[h]!==void 0)return u[h];a.images||(a.images=[]);const d={mimeType:s},p=qu();p.width=Math.min(e.width,c.maxTextureSize),p.height=Math.min(e.height,c.maxTextureSize);const g=p.getContext("2d",{willReadFrequently:!0});if(i===!0&&(g.translate(0,p.height),g.scale(1,-1)),e.data!==void 0){t!==un&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);const m=new Uint8ClampedArray(e.height*e.width*4);for(let f=0;f<m.length;f+=4)m[f+0]=e.data[f+0],m[f+1]=e.data[f+1],m[f+2]=e.data[f+2],m[f+3]=e.data[f+3];g.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,p.width,p.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(zv(p,s).then(m=>r.processBufferViewImage(m)).then(m=>{d.bufferView=m})):d.uri=Bh.getDataURL(p,s);const _=a.images.push(d)-1;return u[h]=_,_}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){const t=this.json;t.samplers||(t.samplers=[]);const i={magFilter:nn[e.magFilter],minFilter:nn[e.minFilter],wrapS:nn[e.wrapS],wrapT:nn[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){const i=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof oa&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");const a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,a)});const c=r.textures.push(a)-1;return s.textures.set(e,c),c}async processMaterialAsync(e){const t=this.cache,i=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);const s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");const r=e.color.toArray().concat([e.opacity]);if(Fs(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){const a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(c,a),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){const a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){const a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){const l={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(l,e.emissiveMap),s.emissiveTexture=l}}if(e.normalMap){const a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){const a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===ln&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});const o=i.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){const t=this.cache,i=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let x=0,T=e.material.length;x<T;x++)s.push(e.material[x].uuid);else s.push(e.material.uuid);const r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);const o=e.geometry;let a;e.isLineSegments?a=Qe.LINES:e.isLineLoop?a=Qe.LINE_LOOP:e.isLine?a=Qe.LINE_STRIP:e.isPoints?a=Qe.POINTS:a=e.material.wireframe?Qe.LINES:Qe.TRIANGLES;const c={},l={},u=[],h=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},p=o.getAttribute("normal");p!==void 0&&!this.isNormalizedNormalAttribute(p)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(p)));let g=null;for(let x in o.attributes){if(x.slice(0,5)==="morph")continue;const T=o.attributes[x];if(x=d[x]||x.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(x)||(x="_"+x),t.attributes.has(this.getUID(T))){l[x]=t.attributes.get(this.getUID(T));continue}g=null;const R=T.array;x==="JOINTS_0"&&!(R instanceof Uint16Array)&&!(R instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new Pt(new Uint16Array(R),T.itemSize,T.normalized)):(R instanceof Uint32Array||R instanceof Int32Array)&&!x.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${x}" converted to type FLOAT.`),g=ho.Utils.toFloat32BufferAttribute(T));const P=this.processAccessor(g||T,o);P!==null&&(x.startsWith("_")||this.detectMeshQuantization(x,T),l[x]=P,t.attributes.set(this.getUID(T),P))}if(p!==void 0&&o.setAttribute("normal",p),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){const x=[],T=[],M={};if(e.morphTargetDictionary!==void 0)for(const R in e.morphTargetDictionary)M[e.morphTargetDictionary[R]]=R;for(let R=0;R<e.morphTargetInfluences.length;++R){const P={};let S=!1;for(const E in o.morphAttributes){if(E!=="position"&&E!=="normal"){S||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),S=!0);continue}const C=o.morphAttributes[E][R],U=E.toUpperCase(),H=o.attributes[E];if(t.attributes.has(this.getUID(C,!0))){P[U]=t.attributes.get(this.getUID(C,!0));continue}const O=C.clone();if(!o.morphTargetsRelative)for(let z=0,Y=C.count;z<Y;z++)for(let q=0;q<C.itemSize;q++)q===0&&O.setX(z,C.getX(z)-H.getX(z)),q===1&&O.setY(z,C.getY(z)-H.getY(z)),q===2&&O.setZ(z,C.getZ(z)-H.getZ(z)),q===3&&O.setW(z,C.getW(z)-H.getW(z));P[U]=this.processAccessor(O,o),t.attributes.set(this.getUID(H,!0),P[U])}h.push(P),x.push(e.morphTargetInfluences[R]),e.morphTargetDictionary!==void 0&&T.push(M[R])}c.weights=x,T.length>0&&(c.extras={},c.extras.targetNames=T)}const _=Array.isArray(e.material);if(_&&o.groups.length===0)return null;let m=!1;if(_&&o.index===null){const x=[];for(let T=0,M=o.attributes.position.count;T<M;T++)x[T]=T;o.setIndex(x),m=!0}const f=_?e.material:[e.material],y=_?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let x=0,T=y.length;x<T;x++){const M={mode:a,attributes:l};if(this.serializeUserData(o,M),h.length>0&&(M.targets=h),o.index!==null){let P=this.getUID(o.index);(y[x].start!==void 0||y[x].count!==void 0)&&(P+=":"+y[x].start+":"+y[x].count),t.attributes.has(P)?M.indices=t.attributes.get(P):(M.indices=this.processAccessor(o.index,o,y[x].start,y[x].count),t.attributes.set(P,M.indices)),M.indices===null&&delete M.indices}const R=await this.processMaterialAsync(f[y[x].materialIndex]);R!==null&&(M.material=R),u.push(M)}m===!0&&o.setIndex(null),c.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(x){x.writeMesh&&x.writeMesh(e,c)});const v=i.meshes.push(c)-1;return t.meshes.set(r,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[wa])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");const s=e.split("_",1)[0];$u[s]&&$u[s].includes(i)&&(this.extensionsUsed[wa]=!0,this.extensionsRequired[wa]=!0)}processCamera(e){const t=this.json;t.cameras||(t.cameras=[]);const i=e.isOrthographicCamera,s={type:i?"orthographic":"perspective"};return i?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:Jn.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){const i=this.json,s=this.nodeMap;i.animations||(i.animations=[]),e=ho.Utils.mergeMorphTargetTracks(e.clone(),t);const r=e.tracks,o=[],a=[];for(let l=0;l<r.length;++l){const u=r[l],h=it.parseTrackName(u.name);let d=it.findNode(t,h.nodeName);const p=Yu[h.propertyName];if(h.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(h.objectIndex):d=void 0),!d||!p){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}const g=1;let _=u.values.length/u.times.length;p===Yu.morphTargetInfluences&&(_/=d.morphTargetInfluences.length);let m;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",_/=3):u.getInterpolation()===Kp?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new Pt(u.times,g)),output:this.processAccessor(new Pt(u.values,_)),interpolation:m}),o.push({sampler:a.length-1,target:{node:s.get(d),path:p}})}const c={name:e.name||"clip_"+i.animations.length,samplers:a,channels:o};return this.serializeUserData(e,c),i.animations.push(c),i.animations.length-1}processSkin(e){const t=this.json,i=this.nodeMap,s=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;const o=e.skeleton.bones[0];if(o===void 0)return null;const a=[],c=new Float32Array(r.bones.length*16),l=new pt;for(let h=0;h<r.bones.length;++h)a.push(i.get(r.bones[h])),l.copy(r.boneInverses[h]),l.multiply(e.bindMatrix).toArray(c,h*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Pt(c,16)),joints:a,skeleton:i.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){const t=this.json,i=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);const r={};if(i.trs){const a=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();Fs(a,[0,0,0,1])||(r.rotation=a),Fs(c,[0,0,0])||(r.translation=c),Fs(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),Bv(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){const a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);const o=t.nodes.push(r)-1;if(s.set(e,o),e.children.length>0){const a=[];for(let c=0,l=e.children.length;c<l;c++){const u=e.children[c];if(u.visible||i.onlyVisible===!1){const h=await this.processNodeAsync(u);h!==null&&a.push(h)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async processSceneAsync(e){const t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);const s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);const r=[];for(let o=0,a=e.children.length;o<a;o++){const c=e.children[o];if(c.visible||i.onlyVisible===!1){const l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){const t=new _l;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){const t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});const i=[];for(let s=0;s<e.length;s++)e[s]instanceof _l?await this.processSceneAsync(e[s]):i.push(e[s]);i.length>0&&await this.processObjectsAsync(i);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}}class Gv{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}const i=this.writer,s=i.json,r=i.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);const a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}}class Vv{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;const s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}}class Wv{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;const i=this.writer,s=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){const o={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){const o={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){const o={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class Xv{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;const s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class $v{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;const i=this.writer,s=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){const o={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){const o={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class Yv{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const i=this.writer,s=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){const o={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class jv{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const i=this.writer,s=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){const o={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class Kv{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;const s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class qv{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Iv)&&!e.specularIntensityMap&&!e.specularColorMap)return;const i=this.writer,s=i.extensionsUsed,r={};if(e.specularIntensityMap){const o={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){const o={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class Zv{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;const i=this.writer,s=i.extensionsUsed,r={};if(e.sheenRoughnessMap){const o={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){const o={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class Jv{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;const i=this.writer,s=i.extensionsUsed,r={};if(e.anisotropyMap){const o={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class Qv{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;const s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class eM{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;const i=this.writer,s=i.extensionsUsed,r={};if(e.bumpMap){const o={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class tM{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;const i=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new pt,l=new N,u=new zn,h=new N;for(let p=0;p<s.count;p++)s.getMatrixAt(p,c),c.decompose(l,u,h),l.toArray(r,p*3),u.toArray(o,p*4),h.toArray(a,p*3);const d={TRANSLATION:i.processAccessor(new Pt(r,3)),ROTATION:i.processAccessor(new Pt(o,4)),SCALE:i.processAccessor(new Pt(a,3))};s.instanceColor&&(d._COLOR_0=i.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:d},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}}ho.Utils={insertKeyframe:function(n,e){const i=n.getValueSize(),s=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),o=n.createInterpolant(new n.ValueBufferType(i));let a;if(n.times.length===0){s[0]=e;for(let c=0;c<i;c++)r[c]=0;a=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;s[0]=e,s.set(n.times,1),r.set(o.evaluate(e),0),r.set(n.values,i),a=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;s[s.length-1]=e,s.set(n.times,0),r.set(n.values,0),r.set(o.evaluate(e),n.values.length),a=s.length-1}else for(let c=0;c<n.times.length;c++){if(Math.abs(n.times[c]-e)<.001)return c;if(n.times[c]<e&&n.times[c+1]>e){s.set(n.times.slice(0,c+1),0),s[c+1]=e,s.set(n.times.slice(c+1),c+2),r.set(n.values.slice(0,(c+1)*i),0),r.set(o.evaluate(e),(c+1)*i),r.set(n.values.slice((c+1)*i),(c+2)*i),a=c+1;break}}return n.times=s,n.values=r,a},mergeMorphTargetTracks:function(n,e){const t=[],i={},s=n.tracks;for(let r=0;r<s.length;++r){let o=s[r];const a=it.parseTrackName(o.name),c=it.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(qp)}const l=c.morphTargetInfluences.length,u=c.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let h;if(i[c.uuid]===void 0){h=o.clone();const p=new h.ValueBufferType(l*h.times.length);for(let g=0;g<h.times.length;g++)p[g*l+u]=h.values[g];h.name=(a.nodeName||"")+".morphTargetInfluences",h.values=p,i[c.uuid]=h,t.push(h);continue}const d=o.createInterpolant(new o.ValueBufferType(1));h=i[c.uuid];for(let p=0;p<h.times.length;p++)h.values[p*l+u]=d.evaluate(h.times[p]);for(let p=0;p<o.times.length;p++){const g=this.insertKeyframe(h,o.times[p]);h.values[g*l+u]=o.values[p]}}return n.tracks=t,n},toFloat32BufferAttribute:function(n){const e=new Pt(new Float32Array(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return e.array.set(n.array),e;for(let t=0,i=n.count;t<i;t++)for(let s=0;s<n.itemSize;s++)e.setComponent(t,s,n.getComponent(t,s));return e}};const nM=(()=>{const n=new Uint32Array(256);for(let e=0;e<256;e+=1){let t=e;for(let i=0;i<8;i+=1)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function iM(n){let e=4294967295;for(let t=0;t<n.length;t+=1)e=nM[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}async function sM(n){if(typeof CompressionStream>"u")return null;const e=new Blob([n]).stream().pipeThrough(new CompressionStream("deflate-raw")),t=await new Response(e).arrayBuffer();return new Uint8Array(t)}function rM(n){const e=Math.max(1980,n.getFullYear());return{time:n.getHours()<<11|n.getMinutes()<<5|n.getSeconds()>>1,date:e-1980<<9|n.getMonth()+1<<5|n.getDate()}}async function Ld(n,e={}){const{time:t,date:i}=rM(e.date??new Date),s=new TextEncoder,r=[];let o=0;for(const d of n){const p=s.encode(d.path),g=iM(d.data);let _=0,m=d.data;if(e.compress!==!1){const f=await sM(d.data);f!==null&&f.length<d.data.length&&(_=8,m=f)}r.push({name:p,payload:m,method:_,crc:g,compressedSize:m.length,uncompressedSize:d.data.length,localOffset:o}),o+=30+p.length+m.length}let a=0;for(const d of r)a+=46+d.name.length;const c=new Uint8Array(o+a+22),l=new DataView(c.buffer);let u=0;for(const d of r)l.setUint32(u,67324752,!0),u+=4,l.setUint16(u,20,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint16(u,d.method,!0),u+=2,l.setUint16(u,t,!0),u+=2,l.setUint16(u,i,!0),u+=2,l.setUint32(u,d.crc,!0),u+=4,l.setUint32(u,d.compressedSize,!0),u+=4,l.setUint32(u,d.uncompressedSize,!0),u+=4,l.setUint16(u,d.name.length,!0),u+=2,l.setUint16(u,0,!0),u+=2,c.set(d.name,u),u+=d.name.length,c.set(d.payload,u),u+=d.payload.length;const h=u;for(const d of r)l.setUint32(u,33639248,!0),u+=4,l.setUint16(u,20,!0),u+=2,l.setUint16(u,20,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint16(u,d.method,!0),u+=2,l.setUint16(u,t,!0),u+=2,l.setUint16(u,i,!0),u+=2,l.setUint32(u,d.crc,!0),u+=4,l.setUint32(u,d.compressedSize,!0),u+=4,l.setUint32(u,d.uncompressedSize,!0),u+=4,l.setUint16(u,d.name.length,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint32(u,0,!0),u+=4,l.setUint32(u,d.localOffset,!0),u+=4,c.set(d.name,u),u+=d.name.length;return l.setUint32(u,101010256,!0),u+=4,l.setUint16(u,0,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint16(u,r.length,!0),u+=2,l.setUint16(u,r.length,!0),u+=2,l.setUint32(u,a,!0),u+=4,l.setUint32(u,h,!0),u+=4,l.setUint16(u,0,!0),u+=2,c}function Id(){return!/\bElectron\//.test(navigator.userAgent)}async function Hn(n,e){const t=Id()?window.showSaveFilePicker:void 0;if(t)try{const o=await t.call(window,{suggestedName:n}),a=await o.createWritable();return await a.write(await e()),await a.close(),`Saved to ${o.name}`}catch(o){if(o.name==="AbortError")return"Cancelled by user"}const i=await e(),s=URL.createObjectURL(i),r=document.createElement("a");return r.href=s,r.download=n,r.click(),URL.revokeObjectURL(s),`Downloaded ${n}`}async function oM(n,e="text/plain"){const t=Id()?window.showDirectoryPicker:void 0;if(t)try{const i=await t.call(window);for(const s of n){const o=await(await i.getFileHandle(s.name,{create:!0})).createWritable();await o.write(new Blob([s.text],{type:e})),await o.close()}return`Saved ${n.length} files to folder "${i.name}"`}catch(i){if(i.name==="AbortError")return"Cancelled by user"}for(const i of n){const s=URL.createObjectURL(new Blob([i.text],{type:e})),r=document.createElement("a");r.href=s,r.download=i.name,r.click(),await new Promise(o=>window.setTimeout(o,50)),URL.revokeObjectURL(s)}return`Downloaded ${n.length} files (the browser may ask permission for multiple downloads)`}function Po(n){const e=[];return n.updateMatrixWorld(!0),n.traverse(t=>{const i=t;if(!i.isMesh)return;let s=t;for(;s;){if(!s.visible)return;s=s.parent}e.push(i)}),e}function si(){const n=new Date,e=t=>String(t).padStart(2,"0");return`${n.getFullYear()}${e(n.getMonth()+1)}${e(n.getDate())}_${e(n.getHours())}${e(n.getMinutes())}${e(n.getSeconds())}`}function Dd(n,e){let t=0;for(const a of n){const c=a.geometry.getIndex();t+=(c?c.count:a.geometry.getAttribute("position").count)/3}const i=new ArrayBuffer(84+t*50),s=new DataView(i),r=new Uint8Array(i);for(let a=0;a<e.length&&a<79;a+=1)r[a]=e.charCodeAt(a);s.setUint32(80,t,!0);let o=84;for(const a of n){const c=a.geometry,l=c.getAttribute("position"),u=c.getIndex(),h=a.matrixWorld,d={x:0,y:0,z:0};for(let p=0;p<(u?u.count:l.count);p+=3){const g=G=>{const se=u?u.getX(p+G):p+G;d.x=l.getX(se),d.y=l.getY(se),d.z=l.getZ(se);const re=h.elements;return[re[0]*d.x+re[4]*d.y+re[8]*d.z+re[12],re[1]*d.x+re[5]*d.y+re[9]*d.z+re[13],re[2]*d.x+re[6]*d.y+re[10]*d.z+re[14]]},[_,m,f]=g(0),[y,v,x]=g(1),[T,M,R]=g(2),P=y-_,S=v-m,E=x-f,C=T-_,U=M-m,H=R-f;let O=S*H-E*U,z=E*C-P*H,Y=P*U-S*C;const q=Math.hypot(O,z,Y)||1;O/=q,z/=q,Y/=q,s.setFloat32(o,O,!0),o+=4,s.setFloat32(o,z,!0),o+=4,s.setFloat32(o,Y,!0),o+=4,s.setFloat32(o,_,!0),o+=4,s.setFloat32(o,m,!0),o+=4,s.setFloat32(o,f,!0),o+=4,s.setFloat32(o,y,!0),o+=4,s.setFloat32(o,v,!0),o+=4,s.setFloat32(o,x,!0),o+=4,s.setFloat32(o,T,!0),o+=4,s.setFloat32(o,M,!0),o+=4,s.setFloat32(o,R,!0),o+=4,s.setUint16(o,0,!0),o+=2}}return i}function aM(n,e=`cycloidal_assembly_${si()}.stl`){const t=Po(n);if(t.length===0)return Promise.reject(new Error('No visible parts to export (try "Show all" first)'));const i=`Cycloidal gearbox binary STL - ${t.length} parts - 1 unit = 1 mm`;return Hn(e,()=>new Blob([Dd(t,i)],{type:"model/stl"}))}const lM=/^plates\[(\d+)\]$/,cM=/^(.+)\[\d+\]$/;function uM(n){const e=lM.exec(n);if(e)return`plate_${Number(e[1])+1}`;const t=cM.exec(n)?.[1]??n;return cd[t]?.exportName??t.replace(/[^A-Za-z0-9._-]+/g,"_")}async function hM(n,e={}){const t=new Map;for(const s of n){const r=uM(s.name),o=t.get(r);o?o.push(s):t.set(r,[s])}const i=[...t].map(([s,r])=>({path:`${s}.stl`,data:new Uint8Array(Dd(r,`Cycloidal gearbox part: ${s} - 1 unit = 1 mm`))}));return Ld(i,e)}function dM(n,e=`cycloidal_assembly_${si()}_parts_stl.zip`){const t=Po(n);return t.length===0?Promise.reject(new Error('No visible parts to export (try "Show all" first)')):Hn(e,async()=>new Blob([await hM(t)],{type:"application/zip"}))}function pM(n,e=`cycloidal_assembly_${si()}.obj`){const t=Po(n);return t.length===0?Promise.reject(new Error('No visible parts to export (try "Show all" first)')):Hn(e,()=>{const i=[`# Cycloidal gearbox OBJ - ${t.length} parts, 1 unit = 1 mm`,`# exported from web_viewer (${new Date().toISOString()})`];let s=1;for(const r of t){const o=r.geometry,a=o.getAttribute("position"),c=o.getAttribute("normal"),u=r.matrixWorld.elements;i.push(`o ${r.name}`);for(let p=0;p<a.count;p+=1){const g=a.getX(p),_=a.getY(p),m=a.getZ(p);i.push(`v ${u[0]*g+u[4]*_+u[8]*m+u[12]} ${u[1]*g+u[5]*_+u[9]*m+u[13]} ${u[2]*g+u[6]*_+u[10]*m+u[14]}`)}if(c)for(let p=0;p<c.count;p+=1)i.push(`vn ${c.getX(p)} ${c.getY(p)} ${c.getZ(p)}`);const h=o.getIndex(),d=h?h.count:a.count;for(let p=0;p<d;p+=3){const g=(h?h.getX(p):p)+s,_=(h?h.getX(p+1):p+1)+s,m=(h?h.getX(p+2):p+2)+s;i.push(c?`f ${g}//${g} ${_}//${_} ${m}//${m}`:`f ${g} ${_} ${m}`)}s+=a.count}return new Blob([i.join(`
`)],{type:"text/plain"})})}function fM(n,e=`cycloidal_assembly_${si()}.glb`){return Hn(e,()=>new Promise((t,i)=>{new ho().parse(n,s=>{t(new Blob([s],{type:"model/gltf-binary"}))},s=>i(new Error(`GLB export failed: ${String(s)}`)),{binary:!0,onlyVisible:!0})}))}async function mM(n,e=`cycloidal_view_${si()}.png`){const t=await new Promise((i,s)=>{n.domElement.toBlob(r=>{r?i(r):s(new Error("Failed to capture the image"))},"image/png")});if(t.size===0)throw new Error("Got a 0-byte image — renderer must use preserveDrawingBuffer: true");return Hn(e,()=>t)}const gM="http://schemas.microsoft.com/3dmanufacturing/core/2015/02",_M=`<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>
</Types>`,xM=`<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>
</Relationships>`;function Zu(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function Aa(n){return String(Number(n.toFixed(4)))}function yM(n){const t=(Array.isArray(n.material)?n.material[0]:n.material)?.color;return!t||typeof t.getHexString!="function"?null:`#${t.getHexString().toUpperCase()}`}function bM(n){const e=[];e.push('<?xml version="1.0" encoding="UTF-8"?>'),e.push(`<model unit="millimeter" xml:lang="en-US" xmlns="${gM}">`),e.push('<metadata name="Title">CYROACT Version 0.0.1 (23.September.2026)</metadata>'),e.push('<metadata name="Application">CYROACT - Cycloidal Robotic Actuation Technology (web standalone)</metadata>'),e.push("<resources>");const t=n.map(s=>yM(s)),i=t.some(s=>s!==null);if(i){e.push('<basematerials id="1">');for(let s=0;s<n.length;s+=1)e.push(`<base name="${Zu(n[s].name)}" displaycolor="${t[s]??"#CCCCCC"}"/>`);e.push("</basematerials>")}for(let s=0;s<n.length;s+=1){const r=n[s],o=r.geometry.getAttribute("position");if(!o)continue;const a=r.geometry.getIndex(),c=r.matrixWorld.elements,l=Math.floor((a?a.count:o.count)/3),u=i?` pid="1" pindex="${s}"`:"";e.push(`<object id="${s+1}" type="model" name="${Zu(r.name)}"${u}>`),e.push("<mesh><vertices>");for(let h=0;h<o.count;h+=1){const d=o.getX(h),p=o.getY(h),g=o.getZ(h),_=c[0]*d+c[4]*p+c[8]*g+c[12],m=c[1]*d+c[5]*p+c[9]*g+c[13],f=c[2]*d+c[6]*p+c[10]*g+c[14];e.push(`<vertex x="${Aa(_)}" y="${Aa(m)}" z="${Aa(f)}"/>`)}e.push("</vertices><triangles>");for(let h=0;h<l;h+=1){const d=a?a.getX(h*3):h*3,p=a?a.getX(h*3+1):h*3+1,g=a?a.getX(h*3+2):h*3+2;e.push(`<triangle v1="${d}" v2="${p}" v3="${g}"/>`)}e.push("</triangles></mesh>"),e.push("</object>")}e.push("</resources>"),e.push("<build>");for(let s=0;s<n.length;s+=1)e.push(`<item objectid="${s+1}"/>`);return e.push("</build>"),e.push("</model>"),e.join(`
`)}async function vM(n,e={}){const t=new TextEncoder,i=[{path:"[Content_Types].xml",data:t.encode(_M)},{path:"_rels/.rels",data:t.encode(xM)},{path:"3D/3dmodel.model",data:t.encode(bM(n))}];return Ld(i,e)}function MM(n,e=`cycloidal_assembly_${si()}.3mf`){const t=Po(n);return t.length===0?Promise.reject(new Error('No visible parts to export (try "Show all" first)')):Hn(e,async()=>new Blob([await vM(t)],{type:"model/3mf"}))}function EM(n){const e=new Tn;e.makeEmpty();let t=!1;for(const i of n)i.isEmpty()||(e.union(i),t=!0);return t?e:new Tn}const Ra=1e-9;function SM(n){const e=Nt(n),t=ue(n,"Rm",2.5),i=ue(n,"e",2),s=ve(n,"sleeve_inner")??t+3,r=t+pn(n),o=i+s<=r+Ra,a=i+r<=s+Ra,c=i>=s+r-Ra;if(o||!a&&!c)return null;const l=[];for(let u=0;u<e.numPlates;u+=1){const h=md(u,e.numPlates),d=Xt(ot(s),i*Math.cos(h),i*Math.sin(h));l.push(dn(fd(e,u),[c?{contour:d,thickness:e.plateThickness}:{contour:d,holes:[ot(r)],thickness:e.plateThickness}]))}return Dt(l)}const wM=10,TM=5;function AM(n,e){const t=Ql(n),i=ve(n,"end_plate_hight")??wM,s=pn(n),r=Math.trunc(ue(n,"pin_fig",0));return{outerRadius:ue(n,"outer_housing_radius",54),boreRadius:(ve(n,"wide_or")??30)+s,thickness:i,zStart:e==="output"?t-i:-t,cboreRadius:ue(n,"D",80)/2-ue(n,"p",5),cboreDepth:TM,pins:r===0?Ai(Math.trunc(ue(n,"N",10)),ue(n,"D",80)/2,(ve(n,"housing_pins")??ue(n,"d",10)/2)+.1+s):[]}}function Nd(n,e){const t=AM(n,e),i=ec(n),s=Ai(i.count,i.boltBc,i.holeRadius+pn(n)),r=t.pins,o={x:0,y:0,radius:t.boreRadius},a={x:0,y:0,radius:t.cboreRadius},c=Math.min(Math.max(t.cboreDepth,0),t.thickness),l=t.cboreRadius>t.boreRadius+1e-9&&c>1e-12;let u;return l?c>=t.thickness-1e-12?u=[{outer:t.outerRadius,holes:[a,...s,...r],thickness:t.thickness}]:e==="output"?u=[{outer:t.outerRadius,holes:[a,...s,...r],thickness:c},{outer:t.outerRadius,holes:[o,...s,...r],thickness:t.thickness-c}]:u=[{outer:t.outerRadius,holes:[o,...s,...r],thickness:t.thickness-c},{outer:t.outerRadius,holes:[a,...s,...r],thickness:c}]:u=[{outer:t.outerRadius,holes:[o,...s,...r],thickness:t.thickness}],sr(t.zStart,u)}function RM(n){return Nd(n,"output")}function CM(n){return Nd(n,"input")}function PM(n){if(!ys(n.show_output_pins))return null;const e=Mb(n),t=pn(n),i={x:0,y:0,radius:e.boreRadius+t},s=Ai(e.pinCount,e.pinBc,e.pinRadius+t),r=[{outer:e.outerOuterRadius,holes:[i],thickness:e.outerHeight},{outer:e.innerOuterRadius,holes:[i,...s],thickness:e.innerHeight}];return sr(e.zStart,r)}function LM(n){const e=ue(n,"Rm",2.5),t=ve(n,"fpmi_r24")??24,i=ve(n,"fpmi_r2")??2,s=ve(n,"fpmi_bcd")??8.5,r=Math.max(0,Math.trunc(ve(n,"fpmi_hole_count")??6)),o=Math.max(ve(n,"fpmi_high01")??3,0),a=Math.max(ve(n,"fpmi_high02")??2,0),c=e,l=ve(n,"offset_drive_high01")??5,u=ve(n,"offset_drive_high02")??4,h=Math.min(Math.max(ve(n,"offset_drive_outer")??12,c+1),t-1),{inputZ0:d}=Nt(n),g=d-(l+u)-(o+a),_=pn(n),m={x:0,y:0,radius:c+_},f=Ai(r,s,i+_),y=[{outer:t,holes:[m,...f],thickness:o},{outer:h,holes:[m,...f],thickness:a}];return sr(g,y)}function IM(n){const e=ue(n,"Rd",20),t=ue(n,"p",5),i=ue(n,"Rm",2.5),s=ve(n,"radius_two")??e+t-1,r=ve(n,"fp_out_thickness")??5,o=i+ue(n,"e",2)+3,a=pn(n);let c=(ve(n,"radius_one")??(ve(n,"sleeve_outer")??o)+1)+a,l=ve(n,"fp_out_r14_depth")??2;const u=i+a,h=Math.max(0,Math.trunc(ve(n,"fp_out_hole_count")??6)),d=ve(n,"fp_out_hole_pitch")??18,p=(ve(n,"fp_out_hole_radius")??2.5)+a;c=Math.max(c,u+1),c=Math.min(c,s-1),l=Math.min(Math.max(l,0),r);const g=Nt(n).outputZ0+rr(n).thickness,_=Ai(h,d,p,Math.PI/6),m=[];if(l>1e-6){m.push({outer:s,holes:[{x:0,y:0,radius:c},..._],thickness:l});const f=r-l;f>1e-12&&m.push({outer:s,holes:[{x:0,y:0,radius:u},..._],thickness:f})}else m.push({outer:s,holes:[{x:0,y:0,radius:u},..._],thickness:r});return sr(g,m)}function gi(n,e,t){const i=new Float64Array(t);if(t<=0)return i;if(t===1)return i[0]=n,i;const s=(e-n)/(t-1);for(let r=0;r<t;r+=1)i[r]=r*s+n;return i[t-1]=e,i}function Fd(n,e,t,i,s){const r=Number(n),o=Number(e),a=Number(t),c=Number(i),l=(r+o)/o,u=new Float64Array(s.length),h=new Float64Array(s.length);for(let d=0;d<s.length;d+=1){const p=s[d],g=Math.cos(p),_=Math.sin(p),m=Math.cos(l*p),f=Math.sin(l*p),y=(r+o)*g-a*m,v=(r+o)*_-a*f,x=(r+o)*(-_+a/o*f),T=(r+o)*(g-a/o*m),M=Math.sqrt(x*x+T*T);u[d]=y+c/M*-T,h[d]=v+c/M*x}return{x:u,y:h}}function Ud(n,e,t,i,s){const r=Number(n),o=Number(e),a=Number(t),c=Number(i),l=r+o,u=l/o,h=u*(l/(u+1)),d=l/(u+1),p=(h+d)/d,g=new Float64Array(s.length),_=new Float64Array(s.length);for(let m=0;m<s.length;m+=1){const f=s[m],y=Math.cos(f),v=Math.sin(f),x=Math.cos(p*f),T=Math.sin(p*f),M=(h+d)*y-a*x,R=(h+d)*v-a*T,P=(h+d)*(-v+a/d*T),S=(h+d)*(y-a/d*x),E=Math.sqrt(P*P+S*S);g[m]=M+c/E*-S,_[m]=R+c/E*P}return{x:g,y:_}}function Od(n,e,t){const i=n.length,s=new Float64Array(i);for(let u=1;u<i;u+=1)s[u]=s[u-1]+Math.hypot(n[u]-n[u-1],e[u]-e[u-1]);const r=s[i-1],o=new Float64Array(t),a=new Float64Array(t),c=r/t;let l=0;for(let u=0;u<t;u+=1){const h=u*c;for(;l+1<i-1&&s[l+1]<=h;)l+=1;const d=s[l],p=s[l+1],g=p>d?(h-d)/(p-d):0;o[u]=n[l]+(n[l+1]-n[l])*g,a[u]=e[l]+(e[l+1]-e[l])*g}return{x:o,y:a}}function DM(n,e,t){const i=e.length,s=Float64Array.from(n),r=Float64Array.from(e),o=Float64Array.from(t);for(let l=0;l<i;l+=1){let u=l,h=Math.abs(s[l*i+l]);for(let p=l+1;p<i;p+=1){const g=Math.abs(s[p*i+l]);g>h&&(h=g,u=p)}if(h<=0)return null;if(u!==l){for(let _=l;_<i;_+=1){const m=s[l*i+_];s[l*i+_]=s[u*i+_],s[u*i+_]=m}const p=r[l];r[l]=r[u],r[u]=p;const g=o[l];o[l]=o[u],o[u]=g}const d=s[l*i+l];for(let p=l+1;p<i;p+=1){const g=s[p*i+l]/d;if(g!==0){for(let _=l;_<i;_+=1)s[p*i+_]=s[p*i+_]-g*s[l*i+_];r[p]=r[p]-g*r[l],o[p]=o[p]-g*o[l]}}}const a=new Float64Array(i),c=new Float64Array(i);for(let l=i-1;l>=0;l-=1){let u=r[l],h=o[l];for(let p=l+1;p<i;p+=1)u-=s[l*i+p]*a[p],h-=s[l*i+p]*c[p];const d=s[l*i+l];a[l]=u/d,c[l]=h/d}return{mx:a,my:c}}function Bd(n,e,t){const i=n.length;if(i<4||t<3)return null;const s=new Float64Array(i+1);for(let M=1;M<i;M+=1)s[M]=s[M-1]+Math.hypot(n[M]-n[M-1],e[M]-e[M-1]);s[i]=s[i-1]+Math.hypot(n[0]-n[i-1],e[0]-e[i-1]);const r=new Float64Array(i);for(let M=0;M<i;M+=1)if(r[M]=(M+1<i?s[M+1]:s[i])-s[M],!(r[M]>1e-12))return null;const o=s[i],a=new Float64Array(4);for(let M=0;M<4;M+=1){let R=1;for(let P=0;P<4;P+=1)P!==M&&(R*=s[M]-s[P]);a[M]=1/R}const c=new Float64Array(4);let l=0;for(let M=1;M<4;M+=1)l+=1/(s[0]-s[M]);c[0]=l;for(let M=1;M<4;M+=1)c[M]=a[M]/a[0]/(s[0]-s[M]);let u=0,h=0;for(let M=0;M<4;M+=1)u+=n[M]*c[M],h+=e[M]*c[M];const d=new Float64Array(i*i),p=new Float64Array(i),g=new Float64Array(i);d[0]=1,p[0]=u,g[0]=h;for(let M=1;M<i;M+=1){const R=M+1<i?M+1:0;d[M*i+M-1]=r[M],d[M*i+M]=2*(r[M]+r[M-1]),d[M*i+R]=r[M-1];const P=n[M]-n[M-1],S=e[M]-e[M-1],E=n[R]-n[M],C=e[R]-e[M];p[M]=3*(r[M]*P/r[M-1]+r[M-1]*E/r[M]),g[M]=3*(r[M]*S/r[M-1]+r[M-1]*C/r[M])}const _=DM(d,p,g);if(_===null)return null;const{mx:m,my:f}=_,y=new Float64Array(t),v=new Float64Array(t),x=o/t;let T=0;for(let M=0;M<t;M+=1){const R=M*x;for(;T<i-1&&s[T+1]<=R;)T+=1;const P=T,S=P+1<i?P+1:0,E=r[P],C=(R-s[P])/E,U=C*C,H=(1-C)*(1-C)*(1+2*C),O=C*(1-C)*(1-C),z=U*(3-2*C),Y=U*(C-1);y[M]=H*n[P]+O*E*m[P]+z*n[S]+Y*E*m[S],v[M]=H*e[P]+O*E*f[P]+z*e[S]+Y*E*f[S]}return{x:y,y:v}}const NM=1440,FM=720,Ju=2048,UM=2*Math.PI/Eo;function Js(n){return Math.max(1,Math.ceil(n/UM-1e-9))}function ac(n){const e=Math.trunc(ue(n,"num_plates",1)),t=ue(n,"plate_thickness",5),i=ue(n,"spacer_ring",1);return e*t+(e-1)*i}function kd(n){return Math.max(-1,Math.min(1,n))}function Bs(n,e){return{x:n*Math.cos(e),y:n*Math.sin(e)}}function OM(n,e,t,i){const s=(e*e+n*n-t*t)/(2*e*n),r=Math.acos(kd(s)),o=Math.atan2(n*Math.sin(r),n*Math.cos(r)-e),a=2*Math.PI/i,c=a-2*r,l=2*o;if(!(c>0)||!(l>0))return null;const u=Js(c),h=Js(l),d=[];for(let p=0;p<i;p+=1){const g=p*a,_=g+a;for(let f=0;f<=u;f+=1)p>0&&f===0||d.push(Bs(n,g+r+c*f/u));const m=Bs(e,_);for(let f=1;f<=h;f+=1){if(p===i-1&&f===h)continue;const y=-o+l*f/h;d.push({x:m.x+t*Math.cos(_+y),y:m.y+t*Math.sin(_+y)})}}return d}const Pl=1e-9;function BM(n,e,t,i,s,r,o){const a=t-n,c=i-e,l=n-s,u=e-r,h=a*a+c*c;if(h===0)return[];const d=2*(l*a+u*c),p=l*l+u*u-o*o,g=d*d-4*h*p;if(!(g>0))return[];const _=Math.sqrt(g),m=[];for(const f of[(-d-_)/(2*h),(-d+_)/(2*h)])f>Pl&&f<1-Pl&&m.push(f);return m}function Qu(n,e){const t=n.x-e.x,i=n.y-e.y;return t*t+i*i<e.radius*e.radius}function eh(n){let e=0;const t=[];for(let s=1;s<n.length;s+=1){const r=Math.hypot(n[s].x-n[s-1].x,n[s].y-n[s-1].y);t.push(r),e+=r}let i=e/2;for(let s=0;s<t.length;s+=1){const r=t[s];if(i<=r||s===t.length-1){const o=r>0?i/r:0;return{x:n[s].x+(n[s+1].x-n[s].x)*o,y:n[s].y+(n[s+1].y-n[s].y)*o}}i-=r}return n[0]}function kM(n,e){const t=[];for(let i=0;i<n.length;i+=1){const s=n[i],r=n[(i+1)%n.length];for(const o of BM(s.x,s.y,r.x,r.y,e.x,e.y,e.radius))t.push({seg:i,t:o,point:{x:s.x+(r.x-s.x)*o,y:s.y+(r.y-s.y)*o}})}return t.length===0?t:t.length!==2?null:(t.sort((i,s)=>i.seg-s.seg||i.t-s.t),t)}function th(n,e,t){const i=[e.point];let s=e.seg;for(;s!==t.seg;)s=(s+1)%n.length,i.push(n[s]);return i.push(t.point),i}function zM(n){const e=n%(2*Math.PI);return e<0?e+2*Math.PI:e}function HM(n,e,t){const i=th(n,t[0],t[1]),s=th(n,t[1],t[0]),r=!Qu(eh(i),e),o=!Qu(eh(s),e);if(r===o)return null;const a=r?i:s,c=a[0],l=a[a.length-1],u=Math.atan2(c.y-e.y,c.x-e.x),h=Math.atan2(l.y-e.y,l.x-e.x),d=zM(h-u),p={x:e.x+e.radius*Math.cos(u+d/2),y:e.y+e.radius*Math.sin(u+d/2)},g={x:e.x+e.radius*Math.cos(h+(2*Math.PI-d)/2),y:e.y+e.radius*Math.sin(h+(2*Math.PI-d)/2)},_=!ao(p,n),m=!ao(g,n);if(_===m)return null;const f=_?d:2*Math.PI-d,y=_?-1:1,v=Js(f),x=[...a];for(let T=1;T<v;T+=1){const M=h+y*f*T/v;x.push({x:e.x+e.radius*Math.cos(M),y:e.y+e.radius*Math.sin(M)})}return x}function GM(n,e){let t=null;for(let s=0;s<n.length;s+=1){const r=kM(n[s],e);if(r===null)return null;if(r.length>0){if(t!==null)return null;t={index:s,crossings:[r[0],r[1]]}}}if(t===null){for(const s of n)if(ao({x:e.x,y:e.y},s))return n;return[...n,Xt(ot(e.radius),e.x,e.y)]}const i=HM(n[t.index],e,t.crossings);return i===null?null:n.map((s,r)=>r===t.index?i:s)}function lc(n,e){let t=n.map(i=>[...i]);for(const i of e){const s=GM(t,i);if(s===null)return null;t=s}return t}function cc(n,e){const{count:t,boltBc:i,holeRadius:s}=ec(n),r=s+pn(n);return t<1?[]:!(i>0)||!(r>0)||i+r>e-Pl?null:Ai(t,i,r)}function VM(n){const e=ue(n,"N",10),t=ue(n,"D",80)/2,i=Math.max(3,Math.trunc(e)),s=ue(n,"outer_housing_radius",54),r=ac(n);if(!(r>0)||!(t>0))return null;const o=ue(n,"d",10),a=ve(n,"housing_pins")??o*.5,c=ve(n,"offset_outer_pins")??a;if(!(c>0))return null;let l=ve(n,"inner_housing_radius")??t;Math.abs(t-c)<l&&l<t+c||(l=t);const u=2*t*Math.sin(Math.PI/i);if(2*c>=u)return null;const h=t+1.5;if(!(s>h)||!(t+c<s))return null;let d;if(t+c<=h+1e-9)d=ot(h);else{const _=l<=h?h:l,m=OM(_,t,c,i);if(m===null)return null;d=m}const p=cc(n,s);if(p===null)return null;const g=lc([d],p);return g===null?null:dn(-r/2,[{contour:ot(s),holes:g,thickness:r}])}function WM(n){const e=ue(n,"N",10),t=ue(n,"D",80)/2,i=ue(n,"e",2),s=ue(n,"outer_housing_radius",54),r=ac(n),o=t/e,a=ue(n,"d",10)/2;if(!(r>0)||!(o>0)||!(s>0))return null;const c=(e-1)*(t/e),l=a-i,u=gi(0,2*Math.PI,NM),h=Ud(c,o,i,l,u),d=Od(h.x,h.y,FM),p=Bd(d.x,d.y,Ju);if(p===null)return null;const g=[];let _=1/0,m=0;for(let v=0;v<Ju;v+=1){const x=p.x[v],T=p.y[v],M=Math.hypot(x,T);_=Math.min(_,M),m=Math.max(m,M),g.push({x,y:T})}if(!(_>1e-6)||!(m<s-1e-6))return null;const f=cc(n,s);if(f===null)return null;const y=lc([g],f);return y===null?null:dn(-r/2,[{contour:ot(s),holes:y,thickness:r}])}function XM(n,e,t){const i=2*Math.PI/t,s=Math.acos(kd((2*n*n-e*e)/(2*n*n))),r=i-2*s;if(!(r>0))return null;const o=Bs(n,s),a=Math.atan2(o.y,o.x-n),c=Math.atan2(-o.y,o.x-n);let l=c-a;l<=0&&(l+=2*Math.PI);const u=Js(r),h=Js(l),d=[];for(let p=0;p<t;p+=1){const g=p*i;for(let f=0;f<=u;f+=1)p>0&&f===0||d.push(Bs(n,g+s+r*f/u));const _=g+i,m=Bs(n,_);for(let f=1;f<=h;f+=1){if(p===t-1&&f===h)continue;const y=_+c-l*f/h;d.push({x:m.x+e*Math.cos(y),y:m.y+e*Math.sin(y)})}}return d}function $M(n){const e=Math.trunc(ue(n,"N",10)),t=ue(n,"D",80)/2,i=ue(n,"d",10)/2,s=ue(n,"outer_housing_radius",54),r=ac(n);if(!(e>=2)||!(t>0)||!(i>0)||!(r>0)||!(s>t+i)||2*i>=2*t*Math.sin(Math.PI/e))return null;const o=XM(t,i,e);if(o===null)return null;const a=cc(n,s);if(a===null)return null;const c=lc([o],a);return c===null?null:dn(-r/2,[{contour:ot(s),holes:c,thickness:r}])}function YM(n){const{count:e,boltBc:t,screwRadius:i}=ec(n);if(e<=0||i<=0)return null;const s=Ql(n),r=-(s+2.5),o=2*(s+2.5),a=[];for(let c=0;c<e;c+=1){const l=2*c*Math.PI/e;a.push(dn(r,[{contour:Xt(ot(i),t*Math.cos(l),t*Math.sin(l)),thickness:o}]))}return Dt(a)}function jM(n){const e=Math.trunc(ue(n,"N",10)),t=ue(n,"D",80)/2,i=ve(n,"housing_pins")??ue(n,"d",10)/2;if(e<=0||i<=0)return null;const s=Ql(n)*2,r=-s/2,o=[];for(let a=0;a<e;a+=1){const c=2*a*Math.PI/e;o.push(dn(r,[{contour:Xt(ot(i),t*Math.cos(c),t*Math.sin(c)),thickness:s}]))}return Dt(o)}function KM(n){const e=ue(n,"Rm",2.5),{zStart:t,zEnd:i}=vb(n);return dn(t,[{contour:ot(e),thickness:i-t}])}function zd(n){const e=ue(n,"Rm",2.5),t=Math.max(ve(n,"input_inner_bearing")??e,e+1),i=Math.max(ve(n,"offset_drive_outer")??12,e+1),s=ve(n,"offset_drive_high01")??5,r=ve(n,"offset_drive_high02")??4;return{bore:e,rInner:t,rOuter:i,hInner:s,hOuter:r}}function qM(n){const{bore:e,rInner:t,rOuter:i,hInner:s,hOuter:r}=zd(n),o=Nt(n).outputZ0,a=e+pn(n);return hd(o,[{outer:t,inner:a,thickness:s},{outer:i,inner:a,thickness:r}])}function ZM(n){const{bore:e,rInner:t,rOuter:i,hInner:s,hOuter:r}=zd(n),o=Nt(n).inputZ0-s-r,a=e+pn(n);return hd(o,[{outer:i,inner:a,thickness:r},{outer:t,inner:a,thickness:s}])}function JM(n){if(!ys(n.show_output_pins))return null;const e=Nt(n),t=Math.trunc(ue(n,"n",6)),i=ue(n,"Rd",20),s=ve(n,"output_pins")??ue(n,"p",5);if(t<=0||s<=0)return null;const r=Math.max(5,e.plateThickness),o=e.inputZ0-r,a=e.outputZ0+r-o,c=[];for(let l=0;l<t;l+=1){const u=2*l*Math.PI/t;c.push(dn(o,[{contour:Xt(ot(s),i*Math.cos(u),i*Math.sin(u)),thickness:a}]))}return Dt(c)}const QM=1440,eE=48,nh=2048;function tE(n){const e=Math.trunc(ue(n,"num_plates",1));if(e<=0)return[];const t=ue(n,"N",10),i=ue(n,"Rd",20),s=ue(n,"p",5),r=ue(n,"e",2),o=ue(n,"plate_thickness",5);if(!(o>0)||!(t>=2))return null;const a=ue(n,"D",80)/2,c=a/t,l=(t-1)*(a/t),u=ue(n,"d",10)/2,h=ue(n,"clearance",.5),d=u+h;if(!(c>0)||!(d>0))return null;const p=gi(0,2*Math.PI,QM),g=Fd(l,c,r,d,p),_=Od(g.x,g.y,eE),m=Bd(_.x,_.y,nh);if(m===null)return null;const f=[];for(let E=0;E<nh;E+=1)f.push({x:m.x[E],y:m.y[E]});const y=ue(n,"Rm",2.5),v=(ve(n,"sleeve_outer")??y+r+3)+pn(n);if(!(v>0))return null;const x=ys(n.show_output_pins),T=Math.trunc(ue(n,"n",6)),M=s+r;let R=v;if(x&&T>0){if(!(M>0)||i-(v+M)<1e-9||T>=2&&2*i*Math.sin(Math.PI/T)-2*M<1e-9)return null;R=Math.max(R,i+M)}let P=1/0;for(const E of f){const C=Math.hypot(E.x,E.y);C<P&&(P=C)}if(!(R<P-1e-6))return null;const S=[];for(let E=0;E<e;E+=1){const C=E*(2*Math.PI/e),U=3*Math.PI/(t-1)-Math.PI/3+C/(t-1),H=[ot(v)];if(x)for(let O=0;O<T;O+=1){const z=2*O*Math.PI/T+U;H.push(Xt(ot(M),i*Math.cos(z),i*Math.sin(z)))}S.push(dn(0,[{contour:f,holes:H,thickness:o}]))}return S}function nE(n){const e=rr(n),t=ue(n,"Rd",20),i=pn(n),s={x:0,y:0,radius:e.boreRadius+i},r=[s];if(ys(n.show_output_pins)){const a=Math.max(0,Math.trunc(ue(n,"n",6))),c=ve(n,"output_pins")??ue(n,"p",5);r.push(...Ai(a,t,c+i))}const o=[{outer:e.bottomOuterRadius,holes:r,thickness:e.bottomHeight},{outer:e.topOuterRadius,holes:[s],thickness:e.topHeight}];return sr(Nt(n).outputZ0,o)}const iE=tE,sE=Object.freeze({ring_pin_bearing_outer_ring:qb,ring_pin_bearing_balls:Zb,output_pin_bearing_outer_ring:iv,output_pin_bearing_balls:sv}),rE=Object.freeze({input_bearing_outer_ring:Ib,input_bearing_balls:Db,input_bearing_inner_ring:Nb,shaft:KM,eccentric_sleeves:SM,bearing_outer_ring:Tb,bearing_balls:Lb,bearing_inner_ring:Ab,output_bearing_outer_ring:Fb,output_bearing_balls:Ub,output_bearing_inner_ring:Ob,offset_drive1:qM,offset_drive2:ZM,wide_bearing_top_outer_ring:Bb,wide_bearing_top_balls:kb,wide_bearing_top_inner_ring:zb,wide_bearing_bottom_outer_ring:Hb,wide_bearing_bottom_balls:Gb,wide_bearing_bottom_inner_ring:Vb,output_flange:nE,flange_plate_input:PM,flange_plate_output:IM,flange_plate_motor_input:LM,end_plate_output:RM,end_plate_input:CM,housing_bolts:YM,out_pins:JM,housing_pins:jM,ring_pin_spacers:Yb,ring_pin_bearing_outer_ring:jb,ring_pin_bearing_balls:Kb,ring_pin_bearing_inner_ring:Jb,out_pin_spacers:Qb,output_pin_bearing_outer_ring:ev,output_pin_bearing_balls:tv,output_pin_bearing_inner_ring:nv,housing:VM,housing_lobed:WM,housing_with_pins:$M});function ih(n){return{color:n.resolvedColor,material:n.material,smoothShading:n.smoothShading,opacity:n.opacity}}function oE(n,e,t,i=1){const s=e?ad[e]:void 0;return s?new xm({color:n,metalness:s.metallic,roughness:s.roughness,flatShading:!t,transparent:i<1,opacity:i,depthWrite:i>=1,envMapIntensity:1}):new ro({color:n,flatShading:!t,transparent:i<1,opacity:i,depthWrite:i>=1})}function aE(n,e,t,i,s,r){const o=oE(r.color,r.material,r.smoothShading,r.opacity),a=new kt(e,o);return a.name=n,a.castShadow=!0,a.receiveShadow=!0,{object:a,box:t,triangles:i,vertices:s}}function lE(n,e,t){const i=new Kt;i.setAttribute("position",new Lt(e.positions,3)),i.setAttribute("normal",new Lt(e.normals,3)),i.setIndex(new Vl(e.indices,1));const s=bb(e),r=new Tn(new N(s.min[0],s.min[1],s.min[2]),new N(s.max[0],s.max[1],s.max[2]));return aE(n,i,r,e.triangleCount,e.vertexCount,t)}function sh(){return new Promise(n=>{setTimeout(n,0)})}const rh=6;async function cE(n){const e=performance.now(),t=n.onProgress??(()=>{}),i=n.params,s=n.pinFig??0;t("Building geometry (TS)...");const r=new _i;r.name="assembly";const o=new Map,a=new Map,c=[],l=[];let u=0,h=0;const d=(_,m,f)=>{const y=lE(_,m,f);o.set(_,y.object),a.set(_,y.box),u+=y.triangles,h+=y.vertices,t(`Building ${_}: ${y.triangles.toLocaleString("en-US")} triangles`)};let p=0;for(const _ of Si){const m=sE[_.key];if(m){const v=m(i);if(v===null||v.length===0){c.push(_.key);continue}Ks(_,s)||l.push(_.key);for(let x=0;x<v.length;x+=1)d(`${_.key}[${x}]`,v[x],ih(_)),(p+=1)>=rh&&(p=0,await sh());continue}const f=rE[_.key],y=f?f(i):null;if(y===null){c.push(_.key);continue}Ks(_,s)||l.push(_.key),d(_.key,y,ih(_)),(p+=1)>=rh&&(p=0,await sh())}const g=iE(i);if(g===null)c.push(wi),t("Skipping plates (this parameter set cannot build them)");else for(let _=0;_<g.length;_+=1)d(`${wi}[${_}]`,g[_],{color:Mo(_),material:xi.material,smoothShading:xi.smoothShading,opacity:xi.opacity});for(const _ of o.values())r.add(_);return{group:r,meshes:o,boxes:a,totalTriangles:u,totalVertices:h,skippedByParams:c,hiddenByPinFig:l,elapsedMs:Math.round(performance.now()-e)}}function Ll(n){return EM(n.boxes.values())}const uE=.35,hE=13204298,oh=400,Ca=200,ah=13421772,dE=30,lh=80;function pE(n,e){const t=new _i,i=new us({colorWrite:!1,depthWrite:!1,depthTest:!1,stencilWrite:!0,stencilFunc:eo,clippingPlanes:[e]});i.side=$t,i.stencilFail=Fo,i.stencilZFail=Fo,i.stencilZPass=Fo;const s=new kt(n,i);s.renderOrder=1,t.add(s);const r=new us({colorWrite:!1,depthWrite:!1,depthTest:!1,stencilWrite:!0,stencilFunc:eo,clippingPlanes:[e]});r.side=kn,r.stencilFail=Uo,r.stencilZFail=Uo,r.stencilZPass=Uo;const o=new kt(n,r);return o.renderOrder=1,t.add(o),t}class fE{scene;controls;clippingPlane=new Fn(new N(1,0,0),0);assembly=null;pieces=[];edgesBuilt=!1;clipMode=!1;wasPlaying=!1;capPlane=null;helper;grabQuad;raycaster=new Nm;pointerNdc=new ke;dragging=!1;lastPoint=null;lastMouse=new ke;planeListener=null;modeListener=null;constructor(e,t){this.scene=e,this.controls=t,this.helper=new Um(this.clippingPlane,Ca,ah),this.helper.name="clip-widget",this.helper.visible=!1,this.scene.keepAcrossReload(this.helper),this.grabQuad=new kt(new ps(Ca,Ca),new us({color:ah,transparent:!0,opacity:.08,side:ln,depthWrite:!1})),this.grabQuad.name="clip-grab",this.grabQuad.visible=!1,this.scene.keepAcrossReload(this.grabQuad);const i=this.scene.renderer.domElement;i.addEventListener("pointerdown",this.onPointerDown,{capture:!0}),i.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),this.controls.setVisibilityListener(()=>this.refreshClipVisibility())}onPointerDown=e=>{if(!this.clipMode||e.button!==0||!this.grabQuad.visible||(this.raycaster.setFromCamera(this.castNdc(e),this.scene.camera),this.raycaster.intersectObject(this.grabQuad,!1).length===0))return;const t=this.raycaster.ray.intersectPlane(this.clippingPlane,new N);t&&(this.dragging=!0,this.lastPoint=t,this.lastMouse.set(e.clientX,e.clientY),this.scene.controls.enabled=!1,this.scene.renderer.domElement.setPointerCapture(e.pointerId),e.preventDefault(),e.stopPropagation())};onPointerMove=e=>{if(!this.clipMode)return;if(this.raycaster.setFromCamera(this.castNdc(e),this.scene.camera),!this.dragging||!this.lastPoint){const r=this.raycaster.intersectObject(this.grabQuad,!1).length>0;this.scene.renderer.domElement.style.cursor=r?"grab":"";return}const t=e.clientX-this.lastMouse.x,i=e.clientY-this.lastMouse.y;if(t===0&&i===0)return;this.lastMouse.set(e.clientX,e.clientY);const s=this.mouseDeltaToPlaneStep(t,i);s!==0&&(this.movePlaneBy(s),this.lastPoint.addScaledVector(this.clippingPlane.normal,s),e.preventDefault())};mouseDeltaToPlaneStep(e,t){if(!this.lastPoint)return 0;const i=this.scene.renderer.domElement.getBoundingClientRect(),s=this.lastPoint,r=this.projectToScreen(s,i),o=this.projectToScreen(s.clone().addScaledVector(this.clippingPlane.normal,1),i),a=o.x-r.x,c=o.y-r.y,l=a*a+c*c;if(l<1e-6)return 0;let u=(e*a+t*c)/l;return Math.abs(u)>lh&&(u=Math.sign(u)*lh),u}projectToScreen(e,t){const i=e.clone().project(this.scene.camera);return new ke((i.x*.5+.5)*t.width,(.5-i.y*.5)*t.height)}onPointerUp=()=>{this.dragging&&(this.dragging=!1,this.lastPoint=null,this.scene.controls.enabled=!0)};castNdc(e){const t=this.scene.renderer.domElement.getBoundingClientRect();return this.pointerNdc.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.pointerNdc}get planePosition(){return-this.clippingPlane.constant}setPlanePosition(e){this.movePlaneBy(e-this.planePosition)}flipPlane(){this.clippingPlane.normal.negate(),this.clippingPlane.constant=-this.clippingPlane.constant,this.syncPlaneVisuals(),this.reportPlane()}resetPlane(){const e=this.axisOrigin();this.clippingPlane.normal.set(1,0,0),this.clippingPlane.constant=-e.dot(this.clippingPlane.normal),this.syncPlaneVisuals(),this.reportPlane()}axisOrigin(){const e=new N,t=this.assembly?.boxes.get("housing");if(t){const i=t.getCenter(new N);e.x=i.x,e.y=i.y}if(this.assembly){const i=Ll(this.assembly);i.isEmpty()||(e.z=i.getCenter(new N).z)}return e}movePlaneBy(e){this.clippingPlane.constant-=e,this.syncPlaneVisuals(),this.reportPlane()}reportPlane(){this.planeListener?.()}syncPlaneVisuals(){const e=this.clippingPlane.coplanarPoint(new N),t=new zn().setFromUnitVectors(new N(0,0,1),this.clippingPlane.normal);for(const i of[this.capPlane,this.grabQuad])i&&(i.position.copy(e).addScaledVector(this.clippingPlane.normal,-.05),i.quaternion.copy(t))}attachAssembly(e){this.clipMode&&this.onToggleClip(!1),this.clearPieces(),this.assembly=e,this.edgesBuilt=!1,this.scene.renderer.localClippingEnabled=!0,this.buildPieces(e),this.buildCap(e),this.resetPlane()}clearPieces(){for(const e of this.pieces)this.scene.scene.remove(e.body),mE(e.body),e.edges&&(this.scene.scene.remove(e.edges),e.edges.geometry.dispose(),e.edges.material.dispose());this.pieces=[],this.capPlane&&(this.scene.scene.remove(this.capPlane),this.capPlane.geometry.dispose(),this.capPlane.material.dispose(),this.capPlane=null)}buildPieces(e){const t=[];for(const s of Si){if(e.meshes.has(s.key)){t.push({key:s.key,group:s.clipGroup,module:s.module,color:s.resolvedColor});continue}for(let r=0;;r+=1){const o=`${s.key}[${r}]`;if(!e.meshes.has(o))break;t.push({key:o,group:s.clipGroup,module:s.module,color:s.resolvedColor})}}for(const s of e.meshes.keys()){const r=Tl(s);r!==null&&t.push({key:s,group:"common",module:xi.module,color:Mo(r)})}const i=this.controls.kinematics.currentGeometry;for(const s of t){const r=e.meshes.get(s.key),o=new ro({color:s.color,metalness:0,roughness:.9,flatShading:!0,clipShadows:!0,clippingPlanes:[this.clippingPlane]}),a=new kt(r.geometry,o);if(a.name=`clip:${s.key}`,a.visible=!1,a.castShadow=!0,a.receiveShadow=!0,Tl(s.key)!==null||Al(s.key)!==null){const l=uo(s.key,i,{modeFig:0,frame:0,explode:0});a.position.set(l.x,l.y,l.z),a.rotation.z=l.rotZ}const c=pE(r.geometry,this.clippingPlane);a.add(c),this.scene.add(a),this.pieces.push({...s,body:a,stencil:c,edges:null})}}ensureEdges(){if(!this.edgesBuilt){for(const e of this.pieces){const t=new jh(e.body.geometry,dE),i=new _s({color:Cd(e.color),linewidth:2,clippingPlanes:[this.clippingPlane]}),s=new yo(t,i);s.name=`clip-edges:${e.key}`,s.position.copy(e.body.position),s.rotation.z=e.body.rotation.z,s.visible=!1,this.scene.add(s),e.edges=s}this.edgesBuilt=!0}}buildCap(e){const t=Ll(e),s=(t.isEmpty()?100:Math.max(t.getBoundingSphere(new Mi).radius,10))*2.4,r=new ps(s,s),o=new ro({color:hE,metalness:0,roughness:.9,side:ln,stencilWrite:!0,stencilFunc:ef,stencilRef:0,stencilFail:No,stencilZFail:No,stencilZPass:No}),a=new kt(r,o);a.name="clip-cap",a.renderOrder=2,a.visible=!1,this.scene.add(a),this.capPlane=a}get enabled(){return this.clipMode}setModeListener(e){this.modeListener=e}setPlaneListener(e){this.planeListener=e}onToggleClip(e){if(e!==this.clipMode){if(e&&this.pieces.length===0){this.scene.report("⚠️ No parts for section mode yet (waiting for mesh)");return}if(this.clipMode=e,e)this.ensureEdges(),this.wasPlaying=this.controls.playing,this.controls.kinematics.pause(),this.controls.setMainActorsVisible(!1),this.scene.setBrightnessBoost(uE),this.resetPlane(),this.refreshClipVisibility(),this.helper.visible=!0,this.grabQuad.visible=!0,this.capPlane&&(this.capPlane.visible=!0),this.scene.report(`🪚 Section Mode: On · ${this.pieces.filter(t=>t.body.visible).length} parts · plane ${this.planePosition.toFixed(1)} mm`);else{for(const t of this.pieces)t.body.visible=!1,t.edges&&(t.edges.visible=!1);this.capPlane&&(this.capPlane.visible=!1),this.helper.visible=!1,this.grabQuad.visible=!1,this.scene.renderer.domElement.style.cursor="",this.controls.setMainActorsVisible(!0),this.scene.clearBrightnessBoost(),this.wasPlaying&&(this.controls.kinematics.play(),this.wasPlaying=!1),this.scene.report("Section Mode: Off")}this.modeListener?.()}}refreshClipVisibility(){if(!this.clipMode)return;const e=this.controls.state.pinFig,t={housing:e===0,housing_with_pins:e===2,pins_only:e===0,nonepin:e===1},i=this.controls.state.moduleVisible,s=this.controls.state.showEdges;for(const r of this.pieces){const o=(t[r.group]??!0)&&i[r.module]!==!1;r.body.visible=o,r.edges&&(r.edges.visible=o&&s)}}dispose(){this.onToggleClip(!1),this.clearPieces(),this.scene.scene.remove(this.helper),this.scene.scene.remove(this.grabQuad),this.helper.geometry.dispose(),this.helper.material.dispose(),this.grabQuad.geometry.dispose(),this.grabQuad.material.dispose();const e=this.scene.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDown,{capture:!0}),e.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp)}}function mE(n){n.traverse(e=>{const i=e.material;if(Array.isArray(i))for(const s of i)s.dispose?.();else i?.dispose?.()})}const po=1,uc="cycloid.gearbox.workspace.v1";let Ps;function hc(){if(Ps===void 0){Ps=null;try{const n="__cycloid_probe__";window.localStorage.setItem(n,"1"),window.localStorage.removeItem(n),Ps=window.localStorage}catch{Ps=null}}return Ps}function dc(n){if(typeof n!="object"||n===null)return null;const e=n,t=e.params,i=typeof t=="object"&&t!==null?t:e,s=Object.keys(i).filter(o=>Object.prototype.hasOwnProperty.call(It,o));if(s.length===0)return null;const r={...It};for(const o of s){const a=i[o];if(typeof a=="number"||typeof a=="boolean"||typeof a=="string"){if(typeof It[o]=="number"&&!Number.isFinite(Number(a)))continue;r[o]=a}}return vo(r)}function pc(){const n=hc();if(!n)return null;const e=n.getItem(uc);if(!e)return null;try{const t=JSON.parse(e);if(t.version!==po)return null;const i=dc(t);return i?{version:po,savedAt:typeof t.savedAt=="string"?t.savedAt:"",params:i}:null}catch{return null}}function or(n){const e=hc();if(!e)return null;const t={version:po,savedAt:new Date().toISOString(),params:{...n}};try{return e.setItem(uc,JSON.stringify(t)),t}catch{return null}}function Hd(){hc()?.removeItem(uc)}function gE(n=new Date){const e=t=>String(t).padStart(2,"0");return`cycloid-workspace-${n.getFullYear()}${e(n.getMonth()+1)}${e(n.getDate())}-${e(n.getHours())}${e(n.getMinutes())}.json`}function Gd(n){const e={version:po,savedAt:new Date().toISOString(),params:n};return`${JSON.stringify(e,null,2)}
`}function _E(n){let e;try{e=JSON.parse(n)}catch{throw new Error("The file is not valid JSON")}const t=dc(e);if(!t)throw new Error("No known parameters found in the file (must contain shared-parameters keys)");return t}function xE(n){const e=new Date(n);return Number.isNaN(e.getTime())?n:e.toLocaleString("en-GB",{hour12:!1})}const Zi=Object.freeze({show_output_pins:{key:"show_output_pins",label:"Show Output Pins & Disc Holes",group:"geometry",kind:"boolean",min:null,max:null,step:null,note:"Show disc pin holes + output pins"},mode_fig:{key:"mode_fig",label:"mode_fig",group:"live",kind:"select",min:null,max:null,step:null,options:["Mode 1","Mode 2"],optionValues:[0,1],note:"Mode 1 = Inverted Cycloidal Drive · Mode 2 = Cycloidal Drive (switches instantly)"},fm:{key:"fm",label:"fm",group:"live",kind:"number",min:-100,max:100,step:.1,note:"Disc-pack speed/direction (>0 / <0) — applies instantly, no rebuild"},pin_fig:{key:"pin_fig",label:"pin_fig",group:"live",kind:"select",min:null,max:null,step:null,options:["Housing - Pins","NonePin","Housing + Pins"],optionValues:[0,1,2],note:'Housing type: "Housing - Pins" / "NonePin" / "Housing + Pins" (switches instantly)'},sleeve_outer:{key:"sleeve_outer",label:"Outer Radius Bearing ( 2D - 3D )",group:"geometry",kind:"number",min:1,max:100,step:.1},sleeve_inner:{key:"sleeve_inner",label:"Inner Radius Bearing ( 2D - 3D )",group:"geometry",kind:"number",min:.5,max:100,step:.1},sleeve_hight:{key:"sleeve_hight",label:"Hight Bearing  ( 3D )",group:"geometry",kind:"number",min:.5,max:30,step:.1},radius_one:{key:"radius_one",label:"Radius One",group:"geometry",kind:"number",min:1,max:100,step:.1},radius_two:{key:"radius_two",label:"Radius Two",group:"geometry",kind:"number",min:1,max:100,step:.1},flange_high01:{key:"flange_high01",label:"FlangeHigh01 (Bottom plate)",group:"geometry",kind:"number",min:.5,max:50,step:.1},flange_high02:{key:"flange_high02",label:"FlangeHigh02 (Upper plate)",group:"geometry",kind:"number",min:.5,max:50,step:.1},input_inner_bearing:{key:"input_inner_bearing",label:"Input Inner Bearing",group:"geometry",kind:"number",min:1,max:100,step:.1},input_hight_bearing:{key:"input_hight_bearing",label:"Input Hight Bearing",group:"geometry",kind:"number",min:.5,max:50,step:.1},offset_drive_outer:{key:"offset_drive_outer",label:"Outer Radius Offset",group:"geometry",kind:"number",min:1,max:100,step:.1},offset_drive_high01:{key:"offset_drive_high01",label:"Offset Drive High01 (Ground floor)",group:"geometry",kind:"number",min:.5,max:50,step:.1},offset_drive_high02:{key:"offset_drive_high02",label:"Offset Drive High02 (Upper floor)",group:"geometry",kind:"number",min:.5,max:50,step:.1},wide_or:{key:"wide_or",label:"Wide OR",group:"geometry",kind:"number",min:1,max:100,step:.1},wide_hight:{key:"wide_hight",label:"Wide Hight",group:"geometry",kind:"number",min:.5,max:50,step:.1},end_plate_hight:{key:"end_plate_hight",label:"End Plate Hight",group:"geometry",kind:"number",min:1,max:50,step:.1},hole_count:{key:"hole_count",label:"Hole Count",group:"geometry",kind:"integer",min:1,max:24,step:1},hole_radius:{key:"hole_radius",label:"Hole Radius",group:"geometry",kind:"number",min:.1,max:20,step:.01},bolt_circle:{key:"bolt_circle",label:"Pitch Radius",group:"geometry",kind:"number",min:1,max:200,step:.01},fp_out_hole_count:{key:"fp_out_hole_count",label:"Hole Count",group:"geometry",kind:"integer",min:1,max:24,step:1},fp_out_hole_pitch:{key:"fp_out_hole_pitch",label:"Hole Pitch",group:"geometry",kind:"number",min:1,max:100,step:.01},fp_out_hole_radius:{key:"fp_out_hole_radius",label:"Hole Radius",group:"geometry",kind:"number",min:.1,max:20,step:.01},fp_out_thickness:{key:"fp_out_thickness",label:"Plate Thickness",group:"geometry",kind:"number",min:.5,max:50,step:.1},fp_out_r14_depth:{key:"fp_out_r14_depth",label:"R14 Depth",group:"geometry",kind:"number",min:0,max:50,step:.01},fpmi_r24:{key:"fpmi_r24",label:"Outer Radius",group:"geometry",kind:"number",min:1,max:100,step:1},fpmi_r2:{key:"fpmi_r2",label:"Inner Radius",group:"geometry",kind:"number",min:.1,max:20,step:1},fpmi_bcd:{key:"fpmi_bcd",label:"Pitch Radius",group:"geometry",kind:"number",min:1,max:100,step:1},fpmi_hole_count:{key:"fpmi_hole_count",label:"Hole Count",group:"geometry",kind:"integer",min:1,max:24,step:1},fpmi_thickness:{key:"fpmi_thickness",label:"Plate Thickness",group:"geometry",kind:"number",min:.5,max:50,step:1},fpmi_high01:{key:"fpmi_high01",label:"High of Outer Radius",group:"geometry",kind:"number",min:0,max:50,step:1},fpmi_high02:{key:"fpmi_high02",label:"High of Inner Radius",group:"geometry",kind:"number",min:0,max:50,step:1},d:{key:"d",label:"Outside Diameter:(OD Bearing)",group:"geometry",kind:"number",min:2,max:100,step:1},housing_pins:{key:"housing_pins",label:"Bore Radius:(IR Bearing)",group:"geometry",kind:"number",min:.5,max:100,step:.1},outerring_bearing_height:{key:"outerring_bearing_height",label:"Hight:(Bearing) --> 3D Viewer",group:"geometry",kind:"number",min:1,max:20,step:.1},n:{key:"n",label:"Output Pins Count:(n)",group:"geometry",kind:"integer",min:2,max:50,step:1},Rd:{key:"Rd",label:"Output Pitch Radius:(Rd)",group:"geometry",kind:"number",min:1,max:150,step:1},p:{key:"p",label:"Outside Radius:(OR Bearing)",group:"geometry",kind:"number",min:1,max:100,step:1},output_pins:{key:"output_pins",label:"Bore Output Radius:(IR Bearing)",group:"geometry",kind:"number",min:.5,max:100,step:.1},powerout_bearing_height:{key:"powerout_bearing_height",label:"Hight:(Bearing) --> (3D)",group:"geometry",kind:"number",min:1,max:20,step:.1},num_plates:{key:"num_plates",label:"Plates (1-10)",group:"geometry",kind:"integer",min:1,max:10,step:1},plate_thickness:{key:"plate_thickness",label:"Plate Thickness(3D)",group:"geometry",kind:"number",min:.1,max:20,step:.1},spacer_ring:{key:"spacer_ring",label:"Spacer Ring(3D)",group:"geometry",kind:"number",min:0,max:20,step:.1},clearance:{key:"clearance",label:"Clearance Cycloid Disc --> 3D Viewer",group:"geometry",kind:"number",min:0,max:2,step:.1},Rm:{key:"Rm",label:"Input Shaft Radius:(Rm)",group:"geometry",kind:"number",min:1,max:100,step:.1},input_shaft_length:{key:"input_shaft_length",label:"Input Shaft Length( Not Use )",group:"geometry",kind:"number",min:1,max:200,step:.1,note:"⚠️ No effect on geometry built in the browser — the slider was deactivated when _motor_support_bearing_dims was ported (kept to match the 2D GUI)"},e:{key:"e",label:"Eccentricity Offset:(e)",group:"geometry",kind:"number",min:.1,max:10,step:.1},D:{key:"D",label:"Base+Rolling Circle Diameter:(D)",group:"geometry",kind:"number",min:5,max:390,step:1},N:{key:"N",label:"Outer Ring Pins Count:(N)",group:"geometry",kind:"integer",min:2,max:60,step:1},outer_housing_radius:{key:"outer_housing_radius",label:"Outer Housing Radius:(OHR)",group:"geometry",kind:"number",min:1,max:200,step:1},offset_outer_pins:{key:"offset_outer_pins",label:"Offset Outer Pins",group:"geometry",kind:"number",min:1,max:40,step:.1},inner_housing_radius:{key:"inner_housing_radius",label:"Inner Housing Radius(For Housing-Pins Only )",group:"geometry",kind:"number",min:0,max:200,step:1,note:'0 = use pitch_diameter/2 · only applies in "Housing - Pins" mode'},machine_mode:{key:"machine_mode",label:"machine_mode",group:"cam",kind:"select",min:null,max:null,step:null,options:["CNC Milling Endmill Profile (G01/G00 Z-Axis)","Precision Wire-EDM Profile (M41 Fluid Target)"]},feed_rate:{key:"feed_rate",label:"CNC Feed Rate (mm/min)",group:"cam",kind:"number",min:1,max:3e3,step:.1},cut_depth:{key:"cut_depth",label:"Cut Depth (mm)",group:"cam",kind:"number",min:-50,max:0,step:.1},step_down:{key:"step_down",label:"Max Step Down per Pass (mm)",group:"cam",kind:"number",min:.1,max:10,step:.1},tool_type:{key:"tool_type",label:"Select Endmill Type",group:"cam",kind:"select",min:null,max:null,step:null,options:["2mm Carbide Endmill (Slotting/Fine)","4mm Carbide Endmill (General Profile)","6mm Carbide Endmill (Roughing/Heavy)","Custom Tool Settings"]},spindle_speed:{key:"spindle_speed",label:"Spindle Speed (RPM)",group:"cam",kind:"integer",min:null,max:null,step:100},print_clearance:{key:"print_clearance",label:"Print Clearance (mm)",group:"geometry",kind:"number",min:0,max:2,step:.01}}),yE=Object.freeze({D:["end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","plates","end_plate_output"],N:["end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","plates","end_plate_output"],Rd:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","plates","out_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],Rm:["shaft","bearing_outer_ring","bearing_balls","bearing_inner_ring","eccentric_sleeves","input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","offset_drive1","offset_drive2","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","flange_plate_motor_input","end_plate_input","housing_pins","plates","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],bolt_circle:["end_plate_input","housing","housing_with_pins","housing_lobed","end_plate_output","housing_bolts"],clearance:["plates"],d:["end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","plates","end_plate_output"],e:["bearing_outer_ring","bearing_balls","bearing_inner_ring","eccentric_sleeves","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing_lobed","housing_pins","plates","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],end_plate_hight:["end_plate_input","end_plate_output"],flange_high01:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],flange_high02:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],fp_out_hole_count:["flange_plate_output"],fp_out_hole_pitch:["flange_plate_output"],fp_out_hole_radius:["flange_plate_output"],fp_out_r14_depth:["flange_plate_output"],fp_out_thickness:["flange_plate_output"],fpmi_bcd:["flange_plate_motor_input"],fpmi_high01:["flange_plate_motor_input"],fpmi_high02:["flange_plate_motor_input"],fpmi_hole_count:["flange_plate_motor_input"],fpmi_r2:["flange_plate_motor_input"],fpmi_r24:["flange_plate_motor_input"],fpmi_thickness:["shaft"],hole_count:["end_plate_input","housing","housing_with_pins","housing_lobed","end_plate_output","housing_bolts"],hole_radius:["end_plate_input","housing","housing_with_pins","housing_lobed","end_plate_output","housing_bolts"],housing_pins:["end_plate_input","housing","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","end_plate_output"],inner_housing_radius:["housing"],input_hight_bearing:["input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring"],input_inner_bearing:["input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","offset_drive1","offset_drive2","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring"],n:["flange_plate_input","plates","out_pins","output_flange","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring"],num_plates:["shaft","bearing_outer_ring","bearing_balls","bearing_inner_ring","eccentric_sleeves","input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","offset_drive1","offset_drive2","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","flange_plate_motor_input","end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","plates","out_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],offset_drive_high01:["shaft","offset_drive1","offset_drive2","flange_plate_motor_input"],offset_drive_high02:["shaft","offset_drive1","offset_drive2","flange_plate_motor_input"],offset_drive_outer:["offset_drive1","offset_drive2","flange_plate_motor_input"],offset_outer_pins:["housing"],outer_housing_radius:["end_plate_input","housing","housing_with_pins","housing_lobed","end_plate_output","housing_bolts"],outerring_bearing_height:["ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring"],output_pins:["flange_plate_input","out_pins","output_flange","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring"],p:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","plates","out_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],plate_thickness:["shaft","bearing_outer_ring","bearing_balls","bearing_inner_ring","eccentric_sleeves","input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","offset_drive1","offset_drive2","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","flange_plate_motor_input","end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","plates","out_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],powerout_bearing_height:["out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring"],print_clearance:["eccentric_sleeves","offset_drive1","offset_drive2","flange_plate_input","flange_plate_motor_input","end_plate_input","housing","housing_with_pins","housing_lobed","ring_pin_spacers","plates","output_flange","out_pin_spacers","flange_plate_output","end_plate_output"],radius_one:["input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],radius_two:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],show_output_pins:["flange_plate_input","plates","out_pins","output_flange","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring"],sleeve_hight:["bearing_outer_ring","bearing_balls","bearing_inner_ring"],sleeve_inner:["bearing_outer_ring","bearing_balls","bearing_inner_ring","eccentric_sleeves"],sleeve_outer:["bearing_outer_ring","bearing_balls","bearing_inner_ring","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing_pins","plates","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],spacer_ring:["shaft","bearing_outer_ring","bearing_balls","bearing_inner_ring","eccentric_sleeves","input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","offset_drive1","offset_drive2","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","flange_plate_motor_input","end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","out_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],wide_hight:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","end_plate_input","housing_pins","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","end_plate_output","housing_bolts"],wide_or:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","end_plate_input","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","end_plate_output"]});function ch(n){return yE[n]??[]}const bE=Object.freeze({shaft:["Rm"],bearing_outer_ring:["sleeve_outer","sleeve_inner","sleeve_hight"],bearing_balls:["sleeve_outer","sleeve_inner","sleeve_hight"],bearing_inner_ring:["sleeve_outer","sleeve_inner","sleeve_hight"],eccentric_sleeves:["sleeve_inner","e"],input_bearing_outer_ring:["input_inner_bearing","input_hight_bearing"],input_bearing_balls:["input_inner_bearing","input_hight_bearing"],input_bearing_inner_ring:["input_inner_bearing","input_hight_bearing"],offset_drive1:["offset_drive_outer","offset_drive_high01","offset_drive_high02"],offset_drive2:["offset_drive_outer","offset_drive_high01","offset_drive_high02"],wide_bearing_bottom_outer_ring:["wide_or","wide_hight"],wide_bearing_bottom_balls:["wide_or","wide_hight"],wide_bearing_bottom_inner_ring:["wide_or","wide_hight"],flange_plate_input:["radius_one","radius_two","flange_high01","flange_high02"],flange_plate_motor_input:["fpmi_r24","fpmi_r2","fpmi_bcd","fpmi_hole_count","fpmi_thickness","fpmi_high01","fpmi_high02"],end_plate_input:["end_plate_hight","hole_count","hole_radius","bolt_circle"],housing:["D","N","outer_housing_radius","offset_outer_pins","inner_housing_radius"],housing_with_pins:["D","N","outer_housing_radius"],housing_lobed:["D","N","outer_housing_radius"],housing_pins:["d","housing_pins"],ring_pin_spacers:["d","housing_pins","outerring_bearing_height"],ring_pin_bearing_outer_ring:["d","housing_pins","outerring_bearing_height"],ring_pin_bearing_balls:["d","housing_pins","outerring_bearing_height"],ring_pin_bearing_inner_ring:["d","housing_pins","outerring_bearing_height"],plates:["num_plates","plate_thickness","spacer_ring","clearance"],out_pins:["n","Rd","p","output_pins"],output_flange:["radius_one","radius_two","flange_high01","flange_high02"],output_bearing_outer_ring:["input_inner_bearing","input_hight_bearing"],output_bearing_balls:["input_inner_bearing","input_hight_bearing"],output_bearing_inner_ring:["input_inner_bearing","input_hight_bearing"],wide_bearing_top_outer_ring:["wide_or","wide_hight"],wide_bearing_top_balls:["wide_or","wide_hight"],wide_bearing_top_inner_ring:["wide_or","wide_hight"],out_pin_spacers:["n","Rd","p","output_pins","powerout_bearing_height"],output_pin_bearing_outer_ring:["n","Rd","p","output_pins","powerout_bearing_height"],output_pin_bearing_balls:["n","Rd","p","output_pins","powerout_bearing_height"],output_pin_bearing_inner_ring:["n","Rd","p","output_pins","powerout_bearing_height"],flange_plate_output:["fp_out_hole_count","fp_out_hole_pitch","fp_out_hole_radius","fp_out_thickness","fp_out_r14_depth"],end_plate_output:["end_plate_hight","hole_count","hole_radius","bolt_circle"],housing_bolts:["hole_count","hole_radius","bolt_circle"]}),Vd=["Housing - Pins","NonePin","Housing + Pins"],vE=Object.fromEntries(Vd.map((n,e)=>[n,e])),Wd="cyroact.panel.open",ME=1024;function EE(){try{const n=localStorage.getItem(Wd);return n==="1"?!0:n==="0"?!1:null}catch{return null}}function SE(n){try{localStorage.setItem(Wd,n?"1":"0")}catch{}}function Je(n,e){return n.domElement.title=e,n}function wE(n,e,t,i,s,r){const o=new oc({container:n,title:"⚙ Controls — CYROACT"});o.domElement.style.fontFamily="'Leelawadee UI', 'Noto Sans Thai', system-ui, sans-serif",o.open(EE()??window.innerWidth>=ME),o.onOpenClose(I=>{I===o&&SE(!I._closed)});const a=o.addFolder("Part parameters"),c=o.addFolder("Workspace");c.domElement.title="Save, backup and share the current settings";const l={savedAt:"(none yet)"};Je(c.add({run:()=>{r.onExportWorkspace?.()}},"run").name("⬇ Export settings (.json)"),"Download all current settings as a .json backup file"),Je(c.add({run:()=>r.onShareLink?.()},"run").name("🔗 Copy share link"),"Copy a link that restores these settings — the values live in the link only, nothing is uploaded");const u=document.createElement("input");u.type="file",u.accept=".json,application/json",u.id="workspace-import-input",u.style.position="absolute",u.style.width="1px",u.style.height="1px",u.style.opacity="0",u.style.pointerEvents="none",u.addEventListener("change",()=>{const I=u.files?.[0];u.value="",I&&r.onImportWorkspace?.(I)}),c.domElement.appendChild(u),Je(c.add({run:()=>u.click()},"run").name("⬆ Import settings (.json)"),"Load settings from a .json backup file"),Je(c.add({run:()=>{window.confirm(`Reset all parameters to their defaults?
(Saved values in this browser will be erased)`)&&r.onResetWorkspace?.()}},"run").name("↺ Reset to defaults"),"Erase the settings saved in this browser and return every parameter to its default");const h=Je(c.add(l,"savedAt").name("Last saved").disable(),"Last time the settings were saved in this browser");function d(){const I=r.getWorkspaceSavedAt?.()??null;l.savedAt=I?xE(I):"(none yet)",h.updateDisplay()}d();const p=o.addFolder("Animation"),g={playing:t.playing,frame:t.frame,mode:t.modeFig===1?"Mode 2":"Mode 1",speed:t.framesPerRevolution};function _(){return Math.max(1,Math.round(Math.abs(g.speed))-1)}function m(){g.playing=t.playing,f.updateDisplay(),y.updateDisplay(),v.updateDisplay()}const f=Je(p.add({run:()=>{t.kinematics.play(),m()}},"run").name("▶ Play (Space)"),"Start the animation (Space)"),y=Je(p.add({run:()=>{t.kinematics.pause(),m()}},"run").name("⏸ Pause (Space)"),"Pause the animation where it is (Space)"),v=Je(p.add({run:()=>{t.kinematics.stop(),g.frame=0,T.updateDisplay(),m(),oe()}},"run").name("⏹ Stop (Reset)"),"Stop the animation and return to frame 0");g.frame=t.frame;let x=_();const T=Je(p.add(g,"frame",0,x,1).name("Frame").onChange(I=>{t.playing&&(t.kinematics.pause(),m()),t.setFrame(Math.round(I)),oe()}),"Inspect a single animation frame (0 … frames per revolution − 1)"),M=Je(p.add(g,"mode",["Mode 1","Mode 2"]).name("Mechanism mode").onChange(I=>{const j=I==="Mode 2"?1:0;t.setModeFig(j),r.onLiveParamChange?.("mode_fig",j),oe()}),`Mode 1: housing rotates (output fixed)
Mode 2: output rotates (housing fixed)`),R=Math.max(10,Math.abs(g.speed)*3),P=Je(p.add(g,"speed",-R,R,1).name("Speed (frames / rev)").onChange(I=>{t.setFramesPerRevolution(I);const j=_();x!==j&&(x=j,T.max(j),g.frame>j&&(g.frame=j,t.setFrame(j)),T.updateDisplay()),oe()}).onFinishChange(I=>{r.onLiveParamChange?.("fm",I)}),"Animation speed in frames per revolution (negative = reverse)");p.open();const S=window.setInterval(()=>{const I=document.activeElement;if(I instanceof HTMLInputElement||I instanceof HTMLSelectElement)return;const j=_(),he=(Math.round(t.frame)%(j+1)+(j+1))%(j+1);g.frame!==he&&(g.frame=he,T.updateDisplay()),t.playing&&oe()},100),E=o.addFolder("Outer housing");E.domElement.title="Which outer housing ring gear is shown and used for G-Code / BOM";const C={ringGear:t.state.pinFig},U=Je(E.add(C,"ringGear",vE).name("Ring gear type").onChange(I=>{r.onRingGearChange?.(I)}),"Select the outer housing ring gear type (one at a time — also sets the G-Code / BOM stator mode)");E.add({info:"One type at a time · G-Code/BOM use the value at the moment you press their buttons (file name + stator mode)"},"info").name("Note").disable(),E.open();function H(){C.ringGear!==t.state.pinFig&&(C.ringGear=t.state.pinFig,U.updateDisplay())}const O={projection:"perspective",brightness:t.state.brightness,explode:t.state.explode,showEdges:t.state.showEdges,xray:t.state.xray,showOutputPins:!!(r.getParams().show_output_pins??!0),printClearance:Number(r.getParams().print_clearance??0),studio:e.renderQuality==="Studio",grid:e.gridVisible,axes:e.axesVisible},z=o.addFolder("Camera");z.domElement.title="Projection, opening view and framing";const Y=Je(z.add(O,"projection",{Perspective:"perspective","Parallel Projection":"orthographic"}).name("Projection").onChange(I=>{e.applyProjection(I),r.onProjectionChange?.(I),oe()}),"Perspective or parallel (orthographic) projection — P");Je(z.add({reset:()=>{e.resetCamera(),oe()}},"reset").name("Reset view"),"Return the camera to the opening view — R"),Je(z.add({frame:()=>{q()}},"frame").name("Frame visible parts"),"Fit the camera to the parts currently shown — F");function q(){const I=t.frameVisible();I&&!I.isEmpty()&&e.setGridBounds(ir(I)),oe()}const G=o.addFolder("Display");G.domElement.title="Brightness, explode, shading and reference helpers",Je(G.add(O,"brightness",Td,Ad,.05).name("Brightness").onChange(I=>{t.setBrightness(I),oe()}),"Scene brightness multiplier");const se=Je(G.add(O,"explode",Rl,Rd,.01).name("Explode").onChange(I=>{t.setExplode(I),oe()}).onFinishChange(()=>{q()}),"Spread the parts apart along the axis (0 = assembled) — E"),re=Je(G.add(O,"showEdges").name("Outline edges").onChange(I=>{t.setEdgesVisible(I),oe()}),"Draw outline edges on every part — B"),fe=Je(G.add(O,"xray").name("X-Ray").onChange(I=>{t.setXray(I),oe()}),"Make parts semi-transparent so inner parts stay visible — X"),Pe=G.add(O,"showOutputPins").name(Zi.show_output_pins?.label??"Show output pins & disc holes").onChange(I=>{r.onShowOutputPinsChange?.(I),oe()});Zi.show_output_pins?.note&&(Pe.domElement.title=Zi.show_output_pins.note),Je(G.add(O,"studio").name("Studio mode (shadows + IBL)").onChange(I=>{e.setRenderQuality(I),oe()}),`Studio lighting: soft shadows + image-based reflections
Off = faster, flat shading`);const He=Je(G.add(O,"grid").name("Grid").onChange(I=>{e.setGridVisible(I),oe()}),"Show the reference grid — G"),Ve=Je(G.add(O,"axes").name("Axes").onChange(I=>{e.setAxesVisible(I),oe()}),"Show the world X / Y / Z axes — A");G.open();function Be(){const I=!!(r.getParams().show_output_pins??!0);O.showOutputPins!==I&&(O.showOutputPins=I,Pe.updateDisplay())}const $=o.addFolder("3D Printing"),J=Zi.print_clearance,Me=Je($.add(O,"printClearance",J?.min??0,J?.max??2,J?.step??.01).name(J?.label??"Print Clearance (mm)").onFinishChange(I=>{r.onPrintClearanceChange?.(I),oe()}),J?.note??"Extra clearance added to the holes of printed parts (mm) — releasing the slider rebuilds the model");function De(){const I=Number(r.getParams().print_clearance??0);O.printClearance!==I&&(O.printClearance=I,Me.updateDisplay())}const Te={enabled:i.enabled,position:i.planePosition},Xe=o.addFolder("Section view");Xe.domElement.title="Slice the model with a plane and cap the cut";const yt=Je(Xe.add(Te,"enabled").name("Section mode — C").onChange(I=>{i.onToggleClip(I),m(),oe()}),"Turn the section cut on / off — C"),L=Je(Xe.add(Te,"position",-oh,oh,1).name("Plane position (mm)").onChange(I=>{i.setPlanePosition(I),oe()}),"Position of the cutting plane along the axis (mm)");Je(Xe.add({run:()=>{i.flipPlane(),rt()}},"run").name("Flip kept side"),"Swap which side of the cutting plane stays visible"),Je(Xe.add({run:()=>{i.resetPlane(),rt()}},"run").name("Reset plane"),"Move the cutting plane back to the model centre");function rt(){Te.enabled=i.enabled,Te.position=i.planePosition,yt.updateDisplay(),L.updateDisplay()}i.setModeListener(()=>{rt(),m(),oe()}),i.setPlaneListener(()=>{Te.position=i.planePosition,L.updateDisplay()});const te=o.addFolder("Assembly");te.domElement.title="Show or hide individual parts and whole modules";let pe=null;const ne=new Map;function xe(){pe?.destroy(),ne.clear();const I=te.addFolder("Modules & parts");pe=I,Je(I.add({showAll:()=>{t.setAllPartsVisible(!0),xe(),r.onPartsVisibilityChanged?.()},hideAll:()=>{t.setAllPartsVisible(!1),xe(),r.onPartsVisibilityChanged?.()}},"showAll").name("All:"),"Show / hide every module and part");const j=t.tree();for(const{module:ee,parts:Q}of j){const Se=I.addFolder(ee.labelEn.replace("Module: ","")),Ge={visible:t.state.moduleVisible[ee.key]!==!1};Je(Se.add(Ge,"visible").name(`Module ${ee.labelEn.replace("Module: ","")}`).onChange(Ye=>{t.setModuleVisible(ee.key,Ye);for(const tt of Q)ne.get(tt.key)?.updateDisplay();oe(),r.onPartsVisibilityChanged?.()}),"Show / hide every part in this module");for(const Ye of Q){const tt={visible:Ye.available&&t.isVisible(Ye.key)},qt=Se.add(tt,"visible").name(Ye.available?Ye.label:`${Ye.label} (not in this mode)`).onChange(sn=>{t.setPartVisible(Ye.key,sn),oe(),r.onPartsVisibilityChanged?.()});qt.domElement.title=Ye.available?`Show / hide ${Ye.label} (${Ye.key})`:`${Ye.label} — not available in the current pin_fig mode`,qt.disable(!Ye.available),ne.set(Ye.key,qt)}Q.length<=4?Se.open():Se.close()}const he=t.unavailableKeys();he.length>0&&I.add({info:`Not in this pin_fig mode: ${he.join(", ")}`},"info").name("Parts not loaded").disable(),oe()}const ie=o.addFolder("Export");ie.domElement.title="Download the model for 3D printing or CAD";const ge=ie.addFolder("3D printing");ge.domElement.title="Mesh formats for slicers",Je(ge.add({run:()=>{A("stl")}},"run").name("STL (binary)"),"All visible parts as one binary STL — ready for slicers"),Je(ge.add({run:()=>{A("stl-parts")}},"run").name("STL per part (ZIP)"),"One binary STL file per part, bundled in a ZIP archive"),Je(ge.add({run:()=>{A("3mf")}},"run").name("3MF (binary)"),"3MF (3D Manufacturing Format) — print-ready, keeps part names and units");const Ne=ie.addFolder("CAD / mesh");Ne.domElement.title="General mesh formats for CAD and 3D viewers",Je(Ne.add({run:()=>{A("obj")}},"run").name("OBJ (text)"),"Text mesh (OBJ) for CAD / mesh tools"),Je(Ne.add({run:()=>{A("glb")}},"run").name("GLB (binary)"),"Binary glTF with materials — for viewers and CAD"),Je(ie.add({run:async()=>{try{const I=await mM(e.renderer);r.onNotice?.(`✅ ${I}`)}catch(I){r.onNotice?.(`❌ Screenshot failed: ${I.message}`)}}},"run").name("Screenshot (PNG)"),"Save the current 3D view as a PNG image"),ie.add({info:"STEP/BREP cannot be done in the browser (requires OpenCASCADE on the Python side)"},"info").name("Note").disable();function Le(){o.open(),ie.open(),ge.open(),window.requestAnimationFrame(()=>{ie.domElement.scrollIntoView({block:"nearest",behavior:"smooth"})})}async function A(I){const j=t.assemblyGroup;if(!j){r.onNotice?.("❌ No assembly to export yet");return}r.onNotice?.("⏳ Exporting...");try{const ee=await{stl:()=>aM(j),"stl-parts":()=>dM(j),obj:()=>pM(j),glb:()=>fM(j),"3mf":()=>MM(j)}[I]();r.onNotice?.(`✅ ${ee}`)}catch(he){r.onNotice?.(`❌ Export failed: ${he.message}`)}}const b=o.addFolder("G-Code & BOM (CAM)");b.domElement.title="CNC / Wire-EDM G-code, bill of materials and mass report";const k={machine_mode:"Target machine for the generated G-code (CNC mill or Wire-EDM)",feed_rate:"Cutting feed rate in mm/min",cut_depth:"Cut depth in mm for the toolpath",step_down:"Maximum depth removed per pass (mm)",tool_type:"Endmill type used to compute the toolpath",spindle_speed:"Spindle speed in RPM"},K=["machine_mode","feed_rate","cut_depth","step_down","tool_type","spindle_speed"],Z={},X=r.getParams();for(const I of K)Z[I]=X[I]??"";const be=[];function ae(I){if(I.kind==="select"&&I.options&&I.options.length>0){const he={};return I.options.forEach((ee,Q)=>{he[ee]=I.optionValues?.[Q]??ee}),b.add(Z,I.key,he)}if(I.min!==null&&I.max!==null&&I.step!==null)return b.add(Z,I.key,I.min,I.max,I.step);const j=b.add(Z,I.key);return I.step!==null&&j.step(I.step),j}for(const I of K){const j=Zi[I];if(!j)continue;const he=ae(j);he.name(I==="machine_mode"?"Machine — CNC / Wire-EDM":j.label);const ee=k[I];ee!==void 0&&(he.domElement.title=ee),he.onFinishChange(Q=>{r.onCamParamChange?.(I,Q)}),be.push({key:I,controller:he})}function Ae(){const I=r.getParams();for(const{key:j,controller:he}of be){const ee=I[j];ee!==void 0&&Z[j]!==ee&&(Z[j]=ee,he.updateDisplay())}}Je(b.add({run:()=>{Ee("gcode")}},"run").name("⬇ G-Code all layers (.nc) — choose folder"),"Generate G-code for all layers for the selected machine and choose where to save the files"),Je(b.add({run:()=>{Ee("bom")}},"run").name("⬇ BOM (CSV)"),"Download the bill of materials (CSV)"),Je(b.add({run:()=>{Ee("mass")}},"run").name("⬇ Mass report / center of gravity (TXT)"),"Download the mass and centre-of-gravity report (TXT)");async function Ee(I){r.onNotice?.(I==="gcode"?"⏳ Generating G-Code...":"⏳ Computing mass...");try{const j=I==="gcode"?await s.downloadGcode():I==="bom"?await s.downloadBomCsv():await s.downloadMassReport();r.onNotice?.(`✅ ${j}`)}catch(j){r.onNotice?.(`❌ ${j.message}`)}}const le=Ce(),_e=o.addFolder("Status"),Ue=Object.keys(le).map(I=>{const j=_e.add(le,I).name(I).disable();return{key:I,controller:j}});function Ce(){return{...e.describe(),partsShown:t.loadedKeys.filter(I=>t.isVisible(I)).length,partsTotal:t.loadedKeys.length,explodeMM:Math.round(t.explodeOffsetOf("end_plate_output")*10)/10,xray:t.state.xray?"On":"Off",edges:t.state.showEdges?"On":"Off",render:e.renderQuality,shadow:e.shadowsEnabled?"On":"Off",mode:t.modeFig===1?"Mode 2":"Mode 1",frame:t.frame,speed:t.framesPerRevolution,playing:t.playing?"On":"Off",section:i.enabled?"On":"Off",sectionPlane:Math.round(i.planePosition*10)/10,camMachine:s.status().machineMode,camGearSuffix:s.status().gearSuffix,camFileCount:s.status().fileCount}}function oe(){const I=Ce();for(const{key:j,controller:he}of Ue){const ee=I[j];ee!==void 0&&le[j]!==ee&&(le[j]=ee,he.updateDisplay())}}function We(I){if(I.ctrlKey||I.metaKey||I.altKey)return;const j=I.target;if(!(j instanceof HTMLInputElement||j instanceof HTMLTextAreaElement)){switch(I.key.toLowerCase()){case"g":O.grid=!O.grid,e.setGridVisible(O.grid),He.updateDisplay();break;case"a":O.axes=!O.axes,e.setAxesVisible(O.axes),Ve.updateDisplay();break;case"p":O.projection=e.toggleProjection(),Y.updateDisplay();break;case"r":e.resetCamera();break;case"e":O.explode=O.explode>0?Rl:1,t.setExplode(O.explode),se.updateDisplay(),q();break;case"f":q();break;case"x":O.xray=!O.xray,t.setXray(O.xray),fe.updateDisplay();break;case"b":O.showEdges=!O.showEdges,t.setEdgesVisible(O.showEdges),re.updateDisplay();break;case"c":i.onToggleClip(!i.enabled),rt(),m();break;case" ":t.playing?t.kinematics.pause():t.kinematics.play(),m();break;default:return}I.preventDefault(),oe()}}window.addEventListener("keydown",We,!0),xe();function D(){g.mode=t.modeFig===1?"Mode 2":"Mode 1",g.speed=t.framesPerRevolution;const I=_();x!==I&&(x=I,T.max(I));const j=Math.min(t.frame,I);g.frame!==j&&(g.frame=j);for(const he of[M,P,T])he.updateDisplay();m()}return{gui:o,partFolder:a,refreshStats:oe,refreshTree:xe,syncAnimation:D,syncHousing:H,syncDisplayPins:Be,syncPrinting:De,syncCam:Ae,refreshWorkspace:d,revealExport:Le,destroy:()=>{window.removeEventListener("keydown",We,!0),window.clearInterval(S),i.setModeListener(null),i.setPlaneListener(null),t.kinematics.dispose(),o.destroy()}}}const uh=["output","reduction","input","aux"],hh={created:"built with this parameter set",hidden:"hidden by the current pin_fig mode",skipped:"not built — switch off or parameter at its limit"},TE=[{key:"bearing",label:"Sleeve Bearing",parts:["bearing_outer_ring","bearing_balls","bearing_inner_ring"]},{key:"input_bearing",label:"Input Shaft Bearing",parts:["input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring"]},{key:"output_bearing",label:"Output Bearing",parts:["output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring"]},{key:"wide_bearing_bottom",label:"Wide Bearing — Bottom",parts:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring"]},{key:"wide_bearing_top",label:"Wide Bearing — Top",parts:["wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring"]},{key:"ring_pin_bearing",label:"Ring Pin Bearings",parts:["ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring"]},{key:"output_pin_bearing",label:"Output Pin Bearings",parts:["output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring"]}],AE=new Map(TE.flatMap(n=>n.parts.map(e=>[e,n]))),Xd="cyroact.sidebar.compact";function RE(){try{return localStorage.getItem(Xd)==="1"}catch{return!1}}function CE(n,e){const t=document.createElement("div");t.className="sb";const i=document.createElement("div");i.className="sb-title";const s=document.createElement("span");s.className="sb-title-main",s.textContent="CYROACT Version 0.0.1 (23.September.2026)";const r=document.createElement("span");r.className="sb-title-sub",r.textContent="Cycloidal Robotic Actuation Technology";const o=document.createElement("span");o.className="sb-title-sub",o.textContent="Click a part to edit its parameters",i.appendChild(s),i.appendChild(r),i.appendChild(o);const a=document.createElement("label");a.className="sb-compact",a.title="Group bearing components (outer / balls / inner) under one row per bearing and hide parts not used by the current ring gear mode";const c=document.createElement("input");c.type="checkbox",c.className="sb-toggle";const l=document.createElement("span");l.textContent="Compact parts list",a.appendChild(c),a.appendChild(l),i.appendChild(a),t.appendChild(i);const u=document.createElement("div");u.className="sb-search";const h=document.createElement("div");h.className="sb-search-box";const d=document.createElement("input");d.type="search",d.id="sb-search-input",d.placeholder="Search parts  ( / )",d.autocomplete="off",d.spellcheck=!1,d.setAttribute("aria-label","Search parts by name or key");const p=document.createElement("button");p.type="button",p.id="sb-search-clear",p.className="sb-search-clear",p.title="Clear search (Esc)",p.setAttribute("aria-label","Clear search"),p.textContent="×",p.hidden=!0,h.appendChild(d),h.appendChild(p),u.appendChild(h),t.appendChild(u);const g=document.createElement("div");g.id="sb-search-status",g.className="sb-search-status",g.setAttribute("role","status"),g.setAttribute("aria-live","polite"),g.hidden=!0,t.appendChild(g);const _=new Map,m=new Map,f=new Map,y=new Map,v=new Map,x=new Map,T=new Map,M=new Map,R=new Map,P=[];let S=RE();for(const te of uh){const pe=ld[te],ne=Jl(te),xe=(pe?.labelEn??te).replace("Module: ",""),ie=document.createElement("section");ie.className=te===uh[0]?"sb-module":"sb-module collapsed",ie.dataset.module=te,T.set(te,ie),R.set(te,ne.map(Z=>Z.key));const ge=document.createElement("div");ge.className="sb-module-head";const Ne=document.createElement("input");Ne.type="checkbox",Ne.className="sb-toggle",Ne.checked=!0,Ne.title=`Show/hide all parts in ${xe}`,Ne.addEventListener("change",()=>{e.onToggleModule(te,Ne.checked)}),ge.appendChild(Ne),y.set(te,Ne);const Le=document.createElement("button");Le.type="button",Le.className="sb-module-collapse";const A=document.createElement("span");A.className="sb-caret",A.textContent="▼";const b=document.createElement("span");b.className="sb-module-name",b.textContent=xe;const k=document.createElement("span");k.className="sb-module-count",k.textContent=`${ne.length} parts`,M.set(te,k),Le.appendChild(A),Le.appendChild(b),Le.appendChild(k),Le.addEventListener("click",()=>{ie.classList.toggle("collapsed")}),ge.appendChild(Le),ie.appendChild(ge);const K=document.createElement("div");K.className="sb-parts";for(const Z of ne){const X=document.createElement("div");X.className="sb-part-row",X.dataset.key=Z.key,X.dataset.state="created";const be=document.createElement("input");be.type="checkbox",be.className="sb-toggle",be.checked=!0,be.title=`Show/hide ${Z.label}`,be.addEventListener("change",()=>{e.onTogglePart(Z.key,be.checked)}),X.appendChild(be),f.set(Z.key,be);const ae=document.createElement("button");ae.type="button",ae.className="sb-part",ae.dataset.key=Z.key,ae.title=`${Z.label} (${Z.key})
· ${hh.created}`;const Ae=document.createElement("span");Ae.className="sb-dot";const Ee=document.createElement("span");Ee.className="sb-label",Ee.textContent=Z.label,ae.appendChild(Ae),ae.appendChild(Ee),ae.addEventListener("click",()=>{Ve(Z.key),e.onSelect(Z.key)}),X.appendChild(ae),_.set(Z.key,ae),m.set(Z.key,X)}x.set(te,K),v.set(te,E(ne)),ie.appendChild(K),t.appendChild(ie)}function E(te){const pe=[],ne=new Set;for(const xe of te){const ie=AE.get(xe.key);if(!ie){const Le=m.get(xe.key);Le&&pe.push({kind:"part",row:Le});continue}if(ne.has(ie.key))continue;ne.add(ie.key);const ge=ie.parts.map(Le=>m.get(Le)).filter(Le=>Le!==void 0);if(ge.length===0)continue;const Ne=C(ie,ge);P.push(Ne),pe.push({kind:"bearing",group:Ne})}return pe}function C(te,pe){const ne=document.createElement("div");ne.className="sb-bearing collapsed",ne.dataset.bearing=te.key;const xe=document.createElement("button");xe.type="button",xe.className="sb-bearing-head",xe.title=`Show/hide the components of ${te.label}`;const ie=document.createElement("span");ie.className="sb-caret",ie.textContent="▼";const ge=document.createElement("span");ge.className="sb-bearing-name",ge.textContent=te.label;const Ne=document.createElement("span");Ne.className="sb-module-count",Ne.textContent=`${pe.length}`,xe.appendChild(ie),xe.appendChild(ge),xe.appendChild(Ne);const Le=document.createElement("div");Le.className="sb-bearing-parts";for(const b of pe)Le.appendChild(b);const A={root:ne,listEl:Le,rows:pe,collapsed:!0};return xe.addEventListener("click",()=>{A.collapsed=!A.collapsed,ne.classList.toggle("collapsed",A.collapsed)}),ne.appendChild(xe),ne.appendChild(Le),A}function U(){for(const[te,pe]of v){const ne=x.get(te);if(ne){ne.replaceChildren();for(const xe of pe)if(xe.kind==="part")ne.appendChild(xe.row);else if(S){for(const ie of xe.group.rows)xe.group.listEl.appendChild(ie);ne.appendChild(xe.group.root)}else for(const ie of xe.group.rows)ne.appendChild(ie)}}}function H(te){S=te,c.checked=te,U(),L()}c.addEventListener("change",()=>{try{localStorage.setItem(Xd,c.checked?"1":"0")}catch{}H(c.checked)}),c.checked=S,U();const O=document.createElement("div");O.className="sb-legend";const z=document.createElement("div");z.className="sb-legend-item";const Y=document.createElement("input");Y.type="checkbox",Y.className="sb-toggle",Y.checked=!0,Y.disabled=!0,Y.tabIndex=-1;const q=document.createElement("span");q.textContent="Checkbox = show / hide a group or part",z.appendChild(Y),z.appendChild(q),O.appendChild(z);for(const[te,pe]of[["created","Built"],["hidden","Hidden by pin_fig"],["skipped","Not built in this set"]]){const ne=document.createElement("div");ne.className="sb-legend-item";const xe=document.createElement("span");xe.className="sb-dot",xe.dataset.legend=te;const ie=document.createElement("span");ie.textContent=pe,ne.appendChild(xe),ne.appendChild(ie),O.appendChild(ne)}t.appendChild(O);const G=document.createElement("div");G.className="sb-footer";const se=document.createElement("a");se.className="sb-theory",se.href="./theory/",se.textContent="Theory",se.title="Geometry derivation of the cycloidal profile (Method 1)",G.appendChild(se);const re=document.createElement("span");re.className="sb-footer-sep",re.setAttribute("aria-hidden","true"),re.textContent="·",G.appendChild(re);const fe=document.createElement("a");fe.className="sb-notices",fe.href="./THIRD_PARTY_NOTICES.txt",fe.target="_blank",fe.rel="noopener",fe.textContent="Notices",fe.title="Copyright and third-party license notices",G.appendChild(fe),t.appendChild(G),n.appendChild(t);let Pe=null,He={skippedByParams:[]};function Ve(te){Pe!==null&&m.get(Pe)?.classList.remove("selected"),Pe=te,te!==null&&m.get(te)?.classList.add("selected")}function Be(te){He=te;const pe=new Set(te.skippedByParams),ne=new Set(te.hiddenByPinFig);for(const[xe,ie]of m){const ge=pe.has(xe)?"skipped":ne.has(xe)?"hidden":"created";ie.dataset.state=ge;const Ne=xn(xe)?.label??xe,Le=_.get(xe);Le&&(Le.title=`${Ne} (${xe})
· ${hh[ge]}`)}}let $="";function J(){const te=$.trim().toLowerCase();return te===""?[]:te.split(/\s+/)}function Me(te,pe){const xe=`${xn(te)?.label??""} ${te}`.toLowerCase();return pe.every(ie=>xe.includes(ie))}function De(te){$=te,p.hidden=te==="",Te()}function Te(){const te=J(),pe=te.length>0,ne=yt,xe=ne!==null&&ne.available.size>0;let ie=0;for(const[ge,Ne]of m)if(pe){const Le=Me(ge,te);Ne.hidden=!Le,Le&&(ie+=1)}else Ne.hidden=S&&xe&&ne!==null&&!ne.available.has(ge);for(const[ge,Ne]of T){const Le=R.get(ge)??[],A=M.get(ge);if(pe){let b=0;for(const k of Le)m.get(k)?.hidden===!1&&(b+=1);Ne.hidden=b===0,Ne.classList.toggle("search-open",b>0),A&&(A.textContent=`${b} of ${Le.length} parts`)}else Ne.hidden=!1,Ne.classList.remove("search-open"),A&&(A.textContent=`${Le.length} parts`)}for(const ge of P){const Ne=ge.rows.some(Le=>!Le.hidden);ge.root.hidden=S&&!Ne,ge.root.classList.toggle("search-open",pe&&Ne)}pe?(g.hidden=!1,g.textContent=ie>0?`${ie} of ${m.size} parts match`:`No parts match "${$.trim()}"`):(g.hidden=!0,g.textContent="")}d.addEventListener("input",()=>{De(d.value)}),d.addEventListener("keydown",te=>{if(te.key==="Escape")te.stopPropagation(),d.value!==""?(d.value="",De("")):d.blur();else if(te.key==="Enter"){const pe=[...m].find(([,ne])=>!ne.hidden);pe&&(Ve(pe[0]),e.onSelect(pe[0]))}}),p.addEventListener("click",()=>{d.value="",De(""),d.focus()});function Xe(te){if(te.key!=="/"||te.ctrlKey||te.metaKey||te.altKey)return;const pe=te.target;pe instanceof HTMLInputElement||pe instanceof HTMLTextAreaElement||pe instanceof HTMLSelectElement||pe instanceof HTMLElement&&pe.isContentEditable||(te.preventDefault(),d.focus(),d.select())}window.addEventListener("keydown",Xe);let yt=null;function L(){const te=e.getVisibility();yt=te;const pe=new Set(He.skippedByParams);for(const[ne,xe]of f){const ie=te.available.has(ne);xe.disabled=!ie,xe.checked=ie&&te.partVisible[ne]!==!1;const ge=xn(ne)?.label??ne;xe.title=ie?`Show/hide ${ge}`:`${ge} — `+(pe.has(ne)?"not built with this parameter set":"not in the current ring gear mode")}for(const[ne,xe]of y)xe.checked=te.moduleVisible[ne]!==!1;Te()}function rt(){window.removeEventListener("keydown",Xe),t.remove()}return{select:Ve,setStatus:Be,refreshVisibility:L,destroy:rt}}const fc=[{label:"HK0408 · 8 × 4 × 8",outerDiameter:8,boreDiameter:4,width:8},{label:"HK0608 · 10 × 6 × 8",outerDiameter:10,boreDiameter:6,width:8},{label:"HK0808 · 12 × 8 × 8",outerDiameter:12,boreDiameter:8,width:8},{label:"HK1010 · 14 × 10 × 10",outerDiameter:14,boreDiameter:10,width:10},{label:"HK1210 · 16 × 12 × 10",outerDiameter:16,boreDiameter:12,width:10},{label:"HK1612 · 22 × 16 × 12",outerDiameter:22,boreDiameter:16,width:12},{label:"HK2016 · 26 × 20 × 16",outerDiameter:26,boreDiameter:20,width:16}],ks="Custom / current size",PE={ring_pin_bearing_outer_ring:{odKey:"d",boreKey:"housing_pins",heightKey:"outerring_bearing_height",odIsDiameter:!0},ring_pin_bearing_balls:{odKey:"d",boreKey:"housing_pins",heightKey:"outerring_bearing_height",odIsDiameter:!0},ring_pin_bearing_inner_ring:{odKey:"d",boreKey:"housing_pins",heightKey:"outerring_bearing_height",odIsDiameter:!0},output_pin_bearing_outer_ring:{odKey:"p",boreKey:"output_pins",heightKey:"powerout_bearing_height",odIsDiameter:!1},output_pin_bearing_balls:{odKey:"p",boreKey:"output_pins",heightKey:"powerout_bearing_height",odIsDiameter:!1},output_pin_bearing_inner_ring:{odKey:"p",boreKey:"output_pins",heightKey:"powerout_bearing_height",odIsDiameter:!1}},LE=1e-6;function ss(n,e){return Math.abs(n-e)<=LE}function IE(n,e){const t=n,i=Number(t[e.odKey]),s=e.odIsDiameter?i:i*2,r=Number(t[e.boreKey])*2,o=Math.min(Number(t[e.heightKey]),Number(t.plate_thickness));return fc.find(c=>ss(c.outerDiameter,s)&&ss(c.boreDiameter,r)&&ss(c.width,o))?.label??ks}function DE(n,e,t){const i=fc.find(r=>r.label===t);if(!i)return!1;const s=n;return s[e.odKey]=e.odIsDiameter?i.outerDiameter:i.outerDiameter/2,s[e.boreKey]=i.boreDiameter/2,s[e.heightKey]=i.width,Number(s.plate_thickness)<i.width&&(s.plate_thickness=i.width),!0}const mc={shaft:[{label:"6802 · 15 × 24 × 5",outerDiameter:24,boreDiameter:15,width:5},{label:"6902 · 15 × 28 × 7",outerDiameter:28,boreDiameter:15,width:7},{label:"6002 · 15 × 32 × 9",outerDiameter:32,boreDiameter:15,width:9},{label:"6202 · 15 × 35 × 11",outerDiameter:35,boreDiameter:15,width:11}],wide:[{label:"6809 · 45 × 58 × 7",outerDiameter:58,boreDiameter:45,width:7},{label:"6810 · 50 × 65 × 7",outerDiameter:65,boreDiameter:50,width:7}]},NE={input_bearing_outer_ring:{group:"shaft",odKey:"radius_one",boreKey:"input_inner_bearing",widthKey:"input_hight_bearing"},input_bearing_balls:{group:"shaft",odKey:"radius_one",boreKey:"input_inner_bearing",widthKey:"input_hight_bearing"},input_bearing_inner_ring:{group:"shaft",odKey:"radius_one",boreKey:"input_inner_bearing",widthKey:"input_hight_bearing"},output_bearing_outer_ring:{group:"shaft",odKey:"radius_one",boreKey:"input_inner_bearing",widthKey:"input_hight_bearing"},output_bearing_balls:{group:"shaft",odKey:"radius_one",boreKey:"input_inner_bearing",widthKey:"input_hight_bearing"},output_bearing_inner_ring:{group:"shaft",odKey:"radius_one",boreKey:"input_inner_bearing",widthKey:"input_hight_bearing"},wide_bearing_top_outer_ring:{group:"wide",odKey:"wide_or",boreKey:"radius_two",widthKey:"wide_hight"},wide_bearing_top_balls:{group:"wide",odKey:"wide_or",boreKey:"radius_two",widthKey:"wide_hight"},wide_bearing_top_inner_ring:{group:"wide",odKey:"wide_or",boreKey:"radius_two",widthKey:"wide_hight"},wide_bearing_bottom_outer_ring:{group:"wide",odKey:"wide_or",boreKey:"radius_two",widthKey:"wide_hight"},wide_bearing_bottom_balls:{group:"wide",odKey:"wide_or",boreKey:"radius_two",widthKey:"wide_hight"},wide_bearing_bottom_inner_ring:{group:"wide",odKey:"wide_or",boreKey:"radius_two",widthKey:"wide_hight"}};function FE(n,e){const t=n,i=Number(t[e.odKey])*2,s=Number(t[e.boreKey])*2,r=Number(t[e.widthKey]);return mc[e.group].find(a=>ss(a.outerDiameter,i)&&ss(a.boreDiameter,s)&&ss(a.width,r))?.label??ks}function UE(n,e,t){const i=mc[e.group].find(a=>a.label===t);if(!i)return!1;const s=n,r=i.outerDiameter/2,o=i.boreDiameter/2;if(s[e.odKey]=r,s[e.boreKey]=o,s[e.widthKey]=i.width,e.group==="shaft"){s.offset_drive_high01=i.width,s.offset_drive_outer=Math.min(Number(s.offset_drive_outer??r-1),r-.5);const a=i.width+Number(s.offset_drive_high02??4)-Number(s.flange_high01??5)-Number(s.flange_high02??7);a>Number(s.fp_out_r14_depth??0)&&(s.fp_out_r14_depth=Math.min(a,Number(s.fp_out_thickness??5)))}else s.flange_high02=i.width,s.end_plate_hight=i.width+5;return!0}const OE=90;function BE(n){const e=n.domElement,t=e.querySelector(".name");if(!t||e.clientWidth===0)return;const i=e.clientWidth-8;t.offsetWidth+OE>i&&e.classList.add("stacked-label")}function Il(n,e){const t=n*2**(e+1);if(Number.isInteger(t)&&t%2===1){const i=t*5**e,s=i%4===1?(i-1)/2:(i+1)/2,r=String(s).padStart(e+1,"0");return`${r.slice(0,-e)}.${r.slice(-e)}`}return n.toFixed(e)}function dh(n){const e=n,t=Number(e.D),i=Math.trunc(Number(e.N));if(!Number.isFinite(t)||!Number.isFinite(i)||t<=0||i<2)return"Base Circle(R) = -- mm  |  Rolling Circle (r) = -- mm";const s=t/2;return`Base Circle (R) = ${Il((i-1)*(s/i),2)} mm  |  Rolling Circle (r) = ${Il(s/i,1)} mm`}function ph(n){const e=n,t=Number(e.D),i=Math.trunc(Number(e.N));if(!Number.isFinite(t)||!Number.isFinite(i)||t<=0||i<2)return'If you select mode "NonePin" -> Adjust sli_e = Rolling Circle / 2';const r=t/2/i;return`If you select mode NonePin -> Adjust sli_e = Rolling Circle (r) / 2 = ${Il(r/2,1)} mm`}function kE(n,e){let t=null,i=null,s=[],r=null,o=null,a=null,c=null,l=null;function u(){t?.destroy(),t=null,s=[],r=null,o=null,a=null,c=null,l=null}function h(){const x=e.getParams();r&&(r.textContent=dh(x)),o&&(o.textContent=ph(x))}function d(){for(const x of s)x.controller.updateDisplay();h()}function p(){a===null||l===null||(a.size=l(),c?.updateDisplay())}function g(x,T){const M=[`Parameter: ${x}`];T.note&&M.push(T.note);const R=ch(x);if(R.length>1){M.push(`* shared with ${R.length} parts:`);for(const P of R)M.push(`· ${xn(P)?.label??P}`)}return M.join(`
`)}function _(x,T){const M=x;if(T.kind==="boolean")return t.add(M,T.key);if(T.kind==="select"&&T.options&&T.options.length>0){const R={};return T.options.forEach((P,S)=>{R[P]=T.optionValues?.[S]??P}),t.add(M,T.key,R)}return T.min!==null&&T.max!==null&&T.step!==null?t.add(M,T.key,T.min,T.max,T.step):t.add(M,T.key)}function m(x,T,M,R,P,S,E){const C={size:M()};a=C,l=M;const U=t.add(C,"size",T).name(x);c=U,U.domElement.title=P;const H=document.createElement("div");H.className="pp-calc-note",H.textContent=S,U.domElement.parentElement?.insertBefore(H,U.domElement),U.onFinishChange(O=>{O!==ks&&R(O),d(),p(),e.onApply(E)})}function f(x){if(u(),i=x,x===null){const C=n.addFolder("Part parameters");C.add({info:"← Click a part in the list on the left"},"info").name("No part selected").disable(),C.open(),t=C;return}const T=xn(x),M=n.addFolder(`Parameters: ${T?.label??x}`);t=M;const R=e.getParams(),P=[...bE[x]??[]],S=PE[x];S&&m("Bearing Size (HK)",[ks,...fc.map(C=>C.label)],()=>IE(e.getParams(),S),C=>DE(R,S,C),`Standard drawn-cup needle roller bearing (no inner ring).
Selecting a size writes OD, bore and width into the design parameters.`,"Standard HK sizes set OD/bore/width. d or p and plate thickness are adjusted so the selected bearing fits.",S.odKey);const E=NE[x];E&&m("Bearing Size (ISO)",[ks,...mc[E.group].map(C=>C.label)],()=>FE(e.getParams(),E),C=>UE(R,E,C),`Standard ISO deep-groove ball bearing.
Selecting a size writes outer diameter, bore and width into the design parameters.`,E.group==="shaft"?"ISO sizes set OD/bore/width. Flange bore, offset-drive sleeve and seat heights are adjusted so the bearing fits. Input and output bearings always share this size.":"ISO sizes set OD/bore/width. Output-flange seat and end-plate thickness are adjusted so the bearing fits. Top and bottom wide bearings always share this size.",E.odKey),P.length===0&&M.add({info:"(this part has no private parameters in the table)"},"info").disable();for(const C of P){const U=Zi[C];if(!U)continue;const H=_(R,U),O=ch(C).length>1;if(H.name(`${U.label}${O?" *":""}`),H.domElement.title=g(C,U),H.onFinishChange(()=>{e.onApply(C),p()}),C==="D"||C==="e"){const z=document.createElement("div");z.className="pp-calc-note",z.textContent=C==="D"?dh(R):ph(R),H.domElement.parentElement?.insertBefore(z,H.domElement),C==="D"?r=z:o=z}(C==="D"||C==="N")&&H.onChange(()=>h()),s.push({controller:H})}M.open();for(const C of s)BE(C.controller)}function y(){d(),p()}function v(){return i}return{showPart:f,refreshValues:y,currentPart:v}}function zE(n){return n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement||n instanceof HTMLSelectElement||n instanceof HTMLElement&&n.isContentEditable}function HE(n,e,t){const i=()=>{n.open||(n.showModal(),e.setAttribute("aria-expanded","true"))},s=()=>{n.open&&n.close(),e.setAttribute("aria-expanded","false")},r=()=>{n.open?s():i()};e.setAttribute("aria-controls",n.id),e.setAttribute("aria-expanded","false"),e.addEventListener("click",i),t.addEventListener("click",s),n.addEventListener("close",()=>{e.setAttribute("aria-expanded","false")}),n.addEventListener("click",a=>{a.target===n&&s()});const o=a=>{a.ctrlKey||a.metaKey||a.altKey||a.key!=="?"&&a.key!=="F1"||zE(a.target)||(a.preventDefault(),r())};return window.addEventListener("keydown",o),{open:i,close:s,toggle:r,get isOpen(){return n.open}}}function GE(n){const e=Math.max(Math.trunc(Number(n.N))-1,1),t=Number(n.e),i=Number(n.D)/2,s=i>1e-6?Math.asin(Math.max(-1,Math.min(1,e*t/i)))*180/Math.PI:0;return`Ratio = ${e} : 1  (N-1)
Mesh Angle (max) ~ ${s.toFixed(1)} deg  (e=${t.toFixed(2)})`}const $d=1,fh=4096;function VE(n){const e=new TextEncoder().encode(n);let t="";for(const i of e)t+=String.fromCharCode(i);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function WE(n){if(!/^[A-Za-z0-9_-]+$/.test(n))return null;const e=n.replace(/-/g,"+").replace(/_/g,"/"),t=e+"=".repeat((4-e.length%4)%4);try{const i=atob(t),s=Uint8Array.from(i,r=>r.charCodeAt(0));return new TextDecoder().decode(s)}catch{return null}}function XE(n){const e=vo(n),t={};for(const[i,s]of Object.entries(e))Object.prototype.hasOwnProperty.call(It,i)&&s!==It[i]&&(t[i]=s);return t}function $E(n){const e=XE(n);if(Object.keys(e).length===0)return"";const t=JSON.stringify({v:$d,p:e});return`#p=${VE(t)}`}function Yd(n){const e=n.startsWith("#")?n.slice(1):n;if(e===""||e.length>fh)return null;let t;try{t=new URLSearchParams(e).get("p")}catch{return null}if(!t||t.length>fh)return null;const i=WE(t);if(i===null)return null;let s;try{s=JSON.parse(i)}catch{return null}if(typeof s!="object"||s===null)return null;const r=s;if(r.v!==$d)return null;const o=r.p;return typeof o!="object"||o===null?null:dc(o)}function jd(n,e=window.location.href){const t=new URL(e),i=$E(n);return t.hash=i===""?"":i.slice(1),t.toString()}function de(n,e){return Object.is(n,-0)?`-${0 .toFixed(e)}`:n.toFixed(e)}function Et(n,e,t){const i=n[e];if(typeof i=="number"&&Number.isFinite(i))return i;const s=Number(i);return Number.isFinite(s)?s:t}function mh(n){const e=Et(n,"D",80),t=Et(n,"d",10),i=Et(n,"p",5),s=Et(n,"e",2),r=Et(n,"Rm",2.5),o=Et(n,"Rd",20),a=Math.max(2,Math.trunc(Et(n,"N",10))),c=Math.max(1,Math.trunc(Et(n,"num_plates",1))),l=e/2,u=(a-1)*(l/a),h=l/a,d=Et(n,"housing_pins",3),p=d||t*.5,g=t/2,_=Et(n,"clearance",0),m=Et(n,"output_pins",3),f=m||i,y=Et(n,"sleeve_outer",10),v=y||r+s+3,x=Et(n,"offset_outer_pins",7),T=Et(n,"inner_housing_radius",0);return{numPlates:c,rBase:u,rRoll:h,se:s,pinRadius:p,rollerRadius:g,toothClearance:_,discToothOffset:g+_,wallOffset:g-s,sleeveOuter:v,outputHolePitch:o,outputPinRadius:f,outputPinBearingRadius:i,holeCount:Math.max(1,Math.trunc(Et(n,"n",6))),showOutputPins:n.show_output_pins!==!1,housingRadius:l,innerHousingRadius:T,ringGearRollersCount:a,ringGearRollersRadius:p,housingHoleRadius:x||p,outerHousingRadius:Et(n,"outer_housing_radius",54)}}function Pa(n){return{machineMode:String(n.machine_mode??"").includes("CNC")?"CNC":"Wire-EDM",feedRate:Et(n,"feed_rate",500),cutDepth:Et(n,"cut_depth",-1.5),stepDown:Et(n,"step_down",.5),spindleSpeed:Math.trunc(Et(n,"spindle_speed",4500))}}function YE(n){return{0:0,2:1,1:2}[n]??0}class zs{geometry;constructor(e){this.geometry=e}static computeZPasses(e,t,i){if(e==="CNC"&&t<0){const s=[];let r=-i;for(;r>=t;)s.push(r),r-=i;return(s.length===0||s[s.length-1]>t)&&s.push(t),s}return[t]}static buildHeader(e,t,i){const s=["%","; --------------------------------------------------"];return s.push(...e),s.push("; --------------------------------------------------","G21          ; Set Units to Millimeters (mm)","G90          ; Absolute Positioning System"),t==="CNC"?s.push(`M03 S${i}    ; Start Spindle (Dynamic RPM)`):s.push("; M41","M03 S1000    ; Fake Spindle to Activate Candle Rendering Trace"),s}computeDiscCamAndProfile(e,t=1440){const i=e*(2*Math.PI/this.geometry.numPlates),s=-i*this.geometry.rRoll/this.geometry.rBase,r=this.geometry.se*Math.cos(i),o=this.geometry.se*Math.sin(i),a=gi(0,2*Math.PI,Math.trunc(t)),c=Fd(this.geometry.rBase,this.geometry.rRoll,this.geometry.se,this.geometry.discToothOffset,a),l=Math.cos(s),u=Math.sin(s),h=new Float64Array(c.x.length),d=new Float64Array(c.y.length);for(let p=0;p<c.x.length;p+=1){const g=c.x[p],_=c.y[p];h[p]=g*l-_*u+r,d[p]=g*u+_*l+o}return{cxCam:r,cyCam:o,x:h,y:d}}gcodeOpCenterBore(e,t,i,s,r,o){const a=t+s,c=[`; --- OPERATION 1: CUT CENTER BORE DISC #${e} ---`,"G00 Z5.0",`G00 X${de(a,3)} Y${de(i,3)} ; Move to start position`];for(const l of r){c.push(`G00 X${de(a,3)} Y${de(i,3)} ; Ensure position at entry`),c.push(`G01 Z${de(l,2)} F150.0 ; Plunge to Z layer`);for(let u=1;u<=360;u+=1){const h=u*(Math.PI/180),d=t+s*Math.cos(h),p=i+s*Math.sin(h);c.push(`G01 X${de(d,3)} Y${de(p,3)} F${de(o,1)}`)}}return c.push("G00 Z5.0"),c}gcodeOpOutputHoles(e,t,i,s,r,o){const a=[";",`; --- OPERATION 2: CUT ${this.geometry.holeCount} OUTPUT HOLES DISC #${e} ---`],c=3*Math.PI/(this.geometry.ringGearRollersCount-1)-Math.PI/3;for(let l=0;l<this.geometry.holeCount;l+=1){const u=l*(2*Math.PI/this.geometry.holeCount)+c,h=this.geometry.outputHolePitch*Math.cos(u)+t,d=this.geometry.outputHolePitch*Math.sin(u)+i,p=h+s,g=d;a.push(`; Hole #${l+1}`),a.push(`G00 X${de(p,3)} Y${de(g,3)} ; Rapid to safe starting rim position`);for(const _ of r){a.push(`G00 X${de(p,3)} Y${de(g,3)} ; Reset entry coordinate`),a.push(`G01 Z${de(_,2)} F150.0 ; Plunge to Z layer`);for(let m=1;m<=360;m+=1){const f=m*(Math.PI/180),y=h+s*Math.cos(f),v=d+s*Math.sin(f);a.push(`G01 X${de(y,3)} Y${de(v,3)} F${de(o,1)}`)}}a.push("G00 Z5.0")}return a}gcodeOpOuterProfile(e,t,i,s,r){const o=t[0],a=i[0],c=[";",`; --- OPERATION 3: CUT OUTER PROFILE DISC #${e} ---`,`G00 X${de(o,3)} Y${de(a,3)} ; Rapid to outer perimeter entry`];for(const l of s){c.push(`G00 X${de(o,3)} Y${de(a,3)} ; Safe entry alignment`),c.push(`G01 Z${de(l,2)} F150.0 ; Plunge to Z layer`);for(let u=1;u<t.length;u+=1)c.push(`G01 X${de(t[u],3)} Y${de(i[u],3)} F${de(r,1)}`);c.push(`G01 X${de(o,3)} Y${de(a,3)} ; Close Profile Loop`)}return c.push("G00 Z5.0","M05","M30","%"),c}generateDiscLayerGcode(e,t,i,s,r){const o=e+1,{cxCam:a,cyCam:c,x:l,y:u}=this.computeDiscCamAndProfile(e),h=this.geometry.sleeveOuter,d=this.geometry.outputPinBearingRadius+this.geometry.se;let p=zs.buildHeader([`; MASTER CYCLOID G-CODE - CYCLOID_DISC_LAYER #${o} OF ${this.geometry.numPlates}`,`; MACHINE OPERATION MODE: ${t}`,`; PROFILE SPECS: CAM OFFSET e=${de(this.geometry.se,2)} mm | CENTER (X=${de(a,1)}, Y=${de(c,1)})`],t,r);return p=p.concat(this.gcodeOpCenterBore(o,a,c,h,s,i)),this.geometry.showOutputPins?p=p.concat(this.gcodeOpOutputHoles(o,a,c,d,s,i)):p=p.concat([";","; --- OPERATION 2: SKIPPED (Show Output Pins & Disc Holes = OFF) ---"]),p=p.concat(this.gcodeOpOuterProfile(o,l,u,s,i)),{filename:`cycloid_disc_layer_${o}.nc`,text:p.join(`
`)}}computeRingPinProfile(e,t,i,s,r){if(e<3)throw new Error("ring_gear_rollers_count must be at least 3");if(i<=0||t<=i)throw new Error("Invalid housing_radius or pin radius");const o=2*Math.PI/e,a=2*t*Math.sin(o/2);if(2*i>=a)throw new Error("Pin radius is too large; adjacent pins overlap");let c=r??0;c||(c=t),Math.abs(c-t)<i&&i<c+t||(c=t);const l=(c**2+t**2-i**2)/(2*c*t),u=Math.acos(Math.max(-1,Math.min(1,l))),h=Math.atan2(c*Math.sin(u),c*Math.cos(u)-t);if(o<=2*u)throw new Error("No ring gap remains between adjacent pin reliefs");const d=32,p=20,g=[],_=(m,f)=>{if(g.length>0){const y=g[g.length-1];if(Math.abs(y[0]-m)<=1e-9+1e-5*Math.abs(m)&&Math.abs(y[1]-f)<=1e-9+1e-5*Math.abs(f))return}g.push([m,f])};for(let m=0;m<e;m+=1){const f=m*o,y=gi(s?f+2*Math.PI-h:f-h,f+h,d),v=Math.cos(f),x=Math.sin(f);for(let M=0;M<y.length;M+=1){const R=y[M];_(t*v+i*Math.cos(R),t*x+i*Math.sin(R))}const T=gi(f+u,f+o-u,p);for(let M=1;M<T.length;M+=1){const R=T[M];_(c*Math.cos(R),c*Math.sin(R))}}return g[g.length-1]=g[0].slice(),g}gcodeHousingInternalContour(e,t,i,s){const r=e[0][0],o=e[0][1],a=[s,"G00 Z5.0",`G00 X${de(r,3)} Y${de(o,3)} ; Safe rapid approach to stator starting point`];for(const c of t){a.push(`G00 X${de(r,3)} Y${de(o,3)} ; Lock entrance coordinate before plunges`),a.push(`G01 Z${de(c,2)} F150.0 ; Plunge Feed into Z Level`);for(let l=1;l<e.length;l+=1){const u=e[l];a.push(`G01 X${de(u[0],3)} Y${de(u[1],3)} F${de(i,1)}`)}a.push(`G01 X${de(r,3)} Y${de(o,3)} F${de(i,1)} ; Close Path Contour`)}return a.push("G00 Z5.0"),a}computeStatorLobeProfile(){const e=gi(0,2*Math.PI,1440);return Ud(this.geometry.rBase,this.geometry.rRoll,this.geometry.se,this.geometry.wallOffset,e)}gcodeStatorLobeContour(e,t,i,s,r){const o=e[0],a=t[0],c=["; --- OPERATION 1: HOUSING INTERNAL STATOR LOBE PROFILE CONTOUR ---","G00 Z5.0",`G00 X${de(o,3)} Y${de(a,3)}`,`G01 Z${de(r,2)} F150.0`];for(const l of i){c.push(`G00 X${de(o,3)} Y${de(a,3)} ; Reset entrance coordinates`),c.push(`G01 Z${de(l,2)} F150.0 ; Plunge Feed into Z layer`);for(let u=1;u<e.length;u+=1)c.push(`G01 X${de(e[u],3)} Y${de(t[u],3)} F${de(s,1)}`);c.push(`G01 X${de(o,3)} Y${de(a,3)} ; Close Stator Lobe Profile Edge`,"G00 Z5.0")}return c.push("G00 Z5.0"),c}gcodeOuterBoundaryCut(e,t){const i=this.geometry.outerHousingRadius,s=i+15,r=0,o=[";","; --- OPERATION 2: OUTERCIRCLE BODY CUT (LEAD-IN TRAJECTORY & SAFETY BRIDGE) ---","G00 Z5.0",`G00 X${de(s,3)} Y${de(r,3)} ; Safe approach entry coordinate outside raw blank stock`];for(let a=0;a<e.length;a+=1){const c=e[a],l=a===e.length-1;o.push(`; --- Z Layer Pass ${a+1} of ${e.length} (Z = ${de(c,2)}) ---`,`G01 Z${de(c,2)} F150.0 ; Plunge Feed into Z layer`,`G01 X${de(i,3)} Y0.000 F${de(t,1)} ; [Lead-In Pass] Straight line entry cut piercing`);for(let u=1;u<=356;u+=1){const h=u*(Math.PI/180);o.push(`G01 X${de(i*Math.cos(h),3)} Y${de(i*Math.sin(h),3)} F${de(t,1)}`)}l?o.push("M00          ; [SAFETY TAB STOP] Program pauses! Secure housing with magnets or clamp tabs to avoid wire breakage.","; Cycle start resumes to dissolve remaining 2mm tab support bridge instantly."):o.push("; [Skipping M00 Hold] Material is still thick enough on previous depth layers.");for(let u=357;u<=360;u+=1){const h=u*(Math.PI/180);o.push(`G01 X${de(i*Math.cos(h),3)} Y${de(i*Math.sin(h),3)} F${de(t,1)}`)}o.push(`G01 X${de(s,3)} Y${de(r,3)} F${de(t,1)} ; Retract to safe entry point before next step`)}return o.push("G00 Z5.0","M05","M30","%"),o}generateHousingGcode(e,t,i,s,r,o){const a=YE(e);let c,l;a===0?(c="OUTER_HOUSING_GEAR (MODE: SEPARATE PIN BORES)",l="outer_housing_gear_pin_bores.nc"):a===1?(c="OUTER_HOUSING_GEAR (MODE: INTEGRAL INTERNAL PINS)",l="outer_housing_gear_integrated_pins.nc"):(c="OUTER_HOUSING_GEAR (MODE: STATOR LOBE PROFILE)",l="outer_housing_gear_stator_lobe.nc");let u=zs.buildHeader([`; MASTER CYCLOID G-CODE - ${c}`,`; MACHINE OPERATION MODE: ${t}`,"; PRODUCTION SPECS: EXTERNAL SEPARATION PROCESS WITH SAFETY TAB BRIDGE"],t,r);const h=this.geometry.housingRadius,d=this.geometry.ringGearRollersCount;if(a===0){const p=this.computeRingPinProfile(d,h,this.geometry.housingHoleRadius,!1,this.geometry.innerHousingRadius||void 0);u=u.concat(this.gcodeHousingInternalContour(p,o,i,"; --- OPERATION 1: INTERNAL CORE - PIN RELIEF SINGLE CONTOUR ---"))}else if(a===1){const p=this.computeRingPinProfile(d,h,this.geometry.housingHoleRadius,!0,this.geometry.innerHousingRadius||void 0);u=u.concat(this.gcodeHousingInternalContour(p,o,i,"; --- OPERATION 1: INTERNAL PIN + TRIMMED RING ARC ---"))}else{const p=this.computeStatorLobeProfile();u=u.concat(this.gcodeStatorLobeContour(p.x,p.y,o,i,s))}return u=u.concat(this.gcodeOuterBoundaryCut(o,i)),{filename:l,text:u.join(`
`)}}generateGcodeForAllLayers(e){const t=zs.computeZPasses(e.machineMode,e.cutDepth,e.stepDown),i=[];for(let s=0;s<this.geometry.numPlates;s+=1)i.push(this.generateDiscLayerGcode(s,e.machineMode,e.feedRate,t,e.spindleSpeed));return i.push(this.generateHousingGcode(e.pinFig,e.machineMode,e.feedRate,e.cutDepth,e.spindleSpeed,t)),i}}function Dl(n){return n===0?"Housing-Pins":n===2?"Housing+Pins":"NonePin"}function jE(n,e){const t=n.lastIndexOf("."),i=t>=0?n.slice(0,t):n,s=t>=0?n.slice(t):"";return`${i}_${Dl(e)}${s}`}function gh(n,e,t,i=!1){const[s,r,o]=t,a=s*s+r*r+o*o,c=i?-1:1,l=[s,r,o],u=[[0,0,0],[0,0,0],[0,0,0]];for(let h=0;h<3;h+=1)for(let d=0;d<3;d+=1){const p=(h===d?a:0)-l[h]*l[d];u[h][d]=n[h][d]+c*e*p}return u}function KE(n,e){return[[n[0][0]+e[0][0],n[0][1]+e[0][1],n[0][2]+e[0][2]],[n[1][0]+e[1][0],n[1][1]+e[1][1],n[1][2]+e[1][2]],[n[2][0]+e[2][0],n[2][1]+e[2][1],n[2][2]+e[2][2]]]}function La(n){return[[n[0][0]*1e-9,n[0][1]*1e-9,n[0][2]*1e-9],[n[1][0]*1e-9,n[1][1]*1e-9,n[1][2]*1e-9],[n[2][0]*1e-9,n[2][1]*1e-9,n[2][2]*1e-9]]}class _h{massG=0;moment=[0,0,0];inertiaOrigin=[[0,0,0],[0,0,0],[0,0,0]];add(e,t,i){if(!(e<=0)){this.massG+=e;for(let s=0;s<3;s+=1)this.moment[s]=this.moment[s]+e*t[s];this.inertiaOrigin=KE(this.inertiaOrigin,gh(i,e,t))}}get com(){return this.massG<=0?[0,0,0]:[this.moment[0]/this.massG,this.moment[1]/this.massG,this.moment[2]/this.massG]}get inertiaAtCom(){return gh(this.inertiaOrigin,this.massG,this.com,!0)}get inertiaAboutOrigin(){return this.inertiaOrigin}}function qE(n,e,t){let i=0,s=0,r=0,o=0,a=0,c=0,l=0,u=0,h=0,d=0;for(let O=0;O<e.length;O+=3){const z=e[O]*3,Y=e[O+1]*3,q=e[O+2]*3,G=n[z],se=n[z+1],re=n[z+2],fe=n[Y],Pe=n[Y+1],He=n[Y+2],Ve=n[q],Be=n[q+1],$=n[q+2],J=G*(Pe*$-He*Be)+se*(He*Ve-fe*$)+re*(fe*Be-Pe*Ve);i+=J,s+=J*(G+fe+Ve),r+=J*(se+Pe+Be),o+=J*(re+He+$),a+=J*(G*G+fe*fe+Ve*Ve+G*fe+G*Ve+fe*Ve),c+=J*(se*se+Pe*Pe+Be*Be+se*Pe+se*Be+Pe*Be),l+=J*(re*re+He*He+$*$+re*He+re*$+He*$),u+=J*(2*(G*se+fe*Pe+Ve*Be)+G*Pe+G*Be+fe*se+fe*Be+Ve*se+Ve*Pe),h+=J*(2*(G*re+fe*He+Ve*$)+G*He+G*$+fe*re+fe*$+Ve*re+Ve*He),d+=J*(2*(se*re+Pe*He+Be*$)+se*He+se*$+Pe*re+Pe*$+Be*re+Be*He)}const p=i/6,g=p/1e3*t;if(p===0)return{volumeMm3:0,massG:0,comMm:[0,0,0],inertiaGmm2:[[0,0,0],[0,0,0],[0,0,0]]};const _=[s/(4*i),r/(4*i),o/(4*i)],m=a/60,f=c/60,y=l/60,v=u/120,x=h/120,T=d/120,M=[[f+y,-v,-x],[-v,m+y,-T],[-x,-T,m+f]],[R,P,S]=_,E=R*R+P*P+S*S,C=[[E-R*R,-R*P,-R*S],[-R*P,E-P*P,-P*S],[-R*S,-P*S,E-S*S]],U=t/1e3,H=[[0,0,0],[0,0,0],[0,0,0]];for(let O=0;O<3;O+=1)for(let z=0;z<3;z+=1)H[O][z]=(M[O][z]-p*C[O][z])*U;return{volumeMm3:p,massG:g,comMm:_,inertiaGmm2:H}}function xh(n,e,t,i,s){const r=Math.cos(s),o=Math.sin(s),a=n.positions,c=new Float64Array(a.length);for(let l=0;l<a.length;l+=3){const u=a[l],h=a[l+1];c[l]=u*r-h*o+e,c[l+1]=u*o+h*r+t,c[l+2]=a[l+2]+i}return c}function ZE(n){let e=0,t=0;for(const a of n)e+=a.positions.length,t+=a.indices.length;const i=new Float64Array(e),s=new Uint32Array(t);let r=0,o=0;for(const a of n){i.set(a.positions,r);const c=r/3;for(let l=0;l<a.indices.length;l+=1)s[o+l]=a.indices[l]+c;r+=a.positions.length,o+=a.indices.length}return{positions:i,indices:s}}function JE(n,e,t){const i=co(e),s=new _h,r=[],o=[...fs].sort((a,c)=>a.order-c.order);for(const a of o)for(const c of Jl(a.key)){if(!Ks(c,t))continue;const l=c.material?ad[c.material]:void 0,u=l?l.densityGcm3:0,h=[];if(c.key===wi)for(let _=0;_<i.plateCount;_+=1){const m=`plates[${_}]`,f=n.get(m);if(!f)continue;const y=uo(m,i,{modeFig:0,frame:0,explode:0});h.push({positions:xh(f,y.x,y.y,y.z,y.rotZ),indices:f.indices})}else{const _=n.get(c.key);if(_)h.push(_);else{const m=[];for(let f=0;;f+=1){const y=`${c.key}[${f}]`,v=n.get(y);if(!v)break;const x=uo(y,i,{modeFig:0,frame:0,explode:0});m.push({positions:xh(v,x.x,x.y,x.z,x.rotZ),indices:v.indices})}m.length>0&&h.push(ZE(m))}}if(h.length===0)continue;const d=new _h;let p=0,g=0;for(let _=0;_<h.length;_+=1){const m=h[_],f=qE(m.positions,m.indices,u);d.add(f.massG,f.comMm,f.inertiaGmm2),_===0&&(p=f.volumeMm3,g=f.massG)}s.add(d.massG,d.com,d.inertiaAtCom),r.push({key:c.key,label:c.label,module:a.label,material:l?l.label:"-",densityGcm3:u,qty:h.length,volumeMm3Each:p,massGEach:g,massTotalG:d.massG,comMm:d.com,inertiaKgm2:La(d.inertiaAtCom)})}return{rows:r,totalMassG:s.massG,comMm:s.com,inertiaKgm2:La(s.inertiaAtCom),inertiaAboutOriginKgm2:La(s.inertiaAboutOrigin)}}function Ot(n,e,t=!1){let i=Object.is(n,-0)?`-${0 .toExponential(e)}`:n.toExponential(e);return i=i.replace(/e([+-])(\d)$/,"e$10$2"),t&&!i.startsWith("-")&&(i=` ${i}`),i}function QE(n,e){const t=de(n,e),i=t.startsWith("-"),s=i?t.slice(1):t,r=s.indexOf("."),o=r>=0?s.slice(0,r):s,a=r>=0?s.slice(r):"",c=o.replace(/\B(?=(\d{3})+(?!\d))/g,",");return`${i?"-":""}${c}${a}`}function zr(n){return/[",\r\n]/.test(n)?`"${n.replaceAll('"','""')}"`:n}const eS=["module","part_key","label","material","density_g_cm3","qty","volume_mm3_each","mass_g_each","mass_total_g","com_x_mm","com_y_mm","com_z_mm","Ixx_kgm2","Iyy_kgm2","Izz_kgm2","Ixy_kgm2","Ixz_kgm2","Iyz_kgm2"];function tS(n){const e=[eS.join(",")];for(const s of n.rows){const r=s.inertiaKgm2;e.push([zr(s.module),zr(s.key),zr(s.label),zr(s.material),de(s.densityGcm3,2),String(s.qty),de(s.volumeMm3Each,3),de(s.massGEach,3),de(s.massTotalG,3),de(s.comMm[0],4),de(s.comMm[1],4),de(s.comMm[2],4),Ot(r[0][0],6),Ot(r[1][1],6),Ot(r[2][2],6),Ot(r[0][1],6),Ot(r[0][2],6),Ot(r[1][2],6)].join(","))}const t=n.inertiaKgm2,i=n.rows.reduce((s,r)=>s+r.qty,0);return e.push(["TOTAL","","ทั้งชุดประกอบ","","",String(i),"","",de(n.totalMassG,3),de(n.comMm[0],4),de(n.comMm[1],4),de(n.comMm[2],4),Ot(t[0][0],6),Ot(t[1][1],6),Ot(t[2][2],6),Ot(t[0][1],6),Ot(t[0][2],6),Ot(t[1][2],6)].join(",")),`\uFEFF${e.join(`\r
`)}\r
`}const nS=34,iS=24;function sS(n){if(n.rows.length===0)return"⚖️ ยังไม่มีชิ้นส่วนให้คำนวณ";const e=["⚖️ มวล · ศูนย์ถ่วง · โมเมนต์ความเฉื่อย"];let t=null;for(const a of n.rows){a.module!==t&&(t=a.module,e.push(`├─ ${t}`));const c=a.qty>1?` x${a.qty}`:"";e.push(`│   ├─ ${`${a.label}${c}`.padEnd(nS)} ${a.material.split(" (")[0].padEnd(iS)} ${de(a.massTotalG,2).padStart(9)} g`);const[l,u,h]=a.comMm;e.push(`│   │     COM = (${de(l,2).padStart(7)}, ${de(u,2).padStart(7)}, ${de(h,2).padStart(7)}) mm   Izz = ${Ot(a.inertiaKgm2[2][2],4)} kg·m²`)}const i=n.rows.reduce((a,c)=>a+c.qty,0);e.push(`└─ รวม ${i} ชิ้น | มวลรวม = ${QE(n.totalMassG,2)} g (${de(n.totalMassG/1e3,4)} kg)`);const[s,r,o]=n.comMm;e.push(`    COM ของทั้งชุด = (${de(s,3)}, ${de(r,3)}, ${de(o,3)}) mm`),e.push("    โมเมนต์ความเฉื่อยรอบ COM ของทั้งชุด (kg·m²):");for(let a=0;a<3;a+=1){const c=n.inertiaKgm2[a];e.push(`      [ ${Ot(c[0],4,!0)}  ${Ot(c[1],4,!0)}  ${Ot(c[2],4,!0)} ]`)}return e.join(`
`)}class rS{controls;params={...It};assembly=null;constructor(e){this.controls=e}setParameters(e){this.params=e}attachAssembly(e){this.assembly=e}get pinFig(){return this.controls.state.pinFig}camProfile(){return Pa(this.params)}status(){return{machineMode:Pa(this.params).machineMode,gearSuffix:Dl(this.pinFig),fileCount:mh(this.params).numPlates+1}}gcodeFiles(){const e=Pa(this.params);return new zs(mh(this.params)).generateGcodeForAllLayers({machineMode:e.machineMode,feedRate:e.feedRate,cutDepth:e.cutDepth,stepDown:e.stepDown,spindleSpeed:e.spindleSpeed,pinFig:this.pinFig})}async downloadGcode(){const e=this.gcodeFiles();if(e.length===0)throw new Error("G-Code generator returned an empty package");for(const r of e)if(r.text.trim()==="")throw new Error(`Empty G-Code content: ${r.filename}`);const t=this.pinFig,i=e.map(r=>({name:jE(r.filename,t),text:r.text.replaceAll(`
`,`\r
`)}));return`${await oM(i)} · housing ${Dl(t)} · ${e.length} files`}bom(){if(!this.assembly)return null;const e=new Map;for(const[t,i]of this.assembly.meshes){const s=i;if(!s.isMesh)continue;const r=s.geometry.getAttribute("position"),o=s.geometry.getIndex();!r||!o||e.set(t,{positions:r.array,indices:o.array})}return JE(e,this.params,this.pinFig)}async downloadBomCsv(){const e=this.requireBom();return Hn(`bom_${si()}.csv`,()=>new Blob([tS(e)],{type:"text/csv"}))}async downloadMassReport(){const e=this.requireBom(),t=`${sS(e)}
`.replaceAll(`
`,`\r
`);return Hn(`mass_report_${si()}.txt`,()=>new Blob([t],{type:"text/plain"}))}requireBom(){const e=this.bom();if(!e)throw new Error("No assembly yet — wait for the mesh to finish loading");return e}}const Kd=document.querySelector("#viewport"),qd=document.querySelector("#gui-root"),Zd=document.querySelector("#status"),Jd=document.querySelector("#sidebar"),Qd=document.querySelector("#core-readout"),ep=document.querySelector("#axis-gizmo"),tp=document.querySelector("#help-dialog"),np=document.querySelector("#help-close"),ip=document.querySelector("#qa-share"),sp=document.querySelector("#qa-export"),rp=document.querySelector("#qa-help");if(!Kd||!qd||!Zd||!Jd||!Qd||!ep||!tp||!np||!ip||!sp||!rp)throw new Error("Page elements not found (#viewport / #gui-root / #status / #sidebar / #core-readout / #axis-gizmo / #help-dialog / #help-close / #qa-share / #qa-export / #qa-help)");function vt(n){Zd.textContent=n}const op=[{label:"Parameters",ok:Object.keys(It).length===Object.keys(nb).length,detail:`${Object.keys(It).length} keys`},{label:"Parts",ok:Si.length>0,detail:`${Si.length} parts`},{label:"Materials",ok:wl.length>0,detail:`${wl.length} entries`},{label:"Modules",ok:fs.length>0,detail:`${fs.length} modules`}],yh=op.filter(n=>!n.ok);for(const n of op)console.log(`${n.ok?"✅":"❌"} ${n.label}: ${n.detail}`);if(yh.length>0)throw new Error(`Golden data incomplete: ${yh.map(n=>n.label).join(", ")}`);const Hr=vo({n:0,N:1,num_plates:99,pin_fig:7});console.log(`ℹ️  validateParameters guard: n=${Hr.n} N=${Hr.N} num_plates=${Hr.num_plates} pin_fig=${Hr.pin_fig}`);console.log(`ℹ️  Plate 0 color = ${Mo(0)}`);const yn=new Ky({canvas:Kd,gridBounds:ir(new Tn(new N(-1,-1,-1),new N(1,1,1))),showGrid:!0,showAxes:!1}),bt=new yv(yn);yn.setReporter(n=>vt(n));const gc=new fE(yn,bt),Ci=new rS(bt),$e={...It},oS={housing:0,housing_lobed:1,housing_with_pins:2};function fo(n){return Math.min(2,Math.max(0,Math.trunc(n)))}const ut=wE(qd,yn,bt,gc,Ci,{onNotice:n=>vt(n),getParams:()=>$e,onRingGearChange:n=>_c(n,{persist:!0}),onShowOutputPinsChange:n=>{$e.show_output_pins=n,Nl()},onPrintClearanceChange:n=>{$e.print_clearance=n,Nl()},onCamParamChange:(n,e)=>lp(n,e),onExportWorkspace:()=>up(),onImportWorkspace:n=>{hS(n)},onResetWorkspace:()=>dp(),getWorkspaceSavedAt:()=>pc()?.savedAt??null,onShareLink:()=>{cp()},onLiveParamChange:(n,e)=>cS(n,e),onPartsVisibilityChanged:()=>Qs.refreshVisibility()}),aS=new Jy(ep,yn);yn.start();const lS=HE(tp,rp,np);ip.addEventListener("click",()=>{cp()});sp.addEventListener("click",()=>{ut.revealExport()});const Lo=kE(ut.partFolder,{getParams:()=>$e,onApply:()=>{Nl()}});Lo.showPart(null);const Qs=CE(Jd,{onSelect:n=>{ut.gui.open();const e=oS[n];e!==void 0&&_c(e,{persist:!0}),Lo.showPart(n)},onTogglePart:(n,e)=>{bt.setPartVisible(n,e),ut.refreshTree();const t=xn(n)?.label??n;vt(e?`👁️ Shown: ${t}`:`🙈 Hidden: ${t}`)},onToggleModule:(n,e)=>{bt.setModuleVisible(n,e),ut.refreshTree();const t=(ld[n]?.labelEn??n).replace("Module: ","");vt(e?`👁️ Group shown: ${t}`:`🙈 Group hidden: ${t}`)},getVisibility:()=>({partVisible:bt.state.partVisible,moduleVisible:bt.state.moduleVisible,available:new Set(bt.loadedKeys.filter(n=>bt.isAvailableInPinFig(n)))})});function er(n){Object.assign($e,vo(n)),bt.setParameters(n),Ci.setParameters($e);const e=Number(n.mode_fig??0);Number.isFinite(e)&&bt.setModeFig(e);const t=Number(n.pin_fig??0);Number.isFinite(t)&&fo(t)!==bt.state.pinFig&&ap(fo(t)),ut.syncAnimation(),ut.syncHousing(),ut.syncDisplayPins(),ut.syncPrinting(),ut.syncCam(),ut.refreshStats(),Lo.refreshValues()}function ap(n){bt.setPinFig(n),ut.refreshTree(),fp(),ut.syncHousing(),ut.refreshStats()}function _c(n,e={}){const t=bt.state.pinFig,i=fo(n);if(i===t)return;ap(i),$e.pin_fig=i,e.persist&&(or({...$e}),ut.refreshWorkspace(),Gn($e));const s=()=>`🏠 Ring gear: ${Vd[i]} · G-Code: _${Ci.status().gearSuffix}`;if(t===0!=(i===0)){const o=ni({...$e});ti({...$e},o).then(()=>{Kr===o&&e.announce!==!1&&vt(s())})}else e.announce!==!1&&vt(s())}function lp(n,e){$e[n]=e,or({...$e}),ut.refreshWorkspace(),Gn($e),Ci.setParameters($e),ut.refreshStats(),vt(`⚙️ CAM — ${n}: ${e}`)}function cS(n,e){$e[n]=e,or({...$e}),ut.refreshWorkspace(),Gn($e),ut.refreshStats(),vt(n==="fm"?`⚙️ Speed: ${e} frames/rev`:`⚙️ Mechanism mode: ${e===1?"Mode 2":"Mode 1"}`)}let Ia=!1,Kr="",Ls=null;async function ti(n,e){if(bt.setParameters(n),Ci.setParameters($e),Qd.textContent=GE($e),!(e===Kr||Ls?.digest===e)&&(Ls={params:n,digest:e},!Ia)){Ia=!0;try{for(;Ls!==null;){const t=Ls;Ls=null,Kr=t.digest;try{vt("🔄 Building geometry (TS)...");const i=Number(t.params.pin_fig??0),s=await cE({params:t.params,pinFig:i,onProgress:o=>vt(`🔄 ${o}`)}),r=Number($e.pin_fig??i);bt.state.pinFig=fo(Number.isFinite(r)?r:i),pS(s),fp(),ut.syncHousing(),ut.refreshTree()}catch(i){Kr="",vt(`❌ Geometry build failed: ${i.message}`),console.error("[assembly]",i)}}}finally{Ia=!1,ut.refreshStats()}}}function Nl(){const n={...$e};or(n),ut.refreshWorkspace(),Gn(n),ti(n,ni(n))}function ni(n){const e=JSON.stringify(n);let t=2166136261;for(let i=0;i<e.length;i+=1)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return`local#${(t>>>0).toString(16)}`}let bh;function Gn(n,e=!1){window.clearTimeout(bh);const t=()=>{const i=jd(n);if(i!==window.location.href)try{window.history.replaceState(null,"",i)}catch{}};e?t():bh=window.setTimeout(t,300)}async function uS(n){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(n),!0}catch{}try{const e=document.createElement("textarea");e.value=n,e.setAttribute("readonly",""),e.style.position="fixed",e.style.opacity="0",document.body.appendChild(e),e.select();const t=document.execCommand("copy");return e.remove(),t}catch{return!1}}async function cp(){const n=jd($e);try{window.history.replaceState(null,"",n)}catch{}const e=await uS(n);vt(e?"🔗 Share link copied — paste it anywhere":"⚠️ Copy blocked — the share link is in the address bar")}async function up(){const n=gE(),e=Gd({...$e});try{return vt(`✅ ${await Hn(n,()=>new Blob([e],{type:"application/json"}))}`),n}catch(t){return vt(`❌ Export failed: ${t.message}`),null}}async function hp(n){const e=_E(n);er(e),or($e),ut.refreshWorkspace(),Gn($e,!0),vt("📂 Workspace imported"),await ti({...$e},ni($e))}async function hS(n){try{await hp(await n.text())}catch(e){vt(`❌ Import failed: ${e.message}`)}}function dp(){Hd(),er({...It}),ut.refreshWorkspace(),Gn($e,!0),vt("↺ Reset to defaults"),ti({...$e},ni({...It}))}async function dS(){const n=Yd(window.location.hash);if(n){er(n),Gn($e,!0),vt("🔗 Shared setup loaded from link"),await ti({...$e},ni($e));return}const e=pc();if(e){er(e.params),Gn($e,!0),vt("📂 Loaded settings saved in this browser"),await ti({...$e},ni($e));return}await ti({...$e},ni({...It}))}let pp=[];function fp(){Qs.setStatus({skippedByParams:pp,hiddenByPinFig:bt.loadedKeys.filter(n=>!bt.isAvailableInPinFig(n))}),Qs.refreshVisibility()}function pS(n){yn.clearAssembly(),yn.add(n.group);const e=Ll(n),t=ir(e);yn.setGridBounds(t),yn.frameObject(e),bt.attach(n),gc.attachAssembly(n),Ci.attachAssembly(n),pp=n.skippedByParams,Qs.setStatus({skippedByParams:n.skippedByParams,hiddenByPinFig:n.hiddenByPinFig});const i=`Built ${n.meshes.size} parts · ${n.totalTriangles.toLocaleString("en-US")} triangles · ${n.elapsedMs} ms`,s=n.skippedByParams.length>0?` · skipped ${n.skippedByParams.length} parts (not built with this parameter set): `+n.skippedByParams.join(", "):"";vt(s!==""?`⚠️ ${i}${s}`:i),console.log(`[assembly] ${i}${s}`+(n.hiddenByPinFig.length>0?` · hidden by pin_fig=${bt.state.pinFig}: ${n.hiddenByPinFig.join(", ")}`:"")),fS(n)}function fS(n){new URLSearchParams(window.location.search).has("debug")&&(window.__viewer={scene:yn,panel:ut,controls:bt,clip:gc,cam:Ci,sidebar:Qs,partPanel:Lo,axisGizmo:aS,help:lS,currentParams:$e,computeGridFrameBounds:ir,assembly:n,ringGear:t=>_c(t,{persist:!0}),camEdit:(t,i)=>lp(t,i),workspace:{read:()=>pc(),clear:()=>Hd(),exportJson:()=>Gd({...$e}),exportFile:()=>up(),importText:t=>hp(t),reset:()=>dp()}})}window.addEventListener("hashchange",()=>{const n=Yd(window.location.hash);n&&(er(n),Gn($e,!0),vt("🔗 Shared setup loaded from link"),ti({...$e},ni($e)))});dS();ut.refreshStats();setInterval(ut.refreshStats,1e3);console.log(`ℹ️  Shortcuts: G = Grid · A = Axes · P = Projection · R = Reset camera · F = Frame
ℹ️             E = Explode · X = X-Ray · B = Edges · C = Section · Space = Play/Pause
ℹ️             X/Y/Z triad (bottom-left) = click an axis to snap the camera
ℹ️             / = Search parts · ? = Help guide`);console.log("ℹ️  Standalone app — 100% geometry built in the browser (TS) · no connection/sync with GUI 2D");
//# sourceMappingURL=index-B_o_CqSe.js.map
