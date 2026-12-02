(()=>{var Rp=0,Gu=1,Cp=2;var Qs=1,Pp=2,Yr=3,ws=0,yi=1,pi=2,mi=0,As=1,nn=2,Vu=3,Wu=4,wc=5;var sn=100,Ip=101,Lp=102,Dp=103,Np=104,er=200,Up=201,Fp=202,zp=203,Xu=204,qu=205,fa=206,Op=207,pa=208,Bp=209,kp=210,Hp=211,Gp=212,Vp=213,Wp=214,Wl=0,Xl=1,ql=2,Lr=3,Yl=4,Zl=5,$l=6,Jl=7,Yu=0,Xp=1,qp=2,Un=0,ma=1,ga=2,xa=3,tr=4,va=5,_a=6,ya=7;var Zu=300,ir=301,Zr=302,Ac=303,Rc=304,en=1e3,Rn=1001,Kl=1002,Kt=1003,Yp=1004;var Ma=1005;var Ii=1006,Cc=1007;var ts=1008;var Ai=1009,$u=1010,Ju=1011,$r=1012,Pc=1013,xn=1014,rn=1015,Zt=1016,Ic=1017,Lc=1018,is=1020,Ku=35902,ju=35899,Qu=1021,ed=1022,Yi=1023,Kn=1026,vn=1027,Dc=1028,Nc=1029,Rs=1030,Uc=1031;var Fc=1033,Sa=33776,ba=33777,Ea=33778,Ta=33779,zc=35840,Oc=35841,Bc=35842,kc=35843,Hc=36196,Gc=37492,Vc=37496,Wc=37488,Xc=37489,wa=37490,qc=37491,Yc=37808,Zc=37809,$c=37810,Jc=37811,Kc=37812,jc=37813,Qc=37814,eh=37815,th=37816,ih=37817,nh=37818,sh=37819,rh=37820,oh=37821,ah=36492,lh=36494,ch=36495,hh=36283,uh=36284,Aa=36285,dh=36286;var Uo=2300,jl=2301,Gl=2302,Au=2303,Ru=2400,Cu=2401,Pu=2402;var Zp=3200;var Ra=0,$p=1,ns="",vi="srgb",Fo="srgb-linear",zo="linear",wt="srgb";var Vl=7680;var Jp=519,Kp=512,jp=513,Qp=514,td=515,em=516,tm=517,id=518,nd=519,im=35044,Ca=35048;var sd="300 es",Qi=2e3,Dr=2001;function Rg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nm(){let i=Oo("canvas");return i.style.display="block",i}var Gf={},Nr=null;function rd(...i){let e="THREE."+i.shift();Nr?Nr("log",e,...i):console.log(e,...i)}function sm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=sm(i);let e="THREE."+i.shift();if(Nr)Nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=sm(i);let e="THREE."+i.shift();if(Nr)Nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vs(...i){let e=i.join(" ");e in Gf||(Gf[e]=!0,Xe(...i))}function rm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var om={[Wl]:Wl,[ql]:$l,[Yl]:Yl,[Lr]:Zl,[Xl]:Xl,[$l]:ql,[Jl]:Jl,[Zl]:Lr},Pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vf=1234567,Io=Math.PI/180,Ws=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ei[i&255]+Ei[i>>8&255]+Ei[i>>16&255]+Ei[i>>24&255]+"-"+Ei[e&255]+Ei[e>>8&255]+"-"+Ei[e>>16&15|64]+Ei[e>>24&255]+"-"+Ei[t&63|128]+Ei[t>>8&255]+"-"+Ei[t>>16&255]+Ei[t>>24&255]+Ei[n&255]+Ei[n>>8&255]+Ei[n>>16&255]+Ei[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function od(i,e){return(i%e+e)%e}function Pg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ig(i,e,t){return i!==e?(t-i)/(e-i):0}function Lo(i,e,t){return(1-t)*i+t*e}function Lg(i,e,t,n){return Lo(i,e,1-Math.exp(-t*n))}function Dg(i,e=1){return e-Math.abs(od(i,e*2)-e)}function Ng(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ug(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zg(i,e){return i+Math.random()*(e-i)}function Og(i){return i*(.5-Math.random())}function Bg(i){i!==void 0&&(Vf=i);let e=Vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kg(i){return i*Io}function Hg(i){return i*Ws}function Gg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ad(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ld(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function am(i,e){if(e.constructor===Float32Array)return i;let t=ld(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function lm(i,e){if(e.constructor===Float32Array)return i;let t=ld(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Jr={DEG2RAD:Io,RAD2DEG:Ws,generateUUID:nr,clamp:dt,euclideanModulo:od,mapLinear:Pg,inverseLerp:Ig,lerp:Lo,damp:Lg,pingpong:Dg,smoothstep:Ng,smootherstep:Ug,randInt:Fg,randFloat:zg,randFloatSpread:Og,seededRandom:Bg,degToRad:kg,radToDeg:Hg,isPowerOfTwo:Gg,ceilPowerOfTwo:Vg,floorPowerOfTwo:ad,setQuaternionFromProperEuler:Wg,normalize:lm,denormalize:am},pd=class pd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pd.prototype.isVector2=!0;var se=pd,si=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*v;p<0&&(u=-u,d=-d,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),E=Math.sin(_);m=Math.sin(m*_)/E,a=Math.sin(a*_)/E,l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+v*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-a*d,e[t+2]=c*g+h*d+a*u-l*f,e[t+3]=h*g-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},md=class md{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};md.prototype.isVector3=!0;var L=md,nu=new L,Wf=new si,gd=class gd{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],v=s[0],p=s[3],m=s[6],_=s[1],E=s[4],y=s[7],M=s[2],b=s[5],x=s[8];return r[0]=o*v+a*_+l*M,r[3]=o*p+a*E+l*b,r[6]=o*m+a*y+l*x,r[1]=c*v+h*_+f*M,r[4]=c*p+h*E+f*b,r[7]=c*m+h*y+f*x,r[2]=u*v+d*_+g*M,r[5]=u*p+d*E+g*b,r[8]=u*m+d*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(su.makeScale(e,t)),this}rotate(e){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(su.makeRotation(-e)),this}translate(e,t){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gd.prototype.isMatrix3=!0;var je=gd,su=new je,Xf=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xg(){let i={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fo]:{primaries:e,whitePoint:n,transfer:zo,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),i}var xt=Xg();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,Ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xr===void 0&&(xr=Oo("canvas")),xr.width=e.width,xr.height=e.height;let s=xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qg=0,Ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ru(s[o].image)):r.push(ru(s[o]))}else r=ru(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Yg=0,ou=new L,Li=class i extends Pn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=Ii,o=ts,a=Yi,l=Ai,c=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=nr(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case en:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case en:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Li.DEFAULT_IMAGE=null;Li.DEFAULT_MAPPING=Zu;Li.DEFAULT_ANISOTROPY=1;var xd=class xd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(d+1)/2,M=(m+1)/2,b=(h+u)/4,x=(f+v)/4,T=(g+p)/4;return E>y&&E>M?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=x/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=T/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=x/r,s=T/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xd.prototype.isVector4=!0;var kt=xd,ec=class extends Pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Li({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bo=class extends Li{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends Li{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tc=class Tc{constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,g,v,p)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,g=a*h,v=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,v=c*f;t[0]=u+v*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,v=c*f;t[0]=u-v*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,g=a*h,v=a*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-u*f,t[8]=g*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-v*f}else if(e.order==="XZY"){let u=o*l,d=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=o*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zg,e,$g)}lookAt(e,t,n){let s=this.elements;return Gi.subVectors(e,t),Gi.lengthSq()===0&&(Gi.z=1),Gi.normalize(),ps.crossVectors(n,Gi),ps.lengthSq()===0&&(Math.abs(n.z)===1?Gi.x+=1e-4:Gi.z+=1e-4,Gi.normalize(),ps.crossVectors(n,Gi)),ps.normalize(),ml.crossVectors(Gi,ps),s[0]=ps.x,s[4]=ml.x,s[8]=Gi.x,s[1]=ps.y,s[5]=ml.y,s[9]=Gi.y,s[2]=ps.z,s[6]=ml.z,s[10]=Gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],E=n[7],y=n[11],M=n[15],b=s[0],x=s[4],T=s[8],P=s[12],R=s[1],I=s[5],U=s[9],O=s[13],D=s[2],k=s[6],X=s[10],B=s[14],ee=s[3],H=s[7],Z=s[11],Q=s[15];return r[0]=o*b+a*R+l*D+c*ee,r[4]=o*x+a*I+l*k+c*H,r[8]=o*T+a*U+l*X+c*Z,r[12]=o*P+a*O+l*B+c*Q,r[1]=h*b+f*R+u*D+d*ee,r[5]=h*x+f*I+u*k+d*H,r[9]=h*T+f*U+u*X+d*Z,r[13]=h*P+f*O+u*B+d*Q,r[2]=g*b+v*R+p*D+m*ee,r[6]=g*x+v*I+p*k+m*H,r[10]=g*T+v*U+p*X+m*Z,r[14]=g*P+v*O+p*B+m*Q,r[3]=_*b+E*R+y*D+M*ee,r[7]=_*x+E*I+y*k+M*H,r[11]=_*T+E*U+y*X+M*Z,r[15]=_*P+E*O+y*B+M*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15],_=l*d-c*u,E=a*d-c*f,y=a*u-l*f,M=o*d-c*h,b=o*u-l*h,x=o*f-a*h;return t*(v*_-p*E+m*y)-n*(g*_-p*M+m*b)+s*(g*E-v*M+m*x)-r*(g*y-v*b+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=t*a-n*o,E=t*l-s*o,y=t*c-r*o,M=n*l-s*a,b=n*c-r*a,x=s*c-r*l,T=h*v-f*g,P=h*p-u*g,R=h*m-d*g,I=f*p-u*v,U=f*m-d*v,O=u*m-d*p,D=_*O-E*U+y*I+M*R-b*P+x*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return e[0]=(a*O-l*U+c*I)*k,e[1]=(s*U-n*O-r*I)*k,e[2]=(v*x-p*b+m*M)*k,e[3]=(u*b-f*x-d*M)*k,e[4]=(l*R-o*O-c*P)*k,e[5]=(t*O-s*R+r*P)*k,e[6]=(p*y-g*x-m*E)*k,e[7]=(h*x-u*y+d*E)*k,e[8]=(o*U-a*R+c*T)*k,e[9]=(n*R-t*U-r*T)*k,e[10]=(g*b-v*y+m*_)*k,e[11]=(f*y-h*b-d*_)*k,e[12]=(a*P-o*I-l*T)*k,e[13]=(t*I-n*P+s*T)*k,e[14]=(v*E-g*M-p*_)*k,e[15]=(h*M-f*E+u*_)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,v=o*h,p=o*f,m=a*f,_=l*c,E=l*h,y=l*f,M=n.x,b=n.y,x=n.z;return s[0]=(1-(v+m))*M,s[1]=(d+y)*M,s[2]=(g-E)*M,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(u+m))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(g+E)*x,s[9]=(p-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),un.copy(this);let c=1/o,h=1/a,f=1/l;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=f,un.elements[9]*=f,un.elements[10]*=f,t.setFromRotationMatrix(un),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Qi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Qi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Dr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Qi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Qi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Dr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Tc.prototype.isMatrix4=!0;var Ke=Tc,vr=new L,un=new Ke,Zg=new L(0,0,0),$g=new L(1,1,1),ps=new L,ml=new L,Gi=new L,Yf=new Ke,Zf=new si,Di=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jg=0,$f=new L,_r=new si,Xn=new Ke,gl=new L,bo=new L,Kg=new L,jg=new si,Jf=new L(1,0,0),Kf=new L(0,1,0),jf=new L(0,0,1),Qf={type:"added"},Qg={type:"removed"},yr={type:"childadded",child:null},au={type:"childremoved",child:null},ei=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Di,n=new si,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Jf,e)}rotateY(e){return this.rotateOnAxis(Kf,e)}rotateZ(e){return this.rotateOnAxis(jf,e)}translateOnAxis(e,t){return $f.copy(e).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jf,e)}translateY(e){return this.translateOnAxis(Kf,e)}translateZ(e){return this.translateOnAxis(jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gl.copy(e):gl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(bo,gl,this.up):Xn.lookAt(gl,bo,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Xn),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qf),yr.child=e,this.dispatchEvent(yr),yr.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qg),au.child=e,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qf),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,Kg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,jg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ei.DEFAULT_UP=new L(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bt=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},ex={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ex)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},xl={h:0,s:0,l:0};function lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=od(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lu(o,r,e+1/3),this.g=lu(o,r,e),this.b=lu(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=vi){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){let n=cm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return xt.workingToColorSpace(Ti.copy(this),e),Math.round(dt(Ti.r*255,0,255))*65536+Math.round(dt(Ti.g*255,0,255))*256+Math.round(dt(Ti.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Ti.copy(this),t);let n=Ti.r,s=Ti.g,r=Ti.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Ti.copy(this),t),e.r=Ti.r,e.g=Ti.g,e.b=Ti.b,e}getStyle(e=vi){xt.workingToColorSpace(Ti.copy(this),e);let t=Ti.r,n=Ti.g,s=Ti.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(xl);let n=Lo(ms.h,xl.h,t),s=Lo(ms.s,xl.s,t),r=Lo(ms.l,xl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new Ue;Ue.NAMES=cm;var ko=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xs=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},dn=new L,qn=new L,cu=new L,Yn=new L,Mr=new L,Sr=new L,ep=new L,hu=new L,uu=new L,du=new L,fu=new kt,pu=new kt,mu=new kt,_s=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),dn.subVectors(e,t),s.cross(dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){dn.subVectors(s,t),qn.subVectors(n,t),cu.subVectors(e,t);let o=dn.dot(dn),a=dn.dot(qn),l=dn.dot(cu),c=qn.dot(qn),h=qn.dot(cu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return fu.setScalar(0),pu.setScalar(0),mu.setScalar(0),fu.fromBufferAttribute(e,t),pu.fromBufferAttribute(e,n),mu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(fu,r.x),o.addScaledVector(pu,r.y),o.addScaledVector(mu,r.z),o}static isFrontFacing(e,t,n,s){return dn.subVectors(n,t),qn.subVectors(e,t),dn.cross(qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),dn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,n),Sr.subVectors(r,n),hu.subVectors(e,n);let l=Mr.dot(hu),c=Sr.dot(hu);if(l<=0&&c<=0)return t.copy(n);uu.subVectors(e,s);let h=Mr.dot(uu),f=Sr.dot(uu);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Mr,o);du.subVectors(e,r);let d=Mr.dot(du),g=Sr.dot(du);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Sr,a);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return ep.subVectors(r,s),a=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(ep,a);let m=1/(p+v+u);return o=v*m,a=u*m,t.copy(n).addScaledVector(Mr,o).addScaledVector(Sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vl.copy(n.boundingBox)),vl.applyMatrix4(e.matrixWorld),this.union(vl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),_l.subVectors(this.max,Eo),br.subVectors(e.a,Eo),Er.subVectors(e.b,Eo),Tr.subVectors(e.c,Eo),gs.subVectors(Er,br),xs.subVectors(Tr,Er),Bs.subVectors(br,Tr);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Bs.z,Bs.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Bs.z,0,-Bs.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Bs.y,Bs.x,0];return!gu(t,br,Er,Tr,_l)||(t=[1,0,0,0,1,0,0,0,1],!gu(t,br,Er,Tr,_l))?!1:(yl.crossVectors(gs,xs),t=[yl.x,yl.y,yl.z],gu(t,br,Er,Tr,_l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new L,new L,new L,new L,new L,new L,new L,new L],fn=new L,vl=new In,br=new L,Er=new L,Tr=new L,gs=new L,xs=new L,Bs=new L,Eo=new L,_l=new L,yl=new L,ks=new L;function gu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=e.dot(ks),c=t.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qt=new L,Ml=new se,tx=0,Yt=class extends Pn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=im,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?ld(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ml.fromBufferAttribute(this,t),Ml.applyMatrix3(e),this.setXY(t,Ml.x,Ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):am(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lm(e,this.array)}};var Ho=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Go=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ix=new In,To=new L,xu=new L,Ln=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ix.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(To,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(xu)),this.expandByPoint(To.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nx=0,ji=new Ke,vu=new ei,wr=new L,Vi=new In,wo=new In,fi=new L,Ct=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rg(e)?Go:Ho)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ji.makeRotationFromQuaternion(e),this.applyMatrix4(ji),this}rotateX(e){return ji.makeRotationX(e),this.applyMatrix4(ji),this}rotateY(e){return ji.makeRotationY(e),this.applyMatrix4(ji),this}rotateZ(e){return ji.makeRotationZ(e),this.applyMatrix4(ji),this}translate(e,t,n){return ji.makeTranslation(e,t,n),this.applyMatrix4(ji),this}scale(e,t,n){return ji.makeScale(e,t,n),this.applyMatrix4(ji),this}lookAt(e){return vu.lookAt(e),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Vi.setFromBufferAttribute(r),this.morphTargetsRelative?(fi.addVectors(this.boundingBox.min,Vi.min),this.boundingBox.expandByPoint(fi),fi.addVectors(this.boundingBox.max,Vi.max),this.boundingBox.expandByPoint(fi)):(this.boundingBox.expandByPoint(Vi.min),this.boundingBox.expandByPoint(Vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Vi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(fi.addVectors(Vi.min,wo.min),Vi.expandByPoint(fi),fi.addVectors(Vi.max,wo.max),Vi.expandByPoint(fi)):(Vi.expandByPoint(wo.min),Vi.expandByPoint(wo.max))}Vi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fi.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(e,c),fi.add(wr)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new L,l[P]=new L;let h=new L,f=new L,u=new L,d=new se,g=new se,v=new se,p=new L,m=new L;function _(P,R,I){c[P]=c[R]=c[I]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),f.sub(h),u.sub(h),g.sub(d),v.sub(d);let U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(U),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(U),a[P].add(p),a[R].add(p),a[I].add(p),l[P].add(m),l[R].add(m),l[I].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,R=E.length;P<R;++P){let I=E[P],U=I.start,O=I.count;for(let D=U,k=U+O;D<k;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new L,M=new L,b=new L,x=new L;function T(P){b.fromBufferAttribute(s,P),x.copy(b);let R=a[P];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),M.crossVectors(x,R);let U=M.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,U)}for(let P=0,R=n.count;P<R;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,f=new L;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new Yt(u,h,f)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _u=new L,sx=new L,rx=new je,pn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_u.subVectors(n,t).cross(sx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_u),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rx.getNormalMatrix(e),s=this.coplanarPoint(_u).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ox=0,mn=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=As,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xu,this.blendDst=qu,this.blendEquation=sn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vl,this.stencilZFail=Vl,this.stencilZPass=Vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $n=new L,yu=new L,Sl=new L,bl=new L,qs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yu.copy(e).add(t).multiplyScalar(.5),Sl.copy(t).sub(e).normalize(),bl.copy(this.origin).sub(yu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sl),a=bl.dot(this.direction),l=-bl.dot(Sl),c=bl.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yu).addScaledVector(Sl,u),d}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=n.x-o.x,_=n.y-o.y,E=n.z-o.z,y=Math.abs(l),M=Math.abs(c),b=Math.abs(h),x,T,P,R,I,U,O,D,k,X,B,ee;if(y>=M&&y>=b?(P=l,U=f,k=g,ee=m,l>=0?(x=c,T=h,R=u,I=d,O=v,D=p,X=_,B=E):(x=h,T=c,R=d,I=u,O=p,D=v,X=E,B=_)):M>=b?(P=c,U=u,k=v,ee=_,c>=0?(x=h,T=l,R=d,I=f,O=p,D=g,X=E,B=m):(x=l,T=h,R=f,I=d,O=g,D=p,X=m,B=E)):(P=h,U=d,k=p,ee=E,h>=0?(x=l,T=c,R=f,I=u,O=g,D=v,X=m,B=_):(x=c,T=l,R=u,I=f,O=v,D=g,X=_,B=m)),P===0)return null;let H=x/P,Z=T/P,Q=1/P,Me=R-H*U,Ie=I-Z*U,Y=O-H*k,K=D-Z*k,re=X-H*ee,ue=B-Z*ee,le=re*K-ue*Y,we=Me*ue-Ie*re,tt=Y*Ie-K*Me;if(s){if(le<0||we<0||tt<0)return null}else if((le<0||we<0||tt<0)&&(le>0||we>0||tt>0))return null;let ze=le+we+tt;if(ze===0)return null;let $e=Q*(le*U+we*k+tt*ee);return(ze>0?$e<0:$e>0)?null:this.at($e/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tp=new Ke,Hs=new qs,El=new Ln,ip=new L,Tl=new L,wl=new L,Al=new L,Mu=new L,Rl=new L,np=new L,Cl=new L,oe=class extends ei{constructor(e=new Ct,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Mu.fromBufferAttribute(f,e),o?Rl.addScaledVector(Mu,h):Rl.addScaledVector(Mu.sub(t),h))}t.add(Rl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!(El.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(El,ip)===null||Hs.origin.distanceToSquared(ip)>(e.far-e.near)**2))&&(tp.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(tp),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),E=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,M=E;y<M;y+=3){let b=a.getX(y),x=a.getX(y+1),T=a.getX(y+2);s=Pl(this,m,e,n,c,h,f,b,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=a.getX(p),E=a.getX(p+1),y=a.getX(p+2);s=Pl(this,o,e,n,c,h,f,_,E,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),E=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,M=E;y<M;y+=3){let b=y,x=y+1,T=y+2;s=Pl(this,m,e,n,c,h,f,b,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=p,E=p+1,y=p+2;s=Pl(this,o,e,n,c,h,f,_,E,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ax(i,e,t,n,s,r,o,a){let l;if(e.side===yi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ws,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Cl);return c<t.near||c>t.far?null:{distance:c,point:Cl.clone(),object:i}}function Pl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Tl),i.getVertexPosition(l,wl),i.getVertexPosition(c,Al);let h=ax(i,e,t,n,Tl,wl,Al,np);if(h){let f=new L;_s.getBarycoord(np,Tl,wl,Al,f),s&&(h.uv=_s.getInterpolatedAttribute(s,a,l,c,f,new se)),r&&(h.uv1=_s.getInterpolatedAttribute(r,a,l,c,f,new se)),o&&(h.normal=_s.getInterpolatedAttribute(o,a,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};_s.getNormal(Tl,wl,Al,u.normal),h.face=u,h.barycoord=f}return h}var jn=class extends Li{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Kt,h=Kt,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new Ke,sp=new Ke,Il=[],rp=new In,lx=new Ke,Ao=new oe,Ro=new Ln,Wi=class extends oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),rp.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(rp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Ro.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),sp.multiplyMatrices(n,Ar),Ao.matrixWorld=sp,Ao.raycast(e,Il);for(let o=0,a=Il.length;o<a;o++){let l=Il[o];l.instanceId=r,l.object=this,t.push(l)}Il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(s*this.count),s,this.count,Dc,rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gs=new Ln,cx=new se(.5,.5),Ll=new L,ys=class{constructor(e=new pn,t=new pn,n=new pn,s=new pn,r=new pn,o=new pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],E=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-o,d-h,m-g,M-_).normalize(),s[1].setComponents(c+o,d+h,m+g,M+_).normalize(),s[2].setComponents(c+a,d+f,m+v,M+E).normalize(),s[3].setComponents(c-a,d-f,m-v,M-E).normalize(),n)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,d-u,m-p,M-y).normalize();else if(s[4].setComponents(c-l,d-u,m-p,M-y).normalize(),t===Qi)s[5].setComponents(c+l,d+u,m+p,M+y).normalize();else if(t===Dr)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=cx.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ll.x=s.normal.x>0?e.max.x:e.min.x,Ll.y=s.normal.y>0?e.max.y:e.min.y,Ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},op=new Ke,ic=class i{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(op,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ys),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Br=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nc=new L,sc=new L,ap=new Ke,Co=new qs,Dl=new Ln,Su=new L,lp=new L,rc=class extends ei{constructor(e=new Ct,t=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)nc.fromBufferAttribute(t,s-1),sc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=nc.distanceTo(sc);e.setAttribute("lineDistance",new qe(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;ap.copy(s).invert(),Co.copy(e.ray).applyMatrix4(ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=c){let m=h.getX(v),_=h.getX(v+1),E=Nl(this,e,Co,l,m,_,v);E&&t.push(E)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(d),m=Nl(this,e,Co,l,v,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=c){let m=Nl(this,e,Co,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Nl(this,e,Co,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(nc.fromBufferAttribute(a,s),sc.fromBufferAttribute(a,r),t.distanceSqToSegment(nc,sc,Su,lp)>n)return;Su.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Su);if(!(c<e.near||c>e.far))return{distance:c,point:lp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cp=new L,hp=new L,Vo=class extends rc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cp.fromBufferAttribute(t,s),hp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cp.distanceTo(hp);e.setAttribute("lineDistance",new qe(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kr=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},up=new Ke,Iu=new qs,Ul=new Ln,Fl=new L,Ys=class extends ei{constructor(e=new Ct,t=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(s),Ul.radius+=r,e.ray.intersectsSphere(Ul)===!1)return;up.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(up);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,v=d;g<v;g++){let p=c.getX(g);Fl.fromBufferAttribute(f,p),dp(Fl,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,v=d;g<v;g++)Fl.fromBufferAttribute(f,g),dp(Fl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dp(i,e,t,n,s,r,o){let a=Iu.distanceSqToPoint(i);if(a<t){let l=new L;Iu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Wo=class extends Li{constructor(e=[],t=ir,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xo=class extends Li{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gn=class extends Li{constructor(e,t,n=xn,s,r,o,a=Kt,l=Kt,c,h=Kn,f=1){if(h!==Kn&&h!==vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qo=class extends gn{constructor(e,t=xn,n=ir,s,r,o=Kt,a=Kt,l,c=Kn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yo=class extends Li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Be=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2));function g(v,p,m,_,E,y,M,b,x,T,P){let R=y/x,I=M/T,U=y/2,O=M/2,D=b/2,k=x+1,X=T+1,B=0,ee=0,H=new L;for(let Z=0;Z<X;Z++){let Q=Z*I-O;for(let Me=0;Me<k;Me++){let Ie=Me*R-U;H[v]=Ie*_,H[p]=Q*E,H[m]=D,c.push(H.x,H.y,H.z),H[v]=0,H[p]=0,H[m]=b>0?1:-1,h.push(H.x,H.y,H.z),f.push(Me/x),f.push(1-Z/T),B+=1}}for(let Z=0;Z<T;Z++)for(let Q=0;Q<x;Q++){let Me=u+Q+k*Z,Ie=u+Q+k*(Z+1),Y=u+(Q+1)+k*(Z+1),K=u+(Q+1)+k*Z;l.push(Me,Ie,K),l.push(Ie,Y,K),ee+=6}a.addGroup(d,ee,P),d+=ee,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Qn=class i extends Ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,g=n*2+r,v=s+1,p=new L,m=new L;for(let _=0;_<=g;_++){let E=0,y=0,M=0,b=0;if(_<=n){let P=_/n,R=P*Math.PI/2;y=-h-e*Math.cos(R),M=e*Math.sin(R),b=-e*Math.cos(R),E=P*f}else if(_<=n+r){let P=(_-n)/r;y=-h+P*t,M=e,b=0,E=f+P*u}else{let P=(_-n-r)/n,R=P*Math.PI/2;y=h+e*Math.sin(R),M=e*Math.cos(R),b=e*Math.sin(R),E=f+u+P*f}let x=Math.max(0,Math.min(1,E/d)),T=0;_===0?T=.5/s:_===g&&(T=-.5/s);for(let P=0;P<=s;P++){let R=P/s,I=R*Math.PI*2,U=Math.sin(I),O=Math.cos(I);m.x=-M*O,m.y=y,m.z=M*U,a.push(m.x,m.y,m.z),p.set(-M*O,b,M*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+T,x)}if(_>0){let P=(_-1)*v;for(let R=0;R<s;R++){let I=P+R,U=P+R+1,O=_*v+R,D=_*v+R+1;o.push(I,U,O),o.push(U,D,O)}}}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ms=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lt=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,v=[],p=n/2,m=0;_(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new qe(f,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(d,2));function _(){let y=new L,M=new L,b=0,x=(t-e)/n;for(let T=0;T<=r;T++){let P=[],R=T/r,I=R*(t-e)+e;for(let U=0;U<=s;U++){let O=U/s,D=O*l+a,k=Math.sin(D),X=Math.cos(D);M.x=I*k,M.y=-R*n+p,M.z=I*X,f.push(M.x,M.y,M.z),y.set(k,x,X).normalize(),u.push(y.x,y.y,y.z),d.push(O,1-R),P.push(g++)}v.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let R=v[P][T],I=v[P+1][T],U=v[P+1][T+1],O=v[P][T+1];(e>0||P!==0)&&(h.push(R,I,O),b+=3),(t>0||P!==r-1)&&(h.push(I,U,O),b+=3)}c.addGroup(m,b,0),m+=b}function E(y){let M=g,b=new se,x=new L,T=0,P=y===!0?e:t,R=y===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,p*R,0),u.push(0,R,0),d.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let D=U/s*l+a,k=Math.cos(D),X=Math.sin(D);x.x=P*X,x.y=p*R,x.z=P*k,f.push(x.x,x.y,x.z),u.push(0,R,0),b.x=k*.5+.5,b.y=X*.5*R+.5,d.push(b.x,b.y),g++}for(let U=0;U<s;U++){let O=M+U,D=I+U;y===!0?h.push(D,D+1,O):h.push(D+1,D,O),T+=3}c.addGroup(m,T,y===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},es=class i extends Lt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Ke;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(dt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends Xi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oc=class extends Hr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var fp=new L,pp=new L,bu=new cd,Eu=new cd,Tu=new cd,ac=class extends Xi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(pp.subVectors(s[0],s[1]).add(s[0]),c=pp);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),bu.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,v,p),Eu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,v,p),Tu.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Eu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Tu.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(bu.calc(l),Eu.calc(l),Tu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function hx(i,e){let t=1-i;return t*t*e}function ux(i,e){return 2*(1-i)*i*e}function dx(i,e){return i*i*e}function Do(i,e,t,n){return hx(i,e)+ux(i,t)+dx(i,n)}function fx(i,e){let t=1-i;return t*t*t*e}function px(i,e){let t=1-i;return 3*t*t*i*e}function mx(i,e){return 3*(1-i)*i*i*e}function gx(i,e){return i*i*i*e}function No(i,e,t,n,s){return fx(i,e)+px(i,t)+mx(i,n)+gx(i,s)}var Zo=class extends Xi{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends Xi{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y),No(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends Xi{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Xi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Xi{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(e,s.x,r.x,o.x),Do(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends Xi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(e,s.x,r.x,o.x),Do(e,s.y,r.y,o.y),Do(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(mp(a,l.x,c.x,h.x,f.x),mp(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:oc,CatmullRomCurve3:ac,CubicBezierCurve:Zo,CubicBezierCurve3:lc,EllipseCurve:Hr,LineCurve:$o,LineCurve3:cc,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:hc,SplineCurve:Ko}),uc=class extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Lu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},jo=class extends uc{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $o(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Jo(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Zo(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Hr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Dn=class extends jo{constructor(e){super(e),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new jo().fromJSON(s))}return this}};function xx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=hm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Sx(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let u=t;u<s;u+=t){let d=i[u],g=i[u+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Qo(r,o,t,a,l,c,0),o}function hm(i,e,t,n,s){let r;if(s===Dx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=gp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=gp(o/n|0,i[o],i[o+1],r);return r&&Gr(r,r.next)&&(ta(r),r=r.next),r}function Zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gr(t,t.next)||Wt(t.prev,t,t.next)===0)){if(ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ax(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?_x(i,n,s,r):vx(i)){e.push(l.i,i.i,c.i),ta(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=yx(Zs(i),e),Qo(i,e,t,n,s,r,2)):o===2&&Mx(i,e,t,n,s,r):Qo(Zs(i),e,t,n,s,r,1);break}}}function vx(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Po(s,a,r,l,o,c,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _x(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),g=Math.min(h,f,u),v=Math.max(a,l,c),p=Math.max(h,f,u),m=Du(d,g,e,t,n),_=Du(v,p,e,t,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=m&&y&&y.z<=_;){if(E.x>=d&&E.x<=v&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&Po(a,h,l,f,c,u,E.x,E.y)&&Wt(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Po(a,h,l,f,c,u,y.x,y.y)&&Wt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=v&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&Po(a,h,l,f,c,u,E.x,E.y)&&Wt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Po(a,h,l,f,c,u,y.x,y.y)&&Wt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function yx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Gr(n,s)&&dm(n,t,t.next,s)&&ea(n,s)&&ea(s,n)&&(e.push(n.i,t.i,s.i),ta(t),ta(t.next),t=i=s),t=t.next}while(t!==i);return Zs(t)}function Mx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Px(o,a)){let l=fm(o,a);o=Zs(o,o.next),l=Zs(l,l.next),Qo(o,e,t,n,s,r,0),Qo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Sx(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=hm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Cx(c))}s.sort(bx);for(let r=0;r<s.length;r++)t=Ex(s[r],t);return t}function bx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ex(i,e){let t=Tx(i,e);if(!t)return e;let n=fm(t,i);return Zs(n,n.next),Zs(t,t.next)}function Tx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Gr(i,t))return t;do{if(Gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&um(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ea(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&wx(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function wx(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function Ax(i,e,t,n){let s=i;do s.z===0&&(s.z=Du(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rx(s)}function Rx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Du(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Cx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function um(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Po(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&um(i,e,t,n,s,r,o,a)}function Px(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ix(i,e)&&(ea(i,e)&&ea(e,i)&&Lx(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||Gr(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gr(i,e){return i.x===e.x&&i.y===e.y}function dm(i,e,t,n){let s=Ol(Wt(i,e,t)),r=Ol(Wt(i,e,n)),o=Ol(Wt(t,n,i)),a=Ol(Wt(t,n,e));return!!(s!==r&&o!==a||s===0&&zl(i,t,e)||r===0&&zl(i,n,e)||o===0&&zl(t,i,n)||a===0&&zl(t,e,n))}function zl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ol(i){return i>0?1:i<0?-1:0}function Ix(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&dm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ea(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function Lx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function fm(i,e){let t=Nu(i.i,i.x,i.y),n=Nu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gp(i,e,t,n){let s=Nu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Uu=class{static triangulate(e,t,n=2){return xx(e,t,n)}},Cn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];xp(e),vp(n,e);let o=e.length;t.forEach(xp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,vp(n,t[l]);let a=Uu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var $s=class i extends Ct{constructor(e=new Dn([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Nx,E,y=!1,M,b,x,T;if(m){E=m.getSpacedPoints(h),y=!0,u=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(h,ne),b=new L,x=new L,T=new L}u||(p=0,d=0,g=0,v=0);let P=a.extractPoints(c),R=P.shape,I=P.holes;if(!Cn.isClockWise(R)){R=R.reverse();for(let ne=0,ge=I.length;ne<ge;ne++){let pe=I[ne];Cn.isClockWise(pe)&&(I[ne]=pe.reverse())}}function O(ne){let pe=10000000000000001e-36,Pe=ne[0];for(let Se=1;Se<=ne.length;Se++){let Qe=Se%ne.length,Fe=ne[Qe],lt=Fe.x-Pe.x,ht=Fe.y-Pe.y,yt=lt*lt+ht*ht,z=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Pe.x),Math.abs(Pe.y)),Ot=pe*z*z;if(yt<=Ot){ne.splice(Qe,1),Se--;continue}Pe=Fe}}O(R),I.forEach(O);let D=I.length,k=R;for(let ne=0;ne<D;ne++){let ge=I[ne];R=R.concat(ge)}function X(ne,ge,pe){return ge||Je("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ge,pe)}let B=R.length;function ee(ne,ge,pe){let Pe,Se,Qe,Fe=ne.x-ge.x,lt=ne.y-ge.y,ht=pe.x-ne.x,yt=pe.y-ne.y,z=Fe*Fe+lt*lt,Ot=Fe*yt-lt*ht;if(Math.abs(Ot)>Number.EPSILON){let rt=Math.sqrt(z),At=Math.sqrt(ht*ht+yt*yt),xe=ge.x-lt/rt,Dt=ge.y+Fe/rt,ke=pe.x-yt/At,We=pe.y+ht/At,C=((ke-xe)*yt-(We-Dt)*ht)/(Fe*yt-lt*ht);Pe=xe+Fe*C-ne.x,Se=Dt+lt*C-ne.y;let w=Pe*Pe+Se*Se;if(w<=2)return new se(Pe,Se);Qe=Math.sqrt(w/2)}else{let rt=!1;Fe>Number.EPSILON?ht>Number.EPSILON&&(rt=!0):Fe<-Number.EPSILON?ht<-Number.EPSILON&&(rt=!0):Math.sign(lt)===Math.sign(yt)&&(rt=!0),rt?(Pe=-lt,Se=Fe,Qe=Math.sqrt(z)):(Pe=Fe,Se=lt,Qe=Math.sqrt(z/2))}return new se(Pe/Qe,Se/Qe)}let H=[];for(let ne=0,ge=k.length,pe=ge-1,Pe=ne+1;ne<ge;ne++,pe++,Pe++)pe===ge&&(pe=0),Pe===ge&&(Pe=0),H[ne]=ee(k[ne],k[pe],k[Pe]);let Z=[],Q,Me=H.concat();for(let ne=0,ge=D;ne<ge;ne++){let pe=I[ne];Q=[];for(let Pe=0,Se=pe.length,Qe=Se-1,Fe=Pe+1;Pe<Se;Pe++,Qe++,Fe++)Qe===Se&&(Qe=0),Fe===Se&&(Fe=0),Q[Pe]=ee(pe[Pe],pe[Qe],pe[Fe]);Z.push(Q),Me=Me.concat(Q)}let Ie;if(p===0)Ie=Cn.triangulateShape(k,I);else{let ne=[],ge=[];for(let pe=0;pe<p;pe++){let Pe=pe/p,Se=d*Math.cos(Pe*Math.PI/2),Qe=g*Math.sin(Pe*Math.PI/2)+v;for(let Fe=0,lt=k.length;Fe<lt;Fe++){let ht=X(k[Fe],H[Fe],Qe);we(ht.x,ht.y,-Se),Pe===0&&ne.push(ht)}for(let Fe=0,lt=D;Fe<lt;Fe++){let ht=I[Fe];Q=Z[Fe];let yt=[];for(let z=0,Ot=ht.length;z<Ot;z++){let rt=X(ht[z],Q[z],Qe);we(rt.x,rt.y,-Se),Pe===0&&yt.push(rt)}Pe===0&&ge.push(yt)}}Ie=Cn.triangulateShape(ne,ge)}let Y=Ie.length,K=g+v;for(let ne=0;ne<B;ne++){let ge=u?X(R[ne],Me[ne],K):R[ne];y?(x.copy(M.normals[0]).multiplyScalar(ge.x),b.copy(M.binormals[0]).multiplyScalar(ge.y),T.copy(E[0]).add(x).add(b),we(T.x,T.y,T.z)):we(ge.x,ge.y,0)}for(let ne=1;ne<=h;ne++)for(let ge=0;ge<B;ge++){let pe=u?X(R[ge],Me[ge],K):R[ge];y?(x.copy(M.normals[ne]).multiplyScalar(pe.x),b.copy(M.binormals[ne]).multiplyScalar(pe.y),T.copy(E[ne]).add(x).add(b),we(T.x,T.y,T.z)):we(pe.x,pe.y,f/h*ne)}for(let ne=p-1;ne>=0;ne--){let ge=ne/p,pe=d*Math.cos(ge*Math.PI/2),Pe=g*Math.sin(ge*Math.PI/2)+v;for(let Se=0,Qe=k.length;Se<Qe;Se++){let Fe=X(k[Se],H[Se],Pe);we(Fe.x,Fe.y,f+pe)}for(let Se=0,Qe=I.length;Se<Qe;Se++){let Fe=I[Se];Q=Z[Se];for(let lt=0,ht=Fe.length;lt<ht;lt++){let yt=X(Fe[lt],Q[lt],Pe);y?we(yt.x,yt.y+E[h-1].y,E[h-1].x+pe):we(yt.x,yt.y,f+pe)}}}re(),ue();function re(){let ne=s.length/3;if(u){let ge=0,pe=B*ge;for(let Pe=0;Pe<Y;Pe++){let Se=Ie[Pe];tt(Se[2]+pe,Se[1]+pe,Se[0]+pe)}ge=h+p*2,pe=B*ge;for(let Pe=0;Pe<Y;Pe++){let Se=Ie[Pe];tt(Se[0]+pe,Se[1]+pe,Se[2]+pe)}}else{for(let ge=0;ge<Y;ge++){let pe=Ie[ge];tt(pe[2],pe[1],pe[0])}for(let ge=0;ge<Y;ge++){let pe=Ie[ge];tt(pe[0]+B*h,pe[1]+B*h,pe[2]+B*h)}}n.addGroup(ne,s.length/3-ne,0)}function ue(){let ne=s.length/3,ge=0;le(k,ge),ge+=k.length;for(let pe=0,Pe=I.length;pe<Pe;pe++){let Se=I[pe];le(Se,ge),ge+=Se.length}n.addGroup(ne,s.length/3-ne,1)}function le(ne,ge){let pe=ne.length;for(;--pe>=0;){let Pe=pe,Se=pe-1;Se<0&&(Se=ne.length-1);for(let Qe=0,Fe=h+p*2;Qe<Fe;Qe++){let lt=B*Qe,ht=B*(Qe+1),yt=ge+Pe+lt,z=ge+Se+lt,Ot=ge+Se+ht,rt=ge+Pe+ht;ze(yt,z,Ot,rt)}}}function we(ne,ge,pe){l.push(ne),l.push(ge),l.push(pe)}function tt(ne,ge,pe){$e(ne),$e(ge),$e(pe);let Pe=s.length/3,Se=_.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);nt(Se[0]),nt(Se[1]),nt(Se[2])}function ze(ne,ge,pe,Pe){$e(ne),$e(ge),$e(Pe),$e(ge),$e(pe),$e(Pe);let Se=s.length/3,Qe=_.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);nt(Qe[0]),nt(Qe[1]),nt(Qe[3]),nt(Qe[1]),nt(Qe[2]),nt(Qe[3])}function $e(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function nt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ux(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lu[s.type]().fromJSON(s)),new i(n,e.options)}},Nx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-f),new se(u,1-g),new se(v,1-m)]:[new se(a,1-l),new se(h,1-f),new se(d,1-g),new se(p,1-m)]}};function Ux(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ia=class i extends Ct{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new L,u=new se,d=new L,g=new L,v=new L,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=t;_++){let E=n+_*h*s,y=Math.sin(E),M=Math.cos(E);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*y,f.y=e[b].y,f.z=e[b].x*M,o.push(f.x,f.y,f.z),u.x=_/t,u.y=b/(e.length-1),a.push(u.x,u.y);let x=l[3*b+0]*y,T=l[3*b+1],P=l[3*b+0]*M;c.push(x,T,P)}}for(let _=0;_<t;_++)for(let E=0;E<e.length-1;E++){let y=E+_*e.length,M=y,b=y+e.length,x=y+e.length+1,T=y+1;r.push(M,b,T),r.push(x,T,b)}this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var tn=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let _=m*u-o;for(let E=0;E<c;E++){let y=E*f-r;g.push(y,-_,0),v.push(0,0,1),p.push(E/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let E=_+c*m,y=_+c*(m+1),M=_+1+c*(m+1),b=_+1+c*m;d.push(E,y,b),d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},na=class i extends Ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new L,g=new se;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let v=0;v<s;v++){let p=v*(n+1);for(let m=0;m<n;m++){let _=m+p,E=_,y=_+n+1,M=_+n+2,b=_+1;a.push(E,y,b),a.push(y,M,b)}}this.setIndex(a),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sa=class i extends Ct{constructor(e=new Dn([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(o,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,g=u.holes;Cn.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];Cn.isClockWise(_)===!0&&(g[p]=_.reverse())}let v=Cn.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=v.length;p<m;p++){let _=v[p],E=_[0]+f,y=_[1]+f,M=_[2]+f;n.push(E,y,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Fx(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Fx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Nn=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new L,u=new L,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let _=[],E=m/n,y=o+E*a,M=e*Math.cos(y),b=Math.sqrt(e*e-M*M),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let P=T/t,R=s+P*r;f.x=-b*Math.cos(R),f.y=M,f.z=b*Math.sin(R),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),p.push(P+x,1-E),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let E=h[m][_+1],y=h[m][_],M=h[m+1][_],b=h[m+1][_+1];(m!==0||o>0)&&d.push(E,y,b),(m!==n-1||l<Math.PI)&&d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ss=class i extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new L,d=new L,g=new L;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,E=(s+1)*(v-1)+p,y=(s+1)*v+p;l.push(m,_,y),l.push(_,E,y)}this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(_p(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_p(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ri(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let s in n)e[s]=n[s]}return e}function _p(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Mi={clone:sr,merge:Ri},Ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ox,this.fragmentShader=Bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=zx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vr=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ye=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wr=class extends Ye{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ra=class extends mn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var dc=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];i:{e:{let o;t:{n:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break i}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends bs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=e,a=2*t-n;break;case Pu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:o=e,l=2*n-t;break;case Pu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-u*p+2*u*v-u*g,_=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,E=(-1-d)*p+(1.5+d)*v+.5*g,y=d*p-d*v;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+_*o[c+M]+E*o[l+M]+y*o[f+M];return r}},mc=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},gc=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xc=class extends bs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*g;return r}let u=a*2,d=e-1;for(let g=0;g!==a;++g){let v=o[c+g],p=o[l+g],m=d*u+g*2,_=f[m],E=f[m+1],y=e*u+g*2,M=h[y],b=h[y+1],x=Hx(n,t,_,M,s);r[g]=pm(x,v,E,b,p)}return r}};function pm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function kx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Hx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=pm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=kx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var qi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Bl(e.settings)&&(n.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Uo:t=this.InterpolantFactoryMethodDiscrete;break;case jl:t=this.InterpolantFactoryMethodLinear;break;case Gl:t=this.InterpolantFactoryMethodSmooth;break;case Au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Gl;case this.InterpolantFactoryMethodBezier:return Au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Bl(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Bl(this.settings)&&(Mp(this.settings.inTangents,e),Mp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Cg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[u+g]||v!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Mp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}qi.prototype.ValueTypeName="";qi.prototype.TimeBufferType=Float32Array;qi.prototype.ValueBufferType=Float32Array;qi.prototype.DefaultInterpolation=jl;var Es=class extends qi{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Uo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}};vc.prototype.ValueTypeName="color";var _c=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}};_c.prototype.ValueTypeName="number";var yc=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)si.slerpFlat(r,0,o,c-a,o,c,l);return r}},oa=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends qi{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Uo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}};Mc.prototype.ValueTypeName="vector";var Sc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new Sc,bc=class{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=class extends ei{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},aa=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wu=new Ke,Sp=new L,bp=new L,Xr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sp),bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kl=new L,Hl=new si,An=new L,la=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kl,Hl,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Hl,An.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(kl,Hl,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Hl,An.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vs=new L,Ep=new se,Tp=new se,_i=class extends la{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,Ep,Tp),t.subVectors(Tp,Ep)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fu=class extends Xr{constructor(){super(new _i(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ws*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ca=class extends Js{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},zu=class extends Xr{constructor(){super(new _i(90,1,.5,500)),this.isPointLightShadow=!0}},ha=class extends Js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ks=class extends la{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ou=class extends Xr{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cr=-90,Pr=1,qr=class extends ei{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _i(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new _i(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let o=new _i(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let a=new _i(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let l=new _i(Cr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new _i(Cr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ec=class extends _i{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},js=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Gx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Gx(){this._document.hidden===!1&&this.reset()}var ud="\\[\\]\\.:\\/",Vx=new RegExp("["+ud+"]","g"),dd="[^"+ud+"]",Wx="[^"+ud.replace("\\.","")+"]",Xx=/((?:WC+[\/:])*)/.source.replace("WC",dd),qx=/(WCOD+)?/.source.replace("WCOD",Wx),Yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),$x=new RegExp("^"+Xx+qx+Yx+Zx+"$"),Jx=["material","materials","bones","map"],Bu=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vx,"")}static parseTrackName(e){let t=$x.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Bu;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rb=new Float32Array(1);var wp=new Ke,da=class{constructor(e,t,n=0,s=1/0){this.ray=new qs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wp),this}intersectObject(e,t=!0,n=[]){return ku(e,this,n,t),n.sort(Ap),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ku(e[s],this,n,t);return n.sort(Ap),n}};function Ap(i,e){return i.distance-e.distance}function ku(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ku(r[o],e,t,!0)}}var vd=class vd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};vd.prototype.isMatrix2=!0;var Hu=vd;function fd(i,e,t,n){let s=Kx(n);switch(t){case Qu:return i*e;case Dc:return i*e/s.components*s.byteLength;case Nc:return i*e/s.components*s.byteLength;case Rs:return i*e*2/s.components*s.byteLength;case Uc:return i*e*2/s.components*s.byteLength;case ed:return i*e*3/s.components*s.byteLength;case Yi:return i*e*4/s.components*s.byteLength;case Fc:return i*e*4/s.components*s.byteLength;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oc:case kc:return Math.max(i,16)*Math.max(e,8)/4;case zc:case Bc:return Math.max(i,8)*Math.max(e,8)/2;case Hc:case Gc:case Wc:case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vc:case wa:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ah:case lh:case ch:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hh:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Aa:case dh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kx(i){switch(i){case Ai:case $u:return{byteLength:1,components:1};case $r:case Ju:case Zt:return{byteLength:2,components:1};case Ic:case Lc:return{byteLength:2,components:4};case xn:case Pc:case rn:return{byteLength:4,components:1};case Ku:case ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sv(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var rv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ov=`#ifdef USE_ALPHAHASH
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
#endif`,av=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uv=`#ifdef USE_AOMAP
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
#endif`,dv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fv=`#ifdef USE_BATCHING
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
#endif`,pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vv=`#ifdef USE_IRIDESCENCE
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
#endif`,_v=`#ifdef USE_BUMPMAP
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rv=`#define PI 3.141592653589793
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
} // validated`,Cv=`vec3 transformedNormal = objectNormal;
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
#endif`,Pv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Iv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fv=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xv=`#ifdef USE_GRADIENTMAP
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
}`,qv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$v=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t_=`PhysicalMaterial material;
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
#endif`,i_=`uniform sampler2D dfgLUT;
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
}`,n_=`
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p_=`#if defined( USE_POINTS_UV )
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
#endif`,m_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v_=`#if defined( USE_MORPHCOLORS )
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
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`#ifdef USE_MORPHTARGETS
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
#endif`,M_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A_=`#ifdef USE_NORMALMAP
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
#endif`,R_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,W_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,Z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ry=`uniform sampler2D t2D;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform float backgroundBlurriness;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`#include <common>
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
}`,uy=`#if DEPTH_PACKING == 3200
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
}`,dy=`#define DISTANCE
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
}`,fy=`#define DISTANCE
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,my=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`uniform float scale;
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
}`,xy=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,_y=`uniform vec3 diffuse;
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
}`,yy=`#define LAMBERT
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
}`,My=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,Ey=`#define NORMAL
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
}`,Ty=`#define NORMAL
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
}`,wy=`#define PHONG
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
}`,Ay=`#define PHONG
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
}`,Ry=`#define STANDARD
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
}`,Cy=`#define STANDARD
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
}`,Py=`#define TOON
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
}`,Iy=`#define TOON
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
}`,Ly=`uniform float size;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,Uy=`uniform vec3 color;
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
}`,Fy=`uniform float rotation;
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
}`,zy=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:rv,alphahash_pars_fragment:ov,alphamap_fragment:av,alphamap_pars_fragment:lv,alphatest_fragment:cv,alphatest_pars_fragment:hv,aomap_fragment:uv,aomap_pars_fragment:dv,batching_pars_vertex:fv,batching_vertex:pv,begin_vertex:mv,beginnormal_vertex:gv,bsdfs:xv,iridescence_fragment:vv,bumpmap_pars_fragment:_v,clipping_planes_fragment:yv,clipping_planes_pars_fragment:Mv,clipping_planes_pars_vertex:Sv,clipping_planes_vertex:bv,color_fragment:Ev,color_pars_fragment:Tv,color_pars_vertex:wv,color_vertex:Av,common:Rv,defaultnormal_vertex:Cv,displacementmap_pars_vertex:Pv,displacementmap_vertex:Iv,emissivemap_fragment:Lv,emissivemap_pars_fragment:Dv,colorspace_fragment:Nv,colorspace_pars_fragment:Uv,envmap_fragment:Fv,envmap_common_pars_fragment:zv,envmap_pars_fragment:Ov,envmap_pars_vertex:Bv,envmap_physical_pars_fragment:Jv,envmap_vertex:kv,fog_vertex:Hv,fog_pars_vertex:Gv,fog_fragment:Vv,fog_pars_fragment:Wv,gradientmap_pars_fragment:Xv,lightmap_pars_fragment:qv,lights_lambert_fragment:Yv,lights_lambert_pars_fragment:Zv,lights_pars_begin:$v,lights_toon_fragment:Kv,lights_toon_pars_fragment:jv,lights_phong_fragment:Qv,lights_phong_pars_fragment:e_,lights_physical_fragment:t_,lights_physical_pars_fragment:i_,lights_fragment_begin:n_,lights_fragment_maps:s_,lights_fragment_end:r_,lightprobes_pars_fragment:o_,logdepthbuf_fragment:a_,logdepthbuf_pars_fragment:l_,logdepthbuf_pars_vertex:c_,logdepthbuf_vertex:h_,map_fragment:u_,map_pars_fragment:d_,map_particle_fragment:f_,map_particle_pars_fragment:p_,metalnessmap_fragment:m_,metalnessmap_pars_fragment:g_,morphinstance_vertex:x_,morphcolor_vertex:v_,morphnormal_vertex:__,morphtarget_pars_vertex:y_,morphtarget_vertex:M_,normal_fragment_begin:S_,normal_fragment_maps:b_,normal_pars_fragment:E_,normal_pars_vertex:T_,normal_vertex:w_,normalmap_pars_fragment:A_,clearcoat_normal_fragment_begin:R_,clearcoat_normal_fragment_maps:C_,clearcoat_pars_fragment:P_,iridescence_pars_fragment:I_,opaque_fragment:L_,packing:D_,premultiplied_alpha_fragment:N_,project_vertex:U_,dithering_fragment:F_,dithering_pars_fragment:z_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:B_,shadowmap_pars_fragment:k_,shadowmap_pars_vertex:H_,shadowmap_vertex:G_,shadowmask_pars_fragment:V_,skinbase_vertex:W_,skinning_pars_vertex:X_,skinning_vertex:q_,skinnormal_vertex:Y_,specularmap_fragment:Z_,specularmap_pars_fragment:$_,tonemapping_fragment:J_,tonemapping_pars_fragment:K_,transmission_fragment:j_,transmission_pars_fragment:Q_,uv_pars_fragment:ey,uv_pars_vertex:ty,uv_vertex:iy,worldpos_vertex:ny,background_vert:sy,background_frag:ry,backgroundCube_vert:oy,backgroundCube_frag:ay,cube_vert:ly,cube_frag:cy,depth_vert:hy,depth_frag:uy,distance_vert:dy,distance_frag:fy,equirect_vert:py,equirect_frag:my,linedashed_vert:gy,linedashed_frag:xy,meshbasic_vert:vy,meshbasic_frag:_y,meshlambert_vert:yy,meshlambert_frag:My,meshmatcap_vert:Sy,meshmatcap_frag:by,meshnormal_vert:Ey,meshnormal_frag:Ty,meshphong_vert:wy,meshphong_frag:Ay,meshphysical_vert:Ry,meshphysical_frag:Cy,meshtoon_vert:Py,meshtoon_frag:Iy,points_vert:Ly,points_frag:Dy,shadow_vert:Ny,shadow_frag:Uy,sprite_vert:Fy,sprite_frag:zy},Re={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},zn={basic:{uniforms:Ri([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Ri([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Ri([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Ri([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Ri([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Ri([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Ri([Re.points,Re.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Ri([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Ri([Re.common,Re.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Ri([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Ri([Re.sprite,Re.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Ri([Re.common,Re.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Ri([Re.lights,Re.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};zn.physical={uniforms:Ri([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var fh={r:0,b:0,g:0},Oy=new Ke,Om=new je;Om.set(-1,0,0,0,1,0,0,0,1);function By(i,e,t,n,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let y=_.backgroundBlurriness>0;E=e.get(E,y)}return E}function g(_){let E=!1,y=d(_);y===null?p(o,a):y&&y.isColor&&(p(y,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,E){let y=d(E);y&&y.isCubeTexture?(c===void 0&&(c=new oe(new Be(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:sr(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Om),c.material.toneMapped=xt.getTransfer(y.colorSpace)!==wt,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new oe(new tn(2,2),new Nt({name:"BackgroundMaterial",uniforms:sr(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=xt.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,E){_.getRGB(fh,hd(i)),t.buffers.color.setClear(fh.r,fh.g,fh.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,E=1){o.set(_),a=E,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:v,dispose:m}}function ky(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(I,U,O,D,k){let X=!1,B=f(I,D,O,U);r!==B&&(r=B,c(r.object)),X=d(I,D,O,k),X&&g(I,D,O,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(I,U,O,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,U,O,D){let k=D.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let B=I.isInstancedMesh===!0?I.id:0,ee=X[B];ee===void 0&&(ee={},X[B]=ee);let H=ee[O.id];H===void 0&&(H={},ee[O.id]=H);let Z=H[k];return Z===void 0&&(Z=u(l()),H[k]=Z),Z}function u(I){let U=[],O=[],D=[];for(let k=0;k<t;k++)U[k]=0,O[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:D,object:I,attributes:{},index:null}}function d(I,U,O,D){let k=r.attributes,X=U.attributes,B=0,ee=O.getAttributes();for(let H in ee)if(ee[H].location>=0){let Q=k[H],Me=X[H];if(Me===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Me=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Me=I.instanceColor)),Q===void 0||Q.attribute!==Me||Me&&Q.data!==Me.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function g(I,U,O,D){let k={},X=U.attributes,B=0,ee=O.getAttributes();for(let H in ee)if(ee[H].location>=0){let Q=X[H];Q===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));let Me={};Me.attribute=Q,Q&&Q.data&&(Me.data=Q.data),k[H]=Me,B++}r.attributes=k,r.attributesNum=B,r.index=D}function v(){let I=r.newAttributes;for(let U=0,O=I.length;U<O;U++)I[U]=0}function p(I){m(I,0)}function m(I,U){let O=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;O[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),k[I]!==U&&(i.vertexAttribDivisor(I,U),k[I]=U)}function _(){let I=r.newAttributes,U=r.enabledAttributes;for(let O=0,D=U.length;O<D;O++)U[O]!==I[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function E(I,U,O,D,k,X,B){B===!0?i.vertexAttribIPointer(I,U,O,k,X):i.vertexAttribPointer(I,U,O,D,k,X)}function y(I,U,O,D){v();let k=D.attributes,X=O.getAttributes(),B=U.defaultAttributeValues;for(let ee in X){let H=X[ee];if(H.location>=0){let Z=k[ee];if(Z===void 0&&(ee==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),ee==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let Q=Z.normalized,Me=Z.itemSize,Ie=e.get(Z);if(Ie===void 0)continue;let Y=Ie.buffer,K=Ie.type,re=Ie.bytesPerElement,ue=K===i.INT||K===i.UNSIGNED_INT||Z.gpuType===Pc;if(Z.isInterleavedBufferAttribute){let le=Z.data,we=le.isInterleavedBuffer===!0?le.stride:le.itemSize,tt=Z.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let ze=0;ze<H.locationSize;ze++)m(H.location+ze,le.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ze=0;ze<H.locationSize;ze++)p(H.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ze=0;ze<H.locationSize;ze++)E(H.location+ze,Me/H.locationSize,K,Q,we*re,(tt+Me/H.locationSize*ze)*re,ue)}else{if(Z.isInstancedBufferAttribute){for(let le=0;le<H.locationSize;le++)m(H.location+le,Z.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let le=0;le<H.locationSize;le++)p(H.location+le);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let le=0;le<H.locationSize;le++)E(H.location+le,Me/H.locationSize,K,Q,Me*re,Me/H.locationSize*le*re,ue)}}else if(B!==void 0){let Q=B[ee];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(H.location,Q);break;case 3:i.vertexAttrib3fv(H.location,Q);break;case 4:i.vertexAttrib4fv(H.location,Q);break;default:i.vertexAttrib1fv(H.location,Q)}}}}_()}function M(){P();for(let I in n){let U=n[I];for(let O in U){let D=U[O];for(let k in D){let X=D[k];for(let B in X)h(X[B].object),delete X[B];delete D[k]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let O in U){let D=U[O];for(let k in D){let X=D[k];for(let B in X)h(X[B].object),delete X[B];delete D[k]}}delete n[I.id]}function x(I){for(let U in n){let O=n[U];for(let D in O){let k=O[D];if(k[I.id]===void 0)continue;let X=k[I.id];for(let B in X)h(X[B].object),delete X[B];delete k[I.id]}}}function T(I){for(let U in n){let O=n[U],D=I.isInstancedMesh===!0?I.id:0,k=O[D];if(k!==void 0){for(let X in k){let B=k[X];for(let ee in B)h(B[ee].object),delete B[ee];delete k[X]}delete O[D],Object.keys(O).length===0&&delete n[U]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Hy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Yi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ai&&x!==rn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:y,maxSamples:M,samples:b}}function Vy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new pn,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,E=_*4,y=m.clippingState||null;l.value=y,y=h(g,u,E,d);for(let M=0;M!==E;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=d+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,y=d;E!==v;++E,y+=4)o.copy(f[E]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var La=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yi,blending:mi});r.uniforms.tEquirect.value=t;let o=new oe(s,r),a=t.minFilter;return t.minFilter===ts&&(t.minFilter=Ii),new qr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},gm=256,Wy=3,Xy=20,Bm=256,km=16,qy=3,Yy=new L,Zy=new Ue,jr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qr(1,10,null),this._boxMesh=new oe(new Be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Yy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Zy));let p=new qr(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gm,ad(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===Zr?this._setSize(e.image.length===0?gm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xm(e,!1,!1),n=Math.log2(e)-Wy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ir||e.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$y(),this._integrationMaterial=Jy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/km);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-qy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Bm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ky());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function xm(i,e,t){return new La(i,{minFilter:ts,generateMipmaps:e,type:Zt,colorSpace:Fo,depthBuffer:t})}function Da(i,e,t){return new Nt({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:yi,blending:mi,depthTest:!1,depthWrite:!1})}function $y(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bm}u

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
	`)}function Jy(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:km}},`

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
	`)}function Ky(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xy}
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
	`)}function vm(){return Da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _m(){return Da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ac||d===Rc)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new La(g.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Ac||d===Rc,v=d===ir||d===Zr;if(g||v){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new jr(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new jr(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Ac?u.mapping=ir:d===Rc&&(u.mapping=Zr),u}function l(u){let d=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Qy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vs("WebGLRenderer: "+n+" extension not supported."),s}}}function eM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function f(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,E=p.count>=65535?Go:Ho,y=new E(Math.ceil(_/3)*6,1),M=y.array;if(v!==null){let x=v.array;m=v.version;for(let T=0,P=0;T<_;T+=3){let R=x[T+0],I=x[T+1],U=x[T+2];M[P++]=R,M[P++]=I,M[P++]=I,M[P++]=U,M[P++]=U,M[P++]=R}}else{m=p.version;for(let x=0,T=0;x<_;x+=3){let P=x+0,R=x+1,I=x+2;M[T++]=P,M[T++]=R,M[T++]=R,M[T++]=I,M[T++]=I,M[T++]=P}}y.version=m;let b=r.get(g);b&&e.remove(b),r.set(g,y)}function u(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function tM(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let p=0;p<d;p++)v+=u[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function nM(i,e,t){let n=new WeakMap,s=new kt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let y=a.attributes.position.count*E,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*M*4*f),x=new Bo(b,y,M,f);x.type=rn,x.needsUpdate=!0;let T=E*4;for(let R=0;R<f;R++){let I=p[R],U=m[R],O=_[R],D=y*M*4*R;for(let k=0;k<I.count;k++){let X=k*T;d===!0&&(s.fromBufferAttribute(I,k),b[D+X+0]=s.x,b[D+X+1]=s.y,b[D+X+2]=s.z,b[D+X+3]=0),g===!0&&(s.fromBufferAttribute(U,k),b[D+X+4]=s.x,b[D+X+5]=s.y,b[D+X+6]=s.z,b[D+X+7]=0),v===!0&&(s.fromBufferAttribute(O,k),b[D+X+8]=s.x,b[D+X+9]=s.y,b[D+X+10]=s.z,b[D+X+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new se(y,M)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sM(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var rM={[ma]:"LINEAR_TONE_MAPPING",[ga]:"REINHARD_TONE_MAPPING",[xa]:"CINEON_TONE_MAPPING",[tr]:"ACES_FILMIC_TONE_MAPPING",[_a]:"AGX_TONE_MAPPING",[ya]:"NEUTRAL_TONE_MAPPING",[va]:"CUSTOM_TONE_MAPPING"};function oM(i,e,t,n,s,r){let o=new Ht(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ct;h.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qe([0,2,0,0,2,0],2));let f=new Vr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(h,f),d=new Ks(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,_=null,E=[],y=!1;this.setSize=function(M,b){o.setSize(M,b),a!==null&&a.setSize(M,b),l!==null&&l.setSize(M,b);for(let x=0;x<E.length;x++){let T=E[x];T.setSize&&T.setSize(M,b)}},this.setEffects=function(M){E=M,y=E.length>0&&E[0].isRenderPass===!0;let b=o.width,x=o.height;E.length>0&&a===null&&(a=new Ht(b,x,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),l=new Ht(b,x,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&E.some(P=>P.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new gn(b,x),r===!0&&(c.format=vn,c.type=is)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let P=0;P<E.length;P++){let R=E[P];R.setSize&&R.setSize(b,x),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,b){if(p||M.toneMapping===Un&&E.length===0)return!1;if(_=b,b!==null){let x=b.width,T=b.height;(o.width!==x||o.height!==T)&&this.setSize(x,T)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Un,!0},this.hasRenderPass=function(){return y},this.end=function(M,b){M.toneMapping=m,p=!0;let x=o,T=a;for(let P=0;P<E.length;P++){let R=E[P];R.enabled!==!1&&(R.render(M,T,x,b),R.needsSwap!==!1&&(x=T,T=T===a?l:a))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,f.defines={},xt.getTransfer(g)===wt&&(f.defines.SRGB_TRANSFER="");let P=rM[v];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(_),M.render(u,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Hm=new Li,Gm=new gn(1,1),Vm=new qo(1),Wm=new Bo,Xm=new tc,qm=new Wo,ym=[],Mm=[],Sm=new Float32Array(16),bm=new Float32Array(9),Em=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ym[s];if(r===void 0&&(r=new Float32Array(s),ym[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ri(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function oi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gh(i,e){let t=Mm[e];t===void 0&&(t=new Int32Array(e),Mm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function aM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;i.uniform2fv(this.addr,e),oi(t,e)}}function cM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ri(t,e))return;i.uniform3fv(this.addr,e),oi(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;i.uniform4fv(this.addr,e),oi(t,e)}}function uM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ri(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),oi(t,e)}else{if(ri(t,n))return;Em.set(n),i.uniformMatrix2fv(this.addr,!1,Em),oi(t,n)}}function dM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ri(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),oi(t,e)}else{if(ri(t,n))return;bm.set(n),i.uniformMatrix3fv(this.addr,!1,bm),oi(t,n)}}function fM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ri(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),oi(t,e)}else{if(ri(t,n))return;Sm.set(n),i.uniformMatrix4fv(this.addr,!1,Sm),oi(t,n)}}function pM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;i.uniform2iv(this.addr,e),oi(t,e)}}function gM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ri(t,e))return;i.uniform3iv(this.addr,e),oi(t,e)}}function xM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;i.uniform4iv(this.addr,e),oi(t,e)}}function vM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;i.uniform2uiv(this.addr,e),oi(t,e)}}function yM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ri(t,e))return;i.uniform3uiv(this.addr,e),oi(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;i.uniform4uiv(this.addr,e),oi(t,e)}}function xh(i){return i.version===0&&(i.compareFunction=nd,i.needsUpdate=!0),i}function SM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xh(Gm):r=Hm,t.setTexture2D(e||r,s)}function bM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xm,s)}function EM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xh(Vm):r=qm,t.setTextureCube(e||r,s)}function TM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wm,s)}function wM(i){switch(i){case 5126:return aM;case 35664:return lM;case 35665:return cM;case 35666:return hM;case 35674:return uM;case 35675:return dM;case 35676:return fM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return xM;case 5125:return vM;case 36294:return _M;case 36295:return yM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return TM}}function AM(i,e){i.uniform1fv(this.addr,e)}function RM(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function CM(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function PM(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function IM(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function LM(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function DM(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function NM(i,e){i.uniform1iv(this.addr,e)}function UM(i,e){i.uniform2iv(this.addr,e)}function FM(i,e){i.uniform3iv(this.addr,e)}function zM(i,e){i.uniform4iv(this.addr,e)}function OM(i,e){i.uniform1uiv(this.addr,e)}function BM(i,e){i.uniform2uiv(this.addr,e)}function kM(i,e){i.uniform3uiv(this.addr,e)}function HM(i,e){i.uniform4uiv(this.addr,e)}function GM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);ri(n,r)||(i.uniform1iv(this.addr,r),oi(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=xh(Gm):o=Hm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function VM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);ri(n,r)||(i.uniform1iv(this.addr,r),oi(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xm,r[o])}function WM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);ri(n,r)||(i.uniform1iv(this.addr,r),oi(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xh(Vm):o=qm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function XM(i,e,t){let n=this.cache,s=e.length,r=gh(t,s);ri(n,r)||(i.uniform1iv(this.addr,r),oi(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wm,r[o])}function qM(i){switch(i){case 5126:return AM;case 35664:return RM;case 35665:return CM;case 35666:return PM;case 35674:return IM;case 35675:return LM;case 35676:return DM;case 5124:case 35670:return NM;case 35667:case 35671:return UM;case 35668:case 35672:return FM;case 35669:case 35673:return zM;case 5125:return OM;case 36294:return BM;case 36295:return kM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return XM}}var Md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wM(t.type)}},Sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qM(t.type)}},bd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},_d=/(\w+)(\])?(\[|\.)?/g;function Tm(i,e){i.seq.push(e),i.map[e.id]=e}function YM(i,e,t){let n=i.name,s=n.length;for(_d.lastIndex=0;;){let r=_d.exec(n),o=_d.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tm(t,c===void 0?new Md(a,i,e):new Sd(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new bd(a),Tm(t,f)),t=f}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);YM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function wm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ZM=37297,$M=0;function JM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Am=new je;function KM(i){xt._getMatrix(Am,xt.workingColorSpace,i);let e=`mat3( ${Am.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case zo:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+JM(i.getShaderSource(e),a)}else return r}function jM(i,e){let t=KM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var QM={[ma]:"Linear",[ga]:"Reinhard",[xa]:"Cineon",[tr]:"ACESFilmic",[_a]:"AgX",[ya]:"Neutral",[va]:"Custom"};function e1(i,e){let t=QM[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ph=new L;function t1(){xt.getLuminanceCoefficients(ph);let i=ph.x.toFixed(4),e=ph.y.toFixed(4),t=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function n1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ia(i){return i!==""}function Cm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var r1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ed(i){return i.replace(r1,o1)}function o1(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ed(t)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(i){return i.replace(a1,l1)}function l1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var c1={[Qs]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function h1(i){return c1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u1={[Zr]:"ENVMAP_MODE_REFRACTION"};function d1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f1={[Yu]:"ENVMAP_BLENDING_MULTIPLY",[Xp]:"ENVMAP_BLENDING_MIX",[qp]:"ENVMAP_BLENDING_ADD"};function p1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":f1[i.combine]||"ENVMAP_BLENDING_NONE"}function m1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=h1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=d1(t),f=p1(t),u=i1(t),d=n1(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ia).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(v=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?ft.tonemapping_pars_fragment:"",t.toneMapping!==Un?e1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,jM("linearToOutputTexel",t.outputColorSpace),t1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),o=Ed(o),o=Cm(o,t),o=Pm(o,t),a=Ed(a),a=Cm(a,t),a=Pm(a,t),o=Im(o),a=Im(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+v+o,E=m+p+a,y=wm(s,s.VERTEX_SHADER,_),M=wm(s,s.FRAGMENT_SHADER,E);s.attachShader(g,y),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(M)||"",D=I.trim(),k=U.trim(),X=O.trim(),B=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,M);else{let H=Rm(s,y,"vertex"),Z=Rm(s,M,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+H+`
`+Z)}else D!==""?Xe("WebGLProgram: Program Info Log:",D):(k===""||X==="")&&(ee=!1);ee&&(R.diagnostics={runnable:B,programLog:D,vertexShader:{log:k,prefix:v},fragmentShader:{log:X,prefix:p}})}s.deleteShader(y),s.deleteShader(M),x=new Kr(s,g),T=s1(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,ZM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$M++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=M,this}var g1=0,Td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wd(e),t.set(e,n)),n}},wd=class{constructor(e){this.id=g1++,this.code=e,this.usedTimes=0}};function x1(i){return i===Rs||i===wa||i===Aa}function v1(i,e,t,n,s,r){let o=new Fr,a=new Td,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,T,P,R,I,U){let O=R.fog,D=I.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||k,X),ee=u[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Q=Z!==void 0?Z.length:0,Me=0;D.morphAttributes.position!==void 0&&(Me=1),D.morphAttributes.normal!==void 0&&(Me=2),D.morphAttributes.color!==void 0&&(Me=3);let Ie,Y,K,re;if(ee){let Ae=zn[ee];Ie=Ae.vertexShader,Y=Ae.fragmentShader}else{Ie=x.vertexShader,Y=x.fragmentShader;let Ae=a.getVertexShaderStage(x),It=a.getFragmentShaderStage(x);a.update(x,Ae,It),K=Ae.id,re=It.id}let ue=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),we=I.isInstancedMesh===!0,tt=I.isBatchedMesh===!0,ze=!!x.map,$e=!!x.matcap,nt=!!B,ne=nt&&B.isPMREMTexture===!0,ge=!!x.aoMap,pe=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,Qe=!!x.displacementMap,Fe=!!x.emissiveMap,lt=!!x.metalnessMap,ht=!!x.roughnessMap,yt=x.anisotropy>0,z=x.clearcoat>0,Ot=x.diffuseRoughness>0,rt=x.dispersion>0,At=x.retroreflectivity>0,xe=x.iridescence>0,Dt=x.sheen>0,ke=x.transmission>0,We=yt&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,w=z&&!!x.clearcoatNormalMap,G=z&&!!x.clearcoatRoughnessMap,ce=Ot&&!!x.diffuseRoughnessMap,ie=xe&&!!x.iridescenceMap,de=xe&&!!x.iridescenceThicknessMap,ve=Dt&&!!x.sheenColorMap,$=Dt&&!!x.sheenRoughnessMap,j=!!x.specularMap,fe=!!x.specularColorMap,N=!!x.specularIntensityMap,te=ke&&!!x.transmissionMap,J=ke&&!!x.thicknessMap,be=!!x.gradientMap,me=!!x.alphaMap,ye=x.alphaTest>0,Ge=!!x.alphaHash,ut=!!x.extensions,he=Un;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(he=i.toneMapping);let Ve=ne?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ct={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:Ie,fragmentShader:Y,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:tt,batchingColor:tt&&I._colorsTexture!==null,instancing:we,instancingColor:we&&I.instanceColor!==null,instancingMorph:we&&I.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:$e,envMap:nt,envMapMode:nt&&B.mapping,envMapPMREM:ne,envMapMaxLod:ne?Ve.length-1:null,envMapSize:ne?Ve[0].width:null,aoMap:ge,lightMap:pe,bumpMap:Pe,normalMap:Se,displacementMap:Qe,emissiveMap:Fe,normalMapObjectSpace:Se&&x.normalMapType===$p,normalMapTangentSpace:Se&&x.normalMapType===Ra,packedNormalMap:Se&&x.normalMapType===Ra&&x1(x.normalMap.format),metalnessMap:lt,roughnessMap:ht,anisotropy:yt,anisotropyMap:We,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Ot,diffuseRoughnessMap:ce,dispersion:rt,retroreflection:At,iridescence:xe,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:Dt,sheenColorMap:ve,sheenRoughnessMap:$,specularMap:j,specularColorMap:fe,specularIntensityMap:N,transmission:ke,transmissionMap:te,thicknessMap:J,gradientMap:be,opaque:x.transparent===!1&&x.blending===As&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:ye,alphaHash:Ge,combine:x.combine,mapUv:ze&&d(x.map.channel),aoMapUv:ge&&d(x.aoMap.channel),lightMapUv:pe&&d(x.lightMap.channel),bumpMapUv:Pe&&d(x.bumpMap.channel),normalMapUv:Se&&d(x.normalMap.channel),displacementMapUv:Qe&&d(x.displacementMap.channel),emissiveMapUv:Fe&&d(x.emissiveMap.channel),metalnessMapUv:lt&&d(x.metalnessMap.channel),roughnessMapUv:ht&&d(x.roughnessMap.channel),anisotropyMapUv:We&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:fe&&d(x.specularColorMap.channel),specularIntensityMapUv:N&&d(x.specularIntensityMap.channel),transmissionMapUv:te&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:me&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Se||yt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(ze||me),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Me,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&xt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&xt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pi,flipSided:x.side===yi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ut&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&x.extensions.multiDraw===!0||tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(T,x),m(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function p(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function m(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let T=u[x.type],P;if(T){let R=zn[T];P=Mi.clone(R.uniforms)}else P=x.uniforms;return P}function E(x,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new m1(i,T,x,s),c.push(P),h.set(T,P)),P}function y(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:E,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:b}}function _1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function y1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,v,p,m){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},i[e]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=g,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=p,_.group=m),e++,_}function l(u,d,g,v,p,m,_){_.reversedDepth===!0&&(p=-p);let E=a(u,d,g,v,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,d,g,v,p,m){let _=a(u,d,g,v,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,d){t.length>1&&t.sort(u||y1),n.length>1&&n.sort(d||Dm),s.length>1&&s.sort(d||Dm)}function f(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function M1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Nm,i.set(n,[o])):s>=r.length?(o=new Nm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function S1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ue};break;case"SpotLight":t={position:new L,direction:new L,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function b1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var E1=0;function T1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function w1(i){let e=new S1,t=b1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ke,o=new Ke;function a(c){let h=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,_=0,E=0,y=0,M=0,b=0,x=0,T=0,P=0,R=0;c.sort(T1);for(let U=0,O=c.length;U<O;U++){let D=c[U],k=D.color,X=D.intensity,B=D.distance,ee=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Rs?ee=D.shadow.map.texture:ee=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*X,f+=k.g*X,u+=k.b*X;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],X);R++}else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=ee;let Me=Z.getViewportCount();for(let Ie=0;Ie<Me;Ie++)n.sunShadowMatrix[v+Ie]=Z.getMatrix(Ie),n.sunShadowCascade[v+Ie]=Z._cascadeData[Ie];v+=Me,g++}n.sun[d]=H,d++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=ee,n.directionalShadowMatrix[p]=D.shadow.matrix,M++}n.directional[p]=H,p++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(k).multiplyScalar(X),H.distance=B,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[_]=H;let Z=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,Z.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[_]=Z.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=ee,x++}_++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(k).multiplyScalar(X),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=H,E++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let Z=D.shadow,Q=t.get(D);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=ee,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=H,m++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(X),H.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[y]=H,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==E||I.hemiLength!==y||I.numSunShadows!==g||I.numDirectionalShadows!==M||I.numPointShadows!==b||I.numSpotShadows!==x||I.numSpotMaps!==T||I.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=E,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-P,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,I.sunLength=d,I.directionalLength=p,I.pointLength=m,I.spotLength=_,I.rectAreaLength=E,I.hemiLength=y,I.numSunShadows=g,I.numDirectionalShadows=M,I.numPointShadows=b,I.numSpotShadows=x,I.numSpotMaps=T,I.numLightProbes=R,n.version=E1++)}function l(c,h){let f=0,u=0,d=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){let y=c[_];if(y.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(y.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Um(i){let e=new w1(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function A1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Um(i),e.set(s,[a])):r>=o.length?(a=new Um(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var R1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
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
}`,P1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],I1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Fm=new Ke,Pa=new L,yd=new L;function L1(i,e,t){let n=new ys,s=new se,r=new se,o=new kt,a=new dc,l=new fc,c={},h=t.maxTextureSize,f={[ws]:yi,[yi]:ws,[pi]:pi},u=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:R1,fragmentShader:C1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new oe(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let m=this.type;this.render=function(b,x,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Pp&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(mi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=m!==this.type;O&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=b.length;D<k;D++){let X=b[D],B=X.shadow;if(B===void 0){Xe("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ee=B.getFrameExtents();s.multiply(ee),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,B.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Yr){if(X.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ht(s.x,s.y,{format:Rs,type:Zt,minFilter:Ii,magFilter:Ii,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new gn(s.x,s.y,rn),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Kn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Kt,B.map.depthTexture.magFilter=Kt}else X.isPointLight?(B.map=new La(s.x),B.map.depthTexture=new qo(s.x,xn)):(B.map=new Ht(s.x,s.y),B.map.depthTexture=new gn(s.x,s.y,xn)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Kn,this.type===Qs?(B.map.depthTexture.compareFunction=H?id:td,B.map.depthTexture.minFilter=Ii,B.map.depthTexture.magFilter=Ii):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Kt,B.map.depthTexture.magFilter=Kt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,T);let Q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:T.layers;for(let Me=0;Me<Z;Me++){let Ie=B.getCamera(Me);if(X.isPointLight){let Y=B.camera,K=B.matrix,re=X.distance||Y.far;re!==Y.far&&(Y.far=re,Y.updateProjectionMatrix()),Pa.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Pa),yd.copy(Y.position),yd.add(P1[Me]),Y.up.copy(I1[Me]),Y.lookAt(yd),Y.updateMatrixWorld(),K.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Fm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Fm,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(B.map),i.clear());let Y=B.getViewport(Me);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(o)}n=B.getFrustum(Me),y(x,T,Ie,X,Q,this.type)}B.isPointLightShadow!==!0&&this.type===Yr&&_(B,T),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,I)};function _(b,x){let T=e.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ht(s.x,s.y,{format:Rs,type:Zt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,T,u,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,T,d,v,null)}function E(b,x,T,P){let R=null,I=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=T.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=R.uuid,O=x.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let k=D[O];k===void 0&&(k=R.clone(),D[O]=k,x.addEventListener("dispose",M)),R=k}if(R.visible=x.visible,R.wireframe=x.wireframe,P===Yr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=T}return R}function y(b,x,T,P,R,I){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Yr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let D=e.update(b),k=b.material;if(Array.isArray(k)){let X=D.groups;for(let B=0,ee=X.length;B<ee;B++){let H=X[B],Z=k[H.materialIndex];if(Z&&Z.visible){let Q=E(b,Z,P,I);b.onBeforeShadow(i,b,x,T,D,Q,H),i.renderBufferDirect(T,null,D,Q,b,H),b.onAfterShadow(i,b,x,T,D,Q,H)}}}else if(k.visible){let X=E(b,k,P,I);b.onBeforeShadow(i,b,x,T,D,X,null),i.renderBufferDirect(T,null,D,X,b,null),b.onAfterShadow(i,b,x,T,D,X,null)}}let O=b.children;for(let D=0,k=O.length;D<k;D++)y(O[D],x,T,P,R,I)}function M(b){b.target.removeEventListener("dispose",M);for(let T in c){let P=c[T],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function D1(i,e){function t(){let N=!1,te=new kt,J=null,be=new kt(0,0,0,0);return{setMask:function(me){J!==me&&!N&&(i.colorMask(me,me,me,me),J=me)},setLocked:function(me){N=me},setClear:function(me,ye,Ge,ut,he){he===!0&&(me*=ut,ye*=ut,Ge*=ut),te.set(me,ye,Ge,ut),be.equals(te)===!1&&(i.clearColor(me,ye,Ge,ut),be.copy(te))},reset:function(){N=!1,J=null,be.set(-1,0,0,0)}}}function n(){let N=!1,te=!1,J=null,be=null,me=null;return{setReversed:function(ye){if(te!==ye){let Ge=e.get("EXT_clip_control");ye?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),te=ye;let ut=me;me=null,this.setClear(ut)}},getReversed:function(){return te},setTest:function(ye){ye?le(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(ye){J!==ye&&!N&&(i.depthMask(ye),J=ye)},setFunc:function(ye){if(te&&(ye=om[ye]),be!==ye){switch(ye){case Wl:i.depthFunc(i.NEVER);break;case Xl:i.depthFunc(i.ALWAYS);break;case ql:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case Yl:i.depthFunc(i.EQUAL);break;case Zl:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=ye}},setLocked:function(ye){N=ye},setClear:function(ye){me!==ye&&(me=ye,te&&(ye=1-ye),i.clearDepth(ye))},reset:function(){N=!1,J=null,be=null,me=null,te=!1}}}function s(){let N=!1,te=null,J=null,be=null,me=null,ye=null,Ge=null,ut=null,he=null;return{setTest:function(Ve){N||(Ve?le(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Ve){te!==Ve&&!N&&(i.stencilMask(Ve),te=Ve)},setFunc:function(Ve,ct,Ae){(J!==Ve||be!==ct||me!==Ae)&&(i.stencilFunc(Ve,ct,Ae),J=Ve,be=ct,me=Ae)},setOp:function(Ve,ct,Ae){(ye!==Ve||Ge!==ct||ut!==Ae)&&(i.stencilOp(Ve,ct,Ae),ye=Ve,Ge=ct,ut=Ae)},setLocked:function(Ve){N=Ve},setClear:function(Ve){he!==Ve&&(i.clearStencil(Ve),he=Ve)},reset:function(){N=!1,te=null,J=null,be=null,me=null,ye=null,Ge=null,ut=null,he=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,E=null,y=null,M=null,b=null,x=null,T=new Ue(0,0,0),P=0,R=!1,I=null,U=null,O=null,D=null,k=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ee=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=ee>=1):H.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=ee>=2);let Z=null,Q={},Me=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Y=new kt().fromArray(Me),K=new kt().fromArray(Ie);function re(N,te,J,be){let me=new Uint8Array(4),ye=i.createTexture();i.bindTexture(N,ye),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<J;Ge++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(te+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ye}let ue={};ue[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(Lr),Pe(!1),Se(Gu),le(i.CULL_FACE),ge(mi);function le(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function we(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function tt(N,te){return u[N]!==te?(i.bindFramebuffer(N,te),u[N]=te,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=te),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=te),!0):!1}function ze(N,te){let J=g,be=!1;if(N){J=d.get(te),J===void 0&&(J=[],d.set(te,J));let me=N.textures;if(J.length!==me.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ge=me.length;ye<Ge;ye++)J[ye]=i.COLOR_ATTACHMENT0+ye;J.length=me.length,be=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,be=!0);be&&i.drawBuffers(J)}function $e(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let nt={[sn]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Lp]:i.FUNC_REVERSE_SUBTRACT};nt[Dp]=i.MIN,nt[Np]=i.MAX;let ne={[er]:i.ZERO,[Up]:i.ONE,[Fp]:i.SRC_COLOR,[Xu]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[pa]:i.DST_COLOR,[fa]:i.DST_ALPHA,[zp]:i.ONE_MINUS_SRC_COLOR,[qu]:i.ONE_MINUS_SRC_ALPHA,[Bp]:i.ONE_MINUS_DST_COLOR,[Op]:i.ONE_MINUS_DST_ALPHA,[Hp]:i.CONSTANT_COLOR,[Gp]:i.ONE_MINUS_CONSTANT_COLOR,[Vp]:i.CONSTANT_ALPHA,[Wp]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(N,te,J,be,me,ye,Ge,ut,he,Ve){if(N===mi){p===!0&&(we(i.BLEND),p=!1);return}if(p===!1&&(le(i.BLEND),p=!0),N!==wc){if(N!==m||Ve!==R){if((_!==sn||M!==sn)&&(i.blendEquation(i.FUNC_ADD),_=sn,M=sn),Ve)switch(N){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nn:i.blendFunc(i.ONE,i.ONE);break;case Vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",N);break}else switch(N){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",N);break}E=null,y=null,b=null,x=null,T.set(0,0,0),P=0,m=N,R=Ve}return}me=me||te,ye=ye||J,Ge=Ge||be,(te!==_||me!==M)&&(i.blendEquationSeparate(nt[te],nt[me]),_=te,M=me),(J!==E||be!==y||ye!==b||Ge!==x)&&(i.blendFuncSeparate(ne[J],ne[be],ne[ye],ne[Ge]),E=J,y=be,b=ye,x=Ge),(ut.equals(T)===!1||he!==P)&&(i.blendColor(ut.r,ut.g,ut.b,he),T.copy(ut),P=he),m=N,R=!1}function pe(N,te){N.side===pi?we(i.CULL_FACE):le(i.CULL_FACE);let J=N.side===yi;te&&(J=!J),Pe(J),N.blending===As&&N.transparent===!1?ge(mi):ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let be=N.stencilWrite;a.setTest(be),be&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Fe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function Se(N){N!==Rp?(le(i.CULL_FACE),N!==U&&(N===Gu?i.cullFace(i.BACK):N===Cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),U=N}function Qe(N){N!==O&&(B&&i.lineWidth(N),O=N)}function Fe(N,te,J){N?(le(i.POLYGON_OFFSET_FILL),(D!==te||k!==J)&&(D=te,k=J,o.getReversed()&&(te=-te,J=-J),i.polygonOffset(te,J))):we(i.POLYGON_OFFSET_FILL)}function lt(N){N?le(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function ht(N){N===void 0&&(N=i.TEXTURE0+X-1),Z!==N&&(i.activeTexture(N),Z=N)}function yt(N,te,J){J===void 0&&(Z===null?J=i.TEXTURE0+X-1:J=Z);let be=Q[J];be===void 0&&(be={type:void 0,texture:void 0},Q[J]=be),(be.type!==N||be.texture!==te)&&(Z!==J&&(i.activeTexture(J),Z=J),i.bindTexture(N,te||ue[N]),be.type=N,be.texture=te)}function z(){let N=Q[Z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ot(){try{i.compressedTexImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function At(){try{i.texSubImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function xe(){try{i.texSubImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function We(){try{i.texStorage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function w(){try{i.texImage2D(...arguments)}catch(N){Je("WebGLState:",N)}}function G(){try{i.texImage3D(...arguments)}catch(N){Je("WebGLState:",N)}}function ce(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function ie(N,te){f[N]!==te&&(i.pixelStorei(N,te),f[N]=te)}function de(N){Y.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function ve(N){K.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function $(N,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let be=J.get(N);be===void 0&&(be=i.getUniformBlockIndex(te,N.name),i.uniformBlockBinding(te,be,be),J.set(N,be))}function j(N,te,J){let me=c.get(te).get(N);l[me]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,J),l[me]=J)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,Q={},u={},l={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,E=null,y=null,M=null,b=null,x=null,T=new Ue(0,0,0),P=0,R=!1,I=null,U=null,O=null,D=null,k=null,Y.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:we,bindFramebuffer:tt,drawBuffers:ze,useProgram:$e,setBlending:ge,setMaterial:pe,setFlipSided:Pe,setCullFace:Se,setLineWidth:Qe,setPolygonOffset:Fe,setScissorTest:lt,activeTexture:ht,bindTexture:yt,unbindTexture:z,compressedTexImage2D:Ot,compressedTexImage3D:rt,texImage2D:w,texImage3D:G,pixelStorei:ie,getParameter:ce,updateUBOMapping:$,uniformBlockBinding:j,texStorage2D:We,texStorage3D:C,texSubImage2D:At,texSubImage3D:xe,compressedTexSubImage2D:Dt,compressedTexSubImage3D:ke,scissor:de,viewport:ve,reset:fe}}function N1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return p?new OffscreenCanvas(C,w):Oo("canvas")}function _(C,w,G){let ce=1,ie=We(C);if((ie.width>G||ie.height>G)&&(ce=G/Math.max(ie.width,ie.height)),ce<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let de=Math.floor(ce*ie.width),ve=Math.floor(ce*ie.height);u===void 0&&(u=m(de,ve));let $=w?m(de,ve):u;return $.width=de,$.height=ve,$.getContext("2d").drawImage(C,0,0,de,ve),Xe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+ve+")."),$}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function E(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,w,G,ce,ie,de=!1){if(C!==null){if(i[C]!==void 0)return i[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve;ce&&(ve=e.get("EXT_texture_norm16"),ve||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8),G===i.UNSIGNED_SHORT&&ve&&($=ve.R16_EXT),G===i.SHORT&&ve&&($=ve.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),w===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8),G===i.UNSIGNED_SHORT&&ve&&($=ve.RG16_EXT),G===i.SHORT&&ve&&($=ve.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&ve&&($=ve.RGB16_EXT),G===i.SHORT&&ve&&($=ve.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),w===i.RGBA){let j=de?zo:xt.getTransfer(ie);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=j===wt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ve&&($=ve.RGBA16_EXT),G===i.SHORT&&ve&&($=ve.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(C,w){let G;return C?w===null||w===xn||w===is?G=i.DEPTH24_STENCIL8:w===rn?G=i.DEPTH32F_STENCIL8:w===$r&&(G=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===xn||w===is?G=i.DEPTH_COMPONENT24:w===rn?G=i.DEPTH_COMPONENT32F:w===$r&&(G=i.DEPTH_COMPONENT16),G}function T(C,w){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Kt&&C.minFilter!==Ii?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function P(C){let w=new WeakRef(C);n.get(C).__ref=w,g.add(w),v.register(C,w,w)}function R(C){let w=n.get(C).__ref;w!==void 0&&(g.delete(w),v.unregister(w))}function I(C){O(C.target)}function U(C){D(C.target)}function O(C){C.removeEventListener("dispose",I),R(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function D(C){C.removeEventListener("dispose",U),R(C),ee(C)}function k(){for(let C of g){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):O(w))}g.clear(),f.clear()}function X(C){let w=n.get(C);if(w.__webglInit===void 0)return;let G=C.source,ce=d.get(G);if(ce){let ie=ce[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&B(C),Object.keys(ce).length===0&&d.delete(G)}n.remove(C)}function B(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let G=C.source,ce=d.get(G);delete ce[w.__cacheKey],o.memory.textures--}function ee(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&O(G),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let de=0;de<w.__webglFramebuffer[ie].length;de++)i.deleteFramebuffer(w.__webglFramebuffer[ie][de]);else i.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)i.deleteFramebuffer(w.__webglFramebuffer[ie]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ce=C.textures;for(let ie=0,de=ce.length;ie<de;ie++){let ve=n.get(ce[ie]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(ce[ie])}n.remove(C)}let H=0;function Z(){H=0}function Q(){return H}function Me(C){H=C}function Ie(){let C=H;return C>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function Y(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function K(C,w){let G=n.get(C);if(C.isVideoTexture&&Dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ce=C.image;if(ce===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(G,C,w);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function re(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){pe(G,C,w);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function ue(C,w){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){pe(G,C,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function le(C,w){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Pe(G,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let we={[en]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Kl]:i.MIRRORED_REPEAT},tt={[Kt]:i.NEAREST,[Yp]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[Ii]:i.LINEAR,[Cc]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},ze={[Kp]:i.NEVER,[nd]:i.ALWAYS,[jp]:i.LESS,[td]:i.LEQUAL,[Qp]:i.EQUAL,[id]:i.GEQUAL,[em]:i.GREATER,[tm]:i.NOTEQUAL};function $e(C,w){if(w.type===rn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ii||w.magFilter===Cc||w.magFilter===Ma||w.magFilter===ts||w.minFilter===Ii||w.minFilter===Cc||w.minFilter===Ma||w.minFilter===ts)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,we[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,we[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,we[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,tt[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,tt[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ze[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Kt||w.minFilter!==Ma&&w.minFilter!==ts||w.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function nt(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),P(w));let ce=w.source,ie=d.get(ce);ie===void 0&&(ie={},d.set(ce,ie));let de=Y(w);if(de!==C.__cacheKey){ie[de]===void 0&&(ie[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[de].usedTimes++;let ve=ie[C.__cacheKey];ve!==void 0&&(ie[C.__cacheKey].usedTimes--,ve.usedTimes===0&&B(w)),C.__cacheKey=de,C.__webglTexture=ie[de].texture}return G}function ne(C,w,G){return Math.floor(Math.floor(C/G)/w)}function ge(C,w,G,ce){let de=C.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,ce,w.data);else{de.sort((N,te)=>N.start-te.start);let ve=0;for(let N=1;N<de.length;N++){let te=de[ve],J=de[N],be=te.start+te.count,me=ne(J.start,w.width,4),ye=ne(te.start,w.width,4);J.start<=be+1&&me===ye&&ne(J.start+J.count-1,w.width,4)===me?te.count=Math.max(te.count,J.start+J.count-te.start):(++ve,de[ve]=J)}de.length=ve+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let N=0,te=de.length;N<te;N++){let J=de[N],be=Math.floor(J.start/4),me=Math.ceil(J.count/4),ye=be%w.width,Ge=Math.floor(be/w.width),ut=me,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,ye,Ge,ut,he,G,ce,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function pe(C,w,G){let ce=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=i.TEXTURE_3D);let ie=nt(C,w),de=w.source;t.bindTexture(ce,C.__webglTexture,i.TEXTURE0+G);let ve=n.get(de);if(de.version!==ve.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let he=xt.getPrimaries(xt.workingColorSpace),Ve=w.colorSpace===ns?null:xt.getPrimaries(w.colorSpace),ct=w.colorSpace===ns||he===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=_(w.image,!1,s.maxTextureSize);j=ke(w,j);let fe=r.convert(w.format,w.colorSpace),N=r.convert(w.type),te=b(w.internalFormat,fe,N,w.normalized,w.colorSpace,w.isVideoTexture);$e(ce,w);let J,be=w.mipmaps,me=w.isVideoTexture!==!0,ye=ve.__version===void 0||ie===!0,Ge=de.dataReady,ut=T(w,j);if(w.isDepthTexture)te=x(w.format===vn,w.type),ye&&(me?t.texStorage2D(i.TEXTURE_2D,1,te,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,te,j.width,j.height,0,fe,N,null));else if(w.isDataTexture)if(be.length>0){me&&ye&&t.texStorage2D(i.TEXTURE_2D,ut,te,be[0].width,be[0].height);for(let he=0,Ve=be.length;he<Ve;he++)J=be[he],me?Ge&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,J.width,J.height,fe,N,J.data):t.texImage2D(i.TEXTURE_2D,he,te,J.width,J.height,0,fe,N,J.data);w.generateMipmaps=!1}else me?(ye&&t.texStorage2D(i.TEXTURE_2D,ut,te,j.width,j.height),Ge&&ge(w,j,fe,N)):t.texImage2D(i.TEXTURE_2D,0,te,j.width,j.height,0,fe,N,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){me&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,te,be[0].width,be[0].height,j.depth);for(let he=0,Ve=be.length;he<Ve;he++)if(J=be[he],w.format!==Yi)if(fe!==null)if(me){if(Ge)if(w.layerUpdates.size>0){let ct=fd(J.width,J.height,w.format,w.type);for(let Ae of w.layerUpdates){let It=J.data.subarray(Ae*ct/J.data.BYTES_PER_ELEMENT,(Ae+1)*ct/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ae,J.width,J.height,1,fe,It)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,j.depth,fe,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,te,J.width,J.height,j.depth,0,J.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,j.depth,fe,N,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,te,J.width,J.height,j.depth,0,fe,N,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{me&&ye&&t.texStorage2D(i.TEXTURE_2D,ut,te,be[0].width,be[0].height);for(let he=0,Ve=be.length;he<Ve;he++)J=be[he],w.format!==Yi?fe!==null?me?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,J.width,J.height,fe,J.data):t.compressedTexImage2D(i.TEXTURE_2D,he,te,J.width,J.height,0,J.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ge&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,J.width,J.height,fe,N,J.data):t.texImage2D(i.TEXTURE_2D,he,te,J.width,J.height,0,fe,N,J.data)}else if(w.isDataArrayTexture)if(me){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,te,j.width,j.height,j.depth),Ge)if(w.layerUpdates.size>0){let he=fd(j.width,j.height,w.format,w.type);for(let Ve of w.layerUpdates){let ct=j.data.subarray(Ve*he/j.data.BYTES_PER_ELEMENT,(Ve+1)*he/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ve,j.width,j.height,1,fe,N,ct)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,N,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,j.width,j.height,j.depth,0,fe,N,j.data);else if(w.isData3DTexture)me?(ye&&t.texStorage3D(i.TEXTURE_3D,ut,te,j.width,j.height,j.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,N,j.data)):t.texImage3D(i.TEXTURE_3D,0,te,j.width,j.height,j.depth,0,fe,N,j.data);else if(w.isFramebufferTexture){if(ye)if(me)t.texStorage2D(i.TEXTURE_2D,ut,te,j.width,j.height);else{let he=j.width,Ve=j.height;for(let ct=0;ct<ut;ct++)t.texImage2D(i.TEXTURE_2D,ct,te,he,Ve,0,fe,N,null),he>>=1,Ve>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let he=i.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),j.parentNode!==he){he.appendChild(j),f.add(w),he.onpaint=Ve=>{let ct=Ve.changedElements;for(let Ae of f)ct.includes(Ae.image)&&(Ae.needsUpdate=!0)},he.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let ct=i.RGBA,Ae=i.RGBA,It=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,Ae,It,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(me&&ye){let he=We(be[0]);t.texStorage2D(i.TEXTURE_2D,ut,te,he.width,he.height)}for(let he=0,Ve=be.length;he<Ve;he++)J=be[he],me?Ge&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,fe,N,J):t.texImage2D(i.TEXTURE_2D,he,te,fe,N,J);w.generateMipmaps=!1}else if(me){if(ye){let he=We(j);t.texStorage2D(i.TEXTURE_2D,ut,te,he.width,he.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,N,j)}else t.texImage2D(i.TEXTURE_2D,0,te,fe,N,j);E(w)&&w.mipmapsAutoUpdate===!0&&y(ce),ve.__version=de.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Pe(C,w,G){if(w.image.length!==6)return;let ce=nt(C,w),ie=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let de=n.get(ie);if(ie.version!==de.__version||ce===!0){t.activeTexture(i.TEXTURE0+G);let ve=xt.getPrimaries(xt.workingColorSpace),$=w.colorSpace===ns?null:xt.getPrimaries(w.colorSpace),j=w.colorSpace===ns||ve===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let fe=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,te=[];for(let Ae=0;Ae<6;Ae++)!fe&&!N?te[Ae]=_(w.image[Ae],!0,s.maxCubemapSize):te[Ae]=N?w.image[Ae].image:w.image[Ae],te[Ae]=ke(w,te[Ae]);let J=te[0],be=r.convert(w.format,w.colorSpace),me=r.convert(w.type),ye=b(w.internalFormat,be,me,w.normalized,w.colorSpace),Ge=w.isVideoTexture!==!0,ut=de.__version===void 0||ce===!0,he=ie.dataReady,Ve=T(w,J);$e(i.TEXTURE_CUBE_MAP,w);let ct;if(w.isDepthTexture){if(ye=x(w.format===vn,w.type),ut)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,J.width,J.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,J.width,J.height,0,be,me,null)}else if(fe){Ge&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,ye,J.width,J.height);for(let Ae=0;Ae<6;Ae++){ct=te[Ae].mipmaps;for(let It=0;It<ct.length;It++){let ui=ct[It];w.format!==Yi?be!==null?Ge?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,It,0,0,ui.width,ui.height,be,ui.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,It,ye,ui.width,ui.height,0,ui.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,It,0,0,ui.width,ui.height,be,me,ui.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,It,ye,ui.width,ui.height,0,be,me,ui.data)}}}else{if(ct=w.mipmaps,Ge&&ut){ct.length>0&&Ve++;let Ae=We(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,ye,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(N){Ge?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,te[Ae].width,te[Ae].height,be,me,te[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,te[Ae].width,te[Ae].height,0,be,me,te[Ae].data);for(let It=0;It<ct.length;It++){let ds=ct[It].image[Ae].image;Ge?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,It+1,0,0,ds.width,ds.height,be,me,ds.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,It+1,ye,ds.width,ds.height,0,be,me,ds.data)}}else{Ge?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,be,me,te[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,be,me,te[Ae]);for(let It=0;It<ct.length;It++){let ui=ct[It];Ge?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,It+1,0,0,be,me,ui.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,It+1,ye,be,me,ui.image[Ae])}}}E(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),de.__version=ie.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Se(C,w,G,ce,ie,de){let ve=r.convert(G.format,G.colorSpace),$=r.convert(G.type),j=b(G.internalFormat,ve,$,G.normalized,G.colorSpace),fe=n.get(w),N=n.get(G);if(N.__renderTarget=w,!fe.__hasExternalTextures){let te=Math.max(1,w.width>>de),J=Math.max(1,w.height>>de);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,j,te,J,w.depth,0,ve,$,null):t.texImage2D(ie,de,j,te,J,0,ve,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),xe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ie,N.__webglTexture,0,At(w)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ie,N.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(C,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let ce=w.depthTexture,ie=ce&&ce.isDepthTexture?ce.type:null,de=x(w.stencilBuffer,ie),ve=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(w),de,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(w),de,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,de,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,C)}else{let ce=w.textures;for(let ie=0;ie<ce.length;ie++){let de=ce[ie],ve=r.convert(de.format,de.colorSpace),$=r.convert(de.type),j=b(de.internalFormat,ve,$,de.normalized,de.colorSpace);xe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(w),j,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(C,w,G){let ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(w.depthTexture);ie.__renderTarget=w;let de=ce?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||de.width!==w.width||de.height!==w.height)&&(de.width=w.width,de.height=w.height,w.depthTexture.needsUpdate=!0),ce?le(w.depthTexture,0):K(w.depthTexture,0);let ve=ie.__webglTexture,$=At(w),j=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,fe=w.depthTexture.format===vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Kn)xe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,j,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,fe,j,ve,0);else if(w.depthTexture.format===vn)xe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,j,ve,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,fe,j,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(C){let w=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ce=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",ie)};ce.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=ce}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ce=0;ce<6;ce++)Fe(w.__webglFramebuffer[ce],C,ce);else C.texture.mipmaps.length>0?Fe(w.__webglFramebuffer[0],C,0):Fe(w.__webglFramebuffer,C,0);else if(G){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=i.createRenderbuffer(),Qe(w.__webglDepthbuffer[ce],C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,de)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Qe(w.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(C,w,G){let ce=n.get(C);w!==void 0&&Se(ce.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&lt(C)}function yt(C){let w=C.texture,G=n.get(C),ce=n.get(w);C.addEventListener("dispose",U),P(C);let ie=C.textures,de=C.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=w.version,o.memory.textures++),de){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[$][j]=i.createFramebuffer()}else G.__webglFramebuffer[$]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)G.__webglFramebuffer[$]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ve)for(let $=0,j=ie.length;$<j;$++){let fe=n.get(ie[$]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&xe(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<ie.length;$++){let j=ie[$];G.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let fe=r.convert(j.format,j.colorSpace),N=r.convert(j.type),te=b(j.internalFormat,fe,N,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),J=At(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,te,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,G.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),$e(i.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Se(G.__webglFramebuffer[$][j],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else Se(G.__webglFramebuffer[$],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let $=0,j=ie.length;$<j;$++){let fe=ie[$],N=n.get(fe),te=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,N.__webglTexture),$e(te,fe),Se(G.__webglFramebuffer,C,fe,i.COLOR_ATTACHMENT0+$,te,0),E(fe)&&y(te)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ce.__webglTexture),$e($,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Se(G.__webglFramebuffer[j],C,w,i.COLOR_ATTACHMENT0,$,j);else Se(G.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,$,0);E(w)?y($):w.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&lt(C)}function z(C){let w=C.textures;for(let G=0,ce=w.length;G<ce;G++){let ie=w[G];if(E(ie)&&ie.mipmapsAutoUpdate===!0){let de=M(C),ve=n.get(ie).__webglTexture;t.bindTexture(de,ve),y(de),t.unbindTexture()}}}let Ot=[];function rt(C){if(C.samples>0){if(xe(C)===!1){let w=C.textures,G=C.width,ce=C.height,ie=i.COLOR_BUFFER_BIT,de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(C),$=w.length>1;if($)for(let fe=0;fe<w.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let fe=0;fe<w.length;fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);let N=n.get(w[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,G,ce,0,0,G,ce,ie,i.NEAREST),l===!0&&(Ot.length=0,Ot.push(i.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ot.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let fe=0;fe<w.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);let N=n.get(w[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function At(C){return Math.min(s.maxSamples,C.samples)}function xe(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Dt(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function ke(C,w){let G=C.colorSpace,ce=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Fo&&G!==ns&&(xt.getTransfer(G)===wt?(ce!==Yi||ie!==Ai)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",G)),w}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=Z,this.getTextureUnits=Q,this.setTextureUnits=Me,this.setTexture2D=K,this.setTexture2DArray=re,this.setTexture3D=ue,this.setTextureCube=le,this.rebindTextures=ht,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=xe,this.dispose=k}function U1(i,e){function t(n,s=ns){let r,o=xt.getTransfer(s);if(n===Ai)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$u)return i.BYTE;if(n===Ju)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===Zt)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===ed)return i.RGB;if(n===Yi)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===vn)return i.DEPTH_STENCIL;if(n===Dc)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===Rs)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Fc)return i.RGBA_INTEGER;if(n===Sa||n===ba||n===Ea||n===Ta)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zc||n===Oc||n===Bc||n===kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===wa||n===qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Gc)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wc)return r.COMPRESSED_R11_EAC;if(n===Xc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yc||n===Zc||n===$c||n===Jc||n===Kc||n===jc||n===Qc||n===eh||n===th||n===ih||n===nh||n===sh||n===rh||n===oh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===th)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oh)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ah||n===lh||n===ch)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ah)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hh||n===uh||n===Aa||n===dh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var F1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:F1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rd=class extends Pn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,v=typeof XRWebGLBinding<"u",p=new Ad,m={},_=t.getContextAttributes(),E=null,y=null,M=[],b=[],x=new se,T=null,P=null,R=new _i;R.viewport=new kt;let I=new _i;I.viewport=new kt;let U=[R,I],O=new Ec,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=M[Y];return K===void 0&&(K=new zr,M[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=M[Y];return K===void 0&&(K=new zr,M[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=M[Y];return K===void 0&&(K=new zr,M[Y]=K),K.getHandSpace()};function X(Y){let K=b.indexOf(Y.inputSource);if(K===-1)return;let re=M[K];re!==void 0&&(re.update(Y.inputSource,Y.frame,c||o),re.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ee);for(let Y=0;Y<M.length;Y++){let K=b[Y];K!==null&&(b[Y]=null,M[Y].disconnect(K))}D=null,k=null,p.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(E),d=null,u=null,f=null,s=null,y=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ue=null,le=null;_.depth&&(le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=_.stencil?vn:Kn,ue=_.stencil?is:xn);let we={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(we),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Ht(u.textureWidth,u.textureHeight,{format:Yi,type:Ai,depthTexture:new gn(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ht(d.framebufferWidth,d.framebufferHeight,{format:Yi,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(Y){for(let K=0;K<Y.removed.length;K++){let re=Y.removed[K],ue=b.indexOf(re);ue>=0&&(b[ue]=null,M[ue].disconnect(re))}for(let K=0;K<Y.added.length;K++){let re=Y.added[K],ue=b.indexOf(re);if(ue===-1){for(let we=0;we<M.length;we++)if(we>=b.length){b.push(re),ue=we;break}else if(b[we]===null){b[we]=re,ue=we;break}if(ue===-1)break}let le=M[ue];le&&le.connect(re)}}function H(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,re=Y.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(re=p.depthFar)),O.near=I.near=R.near=K,O.far=I.far=R.far=re,(D!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,k=O.far),O.layers.mask=Y.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let ue=Y.parent,le=O.cameras;H(O,ue);for(let we=0;we<le.length;we++)H(le[we],ue);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),Z(Y,O,ue)};function Z(Y,K,re){re===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(re.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ws*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(Y){return m[Y]};let Q=null;function Me(Y,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let re=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ue=!1;re.length!==O.cameras.length&&(O.cameras.length=0,ue=!0);for(let ze=0;ze<re.length;ze++){let $e=re[ze],nt=null;if(d!==null)nt=d.getViewport($e);else{let ge=f.getViewSubImage(u,$e);nt=ge.viewport,ze===0&&(e.setRenderTargetTextures(y,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(y))}let ne=U[ze];ne===void 0&&(ne=new _i,ne.layers.enable(ze),ne.viewport=new kt,U[ze]=ne),ne.matrix.fromArray($e.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray($e.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(nt.x,nt.y,nt.width,nt.height),ze===0&&(O.matrix.copy(ne.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ue===!0&&O.cameras.push(ne)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let ze=f.getDepthInformation(re[0]);ze&&ze.isValid&&ze.texture&&p.init(ze,s.renderState)}if(le&&le.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let ze=0;ze<re.length;ze++){let $e=re[ze].camera;if($e){let nt=m[$e];nt||(nt=new Yo,m[$e]=nt);let ne=f.getCameraImage($e);nt.sourceTexture=ne}}}}for(let re=0;re<M.length;re++){let ue=b[re],le=M[re];ue!==null&&le!==void 0&&le.update(ue,K,c||o)}Q&&Q(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Ie=new zm;Ie.setAnimationLoop(Me),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}},O1=new Ke,Ym=new je;Ym.set(-1,0,0,0,1,0,0,0,1);function B1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,hd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,E,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===yi&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===yi&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),E=_.envMap,y=_.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(O1.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ym),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yi&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k1(i,e,t,n){let s={},r={};function o(_,E){let y=E.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,E){let y=s[_.id];y===void 0&&(g(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",p));let M=E.program;n.updateUBOMapping(_,M);let b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let E=i.createBuffer(),y=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(_){let E=s[_.id],y=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,x=y.length;b<x;b++){let T=y[b];if(Array.isArray(T))for(let P=0,R=T.length;P<R;P++)h(T[P],b,P,M);else h(T,b,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,E,y,M){if(u(_,E,y,M)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let P=0;P<x.length;P++){let R=x[P],I=v(R,!0);f(R,_.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function f(_,E,y){typeof _=="number"||typeof _=="boolean"?E[y]=_:_.isMatrix3?(E[y]=_.elements[0],E[y+1]=_.elements[1],E[y+2]=_.elements[2],E[y+3]=0,E[y+4]=_.elements[3],E[y+5]=_.elements[4],E[y+6]=_.elements[5],E[y+7]=0,E[y+8]=_.elements[6],E[y+9]=_.elements[7],E[y+10]=_.elements[8],E[y+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-y),y):_.toArray(E,y)}function u(_,E,y,M){let b=_.value,x=E+"_"+y;if(Array.isArray(b)){M[x]===void 0&&(M[x]=[]);let T=M[x],P=!1;for(let R=0;R<b.length;R++)d(b[R],T,R)===!0&&(P=!0);return P}return d(b,M,x)}function d(_,E,y){if(E[y]===void 0)return typeof _=="number"||typeof _=="boolean"?E[y]=_:ArrayBuffer.isView(_)?E[y]=_.slice():E[y]=_.clone(),!0;{let M=E[y];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return E[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function g(_){let E=_.uniforms,y=0,M=16;for(let x=0,T=E.length;x<T;x++){let P=Array.isArray(E[x])?E[x]:[E[x]];for(let R=0,I=P.length;R<I;R++){let U=P[R],O=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(E[x])||Array.isArray(U.value),k=y;for(let B=0,ee=O.length;B<ee;B++){let H=O[B],Z=v(H,D),Q=y%M,Me=Q%Z.boundary,Ie=Q+Me;y+=Me,Ie!==0&&M-Ie<Z.storage&&(y+=M-Ie),B===0&&(k=y),y+=Z.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((y-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let b=y%M;return b>0&&(y+=M-b),_.__size=y,_.__cache={},this}function v(_,E){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let E=_.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var H1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function G1(){return Fn===null&&(Fn=new jn(H1,16,16,Rs,Zt),Fn.name="DFG_LUT",Fn.minFilter=Ii,Fn.magFilter=Ii,Fn.wrapS=Rn,Fn.wrapT=Rn,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var mh=class{constructor(e={}){let{canvas:t=nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ai}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=d,p=new Set([Fc,Uc,Nc]),m=new Set([Ai,xn,$r,is,Ic,Lc]),_=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,b=null,x=[],T=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null,O=null,D=null,k=null;this._outputColorSpace=vi;let X=0,B=0,ee=null,H=-1,Z=null,Q=new kt,Me=new kt,Ie=null,Y=new Ue(0),K=0,re=t.width,ue=t.height,le=1,we=null,tt=null,ze=new kt(0,0,re,ue),$e=new kt(0,0,re,ue),nt=!1,ne=new ys,ge=new ic,pe=!1,Pe=!1,Se=new Ke,Qe=new L,Fe=new kt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function yt(){return ee===null?le:1}let z=n;function Ot(A,F){return t.getContext(A,F)}let rt,At,xe,Dt,ke,We,C,w,G,ce,ie,de,ve,$,j,fe,N,te,J,be,me,ye,Ge;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),z===null){let F="webgl2";if(z=Ot(F,A),z===null)throw Ot(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(A){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Je("WebGLRenderer: "+A.message),A}function ut(){rt=new Qy(z),rt.init(),me=new U1(z,rt),At=new Gy(z,rt,e,me),xe=new D1(z,rt),At.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),O=z.createFramebuffer(),D=z.createFramebuffer(),k=z.createFramebuffer(),Dt=new iM(z),ke=new _1,We=new N1(z,rt,xe,ke,At,me,Dt),C=new jy(R),w=new sv(z),ye=new ky(z,w),G=new eM(z,w,Dt,ye),ce=new sM(z,G,w,ye,Dt),te=new nM(z,At,We),j=new Vy(ke),ie=new v1(R,C,rt,At,ye,j),de=new B1(R,ke),ve=new M1,$=new A1(rt),N=new By(R,C,xe,ce,g,l),fe=new L1(R,ce,At),Ge=new k1(z,Dt,At,xe),J=new Hy(z,rt,Dt),be=new tM(z,rt,Dt),Dt.programs=ie.programs,R.capabilities=At,R.extensions=rt,R.properties=ke,R.renderLists=ve,R.shadowMap=fe,R.state=xe,R.info=Dt}v!==Ai&&(P=new oM(v,t.width,t.height,a,s,r));let he=new Rd(R,z);this.xr=he,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(A){A!==void 0&&(le=A,this.setSize(re,ue,!1))},this.getSize=function(A){return A.set(re,ue)},this.setSize=function(A,F,q=!0){if(he.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}re=A,ue=F,t.width=Math.floor(A*le),t.height=Math.floor(F*le),q===!0&&(t.style.width=A+"px",t.style.height=F+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(re*le,ue*le).floor()},this.setDrawingBufferSize=function(A,F,q){re=A,ue=F,le=q,t.width=Math.floor(A*q),t.height=Math.floor(F*q),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(v===Ai){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(ze)},this.setViewport=function(A,F,q,V){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,F,q,V),xe.viewport(Q.copy(ze).multiplyScalar(yt()).round())},this.getScissor=function(A){return A.copy($e)},this.setScissor=function(A,F,q,V){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,F,q,V),xe.scissor(Me.copy($e).multiplyScalar(yt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(A){xe.setScissorTest(nt=A)},this.setOpaqueSort=function(A){we=A},this.setTransparentSort=function(A){tt=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,q=!0){let V=0;if(A){let W=!1;if(ee!==null){let Te=ee.texture.format;W=p.has(Te)}if(W){let Te=ee.texture.type,Le=m.has(Te),Ee=N.getClearColor(),Ce=N.getClearAlpha(),Oe=Ee.r,it=Ee.g,Mt=Ee.b;Le?(_[0]=Oe,_[1]=it,_[2]=Mt,_[3]=Ce,z.clearBufferuiv(z.COLOR,0,_)):(E[0]=Oe,E[1]=it,E[2]=Mt,E[3]=Ce,z.clearBufferiv(z.COLOR,0,E))}else V|=z.COLOR_BUFFER_BIT}F&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),N.dispose(),ve.dispose(),$.dispose(),We.dispose(),ke.dispose(),C.dispose(),ce.dispose(),G.dispose(),ye.dispose(),Ge.dispose(),ie.dispose(),he.dispose(),he.removeEventListener("sessionstart",Lf),he.removeEventListener("sessionend",Df),Fs.stop()};function Ve(A){A.preventDefault(),rd("WebGLRenderer: Context Lost."),I=!0}function ct(){rd("WebGLRenderer: Context Restored."),I=!1;let A=Dt.autoReset,F=fe.enabled,q=fe.autoUpdate,V=fe.needsUpdate,W=fe.type;ut(),Dt.autoReset=A,fe.enabled=F,fe.autoUpdate=q,fe.needsUpdate=V,fe.type=W}function Ae(A){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function It(A){let F=A.target;F.removeEventListener("dispose",It),ui(F)}function ui(A){ds(A),ke.remove(A)}function ds(A){let F=ke.get(A).programs;F!==void 0&&(F.forEach(function(q){ie.releaseProgram(q)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,q,V,W,Te){F===null&&(F=lt);let Le=W.isMesh&&W.matrixWorld.determinantAffine()<0,Ee=Tg(A,F,q,V,W);xe.setMaterial(V,Le);let Ce=q.index,Oe=1;if(V.wireframe===!0){if(Ce=G.getWireframeAttribute(q),Ce===void 0)return;Oe=2}let it=q.drawRange,Mt=q.attributes.position,De=it.start*Oe,St=(it.start+it.count)*Oe;Te!==null&&(De=Math.max(De,Te.start*Oe),St=Math.min(St,(Te.start+Te.count)*Oe)),Ce!==null?(De=Math.max(De,0),St=Math.min(St,Ce.count)):Mt!=null&&(De=Math.max(De,0),St=Math.min(St,Mt.count));let jt=St-De;if(jt<0||jt===1/0)return;ye.setup(W,V,Ee,q,Ce);let Ft,Ut=J;if(Ce!==null&&(Ft=w.get(Ce),Ut=be,Ut.setIndex(Ft)),W.isMesh)V.wireframe===!0?(xe.setLineWidth(V.wireframeLinewidth*yt()),Ut.setMode(z.LINES)):Ut.setMode(z.TRIANGLES);else if(W.isLine){let Si=V.linewidth;Si===void 0&&(Si=1),xe.setLineWidth(Si*yt()),W.isLineSegments?Ut.setMode(z.LINES):W.isLineLoop?Ut.setMode(z.LINE_LOOP):Ut.setMode(z.LINE_STRIP)}else W.isPoints?Ut.setMode(z.POINTS):W.isSprite&&Ut.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Si=W._multiDrawStarts,Ne=W._multiDrawCounts,Pi=W._multiDrawCount,Rt=Ce?w.get(Ce).bytesPerElement:1,zs=ke.get(V).currentProgram.getUniforms();for(let bi=0;bi<Pi;bi++)zs.setValue(z,"_gl_DrawID",bi),Ut.render(Si[bi]/Rt,Ne[bi])}else if(W.isInstancedMesh)Ut.renderInstances(De,jt,W.count);else if(q.isInstancedBufferGeometry){let Si=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ne=Math.min(q.instanceCount,Si);Ut.renderInstances(De,jt,Ne)}else Ut.render(De,jt)};function If(A,F,q,V){U!==null&&A.isNodeMaterial&&U.setObject(V,A),pe===!0&&j.setState(A,q,!1),A.transparent===!0&&A.side===pi&&A.forceSinglePass===!1?(A.side=yi,A.needsUpdate=!0,So(A,F,V),A.side=ws,A.needsUpdate=!0,So(A,F,V),A.side=pi):So(A,F,V)}this.compile=function(A,F,q=null){q===null&&(q=A),U!==null&&U.renderStart(A,F,q),b=$.get(q),b.init(F),T.push(b),q.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),A!==q&&A.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Pe=this.localClippingEnabled,pe=j.init(this.clippingPlanes,Pe),pe===!0&&j.setGlobalState(this.clippingPlanes,F),U!==null&&fe.render(b.state.shadowsArray,q,F);let V=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Te=W.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let Ee=Te[Le];If(Ee,q,F,W),V.add(Ee)}else If(Te,q,F,W),V.add(Te)}),b=T.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(A,F,q=null){let V=this.compile(A,F,q);return new Promise(W=>{function Te(){if(V.forEach(function(Le){let Ce=ke.get(Le).currentProgram;(Ce===void 0||Ce.isReady())&&V.delete(Le)}),V.size===0){W(A);return}setTimeout(Te,10)}rt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let tu=null;function bg(A){tu&&tu(A)}function Lf(){Fs.stop()}function Df(){Fs.start()}let Fs=new zm;Fs.setAnimationLoop(bg),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(A){tu=A,he.setAnimationLoop(A),A===null?Fs.stop():Fs.start()},he.addEventListener("sessionstart",Lf),he.addEventListener("sessionend",Df),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(A,F);let q=he.enabled===!0&&he.isPresenting===!0,V=P!==null&&(ee===null||q)&&P.begin(R,ee);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,ee),b=$.get(A,T.length),b.init(F),b.state.textureUnits=We.getTextureUnits(),T.push(b),Se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ge.setFromArrayCamera(F):ne.setFromProjectionMatrix(Se,Qi,F.reversedDepth),Pe=this.localClippingEnabled,pe=j.init(this.clippingPlanes,Pe),M=ve.get(A,x.length),M.init(),x.push(M),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&iu(Le,F,-1/0,R.sortObjects)}iu(A,F,0,R.sortObjects),M.finish(),U!==null&&U.updateLights(b.state.lightsArray),R.sortObjects===!0&&M.sort(we,tt),ht=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ht&&N.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),pe===!0&&j.beginShadows();let W=b.state.shadowsArray;if(fe.render(W,A,F),pe===!0&&j.endShadows(),(V&&P.hasRenderPass())===!1){let Le=M.opaque,Ee=M.transmissive;if(b.setupLights(),F.isArrayCamera){let Ce=F.cameras;if(Ee.length>0)for(let Oe=0,it=Ce.length;Oe<it;Oe++){let Mt=Ce[Oe];Uf(Le,Ee,A,Mt)}ht&&N.render(A);for(let Oe=0,it=Ce.length;Oe<it;Oe++){let Mt=Ce[Oe];Nf(M,A,Mt,Mt.viewport)}}else Ee.length>0&&Uf(Le,Ee,A,F),ht&&N.render(A),Nf(M,A,F)}ee!==null&&B===0&&(We.updateMultisampleRenderTarget(ee),We.updateRenderTargetMipmap(ee)),V&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),ye.resetDefaultState(),H=-1,Z=null,T.pop(),T.length>0?(b=T[T.length-1],We.setTextureUnits(b.state.textureUnits),pe===!0&&j.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,U!==null&&U.renderEnd()};function iu(A,F,q,V){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Le=F.isArrayCamera?ge:ne;if(!A.frustumCulled||A.intersectsFrustum(Le)){V&&Fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Se);let Ee=ce.update(A),Ce=A.material;Ce.visible&&M.push(A,Ee,Ce,q,Fe.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Le=F.isArrayCamera?ge:ne;if(!A.frustumCulled||A.intersectsFrustum(Le)){let Ee=ce.update(A),Ce=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Fe.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Fe.copy(Ee.boundingSphere.center)),Fe.applyMatrix4(A.matrixWorld).applyMatrix4(Se)),Array.isArray(Ce)){let Oe=Ee.groups;for(let it=0,Mt=Oe.length;it<Mt;it++){let De=Oe[it],St=Ce[De.materialIndex];St&&St.visible&&M.push(A,Ee,St,q,Fe.z,De,F)}}else Ce.visible&&M.push(A,Ee,Ce,q,Fe.z,null,F)}}}let Te=A.children;for(let Le=0,Ee=Te.length;Le<Ee;Le++)iu(Te[Le],F,q,V)}function Nf(A,F,q,V){let{opaque:W,transmissive:Te,transparent:Le}=A;b.setupLightsView(q),pe===!0&&j.setGlobalState(R.clippingPlanes,q),V&&xe.viewport(Q.copy(V)),W.length>0&&fl(W,F,q),Te.length>0&&fl(Te,F,q),Le.length>0&&fl(Le,F,q),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Uf(A,F,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let De=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Ht(1,1,{generateMipmaps:!0,type:De?Zt:Ai,minFilter:ts,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Te=b.state.transmissionRenderTarget[V.id],Le=V.viewport||Q;Te.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let Ee=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(Y),K=R.getClearAlpha(),K<1&&R.setClearColor(16777215,.5),R.clear(),ht&&N.render(q);let it=R.toneMapping;R.toneMapping=Un;let Mt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),pe===!0&&j.setGlobalState(R.clippingPlanes,V),fl(A,q,V),We.updateMultisampleRenderTarget(Te),We.updateRenderTargetMipmap(Te),rt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let St=0,jt=F.length;St<jt;St++){let Ft=F[St],{object:Ut,geometry:Si,material:Ne,group:Pi}=Ft;if(Ne.side===pi&&Ut.layers.test(V.layers)){let Rt=Ne.side;Ne.side=yi,Ne.needsUpdate=!0,Ff(Ut,q,V,Si,Ne,Pi),Ne.side=Rt,Ne.needsUpdate=!0,De=!0}}De===!0&&(We.updateMultisampleRenderTarget(Te),We.updateRenderTargetMipmap(Te))}R.setRenderTarget(Ee,Ce,Oe),R.setClearColor(Y,K),Mt!==void 0&&(V.viewport=Mt),R.toneMapping=it}function fl(A,F,q){let V=F.isScene===!0?F.overrideMaterial:null;for(let W=0,Te=A.length;W<Te;W++){let Le=A[W],{object:Ee,geometry:Ce,group:Oe}=Le,it=Le.material;it.allowOverride===!0&&V!==null&&(it=V),Ee.layers.test(q.layers)&&Ff(Ee,F,q,Ce,it,Oe)}}function Ff(A,F,q,V,W,Te){U!==null&&W.isNodeMaterial&&U.setObject(A,W),A.onBeforeRender(R,F,q,V,W,Te),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,F,q,V,A,Te),W.transparent===!0&&W.side===pi&&W.forceSinglePass===!1?(W.side=yi,W.needsUpdate=!0,R.renderBufferDirect(q,F,V,W,A,Te),W.side=ws,W.needsUpdate=!0,R.renderBufferDirect(q,F,V,W,A,Te),W.side=pi):R.renderBufferDirect(q,F,V,W,A,Te),A.onAfterRender(R,F,q,V,W,Te)}function zf(A){let F=0;for(let q of A)q.texture!==null&&F++;return F}function So(A,F,q){F.isScene!==!0&&(F=lt);let V=ke.get(A),W=b.state.lights,Te=b.state.shadowsArray,Le=W.state.version,Ee=ie.getParameters(A,W.state,Te,F,q,b.state.lightProbeGridArray),Ce=ie.getProgramCacheKey(Ee),Oe=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=C.get(A.envMap||V.environment,it),V.envMapRotation=V.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Oe===void 0&&(A.addEventListener("dispose",It),Oe=new Map,V.programs=Oe,V.programVariants=new Map);let Mt=Oe.get(Ce);if(Mt!==void 0){if(V.currentProgram===Mt&&V.lightsStateVersion===Le)return Bf(A,Ee),Mt}else Ee.uniforms=ie.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,q,Ee),A.onBeforeCompile(Ee,R),Mt=ie.acquireProgram(Ee,Ce),Oe.set(Ce,Mt),V.uniforms=Ee.uniforms;let De=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=j.uniform),Bf(A,Ee),V.needsLights=Ag(A),V.lightsStateVersion=Le,V.needsLights&&(De.ambientLightColor.value=W.state.ambient,De.lightProbe.value=W.state.probe,De.sunLights.value=W.state.sun,De.sunLightShadows.value=W.state.sunShadow,De.directionalLights.value=W.state.directional,De.directionalLightShadows.value=W.state.directionalShadow,De.spotLights.value=W.state.spot,De.spotLightShadows.value=W.state.spotShadow,De.rectAreaLights.value=W.state.rectArea,De.ltc_1.value=W.state.rectAreaLTC1,De.ltc_2.value=W.state.rectAreaLTC2,De.pointLights.value=W.state.point,De.pointLightShadows.value=W.state.pointShadow,De.hemisphereLights.value=W.state.hemi,De.sunShadowMatrix.value=W.state.sunShadowMatrix,De.sunShadowCascade.value=W.state.sunShadowCascade,De.directionalShadowMatrix.value=W.state.directionalShadowMatrix,De.spotLightMatrix.value=W.state.spotLightMatrix,De.spotLightMap.value=W.state.spotLightMap,De.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=zf(b.state.lightProbeGridArray),V.currentProgram=Mt,V.uniformsList=null,Mt}function Eg(A,F,q,V,W){let Te=ke.get(A),Le=Te.currentProgram.id+","+V+","+W,Ee=Te.programVariants.get(Le);return Ee===void 0?(Ee=So(A,F,q),Te.programVariants.set(Le,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=V,Te.toneMapping=W),Ee}function Of(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Kr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Bf(A,F){let q=ke.get(A);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Tg(A,F,q,V,W){F.isScene!==!0&&(F=lt),We.resetTextureUnits();let Te=F.fog,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Ee=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:xt.workingColorSpace,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Oe=C.get(V.envMap||Le,Ce),it=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Mt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),De=!!q.morphAttributes.position,St=!!q.morphAttributes.normal,jt=!!q.morphAttributes.color,Ft=Un;V.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ft=R.toneMapping);let Ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Si=Ut!==void 0?Ut.length:0,Ne=ke.get(V),Pi=b.state.lights;if(pe===!0&&(Pe===!0||A!==Z)){let Vt=A===Z&&V.id===H;j.setState(V,A,Vt)}let Rt=!1,zs=!1;V.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Pi.state.version||W.isBatchedMesh&&Ne.batching===!1||!W.isBatchedMesh&&Ne.batching===!0||W.isBatchedMesh&&Ne.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ne.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ne.instancing===!1||!W.isInstancedMesh&&Ne.instancing===!0||W.isSkinnedMesh&&Ne.skinning===!1||!W.isSkinnedMesh&&Ne.skinning===!0||W.isInstancedMesh&&Ne.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ne.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ne.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ne.instancingMorph===!1&&W.morphTexture!==null||Ne.envMap!==Oe||V.fog===!0&&Ne.fog!==Te||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==j.numPlanes||Ne.numIntersection!==j.numIntersection)||Ne.vertexAlphas!==it||Ne.vertexTangents!==Mt||Ne.morphTargets!==De||Ne.morphNormals!==St||Ne.morphColors!==jt||Ne.morphTargetsCount!==Si||Ne.numLightProbeGrids!==zf(b.state.lightProbeGridArray)?Rt=!0:(Ne.outputColorSpace!==Ee||Ne.toneMapping!==Ft)&&(zs=!0):(Rt=!0,Ne.__version=V.version);let bi=Ne.currentProgram;(Rt===!0||zs===!0)&&(bi=zs===!0?Eg(V,F,W,Ee,Ft):So(V,F,W),U&&V.isNodeMaterial&&U.onUpdateProgram(V,bi,Ne));let pl=!1,fs=!1,Os=!1,Tt=bi.getUniforms(),xi=Ne.uniforms;if(xe.useProgram(bi.program)&&(pl=!0,fs=!0,Os=!0),V.id!==H&&(H=V.id,fs=!0),pl||Z!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Tt.setValue(z,"projectionMatrix",A.projectionMatrix),Tt.setValue(z,"viewMatrix",A.matrixWorldInverse);let di=Tt.map.cameraPosition;di!==void 0&&di.setValue(z,Qe.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&Tt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Tt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,fs=!0,Os=!0)}if(Ne.needsLights&&(Pi.state.sunShadowMap.length>0&&Tt.setValue(z,"sunShadowMap",Pi.state.sunShadowMap,We),Pi.state.directionalShadowMap.length>0&&Tt.setValue(z,"directionalShadowMap",Pi.state.directionalShadowMap,We),Pi.state.spotShadowMap.length>0&&Tt.setValue(z,"spotShadowMap",Pi.state.spotShadowMap,We),Pi.state.pointShadowMap.length>0&&Tt.setValue(z,"pointShadowMap",Pi.state.pointShadowMap,We)),W.isSkinnedMesh){Tt.setOptional(z,W,"bindMatrix"),Tt.setOptional(z,W,"bindMatrixInverse");let Vt=W.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Tt.setValue(z,"boneTexture",Vt.boneTexture,We))}W.isBatchedMesh&&(Tt.setOptional(z,W,"batchingTexture"),Tt.setValue(z,"batchingTexture",W._matricesTexture,We),Tt.setOptional(z,W,"batchingIdTexture"),Tt.setValue(z,"batchingIdTexture",W._indirectTexture,We),Tt.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&Tt.setValue(z,"batchingColorTexture",W._colorsTexture,We));let hn=q.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&te.update(W,q,bi),(fs||Ne.receiveShadow!==W.receiveShadow)&&(Ne.receiveShadow=W.receiveShadow,Tt.setValue(z,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(xi.envMapIntensity.value=F.environmentIntensity),xi.dfgLUT!==void 0&&(xi.dfgLUT.value=G1()),fs){if(Tt.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&wg(xi,Os),Te&&V.fog===!0&&de.refreshFogUniforms(xi,Te),de.refreshMaterialUniforms(xi,V,le,ue,b.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Vt=y,di=0;for(let Wn of b.state.lightProbeGridArray)Wn.texture!==null&&(Vt.textures[di]=Wn.texture,Vt.min[di]=Wn.boundingBox.min,Vt.max[di]=Wn.boundingBox.max,Vt.resolution[di]=Wn.resolution,di++);for(let Wn in Vt)Vt[Wn].length=di;xi.probesSH.value=Vt.textures,xi.probesMin.value=Vt.min,xi.probesMax.value=Vt.max,xi.probesResolution.value=Vt.resolution}Kr.upload(z,Of(Ne),xi,We)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Kr.upload(z,Of(Ne),xi,We),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Tt.setValue(z,"center",W.center),Tt.setValue(z,"modelViewMatrix",W.modelViewMatrix),Tt.setValue(z,"normalMatrix",W.normalMatrix),Tt.setValue(z,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Vt=V.uniformsGroups;for(let di=0,Wn=Vt.length;di<Wn;di++){let Hf=Vt[di];Ge.update(Hf,bi),Ge.bind(Hf,bi)}}return bi}function wg(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Ag(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(A,F,q){let V=ke.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ke.get(A.texture).__webglTexture=F,ke.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let q=ke.get(A);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,q=0){ee=A,X=F,B=q;let V=null,W=!1,Te=!1;if(A){let Ee=ke.get(A);if(Ee.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(z.FRAMEBUFFER,Ee.__webglFramebuffer),Q.copy(A.viewport),Me.copy(A.scissor),Ie=A.scissorTest,xe.viewport(Q),xe.scissor(Me),xe.setScissorTest(Ie),H=-1;return}else if(Ee.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(Ee.__hasExternalTextures)We.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let it=A.depthTexture;if(Ee.__boundDepthTexture!==it){if(it!==null&&ke.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}let Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);let Oe=ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?V=Oe[F][q]:V=Oe[F],W=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?V=ke.get(A).__webglMultisampledFramebuffer:Array.isArray(Oe)?V=Oe[q]:V=Oe,Q.copy(A.viewport),Me.copy(A.scissor),Ie=A.scissorTest}else Q.copy(ze).multiplyScalar(le).floor(),Me.copy($e).multiplyScalar(le).floor(),Ie=nt;if(q!==0&&(V=O),xe.bindFramebuffer(z.FRAMEBUFFER,V)&&xe.drawBuffers(A,V),xe.viewport(Q),xe.scissor(Me),xe.setScissorTest(Ie),W){let Ee=ke.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,q)}else if(Te){let Ee=F;for(let Ce=0;Ce<A.textures.length;Ce++){let Oe=ke.get(A.textures[Ce]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ce,Oe.__webglTexture,q,Ee)}}else if(A!==null&&q!==0){let Ee=ke.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ee.__webglTexture,q)}H=-1};function kf(A){let F=ke.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=At.textureFormatReadable(A.format),F.__typeReadable=At.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,q,V,W,Te,Le,Ee=0){if(!(A&&A.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){xe.bindFramebuffer(z.FRAMEBUFFER,Ce);try{let Oe=A.textures[Ee],it=Oe.format,Mt=Oe.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ee);let De=kf(Oe);if(De.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-V&&q>=0&&q<=A.height-W&&z.readPixels(F,q,V,W,me.convert(it),me.convert(Mt),Te)}finally{let Oe=ee!==null?ke.get(ee).__webglFramebuffer:null;xe.bindFramebuffer(z.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(A,F,q,V,W,Te,Le,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(F>=0&&F<=A.width-V&&q>=0&&q<=A.height-W){xe.bindFramebuffer(z.FRAMEBUFFER,Ce);let Oe=A.textures[Ee],it=Oe.format,Mt=Oe.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ee);let De=kf(Oe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.bufferData(z.PIXEL_PACK_BUFFER,Te.byteLength,z.STREAM_READ),z.readPixels(F,q,V,W,me.convert(it),me.convert(Mt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let jt=ee!==null?ke.get(ee).__webglFramebuffer:null;xe.bindFramebuffer(z.FRAMEBUFFER,jt);let Ft=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await rm(z,Ft,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Te),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(St),z.deleteSync(Ft),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,q=0){let V=Math.pow(2,-q),W=Math.floor(A.image.width*V),Te=Math.floor(A.image.height*V),Le=F!==null?F.x:0,Ee=F!==null?F.y:0;We.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,Le,Ee,W,Te),xe.unbindTexture()},this.copyTextureToTexture=function(A,F,q=null,V=null,W=0,Te=0){let Le,Ee,Ce,Oe,it,Mt,De,St,jt,Ft=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(q!==null)Le=q.max.x-q.min.x,Ee=q.max.y-q.min.y,Ce=q.isBox3?q.max.z-q.min.z:1,Oe=q.min.x,it=q.min.y,Mt=q.isBox3?q.min.z:0;else{let Tt=Math.pow(2,-W);Le=Math.floor(Ft.width*Tt),Ee=Math.floor(Ft.height*Tt),A.isDataArrayTexture?Ce=Ft.depth:A.isData3DTexture?Ce=Math.floor(Ft.depth*Tt):Ce=1,Oe=0,it=0,Mt=0}V!==null?(De=V.x,St=V.y,jt=V.z):(De=0,St=0,jt=0);let Ut=me.convert(F.format),Si=me.convert(F.type),Ne;F.isData3DTexture?(We.setTexture3D(F,0),Ne=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(We.setTexture2DArray(F,0),Ne=z.TEXTURE_2D_ARRAY):(We.setTexture2D(F,0),Ne=z.TEXTURE_2D),xe.activeTexture(z.TEXTURE0),xe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),xe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),xe.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let Pi=xe.getParameter(z.UNPACK_ROW_LENGTH),Rt=xe.getParameter(z.UNPACK_IMAGE_HEIGHT),zs=xe.getParameter(z.UNPACK_SKIP_PIXELS),bi=xe.getParameter(z.UNPACK_SKIP_ROWS),pl=xe.getParameter(z.UNPACK_SKIP_IMAGES);xe.pixelStorei(z.UNPACK_ROW_LENGTH,Ft.width),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ft.height),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,Oe),xe.pixelStorei(z.UNPACK_SKIP_ROWS,it),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,Mt);let fs=A.isDataArrayTexture||A.isData3DTexture,Os=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let Tt=ke.get(A),xi=ke.get(F),hn=ke.get(Tt.__renderTarget),Vt=ke.get(xi.__renderTarget);xe.bindFramebuffer(z.READ_FRAMEBUFFER,hn.__webglFramebuffer),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let di=0;di<Ce;di++)fs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(A).__webglTexture,W,Mt+di),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(F).__webglTexture,Te,jt+di)),z.blitFramebuffer(Oe,it,Oe+Le,it+Ee,De,St,De+Le,St+Ee,z.DEPTH_BUFFER_BIT,z.NEAREST);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||ke.has(A)){let Tt=ke.get(A),xi=ke.get(F);xe.bindFramebuffer(z.READ_FRAMEBUFFER,D),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let hn=0;hn<Ce;hn++)fs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.__webglTexture,W,Mt+hn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tt.__webglTexture,W),Os?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xi.__webglTexture,Te,jt+hn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xi.__webglTexture,Te),W!==0?z.blitFramebuffer(Oe,it,Oe+Le,it+Ee,De,St,De+Le,St+Ee,z.COLOR_BUFFER_BIT,z.NEAREST):Os?z.copyTexSubImage3D(Ne,Te,De,St,jt+hn,Oe,it,Le,Ee):z.copyTexSubImage2D(Ne,Te,De,St,Oe,it,Le,Ee);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Os?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ne,Te,De,St,jt,Le,Ee,Ce,Ut,Si,Ft.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Ne,Te,De,St,jt,Le,Ee,Ce,Ut,Ft.data):z.texSubImage3D(Ne,Te,De,St,jt,Le,Ee,Ce,Ut,Si,Ft):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Te,De,St,Le,Ee,Ut,Si,Ft.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Te,De,St,Ft.width,Ft.height,Ut,Ft.data):z.texSubImage2D(z.TEXTURE_2D,Te,De,St,Le,Ee,Ut,Si,Ft);xe.pixelStorei(z.UNPACK_ROW_LENGTH,Pi),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Rt),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,zs),xe.pixelStorei(z.UNPACK_SKIP_ROWS,bi),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,pl),Te===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Ne),xe.unbindTexture()},this.initRenderTarget=function(A){ke.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){X=0,B=0,ee=null,xe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var S={scene:null,camera:null,renderer:null,time:0,hour:10,night:0,player:null,vehicles:[],peds:[],buildingMeshes:[],money:0,crime:0,wanted:0,lostTimer:0,progress:0,mission:null,noises:[],shake:0,started:!1,paused:!1,uiOpen:!1,pointScale:{value:600},plane:null,quality:"alta",helis:[],lastSeen:null,nearRob:null};var mt={},pt={dx:0,dy:0,left:!1,right:!1,wheel:0,free:!1},eo=new Set,V1=null;function Zm(i){V1=i,addEventListener("keydown",e=>{mt[e.code]||eo.add(e.code),mt[e.code]=!0,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e.code)&&e.preventDefault()}),addEventListener("keyup",e=>{mt[e.code]=!1}),addEventListener("mousemove",e=>{(document.pointerLockElement===i||pt.free&&e.target===i)&&(pt.dx+=e.movementX||0,pt.dy+=e.movementY||0)}),i.addEventListener("mousedown",e=>{e.button===0&&(pt.left=!0,eo.add("Mouse0")),e.button===2&&(pt.right=!0)}),addEventListener("mouseup",e=>{e.button===0&&(pt.left=!1),e.button===2&&(pt.right=!1)}),addEventListener("wheel",e=>{pt.wheel+=Math.sign(e.deltaY)},{passive:!0}),i.addEventListener("contextmenu",e=>e.preventDefault()),addEventListener("blur",()=>{for(let e in mt)mt[e]=!1;pt.left=pt.right=!1})}var ti={x:0,y:0};function Na(i,e){e&&!mt[i]&&eo.add(i),mt[i]=e}var Ci=i=>eo.has(i);function Cd(){eo.clear(),pt.dx=0,pt.dy=0,pt.wheel=0}function to(){for(let i in mt)mt[i]=!1;pt.left=pt.right=!1,eo.clear(),ti.x=ti.y=0}var io=class i extends oe{constructor(){let e=i.SkyShader,t=new Nt({name:e.name,uniforms:Mi.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:yi,depthWrite:!1});super(new Be(1,1,1),t),this.isSky=!0}};io.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new L},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function ai(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=$m(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let g=$m(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function $m(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Yt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<t;g++){let v=h.getComponent(u,g);a.setComponent(u+f,g,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Jm(i,e=Math.PI/3){let t=i.index?i.toNonIndexed():i,n=t.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let y=0;y<s;y++)r[3*y+0]=n.getX(y),r[3*y+1]=n.getY(y),r[3*y+2]=n.getZ(y)}let o=Math.cos(e),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let y=0;y<l;y++){let M=9*y,b=r[M+0],x=r[M+1],T=r[M+2],P=r[M+3],R=r[M+4],I=r[M+5],U=r[M+6],O=r[M+7],D=r[M+8],k=U-P,X=O-R,B=D-I,ee=b-P,H=x-R,Z=T-I,Q=X*Z-B*H,Me=B*ee-k*Z,Ie=k*H-X*ee,Y=1/(Math.sqrt(Q*Q+Me*Me+Ie*Ie)||1);c[3*y+0]=Q*Y,c[3*y+1]=Me*Y,c[3*y+2]=Ie*Y}let h=new Int32Array(s),f=new Float64Array(s*3),u=1;for(;u<s*2;)u<<=1;let d=u-1,g=new Int32Array(u),v=0;for(let y=0;y<s;y++){let M=3*y,b=Math.trunc(r[M+0]*a),x=Math.trunc(r[M+1]*a),T=Math.trunc(r[M+2]*a),P=(Math.imul(b,73856093)^Math.imul(x,19349663)^Math.imul(T,83492791))&d;for(;;){let R=g[P];if(R===0){let U=3*v;f[U+0]=b,f[U+1]=x,f[U+2]=T,g[P]=v+1,h[y]=v++;break}let I=3*(R-1);if(f[I+0]===b&&f[I+1]===x&&f[I+2]===T){h[y]=R-1;break}P=P+1&d}}let p=new Int32Array(v+1);for(let y=0;y<s;y++)p[h[y]+1]++;for(let y=0;y<v;y++)p[y+1]+=p[y];let m=new Int32Array(s),_=p.slice(0,v);for(let y=0;y<l;y++){let M=3*y;m[_[h[M+0]]++]=y,m[_[h[M+1]]++]=y,m[_[h[M+2]]++]=y}let E=new Float32Array(s*3);for(let y=0;y<l;y++){let M=3*y,b=c[M+0],x=c[M+1],T=c[M+2];for(let P=0;P<3;P++){let R=M+P,I=h[R],U=0,O=0,D=0;for(let X=p[I],B=p[I+1];X<B;X++){let ee=3*m[X],H=c[ee+0],Z=c[ee+1],Q=c[ee+2];b*H+x*Z+T*Q>o&&(U+=H,O+=Z,D+=Q)}let k=1/(Math.sqrt(U*U+O*O+D*D)||1);E[3*R+0]=U*k,E[3*R+1]=O*k,E[3*R+2]=D*k}}return t.setAttribute("normal",new Yt(E,3,!1)),t}var et=(i,e,t)=>i<e?e:i>t?t:i,no=(i,e,t)=>i+(e-i)*t,_e=(i,e)=>i+Math.random()*(e-i);var _n=i=>i[Math.floor(Math.random()*i.length)];function li(i){return isFinite(i)?(i=(i+Math.PI)%(Math.PI*2),i<0&&(i+=Math.PI*2),i-Math.PI):0}function Km(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Pd(i,e,t){let n=et((t-i)/(e-i),0,1);return n*n*(3-2*n)}var Bi=i=>"$"+Math.floor(i).toLocaleString("en-US");var Cs=40,jm=1e3,Dd=new Map,Nd=[],Id=0,Qm=(i,e)=>(i+jm)*4096+(e+jm);function e0(i,e,t,n,s){i.s=0,Nd.push(i);for(let r=Math.floor(e/Cs);r<=Math.floor(n/Cs);r++)for(let o=Math.floor(t/Cs);o<=Math.floor(s/Cs);o++){let a=Qm(r,o),l=Dd.get(a);l||(l=[],Dd.set(a,l)),l.push(i)}return i}var rs=(i,e,t,n,s=200)=>e0({t:0,x0:i,z0:e,x1:t,z1:n,h:s},i,e,t,n),os=(i,e,t,n=10)=>e0({t:1,x:i,z:e,r:t,h:n},i-t,e-t,i+t,e+t),Ld=[];function t0(i,e,t){Id++,Ld.length=0;for(let n=Math.floor((i-t)/Cs);n<=Math.floor((i+t)/Cs);n++)for(let s=Math.floor((e-t)/Cs);s<=Math.floor((e+t)/Cs);s++){let r=Dd.get(Qm(n,s));if(r)for(let o of r)o.s!==Id&&(o.s=Id,Ld.push(o))}return Ld}function On(i,e,t=0,n=null){let s=!1,r=0,o=0,a=t0(i.x,i.z,e+1);for(let l=0;l<a.length;l++){let c=a[l];if(!(t>c.h))if(c.t===0){let h=et(i.x,c.x0,c.x1),f=et(i.z,c.z0,c.z1),u=i.x-h,d=i.z-f,g=u*u+d*d;if(g<e*e){if(g>1e-8){let v=Math.sqrt(g),p=e-v;u/=v,d/=v,i.x+=u*p,i.z+=d*p,r+=u,o+=d}else{let v=i.x-c.x0,p=c.x1-i.x,m=i.z-c.z0,_=c.z1-i.z,E=Math.min(v,p,m,_);E===v?(i.x=c.x0-e,r-=1):E===p?(i.x=c.x1+e,r+=1):E===m?(i.z=c.z0-e,o-=1):(i.z=c.z1+e,o+=1)}s=!0}}else{let h=i.x-c.x,f=i.z-c.z,u=h*h+f*f,d=e+c.r;if(u<d*d&&u>1e-8){let g=Math.sqrt(u);h/=g,f/=g,i.x=c.x+h*d,i.z=c.z+f*d,r+=h,o+=f,s=!0}}}if(n){let l=Math.hypot(r,o)||1;n.hit=s,n.nx=r/l,n.nz=o/l}return s}function Ua(i,e,t=0){let n=t0(i,e,.1);for(let s of n)if(!(t>s.h)){if(s.t===0){if(i>s.x0&&i<s.x1&&e>s.z0&&e<s.z1)return s}else if((i-s.x)**2+(e-s.z)**2<s.r*s.r)return s}return null}function vh(i,e,t,n,s=1.5){let r=Math.hypot(t-i,n-e),o=Math.ceil(r/3);for(let a=1;a<o;a++){let l=a/o,c=Ua(i+(t-i)*l,e+(n-e)*l,s);if(c&&c.t===0)return!1}return!0}var i0=new Map;function Et(i,e={}){let t=i+"|"+JSON.stringify(e),n=i0.get(t);return n||(n=new Ye({color:i,roughness:.75,...e}),i0.set(t,n)),n}var Fd=new Map,Mh={tex:null,k:1};function zd(i){let e=Fd.get(i);return e||(e=new Wr({color:i,metalness:.4,roughness:.32,clearcoat:1,clearcoatRoughness:.04,envMap:Mh.tex,envMapIntensity:Mh.k}),Fd.set(i,e)),e}function o0(i,e){Mh.tex=i,Mh.k=e;for(let t of Fd.values())t.envMap=i,t.envMapIntensity=e;rr.envMap=i,rr.envMapIntensity=e*1.4}var a0=new Ye({color:1710618,roughness:1}),rr=new Wr({color:791580,metalness:.9,roughness:.06}),l0=new Ye({color:1381653,roughness:.95}),n0=new Ye({color:13159632,metalness:1,roughness:.25}),bh=new Ye({color:16777215,emissive:16774877,emissiveIntensity:.6}),za=new Ye({color:5570560,emissive:16715792,emissiveIntensity:.8}),c0=new Ye({color:8912896,emissive:16719904,emissiveIntensity:3}),W1=new Ye({color:13637656,roughness:.4,metalness:.3}),X1=new Ye({color:5593180,roughness:.35,metalness:.9}),q1=new Ye({color:15921906,roughness:.5}),s0=new Ye({color:855311,roughness:.55,metalness:.2}),Eh=new Ye({color:3342336,emissive:16711680,emissiveIntensity:0}),Th=new Ye({color:51,emissive:17663,emissiveIntensity:0}),r0=new Ye({color:2236962,roughness:.9}),Y1=new Lt(.07,.07,.18,10).rotateX(Math.PI/2),Z1=new Be(.16,.1,.2),Od={super:{pts:[[-2.3,.32],[-2.35,.72],[-2.12,.92],[-1.1,1],[-.45,1.17],[.3,1.15],[1.25,.8],[2.15,.6],[2.35,.44],[2.28,.32]],win:[[-.95,.88],[.95,.87],[.3,1.12],[-.45,1.14]],wind:[[.32,1.14],[1.23,.81]],rear:[[-1.08,1],[-.47,1.16]],wheelR:.36,wf:1.45,wr:-1.45,head:[2.25,.55],tail:[-2.33,.75]},wedge:{pts:[[-2.3,.32],[-2.35,.8],[-2,.95],[-.9,1.02],[-.3,1.12],[.2,1.1],[1.4,.72],[2.35,.5],[2.4,.35],[2.3,.3]],win:[[-.8,.84],[1.05,.8],[.2,1.07],[-.3,1.09]],wind:[[.22,1.11],[1.38,.73]],rear:[[-.88,1.02],[-.32,1.12]],wheelR:.37,wf:1.5,wr:-1.42,head:[2.3,.45],tail:[-2.33,.82]},gt:{pts:[[-2.35,.34],[-2.4,.75],[-2.2,.95],[-1.3,1.02],[-.6,1.22],[.25,1.22],[.95,.92],[2.25,.72],[2.42,.5],[2.35,.34]],win:[[-1.15,.9],[.8,.9],[.22,1.18],[-.58,1.19]],wind:[[.27,1.22],[.93,.93]],rear:[[-1.28,1.03],[-.62,1.22]],wheelR:.37,wf:1.5,wr:-1.5,head:[2.33,.62],tail:[-2.38,.8]},sedan:{pts:[[-2.25,.38],[-2.3,.85],[-2.1,1],[-1.35,1.05],[-.9,1.48],[.45,1.5],[1.15,1.05],[2.2,.95],[2.32,.6],[2.25,.38]],win:[[-1.25,1.08],[1.05,1.08],[.42,1.45],[-.85,1.45]],wind:[[.47,1.5],[1.13,1.06]],rear:[[-1.33,1.07],[-.92,1.48]],wheelR:.36,wf:1.4,wr:-1.4,head:[2.27,.82],tail:[-2.27,.9]},hyper:{pts:[[-2.3,.3],[-2.38,.7],[-2.2,.88],[-1.2,.98],[-.5,1.15],[.35,1.13],[1.3,.78],[2.2,.55],[2.42,.42],[2.35,.3]],win:[[-.9,.9],[1,.86],[.35,1.1],[-.5,1.12]],wind:[[.37,1.12],[1.28,.79]],rear:[[-1.18,.98],[-.52,1.14]],wheelR:.38,wf:1.5,wr:-1.5,head:[2.32,.52],tail:[-2.36,.72]},coupe:{pts:[[-2.15,.36],[-2.22,.7],[-2,.9],[-1.2,1.12],[-.35,1.3],[.3,1.28],[1,.95],[2.05,.78],[2.2,.52],[2.12,.36]],win:[[-1.05,.98],[.95,.96],[.28,1.24],[-.35,1.26]],wind:[[.32,1.28],[.98,.96]],rear:[[-1.2,1.1],[-.38,1.28]],wheelR:.36,wf:1.3,wr:-1.3,head:[2.12,.74],tail:[-2.18,.8]},muscle:{pts:[[-2.4,.38],[-2.45,.85],[-2.25,1],[-1.3,1.06],[-.55,1.36],[.25,1.36],[.95,1.02],[2.3,.95],[2.45,.62],[2.38,.38]],win:[[-1.15,1.04],[.85,1],[.22,1.32],[-.52,1.32]],wind:[[.27,1.36],[.93,1.03]],rear:[[-1.28,1.07],[-.57,1.36]],wheelR:.38,wf:1.5,wr:-1.5,head:[2.4,.84],tail:[-2.42,.9]},suv:{pts:[[-2.35,.5],[-2.4,1.15],[-2.3,1.85],[-1.9,1.92],[.4,1.94],[.95,1.4],[2.2,1.28],[2.4,.95],[2.35,.5]],win:[[-2,1.3],[.9,1.3],[.38,1.86],[-1.95,1.86]],wind:[[.42,1.92],[.95,1.42]],rear:[[-2.36,1.32],[-2.3,1.82]],wheelR:.46,wf:1.55,wr:-1.55,head:[2.37,1.12],tail:[-2.38,1.35]},pickup:{pts:[[-2.7,.55],[-2.75,1.2],[-.75,1.2],[-.7,1.9],[.55,1.92],[1.15,1.35],[2.6,1.25],[2.72,.9],[2.65,.55]],win:[[-.6,1.38],[1,1.38],[.52,1.86],[-.62,1.86]],wind:[[.57,1.93],[1.13,1.37]],rear:null,wheelR:.45,wf:1.75,wr:-1.75,head:[2.67,1.05],tail:[-2.73,1]}},Sh={ferrino:{name:"Ferrino Rosso F8",profile:"super",color:13111342,maxSpeed:82,accel:21,brake:32,grip:9,steer:.5,hp:900,W:2},lambora:{name:"Lambora Toro V12",profile:"wedge",color:16106496,maxSpeed:88,accel:22,brake:34,grip:9.5,steer:.48,hp:900,W:2.05},aston:{name:"Aston Marlin DBX-11",profile:"gt",color:1006148,maxSpeed:78,accel:19,brake:30,grip:8.5,steer:.5,hp:1e3,W:1.95},tacona:{name:"Tacona 4x4",profile:"pickup",color:14278114,maxSpeed:54,accel:12,brake:24,grip:7,steer:.55,hp:1500,W:2},sedan:{name:"Sed\xE1n Caribe",profile:"sedan",color:null,maxSpeed:50,accel:11,brake:24,grip:7.5,steer:.55,hp:800,W:1.85},taxi:{name:"Taxi Tur\xEDstico",profile:"sedan",color:15909376,maxSpeed:50,accel:11,brake:24,grip:7.5,steer:.55,hp:800,W:1.85,taxi:!0},police:{name:"Patrulla",profile:"sedan",color:16054008,maxSpeed:86,accel:21,brake:34,grip:9.5,steer:.55,hp:1200,W:1.9,police:!0},policeSuv:{name:"Patrulla SWAT",profile:"suv",color:1382429,maxSpeed:78,accel:20,brake:32,grip:9,steer:.55,hp:2200,W:2.05,police:!0},veloce:{name:"Bugatta Veloce",profile:"hyper",color:1323115,maxSpeed:105,accel:26,brake:40,grip:10.5,steer:.46,hp:950,W:2.08},porsa:{name:"Porsa Carrera 9T",profile:"coupe",color:12567495,maxSpeed:87,accel:24,brake:38,grip:10.5,steer:.53,hp:900,W:1.9},mustango:{name:"Mustango GT500",profile:"muscle",color:2060241,maxSpeed:81,accel:21,brake:30,grip:7.6,steer:.5,hp:1150,W:1.98},rango:{name:"Rango Royal",profile:"suv",color:2237480,maxSpeed:62,accel:15,brake:26,grip:7.5,steer:.52,hp:1700,W:2.05},plane:{name:"Avioneta Cessa 172",plane:!0,hp:700,thrust:9.5,stall:20,maxSpeed:60},lancha:{name:"Lancha Caribe 32",boat:!0,color:16777215,maxSpeed:38,accel:9,brake:10,grip:2.2,steer:.9,hp:900,L:7.2,W:2.6,draft:.25},jetski:{name:"Moto Acu\xE1tica",boat:!0,color:16726832,maxSpeed:31,accel:13,brake:12,grip:3.2,steer:1.35,hp:400,L:3.2,W:1.2,draft:.12}};for(let i in Sh){let e=Sh[i];if(e.plane||e.boat)continue;let t=Od[e.profile],n=t.pts.map(s=>s[0]);e.L=Math.max(...n)-Math.min(...n),e.wheelR=t.wheelR}var $1=[2832981,9051164,14606046,1907997,5991283,3104058,10254908,3829413],Ud=new Map;function J1(i,e){let t=i+e;if(Ud.has(t))return Ud.get(t);let n=Od[i],s=new Dn;s.moveTo(n.pts[0][0],n.pts[0][1]),s.splineThru(n.pts.slice(1).map(K=>new se(K[0],K[1])));let r=n.pts[n.pts.length-1][1],o=n.wheelR+.2;s.lineTo(n.wf+o,r),s.absarc(n.wf,r,o,0,Math.PI,!1),s.lineTo(n.wr+o,r),s.absarc(n.wr,r,o,0,Math.PI,!1),s.closePath();let a=.13,l=e-a*2,c=new $s(s,{depth:l,bevelEnabled:!0,bevelThickness:a,bevelSize:.09,bevelSegments:4,curveSegments:8});c.translate(0,0,-l/2),c.rotateY(-Math.PI/2);let h=n.pts.map(K=>K[0]),f=Math.max(...h),u=Math.min(...h),d=Math.min(...n.win.map(K=>K[1]))-.05,g=(K,re)=>{let ue=1;K>d&&(ue-=Math.min(.2,(K-d)*.38));let le=re>0?re-(f-.75):u+.75-re;return le>0&&(ue-=Math.pow(Math.min(1,le/.75),2)*.14),K<.55&&(ue-=(.55-K)*.06),ue},v=K=>{let re=K.attributes.position;for(let ue=0;ue<re.count;ue++)re.setX(ue,re.getX(ue)*g(re.getY(ue),re.getZ(ue)));return K};v(c),c.deleteAttribute("normal"),c=Jm(c,.6);let p=new Dn;p.moveTo(n.win[0][0],n.win[0][1]);for(let K=1;K<n.win.length;K++)p.lineTo(n.win[K][0],n.win[K][1]);p.closePath();let m=new $s(p,{depth:e+.02,bevelEnabled:!1});m.translate(0,0,-(e+.02)/2),m.rotateY(-Math.PI/2),v(m);let _=[m],E=(K,re)=>{let ue=re[0]-K[0],le=re[1]-K[1],we=Math.hypot(ue,le),tt=new Be(e-.28,.03,we).toNonIndexed(),ze=new Ke().makeRotationX(-Math.atan2(le,ue)),$e=ue/we,nt=-le/we;return ze.setPosition(0,(K[1]+re[1])/2+$e*.1,(K[0]+re[0])/2+nt*.1),tt.applyMatrix4(ze),v(tt)};_.push(E(n.wind[0],n.wind[1])),n.rear&&_.push(E(n.rear[0],n.rear[1]));let y=ai(_.map(K=>K.index?K.toNonIndexed():K));y.computeVertexNormals();let M=(K,re,ue=.42)=>{let le=g(re,K),we=(e/2-.36)*le,tt=K>0?1:-1,ze=new Be(ue,.11,.14).toNonIndexed();ze.rotateY(-tt*.35),ze.translate(we,re,K-tt*.02);let $e=new Be(ue,.11,.14).toNonIndexed();return $e.rotateY(tt*.35),$e.translate(-we,re,K-tt*.02),ai([ze,$e])},b=M(n.head[0],n.head[1]),x=M(n.tail[0],n.tail[1]),T=n.wheelR,P=new ia([[T*.66,-.15],[T*.93,-.16],[T*.99,-.13],[T,-.08],[T,.08],[T*.99,.13],[T*.93,.16],[T*.66,.15]].map(([K,re])=>new se(K,re)),26).rotateZ(Math.PI/2),R=new Lt(T*.66,T*.66,.28,20,1,!0).rotateZ(Math.PI/2),I=[];for(let K of[-1,1]){let re=new Ss(T*.64,.025,6,22).rotateY(Math.PI/2);re.translate(K*.135,0,0),I.push(re);let ue=new Lt(T*.14,T*.16,.06,10).rotateZ(Math.PI/2);ue.translate(K*.12,0,0),I.push(ue);for(let le=0;le<5;le++){let we=new Be(.05,T*.56,.075);we.translate(0,T*.36,0),we.rotateX(le*Math.PI*2/5),we.translate(K*.12,0,0),I.push(we)}}let U=ai([P.toNonIndexed(),R.toNonIndexed()]),O=ai(I.map(K=>K.toNonIndexed())),D=ai([U,O],!0),k=new Lt(T*.52,T*.52,.04,18).rotateZ(Math.PI/2),X=new Be(.1,T*.42,T*.3);X.translate(0,T*.36,T*.2);let B=["super","wedge","gt","hyper","coupe","muscle"].includes(i),ee=(K,re,ue,le,we,tt)=>new Be(K,re,ue).translate(le,we,tt).toNonIndexed(),H=n.pts[0][1],Z=[ee(e*(B?.62:.5),B?.16:.24,.1,0,r+(B?.12:.3),f-.02),ee(e*.82,.16,.18,0,H+.08,u+.04)];B&&Z.push(ee(e*.8,.04,.3,0,r-.02,f-.12),ee(e*.7,.08,.35,0,r,u+.2)),(i==="wedge"||i==="super"||i==="hyper")&&Z.push(ee(e-.2,.05,.35,0,1.02,-2.1)),i==="muscle"&&Z.push(ee(e-.3,.04,.22,0,1.1,u+.2));let Q=n.wf-n.wr-o*2-.1;for(let K of[-1,1])Z.push(ee(.05,.12,Q,K*(e/2*g(r+.06,0)+.005),r+.06,(n.wf+n.wr)/2));let Me=ai(Z),Ie=ai([ee(.46,.12,.02,0,r+.3,f+.03),ee(.46,.12,.02,0,r+.38,u-.03)]),Y={body:c,glass:y,heads:b,tails:x,wheel:D,disc:k,caliper:X,shapeF:g,front:f,rear:u,by:r,ar:o,trim:Me,plates:Ie,sporty:B};return Ud.set(t,Y),Y}function h0(i,e){let t=Od[i.profile],n=i.W,s=J1(i.profile,n),r=e??i.color??_n($1),o=new Bt,a=new Bt;o.add(a);let l=new oe(s.body,zd(r));l.castShadow=!0,l.receiveShadow=!0,a.add(l);let c=new oe(s.glass,rr);a.add(c),a.add(new oe(s.heads,bh));let h=new oe(s.tails,za);a.add(h);let f=s.sporty;a.add(new oe(s.trim,s0),new oe(s.plates,q1));let u=Math.max(...t.pts.map(m=>m[1]));if(i.police){let m=new Bt,_=new oe(new Be(.55,.14,.3),Eh);_.position.x=.3;let E=new oe(new Be(.55,.14,.3),Th);E.position.x=-.3,m.add(_,E),m.position.set(0,u+.08,-.2),a.add(m);let y=i.profile==="suv",M=new oe(new Be(n+.02,.18,3),Et(y?15921906:736657));M.position.set(0,y?1.05:.72,0),a.add(M)}if(i.taxi){let m=new oe(new Be(.7,.22,.3),Et(16777215,{emissive:16771488,emissiveIntensity:.4}));m.position.set(0,u+.12,-.2),a.add(m);let _=new oe(new Be(n+.02,.12,3.6),Et(1118481));_.position.set(0,.8,0),a.add(_)}if(i.profile==="pickup"){let m=new oe(new Be(n-.25,.02,1.8),r0);m.position.set(0,1.215,-1.75),a.add(m);let _=new oe(new Be(n-.1,.08,.08),r0);_.position.set(0,1.55,-.85),a.add(_)}let d=s.rear,g=t.pts[0][1];for(let m of[-1,1]){let _=new oe(Y1,n0);_.position.set(m*(n/2-.55),g+.12,d-.06),a.add(_);let E=t.wind[1][1]+.08,y=t.wind[1][0]-.15,M=new oe(Z1,zd(r));M.position.set(m*(n/2*s.shapeF(E,y)+.08),E,y),a.add(M)}let v=[],p=n/2-.12;for(let[m,_,E]of[[p,t.wf,!0],[-p,t.wf,!0],[p,t.wr,!1],[-p,t.wr,!1]]){let y=new Bt;y.position.set(m,t.wheelR,_);let M=new oe(s.wheel,[l0,n0]);if(M.castShadow=!0,y.add(M),o.add(y),f||i.police){let b=new oe(s.disc,X1);b.position.x=-Math.sign(m)*.02,y.add(b);let x=new oe(s.caliper,f?W1:s0);x.position.x=Math.sign(m)*.03,E||(x.rotation.x=Math.PI),y.add(x)}v.push({pivot:y,spin:M,front:E})}return{root:o,body:a,bodyMesh:l,wheels:v,color:r,tails:h}}function u0(){let i=new Bt,e=new Bt;e.position.y=1.25,i.add(e);let t=Et(16053492,{roughness:.4,metalness:.2}),n=Et(13111342,{roughness:.4}),s=new oe(new Lt(.7,.3,7,14).rotateX(Math.PI/2),t);s.castShadow=!0,e.add(s);let r=new oe(new es(.35,.6,12).rotateX(Math.PI/2),Et(3355443));r.position.z=3.75,e.add(r);let o=new oe(new Lt(.72,.5,3.5,14,1,!0).rotateX(Math.PI/2),n);o.position.set(0,-.05,.6),o.scale.set(1,.6,1),e.add(o);let a=new oe(new Nn(.62,14,10),rr);a.scale.set(1,.75,1.7),a.position.set(0,.45,1.3),e.add(a);let l=new oe(new Be(11,.14,1.6),t);l.position.set(0,.85,.9),l.castShadow=!0,e.add(l);for(let v of[-1,1]){let p=new oe(new Be(.6,.15,1.6),n);p.position.set(v*5.3,.85,.9),e.add(p);let m=new oe(new Be(.06,1.4,.12),t);m.position.set(v*1.6,.2,.9),m.rotation.z=v*.9,e.add(m)}let c=new oe(new Be(3.6,.1,1),t);c.position.set(0,.1,-3.2),e.add(c);let h=new oe(new Be(.1,1.5,1.1),n);h.position.set(0,.75,-3.25),h.rotation.x=-.3,e.add(h);let f=new Bt;f.position.z=4.05,e.add(f);let u=new oe(new Be(.14,2.2,.04),Et(2236962));f.add(u);let d=new oe(new Ms(1.1,20),new wi({color:8947848,transparent:!0,opacity:.12,side:pi,depthWrite:!1}));f.add(d);let g=new Lt(.25,.25,.15,12).rotateZ(Math.PI/2);for(let[v,p]of[[0,2.4],[1.1,-.2],[-1.1,-.2]]){let m=new oe(g,l0);m.position.set(v,-1,p),e.add(m);let _=new oe(new Be(.06,.6,.06),Et(6710886));_.position.set(v*.8,-.7,p),e.add(_)}return{root:i,body:e,prop:f,bodyMesh:s}}function d0(i=16777215){let e=new Bt,t=new Dn;t.moveTo(-5,.6),t.lineTo(-5,2),t.lineTo(4,2),t.lineTo(6.5,2.3),t.lineTo(5,.6),t.lineTo(-4.5,0),t.closePath();let n=new oe(new $s(t,{depth:3,bevelEnabled:!1}).translate(0,0,-1.5).rotateY(-Math.PI/2),Et(i,{roughness:.3}));n.castShadow=!0,e.add(n);let s=new oe(new Be(2.4,1.4,4),Et(16777215,{roughness:.3}));s.position.set(0,2.7,-.5),e.add(s);let r=new oe(new Be(2.45,.5,3.6),rr);r.position.set(0,2.9,-.4),e.add(r);let o=new oe(new Be(3.05,.2,9),Et(745381));return o.position.set(0,1.6,.5),e.add(o),e}function f0(){let i=new Bt,e=new Bt;i.add(e);let t=Et(858922,{roughness:.4,metalness:.3}),n=Et(15921906,{roughness:.4}),s=new oe(new Qn(1.1,2.2,6,14).rotateX(Math.PI/2),t);s.scale.set(1,.95,1),s.castShadow=!0,e.add(s);let r=new oe(new Qn(1.12,1.4,4,14).rotateX(Math.PI/2),n);r.scale.set(1,.35,1),r.position.set(0,-.15,-.2),e.add(r);let o=new oe(new Nn(1,14,10),rr);o.scale.set(.95,.75,1),o.position.set(0,.2,1.3),e.add(o);let a=new oe(new Lt(.18,.4,4.6,10).rotateX(Math.PI/2),t);a.position.set(0,.35,-3.6),e.add(a);let l=new oe(new Be(.1,1.2,.8),t);l.position.set(0,.9,-5.7),e.add(l);let c=new oe(new Be(.05,1.4,.12),Et(2236962));c.position.set(.18,.9,-5.7),e.add(c);for(let p of[-1,1]){let m=new oe(new Lt(.06,.06,3.4).rotateX(Math.PI/2),Et(3355443));m.position.set(p*.9,-1.35,0),e.add(m);for(let _ of[-.8,.8]){let E=new oe(new Be(.06,.5,.06),Et(3355443));E.position.set(p*.85,-1.1,_),e.add(E)}}let h=new oe(new Lt(.12,.12,.5),Et(2236962));h.position.y=1.2,e.add(h);let f=new Bt;f.position.y=1.45,e.add(f);for(let p=0;p<4;p++){let m=new oe(new Be(.3,.05,5.2),Et(1710618));m.position.z=2.6;let _=new Bt;_.rotation.y=p*Math.PI/2,_.add(m),f.add(_)}let u=new oe(new Ms(5.3,28).rotateX(-Math.PI/2),new wi({color:2236962,transparent:!0,opacity:.12,depthWrite:!1}));f.add(u);let d=new oe(new Be(.25,.1,.25),Eh);d.position.set(.5,-1,1.2),e.add(d);let g=new oe(new Be(.25,.1,.25),Th);g.position.set(-.5,-1,1.2),e.add(g);let v=new oe(new es(6,40,20,1,!0).translate(0,-20,0),new wi({color:16774864,transparent:!0,opacity:0,depthWrite:!1,blending:nn,side:pi}));return v.position.set(0,-1.2,1.5),i.add(v),v.raycast=()=>{},u.raycast=()=>{},{root:i,body:e,rotor:f,bodyMesh:s,beam:v}}function K1(i,e,t,n){let r=[],o=[];for(let h=0;h<=14;h++){let f=h/14,u=-i/2+f*i,d=e/2*(f<.55?1:Math.sqrt(Math.max(0,1-((f-.55)/.45)**2))),g=t+Math.max(0,f-.6)*.5,v=-n*(.75+.25*f)+Math.max(0,f-.8)*n*2.6;r.push(-d,g,u,-d*.82,v*.25,u,0,v,u,d*.82,v*.25,u,d,g,u)}for(let h=0;h<14;h++)for(let f=0;f<4;f++){let u=h*5+f,d=u+1,g=u+5,v=g+1;o.push(u,d,g,d,v,g)}o.push(0,2,1,0,4,2,2,4,3);let l=new Ct;l.setAttribute("position",new qe(r,3)),l.setIndex(o);let c=l.toNonIndexed();return c.computeVertexNormals(),c}function j1(i,e,t){let n=new Dn,s=12,r=[];for(let a=0;a<=s;a++){let l=a/s,c=-i/2+l*i,h=e/2*(l<.55?1:Math.sqrt(Math.max(0,1-((l-.55)/.45)**2)));r.push([h,c])}n.moveTo(-r[0][0],r[0][1]);for(let[a,l]of r)n.lineTo(-a*.96,l);for(let a=r.length-1;a>=0;a--)n.lineTo(r[a][0]*.96,r[a][1]);let o=new sa(n).rotateX(Math.PI/2);return o.translate(0,t-.02,0),o}var _h={};function p0(i,e){let t=new Bt,n=new Bt;t.add(n);let s=i.L+"_"+i.W,r=i.L<4,o=r?.45:.9,a=r?.35:.7;_h[s]||(_h[s]={hull:K1(i.L,i.W,o,a),deck:j1(i.L,i.W,o)});let l=zd(e??i.color),c=new oe(_h[s].hull,l);c.castShadow=!0,n.add(c);let h=r?Et(1777444,{roughness:.6}):Et(14205856,{roughness:.8}),f=new oe(_h[s].deck,h);n.add(f);let u=Et(r?1118481:745381,{roughness:.4}),d=Et(1382428,{roughness:.5,metalness:.3}),g=Et(16053492,{roughness:.35});if(r){let p=new oe(new Qn(.42,1.2,4,10).rotateX(Math.PI/2),l);p.scale.set(1,.55,1),p.position.set(0,.55,.3),p.castShadow=!0,n.add(p);let m=new oe(new Qn(.22,.9,4,8).rotateX(Math.PI/2),d);m.position.set(0,.82,-.45),n.add(m);let _=new oe(new Lt(.05,.07,.5),d);_.position.set(0,.95,.45),_.rotation.x=-.5,n.add(_);let E=new oe(new Lt(.03,.03,.8).rotateZ(Math.PI/2),d);E.position.set(0,1.18,.58),n.add(E);let y=new oe(new Lt(.12,.14,.3).rotateX(Math.PI/2),d);y.position.set(0,.15,-i.L/2),n.add(y);let M=new oe(new Be(i.W*.98,.08,i.L*.6),u);M.position.set(0,.32,.1),n.add(M)}else{let p=new oe(new Be(i.W*1.005,.14,i.L*.62),u);p.position.set(0,.55,-.6),n.add(p);let m=new oe(new Be(1.1,.9,.9),g);m.position.set(0,o+.45,.4),m.castShadow=!0,n.add(m);let _=new oe(new Be(1.6,.5,.05),rr);_.position.set(0,o+1.1,.75),_.rotation.x=-.45,n.add(_);let E=new oe(new Ss(.17,.025,6,16),d);E.position.set(.35,o+1,-.08),E.rotation.x=-.6,n.add(E);for(let T of[-.5,.5]){let P=new oe(new Be(.55,.5,.55),Et(15658734,{roughness:.8}));P.position.set(T,o+.25,-.5),n.add(P)}let y=new oe(new Be(i.W*.85,.45,.8),Et(2792847,{roughness:.8}));y.position.set(0,o+.22,-i.L/2+.9),n.add(y);let M=new oe(new Be(.5,.9,.55),d);M.position.set(0,o+.1,-i.L/2-.25),M.castShadow=!0,n.add(M);let b=new oe(new Be(.56,.3,.62),g);b.position.set(0,o+.6,-i.L/2-.25),n.add(b);let x=Et(13620956,{metalness:.9,roughness:.25});for(let T of[-1,1]){let P=new oe(new Lt(.025,.025,i.L*.32).rotateX(Math.PI/2),x);P.position.set(T*i.W*.4,o+.35,i.L*.22),n.add(P)}}let v=Oa({shirt:2072201,pants:15326400,skin:9262372,hair:1118481,cap:16777215,female:!1,shorts:!1});return v.legL.rotation.x=v.legR.rotation.x=r?-1.3:-1.45,v.kneeL.rotation.x=v.kneeR.rotation.x=r?1.5:1.45,v.armL.rotation.x=v.armR.rotation.x=-.9,v.foreL.rotation.x=v.foreR.rotation.x=-.5,r?v.root.position.set(0,.05,-.35):v.root.position.set(.4,o-.45,-.55),v.root.visible=!1,n.add(v.root),{root:t,body:n,bodyMesh:c,wheels:[],rider:v.root,color:e}}var m0=new Be(1,1,1),Q1=[9262372,13010498,14724201,6044193,15843965,4006416,10512186],eS=[16777215,2792847,15167313,16032353,2508371,15320170,3835647,16711790,8599788,448160,16760331,14034984],tS=[1914199,4014171,12759680,2236962,7041116,15858414,2837630],iS=[1118481,2824975,4860951,9071162,2236962],nS=[1118481,16777215,7031339,14034984,1914199],sS=new Ye({vertexColors:!0,roughness:.65}),yh=new Ue;function Xt(i,e,t=0,n=0,s=0,r=1,o=1,a=1,l=0){let c=i.index?i.toNonIndexed():i.clone();c.deleteAttribute("uv");let h=new Ke().compose(new L(t,n,s),new si().setFromEuler(new Di(l,0,0)),new L(r,o,a));c.applyMatrix4(h),yh.setHex(e);let f=c.attributes.position.count,u=new Float32Array(f*3);for(let d=0;d<f;d++)u[d*3]=yh.r,u[d*3+1]=yh.g,u[d*3+2]=yh.b;return c.setAttribute("color",new Yt(u,3)),c}var qt={cap:(i,e)=>new Qn(i,e,3,8),sph:i=>new Nn(i,12,9),hair:i=>new Nn(i,12,8,0,Math.PI*2,0,Math.PI*.55),cyl:(i,e,t)=>new Lt(i,e,t,10),box:()=>m0};function Fa(i,e,t,n,s){let r=new Bt;r.position.set(t,n,s),e.add(r);let o=new oe(ai(i),sS);return o.castShadow=!0,r.add(o),r.userData.mesh=o,r}function Oa(i={}){let e=i.shirt??_n(eS),t=i.pants??_n(tS),n=i.skin??_n(Q1),s=i.hair??_n(iS),r=i.shoe??_n(nS),o=i.female??Math.random()<.45,a=i.shorts??Math.random()<.4,l=!o&&Math.random()<.2,c=new Bt,h=o?.94:1,f=[Xt(qt.box(),t,0,.04,0,.34,.2,.22),Xt(qt.cyl(o?.18:.21,o?.15:.17,.56),e,0,.38,0,1,1,.66),Xt(qt.sph(.2),e,0,.6,0,1.12,.4,.62),Xt(qt.cyl(.055,.06,.12),n,0,.7,0),Xt(qt.sph(.125),n,0,.85,.005,.95,1.12,1),Xt(qt.sph(.018),1118481,.045,.875,.112),Xt(qt.sph(.018),1118481,-.045,.875,.112),Xt(qt.box(),n,0,.845,.125,.03,.05,.04),Xt(qt.hair(.133),s,0,.865,-.005,1,1.05,1.03)];o&&(f.push(Xt(qt.box(),s,0,.76,-.08,.22,.3,.08)),f.push(Xt(qt.sph(.11),e,.07,.5,.1,.8,.8,.6),Xt(qt.sph(.11),e,-.07,.5,.1,.8,.8,.6))),i.cap&&f.push(Xt(qt.cyl(.14,.14,.07),i.cap,0,.95,0),Xt(qt.box(),i.cap,0,.925,.13,.22,.025,.14));let u=Fa(f,c,0,.95,0);u.scale.setScalar(h);let d=M=>{let b=[Xt(qt.cap(.052,.2),n,0,-.14,0),Xt(qt.sph(.075),l?n:e,0,-.02,0,1,1.1,1)];l||b.push(Xt(qt.cyl(.068,.062,.14),e,0,-.08,0));let x=Fa(b,u,M*(o?.21:.245),.58,0),T=Fa([Xt(qt.cap(.045,.19),n,0,-.12,0),Xt(qt.sph(.05),n,0,-.27,.01,.9,1.1,.8)],x,0,-.29,0);return{u:x,f:T}},g=d(1),v=d(-1),p=M=>{let b=Fa([Xt(qt.cap(.078,.3),t,0,-.22,0)],c,M*.1,.95,0),x=a?n:t,T=[Xt(qt.cap(.062,.32),x,0,-.2,0),Xt(qt.box(),r,0,-.44,.045,.12,.08,.26)];a&&T.push(Xt(qt.cyl(.082,.08,.06),t,0,-.01,0));let P=Fa(T,b,0,-.45,0);return{t:b,k:P}},m=p(1),_=p(-1),E=new oe(m0,Et(1118481,{metalness:.6,roughness:.4}));E.scale.set(.07,.3,.12),E.position.set(0,-.3,.05),E.castShadow=!0,E.visible=!1,v.f.add(E);let y=[];return c.traverse(M=>{M.isMesh&&M!==E&&y.push(M)}),{root:c,torso:u,gun:E,legL:m.t,legR:_.t,kneeL:m.k,kneeR:_.k,armL:g.u,armR:v.u,foreL:g.f,foreR:v.f,dispose(){for(let M of y)M.geometry.dispose()}}}function wh(i,e,t,n){let s=Math.sin(e)*t;i.legL.rotation.x=s,i.legR.rotation.x=-s,i.kneeL.rotation.x=Math.max(0,-Math.cos(e))*t*1.3,i.kneeR.rotation.x=Math.max(0,Math.cos(e))*t*1.3,i.armL.rotation.x=-s*.8,i.foreL.rotation.x=-.25-t*.4,n?(i.armR.rotation.x=-Math.PI/2,i.foreR.rotation.x=0):(i.armR.rotation.x=s*.8,i.foreR.rotation.x=-.25-t*.4),i.torso.rotation.y=s*.12,i.torso.position.y=.95+Math.abs(Math.cos(e))*t*.04}var ii=[-450,-250,-50,150,350],bt=8,Hi=-450,yn=350,ro=440,Mn=-1,qd=ii.flatMap(i=>[i-10.5,i+10.5]).sort((i,e)=>i-e),He={x0:452,x1:600,z:520,hw:3.5},Sn={minX:-690,maxX:505,minZ:-690,maxZ:690},$t={x0:-640,x1:-100,z0:-620,z1:-580},st={spawn:{x:188,z:96,h:-Math.PI/2},save:{x:194,z:96},hospital:{x:-68,z:-110},police:{x:-272,z:-300},shop:{x:-64,z:96},dealer:{x:125,z:-100},marina:{x:415,z:520},casino:{x:376,z:-196},gang:{x:-575,z:205},airport:{x:-380,z:-475},plane:{x:-600,z:-600,h:Math.PI/2}},ls=[],$i=[{id:"colmado1",name:"Colmado La Esquina",type:"store",x:-200,z:164.5,fx:0,fz:-1,time:9,cash:[900,1800],stars:2},{id:"super1",name:"S\xFAper B\xE1varo",type:"store",x:200,z:-262.5,fx:0,fz:1,time:11,cash:[1500,2800],stars:2},{id:"colmado2",name:"Colmado Don Pepe",type:"store",x:-264.5,z:0,fx:1,fz:0,time:9,cash:[900,1800],stars:2},{id:"banco",name:"Banco del Este",type:"bank",x:-7,z:4,fx:-1,fz:0,time:26,cash:[18e3,3e4],stars:4}];function Yd(i){let e=S.time%34;return i==="z"?e<14?"g":e<17?"y":"r":e>=17&&e<31?"g":e>=31?"y":"r"}var kd={},v0=[],_0=[],vt=Km(20261202),Pt=(i,e)=>i+vt()*(e-i),Hd=i=>i[Math.floor(vt()*i.length)];function Gt(i,e){return i>He.x0&&i<He.x1&&Math.abs(e-He.z)<He.hw?.8:i<=ro?0:-(i-ro)*(3/160)}function y0(i,e){return i>He.x0&&i<He.x1-2&&Math.abs(e-He.z)<=He.hw-.5}function Ni(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new Xo(s);return n&&(o.wrapS=o.wrapT=en),o.colorSpace=vi,o.anisotropy=8,o}function ki(i,e,t,n,s,r){i.fillStyle=n,i.fillRect(0,0,e,t);for(let o=0;o<r;o++){let a=(vt()-.5)*s;i.fillStyle=a>0?`rgba(255,255,255,${a})`:`rgba(0,0,0,${-a})`,i.fillRect(vt()*e,vt()*t,1+vt()*2,1+vt()*2)}}function so(i,e){return Ni(512,512,t=>{let n=s=>vt()<.38?s?`rgb(255,${200+vt()*40|0},${120+vt()*60|0})`:`rgb(${200+vt()*40|0},225,255)`:"#000";if(e)t.fillStyle="#000",t.fillRect(0,0,512,512);else if(i==="hotel")ki(t,512,512,"#efe7d6",.08,3e3);else if(i==="glass"){let s=t.createLinearGradient(0,0,512,512);s.addColorStop(0,"#1b3a5a"),s.addColorStop(.5,"#3d6d93"),s.addColorStop(1,"#16304b"),t.fillStyle=s,t.fillRect(0,0,512,512)}else ki(t,512,512,"#f6f3ec",.06,2500);for(let s=0;s<8;s++)for(let r=0;r<8;r++){let o=r*64,a=s*64;if(i==="hotel"){if(e){t.fillStyle=n(!0),t.fillRect(o+10,a+12,44,34);continue}let l=t.createLinearGradient(o,a+12,o,a+46);l.addColorStop(0,"#2c4a63"),l.addColorStop(1,"#7aa3c2"),t.fillStyle=l,t.fillRect(o+10,a+12,44,34),t.fillStyle="#ffffff",t.fillRect(o+4,a+50,56,6),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=1.5,t.beginPath(),t.moveTo(o+4,a+38),t.lineTo(o+60,a+38),t.stroke();for(let c=0;c<8;c++)t.beginPath(),t.moveTo(o+6+c*7.5,a+38),t.lineTo(o+6+c*7.5,a+50),t.stroke()}else if(i==="glass"){if(e){t.fillStyle=n(!1),t.fillRect(o+2,a+2,60,60);continue}t.strokeStyle="#9fb6c8",t.lineWidth=2,t.strokeRect(o+1,a+1,62,62),t.fillStyle="rgba(255,255,255,0.06)",t.fillRect(o+2,a+2,30,60)}else{if(e){t.fillStyle=n(!0),t.fillRect(o+20,a+16,24,30);continue}t.fillStyle="#34536b",t.fillRect(o+20,a+16,24,30),t.fillStyle="#ffffff",t.fillRect(o+31,a+16,2,30),t.fillRect(o+20,a+30,24,2),t.fillStyle="#7a5230",t.fillRect(o+11,a+16,8,30),t.fillRect(o+45,a+16,8,30),t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(o+18,a+46,28,3)}}})}var ot=null;function rS(){ot={},ot.asphalt=Ni(256,256,(i,e,t)=>ki(i,e,t,"#3a3d42",.18,9e3)),ot.road=Ni(256,512,(i,e,t)=>{ki(i,e,t,"#3a3d42",.18,14e3),i.fillStyle="#e8e8e8",i.fillRect(8,0,4,t),i.fillRect(e-12,0,4,t),i.fillStyle="#e6b800",i.fillRect(e/2-6,0,4,t),i.fillRect(e/2+2,0,4,t)}),ot.inter=Ni(256,256,(i,e,t)=>{ki(i,e,t,"#3a3d42",.18,9e3),i.fillStyle="rgba(235,235,235,0.9)";for(let n=0;n<8;n++)i.fillRect(20+n*28,4,14,26),i.fillRect(20+n*28,t-30,14,26),i.fillRect(4,20+n*28,26,14),i.fillRect(e-30,20+n*28,26,14)},!1),ot.sidewalk=Ni(128,128,(i,e,t)=>{ki(i,e,t,"#b9b5ad",.12,2500),i.strokeStyle="rgba(0,0,0,0.18)",i.lineWidth=2,i.strokeRect(0,0,e,t),i.beginPath(),i.moveTo(e/2,0),i.lineTo(e/2,t),i.moveTo(0,t/2),i.lineTo(e,t/2),i.stroke()}),ot.grass=Ni(256,256,(i,e,t)=>{ki(i,e,t,"#3f7d2c",.25,16e3);for(let n=0;n<300;n++)i.fillStyle=`rgba(${90+vt()*40|0},${140+vt()*50|0},60,0.5)`,i.fillRect(vt()*e,vt()*t,1,4)}),ot.lawn=Ni(256,256,(i,e,t)=>{ki(i,e,t,"#4b8f33",.22,14e3),i.fillStyle="rgba(255,255,255,0.05)",i.fillRect(0,0,e/2,t)}),ot.sand=Ni(256,256,(i,e,t)=>ki(i,e,t,"#e9d8b0",.18,18e3)),ot.runway=Ni(512,256,(i,e,t)=>{ki(i,e,t,"#2f3134",.15,12e3),i.fillStyle="#f0f0f0",i.fillRect(0,10,e,5),i.fillRect(0,t-15,e,5),i.fillRect(40,t/2-3,180,6),i.fillRect(296,t/2-3,180,6)}),ot.parking=Ni(128,128,(i,e,t)=>{ki(i,e,t,"#45484d",.15,3e3),i.fillStyle="#eee",i.fillRect(0,0,3,t*.45),i.fillRect(0,t*.55,3,t*.45)}),ot.concrete=Ni(128,128,(i,e,t)=>ki(i,e,t,"#a7a39c",.15,2500)),ot.wood=Ni(128,128,(i,e,t)=>{ki(i,e,t,"#8a6440",.15,2e3),i.fillStyle="rgba(0,0,0,0.25)";for(let n=0;n<8;n++)i.fillRect(0,n*16,e,2)}),ot.thatch=Ni(128,128,(i,e,t)=>{ki(i,e,t,"#9b7a45",.25,3e3),i.strokeStyle="rgba(60,40,15,0.5)";for(let n=0;n<60;n++){i.beginPath();let s=vt()*e;i.moveTo(s,vt()*t),i.lineTo(s+vt()*4-2,vt()*t),i.stroke()}}),ot.pool=Ni(128,128,(i,e,t)=>{i.fillStyle="#29b6d6",i.fillRect(0,0,e,t),i.strokeStyle="rgba(255,255,255,0.35)",i.lineWidth=2;for(let n=0;n<12;n++)i.beginPath(),i.arc(vt()*e,vt()*t,6+vt()*12,0,Math.PI*1.2),i.stroke()}),ot.hotel=so("hotel",!1),ot.hotelE=so("hotel",!0),ot.glass=so("glass",!1),ot.glassE=so("glass",!0),ot.house=so("house",!1),ot.houseE=so("house",!0)}var or=null;function oS(){let i=(t,n,s={})=>{let r=new Ye({map:t,emissiveMap:n,emissive:16777215,emissiveIntensity:0,roughness:.8,...s});return v0.push(r),r};or={hotel:i(ot.hotel,ot.hotelE),glass:i(ot.glass,ot.glassE,{roughness:.12,metalness:.75}),roof:new Ye({map:ot.concrete,roughness:.95}),tile:new Ye({color:11817770,roughness:.85}),thatch:new Ye({map:ot.thatch,roughness:1}),wood:new Ye({map:ot.wood,roughness:.9}),road:new Ye({map:ot.road,roughness:.92}),inter:new Ye({map:ot.inter,roughness:.92}),asphalt:new Ye({map:ot.asphalt,roughness:.92}),sidewalk:new Ye({map:ot.sidewalk,roughness:.9}),lawn:new Ye({map:ot.lawn,roughness:1}),parking:new Ye({map:ot.parking,roughness:.9}),runway:new Ye({map:ot.runway,roughness:.9}),pool:new Ye({map:ot.pool,roughness:.45,metalness:.1,emissive:675174,emissiveIntensity:.25}),cRed:new Ye({color:11022884,roughness:.7,metalness:.3}),cBlue:new Ye({color:2051724,roughness:.7,metalness:.3}),cGreen:new Ye({color:2976318,roughness:.7,metalness:.3}),gold:new Ye({color:13934615,roughness:.3,metalness:1})},["#ffd1dc","#bde0fe","#caffbf","#fff3b0","#ffc8a2","#e0c3fc","#ffffff"].forEach((t,n)=>{or["house"+n]=i(ot.house,ot.houseE,{color:new Ue(t)})})}function Is(i,e){return i[e]||(i[e]={pos:[],nor:[],uv:[]})}function Gd(i,e,t,n,s,r,o){let a=i.pos,l=i.nor,c=i.uv,h=[[e,o[0]],[t,o[1]],[n,o[2]],[e,o[0]],[n,o[2]],[s,o[3]]];for(let[f,u]of h)a.push(f[0],f[1],f[2]),l.push(r[0],r[1],r[2]),c.push(u[0],u[1])}function Ps(i,e,t,n,s,r,o,a,l,c){Gd(i,e,t,n,s,r,[[o,a],[l,a],[l,c],[o,c]])}function Zi(i,e,t,n,s,r,o,a=4){Ps(Is(i,e),[t,o,r],[s,o,r],[s,o,n],[t,o,n],[0,1,0],t/a,-r/a,s/a,-n/a)}function gi(i,e,t,n,s,r,o,a,l=0,c=32,h=28){let f=Is(i,e),u=Is(i,t),d=n-r/2,g=n+r/2,v=s-o/2,p=s+o/2,m=l+a,_=l/h,E=m/h;Ps(f,[d,l,p],[g,l,p],[g,m,p],[d,m,p],[0,0,1],0,_,r/c,E),Ps(f,[g,l,v],[d,l,v],[d,m,v],[g,m,v],[0,0,-1],0,_,r/c,E),Ps(f,[g,l,p],[g,l,v],[g,m,v],[g,m,p],[1,0,0],0,_,o/c,E),Ps(f,[d,l,v],[d,l,p],[d,m,p],[d,m,v],[-1,0,0],0,_,o/c,E),Ps(u,[d,m,p],[g,m,p],[g,m,v],[d,m,v],[0,1,0],d/8,p/8,g/8,v/8)}var Ah=new L,Rh=new L,g0=new je;function aS(i,e,t,n){let s=t.index?t.toNonIndexed():t,r=Is(i,e),o=s.attributes.position,a=s.attributes.normal,l=s.attributes.uv;g0.getNormalMatrix(n);for(let c=0;c<o.count;c++)Ah.fromBufferAttribute(o,c).applyMatrix4(n),r.pos.push(Ah.x,Ah.y,Ah.z),Rh.fromBufferAttribute(a,c).applyMatrix3(g0).normalize(),r.nor.push(Rh.x,Rh.y,Rh.z),r.uv.push(l?l.getX(c):0,l?l.getY(c):0)}function x0(i,e={shadow:!0,hit:!0}){for(let t in i){let n=i[t];if(!n.pos.length)continue;let s=new Ct;s.setAttribute("position",new qe(n.pos,3)),s.setAttribute("normal",new qe(n.nor,3)),s.setAttribute("uv",new qe(n.uv,2)),s.computeBoundingSphere(),s.computeBoundingBox();let r=new oe(s,or[t]);r.castShadow=!!e.shadow,r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.updateMatrix(),S.scene.add(r),e.hit&&S.buildingMeshes.push(r)}}var Vd=[],Wd=[],Xd=[];function ci(i,e,t=1){Vd.push({x:i,z:e,s:t*Pt(.8,1.25),r:vt()*6.28}),os(i,e,.45,8)}function Ui(i,e,t,n,s,r,o,a="roof"){gi(i,e,a,t,n,s,r,o),rs(t-s/2,n-r/2,t+s/2,n+r/2,o),o>12&&vt()<.75&&gi(i,"roof","roof",t+Pt(-s/5,s/5),n+Pt(-r/5,r/5),Pt(3,7),Pt(3,7),Pt(2,3.5),o)}var lS=new es(1,1,4,1).rotateY(Math.PI/4);function M0(i,e,t,n,s,r,o,a){let l=new Ke().compose(new L(t,o+a/2,n),new si,new L(s/Math.SQRT2*1.08,a,r/Math.SQRT2*1.08));aS(i,e,lS,l)}function S0(i,e,t,n,s){Zi(i,"sidewalk",e-2,t-2,n+2,s+2,.1,4),Zi(i,"pool",e,t,n,s,.12,8)}function cS(i,e,t,n,s,r){Zi(i,"parking",e,t,n,s,.1,5);let o=Math.floor((s-t)/14);for(let a=0;a<o;a++){let l=t+7+a*14;for(let c=e+4;c<n-3;c+=5)vt()<.2&&ls.push({x:c,z:l,h:vt()<.5?0:Math.PI,spec:Hd(r)})}}function Bn(i,e,t,n,s,r,o,a="#111",l="#fff",c=.6){let h=Ni(512,128,(u,d,g)=>{u.fillStyle=a,u.fillRect(0,0,d,g),u.fillStyle=l,u.font="bold 64px Impact, Arial Black, sans-serif",u.textAlign="center",u.textBaseline="middle";let v=64;for(;u.measureText(i).width>d-30&&v>20;)v-=4,u.font=`bold ${v}px Impact, Arial Black, sans-serif`;u.fillText(i,d/2,g/2+4)},!1),f=new oe(new tn(s,r),new Ye({map:h,emissiveMap:h,emissive:16777215,emissiveIntensity:c,roughness:.6}));return f.position.set(e,t,n),f.rotation.y=o,S.scene.add(f),f}function Bd(i,e,t,n,s,r){let{x:o,z:a,fx:l,fz:c}=e,h=-c,f=l,u=(m,_)=>[o+l*m+h*_,a+c*m+f*_],d=l!==0,g=(m,_,E,y,M,b,x,T=0,P=!0)=>{let[R,I]=u(E,y),U=d?b:M,O=d?M:b;gi(i,m,_,R,I,U,O,x,T),P&&rs(R-U/2,I-O/2,R+U/2,I+O/2,x+T)};g(t,"roof",-8,0,14,8,5),g(n,n,-2.3,0,14,3.6,.15,3.2,!1),g("wood","wood",-2,0,4.2,.8,1);for(let m of[-6.6,6.6]){let[_,E]=u(-.7,m);gi(i,"wood","wood",_,E,.2,.2,3.2),os(_,E,.15,3)}let[v,p]=u(-3.95,0);Bn(e.name.toUpperCase(),v,4.2,p,9,1.3,Math.atan2(l,c),s,r,.9),e.clerkPos=u(-3.1,0)}function hS(i,e){let{x:t,z:n}=e;Ui(i,"hotel",t+15,n,26,30,14),gi(i,"gold","gold",t+15,n,27,31,.8,14),gi(i,"sidewalk","sidewalk",t+.5,n,3,16,.35);for(let s of[-7,-3.5,3.5,7])gi(i,"gold","gold",t+1.2,n+s,.7,.7,9),os(t+1.2,n+s,.4,9);gi(i,"gold","gold",t+1.2,n,1.2,17,.8,9),Bn("BANCO DEL ESTE",t+1.95-.05,11.2,n,16,2.6,-Math.PI/2,"#0f3d2e","#ffd700",1)}var uS=[{x:-200,z:200,build(i){Bd(i,$i[0],"house2","cRed","#c8102e","#ffffff"),ci(-230,190),ci(-170,230)}},{x:200,z:-300,build(i){Bd(i,$i[1],"house4","cBlue","#0b5fa5","#ffffff"),ci(230,-300),ci(170,-330)}},{x:-300,z:0,build(i){Bd(i,$i[2],"house3","cGreen","#1b7a3a","#fff3b0"),ci(-300,30)}},{x:0,z:0,build(i){hS(i,$i[3]);for(let[e,t]of[[-20,-30],[-20,38],[40,-30],[40,38]])ci(e,t)}},{x:210,z:100,build(i){Ui(i,"house6",215,96,26,22,8,"roof"),gi(i,"wood","wood",215,96,28,24,.6,8),S0(i,232,68,246,86);for(let[e,t]of[[200,70],[240,120],[230,60],[245,100],[205,125]])ci(e,t);Bn("CASA",201.9,6,96,6,1.5,-Math.PI/2,"#0b3d91"),Zi(i,"parking",176,64,196,84,.1,5),ls.push({x:184,z:74,h:0,spec:"aston"})}},{x:100,z:-110,build(i){Ui(i,"glass",85,-104,40,30,8),Zi(i,"parking",110,-150,141,-60,.1,5),Bn("SUPERCARROS PUNTA CANA",105.1,6,-104,26,4,Math.PI/2,"#c8102e");for(let[e,t]of[[60,-140],[60,-65],[100,-140]])ci(e,t);[["veloce",-92],["porsa",-106],["mustango",-120],["ferrino",-134],["lambora",-148]].forEach(([e,t])=>ls.push({x:125,z:t,h:Math.PI/2,spec:e})),[["aston",-92],["rango",-106],["tacona",-120],["lambora",-134]].forEach(([e,t])=>ls.push({x:136,z:t,h:Math.PI/2,spec:e}))}},{x:-100,z:96,build(i){Ui(i,"roof",-80,96,18,14,5),Bn("ARMER\xCDA",-70.9,4,96,8,2,Math.PI/2,"#8b0000"),ci(-120,70),ci(-120,125)}},{x:-110,z:-110,build(i){Ui(i,"hotel",-100,-110,40,30,18),Bn("HOSPITAL \u271A",-79.9,14,-110,16,4,Math.PI/2,"#ffffff","#d00000"),Zi(i,"parking",-140,-150,-122,-70,.1,5)}},{x:-310,z:-300,build(i){Ui(i,"hotel",-310,-300,36,24,10),Bn("POLIC\xCDA NACIONAL",-291.9,8,-300,18,3,Math.PI/2,"#0b3d91"),Zi(i,"parking",-290,-345,-262,-255,.1,5),ls.push({x:-280,z:-335,h:Math.PI/2,spec:"police"},{x:-280,z:-265,h:Math.PI/2,spec:"police"})}},{x:400,z:-200,build(i){Ui(i,"glass",405,-196,44,60,16),gi(i,"gold","gold",405,-196,46,62,1.2,16),gi(i,"gold","gold",382.4,-196,1,12,7,0),Bn("CASINO CARIBE",382.8,12,-196,30,6,-Math.PI/2,"#3b0a57","#ffd700",1.2);for(let e of[-235,-157])for(let t of[370,390,410,430])ci(t,e)}},{x:400,z:500,build(i){Ui(i,"house4",395,470,16,12,5),Bn("MARINA CAP CANA",395,4,476.1,10,2,0,"#0b5fa5");for(let[e,t]of[[375,500],[375,540],[430,480],[430,560]])ci(e,t)}},{x:-560,z:230,build(i){Ui(i,"roof",-595,190,24,30,9),Ui(i,"roof",-560,235,30,16,9);let e=(t,n,s,r,o)=>{gi(i,t,t,n,s,r,o,2.6),rs(n-r/2,s-o/2,n+r/2,s+o/2,2.6)};e("cRed",-550,175,12,2.5),e("cBlue",-600,225,2.5,12),e("cGreen",-540,215,12,2.5),e("cBlue",-550,178,12,2.5),Zi(i,"asphalt",-612,159,-536,249,.1,8)}}];function dS(i,e,t,n,s,r){let a=e+7,l=t-7,c=n+7,h=s-7,f=l-a,u=h-c,d=(a+l)/2,g=(c+h)/2;if(f<12||u<12)return;let v=vt(),p;if(r==="downtown"?p=v<.72?"tower":v<.86?"plaza":"parking":r==="resort"?p=v<.8?"hotel":"park":p=v<.55?"houses":v<.7?"park":v<.85?"parking":"midrise",p==="tower"){let m=Pt(22,Math.min(42,f)),_=Pt(22,Math.min(42,u)),E=Pt(40,115),y=d+Pt(-(f-m)/2,(f-m)/2),M=g+Pt(-(u-_)/2,(u-_)/2),b=vt()<.6?"glass":"hotel";Ui(i,b,y,M,m,_,E),E>70&&vt()<.6&&gi(i,b,"roof",y,M,m*.6,_*.6,14,E),f-m>10&&ci(a+3,c+3)}else if(p==="hotel"){let m=Pt(22,Math.min(36,f)),_=Pt(34,Math.min(70,u)),E=Pt(15,34),y=a+m/2+1,M=g+Pt(-(u-_)/2,(u-_)/2);Ui(i,Hd(["hotel","hotel","house6","house1"]),y,M,m,_,E);let b=y+m/2+4;l-b>12&&S0(i,b,g-10,Math.min(l-2,b+14),g+10);for(let x=0;x<4;x++)ci(Pt(a,l),vt()<.5?c+1:h-1)}else if(p==="midrise"){let m=Pt(18,Math.min(36,f)),_=Pt(18,Math.min(36,u)),E=Pt(10,22);Ui(i,Hd(["hotel","house0","house1","house3"]),d,g,m,_,E),ci(a+2,c+2),ci(l-2,h-2)}else if(p==="houses"){let m=f/2,_=u/2;for(let E=0;E<2;E++)for(let y=0;y<2;y++){let M=a+m*(E+.5),b=c+_*(y+.5),x=Pt(10,Math.min(17,m-6)),T=Pt(10,Math.min(17,_-6)),P=vt()<.6?4:7.5,R=M+Pt(-2,2),I=b+Pt(-2,2),U="house"+Math.floor(vt()*7);vt()<.55?(gi(i,U,"roof",R,I,x,T,P),rs(R-x/2,I-T/2,R+x/2,I+T/2,P),M0(i,"tile",R,I,x,T,P,Pt(2,3.5))):Ui(i,U,R,I,x,T,P),ci(M+(m/2-2)*(vt()<.5?1:-1),b+(_/2-2)*(vt()<.5?1:-1))}}else if(p==="park"||p==="plaza"){p==="plaza"&&Zi(i,"sidewalk",a,c,l,h,.1,4);let m=6+Math.floor(vt()*8);for(let _=0;_<m;_++)ci(Pt(a,l),Pt(c,h));p==="plaza"&&(gi(i,"roof","pool",d,g,8,8,.8),rs(d-4,g-4,d+4,g+4,.8))}else p==="parking"&&cS(i,a,c,l,h,["sedan","sedan","taxi","tacona","sedan","rango","mustango","ferrino","aston","porsa","lambora","tacona","veloce"])}function b0(){rS(),oS();let i=S.scene,e=new Ye({map:ot.grass,roughness:1});ot.grass.repeat.set(1140/8,1390/8);let t=new Ye({color:7168592,roughness:1}),n=new oe(new Be(1140,6,1390),[t,t,e,t,t,t]);n.position.set(-130,-3,0),n.receiveShadow=!0,i.add(n),S.buildingMeshes.push(n);let s=new tn(200,1600,40,1).rotateX(-Math.PI/2);s.translate(540,0,0);let r=s.attributes.position,o=[];for(let M=0;M<r.count;M++){let b=r.getX(M);r.setY(M,Gt(b,0));let x=Pd(470,500,b);o.push(1-x*.35,1-x*.35,1-x*.3)}s.setAttribute("color",new qe(o,3)),s.computeVertexNormals(),ot.sand.repeat.set(200/8,1600/8);let a=new oe(s,new Ye({map:ot.sand,vertexColors:!0,roughness:1}));a.receiveShadow=!0,i.add(a),S.buildingMeshes.push(a);let l={},c=(M,b,x)=>{let T=Is(l,"road");Gd(T,[M-bt,.05,x],[M+bt,.05,x],[M+bt,.05,b],[M-bt,.05,b],[0,1,0],[[0,x/32],[1,x/32],[1,b/32],[0,b/32]])},h=(M,b,x)=>{let T=Is(l,"road");Gd(T,[b,.05,M+bt],[x,.05,M+bt],[x,.05,M-bt],[b,.05,M-bt],[0,1,0],[[0,b/32],[0,x/32],[1,x/32],[1,b/32]])};for(let M of ii)c(M,Hi-bt,yn+bt),h(M,Hi-bt,yn+bt);c(-250,-620,Hi-bt);for(let M of ii)for(let b of ii)Ps(Is(l,"inter"),[M-bt,.08,b+bt],[M+bt,.08,b+bt],[M+bt,.08,b-bt],[M-bt,.08,b-bt],[0,1,0],0,0,1,1);Ps(Is(l,"runway"),[$t.x0,.06,$t.z1],[$t.x1,.06,$t.z1],[$t.x1,.06,$t.z0],[$t.x0,.06,$t.z0],[0,1,0],$t.x0/64,0,$t.x1/64,1),Zi(l,"sidewalk",-640,-580,-258,-540,.07,6),Zi(l,"sidewalk",-242,-580,-100,-560,.07,6);let f=[-690,-450,-250,-50,150,350,440],u=[-690,-450,-250,-50,150,350,690],d=M=>ii.includes(M),g={};for(let M=0;M<f.length-1;M++)for(let b=0;b<u.length-1;b++){let x=f[M],T=f[M+1],P=u[b],R=u[b+1],I=x+(d(x)?bt:0),U=T-(d(T)?bt:0),O=P+(d(P)?bt:0),D=R-(d(R)?bt:0);if(b===0&&T<=-50)continue;Zi(l,"sidewalk",I,O,U,D,.06,4),Zi(l,"lawn",I+5,O+5,U-5,D-5,.09,8);let k=I>=358?"resort":x>=-250&&T<=150&&P>=-250&&R<=150?"downtown":"res",X=Math.max(1,Math.round((U-I)/90)),B=Math.max(1,Math.round((D-O)/90)),ee=(U-I)/X,H=(D-O)/B;for(let Z=0;Z<X;Z++)for(let Q=0;Q<B;Q++){let Me=I+Z*ee,Ie=Me+ee,Y=O+Q*H,K=Y+H,re=uS.find(ue=>ue.x>Me&&ue.x<Ie&&ue.z>Y&&ue.z<K);if(re){re.built||(re.built=!0,re.build(g));continue}dS(g,Me,Ie,Y,K,k)}}for(let M=0;M<4;M++){let b=-440+M*40;gi(g,"glass","roof",b,-515,40,40,9),M0(g,"thatch",b,-515,40,42,9,13)}rs(-460,-535,-300,-495,22),Bn("AEROPUERTO INTERNACIONAL PUNTA CANA",-380,7,-494.6,40,3.5,0,"#5a3d1e","#fff3d6"),Ui(g,"roof",-570,-515,44,36,14),gi(g,"hotel","roof",-480,-520,12,12,26),gi(g,"glass","roof",-480,-520,16,16,6,26),rs(-488,-528,-472,-512,32);let v=new oe(new Be(He.x1-He.x0,.4,He.hw*2),or.wood);v.position.set((He.x0+He.x1)/2,.6,He.z),v.receiveShadow=!0,v.castShadow=!0,i.add(v),S.buildingMeshes.push(v);for(let M=He.x0+15;M<He.x1;M+=12)for(let b of[-1,1]){let x=new oe(new Lt(.2,.2,4),or.wood);x.position.set(M,-1,He.z+b*(He.hw-.2)),i.add(x)}S.boats=[];for(let[M,b,x,T]of[[592,507,0,16777215],[588,533,Math.PI,1120295]]){let P=d0(T);P.position.set(M,Mn-.4,b),P.rotation.y=x+Math.PI/2,i.add(P),S.boats.push(P),rs(M-6,b-2,M+6,b+2,3)}ls.push({x:530,z:513.8,h:Math.PI/2,spec:"lancha"},{x:548,z:514.8,h:Math.PI/2,spec:"jetski"},{x:534,z:526.2,h:Math.PI/2,spec:"lancha"},{x:556,z:525.2,h:Math.PI/2,spec:"jetski"},{x:512,z:-205,h:Math.PI/2,spec:"jetski"},{x:514,z:262,h:Math.PI/2,spec:"jetski"},{x:516,z:-430,h:Math.PI/2,spec:"lancha"}),x0(l,{shadow:!1,hit:!0}),x0(g,{shadow:!0,hit:!0});for(let M=-680;M<680;M+=Pt(9,16))Math.abs(M-He.z)<14||Wd.push({x:Pt(452,482),z:M,r:vt()*6});let p=(M,b)=>{Xd.push({x:M,z:b}),os(M,b,.25,6)};for(let M of ii)for(let b=Hi;b<=yn;b+=40){let x=!1;for(let T of ii)Math.abs(b-T)<16&&(x=!0);x||(p(M-9.3,b),p(M+9.3,b),p(b,M-9.3),p(b,M+9.3))}for(let M=-690;M<690;M+=Pt(6,14)){let b=Pt(443,470);Math.abs(M-He.z)<8||ci(b,M,1.1)}let m={z:[],x:[]};for(let M of ii)for(let b of ii){m.z.push([M+9.6,b+9.6],[M-9.6,b-9.6]),m.x.push([M-9.6,b+9.6],[M+9.6,b-9.6]);for(let[x,T]of[[M+9.6,b+9.6],[M-9.6,b-9.6],[M-9.6,b+9.6],[M+9.6,b-9.6]])os(x,T,.2,5)}let _=[],E=[],y=(M,b)=>$i.some(x=>Math.hypot(x.x-M,x.z-b)<10)||Math.hypot(M-st.shop.x,b-st.shop.z)<8;for(let M of ii)for(let b=Hi+20;b<=yn;b+=40){let x=!1;for(let T of ii)Math.abs(b-T)<18&&(x=!0);if(!x)for(let T of[-1,1]){let P=M+T*12.4;y(P,b)||(_.push([P,b,T>0?-Math.PI/2:Math.PI/2]),os(P,b,.5,1)),y(b,P)||(_.push([b,P,T>0?Math.PI:0]),os(b,P,.5,1)),vt()<.5&&(E.push([M+T*8.7,b+6]),os(M+T*8.7,b+6,.3,1))}}gS(m,_,E),fS(),pS(),mS(),xS()}function fS(){let i=new Lt(.16,.3,8,7,6).translate(0,4,0),e=i.attributes.position;for(let d=0;d<e.count;d++){let g=e.getY(d);e.setX(d,e.getX(d)+.02*g*g)}i.computeVertexNormals();let t=[];for(let d=0;d<9;d++){let g=new tn(1.3,4.6,2,6),v=g.attributes.position;for(let p=0;p<v.count;p++){let m=(v.getY(p)+2.3)/4.6,_=v.getX(p),E=Math.sin(m*Math.PI)*.9+.1;v.setXYZ(p,_*E,1.3*m-2.4*m*m-Math.abs(_*E)*.35,4.4*m)}g.rotateX(-.15*(d%2)),g.rotateY(d/9*Math.PI*2),g.translate(1.28,8,0),g.computeVertexNormals(),t.push(g)}let n=ai(t),s=ai([i.toNonIndexed(),n.index?n.toNonIndexed():n],!0),r=new Ye({color:9139029,roughness:1}),o=new Ye({color:4165423,roughness:.8,side:pi}),a=new Wi(s,[r,o],Vd.length),l=new Ke,c=new si,h=new L,f=new L,u=new Di;Vd.forEach((d,g)=>{u.set(0,d.r,0),c.setFromEuler(u),h.setScalar(d.s),f.set(d.x,Gt(d.x,d.z),d.z),l.compose(f,c,h),a.setMatrixAt(g,l)}),a.castShadow=!0,a.receiveShadow=!0,a.computeBoundingSphere(),S.scene.add(a)}function pS(){let i=new Lt(.06,.06,2.6).translate(0,1.3,0).toNonIndexed(),e=new es(1.8,.9,10,1,!0).translate(0,2.7,0).toNonIndexed(),t=new Be(.7,.25,1.9).translate(1.4,.25,0).toNonIndexed(),n=new Be(.7,.25,1.9).translate(-1.4,.25,0).toNonIndexed(),s=ai([i,e,ai([t,n])],!0),r=new Wi(s,[Et(14540253),new Ye({map:ot.thatch,side:pi,roughness:1}),Et(16777215)],Wd.length),o=new Ke,a=new Di,l=new si;Wd.forEach((c,h)=>{l.setFromEuler(a.set(0,c.r,0)),o.compose(new L(c.x,Gt(c.x,c.z),c.z),l,new L(1,1,1)),r.setMatrixAt(h,o)}),r.castShadow=!0,r.computeBoundingSphere(),S.scene.add(r)}function mS(){let i=new Lt(.09,.12,6).translate(0,3,0).toNonIndexed(),e=new Be(.5,.18,.9).translate(0,6,0).toNonIndexed(),t=ai([i,e],!0),n=new Ye({color:16774084,emissive:16765562,emissiveIntensity:0});_0.push(n);let s=new Wi(t,[Et(5593953,{metalness:.6,roughness:.4}),n],Xd.length),r=new Ke;Xd.forEach((o,a)=>{r.makeTranslation(o.x,0,o.z),s.setMatrixAt(a,r)}),s.computeBoundingSphere(),S.scene.add(s)}function gS(i,e,t){let n=new Ke,s=new si,r=new Di,o=new L(1,1,1),a=new L,l=Et(2830131,{metalness:.6,roughness:.45}),c=ai([new Lt(.1,.13,5.2).translate(0,2.6,0).toNonIndexed(),new Be(.42,1.25,.42).translate(0,5.6,0).toNonIndexed()]),h=i.z.concat(i.x),f=new Wi(c,l,h.length);h.forEach(([y,M],b)=>{n.makeTranslation(y,0,M),f.setMatrixAt(b,n)}),f.castShadow=!0,f.computeBoundingSphere(),S.scene.add(f);let u=new Nn(.15,8,6),d={r:[16719904,6],y:[16756736,5.6],g:[2162528,5.2]};for(let y of["z","x"])for(let M of["r","y","g"]){let b=new Ye({color:1118481,emissive:d[M][0],emissiveIntensity:.1});kd[y+M]=b;let x=new Wi(u,b,i[y].length*4),T=0;i[y].forEach(([P,R])=>{for(let[I,U]of[[.22,0],[-.22,0],[0,.22],[0,-.22]])n.makeTranslation(P+I,d[M][1],R+U),x.setMatrixAt(T++,n)}),x.computeBoundingSphere(),S.scene.add(x)}let g=[new Be(1.8,.08,.5).translate(0,.48,0),new Be(1.8,.4,.07).translate(0,.78,-.24)],v=[-.75,.75].map(y=>new Be(.07,.48,.45).translate(y,.24,0)),p=ai([ai(g.map(y=>y.toNonIndexed())),ai(v.map(y=>y.toNonIndexed()))],!0),m=new Wi(p,[Et(10119738,{roughness:.8}),l],e.length);e.forEach(([y,M,b],x)=>{s.setFromEuler(r.set(0,b,0)),n.compose(a.set(y,.06,M),s,o),m.setMatrixAt(x,n)}),m.castShadow=!0,m.computeBoundingSphere(),S.scene.add(m);let _=new Lt(.28,.24,.9,10).translate(0,.5,0),E=new Wi(_,Et(2976335,{roughness:.6}),Math.max(1,t.length));t.forEach(([y,M],b)=>{n.makeTranslation(y,.05,M),E.setMatrixAt(b,n)}),E.castShadow=!0,E.computeBoundingSphere(),S.scene.add(E)}function E0(){for(let i of["z","x"]){let e=Yd(i);for(let t of["r","y","g"])kd[i+t]&&(kd[i+t].emissiveIntensity=e===t?3.2:.06)}}var Ch={uTime:{value:0}},as,Ba;function xS(){let i=new tn(3200,3200,260,260).rotateX(-Math.PI/2),e=new Ye({color:16777215,roughness:.18,metalness:0,transparent:!0,opacity:.9,envMapIntensity:.3});e.onBeforeCompile=n=>{n.uniforms.uTime=Ch.uTime;let s=`uniform float uTime; varying vec3 vWPos;
      float wH(vec2 p){ return sin(p.x*0.045+uTime*1.1)*0.22 + sin(p.y*0.06-uTime*0.9)*0.16 + sin((p.x+p.y)*0.11+uTime*1.7)*0.07 + sin((p.x-p.y)*0.21+uTime*2.3)*0.03; }
    `;n.vertexShader=s+n.vertexShader.replace("#include <beginnormal_vertex>",`
        vec3 wpos0 = (modelMatrix * vec4(position,1.0)).xyz;
        float h0 = wH(wpos0.xz); float hx = wH(wpos0.xz+vec2(0.5,0.0)); float hz = wH(wpos0.xz+vec2(0.0,0.5));
        vec3 objectNormal = normalize(vec3(-(hx-h0)/0.5, 1.0, -(hz-h0)/0.5));`).replace("#include <begin_vertex>","vec3 transformed = vec3(position); transformed.y += h0;").replace("#include <fog_vertex>",`#include <fog_vertex>
 vWPos = wpos0;`),n.fragmentShader=`uniform float uTime; varying vec3 vWPos;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 q = vWPos.xz - vec2(-130.0, 0.0);
        vec2 dd = max(abs(q) - vec2(570.0, 695.0), 0.0);
        float dist = length(dd);
        vec3 shallow = vec3(0.02, 0.72, 0.70); vec3 mid = vec3(0.0, 0.42, 0.66); vec3 deep = vec3(0.01, 0.17, 0.38);
        vec3 wc = mix(shallow, mid, smoothstep(55.0, 160.0, dist));
        wc = mix(wc, deep, smoothstep(160.0, 600.0, dist));
        float foam = smoothstep(0.82, 1.0, sin(vWPos.x*0.5 + vWPos.z*0.05 + uTime*1.8)*0.5+0.5) * (1.0 - smoothstep(52.0, 64.0, dist)) * step(40.0, dist);
        diffuseColor.rgb = wc + foam * 0.45;
        diffuseColor.a = mix(0.82, 0.98, smoothstep(50.0, 200.0, dist));`)},as=new oe(i,e),as.position.y=Mn,as.receiveShadow=!0,S.scene.add(as);let t=new na(1500,4e4,64,1).rotateX(-Math.PI/2);Ba=new oe(t,new Ye({color:671590,roughness:.3,envMapIntensity:.5})),Ba.position.y=Mn-.25,S.scene.add(Ba)}function T0(i){let e=S.scene,t=new io;t.scale.setScalar(3e3),e.add(t),t.material.uniforms.skyGain={value:.5},t.material.fragmentShader=`uniform float skyGain;
`+t.material.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( min( texColor * skyGain, vec3( 1.9 ) ), 1.0 );");let n=t.material.uniforms;n.turbidity.value=1.6,n.rayleigh.value=3.2,n.mieCoefficient.value=.003,n.mieDirectionalG.value=.86,n.cloudCoverage&&(n.cloudCoverage.value=.28,n.cloudDensity.value=.4);let s=new ua(16777215,3);s.castShadow=!0;let r=S.quality==="ultra"?4096:S.quality==="media"?1024:2048;s.shadow.mapSize.set(r,r);let o=S.quality==="ultra"?120:90,a=s.shadow.camera;a.left=-o,a.right=o,a.top=o,a.bottom=-o,a.near=1,a.far=700,s.shadow.bias=-4e-4,s.shadow.normalBias=.06,e.add(s,s.target);let l=new aa(13625599,7035450,1);e.add(l);let c=new Ct,h=[];for(let U=0;U<1500;U++){let O=Math.random()*Math.PI*2,D=Math.random()*Math.PI*.48;h.push(Math.cos(O)*Math.sin(D)*1400,Math.cos(D)*1400,Math.sin(O)*Math.sin(D)*1400)}c.setAttribute("position",new qe(h,3));let f=new kr({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),u=new Ys(c,f);u.frustumCulled=!1,e.add(u);let d=new jr(i),g=new Xs,v=new io;v.material=t.material,v.scale.setScalar(1e3),g.add(v);let p=null,m=-99;e.fog=new ko(13623790,380,2600);let _=new L,E=new L,y=new Ue(12179182),M=new Ue(1055792),b=new Ue(15181690),x=new Ue(16761994),T=new Ue(16774890),P=new Ue(9414911),R=new Ue;function I(U,O,D){let k=Math.sin((U-6)/12*Math.PI)*72,X=U/24*Math.PI*2;_.setFromSphericalCoords(1,Jr.degToRad(90-k),X),n.sunPosition.value.copy(_),n.time&&(n.time.value=D);let B=Pd(-8,12,k),ee=1-Math.min(1,Math.abs(k)/18);S.night=1-B,t.position.copy(O),u.position.copy(O);let H=k>-2?_:E.set(-_.x,Math.abs(_.y)+.3,-_.z).normalize();s.position.set(O.x+H.x*300,O.y+H.y*300,O.z+H.z*300),s.target.position.copy(O),s.intensity=B*1.75+(1-B)*.55,R.copy(T).lerp(x,ee*B),B<.5&&R.lerp(P,1-B*2),s.color.copy(R),l.intensity=.75-B*.3,l.color.setHex(B>.5?13625599:7308984),i.toneMappingExposure=.8,n.skyGain.value=.3+(1-B)*.6,f.opacity=et((1-B)*1.6-.6,0,1),R.copy(M).lerp(y,B).lerp(b,ee*.45*B+ee*.2),e.fog.color.copy(R),e.environmentIntensity=.15+B*.2;for(let Z of v0)Z.emissiveIntensity=S.night*1.1;for(let Z of _0)Z.emissiveIntensity=S.night*3;bh.emissiveIntensity=.6+S.night*2.4,za.emissiveIntensity=.8+S.night*1.2,Ch.uTime.value=D,as&&(as.position.x=Math.round(O.x/50)*50,as.position.z=Math.round(O.z/50)*50,Ba.position.x=as.position.x,Ba.position.z=as.position.z),Math.abs(U-m)>.25&&(p&&p.dispose(),p=d.fromScene(g,0,1,2e3),e.environment=p.texture,m=U,o0(p.texture,.25+B*.5),or.glass.envMap=p.texture,or.glass.envMapIntensity=.35+B*.65)}return{update:I,sun:s}}var at=null,on=null,ka=null,ho=null,oo,ao,Ha,ar,lo,Ga,Va,Wa,co,kn=!1;function w0(){if(at){at.state==="suspended"&&at.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(i)try{at=new i,on=at.createGain(),on.gain.value=.45,on.connect(at.destination),ka=at.createBuffer(1,at.sampleRate*2,at.sampleRate);let e=ka.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;ar=at.createBiquadFilter(),ar.type="lowpass",ar.frequency.value=700,Ha=at.createGain(),Ha.gain.value=0,oo=at.createOscillator(),oo.type="sawtooth",oo.frequency.value=50,ao=at.createOscillator(),ao.type="square",ao.frequency.value=25;let t=at.createGain();t.gain.value=.4,oo.connect(ar),ao.connect(t),t.connect(ar),ar.connect(Ha),Ha.connect(on),oo.start(),ao.start(),co=at.createOscillator(),co.type="sawtooth",co.frequency.value=30;let n=at.createBiquadFilter();n.type="lowpass",n.frequency.value=400,Wa=at.createGain(),Wa.gain.value=0,co.connect(n),n.connect(Wa),Wa.connect(on),co.start(),lo=at.createOscillator(),lo.type="triangle",lo.frequency.value=700,Ga=at.createGain(),Ga.gain.value=0,lo.connect(Ga),Ga.connect(on),lo.start();let s=at.createBufferSource();s.buffer=ka,s.loop=!0;let r=at.createBiquadFilter();r.type="bandpass",r.frequency.value=1900,r.Q.value=6,ho=at.createGain(),ho.gain.value=0,s.connect(r),r.connect(ho),ho.connect(on),s.start();let o=at.createBufferSource();o.buffer=ka,o.loop=!0;let a=at.createBiquadFilter();a.type="lowpass",a.frequency.value=350,Va=at.createGain(),Va.gain.value=0,o.connect(a),a.connect(Va),Va.connect(on),o.start()}catch(e){console.warn("Audio no disponible",e),at=null}}function cs(i,e,t,n="lowpass",s=1){let r=at.currentTime,o=at.createBufferSource();o.buffer=ka;let a=at.createBiquadFilter();a.type=n,a.frequency.value=e,a.Q.value=s;let l=at.createGain();l.gain.setValueAtTime(t,r),l.gain.exponentialRampToValueAtTime(.001,r+i),o.connect(a),a.connect(l),l.connect(on),o.start(r,Math.random()*1,i+.05)}function Fi(i,e,t,n="sine",s=0,r=0){let o=at.currentTime+s,a=at.createOscillator();a.type=n,a.frequency.setValueAtTime(i,o),r&&a.frequency.exponentialRampToValueAtTime(Math.max(20,i*r),o+e);let l=at.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(t,o+.02),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(on),a.start(o),a.stop(o+e+.05)}function gt(i,e=1){if(!(!at||kn||e<=.01))switch(e=Math.min(1,e),i){case"shot":cs(.18,1800,.9*e),Fi(140,.08,.4*e,"square",0,.4);break;case"smg":cs(.1,2200,.6*e);break;case"rifle":cs(.16,1400,.9*e),Fi(110,.1,.4*e,"square",0,.3);break;case"shotgun":cs(.4,900,1*e),Fi(80,.2,.6*e,"square",0,.3);break;case"punch":cs(.08,500,.5*e);break;case"explosion":cs(1.6,300,1*e),Fi(60,1,.8*e,"sine",0,.3);break;case"crash":cs(.35,700,.8*e,"bandpass",.8);break;case"hit":cs(.06,3e3,.3*e,"highpass");break;case"horn":Fi(400,.4,.25*e,"square"),Fi(500,.4,.2*e,"square");break;case"pickup":Fi(880,.12,.3*e,"triangle"),Fi(1320,.18,.3*e,"triangle",.08);break;case"empty":Fi(1200,.04,.15*e,"square");break;case"reload":Fi(600,.05,.2*e,"square"),Fi(400,.05,.2*e,"square",.15);break;case"door":cs(.12,300,.4*e);break;case"mission":[523,659,784,1046].forEach((t,n)=>Fi(t,.35,.25*e,"triangle",n*.13));break;case"fail":[392,330,262].forEach((t,n)=>Fi(t,.45,.25*e,"sawtooth",n*.18));break;case"cash":Fi(1568,.1,.2*e,"square"),Fi(2093,.25,.2*e,"square",.08);break}}function lr(i,e,t=!1){if(!at)return;let n=at.currentTime,s=kn?0:i&&!t?.12:0;Ha.gain.setTargetAtTime(s,n,.1),oo.frequency.setTargetAtTime(45+e*160,n,.05),ao.frequency.setTargetAtTime(22+e*80,n,.05),ar.frequency.setTargetAtTime(400+e*1600,n,.05),Wa.gain.setTargetAtTime(kn?0:i&&t?.18:0,n,.2),co.frequency.setTargetAtTime(25+e*60,n,.1)}function A0(i,e){if(!at)return;let t=at.currentTime;Ga.gain.setTargetAtTime(kn?0:i*.06,t,.1),lo.frequency.setTargetAtTime(Math.sin(e*3)>0?960:720,t,.05)}function R0(i){!at||!ho||ho.gain.setTargetAtTime(kn?0:i*.35,at.currentTime,.06)}function C0(i){at&&Va.gain.setTargetAtTime(kn?0:i*.25,at.currentTime,.5)}function P0(){return kn=!kn,on&&(on.gain.value=kn?0:.45),kn}var vS=`
attribute float size; attribute vec4 pcolor; varying vec4 vC; uniform float uScale;
void main(){ vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = size * uScale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`,_S=`
varying vec4 vC;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if(d > 0.5) discard;
  float a = vC.a * (1.0 - smoothstep(0.15, 0.5, d)); gl_FragColor = vec4(vC.rgb, a); }`,Ph=class{constructor(e,t){this.max=e,this.next=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.grav=new Float32Array(e),this.alpha=new Float32Array(e),this.drag=new Float32Array(e),this.geo=new Ct,this.aPos=new Yt(this.pos,3),this.aPos.setUsage(Ca),this.aCol=new Yt(this.col,4),this.aCol.setUsage(Ca),this.aSize=new Yt(this.size,1),this.aSize.setUsage(Ca),this.geo.setAttribute("position",this.aPos),this.geo.setAttribute("pcolor",this.aCol),this.geo.setAttribute("size",this.aSize),this.mat=new Nt({uniforms:{uScale:S.pointScale},vertexShader:vS,fragmentShader:_S,transparent:!0,depthWrite:!1,blending:t?nn:As}),this.points=new Ys(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,S.scene.add(this.points),this.active=0}emit(e,t,n,s,r,o,a,l,c,h,f,u,d=0,g=0,v=0){let p=this.next;this.next=(this.next+1)%this.max;let m=p*3,_=p*4;this.pos[m]=e,this.pos[m+1]=t,this.pos[m+2]=n,this.vel[m]=s,this.vel[m+1]=r,this.vel[m+2]=o,this.col[_]=c,this.col[_+1]=h,this.col[_+2]=f,this.col[_+3]=u,this.alpha[p]=u,this.life[p]=a,this.maxLife[p]=a,this.size[p]=l,this.grow[p]=d,this.grav[p]=g,this.drag[p]=v,this.active=1.5}update(e){if(this.active<=0)return;let t=!1;for(let n=0;n<this.max;n++){if(this.life[n]<=0)continue;if(this.life[n]-=e,this.life[n]<=0){this.size[n]=0;continue}t=!0;let s=n*3,r=1-this.drag[n]*e;this.vel[s]*=r,this.vel[s+2]*=r,this.vel[s+1]=this.vel[s+1]*r-this.grav[n]*e,this.pos[s]+=this.vel[s]*e,this.pos[s+1]+=this.vel[s+1]*e,this.pos[s+2]+=this.vel[s+2]*e,this.pos[s+1]<-1&&(this.pos[s+1]=-1),this.size[n]+=this.grow[n]*e,this.col[n*4+3]=this.alpha[n]*Math.min(1,this.life[n]/this.maxLife[n]*1.5)}t||(this.active-=e),this.aPos.needsUpdate=!0,this.aCol.needsUpdate=!0,this.aSize.needsUpdate=!0}},mo,Ds,Zd,Ls,Kd=[],$d=0,hs=null,Xa=0,jd=600,I0=new Ke,L0=new si,yS=new L(1,1,1),D0=new L,MS=new L(0,1,0);function N0(i,e,t,n){hs&&(L0.setFromAxisAngle(MS,n),D0.set(i,e+.11,t),I0.compose(D0,L0,yS),hs.setMatrixAt(Xa,I0),Xa=(Xa+1)%jd,hs.count=Math.max(hs.count,Xa===0?jd:Xa),hs.instanceMatrix.needsUpdate=!0)}var qa=64,Qd,Ih,uo,fo,Jd=0;function U0(){mo=new Ph(1400,!0),Ds=new Ph(1400,!1),Qd=new Float32Array(qa*6),Ih=new Float32Array(qa*6),uo=new Float32Array(qa),fo=new Ct,fo.setAttribute("position",new Yt(Qd,3)),fo.setAttribute("color",new Yt(Ih,3)),Zd=new Vo(fo,new Br({vertexColors:!0,transparent:!0,blending:nn,depthWrite:!1})),Zd.frustumCulled=!1,S.scene.add(Zd),Ls=new ha(16755285,0,40,2),S.scene.add(Ls),hs=new Wi(new tn(.26,.55).rotateX(-Math.PI/2),new wi({color:657930,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),jd),hs.count=0,hs.frustumCulled=!1,S.scene.add(hs);let i=new Ms(1,16).rotateX(-Math.PI/2);for(let e=0;e<40;e++){let t=new oe(i,new wi({color:0,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));t.visible=!1,S.scene.add(t),Kd.push(t)}}var po=0,Lh=0;function F0(i,e,t=.08,n=16755285){e<Lh*(po>0?1:0)||(Ls.position.copy(i),Ls.color.setHex(n),Lh=e,po=t,Ls.userData.dur=t)}function go(i,e){let t=Jd;Jd=(Jd+1)%qa,Qd.set([i.x,i.y,i.z,e.x,e.y,e.z],t*6),uo[t]=.07}function Dh(i,e,t,n,s,r=.85){let o=Kd[$d];$d=($d+1)%Kd.length,o.position.set(i,e+.13,t),o.scale.setScalar(n),o.rotation.y=Math.random()*6,o.material.color.setHex(s),o.material.opacity=r,o.visible=!0}function Ya(i){for(let e=0;e<3;e++)mo.emit(i.x,i.y,i.z,_e(-1,1),_e(-1,1),_e(-1,1),.05,_e(.3,.5),1,.8,.3,1);F0(i,6,.05,16764006)}function cr(i,e=8){for(let t=0;t<e;t++)mo.emit(i.x,i.y,i.z,_e(-4,4),_e(1,5),_e(-4,4),_e(.2,.45),_e(.06,.12),1,.75,.3,1,0,12)}function Nh(i,e=5){for(let t=0;t<e;t++)Ds.emit(i.x,i.y,i.z,_e(-1,1),_e(.5,2),_e(-1,1),_e(.5,1),_e(.2,.4),.6,.57,.5,.6,.8)}function Za(i,e=10){for(let t=0;t<e;t++)Ds.emit(i.x,i.y,i.z,_e(-2,2),_e(0,3),_e(-2,2),_e(.3,.6),_e(.08,.18),.5,0,0,.95,0,9)}function ef(i,e=.25,t=1){Ds.emit(i.x+_e(-.4,.4),i.y,i.z+_e(-.4,.4),_e(-.3,.3),_e(1.5,3),_e(-.3,.3),_e(1.5,2.5),t*_e(.6,1),e,e,e,.55,1.5*t,0,.3)}function $a(i,e=1){mo.emit(i.x+_e(-.5,.5)*e,i.y,i.z+_e(-.5,.5)*e,_e(-.3,.3),_e(2,4),_e(-.3,.3),_e(.3,.6),e*_e(.6,1.1),1,_e(.35,.6),.1,.9,-.5)}function tf(i,e=10,t=0,n=0){Ds.emit(i.x+_e(-.3,.3),i.y,i.z+_e(-.3,.3),t+_e(-.6,.6),_e(.4,1)+e*.02,n+_e(-.6,.6),_e(.5,1),_e(.25,.45)+e*.008,.95,.97,1,.5,.9,3,.4)}function z0(i){Ds.emit(i.x,i.y,i.z,_e(-.3,.3),_e(.2,.6),_e(-.3,.3),.6,.25,.8,.8,.8,.25,1.2)}function O0(i,e=1){for(let t=0;t<70;t++){let n=Math.random()*Math.PI*2,s=Math.random()*Math.PI*.6,r=_e(4,13)*e;mo.emit(i.x,i.y+.5,i.z,Math.cos(n)*Math.sin(s)*r,Math.cos(s)*r*.8,Math.sin(n)*Math.sin(s)*r,_e(.5,1.1),_e(1.5,3.2)*e,1,_e(.4,.8),.1,1,2.5,-1,2.5)}for(let t=0;t<45;t++)Ds.emit(i.x+_e(-2,2),i.y+_e(0,2),i.z+_e(-2,2),_e(-3,3),_e(2,7),_e(-3,3),_e(2.5,4.5),_e(2,3.5)*e,.12,.11,.1,.75,2.5,-.5,.8);cr(i,30),F0(new L(i.x,i.y+2,i.z),60,.35,16746547),Dh(i.x,0,i.z,3.5*e,657930,.8)}function B0(i){mo.update(i),Ds.update(i);let e=!1;for(let t=0;t<qa;t++)if(uo[t]>0){uo[t]-=i,e=!0;let n=Math.max(0,uo[t]/.07);Ih.set([1*n,.85*n,.4*n,1*n,.85*n,.4*n],t*6),uo[t]<=0&&Ih.fill(0,t*6,t*6+6)}e&&(fo.attributes.position.needsUpdate=!0,fo.attributes.color.needsUpdate=!0),po>0&&(po-=i,Ls.intensity=Math.max(0,Lh*(po/(Ls.userData.dur||.1))),po<=0&&(Ls.intensity=0,Lh=0))}var Ja=[0,1,3,6,10,16];function Ji(i){S.crime+=i;let e=0;for(let t=0;t<Ja.length;t++)S.crime>=Ja[t]&&(e=t);e>S.wanted&&(S.wanted=e,S.lostTimer=0)}function Ki(i){S.wanted=Math.max(0,Math.min(5,i)),S.crime=Ja[S.wanted],S.lostTimer=0}function nf(i,e,t){S.noises.push({x:i,z:e,r:t,t:S.time}),S.noises.length>30&&S.noises.shift()}function bn(i,e,t,n=160){let s=S.camera.position,r=Math.hypot(s.x-i,s.y-e,s.z-t);return Math.max(0,1-r/n)}function Uh(i,e,t=1){O0(i,t),gt("explosion",bn(i.x,i.y,i.z,400));let n=S.camera.position.distanceTo(i);S.shake=Math.max(S.shake,1.4*Math.max(0,1-n/80)),nf(i.x,i.z,70);let s=9*t;for(let o of S.peds){if(o.dead)continue;let a=Math.hypot(o.pos.x-i.x,o.pos.z-i.z);a<s&&o.damage(220*(1-a/s),e,{x:(o.pos.x-i.x)/(a||1),z:(o.pos.z-i.z)/(a||1)},!0)}for(let o of S.vehicles){if(o.dead)continue;let a=Math.hypot(o.pos.x-i.x,o.pos.z-i.z);if(a<s&&a>.01){o.damage(900*(1-a/s),e),o.hp<=0&&(o.burn=Math.min(o.burn<0?99:o.burn,.4+Math.random()*1.2));let l=12*(1-a/s);o.vel.x+=(o.pos.x-i.x)/a*l,o.vel.z+=(o.pos.z-i.z)/a*l}}let r=S.player;if(r&&!r.dead){let o=r.getPos(),a=Math.hypot(o.x-i.x,o.z-i.z,(o.y-i.y)*.5);a<s&&r.damage(130*(1-a/s)+(a<.5?60:0),"explosion")}}var En=[{id:"fists",name:"Pu\xF1os",dmg:18,range:2.4,rate:.45,melee:!0},{id:"pistol",name:"Pistola 9mm",dmg:34,range:160,rate:.22,clip:12,spread:.008,sound:"shot",price:0,ammoPrice:300,ammoPack:48},{id:"smg",name:"Subfusil",dmg:17,range:120,rate:.075,clip:30,spread:.03,auto:!0,sound:"smg",price:2500,ammoPrice:500,ammoPack:120},{id:"shotgun",name:"Escopeta",dmg:15,pellets:8,range:50,rate:.85,clip:6,spread:.07,sound:"shotgun",price:4e3,ammoPrice:600,ammoPack:24},{id:"rifle",name:"Rifle de asalto",dmg:30,range:220,rate:.1,clip:30,spread:.014,auto:!0,sound:"rifle",price:9e3,ammoPrice:900,ammoPack:120}],Fh=new da,us=new L,sf=new L,rf=new L,of=new L;function SS(i){for(;i;){if(i.userData&&i.userData.entity)return i.userData.entity;i=i.parent}return null}function af(i){let e=En[i.weapon],t=S.camera;if(i.m.armR.updateMatrixWorld(!0),i.m.gun.getWorldPosition(rf),e.melee){gt("punch",.6);let o=Math.sin(i.heading),a=Math.cos(i.heading);for(let l of S.peds){if(l.dead)continue;let c=l.pos.x-i.pos.x,h=l.pos.z-i.pos.z,f=Math.hypot(c,h);if(f<e.range&&(c*o+h*a)/(f||1)>.4){l.damage(e.dmg,"player",{x:o,z:a}),Za({x:l.pos.x,y:l.pos.y+1.5,z:l.pos.z},5),gt("hit",.8);break}}return}gt(e.sound,.9),Ya(rf),nf(i.pos.x,i.pos.z,45);let n=[];for(let o of S.peds)o.pos.distanceTo(i.pos)<e.range+10&&n.push(o.root);for(let o of S.vehicles)o.pos.distanceTo(i.pos)<e.range+10&&o!==i.vehicle&&n.push(o.root);for(let o of S.helis)!o.dead&&o.pos.distanceTo(i.pos)<e.range+60&&n.push(o.root);for(let o of n)o.updateMatrixWorld(!0);let s=t.position.distanceTo(i.pos)+.6,r=e.pellets||1;for(let o=0;o<r;o++){t.getWorldDirection(us);let a=e.spread*(i.aiming?.6:1.3)+(i.moving?.01:0);us.x+=_e(-a,a),us.y+=_e(-a,a),us.z+=_e(-a,a),us.normalize(),sf.copy(t.position),Fh.set(sf,us),Fh.far=e.range+s,Fh.near=s;let l=Fh.intersectObjects(n.concat(S.buildingMeshes),!0),c=null;for(let f of l){let u=SS(f.object);if(u!==i&&!(u&&u.dead&&u.isPed)){c=f,c.entity=u;break}}if(c?of.copy(c.point):of.copy(sf).addScaledVector(us,e.range+s),o<3&&go(rf,of),!c)continue;let h=c.entity;if(h&&h.isPed){let f=c.point.y>h.pos.y+1.55;h.damage(e.dmg*(f?3:1),"player",{x:us.x,z:us.z}),Za(c.point,f?16:8)}else h&&h.isVehicleEntity!==!1&&h.spec?(h.damage(e.dmg*.6,"player"),cr(c.point,5),h.spec.police&&Ji(.25)):(cr(c.point,4),Nh(c.point,3))}}var k0=i=>document.getElementById(i),xo=null,_t=null,Ze={},zh=0,hr=0,lf=[],Ka=0;var Jt=700;function bS(){xo=document.createElement("canvas"),xo.width=1400,xo.height=1400;let i=xo.getContext("2d");i.fillStyle="#1a6f9a",i.fillRect(0,0,1400,1400),i.fillStyle="#2f9fb8",i.fillRect(ro+40+Jt,0,120,1400),i.fillStyle="#e2cf9c",i.fillRect(ro+Jt,0,55,1400),i.fillStyle="#3f6b39",i.fillRect(-700+Jt,-695+Jt,ro+700,1390),i.fillStyle="#545a60";for(let e of ii)i.fillRect(e-bt+Jt,Hi-bt+Jt,bt*2,yn-Hi+bt*2),i.fillRect(Hi-bt+Jt,e-bt+Jt,yn-Hi+bt*2,bt*2);i.fillRect(-250-bt+Jt,-620+Jt,bt*2,170),i.fillStyle="#3a3d42",i.fillRect($t.x0+Jt,$t.z0+Jt,$t.x1-$t.x0,$t.z1-$t.z0),i.fillStyle="#8a6440",i.fillRect(He.x0+Jt,He.z-He.hw+Jt,He.x1-He.x0,He.hw*2),i.fillStyle="#9aa1a8";for(let e of Nd)e.t===0&&e.h>3&&i.fillRect(e.x0+Jt,e.z0+Jt,e.x1-e.x0,e.z1-e.z0)}var ae={init(){for(let i of["hud","money","stars","wname","wammo","clock","hp","armor","speedo","spd","vname","vhp","alt","objective","timer","arrow","arrowDist","subtitle","big","hint","crosshair","progress","progressBar","hurt","bigmap","bigmapc","race"])Ze[i]=k0(i);_t=k0("minimap").getContext("2d"),bS()},big(i,e="#ffd34d",t=3.5,n=""){Ze.big.innerHTML=`<div style="color:${e}">${i}</div>${n?`<small>${n}</small>`:""}`,Ze.big.style.opacity=1,zh=t},say(i,e=5){lf.push({text:i,dur:e}),hr<=0&&H0()},clearSay(){lf=[],hr=0,Ze.subtitle.style.opacity=0},objective(i){Ze.objective.innerHTML=i||"",Ze.objective.style.display=i?"block":"none"},hint(i){Ze.hint.textContent!==i&&(Ze.hint.textContent=i||""),Ze.hint.style.opacity=i?1:0},hurt(){Ze.hurt.style.opacity=.7},timer(i){if(i==null){Ze.timer.style.display="none";return}Ze.timer.style.display="block";let e=Math.max(0,Math.ceil(i));Ze.timer.textContent=`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`,Ze.timer.style.color=i<10?"#ff5252":"#fff"},progress(i){if(i==null){Ze.progress.style.display="none";return}Ze.progress.style.display="block",Ze.progressBar.style.width=et(i,0,1)*100+"%"},race(i){Ze.race.textContent=i||"",Ze.race.style.display=i?"block":"none"},update(i){let e=S.player;zh>0&&(zh-=i,zh<=0&&(Ze.big.style.opacity=0)),hr>0&&(hr-=i,hr<=0&&H0()),Ze.hurt.style.opacity=Math.max(0,parseFloat(Ze.hurt.style.opacity||0)-i*1.5),Ka+=(S.money-Ka)*Math.min(1,i*6),Math.abs(S.money-Ka)<1&&(Ka=S.money),Ze.money.textContent=Bi(Ka);let t="";for(let l=1;l<=5;l++){let c=l<=S.wanted,h=c&&S.lostTimer>3&&Math.floor(S.time*4)%2;t+=`<span class="${c?h?"star blink":"star on":"star"}">\u2605</span>`}Ze.stars.innerHTML=t;let n=En[e.weapon];Ze.wname.textContent=n.name,Ze.wammo.textContent=n.melee?"":e.reload>0?"Recargando\u2026":`${e.clip[e.weapon]} / ${e.ammo[e.weapon]}`;let s=Math.floor(S.hour),r=Math.floor(S.hour%1*60);Ze.clock.textContent=`${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}`,Ze.hp.style.width=e.hp+"%",Ze.hp.style.background=e.hp<30?"#ff3b3b":"#47d16c",Ze.armor.style.width=e.armor+"%",Ze.armor.parentElement.style.display=e.armor>0?"block":"none";let o=e.vehicle;o?(Ze.speedo.style.display="block",Ze.spd.textContent=Math.round((o.isPlane?o.airSpeed:o.speed)*3.6),Ze.vname.textContent=o.spec.name,Ze.vhp.firstElementChild.style.width=o.hp/o.maxHp*100+"%",Ze.alt.textContent=o.isPlane?`ALT ${Math.max(0,Math.round(o.pos.y))} m \xB7 MOTOR ${Math.round(o.throttle*100)}%`:""):Ze.speedo.style.display="none",Ze.crosshair.style.display=!o&&!n.melee?"block":"none",Ze.crosshair.className=e.aiming?"aim":"";let a=S.objectivePos;if(a){let l=e.getPos(),c=Math.atan2(a.x-l.x,a.z-l.z)-e.camYaw;Ze.arrow.style.display="block",Ze.arrow.firstElementChild.style.transform=`rotate(${-c}rad)`,Ze.arrowDist.textContent=Math.round(Math.hypot(a.x-l.x,a.z-l.z))+" m"}else Ze.arrow.style.display="none";ES(),Ze.bigmap.classList.contains("hidden")||TS()},toggleMap(){Ze.bigmap.classList.toggle("hidden")}};function H0(){let i=lf.shift();if(!i){Ze.subtitle.style.opacity=0,hr=0;return}Ze.subtitle.innerHTML=i.text,Ze.subtitle.style.opacity=1,hr=i.dur}function G0(){let i=[],e=S.player;S.objectivePos&&i.push({...S.objectivePos,c:"#ffd34d",s:7,edge:!0,label:""}),!S.mission&&S.nextMissionPos&&i.push({...S.nextMissionPos,c:"#ffd34d",s:9,edge:!0,label:"M"}),i.push({...st.shop,c:"#ff5050",s:7,label:"A",edge:!1});for(let t of $i)S.time>=(t.cool||0)&&i.push({x:t.x,z:t.z,c:"#6cff6c",s:t.type==="bank"?8:6,label:t.type==="bank"?"B":"$",edge:!1});i.push({...st.save,c:"#3fa9ff",s:7,label:"C",edge:!1}),i.push({...st.hospital,c:"#ffffff",s:6,label:"H",edge:!1});for(let t of S.vehicles)t.ai&&t.ai.mode==="police"&&!t.dead&&i.push({x:t.pos.x,z:t.pos.z,c:Math.floor(S.time*4)%2?"#ff2a2a":"#2a6bff",s:4});for(let t of S.peds)t.type==="gang"&&!t.dead&&t.mission&&i.push({x:t.pos.x,z:t.pos.z,c:"#ff3b3b",s:4});if(S.mission&&S.mission.blips)for(let t of S.mission.blips())i.push(t);return i}function ES(){let i=S.player,e=i.getPos(),t=440,n=t/2;_t.clearRect(0,0,t,t),_t.save(),_t.beginPath(),_t.arc(n,n,n-4,0,Math.PI*2),_t.clip(),_t.fillStyle="#1a6f9a",_t.fillRect(0,0,t,t);let s=i.vehicle,r=s?s.isPlane?.5:1.1-Math.min(.5,s.speed/120):2.2,o=-Math.PI/2-Math.atan2(Math.cos(i.camYaw),Math.sin(i.camYaw));_t.translate(n,n),_t.rotate(o),_t.scale(r,r),_t.drawImage(xo,-(e.x+Jt),-(e.z+Jt)),_t.restore();let a=Math.cos(o),l=Math.sin(o),c=(p,m)=>{let _=(p-e.x)*r,E=(m-e.z)*r;return[n+_*a-E*l,n+_*l+E*a]};for(let p of G0()){let[m,_]=c(p.x,p.z),E=m-n,y=_-n,M=Math.hypot(E,y);if(M>n-14){if(!p.edge)continue;m=n+E/M*(n-14),_=n+y/M*(n-14)}V0(_t,m,_,p)}let h=s?s.heading:i.heading,f=Math.atan2(Math.cos(h),Math.sin(h))+o;_t.save(),_t.translate(n,n),_t.rotate(f+Math.PI/2),_t.fillStyle="#fff",_t.strokeStyle="#000",_t.lineWidth=2,_t.beginPath(),_t.moveTo(0,-13),_t.lineTo(9,10),_t.lineTo(0,5),_t.lineTo(-9,10),_t.closePath(),_t.fill(),_t.stroke(),_t.restore(),_t.strokeStyle="rgba(0,0,0,0.7)",_t.lineWidth=8,_t.beginPath(),_t.arc(n,n,n-4,0,Math.PI*2),_t.stroke(),_t.fillStyle="#fff",_t.font="bold 22px sans-serif",_t.textAlign="center";let u=c(e.x,e.z-1e3),d=u[0]-n,g=u[1]-n,v=Math.hypot(d,g)||1;_t.fillText("N",n+d/v*(n-22),n+g/v*(n-22)+8)}function V0(i,e,t,n){i.fillStyle=n.c,i.strokeStyle="#000",i.lineWidth=2,i.beginPath(),i.arc(e,t,n.s*1.4,0,Math.PI*2),i.fill(),i.stroke(),n.label&&(i.fillStyle="#000",i.font=`bold ${n.s*2}px sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText(n.label,e,t+1))}function TS(){let i=Ze.bigmapc.getContext("2d"),e=Ze.bigmapc.width,t=e/1400;i.drawImage(xo,0,0,e,e);let n=S.player,s=n.getPos(),r=G0().concat([{...st.airport,c:"#ffffff",s:9,label:"\u2708"},{...st.police,c:"#2a6bff",s:8,label:"P"},{...st.casino,c:"#c77dff",s:8,label:"$"},{...st.marina,c:"#3fa9ff",s:8,label:"\u2693"},{...st.dealer,c:"#ff8800",s:8,label:"S"}]);for(let a of r)V0(i,(a.x+Jt)*t,(a.z+Jt)*t,{...a,s:a.s*1.1});let o=n.vehicle?n.vehicle.heading:n.heading;i.save(),i.translate((s.x+Jt)*t,(s.z+Jt)*t),i.rotate(Math.atan2(Math.cos(o),Math.sin(o))+Math.PI/2),i.fillStyle="#fff",i.strokeStyle="#000",i.lineWidth=2,i.beginPath(),i.moveTo(0,-14),i.lineTo(10,11),i.lineTo(0,6),i.lineTo(-10,11),i.closePath(),i.fill(),i.stroke(),i.restore()}var cf={hit:!1,nx:0,nz:0},ur={x:0,z:0};function Oh(i,e,t){return Math.sin(i*.045+t*1.1)*.22+Math.sin(e*.06-t*.9)*.16+Math.sin((i+e)*.11+t*1.7)*.07+Math.sin((i-e)*.21+t*2.3)*.03}var Ns=506,Tn=class{constructor(e,t,n,s,r={}){this.key=e,this.spec=Sh[e],this.isPlane=!!this.spec.plane,this.isBoat=!!this.spec.boat,this.parts=this.isPlane?u0():this.isBoat?p0(this.spec,r.color):h0(this.spec,r.color),this.root=this.parts.root,this.root.userData.entity=this,this.pos=new L(t,this.isBoat?Mn:Gt(t,n),n),this.heading=s,this.vel=new L,this.steer=0,this.hp=this.spec.hp,this.maxHp=this.spec.hp,this.dead=!1,this.burn=-1,this.driver=null,this.ai=null,this.deadTime=0,this.pitch=0,this.roll=0,this.throttle=0,this.airSpeed=0,this.onGround=!0,this.wheelSpin=0,this.lean=0,this.tilt=0,this.lastVf=0,this.persistent=!!r.persistent,this.mission=!1,this.lastHitBy=null,this.smokeT=0,S.scene.add(this.root),S.vehicles.push(this),this.sync()}get speed(){return Math.hypot(this.vel.x,this.vel.z)}fwdSpeed(){return this.vel.x*Math.sin(this.heading)+this.vel.z*Math.cos(this.heading)}update(e,t){this.isPlane?this.updatePlane(e,t):this.isBoat?this.updateBoat(e,t):this.updateCar(e,t),this.updateDamage(e),this.sync()}updateCar(e,t){let n=this.spec,s=Math.sin(this.heading),r=Math.cos(this.heading),o=this.vel.x*s+this.vel.z*r,a=this.vel.x*-r+this.vel.z*s,l=this.dead||!t?0:t.throttle,c=!t||this.dead?!0:!!t.handbrake,h=!!(t&&t.nitro&&this.nitro>0&&l>0&&!this.dead);this.nitro===void 0&&(this.nitro=1),this.nitro=h?Math.max(0,this.nitro-e/4):Math.min(1,this.nitro+e/14),this.boosting=h;let f=n.maxSpeed*(h?1.22:1),u=n.accel*(h?1.9:1);if(l>0)o<-.5?o+=n.brake*l*e:o+=u*l*Math.max(0,1-Math.pow(Math.max(0,o)/f,1.6))*e;else if(l<0)o>.5?o+=n.brake*l*e:o>-n.maxSpeed*.3&&(o+=n.accel*.6*l*e);else{let M=2*e;o=Math.abs(o)<M?0:o-Math.sign(o)*M}if(o-=o*Math.abs(o)*45e-5*e,c){let M=(t?7:14)*e;o=Math.abs(o)<M?0:o-Math.sign(o)*M}let d=Math.abs(a),g=n.grip*(1+Math.min(.35,Math.abs(o)/90));d>4&&(g*=.55),c&&t&&(g=1.3),t&&l>.5&&Math.abs(t.steer)>.4&&Math.abs(o)>12&&n.grip<8.5&&(g*=.7),a*=Math.exp(-g*e);let p=(t&&!this.dead?t.steer:0)*n.steer/(1+Math.abs(o)/32);this.steer+=(p-this.steer)*Math.min(1,e*(Math.abs(p)>Math.abs(this.steer)?9:12));let m=o*Math.tan(this.steer)/2.7*(c&&t?1.55:1);d>2&&Math.abs(o)>5&&!c&&(m+=et(a*.12,-.8,.8)*Math.sign(o)),c&&t&&Math.abs(o)>8&&(a+=m*o*.05*e*10),this.vel.x=s*o-r*a,this.vel.z=r*o+s*a,this.heading=li(this.heading-m*e),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.collideStatic(),this.pos.y=Gt(this.pos.x,this.pos.z);let _=(o-this.lastVf)/Math.max(e,1e-4);this.lastVf=o,this.tilt=no(this.tilt,et(-_*.0045,-.07,.07),Math.min(1,e*6)),this.lean=no(this.lean,et(m*o*.0045+a*.004,-.1,.1),Math.min(1,e*6)),this.wheelSpin+=o*e/n.wheelR;let E=!this.dead&&(l<0&&o>.5||t&&c&&Math.abs(o)>1);this.parts.tails&&(this.parts.tails.material=E?c0:za);let y=!this.dead&&(d>3.2||c&&t&&Math.abs(o)>6||E&&l<0&&o>22);if(this.skid=y?Math.min(1,Math.max(d/10,Math.abs(o)/30)):0,y&&this.pos.y>-.3&&(this.skidT=(this.skidT||0)-e,this.skidT<=0)){this.skidT=.025;let M=n.W/2-.15,b=n.L*.3;for(let x of[-1,1])N0(this.pos.x-s*b+r*x*M,this.pos.y,this.pos.z-r*b-s*x*M,this.heading);this.driver==="player"&&Math.random()<.5&&Nh({x:this.pos.x-s*b,y:this.pos.y+.3,z:this.pos.z-r*b},1)}if(this.pos.y<Mn-.6&&!this.dead&&(this.hp=0,this.burn=.01),t&&l!==0&&Math.random()<.3&&this.driver==="player"&&z0({x:this.pos.x-s*n.L*.5,y:this.pos.y+.35,z:this.pos.z-r*n.L*.5}),h)for(let M of[-1,1])$a({x:this.pos.x-s*(n.L*.5+.2)+r*M*(n.W/2-.55),y:this.pos.y+.4,z:this.pos.z-r*(n.L*.5+.2)-s*M*(n.W/2-.55)},.35)}updateBoat(e,t){let n=this.spec,s=Math.sin(this.heading),r=Math.cos(this.heading),o=this.vel.x*s+this.vel.z*r,a=this.vel.x*-r+this.vel.z*s,l=this.dead||!t?0:t.throttle;l>0?o+=n.accel*l*Math.max(0,1-o/n.maxSpeed)*e:l<0&&(o>.5?o+=n.brake*l*e:o>-6&&(o+=n.accel*.4*l*e)),o-=o*(.35+(t&&t.handbrake?1.6:0))*e,a*=Math.exp(-n.grip*e),this.pos.x<Ns+8&&(o*=Math.exp(-1.5*e));let h=t&&!this.dead?t.steer:0;this.steer+=(h-this.steer)*Math.min(1,e*5);let f=this.steer*n.steer*Math.min(1,Math.abs(o)/5)*Math.sign(o||1)*(1.15-.4*Math.min(1,Math.abs(o)/n.maxSpeed));a+=f*o*.08*e,this.heading=li(this.heading-f*e),this.vel.x=s*o-r*a,this.vel.z=r*o+s*a,this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.collideStatic(),this.collidePier();let u=Ch.uTime.value,d=n.L*.4,g=n.W*.45,v=Oh(this.pos.x+s*d,this.pos.z+r*d,u),p=Oh(this.pos.x-s*d,this.pos.z-r*d,u),m=Oh(this.pos.x-r*g,this.pos.z+s*g,u),_=Oh(this.pos.x+r*g,this.pos.z-s*g,u),E=Math.min(1,Math.max(0,o)/(n.maxSpeed*.5)),y=Mn+(v+p+m+_)/4-n.draft+E*.12-(this.dead?Math.min(2.5,this.deadTime*.25):0);this.pos.y=no(this.pos.y,y,Math.min(1,e*6));let M=-E*(1-E*.5)*.16;this.tilt=no(this.tilt,Math.atan2(p-v,d*2)+M,Math.min(1,e*5)),this.lean=no(this.lean,Math.atan2(m-_,g*2)*.8+et(f*o*.012,-.3,.3),Math.min(1,e*5));let b=Math.abs(o);if(b>3&&!this.dead&&Math.random()<Math.min(.8,b/15)*(this.driver==="player"?1:.4)){let x=this.pos.x-s*n.L*.5,T=this.pos.z-r*n.L*.5;if(tf({x,y:Mn+.15,z:T},b,-s*b*.15,-r*b*.15),b>12&&Math.random()<.5)for(let P of[-1,1])tf({x:this.pos.x+s*n.L*.3+r*P*n.W*.55,y:Mn+.1,z:this.pos.z+r*n.L*.3-s*P*n.W*.55},b*.5,r*P*2,-s*P*2)}this.parts.rider&&(this.parts.rider.visible=this.driver==="player")}collidePier(){for(let e of dr(this)){let t=e.r;if(e.x<He.x0-t||e.x>He.x1+t||Math.abs(e.z-He.z)>He.hw+t)continue;let n=0,s=0;if(e.x>He.x1)n=He.x1+t-e.x;else{let c=e.z>He.z?1:-1;s=He.z+c*(He.hw+t)-e.z}this.pos.x+=n,this.pos.z+=s;let r=Math.hypot(n,s)||1,o=n/r,a=s/r,l=this.vel.x*o+this.vel.z*a;l<0&&(this.vel.x-=1.4*l*o,this.vel.z-=1.4*l*a,-l>7&&(this.damage((-l-7)*10,this.driver==="player"?"self":null),gt("crash",bn(this.pos.x,this.pos.y,this.pos.z)*.6)))}}collideStatic(){let e=Math.sin(this.heading),t=Math.cos(this.heading),n=this.spec.L*.27,s=this.spec.W*.55,r=!1,o=0,a=0;for(let f of[1,-1]){ur.x=this.pos.x+e*n*f,ur.z=this.pos.z+t*n*f;let u=ur.x,d=ur.z;On(ur,s,this.pos.y+.5,cf)&&(this.pos.x+=ur.x-u,this.pos.z+=ur.z-d,r=!0,o+=cf.nx,a+=cf.nz)}let l=this.pos.x>He.x0&&Math.abs(this.pos.z-He.z)<He.hw,c=this.isBoat?{minX:Ns,maxX:1500,minZ:-1500,maxZ:1500}:Sn,h=this.isBoat?c.maxX:l?He.x1-3:Sn.maxX;if(this.pos.x>h&&(this.pos.x=h,o-=1,r=!0),this.pos.x<c.minX&&(this.pos.x=c.minX,o+=1,r=!0),this.pos.z>c.maxZ&&(this.pos.z=c.maxZ,a-=1,r=!0),this.pos.z<c.minZ&&(this.pos.z=c.minZ,a+=1,r=!0),r){let f=Math.hypot(o,a)||1;o/=f,a/=f;let u=this.vel.x*o+this.vel.z*a;u<0&&(this.vel.x-=1.3*u*o,this.vel.z-=1.3*u*a,this.vel.x*=.9,this.vel.z*=.9,-u>(this.isBoat&&this.pos.x<Ns+1?99:7)&&(this.damage((-u-7)*14,this.driver==="player"?"self":null),gt("crash",bn(this.pos.x,this.pos.y,this.pos.z)*Math.min(1,-u/25)),cr({x:this.pos.x-o*2,y:this.pos.y+.6,z:this.pos.z-a*2},10),this.driver==="player"&&(S.shake=Math.max(S.shake,Math.min(1,-u/30)))))}return r}updatePlane(e,t){let n=this.spec;t=t||{},this.dead?this.throttle=0:this.throttle=et(this.throttle+(t.throttle||0)*.55*e,0,1);let s=et((this.airSpeed-8)/22,0,1),r=Gt(this.pos.x,this.pos.z),o=.0035*this.airSpeed*this.airSpeed+(this.onGround?t.brake?8:.5:0);this.airSpeed+=(this.throttle*n.thrust-o-Math.sin(this.pitch)*9.8)*e,this.airSpeed=Math.max(0,this.airSpeed),this.onGround?(this.heading=li(this.heading-(t.roll||0)*.7*e*Math.min(1,this.airSpeed/4)-(t.yaw||0)*.5*e*Math.min(1,this.airSpeed/4)),this.roll*=Math.max(0,1-6*e),this.pitch+=(t.pitch||0)*.8*s*e,this.pitch<0&&(this.pitch=0)):(this.pitch+=(t.pitch||0)*1*Math.max(.3,s)*e,this.roll+=(t.roll||0)*1.9*Math.max(.3,s)*e,t.roll||(this.roll-=this.roll*.9*e),this.heading=li(this.heading+(-(t.yaw||0)*.55-Math.sin(this.roll)*.95)*s*e)),this.roll=et(this.roll,-1.35,1.35),this.pitch=et(this.pitch,-1.1,1.1);let a=Math.cos(this.pitch),l=this.airSpeed<n.stall?(1-this.airSpeed/n.stall)*14:0;if(this.vel.set(Math.sin(this.heading)*a*this.airSpeed,Math.sin(this.pitch)*this.airSpeed-l,Math.cos(this.heading)*a*this.airSpeed),this.onGround&&this.vel.y<0&&(this.vel.y=0),this.pos.addScaledVector(this.vel,e),this.pos.y<=r){let v=this.vel.y;if(!this.onGround&&(v<-9||Math.abs(this.roll)>.55||this.pitch<-.3)){this.pos.y=r,this.crash();return}if(this.pos.y=r,!this.onGround&&r<Mn-.2){this.crash();return}this.onGround=!0}else this.pos.y>r+.4&&(this.onGround=!1);if(this.onGround&&r<Mn-.2&&this.airSpeed>3){this.crash();return}let c=Math.sin(this.heading),h=Math.cos(this.heading),f=-h*Math.cos(this.roll),u=c*Math.cos(this.roll),d=Math.sin(this.roll),g=(v,p,m)=>{let _=Ua(v,m,p);return _&&p<_.h};if(!this.dead&&(g(this.pos.x+c*3,this.pos.y+1,this.pos.z+h*3)||g(this.pos.x+f*5,this.pos.y+2-d*5,this.pos.z+u*5)||g(this.pos.x-f*5,this.pos.y+2+d*5,this.pos.z-u*5)))if(this.onGround&&this.airSpeed<8)this.pos.x-=this.vel.x*e*2,this.pos.z-=this.vel.z*e*2,this.airSpeed=0;else{this.crash();return}(Math.abs(this.pos.x)>1450||Math.abs(this.pos.z)>1450)&&(this.heading=li(this.heading+Math.PI*e*.5)),this.pos.y>700&&(this.pitch=Math.min(this.pitch,0)),this.parts.prop.rotation.z+=(5+this.throttle*60)*e}crash(){this.vel.set(0,0,0),this.airSpeed=0,this.hp=0,this.explode()}damage(e,t){this.dead||e<=0||(this.hp-=e,t&&(this.lastHitBy=t),t==="player"&&(this.ai&&this.ai.mode==="traffic"&&(this.ai.panic=12),this.spec.police&&Math.random()<.15&&Ji(1)),this.hp<=0&&(this.hp=0,this.burn<0&&(this.burn=4.5)))}updateDamage(e){if(this.dead){this.deadTime+=e,this.deadTime<25&&Math.random()<.15&&ef({x:this.pos.x,y:this.pos.y+1.2,z:this.pos.z},.1,1.4);return}let t=this.hp/this.maxHp;if(this.smokeT-=e,t<.4&&this.smokeT<=0){this.smokeT=t<.2?.05:.15;let n=Math.sin(this.heading),s=Math.cos(this.heading);ef({x:this.pos.x+n*1.5,y:this.pos.y+1.1,z:this.pos.z+s*1.5},t<.2?.15:.5,.8)}if(this.burn>=0){this.burn-=e;let n=Math.sin(this.heading),s=Math.cos(this.heading);for(let r=0;r<3;r++)$a({x:this.pos.x+n*1.4,y:this.pos.y+1,z:this.pos.z+s*1.4},1.2);this.burn<=0&&this.explode()}}explode(){if(this.dead)return;this.dead=!0,this.hp=0,this.burn=-1,this.deadTime=0,this.parts.bodyMesh&&(this.parts.bodyMesh.material=a0),this.parts.rider&&(this.parts.rider.visible=!1),this.vel.x*=.3,this.vel.z*=.3,this.spec.police&&this.lastHitBy==="player"&&Ji(2);let e=this.lastHitBy==="player"||this.driver==="player"?"player":null;Uh(this.pos.clone().setY(this.pos.y+.8),e,this.isPlane?1.4:1),this.ai&&(this.ai.mode="dead")}sync(){if(this.root.position.copy(this.pos),this.isPlane){this.root.rotation.set(-this.pitch,this.heading,this.roll,"YXZ");return}if(this.root.rotation.set(0,this.heading,0),this.parts.body.rotation.set(this.tilt,0,this.lean),!this.isBoat)for(let e of this.parts.wheels)e.spin.rotation.x=this.wheelSpin,e.front&&(e.pivot.rotation.y=-this.steer)}remove(){S.scene.remove(this.root);let e=S.vehicles.indexOf(this);e>=0&&S.vehicles.splice(e,1),this.removed=!0}};function W0(i){let e=S.vehicles;for(let t=0;t<e.length;t++){let n=e[t];if(!(n.isPlane&&!n.onGround))for(let s=t+1;s<e.length;s++){let r=e[s];if(r.isPlane&&!r.onGround)continue;let o=r.pos.x-n.pos.x,a=r.pos.z-n.pos.z;if(Math.abs(o)>6||Math.abs(a)>6)continue;let l=null,c=dr(n),h=dr(r);for(let p of c)for(let m of h){let _=m.x-p.x,E=m.z-p.z,y=p.r+m.r,M=_*_+E*E;if(M<y*y){let b=Math.sqrt(M)||.01,x=y-b;(!l||x>l.pen)&&(l={nx:_/b,nz:E/b,pen:x})}}if(!l)continue;let f=n.isPlane?2:n.spec.hp/900,u=r.isPlane?2:r.spec.hp/900,d=u/(f+u),g=f/(f+u);n.pos.x-=l.nx*l.pen*d,n.pos.z-=l.nz*l.pen*d,r.pos.x+=l.nx*l.pen*g,r.pos.z+=l.nz*l.pen*g;let v=(r.vel.x-n.vel.x)*l.nx+(r.vel.z-n.vel.z)*l.nz;if(v<0){let p=-1.4*v;if(n.vel.x-=l.nx*p*d,n.vel.z-=l.nz*p*d,r.vel.x+=l.nx*p*g,r.vel.z+=l.nz*p*g,-v>6){let m=(-v-6)*12,_=r.driver==="player"?"player":null,E=n.driver==="player"?"player":null;n.damage(m*d*2,_),r.damage(m*g*2,E),gt("crash",bn(n.pos.x,n.pos.y,n.pos.z)*Math.min(1,-v/20)),cr({x:(n.pos.x+r.pos.x)/2,y:n.pos.y+.7,z:(n.pos.z+r.pos.z)/2},12),(n.driver==="player"||r.driver==="player")&&(S.shake=Math.max(S.shake,Math.min(1,-v/25)))}}}}for(let t of e){let n=t.speed;if(!(t.isPlane&&!t.onGround))for(let s of S.peds){if(s.dead&&!s.fly)continue;let r=s.pos.x-t.pos.x,o=s.pos.z-t.pos.z;if(!(r*r+o*o>16)&&!(s.pos.y>t.pos.y+1.5))for(let a of dr(t)){let l=s.pos.x-a.x,c=s.pos.z-a.z,h=a.r+.35,f=l*l+c*c;if(f<h*h){let u=Math.sqrt(f)||.01;n>5&&!s.dead?s.hitByCar(t,n):(s.pos.x=a.x+l/u*h,s.pos.z=a.z+c/u*h);break}}}}}function dr(i){if(i.isPlane)return[{x:i.pos.x,z:i.pos.z,r:2.5}];let e=Math.sin(i.heading),t=Math.cos(i.heading),n=i.spec.L*.27,s=i.spec.W*.55;return[{x:i.pos.x+e*n,z:i.pos.z+t*n,r:s},{x:i.pos.x-e*n,z:i.pos.z-t*n,r:s}]}var Bh=Hi-10.5,kh=yn+10.5,Y0=34,Z0=16,$0=new L,an=class{constructor(e,t,n={}){this.isPed=!0,this.type=n.type||"civ";let s=this.type==="gang"?{shirt:9109504,pants:1118481,cap:1118481}:this.type==="cop"?{shirt:1784427,pants:858922,cap:858922}:{};this.m=Oa(s),this.root=this.m.root,this.root.userData.entity=this,this.pos=new L(e,Gt(e,t),t),this.heading=0,this.vy=0,this.axis=n.axis||"z",this.dir=n.dir||1,this.line=n.line??e,this.speed=_e(1.1,1.6),this.phase=Math.random()*6,this.mission=!!n.mission,S.scene.add(this.root),S.peds.push(this),this.reset(n)}reset(e={}){this.dead=!1,this.fly=null,this.deadTime=0,this.needRespawn=!1,this.alert=!1,this.hp=e.hp||(this.type==="gang"?90:this.type==="cop"?100:60),this.state=this.type==="gang"?"enemy":"walk",this.timer=0,this.shootCD=_e(.8,2),this.root.rotation.set(0,0,0),this.m.gun.visible=this.type!=="civ",this.root.visible=!0}damage(e,t,n,s){if(!this.dead){if(this.hp-=e,this.hp<=0){this.die(t,n,s);return}this.type==="civ"?t==="player"&&!this.clerk&&Math.random()<.3?(this.type="gang",this.state="enemy",this.alert=!0,this.m.gun.visible=!0,this.armed=!0):this.startFlee(t==="player"?S.player.getPos():this.pos):this.alert=!0,t==="player"&&this.type==="cop"&&Ji(1)}}hitByCar(e,t){let n=e.driver==="player"?"player":null;this.hp=0,this.die(n,null,!1),this.fly={vx:e.vel.x*.7,vy:3+t*.18,vz:e.vel.z*.7,spin:_e(-8,8)},gt("hit",bn(this.pos.x,this.pos.y,this.pos.z)),Za({x:this.pos.x,y:this.pos.y+1,z:this.pos.z},12),e.vel.multiplyScalar(.93)}die(e,t,n){this.dead=!0,this.state="dead",this.deadTime=0,this.m.gun.visible=!1,n?this.fly={vx:(t?t.x:0)*8,vy:7,vz:(t?t.z:0)*8,spin:_e(-10,10)}:this.fly||(this.root.rotation.x=-Math.PI/2,Dh(this.pos.x,this.pos.y,this.pos.z-Math.cos(this.heading)*.9,_e(.7,1.1),4849664)),e==="player"&&(this.type==="civ"?Ji(1):this.type==="cop"&&Ji(3),(Math.random()<.5||this.type==="gang")&&S.dropCash&&S.dropCash(this.pos,this.type==="gang"?80+Math.random()*120:10+Math.random()*50));for(let s of S.peds)!s.dead&&s.type==="civ"&&s.pos.distanceTo(this.pos)<25&&s.startFlee(this.pos)}watchCars(){if(this.carChk=(this.carChk||0)-1,!(this.carChk>0)){this.carChk=4;for(let e of S.vehicles){let t=e.speed;if(t<7||e.isPlane||e.isBoat)continue;let n=this.pos.x-e.pos.x,s=this.pos.z-e.pos.z;if(Math.abs(n)>30||Math.abs(s)>30)continue;let r=e.vel.x/t,o=e.vel.z/t,a=n*r+s*o;if(a<0||a>t*1.3)continue;let l=n*-o+s*r;if(Math.abs(l)>2.6)continue;let c=l>=0?1:-1;this.dodgeX=-o*c,this.dodgeZ=r*c,this.dodgeT=.45,this.heading=Math.atan2(this.dodgeX,this.dodgeZ),e.driver==="player"&&Math.random()<.6&&(this.dodgeT=.45,this.fleeAfter=!0);return}this.fleeAfter&&!(this.dodgeT>0)&&(this.fleeAfter=!1,this.startFlee(S.player.getPos()))}}startFlee(e){this.type!=="civ"||this.dead||(this.state="flee",this.timer=_e(6,10),this.fleeFrom={x:e.x,z:e.z})}update(e){if(this.dead){if(this.deadTime+=e,this.fly){this.fly.vy-=20*e,this.pos.x+=this.fly.vx*e,this.pos.y+=this.fly.vy*e,this.pos.z+=this.fly.vz*e,this.root.rotation.x+=this.fly.spin*e,On(this.pos,.3,this.pos.y);let a=Gt(this.pos.x,this.pos.z);this.pos.y<=a&&(this.pos.y=a,this.fly=null,this.root.rotation.set(-Math.PI/2,this.heading,0,"YXZ"),Dh(this.pos.x,this.pos.y,this.pos.z,_e(.7,1.1),4849664))}this.root.position.set(this.pos.x,this.pos.y+(this.fly?.4:.15),this.pos.z);return}let t=this.pos.x,n=this.pos.z,s=.55,r=!1;if(this.dodgeT>0)this.dodgeT-=e,this.pos.x+=this.dodgeX*7*e,this.pos.z+=this.dodgeZ*7*e,On(this.pos,.35,.5),s=1.1;else if(this.state==="walk")this.walk(e);else if(this.state==="flee"){this.timer-=e;let a=this.pos.x-this.fleeFrom.x,l=this.pos.z-this.fleeFrom.z,c=Math.hypot(a,l)||1,h=5.5;this.heading=Math.atan2(a/c+Math.sin(this.phase*.1)*.3,l/c),this.pos.x+=Math.sin(this.heading)*h*e,this.pos.z+=Math.cos(this.heading)*h*e,On(this.pos,.35,.5),s=1,this.timer<=0&&(this.needRespawn=!0)}else this.state==="enemy"&&(r=this.enemy(e));this.type==="civ"&&!this.clerk&&!(this.dodgeT>0)&&this.watchCars();let o=Math.hypot(this.pos.x-t,this.pos.z-n);this.phase+=o*2.6,this.pos.y=Gt(this.pos.x,this.pos.z),this.root.position.set(this.pos.x,this.pos.y+.03,this.pos.z),this.root.rotation.y=this.heading,wh(this.m,this.phase,o>.001?s:0,r)}walk(e){let t=this.axis==="z"?this.pos.z:this.pos.x,n=this.dir*this.speed*e;this.axis==="z"?(this.pos.x=this.line,this.pos.z+=n):(this.pos.z=this.line,this.pos.x+=n);let s=this.axis==="z"?this.pos.z:this.pos.x;if(s<Bh||s>kh)this.dir*=-1,this.axis==="z"?this.pos.z=et(this.pos.z,Bh,kh):this.pos.x=et(this.pos.x,Bh,kh);else for(let r of qd)if((t-r)*(s-r)<0){Math.random()<.35&&(this.axis=this.axis==="z"?"x":"z",this.line=r,this.dir=Math.random()<.5?1:-1,this.axis==="z"?this.pos.x=r:this.pos.z=r);break}this.heading=this.axis==="z"?this.dir>0?0:Math.PI:this.dir>0?Math.PI/2:-Math.PI/2;for(let r of S.noises)if(S.time-r.t<.5&&Math.hypot(r.x-this.pos.x,r.z-this.pos.z)<r.r){this.startFlee(r);break}}enemy(e){let t=S.player;if(t.dead)return!1;let n=t.getPos(),s=n.x-this.pos.x,r=n.z-this.pos.z,o=Math.hypot(s,r),a=this.type==="cop";if(a&&S.wanted===0)return this.alert=!1,!1;if(!this.alert&&(o<45||a&&o<110)&&(this.alert=!0),!this.alert||o>(a?140:90))return!1;this.heading=Math.atan2(s,r);let l=vh(this.pos.x,this.pos.z,n.x,n.z),c=this.hp<(a?50:35),h=0;c&&l&&o<35?h=-3.5:o>22||!l?h=a?4.2:3.4:o<8&&(h=-2);let f=Math.sin(S.time*(c?1.6:.8)+this.phase)*(c?3:1.6),u=Math.sin(this.heading),d=Math.cos(this.heading);if(this.pos.x+=(u*h-d*f)*e,this.pos.z+=(d*h+u*f)*e,On(this.pos,.35,.5),this.shootCD-=e,this.aimT=l?(this.aimT||0)+e:0,this.shootCD<=0&&l&&o<65){let g=a?S.wanted:2;this.shootCD=_e(.6,1.2)*(a&&S.wanted>=4?.6:1),this.m.armR.updateMatrixWorld(!0);let v=this.m.gun.getWorldPosition($0).clone();Ya(v);let p=Math.min(1,this.aimT/2.5),m=et(.5-o/120+p*.15+g*.03,.12,.65)*(t.vehicle?.75:1)*(t.moving?.8:1),_=Math.random()<m,E=new L(n.x+(_?0:_e(-2,2)),n.y+1.2+(_?0:_e(-1,1)),n.z+(_?0:_e(-2,2)));go(v,E),gt(a&&S.wanted>=4?"rifle":"shot",bn(this.pos.x,this.pos.y,this.pos.z)*.8);let y=a?6+S.wanted*1.5:7;_&&(t.vehicle?t.vehicle.damage(y*5,"enemy"):t.damage(y,a?"police":"gang"))}return!0}remove(){S.scene.remove(this.root),this.removed=!0,this.m.dispose&&this.m.dispose();let e=S.peds.indexOf(this);e>=0&&S.peds.splice(e,1)}};function pf(i,e,t,n){for(let s=0;s<20;s++){let r=Math.random()<.5?"x":"z",o=qd.filter(u=>Math.abs(u-(r==="z"?i:e))<n);if(!o.length)continue;let a=_n(o),l=et((r==="z"?e:i)+_e(-n,n),Bh,kh),c=r==="z"?a:l,h=r==="z"?l:a,f=Math.hypot(c-i,h-e);if(!(f<t||f>n))return{x:c,z:h,axis:r,line:a,dir:Math.random()<.5?1:-1}}return null}function wS(i,e){let t=Math.sin(i.heading),n=Math.cos(i.heading),s=i.pos.x+n*(i.spec.W/2+1),r=i.pos.z-t*(i.spec.W/2+1),o=new an(s,r,{type:e?"cop":"civ"});e?(o.alert=!0,o.state="enemy",o.m.gun.visible=!0):o.startFlee(S.player.pos)}var Gh=ii.length,X0=i=>({x:ii[i[0]],z:ii[i[1]]});function J0(i){let[e,t]=i,n=[];return e>0&&n.push([e-1,t]),e<Gh-1&&n.push([e+1,t]),t>0&&n.push([e,t-1]),t<Gh-1&&n.push([e,t+1]),n}function Hh(i,e){let t=X0(i),n=X0(e),s=Math.sign(n.x-t.x),r=Math.sign(n.z-t.z);return{A:t,B:n,dx:s,dz:r,rx:-r,rz:s,len:Math.abs(n.x-t.x)+Math.abs(n.z-t.z)}}var AS=(i,e)=>i&&e&&i[0]===e[0]&&i[1]===e[1];function ja(i,e,t,n,s,r="traffic"){for(let o=0;o<25;o++){let a=[Math.floor(Math.random()*Gh),Math.floor(Math.random()*Gh)],l=_n(J0(a)),c=Hh(a,l),h=_e(20,c.len-30),f=c.A.x+c.rx*3.5+c.dx*h,u=c.A.z+c.rz*3.5+c.dz*h,d=Math.hypot(f-i,u-e);if(d<t||d>n||S.vehicles.some(p=>Math.hypot(p.pos.x-f,p.pos.z-u)<12))continue;let g=new Tn(s,f,u,Math.atan2(c.dx,c.dz));g.ai={mode:r,a,b:l,next:null,panic:0,stuck:0,rev:0,shootCD:_e(1,2),honk:0};let v=r==="police"?15:10;return g.vel.set(Math.sin(g.heading)*v,0,Math.cos(g.heading)*v),g}return null}function RS(i,e){let t=Math.sin(i.heading),n=Math.cos(i.heading),s=-n,r=t,o=e,a=(c,h,f)=>{let u=c-i.pos.x,d=h-i.pos.z,g=u*t+d*n;if(g<=1||g>e)return;Math.abs(u*s+d*r)<f&&(o=Math.min(o,g))};for(let c of S.vehicles)c!==i&&!(c.isPlane&&!c.onGround)&&a(c.pos.x,c.pos.z,2.6);for(let c of S.peds)!c.dead&&Math.abs(c.pos.x-i.pos.x)<e&&Math.abs(c.pos.z-i.pos.z)<e&&a(c.pos.x,c.pos.z,1.8);let l=S.player;return!l.vehicle&&!l.dead&&a(l.pos.x,l.pos.z,1.9),o<e?o:-1}function gf(i,e,t,n,s=2.2){let r=li(Math.atan2(e-i.pos.x,t-i.pos.z)-i.heading),o=i.fwdSpeed();return{steer:et(-r*s,-1,1),throttle:et((n-o)*.3,-1,1),handbrake:!1,diff:r}}function K0(i,e){let t=i.ai,n=Hh(t.a,t.b),s=i.pos.x-(n.A.x+n.rx*3.5),r=i.pos.z-(n.A.z+n.rz*3.5),o=s*n.dx+r*n.dz;if(!t.next&&o>n.len-30){let d=J0(t.b).filter(g=>!AS(g,t.a));t.next=_n(d)}let a,l,c=!1;if(t.next&&o>n.len-13){let d=Hh(t.b,t.next);a=d.A.x+d.rx*3.5+d.dx*10,l=d.A.z+d.rz*3.5+d.dz*10,c=d.dx!==n.dx||d.dz!==n.dz,(Math.hypot(a-i.pos.x,l-i.pos.z)<7||o>n.len+12)&&(t.a=t.b,t.b=t.next,t.next=null)}else{let d=Math.min(o+10,n.len-12);if(a=n.A.x+n.rx*3.5+n.dx*d,l=n.A.z+n.rz*3.5+n.dz*d,t.next&&o>n.len-25){let g=Hh(t.b,t.next);c=g.dx!==n.dx||g.dz!==n.dz}}t.panic=Math.max(0,t.panic-e);for(let d of S.noises)if(S.time-d.t<.4&&Math.hypot(d.x-i.pos.x,d.z-i.pos.z)<d.r){t.panic=Math.max(t.panic,8);break}let h=t.panic>0?24:c?7:13;if(t.panic<=0){let d=Yd(n.dx!==0?"x":"z"),g=n.len-13.5-o;d!=="g"&&g>-1&&g<32&&!(d==="y"&&g<8)&&(h=Math.min(h,Math.max(0,g*.8)))}let f=RS(i,t.panic>0?9:15);if(f>0){h=f<7?0:Math.min(h,(f-6)*1.2),t.honk-=e;let d=S.player;f<9&&t.honk<=0&&!d.vehicle&&Math.hypot(d.pos.x-i.pos.x,d.pos.z-i.pos.z)<12&&(t.honk=4,gt("horn",bn(i.pos.x,i.pos.y,i.pos.z,80)))}let u=gf(i,a,l,h);return h===0&&(u.handbrake=i.speed<.5),u}function CS(i,e){let t=i.ai,n=S.player;if(S.wanted===0||n.dead)return i.isBoat?{throttle:0,steer:0,handbrake:!0}:PS(i,e);if(t.mode==="roadblock")return{throttle:0,steer:0,handbrake:!0};let s=n.getPos(),r=n.vehicle?n.vehicle.vel:$0.set(0,0,0),o=S.lostTimer<3,a,l,c=Math.hypot(s.x-i.pos.x,s.z-i.pos.z);if(o||c<25){let d=et(c/Math.max(18,i.speed),.3,1.6);if(a=s.x+r.x*d,l=s.z+r.z*d,n.vehicle&&c<22&&n.vehicle.speed>10){let g=n.vehicle.heading,v=t.pitSide=t.pitSide||(Math.random()<.5?1:-1);a=s.x-Math.sin(g)*1.8+Math.cos(g)*v*1.2+r.x*.25,l=s.z-Math.cos(g)*1.8-Math.sin(g)*v*1.2+r.z*.25}}else{let d=S.lastSeen||s,g=S.time*.25+(t.searchOff=t.searchOff??Math.random()*6);a=d.x+Math.cos(g)*45,l=d.z+Math.sin(g)*45}let h=Math.hypot(a-i.pos.x,l-i.pos.z),f=h>30?i.spec.maxSpeed*.95:h>12?Math.max(16,n.vehicle?n.vehicle.speed+7:14):n.vehicle&&n.vehicle.speed>6?n.vehicle.speed+6:0;if(!o&&c>25&&(f=Math.min(f,22)),!n.vehicle&&c<25&&(f=c>9?6:0),t.rev>0)return t.rev-=e,{throttle:-1,steer:t.revSteer,handbrake:!1};let u=gf(i,a,l,f,2.8);return Math.abs(u.diff)>.9&&i.speed>18&&(u.throttle=Math.min(u.throttle,-.4)),f>3&&i.speed<1.2?(t.stuck+=e,t.stuck>1&&(t.rev=1.1,t.revSteer=-u.steer||1,t.stuck=0)):t.stuck=0,f===0&&(u.handbrake=!0),u}function PS(i,e){return i.ai.a?K0(i,e):{throttle:0,steer:0,handbrake:!0}}function IS(i,e){let t=i.ai,n=t.cps[Math.min(t.cp,t.cps.length-1)];if(Math.hypot(n.x-i.pos.x,n.z-i.pos.z)<14&&(t.cp++,t.cp>=t.cps.length&&(t.finished=!0,t.cp=t.cps.length)),S.freeze||t.finished)return{throttle:0,steer:0,handbrake:!0};let r=gf(i,n.x,n.z,i.spec.maxSpeed*t.skill,2.4);return Math.abs(r.diff)>.5&&i.speed>22&&(r.throttle=-.6),i.speed<1&&!S.freeze&&(t.stuck=(t.stuck||0)+e,t.stuck>1.5&&(t.rev=1.2,t.stuck=0)),t.rev>0?(t.rev-=e,{throttle:-1,steer:-r.steer,handbrake:!1}):r}var hf=0,uf=0,vo=0;function j0(){S.spawnFleeingDriver=wS;let i=S.player;for(let e=0;e<Y0;e++){let t=pf(i.pos.x,i.pos.z,15,200);t&&new an(t.x,t.z,t)}for(let e=0;e<Z0;e++)ja(i.pos.x,i.pos.z,40,300,Q0());for(let e of ls)e.vehicle=null,Math.hypot(e.x-i.pos.x,e.z-i.pos.z)<130&&(e.vehicle=new Tn(e.spec,e.x,e.z,e.h,{persistent:!0}),e.vehicle.spot=e)}function Q0(){let i=Math.random();return i<.42?"sedan":i<.58?"taxi":i<.72?"tacona":i<.8?"rango":i<.85?"mustango":i<.89?"ferrino":i<.93?"aston":i<.96?"porsa":i<.985?"lambora":"veloce"}function eg(i){let e=S.player,t=e.getPos();for(let r=S.peds.length-1;r>=0;r--){let o=S.peds[r],a=Math.hypot(o.pos.x-t.x,o.pos.z-t.z);if(o.root.visible=a<170||!!o.mission,(a<260||o.mission)&&o.update(i),o.mission)continue;if(a>250||o.needRespawn&&a>50||o.dead&&o.deadTime>40&&a>30||o.dead&&o.deadTime>90){if(o.type!=="civ"){o.remove();continue}let c=pf(t.x,t.z,80,200);c&&(o.pos.set(c.x,0,c.z),o.axis=c.axis,o.line=c.line,o.dir=c.dir,o.type="civ",o.reset())}}hf-=i;let n=S.peds.filter(r=>r.type==="civ").length;if(hf<=0&&n<Y0){hf=.5;let r=pf(t.x,t.z,80,200);r&&new an(r.x,r.z,r)}for(let r of ls){let o=Math.hypot(r.x-t.x,r.z-t.z);!r.vehicle&&o<130&&o>60?(r.vehicle=new Tn(r.spec,r.x,r.z,r.h,{persistent:!0}),r.vehicle.spot=r):r.vehicle&&o>180&&r.vehicle.driver!=="player"&&!r.vehicle.mission?(r.vehicle.remove(),r.vehicle=null):r.vehicle&&(r.vehicle.removed||Math.hypot(r.vehicle.pos.x-r.x,r.vehicle.pos.z-r.z)>20)&&(r.vehicle.spot=null,r.vehicle=null)}let s=0;for(let r=S.vehicles.length-1;r>=0;r--){let o=S.vehicles[r];if(o.driver==="player")continue;let a=Math.hypot(o.pos.x-t.x,o.pos.z-t.z),l=o.ai;l&&l.mode==="traffic"&&s++;let c=null;l&&!o.dead&&(l.mode==="traffic"?c=K0(o,i):l.mode==="police"||l.mode==="roadblock"?c=CS(o,i):l.mode==="race"&&(c=IS(o,i))),(a<400||o.mission||l&&l.mode==="race")&&o.update(i,c),(a>(o.dead?120:330)||l&&l.mode==="roadblock"&&a>260)&&!o.mission&&!o.spot&&o!==S.plane&&!(l&&l.mode==="race")?l&&l.mode==="police"&&S.wanted>0&&a<500||o.remove():o.dead&&o.deadTime>60&&a>60&&!o.mission&&o.remove()}uf-=i,uf<=0&&s<Z0&&(uf=.7,ja(t.x,t.z,120,300,Q0())),NS(i)}var fr=0,q0=0,df=0,ff=0,LS=i=>i.ai&&(i.ai.mode==="police"||i.ai.mode==="roadblock")&&!i.dead,mf=class{constructor(e,t){this.parts=f0(),this.root=this.parts.root,this.root.userData.entity=this,this.pos=new L(e,70,t),this.vel=new L,this.heading=0,this.hp=700,this.dead=!1,this.shootCD=2,this.leave=0,this.spin=0,S.scene.add(this.root),S.helis.push(this)}damage(e,t){this.dead||(this.hp-=e,this.hp<=0&&(this.dead=!0,this.fallV=0,t==="player"&&Ji(3),tg("\xA1Derribaste el helic\xF3ptero!")))}update(e){let t=S.player,n=t.getPos();if(this.parts.rotor.rotation.y+=e*28,this.dead){this.fallV+=18*e,this.pos.y-=this.fallV*e,this.spin+=e*4,this.root.rotation.y+=this.spin*e*3,Math.random()<.6&&ig(this.pos),this.pos.y<=Gt(this.pos.x,this.pos.z)+1&&(Uh(this.pos.clone(),"player",1.6),this.remove()),this.root.position.copy(this.pos);return}S.wanted<4||t.dead?this.leave+=e:this.leave=0;let s,r,o=34;if(this.leave>0){if(s=this.pos.x+300,r=this.pos.z+300,o=120,this.leave>25){this.remove();return}}else{let E=S.time*.35;s=n.x+Math.cos(E)*28,r=n.z+Math.sin(E)*28,o=Math.max(o,Gt(n.x,n.z)+30)}let a=s-this.pos.x,l=o-this.pos.y,c=r-this.pos.z,h=42;this.vel.x+=et(a*.8-this.vel.x,-14,14)*e,this.vel.z+=et(c*.8-this.vel.z,-14,14)*e;let f=Math.hypot(this.vel.x,this.vel.z);f>h&&(this.vel.x*=h/f,this.vel.z*=h/f),this.vel.y=et(l,-8,8),this.pos.addScaledVector(this.vel,e);let u=Math.atan2(n.x-this.pos.x,n.z-this.pos.z);this.heading=li(this.heading+li(u-this.heading)*Math.min(1,e*2)),this.root.position.copy(this.pos),this.root.rotation.set(0,this.heading,0);let d=Math.sin(this.heading),g=Math.cos(this.heading),v=this.vel.x*d+this.vel.z*g,p=this.vel.x*-g+this.vel.z*d;this.parts.body.rotation.set(et(v*.012,-.35,.35),0,et(-p*.012,-.35,.35));let m=this.parts.beam;m.material.opacity=S.night>.4?.1:0,m.material.opacity>0&&(m.lookAt(n.x,n.y,n.z),m.rotateX(Math.PI/2));let _=Math.hypot(n.x-this.pos.x,n.z-this.pos.z);if(this.shootCD-=e,this.leave===0&&_<95&&this.shootCD<=0&&!t.dead){this.shootCD=_e(.35,.7);let E=new L(this.pos.x,this.pos.y-1,this.pos.z),y=t.vehicle&&t.vehicle.speed>25,M=Math.random()<(y?.1:.2);go(E,new L(n.x+(M?0:_e(-3,3)),n.y+1,n.z+(M?0:_e(-3,3)))),gt("smg",bn(E.x,E.y,E.z,220)*.8),M&&(t.vehicle?t.vehicle.damage(40,"police"):t.damage(9,"police"))}}remove(){S.scene.remove(this.root);let e=S.helis.indexOf(this);e>=0&&S.helis.splice(e,1),this.removed=!0}},tg=()=>{},ig=()=>{};function ng(i,e){tg=i,ig=e}function DS(i){let e=i.vehicle;if(!e||e.isBoat||e.isPlane||e.speed<10)return!1;let t=e.vel.x/e.speed,n=e.vel.z/e.speed,s=Math.abs(t)>Math.abs(n),r=ii.reduce((h,f)=>Math.abs(f-(s?e.pos.z:e.pos.x))<Math.abs(h-(s?e.pos.z:e.pos.x))?f:h,ii[0]);if(Math.abs(r-(s?e.pos.z:e.pos.x))>9)return!1;let o=150,a=s?e.pos.x+Math.sign(t)*o:r,l=s?r:e.pos.z+Math.sign(n)*o;for(let h of ii)s&&Math.abs(a-h)<14&&(a+=Math.sign(t)*18),!s&&Math.abs(l-h)<14&&(l+=Math.sign(n)*18);if(a<Hi-5||a>yn+5||l<Hi-5||l>yn+5)return!1;let c=[];for(let h of[-3.6,3.6]){let f=s?a:r+h,u=s?r+h:l,d=new Tn(S.wanted>=4?"policeSuv":"police",f,u,s?h>0?0:Math.PI:h>0?Math.PI/2:-Math.PI/2);d.ai={mode:"roadblock",shootCD:_e(.5,1.5),stuck:0,rev:0},c.push(d)}for(let h of[-1,1]){let f=s?a-Math.sign(t)*3:r+h*6.5,u=s?r+h*6.5:l-Math.sign(n)*3,d=new an(f,u,{type:"cop"});d.state="enemy",d.alert=!0,d.m.gun.visible=!0}return!0}function NS(i){let e=S.player,t=e.getPos(),n=S.vehicles.filter(LS);for(let u=S.helis.length-1;u>=0;u--)S.helis[u].update(i);q0+=i;let s=S.wanted>0,r=Math.floor(q0*6)%2;Eh.emissiveIntensity=s?r?3:.1:0,Th.emissiveIntensity=s?r?.1:3:0;let o=1e9;for(let u of n)o=Math.min(o,Math.hypot(u.pos.x-t.x,u.pos.z-t.z));for(let u of S.helis)u.dead||(o=Math.min(o,Math.hypot(u.pos.x-t.x,u.pos.z-t.z)*1.5));if(A0(s?et(1-o/150,0,1):0,S.time),S.wanted<=0||e.dead){fr=0;return}let a=!1;for(let u of n)if(Math.hypot(u.pos.x-t.x,u.pos.z-t.z)<110&&vh(u.pos.x,u.pos.z,t.x,t.z,2)){a=!0;break}for(let u of S.peds)u.type==="cop"&&!u.dead&&u.pos.distanceTo(t)<70&&(a=!0);for(let u of S.helis)!u.dead&&u.leave===0&&Math.hypot(u.pos.x-t.x,u.pos.z-t.z)<140&&(a=!0);a?(S.lostTimer=0,S.lastSeen={x:t.x,z:t.z}):S.lostTimer+=i,S.lostTimer>12+S.wanted*5&&(S.wanted--,S.crime=Ja[S.wanted],S.lostTimer=0);let l=[0,2,3,5,7,9][S.wanted];vo-=i;let c=e.vehicle&&e.vehicle.isBoat;if(n.filter(u=>u.ai.mode==="police"&&!u.isBoat).length<l&&vo<=0&&!c&&(vo=2,ja(t.x,t.z,100,220,S.wanted>=4&&Math.random()<.5?"policeSuv":"police","police")||(vo=.4)),c&&vo<=0&&n.filter(u=>u.isBoat).length<Math.min(3,S.wanted)){vo=4;let u=Math.random()*Math.PI*2,d=Math.max(Ns+20,t.x+Math.cos(u)*140),g=t.z+Math.sin(u)*140,v=new Tn("lancha",d,g,Math.atan2(t.x-d,t.z-g),{color:736657});v.ai={mode:"police",shootCD:_e(1,2),stuck:0,rev:0}}if(df-=i,S.wanted>=3&&df<=0&&e.vehicle&&!c&&(df=DS(e)?28:3),ff-=i,S.wanted>=4&&S.helis.filter(u=>!u.dead&&u.leave===0).length<(S.wanted>=5?2:1)&&ff<=0){ff=20;let u=Math.random()*Math.PI*2;new mf(t.x+Math.cos(u)*250,t.z+Math.sin(u)*250)}if(!e.vehicle){for(let u of n)if(!(u.isBoat||u.ai.deployed||u.speed>2)&&!(Math.hypot(u.pos.x-t.x,u.pos.z-t.z)>40)&&(u.ai.deployed=!0,!(S.peds.filter(d=>d.type==="cop"&&!d.dead).length>10)))for(let d of[-1,1]){let g=Math.sin(u.heading),v=Math.cos(u.heading),p=new an(u.pos.x+v*d*2,u.pos.z-g*d*2,{type:"cop"});p.state="enemy",p.alert=!0,p.m.gun.visible=!0}}for(let u of n){let d=Math.hypot(u.pos.x-t.x,u.pos.z-t.z);if(u.ai.shootCD-=i,S.wanted>=2&&d<50&&u.ai.shootCD<=0&&vh(u.pos.x,u.pos.z,t.x,t.z,1.5)){u.ai.shootCD=_e(.5,1)*(S.wanted>=4?.55:1);let g=new L(u.pos.x,u.pos.y+1.3,u.pos.z);Ya(g);let v=e.vehicle&&e.vehicle.speed>22,p=Math.random()<(v?.14:.28)*(1+S.wanted*.08);go(g,new L(t.x+(p?0:_e(-2,2)),t.y+1.2,t.z+(p?0:_e(-2,2)))),gt(S.wanted>=4?"rifle":"shot",bn(g.x,g.y,g.z)*.7),p&&(e.vehicle?e.vehicle.damage(28+S.wanted*4,"police"):e.damage(5+S.wanted,"police"))}}let h=!1;if(e.vehicle)for(let u of n)!u.isBoat&&Math.hypot(u.pos.x-t.x,u.pos.z-t.z)<7&&u.speed<4&&(h=!0);for(let u of S.peds)u.type==="cop"&&!u.dead&&u.pos.distanceTo(t)<2.5&&(h=!0);let f=!e.vehicle||e.vehicle.speed<1.5;h&&f?fr+=i:fr=Math.max(0,fr-i),fr>2.2&&(fr=0,S.busted=!0),S.bustProgress=fr/2.2}var US=new Lt(1,1,1,32,1,!0),cn=class{constructor(e,t,n=1.6,s=16765773,r=3){this.x=e,this.z=t,this.r=n,this.mesh=new oe(US,new wi({color:s,transparent:!0,opacity:.4,side:pi,depthWrite:!1,blending:nn})),this.mesh.scale.set(n,r,n),this.mesh.position.set(e,Gt(e,t)+r/2,t),S.scene.add(this.mesh)}inside(e,t=0){return Math.hypot(e.x-this.x,e.z-this.z)<this.r+t}update(e){this.mesh.material.opacity=.3+Math.sin(e*4)*.12,this.mesh.rotation.y=e}remove(){S.scene.remove(this.mesh),this.mesh.material.dispose()}},xf=class{constructor(e,t,n,s,r=12){this.x=e,this.y=t,this.z=n,this.r=r,this.mesh=new oe(new Ss(r,.7,10,40),new wi({color:16765773,transparent:!0,opacity:.85})),this.mesh.position.set(e,t,n),this.mesh.rotation.y=s,S.scene.add(this.mesh)}setActive(e){this.mesh.material.color.setHex(e?16765773:4172287),this.mesh.material.opacity=e?.9:.35}remove(){S.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},wn=()=>S.player,Qa=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function el(i,e,t,n,s){let r=new Tn(i,e,t,n,{color:s});return r.mission=!0,r}var pr=[{title:"Llegada a B\xE1varo",start:{x:175,z:115},reward:5e3,begin(i){ae.say("<b>T\xEDo Ram\xF3n:</b> \xA1Klk, sobrino! Bienvenido a Punta Cana. Aqu\xED se vive bien, pero hay que moverse.",5),ae.say("<b>T\xEDo Ram\xF3n:</b> Te dej\xE9 un Ferrino Rosso en el concesionario Supercarros. B\xFAscalo y ll\xE9valo a la Marina de Cap Cana.",6),i.car=el("ferrino",125,-76,Math.PI/2),i.step=0},update(i,e){let t=wn();if(i.car.dead)return{fail:"\xA1Destruiste el Ferrino!"};if(i.step===0)ae.objective("Ve al <b>concesionario</b> y s\xFAbete al <b>Ferrino Rosso</b>"),S.objectivePos={x:i.car.pos.x,z:i.car.pos.z},t.vehicle===i.car&&(i.step=1,i.time=150,i.mk=new cn(st.marina.x,st.marina.z,6),ae.say("<b>T\xEDo Ram\xF3n:</b> \xA1Ese motor ruge! Tienes poco tiempo, el comprador est\xE1 esperando en la marina.",5));else{if(i.time-=e,ae.timer(i.time),i.mk.update(S.time),i.time<=0)return{fail:"Se acab\xF3 el tiempo"};if(t.vehicle!==i.car)ae.objective("Vuelve al <b>Ferrino</b>"),S.objectivePos={x:i.car.pos.x,z:i.car.pos.z};else if(ae.objective("Lleva el Ferrino a la <b>Marina de Cap Cana</b> sin romperlo"),S.objectivePos={x:st.marina.x,z:st.marina.z},i.mk.inside(i.car.pos,1)&&i.car.speed<8)return{ok:!0,extra:i.car.hp<i.car.maxHp*.5?"El carro lleg\xF3 golpeado\u2026":"\xA1Lleg\xF3 impecable!"}}},end(i){i.mk&&i.mk.remove(),i.car&&!i.ok&&(i.car.mission=!1),i.car&&(i.car.mission=!1)}},{title:"Los Cuervos",start:{x:-462,z:210},reward:8e3,begin(i){ae.say("<b>T\xEDo Ram\xF3n:</b> Una banda, Los Cuervos, le est\xE1 cobrando \u201Cpeaje\u201D a los turistas en los almacenes del oeste.",5),ae.say("<b>T\xEDo Ram\xF3n:</b> Toma este subfusil. S\xE1calos de ah\xED. Cuidado, que ellos tambi\xE9n disparan.",5),wn().give(2,150),wn().give(1,48),ae.big("SUBFUSIL","#7fd8ff",2.5,"Rueda del rat\xF3n o 1-5 para cambiar de arma"),i.gang=[[-570,195],[-565,212],[-580,216],[-552,200],[-575,172],[-545,228],[-590,240]].map(([e,t])=>new an(e,t,{type:"gang",mission:!0,hp:90}))},update(i){let e=i.gang.filter(n=>!n.dead).length;if(ae.objective(`Elimina a <b>Los Cuervos</b> (${e} restantes)`),e===0)return{ok:!0};let t=i.gang.find(n=>!n.dead);S.objectivePos=Qa(wn().getPos(),st.gang)>80?{x:st.gang.x,z:st.gang.z}:t?{x:t.pos.x,z:t.pos.z}:null},end(i){for(let e of i.gang||[])e.mission=!1,e.dead||e.remove()}},{title:"Vuelo Panor\xE1mico",start:{x:-380,z:-475},reward:15e3,begin(i){ae.say("<b>Capitana Mena:</b> El aeropuerto quiere un video a\xE9reo de la costa. S\xFAbete a la avioneta y pasa por todos los aros.",6),ae.say("<b>Controles de vuelo:</b> W/S motor \xB7 \u2191/\u2193 subir/bajar la nariz \xB7 A/D inclinar \xB7 Q/E tim\xF3n \xB7 Espacio frenos",7),(!S.plane||S.plane.dead||S.plane.removed)&&yf(),i.step=0;let e=[[-60,35,-600],[180,55,-560],[400,70,-420],[470,60,-120],[470,50,180],[420,45,450],[180,70,520],[-200,90,320],[-450,75,-60],[-560,45,-420]];i.rings=e.map((t,n)=>{let s=e[n+1]||[-370,0,-600],r=e[n-1]||[-640,0,-600],o=Math.atan2(s[0]-r[0],s[2]-r[2]);return new xf(t[0],t[1],t[2],o)}),i.idx=0,i.rings.forEach((t,n)=>t.setActive(n===0))},update(i){let e=wn(),t=S.plane;if(!t||t.dead)return{fail:"La avioneta se estrell\xF3"};if(i.step===0)ae.objective("S\xFAbete a la <b>avioneta</b> en la pista"),S.objectivePos={x:t.pos.x,z:t.pos.z},e.vehicle===t&&(i.step=1,ae.say("<b>Capitana Mena:</b> Acelera con W por la pista y cuando pases de ~90 km/h sube la nariz con \u2191.",6));else if(i.step===1){if(e.vehicle!==t){ae.objective("Vuelve a la <b>avioneta</b>"),S.objectivePos={x:t.pos.x,z:t.pos.z};return}let n=i.rings[i.idx];ae.objective(`Pasa por los <b>aros</b> (${i.idx}/${i.rings.length})`),S.objectivePos={x:n.x,z:n.z},Math.hypot(t.pos.x-n.x,t.pos.y+1.2-n.y,t.pos.z-n.z)<n.r+2&&(gt("pickup"),n.remove(),i.idx++,i.idx>=i.rings.length?(i.step=2,ae.say("<b>Capitana Mena:</b> \xA1Tremendas tomas! Ahora aterriza en la pista con cuidado.",5)):i.rings[i.idx].setActive(!0))}else if(ae.objective("Aterriza en la <b>pista</b> y detente"),S.objectivePos={x:-370,z:-600},t.onGround&&t.airSpeed<5&&t.pos.x>$t.x0&&t.pos.x<$t.x1&&t.pos.z>$t.z0-10&&t.pos.z<$t.z1+10)return{ok:!0}},end(i){for(let e of i.rings||[])e.remove()},blips(i){return i.rings?i.rings.slice(i.idx,i.idx+1).map(e=>({x:e.x,z:e.z,c:"#ffd34d",s:6,edge:!0})):[]}},{title:"Carrera de la Costa",start:{x:366,z:300},reward:2e4,begin(i){ae.say("<b>Yeimy:</b> \xBFT\xFA eres el sobrino de Ram\xF3n? Dicen que manejas duro. Te presto mi Lambora. G\xE1nales a estos dos y es tuyo el premio.",6),i.car=el("lambora",353.5,290,Math.PI);let e=[[350,100],[350,-100],[350,-300],[350,-450],[150,-450],[-50,-450],[-50,-250],[-50,-50],[-50,150],[150,150],[350,150],[350,280]].map(([t,n])=>({x:t,z:n}));i.cps=e,i.cp=0,i.rivals=[["ferrino",346.5,292,16734751],["aston",346.5,306,1710618]].map(([t,n,s,r],o)=>{let a=el(t,n,s,Math.PI,r);return a.ai={mode:"race",cps:e,cp:0,skill:o===0?.78:.72,finished:!1},a}),i.step=0,i.place=1},update(i,e){let t=wn();if(i.car.dead)return{fail:"Destruiste el Lambora"};if(i.step===0){ae.objective("S\xFAbete al <b>Lambora Toro</b>"),S.objectivePos={x:i.car.pos.x,z:i.car.pos.z},S.freeze=!0,t.vehicle===i.car&&(i.step=1,i.count=3.99);return}if(i.step===1){i.count-=e,ae.big(i.count>1?String(Math.floor(i.count)):"\xA1YA!","#ffd34d",.6),i.count<=1&&(i.step=2,S.freeze=!1,i.mks=null,gt("pickup"));return}t.vehicle!==i.car&&(ae.objective("\xA1Vuelve al Lambora!"),S.objectivePos={x:i.car.pos.x,z:i.car.pos.z});let n=i.cps[i.cp];if((!i.mk||i.mk.idx!==i.cp)&&(i.mk&&i.mk.remove(),i.mk=new cn(n.x,n.z,9,16765773,6),i.mk.idx=i.cp),i.mk.update(S.time),t.vehicle===i.car&&(ae.objective(`Carrera \xB7 punto de control <b>${i.cp+1}/${i.cps.length}</b>`),S.objectivePos={x:n.x,z:n.z},Qa(i.car.pos,n)<14&&(i.cp++,gt("pickup",.7),i.cp>=i.cps.length))){let r=i.rivals.filter(o=>o.ai.finished).length;return r===0?{ok:!0}:{fail:`Llegaste de ${r+1}\xBA lugar`}}let s=1;for(let r of i.rivals){if(r.ai.finished){s++;continue}let o=r.ai.cp,a=Qa(r.pos,i.cps[Math.min(o,i.cps.length-1)]),l=Qa(i.car.pos,n);(o>i.cp||o===i.cp&&a<l)&&s++}if(ae.race(`POSICI\xD3N ${s}/3`),i.rivals.every(r=>r.ai.finished))return{fail:"Llegaste de \xFAltimo"}},end(i){S.freeze=!1,ae.race(""),i.mk&&i.mk.remove();for(let e of i.rivals||[])e.mission=!1,e.ai=null;i.car&&(i.car.mission=!1)},blips(i){return i.rivals?i.rivals.filter(e=>!e.dead).map(e=>({x:e.pos.x,z:e.pos.z,c:"#ff8800",s:4})):[]}},{title:"El Golpe del Casino",start:{x:368,z:-175},reward:5e4,begin(i){ae.say("<b>T\xEDo Ram\xF3n:</b> Esta es la grande. El Casino Caribe guarda la plata de la temporada alta.",5),ae.say("<b>T\xEDo Ram\xF3n:</b> P\xE1rate en la puerta hasta que saquemos el dinero, despu\xE9s corre a la casa. La polic\xEDa va a llegar r\xE1pido.",6),i.mk=new cn(st.casino.x,st.casino.z,2.2,7143276),i.step=0,i.t=0},update(i,e){let t=wn();if(i.step===0)i.mk.update(S.time),ae.objective("Qu\xE9date en la <b>puerta del casino</b> mientras sacan el dinero"),S.objectivePos={x:st.casino.x,z:st.casino.z},!t.vehicle&&i.mk.inside(t.pos)?(i.t+=e,ae.progress(i.t/10),Math.floor(i.t*2)!==Math.floor((i.t-e)*2)&&gt("cash",.5)):ae.progress(i.t/10),i.t>=10&&(ae.progress(null),i.mk.remove(),i.step=1,Ki(4),ae.big("\xA1ALARMA!","#ff4444",2.5),i.mk=new cn(st.save.x,st.save.z,3,4172287),ae.say("<b>T\xEDo Ram\xF3n:</b> \xA1Tenemos el dinero! \xA1Corre a la casa, r\xE1pido!",4));else if(i.mk.update(S.time),ae.objective("Escapa a la <b>casa de seguridad</b>"),S.objectivePos={x:st.save.x,z:st.save.z},i.mk.inside(t.getPos(),2))return Ki(0),{ok:!0}},end(i){ae.progress(null),i.mk&&i.mk.remove()}},{title:"La B\xF3veda del Este",start:{x:-20,z:30},reward:6e4,allowRob:"banco",begin(i){ae.say("<b>T\xEDo Ram\xF3n:</b> El Banco del Este recibe hoy el dinero de todos los hoteles. Entra, llena la bolsa y no te dejes agarrar.",6),ae.say("<b>T\xEDo Ram\xF3n:</b> Despu\xE9s ve a la marina. Te dejo una lancha: por mar no te pueden seguir los carros.",6),i.step=0,i.t0=S.lastRob?S.lastRob.time:-1},update(i){let e=wn(),t=$i.find(n=>n.id==="banco");if(i.step===0){let n=S.robbing&&S.robbing();ae.objective(n?"Aguanta en la puerta del <b>banco</b> hasta llenar la bolsa":`Ve al <b>Banco del Este</b> y r\xF3balo (${S.touch?"bot\xF3n ROBAR":"tecla G"}, con un arma)`),n||(S.objectivePos={x:t.x,z:t.z}),S.time<t.cool&&!(S.lastRob&&S.lastRob.id==="banco"&&S.lastRob.time>i.t0)&&(t.cool=0),S.lastRob&&S.lastRob.id==="banco"&&S.lastRob.time>i.t0&&(i.step=1,Ki(5),i.boat=el("lancha",522,540,Math.PI/2,1118481),ae.say("<b>T\xEDo Ram\xF3n:</b> \xA1Tienes la plata! Toda la polic\xEDa va para all\xE1. \xA1Corre a la lancha en la marina!",5))}else if(i.step===1){if(i.boat.dead)return{fail:"Destruyeron la lancha"};ae.objective("Llega a la <b>lancha</b> en la marina"),S.objectivePos={x:i.boat.pos.x,z:i.boat.pos.z},e.vehicle===i.boat&&(i.step=2,i.mk=new cn(780,300,14,4172287,6),i.mk.mesh.position.y=1,ae.say("<b>T\xEDo Ram\xF3n:</b> Ahora mar adentro, al barco de pesca. All\xE1 nadie te va a buscar.",5))}else{if(i.boat.dead)return{fail:"Destruyeron la lancha"};if(i.mk.update(S.time),e.vehicle!==i.boat){ae.objective("Vuelve a la <b>lancha</b>"),S.objectivePos={x:i.boat.pos.x,z:i.boat.pos.z};return}if(ae.objective("Llega al <b>barco de pesca</b> mar adentro"),S.objectivePos={x:780,z:300},i.mk.inside(i.boat.pos,2))return Ki(0),{ok:!0,extra:"\xA1El bot\xEDn est\xE1 a salvo!"}}},end(i){i.mk&&i.mk.remove(),i.boat&&(i.boat.mission=!1)},blips(i){return i.step===2?[{x:780,z:300,c:"#3fa9ff",s:7,edge:!0}]:[]}},{title:"Cacer\xEDa del Cuervo",start:{x:160.5,z:40},reward:35e3,begin(i){ae.say("<b>Yeimy:</b> El jefe de Los Cuervos, \u201CEl Pinto\u201D, anda por la ciudad en un Mustango negro. Viene a vengarse.",6),ae.say("<b>Yeimy:</b> S\xE1calo de la calle: destruye su carro antes de que se escape. \xC9l y su gente disparan.",6);let e=wn().getPos();i.car=ja(e.x,e.z,90,200,"mustango","traffic"),i.car||(i.car=el("mustango",153.5,-40,0,1118481)),i.car.mission=!0,i.car.ai&&(i.car.ai.panic=1e9),i.car.hp=i.car.maxHp=2400,i.time=200,i.shoot=2},update(i,e){let t=wn(),n=i.car;if(n.dead)return{ok:!0,extra:"El Pinto no va a molestar m\xE1s"};if(n.removed)return{fail:"El Pinto se escap\xF3"};if(i.time-=e,ae.timer(i.time),i.time<=0)return{fail:"El Pinto se escap\xF3"};let s=t.getPos(),r=Qa(s,n.pos);if(ae.objective(`Destruye el <b>Mustango de El Pinto</b> \xB7 ${Math.round(n.hp/n.maxHp*100)}%`),S.objectivePos={x:n.pos.x,z:n.pos.z},r>420)return{fail:"El Pinto se escap\xF3"};if(i.shoot-=e,r<40&&i.shoot<=0){i.shoot=.8;let o=Math.random()<(t.vehicle&&t.vehicle.speed>20?.15:.3);gt("smg",.6),o&&(t.vehicle?t.vehicle.damage(30,"enemy"):t.damage(7,"gang"))}},end(i){ae.timer(null),i.car&&(i.car.mission=!1,i.car.ai&&(i.car.ai.panic=5))},blips(i){return i.car&&!i.car.dead?[{x:i.car.pos.x,z:i.car.pos.z,c:"#ff3030",s:6,edge:!0}]:[]}},{title:"Prueba de Fuego",start:{x:360.5,z:-100},reward:1e5,begin(i){ae.say("<b>T\xEDo Ram\xF3n:</b> \xDAltima prueba, sobrino. Toda la polic\xEDa de Punta Cana te va a buscar: cinco estrellas.",6),ae.say("<b>T\xEDo Ram\xF3n:</b> Aguanta vivo 90 segundos y despu\xE9s pi\xE9rdelos. Si lo logras, la ciudad es tuya.",6),Ki(5),i.t=90,i.step=0},update(i,e){if(i.step===0)i.t-=e,ae.timer(i.t),S.wanted<5&&Ki(5),ae.objective("\xA1Sobrevive con <b>5 estrellas</b>!"),i.t<=0&&(i.step=1,ae.timer(null),ae.say("<b>T\xEDo Ram\xF3n:</b> \xA1Aguantaste! Ahora pi\xE9rdete de la polic\xEDa.",5));else if(ae.objective("Pierde a la <b>polic\xEDa</b>"),S.wanted===0)return{ok:!0,extra:"Eres una leyenda de Punta Cana"}},end(){ae.timer(null)}}];function yf(){S.plane&&!S.plane.removed&&S.plane.remove(),S.plane=new Tn("plane",st.plane.x,st.plane.z,st.plane.h)}var ln=null,vf=null,_f=null,tl=0;function sg(){S.refreshStart=()=>Vh(),vf=new cn(st.shop.x,st.shop.z,1.4,16732240),_f=new cn(st.save.x,st.save.z,1.4,4172287),yf(),Vh()}function Vh(){if(ln&&(ln.remove(),ln=null),S.nextMissionPos=null,S.progress<pr.length&&!S.mission){let i=pr[S.progress].start;ln=new cn(i.x,i.z,1.8,16765773,4),S.nextMissionPos={x:i.x,z:i.z}}}function Mf(i){let e=S.mission;e&&(e.def.end(e),S.mission=null,S.objectivePos=null,ae.objective(""),ae.timer(null),ae.clearSay(),ae.big("MISI\xD3N FALLIDA","#ff4d4d",4,i||""),gt("fail"),Vh())}function rg(i){let e=wn();if(vf.update(S.time),_f.update(S.time),ln&&ln.update(S.time),S.plane&&S.plane.dead&&S.plane.deadTime>15&&!(S.mission&&S.mission.def===pr[2])){let s=e.getPos();Math.hypot(s.x-st.plane.x,s.z-st.plane.z)>150&&yf()}if(tl-=i,!e.vehicle&&!e.dead&&(vf.inside(e.pos)&&!S.uiOpen&&tl<=0&&(S.openShop(),tl=3),_f.inside(e.pos)&&tl<=0&&!S.mission&&(tl=6,S.save(),e.hp=100,ae.big("PARTIDA GUARDADA","#3fa9ff",2,"Salud restaurada"))),!S.mission){if(S.objectivePos=null,ln&&!e.dead&&ln.inside(e.getPos(),e.vehicle?1.5:0)&&S.wanted===0){let s=pr[S.progress];ln.remove(),ln=null,S.nextMissionPos=null;let r={def:s};S.mission=r,ae.big(s.title.toUpperCase(),"#ffd34d",3,`Misi\xF3n ${S.progress+1} de ${pr.length}`),s.begin(r),r.blips=s.blips?()=>s.blips(r):null}else ln&&ln.inside(e.getPos(),2)&&S.wanted>0&&ae.hint("Pierde a la polic\xEDa antes de empezar una misi\xF3n");return}let t=S.mission,n=t.def.update(t,i);n&&n.fail?Mf(n.fail):n&&n.ok&&(t.ok=!0,t.def.end(t),S.mission=null,S.objectivePos=null,ae.objective(""),ae.timer(null),S.money+=t.def.reward,ae.big("\xA1MISI\xD3N COMPLETADA!","#ffd34d",5,`+${Bi(t.def.reward)}${n.extra?" \xB7 "+n.extra:""}`),gt("mission"),S.progress++,S.progress>=pr.length&&setTimeout(()=>ae.big("\xA1HISTORIA COMPLETADA!","#7CFC00",6,"Punta Cana es tuya. Sigue explorando libremente."),5500),S.save(),Vh())}var m2=pr.length;var hi=null,FS=300;function og(){for(let i of $i)i.marker=new cn(i.x,i.z,i.type==="bank"?2.4:1.8,7143276,2.2),i.cool=0,ag(i);S.robbing=()=>hi}function ag(i){if(!i.clerkPos)return;i.clerk&&!i.clerk.removed&&i.clerk.remove();let[e,t]=i.clerkPos,n=new an(e,t,{type:"civ",mission:!0});n.state="idle",n.heading=Math.atan2(i.fx,i.fz),n.clerk=!0,n.root.position.set(e,.03,t),n.root.rotation.y=n.heading,i.clerk=n}function zS(i,e){!i||i.dead||i.state==="flee"||e&&(i.m.armL.rotation.x=i.m.armR.rotation.x=-2.9,i.m.foreL.rotation.x=i.m.foreR.rotation.x=-.3)}function OS(i){let e=S.player;if(En[e.weapon].melee){ae.hint("Necesitas un arma de fuego para robar (compra una en la armer\xEDa)");return}if(hi={s:i,t:0,out:0,cash:Math.round(_e(i.cash[0],i.cash[1])/10)*10,guards:[]},gt("reload",.8),i.type==="bank"){Ki(Math.max(S.wanted,3)),ae.big("\xA1ATRACO AL BANCO!","#ff4444",2.5,"Aguanta en la b\xF3veda hasta llenar la bolsa");for(let t of[-1,1]){let n=new an(i.x+i.fx*6-i.fz*t*6,i.z+i.fz*6+i.fx*t*6,{type:"cop",hp:120});n.state="enemy",n.alert=!0,n.m.gun.visible=!0,hi.guards.push(n)}}else Ki(Math.max(S.wanted,1)),ae.big("\xA1ATRACO!","#ff4444",2,"Qu\xE9date en la tienda mientras el cajero llena la bolsa")}function Sf(i){let e=hi;hi=null,ae.progress(null);let t=e.s;if(i)S.money+=e.cash,Ki(Math.max(S.wanted,t.stars)),ae.big(`+${Bi(e.cash)}`,"#7ee081",3,t.type==="bank"?"\xA1Robaste el banco! Ahora pi\xE9rdete de la polic\xEDa":`Robaste ${t.name}. \xA1Huye!`),gt("cash",1),t.cool=S.time+FS,S.lastRob={id:t.id,time:S.time};else{let n=t.type==="bank"?0:Math.round(e.cash*Math.min(1,e.t/t.time)*.5/10)*10;n>0?(S.money+=n,ae.big("ATRACO INTERRUMPIDO","#ff9f1c",2.5,`Solo agarraste ${Bi(n)}`)):ae.big("ATRACO FALLIDO","#ff4d4d",2.5,"Te alejaste demasiado"),t.cool=S.time+60}}function lg(i){let e=S.player;S.nearRob=null;for(let n of $i){let s=S.time>=n.cool;n.marker.mesh.visible=s&&!hi,n.marker.mesh.visible&&n.marker.update(S.time),n.clerkPos&&s&&(!n.clerk||n.clerk.dead||n.clerk.state!=="idle")&&Math.hypot(e.pos.x-n.x,e.pos.z-n.z)>90&&ag(n)}if(hi){let n=hi.s;if(e.dead){Sf(!1);return}if(!e.vehicle&&Math.hypot(e.pos.x-n.x,e.pos.z-n.z)<n.marker.r+2.2){hi.out=0;let r=hi.t;hi.t+=i,Math.floor(hi.t*1.5)!==Math.floor(r*1.5)&&gt("cash",.35),ae.objective(`Robando <b>${n.name}</b> \xB7 ${Bi(Math.round(hi.cash*Math.min(1,hi.t/n.time)))}`),S.touch&&ae.hint("")}else hi.out+=i,ae.objective(`\xA1Vuelve a <b>${n.name}</b>! (${Math.max(0,3-hi.out).toFixed(1)} s)`);ae.progress(Math.min(1,hi.t/n.time)),zS(n.clerk,!0),hi.t>=n.time?(ae.objective(""),Sf(!0)):hi.out>3&&(ae.objective(""),Sf(!1));return}if(e.vehicle||e.dead)return;let t=S.mission;for(let n of $i)if(!(S.time<n.cool)&&!(Math.hypot(e.pos.x-n.x,e.pos.z-n.z)>n.marker.r)){if(t&&t.def.allowRob!==n.id){ae.hint("Termina la misi\xF3n antes de robar");return}S.nearRob=n,ae.hint(S.touch?`Toca ROBAR \xB7 ${n.name}`:`G \xB7 Robar ${n.name}`),Ci("KeyG")&&OS(n);return}}var cg=new L,Wh=class{constructor(){this.m=Oa({shirt:2072201,pants:15326400,skin:9262372,hair:1118481,cap:16777215}),this.root=this.m.root,this.root.userData.entity=this,this.pos=new L(st.spawn.x,0,st.spawn.z),this.heading=st.spawn.h,this.vy=0,this.onGround=!0,this.hp=100,this.armor=0,this.dead=!1,this.vehicle=null,this.camYaw=this.heading,this.camPitch=-.18,this.camIdle=0,this.owned=[!0,!0,!1,!1,!1],this.clip=[0,12,0,0,0],this.ammo=[0,48,0,0,0],this.weapon=1,this.cool=0,this.reload=0,this.phase=0,this.aiming=!1,this.moving=!1,this.camPos=new L,this.hurtT=0,S.scene.add(this.root)}getPos(){return this.vehicle?this.vehicle.pos:this.pos}damage(e,t){if(!(this.dead||S.godMode)){if(this.armor>0){let n=Math.min(this.armor,e*.7);this.armor-=n,e-=n}this.hp-=e,ae.hurt(),this.hp<=0&&(this.hp=0,this.dead=!0)}}nearestVehicle(){let e=null,t=6;for(let n of S.vehicles){if(n.dead)continue;let s=Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z)-(n.isPlane?1.5:0);s<t&&Math.abs(n.pos.y-this.pos.y)<3&&(t=s,e=n)}return e}enterVehicle(e){if(e.ai&&(e.ai.mode==="traffic"||e.ai.mode==="police"||e.ai.mode==="race")){if(e.ai.mode==="race")return;S.spawnFleeingDriver&&S.spawnFleeingDriver(e,e.ai.mode==="police"),e.ai.mode==="police"&&Ji(3),e.ai=null}else e.spec.police&&Ji(2);this.vehicle=e,e.driver="player",this.root.visible=!1,gt("door",.8),this.camIdle=0}exitVehicle(){let e=this.vehicle;if(!e)return;if(e.isBoat){if(e.pos.x>He.x0-2&&e.pos.x<He.x1+2&&Math.abs(e.pos.z-He.z)<He.hw+5)this.pos.set(et(e.pos.x,He.x0+2,He.x1-3),.8,He.z+Math.sign(e.pos.z-He.z||1)*(He.hw-1));else if(e.pos.x<Ns+14||e.dead){let o=Ns-16;this.pos.set(o,Gt(o,e.pos.z),et(e.pos.z,Sn.minZ,Sn.maxZ))}else{ae.hint("Ac\xE9rcate al muelle o a la orilla para bajarte");return}this.vy=0,this.heading=e.heading,e.driver=null,this.vehicle=null,this.root.visible=!0,e.parts.rider&&(e.parts.rider.visible=!1),gt("door",.6),lr(!1,0);return}let t=Math.sin(e.heading),n=Math.cos(e.heading),s=e.isPlane?3.2:e.spec.W/2+.9;this.pos.set(e.pos.x+n*s,e.pos.y,e.pos.z-t*s),On(this.pos,.4,this.pos.y+.5);for(let r of dr(e)){let o=this.pos.x-r.x,a=this.pos.z-r.z,l=Math.hypot(o,a);l<r.r+.5&&(this.pos.x=r.x+o/(l||1)*(r.r+.6),this.pos.z=r.z+a/(l||1)*(r.r+.6))}this.vy=0,e.isPlane&&!e.onGround?(this.vy=0,this.pos.y=e.pos.y):this.pos.y=Gt(this.pos.x,this.pos.z),this.heading=e.heading,e.driver=null,this.vehicle=null,this.root.visible=!0,gt("door",.8),lr(!1,0)}update(e){if(this.dead)return;this.hurtT-=e;let t=.0023;if(pt.dx||pt.dy?this.camIdle=0:this.camIdle+=e,this.camYaw=li(this.camYaw-pt.dx*t),this.camPitch=et(this.camPitch-pt.dy*t,-1.2,.6),Ci("KeyF")||Ci("Enter"))if(this.vehicle)this.vehicle.speed<12||this.vehicle.isPlane||this.vehicle.dead?this.exitVehicle():ae.hint("Frena para bajarte");else{let n=this.nearestVehicle();n&&this.enterVehicle(n)}if(this.vehicle){this.driveUpdate(e);return}this.footUpdate(e)}driveUpdate(e){let t=this.vehicle;if(t.removed){this.vehicle=null,this.root.visible=!0;return}this.pos.copy(t.pos);let n;if(t.isPlane)n={throttle:(mt.KeyW?1:0)-(mt.KeyS?1:0),pitch:et((mt.ArrowUp?1:0)-(mt.ArrowDown?1:0)-ti.y,-1,1),roll:et((mt.KeyD?1:0)-(mt.KeyA?1:0)+ti.x,-1,1),yaw:(mt.KeyE?1:0)-(mt.KeyQ?1:0),brake:!!mt.Space},lr(!t.dead,t.throttle,!0);else{n={throttle:et((mt.KeyW||mt.ArrowUp?1:0)-(mt.KeyS||mt.ArrowDown?1:0)-ti.y*1.25,-1,1),steer:et((mt.KeyD||mt.ArrowRight?1:0)-(mt.KeyA||mt.ArrowLeft?1:0)+ti.x*1.2,-1,1),handbrake:!!mt.Space,nitro:!!(mt.ShiftLeft||mt.ShiftRight)};let s=Math.min(1.2,Math.abs(t.fwdSpeed())/t.spec.maxSpeed)*(t.isBoat?3:6.2),r=Math.min(t.isBoat?2:5,Math.floor(s)),o=(t.isBoat?.3:.18)+Math.min(1,s-r)*.7+(n.throttle>0?.08:0)+(t.boosting?.1:0);lr(!t.dead,Math.min(1.1,o)),Ci("KeyH")&&(gt("horn",1),S.honk=S.time)}S.freeze&&t.mission&&(n=t.isPlane?{throttle:0}:{throttle:0,steer:0,handbrake:!0}),t.update(e,n)}footUpdate(e){pt.wheel&&this.cycleWeapon(pt.wheel>0?1:-1);for(let p=0;p<5;p++)Ci("Digit"+(p+1))&&this.owned[p]&&this.selectWeapon(p);Ci("KeyQ")&&this.cycleWeapon(-1),Ci("KeyE")&&this.cycleWeapon(1);let t=En[this.weapon];if(this.aiming=pt.right&&!t.melee,this.cool-=e,this.reload>0&&(this.reload-=e,this.reload<=0)){let p=t.clip-this.clip[this.weapon],m=Math.min(p,this.ammo[this.weapon]);this.clip[this.weapon]+=m,this.ammo[this.weapon]-=m}Ci("KeyR")&&!t.melee&&this.startReload(),(t.auto?pt.left:Ci("Mouse0"))&&this.cool<=0&&this.reload<=0&&!S.uiOpen&&(t.melee?(af(this),this.cool=t.rate,this.punchT=.25):this.clip[this.weapon]>0?(this.heading=this.camYaw,this.root.rotation.y=this.heading,this.root.updateMatrixWorld(!0),af(this),this.clip[this.weapon]--,this.cool=t.rate,this.shootT=.6,this.clip[this.weapon]===0&&this.startReload()):(gt("empty",.6),this.cool=.3,this.startReload())),this.shootT=(this.shootT||0)-e,this.punchT=(this.punchT||0)-e;let s=et((mt.KeyW||mt.ArrowUp?1:0)-(mt.KeyS||mt.ArrowDown?1:0)-ti.y,-1,1),r=et((mt.KeyD||mt.ArrowRight?1:0)-(mt.KeyA||mt.ArrowLeft?1:0)+ti.x,-1,1),o=Math.hypot(ti.x,ti.y),a=Math.sin(this.camYaw),l=Math.cos(this.camYaw),c=a*s-l*r,h=l*s+a*r,f=Math.hypot(c,h);this.moving=f>.01;let u=mt.ShiftLeft||mt.ShiftRight||o>.92,d=(this.aiming?2.6:u?8.5:4.2)*(o>.05&&o<.92?Math.max(.45,o):1);if(this.moving){if(c/=f,h/=f,this.pos.x+=c*d*e,this.pos.z+=h*d*e,!this.aiming&&this.shootT<=0){let p=Math.atan2(c,h);this.heading=li(this.heading+li(p-this.heading)*Math.min(1,e*12))}this.phase+=e*(u?13:9)}(this.aiming||this.shootT>0)&&(this.heading=this.camYaw);let g=Gt(this.pos.x,this.pos.z);Ci("Space")&&this.onGround&&(this.vy=6.5,this.onGround=!1),this.vy-=22*e,this.pos.y+=this.vy*e,this.pos.y<=g?(this.vy<-16&&this.damage((-this.vy-16)*9,"fall"),this.pos.y=g,this.vy=0,this.onGround=!0):this.pos.y>g+.05&&(this.onGround=!1),On(this.pos,.4,this.pos.y+.3);for(let p of S.vehicles)if(!(p.isPlane&&!p.onGround)&&!(Math.abs(p.pos.x-this.pos.x)>5||Math.abs(p.pos.z-this.pos.z)>5))for(let m of dr(p)){let _=this.pos.x-m.x,E=this.pos.z-m.z,y=m.r+.4,M=Math.hypot(_,E);if(M<y){let b=_/(M||1),x=E/(M||1);this.pos.x=m.x+b*y,this.pos.z=m.z+x*y;let T=p.speed;T>6&&this.hurtT<=0&&(this.damage(T*2.2,"car"),this.hurtT=.8,this.vy=5,this.pos.x+=b*1.5,this.pos.z+=x*1.5,gt("hit",1))}}for(let p of S.peds){if(p.dead)continue;let m=this.pos.x-p.pos.x,_=this.pos.z-p.pos.z,E=Math.hypot(m,_);if(E<.75&&E>.001){let y=(.75-E)/2;this.pos.x+=m/E*y,this.pos.z+=_/E*y,p.pos.x-=m/E*y,p.pos.z-=_/E*y}}this.pos.x>Sn.maxX&&this.pos.x<He.x1&&Math.abs(this.pos.z-He.z)<He.hw+1.5&&(this.pos.z=et(this.pos.z,He.z-He.hw+.5,He.z+He.hw-.5));let v=y0(this.pos.x,this.pos.z);this.pos.x=et(this.pos.x,Sn.minX,v?He.x1-2:Sn.maxX),this.pos.z=et(this.pos.z,Sn.minZ,Sn.maxZ),this.root.position.set(this.pos.x,this.pos.y+.03,this.pos.z),this.root.rotation.y=this.heading,wh(this.m,this.phase,this.moving?u?.9:.6:0,(this.aiming||this.shootT>0)&&!t.melee),this.moving||(this.m.legL.rotation.x*=.8,this.m.legR.rotation.x*=.8),this.punchT>0&&(this.m.armR.rotation.x=-Math.PI/2*Math.sin(this.punchT/.25*Math.PI)),this.m.gun.visible=!t.melee,this.m.gun.scale.set(t.id==="pistol"?.06:.08,t.id==="pistol"?.24:.55,.11)}startReload(){let e=En[this.weapon];e.melee||this.reload>0||this.ammo[this.weapon]<=0||this.clip[this.weapon]>=e.clip||(this.reload=1.3,gt("reload",.6))}selectWeapon(e){this.owned[e]&&e!==this.weapon&&(this.weapon=e,this.reload=0,this.cool=.25)}cycleWeapon(e){for(let t=1;t<=5;t++){let n=(this.weapon+e*t+50)%5;if(this.owned[n]){this.selectWeapon(n);return}}}give(e,t){if(this.owned[e]=!0,this.ammo[e]+=t,this.clip[e]===0){let n=Math.min(En[e].clip,this.ammo[e]);this.clip[e]+=n,this.ammo[e]-=n}}updateCamera(e){let t=S.camera,n=this.vehicle,s,r,o,a,l=0;if(n){if(s=n.pos.x,r=n.pos.y+(n.isPlane?2.5:1.5),o=n.pos.z,a=n.isPlane?15:(n.isBoat?n.spec.L*.6+5:7.2)+n.speed*.025,this.camIdle>.9){let E=n.isPlane?n.heading:n.fwdSpeed()<-2?li(n.heading+Math.PI):n.heading;!n.isPlane&&n.speed>8&&n.fwdSpeed()>2&&(E=li(E+li(Math.atan2(n.vel.x,n.vel.z)-E)*.6)),this.camYaw=li(this.camYaw+li(E-this.camYaw)*Math.min(1,e*3.2));let y=n.isPlane?-.12-n.pitch*.5:-.16;this.camPitch+=(y-this.camPitch)*Math.min(1,e*2)}}else s=this.pos.x,r=this.pos.y+1.65,o=this.pos.z,a=this.aiming?2.4:4.6,l=this.aiming?.7:.35;let c=Math.cos(this.camPitch),h=Math.sin(this.camPitch),f=Math.sin(this.camYaw)*c,u=h,d=Math.cos(this.camYaw)*c,g=-Math.cos(this.camYaw),v=Math.sin(this.camYaw);s+=g*l,o+=v*l;let p=a;for(let E=1;E>.15;E-=.08){let y=s-f*a*E,M=r-u*a*E,b=o-d*a*E;if(!Ua(y,b,M)){p=a*E;break}p=a*(E-.08)}if(this.camPos.set(s-f*p,r-u*p,o-d*p),n&&!n.isPlane&&this.camSm&&e>0){let E=Math.min(1,e*9);this.camSm.lerp(this.camPos,E),this.camSm.distanceTo(this.camPos)>6&&this.camSm.copy(this.camPos),this.camPos.copy(this.camSm)}else this.camSm?this.camSm.copy(this.camPos):this.camSm=this.camPos.clone();let m=Gt(this.camPos.x,this.camPos.z)+.4;this.camPos.y<m&&(this.camPos.y=m),t.position.copy(this.camPos),S.shake>0&&(t.position.x+=(Math.random()-.5)*S.shake*.5,t.position.y+=(Math.random()-.5)*S.shake*.5,S.shake=Math.max(0,S.shake-e*2.5)),cg.set(s+f*10,r+u*10,o+d*10),t.lookAt(cg);let _=n&&!n.isPlane?62+Math.min(18,n.speed*.2)+(n.boosting?8:0):this.aiming?50:62;t.fov+=(_-t.fov)*Math.min(1,e*4),t.updateProjectionMatrix()}respawn(e){this.vehicle&&(this.vehicle.driver=null,this.vehicle=null),this.pos.set(e.x,Gt(e.x,e.z),e.z),this.hp=100,this.dead=!1,this.vy=0,this.root.visible=!0,this.root.rotation.set(0,0,0),this.camPitch=-.18}};var hg=2.4,il,mr,Tf,ug="",_o=null,bf=0,Ef=0,nl=new Map;function fg(){return typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0&&"ontouchstart"in window}var BS=[["fire","\u{1F52B}","foot","fire"],["aim","\u25CE","foot","aim"],["jump","\u2912","foot","Space"],["wpn","\u21C4","foot","KeyE"],["reload","R","foot","KeyR"],["enter","SUBIR","foot","KeyF"],["exit","BAJAR","car plane boat","KeyF"],["hbrake","FRENO","car boat","Space"],["horn","\u{1F4EF}","car","KeyH"],["nitro","NITRO","car","ShiftLeft"],["rob","ROBAR","foot","KeyG"],["thrUp","MOTOR +","plane","KeyW"],["thrDn","MOTOR \u2212","plane","KeyS"],["pbrake","FRENOS","plane","Space"],["map","MAPA","all","KeyM"],["pause","II","all","pause"]];function wf(){S.touch=!0,document.body.classList.add("touch"),il=document.getElementById("touch"),mr=document.getElementById("stick"),Tf=document.getElementById("knob");let i=document.getElementById("tbtns");for(let[e,t,n,s]of BS){let r=document.createElement("div");r.className="tbtn",r.id="tb_"+e,r.textContent=t,r.dataset.modes=n,i.appendChild(r);let o=l=>{l.preventDefault(),l.stopPropagation(),r.classList.add("on"),s==="fire"?(pt.left=!0,Na("Mouse0",!0)):s==="aim"?(pt.right=!pt.right,r.classList.toggle("lock",pt.right)):s==="pause"?S.pauseGame&&S.pauseGame():Na(s,!0)},a=l=>{l.preventDefault(),l.stopPropagation(),r.classList.remove("on"),s==="fire"?(pt.left=!1,Na("Mouse0",!1)):s!=="aim"&&s!=="pause"&&Na(s,!1)};r.addEventListener("touchstart",o,{passive:!1}),r.addEventListener("touchend",a,{passive:!1}),r.addEventListener("touchcancel",a,{passive:!1})}il.addEventListener("touchstart",kS,{passive:!1}),il.addEventListener("touchmove",HS,{passive:!1}),il.addEventListener("touchend",dg,{passive:!1}),il.addEventListener("touchcancel",dg,{passive:!1})}function kS(i){i.preventDefault();for(let e of i.changedTouches)e.clientX<innerWidth*.42&&_o===null?(_o=e.identifier,bf=e.clientX,Ef=e.clientY,mr.style.left=bf+"px",mr.style.top=Ef+"px",mr.classList.add("on"),document.getElementById("stickHint").classList.add("off"),Tf.style.transform="translate(-50%,-50%)"):nl.set(e.identifier,{x:e.clientX,y:e.clientY})}function HS(i){i.preventDefault();for(let e of i.changedTouches)if(e.identifier===_o){let n=e.clientX-bf,s=e.clientY-Ef,r=Math.hypot(n,s);r>55&&(n*=55/r,s*=55/r),ti.x=n/55,ti.y=s/55,Math.abs(ti.x)<.12&&(ti.x=0),Math.abs(ti.y)<.12&&(ti.y=0),Tf.style.transform=`translate(calc(-50% + ${n}px), calc(-50% + ${s}px))`}else if(nl.has(e.identifier)){let t=nl.get(e.identifier);pt.dx+=(e.clientX-t.x)*hg,pt.dy+=(e.clientY-t.y)*hg,t.x=e.clientX,t.y=e.clientY}}function dg(i){for(let e of i.changedTouches)e.identifier===_o&&(_o=null,ti.x=ti.y=0,mr.classList.remove("on")),nl.delete(e.identifier)}function Xh(){_o=null,nl.clear(),to(),mr&&mr.classList.remove("on"),document.querySelectorAll(".tbtn.on, .tbtn.lock").forEach(i=>i.classList.remove("on","lock"))}function pg(){if(!S.touch)return;let i=S.player&&S.player.vehicle,e=i?i.isPlane?"plane":i.isBoat?"boat":"car":"foot";if(e!==ug&&(ug=e,e!=="foot"&&(pt.right=!1,pt.left=!1),document.querySelectorAll(".tbtn").forEach(t=>{let n=t.dataset.modes;t.style.display=n==="all"||n.split(" ").includes(e)?"":"none",t.classList.remove("lock")})),e==="foot"){let t=!S.player.dead&&S.player.nearestVehicle();document.getElementById("tb_enter").style.display=t?"":"none",document.getElementById("tb_rob").style.display=S.nearRob?"":"none"}}var Hn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var zi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},GS=new Ks(-1,1,1,-1,0,1),Af=class extends Ct{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}},VS=new Af,Gn=class{constructor(e){this._mesh=new oe(VS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,GS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var yo=class extends zi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Mi.clone(e.uniforms),this.material=new Nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var sl=class extends zi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},qh=class extends zi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Yh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new Ht(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yo(Hn),this.copyPass.material.blending=mi,this.timer=new js}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sl!==void 0&&(o instanceof sl?n=!0:o instanceof qh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Zh=class extends zi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var mg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Mo=class i extends zi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ht(r,o,{type:Zt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Ht(r,o,{type:Zt,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Ht(r,o,{type:Zt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=mg;this.highPassUniforms=Mi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new se(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mi.clone(Hn.uniforms),this.blendMaterial=new Nt({uniforms:this.copyUniforms,vertexShader:Hn.vertexShader,fragmentShader:Hn.fragmentShader,premultipliedAlpha:!0,blending:nn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new wi,this._fsQuad=new Gn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Nt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Mo.BlurDirectionX=new se(1,0);Mo.BlurDirectionY=new se(0,1);var rl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var $h=class extends zi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Mi.clone(rl.uniforms),this.material=new Vr({name:rl.name,uniforms:this.uniforms,vertexShader:rl.vertexShader,fragmentShader:rl.fragmentShader}),this._fsQuad=new Gn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ma?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===va&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ol={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new se},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ke},cameraProjectionMatrixInverse:{value:new Ke},cameraWorldMatrix:{value:new Ke},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},al={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Jh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function gg(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=WS(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new L(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new jn(s,e,e);return r.wrapS=en,r.wrapT=en,r.needsUpdate=!0,r}function WS(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var ll={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Rf(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new se},cameraProjectionMatrixInverse:{value:new Ke},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Rf(i,e,t){let n=XS(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function XS(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new L(Math.cos(r),Math.sin(r),o))}return n}var Kh=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(l+c)*h,u=l-f,d=c-f,g=e-u,v=t-d,p,m;g>v?(p=1,m=0):(p=0,m=1);let _=g-p+h,E=v-m+h,y=g-1+2*h,M=v-1+2*h,b=l&255,x=c&255,T=this.perm[b+this.perm[x]]%12,P=this.perm[b+p+this.perm[x+m]]%12,R=this.perm[b+1+this.perm[x+1]]%12,I=.5-g*g-v*v;I<0?n=0:(I*=I,n=I*I*this._dot(this.grad3[T],g,v));let U=.5-_*_-E*E;U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[P],_,E));let O=.5-y*y-M*M;return O<0?r=0:(O*=O,r=O*O*this._dot(this.grad3[R],y,M)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),f=Math.floor(t+c),u=Math.floor(n+c),d=1/6,g=(h+f+u)*d,v=h-g,p=f-g,m=u-g,_=e-v,E=t-p,y=n-m,M,b,x,T,P,R;_>=E?E>=y?(M=1,b=0,x=0,T=1,P=1,R=0):_>=y?(M=1,b=0,x=0,T=1,P=0,R=1):(M=0,b=0,x=1,T=1,P=0,R=1):E<y?(M=0,b=0,x=1,T=0,P=1,R=1):_<y?(M=0,b=1,x=0,T=0,P=1,R=1):(M=0,b=1,x=0,T=1,P=1,R=0);let I=_-M+d,U=E-b+d,O=y-x+d,D=_-T+2*d,k=E-P+2*d,X=y-R+2*d,B=_-1+3*d,ee=E-1+3*d,H=y-1+3*d,Z=h&255,Q=f&255,Me=u&255,Ie=this.perm[Z+this.perm[Q+this.perm[Me]]]%12,Y=this.perm[Z+M+this.perm[Q+b+this.perm[Me+x]]]%12,K=this.perm[Z+T+this.perm[Q+P+this.perm[Me+R]]]%12,re=this.perm[Z+1+this.perm[Q+1+this.perm[Me+1]]]%12,ue=.6-_*_-E*E-y*y;ue<0?s=0:(ue*=ue,s=ue*ue*this._dot3(this.grad3[Ie],_,E,y));let le=.6-I*I-U*U-O*O;le<0?r=0:(le*=le,r=le*le*this._dot3(this.grad3[Y],I,U,O));let we=.6-D*D-k*k-X*X;we<0?o=0:(we*=we,o=we*we*this._dot3(this.grad3[K],D,k,X));let tt=.6-B*B-ee*ee-H*H;return tt<0?a=0:(tt*=tt,a=tt*tt*this._dot3(this.grad3[re],B,ee,H)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,f,u,d,g,v=(e+t+n+s)*l,p=Math.floor(e+v),m=Math.floor(t+v),_=Math.floor(n+v),E=Math.floor(s+v),y=(p+m+_+E)*c,M=p-y,b=m-y,x=_-y,T=E-y,P=e-M,R=t-b,I=n-x,U=s-T,O=P>R?32:0,D=P>I?16:0,k=R>I?8:0,X=P>U?4:0,B=R>U?2:0,ee=I>U?1:0,H=O+D+k+X+B+ee,Z=o[H][0]>=3?1:0,Q=o[H][1]>=3?1:0,Me=o[H][2]>=3?1:0,Ie=o[H][3]>=3?1:0,Y=o[H][0]>=2?1:0,K=o[H][1]>=2?1:0,re=o[H][2]>=2?1:0,ue=o[H][3]>=2?1:0,le=o[H][0]>=1?1:0,we=o[H][1]>=1?1:0,tt=o[H][2]>=1?1:0,ze=o[H][3]>=1?1:0,$e=P-Z+c,nt=R-Q+c,ne=I-Me+c,ge=U-Ie+c,pe=P-Y+2*c,Pe=R-K+2*c,Se=I-re+2*c,Qe=U-ue+2*c,Fe=P-le+3*c,lt=R-we+3*c,ht=I-tt+3*c,yt=U-ze+3*c,z=P-1+4*c,Ot=R-1+4*c,rt=I-1+4*c,At=U-1+4*c,xe=p&255,Dt=m&255,ke=_&255,We=E&255,C=a[xe+a[Dt+a[ke+a[We]]]]%32,w=a[xe+Z+a[Dt+Q+a[ke+Me+a[We+Ie]]]]%32,G=a[xe+Y+a[Dt+K+a[ke+re+a[We+ue]]]]%32,ce=a[xe+le+a[Dt+we+a[ke+tt+a[We+ze]]]]%32,ie=a[xe+1+a[Dt+1+a[ke+1+a[We+1]]]]%32,de=.6-P*P-R*R-I*I-U*U;de<0?h=0:(de*=de,h=de*de*this._dot4(r[C],P,R,I,U));let ve=.6-$e*$e-nt*nt-ne*ne-ge*ge;ve<0?f=0:(ve*=ve,f=ve*ve*this._dot4(r[w],$e,nt,ne,ge));let $=.6-pe*pe-Pe*Pe-Se*Se-Qe*Qe;$<0?u=0:($*=$,u=$*$*this._dot4(r[G],pe,Pe,Se,Qe));let j=.6-Fe*Fe-lt*lt-ht*ht-yt*yt;j<0?d=0:(j*=j,d=j*j*this._dot4(r[ce],Fe,lt,ht,yt));let fe=.6-z*z-Ot*Ot-rt*rt-At*At;return fe<0?g=0:(fe*=fe,g=fe*fe*this._dot4(r[ie],z,Ot,rt,At)),27*(h+f+u+d+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var cl=class i extends zi{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=gg(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ht(this.width,this.height,{type:Zt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Nt({defines:Object.assign({},ol.defines),uniforms:Mi.clone(ol.uniforms),vertexShader:ol.vertexShader,fragmentShader:ol.fragmentShader,blending:mi,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ra,this.normalMaterial.blending=mi,this.pdMaterial=new Nt({defines:Object.assign({},ll.defines),uniforms:Mi.clone(ll.uniforms),vertexShader:ll.vertexShader,fragmentShader:ll.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Nt({defines:Object.assign({},al.defines),uniforms:Mi.clone(al.uniforms),vertexShader:al.vertexShader,fragmentShader:al.fragmentShader,blending:mi}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Nt({uniforms:Mi.clone(Hn.uniforms),vertexShader:Hn.vertexShader,fragmentShader:Hn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:pa,blendDst:er,blendEquation:sn,blendSrcAlpha:fa,blendDstAlpha:er,blendEquationAlpha:sn}),this.blendMaterial=new Nt({uniforms:Mi.clone(Jh.uniforms),vertexShader:Jh.vertexShader,fragmentShader:Jh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:wc,blendSrc:pa,blendDst:er,blendEquation:sn,blendSrcAlpha:fa,blendDstAlpha:er,blendEquationAlpha:sn}),this._fsQuad=new Gn(null),this._originalClearColor=new Ue,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new gn;s.format=vn,s.type=is,this.normalRenderTarget=new Ht(this.width,this.height,{minFilter:Kt,magFilter:Kt,type:Zt,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Rf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=mi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=mi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=mi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=mi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=mi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Kh,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new jn(s,e,e,Yi,Ai);return r.wrapS=en,r.wrapT=en,r.needsUpdate=!0,r}};cl.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var qS={uniforms:{tDiffuse:{value:null},sat:{value:1.12},contrast:{value:1.06},vig:{value:.32}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float sat, contrast, vig; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      vec3 col = mix(vec3(l), c.rgb, sat);
      col = (col - 0.5) * contrast + 0.5;
      vec2 d = vUv - 0.5; col *= 1.0 - vig * dot(d, d) * 1.6;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a);
    }`},Us=document.getElementById("game"),ni=i=>document.getElementById(i),Cf="puntaCanaCalleYPlaya_v1";function YS(){try{return JSON.parse(localStorage.getItem(Cf)||"null")}catch{return null}}S.save=()=>{let i=S.player;try{localStorage.setItem(Cf,JSON.stringify({money:S.money,progress:S.progress,owned:i.owned,ammo:i.ammo,clip:i.clip,hour:S.hour}))}catch{}};var Oi,_g,dl,Vn=null,eu=null,gr=null,jh=fg();function ZS(){let i=null;try{i=localStorage.getItem("pcQuality")}catch{}i||(i=jh?"media":"alta"),S.quality=i,Oi=new mh({canvas:Us,antialias:i!=="baja",powerPreference:"high-performance"});let e={ultra:2,alta:1.75,media:jh?1.5:1.25,baja:jh?1:.85}[i]||1.5;Oi.setPixelRatio(Math.min(window.devicePixelRatio,e)),Oi.setSize(innerWidth,innerHeight),Oi.shadowMap.enabled=i!=="baja",Oi.shadowMap.type=Qs,Oi.toneMapping=tr,Oi.outputColorSpace=vi,S.renderer=Oi,S.scene=new Xs,S.camera=new _i(62,innerWidth/innerHeight,.3,4e3),addEventListener("resize",JS)}function $S(){if(S.quality!=="ultra"&&S.quality!=="alta")return;let i=new Ht(innerWidth*Oi.getPixelRatio(),innerHeight*Oi.getPixelRatio(),{type:Zt,samples:4});if(Vn=new Yh(Oi,i),Vn.addPass(new Zh(S.scene,S.camera)),S.quality==="ultra"){let t=new cl(S.scene,S.camera,innerWidth,innerHeight);t.updateGtaoMaterial({radius:1.2,distanceExponent:1,thickness:1,scale:1,samples:12}),t.blendIntensity=.85,Vn.addPass(t)}let e=S.quality==="ultra"?.5:.35;eu=new Mo(new se(innerWidth*e,innerHeight*e),.4,.5,2.2),Vn.addPass(eu),Vn.addPass(new $h),Vn.addPass(new yo(qS))}function JS(){Oi.setSize(innerWidth,innerHeight),Vn&&Vn.setSize(innerWidth,innerHeight),S.camera.aspect=innerWidth/innerHeight,S.camera.updateProjectionMatrix()}function KS(){S.quality!=="baja"&&(gr=new ca(16773590,0,70,.55,.45,1.2),S.scene.add(gr,gr.target))}function jS(){if(!gr)return;let i=S.player.vehicle,e=i&&!i.dead&&!i.isPlane&&S.night>.35;if(gr.intensity=e?260*Math.min(1,(S.night-.35)*3):0,!e)return;let t=Math.sin(i.heading),n=Math.cos(i.heading),s=i.spec.L/2;gr.position.set(i.pos.x+t*s,i.pos.y+.9,i.pos.z+n*s),gr.target.position.set(i.pos.x+t*(s+25),i.pos.y-1,i.pos.z+n*(s+25))}function Pf(){if(!(pt.free||S.touch))try{let i=Us.requestPointerLock&&Us.requestPointerLock();i&&i.catch&&i.catch(()=>{pt.free=!0}),Us.requestPointerLock||(pt.free=!0)}catch{pt.free=!0}}function QS(){S.uiOpen=!0,to(),Xh(),document.exitPointerLock&&document.exitPointerLock(),yg(),ni("shop").classList.remove("hidden")}function xg(){ni("shop").classList.add("hidden"),S.uiOpen=!1,Pf()}function yg(){let i=S.player,e=ni("shopList");e.innerHTML="";let t=(n,s,r,o,a)=>{let l=document.createElement("div");l.className="shopRow",l.innerHTML=`<div><b>${n}</b><small>${s}</small></div>`;let c=document.createElement("button");c.textContent=r?Bi(r):"Gratis",c.disabled=!o||S.money<r,c.onclick=()=>{S.money>=r&&(S.money-=r,a(),gt("cash"),yg())},l.appendChild(c),e.appendChild(l)};En.forEach((n,s)=>{n.melee||(i.owned[s]?t(`Munici\xF3n: ${n.name}`,`+${n.ammoPack} balas (tienes ${i.clip[s]+i.ammo[s]})`,n.ammoPrice,!0,()=>i.give(s,n.ammoPack)):t(n.name,`Da\xF1o ${n.dmg}${n.pellets?"\xD7"+n.pellets:""} \xB7 cargador ${n.clip}`,n.price,!0,()=>i.give(s,n.ammoPack)))}),t("Chaleco antibalas",`Blindaje 100 (tienes ${Math.round(i.armor)})`,1500,i.armor<100,()=>{i.armor=100}),t("Botiqu\xEDn",`Salud al 100% (tienes ${Math.round(i.hp)})`,500,i.hp<100,()=>{i.hp=100}),ni("shopMoney").textContent=Bi(S.money)}S.openShop=QS;var ul=[],eb=new Be(.4,.15,.25),tb=new Ye({color:3050327,emissive:1924153,emissiveIntensity:.5});S.dropCash=(i,e)=>{let t=new oe(eb,tb);t.position.set(i.x,Gt(i.x,i.z)+.3,i.z),S.scene.add(t),ul.push({m:t,amount:Math.round(e),t:0})};function ib(i){let e=S.player;for(let t=ul.length-1;t>=0;t--){let n=ul[t];n.t+=i,n.m.rotation.y+=i*3,n.m.position.y=Gt(n.m.position.x,n.m.position.z)+.35+Math.sin(n.t*4)*.1;let s=e.getPos();!e.dead&&Math.hypot(s.x-n.m.position.x,s.z-n.m.position.z)<1.6?(S.money+=n.amount,gt("cash",.6),ae.hint(`+${Bi(n.amount)}`),Qh=1.2,S.scene.remove(n.m),ul.splice(t,1)):n.t>60&&(S.scene.remove(n.m),ul.splice(t,1))}}var hl=0,Qh=0;function nb(i){let e=S.player;if((e.dead||S.busted)&&hl<=0){hl=4.5;let t=S.busted&&!e.dead;e.lastFate=t?"busted":"dead",e.vehicle&&t&&e.exitVehicle(),e.dead&&(e.vehicle&&e.exitVehicle(),e.root.rotation.x=-Math.PI/2,e.root.position.y=e.pos.y+.2),ae.big(t?"ARRESTADO":"ELIMINADO",t?"#5aa9ff":"#ff3030",4.5),gt("fail"),S.mission&&Mf(t?"Te arrestaron":"Te mataron"),lr(!1,0),document.body.classList.add("dying")}if(hl>0&&(hl-=i,hl<=0)){let t=e.lastFate==="busted",n=Math.min(Math.floor(S.money*.1),5e3);S.money-=n,e.respawn(t?st.police:st.hospital),t&&(e.ammo=e.ammo.map(s=>Math.floor(s/2))),Ki(0),S.busted=!1,document.body.classList.remove("dying"),ae.big(t?"Comisar\xEDa":"Hospital","#fff",2.5,n?`-${Bi(n)} ${t?"de fianza":"de cuenta m\xE9dica"}`:"")}}function Mg(){requestAnimationFrame(Mg),dl.update();let i=Math.min(dl.getDelta(),.05);S.started&&!S.paused&&!S.uiOpen?Sg(i):S.started&&S.player.updateCamera(0);let e=S.player.vehicle?S.player.vehicle.pos:S.player.pos;_g.update(S.hour,e,S.time),S.pointScale.value=Oi.domElement.height/(2*Math.tan(Jr.degToRad(S.camera.fov)/2)),S.started&&jS(),Vn?(eu.threshold=2.2-S.night*.7,eu.strength=.3+S.night*.2,Vn.render()):Oi.render(S.scene,S.camera),Cd()}function Sg(i){S.time+=i,S.hour=(S.hour+i*(24/900))%24;let e=S.player;if(Ci("KeyM")&&ae.toggleMap(),Ci("KeyN")){let r=P0();ae.hint(r?"Sonido apagado":"Sonido encendido"),Qh=1.5}if(Ci("KeyT")&&(S.hour=(S.hour+3)%24),e.update(i),eg(i),W0(i),B0(i),rg(i),ib(i),nb(i),e.updateCamera(i),pg(),Qh-=i,Qh<=0){let r="";if(!e.vehicle&&!e.dead){let o=e.nearestVehicle();o&&(r=S.touch?`Toca SUBIR \xB7 ${o.spec.name}`:`F \xB7 Subir al ${o.spec.name}`)}else e.vehicle&&e.vehicle.isPlane&&e.vehicle.onGround&&e.vehicle.airSpeed<2&&(r=S.touch?"Mant\xE9n MOTOR + \xB7 joystick arriba para despegar":"W acelera \xB7 \u2191 sube la nariz al despegar \xB7 F para bajar");ae.hint(r)}lg(i),E0();let t=e.getPos();C0(et(1-Math.abs(t.x-495)/120,0,1));let n=e.vehicle;R0(n&&!n.isPlane&&!n.isBoat&&n.skid||0);let s=ni("nitroBar");n&&!n.isPlane&&!n.isBoat?(s.parentNode.style.display="block",s.style.width=Math.round((n.nitro??1)*100)+"%",s.style.background=n.boosting?"#ff9f1c":"#3fe0d0"):s.parentNode.style.display="none",S.boats&&S.boats.forEach((r,o)=>{r.position.y=-1.4+Math.sin(S.time*1.3+o)*.15,r.rotation.z=Math.sin(S.time+o)*.03}),ae.update(i)}function vg(){if(w0(),document.body.classList.add("playing"),S.touch){Xh();try{let i=document.documentElement,e=i.requestFullscreen&&i.requestFullscreen({navigationUI:"hide"});e&&e.then&&e.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})).catch(()=>{})}catch{}}ni("menu").classList.add("hidden"),ni("hud").classList.remove("hidden"),S.started||(S.started=!0,ae.big("PUNTA CANA","#ffd34d",4,"Calle y Playa"),S.progress===0&&ae.say('Ve a la marca <b style="color:#ffd34d">amarilla</b> frente a la casa para empezar la historia. '+(S.touch?"Toca <b>MAPA</b> para ver el mapa.":"Pulsa <b>M</b> para ver el mapa."),7)),S.paused=!1,ni("pause").classList.add("hidden"),Pf()}S.pauseGame=()=>{!S.started||S.uiOpen||(S.paused=!0,ni("pause").classList.remove("hidden"),to(),Xh())};document.addEventListener("pointerlockerror",()=>{pt.free=!0});document.addEventListener("pointerlockchange",()=>{let i=document.pointerLockElement===Us;!i&&S.started&&!S.uiOpen&&!S.paused&&(S.paused=!0,ni("pause").classList.remove("hidden"),to()),i&&(S.paused=!1,ni("pause").classList.add("hidden"))});Us.addEventListener("click",()=>{S.started&&!S.uiOpen&&document.pointerLockElement!==Us&&Pf()});function sb(){ZS(),Zm(Us),jh&&wf(),addEventListener("touchstart",()=>{S.touch||wf()},{once:!0,passive:!0}),b0(),_g=T0(Oi),$S(),KS(),U0(),ae.init();let i=YS();S.player=new Wh,i&&(S.money=i.money||0,S.progress=i.progress||0,i.owned&&(S.player.owned=i.owned),i.ammo&&(S.player.ammo=i.ammo),i.clip&&(S.player.clip=i.clip),typeof i.hour=="number"&&(S.hour=i.hour),ni("continueInfo").textContent=`Partida guardada: ${Bi(S.money)} \xB7 Misi\xF3n ${Math.min(S.progress+1,5)} de 5`),S.player.camYaw=S.player.heading,j0(),sg(),og(),ng(e=>ae.big(e,"#ffd34d",2.5),e=>$a({x:e.x,y:e.y,z:e.z},1.5)),dl=new js,dl.connect&&dl.connect(document),S.player.updateCamera(.016),Mg(),ni("loading").classList.add("hidden"),ni("playBtn").disabled=!1,ni("playBtn").onclick=vg,ni("resumeBtn").onclick=vg,ni("shopClose").onclick=xg,ni("newBtn").onclick=()=>{let e=ni("newBtn");if(e.dataset.sure){try{localStorage.removeItem(Cf)}catch{}location.reload()}else e.dataset.sure="1",e.textContent="\xBFSeguro? Click otra vez",setTimeout(()=>{delete e.dataset.sure,e.textContent="Nueva partida"},3e3)},document.querySelectorAll("[data-q]").forEach(e=>{e.dataset.q===S.quality&&e.classList.add("sel"),e.onclick=()=>{try{localStorage.setItem("pcQuality",e.dataset.q)}catch{}location.reload()}}),addEventListener("keydown",e=>{e.code==="Escape"&&S.uiOpen&&xg()}),window.__G=S,window.__step=(e,t)=>{for(let n=0;n<t;n++)Sg(e),Cd()}}try{sb()}catch(i){console.error(i),ni("loading").innerHTML="No se pudo iniciar el juego: "+(i&&i.message?i.message:i)+"<br><small>Tu navegador necesita WebGL. Prueba con Chrome, Edge o Firefox actualizados.</small>"}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
