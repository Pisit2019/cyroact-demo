(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const To="180",as={ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wp=0,zc=1,$p=2,Oh=1,Bh=2,Un=3,Vn=0,Kt=1,un=2,ii=0,ls=1,Hc=2,Gc=3,Vc=4,Xp=5,_i=100,Yp=101,Kp=102,jp=103,qp=104,Zp=200,Jp=201,Qp=202,ef=203,Xa=204,Ya=205,tf=206,nf=207,sf=208,rf=209,of=210,af=211,lf=212,cf=213,uf=214,Ka=0,ja=1,qa=2,ps=3,Za=4,Ja=5,Qa=6,el=7,kh=0,hf=1,df=2,si=0,pf=1,ff=2,mf=3,zh=4,gf=5,_f=6,xf=7,Hh=300,fs=301,ms=302,ro=303,tl=304,Ao=306,oo=1e3,ei=1001,ao=1002,fn=1003,Gh=1004,Vs=1005,bn=1006,Zr=1007,ti=1008,Rn=1009,Vh=1010,Wh=1011,Qs=1012,ql=1013,wi=1014,kn=1015,ur=1016,Zl=1017,Jl=1018,er=1020,$h=35902,Xh=35899,Yh=1021,Kh=1022,dn=1023,tr=1026,nr=1027,jh=1028,Ql=1029,qh=1030,ec=1031,tc=1033,Jr=33776,Qr=33777,eo=33778,to=33779,nl=35840,il=35841,sl=35842,rl=35843,ol=36196,al=37492,ll=37496,cl=37808,ul=37809,hl=37810,dl=37811,pl=37812,fl=37813,ml=37814,gl=37815,_l=37816,xl=37817,yl=37818,bl=37819,vl=37820,Ml=37821,El=36492,Sl=36494,wl=36495,Tl=36283,Al=36284,Rl=36285,Cl=36286,yf=2300,bf=2301,vf=3200,Mf=3201,Zh=0,Ef=1,Bn="",Xt="srgb",gs="srgb-linear",lo="linear",ht="srgb",Bi=7680,$o=7681,Xo=34055,Yo=34056,Sf=517,co=519,wf=512,Tf=513,Af=514,Jh=515,Rf=516,Cf=517,Pf=518,Lf=519,Wc=35044,$c="300 es",wn=2e3,uo=2001;class Ii{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xc=1234567;const cs=Math.PI/180,_s=180/Math.PI;function ws(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function nc(n,e){return(n%e+e)%e}function If(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Df(n,e,t){return n!==e?(t-n)/(e-n):0}function Ys(n,e,t){return(1-t)*n+t*e}function Nf(n,e,t,i){return Ys(n,e,1-Math.exp(-t*i))}function Ff(n,e=1){return e-Math.abs(nc(n,e*2)-e)}function Uf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Of(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Bf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kf(n,e){return n+Math.random()*(e-n)}function zf(n){return n*(.5-Math.random())}function Hf(n){n!==void 0&&(Xc=n);let e=Xc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gf(n){return n*cs}function Vf(n){return n*_s}function Wf(n){return(n&n-1)===0&&n!==0}function $f(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Yf(n,e,t,i,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function is(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ni={DEG2RAD:cs,RAD2DEG:_s,generateUUID:ws,clamp:qe,euclideanModulo:nc,mapLinear:If,inverseLerp:Df,lerp:Ys,damp:Nf,pingpong:Ff,smoothstep:Uf,smootherstep:Of,randInt:Bf,randFloat:kf,randFloatSpread:zf,seededRandom:Hf,degToRad:Gf,radToDeg:Vf,isPowerOfTwo:Wf,ceilPowerOfTwo:$f,floorPowerOfTwo:Xf,setQuaternionFromProperEuler:Yf,normalize:Wt,denormalize:is};class Be{constructor(e=0,t=0){Be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3];const d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==d||l!==p||u!==g){let m=1-a;const f=c*d+l*p+u*g+h*_,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){const T=Math.sqrt(v),M=Math.atan2(T,f*y);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T}const x=a*y;if(c=c*m+d*x,l=l*m+p*x,u=u*m+g*x,h=h*m+_*x,m===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-a*p,e[t+2]=l*g+u*p+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ko.copy(this).projectOnVector(e),this.sub(Ko)}reflect(e){return this.sub(Ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ko=new D,Yc=new Wn;class Ke{constructor(e,t,i,s,r,o,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],y=s[1],v=s[4],x=s[7],T=s[2],M=s[5],R=s[8];return r[0]=o*_+a*y+c*T,r[3]=o*m+a*v+c*M,r[6]=o*f+a*x+c*R,r[1]=l*_+u*y+h*T,r[4]=l*m+u*v+h*M,r[7]=l*f+u*x+h*R,r[2]=d*_+p*y+g*T,r[5]=d*m+p*v+g*M,r[8]=d*f+p*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,p=l*r-o*c,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(s*l-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(jo.makeScale(e,t)),this}rotate(e){return this.premultiply(jo.makeRotation(-e)),this}translate(e,t){return this.premultiply(jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const jo=new Ke;function Qh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kf(){const n=ho("canvas");return n.style.display="block",n}const Kc={};function ir(n){n in Kc||(Kc[n]=!0,console.warn(n))}function jf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const jc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){const n={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gs]:{primaries:e,whitePoint:i,transfer:lo,toXYZ:jc,fromXYZ:qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:jc,fromXYZ:qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}const at=qf();function zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ki;class ed{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ki===void 0&&(ki=ho("canvas")),ki.width=e.width,ki.height=e.height;const s=ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ki}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ho("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zn(t[i]/255)*255):t[i]=zn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zf=0;class Ro{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qo(s[o].image)):r.push(qo(s[o]))}else r=qo(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function qo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ed.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jf=0;const Zo=new D;class Gt extends Ii{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,i=ei,s=ei,r=bn,o=ti,a=dn,c=Rn,l=Gt.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=ws(),this.name="",this.source=new Ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zo).x}get height(){return this.source.getSize(Zo).y}get depth(){return this.source.getSize(Zo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oo:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oo:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Hh;Gt.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,i=0,s=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,x=(p+1)/2,T=(f+1)/2,M=(u+d)/4,R=(h+_)/4,P=(g+m)/4;return v>x&&v>T?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=R/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=M/s,r=P/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=R/r,s=P/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qf extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new Gt(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ro(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends Qf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class td extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class em extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vn{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_r.copy(i.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),xr.subVectors(this.max,Fs),zi.subVectors(e.a,Fs),Hi.subVectors(e.b,Fs),Gi.subVectors(e.c,Fs),Yn.subVectors(Hi,zi),Kn.subVectors(Gi,Hi),ui.subVectors(zi,Gi);let t=[0,-Yn.z,Yn.y,0,-Kn.z,Kn.y,0,-ui.z,ui.y,Yn.z,0,-Yn.x,Kn.z,0,-Kn.x,ui.z,0,-ui.x,-Yn.y,Yn.x,0,-Kn.y,Kn.x,0,-ui.y,ui.x,0];return!Jo(t,zi,Hi,Gi,xr)||(t=[1,0,0,0,1,0,0,0,1],!Jo(t,zi,Hi,Gi,xr))?!1:(yr.crossVectors(Yn,Kn),t=[yr.x,yr.y,yr.z],Jo(t,zi,Hi,Gi,xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ln=[new D,new D,new D,new D,new D,new D,new D,new D],_n=new D,_r=new vn,zi=new D,Hi=new D,Gi=new D,Yn=new D,Kn=new D,ui=new D,Fs=new D,xr=new D,yr=new D,hi=new D;function Jo(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){hi.fromArray(n,r);const a=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),c=e.dot(hi),l=t.dot(hi),u=i.dot(hi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const tm=new vn,Us=new D,Qo=new D;class Ai{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):tm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);const t=Us.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Us,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(Qo)),this.expandByPoint(Us.copy(e.center).sub(Qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const In=new D,ea=new D,br=new D,jn=new D,ta=new D,vr=new D,na=new D;class Co{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ea.copy(e).add(t).multiplyScalar(.5),br.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(ea);const r=e.distanceTo(t)*.5,o=-this.direction.dot(br),a=jn.dot(this.direction),c=-jn.dot(br),l=jn.lengthSq(),u=Math.abs(1-o*o);let h,d,p,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ea).addScaledVector(br,d),p}intersectSphere(e,t){In.subVectors(e.center,this.origin);const i=In.dot(this.direction),s=In.dot(In)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,i,s,r){ta.subVectors(t,e),vr.subVectors(i,e),na.crossVectors(ta,vr);let o=this.direction.dot(na),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,e);const c=a*this.direction.dot(vr.crossVectors(jn,vr));if(c<0)return null;const l=a*this.direction.dot(ta.cross(jn));if(l<0||c+l>o)return null;const u=-a*jn.dot(na);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,i,s,r,o,a,c,l,u,h,d,p,g,_,m){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,d,p,g,_,m)}set(e,t,i,s,r,o,a,c,l,u,h,d,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),o=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,p=c*h,g=l*u,_=l*h;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,p=c*h,g=l*u,_=l*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nm,e,im)}lookAt(e,t,i){const s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),qn.crossVectors(i,tn),qn.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),qn.crossVectors(i,tn)),qn.normalize(),Mr.crossVectors(tn,qn),s[0]=qn.x,s[4]=Mr.x,s[8]=tn.x,s[1]=qn.y,s[5]=Mr.y,s[9]=tn.y,s[2]=qn.z,s[6]=Mr.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],y=i[3],v=i[7],x=i[11],T=i[15],M=s[0],R=s[4],P=s[8],S=s[12],E=s[1],C=s[5],U=s[9],H=s[13],O=s[2],z=s[6],X=s[10],q=s[14],G=s[3],se=s[7],re=s[11],fe=s[15];return r[0]=o*M+a*E+c*O+l*G,r[4]=o*R+a*C+c*z+l*se,r[8]=o*P+a*U+c*X+l*re,r[12]=o*S+a*H+c*q+l*fe,r[1]=u*M+h*E+d*O+p*G,r[5]=u*R+h*C+d*z+p*se,r[9]=u*P+h*U+d*X+p*re,r[13]=u*S+h*H+d*q+p*fe,r[2]=g*M+_*E+m*O+f*G,r[6]=g*R+_*C+m*z+f*se,r[10]=g*P+_*U+m*X+f*re,r[14]=g*S+_*H+m*q+f*fe,r[3]=y*M+v*E+x*O+T*G,r[7]=y*R+v*C+x*z+T*se,r[11]=y*P+v*U+x*X+T*re,r[15]=y*S+v*H+x*q+T*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*p-i*c*p)+_*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*u-r*c*u)+m*(+t*l*h-t*a*p-r*o*h+i*o*p+r*a*u-i*l*u)+f*(-s*a*u-t*c*h+t*a*d+s*o*h-i*o*d+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],y=h*m*l-_*d*l+_*c*p-a*m*p-h*c*f+a*d*f,v=g*d*l-u*m*l-g*c*p+o*m*p+u*c*f-o*d*f,x=u*_*l-g*h*l+g*a*p-o*_*p-u*a*f+o*h*f,T=g*h*c-u*_*c-g*a*d+o*_*d+u*a*m-o*h*m,M=t*y+i*v+s*x+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/M;return e[0]=y*R,e[1]=(_*d*r-h*m*r-_*s*p+i*m*p+h*s*f-i*d*f)*R,e[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*f+i*c*f)*R,e[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*p-i*c*p)*R,e[4]=v*R,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*f-t*c*f)*R,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*p+t*c*p)*R,e[8]=x*R,e[9]=(g*h*r-u*_*r-g*i*p+t*_*p+u*i*f-t*h*f)*R,e[10]=(o*_*r-g*a*r+g*i*l-t*_*l-o*i*f+t*a*f)*R,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*p-t*a*p)*R,e[12]=T*R,e[13]=(u*_*s-g*h*s+g*i*d-t*_*d-u*i*m+t*h*m)*R,e[14]=(g*a*s-o*_*s-g*i*c+t*_*c+o*i*m-t*a*m)*R,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*d+t*a*d)*R,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,p=r*u,g=r*h,_=o*u,m=o*h,f=a*h,y=c*l,v=c*u,x=c*h,T=i.x,M=i.y,R=i.z;return s[0]=(1-(_+f))*T,s[1]=(p+x)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(p-x)*M,s[5]=(1-(d+f))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(g+v)*R,s[9]=(m-y)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Vi.set(s[0],s[1],s[2]).length();const o=Vi.set(s[4],s[5],s[6]).length(),a=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);const l=1/r,u=1/o,h=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=h,xn.elements[9]*=h,xn.elements[10]*=h,t.setFromRotationMatrix(xn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=wn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===wn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===uo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=wn,c=!1){const l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===wn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===uo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Vi=new D,xn=new mt,nm=new D(0,0,0),im=new D(1,1,1),qn=new D,Mr=new D,tn=new D,Zc=new mt,Jc=new Wn;class Cn{constructor(e=0,t=0,i=0,s=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class ic{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sm=0;const Qc=new D,Wi=new Wn,Dn=new mt,Er=new D,Os=new D,rm=new D,om=new Wn,eu=new D(1,0,0),tu=new D(0,1,0),nu=new D(0,0,1),iu={type:"added"},am={type:"removed"},$i={type:"childadded",child:null},ia={type:"childremoved",child:null};class Rt extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new D,t=new Cn,i=new Wn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new Ke}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(eu,e)}rotateY(e){return this.rotateOnAxis(tu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return Qc.copy(e).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eu,e)}translateY(e){return this.translateOnAxis(tu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Er.copy(e):Er.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Os,Er,this.up):Dn.lookAt(Er,Os,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iu),$i.child=e,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(am),ia.child=e,this.dispatchEvent(ia),ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iu),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Rt.DEFAULT_UP=new D(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new D,Nn=new D,sa=new D,Fn=new D,Xi=new D,Yi=new D,su=new D,ra=new D,oa=new D,aa=new D,la=new bt,ca=new bt,ua=new bt;class hn{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yn.subVectors(e,t),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){yn.subVectors(s,t),Nn.subVectors(i,t),sa.subVectors(e,t);const o=yn.dot(yn),a=yn.dot(Nn),c=yn.dot(sa),l=Nn.dot(Nn),u=Nn.dot(sa),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(o,Fn.y),c.addScaledVector(a,Fn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return la.setScalar(0),ca.setScalar(0),ua.setScalar(0),la.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,i),ua.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(la,r.x),o.addScaledVector(ca,r.y),o.addScaledVector(ua,r.z),o}static isFrontFacing(e,t,i,s){return yn.subVectors(i,t),Nn.subVectors(e,t),yn.cross(Nn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),yn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return hn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Xi.subVectors(s,i),Yi.subVectors(r,i),ra.subVectors(e,i);const c=Xi.dot(ra),l=Yi.dot(ra);if(c<=0&&l<=0)return t.copy(i);oa.subVectors(e,s);const u=Xi.dot(oa),h=Yi.dot(oa);if(u>=0&&h<=u)return t.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Xi,o);aa.subVectors(e,r);const p=Xi.dot(aa),g=Yi.dot(aa);if(g>=0&&p<=g)return t.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Yi,a);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return su.subVectors(r,s),a=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(su,a);const f=1/(m+_+d);return o=_*f,a=d*f,t.copy(i).addScaledVector(Xi,o).addScaledVector(Yi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=nc(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ha(o,r,e+1/3),this.g=ha(o,r,e),this.b=ha(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const i=nd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return at.workingToColorSpace(Bt.copy(this),e),Math.round(qe(Bt.r*255,0,255))*65536+Math.round(qe(Bt.g*255,0,255))*256+Math.round(qe(Bt.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Bt.copy(this),t);const i=Bt.r,s=Bt.g,r=Bt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Xt){at.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,i=Bt.g,s=Bt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(Sr);const i=Ys(Zn.h,Sr.h,t),s=Ys(Zn.s,Sr.s,t),r=Ys(Zn.l,Sr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Ze;Ze.NAMES=nd;let lm=0;class Ts extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=ls,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=Ya,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=co,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(i.blending=this.blending),this.side!==Vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ya&&(i.blendDst=this.blendDst),this.blendEquation!==_i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==co&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class xs extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new D,wr=new Be;let cm=0;class Dt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=is(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=is(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=is(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=is(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wc&&(e.usage=this.usage),e}}class id extends Dt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class sc extends Dt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Nt extends Dt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let um=0;const cn=new mt,da=new Rt,Ki=new D,nn=new vn,Bs=new vn,Lt=new D;class Zt extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qh(e)?sc:id)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,i){return cn.makeTranslation(e,t,i),this.applyMatrix4(cn),this}scale(e,t,i){return cn.makeScale(e,t,i),this.applyMatrix4(cn),this}lookAt(e){return da.lookAt(e),da.updateMatrix(),this.applyMatrix4(da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(nn.min,Bs.min),nn.expandByPoint(Lt),Lt.addVectors(nn.max,Bs.max),nn.expandByPoint(Lt)):(nn.expandByPoint(Bs.min),nn.expandByPoint(Bs.max))}nn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Lt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Lt.fromBufferAttribute(a,l),c&&(Ki.fromBufferAttribute(e,l),Lt.add(Ki)),s=Math.max(s,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new D,c[P]=new D;const l=new D,u=new D,h=new D,d=new Be,p=new Be,g=new Be,_=new D,m=new D;function f(P,S,E){l.fromBufferAttribute(i,P),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,E),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,E),u.sub(l),h.sub(l),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),a[P].add(_),a[S].add(_),a[E].add(_),c[P].add(m),c[S].add(m),c[E].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,S=y.length;P<S;++P){const E=y[P],C=E.start,U=E.count;for(let H=C,O=C+U;H<O;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const v=new D,x=new D,T=new D,M=new D;function R(P){T.fromBufferAttribute(s,P),M.copy(T);const S=a[P];v.copy(S),v.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(M,S);const C=x.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,C)}for(let P=0,S=y.length;P<S;++P){const E=y[P],C=E.start,U=E.count;for(let H=C,O=C+U;H<O;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new Dt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Zt,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ru=new mt,di=new Co,Tr=new Ai,ou=new D,Ar=new D,Rr=new D,Cr=new D,pa=new D,Pr=new D,au=new D,Lr=new D;class Ht extends Rt{constructor(e=new Zt,t=new xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(pa.fromBufferAttribute(h,e),o?Pr.addScaledVector(pa,u):Pr.addScaledVector(pa.sub(t),u))}t.add(Pr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere),Tr.applyMatrix4(r),di.copy(e.ray).recast(e.near),!(Tr.containsPoint(di.origin)===!1&&(di.intersectSphere(Tr,ou)===null||di.origin.distanceToSquared(ou)>(e.far-e.near)**2))&&(ru.copy(r).invert(),di.copy(e.ray).applyMatrix4(ru),!(i.boundingBox!==null&&di.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,T=v;x<T;x+=3){const M=a.getX(x),R=a.getX(x+1),P=a.getX(x+2);s=Ir(this,f,e,i,l,u,h,M,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const y=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=Ir(this,o,e,i,l,u,h,y,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,T=v;x<T;x+=3){const M=x,R=x+1,P=x+2;s=Ir(this,f,e,i,l,u,h,M,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const y=m,v=m+1,x=m+2;s=Ir(this,o,e,i,l,u,h,y,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function hm(n,e,t,i,s,r,o,a){let c;if(e.side===Kt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Vn,a),c===null)return null;Lr.copy(a),Lr.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Lr);return l<t.near||l>t.far?null:{distance:l,point:Lr.clone(),object:n}}function Ir(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ar),n.getVertexPosition(c,Rr),n.getVertexPosition(l,Cr);const u=hm(n,e,t,i,Ar,Rr,Cr,au);if(u){const h=new D;hn.getBarycoord(au,Ar,Rr,Cr,h),s&&(u.uv=hn.getInterpolatedAttribute(s,a,c,l,h,new Be)),r&&(u.uv1=hn.getInterpolatedAttribute(r,a,c,l,h,new Be)),o&&(u.normal=hn.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new D,materialIndex:0};hn.getNormal(Ar,Rr,Cr,d.normal),u.face=d,u.barycoord=h}return u}class hr extends Zt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(h,2));function g(_,m,f,y,v,x,T,M,R,P,S){const E=x/R,C=T/P,U=x/2,H=T/2,O=M/2,z=R+1,X=P+1;let q=0,G=0;const se=new D;for(let re=0;re<X;re++){const fe=re*C-H;for(let Ce=0;Ce<z;Ce++){const Ge=Ce*E-U;se[_]=Ge*y,se[m]=fe*v,se[f]=O,l.push(se.x,se.y,se.z),se[_]=0,se[m]=0,se[f]=M>0?1:-1,u.push(se.x,se.y,se.z),h.push(Ce/R),h.push(1-re/P),q+=1}}for(let re=0;re<P;re++)for(let fe=0;fe<R;fe++){const Ce=d+fe+z*re,Ge=d+fe+z*(re+1),We=d+(fe+1)+z*(re+1),ke=d+(fe+1)+z*re;c.push(Ce,Ge,ke),c.push(Ge,We,ke),G+=6}a.addGroup(p,G,S),p+=G,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ys(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function $t(n){const e={};for(let t=0;t<n.length;t++){const i=ys(n[t]);for(const s in i)e[s]=i[s]}return e}function dm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const pm={clone:ys,merge:$t};var fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class rd extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new D,lu=new Be,cu=new Be;class sn extends rd{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,lu,cu),t.subVectors(cu,lu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(cs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ji=-90,qi=1;class gm extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(ji,qi,e,t);s.layers=this.layers,this.add(s);const r=new sn(ji,qi,e,t);r.layers=this.layers,this.add(r);const o=new sn(ji,qi,e,t);o.layers=this.layers,this.add(o);const a=new sn(ji,qi,e,t);a.layers=this.layers,this.add(a);const c=new sn(ji,qi,e,t);c.layers=this.layers,this.add(c);const l=new sn(ji,qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class od extends Gt{constructor(e=[],t=fs,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _m extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new od(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hr(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:ii});r.uniforms.tEquirect.value=t;const o=new Ht(s,r),a=t.minFilter;return t.minFilter===ti&&(t.minFilter=bn),new gm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class bi extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xm={type:"move"};class fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Pl extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ma=new D,ym=new D,bm=new Ke;class On{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ma.subVectors(i,t).cross(ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ma),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||bm.getNormalMatrix(e),s=this.coplanarPoint(ma).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new Ai,vm=new Be(.5,.5),Dr=new D;class rc{constructor(e=new On,t=new On,i=new On,s=new On,r=new On,o=new On){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wn,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],y=r[12],v=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,p-u,f-g,T-y).normalize(),s[1].setComponents(l+o,p+u,f+g,T+y).normalize(),s[2].setComponents(l+a,p+h,f+_,T+v).normalize(),s[3].setComponents(l-a,p-h,f-_,T-v).normalize(),i)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,p-d,f-m,T-x).normalize();else if(s[4].setComponents(l-c,p-d,f-m,T-x).normalize(),t===wn)s[5].setComponents(l+c,p+d,f+m,T+x).normalize();else if(t===uo)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);const t=vm.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Dr.x=s.normal.x>0?e.max.x:e.min.x,Dr.y=s.normal.y>0?e.max.y:e.min.y,Dr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class As extends Ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const po=new D,fo=new D,uu=new mt,ks=new Co,Nr=new Ai,ga=new D,hu=new D;class ad extends Rt{constructor(e=new Zt,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)po.fromBufferAttribute(t,s-1),fo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=po.distanceTo(fo);e.setAttribute("lineDistance",new Nt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nr.copy(i.boundingSphere),Nr.applyMatrix4(s),Nr.radius+=r,e.ray.intersectsSphere(Nr)===!1)return;uu.copy(s).invert(),ks.copy(e.ray).applyMatrix4(uu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=u.getX(_),y=u.getX(_+1),v=Fr(this,e,ks,c,f,y,_);v&&t.push(v)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),f=Fr(this,e,ks,c,_,m,g-1);f&&t.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=Fr(this,e,ks,c,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){const _=Fr(this,e,ks,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fr(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(po.fromBufferAttribute(a,s),fo.fromBufferAttribute(a,r),t.distanceSqToSegment(po,fo,ga,hu)>i)return;ga.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ga);if(!(l<e.near||l>e.far))return{distance:l,point:hu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const du=new D,pu=new D;class Po extends ad{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)du.fromBufferAttribute(t,s),pu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+du.distanceTo(pu);e.setAttribute("lineDistance",new Nt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _a extends Gt{constructor(e,t,i,s,r,o,a,c,l,u,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class Mm extends Gt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ld extends Gt{constructor(e,t,i=wi,s,r,o,a=fn,c=fn,l,u=tr,h=1){if(u!==tr&&u!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class cd extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}const Ur=new D,Or=new D,xa=new D,Br=new hn;class ud extends Zt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(cs*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:_,b:m,c:f}=Br;if(_.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),f.fromBufferAttribute(a,l[2]),Br.getNormal(xa),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){const v=(y+1)%3,x=h[y],T=h[v],M=Br[u[y]],R=Br[u[v]],P=`${x}_${T}`,S=`${T}_${x}`;S in d&&d[S]?(xa.dot(d[S].normal)<=r&&(p.push(M.x,M.y,M.z),p.push(R.x,R.y,R.z)),d[S]=null):P in d||(d[P]={index0:l[y],index1:l[v],normal:xa.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:m}=d[g];Ur.fromBufferAttribute(a,_),Or.fromBufferAttribute(a,m),p.push(Ur.x,Ur.y,Ur.z),p.push(Or.x,Or.y,Or.z)}this.setAttribute("position",new Nt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Em(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=hd(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Rm(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){const p=n[d],g=n[d+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return sr(r,o,t,a,c,l,0),o}function hd(n,e,t,i,s){let r;if(s===km(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=fu(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=fu(o/i|0,n[o],n[o+1],r);return r&&bs(r,r.next)&&(or(r),r=r.next),r}function Ri(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(bs(t,t.next)||xt(t.prev,t,t.next)===0)){if(or(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function sr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Dm(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?wm(n,i,s,r):Sm(n)){e.push(c.i,n.i,l.i),or(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Tm(Ri(n),e),sr(n,e,t,i,s,r,2)):o===2&&Am(n,e,t,i,s,r):sr(Ri(n),e,t,i,s,r,1);break}}}function Sm(n){const e=n.prev,t=n,i=n.next;if(xt(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&Ws(s,a,r,c,o,l,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wm(n,e,t,i){const s=n.prev,r=n,o=n.next;if(xt(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,c,l),g=Math.min(u,h,d),_=Math.max(a,c,l),m=Math.max(u,h,d),f=Ll(p,g,e,t,i),y=Ll(_,m,e,t,i);let v=n.prevZ,x=n.nextZ;for(;v&&v.z>=f&&x&&x.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ws(a,u,c,h,l,d,v.x,v.y)&&xt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ws(a,u,c,h,l,d,x.x,x.y)&&xt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ws(a,u,c,h,l,d,v.x,v.y)&&xt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ws(a,u,c,h,l,d,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Tm(n,e){let t=n;do{const i=t.prev,s=t.next.next;!bs(i,s)&&pd(i,t,t.next,s)&&rr(i,s)&&rr(s,i)&&(e.push(i.i,t.i,s.i),or(t),or(t.next),t=n=s),t=t.next}while(t!==n);return Ri(t)}function Am(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Um(o,a)){let c=fd(o,a);o=Ri(o,o.next),c=Ri(c,c.next),sr(o,e,t,i,s,r,0),sr(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Rm(n,e,t,i){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=hd(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Fm(l))}s.sort(Cm);for(let r=0;r<s.length;r++)t=Pm(s[r],t);return t}function Cm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Pm(n,e){const t=Lm(n,e);if(!t)return e;const i=fd(t,n);return Ri(i,i.next),Ri(t,t.next)}function Lm(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,o;if(bs(n,t))return t;do{if(bs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&dd(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const h=Math.abs(s-t.y)/(i-t.x);rr(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Im(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Im(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function Dm(n,e,t,i){let s=n;do s.z===0&&(s.z=Ll(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Nm(s)}function Nm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Ll(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Fm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function dd(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ws(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&dd(n,e,t,i,s,r,o,a)}function Um(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Om(n,e)&&(rr(n,e)&&rr(e,n)&&Bm(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||bs(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function bs(n,e){return n.x===e.x&&n.y===e.y}function pd(n,e,t,i){const s=zr(xt(n,e,t)),r=zr(xt(n,e,i)),o=zr(xt(t,i,n)),a=zr(xt(t,i,e));return!!(s!==r&&o!==a||s===0&&kr(n,t,e)||r===0&&kr(n,i,e)||o===0&&kr(t,n,i)||a===0&&kr(t,e,i))}function kr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function zr(n){return n>0?1:n<0?-1:0}function Om(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&pd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function rr(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function Bm(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function fd(n,e){const t=Il(n.i,n.x,n.y),i=Il(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function fu(n,e,t,i){const s=Il(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function or(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Il(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function km(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class zm{static triangulate(e,t,i=2){return Em(e,t,i)}}class oc{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return oc.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];mu(e),gu(i,e);let o=e.length;t.forEach(mu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,gu(i,t[c]);const a=zm.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function mu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class vs extends Zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const y=f*d-o;for(let v=0;v<l;v++){const x=v*h-r;g.push(x,-y,0),_.push(0,0,1),m.push(v/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){const v=y+l*f,x=y+l*(f+1),T=y+1+l*(f+1),M=y+1+l*f;p.push(v,x,M),p.push(x,T,M)}this.setIndex(p),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vs(e.width,e.height,e.widthSegments,e.heightSegments)}}class mo extends Ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hm extends mo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Gm extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vm extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ac extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const ya=new mt,_u=new D,xu=new D;class md{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rc,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xu),t.updateMatrixWorld(),ya.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ya)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Wm extends md{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=_s*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class $m extends ac{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class lc extends rd{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Xm extends md{constructor(){super(new lc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ba extends ac{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Xm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class va extends ac{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ym extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const cc="\\[\\]\\.:\\/",Km=new RegExp("["+cc+"]","g"),uc="[^"+cc+"]",jm="[^"+cc.replace("\\.","")+"]",qm=/((?:WC+[\/:])*)/.source.replace("WC",uc),Zm=/(WCOD+)?/.source.replace("WCOD",jm),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),eg=new RegExp("^"+qm+Zm+Jm+Qm+"$"),tg=["material","materials","bones","map"];class ng{constructor(e,t,i){const s=i||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class ot{constructor(e,t,i){this.path=t,this.parsedPath=i||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,i):new ot(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(e){const t=eg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);tg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=ng;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const yu=new mt;class gd{constructor(e,t,i=0,s=1/0){this.ray=new Co(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yu),this}intersectObject(e,t=!0,i=[]){return Dl(e,this,i,t),i.sort(bu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Dl(e[s],this,i,t);return i.sort(bu),i}}function bu(n,e){return n.distance-e.distance}function Dl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Dl(r[o],e,t,!0)}}class vu{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ig extends Po{constructor(e=10,t=10,i=4473924,s=8947848){i=new Ze(i),s=new Ze(s);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let d=0,p=0,g=-a;d<=t;d++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const _=d===r?i:s;_.toArray(l,p),p+=3,_.toArray(l,p),p+=3,_.toArray(l,p),p+=3,_.toArray(l,p),p+=3}const u=new Zt;u.setAttribute("position",new Nt(c,3)),u.setAttribute("color",new Nt(l,3));const h=new As({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class sg extends ad{constructor(e,t=1,i=16776960){const s=i,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Zt;o.setAttribute("position",new Nt(r,3)),o.computeBoundingSphere(),super(o,new As({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;const a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new Zt;c.setAttribute("position",new Nt(a,3)),c.computeBoundingSphere(),this.add(new Ht(c,new xs({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}class rg extends Po{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new Zt;s.setAttribute("position",new Nt(t,3)),s.setAttribute("color",new Nt(i,3));const r=new As({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,i){const s=new Ze,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class og extends Ii{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Mu(n,e,t,i){const s=ag(i);switch(t){case Yh:return n*e;case jh:return n*e/s.components*s.byteLength;case Ql:return n*e/s.components*s.byteLength;case qh:return n*e*2/s.components*s.byteLength;case ec:return n*e*2/s.components*s.byteLength;case Kh:return n*e*3/s.components*s.byteLength;case dn:return n*e*4/s.components*s.byteLength;case tc:return n*e*4/s.components*s.byteLength;case Jr:case Qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:case rl:return Math.max(n,16)*Math.max(e,8)/4;case nl:case sl:return Math.max(n,8)*Math.max(e,8)/2;case ol:case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case El:case Sl:case wl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tl:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Rl:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(n){switch(n){case Rn:case Vh:return{byteLength:1,components:1};case Qs:case Wh:case ur:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case wi:case ql:case kn:return{byteLength:4,components:1};case $h:case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:To}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=To);function _d(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function lg(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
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
#endif`,hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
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
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_g=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,Eg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ig=`#define PI 3.141592653589793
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
} // validated`,Dg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ng=`vec3 transformedNormal = objectNormal;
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
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e_=`uniform bool receiveShadow;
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
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o_=`PhysicalMaterial material;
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
#endif`,a_=`struct PhysicalMaterial {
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
}`,l_=`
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
#endif`,c_=`#if defined( RE_IndirectDiffuse )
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
#endif`,u_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,__=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x_=`#if defined( USE_POINTS_UV )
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
#endif`,y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`#ifdef USE_MORPHTARGETS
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
#endif`,w_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L_=`#ifdef USE_NORMALMAP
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
#endif`,I_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y_=`float getShadowMask() {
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
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z_=`#ifdef USE_SKINNING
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
#endif`,J_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const l0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`#include <common>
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
}`,m0=`#if DEPTH_PACKING == 3200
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
}`,g0=`#define DISTANCE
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
}`,_0=`#define DISTANCE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`uniform float scale;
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
}`,v0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,S0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
}`,T0=`#define MATCAP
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
}`,A0=`#define MATCAP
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
}`,R0=`#define NORMAL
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
}`,C0=`#define NORMAL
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
}`,P0=`#define PHONG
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
}`,L0=`#define PHONG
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
}`,I0=`#define STANDARD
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
}`,D0=`#define STANDARD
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
}`,N0=`#define TOON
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
}`,F0=`#define TOON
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
}`,U0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,k0=`uniform vec3 color;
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
}`,z0=`uniform float rotation;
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
}`,H0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:cg,alphahash_pars_fragment:ug,alphamap_fragment:hg,alphamap_pars_fragment:dg,alphatest_fragment:pg,alphatest_pars_fragment:fg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:_g,batching_vertex:xg,begin_vertex:yg,beginnormal_vertex:bg,bsdfs:vg,iridescence_fragment:Mg,bumpmap_pars_fragment:Eg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Ag,color_fragment:Rg,color_pars_fragment:Cg,color_pars_vertex:Pg,color_vertex:Lg,common:Ig,cube_uv_reflection_fragment:Dg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Fg,displacementmap_vertex:Ug,emissivemap_fragment:Og,emissivemap_pars_fragment:Bg,colorspace_fragment:kg,colorspace_pars_fragment:zg,envmap_fragment:Hg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Vg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:t_,envmap_vertex:$g,fog_vertex:Xg,fog_pars_vertex:Yg,fog_fragment:Kg,fog_pars_fragment:jg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Zg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:Qg,lights_pars_begin:e_,lights_toon_fragment:n_,lights_toon_pars_fragment:i_,lights_phong_fragment:s_,lights_phong_pars_fragment:r_,lights_physical_fragment:o_,lights_physical_pars_fragment:a_,lights_fragment_begin:l_,lights_fragment_maps:c_,lights_fragment_end:u_,logdepthbuf_fragment:h_,logdepthbuf_pars_fragment:d_,logdepthbuf_pars_vertex:p_,logdepthbuf_vertex:f_,map_fragment:m_,map_pars_fragment:g_,map_particle_fragment:__,map_particle_pars_fragment:x_,metalnessmap_fragment:y_,metalnessmap_pars_fragment:b_,morphinstance_vertex:v_,morphcolor_vertex:M_,morphnormal_vertex:E_,morphtarget_pars_vertex:S_,morphtarget_vertex:w_,normal_fragment_begin:T_,normal_fragment_maps:A_,normal_pars_fragment:R_,normal_pars_vertex:C_,normal_vertex:P_,normalmap_pars_fragment:L_,clearcoat_normal_fragment_begin:I_,clearcoat_normal_fragment_maps:D_,clearcoat_pars_fragment:N_,iridescence_pars_fragment:F_,opaque_fragment:U_,packing:O_,premultiplied_alpha_fragment:B_,project_vertex:k_,dithering_fragment:z_,dithering_pars_fragment:H_,roughnessmap_fragment:G_,roughnessmap_pars_fragment:V_,shadowmap_pars_fragment:W_,shadowmap_pars_vertex:$_,shadowmap_vertex:X_,shadowmask_pars_fragment:Y_,skinbase_vertex:K_,skinning_pars_vertex:j_,skinning_vertex:q_,skinnormal_vertex:Z_,specularmap_fragment:J_,specularmap_pars_fragment:Q_,tonemapping_fragment:e0,tonemapping_pars_fragment:t0,transmission_fragment:n0,transmission_pars_fragment:i0,uv_pars_fragment:s0,uv_pars_vertex:r0,uv_vertex:o0,worldpos_vertex:a0,background_vert:l0,background_frag:c0,backgroundCube_vert:u0,backgroundCube_frag:h0,cube_vert:d0,cube_frag:p0,depth_vert:f0,depth_frag:m0,distanceRGBA_vert:g0,distanceRGBA_frag:_0,equirect_vert:x0,equirect_frag:y0,linedashed_vert:b0,linedashed_frag:v0,meshbasic_vert:M0,meshbasic_frag:E0,meshlambert_vert:S0,meshlambert_frag:w0,meshmatcap_vert:T0,meshmatcap_frag:A0,meshnormal_vert:R0,meshnormal_frag:C0,meshphong_vert:P0,meshphong_frag:L0,meshphysical_vert:I0,meshphysical_frag:D0,meshtoon_vert:N0,meshtoon_frag:F0,points_vert:U0,points_frag:O0,shadow_vert:B0,shadow_frag:k0,sprite_vert:z0,sprite_frag:H0},ge={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Sn={basic:{uniforms:$t([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:$t([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:$t([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:$t([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:$t([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:$t([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:$t([ge.points,ge.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:$t([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:$t([ge.common,ge.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:$t([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:$t([ge.sprite,ge.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:$t([ge.common,ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:$t([ge.lights,ge.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Sn.physical={uniforms:$t([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Hr={r:0,b:0,g:0},fi=new Cn,G0=new mt;function V0(n,e,t,i,s,r,o){const a=new Ze(0);let c=r===!0?0:1,l,u,h=null,d=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1;const T=g(v);T===null?f(a,c):T&&T.isColor&&(f(T,1),x=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Ao)?(u===void 0&&(u=new Ht(new hr(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:ys(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fi.copy(x.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(G0.makeRotationFromEuler(fi)),u.material.toneMapped=at.getTransfer(T.colorSpace)!==ht,(h!==T||d!==T.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,p=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ht(new vs(2,2),new oi({name:"BackgroundMaterial",uniforms:ys(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=at.getTransfer(T.colorSpace)!==ht,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=T,d=T.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,x){v.getRGB(Hr,sd(n)),i.buffers.color.setClear(Hr.r,Hr.g,Hr.b,x,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:_,addToRenderList:m,dispose:y}}function W0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(E,C,U,H,O){let z=!1;const X=h(H,U,C);r!==X&&(r=X,l(r.object)),z=p(E,H,U,O),z&&g(E,H,U,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(E,C,U,H),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function h(E,C,U){const H=U.wireframe===!0;let O=i[E.id];O===void 0&&(O={},i[E.id]=O);let z=O[C.id];z===void 0&&(z={},O[C.id]=z);let X=z[H];return X===void 0&&(X=d(c()),z[H]=X),X}function d(E){const C=[],U=[],H=[];for(let O=0;O<t;O++)C[O]=0,U[O]=0,H[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:H,object:E,attributes:{},index:null}}function p(E,C,U,H){const O=r.attributes,z=C.attributes;let X=0;const q=U.getAttributes();for(const G in q)if(q[G].location>=0){const re=O[G];let fe=z[G];if(fe===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(fe=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(fe=E.instanceColor)),re===void 0||re.attribute!==fe||fe&&re.data!==fe.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(E,C,U,H){const O={},z=C.attributes;let X=0;const q=U.getAttributes();for(const G in q)if(q[G].location>=0){let re=z[G];re===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(re=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(re=E.instanceColor));const fe={};fe.attribute=re,re&&re.data&&(fe.data=re.data),O[G]=fe,X++}r.attributes=O,r.attributesNum=X,r.index=H}function _(){const E=r.newAttributes;for(let C=0,U=E.length;C<U;C++)E[C]=0}function m(E){f(E,0)}function f(E,C){const U=r.newAttributes,H=r.enabledAttributes,O=r.attributeDivisors;U[E]=1,H[E]===0&&(n.enableVertexAttribArray(E),H[E]=1),O[E]!==C&&(n.vertexAttribDivisor(E,C),O[E]=C)}function y(){const E=r.newAttributes,C=r.enabledAttributes;for(let U=0,H=C.length;U<H;U++)C[U]!==E[U]&&(n.disableVertexAttribArray(U),C[U]=0)}function v(E,C,U,H,O,z,X){X===!0?n.vertexAttribIPointer(E,C,U,O,z):n.vertexAttribPointer(E,C,U,H,O,z)}function x(E,C,U,H){_();const O=H.attributes,z=U.getAttributes(),X=C.defaultAttributeValues;for(const q in z){const G=z[q];if(G.location>=0){let se=O[q];if(se===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),se!==void 0){const re=se.normalized,fe=se.itemSize,Ce=e.get(se);if(Ce===void 0)continue;const Ge=Ce.buffer,We=Ce.type,ke=Ce.bytesPerElement,Y=We===n.INT||We===n.UNSIGNED_INT||se.gpuType===ql;if(se.isInterleavedBufferAttribute){const Z=se.data,Ee=Z.stride,Ue=se.offset;if(Z.isInstancedInterleavedBuffer){for(let ve=0;ve<G.locationSize;ve++)f(G.location+ve,Z.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ve=0;ve<G.locationSize;ve++)m(G.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let ve=0;ve<G.locationSize;ve++)v(G.location+ve,fe/G.locationSize,We,re,Ee*ke,(Ue+fe/G.locationSize*ve)*ke,Y)}else{if(se.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)f(G.location+Z,se.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Z=0;Z<G.locationSize;Z++)m(G.location+Z);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let Z=0;Z<G.locationSize;Z++)v(G.location+Z,fe/G.locationSize,We,re,fe*ke,fe/G.locationSize*Z*ke,Y)}}else if(X!==void 0){const re=X[q];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(G.location,re);break;case 3:n.vertexAttrib3fv(G.location,re);break;case 4:n.vertexAttrib4fv(G.location,re);break;default:n.vertexAttrib1fv(G.location,re)}}}}y()}function T(){P();for(const E in i){const C=i[E];for(const U in C){const H=C[U];for(const O in H)u(H[O].object),delete H[O];delete C[U]}delete i[E]}}function M(E){if(i[E.id]===void 0)return;const C=i[E.id];for(const U in C){const H=C[U];for(const O in H)u(H[O].object),delete H[O];delete C[U]}delete i[E.id]}function R(E){for(const C in i){const U=i[C];if(U[E.id]===void 0)continue;const H=U[E.id];for(const O in H)u(H[O].object),delete H[O];delete U[E.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function $0(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function c(l,u,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function X0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==dn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const P=R===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Rn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==kn&&!P)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:T,maxSamples:M}}function Y0(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new On,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const y=r?0:i,v=y*4;let x=f.clippingState||null;c.value=x,x=u(g,d,v,p);for(let T=0;T!==v;++T)x[T]=t[T];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,x=p;v!==_;++v,x+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function K0(n){let e=new WeakMap;function t(o,a){return a===ro?o.mapping=fs:a===tl&&(o.mapping=ms),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ro||a===tl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new _m(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const os=4,Eu=[.125,.215,.35,.446,.526,.582],xi=20,Ma=new lc,Su=new Ze;let Ea=null,Sa=0,wa=0,Ta=!1;const gi=(1+Math.sqrt(5))/2,Zi=1/gi,wu=[new D(-gi,Zi,0),new D(gi,Zi,0),new D(-Zi,0,gi),new D(Zi,0,gi),new D(0,gi,-Zi),new D(0,gi,Zi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],j0=new D;class Nl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=j0}=r;Ea=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ea,Sa,wa),this._renderer.xr.enabled=Ta,e.scissorTest=!1,Gr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ea=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:ur,format:dn,colorSpace:gs,depthBuffer:!1},s=Tu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q0(r)),this._blurMaterial=Z0(r,e,t)}return s}_compileMaterial(e){const t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,Ma)}_sceneToCubeUV(e,t,i,s,r){const c=new sn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Su),h.toneMapping=si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new xs({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),m=new Ht(new hr,_);let f=!1;const y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,f=!0):(_.color.copy(Su),f=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));const T=this._cubeSize;Gr(s,x*T,v>2?T:0,T,T),h.setRenderTarget(s),f&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===fs||e.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Gr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ma)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wu[(s-r-1)%wu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ht(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*xi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const f=[];let y=0;for(let R=0;R<xi;++R){const P=R/_,S=Math.exp(-P*P/2);f.push(S),R===0?y+=S:R<m&&(y+=2*S)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;const x=this._sizeLods[s],T=3*x*(s>v-os?s-v+os:0),M=4*(this._cubeSize-x);Gr(t,T,M,3*x,2*x),c.setRenderTarget(t),c.render(h,Ma)}}function q0(n){const e=[],t=[],i=[];let s=n;const r=n-os+1+Eu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>n-os?c=Eu[o-n+os-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,f=1,y=new Float32Array(_*g*p),v=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let M=0;M<p;M++){const R=M%3*2/3-1,P=M>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];y.set(S,_*g*M),v.set(d,m*g*M);const E=[M,M,M,M,M,M];x.set(E,f*g*M)}const T=new Zt;T.setAttribute("position",new Dt(y,_)),T.setAttribute("uv",new Dt(v,m)),T.setAttribute("faceIndex",new Dt(x,f)),e.push(T),s>os&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Tu(n,e,t){const i=new Ti(n,e,t);return i.texture.mapping=Ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Z0(n,e,t){const i=new Float32Array(xi),s=new D(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Au(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Ru(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function J0(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ro||c===tl,u=c===fs||c===ms;if(l||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Nl(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Nl(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Q0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ir("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ex(n,e,t,i){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(h){const d=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let v=0,x=y.length;v<x;v+=3){const T=y[v+0],M=y[v+1],R=y[v+2];d.push(T,M,M,R,R,T)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){const T=v+0,M=v+1,R=v+2;d.push(T,M,M,R,R,T)}}else return;const m=new(Qh(d)?sc:id)(d,1);m.version=_;const f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){const d=r.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function tx(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*_[y];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function nx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ix(n,e,t){const i=new WeakMap,s=new bt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let E=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var p=E;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,M=1;T>e.maxTextureSize&&(M=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const R=new Float32Array(T*M*4*h),P=new td(R,T,M,h);P.type=kn,P.needsUpdate=!0;const S=x*4;for(let C=0;C<h;C++){const U=f[C],H=y[C],O=v[C],z=T*M*4*C;for(let X=0;X<U.count;X++){const q=X*S;g===!0&&(s.fromBufferAttribute(U,X),R[z+q+0]=s.x,R[z+q+1]=s.y,R[z+q+2]=s.z,R[z+q+3]=0),_===!0&&(s.fromBufferAttribute(H,X),R[z+q+4]=s.x,R[z+q+5]=s.y,R[z+q+6]=s.z,R[z+q+7]=0),m===!0&&(s.fromBufferAttribute(O,X),R[z+q+8]=s.x,R[z+q+9]=s.y,R[z+q+10]=s.z,R[z+q+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:P,size:new Be(T,M)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function sx(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const xd=new Gt,Cu=new ld(1,1),yd=new td,bd=new em,vd=new od,Pu=[],Lu=[],Iu=new Float32Array(16),Du=new Float32Array(9),Nu=new Float32Array(4);function Rs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Lo(n,e){let t=Lu[e];t===void 0&&(t=new Int32Array(e),Lu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function ax(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function lx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function cx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Nu.set(i),n.uniformMatrix2fv(this.addr,!1,Nu),Pt(t,i)}}function ux(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Du.set(i),n.uniformMatrix3fv(this.addr,!1,Du),Pt(t,i)}}function hx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,i))return;Iu.set(i),n.uniformMatrix4fv(this.addr,!1,Iu),Pt(t,i)}}function dx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function fx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function mx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function gx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _x(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function xx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function yx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function bx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Cu.compareFunction=Jh,r=Cu):r=xd,t.setTexture2D(e||r,s)}function vx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||bd,s)}function Mx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||vd,s)}function Ex(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||yd,s)}function Sx(n){switch(n){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return lx;case 35674:return cx;case 35675:return ux;case 35676:return hx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return fx;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return _x;case 36295:return xx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Ex}}function wx(n,e){n.uniform1fv(this.addr,e)}function Tx(n,e){const t=Rs(e,this.size,2);n.uniform2fv(this.addr,t)}function Ax(n,e){const t=Rs(e,this.size,3);n.uniform3fv(this.addr,t)}function Rx(n,e){const t=Rs(e,this.size,4);n.uniform4fv(this.addr,t)}function Cx(n,e){const t=Rs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Px(n,e){const t=Rs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lx(n,e){const t=Rs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ix(n,e){n.uniform1iv(this.addr,e)}function Dx(n,e){n.uniform2iv(this.addr,e)}function Nx(n,e){n.uniform3iv(this.addr,e)}function Fx(n,e){n.uniform4iv(this.addr,e)}function Ux(n,e){n.uniform1uiv(this.addr,e)}function Ox(n,e){n.uniform2uiv(this.addr,e)}function Bx(n,e){n.uniform3uiv(this.addr,e)}function kx(n,e){n.uniform4uiv(this.addr,e)}function zx(n,e,t){const i=this.cache,s=e.length,r=Lo(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||xd,r[o])}function Hx(n,e,t){const i=this.cache,s=e.length,r=Lo(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||bd,r[o])}function Gx(n,e,t){const i=this.cache,s=e.length,r=Lo(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||vd,r[o])}function Vx(n,e,t){const i=this.cache,s=e.length,r=Lo(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Pt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yd,r[o])}function Wx(n){switch(n){case 5126:return wx;case 35664:return Tx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Ix;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Fx;case 5125:return Ux;case 36294:return Ox;case 36295:return Bx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Vx}}class $x{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Sx(t.type)}}class Xx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wx(t.type)}}class Yx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Aa=/(\w+)(\])?(\[|\.)?/g;function Fu(n,e){n.seq.push(e),n.map[e.id]=e}function Kx(n,e,t){const i=n.name,s=i.length;for(Aa.lastIndex=0;;){const r=Aa.exec(i),o=Aa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Fu(t,l===void 0?new $x(a,n,e):new Xx(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Yx(a),Fu(t,h)),t=h}}}class no{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Kx(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Uu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const jx=37297;let qx=0;function Zx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ou=new Ke;function Jx(n){at._getMatrix(Ou,at.workingColorSpace,n);const e=`mat3( ${Ou.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case lo:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Zx(n.getShaderSource(e),a)}else return r}function Qx(n,e){const t=Jx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ey(n,e){let t;switch(e){case pf:t="Linear";break;case ff:t="Reinhard";break;case mf:t="Cineon";break;case zh:t="ACESFilmic";break;case _f:t="AgX";break;case xf:t="Neutral";break;case gf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vr=new D;function ty(){at.getLuminanceCoefficients(Vr);const n=Vr.x.toFixed(4),e=Vr.y.toFixed(4),t=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ny(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function iy(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sy(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $s(n){return n!==""}function ku(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(n){return n.replace(ry,ay)}const oy=new Map;function ay(n,e){let t=je[e];if(t===void 0){const i=oy.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fl(t)}const ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(n){return n.replace(ly,cy)}function cy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function uy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function hy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fs:case ms:e="ENVMAP_TYPE_CUBE";break;case Ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ms&&(e="ENVMAP_MODE_REFRACTION"),e}function py(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kh:e="ENVMAP_BLENDING_MULTIPLY";break;case hf:e="ENVMAP_BLENDING_MIX";break;case df:e="ENVMAP_BLENDING_ADD";break}return e}function fy(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function my(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=uy(t),l=hy(t),u=dy(t),h=py(t),d=fy(t),p=ny(t),g=iy(r),_=s.createProgram();let m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($s).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($s).join(`
`),f.length>0&&(f+=`
`)):(m=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),f=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?je.tonemapping_pars_fragment:"",t.toneMapping!==si?ey("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Qx("linearToOutputTexel",t.outputColorSpace),ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),o=Fl(o),o=ku(o,t),o=zu(o,t),a=Fl(a),a=ku(a,t),a=zu(a,t),o=Hu(o),a=Hu(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=y+m+o,x=y+f+a,T=Uu(s,s.VERTEX_SHADER,v),M=Uu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(C){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(T)||"",O=s.getShaderInfoLog(M)||"",z=U.trim(),X=H.trim(),q=O.trim();let G=!0,se=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,M);else{const re=Bu(s,T,"vertex"),fe=Bu(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+re+`
`+fe)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(X===""||q==="")&&(se=!1);se&&(C.diagnostics={runnable:G,programLog:z,vertexShader:{log:X,prefix:m},fragmentShader:{log:q,prefix:f}})}s.deleteShader(T),s.deleteShader(M),P=new no(s,_),S=sy(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,jx)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=M,this}let gy=0;class _y{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new xy(e),t.set(e,i)),i}}class xy{constructor(e){this.id=gy++,this.code=e,this.usedTimes=0}}function yy(n,e,t,i,s,r,o){const a=new ic,c=new _y,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,E,C,U,H){const O=U.fog,z=H.geometry,X=S.isMeshStandardMaterial?U.environment:null,q=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),G=q&&q.mapping===Ao?q.image.height:null,se=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,fe=re!==void 0?re.length:0;let Ce=0;z.morphAttributes.position!==void 0&&(Ce=1),z.morphAttributes.normal!==void 0&&(Ce=2),z.morphAttributes.color!==void 0&&(Ce=3);let Ge,We,ke,Y;if(se){const nt=Sn[se];Ge=nt.vertexShader,We=nt.fragmentShader}else Ge=S.vertexShader,We=S.fragmentShader,c.update(S),ke=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);const Z=n.getRenderTarget(),Ee=n.state.buffers.depth.getReversed(),Ue=H.isInstancedMesh===!0,ve=H.isBatchedMesh===!0,Xe=!!S.map,vt=!!S.matcap,L=!!q,st=!!S.aoMap,ze=!!S.lightMap,J=!!S.bumpMap,ie=!!S.normalMap,me=!!S.displacementMap,ee=!!S.emissiveMap,pe=!!S.metalnessMap,Ne=!!S.roughnessMap,Ie=S.anisotropy>0,A=S.clearcoat>0,b=S.dispersion>0,k=S.iridescence>0,j=S.sheen>0,ne=S.transmission>0,V=Ie&&!!S.anisotropyMap,Me=A&&!!S.clearcoatMap,le=A&&!!S.clearcoatNormalMap,ye=A&&!!S.clearcoatRoughnessMap,Te=k&&!!S.iridescenceMap,ae=k&&!!S.iridescenceThicknessMap,_e=j&&!!S.sheenColorMap,Fe=j&&!!S.sheenRoughnessMap,Re=!!S.specularMap,oe=!!S.specularColorMap,$e=!!S.specularIntensityMap,N=ne&&!!S.transmissionMap,I=ne&&!!S.thicknessMap,K=!!S.gradientMap,he=!!S.alphaMap,te=S.alphaTest>0,Q=!!S.alphaHash,Se=!!S.extensions;let Ve=si;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ve=n.toneMapping);const Ye={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:Ge,fragmentShader:We,defines:S.defines,customVertexShaderID:ke,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ve,batchingColor:ve&&H._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&H.instanceColor!==null,instancingMorph:Ue&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:gs,alphaToCoverage:!!S.alphaToCoverage,map:Xe,matcap:vt,envMap:L,envMapMode:L&&q.mapping,envMapCubeUVHeight:G,aoMap:st,lightMap:ze,bumpMap:J,normalMap:ie,displacementMap:d&&me,emissiveMap:ee,normalMapObjectSpace:ie&&S.normalMapType===Ef,normalMapTangentSpace:ie&&S.normalMapType===Zh,metalnessMap:pe,roughnessMap:Ne,anisotropy:Ie,anisotropyMap:V,clearcoat:A,clearcoatMap:Me,clearcoatNormalMap:le,clearcoatRoughnessMap:ye,dispersion:b,iridescence:k,iridescenceMap:Te,iridescenceThicknessMap:ae,sheen:j,sheenColorMap:_e,sheenRoughnessMap:Fe,specularMap:Re,specularColorMap:oe,specularIntensityMap:$e,transmission:ne,transmissionMap:N,thicknessMap:I,gradientMap:K,opaque:S.transparent===!1&&S.blending===ls&&S.alphaToCoverage===!1,alphaMap:he,alphaTest:te,alphaHash:Q,combine:S.combine,mapUv:Xe&&_(S.map.channel),aoMapUv:st&&_(S.aoMap.channel),lightMapUv:ze&&_(S.lightMap.channel),bumpMapUv:J&&_(S.bumpMap.channel),normalMapUv:ie&&_(S.normalMap.channel),displacementMapUv:me&&_(S.displacementMap.channel),emissiveMapUv:ee&&_(S.emissiveMap.channel),metalnessMapUv:pe&&_(S.metalnessMap.channel),roughnessMapUv:Ne&&_(S.roughnessMap.channel),anisotropyMapUv:V&&_(S.anisotropyMap.channel),clearcoatMapUv:Me&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(S.sheenRoughnessMap.channel),specularMapUv:Re&&_(S.specularMap.channel),specularColorMapUv:oe&&_(S.specularColorMap.channel),specularIntensityMapUv:$e&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:I&&_(S.thicknessMap.channel),alphaMapUv:he&&_(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ie||Ie),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!z.attributes.uv&&(Xe||he),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ee,skinning:H.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ce,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Xe&&S.map.isVideoTexture===!0&&at.getTransfer(S.map.colorSpace)===ht,decodeVideoTextureEmissive:ee&&S.emissiveMap.isVideoTexture===!0&&at.getTransfer(S.emissiveMap.colorSpace)===ht,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===un,flipSided:S.side===Kt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Se&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&S.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function f(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)E.push(C),E.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(E,S),v(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function y(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function v(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const E=g[S.type];let C;if(E){const U=Sn[E];C=pm.clone(U.uniforms)}else C=S.uniforms;return C}function T(S,E){let C;for(let U=0,H=u.length;U<H;U++){const O=u[U];if(O.cacheKey===E){C=O,++C.usedTimes;break}}return C===void 0&&(C=new my(n,E,S,r),u.push(C)),C}function M(S){if(--S.usedTimes===0){const E=u.indexOf(S);u[E]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:M,releaseShaderCache:R,programs:u,dispose:P}}function by(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function vy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Vu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Wu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,p,g,_,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function a(h,d,p,g,_,m){const f=o(h,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(h,d,p,g,_,m){const f=o(h,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||vy),i.length>1&&i.sort(d||Vu),s.length>1&&s.sort(d||Vu)}function u(){for(let h=e,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function My(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Wu,n.set(i,[o])):s>=r.length?(o=new Wu,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ey(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ze};break;case"SpotLight":t={position:new D,direction:new D,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Sy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let wy=0;function Ty(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ay(n){const e=new Ey,t=Sy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);const s=new D,r=new mt,o=new mt;function a(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,y=0,v=0,x=0,T=0,M=0,R=0;l.sort(Ty);for(let S=0,E=l.length;S<E;S++){const C=l[S],U=C.color,H=C.intensity,O=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=U.r*H,h+=U.g*H,d+=U.b*H;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],H);R++}else if(C.isDirectionalLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,G=t.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=C.shadow.matrix,y++}i.directional[p]=X,p++}else if(C.isSpotLight){const X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(U).multiplyScalar(H),X.distance=O,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[_]=X;const q=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,q.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[_]=q.matrix,C.castShadow){const G=t.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=z,x++}_++}else if(C.isRectAreaLight){const X=e.get(C);X.color.copy(U).multiplyScalar(H),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=X,m++}else if(C.isPointLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const q=C.shadow,G=t.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=X,g++}else if(C.isHemisphereLight){const X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(H),X.groundColor.copy(C.groundColor).multiplyScalar(H),i.hemi[f]=X,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==y||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==T||P.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+T-M,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=y,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=T,P.numLightProbes=R,i.version=wy++)}function c(l,u){let h=0,d=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){const v=l[f];if(v.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(v.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function $u(n){const e=new Ay(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ry(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new $u(n),e.set(s,[a])):r>=o.length?(a=new $u(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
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
}`;function Ly(n,e,t){let i=new rc;const s=new Be,r=new Be,o=new bt,a=new Gm({depthPacking:Mf}),c=new Vm,l={},u=t.maxTextureSize,h={[Vn]:Kt,[Kt]:Vn,[un]:un},d=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Cy,fragmentShader:Py}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Zt;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let f=this.type;this.render=function(M,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const S=n.getRenderTarget(),E=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ii),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const H=f!==Un&&this.type===Un,O=f===Un&&this.type!==Un;for(let z=0,X=M.length;z<X;z++){const q=M[z],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const se=G.getFrameExtents();if(s.multiply(se),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,G.mapSize.y=r.y)),G.map===null||H===!0||O===!0){const fe=this.type!==Un?{minFilter:fn,magFilter:fn}:{};G.map!==null&&G.map.dispose(),G.map=new Ti(s.x,s.y,fe),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const re=G.getViewportCount();for(let fe=0;fe<re;fe++){const Ce=G.getViewport(fe);o.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),U.viewport(o),G.updateMatrices(q,fe),i=G.getFrustum(),x(R,P,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===Un&&y(G,P),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,E,C)};function y(M,R){const P=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ti(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,P,p,_,null)}function v(M,R,P,S){let E=null;const C=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)E=C;else if(E=P.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const U=E.uuid,H=R.uuid;let O=l[U];O===void 0&&(O={},l[U]=O);let z=O[H];z===void 0&&(z=E.clone(),O[H]=z,R.addEventListener("dispose",T)),E=z}if(E.visible=R.visible,E.wireframe=R.wireframe,S===Un?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:h[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=n.properties.get(E);U.light=P}return E}function x(M,R,P,S,E){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===Un)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);const H=e.update(M),O=M.material;if(Array.isArray(O)){const z=H.groups;for(let X=0,q=z.length;X<q;X++){const G=z[X],se=O[G.materialIndex];if(se&&se.visible){const re=v(M,se,S,E);M.onBeforeShadow(n,M,R,P,H,re,G),n.renderBufferDirect(P,null,H,re,M,G),M.onAfterShadow(n,M,R,P,H,re,G)}}}else if(O.visible){const z=v(M,O,S,E);M.onBeforeShadow(n,M,R,P,H,z,null),n.renderBufferDirect(P,null,H,z,M,null),M.onAfterShadow(n,M,R,P,H,z,null)}}const U=M.children;for(let H=0,O=U.length;H<O;H++)x(U[H],R,P,S,E)}function T(M){M.target.removeEventListener("dispose",T);for(const P in l){const S=l[P],E=M.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const Iy={[Ka]:ja,[qa]:Qa,[Za]:el,[ps]:Ja,[ja]:Ka,[Qa]:qa,[el]:Za,[Ja]:ps};function Dy(n,e){function t(){let N=!1;const I=new bt;let K=null;const he=new bt(0,0,0,0);return{setMask:function(te){K!==te&&!N&&(n.colorMask(te,te,te,te),K=te)},setLocked:function(te){N=te},setClear:function(te,Q,Se,Ve,Ye){Ye===!0&&(te*=Ve,Q*=Ve,Se*=Ve),I.set(te,Q,Se,Ve),he.equals(I)===!1&&(n.clearColor(te,Q,Se,Ve),he.copy(I))},reset:function(){N=!1,K=null,he.set(-1,0,0,0)}}}function i(){let N=!1,I=!1,K=null,he=null,te=null;return{setReversed:function(Q){if(I!==Q){const Se=e.get("EXT_clip_control");Q?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),I=Q;const Ve=te;te=null,this.setClear(Ve)}},getReversed:function(){return I},setTest:function(Q){Q?Z(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(Q){K!==Q&&!N&&(n.depthMask(Q),K=Q)},setFunc:function(Q){if(I&&(Q=Iy[Q]),he!==Q){switch(Q){case Ka:n.depthFunc(n.NEVER);break;case ja:n.depthFunc(n.ALWAYS);break;case qa:n.depthFunc(n.LESS);break;case ps:n.depthFunc(n.LEQUAL);break;case Za:n.depthFunc(n.EQUAL);break;case Ja:n.depthFunc(n.GEQUAL);break;case Qa:n.depthFunc(n.GREATER);break;case el:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Q}},setLocked:function(Q){N=Q},setClear:function(Q){te!==Q&&(I&&(Q=1-Q),n.clearDepth(Q),te=Q)},reset:function(){N=!1,K=null,he=null,te=null,I=!1}}}function s(){let N=!1,I=null,K=null,he=null,te=null,Q=null,Se=null,Ve=null,Ye=null;return{setTest:function(nt){N||(nt?Z(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(nt){I!==nt&&!N&&(n.stencilMask(nt),I=nt)},setFunc:function(nt,Jt,on){(K!==nt||he!==Jt||te!==on)&&(n.stencilFunc(nt,Jt,on),K=nt,he=Jt,te=on)},setOp:function(nt,Jt,on){(Q!==nt||Se!==Jt||Ve!==on)&&(n.stencilOp(nt,Jt,on),Q=nt,Se=Jt,Ve=on)},setLocked:function(nt){N=nt},setClear:function(nt){Ye!==nt&&(n.clearStencil(nt),Ye=nt)},reset:function(){N=!1,I=null,K=null,he=null,te=null,Q=null,Se=null,Ve=null,Ye=null}}}const r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,y=null,v=null,x=null,T=null,M=null,R=new Ze(0,0,0),P=0,S=!1,E=null,C=null,U=null,H=null,O=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,q=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=q>=2);let se=null,re={};const fe=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),Ge=new bt().fromArray(fe),We=new bt().fromArray(Ce);function ke(N,I,K,he){const te=new Uint8Array(4),Q=n.createTexture();n.bindTexture(N,Q),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<K;Se++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(I,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(I+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return Q}const Y={};Y[n.TEXTURE_2D]=ke(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=ke(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=ke(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=ke(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(ps),J(!1),ie(zc),Z(n.CULL_FACE),st(ii);function Z(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Ee(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Ue(N,I){return h[N]!==I?(n.bindFramebuffer(N,I),h[N]=I,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=I),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=I),!0):!1}function ve(N,I){let K=p,he=!1;if(N){K=d.get(I),K===void 0&&(K=[],d.set(I,K));const te=N.textures;if(K.length!==te.length||K[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Se=te.length;Q<Se;Q++)K[Q]=n.COLOR_ATTACHMENT0+Q;K.length=te.length,he=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,he=!0);he&&n.drawBuffers(K)}function Xe(N){return g!==N?(n.useProgram(N),g=N,!0):!1}const vt={[_i]:n.FUNC_ADD,[Yp]:n.FUNC_SUBTRACT,[Kp]:n.FUNC_REVERSE_SUBTRACT};vt[jp]=n.MIN,vt[qp]=n.MAX;const L={[Zp]:n.ZERO,[Jp]:n.ONE,[Qp]:n.SRC_COLOR,[Xa]:n.SRC_ALPHA,[of]:n.SRC_ALPHA_SATURATE,[sf]:n.DST_COLOR,[tf]:n.DST_ALPHA,[ef]:n.ONE_MINUS_SRC_COLOR,[Ya]:n.ONE_MINUS_SRC_ALPHA,[rf]:n.ONE_MINUS_DST_COLOR,[nf]:n.ONE_MINUS_DST_ALPHA,[af]:n.CONSTANT_COLOR,[lf]:n.ONE_MINUS_CONSTANT_COLOR,[cf]:n.CONSTANT_ALPHA,[uf]:n.ONE_MINUS_CONSTANT_ALPHA};function st(N,I,K,he,te,Q,Se,Ve,Ye,nt){if(N===ii){_===!0&&(Ee(n.BLEND),_=!1);return}if(_===!1&&(Z(n.BLEND),_=!0),N!==Xp){if(N!==m||nt!==S){if((f!==_i||x!==_i)&&(n.blendEquation(n.FUNC_ADD),f=_i,x=_i),nt)switch(N){case ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hc:n.blendFunc(n.ONE,n.ONE);break;case Gc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,v=null,T=null,M=null,R.set(0,0,0),P=0,m=N,S=nt}return}te=te||I,Q=Q||K,Se=Se||he,(I!==f||te!==x)&&(n.blendEquationSeparate(vt[I],vt[te]),f=I,x=te),(K!==y||he!==v||Q!==T||Se!==M)&&(n.blendFuncSeparate(L[K],L[he],L[Q],L[Se]),y=K,v=he,T=Q,M=Se),(Ve.equals(R)===!1||Ye!==P)&&(n.blendColor(Ve.r,Ve.g,Ve.b,Ye),R.copy(Ve),P=Ye),m=N,S=!1}function ze(N,I){N.side===un?Ee(n.CULL_FACE):Z(n.CULL_FACE);let K=N.side===Kt;I&&(K=!K),J(K),N.blending===ls&&N.transparent===!1?st(ii):st(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const he=N.stencilWrite;a.setTest(he),he&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ee(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(N){E!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),E=N)}function ie(N){N!==Wp?(Z(n.CULL_FACE),N!==C&&(N===zc?n.cullFace(n.BACK):N===$p?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),C=N}function me(N){N!==U&&(X&&n.lineWidth(N),U=N)}function ee(N,I,K){N?(Z(n.POLYGON_OFFSET_FILL),(H!==I||O!==K)&&(n.polygonOffset(I,K),H=I,O=K)):Ee(n.POLYGON_OFFSET_FILL)}function pe(N){N?Z(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function Ne(N){N===void 0&&(N=n.TEXTURE0+z-1),se!==N&&(n.activeTexture(N),se=N)}function Ie(N,I,K){K===void 0&&(se===null?K=n.TEXTURE0+z-1:K=se);let he=re[K];he===void 0&&(he={type:void 0,texture:void 0},re[K]=he),(he.type!==N||he.texture!==I)&&(se!==K&&(n.activeTexture(K),se=K),n.bindTexture(N,I||Y[N]),he.type=N,he.texture=I)}function A(){const N=re[se];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(N){Ge.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Ge.copy(N))}function Fe(N){We.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),We.copy(N))}function Re(N,I){let K=l.get(I);K===void 0&&(K=new WeakMap,l.set(I,K));let he=K.get(N);he===void 0&&(he=n.getUniformBlockIndex(I,N.name),K.set(N,he))}function oe(N,I){const he=l.get(I).get(N);c.get(I)!==he&&(n.uniformBlockBinding(I,he,N.__bindingPointIndex),c.set(I,he))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},se=null,re={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,y=null,v=null,x=null,T=null,M=null,R=new Ze(0,0,0),P=0,S=!1,E=null,C=null,U=null,H=null,O=null,Ge.set(0,0,n.canvas.width,n.canvas.height),We.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:Ee,bindFramebuffer:Ue,drawBuffers:ve,useProgram:Xe,setBlending:st,setMaterial:ze,setFlipSided:J,setCullFace:ie,setLineWidth:me,setPolygonOffset:ee,setScissorTest:pe,activeTexture:Ne,bindTexture:Ie,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:k,texImage2D:Te,texImage3D:ae,updateUBOMapping:Re,uniformBlockBinding:oe,texStorage2D:le,texStorage3D:ye,texSubImage2D:j,texSubImage3D:ne,compressedTexSubImage2D:V,compressedTexSubImage3D:Me,scissor:_e,viewport:Fe,reset:$e}}function Ny(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return p?new OffscreenCanvas(A,b):ho("canvas")}function _(A,b,k){let j=1;const ne=Ie(A);if((ne.width>k||ne.height>k)&&(j=k/Math.max(ne.width,ne.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const V=Math.floor(j*ne.width),Me=Math.floor(j*ne.height);h===void 0&&(h=g(V,Me));const le=b?g(V,Me):h;return le.width=V,le.height=Me,le.getContext("2d").drawImage(A,0,0,V,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+V+"x"+Me+")."),le}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(A,b,k,j,ne=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let V=b;if(b===n.RED&&(k===n.FLOAT&&(V=n.R32F),k===n.HALF_FLOAT&&(V=n.R16F),k===n.UNSIGNED_BYTE&&(V=n.R8)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(V=n.R8UI),k===n.UNSIGNED_SHORT&&(V=n.R16UI),k===n.UNSIGNED_INT&&(V=n.R32UI),k===n.BYTE&&(V=n.R8I),k===n.SHORT&&(V=n.R16I),k===n.INT&&(V=n.R32I)),b===n.RG&&(k===n.FLOAT&&(V=n.RG32F),k===n.HALF_FLOAT&&(V=n.RG16F),k===n.UNSIGNED_BYTE&&(V=n.RG8)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(V=n.RG8UI),k===n.UNSIGNED_SHORT&&(V=n.RG16UI),k===n.UNSIGNED_INT&&(V=n.RG32UI),k===n.BYTE&&(V=n.RG8I),k===n.SHORT&&(V=n.RG16I),k===n.INT&&(V=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(V=n.RGB8UI),k===n.UNSIGNED_SHORT&&(V=n.RGB16UI),k===n.UNSIGNED_INT&&(V=n.RGB32UI),k===n.BYTE&&(V=n.RGB8I),k===n.SHORT&&(V=n.RGB16I),k===n.INT&&(V=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),k===n.UNSIGNED_INT&&(V=n.RGBA32UI),k===n.BYTE&&(V=n.RGBA8I),k===n.SHORT&&(V=n.RGBA16I),k===n.INT&&(V=n.RGBA32I)),b===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),b===n.RGBA){const Me=ne?lo:at.getTransfer(j);k===n.FLOAT&&(V=n.RGBA32F),k===n.HALF_FLOAT&&(V=n.RGBA16F),k===n.UNSIGNED_BYTE&&(V=Me===ht?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function x(A,b){let k;return A?b===null||b===wi||b===er?k=n.DEPTH24_STENCIL8:b===kn?k=n.DEPTH32F_STENCIL8:b===Qs&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===wi||b===er?k=n.DEPTH_COMPONENT24:b===kn?k=n.DEPTH_COMPONENT32F:b===Qs&&(k=n.DEPTH_COMPONENT16),k}function T(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==fn&&A.minFilter!==bn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function M(A){const b=A.target;b.removeEventListener("dispose",M),P(b),b.isVideoTexture&&u.delete(b)}function R(A){const b=A.target;b.removeEventListener("dispose",R),E(b)}function P(A){const b=i.get(A);if(b.__webglInit===void 0)return;const k=A.source,j=d.get(k);if(j){const ne=j[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(A),Object.keys(j).length===0&&d.delete(k)}i.remove(A)}function S(A){const b=i.get(A);n.deleteTexture(b.__webglTexture);const k=A.source,j=d.get(k);delete j[b.__cacheKey],o.memory.textures--}function E(A){const b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ne=0;ne<b.__webglFramebuffer[j].length;ne++)n.deleteFramebuffer(b.__webglFramebuffer[j][ne]);else n.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)n.deleteFramebuffer(b.__webglFramebuffer[j]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=A.textures;for(let j=0,ne=k.length;j<ne;j++){const V=i.get(k[j]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),o.memory.textures--),i.remove(k[j])}i.remove(A)}let C=0;function U(){C=0}function H(){const A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function O(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function z(A,b){const k=i.get(A);if(A.isVideoTexture&&pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,A,b);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function X(A,b){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Y(k,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function q(A,b){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Y(k,A,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function G(A,b){const k=i.get(A);if(A.version>0&&k.__version!==A.version){Z(k,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}const se={[oo]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[ao]:n.MIRRORED_REPEAT},re={[fn]:n.NEAREST,[Gh]:n.NEAREST_MIPMAP_NEAREST,[Vs]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[Zr]:n.LINEAR_MIPMAP_NEAREST,[ti]:n.LINEAR_MIPMAP_LINEAR},fe={[wf]:n.NEVER,[Lf]:n.ALWAYS,[Tf]:n.LESS,[Jh]:n.LEQUAL,[Af]:n.EQUAL,[Pf]:n.GEQUAL,[Rf]:n.GREATER,[Cf]:n.NOTEQUAL};function Ce(A,b){if(b.type===kn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===bn||b.magFilter===Zr||b.magFilter===Vs||b.magFilter===ti||b.minFilter===bn||b.minFilter===Zr||b.minFilter===Vs||b.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,se[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,se[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,se[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,re[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===fn||b.minFilter!==Vs&&b.minFilter!==ti||b.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ge(A,b){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",M));const j=b.source;let ne=d.get(j);ne===void 0&&(ne={},d.set(j,ne));const V=O(b);if(V!==A.__cacheKey){ne[V]===void 0&&(ne[V]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ne[V].usedTimes++;const Me=ne[A.__cacheKey];Me!==void 0&&(ne[A.__cacheKey].usedTimes--,Me.usedTimes===0&&S(b)),A.__cacheKey=V,A.__webglTexture=ne[V].texture}return k}function We(A,b,k){return Math.floor(Math.floor(A/k)/b)}function ke(A,b,k,j){const V=A.updateRanges;if(V.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,k,j,b.data);else{V.sort((ae,_e)=>ae.start-_e.start);let Me=0;for(let ae=1;ae<V.length;ae++){const _e=V[Me],Fe=V[ae],Re=_e.start+_e.count,oe=We(Fe.start,b.width,4),$e=We(_e.start,b.width,4);Fe.start<=Re+1&&oe===$e&&We(Fe.start+Fe.count-1,b.width,4)===oe?_e.count=Math.max(_e.count,Fe.start+Fe.count-_e.start):(++Me,V[Me]=Fe)}V.length=Me+1;const le=n.getParameter(n.UNPACK_ROW_LENGTH),ye=n.getParameter(n.UNPACK_SKIP_PIXELS),Te=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ae=0,_e=V.length;ae<_e;ae++){const Fe=V[ae],Re=Math.floor(Fe.start/4),oe=Math.ceil(Fe.count/4),$e=Re%b.width,N=Math.floor(Re/b.width),I=oe,K=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,$e,N,I,K,k,j,b.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,le),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function Y(A,b,k){let j=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=n.TEXTURE_3D);const ne=Ge(A,b),V=b.source;t.bindTexture(j,A.__webglTexture,n.TEXTURE0+k);const Me=i.get(V);if(V.version!==Me.__version||ne===!0){t.activeTexture(n.TEXTURE0+k);const le=at.getPrimaries(at.workingColorSpace),ye=b.colorSpace===Bn?null:at.getPrimaries(b.colorSpace),Te=b.colorSpace===Bn||le===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ae=_(b.image,!1,s.maxTextureSize);ae=Ne(b,ae);const _e=r.convert(b.format,b.colorSpace),Fe=r.convert(b.type);let Re=v(b.internalFormat,_e,Fe,b.colorSpace,b.isVideoTexture);Ce(j,b);let oe;const $e=b.mipmaps,N=b.isVideoTexture!==!0,I=Me.__version===void 0||ne===!0,K=V.dataReady,he=T(b,ae);if(b.isDepthTexture)Re=x(b.format===nr,b.type),I&&(N?t.texStorage2D(n.TEXTURE_2D,1,Re,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Re,ae.width,ae.height,0,_e,Fe,null));else if(b.isDataTexture)if($e.length>0){N&&I&&t.texStorage2D(n.TEXTURE_2D,he,Re,$e[0].width,$e[0].height);for(let te=0,Q=$e.length;te<Q;te++)oe=$e[te],N?K&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,oe.width,oe.height,_e,Fe,oe.data):t.texImage2D(n.TEXTURE_2D,te,Re,oe.width,oe.height,0,_e,Fe,oe.data);b.generateMipmaps=!1}else N?(I&&t.texStorage2D(n.TEXTURE_2D,he,Re,ae.width,ae.height),K&&ke(b,ae,_e,Fe)):t.texImage2D(n.TEXTURE_2D,0,Re,ae.width,ae.height,0,_e,Fe,ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&I&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Re,$e[0].width,$e[0].height,ae.depth);for(let te=0,Q=$e.length;te<Q;te++)if(oe=$e[te],b.format!==dn)if(_e!==null)if(N){if(K)if(b.layerUpdates.size>0){const Se=Mu(oe.width,oe.height,b.format,b.type);for(const Ve of b.layerUpdates){const Ye=oe.data.subarray(Ve*Se/oe.data.BYTES_PER_ELEMENT,(Ve+1)*Se/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Ve,oe.width,oe.height,1,_e,Ye)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,oe.width,oe.height,ae.depth,_e,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Re,oe.width,oe.height,ae.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?K&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,oe.width,oe.height,ae.depth,_e,Fe,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Re,oe.width,oe.height,ae.depth,0,_e,Fe,oe.data)}else{N&&I&&t.texStorage2D(n.TEXTURE_2D,he,Re,$e[0].width,$e[0].height);for(let te=0,Q=$e.length;te<Q;te++)oe=$e[te],b.format!==dn?_e!==null?N?K&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,oe.width,oe.height,_e,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Re,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?K&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,oe.width,oe.height,_e,Fe,oe.data):t.texImage2D(n.TEXTURE_2D,te,Re,oe.width,oe.height,0,_e,Fe,oe.data)}else if(b.isDataArrayTexture)if(N){if(I&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Re,ae.width,ae.height,ae.depth),K)if(b.layerUpdates.size>0){const te=Mu(ae.width,ae.height,b.format,b.type);for(const Q of b.layerUpdates){const Se=ae.data.subarray(Q*te/ae.data.BYTES_PER_ELEMENT,(Q+1)*te/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ae.width,ae.height,1,_e,Fe,Se)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,_e,Fe,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,ae.width,ae.height,ae.depth,0,_e,Fe,ae.data);else if(b.isData3DTexture)N?(I&&t.texStorage3D(n.TEXTURE_3D,he,Re,ae.width,ae.height,ae.depth),K&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,_e,Fe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Re,ae.width,ae.height,ae.depth,0,_e,Fe,ae.data);else if(b.isFramebufferTexture){if(I)if(N)t.texStorage2D(n.TEXTURE_2D,he,Re,ae.width,ae.height);else{let te=ae.width,Q=ae.height;for(let Se=0;Se<he;Se++)t.texImage2D(n.TEXTURE_2D,Se,Re,te,Q,0,_e,Fe,null),te>>=1,Q>>=1}}else if($e.length>0){if(N&&I){const te=Ie($e[0]);t.texStorage2D(n.TEXTURE_2D,he,Re,te.width,te.height)}for(let te=0,Q=$e.length;te<Q;te++)oe=$e[te],N?K&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,_e,Fe,oe):t.texImage2D(n.TEXTURE_2D,te,Re,_e,Fe,oe);b.generateMipmaps=!1}else if(N){if(I){const te=Ie(ae);t.texStorage2D(n.TEXTURE_2D,he,Re,te.width,te.height)}K&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Fe,ae)}else t.texImage2D(n.TEXTURE_2D,0,Re,_e,Fe,ae);m(b)&&f(j),Me.__version=V.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Z(A,b,k){if(b.image.length!==6)return;const j=Ge(A,b),ne=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const V=i.get(ne);if(ne.version!==V.__version||j===!0){t.activeTexture(n.TEXTURE0+k);const Me=at.getPrimaries(at.workingColorSpace),le=b.colorSpace===Bn?null:at.getPrimaries(b.colorSpace),ye=b.colorSpace===Bn||Me===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const Te=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let Q=0;Q<6;Q++)!Te&&!ae?_e[Q]=_(b.image[Q],!0,s.maxCubemapSize):_e[Q]=ae?b.image[Q].image:b.image[Q],_e[Q]=Ne(b,_e[Q]);const Fe=_e[0],Re=r.convert(b.format,b.colorSpace),oe=r.convert(b.type),$e=v(b.internalFormat,Re,oe,b.colorSpace),N=b.isVideoTexture!==!0,I=V.__version===void 0||j===!0,K=ne.dataReady;let he=T(b,Fe);Ce(n.TEXTURE_CUBE_MAP,b);let te;if(Te){N&&I&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,$e,Fe.width,Fe.height);for(let Q=0;Q<6;Q++){te=_e[Q].mipmaps;for(let Se=0;Se<te.length;Se++){const Ve=te[Se];b.format!==dn?Re!==null?N?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,0,0,Ve.width,Ve.height,Re,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,$e,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,0,0,Ve.width,Ve.height,Re,oe,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,$e,Ve.width,Ve.height,0,Re,oe,Ve.data)}}}else{if(te=b.mipmaps,N&&I){te.length>0&&he++;const Q=Ie(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,$e,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ae){N?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_e[Q].width,_e[Q].height,Re,oe,_e[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,_e[Q].width,_e[Q].height,0,Re,oe,_e[Q].data);for(let Se=0;Se<te.length;Se++){const Ye=te[Se].image[Q].image;N?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,0,0,Ye.width,Ye.height,Re,oe,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,$e,Ye.width,Ye.height,0,Re,oe,Ye.data)}}else{N?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Re,oe,_e[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,Re,oe,_e[Q]);for(let Se=0;Se<te.length;Se++){const Ve=te[Se];N?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,0,0,Re,oe,Ve.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,$e,Re,oe,Ve.image[Q])}}}m(b)&&f(n.TEXTURE_CUBE_MAP),V.__version=ne.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Ee(A,b,k,j,ne,V){const Me=r.convert(k.format,k.colorSpace),le=r.convert(k.type),ye=v(k.internalFormat,Me,le,k.colorSpace),Te=i.get(b),ae=i.get(k);if(ae.__renderTarget=b,!Te.__hasExternalTextures){const _e=Math.max(1,b.width>>V),Fe=Math.max(1,b.height>>V);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,V,ye,_e,Fe,b.depth,0,Me,le,null):t.texImage2D(ne,V,ye,_e,Fe,0,Me,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ee(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,ne,ae.__webglTexture,0,me(b)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,ne,ae.__webglTexture,V),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(A,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){const j=b.depthTexture,ne=j&&j.isDepthTexture?j.type:null,V=x(b.stencilBuffer,ne),Me=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=me(b);ee(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,V,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,V,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,V,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,A)}else{const j=b.textures;for(let ne=0;ne<j.length;ne++){const V=j[ne],Me=r.convert(V.format,V.colorSpace),le=r.convert(V.type),ye=v(V.internalFormat,Me,le,V.colorSpace),Te=me(b);k&&ee(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,ye,b.width,b.height):ee(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,ye,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ye,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);const ne=j.__webglTexture,V=me(b);if(b.depthTexture.format===tr)ee(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(b.depthTexture.format===nr)ee(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Xe(A){const b=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",ne)};j.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=j}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const j=A.texture.mipmaps;j&&j.length>0?ve(b.__webglFramebuffer[0],A):ve(b.__webglFramebuffer,A)}else if(k){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=n.createRenderbuffer(),Ue(b.__webglDepthbuffer[j],A,!1);else{const ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=b.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,V)}}else{const j=A.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ue(b.__webglDepthbuffer,A,!1);else{const ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,V)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(A,b,k){const j=i.get(A);b!==void 0&&Ee(j.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Xe(A)}function L(A){const b=A.texture,k=i.get(A),j=i.get(b);A.addEventListener("dispose",R);const ne=A.textures,V=A.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(Me||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=b.version,o.memory.textures++),V){k.__webglFramebuffer=[];for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[le]=[];for(let ye=0;ye<b.mipmaps.length;ye++)k.__webglFramebuffer[le][ye]=n.createFramebuffer()}else k.__webglFramebuffer[le]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let le=0;le<b.mipmaps.length;le++)k.__webglFramebuffer[le]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Me)for(let le=0,ye=ne.length;le<ye;le++){const Te=i.get(ne[le]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&ee(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let le=0;le<ne.length;le++){const ye=ne[le];k.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[le]);const Te=r.convert(ye.format,ye.colorSpace),ae=r.convert(ye.type),_e=v(ye.internalFormat,Te,ae,ye.colorSpace,A.isXRRenderTarget===!0),Fe=me(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,_e,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,k.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(V){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,b);for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)Ee(k.__webglFramebuffer[le][ye],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,ye);else Ee(k.__webglFramebuffer[le],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(b)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let le=0,ye=ne.length;le<ye;le++){const Te=ne[le],ae=i.get(Te);let _e=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_e=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,ae.__webglTexture),Ce(_e,Te),Ee(k.__webglFramebuffer,A,Te,n.COLOR_ATTACHMENT0+le,_e,0),m(Te)&&f(_e)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(le=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,j.__webglTexture),Ce(le,b),b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)Ee(k.__webglFramebuffer[ye],A,b,n.COLOR_ATTACHMENT0,le,ye);else Ee(k.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,le,0);m(b)&&f(le),t.unbindTexture()}A.depthBuffer&&Xe(A)}function st(A){const b=A.textures;for(let k=0,j=b.length;k<j;k++){const ne=b[k];if(m(ne)){const V=y(A),Me=i.get(ne).__webglTexture;t.bindTexture(V,Me),f(V),t.unbindTexture()}}}const ze=[],J=[];function ie(A){if(A.samples>0){if(ee(A)===!1){const b=A.textures,k=A.width,j=A.height;let ne=n.COLOR_BUFFER_BIT;const V=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(A),le=b.length>1;if(le)for(let Te=0;Te<b.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);const ye=A.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Te=0;Te<b.length;Te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Te]);const ae=i.get(b[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,k,j,0,0,k,j,ne,n.NEAREST),c===!0&&(ze.length=0,J.length=0,ze.push(n.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ze.push(V),J.push(V),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Te=0;Te<b.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Te]);const ae=i.get(b[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function me(A){return Math.min(s.maxSamples,A.samples)}function ee(A){const b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function pe(A){const b=o.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function Ne(A,b){const k=A.colorSpace,j=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==gs&&k!==Bn&&(at.getTransfer(k)===ht?(j!==dn||ne!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Ie(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=X,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=vt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ee}function Fy(n,e){function t(i,s=Bn){let r;const o=at.getTransfer(s);if(i===Rn)return n.UNSIGNED_BYTE;if(i===Zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vh)return n.BYTE;if(i===Wh)return n.SHORT;if(i===Qs)return n.UNSIGNED_SHORT;if(i===ql)return n.INT;if(i===wi)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===ur)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===Kh)return n.RGB;if(i===dn)return n.RGBA;if(i===tr)return n.DEPTH_COMPONENT;if(i===nr)return n.DEPTH_STENCIL;if(i===jh)return n.RED;if(i===Ql)return n.RED_INTEGER;if(i===qh)return n.RG;if(i===ec)return n.RG_INTEGER;if(i===tc)return n.RGBA_INTEGER;if(i===Jr||i===Qr||i===eo||i===to)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nl||i===il||i===sl||i===rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ol||i===al||i===ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ol||i===al)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ll)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cl||i===ul||i===hl||i===dl||i===pl||i===fl||i===ml||i===gl||i===_l||i===xl||i===yl||i===bl||i===vl||i===Ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ml)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===El||i===Sl||i===wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===El)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===Al||i===Rl||i===Cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`;class By{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new cd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new oi({vertexShader:Uy,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new vs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ky extends Ii{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new By,f={},y=t.getContextAttributes();let v=null,x=null;const T=[],M=[],R=new Be;let P=null;const S=new sn;S.viewport=new bt;const E=new sn;E.viewport=new bt;const C=[S,E],U=new Ym;let H=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=T[Y];return Z===void 0&&(Z=new fa,T[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=T[Y];return Z===void 0&&(Z=new fa,T[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=T[Y];return Z===void 0&&(Z=new fa,T[Y]=Z),Z.getHandSpace()};function z(Y){const Z=M.indexOf(Y.inputSource);if(Z===-1)return;const Ee=T[Z];Ee!==void 0&&(Ee.update(Y.inputSource,Y.frame,l||o),Ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<T.length;Y++){const Z=M[Y];Z!==null&&(M[Y]=null,T[Y].disconnect(Z))}H=null,O=null,m.reset();for(const Y in f)delete f[Y];e.setRenderTarget(v),p=null,d=null,h=null,s=null,x=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ue=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=y.stencil?nr:tr,Ue=y.stencil?er:wi);const Xe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Ti(d.textureWidth,d.textureHeight,{format:dn,type:Rn,depthTexture:new ld(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Ti(p.framebufferWidth,p.framebufferHeight,{format:dn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ke.setContext(s),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(Y){for(let Z=0;Z<Y.removed.length;Z++){const Ee=Y.removed[Z],Ue=M.indexOf(Ee);Ue>=0&&(M[Ue]=null,T[Ue].disconnect(Ee))}for(let Z=0;Z<Y.added.length;Z++){const Ee=Y.added[Z];let Ue=M.indexOf(Ee);if(Ue===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=M.length){M.push(Ee),Ue=Xe;break}else if(M[Xe]===null){M[Xe]=Ee,Ue=Xe;break}if(Ue===-1)break}const ve=T[Ue];ve&&ve.connect(Ee)}}const G=new D,se=new D;function re(Y,Z,Ee){G.setFromMatrixPosition(Z.matrixWorld),se.setFromMatrixPosition(Ee.matrixWorld);const Ue=G.distanceTo(se),ve=Z.projectionMatrix.elements,Xe=Ee.projectionMatrix.elements,vt=ve[14]/(ve[10]-1),L=ve[14]/(ve[10]+1),st=(ve[9]+1)/ve[5],ze=(ve[9]-1)/ve[5],J=(ve[8]-1)/ve[0],ie=(Xe[8]+1)/Xe[0],me=vt*J,ee=vt*ie,pe=Ue/(-J+ie),Ne=pe*-J;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ne),Y.translateZ(pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ve[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Ie=vt+pe,A=L+pe,b=me-Ne,k=ee+(Ue-Ne),j=st*L/A*Ie,ne=ze*L/A*Ie;Y.projectionMatrix.makePerspective(b,k,j,ne,Ie,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function fe(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Z=Y.near,Ee=Y.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),U.near=E.near=S.near=Z,U.far=E.far=S.far=Ee,(H!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,O=U.far),U.layers.mask=Y.layers.mask|6,S.layers.mask=U.layers.mask&3,E.layers.mask=U.layers.mask&5;const Ue=Y.parent,ve=U.cameras;fe(U,Ue);for(let Xe=0;Xe<ve.length;Xe++)fe(ve[Xe],Ue);ve.length===2?re(U,S,E):U.projectionMatrix.copy(S.projectionMatrix),Ce(Y,U,Ue)};function Ce(Y,Z,Ee){Ee===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(Ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=_s*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Y){return f[Y]};let Ge=null;function We(Y,Z){if(u=Z.getViewerPose(l||o),g=Z,u!==null){const Ee=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Ue=!1;Ee.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let L=0;L<Ee.length;L++){const st=Ee[L];let ze=null;if(p!==null)ze=p.getViewport(st);else{const ie=h.getViewSubImage(d,st);ze=ie.viewport,L===0&&(e.setRenderTargetTextures(x,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(x))}let J=C[L];J===void 0&&(J=new sn,J.layers.enable(L),J.viewport=new bt,C[L]=J),J.matrix.fromArray(st.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(st.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ze.x,ze.y,ze.width,ze.height),L===0&&(U.matrix.copy(J.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(J)}const ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const L=h.getDepthInformation(Ee[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<Ee.length;L++){const st=Ee[L].camera;if(st){let ze=f[st];ze||(ze=new cd,f[st]=ze);const J=h.getCameraImage(st);ze.sourceTexture=J}}}}for(let Ee=0;Ee<T.length;Ee++){const Ue=M[Ee],ve=T[Ee];Ue!==null&&ve!==void 0&&ve.update(Ue,Z,l||o)}Ge&&Ge(Y,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}const ke=new _d;ke.setAnimationLoop(We),this.setAnimationLoop=function(Y){Ge=Y},this.dispose=function(){}}}const mi=new Cn,zy=new mt;function Hy(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,sd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,y,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Kt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Kt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),v=y.envMap,x=y.envMapRotation;v&&(m.envMap.value=v,mi.copy(x),mi.x*=-1,mi.y*=-1,mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(mi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Kt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gy(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const x=v.program;i.uniformBlockBinding(y,x)}function l(y,v){let x=s[y.id];x===void 0&&(g(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));const T=v.program;i.updateUBOMapping(y,T);const M=e.render.frame;r[y.id]!==M&&(d(y),r[y.id]=M)}function u(y){const v=h();y.__bindingPointIndex=v;const x=n.createBuffer(),T=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const v=s[y.id],x=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,R=x.length;M<R;M++){const P=Array.isArray(x[M])?x[M]:[x[M]];for(let S=0,E=P.length;S<E;S++){const C=P[S];if(p(C,M,S,T)===!0){const U=C.__offset,H=Array.isArray(C.value)?C.value:[C.value];let O=0;for(let z=0;z<H.length;z++){const X=H[z],q=_(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,U+O,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,O),O+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,v,x,T){const M=y.value,R=v+"_"+x;if(T[R]===void 0)return typeof M=="number"||typeof M=="boolean"?T[R]=M:T[R]=M.clone(),!0;{const P=T[R];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return T[R]=M,!0}else if(P.equals(M)===!1)return P.copy(M),!0}return!1}function g(y){const v=y.uniforms;let x=0;const T=16;for(let R=0,P=v.length;R<P;R++){const S=Array.isArray(v[R])?v[R]:[v[R]];for(let E=0,C=S.length;E<C;E++){const U=S[E],H=Array.isArray(U.value)?U.value:[U.value];for(let O=0,z=H.length;O<z;O++){const X=H[O],q=_(X),G=x%T,se=G%q.boundary,re=G+se;x+=se,re!==0&&T-re<q.storage&&(x+=T-re),U.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=q.storage}}}const M=x%T;return M>0&&(x+=T-M),y.__size=x,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(const y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}class Vy{constructor(e={}){const{canvas:t=Kf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Xt;let M=0,R=0,P=null,S=-1,E=null;const C=new bt,U=new bt;let H=null;const O=new Ze(0);let z=0,X=t.width,q=t.height,G=1,se=null,re=null;const fe=new bt(0,0,X,q),Ce=new bt(0,0,X,q);let Ge=!1;const We=new rc;let ke=!1,Y=!1;const Z=new mt,Ee=new D,Ue=new bt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function vt(){return P===null?G:1}let L=i;function st(w,F){return t.getContext(w,F)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${To}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",te,!1),L===null){const F="webgl2";if(L=st(F,w),L===null)throw st(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ze,J,ie,me,ee,pe,Ne,Ie,A,b,k,j,ne,V,Me,le,ye,Te,ae,_e,Fe,Re,oe,$e;function N(){ze=new Q0(L),ze.init(),Re=new Fy(L,ze),J=new X0(L,ze,e,Re),ie=new Dy(L,ze),J.reversedDepthBuffer&&d&&ie.buffers.depth.setReversed(!0),me=new nx(L),ee=new by,pe=new Ny(L,ze,ie,ee,J,Re,me),Ne=new K0(x),Ie=new J0(x),A=new lg(L),oe=new W0(L,A),b=new ex(L,A,me,oe),k=new sx(L,b,A,me),ae=new ix(L,J,pe),le=new Y0(ee),j=new yy(x,Ne,Ie,ze,J,oe,le),ne=new Hy(x,ee),V=new My,Me=new Ry(ze),Te=new V0(x,Ne,Ie,ie,k,p,c),ye=new Ly(x,k,J),$e=new Gy(L,me,J,ie),_e=new $0(L,ze,me),Fe=new tx(L,ze,me),me.programs=j.programs,x.capabilities=J,x.extensions=ze,x.properties=ee,x.renderLists=V,x.shadowMap=ye,x.state=ie,x.info=me}N();const I=new ky(x,L);this.xr=I,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=ze.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ze.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(X,q,!1))},this.getSize=function(w){return w.set(X,q)},this.setSize=function(w,F,W=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,q=F,t.width=Math.floor(w*G),t.height=Math.floor(F*G),W===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(X*G,q*G).floor()},this.setDrawingBufferSize=function(w,F,W){X=w,q=F,G=W,t.width=Math.floor(w*W),t.height=Math.floor(F*W),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(fe)},this.setViewport=function(w,F,W,$){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,F,W,$),ie.viewport(C.copy(fe).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Ce)},this.setScissor=function(w,F,W,$){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,F,W,$),ie.scissor(U.copy(Ce).multiplyScalar(G).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(w){ie.setScissorTest(Ge=w)},this.setOpaqueSort=function(w){se=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,W=!0){let $=0;if(w){let B=!1;if(P!==null){const ce=P.texture.format;B=ce===tc||ce===ec||ce===Ql}if(B){const ce=P.texture.type,xe=ce===Rn||ce===wi||ce===Qs||ce===er||ce===Zl||ce===Jl,Ae=Te.getClearColor(),we=Te.getClearAlpha(),Oe=Ae.r,He=Ae.g,Le=Ae.b;xe?(g[0]=Oe,g[1]=He,g[2]=Le,g[3]=we,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Oe,_[1]=He,_[2]=Le,_[3]=we,L.clearBufferiv(L.COLOR,0,_))}else $|=L.COLOR_BUFFER_BIT}F&&($|=L.DEPTH_BUFFER_BIT),W&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Te.dispose(),V.dispose(),Me.dispose(),ee.dispose(),Ne.dispose(),Ie.dispose(),k.dispose(),oe.dispose(),$e.dispose(),j.dispose(),I.dispose(),I.removeEventListener("sessionstart",on),I.removeEventListener("sessionend",Nc),li.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=me.autoReset,F=ye.enabled,W=ye.autoUpdate,$=ye.needsUpdate,B=ye.type;N(),me.autoReset=w,ye.enabled=F,ye.autoUpdate=W,ye.needsUpdate=$,ye.type=B}function te(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Q(w){const F=w.target;F.removeEventListener("dispose",Q),Se(F)}function Se(w){Ve(w),ee.remove(w)}function Ve(w){const F=ee.get(w).programs;F!==void 0&&(F.forEach(function(W){j.releaseProgram(W)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,W,$,B,ce){F===null&&(F=ve);const xe=B.isMesh&&B.matrixWorld.determinant()<0,Ae=Bp(w,F,W,$,B);ie.setMaterial($,xe);let we=W.index,Oe=1;if($.wireframe===!0){if(we=b.getWireframeAttribute(W),we===void 0)return;Oe=2}const He=W.drawRange,Le=W.attributes.position;let et=He.start*Oe,ut=(He.start+He.count)*Oe;ce!==null&&(et=Math.max(et,ce.start*Oe),ut=Math.min(ut,(ce.start+ce.count)*Oe)),we!==null?(et=Math.max(et,0),ut=Math.min(ut,we.count)):Le!=null&&(et=Math.max(et,0),ut=Math.min(ut,Le.count));const yt=ut-et;if(yt<0||yt===1/0)return;oe.setup(B,$,Ae,W,we);let ft,pt=_e;if(we!==null&&(ft=A.get(we),pt=Fe,pt.setIndex(ft)),B.isMesh)$.wireframe===!0?(ie.setLineWidth($.wireframeLinewidth*vt()),pt.setMode(L.LINES)):pt.setMode(L.TRIANGLES);else if(B.isLine){let De=$.linewidth;De===void 0&&(De=1),ie.setLineWidth(De*vt()),B.isLineSegments?pt.setMode(L.LINES):B.isLineLoop?pt.setMode(L.LINE_LOOP):pt.setMode(L.LINE_STRIP)}else B.isPoints?pt.setMode(L.POINTS):B.isSprite&&pt.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))pt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const De=B._multiDrawStarts,gt=B._multiDrawCounts,rt=B._multiDrawCount,Qt=we?A.get(we).bytesPerElement:1,Oi=ee.get($).currentProgram.getUniforms();for(let en=0;en<rt;en++)Oi.setValue(L,"_gl_DrawID",en),pt.render(De[en]/Qt,gt[en])}else if(B.isInstancedMesh)pt.renderInstances(et,yt,B.count);else if(W.isInstancedBufferGeometry){const De=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,gt=Math.min(W.instanceCount,De);pt.renderInstances(et,yt,gt)}else pt.render(et,yt)};function Ye(w,F,W){w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=Kt,w.needsUpdate=!0,gr(w,F,W),w.side=Vn,w.needsUpdate=!0,gr(w,F,W),w.side=un):gr(w,F,W)}this.compile=function(w,F,W=null){W===null&&(W=w),f=Me.get(W),f.init(F),v.push(f),W.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),w!==W&&w.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const $=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ce=B.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){const Ae=ce[xe];Ye(Ae,W,B),$.add(Ae)}else Ye(ce,W,B),$.add(ce)}),f=v.pop(),$},this.compileAsync=function(w,F,W=null){const $=this.compile(w,F,W);return new Promise(B=>{function ce(){if($.forEach(function(xe){ee.get(xe).currentProgram.isReady()&&$.delete(xe)}),$.size===0){B(w);return}setTimeout(ce,10)}ze.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let nt=null;function Jt(w){nt&&nt(w)}function on(){li.stop()}function Nc(){li.start()}const li=new _d;li.setAnimationLoop(Jt),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(w){nt=w,I.setAnimationLoop(w),w===null?li.stop():li.start()},I.addEventListener("sessionstart",on),I.addEventListener("sessionend",Nc),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(I.cameraAutoUpdate===!0&&I.updateCamera(F),F=I.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,P),f=Me.get(w,v.length),f.init(F),v.push(f),Z.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),We.setFromProjectionMatrix(Z,wn,F.reversedDepth),Y=this.localClippingEnabled,ke=le.init(this.clippingPlanes,Y),m=V.get(w,y.length),m.init(),y.push(m),I.enabled===!0&&I.isPresenting===!0){const ce=x.xr.getDepthSensingMesh();ce!==null&&Vo(ce,F,-1/0,x.sortObjects)}Vo(w,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(se,re),Xe=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,Xe&&Te.addToRenderList(m,w),this.info.render.frame++,ke===!0&&le.beginShadows();const W=f.state.shadowsArray;ye.render(W,w,F),ke===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,B=m.transmissive;if(f.setupLights(),F.isArrayCamera){const ce=F.cameras;if(B.length>0)for(let xe=0,Ae=ce.length;xe<Ae;xe++){const we=ce[xe];Uc($,B,w,we)}Xe&&Te.render(w);for(let xe=0,Ae=ce.length;xe<Ae;xe++){const we=ce[xe];Fc(m,w,we,we.viewport)}}else B.length>0&&Uc($,B,w,F),Xe&&Te.render(w),Fc(m,w,F);P!==null&&R===0&&(pe.updateMultisampleRenderTarget(P),pe.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(x,w,F),oe.resetDefaultState(),S=-1,E=null,v.pop(),v.length>0?(f=v[v.length-1],ke===!0&&le.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Vo(w,F,W,$){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||We.intersectsSprite(w)){$&&Ue.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Z);const xe=k.update(w),Ae=w.material;Ae.visible&&m.push(w,xe,Ae,W,Ue.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||We.intersectsObject(w))){const xe=k.update(w),Ae=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ue.copy(w.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ue.copy(xe.boundingSphere.center)),Ue.applyMatrix4(w.matrixWorld).applyMatrix4(Z)),Array.isArray(Ae)){const we=xe.groups;for(let Oe=0,He=we.length;Oe<He;Oe++){const Le=we[Oe],et=Ae[Le.materialIndex];et&&et.visible&&m.push(w,xe,et,W,Ue.z,Le)}}else Ae.visible&&m.push(w,xe,Ae,W,Ue.z,null)}}const ce=w.children;for(let xe=0,Ae=ce.length;xe<Ae;xe++)Vo(ce[xe],F,W,$)}function Fc(w,F,W,$){const B=w.opaque,ce=w.transmissive,xe=w.transparent;f.setupLightsView(W),ke===!0&&le.setGlobalState(x.clippingPlanes,W),$&&ie.viewport(C.copy($)),B.length>0&&mr(B,F,W),ce.length>0&&mr(ce,F,W),xe.length>0&&mr(xe,F,W),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Uc(w,F,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new Ti(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?ur:Rn,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const ce=f.state.transmissionRenderTarget[$.id],xe=$.viewport||C;ce.setSize(xe.z*x.transmissionResolutionScale,xe.w*x.transmissionResolutionScale);const Ae=x.getRenderTarget(),we=x.getActiveCubeFace(),Oe=x.getActiveMipmapLevel();x.setRenderTarget(ce),x.getClearColor(O),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&Te.render(W);const He=x.toneMapping;x.toneMapping=si;const Le=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),ke===!0&&le.setGlobalState(x.clippingPlanes,$),mr(w,W,$),pe.updateMultisampleRenderTarget(ce),pe.updateRenderTargetMipmap(ce),ze.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ut=0,yt=F.length;ut<yt;ut++){const ft=F[ut],pt=ft.object,De=ft.geometry,gt=ft.material,rt=ft.group;if(gt.side===un&&pt.layers.test($.layers)){const Qt=gt.side;gt.side=Kt,gt.needsUpdate=!0,Oc(pt,W,$,De,gt,rt),gt.side=Qt,gt.needsUpdate=!0,et=!0}}et===!0&&(pe.updateMultisampleRenderTarget(ce),pe.updateRenderTargetMipmap(ce))}x.setRenderTarget(Ae,we,Oe),x.setClearColor(O,z),Le!==void 0&&($.viewport=Le),x.toneMapping=He}function mr(w,F,W){const $=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ce=w.length;B<ce;B++){const xe=w[B],Ae=xe.object,we=xe.geometry,Oe=xe.group;let He=xe.material;He.allowOverride===!0&&$!==null&&(He=$),Ae.layers.test(W.layers)&&Oc(Ae,F,W,we,He,Oe)}}function Oc(w,F,W,$,B,ce){w.onBeforeRender(x,F,W,$,B,ce),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(x,F,W,$,w,ce),B.transparent===!0&&B.side===un&&B.forceSinglePass===!1?(B.side=Kt,B.needsUpdate=!0,x.renderBufferDirect(W,F,$,B,w,ce),B.side=Vn,B.needsUpdate=!0,x.renderBufferDirect(W,F,$,B,w,ce),B.side=un):x.renderBufferDirect(W,F,$,B,w,ce),w.onAfterRender(x,F,W,$,B,ce)}function gr(w,F,W){F.isScene!==!0&&(F=ve);const $=ee.get(w),B=f.state.lights,ce=f.state.shadowsArray,xe=B.state.version,Ae=j.getParameters(w,B.state,ce,F,W),we=j.getProgramCacheKey(Ae);let Oe=$.programs;$.environment=w.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(w.isMeshStandardMaterial?Ie:Ne).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",Q),Oe=new Map,$.programs=Oe);let He=Oe.get(we);if(He!==void 0){if($.currentProgram===He&&$.lightsStateVersion===xe)return kc(w,Ae),He}else Ae.uniforms=j.getUniforms(w),w.onBeforeCompile(Ae,x),He=j.acquireProgram(Ae,we),Oe.set(we,He),$.uniforms=Ae.uniforms;const Le=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Le.clippingPlanes=le.uniform),kc(w,Ae),$.needsLights=zp(w),$.lightsStateVersion=xe,$.needsLights&&(Le.ambientLightColor.value=B.state.ambient,Le.lightProbe.value=B.state.probe,Le.directionalLights.value=B.state.directional,Le.directionalLightShadows.value=B.state.directionalShadow,Le.spotLights.value=B.state.spot,Le.spotLightShadows.value=B.state.spotShadow,Le.rectAreaLights.value=B.state.rectArea,Le.ltc_1.value=B.state.rectAreaLTC1,Le.ltc_2.value=B.state.rectAreaLTC2,Le.pointLights.value=B.state.point,Le.pointLightShadows.value=B.state.pointShadow,Le.hemisphereLights.value=B.state.hemi,Le.directionalShadowMap.value=B.state.directionalShadowMap,Le.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Le.spotShadowMap.value=B.state.spotShadowMap,Le.spotLightMatrix.value=B.state.spotLightMatrix,Le.spotLightMap.value=B.state.spotLightMap,Le.pointShadowMap.value=B.state.pointShadowMap,Le.pointShadowMatrix.value=B.state.pointShadowMatrix),$.currentProgram=He,$.uniformsList=null,He}function Bc(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=no.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function kc(w,F){const W=ee.get(w);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Bp(w,F,W,$,B){F.isScene!==!0&&(F=ve),pe.resetTextureUnits();const ce=F.fog,xe=$.isMeshStandardMaterial?F.environment:null,Ae=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:gs,we=($.isMeshStandardMaterial?Ie:Ne).get($.envMap||xe),Oe=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,He=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Le=!!W.morphAttributes.position,et=!!W.morphAttributes.normal,ut=!!W.morphAttributes.color;let yt=si;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(yt=x.toneMapping);const ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=ft!==void 0?ft.length:0,De=ee.get($),gt=f.state.lights;if(ke===!0&&(Y===!0||w!==E)){const Vt=w===E&&$.id===S;le.setState($,w,Vt)}let rt=!1;$.version===De.__version?(De.needsLights&&De.lightsStateVersion!==gt.state.version||De.outputColorSpace!==Ae||B.isBatchedMesh&&De.batching===!1||!B.isBatchedMesh&&De.batching===!0||B.isBatchedMesh&&De.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&De.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&De.instancing===!1||!B.isInstancedMesh&&De.instancing===!0||B.isSkinnedMesh&&De.skinning===!1||!B.isSkinnedMesh&&De.skinning===!0||B.isInstancedMesh&&De.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&De.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&De.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&De.instancingMorph===!1&&B.morphTexture!==null||De.envMap!==we||$.fog===!0&&De.fog!==ce||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==le.numPlanes||De.numIntersection!==le.numIntersection)||De.vertexAlphas!==Oe||De.vertexTangents!==He||De.morphTargets!==Le||De.morphNormals!==et||De.morphColors!==ut||De.toneMapping!==yt||De.morphTargetsCount!==pt)&&(rt=!0):(rt=!0,De.__version=$.version);let Qt=De.currentProgram;rt===!0&&(Qt=gr($,F,B));let Oi=!1,en=!1,Ns=!1;const _t=Qt.getUniforms(),an=De.uniforms;if(ie.useProgram(Qt.program)&&(Oi=!0,en=!0,Ns=!0),$.id!==S&&(S=$.id,en=!0),Oi||E!==w){ie.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_t.setValue(L,"projectionMatrix",w.projectionMatrix),_t.setValue(L,"viewMatrix",w.matrixWorldInverse);const jt=_t.map.cameraPosition;jt!==void 0&&jt.setValue(L,Ee.setFromMatrixPosition(w.matrixWorld)),J.logarithmicDepthBuffer&&_t.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&_t.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),E!==w&&(E=w,en=!0,Ns=!0)}if(B.isSkinnedMesh){_t.setOptional(L,B,"bindMatrix"),_t.setOptional(L,B,"bindMatrixInverse");const Vt=B.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),_t.setValue(L,"boneTexture",Vt.boneTexture,pe))}B.isBatchedMesh&&(_t.setOptional(L,B,"batchingTexture"),_t.setValue(L,"batchingTexture",B._matricesTexture,pe),_t.setOptional(L,B,"batchingIdTexture"),_t.setValue(L,"batchingIdTexture",B._indirectTexture,pe),_t.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&_t.setValue(L,"batchingColorTexture",B._colorsTexture,pe));const ln=W.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&ae.update(B,W,Qt),(en||De.receiveShadow!==B.receiveShadow)&&(De.receiveShadow=B.receiveShadow,_t.setValue(L,"receiveShadow",B.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(an.envMap.value=we,an.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&F.environment!==null&&(an.envMapIntensity.value=F.environmentIntensity),en&&(_t.setValue(L,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&kp(an,Ns),ce&&$.fog===!0&&ne.refreshFogUniforms(an,ce),ne.refreshMaterialUniforms(an,$,G,q,f.state.transmissionRenderTarget[w.id]),no.upload(L,Bc(De),an,pe)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(no.upload(L,Bc(De),an,pe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&_t.setValue(L,"center",B.center),_t.setValue(L,"modelViewMatrix",B.modelViewMatrix),_t.setValue(L,"normalMatrix",B.normalMatrix),_t.setValue(L,"modelMatrix",B.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Vt=$.uniformsGroups;for(let jt=0,Wo=Vt.length;jt<Wo;jt++){const ci=Vt[jt];$e.update(ci,Qt),$e.bind(ci,Qt)}}return Qt}function kp(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function zp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,F,W){const $=ee.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ee.get(w.texture).__webglTexture=F,ee.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:W,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){const W=ee.get(w);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};const Hp=L.createFramebuffer();this.setRenderTarget=function(w,F=0,W=0){P=w,M=F,R=W;let $=!0,B=null,ce=!1,xe=!1;if(w){const we=ee.get(w);if(we.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(we.__webglFramebuffer===void 0)pe.setupRenderTarget(w);else if(we.__hasExternalTextures)pe.rebindTextures(w,ee.get(w.texture).__webglTexture,ee.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Le=w.depthTexture;if(we.__boundDepthTexture!==Le){if(Le!==null&&ee.has(Le)&&(w.width!==Le.image.width||w.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(w)}}const Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(xe=!0);const He=ee.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(He[F])?B=He[F][W]:B=He[F],ce=!0):w.samples>0&&pe.useMultisampledRTT(w)===!1?B=ee.get(w).__webglMultisampledFramebuffer:Array.isArray(He)?B=He[W]:B=He,C.copy(w.viewport),U.copy(w.scissor),H=w.scissorTest}else C.copy(fe).multiplyScalar(G).floor(),U.copy(Ce).multiplyScalar(G).floor(),H=Ge;if(W!==0&&(B=Hp),ie.bindFramebuffer(L.FRAMEBUFFER,B)&&$&&ie.drawBuffers(w,B),ie.viewport(C),ie.scissor(U),ie.setScissorTest(H),ce){const we=ee.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,we.__webglTexture,W)}else if(xe){const we=F;for(let Oe=0;Oe<w.textures.length;Oe++){const He=ee.get(w.textures[Oe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Oe,He.__webglTexture,W,we)}}else if(w!==null&&W!==0){const we=ee.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,we.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(w,F,W,$,B,ce,xe,Ae=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ee.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){ie.bindFramebuffer(L.FRAMEBUFFER,we);try{const Oe=w.textures[Ae],He=Oe.format,Le=Oe.type;if(!J.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-$&&W>=0&&W<=w.height-B&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ae),L.readPixels(F,W,$,B,Re.convert(He),Re.convert(Le),ce))}finally{const Oe=P!==null?ee.get(P).__webglFramebuffer:null;ie.bindFramebuffer(L.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,F,W,$,B,ce,xe,Ae=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ee.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we)if(F>=0&&F<=w.width-$&&W>=0&&W<=w.height-B){ie.bindFramebuffer(L.FRAMEBUFFER,we);const Oe=w.textures[Ae],He=Oe.format,Le=Oe.type;if(!J.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.bufferData(L.PIXEL_PACK_BUFFER,ce.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ae),L.readPixels(F,W,$,B,Re.convert(He),Re.convert(Le),0);const ut=P!==null?ee.get(P).__webglFramebuffer:null;ie.bindFramebuffer(L.FRAMEBUFFER,ut);const yt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await jf(L,yt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ce),L.deleteBuffer(et),L.deleteSync(yt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,W=0){const $=Math.pow(2,-W),B=Math.floor(w.image.width*$),ce=Math.floor(w.image.height*$),xe=F!==null?F.x:0,Ae=F!==null?F.y:0;pe.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,xe,Ae,B,ce),ie.unbindTexture()};const Gp=L.createFramebuffer(),Vp=L.createFramebuffer();this.copyTextureToTexture=function(w,F,W=null,$=null,B=0,ce=null){ce===null&&(B!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=B,B=0):ce=0);let xe,Ae,we,Oe,He,Le,et,ut,yt;const ft=w.isCompressedTexture?w.mipmaps[ce]:w.image;if(W!==null)xe=W.max.x-W.min.x,Ae=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,Oe=W.min.x,He=W.min.y,Le=W.isBox3?W.min.z:0;else{const ln=Math.pow(2,-B);xe=Math.floor(ft.width*ln),Ae=Math.floor(ft.height*ln),w.isDataArrayTexture?we=ft.depth:w.isData3DTexture?we=Math.floor(ft.depth*ln):we=1,Oe=0,He=0,Le=0}$!==null?(et=$.x,ut=$.y,yt=$.z):(et=0,ut=0,yt=0);const pt=Re.convert(F.format),De=Re.convert(F.type);let gt;F.isData3DTexture?(pe.setTexture3D(F,0),gt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(pe.setTexture2DArray(F,0),gt=L.TEXTURE_2D_ARRAY):(pe.setTexture2D(F,0),gt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const rt=L.getParameter(L.UNPACK_ROW_LENGTH),Qt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Oi=L.getParameter(L.UNPACK_SKIP_PIXELS),en=L.getParameter(L.UNPACK_SKIP_ROWS),Ns=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ft.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ft.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Oe),L.pixelStorei(L.UNPACK_SKIP_ROWS,He),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Le);const _t=w.isDataArrayTexture||w.isData3DTexture,an=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const ln=ee.get(w),Vt=ee.get(F),jt=ee.get(ln.__renderTarget),Wo=ee.get(Vt.__renderTarget);ie.bindFramebuffer(L.READ_FRAMEBUFFER,jt.__webglFramebuffer),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,Wo.__webglFramebuffer);for(let ci=0;ci<we;ci++)_t&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ee.get(w).__webglTexture,B,Le+ci),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ee.get(F).__webglTexture,ce,yt+ci)),L.blitFramebuffer(Oe,He,xe,Ae,et,ut,xe,Ae,L.DEPTH_BUFFER_BIT,L.NEAREST);ie.bindFramebuffer(L.READ_FRAMEBUFFER,null),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||ee.has(w)){const ln=ee.get(w),Vt=ee.get(F);ie.bindFramebuffer(L.READ_FRAMEBUFFER,Gp),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,Vp);for(let jt=0;jt<we;jt++)_t?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ln.__webglTexture,B,Le+jt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ln.__webglTexture,B),an?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.__webglTexture,ce,yt+jt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Vt.__webglTexture,ce),B!==0?L.blitFramebuffer(Oe,He,xe,Ae,et,ut,xe,Ae,L.COLOR_BUFFER_BIT,L.NEAREST):an?L.copyTexSubImage3D(gt,ce,et,ut,yt+jt,Oe,He,xe,Ae):L.copyTexSubImage2D(gt,ce,et,ut,Oe,He,xe,Ae);ie.bindFramebuffer(L.READ_FRAMEBUFFER,null),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else an?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(gt,ce,et,ut,yt,xe,Ae,we,pt,De,ft.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(gt,ce,et,ut,yt,xe,Ae,we,pt,ft.data):L.texSubImage3D(gt,ce,et,ut,yt,xe,Ae,we,pt,De,ft):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ce,et,ut,xe,Ae,pt,De,ft.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ce,et,ut,ft.width,ft.height,pt,ft.data):L.texSubImage2D(L.TEXTURE_2D,ce,et,ut,xe,Ae,pt,De,ft);L.pixelStorei(L.UNPACK_ROW_LENGTH,rt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Oi),L.pixelStorei(L.UNPACK_SKIP_ROWS,en),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ns),ce===0&&F.generateMipmaps&&L.generateMipmap(gt),ie.unbindTexture()},this.initRenderTarget=function(w){ee.get(w).__webglFramebuffer===void 0&&pe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?pe.setTextureCube(w,0):w.isData3DTexture?pe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?pe.setTexture2DArray(w,0):pe.setTexture2D(w,0),ie.unbindTexture()},this.resetState=function(){M=0,R=0,P=null,ie.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const Xu={type:"change"},dc={type:"start"},Md={type:"end"},Wr=new Co,Yu=new On,Wy=Math.cos(70*ni.DEG2RAD),Tt=new D,qt=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ra=1e-6;class $y extends og{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:as.ROTATE,MIDDLE:as.DOLLY,RIGHT:as.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Wn,this._lastTargetPosition=new D,this._quat=new Wn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vu,this._sphericalDelta=new vu,this._scale=1,this._panOffset=new D,this._rotateStart=new Be,this._rotateEnd=new Be,this._rotateDelta=new Be,this._panStart=new Be,this._panEnd=new Be,this._panDelta=new Be,this._dollyStart=new Be,this._dollyEnd=new Be,this._dollyDelta=new Be,this._dollyDirection=new D,this._mouse=new Be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yy.bind(this),this._onPointerDown=Xy.bind(this),this._onPointerUp=Ky.bind(this),this._onContextMenu=tb.bind(this),this._onMouseWheel=Zy.bind(this),this._onKeyDown=Jy.bind(this),this._onTouchStart=Qy.bind(this),this._onTouchMove=eb.bind(this),this._onMouseDown=jy.bind(this),this._onMouseMove=qy.bind(this),this._interceptControlDown=nb.bind(this),this._interceptControlUp=ib.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xu),this.update(),this.state=dt.NONE}update(e=null){const t=this.object.position;Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=qt:i>Math.PI&&(i-=qt),s<-Math.PI?s+=qt:s>Math.PI&&(s-=qt),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Tt.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Wr.origin.copy(this.object.position),Wr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wr.direction))<Wy?this.object.lookAt(this.target):(Yu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wr.intersectPlane(Yu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ra||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ra||this._lastTargetPosition.distanceToSquared(this.target)>Ra?(this.dispatchEvent(Xu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qt/60*this.autoRotateSpeed*e:qt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){this.screenSpacePanning===!0?Tt.setFromMatrixColumn(t,1):(Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt)),Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Tt.copy(s).sub(this.target);let r=Tt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Xy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Yy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Ky(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Md),this.state=dt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function jy(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case as.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=dt.DOLLY;break;case as.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}break;case as.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(dc)}function qy(n){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Zy(n){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(n.preventDefault(),this.dispatchEvent(dc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Md))}function Jy(n){this.enabled!==!1&&this._handleKeyDown(n)}function Qy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=dt.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=dt.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(dc)}function eb(n){switch(this._trackPointer(n),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=dt.NONE}}function tb(n){this.enabled!==!1&&n.preventDefault()}function nb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ib(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const sb=14739182,Ji=420,Ku=new D(0,0,0),$r=new D(0,0,1),ju=89.9,rb=.45,ob=120,ab=80,qu=60,lb=1.25,Qi=4096,Ca=.55,cb=new D(.1,.8,.6).normalize(),Zu=new D(.6,.8,1).normalize(),Ju=new D(-.8,-.4,.5).normalize(),Ul=1024,Ol=512,ub=[{cx:.26,cy:.26,radius:.11,strength:1.9},{cx:.74,cy:.2,radius:.15,strength:1.1}],hb=[.7,.76,.86],Qu=[.97,.98,1],db=[.14,.15,.17];function pb(n=Ul,e=Ol,t=1){const i=new Uint8ClampedArray(n*e*4);for(let s=0;s<e;s+=1){const r=1-s/Math.max(1,e-1),o=r<.5,a=o?r/.5:(r-.5)/.5,c=o?hb:Qu,l=o?Qu:db;for(let u=0;u<n;u+=1){const h=n>1?u/(n-1):0;let d=0;for(const g of ub){const _=((h-g.cx)**2+(r-g.cy)**2)/g.radius**2;d+=Math.exp(-2*_)*g.strength}const p=(s*n+u)*4;for(let g=0;g<3;g+=1){const _=c[g]*(1-a)+l[g]*a;i[p+g]=Math.round(Math.min(1,Math.max(0,_*t+d*t))*255)}i[p+3]=255}}return i}const fb=1.02,mb=1.04;function gb(){const n=pb(),e=document.createElement("canvas");e.width=Ul,e.height=Ol;const t=e.getContext("2d");if(!t)throw new Error("Failed to create 2d canvas context");const i=new Uint8ClampedArray(n.length);i.set(n),t.putImageData(new ImageData(i,Ul,Ol),0,0);const s=new Mm(e);return s.mapping=ro,s.colorSpace=Xt,s.flipY=!1,s.needsUpdate=!0,s}function dr(n){if(n.isEmpty())return{halfSide:0,zSpan:0};const e=Math.max(Math.abs(n.min.x),Math.abs(n.max.x)),t=Math.max(Math.abs(n.min.y),Math.abs(n.max.y)),i=Math.max(Math.abs(n.min.z),Math.abs(n.max.z));return{halfSide:Math.hypot(e,t)*fb,zSpan:i*mb}}class _b{renderer;scene;controls;perspectiveCamera;orthographicCamera;activeCamera;gridHelper=null;persistent=new Set;lights=[];baseLightIntensity=new WeakMap;gridSize=0;axesHelper=null;projection="perspective";environmentTexture=null;environmentReady=null;studioQuality=!0;shadowLight;keyLight;fillLight;shadowBoundsSignature=null;shadowBoundsSource=null;gridBounds;resizeObserver=null;frameHandle=0;constructor(e){this.gridBounds=e.gridBounds??{halfSide:ob,zSpan:ab},this.renderer=new Vy({canvas:e.canvas,antialias:!0,stencil:!0,preserveDrawingBuffer:!0}),this.renderer.outputColorSpace=Xt,this.renderer.toneMapping=zh,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Bh,this.renderer.toneMappingExposure=1,this.scene=new Pl,this.scene.background=null,this.renderer.setClearColor(sb,1),this.scene.add(new va(16777215,1.6));const t=new ba(16777215,2.2);t.position.copy(Zu),t.castShadow=!1,t.shadow.mapSize.set(Qi,Qi),t.shadow.bias=-5e-4,t.shadow.normalBias=.6,this.keyLight=t,this.scene.add(t),this.scene.add(t.target);const i=new ba(14673650,.8);i.position.copy(Ju),i.castShadow=!1,i.shadow.mapSize.set(Qi,Qi),i.shadow.bias=-5e-4,i.shadow.normalBias=.6,this.fillLight=i,this.scene.add(i),this.scene.add(i.target),this.lights.push(...this.scene.children.filter(o=>o instanceof va||o instanceof ba));for(const o of this.lights){const a=o;this.baseLightIntensity.set(o,a.intensity??1),this.persistent.add(o)}this.brightness=1;const s=qu/2*(Math.PI/180);this.shadowLight=new $m(16777215,0,0,s,0,0),this.shadowLight.name="shadowLight",this.shadowLight.castShadow=!1,this.shadowLight.shadow.mapSize.set(Qi,Qi),this.shadowLight.shadow.bias=-5e-4,this.shadowLight.shadow.normalBias=.6,this.scene.add(this.shadowLight),this.scene.add(this.shadowLight.target),this.persistent.add(this.shadowLight),this.persistent.add(this.shadowLight.target),this.perspectiveCamera=new sn(45,1,.1,1e4),this.perspectiveCamera.up.copy($r),this.perspectiveCamera.position.set(Ji*.6,Ji*.6,Ji*.45),this.orthographicCamera=new lc(-1,1,1,-1,.1,1e4),this.orthographicCamera.up.copy($r),this.orthographicCamera.position.copy(this.perspectiveCamera.position),this.activeCamera=this.perspectiveCamera,this.controls=new $y(this.activeCamera,this.renderer.domElement),this.controls.target.copy(Ku),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=10,this.controls.maxDistance=5e3;const r=ni.degToRad(90-ju);this.controls.minPolarAngle=r,this.controls.maxPolarAngle=Math.PI-r,this.controls.update(),this.installResizeObserver(),this.applyProjection("perspective"),this.setGridVisible(e.showGrid??!0),this.setAxesVisible(e.showAxes??!1),this.setRenderQuality(!0)}installResizeObserver(){const e=()=>{const t=this.renderer.domElement.clientWidth,i=this.renderer.domElement.clientHeight;t===0||i===0||(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(t,i,!1),this.updateCameraFrustum(t,i),this.controls.update())};e(),this.resizeObserver=new ResizeObserver(e),this.resizeObserver.observe(this.renderer.domElement.parentElement??this.renderer.domElement)}updateCameraFrustum(e,t){const i=e/t;this.perspectiveCamera.aspect=i,this.perspectiveCamera.updateProjectionMatrix();const s=this.activeCamera.position.distanceTo(this.controls.target),r=Math.tan(this.perspectiveCamera.fov*Math.PI/360)*s,o=r*i;this.orthographicCamera.left=-o,this.orthographicCamera.right=o,this.orthographicCamera.top=r,this.orthographicCamera.bottom=-r,this.orthographicCamera.updateProjectionMatrix()}get camera(){return this.activeCamera}get currentProjection(){return this.projection}applyProjection(e){this.cancelAxisSnap(),this.projection=e,this.activeCamera=e==="orthographic"?this.orthographicCamera:this.perspectiveCamera,this.controls.object=this.activeCamera,this.activeCamera.position.copy(this.perspectiveCamera.position),this.activeCamera.quaternion.copy(this.perspectiveCamera.quaternion);const t=this.renderer.domElement.clientWidth||1,i=this.renderer.domElement.clientHeight||1;this.updateCameraFrustum(t,i),this.controls.update()}toggleProjection(){return this.applyProjection(this.projection==="perspective"?"orthographic":"perspective"),this.projection}resetCamera(){this.cancelAxisSnap(),this.flushOrbitInertia();const e=this.homeView;if(e){this.controls.target.copy(e.target);for(const t of[this.perspectiveCamera,this.orthographicCamera])t.position.copy(e.target).addScaledVector(e.direction,e.distance),t.zoom=1,t.up.copy($r)}else this.perspectiveCamera.position.set(Ji*.6,Ji*.6,Ji*.45),this.perspectiveCamera.zoom=1,this.orthographicCamera.zoom=1,this.orthographicCamera.position.copy(this.perspectiveCamera.position),this.controls.target.copy(Ku);this.updateCameraFrustum(this.renderer.domElement.clientWidth||1,this.renderer.domElement.clientHeight||1),this.controls.update()}homeView=null;axisSnap=null;get isAxisSnapAnimating(){return this.axisSnap!==null}snapCameraToAxis(e,t){const i=ni.degToRad(ju);let s=-Math.PI/2,r=0;e===0?s=t?0:Math.PI:e===1?s=t?Math.PI/2:-Math.PI/2:(s=-Math.PI/2,r=t?i:-i),this.flushOrbitInertia();const o=this.controls.target.clone(),a=this.activeCamera.position.clone().sub(o),c=Math.max(a.length(),1e-4),l=Math.atan2(a.y,a.x),u=Math.asin(ni.clamp(a.z/c,-1,1));let h=s-l;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;this.axisSnap={fromYaw:l,fromPitch:u,toYaw:l+h,toPitch:r,distance:c,target:o,startTime:performance.now()},this.controls.enabled=!1}cancelAxisSnap(){this.axisSnap&&(this.axisSnap=null,this.controls.enabled=!0,this.controls.update())}flushOrbitInertia(){const e=this.activeCamera,t=e.position.clone(),i=this.controls.target.clone(),s=this.controls.enableDamping;this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=s,e.position.copy(t),this.controls.target.copy(i),this.controls.update()}stepAxisSnap(e){const t=this.axisSnap;if(!t)return;const i=ni.clamp((e-t.startTime)/(rb*1e3),0,1),s=i*i*(3-2*i),r=t.fromYaw+(t.toYaw-t.fromYaw)*s,o=t.fromPitch+(t.toPitch-t.fromPitch)*s,a=Math.cos(o),c=new D(a*Math.cos(r),a*Math.sin(r),Math.sin(o)).multiplyScalar(t.distance);for(const l of[this.perspectiveCamera,this.orthographicCamera])l.position.copy(t.target).add(c),l.up.copy($r),l.lookAt(t.target),l.updateMatrixWorld();i>=1&&(this.axisSnap=null,this.controls.target.copy(t.target),this.controls.enabled=!0,this.controls.update())}computeGridBounds(e){return dr(e)}setGridBounds(e){this.gridBounds=e,this.gridHelper&&this.setGridVisible(!0)}buildGrid(){const{halfSide:e}=this.gridBounds,t=e*2,i=new ig(t,24,9082022,12174032);return i.name="grid",i.rotation.x=Math.PI/2,this.gridSize=t,i}setGridVisible(e){if(e){this.gridHelper&&Math.abs(this.gridSize-this.gridBounds.halfSide*2)>1e-6&&this.discardGrid(),this.gridHelper||(this.gridHelper=this.buildGrid(),this.scene.add(this.gridHelper),this.persistent.add(this.gridHelper)),this.gridHelper.visible=!0;return}this.gridHelper&&(this.gridHelper.visible=!1)}discardGrid(){this.gridHelper&&(this.scene.remove(this.gridHelper),this.persistent.delete(this.gridHelper),this.gridHelper.geometry.dispose(),this.gridHelper.material.dispose(),this.gridHelper=null)}get gridVisible(){return this.gridHelper?.visible??!1}setAxesVisible(e){if(e){if(!this.axesHelper){const t=this.gridBounds.halfSide*.16;this.axesHelper=new rg(t),this.axesHelper.name="axes",this.axesHelper.position.set(this.gridBounds.halfSide*.86,-this.gridBounds.halfSide*.86,-this.gridBounds.zSpan*.86),this.scene.add(this.axesHelper),this.persistent.add(this.axesHelper)}this.axesHelper.visible=!0;return}this.axesHelper&&(this.axesHelper.visible=!1)}get axesVisible(){return this.axesHelper?.visible??!1}brightness=1;setBrightness(e){this.brightness=e;const t=this.studioQuality?this.shadowBalanceFactor():1;for(const i of this.lights){const s=i,r=this.baseLightIntensity.get(i)??1;s.intensity=r*t*e}this.shadowLight.intensity=this.studioQuality?Ca*e:0,this.scene.environmentIntensity=e,this.renderer.toneMappingExposure=1}get currentBrightness(){return this.brightness}clipBoostLight=null;setBrightnessBoost(e){this.clipBoostLight||(this.clipBoostLight=new va(16777215,e),this.clipBoostLight.name="clip-ambient-boost",this.keepAcrossReload(this.clipBoostLight)),this.clipBoostLight.intensity=e*this.brightness,this.clipBoostLight.visible=!0}clearBrightnessBoost(){this.clipBoostLight&&(this.clipBoostLight.visible=!1)}ensureEnvironment(){if(this.environmentReady!==null)return this.environmentReady;try{const e=gb(),t=new Nl(this.renderer),i=t.fromEquirectangular(e);this.environmentTexture=i.texture,this.scene.environment=this.environmentTexture,t.dispose(),e.dispose(),this.environmentReady=!0,this.refreshMaterials(),this.report("Environment texture (IBL) ready")}catch(e){this.environmentReady=!1,this.report(`⚠️ Failed to set environment texture -> using scene lights only (${e.message})`)}return this.environmentReady}refreshMaterials(){this.scene.traverse(e=>{const i=e.material;if(i)if(Array.isArray(i))for(const s of i)s.needsUpdate=!0;else i.needsUpdate=!0})}setShadowBoundsSource(e){this.shadowBoundsSource=e}shadowBalanceFactor(){let e=0;for(const t of this.lights)e+=this.baseLightIntensity.get(t)??1;return e<=0?1:Math.max(0,e-Ca)/e}configureShadowLight(e=!1){if(!this.studioQuality&&!e)return;const t=this.shadowBoundsSource?.()??null;if(!t||t.isEmpty())return;const i=`${t.min.x.toFixed(3)},${t.min.y.toFixed(3)},${t.min.z.toFixed(3)},${t.max.x.toFixed(3)},${t.max.y.toFixed(3)},${t.max.z.toFixed(3)}`;if(!e&&i===this.shadowBoundsSignature)return;this.shadowBoundsSignature=i;const s=t.getCenter(new D),r=t.getBoundingSphere(new Ai),o=Math.max(r.radius,1),a=qu/2*(Math.PI/180),c=o/Math.tan(a)*lb,l=s.clone().addScaledVector(cb,c);this.shadowLight.position.copy(l),this.shadowLight.target.position.copy(s),this.shadowLight.target.updateMatrixWorld(!0),this.shadowLight.shadow.camera.near=Math.max(1,c*.05),this.shadowLight.shadow.camera.far=c+o*2,this.shadowLight.shadow.camera.updateProjectionMatrix(),this.shadowLight.intensity=Ca*this.brightness,this.configureDirectionalShadow(this.keyLight,s,o,Zu),this.configureDirectionalShadow(this.fillLight,s,o,Ju)}configureDirectionalShadow(e,t,i,s){const r=i*2;e.position.copy(t).addScaledVector(s,r),e.target.position.copy(t),e.target.updateMatrixWorld(!0);const o=e.shadow.camera;o.left=-i,o.right=i,o.top=i,o.bottom=-i,o.near=.1,o.far=r+i,o.updateProjectionMatrix()}setRenderQuality(e){this.studioQuality=e,this.ensureEnvironment(),e?(this.configureShadowLight(!0),this.shadowLight.castShadow=!0,this.keyLight.castShadow=!0,this.fillLight.castShadow=!0,this.renderer.shadowMap.enabled=!0):(this.shadowLight.castShadow=!1,this.keyLight.castShadow=!1,this.fillLight.castShadow=!1,this.renderer.shadowMap.enabled=!1,this.shadowBoundsSignature=null),this.refreshMaterials(),this.setBrightness(this.brightness),e&&(this.shadowBoundsSignature=null,this.configureShadowLight(!0))}get renderQuality(){return this.studioQuality?"Studio":"Fast"}get shadowsEnabled(){return this.renderer.shadowMap.enabled}async screenshot(){return new Promise((e,t)=>{this.renderer.render(this.scene,this.activeCamera),this.renderer.domElement.toBlob(i=>{i?e(i):t(new Error("Failed to capture the image"))},"image/png")})}add(e){this.scene.add(e)}frameObject(e,t=!0){if(e.isEmpty())return;this.cancelAxisSnap();const i=e.getCenter(new D),s=e.getBoundingSphere(new Ai).radius;if(!Number.isFinite(s)||s<=0)return;const r=this.perspectiveCamera.fov*Math.PI/180,o=s/Math.sin(r/2)*1.15,a=new D(.6,.6,.45).normalize();t&&(this.homeView={target:i.clone(),direction:a,distance:o}),this.controls.target.copy(i),this.activeCamera.position.copy(i).addScaledVector(a,o),this.perspectiveCamera.position.copy(this.activeCamera.position),this.orthographicCamera.position.copy(this.activeCamera.position),this.controls.update(),this.updateCameraFrustum(this.renderer.domElement.clientWidth||1,this.renderer.domElement.clientHeight||1)}frameVisibleMeshes(e,t){const i=this.computeVisibleBox(e,t);return i?(this.frameObject(i,!1),i):null}computeVisibleBox(e,t){const i=new vn;let s=!1;for(const r of e){if(!t(r))continue;const o=r.geometry;if(!o)continue;o.computeBoundingBox();const a=o.boundingBox;a&&(r.updateMatrixWorld(!0),i.union(a.clone().applyMatrix4(r.matrixWorld)),s=!0)}return s?i:null}keepAcrossReload(e){this.persistent.add(e),this.scene.add(e)}clearAssembly(){for(const e of[...this.scene.children])this.persistent.has(e)||(this.scene.remove(e),e.traverse(t=>{const i=t;i.geometry?.dispose();const s=i.material;Array.isArray(s)?s.forEach(r=>r.dispose()):s?.dispose()}))}frameCallbacks=[];addFrameCallback(e){return this.frameCallbacks.push(e),()=>{const t=this.frameCallbacks.indexOf(e);t>=0&&this.frameCallbacks.splice(t,1)}}start(){const e=t=>{this.frameHandle=requestAnimationFrame(e),this.stepAxisSnap(t),this.axisSnap||this.controls.update();for(const i of this.frameCallbacks)i();this.renderer.render(this.scene,this.activeCamera)};e(performance.now())}stop(){this.frameHandle!==0&&(cancelAnimationFrame(this.frameHandle),this.frameHandle=0)}reporter=null;report(e){this.reporter&&this.reporter(e)}setReporter(e){this.reporter=e}dispose(){this.stop(),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.controls.dispose(),this.discardGrid(),this.renderer.dispose()}describe(){return{projection:this.projection,render:this.renderQuality,shadow:this.shadowsEnabled?"On":"Off",ibl:this.environmentReady?"On":"Off",grid:this.gridVisible?"On":"Off",axes:this.axesVisible?"On":"Off",gridHalfSide:Math.round(this.gridBounds.halfSide*100)/100,gridZSpan:Math.round(this.gridBounds.zSpan*100)/100,drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles}}}const Xr=120,Pa=40,eh=14,xb="13px 'Leelawadee UI', 'Noto Sans Thai', system-ui, sans-serif",yb=[{axis:0,positive:!0,label:"X",key:"+X",tooltip:"+X  (Right view)",color:[214,76,76,255],direction:new D(1,0,0)},{axis:0,positive:!1,label:"",key:"-X",tooltip:"-X  (Left view)",color:[150,66,66,210],direction:new D(-1,0,0)},{axis:1,positive:!0,label:"Y",key:"+Y",tooltip:"+Y  (Back view)",color:[96,183,106,255],direction:new D(0,1,0)},{axis:1,positive:!1,label:"",key:"-Y",tooltip:"-Y  (Front view)",color:[70,130,78,210],direction:new D(0,-1,0)},{axis:2,positive:!0,label:"Z",key:"+Z",tooltip:"+Z  (Top view)",color:[84,138,232,255],direction:new D(0,0,1)},{axis:2,positive:!1,label:"",key:"-Z",tooltip:"-Z  (Bottom view)",color:[62,100,168,210],direction:new D(0,0,-1)}];function es(n,e){const t=e??n[3];return`rgba(${n[0]}, ${n[1]}, ${n[2]}, ${t/255})`}class bb{canvas;ctx;scene;right=new D;up=new D;back=new D;projected=[];hovered=null;pointerInside=!1;pointerX=0;pointerY=0;dpr=0;constructor(e,t){this.canvas=e,this.scene=t;const i=e.getContext("2d");if(!i)throw new Error("Failed to create 2D context for the axis gizmo");this.ctx=i,e.addEventListener("pointermove",this.onPointerMove),e.addEventListener("pointerleave",this.onPointerLeave),e.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointerdown",this.onWindowPointerDown,!0),window.addEventListener("wheel",this.onWindowWheel,!0),t.addFrameCallback(()=>this.update()),this.update()}pointFor(e){this.update();const t=this.projected.find(s=>s.node.key===e);if(!t)return null;const i=this.canvas.getBoundingClientRect();return{x:i.left+t.x,y:i.top+t.y}}localPoint(e){const t=this.canvas.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}nodeAt(e,t){let i=eh,s=null;for(const r of this.projected){const o=Math.hypot(e-r.x,t-r.y);o<i&&(i=o,s=r.node)}return s}onPointerMove=e=>{const t=this.localPoint(e);this.pointerInside=!0,this.pointerX=t.x,this.pointerY=t.y};onPointerLeave=()=>{this.pointerInside=!1};onPointerDown=e=>{if(e.button!==0)return;const t=this.localPoint(e);this.pointerInside=!0,this.pointerX=t.x,this.pointerY=t.y;const i=this.nodeAt(t.x,t.y);i&&(e.preventDefault(),e.stopPropagation(),this.scene.snapCameraToAxis(i.axis,i.positive))};onWindowPointerDown=e=>{!this.scene.isAxisSnapAnimating||e.target!==this.scene.renderer.domElement||this.scene.cancelAxisSnap()};onWindowWheel=e=>{!this.scene.isAxisSnapAnimating||e.target!==this.scene.renderer.domElement||this.scene.cancelAxisSnap()};update(){const e=Math.min(window.devicePixelRatio||1,2),t=Math.round(Xr*e);(this.dpr!==e||this.canvas.width!==t||this.canvas.height!==t)&&(this.dpr=e,this.canvas.width=t,this.canvas.height=t);const i=this.scene.camera;this.right.set(1,0,0).applyQuaternion(i.quaternion),this.up.set(0,1,0).applyQuaternion(i.quaternion),this.back.set(0,0,1).applyQuaternion(i.quaternion);const s=Xr/2,r=yb.map(h=>({node:h,x:s+h.direction.dot(this.right)*Pa,y:s-h.direction.dot(this.up)*Pa,depth:h.direction.dot(this.back)}));this.projected=r;let o=null;if(this.pointerInside){let h=eh;for(const d of r){const p=Math.hypot(this.pointerX-d.x,this.pointerY-d.y);p<h&&(h=p,o=d)}}this.hovered=o?.node??null;const a=this.hovered?"pointer":"default";this.canvas.style.cursor!==a&&(this.canvas.style.cursor=a);const c=this.hovered?.tooltip??"";this.canvas.title!==c&&(this.canvas.title=c);const l=this.ctx;l.setTransform(this.dpr,0,0,this.dpr,0,0),l.clearRect(0,0,Xr,Xr),l.beginPath(),l.arc(s,s,Pa+14,0,Math.PI*2),l.fillStyle=es([14,17,22,110]),l.fill(),l.lineWidth=2;for(const h of r)h.node.positive&&(l.beginPath(),l.moveTo(s,s),l.lineTo(h.x,h.y),l.strokeStyle=es(h.node.color,90),l.stroke());const u=r.slice().sort((h,d)=>h.depth!==d.depth?h.depth-d.depth:Number(d.node.positive)-Number(h.node.positive));l.font=xb,l.textAlign="center",l.textBaseline="middle";for(const h of u){const d=h.node,p=this.hovered===d,g=(d.positive?10:5.5)+(p?2:0);l.beginPath(),l.arc(h.x,h.y,g,0,Math.PI*2),l.fillStyle=es(d.color),l.fill(),d.positive?(l.fillStyle="rgb(16, 18, 22)",l.fillText(d.label,h.x,h.y+.5)):(l.beginPath(),l.arc(h.x,h.y,g,0,Math.PI*2),l.strokeStyle=es([210,220,235,120]),l.lineWidth=1,l.stroke()),p&&(l.beginPath(),l.arc(h.x,h.y,g+1.5,0,Math.PI*2),l.strokeStyle=es([255,255,255,200]),l.lineWidth=1.5,l.stroke())}l.beginPath(),l.arc(s,s,2.5,0,Math.PI*2),l.fillStyle=es([205,212,224,200]),l.fill()}}const wt=Object.freeze({fm:100,Rm:2.5,n:6,Rd:20,p:5,output_pins:3,clearance:.1,powerout_bearing_height:5,outerring_bearing_height:5,sleeve_outer:10.5,sleeve_inner:6,sleeve_hight:5,offset_outer_pins:7,e:2,N:10,d:10,housing_pins:3,D:80,outer_housing_radius:54,inner_housing_radius:0,plate_thickness:5,spacer_ring:1,input_shaft_length:60,radius_one:14,radius_two:25,flange_high01:5,flange_high02:7,input_inner_bearing:7.5,input_hight_bearing:7,offset_drive_outer:12,offset_drive_high01:7,offset_drive_high02:4,wide_or:32.5,wide_hight:7,end_plate_hight:12,hole_count:6,hole_radius:2.6,bolt_circle:49.38,fp_out_hole_count:6,fp_out_hole_pitch:18,fp_out_hole_radius:2.5,fp_out_thickness:5,fp_out_r14_depth:2,fpmi_r24:24,fpmi_r2:2,fpmi_bcd:8.5,fpmi_hole_count:6,fpmi_thickness:5,fpmi_high01:3,fpmi_high02:2,num_plates:1,mode_fig:0,pin_fig:0,show_output_pins:!0,print_clearance:0,machine_mode:"CNC Milling Endmill Profile (G01/G00 Z-Axis)",feed_rate:500,cut_depth:-1.5,step_down:.5,tool_type:"4mm Carbide Endmill (General Profile)",spindle_speed:4500}),Ed=Object.freeze({brightness:1,explode:0}),vb=new Set(["N","fp_out_hole_count","fpmi_hole_count","hole_count","mode_fig","n","num_plates","pin_fig","spindle_speed"]),Mb=new Set(["show_output_pins"]);function Io(n){const e={...wt};for(const[i,s]of Object.entries(n)){if(!(i in wt)){e[i]=s;continue}e[i]=Eb(i,s)}e.n=Math.max(1,Math.trunc(Number(e.n))),e.N=Math.max(2,Math.trunc(Number(e.N))),e.num_plates=Math.min(10,Math.max(1,Math.trunc(Number(e.num_plates)))),e.mode_fig=Math.trunc(Number(e.mode_fig))%2,e.pin_fig=Math.min(2,Math.max(0,Math.trunc(Number(e.pin_fig))));const t=Number(e.print_clearance);return e.print_clearance=Number.isFinite(t)&&t>=0&&t<=2?t:0,e}function Eb(n,e){if(vb.has(n))return Math.trunc(Number(e));if(Mb.has(n))return typeof e=="boolean"?e:!["0","false","no"].includes(String(e).toLowerCase());const t=wt[n];return typeof t=="number"?Number(e):typeof t=="string"?String(e):e}const Sb=Object.freeze({fm:100,Rm:2.5,n:6,Rd:20,p:5,output_pins:3,clearance:.1,powerout_bearing_height:5,outerring_bearing_height:5,sleeve_outer:10.5,sleeve_inner:6,sleeve_hight:5,offset_outer_pins:7,e:2,N:10,d:10,housing_pins:3,D:80,outer_housing_radius:54,inner_housing_radius:0,plate_thickness:5,spacer_ring:1,input_shaft_length:60,radius_one:14,radius_two:25,flange_high01:5,flange_high02:7,input_inner_bearing:7.5,input_hight_bearing:7,offset_drive_outer:12,offset_drive_high01:7,offset_drive_high02:4,wide_or:32.5,wide_hight:7,end_plate_hight:12,hole_count:6,hole_radius:2.6,bolt_circle:49.38,fp_out_hole_count:6,fp_out_hole_pitch:18,fp_out_hole_radius:2.5,fp_out_thickness:5,fp_out_r14_depth:2,fpmi_r24:24,fpmi_r2:2,fpmi_bcd:8.5,fpmi_hole_count:6,fpmi_thickness:5,fpmi_high01:3,fpmi_high02:2,num_plates:1,mode_fig:0,pin_fig:0,show_output_pins:!0,machine_mode:"CNC Milling Endmill Profile (G01/G00 Z-Axis)",feed_rate:500,cut_depth:-1.5,step_down:.5,tool_type:"4mm Carbide Endmill (General Profile)",spindle_speed:4500,print_clearance:0}),Bl=[{key:"AL_6061",label:"Aluminium 6061-T6",densityGcm3:2.7,color:"#C9CED3",metallic:.85,roughness:.35},{key:"STEEL_4140",label:"Alloy Steel 4140",densityGcm3:7.85,color:"#8C9298",metallic:1,roughness:.45},{key:"STEEL_52100",label:"Bearing Steel 52100 (hardened)",densityGcm3:7.81,color:"#AEB4BA",metallic:1,roughness:.2},{key:"BRONZE_C932",label:"Bronze C932 (bearing)",densityGcm3:8.8,color:"#B08D57",metallic:.9,roughness:.4},{key:"POM_C",label:"POM-C (Delrin)",densityGcm3:1.41,color:"#EAE6DA",metallic:0,roughness:.55},{key:"NBR_70",label:"NBR rubber 70 Shore A",densityGcm3:1.2,color:"#38383A",metallic:0,roughness:.9},{key:"STEEL_12_9",label:"Alloy Steel 12.9 (black oxide)",densityGcm3:7.85,color:"#5A5F66",metallic:1,roughness:.55}],Sd=Object.fromEntries(Bl.map(n=>[n.key,n])),Ms=[{key:"input",label:"โมดูลอินพุต (Input)",labelEn:"Module: Input",order:10},{key:"reduction",label:"โมดูลลดความเร็ว (Reduction)",labelEn:"Module: Reduction",order:20},{key:"output",label:"โมดูลเอาต์พุต (Output)",labelEn:"Module: Output",order:30},{key:"aux",label:"ส่วนประกอบเสริม (Auxiliary)",labelEn:"Module: Auxiliary",order:40}],wd=Object.fromEntries(Ms.map(n=>[n.key,n])),Ci=[{key:"housing",label:"Outer Housing (Housing - Pins)",geomAttr:"outer_housing",color:"#33D6D6",resolvedColor:"#33D6D6",material:"AL_6061",module:"reduction",link:"base",explodeLayer:1,matesWith:[],opacity:1,smoothShading:!0,exportName:"outer_housing",activeInPinFig:[0],clipGroup:"housing",optional:!1},{key:"housing_with_pins",label:"Outer Housing (Housing + Pins)",geomAttr:"outer_housing_with_pins",color:"#33D6D6",resolvedColor:"#33D6D6",material:"AL_6061",module:"reduction",link:"base",explodeLayer:1,matesWith:["plates"],opacity:1,smoothShading:!0,exportName:"outer_housing_with_pins",activeInPinFig:[2],clipGroup:"housing_with_pins",optional:!1},{key:"housing_lobed",label:"Outer Housing Lobe (NonePin)",geomAttr:"outer_housing_lobed",color:"#D3588B",resolvedColor:"#D3588B",material:"STEEL_52100",module:"reduction",link:"base",explodeLayer:1,matesWith:[],opacity:1,smoothShading:!0,exportName:"outer_housing_lobed",activeInPinFig:[1],clipGroup:"nonepin",optional:!1},{key:"housing_pins",label:"Housing Ring Pins",geomAttr:"housing_pins_array",color:"#B10DDA",resolvedColor:"#B10DDA",material:"STEEL_52100",module:"reduction",link:"base",explodeLayer:-2.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"housing_pins",activeInPinFig:[0],clipGroup:"pins_only",optional:!1},{key:"out_pins",label:"Output Pins",geomAttr:"output_pins",color:"#4B48E0",resolvedColor:"#4B48E0",material:"STEEL_52100",module:"output",link:"output",explodeLayer:3,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_pins",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"shaft",label:"Input Shaft",geomAttr:"input_shaft",color:"#5F5FEC",resolvedColor:"#5F5FEC",material:"STEEL_4140",module:"input",link:"input",explodeLayer:-2.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"input_shaft",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"bearing_outer_ring",label:"Bearing Outer Ring",geomAttr:"bearing_outer_ring",color:"#C9EB92",resolvedColor:"#C9EB92",material:"STEEL_52100",module:"input",link:"input",explodeLayer:-1.6,matesWith:[],opacity:1,smoothShading:!0,exportName:"bearing_outer_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"bearing_balls",label:"Bearing Balls",geomAttr:"bearing_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"input",link:"input",explodeLayer:-2,matesWith:[],opacity:1,smoothShading:!0,exportName:"bearing_balls",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"bearing_inner_ring",label:"Bearing Inner Ring",geomAttr:"bearing_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"input",link:"input",explodeLayer:-2.4,matesWith:[],opacity:1,smoothShading:!0,exportName:"bearing_inner_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"eccentric_sleeves",label:"Eccentric Sleeves (Drive)",geomAttr:"eccentric_sleeves",color:"#FF00D4",resolvedColor:"#FF00D4",material:"STEEL_52100",module:"input",link:"input",explodeLayer:-3,matesWith:[],opacity:1,smoothShading:!0,exportName:"eccentric_sleeves",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"output_flange",label:"Output Flange",geomAttr:"output_flange",color:null,resolvedColor:"#C9CED3",material:"AL_6061",module:"output",link:"output",explodeLayer:4.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_flange",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"input_bearing_outer_ring",label:"Input Shaft Bearing Outer Ring",geomAttr:"input_bearing_outer_ring",color:"#C9EB92",resolvedColor:"#C9EB92",material:"STEEL_52100",module:"input",link:"base",explodeLayer:-3.3,matesWith:[],opacity:1,smoothShading:!0,exportName:"input_bearing_outer_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"input_bearing_balls",label:"Input Shaft Bearing Balls",geomAttr:"input_bearing_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"input",link:"base",explodeLayer:-3.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"input_bearing_balls",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"input_bearing_inner_ring",label:"Input Shaft Bearing Inner Ring",geomAttr:"input_bearing_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"input",link:"base",explodeLayer:-3.7,matesWith:[],opacity:1,smoothShading:!0,exportName:"input_bearing_inner_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"output_bearing_outer_ring",label:"Output Bearing Outer Ring",geomAttr:"output_bearing_outer_ring",color:"#C9EB92",resolvedColor:"#C9EB92",material:"STEEL_52100",module:"output",link:"base",explodeLayer:3.3,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_bearing_outer_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"output_bearing_balls",label:"Output Bearing Balls",geomAttr:"output_bearing_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"output",link:"base",explodeLayer:3.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_bearing_balls",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"output_bearing_inner_ring",label:"Output Bearing Inner Ring",geomAttr:"output_bearing_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"output",link:"base",explodeLayer:3.7,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_bearing_inner_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"offset_drive1",label:"Offset Drive 1",geomAttr:"offset_drive1",color:"#90EE90",resolvedColor:"#90EE90",material:"STEEL_52100",module:"input",link:"input",explodeLayer:4,matesWith:[],opacity:1,smoothShading:!0,exportName:"offset_drive1",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"offset_drive2",label:"Offset Drive 2",geomAttr:"offset_drive2",color:"#90EE90",resolvedColor:"#90EE90",material:"STEEL_52100",module:"input",link:"input",explodeLayer:-4,matesWith:[],opacity:1,smoothShading:!0,exportName:"offset_drive2",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"wide_bearing_top_outer_ring",label:"Wide Bearing Top Outer Ring",geomAttr:"wide_bearing_top_outer_ring",color:"#FFFFE0",resolvedColor:"#FFFFE0",material:"STEEL_52100",module:"output",link:"base",explodeLayer:4.8,matesWith:[],opacity:1,smoothShading:!0,exportName:"wide_bearing_top_outer_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"wide_bearing_top_balls",label:"Wide Bearing Top Balls",geomAttr:"wide_bearing_top_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"output",link:"base",explodeLayer:5,matesWith:[],opacity:1,smoothShading:!0,exportName:"wide_bearing_top_balls",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"wide_bearing_top_inner_ring",label:"Wide Bearing Top Inner Ring",geomAttr:"wide_bearing_top_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"output",link:"base",explodeLayer:5.2,matesWith:[],opacity:1,smoothShading:!0,exportName:"wide_bearing_top_inner_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"wide_bearing_bottom_outer_ring",label:"Wide Bearing Bottom Outer Ring",geomAttr:"wide_bearing_bottom_outer_ring",color:"#FFFFE0",resolvedColor:"#FFFFE0",material:"STEEL_52100",module:"input",link:"base",explodeLayer:-4.8,matesWith:[],opacity:1,smoothShading:!0,exportName:"wide_bearing_bottom_outer_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"wide_bearing_bottom_balls",label:"Wide Bearing Bottom Balls",geomAttr:"wide_bearing_bottom_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"input",link:"base",explodeLayer:-5,matesWith:[],opacity:1,smoothShading:!0,exportName:"wide_bearing_bottom_balls",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"wide_bearing_bottom_inner_ring",label:"Wide Bearing Bottom Inner Ring",geomAttr:"wide_bearing_bottom_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"input",link:"base",explodeLayer:-5.2,matesWith:[],opacity:1,smoothShading:!0,exportName:"wide_bearing_bottom_inner_ring",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"housing_bolts",label:"Housing Bolts (6x)",geomAttr:"housing_bolts",color:null,resolvedColor:"#5A5F66",material:"STEEL_12_9",module:"aux",link:"base",explodeLayer:2.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"housing_bolts",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"ring_pin_spacers",label:"Ring Pin Spacers",geomAttr:"ring_pin_spacers",color:"#DD31B2",resolvedColor:"#DD31B2",material:"STEEL_4140",module:"reduction",link:"base",explodeLayer:3.15,matesWith:[],opacity:1,smoothShading:!0,exportName:"ring_pin_spacers",activeInPinFig:[0],clipGroup:"common",optional:!0},{key:"ring_pin_bearing_outer_ring",label:"Ring Pin Bearing Outer Cup",geomAttr:"ring_pin_bearing_outer_ring",color:"#FFFFE0",resolvedColor:"#FFFFE0",material:"STEEL_52100",module:"reduction",link:"base",explodeLayer:1.5,matesWith:["plates"],opacity:1,smoothShading:!0,exportName:"ring_pin_bearing_outer_ring",activeInPinFig:[0],clipGroup:"common",optional:!0},{key:"ring_pin_bearing_balls",label:"Ring Pin Bearing Needles",geomAttr:"ring_pin_bearing_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"reduction",link:"base",explodeLayer:1.7,matesWith:[],opacity:1,smoothShading:!0,exportName:"ring_pin_bearing_balls",activeInPinFig:[0],clipGroup:"common",optional:!0},{key:"ring_pin_bearing_inner_ring",label:"Ring Pin Bearing Inner Race",geomAttr:"ring_pin_bearing_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"reduction",link:"base",explodeLayer:1.9,matesWith:[],opacity:1,smoothShading:!0,exportName:"ring_pin_bearing_inner_ring",activeInPinFig:[0],clipGroup:"common",optional:!0},{key:"out_pin_spacers",label:"Output Pin Spacers",geomAttr:"out_pin_spacers",color:null,resolvedColor:"#8C9298",material:"STEEL_4140",module:"output",link:"base",explodeLayer:1.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"out_pin_spacers",activeInPinFig:null,clipGroup:"common",optional:!0},{key:"output_pin_bearing_outer_ring",label:"Output Pin Bearing Outer Cup",geomAttr:"output_pin_bearing_outer_ring",color:"#FFFFE0",resolvedColor:"#FFFFE0",material:"STEEL_52100",module:"output",link:"base",explodeLayer:2,matesWith:["plates"],opacity:1,smoothShading:!0,exportName:"output_pin_bearing_outer_ring",activeInPinFig:null,clipGroup:"common",optional:!0},{key:"output_pin_bearing_balls",label:"Output Pin Bearing Needles",geomAttr:"output_pin_bearing_balls",color:"#FFD24A",resolvedColor:"#FFD24A",material:"STEEL_52100",module:"output",link:"base",explodeLayer:2.2,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_pin_bearing_balls",activeInPinFig:null,clipGroup:"common",optional:!0},{key:"output_pin_bearing_inner_ring",label:"Output Pin Bearing Inner Race",geomAttr:"output_pin_bearing_inner_ring",color:"#8FD3F4",resolvedColor:"#8FD3F4",material:"STEEL_52100",module:"output",link:"base",explodeLayer:2.4,matesWith:[],opacity:1,smoothShading:!0,exportName:"output_pin_bearing_inner_ring",activeInPinFig:null,clipGroup:"common",optional:!0},{key:"flange_plate_input",label:"Flange Plate — Input",geomAttr:"flange_plate_input",color:null,resolvedColor:"#C9CED3",material:"AL_6061",module:"input",link:"base",explodeLayer:-4.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"flange_plate_input",activeInPinFig:null,clipGroup:"common",optional:!0},{key:"flange_plate_output",label:"Flange Plate — Output",geomAttr:"flange_plate_output",color:"#90EE90",resolvedColor:"#90EE90",material:"AL_6061",module:"output",link:"output",explodeLayer:6.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"flange_plate_output",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"flange_plate_motor_input",label:"Flange Plate — Motor Input",geomAttr:"flange_plate_motor_input",color:"#F7F706",resolvedColor:"#F7F706",material:"AL_6061",module:"input",link:"input",explodeLayer:-6.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"flange_plate_motor_input",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"end_plate_output",label:"End Plate — Output",geomAttr:"end_plate_output",color:null,resolvedColor:"#C9CED3",material:"AL_6061",module:"output",link:"base",explodeLayer:5.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"end_plate_output",activeInPinFig:null,clipGroup:"common",optional:!1},{key:"end_plate_input",label:"End Plate — Input",geomAttr:"end_plate_input",color:null,resolvedColor:"#C9CED3",material:"AL_6061",module:"input",link:"base",explodeLayer:-5.5,matesWith:[],opacity:1,smoothShading:!0,exportName:"end_plate_input",activeInPinFig:null,clipGroup:"common",optional:!1}],Td=Object.fromEntries(Ci.map(n=>[n.key,n])),Mi={key:"plates",label:"Cycloid Disc Plate",geomAttr:"cycloid_solids",color:null,resolvedColor:"#AEB4BA",material:"STEEL_52100",module:"reduction",link:"disc",explodeLayer:-1,matesWith:[],opacity:1,smoothShading:!0,exportName:null,activeInPinFig:null,clipGroup:"common",optional:!1},Pi="plates",th=["#FF0000","#0000FF","#00FF00","#FFFF00","#FF00FF","#00FFFF","#FFA500","#800080","#A52A2A","#7FFF00"];function Do(n){return th[n%th.length]}function It(n){return n===Pi?Mi:Td[n]}function nh(n){return It(n)?.explodeLayer??0}function hs(n,e){return n.activeInPinFig===null||n.activeInPinFig.includes(e)}function pc(n){const e=Ci.filter(t=>t.module===n);return n===Mi.module&&e.push(Mi),e}const wb=["housing","housing_with_pins","housing_lobed","housing_pins"],Tb=new Set(["flange_plate_output","out_pin_spacers","output_bearing_outer_ring","output_flange","output_pin_bearing_balls","output_pin_bearing_inner_ring","output_pin_bearing_outer_ring"]),Ab=new Set(["housing_bolts","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","ring_pin_bearing_outer_ring","ring_pin_spacers"]),Rb=new Set(["end_plate_input","end_plate_output","wide_bearing_bottom_outer_ring","wide_bearing_top_outer_ring"]),Cb=new Set(["flange_plate_input","input_bearing_outer_ring","wide_bearing_bottom_inner_ring","wide_bearing_top_inner_ring"]),Pb=new Set(["bearing_balls","bearing_inner_ring","bearing_outer_ring","eccentric_sleeves","flange_plate_motor_input","input_bearing_inner_ring","offset_drive1","offset_drive2","output_bearing_inner_ring"]),Lb=new Set(["input_bearing_balls","output_bearing_balls","wide_bearing_bottom_balls","wide_bearing_top_balls"]),Ib=.05,Db=Ib/2,No=Math.max(8,Math.ceil(2*Math.PI/Db));function ct(n,e=No){const t=[],i=2*Math.PI/e;for(let s=0;s<e;s+=1){const r=s*i;t.push({x:n*Math.cos(r),y:n*Math.sin(r)})}return t}function Ad(n){let e=0;for(let t=0;t<n.length;t+=1){const i=n[t],s=n[(t+1)%n.length];e+=i.x*s.y-s.x*i.y}return e/2}function Nb(n){return Ad(n)>0}function Fb(n,e){return Nb(n)===e?[...n]:[...n].reverse()}function Yt(n,e,t){return n.map(i=>({x:i.x+e,y:i.y+t}))}const La=1e-9,Ia=1e-6,ts=1e-6,zs=1e-6,Da=1e-9,Yr=1e-12;function ih(n,e,t){const i=2*Math.PI/No,s=Math.max(1,Math.ceil(Math.abs(t)/i)),r=[];for(let o=0;o<=s;o+=1){const a=(e+t*o/s)%(2*Math.PI);r.push({x:n.x+n.radius*Math.cos(a),y:n.y+n.radius*Math.sin(a)})}return r}function Ub(n,e){let t=(n-e)%(2*Math.PI);return t<0&&(t+=2*Math.PI),t}function Ob(n){const e=[];for(const t of n){const i=e[e.length-1];if(i!==void 0){const s=t.x-i.x,r=t.y-i.y;if(s*s+r*r<=Yr*Yr)continue}e.push(t)}for(;e.length>1;){const t=e[0],i=e[e.length-1],s=t.x-i.x,r=t.y-i.y;if(s*s+r*r<=Yr*Yr)e.pop();else break}return e}function Na(n,e){const t=[];for(const h of n){if(!(h.radius>0))return null;t.some(p=>Math.abs(p.x-h.x)<=zs&&Math.abs(p.y-h.y)<=zs&&Math.abs(p.radius-h.radius)<=zs)||t.push(h)}const i=new Map,s=(h,d)=>{const p=`${Math.round(h/zs)}:${Math.round(d/zs)}`,g=i.get(p);if(g!==void 0)return g;const _=i.size;return i.set(p,_),_},r=t.map(()=>[]);for(let h=0;h<t.length;h+=1)for(let d=h+1;d<t.length;d+=1){const p=t[h],g=t[d],_=g.x-p.x,m=g.y-p.y,f=Math.hypot(_,m);if(f<La)continue;const y=p.radius+g.radius,v=Math.abs(p.radius-g.radius);if(f>y+La||f<v-La)continue;if(y-f<=Ia||f-v<=Ia){const E=g.radius<=p.radius||y-f<=Ia?1:-1,C=p.x+E*(p.radius/f)*_,U=p.y+E*(p.radius/f)*m,H=s(C,U);r[h].push({angle:Math.atan2(U-p.y,C-p.x),node:H}),r[d].push({angle:Math.atan2(U-g.y,C-g.x),node:H});continue}const x=(f*f+p.radius*p.radius-g.radius*g.radius)/(2*f),T=Math.sqrt(Math.max(0,p.radius*p.radius-x*x)),M=p.x+x/f*_,R=p.y+x/f*m,P=-m/f*T,S=_/f*T;for(const E of[1,-1]){const C=M+E*P,U=R+E*S,H=s(C,U);r[h].push({angle:Math.atan2(U-p.y,C-p.x),node:H}),r[d].push({angle:Math.atan2(U-g.y,C-g.x),node:H})}}const o=[],a=[];for(let h=0;h<t.length;h+=1){const d=t[h],p=[...r[h]].sort((m,f)=>m.angle-f.angle),g=[];for(const m of p){const f=g[g.length-1];f!==void 0&&(f.node===m.node||Math.abs(f.angle-m.angle)<=Da)||g.push(m)}if(g.length===0){const m=d.x+d.radius,f=d.y,y=e(m-ts,f),v=e(m+ts,f);if(y===v)continue;const x=ih(d,0,2*Math.PI);a.push({points:y?x:[...x].reverse(),ccw:y});continue}const _=(m,f,y,v)=>{const x=ih(d,y,v),T=x[0],M=x[1],R=x.length-1,P=x[R],S=x[R-1];let E=Math.atan2(M.y-T.y,M.x-T.x);M.x===T.x&&M.y===T.y&&(E=y+(v>0?Math.PI/2:-Math.PI/2));let C=Math.atan2(P.y-S.y,P.x-S.x);P.x===S.x&&P.y===S.y&&(C=y+v+(v>0?Math.PI/2:-Math.PI/2)),o.push({circle:h,startNode:m,endNode:f,points:x,leaveAngle:E,arriveAngle:C})};for(let m=0;m<g.length;m+=1){const f=g[m],y=g[(m+1)%g.length];let v=y.angle-f.angle;m===g.length-1&&(v+=2*Math.PI);const x=f.angle+v/2,T=Math.cos(x),M=Math.sin(x),R=d.x+d.radius*T,P=d.y+d.radius*M,S=e(R-ts*T,P-ts*M),E=e(R+ts*T,P+ts*M);S!==E&&(S?_(f.node,y.node,f.angle,v):_(y.node,f.node,f.angle+v,-v))}}const c=o.map(h=>({arc:h,used:!1})),l=new Map;for(const h of c){const d=l.get(h.arc.startNode);d!==void 0?d.push(h):l.set(h.arc.startNode,[h])}const u=[];for(const h of c){if(h.used)continue;const d=[],p=h.arc.startNode;let g=h,_=0;for(;;){g.used=!0;for(const T of g.arc.points)d.push(T);if(g.arc.endNode===p)break;const f=(l.get(g.arc.endNode)??[]).filter(T=>!T.used);if(f.length===0)return null;const y=g.arc.arriveAngle+Math.PI;let v=null,x=1/0;for(const T of f){const M=Ub(y,T.arc.leaveAngle),R=v!==null&&T.arc.circle===g.arc.circle&&Math.abs(M-x)<=Da;(v===null||M<x-Da||R)&&(v=T,x=M)}if(g=v,_+=1,_>c.length)return null}const m=Ob(d);u.push({points:m,ccw:Ad(m)>0})}for(const h of a)u.push(h);return u}function mn(n,e){const t=[],i=[],s=[];let r=n;for(const o of e){const a=zt(o.contour,!0),c=(o.holes??[]).map(h=>zt(h,!1)),l=r,u=r+o.thickness;r=u;for(const h of[a,...c])ar(t,i,s,h,l,u);Ei(t,i,s,a,c,u,1),Ei(t,i,s,a,c,l,-1)}return{positions:Float32Array.from(t),normals:Float32Array.from(i),indices:Uint32Array.from(s),vertexCount:t.length/3,triangleCount:s.length/3}}function Rd(n,e){const t=[],i=[],s=[],r=[n];for(const u of e)r.push(r[r.length-1]+u.thickness);const o=[];for(const u of["outer","inner"]){const h=u==="inner";let d=null,p=n,g=n;for(let _=0;_<e.length;_+=1){const m=e[_][u];if(h&&m<=0){d=null;continue}d!==null&&m===d||(d!==null&&o.push({radius:d,zBottom:p,zTop:g,hole:h}),d=m,p=r[_]),g=r[_+1]}d!==null&&o.push({radius:d,zBottom:p,zTop:g,hole:h})}for(const u of o)ar(t,i,s,zt(ct(u.radius),!u.hole),u.zBottom,u.zTop);const a=(u,h,d,p)=>{if(u<=0||u<=h)return;const g=zt(ct(u),!0),_=h>0?[zt(ct(h),!1)]:[];Ei(t,i,s,g,_,d,p)},c=e[0];a(c.outer,c.inner,r[0],-1);const l=e[e.length-1];a(l.outer,l.inner,r[r.length-1],1);for(let u=0;u+1<e.length;u+=1){const h=e[u],d=e[u+1],p=r[u+1],g=Array.from(new Set([h.inner,h.outer,d.inner,d.outer])).sort((_,m)=>_-m);for(let _=0;_+1<g.length;_+=1){const m=g[_],f=g[_+1];if(f<=m)continue;const y=(m+f)/2,v=y>=h.inner&&y<=h.outer,x=y>=d.inner&&y<=d.outer;v!==x&&a(f,m,p,x?-1:1)}}return{positions:Float32Array.from(t),normals:Float32Array.from(i),indices:Uint32Array.from(s),vertexCount:t.length/3,triangleCount:s.length/3}}function Di(n,e,t,i=0){const s=[];for(let r=0;r<n;r+=1){const o=2*r*Math.PI/n+i;s.push({x:e*Math.cos(o),y:e*Math.sin(o),radius:t})}return s}const At=1e-9;function Cd(n,e){return Math.abs(n.x-e.x)<=At&&Math.abs(n.y-e.y)<=At&&Math.abs(n.radius-e.radius)<=At}function Bb(n,e){if(Cd(n,e))return"same";const t=Math.hypot(n.x-e.x,n.y-e.y);return t>n.radius+e.radius+At?"none":t+n.radius<=e.radius-At?"bContainsA":t+e.radius<=n.radius-At?"aContainsB":"partial"}function Pd(n){if(n.outer<=0)return!1;for(const e of n.holes)if(e.radius<=0||Math.hypot(e.x,e.y)+e.radius>n.outer-At)return!1;for(let e=0;e<n.holes.length;e+=1)for(let t=e+1;t<n.holes.length;t+=1){const i=n.holes[e],s=n.holes[t];if(Math.hypot(i.x-s.x,i.y-s.y)<=i.radius+s.radius+At)return!1}return!0}function go(n,e,t){if(Math.hypot(n.x,n.y)+n.radius>e-At)return null;const i=[];for(const s of t){const r=Bb(n,s);if(r==="partial")return null;if(r==="same"||r==="bContainsA")return{contained:[],empty:!0};r==="aContainsB"&&i.push(s)}return{contained:i,empty:!1}}function kb(n){for(const e of n)if(!Pd(e))return!1;for(let e=0;e+1<n.length;e+=1){const t=n[e],i=n[e+1];if(Math.abs(t.outer-i.outer)>At){const s=Math.min(t.outer,i.outer),r=Math.max(t.outer,i.outer);for(const o of[...t.holes,...i.holes]){const a=Math.hypot(o.x,o.y);if(a+o.radius>s+At&&a-o.radius<r-At)return!1}}for(const s of i.holes)if(go(s,t.outer,t.holes)===null)return!1;for(const s of t.holes)if(go(s,i.outer,i.holes)===null)return!1}return!0}function _o(n,e){let t=!1;for(let i=0,s=e.length-1;i<e.length;s=i,i+=1){const r=e[i],o=e[s];r.y>n.y!=o.y>n.y&&n.x<(o.x-r.x)*(n.y-r.y)/(o.y-r.y)+r.x&&(t=!t)}return t}function pr(n,e){const t=e.filter(l=>l.thickness>1e-12);if(t.length===0)return null;if(!kb(t))return zb(n,t);for(const l of t)if(!Pd(l))return null;const i=[],s=[],r=[],o=[n];for(const l of t)o.push(o[o.length-1]+l.thickness);{let l=null,u=n,h=n;const d=()=>{l!==null&&ar(i,s,r,zt(ct(l),!0),u,h)};for(let p=0;p<t.length;p+=1){const g=t[p].outer;l!==null&&Math.abs(g-l)<=At||(d(),l=g,u=o[p]),h=o[p+1]}d()}{const l=h=>{ar(i,s,r,zt(Yt(ct(h.hole.radius),h.hole.x,h.hole.y),!1),h.zStart,h.zEnd)};let u=[];for(let h=0;h<t.length;h+=1){const d=t[h],p=[];for(const g of d.holes){const _=u.find(m=>Cd(m.hole,g));_?(_.zEnd=o[h+1],p.push(_)):p.push({hole:g,zStart:o[h],zEnd:o[h+1]})}for(const g of u)p.includes(g)||l(g);u=p}for(const h of u)l(h)}const a=(l,u,h)=>{const d=zt(ct(l.outer),!0),p=l.holes.map(g=>zt(Yt(ct(g.radius),g.x,g.y),!1));Ei(i,s,r,d,p,u,h)};a(t[0],o[0],-1),a(t[t.length-1],o[o.length-1],1);const c=(l,u,h,d)=>{const p=zt(Yt(ct(l.radius),l.x,l.y),!0),g=u.map(_=>zt(Yt(ct(_.radius),_.x,_.y),!1));Ei(i,s,r,p,g,h,d)};for(let l=0;l+1<t.length;l+=1){const u=t[l],h=t[l+1],d=o[l+1];if(Math.abs(u.outer-h.outer)>At){const p=Math.min(u.outer,h.outer),g=Math.max(u.outer,h.outer);for(const m of[...u.holes,...h.holes]){const f=Math.hypot(m.x,m.y);if(f+m.radius>p+At&&f-m.radius<g-At)return null}const _=u.outer>h.outer?1:-1;Ei(i,s,r,zt(ct(g),!0),[zt(ct(p),!1)],d,_)}for(const p of h.holes){const g=go(p,u.outer,u.holes);if(g===null)return null;g.empty||c(p,g.contained,d,1)}for(const p of u.holes){const g=go(p,h.outer,h.holes);if(g===null)return null;g.empty||c(p,g.contained,d,-1)}}return{positions:Float32Array.from(i),normals:Float32Array.from(s),indices:Uint32Array.from(r),vertexCount:i.length/3,triangleCount:r.length/3}}function zb(n,e){for(const d of e){if(d.outer<=0)return null;for(const p of d.holes)if(p.radius<=0)return null}const t=[],i=(d,p,g)=>{t.some(m=>Math.abs(m.x-d)<=At&&Math.abs(m.y-p)<=At&&Math.abs(m.radius-g)<=At)||t.push({x:d,y:p,radius:g})};for(const d of e){i(0,0,d.outer);for(const p of d.holes)i(p.x,p.y,p.radius)}const s=e.map(d=>(p,g)=>{if(Math.hypot(p,g)>d.outer)return!1;for(const _ of d.holes)if(Math.hypot(p-_.x,g-_.y)<=_.radius)return!1;return!0}),r=[];for(const d of s){const p=Na(t,d);if(p===null)return null;r.push(p)}const o=[n];for(const d of e)o.push(o[o.length-1]+d.thickness);const a=[],c=[],l=[];let u=!1;const h=(d,p,g)=>{const _=d.filter(f=>f.ccw),m=d.filter(f=>!f.ccw);for(const f of _){const y=zt(f.points,!0),v=m.filter(x=>Hb(x.points,f.points)).map(x=>zt(x.points,!1));Ei(a,c,l,y,v,p,g),u=!0}};for(let d=0;d<e.length;d+=1)for(const p of r[d])ar(a,c,l,zt(p.points,p.ccw),o[d],o[d+1]),u=!0;h(r[0],o[0],-1),h(r[r.length-1],o[o.length-1],1);for(let d=1;d<e.length;d+=1){const p=s[d-1],g=s[d],_=o[d],m=Na(t,(y,v)=>p(y,v)&&!g(y,v));if(m===null)return null;h(m,_,1);const f=Na(t,(y,v)=>g(y,v)&&!p(y,v));if(f===null)return null;h(f,_,-1)}return u?{positions:Float32Array.from(a),normals:Float32Array.from(c),indices:Uint32Array.from(l),vertexCount:a.length/3,triangleCount:l.length/3}:null}function Hb(n,e){const t=[0,Math.floor(n.length/3),Math.floor(2*n.length/3)];let i=0;for(const s of t)_o(n[s],e)&&(i+=1);return i*2>t.length}function Ft(n){let e=0,t=0;for(const c of n)e+=c.vertexCount,t+=c.indices.length;const i=new Float32Array(e*3),s=new Float32Array(e*3),r=new Uint32Array(t);let o=0,a=0;for(const c of n){i.set(c.positions,o*3),s.set(c.normals,o*3);for(let l=0;l<c.indices.length;l+=1)r[a+l]=c.indices[l]+o;o+=c.vertexCount,a+=c.indices.length}return{positions:i,normals:s,indices:r,vertexCount:e,triangleCount:t/3}}function Gb(n){const{positions:e}=n;let t=1/0,i=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0;for(let c=0;c<e.length;c+=3){const l=e[c],u=e[c+1],h=e[c+2];l<t&&(t=l),u<i&&(i=u),h<s&&(s=h),l>r&&(r=l),u>o&&(o=u),h>a&&(a=h)}return{min:[t,i,s],max:[r,o,a]}}function zt(n,e){const t=[];for(const i of n){const s=t[t.length-1];s!==void 0&&s.x===i.x&&s.y===i.y||t.push({x:i.x,y:i.y})}for(;t.length>1;){const i=t[0],s=t[t.length-1];if(i.x===s.x&&i.y===s.y)t.pop();else break}return Fb(t,e)}function ar(n,e,t,i,s,r){const o=i.length;if(o<3)return;const a=n.length/3,c=[],l=[],u=[];for(let h=0;h<o;h+=1){const d=i[h],p=i[(h+1)%o],g=p.x-d.x,_=p.y-d.y,m=Math.hypot(g,_);u.push(m),m>0?(c.push(_/m),l.push(-g/m)):(c.push(0),l.push(0))}for(let h=0;h<o;h+=1){const d=(h-1+o)%o,p=u[d],g=u[h];let _=c[d]*p+c[h]*g,m=l[d]*p+l[h]*g;const f=Math.hypot(_,m);f>0?(_/=f,m/=f):(_=c[h],m=l[h]);const y=i[h];n.push(y.x,y.y,s,y.x,y.y,r),e.push(_,m,0,_,m,0)}for(let h=0;h<o;h+=1){const d=(h+1)%o,p=a+h*2,g=a+h*2+1,_=a+d*2,m=a+d*2+1;t.push(p,_,m,p,m,g)}}function Ei(n,e,t,i,s,r,o){if(i.length<3)return;const a=i.map(d=>new Be(d.x,d.y)),c=s.map(d=>d.map(p=>new Be(p.x,p.y))),l=oc.triangulateShape(a,c),u=n.length/3,h=[];for(const d of a)h.push(d);for(const d of c)for(const p of d)h.push(p);for(const d of h)n.push(d.x,d.y,r),e.push(0,0,o);for(const d of l){let p=d[0],g=d[1],_=d[2];const m=h[p],f=h[g],y=h[_];if(((f.x-m.x)*(y.y-m.y)-(f.y-m.y)*(y.x-m.x))*o<0){const x=g;g=_,_=x}t.push(u+p,u+g,u+_)}}function ue(n,e,t){const i=n[e];if(i==null)return t;const s=typeof i=="number"?i:Number(i);return Number.isFinite(s)?s:t}function be(n,e){const t=n[e];if(t==null)return null;const i=typeof t=="number"?t:Number(t);return!Number.isFinite(i)||i===0?null:i}function gn(n){return Math.max(0,ue(n,"print_clearance",0))}function Cs(n){return n==null?!1:typeof n=="boolean"?n:typeof n=="number"?n!==0:n.length>0}function Ut(n){const e=Math.max(1,Math.trunc(ue(n,"num_plates",1))),t=ue(n,"plate_thickness",5),i=ue(n,"spacer_ring",1),s=e*t+(e-1)*i,r=i;return{numPlates:e,plateThickness:t,spacerRing:i,totalStackHeight:s,endGap:r,inputZ0:-s/2-r,outputZ0:s/2+r}}function Ld(n,e){return e*(n.plateThickness+n.spacerRing)-n.totalStackHeight/2}function Id(n,e){return n*(2*Math.PI/e)}function Vb(n){const e=be(n,"offset_drive_high01")??5,t=be(n,"offset_drive_high02")??4,i=be(n,"fpmi_thickness")??5,{inputZ0:s,outputZ0:r}=Ut(n);return{zEnd:r+e+t,zStart:s-e-t-i}}function Dd(n){const e=ue(n,"plate_thickness",5),t=be(n,"input_hight_bearing")??Math.max(6,e),i=Math.max(5,e),s=2,r=Ut(n).inputZ0-t,o=r-i;return{zBearing:r,tBearing:t,zAdapter:o,tAdapter:i,tSeal:s}}function fr(n){const e=ue(n,"Rd",20),t=ue(n,"p",5),i=ue(n,"plate_thickness",5),s=ue(n,"Rm",2.5)+ue(n,"e",2)+3,r=e+t+2,o=be(n,"radius_two")??e+t-1,a=be(n,"flange_high01")??Math.max(5,i),c=be(n,"flange_high02")??Math.max(5,i),l=be(n,"radius_one")??(be(n,"sleeve_outer")??s)+1;return{bottomOuterRadius:r,topOuterRadius:o,bottomHeight:a,topHeight:c,boreRadius:l,thickness:a+c}}function fc(n){const e=be(n,"wide_hight")??5;return Ut(n).outputZ0+fr(n).bottomHeight+e}function Wb(n){const e=ue(n,"Rd",20),t=ue(n,"p",5),i=ue(n,"Rm",2.5),s=ue(n,"plate_thickness",5),r=be(n,"flange_high01")??Math.max(5,s),o=be(n,"flange_high02")??Math.max(5,s),a=i+ue(n,"e",2)+3,c=be(n,"radius_one")??Math.max((be(n,"sleeve_outer")??a)+2,i+10+1);return{innerOuterRadius:e+t+2,outerOuterRadius:be(n,"radius_two")??e+t-1,innerHeight:r,outerHeight:o,boreRadius:c,pinCount:Math.max(0,Math.trunc(ue(n,"n",6))),pinBc:e,pinRadius:be(n,"output_pins")??t,zStart:Ut(n).inputZ0-r-o,thickness:r+o}}function mc(n){const e=ue(n,"Rd",20),t=ue(n,"p",5),i=ue(n,"outer_housing_radius",54),s=Math.max(i*.62,e+t+3),r=Math.max(6,i-s),o=Math.max(1,r*.1),a=(r-o)/2,c=s+a+o,l=(c+i)/2,u=Math.min(2.5,Math.max(1.5,(i-c)*.28)),h=Math.trunc(be(n,"hole_count")??6),d=be(n,"bolt_circle")??l,p=be(n,"hole_radius")??u+.1;return{count:h,boltBc:d,holeRadius:p,screwRadius:p-.1}}function Fo(n,e,t){if(n<=e||t<=1e-6)return null;const i=n-e,s=(n+e)/2,r=Math.min(.53*i,.55*t);if(r<=1e-6)return null;const o=r/2,a=.52*r,c=.55*o,l=Math.floor(2*Math.PI*s/(1.8*r)),u=Math.max(3,Math.min(64,l));return u*1.8*r>2*Math.PI*s+1e-9?null:{outerRadius:n,innerRadius:e,width:t,pitchRadius:s,ballRadius:o,grooveRadius:a,outerShoulder:s+c,innerShoulder:s-c,ballCount:u}}function gc(n){const e=ue(n,"Rm",2.5),t=ue(n,"e",2),i=be(n,"sleeve_outer")??e+t+3,s=be(n,"sleeve_inner")??e+3,r=be(n,"sleeve_hight")??5;return Fo(i,s,r)}function _c(n,e){const t=Ut(n),i=ue(n,"e",2),s=[];for(let r=0;r<t.numPlates;r+=1){const o=Id(r,t.numPlates),a=Ld(t,r)+(t.plateThickness-e)/2;s.push({cx:i*Math.cos(o),cy:i*Math.sin(o),zStart:a,zMid:a+e/2,phase:o})}return s}function $b(n,e,t){const i=No,s=2*Math.PI/i,r=[],o=[],a=[];for(const c of n){if(c.length<2)continue;const l=r.length/3;for(const u of c)for(let h=0;h<i;h+=1){const d=h*s,p=Math.cos(d),g=Math.sin(d);r.push(e+u.r*p,t+u.r*g,u.z),o.push(u.nr*p,u.nr*g,u.nz)}for(let u=0;u+1<c.length;u+=1)for(let h=0;h<i;h+=1){const d=(h+1)%i,p=l+u*i+h,g=l+u*i+d,_=l+(u+1)*i+h,m=l+(u+1)*i+d;a.push(p,_,m,p,m,g)}}return{positions:Float32Array.from(r),normals:Float32Array.from(o),indices:Uint32Array.from(a),vertexCount:r.length/3,triangleCount:a.length/3}}const sh=24;function Xb(n){const e=Math.min(1,(n.outerShoulder-n.pitchRadius)/n.grooveRadius),t=Math.acos(e);return{phiMax:t,axialHalf:n.grooveRadius*Math.sin(t)}}function Yb(n,e,t){const{pitchRadius:i,grooveRadius:s,outerShoulder:r,innerShoulder:o}=n,a=e+n.width/2,{phiMax:c,axialHalf:l}=Xb(n),u=[];for(let p=0;p<=sh;p+=1){const g=-c+2*c*p/sh,_=Math.cos(g),m=Math.sin(g);t?u.push({r:i+s*_,z:a+s*m,nr:-_,nz:-m}):u.push({r:i-s*_,z:a+s*m,nr:_,nz:-m})}if(t){const p=r,g=n.outerRadius;return[[{r:p,z:e+n.width,nr:0,nz:1},{r:g,z:e+n.width,nr:0,nz:1}],[{r:g,z:e+n.width,nr:1,nz:0},{r:g,z:e,nr:1,nz:0}],[{r:g,z:e,nr:0,nz:-1},{r:p,z:e,nr:0,nz:-1}],[{r:p,z:e,nr:-1,nz:0},{r:p,z:a-l,nr:-1,nz:0}],u,[{r:p,z:a+l,nr:-1,nz:0},{r:p,z:e+n.width,nr:-1,nz:0}]]}const h=o,d=n.innerRadius;return[[{r:d,z:e,nr:-1,nz:0},{r:d,z:e+n.width,nr:-1,nz:0}],[{r:d,z:e+n.width,nr:0,nz:1},{r:h,z:e+n.width,nr:0,nz:1}],[{r:h,z:e+n.width,nr:1,nz:0},{r:h,z:a+l,nr:1,nz:0}],u.slice().reverse(),[{r:h,z:a-l,nr:1,nz:0},{r:h,z:e,nr:1,nz:0}],[{r:h,z:e,nr:0,nz:-1},{r:d,z:e,nr:0,nz:-1}]]}function Ni(n,e,t,i=0,s=0){return $b(Yb(n,e,t),i,s)}function Kb(n){const e=gc(n);if(e===null)return null;const t=_c(n,e.width).map(i=>Ni(e,i.zStart,!0,i.cx,i.cy));return Ft(t)}function jb(n){const e=gc(n);if(e===null)return null;const t=_c(n,e.width).map(i=>Ni(e,i.zStart,!1,i.cx,i.cy));return Ft(t)}const Mn=96,Ks=48;function qb(){const n=Mn/(2*Math.PI)*Math.sin(2*Math.PI/Mn);let e=0,t=0,i=1;for(let s=1;s<=Ks;s+=1){const r=s*Math.PI/Ks,o=Math.sin(r),a=Math.cos(r);e+=(i-a)*(t*t+t*o+o*o),t=o,i=a}return n*(e*Math.PI)/3}const Zb=Math.cbrt(4*Math.PI/(3*qb()));function Jb(n,e,t,i){const s=n*Zb,r=[],o=[],a=[],c=2*Math.PI/Mn,l=p=>{const g=Math.sin(p),_=Math.cos(p),m=r.length/3;for(let f=0;f<Mn;f+=1){const y=f*c,v=Math.cos(y),x=Math.sin(y);r.push(e+s*g*v,t+s*g*x,i+s*_),o.push(g*v,g*x,_)}return m},u=r.length/3;r.push(e,t,i+s),o.push(0,0,1);let h=l(Math.PI/Ks);for(let p=0;p<Mn;p+=1){const g=(p+1)%Mn;a.push(u,h+p,h+g)}for(let p=1;p+1<Ks;p+=1){const g=l((p+1)*Math.PI/Ks);for(let _=0;_<Mn;_+=1){const m=(_+1)%Mn,f=h+_,y=h+m,v=g+_,x=g+m;a.push(f,v,x,f,x,y)}h=g}const d=r.length/3;r.push(e,t,i-s),o.push(0,0,-1);for(let p=0;p<Mn;p+=1){const g=(p+1)%Mn;a.push(h+p,d,h+g)}return{positions:Float32Array.from(r),normals:Float32Array.from(o),indices:Uint32Array.from(a),vertexCount:r.length/3,triangleCount:a.length/3}}function Uo(n,e,t=0,i=0,s=0){const r=e+n.width/2,o=[];for(let a=0;a<n.ballCount;a+=1){const c=t+2*Math.PI*a/n.ballCount;o.push(Jb(n.ballRadius,i+n.pitchRadius*Math.cos(c),s+n.pitchRadius*Math.sin(c),r))}return Ft(o)}function Qb(n){const e=gc(n);if(e===null)return null;const t=_c(n,e.width).map(i=>Uo(e,i.zStart,i.phase,i.cx,i.cy));return Ft(t)}function Oo(n){const e=ue(n,"Rm",2.5),t=be(n,"radius_one")??e+10,i=be(n,"input_inner_bearing")??e,{zBearing:s,tBearing:r}=Dd(n),o=Fo(t,i,r);return o===null?null:{dims:o,zStart:s}}function Bo(n){const e=ue(n,"Rm",2.5),t=fr(n).boreRadius,i=be(n,"input_inner_bearing")??e,{tBearing:s}=Dd(n),r=Fo(t,i,s);return r===null?null:{dims:r,zStart:Ut(n).outputZ0}}function ev(n){const e=Oo(n);return e===null?null:Ni(e.dims,e.zStart,!0)}function tv(n){const e=Oo(n);return e===null?null:Uo(e.dims,e.zStart)}function nv(n){const e=Oo(n);return e===null?null:Ni(e.dims,e.zStart,!1)}function iv(n){const e=Bo(n);return e===null?null:Ni(e.dims,e.zStart,!0)}function sv(n){const e=Bo(n);return e===null?null:Uo(e.dims,e.zStart)}function rv(n){const e=Bo(n);return e===null?null:Ni(e.dims,e.zStart,!1)}function xo(n,e){const t=ue(n,"Rd",20),i=ue(n,"p",5),s=be(n,"wide_or")??30,r=be(n,"wide_hight")??5,o=Math.min(be(n,"radius_two")??t+i-1,s-1),a=Fo(s,o,r);if(a===null)return null;const c=Ut(n).outputZ0+fr(n).bottomHeight;return{dims:a,zStart:e?c:-(c+a.width)}}function ko(n,e,t){const i=xo(n,e);return i===null?null:Ni(i.dims,i.zStart,t)}function Nd(n,e){const t=xo(n,e);return t===null?null:Uo(t.dims,t.zStart)}function ov(n){return ko(n,!0,!0)}function av(n){return Nd(n,!0)}function lv(n){return ko(n,!0,!1)}function cv(n){return ko(n,!1,!0)}function uv(n){return Nd(n,!1)}function hv(n){return ko(n,!1,!1)}function Fd(n,e,t){if(n<=e||t<=1e-6)return null;const i=Math.min(Math.max(.08*n,.4),.8),s=Math.min(Math.max(.1*e,.3),.8),r=n-i,o=e+s;if(r<=o)return null;const a=(r-o)/2*.98;if(a<=1e-6)return null;const c=(r+o)/2,l=Math.min(Math.max(.08*t,.25),.6),u=t-2*l;if(u<=1e-6)return null;const h=Math.floor(2*Math.PI*c/(1.4*2*a)),d=Math.max(6,Math.min(64,h));return d*1.4*2*a>2*Math.PI*c+1e-9?null:{outerRadius:n,innerRadius:e,width:t,pitchRadius:c,needleRadius:a,needleLength:u,needleCount:d,cupInnerRadius:r,innerRaceOuterRadius:o}}function Ud(n){const e=n.cupInnerRadius+n.innerRaceOuterRadius;return e>1e-9?n.cupInnerRadius/e:0}function Ps(n,e,t,i=0,s=0){const r=t?n.outerRadius:n.innerRaceOuterRadius,o=t?n.cupInnerRadius:n.innerRadius;return mn(e,[{contour:Yt(ct(r),i,s),holes:[Yt(ct(o),i,s)],thickness:n.width}])}function zo(n,e,t=0,i=0,s=0){const o=e+n.width/2-n.needleLength/2,a=[];for(let c=0;c<n.needleCount;c+=1){const l=t+2*Math.PI*c/n.needleCount,u=i+n.pitchRadius*Math.cos(l),h=s+n.pitchRadius*Math.sin(l);a.push(mn(o,[{contour:Yt(ct(n.needleRadius),u,h),thickness:n.needleLength}]))}return Ft(a)}const dv=0,rh=2;function xc(n){const e=n.totalStackHeight/2,t=n.plateThickness,i=n.spacerRing,s=Math.max(.1,i-.2),r=[{kind:"spacer",zStart:-e-s,zEnd:-e}];for(let o=0;o<n.numPlates;o+=1){const a=o*(t+i)-e;r.push({kind:"bearing",zStart:a,zEnd:a+t}),o<n.numPlates-1&&r.push({kind:"spacer",zStart:a+t,zEnd:a+t+i})}return r.push({kind:"spacer",zStart:e,zEnd:e+s}),r}function Od(n,e){const t={spacers:null,bearings:null},i=Math.trunc(e.count);if(i<=0||e.pinRadius<=0)return t;const s=e.pinRadius+dv+gn(n);let r=s+rh;e.spacerOuterRadius&&(r=e.spacerOuterRadius),r<=s&&(r=s+rh);const o=Math.max(e.bearingRadius,s),a=e.includeBearings!==!1;if(a&&o<=s)return t;const c=xc(Ut(n)),l=[],u=[];for(let h=0;h<i;h+=1){const d=2*h*Math.PI/i,p=e.pitchRadius*Math.cos(d),g=e.pitchRadius*Math.sin(d);for(const _ of c){if(_.kind==="bearing"&&!a)continue;let m=_.zEnd-_.zStart;if(_.kind==="bearing"&&e.bearingHeight!==null&&(m=Math.min(e.bearingHeight,m)),m<=1e-6)continue;const f=_.kind==="bearing"?o:r,y=mn(_.zStart,[{contour:Yt(ct(f),p,g),holes:[Yt(ct(s),p,g)],thickness:m}]);(_.kind==="bearing"?u:l).push(y)}}return{spacers:l.length>0?Ft(l):null,bearings:u.length>0?Ft(u):null}}function pv(n){const e=ue(n,"d",10)/2;return Od(n,{count:ue(n,"N",10),pitchRadius:ue(n,"D",80)/2,bearingRadius:e,pinRadius:be(n,"housing_pins")??e,bearingHeight:be(n,"outerring_bearing_height"),spacerOuterRadius:e-.5,includeBearings:!1})}function fv(n){if(!Cs(n.show_output_pins))return{spacers:null,bearings:null};const e=ue(n,"p",5);return Od(n,{count:ue(n,"n",6),pitchRadius:ue(n,"Rd",20),bearingRadius:e,pinRadius:be(n,"output_pins")??e,bearingHeight:be(n,"powerout_bearing_height"),spacerOuterRadius:null,includeBearings:!1})}function mv(n){return pv(n).spacers}function Ls(n){const e=Ut(n),t=ue(n,"d",10)/2,i=be(n,"housing_pins")??t,s=Math.max(t,i),r=be(n,"outerring_bearing_height");let o=e.plateThickness;r&&(o=Math.min(r,o));const a=Fd(s,i,o);if(a===null)return null;const c=Math.trunc(ue(n,"N",10)),l=ue(n,"D",80)/2;if(c<=0||l<=0)return null;const u=[];for(let h=0;h<c;h+=1){const d=2*h*Math.PI/c,p=l*Math.cos(d),g=l*Math.sin(d);for(const _ of xc(e))_.kind==="bearing"&&(Math.min(a.width,_.zEnd-_.zStart)<=1e-6||u.push({pinIndex:h,cx:p,cy:g,zStart:_.zStart}))}return u.length>0?{dims:a,placements:u,pinCount:c,pitchRadius:l,rollerRadius:t}:null}function gv(n){const e=Ls(n);return e===null?null:Ft(e.placements.map(t=>Ps(e.dims,t.zStart,!0,t.cx,t.cy)))}function _v(n){const e=Ls(n);return e===null?null:Ft(e.placements.map(t=>zo(e.dims,t.zStart,0,t.cx,t.cy)))}function xv(n){const e=Ls(n);return e===null?null:e.placements.map(t=>Ps(e.dims,t.zStart,!0))}function yv(n){const e=Ls(n);return e===null?null:e.placements.map(t=>zo(e.dims,t.zStart,0))}function bv(n){const e=Ls(n);return e===null?null:Ft(e.placements.map(t=>Ps(e.dims,t.zStart,!1,t.cx,t.cy)))}function vv(n){return fv(n).spacers}function Is(n){if(!Cs(n.show_output_pins))return null;const e=ue(n,"p",5),t=be(n,"output_pins")??e,i=Math.max(e,t),s=Ut(n),r=be(n,"powerout_bearing_height");let o=s.plateThickness;r&&(o=Math.min(r,o));const a=Fd(i,t,o);if(a===null)return null;const c=Math.trunc(ue(n,"n",6)),l=ue(n,"Rd",20);if(c<=0||l<=0)return null;const u=[];for(let h=0;h<c;h+=1){const d=2*h*Math.PI/c,p=l*Math.cos(d),g=l*Math.sin(d);for(const _ of xc(s))_.kind==="bearing"&&(Math.min(a.width,_.zEnd-_.zStart)<=1e-6||u.push({pinIndex:h,cx:p,cy:g,zStart:_.zStart}))}return u.length>0?{dims:a,placements:u,pinCount:c,pitchRadius:l,outerRadius:i}:null}function Mv(n){const e=Is(n);return e===null?null:Ft(e.placements.map(t=>Ps(e.dims,t.zStart,!0,t.cx,t.cy)))}function Ev(n){const e=Is(n);return e===null?null:Ft(e.placements.map(t=>zo(e.dims,t.zStart,0,t.cx,t.cy)))}function Sv(n){const e=Is(n);return e===null?null:Ft(e.placements.map(t=>Ps(e.dims,t.zStart,!1,t.cx,t.cy)))}function wv(n){const e=Is(n);return e===null?null:e.placements.map(t=>Ps(e.dims,t.zStart,!0))}function Tv(n){const e=Is(n);return e===null?null:e.placements.map(t=>zo(e.dims,t.zStart,0))}const Av=33,Rv=100,Cv="bearing_rollers",Bd="ring_pin_bearing_outer_ring",yc="ring_pin_bearing_balls",kd="output_pin_bearing_outer_ring",bc="output_pin_bearing_balls",zd=new Set([Bd,yc]),Hd=new Set([kd,bc]),Pv=new Set([...zd,...Hd]),ns={x:0,y:0,z:0,rotZ:0};function kl(n){const e=/^plates\[(\d+)\]$/.exec(n);return e?Number(e[1]):null}function zl(n){const e=/^([^[]+)\[(\d+)\]$/.exec(n);return!e||!Pv.has(e[1])?null:Number(e[2])}function Gd(n){const e=n.indexOf("[");return e>0?n.slice(0,e):n}function Qn(n,e){const t=n[e];return typeof t=="number"?t:Number(wt[e]??0)}function Lv(n,e,t){return n*e+(n-1)*t}const En=4096;function Iv(n){const e=Ls(n);if(e===null||e.pinCount<2)return null;const{pinCount:t,pitchRadius:i,dims:s,placements:r}=e,o=Qn(n,"e"),a=s.outerRadius,c=a*(t-1);if(!(c>1e-9)||!Number.isFinite(o))return null;const l=t*o,u=y=>(Math.hypot(i-l*Math.cos(y),l*Math.sin(y))-a)/c,h=2*Math.PI/En,d=new Float64Array(En+1);let p=u(0);for(let y=1;y<=En;y+=1){const v=u(y*h);d[y]=d[y-1]+.5*(p+v)*h,p=v}const g=d[En]/(2*Math.PI),_=new Float64Array(En+1),m=new Float64Array(En+1);for(let y=0;y<=En;y+=1)_[y]=d[y]-y*h*g,m[y]=u(y*h)-g;m[En]=m[0];const f=[];for(let y=0;y<t;y+=1){const v=2*Math.PI*y/t;f.push((t-1)*v%(2*Math.PI))}return{pinCount:t,pitchRadius:i,rollerRadius:a,cageRatio:Ud(s),placements:r,u0:f,meanSlope:g,table:_,derivative:m}}function oh(n,e){const t=2*Math.PI/En;let i=e%(2*Math.PI);i<0&&(i+=2*Math.PI);const s=i/t,r=Math.min(En-1,Math.floor(s)),o=s-r,a=o*o,c=a*o,l=2*c-3*a+1,u=c-2*a+o,h=-2*c+3*a,d=c-a,p=r+1;return l*n.table[r]+u*t*n.derivative[r]+h*n.table[p]+d*t*n.derivative[p]}function Dv(n,e,t){const i=n.u0[e]??0;return t*n.meanSlope+oh(n,i+t)-oh(n,i)}function yo(n){const e=n??wt,t=Qn(e,"num_plates"),i=Qn(e,"plate_thickness"),s=Qn(e,"spacer_ring"),r=Math.max(2,Qn(e,"N")),o=-1/(r-1),a=1/r,c=new Map,l=(g,_,m,f,y,v)=>{if(_===null)return;const{pitchRadius:x,ballRadius:T}=_.dims;c.set(g,{innerContact:x-T,outerContact:x+T,pitchRadius:x,innerSpeedMode1:m,outerSpeedMode1:f,innerSpeedMode2:y,outerSpeedMode2:v})};l("input_bearing_balls",Oo(e),1,0,1,o),l("output_bearing_balls",Bo(e),1,0,1,o),l("wide_bearing_top_balls",xo(e,!0),0,a,o,0),l("wide_bearing_bottom_balls",xo(e,!1),0,a,o,0);const u=new Map,h=Iv(e);h!==null&&(u.set(Bd,h),u.set(yc,h));const d=new Map,p=Is(e);if(p!==null&&p.outerRadius>1e-9){const{dims:g}=p,_={outputPinCount:p.pinCount,pitchRadius:p.pitchRadius,outerRadius:p.outerRadius,eccentricity:Qn(e,"e"),cageRatio:Ud(g),placements:p.placements};d.set(kd,_),d.set(bc,_)}return{framesPerRevolution:Qn(e,"fm"),eccentricity:Qn(e,"e"),pinCount:r,plateCount:t,plateThickness:i,spacerRing:s,totalStackHeight:Lv(t,i,s),explodeSpacing:Rv,bearingCages:c,ringPinBearings:u,outputPinBearings:d}}function Nv(n){const e=Gd(n);return nh(e==="housing_pins"?"housing":e)}function io(n,e,t){return e?e*n.explodeSpacing*Nv(t):0}function bo(n,e,t){const i=Gd(n);if(i===Cv)return ns;const{framesPerRevolution:s,eccentricity:r,pinCount:o}=e,a=t.modeFig===0,c=s===0?0:2*Math.PI*t.frame/s,l=kl(n);if(i===Pi&&l!==null){const p=l*(2*Math.PI/Math.max(1,e.plateCount)),g=c+p,_=l*(e.plateThickness+e.spacerRing)-e.totalStackHeight/2+io(e,t.explode,Pi);return{x:r*Math.cos(g),y:r*Math.sin(g),z:_,rotZ:a?-p/(o-1):-g/(o-1)}}const u=io(e,t.explode,i),h=a?3*Math.PI/(o-1)-Math.PI/3:-c/(o-1)+3*Math.PI/(o-1)-Math.PI/3;if(zd.has(i)){const p=a?c/o:0,g=zl(n),_=e.ringPinBearings.get(i);if(g===null)return _?{x:0,y:0,z:u,rotZ:p}:ns;const m=_?.placements[g];if(!_||!m)return ns;const f=a?(_.pinCount-1)/_.pinCount:1,y=Dv(_,m.pinIndex,f*c),v=i===yc?_.cageRatio*y:y,x=Math.cos(p),T=Math.sin(p);return{x:m.cx*x-m.cy*T,y:m.cx*T+m.cy*x,z:u,rotZ:p+v}}if(Hd.has(i)){const p=e.outputPinBearings.get(i);if(!p)return ns;const g=zl(n);if(g===null)return{x:0,y:0,z:u,rotZ:h};const _=p.placements[g];if(!_)return ns;const m=a?1:o/(o-1),f=-(p.eccentricity/p.outerRadius)*m*c,y=i===bc?p.cageRatio*f:f,v=Math.cos(h),x=Math.sin(h);return{x:_.cx*v-_.cy*x,y:_.cx*x+_.cy*v,z:u,rotZ:h+y}}if(Lb.has(i)){const p=e.bearingCages.get(i);if(!p)return ns;const g=a?p.innerSpeedMode1:p.innerSpeedMode2,_=a?p.outerSpeedMode1:p.outerSpeedMode2,m=c*(g*p.innerContact+_*p.outerContact)/(2*p.pitchRadius);return{x:0,y:0,z:u,rotZ:m}}if(i==="shaft")return{x:0,y:0,z:u,rotZ:c};if(Pb.has(i))return{x:0,y:0,z:u,rotZ:c};const d=a?c/o:0;return wb.includes(i)?{x:0,y:0,z:io(e,t.explode,"housing"),rotZ:d}:Ab.has(i)||Rb.has(i)?{x:0,y:0,z:u,rotZ:d}:i==="out_pins"?{x:0,y:0,z:u,rotZ:h}:Tb.has(i)?{x:0,y:0,z:u,rotZ:h}:Cb.has(i)?{x:0,y:0,z:u,rotZ:a?0:h}:{x:0,y:0,z:u,rotZ:0}}class Fv{geometry;onFrameApplied;intervalMs;timer=null;state={modeFig:0,frame:0,explode:0,running:!1};constructor(e=yo(),t={}){this.geometry=e,this.onFrameApplied=t.onFrameApplied,this.intervalMs=t.intervalMs??Av}get currentGeometry(){return this.geometry}setGeometry(e){this.geometry=e}setModeFig(e){this.state.modeFig=Math.trunc(e)%2,this.applyTo(null)}setFrame(e){this.state.frame=e,this.applyTo(null)}setExplode(e){this.state.explode=e,this.applyTo(null)}play(){this.state.running=!0,this.timer===null&&(this.timer=setInterval(()=>{this.state.frame+=1,this.applyTo(this.targets)},this.intervalMs))}pause(){this.state.running=!1,this.stopTimer()}stop(){this.state.running=!1,this.stopTimer(),this.state.frame=0,this.applyTo(this.targets)}step(e){this.state.frame+=e,this.applyTo(this.targets)}stopTimer(){this.timer!==null&&(clearInterval(this.timer),this.timer=null)}targets=null;bind(e){this.targets=e,this.applyTo(e)}applyTo(e){const t=e??this.targets;if(t){const{modeFig:i,frame:s,explode:r}=this.state;for(const[o,a]of t){const c=bo(o,this.geometry,{modeFig:i,frame:s,explode:r});a.position.set(c.x,c.y,c.z),a.rotation.z=c.rotZ}}this.onFrameApplied?.()}dispose(){this.stopTimer(),this.targets=null}}const Vd=.2,Wd=2.5,Uv=Ed.brightness??1,Hl=0,$d=1,Ov=.3,Bv=new Set(["housing","housing_with_pins","housing_lobed","housing_pins"]),kv=.45,zv=3900150,Hv=.5,Gl=16752640,Vl=.75,Gv=30;function Xd(n,e=kv){if(!n.startsWith("#"))return n;const t=n.slice(1);return`#${[0,2,4].map(r=>parseInt(t.slice(r,r+2),16)).map(r=>Math.max(0,Math.min(255,Math.round(r*e)))).map(r=>r.toString(16).padStart(2,"0").toUpperCase()).join("")}`}function Mt(n){const e=n.indexOf("[");return e>0?n.slice(0,e):n}class Vv{scene;assembly=null;edgeGroup=new bi;edgeGroupBuilt=!1;edgeObjects=new Map;mainActorsVisible=!0;selectedKey=null;hoveredKey=null;state={brightness:Uv,explode:Ed.explode??0,showEdges:!1,xray:!1,pinFig:0,partVisible:{},moduleVisible:Object.fromEntries(Ms.map(e=>[e.key,!0])),isolateKey:null};kinematics;constructor(e){this.scene=e,this.scene.setShadowBoundsSource(()=>this.visibleBox()),this.kinematics=new Fv(yo(),{onFrameApplied:()=>{this.syncEdgeTransforms(),this.scene.configureShadowLight()}}),this.kinematics.setExplode(this.state.explode),this.edgeGroup.name="edges",this.scene.keepAcrossReload(this.edgeGroup),this.scene.setBrightness(this.state.brightness)}attach(e){this.assembly=e,this.clearEdges(),this.state.partVisible={};for(const t of e.meshes.keys())this.state.partVisible[Mt(t)]=!0;this.state.isolateKey!==null&&!this.canIsolate(this.state.isolateKey)&&(this.state.isolateKey=null),this.applyAll(),this.kinematics.bind(e.meshes),this.scene.configureShadowLight(!0)}get assemblyGroup(){return this.assembly?.group??null}frameVisible(){return this.assembly?this.scene.frameVisibleMeshes(this.assembly.meshes.values(),e=>e.visible):null}visibleBox(){return this.assembly?this.scene.computeVisibleBox(this.assembly.meshes.values(),e=>e.visible):null}plateIndexOf(e){const t=/\[(\d+)\]$/.exec(e);return t?Number(t[1]):0}get loadedKeys(){return this.assembly?[...new Set([...this.assembly.meshes.keys()].map(Mt))]:[]}setBrightness(e){this.state.brightness=Math.min(Wd,Math.max(Vd,e)),this.scene.setBrightness(this.state.brightness)}setExplode(e){this.state.explode=Math.min($d,Math.max(Hl,e)),this.kinematics.setExplode(this.state.explode)}explodeOffsetOf(e){return io(this.kinematics.currentGeometry,this.state.explode,e)}get modeFig(){return this.kinematics.state.modeFig}get frame(){return this.kinematics.state.frame}get playing(){return this.kinematics.state.running}setModeFig(e){this.kinematics.setModeFig(e)}setFrame(e){this.kinematics.setFrame(e)}setParameters(e){this.kinematics.setGeometry(yo(e)),this.kinematics.setExplode(this.state.explode)}setFramesPerRevolution(e){const t=this.kinematics.currentGeometry;this.kinematics.setGeometry({...t,framesPerRevolution:e})}get framesPerRevolution(){return this.kinematics.currentGeometry.framesPerRevolution}setPartVisible(e,t){this.state.partVisible[Mt(e)]=t,this.applyVisibility()}setModuleVisible(e,t){this.state.moduleVisible[e]=t,this.applyVisibility()}setAllPartsVisible(e){if(this.state.partVisible={},!e)for(const t of this.loadedKeys)this.state.partVisible[t]=!1;this.applyVisibility()}get selectedPartKey(){return this.selectedKey}get hoveredPartKey(){return this.hoveredKey}get isolateKey(){return this.state.isolateKey}setSelectedKey(e){const t=e===null?null:Mt(e);this.selectedKey!==t&&(this.selectedKey=t,this.applyHighlight())}setHoveredKey(e){const t=e===null?null:Mt(e);this.hoveredKey!==t&&(this.hoveredKey=t,this.applyHighlight())}canIsolate(e){const t=Mt(e);return this.loadedKeys.includes(t)&&this.isAvailableInPinFig(t)}setIsolate(e){const t=e===null?null:Mt(e);this.state.isolateKey!==t&&(this.state.isolateKey=t!==null&&this.canIsolate(t)?t:null,this.applyVisibility())}applyHighlight(){if(this.assembly)for(const[e,t]of this.assembly.meshes){const s=t.material;if(!s||Array.isArray(s))continue;const r=s;if(!r.emissive)continue;const o=Mt(e);o===this.selectedKey?(r.emissive.setHex(Gl),r.emissiveIntensity=Vl):o===this.hoveredKey?(r.emissive.setHex(zv),r.emissiveIntensity=Hv):(r.emissive.setHex(0),r.emissiveIntensity=1)}}pickableMeshes(){if(!this.assembly)return[];const e=[];for(const[,t]of this.assembly.meshes)t.visible&&e.push(t);return e}isVisible(e){const t=Mt(e),i=It(t);return i&&!hs(i,this.state.pinFig)?!1:this.state.isolateKey!==null?t===this.state.isolateKey:this.isUserVisible(e)}isUserVisible(e){const t=Mt(e),i=It(t);return i&&!hs(i,this.state.pinFig)||i&&this.state.moduleVisible[i.module]===!1?!1:this.state.partVisible[t]!==!1}applyVisibility(){if(this.assembly){for(const[e,t]of this.assembly.meshes)t.visible=this.isVisible(e);for(const[e,t]of this.edgeObjects)t.visible=this.state.showEdges&&this.isVisible(e);this.scene.configureShadowLight(),this.visibilityListener?.()}}visibilityListener=null;setVisibilityListener(e){this.visibilityListener=e}setMainActorsVisible(e){this.mainActorsVisible=e,this.assembly&&(this.assembly.group.visible=e),this.edgeGroup.visible=e&&this.state.showEdges}setEdgesVisible(e){this.state.showEdges=e,e&&!this.edgeGroupBuilt&&this.buildEdges(),this.edgeGroup.visible=e&&this.mainActorsVisible,this.applyVisibility()}clearEdges(){for(const e of this.edgeObjects.values())e.geometry.dispose(),e.material.dispose(),this.edgeGroup.remove(e);this.edgeObjects.clear(),this.edgeGroupBuilt=!1}buildEdges(){if(!this.assembly)return;const e=performance.now();let t=0;for(const[i,s]of this.assembly.meshes){const r=s;if(!r.geometry)continue;const o=Mt(i)===Pi?Do(this.plateIndexOf(i)):It(Mt(i))?.resolvedColor??"#B4B2A9",a=new ud(r.geometry,Gv),c=new Po(a,new As({color:Xd(o),linewidth:2}));c.name=`edges:${i}`,c.visible=this.state.showEdges&&this.isVisible(i),this.edgeGroup.add(c),this.edgeObjects.set(i,c),t+=a.getAttribute("position").count/2}this.edgeGroupBuilt=!0,this.syncEdgeTransforms(),this.scene.report(`Built outline edges: ${this.edgeObjects.size} parts · ${Math.round(t).toLocaleString("en-US")} segments · ${Math.round(performance.now()-e)} ms`)}syncEdgeTransforms(){if(!(!this.assembly||this.edgeObjects.size===0))for(const[e,t]of this.edgeObjects){const i=this.assembly.meshes.get(e);i&&(t.position.copy(i.position),t.rotation.copy(i.rotation))}}setXray(e){this.state.xray=e,this.applyXray()}applyXray(){if(this.assembly)for(const[e,t]of this.assembly.meshes){const s=t.material;if(!(!s||Array.isArray(s))){if(this.state.xray&&Bv.has(Mt(e)))s.transparent=!0,s.opacity=Ov,s.depthWrite=!1;else{const r=It(Mt(e))?.opacity??1;s.opacity=r,s.transparent=r<1,s.depthWrite=!0}s.needsUpdate=!0}}}setPinFig(e){this.state.pinFig=e,this.assembly&&(this.state.partVisible={},this.state.isolateKey!==null&&!this.canIsolate(this.state.isolateKey)&&(this.state.isolateKey=null),this.applyVisibility())}applyAll(){this.kinematics.setExplode(this.state.explode),this.applyVisibility(),this.applyXray(),this.applyHighlight(),this.state.showEdges&&!this.edgeGroupBuilt&&this.buildEdges(),this.edgeGroup.visible=this.state.showEdges&&this.mainActorsVisible}unavailableKeys(){const e=new Set(this.loadedKeys);return Ci.filter(t=>!e.has(t.key)).map(t=>t.key)}isAvailableInPinFig(e){const t=It(Mt(e));return t===void 0||hs(t,this.state.pinFig)}tree(){const e=new Set(this.loadedKeys);return Ms.map(t=>({module:t,parts:pc(t.key).map(i=>({key:i.key,label:i.label,available:e.has(i.key)&&this.isAvailableInPinFig(i.key)}))}))}}class Tn{constructor(e,t,i,s,r="div"){this.parent=e,this.object=t,this.property=i,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(r),this.domElement.classList.add("controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("name"),Tn.nextNameID=Tn.nextNameID||0,this.$name.id=`lil-gui-name-${++Tn.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",o=>o.stopPropagation()),this.domElement.addEventListener("keyup",o=>o.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(i)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class Wv extends Tn{constructor(e,t,i){super(e,t,i,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function Wl(n){let e,t;return(e=n.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=n.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=n.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}const $v={isPrimitive:!0,match:n=>typeof n=="string",fromHexString:Wl,toHexString:Wl},lr={isPrimitive:!0,match:n=>typeof n=="number",fromHexString:n=>parseInt(n.substring(1),16),toHexString:n=>"#"+n.toString(16).padStart(6,0)},Xv={isPrimitive:!1,match:n=>Array.isArray(n),fromHexString(n,e,t=1){const i=lr.fromHexString(n);e[0]=(i>>16&255)/255*t,e[1]=(i>>8&255)/255*t,e[2]=(i&255)/255*t},toHexString([n,e,t],i=1){i=255/i;const s=n*i<<16^e*i<<8^t*i<<0;return lr.toHexString(s)}},Yv={isPrimitive:!1,match:n=>Object(n)===n,fromHexString(n,e,t=1){const i=lr.fromHexString(n);e.r=(i>>16&255)/255*t,e.g=(i>>8&255)/255*t,e.b=(i&255)/255*t},toHexString({r:n,g:e,b:t},i=1){i=255/i;const s=n*i<<16^e*i<<8^t*i<<0;return lr.toHexString(s)}},Kv=[$v,lr,Xv,Yv];function jv(n){return Kv.find(e=>e.match(n))}class qv extends Tn{constructor(e,t,i,s){super(e,t,i,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=jv(this.initialValue),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const r=Wl(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class Fa extends Tn{constructor(e,t,i){super(e,t,i,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class Zv extends Tn{constructor(e,t,i,s,r,o){super(e,t,i,"number"),this._initInput(),this.min(s),this.max(r);const a=o!==void 0;this.step(a?o:this._getImplicitStep(),a),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const t=()=>{let y=parseFloat(this.$input.value);isNaN(y)||(this._stepExplicit&&(y=this._snap(y)),this.setValue(this._clamp(y)))},i=y=>{const v=parseFloat(this.$input.value);isNaN(v)||(this._snapClampSetValue(v+y),this.$input.value=this.getValue())},s=y=>{y.key==="Enter"&&this.$input.blur(),y.code==="ArrowUp"&&(y.preventDefault(),i(this._step*this._arrowKeyMultiplier(y))),y.code==="ArrowDown"&&(y.preventDefault(),i(this._step*this._arrowKeyMultiplier(y)*-1))},r=y=>{this._inputFocused&&(y.preventDefault(),i(this._step*this._normalizeMouseWheel(y)))};let o=!1,a,c,l,u,h;const d=5,p=y=>{a=y.clientX,c=l=y.clientY,o=!0,u=this.getValue(),h=0,window.addEventListener("mousemove",g),window.addEventListener("mouseup",_)},g=y=>{if(o){const v=y.clientX-a,x=y.clientY-c;Math.abs(x)>d?(y.preventDefault(),this.$input.blur(),o=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(v)>d&&_()}if(!o){const v=y.clientY-l;h-=v*this._step*this._arrowKeyMultiplier(y),u+h>this._max?h=this._max-u:u+h<this._min&&(h=this._min-u),this._snapClampSetValue(u+h)}l=y.clientY},_=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",g),window.removeEventListener("mouseup",_)},m=()=>{this._inputFocused=!0},f=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",s),this.$input.addEventListener("wheel",r,{passive:!1}),this.$input.addEventListener("mousedown",p),this.$input.addEventListener("focus",m),this.$input.addEventListener("blur",f)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=(f,y,v,x,T)=>(f-y)/(v-y)*(T-x)+x,t=f=>{const y=this.$slider.getBoundingClientRect();let v=e(f,y.left,y.right,this._min,this._max);this._snapClampSetValue(v)},i=f=>{this._setDraggingStyle(!0),t(f.clientX),window.addEventListener("mousemove",s),window.addEventListener("mouseup",r)},s=f=>{t(f.clientX)},r=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",r)};let o=!1,a,c;const l=f=>{f.preventDefault(),this._setDraggingStyle(!0),t(f.touches[0].clientX),o=!1},u=f=>{f.touches.length>1||(this._hasScrollBar?(a=f.touches[0].clientX,c=f.touches[0].clientY,o=!0):l(f),window.addEventListener("touchmove",h,{passive:!1}),window.addEventListener("touchend",d))},h=f=>{if(o){const y=f.touches[0].clientX-a,v=f.touches[0].clientY-c;Math.abs(y)>Math.abs(v)?l(f):(window.removeEventListener("touchmove",h),window.removeEventListener("touchend",d))}else f.preventDefault(),t(f.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",h),window.removeEventListener("touchend",d)},p=this._callOnFinishChange.bind(this),g=400;let _;const m=f=>{if(Math.abs(f.deltaX)<Math.abs(f.deltaY)&&this._hasScrollBar)return;f.preventDefault();const v=this._normalizeMouseWheel(f)*this._step;this._snapClampSetValue(this.getValue()+v),this.$input.value=this.getValue(),clearTimeout(_),_=setTimeout(p,g)};this.$slider.addEventListener("mousedown",i),this.$slider.addEventListener("touchstart",u,{passive:!1}),this.$slider.addEventListener("wheel",m,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle(`lil-gui-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:i}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,i=-e.wheelDelta/120,i*=this._stepExplicit?1:10),t+-i}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class Jv extends Tn{constructor(e,t,i,s){super(e,t,i,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(s)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{const i=document.createElement("option");i.textContent=t,this.$select.appendChild(i)}),this.updateDisplay(),this}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}}class Qv extends Tn{constructor(e,t,i){super(e,t,i,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var eM=`.lil-gui {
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
}`;function tM(n){const e=document.createElement("style");e.innerHTML=n;const t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}let ah=!1;class vc{constructor({parent:e,autoPlace:t=e===void 0,container:i,width:s,title:r="Controls",closeFolders:o=!1,injectStyles:a=!0,touchStyles:c=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(r),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),c&&this.domElement.classList.add("allow-touch-styles"),!ah&&a&&(tM(eM),ah=!0),i?i.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this._closeFolders=o}add(e,t,i,s,r){if(Object(i)===i)return new Jv(this,e,t,i);const o=e[t];switch(typeof o){case"number":return new Zv(this,e,t,i,s,r);case"boolean":return new Wv(this,e,t);case"string":return new Qv(this,e,t);case"function":return new Fa(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,o)}addColor(e,t,i=1){return new qv(this,e,t,i)}addFolder(e){const t=new vc({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(i=>{i instanceof Fa||i._name in e.controllers&&i.load(e.controllers[i._name])}),t&&e.folders&&this.folders.forEach(i=>{i._title in e.folders&&i.load(e.folders[i._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(i=>{if(!(i instanceof Fa)){if(i._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${i._name}"`);t.controllers[i._name]=i.save()}}),e&&this.folders.forEach(i=>{if(i._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${i._title}"`);t.folders[i._title]=i.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");const i=r=>{r.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",i))};this.$children.addEventListener("transitionend",i);const s=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(i=>i.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}const lh={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]};class vo{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new dM(e)}),this.register(function(e){return new pM(e)}),this.register(function(e){return new _M(e)}),this.register(function(e){return new xM(e)}),this.register(function(e){return new yM(e)}),this.register(function(e){return new bM(e)}),this.register(function(e){return new fM(e)}),this.register(function(e){return new mM(e)}),this.register(function(e){return new gM(e)}),this.register(function(e){return new vM(e)}),this.register(function(e){return new MM(e)}),this.register(function(e){return new EM(e)}),this.register(function(e){return new SM(e)}),this.register(function(e){return new wM(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,i,s){const r=new hM,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(i)}parseAsync(e,t){const i=this;return new Promise(function(s,r){i.parse(e,s,r,t)})}}const Qe={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Ua="KHR_mesh_quantization",rn={};rn[fn]=Qe.NEAREST;rn[Gh]=Qe.NEAREST_MIPMAP_NEAREST;rn[Vs]=Qe.NEAREST_MIPMAP_LINEAR;rn[bn]=Qe.LINEAR;rn[Zr]=Qe.LINEAR_MIPMAP_NEAREST;rn[ti]=Qe.LINEAR_MIPMAP_LINEAR;rn[ei]=Qe.CLAMP_TO_EDGE;rn[oo]=Qe.REPEAT;rn[ao]=Qe.MIRRORED_REPEAT;const ch={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},nM=new Ze,uh=12,iM=1179937895,sM=2,hh=8,rM=1313821514,oM=5130562;function Xs(n,e){return n.length===e.length&&n.every(function(t,i){return t===e[i]})}function aM(n){return new TextEncoder().encode(n).buffer}function lM(n){return Xs(n.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function cM(n,e,t){const i={min:new Array(n.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(n.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<n.itemSize;r++){let o;n.itemSize>4?o=n.array[s*n.itemSize+r]:(r===0?o=n.getX(s):r===1?o=n.getY(s):r===2?o=n.getZ(s):r===3&&(o=n.getW(s)),n.normalized===!0&&(o=ni.normalize(o,n.array))),i.min[r]=Math.min(i.min[r],o),i.max[r]=Math.max(i.max[r],o)}return i}function Yd(n){return Math.ceil(n/4)*4}function Oa(n,e=0){const t=Yd(n.byteLength);if(t!==n.byteLength){const i=new Uint8Array(t);if(i.set(new Uint8Array(n)),e!==0)for(let s=n.byteLength;s<t;s++)i[s]=e;return i.buffer}return n}function dh(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function uM(n,e){if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),n.convertToBlob({type:e,quality:t})}else return new Promise(t=>n.toBlob(t,e))}class hM{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r"+To}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,i={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},i),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);const s=this,r=s.buffers,o=s.json;i=s.options;const a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),u=Object.keys(a),h=Object.keys(c);if(u.length>0&&(o.extensionsUsed=u),h.length>0&&(o.extensionsRequired=h),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),i.binary===!0){const d=new FileReader;d.readAsArrayBuffer(l),d.onloadend=function(){const p=Oa(d.result),g=new DataView(new ArrayBuffer(hh));g.setUint32(0,p.byteLength,!0),g.setUint32(4,oM,!0);const _=Oa(aM(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(hh));m.setUint32(0,_.byteLength,!0),m.setUint32(4,rM,!0);const f=new ArrayBuffer(uh),y=new DataView(f);y.setUint32(0,iM,!0),y.setUint32(4,sM,!0);const v=uh+m.byteLength+_.byteLength+g.byteLength+p.byteLength;y.setUint32(8,v,!0);const x=new Blob([f,m,_,g,p],{type:"application/octet-stream"}),T=new FileReader;T.readAsArrayBuffer(x),T.onloadend=function(){t(T.result)}}}else if(o.buffers&&o.buffers.length>0){const d=new FileReader;d.readAsDataURL(l),d.onloadend=function(){const p=d.result;o.buffers[0].uri=p,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;const i=this.options,s=this.extensionsUsed;try{const r=JSON.parse(JSON.stringify(e.userData));if(i.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(const o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){const s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;const i=new D;for(let s=0,r=e.count;s<r;s++)if(Math.abs(i.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){const t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);const i=e.clone(),s=new D;for(let r=0,o=i.count;r<o;r++)s.fromBufferAttribute(i,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),i.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,i),i}applyTextureTransform(e,t){let i=!1;const s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),i=!0),t.rotation!==0&&(s.rotation=t.rotation,i=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),i=!0),i&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function i(p){return p.colorSpace===Xt?function(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}:function(_){return _}}e instanceof _a&&(e=await this.decompressTextureAsync(e)),t instanceof _a&&(t=await this.decompressTextureAsync(t));const s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=dh();c.width=o,c.height=a;const l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);const u=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);const p=i(e),g=l.getImageData(0,0,o,a).data;for(let _=2;_<g.length;_+=4)u.data[_]=p(g[_]/256)*256}if(r){l.drawImage(r,0,0,o,a);const p=i(t),g=l.getImageData(0,0,o,a).data;for(let _=1;_<g.length;_+=4)u.data[_]=p(g[_]/256)*256}l.putImageData(u,0,0);const d=(e||t).clone();return d.source=new Ro(c),d.colorSpace=Bn,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){const t=this.json,i=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),i.push(e),0}processBufferView(e,t,i,s,r){const o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case Qe.BYTE:case Qe.UNSIGNED_BYTE:a=1;break;case Qe.SHORT:case Qe.UNSIGNED_SHORT:a=2;break;default:a=4}let c=e.itemSize*a;r===Qe.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);const l=Yd(s*c),u=new DataView(new ArrayBuffer(l));let h=0;for(let g=i;g<i+s;g++){for(let _=0;_<e.itemSize;_++){let m;e.itemSize>4?m=e.array[g*e.itemSize+_]:(_===0?m=e.getX(g):_===1?m=e.getY(g):_===2?m=e.getZ(g):_===3&&(m=e.getW(g)),e.normalized===!0&&(m=ni.normalize(m,e.array))),t===Qe.FLOAT?u.setFloat32(h,m,!0):t===Qe.INT?u.setInt32(h,m,!0):t===Qe.UNSIGNED_INT?u.setUint32(h,m,!0):t===Qe.SHORT?u.setInt16(h,m,!0):t===Qe.UNSIGNED_SHORT?u.setUint16(h,m,!0):t===Qe.BYTE?u.setInt8(h,m):t===Qe.UNSIGNED_BYTE&&u.setUint8(h,m),h+=a}h%c!==0&&(h+=c-h%c)}const d={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(d.target=r),r===Qe.ARRAY_BUFFER&&(d.byteStride=c),this.byteOffset+=l,o.bufferViews.push(d),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){const t=this,i=t.json;return i.bufferViews||(i.bufferViews=[]),new Promise(function(s){const r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){const o=Oa(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(i.bufferViews.push(a)-1)}})}processAccessor(e,t,i,s){const r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"};let a;if(e.array.constructor===Float32Array)a=Qe.FLOAT;else if(e.array.constructor===Int32Array)a=Qe.INT;else if(e.array.constructor===Uint32Array)a=Qe.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=Qe.SHORT;else if(e.array.constructor===Uint16Array)a=Qe.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=Qe.BYTE;else if(e.array.constructor===Uint8Array)a=Qe.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(i===void 0&&(i=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;const c=cM(e,i,s);let l;t!==void 0&&(l=e===t.index?Qe.ELEMENT_ARRAY_BUFFER:Qe.ARRAY_BUFFER);const u=this.processBufferView(e,a,i,s,l),h={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[e.itemSize]};return e.normalized===!0&&(h.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(h)-1}processImage(e,t,i,s="image/png"){if(e!==null){const r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(e)||o.images.set(e,{});const u=o.images.get(e),h=s+":flipY/"+i.toString();if(u[h]!==void 0)return u[h];a.images||(a.images=[]);const d={mimeType:s},p=dh();p.width=Math.min(e.width,c.maxTextureSize),p.height=Math.min(e.height,c.maxTextureSize);const g=p.getContext("2d",{willReadFrequently:!0});if(i===!0&&(g.translate(0,p.height),g.scale(1,-1)),e.data!==void 0){t!==dn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);const m=new Uint8ClampedArray(e.height*e.width*4);for(let f=0;f<m.length;f+=4)m[f+0]=e.data[f+0],m[f+1]=e.data[f+1],m[f+2]=e.data[f+2],m[f+3]=e.data[f+3];g.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,p.width,p.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(uM(p,s).then(m=>r.processBufferViewImage(m)).then(m=>{d.bufferView=m})):d.uri=ed.getDataURL(p,s);const _=a.images.push(d)-1;return u[h]=_,_}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){const t=this.json;t.samplers||(t.samplers=[]);const i={magFilter:rn[e.magFilter],minFilter:rn[e.minFilter],wrapS:rn[e.wrapS],wrapT:rn[e.wrapT]};return t.samplers.push(i)-1}async processTextureAsync(e){const i=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof _a&&(e=await this.decompressTextureAsync(e,i.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");const a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(l){l.writeTexture&&await l.writeTexture(e,a)});const c=r.textures.push(a)-1;return s.textures.set(e,c),c}async processMaterialAsync(e){const t=this.cache,i=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);const s={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");const r=e.color.toArray().concat([e.opacity]);if(Xs(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),e.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=e.metalness,s.pbrMetallicRoughness.roughnessFactor=e.roughness):(s.pbrMetallicRoughness.metallicFactor=0,s.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){const a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),c={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(c,a),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(e.map){const a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),s.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){const a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(s.emissiveFactor=e.emissive.toArray()),e.emissiveMap){const l={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(l,e.emissiveMap),s.emissiveTexture=l}}if(e.normalMap){const a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),s.normalTexture=a}if(e.aoMap){const a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),s.occlusionTexture=a}e.transparent?s.alphaMode="BLEND":e.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=e.alphaTest),e.side===un&&(s.doubleSided=!0),e.name!==""&&(s.name=e.name),this.serializeUserData(e,s),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,s)});const o=i.materials.push(s)-1;return t.materials.set(e,o),o}async processMeshAsync(e){const t=this.cache,i=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let x=0,T=e.material.length;x<T;x++)s.push(e.material[x].uuid);else s.push(e.material.uuid);const r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);const o=e.geometry;let a;e.isLineSegments?a=Qe.LINES:e.isLineLoop?a=Qe.LINE_LOOP:e.isLine?a=Qe.LINE_STRIP:e.isPoints?a=Qe.POINTS:a=e.material.wireframe?Qe.LINES:Qe.TRIANGLES;const c={},l={},u=[],h=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},p=o.getAttribute("normal");p!==void 0&&!this.isNormalizedNormalAttribute(p)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(p)));let g=null;for(let x in o.attributes){if(x.slice(0,5)==="morph")continue;const T=o.attributes[x];if(x=d[x]||x.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(x)||(x="_"+x),t.attributes.has(this.getUID(T))){l[x]=t.attributes.get(this.getUID(T));continue}g=null;const R=T.array;x==="JOINTS_0"&&!(R instanceof Uint16Array)&&!(R instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new Dt(new Uint16Array(R),T.itemSize,T.normalized)):(R instanceof Uint32Array||R instanceof Int32Array)&&!x.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${x}" converted to type FLOAT.`),g=vo.Utils.toFloat32BufferAttribute(T));const P=this.processAccessor(g||T,o);P!==null&&(x.startsWith("_")||this.detectMeshQuantization(x,T),l[x]=P,t.attributes.set(this.getUID(T),P))}if(p!==void 0&&o.setAttribute("normal",p),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){const x=[],T=[],M={};if(e.morphTargetDictionary!==void 0)for(const R in e.morphTargetDictionary)M[e.morphTargetDictionary[R]]=R;for(let R=0;R<e.morphTargetInfluences.length;++R){const P={};let S=!1;for(const E in o.morphAttributes){if(E!=="position"&&E!=="normal"){S||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),S=!0);continue}const C=o.morphAttributes[E][R],U=E.toUpperCase(),H=o.attributes[E];if(t.attributes.has(this.getUID(C,!0))){P[U]=t.attributes.get(this.getUID(C,!0));continue}const O=C.clone();if(!o.morphTargetsRelative)for(let z=0,X=C.count;z<X;z++)for(let q=0;q<C.itemSize;q++)q===0&&O.setX(z,C.getX(z)-H.getX(z)),q===1&&O.setY(z,C.getY(z)-H.getY(z)),q===2&&O.setZ(z,C.getZ(z)-H.getZ(z)),q===3&&O.setW(z,C.getW(z)-H.getW(z));P[U]=this.processAccessor(O,o),t.attributes.set(this.getUID(H,!0),P[U])}h.push(P),x.push(e.morphTargetInfluences[R]),e.morphTargetDictionary!==void 0&&T.push(M[R])}c.weights=x,T.length>0&&(c.extras={},c.extras.targetNames=T)}const _=Array.isArray(e.material);if(_&&o.groups.length===0)return null;let m=!1;if(_&&o.index===null){const x=[];for(let T=0,M=o.attributes.position.count;T<M;T++)x[T]=T;o.setIndex(x),m=!0}const f=_?e.material:[e.material],y=_?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let x=0,T=y.length;x<T;x++){const M={mode:a,attributes:l};if(this.serializeUserData(o,M),h.length>0&&(M.targets=h),o.index!==null){let P=this.getUID(o.index);(y[x].start!==void 0||y[x].count!==void 0)&&(P+=":"+y[x].start+":"+y[x].count),t.attributes.has(P)?M.indices=t.attributes.get(P):(M.indices=this.processAccessor(o.index,o,y[x].start,y[x].count),t.attributes.set(P,M.indices)),M.indices===null&&delete M.indices}const R=await this.processMaterialAsync(f[y[x].materialIndex]);R!==null&&(M.material=R),u.push(M)}m===!0&&o.setIndex(null),c.primitives=u,i.meshes||(i.meshes=[]),await this._invokeAllAsync(function(x){x.writeMesh&&x.writeMesh(e,c)});const v=i.meshes.push(c)-1;return t.meshes.set(r,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[Ua])return;let i;switch(t.array.constructor){case Int8Array:i="byte";break;case Uint8Array:i="unsigned byte";break;case Int16Array:i="short";break;case Uint16Array:i="unsigned short";break;default:return}t.normalized&&(i+=" normalized");const s=e.split("_",1)[0];lh[s]&&lh[s].includes(i)&&(this.extensionsUsed[Ua]=!0,this.extensionsRequired[Ua]=!0)}processCamera(e){const t=this.json;t.cameras||(t.cameras=[]);const i=e.isOrthographicCamera,s={type:i?"orthographic":"perspective"};return i?s.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:ni.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.type),t.cameras.push(s)-1}processAnimation(e,t){const i=this.json,s=this.nodeMap;i.animations||(i.animations=[]),e=vo.Utils.mergeMorphTargetTracks(e.clone(),t);const r=e.tracks,o=[],a=[];for(let l=0;l<r.length;++l){const u=r[l],h=ot.parseTrackName(u.name);let d=ot.findNode(t,h.nodeName);const p=ch[h.propertyName];if(h.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(h.objectIndex):d=void 0),!d||!p){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}const g=1;let _=u.values.length/u.times.length;p===ch.morphTargetInfluences&&(_/=d.morphTargetInfluences.length);let m;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",_/=3):u.getInterpolation()===yf?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new Dt(u.times,g)),output:this.processAccessor(new Dt(u.values,_)),interpolation:m}),o.push({sampler:a.length-1,target:{node:s.get(d),path:p}})}const c={name:e.name||"clip_"+i.animations.length,samplers:a,channels:o};return this.serializeUserData(e,c),i.animations.push(c),i.animations.length-1}processSkin(e){const t=this.json,i=this.nodeMap,s=t.nodes[i.get(e)],r=e.skeleton;if(r===void 0)return null;const o=e.skeleton.bones[0];if(o===void 0)return null;const a=[],c=new Float32Array(r.bones.length*16),l=new mt;for(let h=0;h<r.bones.length;++h)a.push(i.get(r.bones[h])),l.copy(r.boneInverses[h]),l.multiply(e.bindMatrix).toArray(c,h*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Dt(c,16)),joints:a,skeleton:i.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){const t=this.json,i=this.options,s=this.nodeMap;t.nodes||(t.nodes=[]);const r={};if(i.trs){const a=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();Xs(a,[0,0,0,1])||(r.rotation=a),Xs(c,[0,0,0])||(r.translation=c),Xs(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),lM(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){const a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);const o=t.nodes.push(r)-1;if(s.set(e,o),e.children.length>0){const a=[];for(let c=0,l=e.children.length;c<l;c++){const u=e.children[c];if(u.visible||i.onlyVisible===!1){const h=await this.processNodeAsync(u);h!==null&&a.push(h)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async processSceneAsync(e){const t=this.json,i=this.options;t.scenes||(t.scenes=[],t.scene=0);const s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);const r=[];for(let o=0,a=e.children.length;o<a;o++){const c=e.children[o];if(c.visible||i.onlyVisible===!1){const l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){const t=new Pl;t.name="AuxScene";for(let i=0;i<e.length;i++)t.children.push(e[i]);await this.processSceneAsync(t)}async processInputAsync(e){const t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});const i=[];for(let s=0;s<e.length;s++)e[s]instanceof Pl?await this.processSceneAsync(e[s]):i.push(e[s]);i.length>0&&await this.processObjectsAsync(i);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,i=this.plugins.length;t<i;t++)await e(this.plugins[t])}}class dM{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}const i=this.writer,s=i.json,r=i.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);const a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}}class pM{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;const s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}}class fM{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;const i=this.writer,s=i.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){const o={index:await i.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};i.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){const o={index:await i.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};i.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){const o={index:await i.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),i.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class mM{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;const s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class gM{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;const i=this.writer,s=i.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){const o={index:await i.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};i.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){const o={index:await i.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};i.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class _M{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const i=this.writer,s=i.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){const o={index:await i.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};i.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class xM{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;const i=this.writer,s=i.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){const o={index:await i.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};i.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class yM{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;const s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class bM{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(nM)&&!e.specularIntensityMap&&!e.specularColorMap)return;const i=this.writer,s=i.extensionsUsed,r={};if(e.specularIntensityMap){const o={index:await i.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};i.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){const o={index:await i.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};i.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class vM{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;const i=this.writer,s=i.extensionsUsed,r={};if(e.sheenRoughnessMap){const o={index:await i.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};i.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){const o={index:await i.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};i.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class MM{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;const i=this.writer,s=i.extensionsUsed,r={};if(e.anisotropyMap){const o={index:await i.processTextureAsync(e.anisotropyMap)};i.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class EM{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;const s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class SM{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;const i=this.writer,s=i.extensionsUsed,r={};if(e.bumpMap){const o={index:await i.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};i.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}}class wM{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;const i=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new mt,l=new D,u=new Wn,h=new D;for(let p=0;p<s.count;p++)s.getMatrixAt(p,c),c.decompose(l,u,h),l.toArray(r,p*3),u.toArray(o,p*4),h.toArray(a,p*3);const d={TRANSLATION:i.processAccessor(new Dt(r,3)),ROTATION:i.processAccessor(new Dt(o,4)),SCALE:i.processAccessor(new Dt(a,3))};s.instanceColor&&(d._COLOR_0=i.processAccessor(s.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:d},i.extensionsUsed[this.name]=!0,i.extensionsRequired[this.name]=!0}}vo.Utils={insertKeyframe:function(n,e){const i=n.getValueSize(),s=new n.TimeBufferType(n.times.length+1),r=new n.ValueBufferType(n.values.length+i),o=n.createInterpolant(new n.ValueBufferType(i));let a;if(n.times.length===0){s[0]=e;for(let c=0;c<i;c++)r[c]=0;a=0}else if(e<n.times[0]){if(Math.abs(n.times[0]-e)<.001)return 0;s[0]=e,s.set(n.times,1),r.set(o.evaluate(e),0),r.set(n.values,i),a=0}else if(e>n.times[n.times.length-1]){if(Math.abs(n.times[n.times.length-1]-e)<.001)return n.times.length-1;s[s.length-1]=e,s.set(n.times,0),r.set(n.values,0),r.set(o.evaluate(e),n.values.length),a=s.length-1}else for(let c=0;c<n.times.length;c++){if(Math.abs(n.times[c]-e)<.001)return c;if(n.times[c]<e&&n.times[c+1]>e){s.set(n.times.slice(0,c+1),0),s[c+1]=e,s.set(n.times.slice(c+1),c+2),r.set(n.values.slice(0,(c+1)*i),0),r.set(o.evaluate(e),(c+1)*i),r.set(n.values.slice((c+1)*i),(c+2)*i),a=c+1;break}}return n.times=s,n.values=r,a},mergeMorphTargetTracks:function(n,e){const t=[],i={},s=n.tracks;for(let r=0;r<s.length;++r){let o=s[r];const a=ot.parseTrackName(o.name),c=ot.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(bf)}const l=c.morphTargetInfluences.length,u=c.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let h;if(i[c.uuid]===void 0){h=o.clone();const p=new h.ValueBufferType(l*h.times.length);for(let g=0;g<h.times.length;g++)p[g*l+u]=h.values[g];h.name=(a.nodeName||"")+".morphTargetInfluences",h.values=p,i[c.uuid]=h,t.push(h);continue}const d=o.createInterpolant(new o.ValueBufferType(1));h=i[c.uuid];for(let p=0;p<h.times.length;p++)h.values[p*l+u]=d.evaluate(h.times[p]);for(let p=0;p<o.times.length;p++){const g=this.insertKeyframe(h,o.times[p]);h.values[g*l+u]=o.values[p]}}return n.tracks=t,n},toFloat32BufferAttribute:function(n){const e=new Dt(new Float32Array(n.count*n.itemSize),n.itemSize,!1);if(!n.normalized&&!n.isInterleavedBufferAttribute)return e.array.set(n.array),e;for(let t=0,i=n.count;t<i;t++)for(let s=0;s<n.itemSize;s++)e.setComponent(t,s,n.getComponent(t,s));return e}};const TM=(()=>{const n=new Uint32Array(256);for(let e=0;e<256;e+=1){let t=e;for(let i=0;i<8;i+=1)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function AM(n){let e=4294967295;for(let t=0;t<n.length;t+=1)e=TM[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}async function RM(n){if(typeof CompressionStream>"u")return null;const e=new Blob([n]).stream().pipeThrough(new CompressionStream("deflate-raw")),t=await new Response(e).arrayBuffer();return new Uint8Array(t)}function CM(n){const e=Math.max(1980,n.getFullYear());return{time:n.getHours()<<11|n.getMinutes()<<5|n.getSeconds()>>1,date:e-1980<<9|n.getMonth()+1<<5|n.getDate()}}async function Kd(n,e={}){const{time:t,date:i}=CM(e.date??new Date),s=new TextEncoder,r=[];let o=0;for(const d of n){const p=s.encode(d.path),g=AM(d.data);let _=0,m=d.data;if(e.compress!==!1){const f=await RM(d.data);f!==null&&f.length<d.data.length&&(_=8,m=f)}r.push({name:p,payload:m,method:_,crc:g,compressedSize:m.length,uncompressedSize:d.data.length,localOffset:o}),o+=30+p.length+m.length}let a=0;for(const d of r)a+=46+d.name.length;const c=new Uint8Array(o+a+22),l=new DataView(c.buffer);let u=0;for(const d of r)l.setUint32(u,67324752,!0),u+=4,l.setUint16(u,20,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint16(u,d.method,!0),u+=2,l.setUint16(u,t,!0),u+=2,l.setUint16(u,i,!0),u+=2,l.setUint32(u,d.crc,!0),u+=4,l.setUint32(u,d.compressedSize,!0),u+=4,l.setUint32(u,d.uncompressedSize,!0),u+=4,l.setUint16(u,d.name.length,!0),u+=2,l.setUint16(u,0,!0),u+=2,c.set(d.name,u),u+=d.name.length,c.set(d.payload,u),u+=d.payload.length;const h=u;for(const d of r)l.setUint32(u,33639248,!0),u+=4,l.setUint16(u,20,!0),u+=2,l.setUint16(u,20,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint16(u,d.method,!0),u+=2,l.setUint16(u,t,!0),u+=2,l.setUint16(u,i,!0),u+=2,l.setUint32(u,d.crc,!0),u+=4,l.setUint32(u,d.compressedSize,!0),u+=4,l.setUint32(u,d.uncompressedSize,!0),u+=4,l.setUint16(u,d.name.length,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint32(u,0,!0),u+=4,l.setUint32(u,d.localOffset,!0),u+=4,c.set(d.name,u),u+=d.name.length;return l.setUint32(u,101010256,!0),u+=4,l.setUint16(u,0,!0),u+=2,l.setUint16(u,0,!0),u+=2,l.setUint16(u,r.length,!0),u+=2,l.setUint16(u,r.length,!0),u+=2,l.setUint32(u,a,!0),u+=4,l.setUint32(u,h,!0),u+=4,l.setUint16(u,0,!0),u+=2,c}function jd(){return!/\bElectron\//.test(navigator.userAgent)}async function $n(n,e){const t=jd()?window.showSaveFilePicker:void 0;if(t)try{const o=await t.call(window,{suggestedName:n}),a=await o.createWritable();return await a.write(await e()),await a.close(),`Saved to ${o.name}`}catch(o){if(o.name==="AbortError")return"Cancelled by user"}const i=await e(),s=URL.createObjectURL(i),r=document.createElement("a");return r.href=s,r.download=n,r.click(),URL.revokeObjectURL(s),`Downloaded ${n}`}async function PM(n,e="text/plain"){const t=jd()?window.showDirectoryPicker:void 0;if(t)try{const i=await t.call(window);for(const s of n){const o=await(await i.getFileHandle(s.name,{create:!0})).createWritable();await o.write(new Blob([s.text],{type:e})),await o.close()}return`Saved ${n.length} files to folder "${i.name}"`}catch(i){if(i.name==="AbortError")return"Cancelled by user"}for(const i of n){const s=URL.createObjectURL(new Blob([i.text],{type:e})),r=document.createElement("a");r.href=s,r.download=i.name,r.click(),await new Promise(o=>window.setTimeout(o,50)),URL.revokeObjectURL(s)}return`Downloaded ${n.length} files (the browser may ask permission for multiple downloads)`}function Ho(n){const e=[];return n.updateMatrixWorld(!0),n.traverse(t=>{const i=t;if(!i.isMesh)return;let s=t;for(;s;){if(!s.visible)return;s=s.parent}e.push(i)}),e}function ai(){const n=new Date,e=t=>String(t).padStart(2,"0");return`${n.getFullYear()}${e(n.getMonth()+1)}${e(n.getDate())}_${e(n.getHours())}${e(n.getMinutes())}${e(n.getSeconds())}`}function qd(n,e){let t=0;for(const a of n){const c=a.geometry.getIndex();t+=(c?c.count:a.geometry.getAttribute("position").count)/3}const i=new ArrayBuffer(84+t*50),s=new DataView(i),r=new Uint8Array(i);for(let a=0;a<e.length&&a<79;a+=1)r[a]=e.charCodeAt(a);s.setUint32(80,t,!0);let o=84;for(const a of n){const c=a.geometry,l=c.getAttribute("position"),u=c.getIndex(),h=a.matrixWorld,d={x:0,y:0,z:0};for(let p=0;p<(u?u.count:l.count);p+=3){const g=G=>{const se=u?u.getX(p+G):p+G;d.x=l.getX(se),d.y=l.getY(se),d.z=l.getZ(se);const re=h.elements;return[re[0]*d.x+re[4]*d.y+re[8]*d.z+re[12],re[1]*d.x+re[5]*d.y+re[9]*d.z+re[13],re[2]*d.x+re[6]*d.y+re[10]*d.z+re[14]]},[_,m,f]=g(0),[y,v,x]=g(1),[T,M,R]=g(2),P=y-_,S=v-m,E=x-f,C=T-_,U=M-m,H=R-f;let O=S*H-E*U,z=E*C-P*H,X=P*U-S*C;const q=Math.hypot(O,z,X)||1;O/=q,z/=q,X/=q,s.setFloat32(o,O,!0),o+=4,s.setFloat32(o,z,!0),o+=4,s.setFloat32(o,X,!0),o+=4,s.setFloat32(o,_,!0),o+=4,s.setFloat32(o,m,!0),o+=4,s.setFloat32(o,f,!0),o+=4,s.setFloat32(o,y,!0),o+=4,s.setFloat32(o,v,!0),o+=4,s.setFloat32(o,x,!0),o+=4,s.setFloat32(o,T,!0),o+=4,s.setFloat32(o,M,!0),o+=4,s.setFloat32(o,R,!0),o+=4,s.setUint16(o,0,!0),o+=2}}return i}function LM(n,e=`cycloidal_assembly_${ai()}.stl`){const t=Ho(n);if(t.length===0)return Promise.reject(new Error('No visible parts to export (try "Show all" first)'));const i=`Cycloidal gearbox binary STL - ${t.length} parts - 1 unit = 1 mm`;return $n(e,()=>new Blob([qd(t,i)],{type:"model/stl"}))}const IM=/^plates\[(\d+)\]$/,DM=/^(.+)\[\d+\]$/;function NM(n){const e=IM.exec(n);if(e)return`plate_${Number(e[1])+1}`;const t=DM.exec(n)?.[1]??n;return Td[t]?.exportName??t.replace(/[^A-Za-z0-9._-]+/g,"_")}async function FM(n,e={}){const t=new Map;for(const s of n){const r=NM(s.name),o=t.get(r);o?o.push(s):t.set(r,[s])}const i=[...t].map(([s,r])=>({path:`${s}.stl`,data:new Uint8Array(qd(r,`Cycloidal gearbox part: ${s} - 1 unit = 1 mm`))}));return Kd(i,e)}function UM(n,e=`cycloidal_assembly_${ai()}_parts_stl.zip`){const t=Ho(n);return t.length===0?Promise.reject(new Error('No visible parts to export (try "Show all" first)')):$n(e,async()=>new Blob([await FM(t)],{type:"application/zip"}))}function OM(n,e=`cycloidal_assembly_${ai()}.obj`){const t=Ho(n);return t.length===0?Promise.reject(new Error('No visible parts to export (try "Show all" first)')):$n(e,()=>{const i=[`# Cycloidal gearbox OBJ - ${t.length} parts, 1 unit = 1 mm`,`# exported from web_viewer (${new Date().toISOString()})`];let s=1;for(const r of t){const o=r.geometry,a=o.getAttribute("position"),c=o.getAttribute("normal"),u=r.matrixWorld.elements;i.push(`o ${r.name}`);for(let p=0;p<a.count;p+=1){const g=a.getX(p),_=a.getY(p),m=a.getZ(p);i.push(`v ${u[0]*g+u[4]*_+u[8]*m+u[12]} ${u[1]*g+u[5]*_+u[9]*m+u[13]} ${u[2]*g+u[6]*_+u[10]*m+u[14]}`)}if(c)for(let p=0;p<c.count;p+=1)i.push(`vn ${c.getX(p)} ${c.getY(p)} ${c.getZ(p)}`);const h=o.getIndex(),d=h?h.count:a.count;for(let p=0;p<d;p+=3){const g=(h?h.getX(p):p)+s,_=(h?h.getX(p+1):p+1)+s,m=(h?h.getX(p+2):p+2)+s;i.push(c?`f ${g}//${g} ${_}//${_} ${m}//${m}`:`f ${g} ${_} ${m}`)}s+=a.count}return new Blob([i.join(`
`)],{type:"text/plain"})})}function BM(n,e=`cycloidal_assembly_${ai()}.glb`){return $n(e,()=>new Promise((t,i)=>{new vo().parse(n,s=>{t(new Blob([s],{type:"model/gltf-binary"}))},s=>i(new Error(`GLB export failed: ${String(s)}`)),{binary:!0,onlyVisible:!0})}))}async function kM(n,e=`cycloidal_view_${ai()}.png`){const t=await new Promise((i,s)=>{n.domElement.toBlob(r=>{r?i(r):s(new Error("Failed to capture the image"))},"image/png")});if(t.size===0)throw new Error("Got a 0-byte image — renderer must use preserveDrawingBuffer: true");return $n(e,()=>t)}const zM="http://schemas.microsoft.com/3dmanufacturing/core/2015/02",HM=`<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>
</Types>`,GM=`<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>
</Relationships>`;function ph(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function Ba(n){return String(Number(n.toFixed(4)))}function VM(n){const t=(Array.isArray(n.material)?n.material[0]:n.material)?.color;return!t||typeof t.getHexString!="function"?null:`#${t.getHexString().toUpperCase()}`}function WM(n){const e=[];e.push('<?xml version="1.0" encoding="UTF-8"?>'),e.push(`<model unit="millimeter" xml:lang="en-US" xmlns="${zM}">`),e.push('<metadata name="Title">CYROACT Version 0.0.1 (23.September.2026)</metadata>'),e.push('<metadata name="Application">CYROACT - Cycloidal Robotic Actuation Technology (web standalone)</metadata>'),e.push("<resources>");const t=n.map(s=>VM(s)),i=t.some(s=>s!==null);if(i){e.push('<basematerials id="1">');for(let s=0;s<n.length;s+=1)e.push(`<base name="${ph(n[s].name)}" displaycolor="${t[s]??"#CCCCCC"}"/>`);e.push("</basematerials>")}for(let s=0;s<n.length;s+=1){const r=n[s],o=r.geometry.getAttribute("position");if(!o)continue;const a=r.geometry.getIndex(),c=r.matrixWorld.elements,l=Math.floor((a?a.count:o.count)/3),u=i?` pid="1" pindex="${s}"`:"";e.push(`<object id="${s+1}" type="model" name="${ph(r.name)}"${u}>`),e.push("<mesh><vertices>");for(let h=0;h<o.count;h+=1){const d=o.getX(h),p=o.getY(h),g=o.getZ(h),_=c[0]*d+c[4]*p+c[8]*g+c[12],m=c[1]*d+c[5]*p+c[9]*g+c[13],f=c[2]*d+c[6]*p+c[10]*g+c[14];e.push(`<vertex x="${Ba(_)}" y="${Ba(m)}" z="${Ba(f)}"/>`)}e.push("</vertices><triangles>");for(let h=0;h<l;h+=1){const d=a?a.getX(h*3):h*3,p=a?a.getX(h*3+1):h*3+1,g=a?a.getX(h*3+2):h*3+2;e.push(`<triangle v1="${d}" v2="${p}" v3="${g}"/>`)}e.push("</triangles></mesh>"),e.push("</object>")}e.push("</resources>"),e.push("<build>");for(let s=0;s<n.length;s+=1)e.push(`<item objectid="${s+1}"/>`);return e.push("</build>"),e.push("</model>"),e.join(`
`)}async function $M(n,e={}){const t=new TextEncoder,i=[{path:"[Content_Types].xml",data:t.encode(HM)},{path:"_rels/.rels",data:t.encode(GM)},{path:"3D/3dmodel.model",data:t.encode(WM(n))}];return Kd(i,e)}function XM(n,e=`cycloidal_assembly_${ai()}.3mf`){const t=Ho(n);return t.length===0?Promise.reject(new Error('No visible parts to export (try "Show all" first)')):$n(e,async()=>new Blob([await $M(t)],{type:"model/3mf"}))}function YM(n){const e=new vn;e.makeEmpty();let t=!1;for(const i of n)i.isEmpty()||(e.union(i),t=!0);return t?e:new vn}const ka=1e-9;function KM(n){const e=Ut(n),t=ue(n,"Rm",2.5),i=ue(n,"e",2),s=be(n,"sleeve_inner")??t+3,r=t+gn(n),o=i+s<=r+ka,a=i+r<=s+ka,c=i>=s+r-ka;if(o||!a&&!c)return null;const l=[];for(let u=0;u<e.numPlates;u+=1){const h=Id(u,e.numPlates),d=Yt(ct(s),i*Math.cos(h),i*Math.sin(h));l.push(mn(Ld(e,u),[c?{contour:d,thickness:e.plateThickness}:{contour:d,holes:[ct(r)],thickness:e.plateThickness}]))}return Ft(l)}const jM=10,qM=5;function ZM(n,e){const t=fc(n),i=be(n,"end_plate_hight")??jM,s=gn(n),r=Math.trunc(ue(n,"pin_fig",0));return{outerRadius:ue(n,"outer_housing_radius",54),boreRadius:(be(n,"wide_or")??30)+s,thickness:i,zStart:e==="output"?t-i:-t,cboreRadius:ue(n,"D",80)/2-ue(n,"p",5),cboreDepth:qM,pins:r===0?Di(Math.trunc(ue(n,"N",10)),ue(n,"D",80)/2,(be(n,"housing_pins")??ue(n,"d",10)/2)+.1+s):[]}}function Zd(n,e){const t=ZM(n,e),i=mc(n),s=Di(i.count,i.boltBc,i.holeRadius+gn(n)),r=t.pins,o={x:0,y:0,radius:t.boreRadius},a={x:0,y:0,radius:t.cboreRadius},c=Math.min(Math.max(t.cboreDepth,0),t.thickness),l=t.cboreRadius>t.boreRadius+1e-9&&c>1e-12;let u;return l?c>=t.thickness-1e-12?u=[{outer:t.outerRadius,holes:[a,...s,...r],thickness:t.thickness}]:e==="output"?u=[{outer:t.outerRadius,holes:[a,...s,...r],thickness:c},{outer:t.outerRadius,holes:[o,...s,...r],thickness:t.thickness-c}]:u=[{outer:t.outerRadius,holes:[o,...s,...r],thickness:t.thickness-c},{outer:t.outerRadius,holes:[a,...s,...r],thickness:c}]:u=[{outer:t.outerRadius,holes:[o,...s,...r],thickness:t.thickness}],pr(t.zStart,u)}function JM(n){return Zd(n,"output")}function QM(n){return Zd(n,"input")}function eE(n){if(!Cs(n.show_output_pins))return null;const e=Wb(n),t=gn(n),i={x:0,y:0,radius:e.boreRadius+t},s=Di(e.pinCount,e.pinBc,e.pinRadius+t),r=[{outer:e.outerOuterRadius,holes:[i],thickness:e.outerHeight},{outer:e.innerOuterRadius,holes:[i,...s],thickness:e.innerHeight}];return pr(e.zStart,r)}function tE(n){const e=ue(n,"Rm",2.5),t=be(n,"fpmi_r24")??24,i=be(n,"fpmi_r2")??2,s=be(n,"fpmi_bcd")??8.5,r=Math.max(0,Math.trunc(be(n,"fpmi_hole_count")??6)),o=Math.max(be(n,"fpmi_high01")??3,0),a=Math.max(be(n,"fpmi_high02")??2,0),c=e,l=be(n,"offset_drive_high01")??5,u=be(n,"offset_drive_high02")??4,h=Math.min(Math.max(be(n,"offset_drive_outer")??12,c+1),t-1),{inputZ0:d}=Ut(n),g=d-(l+u)-(o+a),_=gn(n),m={x:0,y:0,radius:c+_},f=Di(r,s,i+_),y=[{outer:t,holes:[m,...f],thickness:o},{outer:h,holes:[m,...f],thickness:a}];return pr(g,y)}function nE(n){const e=ue(n,"Rd",20),t=ue(n,"p",5),i=ue(n,"Rm",2.5),s=be(n,"radius_two")??e+t-1,r=be(n,"fp_out_thickness")??5,o=i+ue(n,"e",2)+3,a=gn(n);let c=(be(n,"radius_one")??(be(n,"sleeve_outer")??o)+1)+a,l=be(n,"fp_out_r14_depth")??2;const u=i+a,h=Math.max(0,Math.trunc(be(n,"fp_out_hole_count")??6)),d=be(n,"fp_out_hole_pitch")??18,p=(be(n,"fp_out_hole_radius")??2.5)+a;c=Math.max(c,u+1),c=Math.min(c,s-1),l=Math.min(Math.max(l,0),r);const g=Ut(n).outputZ0+fr(n).thickness,_=Di(h,d,p,Math.PI/6),m=[];if(l>1e-6){m.push({outer:s,holes:[{x:0,y:0,radius:c},..._],thickness:l});const f=r-l;f>1e-12&&m.push({outer:s,holes:[{x:0,y:0,radius:u},..._],thickness:f})}else m.push({outer:s,holes:[{x:0,y:0,radius:u},..._],thickness:r});return pr(g,m)}function yi(n,e,t){const i=new Float64Array(t);if(t<=0)return i;if(t===1)return i[0]=n,i;const s=(e-n)/(t-1);for(let r=0;r<t;r+=1)i[r]=r*s+n;return i[t-1]=e,i}function Jd(n,e,t,i,s){const r=Number(n),o=Number(e),a=Number(t),c=Number(i),l=(r+o)/o,u=new Float64Array(s.length),h=new Float64Array(s.length);for(let d=0;d<s.length;d+=1){const p=s[d],g=Math.cos(p),_=Math.sin(p),m=Math.cos(l*p),f=Math.sin(l*p),y=(r+o)*g-a*m,v=(r+o)*_-a*f,x=(r+o)*(-_+a/o*f),T=(r+o)*(g-a/o*m),M=Math.sqrt(x*x+T*T);u[d]=y+c/M*-T,h[d]=v+c/M*x}return{x:u,y:h}}function Qd(n,e,t,i,s){const r=Number(n),o=Number(e),a=Number(t),c=Number(i),l=r+o,u=l/o,h=u*(l/(u+1)),d=l/(u+1),p=(h+d)/d,g=new Float64Array(s.length),_=new Float64Array(s.length);for(let m=0;m<s.length;m+=1){const f=s[m],y=Math.cos(f),v=Math.sin(f),x=Math.cos(p*f),T=Math.sin(p*f),M=(h+d)*y-a*x,R=(h+d)*v-a*T,P=(h+d)*(-v+a/d*T),S=(h+d)*(y-a/d*x),E=Math.sqrt(P*P+S*S);g[m]=M+c/E*-S,_[m]=R+c/E*P}return{x:g,y:_}}function ep(n,e,t){const i=n.length,s=new Float64Array(i);for(let u=1;u<i;u+=1)s[u]=s[u-1]+Math.hypot(n[u]-n[u-1],e[u]-e[u-1]);const r=s[i-1],o=new Float64Array(t),a=new Float64Array(t),c=r/t;let l=0;for(let u=0;u<t;u+=1){const h=u*c;for(;l+1<i-1&&s[l+1]<=h;)l+=1;const d=s[l],p=s[l+1],g=p>d?(h-d)/(p-d):0;o[u]=n[l]+(n[l+1]-n[l])*g,a[u]=e[l]+(e[l+1]-e[l])*g}return{x:o,y:a}}function iE(n,e,t){const i=e.length,s=Float64Array.from(n),r=Float64Array.from(e),o=Float64Array.from(t);for(let l=0;l<i;l+=1){let u=l,h=Math.abs(s[l*i+l]);for(let p=l+1;p<i;p+=1){const g=Math.abs(s[p*i+l]);g>h&&(h=g,u=p)}if(h<=0)return null;if(u!==l){for(let _=l;_<i;_+=1){const m=s[l*i+_];s[l*i+_]=s[u*i+_],s[u*i+_]=m}const p=r[l];r[l]=r[u],r[u]=p;const g=o[l];o[l]=o[u],o[u]=g}const d=s[l*i+l];for(let p=l+1;p<i;p+=1){const g=s[p*i+l]/d;if(g!==0){for(let _=l;_<i;_+=1)s[p*i+_]=s[p*i+_]-g*s[l*i+_];r[p]=r[p]-g*r[l],o[p]=o[p]-g*o[l]}}}const a=new Float64Array(i),c=new Float64Array(i);for(let l=i-1;l>=0;l-=1){let u=r[l],h=o[l];for(let p=l+1;p<i;p+=1)u-=s[l*i+p]*a[p],h-=s[l*i+p]*c[p];const d=s[l*i+l];a[l]=u/d,c[l]=h/d}return{mx:a,my:c}}function tp(n,e,t){const i=n.length;if(i<4||t<3)return null;const s=new Float64Array(i+1);for(let M=1;M<i;M+=1)s[M]=s[M-1]+Math.hypot(n[M]-n[M-1],e[M]-e[M-1]);s[i]=s[i-1]+Math.hypot(n[0]-n[i-1],e[0]-e[i-1]);const r=new Float64Array(i);for(let M=0;M<i;M+=1)if(r[M]=(M+1<i?s[M+1]:s[i])-s[M],!(r[M]>1e-12))return null;const o=s[i],a=new Float64Array(4);for(let M=0;M<4;M+=1){let R=1;for(let P=0;P<4;P+=1)P!==M&&(R*=s[M]-s[P]);a[M]=1/R}const c=new Float64Array(4);let l=0;for(let M=1;M<4;M+=1)l+=1/(s[0]-s[M]);c[0]=l;for(let M=1;M<4;M+=1)c[M]=a[M]/a[0]/(s[0]-s[M]);let u=0,h=0;for(let M=0;M<4;M+=1)u+=n[M]*c[M],h+=e[M]*c[M];const d=new Float64Array(i*i),p=new Float64Array(i),g=new Float64Array(i);d[0]=1,p[0]=u,g[0]=h;for(let M=1;M<i;M+=1){const R=M+1<i?M+1:0;d[M*i+M-1]=r[M],d[M*i+M]=2*(r[M]+r[M-1]),d[M*i+R]=r[M-1];const P=n[M]-n[M-1],S=e[M]-e[M-1],E=n[R]-n[M],C=e[R]-e[M];p[M]=3*(r[M]*P/r[M-1]+r[M-1]*E/r[M]),g[M]=3*(r[M]*S/r[M-1]+r[M-1]*C/r[M])}const _=iE(d,p,g);if(_===null)return null;const{mx:m,my:f}=_,y=new Float64Array(t),v=new Float64Array(t),x=o/t;let T=0;for(let M=0;M<t;M+=1){const R=M*x;for(;T<i-1&&s[T+1]<=R;)T+=1;const P=T,S=P+1<i?P+1:0,E=r[P],C=(R-s[P])/E,U=C*C,H=(1-C)*(1-C)*(1+2*C),O=C*(1-C)*(1-C),z=U*(3-2*C),X=U*(C-1);y[M]=H*n[P]+O*E*m[P]+z*n[S]+X*E*m[S],v[M]=H*e[P]+O*E*f[P]+z*e[S]+X*E*f[S]}return{x:y,y:v}}const sE=1440,rE=720,fh=2048,oE=2*Math.PI/No;function cr(n){return Math.max(1,Math.ceil(n/oE-1e-9))}function Mc(n){const e=Math.trunc(ue(n,"num_plates",1)),t=ue(n,"plate_thickness",5),i=ue(n,"spacer_ring",1);return e*t+(e-1)*i}function np(n){return Math.max(-1,Math.min(1,n))}function js(n,e){return{x:n*Math.cos(e),y:n*Math.sin(e)}}function aE(n,e,t,i){const s=(e*e+n*n-t*t)/(2*e*n),r=Math.acos(np(s)),o=Math.atan2(n*Math.sin(r),n*Math.cos(r)-e),a=2*Math.PI/i,c=a-2*r,l=2*o;if(!(c>0)||!(l>0))return null;const u=cr(c),h=cr(l),d=[];for(let p=0;p<i;p+=1){const g=p*a,_=g+a;for(let f=0;f<=u;f+=1)p>0&&f===0||d.push(js(n,g+r+c*f/u));const m=js(e,_);for(let f=1;f<=h;f+=1){if(p===i-1&&f===h)continue;const y=-o+l*f/h;d.push({x:m.x+t*Math.cos(_+y),y:m.y+t*Math.sin(_+y)})}}return d}const $l=1e-9;function lE(n,e,t,i,s,r,o){const a=t-n,c=i-e,l=n-s,u=e-r,h=a*a+c*c;if(h===0)return[];const d=2*(l*a+u*c),p=l*l+u*u-o*o,g=d*d-4*h*p;if(!(g>0))return[];const _=Math.sqrt(g),m=[];for(const f of[(-d-_)/(2*h),(-d+_)/(2*h)])f>$l&&f<1-$l&&m.push(f);return m}function mh(n,e){const t=n.x-e.x,i=n.y-e.y;return t*t+i*i<e.radius*e.radius}function gh(n){let e=0;const t=[];for(let s=1;s<n.length;s+=1){const r=Math.hypot(n[s].x-n[s-1].x,n[s].y-n[s-1].y);t.push(r),e+=r}let i=e/2;for(let s=0;s<t.length;s+=1){const r=t[s];if(i<=r||s===t.length-1){const o=r>0?i/r:0;return{x:n[s].x+(n[s+1].x-n[s].x)*o,y:n[s].y+(n[s+1].y-n[s].y)*o}}i-=r}return n[0]}function cE(n,e){const t=[];for(let i=0;i<n.length;i+=1){const s=n[i],r=n[(i+1)%n.length];for(const o of lE(s.x,s.y,r.x,r.y,e.x,e.y,e.radius))t.push({seg:i,t:o,point:{x:s.x+(r.x-s.x)*o,y:s.y+(r.y-s.y)*o}})}return t.length===0?t:t.length!==2?null:(t.sort((i,s)=>i.seg-s.seg||i.t-s.t),t)}function _h(n,e,t){const i=[e.point];let s=e.seg;for(;s!==t.seg;)s=(s+1)%n.length,i.push(n[s]);return i.push(t.point),i}function uE(n){const e=n%(2*Math.PI);return e<0?e+2*Math.PI:e}function hE(n,e,t){const i=_h(n,t[0],t[1]),s=_h(n,t[1],t[0]),r=!mh(gh(i),e),o=!mh(gh(s),e);if(r===o)return null;const a=r?i:s,c=a[0],l=a[a.length-1],u=Math.atan2(c.y-e.y,c.x-e.x),h=Math.atan2(l.y-e.y,l.x-e.x),d=uE(h-u),p={x:e.x+e.radius*Math.cos(u+d/2),y:e.y+e.radius*Math.sin(u+d/2)},g={x:e.x+e.radius*Math.cos(h+(2*Math.PI-d)/2),y:e.y+e.radius*Math.sin(h+(2*Math.PI-d)/2)},_=!_o(p,n),m=!_o(g,n);if(_===m)return null;const f=_?d:2*Math.PI-d,y=_?-1:1,v=cr(f),x=[...a];for(let T=1;T<v;T+=1){const M=h+y*f*T/v;x.push({x:e.x+e.radius*Math.cos(M),y:e.y+e.radius*Math.sin(M)})}return x}function dE(n,e){let t=null;for(let s=0;s<n.length;s+=1){const r=cE(n[s],e);if(r===null)return null;if(r.length>0){if(t!==null)return null;t={index:s,crossings:[r[0],r[1]]}}}if(t===null){for(const s of n)if(_o({x:e.x,y:e.y},s))return n;return[...n,Yt(ct(e.radius),e.x,e.y)]}const i=hE(n[t.index],e,t.crossings);return i===null?null:n.map((s,r)=>r===t.index?i:s)}function Ec(n,e){let t=n.map(i=>[...i]);for(const i of e){const s=dE(t,i);if(s===null)return null;t=s}return t}function Sc(n,e){const{count:t,boltBc:i,holeRadius:s}=mc(n),r=s+gn(n);return t<1?[]:!(i>0)||!(r>0)||i+r>e-$l?null:Di(t,i,r)}function pE(n){const e=ue(n,"N",10),t=ue(n,"D",80)/2,i=Math.max(3,Math.trunc(e)),s=ue(n,"outer_housing_radius",54),r=Mc(n);if(!(r>0)||!(t>0))return null;const o=ue(n,"d",10),a=be(n,"housing_pins")??o*.5,c=be(n,"offset_outer_pins")??a;if(!(c>0))return null;let l=be(n,"inner_housing_radius")??t;Math.abs(t-c)<l&&l<t+c||(l=t);const u=2*t*Math.sin(Math.PI/i);if(2*c>=u)return null;const h=t+1.5;if(!(s>h)||!(t+c<s))return null;let d;if(t+c<=h+1e-9)d=ct(h);else{const _=l<=h?h:l,m=aE(_,t,c,i);if(m===null)return null;d=m}const p=Sc(n,s);if(p===null)return null;const g=Ec([d],p);return g===null?null:mn(-r/2,[{contour:ct(s),holes:g,thickness:r}])}function fE(n){const e=ue(n,"N",10),t=ue(n,"D",80)/2,i=ue(n,"e",2),s=ue(n,"outer_housing_radius",54),r=Mc(n),o=t/e,a=ue(n,"d",10)/2;if(!(r>0)||!(o>0)||!(s>0))return null;const c=(e-1)*(t/e),l=a-i,u=yi(0,2*Math.PI,sE),h=Qd(c,o,i,l,u),d=ep(h.x,h.y,rE),p=tp(d.x,d.y,fh);if(p===null)return null;const g=[];let _=1/0,m=0;for(let v=0;v<fh;v+=1){const x=p.x[v],T=p.y[v],M=Math.hypot(x,T);_=Math.min(_,M),m=Math.max(m,M),g.push({x,y:T})}if(!(_>1e-6)||!(m<s-1e-6))return null;const f=Sc(n,s);if(f===null)return null;const y=Ec([g],f);return y===null?null:mn(-r/2,[{contour:ct(s),holes:y,thickness:r}])}function mE(n,e,t){const i=2*Math.PI/t,s=Math.acos(np((2*n*n-e*e)/(2*n*n))),r=i-2*s;if(!(r>0))return null;const o=js(n,s),a=Math.atan2(o.y,o.x-n),c=Math.atan2(-o.y,o.x-n);let l=c-a;l<=0&&(l+=2*Math.PI);const u=cr(r),h=cr(l),d=[];for(let p=0;p<t;p+=1){const g=p*i;for(let f=0;f<=u;f+=1)p>0&&f===0||d.push(js(n,g+s+r*f/u));const _=g+i,m=js(n,_);for(let f=1;f<=h;f+=1){if(p===t-1&&f===h)continue;const y=_+c-l*f/h;d.push({x:m.x+e*Math.cos(y),y:m.y+e*Math.sin(y)})}}return d}function gE(n){const e=Math.trunc(ue(n,"N",10)),t=ue(n,"D",80)/2,i=ue(n,"d",10)/2,s=ue(n,"outer_housing_radius",54),r=Mc(n);if(!(e>=2)||!(t>0)||!(i>0)||!(r>0)||!(s>t+i)||2*i>=2*t*Math.sin(Math.PI/e))return null;const o=mE(t,i,e);if(o===null)return null;const a=Sc(n,s);if(a===null)return null;const c=Ec([o],a);return c===null?null:mn(-r/2,[{contour:ct(s),holes:c,thickness:r}])}function _E(n){const{count:e,boltBc:t,screwRadius:i}=mc(n);if(e<=0||i<=0)return null;const s=fc(n),r=-(s+2.5),o=2*(s+2.5),a=[];for(let c=0;c<e;c+=1){const l=2*c*Math.PI/e;a.push(mn(r,[{contour:Yt(ct(i),t*Math.cos(l),t*Math.sin(l)),thickness:o}]))}return Ft(a)}function xE(n){const e=Math.trunc(ue(n,"N",10)),t=ue(n,"D",80)/2,i=be(n,"housing_pins")??ue(n,"d",10)/2;if(e<=0||i<=0)return null;const s=fc(n)*2,r=-s/2,o=[];for(let a=0;a<e;a+=1){const c=2*a*Math.PI/e;o.push(mn(r,[{contour:Yt(ct(i),t*Math.cos(c),t*Math.sin(c)),thickness:s}]))}return Ft(o)}function yE(n){const e=ue(n,"Rm",2.5),{zStart:t,zEnd:i}=Vb(n);return mn(t,[{contour:ct(e),thickness:i-t}])}function ip(n){const e=ue(n,"Rm",2.5),t=Math.max(be(n,"input_inner_bearing")??e,e+1),i=Math.max(be(n,"offset_drive_outer")??12,e+1),s=be(n,"offset_drive_high01")??5,r=be(n,"offset_drive_high02")??4;return{bore:e,rInner:t,rOuter:i,hInner:s,hOuter:r}}function bE(n){const{bore:e,rInner:t,rOuter:i,hInner:s,hOuter:r}=ip(n),o=Ut(n).outputZ0,a=e+gn(n);return Rd(o,[{outer:t,inner:a,thickness:s},{outer:i,inner:a,thickness:r}])}function vE(n){const{bore:e,rInner:t,rOuter:i,hInner:s,hOuter:r}=ip(n),o=Ut(n).inputZ0-s-r,a=e+gn(n);return Rd(o,[{outer:i,inner:a,thickness:r},{outer:t,inner:a,thickness:s}])}function ME(n){if(!Cs(n.show_output_pins))return null;const e=Ut(n),t=Math.trunc(ue(n,"n",6)),i=ue(n,"Rd",20),s=be(n,"output_pins")??ue(n,"p",5);if(t<=0||s<=0)return null;const r=Math.max(5,e.plateThickness),o=e.inputZ0-r,a=e.outputZ0+r-o,c=[];for(let l=0;l<t;l+=1){const u=2*l*Math.PI/t;c.push(mn(o,[{contour:Yt(ct(s),i*Math.cos(u),i*Math.sin(u)),thickness:a}]))}return Ft(c)}const EE=1440,SE=48,xh=2048;function wE(n){const e=Math.trunc(ue(n,"num_plates",1));if(e<=0)return[];const t=ue(n,"N",10),i=ue(n,"Rd",20),s=ue(n,"p",5),r=ue(n,"e",2),o=ue(n,"plate_thickness",5);if(!(o>0)||!(t>=2))return null;const a=ue(n,"D",80)/2,c=a/t,l=(t-1)*(a/t),u=ue(n,"d",10)/2,h=ue(n,"clearance",.5),d=u+h;if(!(c>0)||!(d>0))return null;const p=yi(0,2*Math.PI,EE),g=Jd(l,c,r,d,p),_=ep(g.x,g.y,SE),m=tp(_.x,_.y,xh);if(m===null)return null;const f=[];for(let E=0;E<xh;E+=1)f.push({x:m.x[E],y:m.y[E]});const y=ue(n,"Rm",2.5),v=(be(n,"sleeve_outer")??y+r+3)+gn(n);if(!(v>0))return null;const x=Cs(n.show_output_pins),T=Math.trunc(ue(n,"n",6)),M=s+r;let R=v;if(x&&T>0){if(!(M>0)||i-(v+M)<1e-9||T>=2&&2*i*Math.sin(Math.PI/T)-2*M<1e-9)return null;R=Math.max(R,i+M)}let P=1/0;for(const E of f){const C=Math.hypot(E.x,E.y);C<P&&(P=C)}if(!(R<P-1e-6))return null;const S=[];for(let E=0;E<e;E+=1){const C=E*(2*Math.PI/e),U=3*Math.PI/(t-1)-Math.PI/3+C/(t-1),H=[ct(v)];if(x)for(let O=0;O<T;O+=1){const z=2*O*Math.PI/T+U;H.push(Yt(ct(M),i*Math.cos(z),i*Math.sin(z)))}S.push(mn(0,[{contour:f,holes:H,thickness:o}]))}return S}function TE(n){const e=fr(n),t=ue(n,"Rd",20),i=gn(n),s={x:0,y:0,radius:e.boreRadius+i},r=[s];if(Cs(n.show_output_pins)){const a=Math.max(0,Math.trunc(ue(n,"n",6))),c=be(n,"output_pins")??ue(n,"p",5);r.push(...Di(a,t,c+i))}const o=[{outer:e.bottomOuterRadius,holes:r,thickness:e.bottomHeight},{outer:e.topOuterRadius,holes:[s],thickness:e.topHeight}];return pr(Ut(n).outputZ0,o)}const AE=wE,RE=Object.freeze({ring_pin_bearing_outer_ring:xv,ring_pin_bearing_balls:yv,output_pin_bearing_outer_ring:wv,output_pin_bearing_balls:Tv}),CE=Object.freeze({input_bearing_outer_ring:ev,input_bearing_balls:tv,input_bearing_inner_ring:nv,shaft:yE,eccentric_sleeves:KM,bearing_outer_ring:Kb,bearing_balls:Qb,bearing_inner_ring:jb,output_bearing_outer_ring:iv,output_bearing_balls:sv,output_bearing_inner_ring:rv,offset_drive1:bE,offset_drive2:vE,wide_bearing_top_outer_ring:ov,wide_bearing_top_balls:av,wide_bearing_top_inner_ring:lv,wide_bearing_bottom_outer_ring:cv,wide_bearing_bottom_balls:uv,wide_bearing_bottom_inner_ring:hv,output_flange:TE,flange_plate_input:eE,flange_plate_output:nE,flange_plate_motor_input:tE,end_plate_output:JM,end_plate_input:QM,housing_bolts:_E,out_pins:ME,housing_pins:xE,ring_pin_spacers:mv,ring_pin_bearing_outer_ring:gv,ring_pin_bearing_balls:_v,ring_pin_bearing_inner_ring:bv,out_pin_spacers:vv,output_pin_bearing_outer_ring:Mv,output_pin_bearing_balls:Ev,output_pin_bearing_inner_ring:Sv,housing:pE,housing_lobed:fE,housing_with_pins:gE});function yh(n){return{color:n.resolvedColor,material:n.material,smoothShading:n.smoothShading,opacity:n.opacity}}function PE(n,e,t,i=1){const s=e?Sd[e]:void 0;return s?new Hm({color:n,metalness:s.metallic,roughness:s.roughness,flatShading:!t,transparent:i<1,opacity:i,depthWrite:i>=1,envMapIntensity:1}):new mo({color:n,flatShading:!t,transparent:i<1,opacity:i,depthWrite:i>=1})}function LE(n,e,t,i,s,r){const o=PE(r.color,r.material,r.smoothShading,r.opacity),a=new Ht(e,o);return a.name=n,a.castShadow=!0,a.receiveShadow=!0,{object:a,box:t,triangles:i,vertices:s}}function IE(n,e,t){const i=new Zt;i.setAttribute("position",new Nt(e.positions,3)),i.setAttribute("normal",new Nt(e.normals,3)),i.setIndex(new sc(e.indices,1));const s=Gb(e),r=new vn(new D(s.min[0],s.min[1],s.min[2]),new D(s.max[0],s.max[1],s.max[2]));return LE(n,i,r,e.triangleCount,e.vertexCount,t)}function bh(){return new Promise(n=>{setTimeout(n,0)})}const vh=6;async function DE(n){const e=performance.now(),t=n.onProgress??(()=>{}),i=n.params,s=n.pinFig??0;t("Building geometry (TS)...");const r=new bi;r.name="assembly";const o=new Map,a=new Map,c=[],l=[];let u=0,h=0;const d=(_,m,f)=>{const y=IE(_,m,f);o.set(_,y.object),a.set(_,y.box),u+=y.triangles,h+=y.vertices,t(`Building ${_}: ${y.triangles.toLocaleString("en-US")} triangles`)};let p=0;for(const _ of Ci){const m=RE[_.key];if(m){const v=m(i);if(v===null||v.length===0){c.push(_.key);continue}hs(_,s)||l.push(_.key);for(let x=0;x<v.length;x+=1)d(`${_.key}[${x}]`,v[x],yh(_)),(p+=1)>=vh&&(p=0,await bh());continue}const f=CE[_.key],y=f?f(i):null;if(y===null){c.push(_.key);continue}hs(_,s)||l.push(_.key),d(_.key,y,yh(_)),(p+=1)>=vh&&(p=0,await bh())}const g=AE(i);if(g===null)c.push(Pi),t("Skipping plates (this parameter set cannot build them)");else for(let _=0;_<g.length;_+=1)d(`${Pi}[${_}]`,g[_],{color:Do(_),material:Mi.material,smoothShading:Mi.smoothShading,opacity:Mi.opacity});for(const _ of o.values())r.add(_);return{group:r,meshes:o,boxes:a,totalTriangles:u,totalVertices:h,skippedByParams:c,hiddenByPinFig:l,elapsedMs:Math.round(performance.now()-e)}}function Xl(n){return YM(n.boxes.values())}const NE=.35,FE=13204298,Mh=400,za=200,Eh=13421772,UE=30,Sh=80;function OE(n,e){const t=new bi,i=new xs({colorWrite:!1,depthWrite:!1,depthTest:!1,stencilWrite:!0,stencilFunc:co,clippingPlanes:[e]});i.side=Kt,i.stencilFail=Xo,i.stencilZFail=Xo,i.stencilZPass=Xo;const s=new Ht(n,i);s.renderOrder=1,t.add(s);const r=new xs({colorWrite:!1,depthWrite:!1,depthTest:!1,stencilWrite:!0,stencilFunc:co,clippingPlanes:[e]});r.side=Vn,r.stencilFail=Yo,r.stencilZFail=Yo,r.stencilZPass=Yo;const o=new Ht(n,r);return o.renderOrder=1,t.add(o),t}class BE{scene;controls;clippingPlane=new On(new D(1,0,0),0);assembly=null;pieces=[];edgesBuilt=!1;clipMode=!1;selectedBaseKey=null;wasPlaying=!1;capPlane=null;helper;grabQuad;raycaster=new gd;pointerNdc=new Be;dragging=!1;lastPoint=null;lastMouse=new Be;planeListener=null;modeListener=null;constructor(e,t){this.scene=e,this.controls=t,this.helper=new sg(this.clippingPlane,za,Eh),this.helper.name="clip-widget",this.helper.visible=!1,this.scene.keepAcrossReload(this.helper),this.grabQuad=new Ht(new vs(za,za),new xs({color:Eh,transparent:!0,opacity:.08,side:un,depthWrite:!1})),this.grabQuad.name="clip-grab",this.grabQuad.visible=!1,this.scene.keepAcrossReload(this.grabQuad);const i=this.scene.renderer.domElement;i.addEventListener("pointerdown",this.onPointerDown,{capture:!0}),i.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),this.controls.setVisibilityListener(()=>this.refreshClipVisibility())}onPointerDown=e=>{if(!this.clipMode||e.button!==0||!this.grabQuad.visible||(this.raycaster.setFromCamera(this.castNdc(e),this.scene.camera),this.raycaster.intersectObject(this.grabQuad,!1).length===0))return;const t=this.raycaster.ray.intersectPlane(this.clippingPlane,new D);t&&(this.dragging=!0,this.lastPoint=t,this.lastMouse.set(e.clientX,e.clientY),this.scene.controls.enabled=!1,this.scene.renderer.domElement.setPointerCapture(e.pointerId),e.preventDefault(),e.stopPropagation())};onPointerMove=e=>{if(!this.clipMode)return;if(this.raycaster.setFromCamera(this.castNdc(e),this.scene.camera),!this.dragging||!this.lastPoint){const r=this.raycaster.intersectObject(this.grabQuad,!1).length>0;this.scene.renderer.domElement.style.cursor=r?"grab":"";return}const t=e.clientX-this.lastMouse.x,i=e.clientY-this.lastMouse.y;if(t===0&&i===0)return;this.lastMouse.set(e.clientX,e.clientY);const s=this.mouseDeltaToPlaneStep(t,i);s!==0&&(this.movePlaneBy(s),this.lastPoint.addScaledVector(this.clippingPlane.normal,s),e.preventDefault())};mouseDeltaToPlaneStep(e,t){if(!this.lastPoint)return 0;const i=this.scene.renderer.domElement.getBoundingClientRect(),s=this.lastPoint,r=this.projectToScreen(s,i),o=this.projectToScreen(s.clone().addScaledVector(this.clippingPlane.normal,1),i),a=o.x-r.x,c=o.y-r.y,l=a*a+c*c;if(l<1e-6)return 0;let u=(e*a+t*c)/l;return Math.abs(u)>Sh&&(u=Math.sign(u)*Sh),u}projectToScreen(e,t){const i=e.clone().project(this.scene.camera);return new Be((i.x*.5+.5)*t.width,(.5-i.y*.5)*t.height)}onPointerUp=()=>{this.dragging&&(this.dragging=!1,this.lastPoint=null,this.scene.controls.enabled=!0)};castNdc(e){const t=this.scene.renderer.domElement.getBoundingClientRect();return this.pointerNdc.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.pointerNdc}get planePosition(){return-this.clippingPlane.constant}setPlanePosition(e){this.movePlaneBy(e-this.planePosition)}flipPlane(){this.clippingPlane.normal.negate(),this.clippingPlane.constant=-this.clippingPlane.constant,this.syncPlaneVisuals(),this.reportPlane()}resetPlane(){const e=this.axisOrigin();this.clippingPlane.normal.set(1,0,0),this.clippingPlane.constant=-e.dot(this.clippingPlane.normal),this.syncPlaneVisuals(),this.reportPlane()}axisOrigin(){const e=new D,t=this.assembly?.boxes.get("housing");if(t){const i=t.getCenter(new D);e.x=i.x,e.y=i.y}if(this.assembly){const i=Xl(this.assembly);i.isEmpty()||(e.z=i.getCenter(new D).z)}return e}movePlaneBy(e){this.clippingPlane.constant-=e,this.syncPlaneVisuals(),this.reportPlane()}reportPlane(){this.planeListener?.()}syncPlaneVisuals(){const e=this.clippingPlane.coplanarPoint(new D),t=new Wn().setFromUnitVectors(new D(0,0,1),this.clippingPlane.normal);for(const i of[this.capPlane,this.grabQuad])i&&(i.position.copy(e).addScaledVector(this.clippingPlane.normal,-.05),i.quaternion.copy(t))}attachAssembly(e){this.clipMode&&this.onToggleClip(!1),this.clearPieces(),this.assembly=e,this.edgesBuilt=!1,this.scene.renderer.localClippingEnabled=!0,this.buildPieces(e),this.buildCap(e),this.resetPlane()}clearPieces(){for(const e of this.pieces)this.scene.scene.remove(e.body),kE(e.body),e.edges&&(this.scene.scene.remove(e.edges),e.edges.geometry.dispose(),e.edges.material.dispose());this.pieces=[],this.capPlane&&(this.scene.scene.remove(this.capPlane),this.capPlane.geometry.dispose(),this.capPlane.material.dispose(),this.capPlane=null)}buildPieces(e){const t=[];for(const s of Ci){if(e.meshes.has(s.key)){t.push({key:s.key,group:s.clipGroup,module:s.module,color:s.resolvedColor});continue}for(let r=0;;r+=1){const o=`${s.key}[${r}]`;if(!e.meshes.has(o))break;t.push({key:o,group:s.clipGroup,module:s.module,color:s.resolvedColor})}}for(const s of e.meshes.keys()){const r=kl(s);r!==null&&t.push({key:s,group:"common",module:Mi.module,color:Do(r)})}const i=this.controls.kinematics.currentGeometry;for(const s of t){const r=e.meshes.get(s.key),o=new mo({color:s.color,metalness:0,roughness:.9,flatShading:!0,clipShadows:!0,clippingPlanes:[this.clippingPlane]});this.selectedBaseKey!==null&&Mt(s.key)===this.selectedBaseKey&&(o.emissive.setHex(Gl),o.emissiveIntensity=Vl);const a=new Ht(r.geometry,o);if(a.name=`clip:${s.key}`,a.visible=!1,a.castShadow=!0,a.receiveShadow=!0,kl(s.key)!==null||zl(s.key)!==null){const l=bo(s.key,i,{modeFig:0,frame:0,explode:0});a.position.set(l.x,l.y,l.z),a.rotation.z=l.rotZ}const c=OE(r.geometry,this.clippingPlane);a.add(c),this.scene.add(a),this.pieces.push({...s,body:a,stencil:c,edges:null})}}ensureEdges(){if(!this.edgesBuilt){for(const e of this.pieces){const t=new ud(e.body.geometry,UE),i=new As({color:Xd(e.color),linewidth:2,clippingPlanes:[this.clippingPlane]}),s=new Po(t,i);s.name=`clip-edges:${e.key}`,s.position.copy(e.body.position),s.rotation.z=e.body.rotation.z,s.visible=!1,this.scene.add(s),e.edges=s}this.edgesBuilt=!0}}buildCap(e){const t=Xl(e),s=(t.isEmpty()?100:Math.max(t.getBoundingSphere(new Ai).radius,10))*2.4,r=new vs(s,s),o=new mo({color:FE,metalness:0,roughness:.9,side:un,stencilWrite:!0,stencilFunc:Sf,stencilRef:0,stencilFail:$o,stencilZFail:$o,stencilZPass:$o}),a=new Ht(r,o);a.name="clip-cap",a.renderOrder=2,a.visible=!1,this.scene.add(a),this.capPlane=a}get enabled(){return this.clipMode}setModeListener(e){this.modeListener=e}setPlaneListener(e){this.planeListener=e}setSelectedPart(e){const t=e===null?null:Mt(e);this.selectedBaseKey=t;for(const i of this.pieces){const s=i.body.material;t!==null&&Mt(i.key)===t?(s.emissive.setHex(Gl),s.emissiveIntensity=Vl):(s.emissive.setHex(0),s.emissiveIntensity=1)}}pick(e){let t=null,i=1/0;for(const s of this.pieces){if(!s.body.visible)continue;const r=e.intersectObject(s.body,!1);for(const o of r){if(o.distance>=i)break;if(!(this.clippingPlane.distanceToPoint(o.point)<0)){i=o.distance,t=Mt(s.key);break}}}return t}onToggleClip(e){if(e!==this.clipMode){if(e&&this.pieces.length===0){this.scene.report("⚠️ No parts for section mode yet (waiting for mesh)");return}if(this.clipMode=e,e)this.ensureEdges(),this.wasPlaying=this.controls.playing,this.controls.kinematics.pause(),this.controls.setMainActorsVisible(!1),this.scene.setBrightnessBoost(NE),this.resetPlane(),this.refreshClipVisibility(),this.helper.visible=!0,this.grabQuad.visible=!0,this.capPlane&&(this.capPlane.visible=!0),this.scene.report(`🪚 Section Mode: On · ${this.pieces.filter(t=>t.body.visible).length} parts · plane ${this.planePosition.toFixed(1)} mm`);else{for(const t of this.pieces)t.body.visible=!1,t.edges&&(t.edges.visible=!1);this.capPlane&&(this.capPlane.visible=!1),this.helper.visible=!1,this.grabQuad.visible=!1,this.scene.renderer.domElement.style.cursor="",this.controls.setMainActorsVisible(!0),this.scene.clearBrightnessBoost(),this.wasPlaying&&(this.controls.kinematics.play(),this.wasPlaying=!1),this.scene.report("Section Mode: Off")}this.modeListener?.()}}refreshClipVisibility(){if(!this.clipMode)return;const e=this.controls.state.pinFig,t={housing:e===0,housing_with_pins:e===2,pins_only:e===0,nonepin:e===1},i=this.controls.state.moduleVisible,s=this.controls.state.showEdges,r=this.controls.isolateKey;for(const o of this.pieces){const a=(t[o.group]??!0)&&i[o.module]!==!1&&(r===null||Mt(o.key)===r);o.body.visible=a,o.edges&&(o.edges.visible=a&&s)}}dispose(){this.onToggleClip(!1),this.clearPieces(),this.scene.scene.remove(this.helper),this.scene.scene.remove(this.grabQuad),this.helper.geometry.dispose(),this.helper.material.dispose(),this.grabQuad.geometry.dispose(),this.grabQuad.material.dispose();const e=this.scene.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDown,{capture:!0}),e.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp)}}function kE(n){n.traverse(e=>{const i=e.material;if(Array.isArray(i))for(const s of i)s.dispose?.();else i?.dispose?.()})}const Mo=1,wc="cycloid.gearbox.workspace.v1";let Hs;function Tc(){if(Hs===void 0){Hs=null;try{const n="__cycloid_probe__";window.localStorage.setItem(n,"1"),window.localStorage.removeItem(n),Hs=window.localStorage}catch{Hs=null}}return Hs}function Ac(n){if(typeof n!="object"||n===null)return null;const e=n,t=e.params,i=typeof t=="object"&&t!==null?t:e,s=Object.keys(i).filter(o=>Object.prototype.hasOwnProperty.call(wt,o));if(s.length===0)return null;const r={...wt};for(const o of s){const a=i[o];if(typeof a=="number"||typeof a=="boolean"||typeof a=="string"){if(typeof wt[o]=="number"&&!Number.isFinite(Number(a)))continue;r[o]=a}}return Io(r)}function Rc(){const n=Tc();if(!n)return null;const e=n.getItem(wc);if(!e)return null;try{const t=JSON.parse(e);if(t.version!==Mo)return null;const i=Ac(t);return i?{version:Mo,savedAt:typeof t.savedAt=="string"?t.savedAt:"",params:i}:null}catch{return null}}function Ds(n){const e=Tc();if(!e)return null;const t={version:Mo,savedAt:new Date().toISOString(),params:{...n}};try{return e.setItem(wc,JSON.stringify(t)),t}catch{return null}}function sp(){Tc()?.removeItem(wc)}function zE(n=new Date){const e=t=>String(t).padStart(2,"0");return`cycloid-workspace-${n.getFullYear()}${e(n.getMonth()+1)}${e(n.getDate())}-${e(n.getHours())}${e(n.getMinutes())}.json`}function rp(n){const e={version:Mo,savedAt:new Date().toISOString(),params:n};return`${JSON.stringify(e,null,2)}
`}function HE(n){let e;try{e=JSON.parse(n)}catch{throw new Error("The file is not valid JSON")}const t=Ac(e);if(!t)throw new Error("No known parameters found in the file (must contain shared-parameters keys)");return t}function GE(n){const e=new Date(n);return Number.isNaN(e.getTime())?n:e.toLocaleString("en-GB",{hour12:!1})}const ss=Object.freeze({show_output_pins:{key:"show_output_pins",label:"Show Output Pins & Disc Holes",group:"geometry",kind:"boolean",min:null,max:null,step:null,note:"Show disc pin holes + output pins"},mode_fig:{key:"mode_fig",label:"mode_fig",group:"live",kind:"select",min:null,max:null,step:null,options:["Mode 1","Mode 2"],optionValues:[0,1],note:"Mode 1 = Inverted Cycloidal Drive · Mode 2 = Cycloidal Drive (switches instantly)"},fm:{key:"fm",label:"fm",group:"live",kind:"number",min:-100,max:100,step:.1,note:"Disc-pack speed/direction (>0 / <0) — applies instantly, no rebuild"},pin_fig:{key:"pin_fig",label:"pin_fig",group:"live",kind:"select",min:null,max:null,step:null,options:["Housing - Pins","NonePin","Housing + Pins"],optionValues:[0,1,2],note:'Housing type: "Housing - Pins" / "NonePin" / "Housing + Pins" (switches instantly)'},sleeve_outer:{key:"sleeve_outer",label:"Outer Radius Bearing ( 2D - 3D )",group:"geometry",kind:"number",min:1,max:100,step:.1},sleeve_inner:{key:"sleeve_inner",label:"Inner Radius Bearing ( 2D - 3D )",group:"geometry",kind:"number",min:.5,max:100,step:.1},sleeve_hight:{key:"sleeve_hight",label:"Hight Bearing  ( 3D )",group:"geometry",kind:"number",min:.5,max:30,step:.1},radius_one:{key:"radius_one",label:"Radius One",group:"geometry",kind:"number",min:1,max:100,step:.1},radius_two:{key:"radius_two",label:"Radius Two",group:"geometry",kind:"number",min:1,max:100,step:.1},flange_high01:{key:"flange_high01",label:"FlangeHigh01 (Bottom plate)",group:"geometry",kind:"number",min:.5,max:50,step:.1},flange_high02:{key:"flange_high02",label:"FlangeHigh02 (Upper plate)",group:"geometry",kind:"number",min:.5,max:50,step:.1},input_inner_bearing:{key:"input_inner_bearing",label:"Input Inner Bearing",group:"geometry",kind:"number",min:1,max:100,step:.1},input_hight_bearing:{key:"input_hight_bearing",label:"Input Hight Bearing",group:"geometry",kind:"number",min:.5,max:50,step:.1},offset_drive_outer:{key:"offset_drive_outer",label:"Outer Radius Offset",group:"geometry",kind:"number",min:1,max:100,step:.1},offset_drive_high01:{key:"offset_drive_high01",label:"Offset Drive High01 (Ground floor)",group:"geometry",kind:"number",min:.5,max:50,step:.1},offset_drive_high02:{key:"offset_drive_high02",label:"Offset Drive High02 (Upper floor)",group:"geometry",kind:"number",min:.5,max:50,step:.1},wide_or:{key:"wide_or",label:"Wide OR",group:"geometry",kind:"number",min:1,max:100,step:.1},wide_hight:{key:"wide_hight",label:"Wide Hight",group:"geometry",kind:"number",min:.5,max:50,step:.1},end_plate_hight:{key:"end_plate_hight",label:"End Plate Hight",group:"geometry",kind:"number",min:1,max:50,step:.1},hole_count:{key:"hole_count",label:"Hole Count",group:"geometry",kind:"integer",min:1,max:24,step:1},hole_radius:{key:"hole_radius",label:"Hole Radius",group:"geometry",kind:"number",min:.1,max:20,step:.01},bolt_circle:{key:"bolt_circle",label:"Pitch Radius",group:"geometry",kind:"number",min:1,max:200,step:.01},fp_out_hole_count:{key:"fp_out_hole_count",label:"Hole Count",group:"geometry",kind:"integer",min:1,max:24,step:1},fp_out_hole_pitch:{key:"fp_out_hole_pitch",label:"Hole Pitch",group:"geometry",kind:"number",min:1,max:100,step:.01},fp_out_hole_radius:{key:"fp_out_hole_radius",label:"Hole Radius",group:"geometry",kind:"number",min:.1,max:20,step:.01},fp_out_thickness:{key:"fp_out_thickness",label:"Plate Thickness",group:"geometry",kind:"number",min:.5,max:50,step:.1},fp_out_r14_depth:{key:"fp_out_r14_depth",label:"R14 Depth",group:"geometry",kind:"number",min:0,max:50,step:.01},fpmi_r24:{key:"fpmi_r24",label:"Outer Radius",group:"geometry",kind:"number",min:1,max:100,step:1},fpmi_r2:{key:"fpmi_r2",label:"Inner Radius",group:"geometry",kind:"number",min:.1,max:20,step:1},fpmi_bcd:{key:"fpmi_bcd",label:"Pitch Radius",group:"geometry",kind:"number",min:1,max:100,step:1},fpmi_hole_count:{key:"fpmi_hole_count",label:"Hole Count",group:"geometry",kind:"integer",min:1,max:24,step:1},fpmi_thickness:{key:"fpmi_thickness",label:"Plate Thickness",group:"geometry",kind:"number",min:.5,max:50,step:1},fpmi_high01:{key:"fpmi_high01",label:"High of Outer Radius",group:"geometry",kind:"number",min:0,max:50,step:1},fpmi_high02:{key:"fpmi_high02",label:"High of Inner Radius",group:"geometry",kind:"number",min:0,max:50,step:1},d:{key:"d",label:"Outside Diameter:(OD Bearing)",group:"geometry",kind:"number",min:2,max:100,step:1},housing_pins:{key:"housing_pins",label:"Bore Radius:(IR Bearing)",group:"geometry",kind:"number",min:.5,max:100,step:.1},outerring_bearing_height:{key:"outerring_bearing_height",label:"Hight:(Bearing) --> 3D Viewer",group:"geometry",kind:"number",min:1,max:20,step:.1},n:{key:"n",label:"Output Pins Count:(n)",group:"geometry",kind:"integer",min:2,max:50,step:1},Rd:{key:"Rd",label:"Output Pitch Radius:(Rd)",group:"geometry",kind:"number",min:1,max:150,step:1},p:{key:"p",label:"Outside Radius:(OR Bearing)",group:"geometry",kind:"number",min:1,max:100,step:1},output_pins:{key:"output_pins",label:"Bore Output Radius:(IR Bearing)",group:"geometry",kind:"number",min:.5,max:100,step:.1},powerout_bearing_height:{key:"powerout_bearing_height",label:"Hight:(Bearing) --> (3D)",group:"geometry",kind:"number",min:1,max:20,step:.1},num_plates:{key:"num_plates",label:"Plates (1-10)",group:"geometry",kind:"integer",min:1,max:10,step:1},plate_thickness:{key:"plate_thickness",label:"Plate Thickness(3D)",group:"geometry",kind:"number",min:.1,max:20,step:.1},spacer_ring:{key:"spacer_ring",label:"Spacer Ring(3D)",group:"geometry",kind:"number",min:0,max:20,step:.1},clearance:{key:"clearance",label:"Clearance Cycloid Disc --> 3D Viewer",group:"geometry",kind:"number",min:0,max:2,step:.1},Rm:{key:"Rm",label:"Input Shaft Radius:(Rm)",group:"geometry",kind:"number",min:1,max:100,step:.1},input_shaft_length:{key:"input_shaft_length",label:"Input Shaft Length( Not Use )",group:"geometry",kind:"number",min:1,max:200,step:.1,note:"⚠️ No effect on geometry built in the browser — the slider was deactivated when _motor_support_bearing_dims was ported (kept to match the 2D GUI)"},e:{key:"e",label:"Eccentricity Offset:(e)",group:"geometry",kind:"number",min:.1,max:10,step:.1},D:{key:"D",label:"Base+Rolling Circle Diameter:(D)",group:"geometry",kind:"number",min:5,max:390,step:1},N:{key:"N",label:"Outer Ring Pins Count:(N)",group:"geometry",kind:"integer",min:2,max:60,step:1},outer_housing_radius:{key:"outer_housing_radius",label:"Outer Housing Radius:(OHR)",group:"geometry",kind:"number",min:1,max:200,step:1},offset_outer_pins:{key:"offset_outer_pins",label:"Offset Outer Pins",group:"geometry",kind:"number",min:1,max:40,step:.1},inner_housing_radius:{key:"inner_housing_radius",label:"Inner Housing Radius(For Housing-Pins Only )",group:"geometry",kind:"number",min:0,max:200,step:1,note:'0 = use pitch_diameter/2 · only applies in "Housing - Pins" mode'},machine_mode:{key:"machine_mode",label:"machine_mode",group:"cam",kind:"select",min:null,max:null,step:null,options:["CNC Milling Endmill Profile (G01/G00 Z-Axis)","Precision Wire-EDM Profile (M41 Fluid Target)"]},feed_rate:{key:"feed_rate",label:"CNC Feed Rate (mm/min)",group:"cam",kind:"number",min:1,max:3e3,step:.1},cut_depth:{key:"cut_depth",label:"Cut Depth (mm)",group:"cam",kind:"number",min:-50,max:0,step:.1},step_down:{key:"step_down",label:"Max Step Down per Pass (mm)",group:"cam",kind:"number",min:.1,max:10,step:.1},tool_type:{key:"tool_type",label:"Select Endmill Type",group:"cam",kind:"select",min:null,max:null,step:null,options:["2mm Carbide Endmill (Slotting/Fine)","4mm Carbide Endmill (General Profile)","6mm Carbide Endmill (Roughing/Heavy)","Custom Tool Settings"]},spindle_speed:{key:"spindle_speed",label:"Spindle Speed (RPM)",group:"cam",kind:"integer",min:null,max:null,step:100},print_clearance:{key:"print_clearance",label:"Print Clearance (mm)",group:"geometry",kind:"number",min:0,max:2,step:.01}}),VE=Object.freeze({D:["end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","plates","end_plate_output"],N:["end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","plates","end_plate_output"],Rd:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","plates","out_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],Rm:["shaft","bearing_outer_ring","bearing_balls","bearing_inner_ring","eccentric_sleeves","input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","offset_drive1","offset_drive2","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","flange_plate_motor_input","end_plate_input","housing_pins","plates","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],bolt_circle:["end_plate_input","housing","housing_with_pins","housing_lobed","end_plate_output","housing_bolts"],clearance:["plates"],d:["end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","plates","end_plate_output"],e:["bearing_outer_ring","bearing_balls","bearing_inner_ring","eccentric_sleeves","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing_lobed","housing_pins","plates","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],end_plate_hight:["end_plate_input","end_plate_output"],flange_high01:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],flange_high02:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],fp_out_hole_count:["flange_plate_output"],fp_out_hole_pitch:["flange_plate_output"],fp_out_hole_radius:["flange_plate_output"],fp_out_r14_depth:["flange_plate_output"],fp_out_thickness:["flange_plate_output"],fpmi_bcd:["flange_plate_motor_input"],fpmi_high01:["flange_plate_motor_input"],fpmi_high02:["flange_plate_motor_input"],fpmi_hole_count:["flange_plate_motor_input"],fpmi_r2:["flange_plate_motor_input"],fpmi_r24:["flange_plate_motor_input"],fpmi_thickness:["shaft"],hole_count:["end_plate_input","housing","housing_with_pins","housing_lobed","end_plate_output","housing_bolts"],hole_radius:["end_plate_input","housing","housing_with_pins","housing_lobed","end_plate_output","housing_bolts"],housing_pins:["end_plate_input","housing","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","end_plate_output"],inner_housing_radius:["housing"],input_hight_bearing:["input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring"],input_inner_bearing:["input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","offset_drive1","offset_drive2","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring"],n:["flange_plate_input","plates","out_pins","output_flange","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring"],num_plates:["shaft","bearing_outer_ring","bearing_balls","bearing_inner_ring","eccentric_sleeves","input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","offset_drive1","offset_drive2","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","flange_plate_motor_input","end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","plates","out_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],offset_drive_high01:["shaft","offset_drive1","offset_drive2","flange_plate_motor_input"],offset_drive_high02:["shaft","offset_drive1","offset_drive2","flange_plate_motor_input"],offset_drive_outer:["offset_drive1","offset_drive2","flange_plate_motor_input"],offset_outer_pins:["housing"],outer_housing_radius:["end_plate_input","housing","housing_with_pins","housing_lobed","end_plate_output","housing_bolts"],outerring_bearing_height:["ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring"],output_pins:["flange_plate_input","out_pins","output_flange","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring"],p:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","plates","out_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],plate_thickness:["shaft","bearing_outer_ring","bearing_balls","bearing_inner_ring","eccentric_sleeves","input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","offset_drive1","offset_drive2","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","flange_plate_motor_input","end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","plates","out_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],powerout_bearing_height:["out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring"],print_clearance:["eccentric_sleeves","offset_drive1","offset_drive2","flange_plate_input","flange_plate_motor_input","end_plate_input","housing","housing_with_pins","housing_lobed","ring_pin_spacers","plates","output_flange","out_pin_spacers","flange_plate_output","end_plate_output"],radius_one:["input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],radius_two:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],show_output_pins:["flange_plate_input","plates","out_pins","output_flange","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring"],sleeve_hight:["bearing_outer_ring","bearing_balls","bearing_inner_ring"],sleeve_inner:["bearing_outer_ring","bearing_balls","bearing_inner_ring","eccentric_sleeves"],sleeve_outer:["bearing_outer_ring","bearing_balls","bearing_inner_ring","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","end_plate_input","housing_pins","plates","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],spacer_ring:["shaft","bearing_outer_ring","bearing_balls","bearing_inner_ring","eccentric_sleeves","input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring","offset_drive1","offset_drive2","wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","flange_plate_input","flange_plate_motor_input","end_plate_input","housing","housing_with_pins","housing_lobed","housing_pins","ring_pin_spacers","ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring","out_pins","output_flange","output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","out_pin_spacers","output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring","flange_plate_output","end_plate_output","housing_bolts"],wide_hight:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","end_plate_input","housing_pins","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","end_plate_output","housing_bolts"],wide_or:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring","end_plate_input","wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring","end_plate_output"]});function wh(n){return VE[n]??[]}const op=Object.freeze({shaft:["Rm"],bearing_outer_ring:["sleeve_outer","sleeve_inner","sleeve_hight"],bearing_balls:["sleeve_outer","sleeve_inner","sleeve_hight"],bearing_inner_ring:["sleeve_outer","sleeve_inner","sleeve_hight"],eccentric_sleeves:["sleeve_inner","e"],input_bearing_outer_ring:["input_inner_bearing","input_hight_bearing"],input_bearing_balls:["input_inner_bearing","input_hight_bearing"],input_bearing_inner_ring:["input_inner_bearing","input_hight_bearing"],offset_drive1:["offset_drive_outer","offset_drive_high01","offset_drive_high02"],offset_drive2:["offset_drive_outer","offset_drive_high01","offset_drive_high02"],wide_bearing_bottom_outer_ring:["wide_or","wide_hight"],wide_bearing_bottom_balls:["wide_or","wide_hight"],wide_bearing_bottom_inner_ring:["wide_or","wide_hight"],flange_plate_input:["radius_one","radius_two","flange_high01","flange_high02"],flange_plate_motor_input:["fpmi_r24","fpmi_r2","fpmi_bcd","fpmi_hole_count","fpmi_thickness","fpmi_high01","fpmi_high02"],end_plate_input:["end_plate_hight","hole_count","hole_radius","bolt_circle"],housing:["D","N","outer_housing_radius","offset_outer_pins","inner_housing_radius"],housing_with_pins:["D","N","outer_housing_radius"],housing_lobed:["D","N","outer_housing_radius"],housing_pins:["d","housing_pins"],ring_pin_spacers:["d","housing_pins","outerring_bearing_height"],ring_pin_bearing_outer_ring:["d","housing_pins","outerring_bearing_height"],ring_pin_bearing_balls:["d","housing_pins","outerring_bearing_height"],ring_pin_bearing_inner_ring:["d","housing_pins","outerring_bearing_height"],plates:["num_plates","plate_thickness","spacer_ring","clearance"],out_pins:["n","Rd","p","output_pins"],output_flange:["radius_one","radius_two","flange_high01","flange_high02"],output_bearing_outer_ring:["input_inner_bearing","input_hight_bearing"],output_bearing_balls:["input_inner_bearing","input_hight_bearing"],output_bearing_inner_ring:["input_inner_bearing","input_hight_bearing"],wide_bearing_top_outer_ring:["wide_or","wide_hight"],wide_bearing_top_balls:["wide_or","wide_hight"],wide_bearing_top_inner_ring:["wide_or","wide_hight"],out_pin_spacers:["n","Rd","p","output_pins","powerout_bearing_height"],output_pin_bearing_outer_ring:["n","Rd","p","output_pins","powerout_bearing_height"],output_pin_bearing_balls:["n","Rd","p","output_pins","powerout_bearing_height"],output_pin_bearing_inner_ring:["n","Rd","p","output_pins","powerout_bearing_height"],flange_plate_output:["fp_out_hole_count","fp_out_hole_pitch","fp_out_hole_radius","fp_out_thickness","fp_out_r14_depth"],end_plate_output:["end_plate_hight","hole_count","hole_radius","bolt_circle"],housing_bolts:["hole_count","hole_radius","bolt_circle"]}),ap=["Housing - Pins","NonePin","Housing + Pins"],WE=Object.fromEntries(ap.map((n,e)=>[n,e])),lp="cyroact.panel.open",$E=1024;function XE(){try{const n=localStorage.getItem(lp);return n==="1"?!0:n==="0"?!1:null}catch{return null}}function YE(n){try{localStorage.setItem(lp,n?"1":"0")}catch{}}function Je(n,e){return n.domElement.title=e,n}function KE(n,e,t,i,s,r){const o=new vc({container:n,title:"⚙ Controls — CYROACT"});o.domElement.style.fontFamily="'Leelawadee UI', 'Noto Sans Thai', system-ui, sans-serif",o.open(XE()??window.innerWidth>=$E),o.onOpenClose(I=>{I===o&&YE(!I._closed)});const a=o.addFolder("Part parameters"),c=o.addFolder("Workspace");c.domElement.title="Save, backup and share the current settings";const l={savedAt:"(none yet)"};Je(c.add({run:()=>{r.onExportWorkspace?.()}},"run").name("⬇ Export settings (.json)"),"Download all current settings as a .json backup file"),Je(c.add({run:()=>r.onShareLink?.()},"run").name("🔗 Copy share link"),"Copy a link that restores these settings — the values live in the link only, nothing is uploaded");const u=document.createElement("input");u.type="file",u.accept=".json,application/json",u.id="workspace-import-input",u.style.position="absolute",u.style.width="1px",u.style.height="1px",u.style.opacity="0",u.style.pointerEvents="none",u.addEventListener("change",()=>{const I=u.files?.[0];u.value="",I&&r.onImportWorkspace?.(I)}),c.domElement.appendChild(u),Je(c.add({run:()=>u.click()},"run").name("⬆ Import settings (.json)"),"Load settings from a .json backup file"),Je(c.add({run:()=>{window.confirm(`Reset all parameters to their defaults?
(Saved values in this browser will be erased)`)&&r.onResetWorkspace?.()}},"run").name("↺ Reset to defaults"),"Erase the settings saved in this browser and return every parameter to its default");const h=Je(c.add(l,"savedAt").name("Last saved").disable(),"Last time the settings were saved in this browser");function d(){const I=r.getWorkspaceSavedAt?.()??null;l.savedAt=I?GE(I):"(none yet)",h.updateDisplay()}d();const p=o.addFolder("Animation"),g={playing:t.playing,frame:t.frame,mode:t.modeFig===1?"Mode 2":"Mode 1",speed:t.framesPerRevolution};function _(){return Math.max(1,Math.round(Math.abs(g.speed))-1)}function m(){g.playing=t.playing,f.updateDisplay(),y.updateDisplay(),v.updateDisplay()}const f=Je(p.add({run:()=>{t.kinematics.play(),m()}},"run").name("▶ Play (Space)"),"Start the animation (Space)"),y=Je(p.add({run:()=>{t.kinematics.pause(),m()}},"run").name("⏸ Pause (Space)"),"Pause the animation where it is (Space)"),v=Je(p.add({run:()=>{t.kinematics.stop(),g.frame=0,T.updateDisplay(),m(),oe()}},"run").name("⏹ Stop (Reset)"),"Stop the animation and return to frame 0");g.frame=t.frame;let x=_();const T=Je(p.add(g,"frame",0,x,1).name("Frame").onChange(I=>{t.playing&&(t.kinematics.pause(),m()),t.setFrame(Math.round(I)),oe()}),"Inspect a single animation frame (0 … frames per revolution − 1)"),M=Je(p.add(g,"mode",["Mode 1","Mode 2"]).name("Mechanism mode").onChange(I=>{const K=I==="Mode 2"?1:0;t.setModeFig(K),r.onLiveParamChange?.("mode_fig",K),oe()}),`Mode 1: housing rotates (output fixed)
Mode 2: output rotates (housing fixed)`),R=Math.max(10,Math.abs(g.speed)*3),P=Je(p.add(g,"speed",-R,R,1).name("Speed (frames / rev)").onChange(I=>{t.setFramesPerRevolution(I);const K=_();x!==K&&(x=K,T.max(K),g.frame>K&&(g.frame=K,t.setFrame(K)),T.updateDisplay()),oe()}).onFinishChange(I=>{r.onLiveParamChange?.("fm",I)}),"Animation speed in frames per revolution (negative = reverse)");p.open();const S=window.setInterval(()=>{const I=document.activeElement;if(I instanceof HTMLInputElement||I instanceof HTMLSelectElement)return;const K=_(),he=(Math.round(t.frame)%(K+1)+(K+1))%(K+1);g.frame!==he&&(g.frame=he,T.updateDisplay()),t.playing&&oe()},100),E=o.addFolder("Outer housing");E.domElement.title="Which outer housing ring gear is shown and used for G-Code / BOM";const C={ringGear:t.state.pinFig},U=Je(E.add(C,"ringGear",WE).name("Ring gear type").onChange(I=>{r.onRingGearChange?.(I)}),"Select the outer housing ring gear type (one at a time — also sets the G-Code / BOM stator mode)");E.add({info:"One type at a time · G-Code/BOM use the value at the moment you press their buttons (file name + stator mode)"},"info").name("Note").disable(),E.open();function H(){C.ringGear!==t.state.pinFig&&(C.ringGear=t.state.pinFig,U.updateDisplay())}const O={projection:"perspective",brightness:t.state.brightness,explode:t.state.explode,showEdges:t.state.showEdges,xray:t.state.xray,showOutputPins:!!(r.getParams().show_output_pins??!0),printClearance:Number(r.getParams().print_clearance??0),studio:e.renderQuality==="Studio",grid:e.gridVisible,axes:e.axesVisible},z=o.addFolder("Camera");z.domElement.title="Projection, opening view and framing";const X=Je(z.add(O,"projection",{Perspective:"perspective","Parallel Projection":"orthographic"}).name("Projection").onChange(I=>{e.applyProjection(I),r.onProjectionChange?.(I),oe()}),"Perspective or parallel (orthographic) projection — P");Je(z.add({reset:()=>{e.resetCamera(),oe()}},"reset").name("Reset view"),"Return the camera to the opening view — R"),Je(z.add({frame:()=>{q()}},"frame").name("Frame visible parts"),"Fit the camera to the parts currently shown — F");function q(){const I=t.frameVisible();I&&!I.isEmpty()&&e.setGridBounds(dr(I)),oe()}const G=o.addFolder("Display");G.domElement.title="Brightness, explode, shading and reference helpers",Je(G.add(O,"brightness",Vd,Wd,.05).name("Brightness").onChange(I=>{t.setBrightness(I),oe()}),"Scene brightness multiplier");const se=Je(G.add(O,"explode",Hl,$d,.01).name("Explode").onChange(I=>{t.setExplode(I),oe()}).onFinishChange(()=>{q()}),"Spread the parts apart along the axis (0 = assembled) — E"),re=Je(G.add(O,"showEdges").name("Outline edges").onChange(I=>{t.setEdgesVisible(I),oe()}),"Draw outline edges on every part — B"),fe=Je(G.add(O,"xray").name("X-Ray").onChange(I=>{t.setXray(I),oe()}),"Make parts semi-transparent so inner parts stay visible — X"),Ce=G.add(O,"showOutputPins").name(ss.show_output_pins?.label??"Show output pins & disc holes").onChange(I=>{r.onShowOutputPinsChange?.(I),oe()});ss.show_output_pins?.note&&(Ce.domElement.title=ss.show_output_pins.note),Je(G.add(O,"studio").name("Studio mode (shadows + IBL)").onChange(I=>{e.setRenderQuality(I),oe()}),`Studio lighting: soft shadows + image-based reflections
Off = faster, flat shading`);const Ge=Je(G.add(O,"grid").name("Grid").onChange(I=>{e.setGridVisible(I),oe()}),"Show the reference grid — G"),We=Je(G.add(O,"axes").name("Axes").onChange(I=>{e.setAxesVisible(I),oe()}),"Show the world X / Y / Z axes — A");G.open();function ke(){const I=!!(r.getParams().show_output_pins??!0);O.showOutputPins!==I&&(O.showOutputPins=I,Ce.updateDisplay())}const Y=o.addFolder("3D Printing"),Z=ss.print_clearance,Ee=Je(Y.add(O,"printClearance",Z?.min??0,Z?.max??2,Z?.step??.01).name(Z?.label??"Print Clearance (mm)").onFinishChange(I=>{r.onPrintClearanceChange?.(I),oe()}),Z?.note??"Extra clearance added to the holes of printed parts (mm) — releasing the slider rebuilds the model");function Ue(){const I=Number(r.getParams().print_clearance??0);O.printClearance!==I&&(O.printClearance=I,Ee.updateDisplay())}const ve={enabled:i.enabled,position:i.planePosition},Xe=o.addFolder("Section view");Xe.domElement.title="Slice the model with a plane and cap the cut";const vt=Je(Xe.add(ve,"enabled").name("Section mode — C").onChange(I=>{i.onToggleClip(I),m(),oe()}),"Turn the section cut on / off — C"),L=Je(Xe.add(ve,"position",-Mh,Mh,1).name("Plane position (mm)").onChange(I=>{i.setPlanePosition(I),oe()}),"Position of the cutting plane along the axis (mm)");Je(Xe.add({run:()=>{i.flipPlane(),st()}},"run").name("Flip kept side"),"Swap which side of the cutting plane stays visible"),Je(Xe.add({run:()=>{i.resetPlane(),st()}},"run").name("Reset plane"),"Move the cutting plane back to the model centre");function st(){ve.enabled=i.enabled,ve.position=i.planePosition,vt.updateDisplay(),L.updateDisplay()}i.setModeListener(()=>{st(),m(),oe()}),i.setPlaneListener(()=>{ve.position=i.planePosition,L.updateDisplay()});const ze=o.addFolder("Assembly");ze.domElement.title="Show or hide individual parts and whole modules";let J=null;const ie=new Map;function me(){J?.destroy(),ie.clear();const I=ze.addFolder("Modules & parts");J=I,Je(I.add({showAll:()=>{t.setAllPartsVisible(!0),me(),r.onPartsVisibilityChanged?.()},hideAll:()=>{t.setAllPartsVisible(!1),me(),r.onPartsVisibilityChanged?.()}},"showAll").name("All:"),"Show / hide every module and part");const K=t.tree();for(const{module:te,parts:Q}of K){const Se=I.addFolder(te.labelEn.replace("Module: ","")),Ve={visible:t.state.moduleVisible[te.key]!==!1};Je(Se.add(Ve,"visible").name(`Module ${te.labelEn.replace("Module: ","")}`).onChange(Ye=>{t.setModuleVisible(te.key,Ye);for(const nt of Q)ie.get(nt.key)?.updateDisplay();oe(),r.onPartsVisibilityChanged?.()}),"Show / hide every part in this module");for(const Ye of Q){const nt={visible:Ye.available&&t.isUserVisible(Ye.key)},Jt=Se.add(nt,"visible").name(Ye.available?Ye.label:`${Ye.label} (not in this mode)`).onChange(on=>{t.setPartVisible(Ye.key,on),oe(),r.onPartsVisibilityChanged?.()});Jt.domElement.title=Ye.available?`Show / hide ${Ye.label} (${Ye.key})`:`${Ye.label} — not available in the current pin_fig mode`,Jt.disable(!Ye.available),ie.set(Ye.key,Jt)}Q.length<=4?Se.open():Se.close()}const he=t.unavailableKeys();he.length>0&&I.add({info:`Not in this pin_fig mode: ${he.join(", ")}`},"info").name("Parts not loaded").disable(),oe()}const ee=o.addFolder("Export");ee.domElement.title="Download the model for 3D printing or CAD";const pe=ee.addFolder("3D printing");pe.domElement.title="Mesh formats for slicers",Je(pe.add({run:()=>{A("stl")}},"run").name("STL (binary)"),"All visible parts as one binary STL — ready for slicers"),Je(pe.add({run:()=>{A("stl-parts")}},"run").name("STL per part (ZIP)"),"One binary STL file per part, bundled in a ZIP archive"),Je(pe.add({run:()=>{A("3mf")}},"run").name("3MF (binary)"),"3MF (3D Manufacturing Format) — print-ready, keeps part names and units");const Ne=ee.addFolder("CAD / mesh");Ne.domElement.title="General mesh formats for CAD and 3D viewers",Je(Ne.add({run:()=>{A("obj")}},"run").name("OBJ (text)"),"Text mesh (OBJ) for CAD / mesh tools"),Je(Ne.add({run:()=>{A("glb")}},"run").name("GLB (binary)"),"Binary glTF with materials — for viewers and CAD"),Je(ee.add({run:async()=>{try{const I=await kM(e.renderer);r.onNotice?.(`✅ ${I}`)}catch(I){r.onNotice?.(`❌ Screenshot failed: ${I.message}`)}}},"run").name("Screenshot (PNG)"),"Save the current 3D view as a PNG image"),ee.add({info:"STEP/BREP cannot be done in the browser (requires OpenCASCADE on the Python side)"},"info").name("Note").disable();function Ie(){o.open(),ee.open(),pe.open(),window.requestAnimationFrame(()=>{ee.domElement.scrollIntoView({block:"nearest",behavior:"smooth"})})}async function A(I){const K=t.assemblyGroup;if(!K){r.onNotice?.("❌ No assembly to export yet");return}r.onNotice?.("⏳ Exporting...");try{const te=await{stl:()=>LM(K),"stl-parts":()=>UM(K),obj:()=>OM(K),glb:()=>BM(K),"3mf":()=>XM(K)}[I]();r.onNotice?.(`✅ ${te}`)}catch(he){r.onNotice?.(`❌ Export failed: ${he.message}`)}}const b=o.addFolder("G-Code & BOM (CAM)");b.domElement.title="CNC / Wire-EDM G-code, bill of materials and mass report";const k={machine_mode:"Target machine for the generated G-code (CNC mill or Wire-EDM)",feed_rate:"Cutting feed rate in mm/min",cut_depth:"Cut depth in mm for the toolpath",step_down:"Maximum depth removed per pass (mm)",tool_type:"Endmill type used to compute the toolpath",spindle_speed:"Spindle speed in RPM"},j=["machine_mode","feed_rate","cut_depth","step_down","tool_type","spindle_speed"],ne={},V=r.getParams();for(const I of j)ne[I]=V[I]??"";const Me=[];function le(I){if(I.kind==="select"&&I.options&&I.options.length>0){const he={};return I.options.forEach((te,Q)=>{he[te]=I.optionValues?.[Q]??te}),b.add(ne,I.key,he)}if(I.min!==null&&I.max!==null&&I.step!==null)return b.add(ne,I.key,I.min,I.max,I.step);const K=b.add(ne,I.key);return I.step!==null&&K.step(I.step),K}for(const I of j){const K=ss[I];if(!K)continue;const he=le(K);he.name(I==="machine_mode"?"Machine — CNC / Wire-EDM":K.label);const te=k[I];te!==void 0&&(he.domElement.title=te),he.onFinishChange(Q=>{r.onCamParamChange?.(I,Q)}),Me.push({key:I,controller:he})}function ye(){const I=r.getParams();for(const{key:K,controller:he}of Me){const te=I[K];te!==void 0&&ne[K]!==te&&(ne[K]=te,he.updateDisplay())}}Je(b.add({run:()=>{Te("gcode")}},"run").name("⬇ G-Code all layers (.nc) — choose folder"),"Generate G-code for all layers for the selected machine and choose where to save the files"),Je(b.add({run:()=>{Te("bom")}},"run").name("⬇ BOM (CSV)"),"Download the bill of materials (CSV)"),Je(b.add({run:()=>{Te("mass")}},"run").name("⬇ Mass report / center of gravity (TXT)"),"Download the mass and centre-of-gravity report (TXT)");async function Te(I){r.onNotice?.(I==="gcode"?"⏳ Generating G-Code...":"⏳ Computing mass...");try{const K=I==="gcode"?await s.downloadGcode():I==="bom"?await s.downloadBomCsv():await s.downloadMassReport();r.onNotice?.(`✅ ${K}`)}catch(K){r.onNotice?.(`❌ ${K.message}`)}}const ae=Re(),_e=o.addFolder("Status"),Fe=Object.keys(ae).map(I=>{const K=_e.add(ae,I).name(I).disable();return{key:I,controller:K}});function Re(){return{...e.describe(),partsShown:t.loadedKeys.filter(I=>t.isVisible(I)).length,partsTotal:t.loadedKeys.length,explodeMM:Math.round(t.explodeOffsetOf("end_plate_output")*10)/10,xray:t.state.xray?"On":"Off",edges:t.state.showEdges?"On":"Off",render:e.renderQuality,shadow:e.shadowsEnabled?"On":"Off",mode:t.modeFig===1?"Mode 2":"Mode 1",frame:t.frame,speed:t.framesPerRevolution,playing:t.playing?"On":"Off",section:i.enabled?"On":"Off",sectionPlane:Math.round(i.planePosition*10)/10,camMachine:s.status().machineMode,camGearSuffix:s.status().gearSuffix,camFileCount:s.status().fileCount}}function oe(){const I=Re();for(const{key:K,controller:he}of Fe){const te=I[K];te!==void 0&&ae[K]!==te&&(ae[K]=te,he.updateDisplay())}}function $e(I){if(I.ctrlKey||I.metaKey||I.altKey)return;const K=I.target;if(!(K instanceof HTMLInputElement||K instanceof HTMLTextAreaElement)){switch(I.key.toLowerCase()){case"g":O.grid=!O.grid,e.setGridVisible(O.grid),Ge.updateDisplay();break;case"a":O.axes=!O.axes,e.setAxesVisible(O.axes),We.updateDisplay();break;case"p":O.projection=e.toggleProjection(),X.updateDisplay();break;case"r":e.resetCamera();break;case"e":O.explode=O.explode>0?Hl:1,t.setExplode(O.explode),se.updateDisplay(),q();break;case"f":q();break;case"x":O.xray=!O.xray,t.setXray(O.xray),fe.updateDisplay();break;case"b":O.showEdges=!O.showEdges,t.setEdgesVisible(O.showEdges),re.updateDisplay();break;case"c":i.onToggleClip(!i.enabled),st(),m();break;case" ":t.playing?t.kinematics.pause():t.kinematics.play(),m();break;default:return}I.preventDefault(),oe()}}window.addEventListener("keydown",$e,!0),me();function N(){g.mode=t.modeFig===1?"Mode 2":"Mode 1",g.speed=t.framesPerRevolution;const I=_();x!==I&&(x=I,T.max(I));const K=Math.min(t.frame,I);g.frame!==K&&(g.frame=K);for(const he of[M,P,T])he.updateDisplay();m()}return{gui:o,partFolder:a,refreshStats:oe,refreshTree:me,syncAnimation:N,syncHousing:H,syncDisplayPins:ke,syncPrinting:Ue,syncCam:ye,refreshWorkspace:d,revealExport:Ie,frameVisible:()=>{q()},destroy:()=>{window.removeEventListener("keydown",$e,!0),window.clearInterval(S),i.setModeListener(null),i.setPlaneListener(null),t.kinematics.dispose(),o.destroy()}}}const Th=["output","reduction","input","aux"],Ah={created:"built with this parameter set",hidden:"hidden by the current pin_fig mode",skipped:"not built — switch off or parameter at its limit"},jE=[{key:"bearing",label:"Sleeve Bearing",parts:["bearing_outer_ring","bearing_balls","bearing_inner_ring"]},{key:"input_bearing",label:"Input Shaft Bearing",parts:["input_bearing_outer_ring","input_bearing_balls","input_bearing_inner_ring"]},{key:"output_bearing",label:"Output Bearing",parts:["output_bearing_outer_ring","output_bearing_balls","output_bearing_inner_ring"]},{key:"wide_bearing_bottom",label:"Wide Bearing — Bottom",parts:["wide_bearing_bottom_outer_ring","wide_bearing_bottom_balls","wide_bearing_bottom_inner_ring"]},{key:"wide_bearing_top",label:"Wide Bearing — Top",parts:["wide_bearing_top_outer_ring","wide_bearing_top_balls","wide_bearing_top_inner_ring"]},{key:"ring_pin_bearing",label:"Ring Pin Bearings",parts:["ring_pin_bearing_outer_ring","ring_pin_bearing_balls","ring_pin_bearing_inner_ring"]},{key:"output_pin_bearing",label:"Output Pin Bearings",parts:["output_pin_bearing_outer_ring","output_pin_bearing_balls","output_pin_bearing_inner_ring"]}],qE=new Map(jE.flatMap(n=>n.parts.map(e=>[e,n]))),cp="cyroact.sidebar.compact";function ZE(){try{return localStorage.getItem(cp)==="1"}catch{return!1}}function JE(n,e){const t=document.createElement("div");t.className="sb";const i=document.createElement("div");i.className="sb-title";const s=document.createElement("span");s.className="sb-title-main",s.textContent="CYROACT Version 0.0.1 (23.September.2026)";const r=document.createElement("span");r.className="sb-title-sub",r.textContent="Cycloidal Robotic Actuation Technology";const o=document.createElement("span");o.className="sb-title-sub",o.textContent="Click a part to edit its parameters",i.appendChild(s),i.appendChild(r),i.appendChild(o);const a=document.createElement("label");a.className="sb-compact",a.title="Group bearing components (outer / balls / inner) under one row per bearing and hide parts not used by the current ring gear mode";const c=document.createElement("input");c.type="checkbox",c.className="sb-toggle";const l=document.createElement("span");l.textContent="Compact parts list",a.appendChild(c),a.appendChild(l),i.appendChild(a),t.appendChild(i);const u=document.createElement("div");u.className="sb-search";const h=document.createElement("div");h.className="sb-search-box";const d=document.createElement("input");d.type="search",d.id="sb-search-input",d.placeholder="Search parts  ( / )",d.autocomplete="off",d.spellcheck=!1,d.setAttribute("aria-label","Search parts by name or key");const p=document.createElement("button");p.type="button",p.id="sb-search-clear",p.className="sb-search-clear",p.title="Clear search (Esc)",p.setAttribute("aria-label","Clear search"),p.textContent="×",p.hidden=!0,h.appendChild(d),h.appendChild(p),u.appendChild(h),t.appendChild(u);const g=document.createElement("div");g.id="sb-search-status",g.className="sb-search-status",g.setAttribute("role","status"),g.setAttribute("aria-live","polite"),g.hidden=!0,t.appendChild(g);const _=new Map,m=new Map,f=new Map,y=new Map,v=new Map,x=new Map,T=new Map,M=new Map,R=new Map,P=[];let S=ZE();for(const J of Th){const ie=wd[J],me=pc(J),ee=(ie?.labelEn??J).replace("Module: ",""),pe=document.createElement("section");pe.className=J===Th[0]?"sb-module":"sb-module collapsed",pe.dataset.module=J,T.set(J,pe),R.set(J,me.map(V=>V.key));const Ne=document.createElement("div");Ne.className="sb-module-head";const Ie=document.createElement("input");Ie.type="checkbox",Ie.className="sb-toggle",Ie.checked=!0,Ie.title=`Show/hide all parts in ${ee}`,Ie.addEventListener("change",()=>{e.onToggleModule(J,Ie.checked)}),Ne.appendChild(Ie),y.set(J,Ie);const A=document.createElement("button");A.type="button",A.className="sb-module-collapse";const b=document.createElement("span");b.className="sb-caret",b.textContent="▼";const k=document.createElement("span");k.className="sb-module-name",k.textContent=ee;const j=document.createElement("span");j.className="sb-module-count",j.textContent=`${me.length} parts`,M.set(J,j),A.appendChild(b),A.appendChild(k),A.appendChild(j),A.addEventListener("click",()=>{pe.classList.toggle("collapsed")}),Ne.appendChild(A),pe.appendChild(Ne);const ne=document.createElement("div");ne.className="sb-parts";for(const V of me){const Me=document.createElement("div");Me.className="sb-part-row",Me.dataset.key=V.key,Me.dataset.state="created";const le=document.createElement("input");le.type="checkbox",le.className="sb-toggle",le.checked=!0,le.title=`Show/hide ${V.label}`,le.addEventListener("change",()=>{e.onTogglePart(V.key,le.checked)}),Me.appendChild(le),f.set(V.key,le);const ye=document.createElement("button");ye.type="button",ye.className="sb-part",ye.dataset.key=V.key,ye.title=`${V.label} (${V.key})
· ${Ah.created}`;const Te=document.createElement("span");Te.className="sb-dot";const ae=document.createElement("span");ae.className="sb-label",ae.textContent=V.label,ye.appendChild(Te),ye.appendChild(ae),ye.addEventListener("click",()=>{We(V.key),e.onSelect(V.key)}),Me.appendChild(ye),_.set(V.key,ye),m.set(V.key,Me)}x.set(J,ne),v.set(J,E(me)),pe.appendChild(ne),t.appendChild(pe)}function E(J){const ie=[],me=new Set;for(const ee of J){const pe=qE.get(ee.key);if(!pe){const A=m.get(ee.key);A&&ie.push({kind:"part",row:A});continue}if(me.has(pe.key))continue;me.add(pe.key);const Ne=pe.parts.map(A=>m.get(A)).filter(A=>A!==void 0);if(Ne.length===0)continue;const Ie=C(pe,Ne);P.push(Ie),ie.push({kind:"bearing",group:Ie})}return ie}function C(J,ie){const me=document.createElement("div");me.className="sb-bearing collapsed",me.dataset.bearing=J.key;const ee=document.createElement("button");ee.type="button",ee.className="sb-bearing-head",ee.title=`Show/hide the components of ${J.label}`;const pe=document.createElement("span");pe.className="sb-caret",pe.textContent="▼";const Ne=document.createElement("span");Ne.className="sb-bearing-name",Ne.textContent=J.label;const Ie=document.createElement("span");Ie.className="sb-module-count",Ie.textContent=`${ie.length}`,ee.appendChild(pe),ee.appendChild(Ne),ee.appendChild(Ie);const A=document.createElement("div");A.className="sb-bearing-parts";for(const k of ie)A.appendChild(k);const b={root:me,listEl:A,rows:ie,collapsed:!0};return ee.addEventListener("click",()=>{b.collapsed=!b.collapsed,me.classList.toggle("collapsed",b.collapsed)}),me.appendChild(ee),me.appendChild(A),b}function U(){for(const[J,ie]of v){const me=x.get(J);if(me){me.replaceChildren();for(const ee of ie)if(ee.kind==="part")me.appendChild(ee.row);else if(S){for(const pe of ee.group.rows)ee.group.listEl.appendChild(pe);me.appendChild(ee.group.root)}else for(const pe of ee.group.rows)me.appendChild(pe)}}}function H(J){S=J,c.checked=J,U(),st()}c.addEventListener("change",()=>{try{localStorage.setItem(cp,c.checked?"1":"0")}catch{}H(c.checked)}),c.checked=S,U();const O=document.createElement("div");O.className="sb-legend";const z=document.createElement("div");z.className="sb-legend-item";const X=document.createElement("input");X.type="checkbox",X.className="sb-toggle",X.checked=!0,X.disabled=!0,X.tabIndex=-1;const q=document.createElement("span");q.textContent="Checkbox = show / hide a group or part",z.appendChild(X),z.appendChild(q),O.appendChild(z);for(const[J,ie]of[["created","Built"],["hidden","Hidden by pin_fig"],["skipped","Not built in this set"]]){const me=document.createElement("div");me.className="sb-legend-item";const ee=document.createElement("span");ee.className="sb-dot",ee.dataset.legend=J;const pe=document.createElement("span");pe.textContent=ie,me.appendChild(ee),me.appendChild(pe),O.appendChild(me)}t.appendChild(O);const G=document.createElement("div");G.className="sb-footer";const se=document.createElement("a");se.className="sb-theory",se.href="./theory/",se.textContent="Theory",se.title="Geometry derivation of the cycloidal profile (Method 1)",G.appendChild(se);const re=document.createElement("span");re.className="sb-footer-sep",re.setAttribute("aria-hidden","true"),re.textContent="·",G.appendChild(re);const fe=document.createElement("a");fe.className="sb-notices",fe.href="./THIRD_PARTY_NOTICES.txt",fe.target="_blank",fe.rel="noopener",fe.textContent="Notices",fe.title="Copyright and third-party license notices",G.appendChild(fe),t.appendChild(G),n.appendChild(t);let Ce=null,Ge={skippedByParams:[]};function We(J){Ce!==null&&m.get(Ce)?.classList.remove("selected"),Ce=J,J!==null&&m.get(J)?.classList.add("selected")}function ke(J){const ie=It(J);ie&&T.get(ie.module)?.classList.remove("collapsed");for(const ee of P)ee.rows.some(pe=>pe.dataset.key===J)&&(ee.collapsed=!1,ee.root.classList.remove("collapsed"));Z!==""&&(d.value="",ve(""));const me=m.get(J);me&&!me.hidden&&me.scrollIntoView({block:"nearest"})}function Y(J){Ge=J;const ie=new Set(J.skippedByParams),me=new Set(J.hiddenByPinFig);for(const[ee,pe]of m){const Ne=ie.has(ee)?"skipped":me.has(ee)?"hidden":"created";pe.dataset.state=Ne;const Ie=It(ee)?.label??ee,A=_.get(ee);A&&(A.title=`${Ie} (${ee})
· ${Ah[Ne]}`)}}let Z="";function Ee(){const J=Z.trim().toLowerCase();return J===""?[]:J.split(/\s+/)}function Ue(J,ie){const ee=`${It(J)?.label??""} ${J}`.toLowerCase();return ie.every(pe=>ee.includes(pe))}function ve(J){Z=J,p.hidden=J==="",Xe()}function Xe(){const J=Ee(),ie=J.length>0,me=L,ee=me!==null&&me.available.size>0;let pe=0;for(const[Ne,Ie]of m)if(ie){const A=Ue(Ne,J);Ie.hidden=!A,A&&(pe+=1)}else Ie.hidden=S&&ee&&me!==null&&!me.available.has(Ne);for(const[Ne,Ie]of T){const A=R.get(Ne)??[],b=M.get(Ne);if(ie){let k=0;for(const j of A)m.get(j)?.hidden===!1&&(k+=1);Ie.hidden=k===0,Ie.classList.toggle("search-open",k>0),b&&(b.textContent=`${k} of ${A.length} parts`)}else Ie.hidden=!1,Ie.classList.remove("search-open"),b&&(b.textContent=`${A.length} parts`)}for(const Ne of P){const Ie=Ne.rows.some(A=>!A.hidden);Ne.root.hidden=S&&!Ie,Ne.root.classList.toggle("search-open",ie&&Ie)}ie?(g.hidden=!1,g.textContent=pe>0?`${pe} of ${m.size} parts match`:`No parts match "${Z.trim()}"`):(g.hidden=!0,g.textContent="")}d.addEventListener("input",()=>{ve(d.value)}),d.addEventListener("keydown",J=>{if(J.key==="Escape")J.stopPropagation(),d.value!==""?(d.value="",ve("")):d.blur();else if(J.key==="Enter"){const ie=[...m].find(([,me])=>!me.hidden);ie&&(We(ie[0]),e.onSelect(ie[0]))}}),p.addEventListener("click",()=>{d.value="",ve(""),d.focus()});function vt(J){if(J.key!=="/"||J.ctrlKey||J.metaKey||J.altKey)return;const ie=J.target;ie instanceof HTMLInputElement||ie instanceof HTMLTextAreaElement||ie instanceof HTMLSelectElement||ie instanceof HTMLElement&&ie.isContentEditable||(J.preventDefault(),d.focus(),d.select())}window.addEventListener("keydown",vt);let L=null;function st(){const J=e.getVisibility();L=J;const ie=new Set(Ge.skippedByParams);for(const[me,ee]of f){const pe=J.available.has(me);ee.disabled=!pe,ee.checked=pe&&J.partVisible[me]!==!1;const Ne=It(me)?.label??me;ee.title=pe?`Show/hide ${Ne}`:`${Ne} — `+(ie.has(me)?"not built with this parameter set":"not in the current ring gear mode")}for(const[me,ee]of y)ee.checked=J.moduleVisible[me]!==!1;Xe()}function ze(){window.removeEventListener("keydown",vt),t.remove()}return{select:We,reveal:ke,setStatus:Y,refreshVisibility:st,destroy:ze}}const Cc=[{label:"HK0408 · 8 × 4 × 8",outerDiameter:8,boreDiameter:4,width:8},{label:"HK0608 · 10 × 6 × 8",outerDiameter:10,boreDiameter:6,width:8},{label:"HK0808 · 12 × 8 × 8",outerDiameter:12,boreDiameter:8,width:8},{label:"HK1010 · 14 × 10 × 10",outerDiameter:14,boreDiameter:10,width:10},{label:"HK1210 · 16 × 12 × 10",outerDiameter:16,boreDiameter:12,width:10},{label:"HK1612 · 22 × 16 × 12",outerDiameter:22,boreDiameter:16,width:12},{label:"HK2016 · 26 × 20 × 16",outerDiameter:26,boreDiameter:20,width:16}],qs="Custom / current size",up={ring_pin_bearing_outer_ring:{odKey:"d",boreKey:"housing_pins",heightKey:"outerring_bearing_height",odIsDiameter:!0},ring_pin_bearing_balls:{odKey:"d",boreKey:"housing_pins",heightKey:"outerring_bearing_height",odIsDiameter:!0},ring_pin_bearing_inner_ring:{odKey:"d",boreKey:"housing_pins",heightKey:"outerring_bearing_height",odIsDiameter:!0},output_pin_bearing_outer_ring:{odKey:"p",boreKey:"output_pins",heightKey:"powerout_bearing_height",odIsDiameter:!1},output_pin_bearing_balls:{odKey:"p",boreKey:"output_pins",heightKey:"powerout_bearing_height",odIsDiameter:!1},output_pin_bearing_inner_ring:{odKey:"p",boreKey:"output_pins",heightKey:"powerout_bearing_height",odIsDiameter:!1}},QE=1e-6;function ds(n,e){return Math.abs(n-e)<=QE}function eS(n,e){const t=n,i=Number(t[e.odKey]),s=e.odIsDiameter?i:i*2,r=Number(t[e.boreKey])*2,o=Math.min(Number(t[e.heightKey]),Number(t.plate_thickness));return Cc.find(c=>ds(c.outerDiameter,s)&&ds(c.boreDiameter,r)&&ds(c.width,o))?.label??qs}function tS(n,e,t){const i=Cc.find(r=>r.label===t);if(!i)return!1;const s=n;return s[e.odKey]=e.odIsDiameter?i.outerDiameter:i.outerDiameter/2,s[e.boreKey]=i.boreDiameter/2,s[e.heightKey]=i.width,Number(s.plate_thickness)<i.width&&(s.plate_thickness=i.width),!0}const Pc={shaft:[{label:"6802 · 15 × 24 × 5",outerDiameter:24,boreDiameter:15,width:5},{label:"6902 · 15 × 28 × 7",outerDiameter:28,boreDiameter:15,width:7},{label:"6002 · 15 × 32 × 9",outerDiameter:32,boreDiameter:15,width:9},{label:"6202 · 15 × 35 × 11",outerDiameter:35,boreDiameter:15,width:11}],wide:[{label:"6809 · 45 × 58 × 7",outerDiameter:58,boreDiameter:45,width:7},{label:"6810 · 50 × 65 × 7",outerDiameter:65,boreDiameter:50,width:7}]},hp={input_bearing_outer_ring:{group:"shaft",odKey:"radius_one",boreKey:"input_inner_bearing",widthKey:"input_hight_bearing"},input_bearing_balls:{group:"shaft",odKey:"radius_one",boreKey:"input_inner_bearing",widthKey:"input_hight_bearing"},input_bearing_inner_ring:{group:"shaft",odKey:"radius_one",boreKey:"input_inner_bearing",widthKey:"input_hight_bearing"},output_bearing_outer_ring:{group:"shaft",odKey:"radius_one",boreKey:"input_inner_bearing",widthKey:"input_hight_bearing"},output_bearing_balls:{group:"shaft",odKey:"radius_one",boreKey:"input_inner_bearing",widthKey:"input_hight_bearing"},output_bearing_inner_ring:{group:"shaft",odKey:"radius_one",boreKey:"input_inner_bearing",widthKey:"input_hight_bearing"},wide_bearing_top_outer_ring:{group:"wide",odKey:"wide_or",boreKey:"radius_two",widthKey:"wide_hight"},wide_bearing_top_balls:{group:"wide",odKey:"wide_or",boreKey:"radius_two",widthKey:"wide_hight"},wide_bearing_top_inner_ring:{group:"wide",odKey:"wide_or",boreKey:"radius_two",widthKey:"wide_hight"},wide_bearing_bottom_outer_ring:{group:"wide",odKey:"wide_or",boreKey:"radius_two",widthKey:"wide_hight"},wide_bearing_bottom_balls:{group:"wide",odKey:"wide_or",boreKey:"radius_two",widthKey:"wide_hight"},wide_bearing_bottom_inner_ring:{group:"wide",odKey:"wide_or",boreKey:"radius_two",widthKey:"wide_hight"}};function nS(n,e){const t=n,i=Number(t[e.odKey])*2,s=Number(t[e.boreKey])*2,r=Number(t[e.widthKey]);return Pc[e.group].find(a=>ds(a.outerDiameter,i)&&ds(a.boreDiameter,s)&&ds(a.width,r))?.label??qs}function iS(n,e,t){const i=Pc[e.group].find(a=>a.label===t);if(!i)return!1;const s=n,r=i.outerDiameter/2,o=i.boreDiameter/2;if(s[e.odKey]=r,s[e.boreKey]=o,s[e.widthKey]=i.width,e.group==="shaft"){s.offset_drive_high01=i.width,s.offset_drive_outer=Math.min(Number(s.offset_drive_outer??r-1),r-.5);const a=i.width+Number(s.offset_drive_high02??4)-Number(s.flange_high01??5)-Number(s.flange_high02??7);a>Number(s.fp_out_r14_depth??0)&&(s.fp_out_r14_depth=Math.min(a,Number(s.fp_out_thickness??5)))}else s.flange_high02=i.width,s.end_plate_hight=i.width+5;return!0}function sS(n){const e=new Set(op[n]??[]),t=up[n];t&&(e.add(t.odKey),e.add(t.boreKey),e.add(t.heightKey),e.add("plate_thickness"));const i=hp[n];return i&&(e.add(i.odKey),e.add(i.boreKey),e.add(i.widthKey),i.group==="shaft"?(e.add("offset_drive_high01"),e.add("offset_drive_outer"),e.add("fp_out_r14_depth")):(e.add("flange_high02"),e.add("end_plate_hight"))),[...e]}const rS=90;function oS(n){const e=n.domElement,t=e.querySelector(".name");if(!t||e.clientWidth===0)return;const i=e.clientWidth-8;t.offsetWidth+rS>i&&e.classList.add("stacked-label")}function Yl(n,e){const t=n*2**(e+1);if(Number.isInteger(t)&&t%2===1){const i=t*5**e,s=i%4===1?(i-1)/2:(i+1)/2,r=String(s).padStart(e+1,"0");return`${r.slice(0,-e)}.${r.slice(-e)}`}return n.toFixed(e)}function Rh(n){const e=n,t=Number(e.D),i=Math.trunc(Number(e.N));if(!Number.isFinite(t)||!Number.isFinite(i)||t<=0||i<2)return"Base Circle(R) = -- mm  |  Rolling Circle (r) = -- mm";const s=t/2;return`Base Circle (R) = ${Yl((i-1)*(s/i),2)} mm  |  Rolling Circle (r) = ${Yl(s/i,1)} mm`}function Ch(n){const e=n,t=Number(e.D),i=Math.trunc(Number(e.N));if(!Number.isFinite(t)||!Number.isFinite(i)||t<=0||i<2)return'If you select mode "NonePin" -> Adjust sli_e = Rolling Circle / 2';const r=t/2/i;return`If you select mode NonePin -> Adjust sli_e = Rolling Circle (r) / 2 = ${Yl(r/2,1)} mm`}function aS(n,e){let t=null,i=null,s=[],r=null,o=null,a=null,c=null,l=null;function u(){t?.destroy(),t=null,s=[],r=null,o=null,a=null,c=null,l=null}function h(){const x=e.getParams();r&&(r.textContent=Rh(x)),o&&(o.textContent=Ch(x))}function d(){for(const x of s)x.controller.updateDisplay();h()}function p(){a===null||l===null||(a.size=l(),c?.updateDisplay())}function g(x,T){const M=[`Parameter: ${x}`];T.note&&M.push(T.note);const R=wh(x);if(R.length>1){M.push(`* shared with ${R.length} parts:`);for(const P of R)M.push(`· ${It(P)?.label??P}`)}return M.join(`
`)}function _(x,T){const M=x;if(T.kind==="boolean")return t.add(M,T.key);if(T.kind==="select"&&T.options&&T.options.length>0){const R={};return T.options.forEach((P,S)=>{R[P]=T.optionValues?.[S]??P}),t.add(M,T.key,R)}return T.min!==null&&T.max!==null&&T.step!==null?t.add(M,T.key,T.min,T.max,T.step):t.add(M,T.key)}function m(x,T,M,R,P,S,E){const C={size:M()};a=C,l=M;const U=t.add(C,"size",T).name(x);c=U,U.domElement.title=P;const H=document.createElement("div");H.className="pp-calc-note",H.textContent=S,U.domElement.parentElement?.insertBefore(H,U.domElement),U.onFinishChange(O=>{O!==qs&&R(O),d(),p(),e.onApply(E)})}function f(x){if(u(),i=x,x===null){const C=n.addFolder("Part parameters");C.add({info:"← Click a part in the 3D view or the list on the left"},"info").name("No part selected").disable(),C.open(),t=C;return}const T=It(x),M=n.addFolder(`Parameters: ${T?.label??x}`);t=M;const R=e.getParams(),P=[...op[x]??[]],S=up[x];S&&m("Bearing Size (HK)",[qs,...Cc.map(C=>C.label)],()=>eS(e.getParams(),S),C=>tS(R,S,C),`Standard drawn-cup needle roller bearing (no inner ring).
Selecting a size writes OD, bore and width into the design parameters.`,"Standard HK sizes set OD/bore/width. d or p and plate thickness are adjusted so the selected bearing fits.",S.odKey);const E=hp[x];E&&m("Bearing Size (ISO)",[qs,...Pc[E.group].map(C=>C.label)],()=>nS(e.getParams(),E),C=>iS(R,E,C),`Standard ISO deep-groove ball bearing.
Selecting a size writes outer diameter, bore and width into the design parameters.`,E.group==="shaft"?"ISO sizes set OD/bore/width. Flange bore, offset-drive sleeve and seat heights are adjusted so the bearing fits. Input and output bearings always share this size.":"ISO sizes set OD/bore/width. Output-flange seat and end-plate thickness are adjusted so the bearing fits. Top and bottom wide bearings always share this size.",E.odKey),P.length===0&&M.add({info:"(this part has no private parameters in the table)"},"info").disable();for(const C of P){const U=ss[C];if(!U)continue;const H=_(R,U),O=wh(C).length>1;if(H.name(`${U.label}${O?" *":""}`),H.domElement.title=g(C,U),H.onFinishChange(()=>{e.onApply(C),p()}),C==="D"||C==="e"){const z=document.createElement("div");z.className="pp-calc-note",z.textContent=C==="D"?Rh(R):Ch(R),H.domElement.parentElement?.insertBefore(z,H.domElement),C==="D"?r=z:o=z}(C==="D"||C==="N")&&H.onChange(()=>h()),s.push({controller:H})}M.open();for(const C of s)oS(C.controller)}function y(){d(),p()}function v(){return i}return{showPart:f,refreshValues:y,currentPart:v}}function Kr(n,e,t,i){const s=document.createElement("button");return s.type="button",s.id=n,s.textContent=e,s.title=t,s.addEventListener("click",i),s}function lS(n,e){const t=document.createElement("span");t.id="pa-label",t.className="pa-label",t.hidden=!0;const i=Kr("pa-isolate","◎ Isolate","Show only the selected part (I)",e.onIsolate),s=Kr("pa-reset","Reset part","Reset the selected part to default values",e.onReset),r=Kr("pa-undo","↩ Undo","Undo the last change (Ctrl+Z)",e.onUndo),o=Kr("pa-clear","×","Clear selection",e.onClear);o.setAttribute("aria-label","Clear selection"),n.replaceChildren(t,i,s,r,o);function a(l){const u=l.selectedKey!==null;n.hidden=!u&&!l.canUndo,t.hidden=!u,t.textContent=u?`◆ ${l.selectedLabel??l.selectedKey}`:"",t.title=u?`${l.selectedLabel??l.selectedKey} (${l.selectedKey})`:"",i.hidden=!u,i.textContent=l.isolated?"◉ Isolated":"◎ Isolate",i.setAttribute("aria-pressed",String(l.isolated)),i.title=l.isolated?"Show all parts again (I)":"Show only the selected part (I)",s.hidden=!u,s.disabled=!l.canReset,s.title=l.resetTitle,o.hidden=!u,r.disabled=!l.canUndo,r.title=l.undoTitle}function c(){n.replaceChildren(),n.hidden=!0}return{update:a,destroy:c}}function cS(n){return n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement||n instanceof HTMLSelectElement||n instanceof HTMLElement&&n.isContentEditable}function uS(n,e,t){const i=()=>{n.open||(n.showModal(),e.setAttribute("aria-expanded","true"))},s=()=>{n.open&&n.close(),e.setAttribute("aria-expanded","false")},r=()=>{n.open?s():i()};e.setAttribute("aria-controls",n.id),e.setAttribute("aria-expanded","false"),e.addEventListener("click",i),t.addEventListener("click",s),n.addEventListener("close",()=>{e.setAttribute("aria-expanded","false")}),n.addEventListener("click",a=>{a.target===n&&s()});const o=a=>{a.ctrlKey||a.metaKey||a.altKey||a.key!=="?"&&a.key!=="F1"||cS(a.target)||(a.preventDefault(),r())};return window.addEventListener("keydown",o),{open:i,close:s,toggle:r,get isOpen(){return n.open}}}function hS(n){const e=Math.max(Math.trunc(Number(n.N))-1,1),t=Number(n.e),i=Number(n.D)/2,s=i>1e-6?Math.asin(Math.max(-1,Math.min(1,e*t/i)))*180/Math.PI:0;return`Ratio = ${e} : 1  (N-1)
Mesh Angle (max) ~ ${s.toFixed(1)} deg  (e=${t.toFixed(2)})`}const dS=5,Ha=new vn,pS=new D;class fS{scene;controls;clip;callbacks;canvas;raycaster=new gd;ndc=new Be;down=null;pendingMove=null;hoverRaf=0;hoveredKey=null;clipMode;unsubscribeFrame;constructor(e,t,i,s){this.scene=e,this.controls=t,this.clip=i,this.callbacks=s,this.canvas=e.renderer.domElement,this.clipMode=i.enabled,window.addEventListener("pointerdown",this.onPointerDown,{capture:!0}),this.canvas.addEventListener("pointermove",this.onPointerMove),this.canvas.addEventListener("pointerleave",this.onPointerLeave),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerCancel),this.unsubscribeFrame=e.addFrameCallback(this.onFrame)}pickAt(e,t){const i=this.canvas.getBoundingClientRect();return i.width<=0||i.height<=0?null:(this.ndc.set((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),this.scene.camera.updateMatrixWorld(),this.raycaster.setFromCamera(this.ndc,this.scene.camera),this.clip.enabled?this.clip.pick(this.raycaster):this.pickMain())}pickMain(){const e=this.raycaster.ray,t=[];for(const r of this.controls.pickableMeshes()){r.geometry.boundingBox||r.geometry.computeBoundingBox();const o=r.geometry.boundingBox;if(!o)continue;Ha.copy(o).applyMatrix4(r.matrixWorld);const a=e.intersectBox(Ha,pS);if(!a)continue;const c=Ha.containsPoint(e.origin)?0:e.origin.distanceTo(a);t.push({mesh:r,near:c})}t.sort((r,o)=>r.near-o.near);let i=null,s=1/0;for(const r of t){if(r.near>s)break;const o=this.raycaster.intersectObject(r.mesh,!1);o.length>0&&o[0].distance<s&&(s=o[0].distance,i=Mt(r.mesh.name))}return i}onPointerDown=e=>{e.target===this.canvas&&(this.cancelHoverFrame(),e.button===0&&(this.down={x:e.clientX,y:e.clientY,pointerId:e.pointerId}))};onPointerMove=e=>{if(this.down!==null||e.buttons!==0){this.clearHover();return}if(this.clip.enabled){this.clearHover();return}this.pendingMove={clientX:e.clientX,clientY:e.clientY},this.hoverRaf===0&&(this.hoverRaf=requestAnimationFrame(this.flushHover))};flushHover=()=>{this.hoverRaf=0;const e=this.pendingMove;if(this.pendingMove=null,!e||this.clip.enabled)return;const t=this.pickAt(e.clientX,e.clientY);this.hoveredKey=t,this.callbacks.onHover(t,t===null?null:e)};onPointerLeave=()=>{this.clearHover()};onPointerUp=e=>{const t=this.down;!t||e.button!==0||e.pointerId!==t.pointerId||(this.down=null,Math.hypot(e.clientX-t.x,e.clientY-t.y)>dS)||this.callbacks.onPick(this.pickAt(e.clientX,e.clientY))};onPointerCancel=()=>{this.down=null,this.clearHover()};onFrame=()=>{this.clip.enabled!==this.clipMode&&(this.clipMode=this.clip.enabled,this.clipMode&&this.clearHover())};cancelHoverFrame(){this.hoverRaf!==0&&(cancelAnimationFrame(this.hoverRaf),this.hoverRaf=0),this.pendingMove=null}clearHover(){this.cancelHoverFrame(),this.hoveredKey!==null&&(this.hoveredKey=null,this.callbacks.onHover(null,null))}dispose(){this.cancelHoverFrame(),this.unsubscribeFrame(),window.removeEventListener("pointerdown",this.onPointerDown,{capture:!0}),this.canvas.removeEventListener("pointermove",this.onPointerMove),this.canvas.removeEventListener("pointerleave",this.onPointerLeave),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerCancel)}}const dp=1,Ph=4096;function mS(n){const e=new TextEncoder().encode(n);let t="";for(const i of e)t+=String.fromCharCode(i);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function gS(n){if(!/^[A-Za-z0-9_-]+$/.test(n))return null;const e=n.replace(/-/g,"+").replace(/_/g,"/"),t=e+"=".repeat((4-e.length%4)%4);try{const i=atob(t),s=Uint8Array.from(i,r=>r.charCodeAt(0));return new TextDecoder().decode(s)}catch{return null}}function _S(n){const e=Io(n),t={};for(const[i,s]of Object.entries(e))Object.prototype.hasOwnProperty.call(wt,i)&&s!==wt[i]&&(t[i]=s);return t}function xS(n){const e=_S(n);if(Object.keys(e).length===0)return"";const t=JSON.stringify({v:dp,p:e});return`#p=${mS(t)}`}function pp(n){const e=n.startsWith("#")?n.slice(1):n;if(e===""||e.length>Ph)return null;let t;try{t=new URLSearchParams(e).get("p")}catch{return null}if(!t||t.length>Ph)return null;const i=gS(t);if(i===null)return null;let s;try{s=JSON.parse(i)}catch{return null}if(typeof s!="object"||s===null)return null;const r=s;if(r.v!==dp)return null;const o=r.p;return typeof o!="object"||o===null?null:Ac(o)}function fp(n,e=window.location.href){const t=new URL(e),i=xS(n);return t.hash=i===""?"":i.slice(1),t.toString()}function de(n,e){return Object.is(n,-0)?`-${0 .toFixed(e)}`:n.toFixed(e)}function St(n,e,t){const i=n[e];if(typeof i=="number"&&Number.isFinite(i))return i;const s=Number(i);return Number.isFinite(s)?s:t}function Lh(n){const e=St(n,"D",80),t=St(n,"d",10),i=St(n,"p",5),s=St(n,"e",2),r=St(n,"Rm",2.5),o=St(n,"Rd",20),a=Math.max(2,Math.trunc(St(n,"N",10))),c=Math.max(1,Math.trunc(St(n,"num_plates",1))),l=e/2,u=(a-1)*(l/a),h=l/a,d=St(n,"housing_pins",3),p=d||t*.5,g=t/2,_=St(n,"clearance",0),m=St(n,"output_pins",3),f=m||i,y=St(n,"sleeve_outer",10),v=y||r+s+3,x=St(n,"offset_outer_pins",7),T=St(n,"inner_housing_radius",0);return{numPlates:c,rBase:u,rRoll:h,se:s,pinRadius:p,rollerRadius:g,toothClearance:_,discToothOffset:g+_,wallOffset:g-s,sleeveOuter:v,outputHolePitch:o,outputPinRadius:f,outputPinBearingRadius:i,holeCount:Math.max(1,Math.trunc(St(n,"n",6))),showOutputPins:n.show_output_pins!==!1,housingRadius:l,innerHousingRadius:T,ringGearRollersCount:a,ringGearRollersRadius:p,housingHoleRadius:x||p,outerHousingRadius:St(n,"outer_housing_radius",54)}}function Ga(n){return{machineMode:String(n.machine_mode??"").includes("CNC")?"CNC":"Wire-EDM",feedRate:St(n,"feed_rate",500),cutDepth:St(n,"cut_depth",-1.5),stepDown:St(n,"step_down",.5),spindleSpeed:Math.trunc(St(n,"spindle_speed",4500))}}function yS(n){return{0:0,2:1,1:2}[n]??0}class Zs{geometry;constructor(e){this.geometry=e}static computeZPasses(e,t,i){if(e==="CNC"&&t<0){const s=[];let r=-i;for(;r>=t;)s.push(r),r-=i;return(s.length===0||s[s.length-1]>t)&&s.push(t),s}return[t]}static buildHeader(e,t,i){const s=["%","; --------------------------------------------------"];return s.push(...e),s.push("; --------------------------------------------------","G21          ; Set Units to Millimeters (mm)","G90          ; Absolute Positioning System"),t==="CNC"?s.push(`M03 S${i}    ; Start Spindle (Dynamic RPM)`):s.push("; M41","M03 S1000    ; Fake Spindle to Activate Candle Rendering Trace"),s}computeDiscCamAndProfile(e,t=1440){const i=e*(2*Math.PI/this.geometry.numPlates),s=-i*this.geometry.rRoll/this.geometry.rBase,r=this.geometry.se*Math.cos(i),o=this.geometry.se*Math.sin(i),a=yi(0,2*Math.PI,Math.trunc(t)),c=Jd(this.geometry.rBase,this.geometry.rRoll,this.geometry.se,this.geometry.discToothOffset,a),l=Math.cos(s),u=Math.sin(s),h=new Float64Array(c.x.length),d=new Float64Array(c.y.length);for(let p=0;p<c.x.length;p+=1){const g=c.x[p],_=c.y[p];h[p]=g*l-_*u+r,d[p]=g*u+_*l+o}return{cxCam:r,cyCam:o,x:h,y:d}}gcodeOpCenterBore(e,t,i,s,r,o){const a=t+s,c=[`; --- OPERATION 1: CUT CENTER BORE DISC #${e} ---`,"G00 Z5.0",`G00 X${de(a,3)} Y${de(i,3)} ; Move to start position`];for(const l of r){c.push(`G00 X${de(a,3)} Y${de(i,3)} ; Ensure position at entry`),c.push(`G01 Z${de(l,2)} F150.0 ; Plunge to Z layer`);for(let u=1;u<=360;u+=1){const h=u*(Math.PI/180),d=t+s*Math.cos(h),p=i+s*Math.sin(h);c.push(`G01 X${de(d,3)} Y${de(p,3)} F${de(o,1)}`)}}return c.push("G00 Z5.0"),c}gcodeOpOutputHoles(e,t,i,s,r,o){const a=[";",`; --- OPERATION 2: CUT ${this.geometry.holeCount} OUTPUT HOLES DISC #${e} ---`],c=3*Math.PI/(this.geometry.ringGearRollersCount-1)-Math.PI/3;for(let l=0;l<this.geometry.holeCount;l+=1){const u=l*(2*Math.PI/this.geometry.holeCount)+c,h=this.geometry.outputHolePitch*Math.cos(u)+t,d=this.geometry.outputHolePitch*Math.sin(u)+i,p=h+s,g=d;a.push(`; Hole #${l+1}`),a.push(`G00 X${de(p,3)} Y${de(g,3)} ; Rapid to safe starting rim position`);for(const _ of r){a.push(`G00 X${de(p,3)} Y${de(g,3)} ; Reset entry coordinate`),a.push(`G01 Z${de(_,2)} F150.0 ; Plunge to Z layer`);for(let m=1;m<=360;m+=1){const f=m*(Math.PI/180),y=h+s*Math.cos(f),v=d+s*Math.sin(f);a.push(`G01 X${de(y,3)} Y${de(v,3)} F${de(o,1)}`)}}a.push("G00 Z5.0")}return a}gcodeOpOuterProfile(e,t,i,s,r){const o=t[0],a=i[0],c=[";",`; --- OPERATION 3: CUT OUTER PROFILE DISC #${e} ---`,`G00 X${de(o,3)} Y${de(a,3)} ; Rapid to outer perimeter entry`];for(const l of s){c.push(`G00 X${de(o,3)} Y${de(a,3)} ; Safe entry alignment`),c.push(`G01 Z${de(l,2)} F150.0 ; Plunge to Z layer`);for(let u=1;u<t.length;u+=1)c.push(`G01 X${de(t[u],3)} Y${de(i[u],3)} F${de(r,1)}`);c.push(`G01 X${de(o,3)} Y${de(a,3)} ; Close Profile Loop`)}return c.push("G00 Z5.0","M05","M30","%"),c}generateDiscLayerGcode(e,t,i,s,r){const o=e+1,{cxCam:a,cyCam:c,x:l,y:u}=this.computeDiscCamAndProfile(e),h=this.geometry.sleeveOuter,d=this.geometry.outputPinBearingRadius+this.geometry.se;let p=Zs.buildHeader([`; MASTER CYCLOID G-CODE - CYCLOID_DISC_LAYER #${o} OF ${this.geometry.numPlates}`,`; MACHINE OPERATION MODE: ${t}`,`; PROFILE SPECS: CAM OFFSET e=${de(this.geometry.se,2)} mm | CENTER (X=${de(a,1)}, Y=${de(c,1)})`],t,r);return p=p.concat(this.gcodeOpCenterBore(o,a,c,h,s,i)),this.geometry.showOutputPins?p=p.concat(this.gcodeOpOutputHoles(o,a,c,d,s,i)):p=p.concat([";","; --- OPERATION 2: SKIPPED (Show Output Pins & Disc Holes = OFF) ---"]),p=p.concat(this.gcodeOpOuterProfile(o,l,u,s,i)),{filename:`cycloid_disc_layer_${o}.nc`,text:p.join(`
`)}}computeRingPinProfile(e,t,i,s,r){if(e<3)throw new Error("ring_gear_rollers_count must be at least 3");if(i<=0||t<=i)throw new Error("Invalid housing_radius or pin radius");const o=2*Math.PI/e,a=2*t*Math.sin(o/2);if(2*i>=a)throw new Error("Pin radius is too large; adjacent pins overlap");let c=r??0;c||(c=t),Math.abs(c-t)<i&&i<c+t||(c=t);const l=(c**2+t**2-i**2)/(2*c*t),u=Math.acos(Math.max(-1,Math.min(1,l))),h=Math.atan2(c*Math.sin(u),c*Math.cos(u)-t);if(o<=2*u)throw new Error("No ring gap remains between adjacent pin reliefs");const d=32,p=20,g=[],_=(m,f)=>{if(g.length>0){const y=g[g.length-1];if(Math.abs(y[0]-m)<=1e-9+1e-5*Math.abs(m)&&Math.abs(y[1]-f)<=1e-9+1e-5*Math.abs(f))return}g.push([m,f])};for(let m=0;m<e;m+=1){const f=m*o,y=yi(s?f+2*Math.PI-h:f-h,f+h,d),v=Math.cos(f),x=Math.sin(f);for(let M=0;M<y.length;M+=1){const R=y[M];_(t*v+i*Math.cos(R),t*x+i*Math.sin(R))}const T=yi(f+u,f+o-u,p);for(let M=1;M<T.length;M+=1){const R=T[M];_(c*Math.cos(R),c*Math.sin(R))}}return g[g.length-1]=g[0].slice(),g}gcodeHousingInternalContour(e,t,i,s){const r=e[0][0],o=e[0][1],a=[s,"G00 Z5.0",`G00 X${de(r,3)} Y${de(o,3)} ; Safe rapid approach to stator starting point`];for(const c of t){a.push(`G00 X${de(r,3)} Y${de(o,3)} ; Lock entrance coordinate before plunges`),a.push(`G01 Z${de(c,2)} F150.0 ; Plunge Feed into Z Level`);for(let l=1;l<e.length;l+=1){const u=e[l];a.push(`G01 X${de(u[0],3)} Y${de(u[1],3)} F${de(i,1)}`)}a.push(`G01 X${de(r,3)} Y${de(o,3)} F${de(i,1)} ; Close Path Contour`)}return a.push("G00 Z5.0"),a}computeStatorLobeProfile(){const e=yi(0,2*Math.PI,1440);return Qd(this.geometry.rBase,this.geometry.rRoll,this.geometry.se,this.geometry.wallOffset,e)}gcodeStatorLobeContour(e,t,i,s,r){const o=e[0],a=t[0],c=["; --- OPERATION 1: HOUSING INTERNAL STATOR LOBE PROFILE CONTOUR ---","G00 Z5.0",`G00 X${de(o,3)} Y${de(a,3)}`,`G01 Z${de(r,2)} F150.0`];for(const l of i){c.push(`G00 X${de(o,3)} Y${de(a,3)} ; Reset entrance coordinates`),c.push(`G01 Z${de(l,2)} F150.0 ; Plunge Feed into Z layer`);for(let u=1;u<e.length;u+=1)c.push(`G01 X${de(e[u],3)} Y${de(t[u],3)} F${de(s,1)}`);c.push(`G01 X${de(o,3)} Y${de(a,3)} ; Close Stator Lobe Profile Edge`,"G00 Z5.0")}return c.push("G00 Z5.0"),c}gcodeOuterBoundaryCut(e,t){const i=this.geometry.outerHousingRadius,s=i+15,r=0,o=[";","; --- OPERATION 2: OUTERCIRCLE BODY CUT (LEAD-IN TRAJECTORY & SAFETY BRIDGE) ---","G00 Z5.0",`G00 X${de(s,3)} Y${de(r,3)} ; Safe approach entry coordinate outside raw blank stock`];for(let a=0;a<e.length;a+=1){const c=e[a],l=a===e.length-1;o.push(`; --- Z Layer Pass ${a+1} of ${e.length} (Z = ${de(c,2)}) ---`,`G01 Z${de(c,2)} F150.0 ; Plunge Feed into Z layer`,`G01 X${de(i,3)} Y0.000 F${de(t,1)} ; [Lead-In Pass] Straight line entry cut piercing`);for(let u=1;u<=356;u+=1){const h=u*(Math.PI/180);o.push(`G01 X${de(i*Math.cos(h),3)} Y${de(i*Math.sin(h),3)} F${de(t,1)}`)}l?o.push("M00          ; [SAFETY TAB STOP] Program pauses! Secure housing with magnets or clamp tabs to avoid wire breakage.","; Cycle start resumes to dissolve remaining 2mm tab support bridge instantly."):o.push("; [Skipping M00 Hold] Material is still thick enough on previous depth layers.");for(let u=357;u<=360;u+=1){const h=u*(Math.PI/180);o.push(`G01 X${de(i*Math.cos(h),3)} Y${de(i*Math.sin(h),3)} F${de(t,1)}`)}o.push(`G01 X${de(s,3)} Y${de(r,3)} F${de(t,1)} ; Retract to safe entry point before next step`)}return o.push("G00 Z5.0","M05","M30","%"),o}generateHousingGcode(e,t,i,s,r,o){const a=yS(e);let c,l;a===0?(c="OUTER_HOUSING_GEAR (MODE: SEPARATE PIN BORES)",l="outer_housing_gear_pin_bores.nc"):a===1?(c="OUTER_HOUSING_GEAR (MODE: INTEGRAL INTERNAL PINS)",l="outer_housing_gear_integrated_pins.nc"):(c="OUTER_HOUSING_GEAR (MODE: STATOR LOBE PROFILE)",l="outer_housing_gear_stator_lobe.nc");let u=Zs.buildHeader([`; MASTER CYCLOID G-CODE - ${c}`,`; MACHINE OPERATION MODE: ${t}`,"; PRODUCTION SPECS: EXTERNAL SEPARATION PROCESS WITH SAFETY TAB BRIDGE"],t,r);const h=this.geometry.housingRadius,d=this.geometry.ringGearRollersCount;if(a===0){const p=this.computeRingPinProfile(d,h,this.geometry.housingHoleRadius,!1,this.geometry.innerHousingRadius||void 0);u=u.concat(this.gcodeHousingInternalContour(p,o,i,"; --- OPERATION 1: INTERNAL CORE - PIN RELIEF SINGLE CONTOUR ---"))}else if(a===1){const p=this.computeRingPinProfile(d,h,this.geometry.housingHoleRadius,!0,this.geometry.innerHousingRadius||void 0);u=u.concat(this.gcodeHousingInternalContour(p,o,i,"; --- OPERATION 1: INTERNAL PIN + TRIMMED RING ARC ---"))}else{const p=this.computeStatorLobeProfile();u=u.concat(this.gcodeStatorLobeContour(p.x,p.y,o,i,s))}return u=u.concat(this.gcodeOuterBoundaryCut(o,i)),{filename:l,text:u.join(`
`)}}generateGcodeForAllLayers(e){const t=Zs.computeZPasses(e.machineMode,e.cutDepth,e.stepDown),i=[];for(let s=0;s<this.geometry.numPlates;s+=1)i.push(this.generateDiscLayerGcode(s,e.machineMode,e.feedRate,t,e.spindleSpeed));return i.push(this.generateHousingGcode(e.pinFig,e.machineMode,e.feedRate,e.cutDepth,e.spindleSpeed,t)),i}}function Kl(n){return n===0?"Housing-Pins":n===2?"Housing+Pins":"NonePin"}function bS(n,e){const t=n.lastIndexOf("."),i=t>=0?n.slice(0,t):n,s=t>=0?n.slice(t):"";return`${i}_${Kl(e)}${s}`}function Ih(n,e,t,i=!1){const[s,r,o]=t,a=s*s+r*r+o*o,c=i?-1:1,l=[s,r,o],u=[[0,0,0],[0,0,0],[0,0,0]];for(let h=0;h<3;h+=1)for(let d=0;d<3;d+=1){const p=(h===d?a:0)-l[h]*l[d];u[h][d]=n[h][d]+c*e*p}return u}function vS(n,e){return[[n[0][0]+e[0][0],n[0][1]+e[0][1],n[0][2]+e[0][2]],[n[1][0]+e[1][0],n[1][1]+e[1][1],n[1][2]+e[1][2]],[n[2][0]+e[2][0],n[2][1]+e[2][1],n[2][2]+e[2][2]]]}function Va(n){return[[n[0][0]*1e-9,n[0][1]*1e-9,n[0][2]*1e-9],[n[1][0]*1e-9,n[1][1]*1e-9,n[1][2]*1e-9],[n[2][0]*1e-9,n[2][1]*1e-9,n[2][2]*1e-9]]}class Dh{massG=0;moment=[0,0,0];inertiaOrigin=[[0,0,0],[0,0,0],[0,0,0]];add(e,t,i){if(!(e<=0)){this.massG+=e;for(let s=0;s<3;s+=1)this.moment[s]=this.moment[s]+e*t[s];this.inertiaOrigin=vS(this.inertiaOrigin,Ih(i,e,t))}}get com(){return this.massG<=0?[0,0,0]:[this.moment[0]/this.massG,this.moment[1]/this.massG,this.moment[2]/this.massG]}get inertiaAtCom(){return Ih(this.inertiaOrigin,this.massG,this.com,!0)}get inertiaAboutOrigin(){return this.inertiaOrigin}}function MS(n,e,t){let i=0,s=0,r=0,o=0,a=0,c=0,l=0,u=0,h=0,d=0;for(let O=0;O<e.length;O+=3){const z=e[O]*3,X=e[O+1]*3,q=e[O+2]*3,G=n[z],se=n[z+1],re=n[z+2],fe=n[X],Ce=n[X+1],Ge=n[X+2],We=n[q],ke=n[q+1],Y=n[q+2],Z=G*(Ce*Y-Ge*ke)+se*(Ge*We-fe*Y)+re*(fe*ke-Ce*We);i+=Z,s+=Z*(G+fe+We),r+=Z*(se+Ce+ke),o+=Z*(re+Ge+Y),a+=Z*(G*G+fe*fe+We*We+G*fe+G*We+fe*We),c+=Z*(se*se+Ce*Ce+ke*ke+se*Ce+se*ke+Ce*ke),l+=Z*(re*re+Ge*Ge+Y*Y+re*Ge+re*Y+Ge*Y),u+=Z*(2*(G*se+fe*Ce+We*ke)+G*Ce+G*ke+fe*se+fe*ke+We*se+We*Ce),h+=Z*(2*(G*re+fe*Ge+We*Y)+G*Ge+G*Y+fe*re+fe*Y+We*re+We*Ge),d+=Z*(2*(se*re+Ce*Ge+ke*Y)+se*Ge+se*Y+Ce*re+Ce*Y+ke*re+ke*Ge)}const p=i/6,g=p/1e3*t;if(p===0)return{volumeMm3:0,massG:0,comMm:[0,0,0],inertiaGmm2:[[0,0,0],[0,0,0],[0,0,0]]};const _=[s/(4*i),r/(4*i),o/(4*i)],m=a/60,f=c/60,y=l/60,v=u/120,x=h/120,T=d/120,M=[[f+y,-v,-x],[-v,m+y,-T],[-x,-T,m+f]],[R,P,S]=_,E=R*R+P*P+S*S,C=[[E-R*R,-R*P,-R*S],[-R*P,E-P*P,-P*S],[-R*S,-P*S,E-S*S]],U=t/1e3,H=[[0,0,0],[0,0,0],[0,0,0]];for(let O=0;O<3;O+=1)for(let z=0;z<3;z+=1)H[O][z]=(M[O][z]-p*C[O][z])*U;return{volumeMm3:p,massG:g,comMm:_,inertiaGmm2:H}}function Nh(n,e,t,i,s){const r=Math.cos(s),o=Math.sin(s),a=n.positions,c=new Float64Array(a.length);for(let l=0;l<a.length;l+=3){const u=a[l],h=a[l+1];c[l]=u*r-h*o+e,c[l+1]=u*o+h*r+t,c[l+2]=a[l+2]+i}return c}function ES(n){let e=0,t=0;for(const a of n)e+=a.positions.length,t+=a.indices.length;const i=new Float64Array(e),s=new Uint32Array(t);let r=0,o=0;for(const a of n){i.set(a.positions,r);const c=r/3;for(let l=0;l<a.indices.length;l+=1)s[o+l]=a.indices[l]+c;r+=a.positions.length,o+=a.indices.length}return{positions:i,indices:s}}function SS(n,e,t){const i=yo(e),s=new Dh,r=[],o=[...Ms].sort((a,c)=>a.order-c.order);for(const a of o)for(const c of pc(a.key)){if(!hs(c,t))continue;const l=c.material?Sd[c.material]:void 0,u=l?l.densityGcm3:0,h=[];if(c.key===Pi)for(let _=0;_<i.plateCount;_+=1){const m=`plates[${_}]`,f=n.get(m);if(!f)continue;const y=bo(m,i,{modeFig:0,frame:0,explode:0});h.push({positions:Nh(f,y.x,y.y,y.z,y.rotZ),indices:f.indices})}else{const _=n.get(c.key);if(_)h.push(_);else{const m=[];for(let f=0;;f+=1){const y=`${c.key}[${f}]`,v=n.get(y);if(!v)break;const x=bo(y,i,{modeFig:0,frame:0,explode:0});m.push({positions:Nh(v,x.x,x.y,x.z,x.rotZ),indices:v.indices})}m.length>0&&h.push(ES(m))}}if(h.length===0)continue;const d=new Dh;let p=0,g=0;for(let _=0;_<h.length;_+=1){const m=h[_],f=MS(m.positions,m.indices,u);d.add(f.massG,f.comMm,f.inertiaGmm2),_===0&&(p=f.volumeMm3,g=f.massG)}s.add(d.massG,d.com,d.inertiaAtCom),r.push({key:c.key,label:c.label,module:a.label,material:l?l.label:"-",densityGcm3:u,qty:h.length,volumeMm3Each:p,massGEach:g,massTotalG:d.massG,comMm:d.com,inertiaKgm2:Va(d.inertiaAtCom)})}return{rows:r,totalMassG:s.massG,comMm:s.com,inertiaKgm2:Va(s.inertiaAtCom),inertiaAboutOriginKgm2:Va(s.inertiaAboutOrigin)}}function kt(n,e,t=!1){let i=Object.is(n,-0)?`-${0 .toExponential(e)}`:n.toExponential(e);return i=i.replace(/e([+-])(\d)$/,"e$10$2"),t&&!i.startsWith("-")&&(i=` ${i}`),i}function wS(n,e){const t=de(n,e),i=t.startsWith("-"),s=i?t.slice(1):t,r=s.indexOf("."),o=r>=0?s.slice(0,r):s,a=r>=0?s.slice(r):"",c=o.replace(/\B(?=(\d{3})+(?!\d))/g,",");return`${i?"-":""}${c}${a}`}function jr(n){return/[",\r\n]/.test(n)?`"${n.replaceAll('"','""')}"`:n}const TS=["module","part_key","label","material","density_g_cm3","qty","volume_mm3_each","mass_g_each","mass_total_g","com_x_mm","com_y_mm","com_z_mm","Ixx_kgm2","Iyy_kgm2","Izz_kgm2","Ixy_kgm2","Ixz_kgm2","Iyz_kgm2"];function AS(n){const e=[TS.join(",")];for(const s of n.rows){const r=s.inertiaKgm2;e.push([jr(s.module),jr(s.key),jr(s.label),jr(s.material),de(s.densityGcm3,2),String(s.qty),de(s.volumeMm3Each,3),de(s.massGEach,3),de(s.massTotalG,3),de(s.comMm[0],4),de(s.comMm[1],4),de(s.comMm[2],4),kt(r[0][0],6),kt(r[1][1],6),kt(r[2][2],6),kt(r[0][1],6),kt(r[0][2],6),kt(r[1][2],6)].join(","))}const t=n.inertiaKgm2,i=n.rows.reduce((s,r)=>s+r.qty,0);return e.push(["TOTAL","","ทั้งชุดประกอบ","","",String(i),"","",de(n.totalMassG,3),de(n.comMm[0],4),de(n.comMm[1],4),de(n.comMm[2],4),kt(t[0][0],6),kt(t[1][1],6),kt(t[2][2],6),kt(t[0][1],6),kt(t[0][2],6),kt(t[1][2],6)].join(",")),`\uFEFF${e.join(`\r
`)}\r
`}const RS=34,CS=24;function PS(n){if(n.rows.length===0)return"⚖️ ยังไม่มีชิ้นส่วนให้คำนวณ";const e=["⚖️ มวล · ศูนย์ถ่วง · โมเมนต์ความเฉื่อย"];let t=null;for(const a of n.rows){a.module!==t&&(t=a.module,e.push(`├─ ${t}`));const c=a.qty>1?` x${a.qty}`:"";e.push(`│   ├─ ${`${a.label}${c}`.padEnd(RS)} ${a.material.split(" (")[0].padEnd(CS)} ${de(a.massTotalG,2).padStart(9)} g`);const[l,u,h]=a.comMm;e.push(`│   │     COM = (${de(l,2).padStart(7)}, ${de(u,2).padStart(7)}, ${de(h,2).padStart(7)}) mm   Izz = ${kt(a.inertiaKgm2[2][2],4)} kg·m²`)}const i=n.rows.reduce((a,c)=>a+c.qty,0);e.push(`└─ รวม ${i} ชิ้น | มวลรวม = ${wS(n.totalMassG,2)} g (${de(n.totalMassG/1e3,4)} kg)`);const[s,r,o]=n.comMm;e.push(`    COM ของทั้งชุด = (${de(s,3)}, ${de(r,3)}, ${de(o,3)}) mm`),e.push("    โมเมนต์ความเฉื่อยรอบ COM ของทั้งชุด (kg·m²):");for(let a=0;a<3;a+=1){const c=n.inertiaKgm2[a];e.push(`      [ ${kt(c[0],4,!0)}  ${kt(c[1],4,!0)}  ${kt(c[2],4,!0)} ]`)}return e.join(`
`)}class LS{controls;params={...wt};assembly=null;constructor(e){this.controls=e}setParameters(e){this.params=e}attachAssembly(e){this.assembly=e}get pinFig(){return this.controls.state.pinFig}camProfile(){return Ga(this.params)}status(){return{machineMode:Ga(this.params).machineMode,gearSuffix:Kl(this.pinFig),fileCount:Lh(this.params).numPlates+1}}gcodeFiles(){const e=Ga(this.params);return new Zs(Lh(this.params)).generateGcodeForAllLayers({machineMode:e.machineMode,feedRate:e.feedRate,cutDepth:e.cutDepth,stepDown:e.stepDown,spindleSpeed:e.spindleSpeed,pinFig:this.pinFig})}async downloadGcode(){const e=this.gcodeFiles();if(e.length===0)throw new Error("G-Code generator returned an empty package");for(const r of e)if(r.text.trim()==="")throw new Error(`Empty G-Code content: ${r.filename}`);const t=this.pinFig,i=e.map(r=>({name:bS(r.filename,t),text:r.text.replaceAll(`
`,`\r
`)}));return`${await PM(i)} · housing ${Kl(t)} · ${e.length} files`}bom(){if(!this.assembly)return null;const e=new Map;for(const[t,i]of this.assembly.meshes){const s=i;if(!s.isMesh)continue;const r=s.geometry.getAttribute("position"),o=s.geometry.getIndex();!r||!o||e.set(t,{positions:r.array,indices:o.array})}return SS(e,this.params,this.pinFig)}async downloadBomCsv(){const e=this.requireBom();return $n(`bom_${ai()}.csv`,()=>new Blob([AS(e)],{type:"text/csv"}))}async downloadMassReport(){const e=this.requireBom(),t=`${PS(e)}
`.replaceAll(`
`,`\r
`);return $n(`mass_report_${ai()}.txt`,()=>new Blob([t],{type:"text/plain"}))}requireBom(){const e=this.bom();if(!e)throw new Error("No assembly yet — wait for the mesh to finish loading");return e}}const Eo=document.querySelector("#viewport"),mp=document.querySelector("#gui-root"),gp=document.querySelector("#status"),_p=document.querySelector("#sidebar"),xp=document.querySelector("#core-readout"),yp=document.querySelector("#axis-gizmo"),bp=document.querySelector("#help-dialog"),vp=document.querySelector("#help-close"),Mp=document.querySelector("#qa-share"),Ep=document.querySelector("#qa-export"),Sp=document.querySelector("#qa-help"),wp=document.querySelector("#part-actions"),vi=document.querySelector("#part-tooltip");if(!Eo||!mp||!gp||!_p||!xp||!yp||!bp||!vp||!Mp||!Ep||!Sp||!wp||!vi)throw new Error("Page elements not found (#viewport / #gui-root / #status / #sidebar / #core-readout / #axis-gizmo / #help-dialog / #help-close / #qa-share / #qa-export / #qa-help / #part-actions / #part-tooltip)");function lt(n){gp.textContent=n}const Tp=[{label:"Parameters",ok:Object.keys(wt).length===Object.keys(Sb).length,detail:`${Object.keys(wt).length} keys`},{label:"Parts",ok:Ci.length>0,detail:`${Ci.length} parts`},{label:"Materials",ok:Bl.length>0,detail:`${Bl.length} entries`},{label:"Modules",ok:Ms.length>0,detail:`${Ms.length} modules`}],Fh=Tp.filter(n=>!n.ok);for(const n of Tp)console.log(`${n.ok?"✅":"❌"} ${n.label}: ${n.detail}`);if(Fh.length>0)throw new Error(`Golden data incomplete: ${Fh.map(n=>n.label).join(", ")}`);const qr=Io({n:0,N:1,num_plates:99,pin_fig:7});console.log(`ℹ️  validateParameters guard: n=${qr.n} N=${qr.N} num_plates=${qr.num_plates} pin_fig=${qr.pin_fig}`);console.log(`ℹ️  Plate 0 color = ${Do(0)}`);const pn=new _b({canvas:Eo,gridBounds:dr(new vn(new D(-1,-1,-1),new D(1,1,1))),showGrid:!0,showAxes:!1}),tt=new Vv(pn);pn.setReporter(n=>lt(n));const Es=new BE(pn,tt),Fi=new LS(tt),Pe={...wt},IS={housing:0,housing_lobed:1,housing_with_pins:2};function So(n){return Math.min(2,Math.max(0,Math.trunc(n)))}let Li=null,jl=null;const DS=30,An=[];let Js={...Pe};const it=KE(mp,pn,tt,Es,Fi,{onNotice:n=>lt(n),getParams:()=>Pe,onRingGearChange:n=>Dc(n,{persist:!0}),onShowOutputPinsChange:n=>{Pe.show_output_pins=n,wo("Show output pins")},onPrintClearanceChange:n=>{Pe.print_clearance=n,wo("Print clearance")},onCamParamChange:(n,e)=>Lp(n,e),onExportWorkspace:()=>Dp(),onImportWorkspace:n=>{HS(n)},onResetWorkspace:()=>Fp(),getWorkspaceSavedAt:()=>Rc()?.savedAt??null,onShareLink:()=>{Ip()},onLiveParamChange:(n,e)=>kS(n,e),onPartsVisibilityChanged:()=>ri.refreshVisibility()}),NS=new bb(yp,pn);pn.start();const Ap=uS(bp,Sp,vp);Mp.addEventListener("click",()=>{Ip()});Ep.addEventListener("click",()=>{it.revealExport()});const Si=aS(it.partFolder,{getParams:()=>Pe,onApply:n=>{wo(`Edit ${n}`)}});Si.showPart(null);const ri=JE(_p,{onSelect:n=>Go(n,"sidebar"),onTogglePart:(n,e)=>{tt.setPartVisible(n,e),it.refreshTree();const t=It(n)?.label??n;lt(e?`👁️ Shown: ${t}`:`🙈 Hidden: ${t}`)},onToggleModule:(n,e)=>{tt.setModuleVisible(n,e),it.refreshTree();const t=(wd[n]?.labelEn??n).replace("Module: ","");lt(e?`👁️ Group shown: ${t}`:`🙈 Group hidden: ${t}`)},getVisibility:()=>({partVisible:tt.state.partVisible,moduleVisible:tt.state.moduleVisible,available:new Set(tt.loadedKeys.filter(n=>tt.isAvailableInPinFig(n)))})});jl=lS(wp,{onIsolate:()=>Lc(),onReset:()=>Cp(),onUndo:()=>Ic(),onClear:()=>Go(null)});const FS=new fS(pn,tt,Es,{onHover:(n,e)=>BS(n,e),onPick:n=>Go(n,"3d")});function Go(n,e="sidebar"){const t=n;if(Li===t){t!==null&&e==="3d"&&ri.reveal(t);return}if(Li=t,ri.select(t),tt.setSelectedKey(t),Es.setSelectedPart(t),t!==null){it.gui.open();const i=IS[t];if(i!==void 0&&Dc(i,{persist:!0}),Si.currentPart()!==t&&Si.showPart(t),tt.isolateKey!==null){const s=tt.canIsolate(t)?t:null;s!==tt.isolateKey&&(tt.setIsolate(s),s!==null&&it.frameVisible())}if(e==="3d"){ri.reveal(t);const s=It(t)?.label??t;lt(`◆ Selected: ${s}`)}}else Si.showPart(null),tt.isolateKey!==null&&(tt.setIsolate(null),it.frameVisible()),lt("Selection cleared");it.refreshStats(),Xn()}function Lc(){const n=Li;if(n===null){lt("◎ Select a part first — click it in the 3D view or the list");return}const e=It(n)?.label??n;if(tt.isolateKey===n)tt.setIsolate(null),lt("👁️ Show all parts again");else{if(!tt.canIsolate(n)){lt(`⚠️ ${e} is not in the current ring gear mode`);return}tt.setIsolate(n),lt(`◎ Isolated: ${e} — press I again to show all parts`)}it.frameVisible(),Xn()}function Rp(n){return sS(n).filter(e=>Object.prototype.hasOwnProperty.call(wt,e))}function US(n){return Rp(n).some(e=>Pe[e]!==wt[e])}function Cp(){const n=Li;if(n===null)return;const e=It(n)?.label??n;let t=0;for(const i of Rp(n)){const s=wt[i];s!==void 0&&Pe[i]!==s&&(Pe[i]=s,t+=1)}if(t===0){lt(`↺ ${e} is already at default values`),Xn();return}wo(`Reset ${e}`),Si.refreshValues()}function Wa(){An.length=0,Js={...Pe},Xn()}function Ui(n){JSON.stringify(Js)!==JSON.stringify(Pe)&&(An.push({params:{...Js},label:n}),An.length>DS&&An.shift(),Js={...Pe},Xn())}function Ic(){const n=An.pop();if(!n){lt("↩ Nothing to undo"),Xn();return}Ss(n.params),Js={...Pe},Ds({...Pe}),it.refreshWorkspace(),Pn({...Pe}),lt(`↩ Undone: ${n.label}`),Hn({...Pe},Gn({...Pe})),Xn()}function Xn(){if(!jl)return;const n=Li,e=n===null?null:It(n)?.label??n,t=n!==null&&US(n),i=An[An.length-1],s=i!==void 0;jl.update({selectedKey:n,selectedLabel:e,isolated:n!==null&&tt.isolateKey===n,canReset:t,resetTitle:n===null?"":t?`Reset ${e??n} to default values`:`${e??n} is already at default values`,canUndo:s,undoTitle:s?`Undo: ${i.label} (Ctrl+Z)`:"Nothing to undo yet"})}function OS(n,e){const s=vi.getBoundingClientRect();let r=n+14,o=e+14;r+s.width+8>window.innerWidth&&(r=n-14-s.width),o+s.height+8>window.innerHeight&&(o=e-14-s.height),r=Math.max(8,r),o=Math.max(8,o),vi.style.transform=`translate(${Math.round(r)}px, ${Math.round(o)}px)`}function BS(n,e){if(tt.setHoveredKey(n),n===null||e===null){vi.hidden=!0,Eo.style.cursor="";return}const t=vi.querySelector(".pt-label"),i=vi.querySelector(".pt-key");t&&(t.textContent=It(n)?.label??n),i&&(i.textContent=n),vi.hidden=!1,Eo.style.cursor="pointer",OS(e.clientX,e.clientY)}window.addEventListener("keydown",n=>{const e=n.target;if(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e instanceof HTMLElement&&e.isContentEditable||Ap.isOpen)return;const i=n.key.toLowerCase();if((n.ctrlKey||n.metaKey)&&!n.shiftKey&&!n.altKey&&i==="z"){n.preventDefault(),Ic();return}!n.ctrlKey&&!n.metaKey&&!n.altKey&&i==="i"&&(n.preventDefault(),Lc())});function Ss(n){Object.assign(Pe,Io(n)),tt.setParameters(n),Fi.setParameters(Pe);const e=Number(n.mode_fig??0);Number.isFinite(e)&&tt.setModeFig(e);const t=Number(n.pin_fig??0);Number.isFinite(t)&&So(t)!==tt.state.pinFig&&Pp(So(t)),it.syncAnimation(),it.syncHousing(),it.syncDisplayPins(),it.syncPrinting(),it.syncCam(),it.refreshStats(),Si.refreshValues()}function Pp(n){tt.setPinFig(n),it.refreshTree(),Op(),it.syncHousing(),it.refreshStats(),Xn()}function Dc(n,e={}){const t=tt.state.pinFig,i=So(n);if(i===t)return;Pp(i),Pe.pin_fig=i,Ui("Ring gear"),e.persist&&(Ds({...Pe}),it.refreshWorkspace(),Pn(Pe));const s=()=>`🏠 Ring gear: ${ap[i]} · G-Code: _${Fi.status().gearSuffix}`;if(t===0!=(i===0)){const o=Gn({...Pe});Hn({...Pe},o).then(()=>{so===o&&e.announce!==!1&&lt(s())})}else e.announce!==!1&&lt(s())}function Lp(n,e){Pe[n]=e,Ui(`CAM ${n}`),Ds({...Pe}),it.refreshWorkspace(),Pn(Pe),Fi.setParameters(Pe),it.refreshStats(),lt(`⚙️ CAM — ${n}: ${e}`)}function kS(n,e){Pe[n]=e,Ui(n==="fm"?"Animation speed":"Mechanism mode"),Ds({...Pe}),it.refreshWorkspace(),Pn(Pe),it.refreshStats(),lt(n==="fm"?`⚙️ Speed: ${e} frames/rev`:`⚙️ Mechanism mode: ${e===1?"Mode 2":"Mode 1"}`)}let $a=!1,so="",Gs=null;async function Hn(n,e){if(tt.setParameters(n),Fi.setParameters(Pe),xp.textContent=hS(Pe),!(e===so||Gs?.digest===e)&&(Gs={params:n,digest:e},!$a)){$a=!0;try{for(;Gs!==null;){const t=Gs;Gs=null,so=t.digest;try{lt("🔄 Building geometry (TS)...");const i=Number(t.params.pin_fig??0),s=await DE({params:t.params,pinFig:i,onProgress:o=>lt(`🔄 ${o}`)}),r=Number(Pe.pin_fig??i);tt.state.pinFig=So(Number.isFinite(r)?r:i),VS(s),Op(),it.syncHousing(),it.refreshTree()}catch(i){so="",lt(`❌ Geometry build failed: ${i.message}`),console.error("[assembly]",i)}}}finally{$a=!1,it.refreshStats()}}}function wo(n="Edit parameters"){Ui(n);const e={...Pe};Ds(e),it.refreshWorkspace(),Pn(e),Hn(e,Gn(e))}function Gn(n){const e=JSON.stringify(n);let t=2166136261;for(let i=0;i<e.length;i+=1)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return`local#${(t>>>0).toString(16)}`}let Uh;function Pn(n,e=!1){window.clearTimeout(Uh);const t=()=>{const i=fp(n);if(i!==window.location.href)try{window.history.replaceState(null,"",i)}catch{}};e?t():Uh=window.setTimeout(t,300)}async function zS(n){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(n),!0}catch{}try{const e=document.createElement("textarea");e.value=n,e.setAttribute("readonly",""),e.style.position="fixed",e.style.opacity="0",document.body.appendChild(e),e.select();const t=document.execCommand("copy");return e.remove(),t}catch{return!1}}async function Ip(){const n=fp(Pe);try{window.history.replaceState(null,"",n)}catch{}const e=await zS(n);lt(e?"🔗 Share link copied — paste it anywhere":"⚠️ Copy blocked — the share link is in the address bar")}async function Dp(){const n=zE(),e=rp({...Pe});try{return lt(`✅ ${await $n(n,()=>new Blob([e],{type:"application/json"}))}`),n}catch(t){return lt(`❌ Export failed: ${t.message}`),null}}async function Np(n){const e=HE(n);Ss(e),Ui("Import settings"),Ds(Pe),it.refreshWorkspace(),Pn(Pe,!0),lt("📂 Workspace imported"),await Hn({...Pe},Gn(Pe))}async function HS(n){try{await Np(await n.text())}catch(e){lt(`❌ Import failed: ${e.message}`)}}function Fp(){sp(),Ss({...wt}),Ui("Reset to defaults"),it.refreshWorkspace(),Pn(Pe,!0),lt("↺ Reset to defaults"),Hn({...Pe},Gn({...wt}))}async function GS(){const n=pp(window.location.hash);if(n){Ss(n),Wa(),Pn(Pe,!0),lt("🔗 Shared setup loaded from link"),await Hn({...Pe},Gn(Pe));return}const e=Rc();if(e){Ss(e.params),Wa(),Pn(Pe,!0),lt("📂 Loaded settings saved in this browser"),await Hn({...Pe},Gn(Pe));return}Wa(),await Hn({...Pe},Gn({...wt}))}let Up=[];function Op(){ri.setStatus({skippedByParams:Up,hiddenByPinFig:tt.loadedKeys.filter(n=>!tt.isAvailableInPinFig(n))}),ri.refreshVisibility()}function VS(n){pn.clearAssembly(),pn.add(n.group);const e=Xl(n),t=dr(e);pn.setGridBounds(t),pn.frameObject(e),tt.attach(n),Es.attachAssembly(n),Es.setSelectedPart(Li),Fi.attachAssembly(n),Up=n.skippedByParams,ri.setStatus({skippedByParams:n.skippedByParams,hiddenByPinFig:n.hiddenByPinFig}),Xn();const i=`Built ${n.meshes.size} parts · ${n.totalTriangles.toLocaleString("en-US")} triangles · ${n.elapsedMs} ms`,s=n.skippedByParams.length>0?` · skipped ${n.skippedByParams.length} parts (not built with this parameter set): `+n.skippedByParams.join(", "):"";lt(s!==""?`⚠️ ${i}${s}`:i),console.log(`[assembly] ${i}${s}`+(n.hiddenByPinFig.length>0?` · hidden by pin_fig=${tt.state.pinFig}: ${n.hiddenByPinFig.join(", ")}`:"")),WS(n)}function WS(n){new URLSearchParams(window.location.search).has("debug")&&(window.__viewer={scene:pn,panel:it,controls:tt,clip:Es,cam:Fi,sidebar:ri,partPanel:Si,axisGizmo:NS,help:Ap,picker:FS,currentParams:Pe,computeGridFrameBounds:dr,assembly:n,ringGear:t=>Dc(t,{persist:!0}),camEdit:(t,i)=>Lp(t,i),selection:{current:()=>Li,select:t=>Go(t,"sidebar"),isolate:()=>Lc(),reset:()=>Cp(),undo:()=>Ic(),undoDepth:()=>An.length,lastUndoLabel:()=>An[An.length-1]?.label??null},workspace:{read:()=>Rc(),clear:()=>sp(),exportJson:()=>rp({...Pe}),exportFile:()=>Dp(),importText:t=>Np(t),reset:()=>Fp()}})}window.addEventListener("hashchange",()=>{const n=pp(window.location.hash);n&&(Ss(n),Ui("Load shared link"),Pn(Pe,!0),lt("🔗 Shared setup loaded from link"),Hn({...Pe},Gn(Pe)))});GS();it.refreshStats();setInterval(it.refreshStats,1e3);console.log(`ℹ️  Shortcuts: G = Grid · A = Axes · P = Projection · R = Reset camera · F = Frame
ℹ️             E = Explode · X = X-Ray · B = Edges · C = Section · Space = Play/Pause
ℹ️             X/Y/Z triad (bottom-left) = click an axis to snap the camera
ℹ️             / = Search parts · ? = Help guide
ℹ️             Click a part in 3D = select · I = Isolate · Ctrl+Z = Undo`);console.log("ℹ️  Standalone app — 100% geometry built in the browser (TS) · no connection/sync with GUI 2D");
//# sourceMappingURL=index-MY6CXbaa.js.map
